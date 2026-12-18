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

## Finite samples for a nonzero prefix lag {#ou-fixed-base-prefix-finite-sample-lag}

Use the fixed-length calibrated actual pair. Write $U=L^2$ and let the unknown lag $u=\kappa\Delta C$ lie in a fixed positive band $[cU,CU]$, with fixed gain $\kappa$. Draw fresh positive ordinates $\gamma\le T$ with weights proportional to $(\gamma^2+1/4)^{-1}$ and analytic multiplicity. A click is Bernoulli with mean $r+a\sin^2(u\gamma/2)$, where $a=1-2r>0$ and the flip rate $r$ is known. Count every raw draw, including ones ignored by a height selector. Use target lag error $0<d\le c_*U$ for a sufficiently small fixed $c_*$ and any fixed confidence greater than $1/2$. [Physical clock gap and its Poisson response](appendix-g-closed-gate-errors.md#ou-actual-geodesic-one-two-all-clock-equivalence)

For $T\ge b/U$ with a fixed $b>0$, let $R=\min(T,1/d)$. With height retained the optimal trial count has order $1/(a^2d^2R\log R)$. One adaptive selection bit per draw attains this order. For the full spectrum, the sharp counts for three height reports are

| Height report | Trial count |
| --- | --- |
| Full height or one adaptive selection bit | $1/(a^2 d\log(1/d))$ |
| One fixed binary tag for every trial | $U/(a^2 d^2\log(1/U))$ |
| Erased | $(r+aU\log(1/U))/(a^2d^2\log^2(1/U))$ |

These orders hold uniformly for $0\le r<1/2$. In the regime $T\to\infty$ with $UT$ below a sufficiently small fixed constant, the retained and erased counts are respectively
$$
 \frac{r+aU^2T^2}{a^2U^2d^2T^3\log T},
 \qquad
 \frac{r+aU^2T\log T}{a^2U^2d^2 T^2\log^2 T}.
$$
The single fixed bit for the band $(T/2,T]$ attains the retained count in this regime.

### Retained heights and adaptive selection

For two lags at separation of order $d$, the squared conditional Hellinger distance is at most $C a^2\min((d\gamma)^2,1)$. At $r\le1/4$ use data processing from the noiseless square-root probabilities $|\sin(u\gamma/2)|,|\cos(u\gamma/2)|$ and $a\ge1/2$. At $r\ge1/4$ both reported probabilities and their complements are at least $1/4$, so the bound follows from the Lipschitz derivative of the square roots. Averaging below $R$ uses the truncated second moment of order $R\log R$. The possible tail above $R=1/d$ has mass $O(\log R/R)$. Product affinity gives the stated count lower bound even with full height information.

An initial selection band $[b_0/U,2b_0/U]$, with fixed sufficiently small $b_0>0$, has weight of order $U\log(1/U)$ and a conditional click derivative of order $a/U$. It places the lag in a bracket of halfwidth $w_0=c_0U$ for arbitrarily small fixed $c_0$. In a bracket of center $v$ and halfwidth $w\le w_0$, put $R_w=\min(T,c_1/w)$. Select heights in $[R_w/2,R_w]$ where $\sin(v\gamma)$ has one sign and magnitude bounded below by a fixed positive constant. Since $vR_w$ is bounded below, such a set has a fixed positive proportion of the interval for one of its two signs. For bounded $vR_w$ this follows by continuity and compactness. For large $vR_w$ it follows by counting periods. The comparison $|u-v|\gamma\le c_1$ preserves the derivative's sign and lower bound throughout the bracket for small enough $c_1$.

There are $O(1+vR_w)$ selected intervals. The Riemann–von Mangoldt remainder across their endpoints is $O((1+vR_w)\log R_w)$, below the main count of order $R_w\log R_w$. The accepted height probability is therefore of order $\log R_w/R_w$ and the conditional derivative is at least $c_2aR_w$ in magnitude. Conditional mean error of order $aR_ww$ halves the bracket after inverting the exact conditional response. Bernoulli concentration and a bound on the number of selected hits give a raw budget of order $\log(1/p)/(a^2w^2R_w\log R_w)$ at stage failure probability $p$. Assign summable failure allowances decreasing geometrically backward from the last stage. Halving the brackets gives a geometric budget sum, also when $R_w$ saturates at $T$. The last stage has the claimed order.

### Lower bound for a fixed binary tag

The upper bound at full height uses the initial monotone band at every trial. For the lower bound with $0\le r\le1/4$, data processing permits the noiseless detector since $a\ge1/2$. Give the experiment an extra indication of the band $\gamma>1/U$, and give the exact height on its complement. The low part contributes at most $C d^2\log(1/U)/U$ to squared Hellinger distance. The high mass is $W\asymp U\log(1/U)$. Conditional on this high part, let $B$ be the fixed probability of tag one, $S$ the overall click probability, and $F$ its contribution from tag one. The four probabilities are $F,B-F,S-F,1-B-S+F$.

With $v=u/U$, the function $S(v)$ is uniformly Lipschitz. The full mean derivative in $u$ is $O(\log(1/U))$ by the Poisson formula. The low contribution has the same derivative bound by the truncated second moment and $|\sin(u\gamma)|\le C U\gamma$. Subtract and divide by $W$ to get the claim. The scaled high measure tends to $dy/y^2$ on $[1,\infty)$, giving the uniform limit $S_*(v)=\int_1^\infty\sin^2(vy/2)\,dy/y^2$ on the calibrated interval. Its second derivative is $-\sin(v)/(2v)$, so one can choose a fixed subinterval of strict monotonicity. Uniformly in $B$, choose a further subinterval of length bounded below on which $S_*$ avoids $0,1,B,1-B$ by a fixed positive margin. The same separation holds for $S$ for small $U$.

The admissible interval of $F$ has endpoints $F_-=\max(0,S-1+B)$ and $F_+=\min(B,S)$. Their active branches are fixed on this interval. Set $F=F_-+(F_+-F_-)\sin^2\phi$ with $0\le\phi\le\pi/2$. The vector of square roots of the four probabilities is uniformly Lipschitz in $(S,\phi)$. The two entries vanishing at the endpoints have roots $\sqrt{F_+-F_-}\sin\phi$ and $\sqrt{F_+-F_-}\cos\phi$. The interval width is $\min(B,1-B,S,1-S)$, so it is either constant or bounded below. The other probabilities are separated from zero by the margins in $S$. The degenerate $B=0,1$ case uses the one Bernoulli response $S$ directly.

For a step of order $d/U$ there is a pair of points with $\phi$ difference $O(d/U)$. If the continuous step difference changes sign it vanishes somewhere. Otherwise telescope it along consecutive steps inside the interval and use the bounded range of $\phi$. The selected pair also has $S$ difference $O(d/U)$, so the weighted high squared Hellinger contribution is $O(W(d/U)^2)$. This yields the fixed-tag lower bound. For $r\ge1/4$ the square-root probabilities of each conditional Bernoulli channel are uniformly Lipschitz. Apply the same step argument to the unnormalized high tag-one click mass, whose range is at most $\min(B_{\rm tot},W)$ for overall tag mass $B_{\rm tot}$. Its difference divided by $\sqrt{B_{\rm tot}}$ is $O(d\sqrt{\log(1/U)/U})$. Relabel so $B_{\rm tot}\le1/2$. The low tag mass uses Cauchy–Schwarz with the truncated second moment, and the other tag uses the full click derivative. The reported mean differences carry a factor $a$, giving the uniform bound even as $r$ tends to $1/2$. An independently randomized fixed tag enters these arguments through its conditional tag probability at each height.

### Erased heights, cutoff and angle accuracy

Erasing full heights gives a Bernoulli mean $r+a m(u)$ with $m(u)\asymp U\log(1/U)$ and derivative of order $\log(1/U)$ for $m$, by the Poisson derivative. The ratio of squared mean difference to the local variance supplies the two-point information bound and a sample-mean inverse attains it. Below the oscillation cutoff, the ideal click probability and its lag derivative are respectively of orders $U^2\gamma^2$ and $U\gamma^2$. The height-conditional squared Hellinger distance at separation $d$ has order $a^2 U^2d^2\gamma^4/(r+aU^2\gamma^2)$. Its average has the order given by the top half of the height band, using the zero count and the increasing ratio $\gamma^2/(r+aU^2\gamma^2)$. Conditional mean inversion on that half-band attains the retained rate. The unconditional mean and derivative have orders $r+a U^2T\log T$ and $a U T\log T$, yielding the erased rate below the cutoff.

At fixed exact raw fourth-zero scalar and known length, the connector half-angle has derivative of order $L$ in the actual lag, and the joint half-angle vector is Lipschitz at that scale. Thus absolute angle precision $\nu$ corresponds to $d\asymp \nu/L$. For example $\nu=L^4$ gives full-spectrum clock-trial orders $L^{-3}/\log(1/L)$ with adaptive height selection, $L^{-4}/\log(1/L)$ with one fixed bit, and $L^{-6}/\log^2(1/L)$ with erased heights and fixed positive flip rate. [Exact local angle fibre](#ou-fixed-base-scalar-shape-recovery)

### Sharp cutoff for a fixed tag and erased height {#ou-fixed-base-prefix-sharp-cutoff}

The fixed-tag and erased-height rates above extend to every $T\ge b/U$, uniformly over $0\le r<1/2$. Thus the two counts have orders
$$
 \frac{U}{a^2d^2\log(1/U)}
 \qquad\text{and}\qquad
 \frac{r+aU\log(1/U)}{a^2d^2\log^2(1/U)}.
$$
The cutoff is held fixed across the unknown-lag alternatives and may depend on the known scale $U$.

For $u\in[cU,CU]$ use $x=e^u<3/2$ in the inclusive Landau estimate. Its nearest prime power is $2$, and the resonance integral is bounded since $\log(x/2)$ stays away from zero. The critical-line input converts the power sum to $\sum_{\gamma\le t}m_\gamma e^{iu\gamma}$, bounded by $O(\log^2(3t)+U^{-1}\log(2t))$. Partial summation against $t/(t^2+1/4)$ shows that the derivative sum on $H<\gamma\le T$ is bounded by
$$
 O\!\left(\frac{\log^2(3H)+U^{-1}\log(2H)}{H}\right),\qquad T\ge H\ge 1/U.
$$
Below $1/U$, use $|\sin(u\gamma)|\le CU\gamma$ and the truncated second moment. The total derivative of $m_T(u)=\mathbb E_T\sin^2(u\gamma/2)$ is $O(\log(1/U))$. The full derivative series converges uniformly at fixed $U$ by the tail estimate. [Sharp Landau cutoff](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff)

For the fixed tag, the previous small monotone band supplies the upper bound. When $T\le A/U$ for a fixed $A$, the retained-height lower bound already has the required order. When $T\ge A/U$ for a sufficiently large fixed $A$, the high part $\gamma>1/U$ has probability of order $U\log(1/U)$. Its unnormalized click derivative is $O(\log(1/U))$, so the high conditional total success as a function of $v=u/U$ is uniformly Lipschitz. The proportion of the full high part omitted by the cutoff is at most a constant times $1/A$ for small $U$, by the tail bound $O(\log T/T)$. The high conditional success is therefore uniformly close to the full high-part limit $\int_1^\infty\sin^2(vy/2)\,dy/y^2$. The fixed-length interval used above to keep this limit away from $0,1,B,1-B$ still works for the truncated success, where $B$ is one high tag mass. The same four-probability square-root parametrization and sign-or-telescope argument give a pair of lags at distance $3d$ with squared Hellinger distance $O(a^2d^2\log(1/U)/U)$ at small flip rates. At $r\ge1/4$, the total derivative bound controls the complementary cell in the original sign-or-telescope argument for one high cell. This gives the same bound and completes the fixed-tag lower proof.

For the erased observation, $m_T\asymp U\log(1/U)$ by retaining a small monotone band below $b/U$ for the lower bound and the full mean for the upper bound. The derivative is positive of order $\log(1/U)$. For $b\le UT\le A$, scale $y=U\gamma$. The zero-count measures $(U/\log(1/U))\sum m_\gamma\delta_{U\gamma}$ converge on bounded intervals to $dy/(2\pi)$ with uniform increments on compact intervals away from zero, by the counting remainder. The derivative contribution below $y=\epsilon$ is $O(\epsilon\log(1/U))$ by the truncated second moment. Partial summation on $[\epsilon,A]$ then gives the uniform limit
$$
 \frac{m_T'(vU)}{\log(1/U)}
 =\frac1{4\pi Z}\int_0^{UT}\frac{\sin(vy)}y\,dy+o(1).
$$
The sine integral is positive at every positive endpoint by pairing its alternating half-waves with decreasing weight. It has a uniform positive lower bound on the compact range in question, and at $UT=A$ it remains bounded below as $A$ increases. For $T\ge A/U$, compare the unnormalized derivative at $T$ to that at $A/U$ by the Landau tail estimate. The difference is $O(\log(1/U)/A)$ for fixed $A$ and sufficiently small $U$, so the positive bound persists. The normalizers are uniformly comparable to $Z$.

An erased Bernoulli mean $r+a m_T$ therefore changes by order $ad\log(1/U)$ over lag separations of order $d$. The square-root comparison supplies the two-point lower bound with denominator $r+aU\log(1/U)$. Inverting the empirical mean and using its Bernoulli variance gives the matching count.

### Preannounced height tags {#ou-fixed-base-prefix-preannounced-height-tags}

In the same lag experiment, allow the binary height rule to vary between trials and require the whole schedule to be chosen before sampling. The decoder knows the rule used on each draw. Shared randomness independent of the observations and lag is allowed. Fix $r_0>0$. For $r_0\le r<1/2$, $T\ge b/U$, and $0<d\le c_*U$, the optimal raw draw count has order
$$
 \frac{U}{a^2d^2\log R},
 \qquad R=\min(T,1/d).
$$
The constants are uniform in $d,T,r$. The schedule constructed below attains this bound for every $0\le r<1/2$. Compared with the adaptive selector, the count increases by a factor of order $UR$. For the full spectrum the factor is $U/d$.

For the lower bound compare $u$ and $u+h$ with $h=3d$, averaging $u$ over a fixed subinterval of length proportional to $U$ with both lags admissible. Let $\alpha(\gamma)$ be the tag-one probability, $B=\mathbb E\alpha$, $p_u(\gamma)=\sin^2(u\gamma/2)$, and $F_\alpha(u)=\mathbb E(\alpha p_u)$. The two tag probabilities agree under both lags. Conditional click probabilities are bounded away from zero and one. The one-draw squared Hellinger distance is at most a constant times
$$
 a^2\left(\frac{|\Delta F_\alpha|^2}{B}
       +\frac{|\Delta F_{1-\alpha}|^2}{1-B}\right),
 \qquad \Delta F_\alpha=F_\alpha(u+h)-F_\alpha(u),
$$
with zero contribution from an empty cell. On heights $\gamma<1/U$, Cauchy–Schwarz and $|\Delta p|\le h\gamma/2$ bound the squared contribution divided by $B$ by $O(h^2\log(1/U)/U)$ using the truncated second moment.

On higher heights $\Delta F_\alpha$ is the real part of a Fourier sum with coefficients $\alpha(\gamma)(1-e^{ih\gamma})\mu_T(\{\gamma\})/2$, where $\mu_T$ is the sampled height law. Partition the frequencies into intervals $I_j=[j/U,(j+1)/U)$, $j\ge1$. Write $A_j$ for the sum of absolute coefficients in a bin and $B_j=\int_{I_j}\alpha\,d\mu_T$. A normalized Gaussian of scale $U$ dominates a constant times the uniform averaging density on the chosen lag interval. Its Fourier transform bounds the absolute coefficient-pair kernel between bins $j,k$ by $\exp[-\max(|j-k|-1,0)^2/4]$. This matrix has bounded row sums. By $2A_jA_k\le A_j^2+A_k^2$, the averaged squared sum is $O(\sum_j A_j^2)$. Absolute summability justifies this expansion at infinite cutoff.

Cauchy–Schwarz gives $A_j^2\le C B_j\mu_T(I_j)\min(1,h(j+1)/U)^2$. At $x=j/U$, the zero-count main term and remainder give $\mu_T(I_j)\le C\log(2+x)/(Ux^2)$, also for a bin truncated by $T$. Multiplying by the squared minimum gives $O(h^2\log R/U)$ uniformly. Below $1/h$ the factor $x^2$ cancels, while above $1/h$ the bound decreases as $\log(2+x)/x^2$. Summing $B_j\le B$ bounds the averaged high-height contribution divided by $B$. The complementary tag cell has the same bound. Thus the mean squared Hellinger distance per draw is $O(a^2d^2\log R/U)$. Sum over the schedule by subadditivity of product squared Hellinger distance. For a randomized schedule include its seed in the transcript and integrate the conditional bound. Some common pair of lags at separation $3d$ therefore has transcript squared Hellinger distance at most $Cna^2d^2\log R/U$. An estimator achieving accuracy $d$ with fixed success above $1/2$ distinguishes this pair with that success probability. The total variation bound in terms of Hellinger distance yields the count lower bound.

For the upper bound, first use the small monotone band of the adaptive construction to localize to radius $w_0=\kappa U$. At each deterministic radius $w=w_0,w_0/2,\ldots$, preassign two batches of trials. The height intervals have centers $G=\min(T/2,\beta/w)$ and $G+e/U$ and common radius $\eta/U$. Choose $e\le b/8$ with $Ce\le\pi/8$, put $\theta=ce/3$, and take $C\eta\le\theta/4$ and $\eta<e/2$. Choose $\beta,\kappa>0$ so that $\beta+\kappa(e+\eta)\le\theta/4$ and $\beta/\kappa\ge2(e+\eta)$. Both intervals lie in $(0,T]$ and have mass of order $\log G/(UG^2)$. Indeed their main zero count is of order $\eta\log G/U$, while the endpoint remainder is $O(\log G)$.

Given the decoder's bracket center $v\in[cU,CU]$, the central phases of the two bands differ by a number in $[ce,Ce]$. At least one phase is at distance $\theta$ or more from $\pi\mathbb Z$. On that interval, for every lag in the bracket, the phase moves by at most $C\eta+w(G+(e+\eta)/U)\le\theta/2$ from the central phase. The conditional click derivative in the chosen band keeps its sign and has magnitude of order $aG$. The two preassigned batches give fresh samples, so binomial and conditional Hoeffding bounds yield mean precision of order $aGw$ for the chosen band with stage failure probability at most $p$. Inversion on the bracket halves its radius. The two batches cost $O(U\log(1/p)/(a^2w^2\log G))$ raw draws. Assign failure probabilities decreasing geometrically backward from the last stage. Going back $j$ stages multiplies $w^{-2}$ by $4^{-j}$ and decreases $\log G$ by at most $j\log 2$. The last stage has $w\asymp d$ and $G\asymp R$, so the sum, including the initial localization, has the asserted order. Each trial uses a predetermined interval tag and the decoder alone uses the preceding localization.

### Erasing the gate under the full Poisson weights {#ou-native-gate-poisson-erased-tag}

Use the same 24 calibrated gates and actual matched routes. Draw one positive critical-line ordinate with analytic multiplicity and probability proportional to $(\gamma^2+1/4)^{-1}$. Read the six prime signs at the sampled height, accept the gate when its trigrams differ in two positions, and report only the exact dyadic prefix class. The acceptance probability is between $0.299$ and $0.309$. With equal route priors, the optimal success probability after acceptance is between $0.648$ and $0.677$. The class with zero on the middle axis favors the three-leg route. The other two classes favor the two-leg route. These bounds use the width-$1/2$ Poisson law and sharp signs. [Poisson weight normalization](appendix-g-closed-gate-errors.md#ou-actual-geodesic-one-two-rh-phase)

Write $A$ for the accepted mass before dividing by the total positive weight $Z=(2+\gamma_{\rm E}-\log(4\pi))/2$. For each axis $i$, let $d_i$ be the weight with source axis $i$ minus that with target axis $i$. The two conditional observation laws have signed difference $d_i/A$. The source axis is the unique position where the two trigrams agree. The product of the source trigram signs is the parity of the proper signed permutation's axis permutation. The source position and parity identify the image of the second axis, which is the target position.

The first 6,000 Platt ordinates suffice to bound these quantities. Enclose each tabulated five-place ordinate by radius $10^{-5}$ and evaluate the cosine signs and Poisson weights with interval arithmetic. Every sign is fixed on its interval. The missing mass $U$ obtained by subtracting the enclosed catalogue weight from $Z$ is less than $2\times10^{-4}$. For the catalogue acceptance $A_0$ and differences $d_i^0$, the bounds give $d_1^0+U<0$, $d_2^0-U>0$ and $d_3^0+U<0$, with axes numbered from one. Any omitted accepted mass $t\le U$ changes each difference by at most $t$ and changes the acceptance to $A_0+t$. Therefore the total variation, which is $d_2/A$, lies between
$$
 \frac{d_2^0-U}{A_0+U}
 \quad\text{and}\quad
 \frac{d_2^0+U}{A_0+U}.
$$
Here the upper quotient uses that $(d_2^0+t)/(A_0+t)$ increases with $t$. The interval replay bounds these quotients by $0.296$ from below and $0.354$ from above. Success is half of one plus the total variation. The same calculation bounds $A/Z$ using $A_0\le A\le A_0+U$. This gives a definite imbalance under the full Poisson preparation, where the first ordinates carry fixed positive mass. Its size is determined by the sampling law, despite the exact terminal match for every selected configuration. [Platt ordinate catalogue](https://www.lmfdb.org/zeros/zeta/list?N=1&limit=6000&format=plain) · [Catalogue verification](https://www.lmfdb.org/zeros/zeta/Reliability)

A noiseless binary gate tag has optimal success in $(0.910,0.925)$ for this same Poisson experiment. More generally, with arbitrary nonnegative gate weights and equal priors, let $m$ be the least weight of nine two-edge sets on the three axes. The sets are the two outgoing edges of an axis, its two incoming edges, and the two opposing edges joining the other axes. The optimal binary-tag error is $m/(2A)$.

For a fixed decoder, each bit selects a subset of axes on which it predicts the three-leg route. The directed cut from this subset to its complement consists of the ordered pairs it classifies correctly for both hypotheses. A gate may receive either bit. Two disjoint cuts cover four edges, and their omitted two-edge set is one of the nine listed. If the two cuts overlap and differ, their union is a transitive tournament on three axes and is contained in a union of two disjoint cuts. A repeated or empty cut also extends to two disjoint cuts. This bounds the correctly classified weight for both hypotheses by $A-m$. Conversely, each of the nine two-edge sets is the complement of two disjoint cuts. With those cuts, a missed edge can choose a bit that correctly classifies one of its two hypotheses. This follows directly for two singleton cuts, two complements of singleton cuts, or a singleton and its own complement. The corresponding cost is half of the omitted edge's probability. Thus the lower bound is attained. For the certified catalogue, only the incoming edges of the middle axis and the outgoing edges of the first axis can minimize the omitted mass. Each beats the other seven even after adding the full unknown weight $U$. Bounding the smaller of their weights gives the displayed success interval.

## Unknown gain in the scaled RH prefix measurement

`ARGUED` Take the actual terminal-matched pair of routes with $A=2/3$, $C_*=1/3$, and $\langle U,k\rangle^2=1/2$. At $s=1/6$ their prefix clocks have the form $C_j(L)=L^2 a_j(L)$ with positive limits $a_j(0)$ and $a_3(0)>a_2(0)$. The limiting meridian direction cosines have squares $1/10$ for the triple and $2/5$ for the pair. The normal metric $K_t I+(2-K_t)U\otimes U$ gives
$$
\frac{a_3(0)}{a_2(0)}=\frac{9K_t+2}{6K_t+8},\qquad
a_3(0)-a_2(0)=\frac{K_t-2}{240}.
$$
[Actual matched arcs and prefix clock](appendix-g-closed-gate-errors.md#ou-actual-geodesic-one-two-all-clock-equivalence)

Allow the nominal phase gain to be $h/L^2$, with a single unknown multiplicative calibration $g\in[g_-,g_+]$ where $0<g_-\le g_+$. Under the same critical-line Poisson law, the mean cosine at the prefix is $F(hg a_j(L))$. Choose $h>0$ so all such arguments lie in an interval on which $F$ is strictly decreasing. This is possible by the derivative in the small-delay formula.

For a single unknown route and no known reference, the two possible product ranges are $[g_-a_2(L),g_+a_2(L)]$ and $[g_-a_3(L),g_+a_3(L)]$. If they overlap, one route at one admissible calibration and the other at another admissible calibration have identical phase statistics at every nominal gain. Conditional on any shared ordinate, all gains act on the same product. This also gives identical joint laws for adaptive gains chosen from previous phase observations. If the product ranges are disjoint, one scaled mean already separates them. Its exact interval gap is $F(hg_+a_2(L))-F(hg_-a_3(L))$, and a deterministic additive error less than half that gap suffices. The strict leading separation criterion is $g_+/g_-<(9K_t+2)/(6K_t+8)$. For a symmetric relative calibration budget $g_\pm=1\pm\delta$ this is
$$
\delta<\frac{3K_t-6}{15K_t+10}.
$$
For the fixed scaled $h$, equality in the leading criterion gives a limiting gap of zero.

Now allow one known reference exposure $rL^2$ with $r>0$, subject to the same unknown $g$ and the same scaled nominal gain. Choose $h$ so the prefix and reference arguments all lie in a compact positive interval where $|F'|\ge D>0$. Compare the two means $(F(hgr),F(hg a_j(L)))$. Write $a=a_2(L)$ and $b=a_3(L)$ at the length under test. Before applying $F$, the exact minimum separation of the two product curves in maximum norm is
$$
d_*=\max\left\{\frac{g_-(b-a)r}{r+a},\ g_- b-g_+ a\right\}.
$$
For a pair calibration $g$ and a triple calibration $g'$, the two product differences are $r|g-g'|$ and $|g'b-ga|$. The lower bounds follow from $g'(b-a)\le|g'b-ga|+a|g-g'|$ and $g'b-ga\ge g_-b-g_+a$. For equality choose $g'=g_-$ and
$$
g=g_-+\min\left\{g_+-g_-,\frac{g_-(b-a)}{r+a}\right\}
$$
The mean value inequality gives a separation at least $Dh d_*$ for the two mean curves. This is uniformly positive as $L$ tends to zero. If $d_0$ is any common lower bound on their separation, error less than $d_0/2$ suffices by distance to the two feasible curves. For independent ordinate draws between trials, the two bounded cosines may use the same ordinate within each trial. Hoeffding's inequality and a union bound show that $18d_0^{-2}\log(4/\eta)$ draws suffice at failure probability $\eta$, using a per-mean tolerance $d_0/3$.

If the reference coefficient is unknown in a band $[r_-,r_+]$ with $0<r_-\le r_+$, choose $h$ for the enlarged interval of arguments. The exact minimum product-coordinate distance becomes
$$
d_{\rm band}=\max\left\{0,\ g_-b-g_+a,\
                   \frac{g_-(r_-b-r_+a)}{r_-+a}\right\}.
$$
For given calibrations $g,g'$, the reference products lie in $[gr_-,gr_+]$ and $[g'r_-,g'r_+]$. If both product discrepancies are at most $d$, then $gr_-\le g'r_++d$ and $g'b-ga\le d$. Their combination gives $g'(r_-b-r_+a)\le(r_-+a)d$. The direct prefix bound is $g_-b-g_+a$. For the reverse inequality, set $g'=g_-$ and take
$$
g=\min\left\{g_+,\,\frac{g_-b}{a},\,\frac{g_-(b+r_+)}{a+r_-}\right\}.
$$
This value is at least $g'$. Choose reference products at minimum interval distance. If the intervals are disjoint their gap is $gr_--g'r_+$, and otherwise it is zero. The chosen $g$ attains the largest of the three lower bounds. Exact ambiguity requires both $g_+/g_-\ge b/a$ and $r_+/r_-\ge b/a$. When one inequality is strict in the separating direction at the limit, the scaled mean has a uniform positive two-coordinate margin from $Dh d_{\rm band}$.

For a finite height cutoff let $q_T$ be the omitted probability under the normalized positive-ordinate Poisson law. Its conditional cosine mean $F_T$ satisfies $\sup_x|F_T(x)-F(x)|\le 2q_T$, since the removed and retained means both lie in $[-1,1]$. If the positive-zero count satisfies $N(t)\le C_N t\log t$ for $t\ge T\ge2$, partial summation of the Poisson weights gives $q_T\le 2C_N(\log T+1)/(Z_\beta T)$, where $Z_\beta$ is the sum of the positive-ordinate Poisson weights. The truncated candidate curves are therefore separated by at least $Dh d_{\rm band}-4q_T$. Choosing a cutoff that keeps this bound positive preserves a uniform noise and sampling budget for small routes.

The reference scale can be optimized for this guaranteed margin. Fix a reference ratio $\Lambda=r_+/r_-\ge1$ and an argument cap $X$ with $|F'|\ge D_X>0$ on $(0,X]$. With $h=X/(g_+\max(b,r_+))$, the guaranteed separation is $X D_X/g_+$ times $d_{\rm band}/\max(b,r_+)$. The direct prefix term is maximized whenever $r_+\le b$. For the reference term, the ratio $r_-/(r_-+a)$ grows up to $r_+=b$, while beyond this point dividing by $r_+=\Lambda r_-$ makes the ratio decrease. Thus $r_+=b$ maximizes the guaranteed separation simultaneously for both terms. Its value is
$$
\frac{X D_X}{g_+}
\max\left\{0,\frac{g_-b-g_+a}{b},\frac{g_-(b-\Lambda a)}{b+\Lambda a}\right\}.
$$
The same choices at the limiting $b=a_3(0)$ give that limiting guarantee for shrinking routes.

For the width-$1/2$ law there is an explicit common cap $X=1/64$ with $D_X=1/(4Z)$. Put $t=x/2$ in the exact formula for $F(x)$ before the first Mangoldt ramp. Differentiating gives
$$
4Z F'(x)= e^t(\gamma_{\rm E}-1-2t)+e^{-t}(1+\log(2\pi)-t)
  +\cosh t\log(2\sinh t)-\sinh t\log(2\cosh t).
$$
For $0<x\le1/64$, the first and last terms are nonpositive, and the second is less than three. Moreover $2\sinh t\le x/(1-t)\le2/127<1/63$. Since $e^4<63$, the logarithm is less than $-4$. Multiplying it by $\cosh t\ge1$ preserves that upper bound. Thus $-F'(x)>1/(4Z)$ throughout the stated interval. [Exact pre-ramp phase formula](appendix-g-closed-gate-errors.md#ou-actual-geodesic-one-two-rh-phase)
