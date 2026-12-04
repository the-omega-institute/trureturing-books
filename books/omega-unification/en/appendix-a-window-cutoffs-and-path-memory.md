# D.9 Spectral Cutoffs and Three-Time Path Memory {#ou-app-window-derivations}

The [smoothing-window experiments](ch03-s04-s11-composable-smoothing-windows.md#window-composable-prime-windows) compare a gate word and its reversal. This appendix derives the error from a finite spectral cutoff and the number of independent records needed to distinguish two label clocks at a path junction.

## The truncated zero spectrum near critical bandwidth {#ou-app-window-tail}

[Prime-power weights at critical spectral bandwidth](appendix-a-prime-weights-at-critical-bandwidth.md). The cutoff also affects sequential clock projections, as in the [last-pass waist reading](appendix-a-prime-weights-at-critical-bandwidth.md#ou-unread-waist-terminal-pass) and the [arrival filter for matching binary records](appendix-a-prime-weights-at-critical-bandwidth.md#ou-waist-binary-tie-arrival-filter).

<a id="ou-appc-pooled-direction-bins"></a>

**A fixed window for three signed duration bins.** With fixed window width and shrinking bin spacing, direction differences can cancel in the pooled report. Take $0<h\le1/1024$ and assign mass $1/6$ to each mirror point $\pm jh$ in three duration bins ($j=1,2,3$). A second preparation adds $\pm d_j$ at those points, with $d=(5,-4,1)/60$. The two preparations have the same duration distribution, zero mean and the same second moment. Their one-dimensional transport distance is $W_1=h/5$, obtained by integrating the absolute cumulative mass difference over the five intervening intervals. Keeping the bins separate fixes the duration in each bin and still allows its direction probabilities to vary.

`ARGUED / CERT` Let $\mu$ put mass $\Lambda(n)/\sqrt n$ at each of $\pm\log n$ for $n\ge2$. Use the peak-one kernel $K(u)=(1-u^2/w^2)_+^6$ of fixed half-width $w=1/16$. Put $M=\sum_\gamma(1/4+\gamma^2)^{-1}$, counting both signs of the zero ordinates with multiplicity. The full pooled report convolves the preparation's displacement law with $\mu$ and $K$ and divides by $M$. Writing $zf(s)=f(s-h)$, the signed mass difference gives the shift operator $z^{-3}(z+1)(z-1)^5/60$. The maximum absolute gap over $s\in[1/2,17/8]$ is therefore at most $78336(h/w)^5/M$. At $s=\log 2+w/2$ only the prime 2 contributes, and the kernel's fifth derivative is nonzero. The gap is consequently of exact order five. Separate bin reports retain nonzero first-order gaps at the same point. Along this family of shrinking bin spacings, any Lipschitz constant for recovery of the displacement law from pooled reports grows at least as fast as $h^{-4}$.

As in Stepanov's construction of high-multiplicity zeros, first make the low-order moments vanish and then check the first surviving term. The frozen classical RH theorem gives $\operatorname{Re}\rho=1/2$. The frequencies in the [positive-delay explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) are the ordinates $\gamma=\operatorname{Im}\rho$. For the difference between preparations, restricting to $|\gamma|\le T$ ($T\ge2$) leaves a zero tail of $O_w(h^5\log(2+T)/T)$ in units multiplied by $M$, since the kernel spectrum decays as $|\gamma|^{-7}$ and the shift factor is at most $h^5|\gamma|^5/30$. Identifying the directed delays of actual orthogonal routes with these preparation laws requires an independent calibration. [Stepanov construction](https://github.com/the-omega-institute/riemann-hypothesis-book/blob/7fe3e8cd6906a12c5dc4158d5c8e7842cc2cda0c/books/riemann-hypothesis/zh/ch03-differentiating-integers.md#sec-ch03-stepanov) · [Exact differences, leading term and executable check](https://github.com/the-omega-institute/trureturing-books/issues/1671#issuecomment-7289641772)

## Calibrating arithmetic scores across the projective seam

Scores from one triangular window can distinguish direct and folded arcs with the same projective reading. Find the threshold at the worst report, then bound the errors from the zero cutoff and the reference measurements.

### Three-label score thresholds across the projective seam {#ou-wrapped-fold-algebraic-score}

**Hand derivation.** Use the [phase bands and native comparators in the main text](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#ou-fold-overlap-vertical-margin). Set $F=(\pi-D-\eta)/2$. When $F\le\epsilon<u$, it suffices to check the three-label reports $\theta\in T=[\pi-D-\epsilon,\eta+\epsilon]$ and their reflections. The three physical phase intervals are
$$
I_0=[\max(-\eta,\theta-\epsilon),\eta],\qquad
I_+=[u,\min(D,\theta+\epsilon)],\qquad
I_-=[-D,\min(-u,\theta+\epsilon-\pi)].
$$
A report shared by just the two folds has normalized half-gap at least $b\sin u$ with the sine comparator. An ordinary direct–fold overlap has half-gap $H_{\rm df}$ from the nearest phases $\eta,u$. The wrapped three-label reports also admit this pair, so their optimum is at most $H_{\rm df}<b\sin u$.

At fixed $\theta$, the slope $d$ maps each phase interval to a score interval. For each score order take the smaller of the two adjacent gaps and maximize over the slope diamond. Denote half the resulting gap by $H(\theta)$. Sine gives a positive gap, so a maximizing slope can lie on the boundary. Write each edge as $d=(\sigma_x a(1-s),\sigma_y bs)$ for $0\le s\le1$ and $\sigma_x,\sigma_y=\pm1$. Put $\rho(s)=\sqrt{a^2(1-s)^2+b^2s^2}$.

For a short arc with unit endpoints $P,Q$, a nonzero direction $z$ lies in the arc when $\det(P,z)\ge0$, $\det(z,Q)\ge0$ and $(P+Q)\cdot z\ge0$. The last test also handles $P=Q$. Each upper score endpoint is therefore the maximum of the two endpoint scores and $\rho(s)$ when $d$ passes the direction test. For the lower endpoint use the minimum and include $-\rho(s)$ when $-d$ passes.

For one report the direction tests and endpoint score comparisons split $s$ at linear breakpoints. On each piece the adjacent gaps have the form $A+Bs+C\rho(s)$. Evaluating the smaller gap at segment endpoints, branch crossings and stationary points gives $H(\theta)$. Crossing and stationary equations reduce to at most quadratic equations after squaring, with candidate roots checked in the original equations. When $\epsilon=F$, $T$ is a point and these steps give the exact threshold.

To cover all of $T$, split at changes of clipping and set $w=\tan(\theta/2)$. After clearing positive denominators, the direction, gap and radius conditions are polynomial. For each report $w$ require a slope on some edge and a score order whose eligible endpoint and extremal scores give adjacent intervals at least $2h$ apart. With real algebraic sines and cosines for the endpoints and shifts, real quantifier elimination finds the largest such $h$. This equals $H_*=\min_T H(\theta)$. Continuous interval endpoints give an attained minimum. The exact score condition is $\delta<D_QH_*$, with a shared score at equality in a worst report.

For instance take $\eta=\pi/12$, $m=M=5\pi/12$, and $\epsilon=F=5\pi/24$. In units of the same $D_Q$, the optimal half-gap is about $0.08342298$, and the sine comparator gives about $0.07590079$. The maximizing slope uses both components. [Piecewise equations, quantifier elimination and the closed example](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7303318792)

### Bounding the score threshold with a finite report grid and zero cutoff {#ou-wrapped-fold-margin-certificate}

**Hand derivation.** Under the short-arc conditions above, $T$ and all phase intervals are nonempty. Take a finite grid in $T$ with covering radius $r$. Compute each grid value of $H(\theta)$ within error $e$ and write $\widehat H$ for the smallest computed value. Then
$$
H_{\rm lo}=\max(0,\widehat H-e-2a\sin(r/2))\ \le H_*\le\
H_{\rm hi}=\widehat H+e.
$$
Moving the report angle by $t$ moves each phase interval endpoint by at most $t$. Clamp an original phase to the new closed interval. The two unit phase vectors have chord distance at most $2\sin(t/2)$. Each slope has Euclidean norm at most $a$, so every upper or lower score endpoint changes by at most $2a\sin(t/2)$. Each adjacent half-gap has the same bound, which is preserved when optimizing over score orders and slopes. For a uniform grid containing both ends, $r$ is half the mesh spacing. A singleton interval has $r=0$.

In the [same triangular-window experiment](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#ou-fold-overlap-vertical-margin), let $D_Q=R_Q(2)-R_Q(-2)$, and let $D_\infty$ denote the same difference using all zeros. The window constants $M,S,d,g$ are positive. Set readings at $|\gamma|>Q$ to zero, using the original sampling distribution and the same normalization $MS$. The real part of every nontrivial zero is $1/2$ by the [frozen critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis). For $Q\ge4096$ and $Q>Y$, partial summation with the positive-ordinate count $N_+(t)\le t\log t$ gives $\sum_{\gamma>Q}\gamma^{-4}\le4Q^{-3}((\log Q)/3+1/9)$. The product of the two squared sinc windows is at most $16/(d^2g^2|\gamma-Y|^4)$. Count both signs of the ordinates and bound the absolute difference of the two endpoint cosines by $2$ to obtain
$$
|D_\infty-D_Q|\le E_Q=
\frac{256}{MS\,d^2g^2(1-Y/Q)^4Q^3}
\left(\frac{\log Q}{3}+\frac19\right).
$$
This bound applies to the two fixed lags and is of order $O(\log Q/Q^3)$.

Let $c>0$ be the established lower secant slope for this experiment. The full-spectrum threshold $D_\infty H_*$ lies in
$$
[\max(4c,D_Q-E_Q)H_{\rm lo},\ (D_Q+E_Q)H_{\rm hi}].
$$
The truncated threshold lies in $[D_QH_{\rm lo},D_QH_{\rm hi}]$. A score error strictly below the corresponding lower endpoint allows classification for all admissible reports. At or above the upper endpoint a shared report and score are possible. [Derivation of the grid and fixed-lag tail bounds](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7303685903)

### The decision threshold with two noisy reference scores {#ou-wrapped-fold-noisy-references}

**Derivation within the model.** Keep the three phase bands. Choose a slope after seeing the projective line report and before reading the arithmetic scores. The click probability is $p=1/2+d_x\cos\phi+d_y\sin\phi$. The same triangular window gives no-click and click reference means $A$ and $A+D$, and route mean $A+Dp$. The instrument reports all three means, each with an independently admissible error of at most $\delta$. Let $A$ lie in an interval of radius $\beta$ and let $D$ range independently over $[D_-,D_-+w]$, where $D_->0$. An unbounded offset has $\beta=\infty$.

For $0\le p<q\le1$, two candidate routes can give the same three scores exactly when
$$
D_-(q-p)\le 2\delta+x_0+p\min(w,2\delta-x_0),
\qquad x_0=\min(2\beta,2\delta).
$$
Compare two parameter choices and put $x=A-A'$ and $s=D-D'$. The reference scores require $|x|\le x_0$ and $|x+s|\le2\delta$. For $s\le0$ we have $x+ps\le x_0$. For $s\ge0$ we have $s\le\min(w,2\delta-x)$, and the resulting upper bound is nondecreasing in $x$. The route mean difference $x+ps-D'(q-p)$ must be at least $-2\delta$, so $D'\ge D_-$ gives the necessary bound. To attain the bound, take $x=x_0$, $s=\min(w,2\delta-x_0)$ and $D'=D_-$. If the inequality holds, all three mean differences for this choice lie in $[-2\delta,2\delta]$. Their coordinatewise midpoints give a shared report.

For a fixed projective report and slope, check the nearest endpoints of adjacent ordered probability intervals. If $\beta\ge\delta$, ambiguity reduces to $D_-(q-p)\le4\delta$. Optimizing over slopes and reports in the wrapped range gives the strict condition $\delta<D_-H_*/2$, with a shared report at equality. With known gain $D$, the strict condition at any offset radius is $\delta+\min(\beta,\delta)<DH_*$. Knowing the offset as well recovers $\delta<DH_*$.

For full-spectrum calibration, center the offset interval at $A_Q=R_Q(-2)$. The tail at one fixed lag contains one cosine, so $|A_\infty-A_Q|\le E_Q/2$. The [frozen critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) locates the zeros in the spectral sum. The same zero count and normalization as above then enclose the calibration with $\beta=E_Q/2$, $D_-=\max(4c,D_Q-E_Q)$ and $D_-+w=D_Q+E_Q$. The shared-report construction applies to the rectangle model with independently variable offset and gain. If a joint feasible set is available, take both parameter choices from that set and test whether all three absolute differences can be at most $2\delta$. With fixed probabilities and a polytope of feasible parameters, this is a linear feasibility test. [Derivation, equality witnesses and exact examples](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7304336604)

The two fixed-lag tails also give intervals for the two reference means themselves. Put $B=A+D$ and $B_Q=R_Q(2)$. Let $A$ and $B$ vary in intervals of radius $\beta$ centered at $A_Q$ and $B_Q$, respectively. This model preserves the constraint $D=B-A$ between offset and gain. Taking $\beta=E_Q/2$ encloses both full-spectrum means. For $D_Q=B_Q-A_Q>2\beta$, write $h=q-p$ and $X=2\min(\beta,\delta)$. Subject to both reference readings being shared, the largest route mean difference is $-h(D_Q-2\beta)+(1-h)X$. It is attained by $A=A_Q+\beta$, $A'=A-X$, $B'=B_Q-\beta$ and $B=B'+X$. This maximum is at most $2\delta$, so a shared report exists exactly when it is at least $-2\delta$.

Use the worst adjacent probability gap $2H_*$ in this criterion. For $\delta\ge\beta$, strict classification requires $\delta+\beta<D_QH_*$. For $\delta\le\beta$, it requires $\delta<H_*(D_Q-2\beta)/(2(1-H_*))$. The two conditions agree at $\delta=\beta$. Equality allows a shared report. The classification guarantee applies to the full-spectrum calibration, with equality witnesses constructed within the stated reference intervals. [Exact separation under two reference intervals](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7304416888)

The worst-case thresholds in both calibration models also hold when the observer reads the references before choosing a slope. In each equality construction the midpoint reference reports are independent of the slope and of $p,q$. Presenting this common pair fixes the chosen slope. If its adjacent probability intervals admit a shared report, the midpoint of the two route means gives the third common reading. Any finite number of repeated reference readings can repeat the same midpoints, so the threshold also holds when the errors on successive readings are independently admissible. [Shared-report witness for adaptive comparison](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7304992485)

### How many reference readings does common drift require? {#ou-wrapped-fold-common-offset}

**Derivation within the model.** Choose a native comparator after the projective line report. The route has click probability $p=1/2+d_x\cos\phi+d_y\sin\phi$. The instrument adds one unknown real bias to the no-click reference, click reference and route means. Absorb the original no-click mean into this bias. The three ideal readings are $A,A+D,A+pD$, where $A$ is any real number and $D\in[L,U]$ with $0<L\le U$. Residual errors in the three reports can vary independently and have respective absolute bounds $\delta_0,\delta_1,\delta_R$.

A route reading alone can be shared by adjusting the common bias. With just the no-click reference, the ideal difference between route and reference lies in $[Lp,Up]$, with error at most $\delta_0+\delta_R$. Two states with $p<q$ share a report exactly when $Lq-Up\le2(\delta_0+\delta_R)$. With just the click reference, subtract the route from the reference to get $L(1-p)-U(1-q)\le2(\delta_1+\delta_R)$. Choose a common difference in the interval intersection and use the free bias to fix one common reference reading. This gives a shared report in the original two readings. With $[L,U]=[1,2]$, $p=2/5$ and $q=3/5$, either single reference allows a shared report even at zero error. The difference of the two exact references gives $D$ and separates the pair.

With both references, let $h=q-p$, $t_i=2\delta_i$, $a=t_0+t_R$, $b=t_1+t_R$ and $T=\min(U-L,t_0+t_1)$. Compare two gains $D,D'$ and write $s=D-D'$ and $r=pD-qD'$. A shared report requires the relative bias to lie in three intervals centered at $0,-s,-r$ with radii $t_0,t_1,t_R$. Three closed intervals on a line have a common point when they intersect pairwise. The tests are
$$
|s|\le t_0+t_1,\qquad |r|\le a,\qquad |r-s|\le b .
$$
Such a gain pair exists exactly when
$$
hL\le
\begin{cases}
\min(a+pT,\ (1-p)a+pb),& a\le b,\\
\min(b+(1-q)T,\ qb+(1-q)a),& b\le a .
\end{cases}
$$
In the first case, if $hL\le a$, use gain $L$ for both states. For $hL>a$, we need $s>0$, and $r\ge-a$ and $r-s\ge-b$ require $ps\ge hL-a$ and $(1-p)s\le b-hL$. Together with $s\le T$ these give the first row. When the criterion holds, take $D'=L$ and $s=(hL-a)/p$. Then $r=-a$ and $r-s\ge-b$. Choose a relative bias in the threefold intersection and take the coordinatewise midpoints of the two ideal readings. Exchanging the references and replacing the probabilities by $1-q,1-p$ gives the second row.

Increasing the smaller probability or decreasing the larger one makes a shared report easier, so only the nearest endpoints of adjacent probability intervals matter. For one error bound $\delta$ on all three reports, the condition with two references is $hL\le4\delta$, independent of $U-L$. In the three phase bands above, the best minimum adjacent gap at the worst report is $2H_*$. Strict classification therefore requires $\delta<LH_*/2$, with a shared report at equality.

For the full-spectrum readings of the same triangular window, take $L=\max(4c,D_Q-E_Q)$ and $U=D_Q+E_Q$. The real parts of the nontrivial zeros in the sum are given by the [frozen critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis). The common-drift model takes its gain interval from the same normalization and cutoff bound above. [Derivation and exact rational replay](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7305963790)

### Recovering the exact probability interval from three readings {#ou-common-offset-probability-inversion}

Let $z_0,z_1,z_R$ be the two reported references and the route score. Set $u=z_R-z_0$, $v=z_1-z_R$ and $z=u+v$. The two differences determine the report up to common translation. Write $x=pD$ and $y=(1-p)D$, and put
$$
\begin{aligned}
x_0&=\max(0,u-\delta_0-\delta_R),& x_1&=u+\delta_0+\delta_R,\\
y_0&=\max(0,v-\delta_1-\delta_R),& y_1&=v+\delta_1+\delta_R,\\
d_0&=\max(L,z-\delta_0-\delta_1),& d_1&=\min(U,z+\delta_0+\delta_1).
\end{aligned}
$$
The common bias must lie in three error intervals centered at $z_0,z_R-x,z_1-x-y$. Pairwise intersection is equivalent to $x\in[x_0,x_1]$, $y\in[y_0,y_1]$ and $d_0\le x+y\le d_1$. Thus all three written intervals must be nonempty, and $[x_0+y_0,x_1+y_1]$ must intersect $[d_0,d_1]$.

When these conditions hold, set
$$
(x_-,y_+)=(\max(x_0,d_0-y_1),\min(y_1,d_1-x_0)),\qquad
(x_+,y_-)=(\min(x_1,d_1-y_0),\max(y_0,d_0-x_1)).
$$
The first point simultaneously attains the smallest $x$ and largest $y$. If $x_-=x_0$, its coordinate sum is $\min(x_0+y_1,d_1)\ge d_0$. Otherwise $y_+=y_1$ and the sum is $d_0$. Swapping coordinates verifies the second point. The exact interval for $p=x/(x+y)$ is therefore $[x_-/(x_-+y_+),\,x_+/(x_++y_-)]$. Both endpoints are attained, and the segment between the two points gives every intermediate probability.

Intersect this interval with each route's probability interval for the given projective report and comparator. One nonempty intersection identifies the route. Two nonempty intersections mean the same three scores are compatible with both routes. If every intersection is empty, the report is incompatible with the model. For example, let $z_0=0,z_1=1,z_R=1/4$ with known $D=1$, $\delta_0=0$ and $\delta_1=\delta_R=1/16$. The exact interval is $[3/16,5/16]$. Dropping the constraint $x+y=1$ widens it to $[3/17,1/3]$. [Closed inverse and exact rational replay](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7306276657)

In the calibration model with $p$ free to range over $[0,1]$, put $c_*=\min(a,b)$ and $m_*=\min(T,|a-b|)$. The largest probability gap compatible with one triple of readings is
$$
J=\min\{1,(c_*+m_*)/(L+m_*)\}.
$$
For a fixed gap $h=q-p$, the right side of the shared-report condition is $a+pm_*$ when $a\le b$, maximized at $p=1-h,q=1$. When $b\le a$, it is $b+(1-q)m_*$, maximized at $p=0,q=h$. Both give $(L+m_*)h\le c_*+m_*$. For $J>0$, the earlier midpoint construction gives a shared report at $h=J$. For $J=0$, every nonempty interval is a singleton. Thus the largest compatible interval has length $J$. Estimating by its midpoint gives worst-case absolute error $J/2$. A report shared by probabilities a distance $J$ apart forces at least that much error for every estimator. For equal error budgets $\delta$, the exact worst-case error is $\min(1/2,2\delta/L)$. The route-specific phase intervals further constrain the admissible probabilities. [Sharp error and attainment](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7306627380)

### Phase resolution after choosing an oriented lift {#ou-signed-arc-phase-threshold}

**Derivation within the model.** Keep the transverse Hopf circle and registered frame. The projective line report gives angle $\theta$ and the calibrated orientation selects a lift. The true phase lies in $I=[\theta-\epsilon,\theta+\epsilon]$, with $0<2\epsilon<\pi$. The line gives the same report for two opposite lifts. On the Taiji S arc, equal tangents at reflected points also hide the sign of arclength. [Tangent readings in *Quantum Geometry*, §38.18.2](https://github.com/the-omega-institute/trureturing-books/blob/5dece6a073cb842917b01ebe3283a73e0125280c/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-2)

Set $v(\phi)=(\cos\phi,\sin\phi)$ and $t(\phi)=(-\sin\phi,\cos\phi)$. Mix the two native comparisons and their complements by absolute slope weights, with $|d_x|/a+|d_y|/b\le1$, $a=1/2$ and $b=1/4$. Fill any remaining weight with a fair bit. Each chosen comparator gives $p_d(\phi)=p_0+d\cdot v(\phi)$, with baseline $p_0$ fixed by the mixture. The difference of two probabilities cancels that baseline. For equal residual bounds $\delta$ on the two references and one route score, use the exact ambiguity condition $L|p_d(\phi)-p_d(\psi)|\le4\delta$ from above.

For target gap $0<h\le2\epsilon$, put $\nu=\epsilon-h/2$, $P=t(\theta-\nu)$ and $Q=t(\theta+\nu)$. Define
$$
M=\min_{x\in[P,Q]}\max(a|x_x|,b|x_y|).
$$
One optimal slope distinguishes every pair in $I$ at separation at least $h$ exactly when $\delta<(L/2)\sin(h/2)M$. At equality every slope allows a shared report from a pair separated by exactly $h$.

The probability difference for an ordered pair with gap $\Delta$ and midpoint angle $m$ is $2\sin(\Delta/2)d\cdot t(m)$. If the inner product has a zero in the midpoint interval at gap $h$, a pair has equal probabilities. Otherwise reverse the slope if needed to make the inner product positive. It is then concave in $m$, with its minimum at $P$ or $Q$. Larger gaps shrink the midpoint interval and increase $\sin(\Delta/2)$, so the smallest probability difference occurs at gap $h$. A slope along $t(\theta)$ gives a positive gap. Bilinear minimax on the slope diamond and the segment $[P,Q]$ gives optimum gap $2\sin(h/2)M$. To compute $M$, check the segment ends and its intersections with $ax_x=\pm bx_y$.

At $\theta=0$, pure sine gives $M=b\cos\nu$, whereas pure cosine gives equal readings for reflected phases. For fixed $\epsilon$, the sine threshold is $(Lb\cos\epsilon)h/4+O(h^2)$ as $h$ shrinks. At $\theta=\arctan(b/a)$ the two weighted coordinates agree in magnitude at the chord midpoint. A mixed slope along $t(\theta)$ attains $M=ab\cos\nu/\sqrt{a^2+b^2}$. The gain lower bound $L$ comes from the same fixed arithmetic window above. [Phase threshold and the equality construction](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7307298791)

### Resolving the lift and the local phase with one comparator {#ou-joint-lift-and-phase-threshold}

**Derivation within the model.** When orientation remains to be measured, the phase may lie in $I$ or $I+\pi$. A successful comparator distinguishes every pair on opposite lifts and every pair separated by at least $h$ within a lift. Keep the slope diamond, two reference readings and equal residual bounds from above. Put $k=\sin(h/2)$ and, for $\sigma=\pm1$, define
$$
C_\sigma=\operatorname{conv}\{v(\theta-\epsilon),v(\theta+\epsilon),
  \sigma k\,t(\theta-\nu),\sigma k\,t(\theta+\nu)\},\qquad
M_\sigma=\min_{x\in C_\sigma}\max(a|x_x|,b|x_y|).
$$
The exact decision condition is $\delta<(L/2)\max(M_+,M_-)$.

A zero of $d\cdot v$ in $I$ gives a shared report from the opposite lifts of that phase. Otherwise complement the comparator if needed to make $d\cdot v$ positive on $I$. The least probability gap across the lifts is twice its minimum, attained by the two lifts of the same endpoint. Within one lift, a zero of $d\cdot t$ in the gap-$h$ midpoint interval gives an exact collision at gap $h$. Otherwise take its constant sign $\sigma$ and use the two tangent endpoints as above. The joint minimum probability gap is twice the least of these four dot products. Bilinear minimax for each sign on the hull and the slope diamond gives the stated bound. At equality, a minimizing cross-lift pair or a pair at gap $h$ in one lift admits a shared report.

Write $\alpha$ for the slope angle relative to $\theta$. After choosing the positive sign of $d\cdot v$, strict separation across the lifts requires $|\alpha|<\pi/2-\epsilon$. Keeping the tangent inner product strictly of one sign requires $|\alpha|>\nu$ in this range. The two conditions are compatible exactly when $\epsilon+\nu<\pi/2$. At and above the boundary, every slope has one of the two exact collisions.

For $\theta=0$ and $\epsilon+\nu<\pi/2$, take the first-quadrant slope of length $r=(\cos\alpha/a+\sin\alpha/b)^{-1}$. The two half-gaps are $r\cos(\alpha+\epsilon)$ and $rk\sin(\alpha-\nu)$. As functions of $\tan\alpha$, the first strictly decreases and the second strictly increases. Equalizing them gives
$$
M_+=M_-=\frac{k\cos(\epsilon+\nu)}
 {(\sin\epsilon+k\cos\nu)/a+(\cos\epsilon+k\sin\nu)/b}.
$$
Use the gain lower bound of the same fixed arithmetic window. [Joint decision threshold and equality witnesses](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7307504190)

### Resolution measured by shorter circular distance {#ou-native-circular-resolution}

Now require distinction of pairs in the two allowed arcs whose shorter circular distance is at least $h$, with $0<h\le\pi$. The least cross-lift score gap is attained at the two opposite lifts of one endpoint. Their circular distance is $\pi$, so removing cross-lift pairs at distances below $h$ leaves the least gap unchanged. A zero of $d\cdot v$ also gives an eligible antipodal pair.

Thus for $h\le2\epsilon$, the circular-distance threshold is exactly the four-point hull bound above. For $2\epsilon<h\le\pi$, only cross-lift pairs reach the target distance. Write $V_\pm=v(\theta\pm\epsilon)$. The weighted norm on their segment gives the constant threshold
$$
\delta<\frac{L}{2}\min_{x\in[V_-,V_+]}\max(a|x_x|,b|x_y|).
$$
At equality an antipodal pair gives a shared report. For $\theta=0$, pure cosine gives the threshold $(L/2)a\cos\epsilon$ once $h$ exceeds $2\epsilon$. At $h=2\epsilon$, the endpoints of one lift must still be distinguished. The four-point minimum is $\sin\epsilon\cos\epsilon/(2\sin\epsilon/a+\cos\epsilon/b)$, strictly below $a\cos\epsilon$. The threshold therefore jumps immediately to the right of $2\epsilon$. [Full circular threshold and endpoint construction](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7307864978)

### Scheduling comparison weights with 64 bilateral addresses {#ou-native-64-label-slope-grid}

In the registered frame, draw a uniform control label from the 64 addresses. Draw it independently of the candidate phase and the arithmetic sample. For a signed edge of the slope diamond, assign $n$ addresses to the chosen signed cosine comparison and the rest to the signed sine comparison. This gives $d(s)=(\sigma_xas,\sigma_yb(1-s))$ with $s=n/64$ and $0\le n\le64$. The mixture baseline cancels when comparing two probabilities under the same schedule. [The 64 bilateral rotor addresses in *Quantum Geometry*, §38.18.3](https://github.com/the-omega-institute/trureturing-books/blob/79d3970974ce7dee229c07d4cde7ede2198725a3/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-3)

Let $M$ be the optimum probability half-gap in any of the angular separation tests above. If $M>0$, an optimal slope lies on an edge. Along that edge the objective is the minimum of linear forms with coefficient norms at most $1$. Its Lipschitz constant in $s$ is therefore at most $\sqrt{a^2+b^2}$. Rounding the optimum weight to the nearest $n/64$ changes it by at most $1/128$. Set the finite schedule's threshold to zero if every sign branch lacks a positive gap. The resulting probability half-gap loses at most $\sqrt{a^2+b^2}/128$. With $a=1/2$ and $b=1/4$, the two-reference collision criterion converts this to a loss of at most $L\sqrt5/1024$ in the score-error threshold $LM/2$. For a single lift of known orientation, the tangent coefficients have norm $\sin(h/2)$, which multiplies the loss bound. A pure sine or cosine optimum under uniform scheduling is attained exactly by the finite set of weights.

If a chosen label distribution is within total variation $\tau$ of uniform, the probability of the selected address set changes by at most another $\tau$. With that distribution common to both candidate states, the extra loss in probability half-gap is at most $\tau\sqrt{a^2+b^2}$, with the same $\sin(h/2)$ factor for a single lift. When using arithmetic labels, draw them independently of the candidate phase and the arithmetic score sample, and use the total variation of their label distribution for $\tau$. [Finite scheduling and total variation bounds](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7308229720)

Odd prime powers modulo $128$ supply an arithmetic distribution on the 64 addresses. With a linear smoothing, the principal character cancels in the exact normalization. Frozen classical RH and Dirichlet GRH give an additional threshold loss of order $X^{-1/2}$ at prime-power cutoff $X$. [Scheduling with smoothed prime powers](appendix-a-native-gate-calibration-and-clocks.md#ou-smoothed-prime-power-native-scheduling)

## Fejér phase shutters that narrow with height {#ou-app-height-dependent-fejer-shutters}

`MODEL` A fixed window can suppress direction differences between nearby duration bins. When the phase shutter instead narrows with zero height, the Landau sum distinguishes two shutters whose angular resolution increases with zero height. By [@thm-ou-ch03-imported-rh], every nontrivial zero has real part $1/2$. Take the positive ordinates $\gamma\le T$ with analytic multiplicity, giving each occurrence equal initial weight. Fix a prime $p$, set $\theta_\gamma=\gamma\log p$, and read the clock $b_\gamma=\gamma/(\gamma^2+1/4)$. In the height octave $[2^k,2^{k+1})$ take $M=\max(1,\lfloor c\log(2^k)\rfloor)$. At each height draw an independent angular offset $U$ on the circle from the degree-$M$ Fejér kernel normalized to integral one. Keep the record if $\cos(\theta_\gamma+U)>0$. Write $B_0(T)$ for the population mean clock reading before selection and $B_+(T)$ for its mean conditioned on acceptance. If $0<c<2/\log p$, then

$$
T(B_+(T)-B_0(T))=-\pi A+2\pi D\,\frac{\log\log T}{\log T}+O_{p,c}(1/\log T),\qquad
A=\frac{2\log p}{\pi^2}\arctan r,\quad D=\frac{2\log p}{\pi^2 c}\frac{r}{1+r^2},\quad r=p^{-1/2}.
$$

`ARGUED` At the prime $3$ the limit is $-\pi A\approx-0.3662041$. With the squared Fejér kernel normalized to integral one, $0<c<1/\log p$ gives the same limit with remainder $O_{p,c}(1/\log T)$. The difference comes from the odd harmonics of the sign. The ordinary kernel multiplies term $m$ by $(1-m/(M+1))_+$, where $x_+=\max(x,0)$. Apply the uniform Landau formula at $p^m$ on each octave with lower endpoint $V$, including the final interval cut off at $T$. The prime term carries a factor $r^m$. The largest harmonic is $M$ for the ordinary kernel and $2M$ for the squared kernel. In the stated ranges of $c$, the factor $p^{m/2}$ leaves enough room to absorb the logarithms and sum all harmonic errors on this interval into $O_{p,c}(V^{1-\eta})$ for some $\eta>0$. The identity $\sum_{m\ {\rm odd}}(-1)^{(m-1)/2}r^m/m=\arctan r$ gives the leading coefficient, and the linear loss in the multiplier gives $D$. Write $n=M+1$ and $u_j=(1-|j|/n)_+$. The squared-kernel multiplier is the normalized autocorrelation $J_m=\sum_j u_j u_{j-m}/\sum_j u_j^2$. Express $u_j-u_{j-m}$ as a sum of $m$ first differences and apply Cauchy–Schwarz. Substituting $\sum_j(u_{j+1}-u_j)^2=2/n$ and $\sum_j u_j^2=(2n^2+1)/(3n)$ gives $0\le1-J_m\le3m^2/(2(M+1)^2+1)$, so its loss begins at second order. Partial summation against $b_\gamma$ then yields the two clock remainders. [Uniform Landau formula, Lemma 1](https://arxiv.org/abs/math/0405459) · [Clock shifts for the two angular noise laws](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7297275307)

The shutter width determines which harmonics enter the average. For swap discrimination measured per preparation, the local phase can also select records for erasure when their worst-case signed gap is negative. The next calculation holds the readout functions fixed and changes how two heights are drawn to recover the height distribution from covariance. [The phase-dependent swap shutter](appendix-g-fixed-clock-shutters.md#ou-prime-phase-signed-exchange-shutter)

## Detecting negative reflection with a finite number of exposures {#ou-tilted-zero-reflection-shutters}

Use the [tilted zero clock](appendix-a-transfer-spectrum.md#ou-same-tilt-zero-reflection) $G_r(t)=\sum_j p_j e^{-h_jt}\cos(rh_jt)$, where the distinct absolute zero heights $h_j$ are in increasing order and $p_j$ is the probability at each height. The reflection matrix evaluates this clock at the sum of each pair of exposure times.

What changes if the same clock tilts toward real time? Take slope $r>0$, set the Euclidean clock rate to one, and write $G_r(t)=\Re L((1+ir)t)$. Let $h_1<h_2$ be the two lowest distinct absolute zero ordinates and let $p_1$ be the total probability of the lowest level. Using the same slope on both sides of the reflection can give a negative diagonal entry at a single time $t/2$. Set $t=(2k+1)\pi/(rh_1)$. The lowest level contributes $-p_1e^{-h_1t}$ and the remaining levels contribute at most $(1-p_1)e^{-h_2t}$ in absolute value. The lowest level determines the sign once $(h_2-h_1)t>\log((1-p_1)/p_1)$. At the same complex times $z_j=(1+ir)t_j$, conjugating one argument makes $L(\bar z_i+z_j)$ the Gram matrix of the vectors $(\sqrt{p_\lambda}e^{-\lambda z_j})_\lambda$. Both pairings use the same actual zero spectrum.

At small tilt, the negative diagonal is difficult to resolve. Define $N(r)=\sup_{t\ge0}[-G_r(t)]_+$. Write $x=r h_1t$. The lowest level has its deepest negative excursion at $x_r=\pi/2+\arctan r$, with depth $p_1r e^{-x_r/r}/\sqrt{1+r^2}$. Choose $\pi h_1/(2h_2)<\beta<\pi/2$. For $x\ge\beta$, the remaining levels contribute at most $(1-p_1)\exp[-h_2\beta/(h_1r)]$, of smaller order than this depth. For $x\le\beta$, the lowest cosine is at least $\cos\beta>0$, so its contribution dominates the tail beyond a sufficiently large fixed time. On the remaining bounded time interval, $|G_r(t)-L(t)|\le r/e$ follows from $ye^{-y}\le1/e$, and $L(t)$ has a strictly positive lower bound. Hence $N(r)\sim(p_1/e)r\exp[-\pi/(2r)]$. For the [zero weights used in local prime-power recovery](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#ou-local-prime-power-recovery), $p_1\approx0.21644665$. At $x_r$ the reading is approximately $-3.47619\times10^{-8}$ for $r=1/8$ and $-6.04854\times10^{-14}$ for $r=1/16$. Both values include an error bound for the omitted zeros. [All-time estimate and interval bounds on the spectral tail](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7297727536)

Can the tilt be detected while all three raw readings are positive? **ARGUED.** Fix the spacing $d>0$ between observations. Set $u=2s$. The same-sign reflection matrix for times $s,s+d$ has entries $A=G_r(u)$, $B=G_r(u+d)$ and $C=G_r(u+2d)$. Write $g=h_2-h_1$ and let $p_2$ be the total mass at the second distinct height. The infimum of spectral times for which $AC-B^2$ is negative is

$$
u_c+o(1),\qquad u_c=\frac{2\log(1/r)+\log\!\left[p_2(1-e^{-gd})^2/(p_1(h_1d)^2)\right]}{g},\qquad r\downarrow0 .
$$

Divide reading $k$ by its lowest-level decay factor $p_1e^{-h_1(u+kd)}$, for $k=0,1,2$. The lowest level contributes exactly $-\sin^2(rh_1d)$ to the normalized determinant. Near $u=u_c+O(1)$ the cross term from the two lowest levels is $(p_2/p_1)e^{-gu}[(1-e^{-gd})^2+o(1)]$. The two terms balance at a time that grows only as $\log(1/r)$. All three entries remain positive in this window. When $AC<B^2$, the smallest entrywise correction admitting a real positive semidefinite matrix is $(B^2-AC)/(A+2B+C)$. Raising both diagonal entries and lowering the off-diagonal entry by that amount attains the bound. For $d=1/h_1$ and $r=1/16$, readings at $s\approx0.23546938$ and $s+d$ give an entrywise distance of about $3.31833\times10^{-8}$. [First negative determinant and the full-spectrum calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7298048267)

Which spectral levels set the attainable precision with $m$ equally spaced observations? Fix $m\ge2$ and $d>0$, and put $z_j=e^{-h_jd}$. Let $P_m$ be the real polynomial of degree less than $m$ that vanishes at $z_1,\ldots,z_{m-1}$ and equals one at $z_m$. Its coefficients specify a linear combination of the observations. Write $g_m=h_m-h_1$ and $b=h_1d z_1P'_m(z_1)$. The infimum of spectral times at which the reflection matrix ceases to be positive semidefinite is

$$
u_m+o(1),\qquad u_m=\frac{2\log(1/r)+\log[p_m/(p_1 b^2)]}{g_m}.
$$

At $r=0$ the polynomial cancels the lowest $m-1$ levels. A small tilt moves the lowest node to $z_1e^{-irh_1d}$. Its simple root leaves a first-order imaginary part whose square makes a negative second-order contribution to the same-sign reflection form. This competes with the positive mass at the $m$th height. At $u=u_m+y$ with fixed $y>0$, the smallest entrywise distance to positive semidefinite readings is asymptotic to $p_me^{-h_m u}(e^{g_my}-1)/P_m(-1)^2$. The denominator is the squared sum of the absolute coefficients of $P_m$. It accounts for the amplification of measurement error by the linear combination. For the actual zero heights, the entrywise distances with two, three and four observations decay as powers of $r$ with exponents approximately $6.10457$, $4.59922$ and $3.73537$, respectively. [Interpolation argument and three matrices from actual zeros](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7298227612)

`CERT` Can an extra shutter let the entire measurement finish earlier? Set $r=1/16$ and $d=1/h_1$, and allow an absolute error of $3\times10^{-8}$ in each spectral reading after calibration for gate gain. The two-time experiment first guarantees a negative direction in every admissible report matrix at a value of $u$ between $0.45108876$ and $0.45109176$. The three-time interval is $0.15952<u<0.159533$. The last exposure occurs at $u/2+(m-1)d$, so three times bring the finish forward from about $0.29629$ to $0.22126$ spectral time units. All five individual readings are positive there. Before each lower endpoint, one alternating-sign perturbation gives a positive definite report. At the three-time upper endpoint, a fixed linear combination has a negative margin exceeding the total allowed reading error. A native gate clock also needs a spectral time calibration. For the Tai gate $q\mapsto vqv$ with $v=(1+i+j+k)/2$, the same-sign experiment at $2d,3d,4d$ tolerates an additional common bias of magnitude $7\times10^{-8}$ if each step is calibrated to $d$ and the detector retains the sum of the phases at the shared height. [Full-spectrum coverage of early times, native gate schedule and error calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7300362850)

`ARGUED / CERT` At native address 30, the equally spaced clock can use a common phase reference for exposures at $2d,3d,4d$. Allow an absolute bias of at most $7\times10^{-8}$ and an absolute error of at most $3\times10^{-8}$ in each of the five normalized readings. The critical common phase half-width for retaining a negative direction in every report lies between $0.00844789042$ and $0.00844789046$ radians. For exposures at steps $n_i,n_j$, the phases at the shared zero height $h$ sum to $(n_i+n_j)dh/16$. Add one common offset $\phi$ to each pair sum, giving the ideal reading $H_{ij}=\sum_h p_h e^{-(n_i+n_j)dh}\cos((n_i+n_j)dh/16+\phi)$. A single three-by-three determinant at the worst phase then controls the test. Using the Lipschitz bound $|\Delta G_k|\le\delta L(kd)$ separately on each reading, with $L(kd)=\sum_j p_j e^{-h_jkd}$, gives a conservative certified half-width of about $2.08\times10^{-6}$ radians. [Common phase, earliest integer shutter and full-spectrum calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7301004774)

For three exposures, each of the six ports of the symmetric matrix gives a raw ADC report $g_{ij}(H_{ij}+b)+\eta_{ij}$, where $H_{ij}$ is the ideal reading and $g_{ij}$ is the product of the two projection amplitudes. The common bias before attenuation satisfies $|b|\le7\times10^{-8}$. The six port errors after attenuation can vary independently within $|\eta_{ij}|\le3\times10^{-8}$. Start at the unit quaternion $q_0=1$ and iterate $q\mapsto vqv$ at address 30. For the unit quaternion $q_n$, use the squared norm $\kappa_+(q_n)$ of its projection onto $\operatorname{span}_{\mathbb R}\{1,i\}$ and take the positive square root for each endpoint amplitude. The resulting powers at steps 1 through 4 are $1/2,1/2,1,1/2$. Exposing at steps 1, 2 and 4 therefore gives $g_{ij}=1/2$ at all six ports, doubling each port error after calibration. The $2d,3d,4d$ schedule then admits a positive definite report even at zero phase and with both ports at delay $6d$ exact. Exposing at $d,2d,4d$ instead gives a critical common phase half-width between $0.194564$ and $0.194567$ radians for retaining a negative direction. This is the earliest possible last exposure among triples of distinct nonnegative integer times in units of $d$. [Raw port errors, projection gains and the earliest schedule](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7302184738)

## Recovering positive-height probabilities from signed covariances {#ou-app-two-axis-weight-recovery}

`ARGUED` Let $\mu=\sum_jp_j\delta_{g_j}$ be a probability law on the distinct positive zero heights, with $g_1<g_2<\cdots$ and $p_1p_2p_3>0$. At equal delays, subtracting independent redraws from a shared draw gives the covariance block of $\sin(tG),\cos(tG)$. Write $m(t)=\mathbb E e^{itG}$. Center $e^{itG}=\cos(tG)+i\sin(tG)$, square and average to obtain

$$
\begin{aligned}
D(t)&=C_{cc}-C_{ss}+i(C_{sc}+C_{cs})\\
&=m(2t)-m(t)^2=\int e^{itx}\,d\nu(x),\\
\nu&=(g\mapsto2g)_*\mu-\mu*\mu .
\end{aligned}
$$

The difference of the two probability measures satisfies $\|\nu\|_{\mathrm{TV}}\le2$. At the sum of distinct heights $g_i+g_j$ it has coefficient $-2p_ip_j$ if no other unordered pair, including a repeated height, has the same sum. The three sums of distinct heights among the first three zeros satisfy this condition by the separation bounds below. Let $B_{ij}=-\nu(\{g_i+g_j\})$. The identity $B_{12}B_{13}/B_{23}=2p_1^2$ gives the first weight by its positive root. For $n>1$ put $\sigma=g_1+g_n$. In every ordered pair summing to $\sigma$ other than $(1,n),(n,1)$, both indices lie below $n$. Also $\sigma/2<g_n$, so its mass is already known, with value zero if it is absent from the zero spectrum. The recursion is therefore

$$
2p_1p_n=\mu(\{\sigma/2\})-
\sum_{\substack{i,j<n\\g_i+g_j=\sigma}}p_ip_j-\nu(\{\sigma\}).
$$

Exact complex $D$ on any nonempty open delay interval determines the inputs to this recursion. If two readings agree on the interval, the Fourier transform of the difference of their signed measures vanishes there. Positive support makes the transform holomorphic in the upper half-plane and continuous up to the real axis. Schwarz reflection through the interval of zeros and the identity theorem give zero throughout the upper half-plane. Boundary continuity and Fourier uniqueness for finite measures then identify the two signed measures. This argument requires exact readings throughout the open interval.

**Which lines can finite delays resolve?** Since $D(-t)=\overline{D(t)}$, signed readings over $0\le t\le T$ suffice for the following integral. Suppose each other possible line is at distance at least $d>0$ from the target frequency $\sigma$. The triangular window multiplies the line at frequency $x$ by $\operatorname{sinc}^2(T(x-\sigma)/2)$, where $\operatorname{sinc}(u)=\sin(u)/u$ and $\operatorname{sinc}(0)=1$. The total variation bound gives

$$
\begin{aligned}
A_T(\sigma)&=\frac1T\int_{-T}^T(1-|t|/T)e^{-i\sigma t}D(t)\,dt,\\
|A_T(\sigma)-\nu(\{\sigma\})|&\le\frac{8}{T^2d^2}.
\end{aligned}
$$

With measurement error at most $\eta$ in the average itself, negating its real part estimates $B_{ij}$ with error at most $\eta+8/(T^2d^2)$.

`CERT` In FLINT 3.6.0, use `acb_dirichlet_hardy_z_zeros` starting at index $1$ with $128$-bit precision to compute $129$ balls. Round the midpoint of ball $j$ to $18$ decimal places to obtain $r_j$. The inputs to the example are $I_j=[r_j-10^{-18},r_j+10^{-18}]$ for $1\le j\le129$. These intervals are disjoint and lie in $(0,285)$. At the same precision, `acb_dirichlet_hardy_z` verifies opposite signs of the Hardy $Z$ function at the endpoints of each interval, and `acb_dirichlet_zeta_nzeros` gives $N(285)=129$, counting analytic multiplicity. Thus each $I_j$ contains the ordinate $g_j$ of exactly one simple zero, and these exhaust the positive ordinates below $285$. [FLINT 3.6.0](https://github.com/flintlib/flint/releases/tag/v3.6.0)

Using these certified intervals as inputs, compare each target with the sums of all unordered pairs among the first $128$ heights, allowing repeated heights and excluding the target pair itself. The distances from $g_1+g_2,g_1+g_3,g_2+g_3$ to the nearest competing sums exceed $3.98881,2.89849,1.03688$, respectively. Among the targets $g_1+g_j$ for $2\le j\le128$, the smallest separation lies in $(0.00036042417546,0.00036042417548)$, between $g_1+g_{115}$ and $g_{42}+g_{52}$. Any pair involving the $129$th or a higher height sums to at least $g_1+g_{129}$. Its distance from any of these targets is at least $g_{129}-g_{128}>1.62477$, more than three orders of magnitude above the computed minimum. For each of the three initial sums, $g_1+g_{129}$ is also farther away than its nearest competitor in the finite search.

For the first Li preparation, simplicity of the first $128$ zeros gives $p_j=1/[W(g_j^2+1/4)]$ for $1\le j\le128$, where $W=1+\gamma_E/2-\log(4\pi)/2$. Take $T=10^7$ and $\eta\le10^{-6}$. In the first-weight formula, for $B_{12},B_{13},B_{23}$ use $d=3.98881,2.89849,1.03688$, respectively, to compute their individual error bounds $\eta+8/(T^2d^2)$. Decrease both numerator amplitudes by their error bounds and increase the denominator amplitude by its bound to give a positive lower bound for $\widehat p_1$. Reverse the endpoints for an upper bound. Evaluating these endpoints with the ordinate intervals above at $128$-bit precision gives $|\widehat p_1-p_1|<1.42\times10^{-5}$. For $2\le j\le128$, estimate each weight by $\widehat p_j=\widehat B_{1j}/(2\widehat p_1)$. For the $B_{1j}$ errors, use the common lower gap $d=0.00036042417546$ and insert the resulting $\epsilon=\eta+8/(T^2d^2)$ into $|\widehat p_j-p_j|\le(\epsilon/2+p_j|\widehat p_1-p_1|)/\widehat p_1$. With the unrounded interval for the first weight and $p_j\le p_2$, each error is below $1.02\times10^{-5}$.

If the first three weights have no common positive lower bound, two sequences of preparations can give arbitrarily close readings while their probability laws stay far apart. Start with masses $q,1-q$ on just the first two heights, where $0<q<1/2$. Swapping the weights preserves every signed covariance because the two-point covariance block is $q(1-q)$ times the outer product of the difference between the two reading vectors with itself. Multiply each law by $1-\delta$ and add the same tail of mass $\delta$, positive at every remaining height. Boundedness of sine and cosine makes the difference of the covariance curves tend uniformly to zero as $\delta\downarrow0$, while the total variation distance between the laws tends to $1-2q$. Even when a single pair loses orientation at one delay, two probes sharing a height can distinguish the routes through the sine variance. [An orientation reference at a blind delay](appendix-d-agreement-counts-and-height-reuse.md#ou-blind-delay-shared-reference)

### Four power readings at a registered height bin {#ou-registered-height-four-shutters}

The prime-$2$ height estimate comes from the [sharp-cutoff Landau sum in Appendix C](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff).

**Four powers from a registered height bin (worked example).** The direct arc $e_3\to e_2$ and the broken arc $e_3\to e_1\to e_2$ both give endpoint shares $(0,1)$ on the polar axis and its complement. Independently calibrate the two routes to the rising and falling weights $w_+(u)=2u$ and $w_-(u)=2(1-u)$. Take $H=2^{64}$. At prime $2$, the signed sums at $2H$ and $5H/2$ have a main-term difference larger than their combined error. Thus there is a first ordinate above $2H$ in that band. Let $b$ be its ceiling and register the absolute height of the bin $(a,b]=(b-5,b]$. Put $U=b+1/2$, $L=U-H$, $m=(a+b)/2$, $\alpha=\log 2$ and $a_2=\alpha/(2\pi\sqrt2)$.

Average the inclusive cutoff $\mathbf1_{\gamma\le q}$ over $q$ uniform on each of $[a-1/2,a]$, $[m-1/4,m+1/4]$ and $[b,U]$ to get shutters $G_0,G_1,G_2$. Put $u_\gamma=(\gamma-H)/L$. Count positive ordinates with analytic multiplicity $m_\gamma$ and read the power
$$
P_{w,k}(z)=\left|-\frac{1}{a_2L}\sum_{H<\gamma\le U}m_\gamma w(u_\gamma)G_k(\gamma)e^{i\alpha\gamma+iz(u_\gamma-1/2)}\right|^2 .
$$

The two shutter increments have support centers $c_1=m-11/8$ and $c_2=m+11/8$ with half-width $13/8$. For $j=1,2$ choose $z_j^*\in[-2\pi,2\pi]$ so that $C(z_j^*)e^{i\alpha c_j}$ is real, where $C(z)=\int_0^1 2(1-t)e^{izt}\,dt$. This puts the switched ordinates of each increment in a single half-plane for its real projection, with an angular margin. If the two detuning magnitudes $|z_1^*|$ and $|z_2^*|$ differ by less than $1/4$, increase the larger magnitude by $1/4$, breaking ties arbitrarily. Call the resulting settings $z_1,z_2$ and let $D_0=\big||C(z_1)|^2-|C(z_2)|^2\big|$. At setting $j$ read only shutters $j-1,j$, giving reports $Y_{j,-},Y_{j,+}$.

Within each candidate explanation, the four reports share a positive gain $g$ and an additive background. Each pair shares an actual detuning within $1/64$ of its scheduled value. Each report may have extra detuning drift at most $d$ and additive error at most $g\eta$. The two pairs supply both the shutter contrast and the gain calibration.
$$
S=D_0L\,\frac{\max_j|Y_{j,+}-Y_{j,-}|}{|Y_{1,-}-Y_{2,-}|}.
$$

Under the error budget $\eta+(101/100)d\le1/(5L)$, the classical critical-line result [@thm-ou-ch03-imported-rh] and the signed cutoff estimate in Appendix C give a nonzero observed denominator. The rising weight then gives $S>8/13$ and the falling weight gives $S<41/74$. The threshold $3/5$ distinguishes the paths with independently fitted calibrations. The rising weight is near $2$ on the six-unit support where the shutters differ, while the falling weight there is at most $12/L$. [Finite-height estimates and independent calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7299824208) To read the multiplicity exactly at the upper endpoint, [coherently subtract the open band from the right-closed band at a matched carrier](appendix-g-fixed-clock-shutters.md#ou-coherent-landau-endpoint-multiplicity), then recover the jump from six power readings.

## Two-axis readings with positive-ordinate Li weights {#ou-app-li-two-axis}

### Phase support, planar rank, and near returns {#ou-app-li-two-axis-rank}

Use the signed readout of the chapter. In a fixed right-handed orthonormal frame, rotate about $x$ by $tG_1$, then about $y$ by $tG_2$. One preparation shares a single draw. The other redraws independently from the same marginal law. Each distinct ordinate has probability $p_\gamma=n_\gamma w_\gamma/Z$, where $n_\gamma$ is its analytic multiplicity, $w_\gamma\ge0$, and $Z=\sum_{\gamma>0}n_\gamma w_\gamma$ satisfies $0<Z<\infty$. Continuous angles and joint sampling are `MODEL` inputs. [Prime Frequencies and Clock Filtering](ch03-s04-s04-prime-frequency-clock-filters.md)

`ARGUED` Put $u_\gamma=(\sin(t\gamma),\cos(t\gamma))^{\mathsf T}$ and $\mu=\mathbb E u_G$. In the difference of mean rotations, only the block $C(t)=\mathbb E[u_Gu_G^{\mathsf T}]-\mu\mu^{\mathsf T}$ in output rows $(x,z)$ and input columns $(y,z)$ can be nonzero. For any planar vector $v$, we have $v^{\mathsf T}C(t)v=\operatorname{Var}(v^{\mathsf T}u_G)$. A nonzero $v$ lies in the kernel exactly when all positive-probability phase points lie on a line perpendicular to $v$. A line meets the circle in at most two points. Thus one, exactly two, and at least three distinct phases give ranks $0,1,2$, respectively, for finite or countable windows. Distinct ordinates can have coincident phases when $t(\gamma_i-\gamma_j)\in2\pi\mathbb Z$. The $x$ input axis always lies in the kernel of the full three-dimensional matrix.

Let $\lambda_-\le\lambda_+$ be the two eigenvalues of $C(t)$, which are also its singular values. For any unit input $v$ with $C(t)v\ne0$, analyzing in the unit direction of $C(t)v$ gives the largest absolute gap $\|C(t)v\|$. Minimizing over unit planar inputs gives $\lambda_-(t)$. In the antipodal two-point window in the chapter, each trial along the best signed analyzer gives $+1$ or $-1$. Squaring before averaging gives $1$ for both preparations in this example.

**A lower bound from triangle area.** Enumerate the positive-probability ordinates and write $u_i=u_{\gamma_i}$, $p_i=p_{\gamma_i}$. Let $A_{ijk}$ be the area of the triangle through the three phase points. Set $b_i=(1,u_i^{\mathsf T})^{\mathsf T}$. The upper-left entry of the augmented second moment $\sum_i p_i b_i b_i^{\mathsf T}$ is $1$, and the corresponding Schur complement is $C(t)$. For a finite head, the augmented matrix is the product of the matrix with columns $\sqrt{p_i}\,b_i$ and its transpose. Cauchy–Binet expands its determinant as the sum of the squared three-column minors. For a countable window, the finite heads use the original probabilities and converge entrywise to the full matrix. The sum of nonnegative terms increases to its limit. Hence

$$
\begin{aligned}
\det C(t)&=\sum_{i<j<k}p_i p_j p_k(2A_{ijk})^2,\\
\operatorname{tr}C(t)&=1-\|\mu\|^2\le1.
\end{aligned}
$$

Since $\lambda_+\le1$, the identity $\det C=\lambda_-\lambda_+$ gives $\lambda_-\ge\det C$. Keeping any one triangle gives $\lambda_-(t)\ge p_i p_j p_k(2A_{ijk})^2$. If the reported block has operator-norm error at most $\eta$, the variational formula for singular values and the triangle inequality give an error of at most $\eta$ in each singular value. If each entry subtracts two coordinate means with absolute errors of at most $\varepsilon$ each, the Frobenius norm of the error is at most $4\varepsilon$, so one can take $\eta=4\varepsilon$.

**A rational phase example.** Take the three synthetic triples $(p_i,\cos(t\gamma_i),\sin(t\gamma_i))$ to be $(1/2,1,0)$, $(1/3,0,1)$, and $(1/6,3/5,4/5)$. The shared preparation takes the three pairs $(i,i)$ with weights $p_i$. The independent preparation takes the nine ordered pairs $(i,j)$ with weights $p_i p_j$. In the order $R_yR_x$, each pair contributes $u_j u_i^{\mathsf T}$ to the block. The three shared pairs give $\mu=(7/15,3/5)^{\mathsf T}$ and the second moment $\left(\begin{smallmatrix}11/25&2/25\\2/25&14/25\end{smallmatrix}\right)$. The nine independent pairs sum to $\mu\mu^{\mathsf T}$. Subtraction gives

$$
C=\begin{pmatrix}2/9&-1/5\\-1/5&1/5\end{pmatrix},
\qquad \det C=\frac{1}{225}.
$$

Twice the triangle area is $2/5$, so the area formula also gives $1/225$. Replace the third phase with the first, keeping all three probabilities. The block becomes $\frac29\left(\begin{smallmatrix}1&-1\\-1&1\end{smallmatrix}\right)$, and the input along $(1,1)^{\mathsf T}$ gives zero difference for every analyzer. If all three phases coincide, the block is zero.

**The actual positive zero ordinates.** Fix $t>0$. For $k=1,2$, set $x=e^{kt}$. The inclusive Landau bound of Appendix C.1 gives $\sum_{0<\gamma\le T}x^\rho=O_x(T)$ with multiplicity. The integral in the nearest-prime-power term has modulus at most $T$, including when $x$ itself is a prime power. By the frozen critical-line theorem [@thm-ou-ch03-imported-rh], $x^\rho/\sqrt{x}=e^{ikt\gamma}$. Dividing by $N(T)\sim T\log T/(2\pi)$ makes both empirical Fourier modes tend to zero. Thus, in the counting average, the sine and cosine first moments tend to zero, their squared moments tend to $1/2$, and the mixed moment tends to zero. The empirical covariance tends to $I_2/2$. If the whole spectrum had at most two phases, all these finite covariance matrices would have determinant zero, contradicting the limit. This argument uses the counting law to find at least three phase points. A preparation window with strictly positive weight on each distinct actual positive ordinate gives those phases positive probability. [Landau sum with a sharp height cutoff](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff) · [Zero counting](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-2)

The prime-power slope jumps independently rule out a finite phase set. Use the first Li cosine reading $F(y)=W^{-1}\sum_{\gamma>0}n_\gamma\cos(y\gamma)/(\gamma^2+1/4)$ with positive-ordinate mass $W$. Pairing conjugate zeros in the integrated explicit formula gives $2W e^{y/2}F(y)=U(e^y)-\log(2\pi)+\mathrm{trivialT}(y)$ for $y>0$. There is no zero at ordinate zero on the critical line because the alternating series $\eta(1/2)$ is positive and $\zeta(1/2)=\eta(1/2)/(1-\sqrt2)$. The locally finite hinge sum $\sum_{n\ge2}(\Lambda(n)/n)(x-n)_+$ in $U(x)$ gives a right-minus-left derivative jump of $\log p/(2W\sqrt p)$ for $F$ at $\log p$, where $p$ is prime. On the positive axis away from logs of prime powers, $F$ is locally analytic. [Local derivation for the cosine reading](#ou-app-li-two-axis-prime-two) · [Frozen integrated explicit formula](lean:D5/S3/Weil/Mertens/IntegratedExplicit/WholeFormula.actual_integrated_explicit_formula)

If $t\gamma$ has only finitely many phases $\theta_i$ modulo $2\pi$, set $P(z)=\prod_i(z^2-2\cos(\theta_i)z+1)=\sum_{j=0}^d P_j z^j$. Every translation multiplier $e^{\pm it\gamma}$ is a root of $P$. Absolute convergence gives $\sum_{j=0}^d P_j F(y+jt)=0$. Choose a prime $p$ outside the finite set of prime divisors of the reduced numerators and denominators of the rational values among $e^{jt}$ for $1\le j\le d$. If $e^{jt}$ is irrational, $p e^{jt}$ is irrational. If it is a reduced fraction $a/b$ with $b>1$, multiplying by $p$ leaves it nonintegral. If $b=1$, then $a>1$ and $pa$ has at least two distinct prime factors. Thus at $y=\log p$ only the unshifted term has a derivative jump. Its coefficient is $P_0=1$, a contradiction. The first Li window here supplies a proof about the phase support of the arithmetic spectrum. The rank conclusion applies to any finite-mass window with strictly positive weights across that spectrum.

**Compact intervals and arbitrarily late near returns.** The trigonometric functions are bounded and $\sum_\gamma p_\gamma=1$, so $C(t)$ is continuous. For a fixed window of full support, $\lambda_-(t)>0$ attains a positive minimum on each nonempty compact interval $K\subset(0,\infty)$. The first Li window $w_\gamma=(\gamma^2+1/4)^{-1}$ meets these conditions. Partial summation with $N(T)=O(T\log T)$ gives finite mass.

For late ticks, fix $B>0$, choose an integer $M>B$ and a finite nonempty head $I$, and let $\tau=\sum_{\gamma\notin I}p_\gamma$. For an integer $Q\ge2$, take coordinatewise fractional parts of the $0$ through $Q^{|I|}$ integer multiples of $(M\gamma/(2\pi))_{\gamma\in I}$. Put them in $Q^{|I|}$ equal boxes in the unit cube. The difference of two multiples in the same box gives $1\le q\le Q^{|I|}$. At $t=Mq$ each head phase has chord distance $|e^{it\gamma}-1|$ at most $2\pi/Q$. The mean minimizes the expected squared distance to a constant vector, so

$$
\begin{aligned}
0\le\lambda_-(t)\le\lambda_+(t)
&\le\operatorname{tr}C(t)\\
&\le\mathbb E\|u_G-(0,1)^{\mathsf T}\|^2\\
&\le(1-\tau)(2\pi/Q)^2+4\tau.
\end{aligned}
$$

Given $\varepsilon>0$, choose the head with $\tau<\varepsilon/8$ and take $Q$ with $(2\pi/Q)^2<\varepsilon/2$. Then some $t>B$ gives both singular values below $\varepsilon$. This step uses only a countable discrete probability window. It bounds the trace, which is the sum of the two phase-coordinate variances. Full support on the actual spectrum also guarantees a strictly positive gain at every positive tick.

### The short-time matrix and a moving cutoff {#ou-app-li-two-axis-short-time}

`ARGUED` Keep the order of rotations from the chapter. In a fixed right-handed orthonormal frame, rotate actively about $x$ by $tG_1$, then about $y$ by $tG_2$. In both the shared and independent preparations, each arm has the same marginal law on all positive zero ordinates, with Li weights $n_\gamma/[W(\gamma^2+1/4)]$. The first turn gives the $z$ component $y\sin(tG_1)+z\cos(tG_1)$. The second multiplies this by $\sin(tG_2)$ for the $x$ output and by $\cos(tG_2)$ for the $z$ output. Single-arm terms cancel in the difference, and under independence the expectations of products factor. The shared-minus-independent block is therefore $C(t)=\operatorname{Cov}(f(tG),f(tG))$, where $f(u)=(\sin u,\cos u-1)^{\mathsf T}$. The covariance is invariant under a constant shift of the cosine coordinate. [Prime Frequencies and Clock Filtering](ch03-s04-s04-prime-frequency-clock-filters.md)

By [@thm-ou-ch03-imported-rh], $\rho=1/2+i\gamma$, so $\rho(1-\rho)=\gamma^2+1/4$. On the real axis $\eta(1/2)=\sum_{j\ge1}(-1)^{j-1}j^{-1/2}>0$ because each pair of consecutive terms starting with a positive term has positive sum. The identity $\zeta(1/2)=\eta(1/2)/(1-\sqrt2)$ rules out an ordinate of zero. Pairing conjugates in the sum of all coefficients gives $2W=M=2+\gamma_E-\log(4\pi)$. The count $N(X)=\sum_{0<\gamma\le X}n_\gamma$ uses analytic multiplicity and includes the upper endpoint. [Sum of the full-spectrum coefficients](https://github.com/the-omega-institute/trureturing/blob/a93ac745c3afb58d6ec61d9a0a8ba002948f43b7/D5/S3/Weil/Mertens/IntegratedExplicit/ActualZeroLaplace.lean#L217-L225) · [Riemann–von Mangoldt count](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-2)

Partial summation from $N(X)\sim X\log X/(2\pi)$ gives $0<W<\infty$ and, for sufficiently large $X$,

$$
\mathbb E[G;G\le X]=O(\log^2 X),\qquad
\mathbb E[G^2;G\le X]=O(X\log X),\qquad
\Pr(G>X)=O(\log X/X).
$$

Write $L=\log(1/t)$. Split at $G=1/t$ and use $|\sin u|\le\min(|u|,1)$ and $|1-\cos u|\le\min(u^2/2,2)$. This gives $\mathbb E|f_1(tG)|=O(tL^2)$ and $\mathbb E|f_2(tG)|=O(tL)$, so the outer product of the means is $o(t)$. On any fixed interval $(u,v]$ with $0<u<v$, the rescaled count $t[N(v/t)-N(u/t)]/L$ tends to $(v-u)/(2\pi)$. Multiplying by the Li weights on such compact intervals, the law of $tG$ divided by $tL/(2\pi W)$ converges weakly there to the density $du/u^2$.

Put $K(u)=f(u)f(u)^{\mathsf T}$. Its entries are $O(u^2)$ near zero and bounded at infinity. The moment and tail bounds above give limiting upper bounds of $O(\delta)$ and $O(1/R)$ for the normalized contributions from $0<u\le\delta$ and $u>R$. Thus the full-spectrum limit is $\int_0^\infty K(u)\,du/u^2$. Both diagonal integrals equal $\pi/2$ by $\int_0^\infty(1-\cos(cu))\,du/u^2=\pi|c|/2$. To obtain this identity, write $1/u^2=\int_0^\infty v e^{-vu}\,dv$ and integrate to get $\int_0^\infty c^2/(v^2+c^2)\,dv$. For $c=0$ the original integral is zero. The off-diagonal numerator is $\sin(2u)/2-\sin u$. Integration by parts gives $\int_0^\infty(\cos(2u)-\cos u)\,du/u$. On $[\epsilon,R]$ change variables in the first cosine integral. The result is the difference between cosine integrals over $[R,2R]$ and $[\epsilon,2\epsilon]$, which tend to $0$ and $\log 2$, respectively.

The counting remainder gives the $O(1/L)$ error used in the chapter. Take $N_*(x)=x[\log(x/(2\pi))-1]/(2\pi)$. For an entry $k$ of $K$, replacing $(\gamma^2+1/4)^{-1}$ by $\gamma^{-2}$ costs $O(t^2)$ in the sum, since $|k(t\gamma)|\ll t^2\gamma^2$ and $\sum n_\gamma/\gamma^2<\infty$. Apply Stieltjes integration by parts to $k(tx)/x^2$. Its derivative is $O(t^2/x)$ for $x\le1/t$ and $O(t/x^2+x^{-3})$ for $x>1/t$. Since $N-N_*$ is $O(x(1+|\log x|))$ near zero and $O(\log(2+x))$ for $x\ge1$, the endpoint terms vanish and the remainder contributes $O(t^2L^2)$. After the change of variables $u=tx$, the main integral is

$$
\frac{t}{2\pi W}\left[
L\int_0^\infty k(u)\frac{du}{u^2}
+\int_0^\infty k(u)\log\!\frac{u}{2\pi}\frac{du}{u^2}
\right].
$$

Both integrals converge absolutely. The outer product of the means is $o(t)$, which gives the stated error after centering. The limiting matrix has eigenvectors $(1,-1)$ and $(1,1)$ with positive eigenvalues. The equal-tick covariance is positive semidefinite, so the matrix limit gives the leading coefficients of both singular values.

Suppose $G\le B(t)$ has positive mass and write $C_{B(t)}(t)$ for the conditional covariance. If $tB(t)\to\beta\in(0,\infty]$, the accepted mass tends to one and centering still contributes a lower-order term. For finite $\beta$, bound the mass near the moving endpoint by using fixed endpoints on both sides of $\beta$. The limit density has no atom there. With the endpoint bounds above, this gives

$$
\frac{C_{B(t)}(t)}{tL/(2\pi W)}\ \longrightarrow\
\int_0^\beta K(u)\,\frac{du}{u^2}.
$$

If $tB(t)\to0$ and $B(t)\to\infty$, chord length is at most the turning angle, so $\|C_{B(t)}(t)\|_{\rm op}\le t^2\mathbb E[G^2\mid G\le B(t)]$. After division by $tL$ the bound is $O(tB(t)\log B(t)/L)=o(1)$. Along bounded subsequences of $B(t)$, use $t^2B(t)^2$ directly. These two cases cover the subsequences of any cutoff with $tB(t)\to0$ and give the $O(t^2)$ bound for a fixed nonempty window.

Put $H_\beta(c)=\int_0^\beta(1-\cos(cu))\,du/u^2$. For finite positive $\beta$ the difference between the two diagonal entries is $H_\beta(2)-2H_\beta(1)>0$, since $H_\beta(c)/c=\int_0^{c\beta}(1-\cos v)\,dv/v^2$ is strictly increasing for $c>0$. The full-spectrum diagonal entries are equal. If $tB(t)$ fails to tend to infinity, there is a subsequence tending to a finite $\beta$. A zero limit gives a zero block and a finite positive limit gives unequal diagonals. This proves that recovery of the full matrix requires $tB(t)\to\infty$.

**A worked example with a two-ordinate window.** Take $B=23$. The certificate gives the first two simple zeros at ordinates $\gamma_1\in[14.134724,14.134726]$ and $\gamma_2\in[21.022039,21.022041]$ and places the third ordinate above $23$. It accounts for all positive ordinates below $285$, so the window contains exactly these two simple zeros and $N(23)=2$. [Positive-ordinate certificate](#ou-app-two-axis-weight-recovery)

For any two-point Li-weighted window with unit multiplicities, the conditional probability of the first height is $p=(\gamma_2^2+1/4)/(\gamma_1^2+\gamma_2^2+1/2)$ (using the interval centers, $p\approx0.6885156$). Write $d=f(t\gamma_2)-f(t\gamma_1)$. The block is $C_B(t)=p(1-p)dd^{\mathsf T}$. Under the stated input enclosures, at $t=1/32$ both angles are in the first quadrant and $d_1>0>d_2$, so $C_{12}$ is negative. At $t=1/8$ both are in the second quadrant and $d_1,d_2<0$, so $C_{12}$ is positive. Interval arithmetic conditional on the stated inputs gives $-0.0044069<C_{12}<-0.0044067$ and $0.0709476<C_{12}<0.0709480$, respectively. To reproduce the bounds, evaluate the degree-23 Taylor polynomials for sine and cosine at the central angles and use error radius $t10^{-6}+3^{24}/24!$ before interval multiplication in $p(1-p)d_1d_2$. The signed cross term can thus change sign as the tick varies. Independently of these numerical inputs, every fixed nonempty window gives a zero limit in the short-time normalization.

### Half the log of prime $2$ and two counting controls {#ou-app-li-two-axis-prime-two}

`ARGUED` Write $F(y)=\mathbb E\cos(yG)$ and $S(y)=\mathbb E\sin(yG)$. Both series converge absolutely and uniformly on the real axis. Pairing conjugate zeros in the integrated explicit formula gives, for $y>0$,

$$
M e^{y/2}F(y)=U(e^y)-\log(2\pi)+\mathrm{trivialT}(y),\qquad
\mathrm{trivialT}(y)=\sum_{j\ge1}\frac{e^{-2jy}}{2j(2j+1)}.
$$

The trivial-zero series and every differentiated series converge uniformly on compact subintervals of $y>0$. In $U(x)$ the hinge $(x-n)_+$ has coefficient $\Lambda(n)/n$. With $a=\log 2$, the right derivative of $U(e^y)$ minus its left derivative at $a$ is $2\Lambda(2)/2=\log 2$. Hence $F$ is continuous and analytic on each side near $a$, with derivative jump $J=\log 2/(M\sqrt2)$. Near $a/2$ it is analytic, since $1<e^y<2$ there. [Local prime-power recovery](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#ou-local-prime-power-recovery) · [Integrated explicit formula](lean:D5/S3/Weil/Mertens/IntegratedExplicit/WholeFormula.actual_integrated_explicit_formula)

Use the Hilbert kernel $1/[\pi(x-u)]$. With this sign convention it sends positive-frequency cosines to sines. Since $F$ is bounded and Lipschitz near $x$ and $b$, the increment has the representation

$$
S(x)-S(b)=\frac1\pi\operatorname{PV}\int_{\mathbb R}
F(u)\left(\frac1{x-u}-\frac1{b-u}\right)du .
$$

To prove it, first replace $1/(\pi v)$ by $q_\varepsilon(v)=v/[\pi(v^2+\varepsilon^2)]$. The difference of kernels is absolutely integrable, so the cosines in $F$ may be integrated term by term. The Fourier integral of the Cauchy kernel gives $\int_{\mathbb R}q_\varepsilon(v)\sin(\gamma v)\,dv=e^{-\varepsilon\gamma}$ as a symmetric improper integral for $\gamma>0$. The result is a sum of sine increments damped by $e^{-\varepsilon\gamma}$. As $\varepsilon$ decreases to zero, the total probability bounds that series. Around each kernel center, subtract the local value of $F$ and use its Lipschitz bound. At infinity the kernel difference is $O(|x-b|/u^2)$. The limit gives the stated principal value.

Extract the hinge $Jv_+\mathbf1_{|v|<r}$ from $F(a+v)$, with $r>0$ small enough to isolate the log of $2$. The local remainder is $C^{1,1}$ because its one-sided first derivatives agree at $a$ and its one-sided second derivatives are bounded nearby. After multiplication by a smooth cutoff, the Hilbert integral of the compactly supported $C^{1,1}$ function $g$ is $\pi^{-1}\int_0^\infty[g(x-v)-g(x+v)]\,dv/v$. The Lipschitz bound on $g'$ permits differentiation inside the integral and gives a continuous derivative. The remaining part is supported away from the local kernel center and its differentiated kernel is integrable at infinity, giving a $C^1$ increment. At $x=a+d$ the hinge contributes

$$
\frac{J}{\pi}\operatorname{PV}\int_0^r \frac{v}{d-v}\,dv
=\frac{J}{\pi}\bigl[-r+d(\log|d|-\log|r-d|)\bigr].
$$

Thus $S(a+d)-(J/\pi)d\log|d|$ is locally $C^1$. The same local argument with the analytic $F$ near $t_0=a/2$ gives $S\in C^1$ there. In the projection difference $C_{12}(t)=S(2t)/2-S(t)F(t)$ only the doubled argument meets the hinge. Substituting $d=2h$ gives the positive coefficient $\kappa=J/\pi$. The additional term $(J/\pi)h\log 2$ belongs to the $C^1$ remainder.

For the counting controls, put $\bar N(x)=x[\log(x/(2\pi))-1]/(2\pi)+7/8$. The continuous control uses $d\bar N(x)$ for $x>2\pi$. The discrete control uses the positive midpoint ordinates on the increasing branch defined by $\bar N(g_j)=j-1/2$ for $j\ge1$. Multiply each by $(x^2+1/4)^{-1}$ and normalize separately to a probability measure. Both counts have the same leading term as the actual count, so both give the same short-time matrix coefficient when the normalization uses their own mass $W$.

For the continuous control, the time derivative of the complex phase mean is an oscillatory integral. Up to constant factors its amplitude is $A(x)=x\bar N'(x)/(x^2+1/4)$. Since $A(x)\to0$ and $A'(x)=O(\log x/x^2)$, integration by parts against $e^{itx}$ gives uniform convergence of the derivative integral on compact time intervals away from zero.

For the discrete control, let $g=\bar N^{-1}$ on the increasing branch. Up to constant factors the differentiated sum is $\sum_{j\ge1}b_t(j-1/2)$ with $b_t(u)=g(u)e^{it g(u)}/(g(u)^2+1/4)$. Changing variables $x=g(u)$ in the corresponding integral gives the continuous derivative integral, with a smooth contribution from the finite difference at the lower endpoint. For $x=g(u)$, $g'=2\pi/\log(x/(2\pi))$ gives $g^{(j)}=O(x^{1-j}/\log^{j+1}x)$ for $j=2,3,4$. The chain rule on bounded time intervals gives $b_t'\to0$ and $b_t^{(4)}=O(1/(x\log^4 x))$, both uniformly in time. A third-order Taylor expansion about the midpoint of each unit interval gives the integral minus its midpoint value as $1/24$ times the change in the first derivative from endpoint to endpoint, with an error bounded by a constant times the supremum of $|b_t^{(4)}|$ on the cell. The derivative terms telescope, leaving only boundary values. The fourth-derivative errors have summable tails by $du=\bar N'(x)\,dx$ and $\int^\infty dx/(x\log^3 x)<\infty$. The differentiated sum therefore converges uniformly on compact time intervals away from zero, and the original phase sum converges absolutely and uniformly. Thus $F,S$ for both counting controls are $C^1$ near $t_0$ and $2t_0$, and their $C_{12}$ is $C^1$ near $t_0$.

**A two-scale reading.** For $h>0$ form the centered slope $D(h)=[C_{12}(t_0+h)-C_{12}(t_0-h)]/(2h)$. For the full actual spectrum, $D(h)-D(2h)\to-\kappa\log 2\approx-2.3411258354$ because the two slopes of the smooth remainder approach the same derivative. The limit is zero for both counting controls. For example, the local hinge alone, with $r=0.1$ and $4h<r$, gives

$$
-\kappa\log 2+\frac{\kappa}{2}\log\!\frac{r^2-16h^2}{r^2-4h^2}.
$$

At $h=2^{-8},2^{-12}$ this contribution is approximately $-2.37252810,-2.34124663$, respectively. The full finite-step reading also contains the difference between the two slopes of the smooth remainder.

If the actual spectrum is restricted to $G\le T$ and renormalized, let $\tau_T=\Pr(G>T)$ be the omitted mass. Each sine or cosine mean changes by at most $2\tau_T$, giving a single $C_{12}$ error at most $5\tau_T$. If each signed projection difference also has absolute readout error at most $\varepsilon$, the total error in $D(h)-D(2h)$ is at most $3(5\tau_T+\varepsilon)/(2h)$. Taking $T=h^{-2}$ and $\varepsilon=o(h)$ suffices for this bound to vanish, since $\tau_T=O(\log T/T)$. To distinguish the two spectra at a fixed nonzero $h$, enclose each finite-step reading using certified ordinate intervals or intervals for the midpoint roots plus an explicit tail bound, and test whether the intervals are disjoint. Implementing the comparison with the discrete hexagram gates or a physical instrument also requires reachability of the rotations, both joint preparations, and calibration of the signed projection.

### Separating two prime-power weights with one real reading {#ou-li-five-delay-prime-weights}

`ARGUED` Use the full positive-height first Li law, with $m(t)=F(t)+iS(t)$ and $M=2+\gamma_E-\log(4\pi)$. For $a>0$ set $J(a)=\Lambda(e^a)/(M e^{a/2})$ if $e^a$ is a prime power, and $J(a)=0$ otherwise. Put $A=J(a)$ and $B=J(2a)$. At equal delays the sine diagonal entry of the covariance block is $C_{11}(t)=[1-F(2t)]/2-S(t)^2$. For each $0<h<a/2$, form the symmetric difference $D(u)=C_{11}(a+u)+C_{11}(a-u)-2C_{11}(a)$ at $u=h,2h$. This family of five-delay readings gives the limits

$$
B=-\lim_{h\downarrow0}\frac{D(h)}h,\qquad
A=\frac{\pi}{2}\sqrt{-\lim_{h\downarrow0}
\frac{D(2h)-2D(h)}{h^2\log^2h}} .
$$

To obtain both coefficients, work near each center in an interval containing no other prime-power logarithm. In the integrated explicit formula, multiplying the arithmetic hinge in $U(e^{a+h})$ by $e^{-(a+h)/2}/M$ gives $F(a+h)=f(h)+2A\sinh(h/2)\mathbf1_{h>0}$ for real analytic $f$. Positive frequency support fixes the sign in the Hilbert transform for the sine reading, giving $S(a+h)=s(h)+(2A/\pi)\sinh(h/2)\log|h|$ with real analytic $s$. Subtract the value of the analytic factor at $h$ in the numerator of the local integral. The remaining divided difference is analytic, and integrating the kernel $1/[\pi(h-v)]$ on a positive half-interval supplies the logarithm. In the far part, subtracting the kernel at $h=0$ gives a power series near $h=0$ with an integrable $O(|v|^{-2})$ bound on the increment. [Integrated explicit formula](lean:D5/S3/Weil/Mertens/IntegratedExplicit/WholeFormula.actual_integrated_explicit_formula) · [Cosine slope jump](ch03-s04-s09-s01-prime-jump-calibration.md#jump-local-prime-power-recovery)

In the symmetric difference the doubled-delay knot contributes $-B\sinh h$. The odd term involving $S(a)h\log|h|$ in the squared sine mean cancels. Adding the squares from the two sides gives

$$
D(h)=-Bh+h^2[-2(A/\pi)^2\log^2h+c_1\log h+c_0]+O(h^3).
$$

Doubling $h$ and subtracting twice the original expression changes the leading logarithmic coefficient to $-4(A/\pi)^2$. Since $A\ge0$, the nonnegative square root recovers the weight. If $a=\log(p^k)/2$, then $B=\log p/(M p^{k/2})$. Odd $k$ gives $A=0$ and even $k$ gives $A=\log p/(M p^{k/4})$. At $a=\log2$ the limit of $[D(2h)-2D(h)]/(h^2\log^2h)$ is approximately $-45.6308527023$.

In the order $a-2h,a-h,a,a+h,a+2h$, the coefficients of the readings in $D(2h)-2D(h)$ are $(1,-2,2,-2,1)$. If each reading has absolute error at most $\eta$, the worst-case absolute error in this combination is exactly $8\eta$, attained by errors of magnitude $\eta$ with the coefficient signs. Thus $\eta=o(h^2\log^2h)$ suffices to preserve both limits. For the cutoff $G\le H$ with renormalization, put $\tau=\Pr(G>H)$. For $X=\sin(tG)$ and an independent copy $X'$, $\operatorname{Var}(X)=\mathbb E[(X-X')^2/2]$. The integrand lies in $[0,2]$. The truncated pair law is the full pair law conditioned on both draws satisfying the cutoff, an event of probability $(1-\tau)^2$. Thus each $C_{11}$ reading changes by at most $2[1-(1-\tau)^2]\le4\tau$. The Li tail mass is $O(\log H/H)$, so $H=h^{-2}$ gives a cutoff error per reading of $O(h^2\log(1/h))=o(h^2\log^2h)$. A fixed height cutoff gives a smooth trigonometric sum whose local differences lose the nonzero limits above. [Five-delay expansion and numerical example](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7296011339)

## Variance from finitely many equally spaced cosine readings {#ou-app-finite-cosine-variance}

With a shared height, the chapter's signed probe reads $\mathbb E\sin^2(tG)$. With independent draws, it reads $(\mathbb E\sin(tG))^2$. `ARGUED` Put $X_t=\sin(tG)/t$. Then $|X_t|\le G$ and $|X_t-G|\le t^2G^3/6$. The first inequality gives convergence of the variance by dominated convergence. The second gives $|\mathbb E X_t^2-\mathbb E G^2|\le t^2M_4/3$. The squared means also differ by at most $t^2M_4/3$, since $\mathbb E G\,\mathbb E G^3\le M_4$. Their sum gives the finite-gain error in the chapter. [The signed probe and the cosine readings](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-cosine-variance-alias)

At prescribed centers, write $A(\mu)$ for the cosine-reading vector of a law $\mu$ and $V(\mu)$ for its variance. Allow a report error of at most $\eta\ge0$ in each coordinate. The laws compatible with a report $y$ satisfy $\|A(\mu)-y\|_\infty\le\eta$. Use the midpoint of the infimum and supremum of their variances. Two laws can give a common report exactly when their reading vectors are at distance at most $2\eta$, in which case the midpoint of the two vectors is one such report. The optimal worst-case error at these centers is therefore

$$
\frac12\sup_{\|A(\mu)-A(\nu)\|_\infty\le2\eta}|V(\mu)-V(\nu)|,
$$

where both laws obey the support and moment constraints. If the centers have $d$ distinct nonzero absolute values, each law can be replaced by one with at most $d+4$ atoms. Preserve the expectations of the $d$ cosines and of $G,G^2,G^4$. The resulting expectation in $d+3$ dimensions lies in the convex hull of the value vectors. If it lies on the relative boundary of the closed hull, a supporting hyperplane gives a nonnegative linear gap with zero expectation, so the values lie almost surely in that face. Reduce the dimension until the expectation lies in the relative interior and apply Carathéodory's theorem.

### Upper and lower bounds for general positive heights {#ou-app-cosine-positive-rate}

`ARGUED` Write $M_2=247$ and $M_4=73653$. Estimate the second moment by $2(1-A_1)/h^2$. The fourth-order Taylor bound for cosine gives an error of at most $M_4h^2/12$. For the mean, use the periodic folded function $F_h(x)=\operatorname{dist}(x,(2\pi/h)\mathbb Z)$. It equals $x$ on $[0,\pi/h]$ and lies between $0$ and $x$ on the positive axis. Its absolutely convergent cosine expansion is

$$
F_h(x)=\frac{4}{\pi h}\sum_{j\ge1,\ j\ \mathrm{odd}}\frac{1-\cos(jhx)}{j^2}.
$$

Truncating at harmonic $N$ and substituting $A_j$ bounds the mean error by $M_4(h/\pi)^3+8/(\pi Nh)$. The first term bounds $\mathbb E[G\,\mathbf 1_{G>\pi/h}]$. The second uses $\sum_{j>N}j^{-2}\le1/N$. Clip the estimated mean to $[0,\sqrt{M_2}]$. Squaring then increases its error by a factor of at most $2\sqrt{M_2}$. With $h=N^{-1/3}/8$, the second-moment and squared-mean bounds give a variance error of at most $900N^{-2/3}$. The coefficient obtained by substitution is below $882.071$.

The lower bound must cover every $h$ the estimator could choose. Set $s=(2\pi/h)\max(1,\lceil h/(2\pi)\rceil)$ and $p=(1+s)^{-4}$. The laws $\delta_1$ and $(1-p)\delta_1+p\delta_{1+s}$ agree at every grid point and each has fourth moment at most $2$. Since $1\le s\le(1+2\pi)/\min(1,h)$, half the variance gap, $p(1-p)s^2/2$, is at least

$$
\frac{15}{512(1+2\pi)^2}\min(1,h^2).
$$

For small $h$, use a positive kernel concentrated near $\theta=0$. Set $m=\max(2,N,\lceil1/h\rceil)$, $K=4m$, and $Q(\theta)=|\sum_{r=0}^{m-1}e^{ir\theta}|^6$. Integrate over $[-\pi,\pi]$ with measure $d\theta/(2\pi)$, and put $D=\int Q$ and $J=Q/D$. The Fourier coefficients of $J$ are nonnegative and symmetric, with degree $3(m-1)$. Both $J(1+\cos K\theta)$ and $J(1-\cos K\theta)$ are probability densities. Their cosine moments of orders $0$ through $N$ agree because the lowest modulated frequency is $m+3>N$. Push the laws forward by $G=|\theta|/h$ and mix each equally with the same point mass $\delta_b$, where $b=1$ or $2$. The continuous part assigns zero mass to height zero.

For the moment bounds, the geometric sum has modulus at most $\min(m,\pi/|\theta|)$ and at least $2m/\pi$ on $|\theta|\le1/m$. This gives $(2/\pi)^6m^5/\pi\le D\le m^5$. Integrating in two pieces split at $|\theta|=\pi/m$ gives $\int\theta^4 J\le(6\pi^{11}/320)m^{-4}<5600m^{-4}$. The fourth moments of the mixtures are at most $8+5600/(mh)^4\le5608$, and the second moments are at most $\sqrt{5608}<247$.

Write $I_r=\int|\theta|^rJ\cos K\theta$ and $J_1=\int|\theta|J$. Let $\Delta_b$ be the variance under positive modulation minus that under negative modulation. Expanding the squared means gives $\Delta_b=I_2/h^2-(b+J_1/h)I_1/h$, so $|\Delta_2-\Delta_1|=|I_1|/h$. The nonconstant Fourier coefficients of $|\theta|$ equal $-2/(\pi j^2)$ at odd frequencies $j$ and vanish at even frequencies. In the convolution at even frequency $K$, the nonzero contributions have the same sign and come from odd coefficients of $J$, with $|j|\le7m$ for the frequencies of $|\theta|$. The sum of the odd coefficients of $J$ is $(J(0)-J(\pi))/2$, with $J(0)\ge m$ and $J(\pi)\le J(0)/m^6$. Hence $|I_1|\ge(1-1/64)/(49\pi m)$. For at least one of the two values of $b$, the absolute variance gap is at least $|I_1|/(2h)$. The common report forces a worst-case error of at least $(1-1/64)/(196\pi mh)$. For $h\ge N^{-1/3}$ use the period construction. Otherwise $mh\le2N^{2/3}$ and the positive kernel supplies the bound. Each branch gives a coefficient greater than $0.00055$.

Take $N=m=4$, $h=1/4$ and $b=2$ to compute the two laws explicitly. The autocorrelation of the coefficients of $(1+z+z^2+z^3)^3$ at lags $0$ through $9$ is $(580,546,456,336,216,120,56,21,6,1)$. Divide by $580$ for $\widehat J_j$ and reflect for negative indices. Both laws give readings $(\widehat J_j+\cos(j/2))/2$ for $j=1,\ldots,4$. Use the coefficients of $|\theta|$ above and the nonconstant coefficients $2(-1)^j/j^2$ of $\theta^2$ to compute the two variances, approximately $0.605581787980$ and $0.484976175261$. For the replay, use $\int|\theta|J=\pi/2+\sum_{j\ne0}\widehat J_j\widehat{|\theta|}_j$, and use the constant term $\pi^2/3$ in the corresponding sum for $\int\theta^2J$. For $I_r$, take the coefficients at frequencies $16-j$.

### Support separated from zero {#ou-app-cosine-support-gap}

`ARGUED` Suppose $G\ge a>0$. Let $Y$ be the sum of $k\ge1$ independent uniform variables on $[-a/k,a/k]$. Put $T=\pi/h-a$. For $a\le g\le T$, we have $F_h(g+Y)=g+Y$, with mean $g$ over $Y$. For any $g\ge a$, $0\le F_h(g+Y)\le g+Y$. Take $Y$ independent of $G$. When $T>0$, the bias after averaging is at most $\mathbb E[G\mathbf 1_{G>T}]\le M_4/T^3$. The average changes the estimator coefficients. With $\operatorname{sinc}x=\sin(x)/x$ and $\operatorname{sinc}0=1$, it multiplies the $j$th cosine term by $\operatorname{sinc}(ajh/k)^k$, so the original $A_j$ suffice. The first $N$ harmonics of the expansion with constant term $\pi/(2h)$ give

$$
b_N=\frac{\pi}{2h}-\frac{4}{\pi h}
\sum_{1\le j\le N,\ j\ \mathrm{odd}}
\frac{\operatorname{sinc}(ajh/k)^k A_j}{j^2}.
$$

Choose $k=\lceil2\log_2N\rceil$ and $h=2k/(aN)$ for $N\ge16$. The inequality $ah=2k/N\le(4\log_2 N+2)/N\le9/8<\pi/2$ gives $T\ge\pi/(2h)$. At $j>N$ the multipliers have magnitude at most $2^{-k}$. The mean error is therefore at most $M_4/T^3+4\cdot2^{-k}/(\pi Nh)$. Estimate the second moment from the first reading and clip the mean as before to obtain the uniform variance bound

$$
\frac{M_4h^2}{12}+2\sqrt{M_2}\left(\frac{M_4}{T^3}+\frac{4\cdot2^{-k}}{\pi Nh}\right).
$$

The leading term is $O(h^2)$, giving $O((\log N)^2/N^2)$. With $a=14$, $N=2^{32}$, and $k=64$, the rational bounds $\pi>3$ and $\sqrt{247}<16$ give an error below $3\times10^{-14}$. For the same $N$, the lower bound for general positive support exceeds $10^{-10}$. Classical RH places the zeros on the critical line. Analyticity of $\zeta$ near $1/2$ and isolation of its zeros give some $a>0$. The certified enclosure of the first positive ordinate permits $a=14$. [@thm-ou-ch03-imported-rh] · [Positive-ordinate certificate](#ou-app-two-axis-weight-recovery)

### Quarter-turn phases and arbitrarily large spacings {#ou-app-cosine-quarter-phase}

`ARGUED` The actual positive ordinates form an unbounded discrete set. On that set, the function $\gamma$ is outside the linear span of $1,\gamma^2,\gamma^4$ and finitely many cosines from a fixed grid. Along an unbounded sequence of ordinates, divide successively by $\gamma^4$, $\gamma^2$, and $\gamma$ to rule out a linear identity. Thus some signed vector $q$ on finitely many ordinates annihilates those functions and has $\sum_\gamma\gamma q_\gamma\ne0$. Indeed, if every finite set admitted a linear representation of $\gamma$, take a finite evaluation matrix of maximal rank and add one row at a time. Every added row would satisfy the same linear identity on the full support. The fixed Gaussian law has strictly positive mass at each ordinate, so adding and subtracting a sufficiently small $\varepsilon q$ preserves positivity, total mass, the cosine readings, and both even moments. With original mean $\mu_1>0$, the absolute variance difference is $4\varepsilon\mu_1|\sum_\gamma\gamma q_\gamma|>0$.

Now suppose that in every finite integer relation $\sum_i k_i\gamma_i=0$, the coefficient sum lies in $4\mathbb Z$. Choose $K\ge1$ and prescribe target phases $\pi/2-\gamma/K$ on the finite set $\gamma\le R=K^2$. The continuous Kronecker theorem describes the orbit closure by the phase vectors that satisfy all integer relations. The condition modulo $4$ puts these target phases in the closure. The positive-time orbit has the same closure, and recurrence on the compact torus permits arbitrarily large positive times. We can therefore choose $h$ before observing any readings so that $\cos(h\gamma)$ is within $K^{-4}$ of $\sin(\gamma/K)$ on this finite set.

Use $KA_1$ and $K^2(1+A_2)/2$ to estimate the first and second moments, using $\cos^2 u=(1+\cos2u)/2$ for the second. The Taylor and phase errors on the finite set contribute at most $(1+\sqrt{M_2M_4}/6)K^{-2}$ and $(2+M_4/3)K^{-2}$. The tail probability is at most $M_4/R^4$, with first- and second-moment tails at most $M_4/R^3$ and $M_4/R^2$. Thus the tail adds at most $M_4/R^3+KM_4/R^4$ and $M_4/R^2+K^2M_4/R^4$ to the two errors. After clipping the mean and squaring it, the variance error is uniformly $O(K^{-2})$ across all allowed weights. For $K=2^{20}$, the bound is below $4.4\times10^{-8}$ provided the selected $h$ meets the finite-set tolerance. An error of at most $\eta$ in each of the two reports adds at most $(K^2/2+2\sqrt{M_2}K)\eta$ to the bound.

For any fixed full-support Gaussian weights $p_\gamma>0$, let $S_v(h)=\sum_\gamma p_\gamma\sin(h\gamma)$. The same condition modulo $4$ lets the Kronecker theorem approximate the constant phase $\pi/2$ on any finite set. Taking the omitted mass to zero yields $\sup_{h>0}S_v(h)=1$. Conversely, for a relation violating the condition, let $d=\operatorname{dist}(\sum_i k_i,4\mathbb Z)>0$ and let $u_i\in[-\pi,\pi]$ be the principal residue of $h\gamma_i-\pi/2$. Then $|\sum_i k_i u_i|\ge\pi d/2$. The inequality $1-\cos u_i\ge2u_i^2/\pi^2$ and weighted Cauchy–Schwarz give, for every $h$,

$$
1-S_v(h)\ge\frac{d^2}{2\sum_i k_i^2/p_{\gamma_i}}>0.
$$

The condition modulo $4$ is thus equivalent to the sine component of the full-support Gaussian reading approaching $1$ arbitrarily closely. The [phase-support argument](#ou-app-li-two-axis-rank) gives at least three distinct phases for each $h>0$, implying $S_v(h)<1$. Continuity and $S_v(0)=0$ give a positive minimum of $1-S_v$ on every $[0,H]$. This bound is for the sine deficit. A relation violating the condition also falls short of establishing a positive variance error. For example, on the synthetic support $\{1,3\}$, the coefficient sum of $3\cdot1-3=0$ is $2$, but $h=\pi/3$ gives $A_1=3p/2-1$, recovering the mass $p$ at height $1$ and the variance exactly.

`CERT` Take the book's eight ordinate intervals of radius $10^{-6}$. Write their centers as the integer vector $c$ in units of $10^{-6}$. Then $10^6|\sum_i k_i\gamma_i|\ge|k\cdot c|-\|k\|_1$. For vectors with $\|k\|_1\le17$ and coefficient sum indivisible by $4$, this integer lower bound has minimum $14$, excluding all $50{,}170{,}384$ such vectors. To replay, split $k$ into two groups of four and bin the right group by norm and coefficient sum modulo $4$. Sort each bin by its dot product with the corresponding part of $c$. For every left group, count every entry in each admissible bin and use binary search to find the dot product closest to the negative left dot product. Extending the norm bound to $18$ gives the vector $(-3,-2,-1,4,1,2,-4,1)$, whose interval $[-12,24]\times10^{-6}$ contains zero. The full-spectrum condition requires evidence beyond this finite table. [The eight input enclosures](https://github.com/the-omega-institute/trureturing-books/blob/6c7e8b2d7555bc553d444a4fb603d6e35acbc50a/books/omega-unification/en/appendix-a-transfer-spectrum.md#L321)

**How much tail variance can noisy readings resolve?** `ARGUED` Let $R(N,H,\eta)$ be the minimax absolute error in estimating variance from the first $N$ cosine readings, with the spacing chosen in $0<h\le H$. Write $g=\gamma_1$ for the first positive ordinate and take $0<\eta<1$. Starting from $\delta_g$, move mass $\eta$ to the largest positive ordinate $b_\eta$ at most $X_\eta=(g^4+(M_4-g^4)/\eta)^{1/4}$. This keeps the fourth moment at most $M_4$. The Riemann–von Mangoldt count gives $b_\eta/X_\eta\to1$, since for each fixed $0<\varepsilon<1$ the interval $((1-\varepsilon)X,X]$ contains an ordinate for all sufficiently large $X$. The second moment after the move is $g^2+O(\sqrt\eta)$ and hence lies below $M_2=247>g^2$ for all sufficiently small $\eta$. Every cosine expectation changes by at most $2\eta$, so the midpoint of the two reading vectors is admissible under either law. Their variances differ by $\eta(1-\eta)(b_\eta-g)^2$. Uniformly in $N,H$, this gives

$$
R(N,H,\eta)\ \ge\ \left(\tfrac12\sqrt{M_4-g^4}-o(1)\right)\sqrt\eta
\qquad (\eta\downarrow0).
$$

Take $h=\eta^{1/4}\le H$, $a=14$, and $k=\lceil\log_2(1/\eta)\rceil$. When $N\ge2k/(ah)$, the [folded mean estimator](#ou-app-cosine-support-gap) has truncation error at most $4\cdot2^{-k}/(\pi Nh)$ and folding bias at most $M_4/(\pi/h-a)^3$ for small $\eta$. The reading errors add at most $\pi\eta/(2h)$ to its error, since the reciprocal squares of the odd positive integers sum to $\pi^2/8$. Clipping the mean to $[0,\sqrt{M_2}]$ and then squaring multiplies its error by at most $2\sqrt{M_2}$. The second-moment error is at most $M_4h^2/12+2\eta/h^2$. Together the bounds give $R(N,H,\eta)=\Theta(\sqrt\eta)$ with this spacing and sampling budget; when $h$ is a fixed multiple of $\eta^{1/4}$ the mean still contributes only $O(\eta^{3/4})$. **The leading constant.** Write $L=M_4-g^4$. The lower bound has constant $\frac12\sqrt L\approx91.84$; the second-moment estimate above, with $h$ chosen optimally, has constant $\sqrt{2M_4/3}\approx221.6$. Since $G\ge g$, the bias of the second-moment estimate can be centered. Take finitely many $\tau_i>0$ and real $w_i$ with $\sum_iw_i\tau_i^2=2$, put $\varkappa(y)=\bigl(\sum_iw_i(1-\cos\tau_iy)-y^2\bigr)/y^4$, and let $-\lambda\le\varkappa(y)\le\lambda'$ for $y>0$, with $\lambda,\lambda'\ge0$. Choose a scale $\vartheta>0$ for which every $\vartheta\tau_i$ is an integer multiple of $h$. With exact readings, $\vartheta^{-2}\sum_iw_i\bigl(1-\mathbb E\cos(\vartheta\tau_iG)\bigr)=\mathbb EG^2+\vartheta^2\,\mathbb E[G^4\varkappa(\vartheta G)]$, and $\mathbb E[G^4\varkappa(\vartheta G)]=g^4\,\mathbb E\varkappa(\vartheta G)+\mathbb E[(G^4-g^4)\varkappa(\vartheta G)]$. The sixth-order Taylor remainder of the cosine gives $\lvert\varkappa(y)-\varkappa(0^+)\rvert\le y^2\sum_i\lvert w_i\rvert\tau_i^6/720$, so the first term differs from the constant $g^4\varkappa(0^+)$ by $O(\vartheta^2)$; the second lies in $[-\lambda L,\lambda'L]$. After subtracting $\vartheta^2\bigl(g^4\varkappa(0^+)+\frac{\lambda'-\lambda}2L\bigr)$ from the estimate, the bias is at most $\frac{\lambda+\lambda'}2L\vartheta^2+O(\vartheta^4)$, and the reading errors contribute at most $\eta\sum_i\lvert w_i\rvert/\vartheta^2$. With $\vartheta^2=\sqrt{2\eta\sum_i\lvert w_i\rvert/((\lambda+\lambda')L)}$ the constant of the upper bound becomes $\sqrt{2(\lambda+\lambda')L\sum_i\lvert w_i\rvert}$. A single reading ($\tau_1=1$, $w_1=2$) has $-\frac1{12}\le\varkappa\le0$ and gives the constant $\sqrt{L/3}\approx106.05$. `CERT` Take $\tau=(61,140,262,464,543)/20$, let $w_2,\ldots,w_5$ be $-0.00296751$, $-0.00165293$, $0.00032007$, $-0.00008539$ in this order, and fix $w_1$ by $\sum_iw_i\tau_i^2=2$. With $E(u)=(1-\cos u-u^2/2)/u^4$ we have $\varkappa(y)=\sum_iw_i\tau_i^4E(\tau_iy)$ and $\lvert E'(u)\rvert\le\min(u/360,\,1/(3u))$, hence $\lvert\varkappa'\rvert\le127$. Evaluate $\varkappa$ in interval arithmetic on $2\times10^{-4}\le y\le1.7$ with step $2\times10^{-6}$ in multiprecision and add the variation up to the nearest grid point, at most $127\times10^{-6}$; use the Taylor bound above for smaller $y$; for $y\ge1.7$, $\bigl\lvert\sum_iw_i(1-\cos\tau_iy)\bigr\rvert\le2\sum_i\lvert w_i\rvert<y^2$, so $-0.41<\varkappa(y)<0$. This gives $\lambda\le0.50447$ and $\lambda'\le0.00013$, while $\sum_i\lvert w_i\rvert<0.25440$: the constant is at most $0.5068\sqrt L<93.09$, less than $1.014$ times the constant of the lower bound. Here $\vartheta=20h$: the second moment uses readings $61$, $140$, $262$, $464$, $543$, and together with the mean, $N\ge\max(543,\,2k/(ah))$ is needed. `ARGUED` If the distinct positive ordinates are linearly independent over $\mathbb Q$, which is not known, the leading constant equals the constant of the lower bound: for every $H>0$, $\lim_{\eta\downarrow0}\inf_NR(N,H,\eta)/\sqrt\eta=\frac12\sqrt L$. The argument starts from the [two-law description](#ou-app-finite-cosine-variance). Bounded fourth moments make the admissible laws weakly compact and the variance weakly continuous, so as $N\to\infty$ the optimal worst-case error converges to its value when the readings for all $j\ge1$ are constrained. For all but countably many $h$, the numbers $1$ and $h\gamma/2\pi$ are linearly independent over $\mathbb Q$, and Kronecker's theorem lets $\cos(jh\gamma)$ approach any prescribed signs on finitely many ordinates at once; hence two laws $\mu,\nu$ whose readings all differ by at most $2\eta$ have a difference $\mu-\nu$ of total variation at most $2\eta$. Write the two laws as a common part plus the extra mass $e\le\eta$ of each: the fourth moment of an extra part is at most $L+eg^4$, the Cauchy–Schwarz inequality bounds the difference of second moments by $\sqrt{\eta(L+\eta g^4)}$, and the squared means differ by $O(\eta^{3/4})$. The estimate used here is the midpoint of the supremum and infimum of the feasible variances; it has no explicit formula, and no bound on the growth of $N$ with $\eta$ comes with it.

**A fixed number of exact readings.** `ARGUED` For every fixed integer $N\ge1$ and $0<H<\infty$, we have $R(N,H,0)>0$. To include spacings tending to zero, put $x_h(\gamma)=2(1-\cos(h\gamma))/h^2$ and extend continuously by $x_0(\gamma)=\gamma^2$. For positive spacings, the Chebyshev identities give $1,x_h,\ldots,x_h^N$ the same span as the constant and the first $N$ cosines.

Use the fixed Gaussian law $p$ of the next section and write $m>0$ for its mean. Every actual positive ordinate has positive mass, and the second and fourth moments lie strictly below $M_2,M_4$. Put $F(\gamma)=\gamma^2-2m\gamma$. At each $h>0$ the [phase-support argument](#ou-app-li-two-axis-rank) gives infinitely many phases and hence infinitely many values of $x_h$. Its first $N$ powers and the constant are linearly independent and bounded, whereas $F$ is unbounded on the ordinates. At $h=0$ the even powers and $F$ are also independent. The linear coefficient of $F$ is $-2m$, and polynomials agreeing on infinitely many ordinates are identical.

Fix $h_0\in[0,H]$. Independence gives $N+2$ ordinates for which the evaluation matrix with rows $1,x_h,\ldots,x_h^N,F$ has nonzero determinant at $h_0$. Form $q(h)$ from the cofactors of the last row and normalize it to $\sum_i|q_i(h)|=1$. In a neighborhood of $h_0$ this vector is continuous, annihilates the first $N+1$ rows, and satisfies $|q(h)\cdot F|\ge c>0$. Extend the perturbation by zero off the selected ordinates. Let $B$ be their maximum, $p_*$ their smallest point mass, and $s_r=M_r-\mathbb E_p G^r$ the moment margins for $r=2,4$. Taking $0<\varepsilon<\min(p_*,s_2/B^2,s_4/B^4)$ makes $p\pm\varepsilon q(h)$ admissible probability laws throughout the neighborhood. The two laws give identical reports at positive spacings, and their variances differ by $2\varepsilon|q(h)\cdot F|$ in absolute value. The worst-case error in this neighborhood is therefore at least $\varepsilon c$. Taking the smallest local bound in a finite cover of $[0,H]$ proves the claim.

::: {.problem #prob-ou-cosine-variance-budget title="Variance recovery on actual positive ordinates with finite time and precision"}
Given $0<h\le H$ and error at most $\eta$ in each cosine report, how does the optimal worst-case variance error under the two raw moment bounds depend on $N,H,\eta$ outside the sampling regime above, for variable weights on the actual positive ordinates? In the square-root regime the leading constant lies between $\frac12\sqrt{M_4-g^4}$ and $0.5068\sqrt{M_4-g^4}$; without assuming linear independence of the ordinates, does it equal $\frac12\sqrt{M_4-g^4}$? How slowly may the number of sampling points grow with $\eta$ while keeping the square-root rate? The full-spectrum condition modulo $4$ would give a zero infimum of the worst-case error over unrestricted spacings with two exact readings. [Research question on orthogonal axes and preparations with common marginals](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7290611564)
:::

### Moment bounds for the fixed Gaussian window {#ou-app-cosine-gaussian-moments}

`ARGUED` At $v=1/64$ write $Z_r=\sum_{\gamma>0}n_\gamma\gamma^r e^{-\gamma^2/128}$ for $r=0,2,4$. Classical RH supplies the location $1/2+i\gamma$. Grouping adjacent terms of the alternating eta series in positive pairs gives $\zeta(1/2)\ne0$. For the even test function $f_r(x)=x^re^{-x^2/128}$, use the transform $\widehat f_r(u)=\int_{\mathbb R} f_r(x)e^{-iux}\,dx$. The Guinand–Weil explicit formula for this Gaussian test gives

$$
\begin{aligned}
Z_r &= f_r(i/2)+\frac{1}{2\pi}\int_0^\infty
       f_r(x)\bigl(\operatorname{Re}\psi(1/4+ix/2)-\log\pi\bigr)\,dx\\
    &\quad-\frac{1}{2\pi}\sum_{n\ge2}\frac{\Lambda(n)}{\sqrt n}\widehat f_r(\log n),
\end{aligned}
$$

where $\psi=\Gamma'/\Gamma$. Setting $r=0$ and multiplying the test by $\cos(tx)$ gives the half-spectrum sum $Z_0(t)=\sum_{\gamma>0}n_\gamma e^{-\gamma^2/128}\cos(t\gamma)$, with $Z_0(0)=Z_0$. The chapter subtracts the full-spectrum pole and gamma terms from the prime reading, giving the residual $R_v(t)=-2Z_0(t)$. At $t=0$ it is approximately $-0.50022771753570884$. The factor $-2$ cancels in the normalized readings $A_j=R_v(jh)/R_v(0)=Z_0(jh)/Z_0(0)$. The Gaussian window's second and fourth moments are $Z_2/Z_0$ and $Z_4/Z_0$. [@thm-ou-ch03-imported-rh] · [Guinand–Weil explicit formula, Proposition 5](https://doi.org/10.1007/s00209-021-02820-9)

`CERT` For the replay, enumerate $p^\ell\le4096$ and use the trapezoidal sum on $[0,96]$ with spacing $1/64$, evaluating $\psi$ in 180-bit Arb arithmetic. The transforms are $\sqrt{128\pi}\,e^{-32u^2}$ times $1$, $64-(64u)^2$, and $(64u)^4-384(64u)^2+3\cdot64^2$, respectively. Continue the real part of the gamma term to the average of $\psi(1/4\pm ix/2)$ in the strip $|\operatorname{Im}x|\le1/4$. The series for $\psi$ bounds the modulus of this average minus $\log\pi$ by $14+|\operatorname{Re}x|$. The sum of the absolute integrals along the two strip boundaries is below $10^{10}$ for each integrand, giving an infinite trapezoidal error at most $10^{10}/(e^{32\pi}-1)$. For the omitted real-axis nodes and the half weight at the last node, the decreasing envelope $(14+x)x^4e^{-x^2/128}$ gives a half-line error below $10^{-21}$ by its tail integral and first term. Shifting the transform integral down by $16i$ gives $|\widehat f_r(u)|\le10^9e^{-16u}$ for $u\ge0$. Bound the prime-power tail by $10^9\int_{4096}^\infty(\log x)x^{-33/2}\,dx<10^{-45}$. Enlarging each $Z_r$ enclosure by $10^{-18}$ covers these errors and gives $0.2501138587678544<Z_0<0.2501138587678545$, $246.2171069434733<Z_2/Z_0<246.2171069434734$, and $73652.251473549440<Z_4/Z_0<73652.251473549442$. [python-flint 0.9.0](https://pypi.org/project/python-flint/0.9.0/) · [Infinite trapezoidal rule on the real line, Theorem 5.1](https://doi.org/10.1137/130932132)

## Zero Heights for Individual Native Words {#ou-s3-native-single-word-zero-height-proof}

`ARGUED` Use the critical-line theorem [@thm-ou-ch03-imported-rh]. Draw one positive zero ordinate $0<\gamma\le T$ with equal weight per analytic multiplicity and use it for the entire route. The unrounded rational pair and the fixed rounded pair use the same first-prime phase $x=\gamma\log 2/(2\pi)\bmod 1$. Write $\nu_T$ for its law. At step $j$, starting with $j=0$, select $g$ when $\cos(2\pi 2^j x)\ge0$ and $h$ when it is negative. [Binary selection of the same-clock loops](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-s3-native-holonomy-mixing)

Fold the circle onto $[0,1]$ by $u=2\operatorname{dist}(x,\mathbb Z)$. Doubling on the circle then induces the tent map $u\mapsto 2\min(u,1-u)$. Its first letter is $g$ for $u\le1/2$ and $h$ for $u>1/2$. Starting with $[0,1]$, read the prescribed word backwards and take the inverse branch for each letter. For $g$ use $v\mapsto v/2$ with $0\le v\le1$. For $h$ use $v\mapsto1-v/2$ with $0\le v<1$, since the zero cosine at $u=1/2$ selects $g$. Each step halves the interval length and the branch domains settle endpoint membership. Thus each depth-$d$ word $w$, $d\ge1$, occupies one folded interval $I_w$ of length $2^{-d}$. Its preimage $A_w$ on the circle consists of at most two arcs. The two lifts $x=u/2$ and $x=1-u/2\bmod1$ each halve length, giving total circle length $2^{-d}$.

Take the prime-$2$ marginal in the six-prime smoothing argument, with the same normalized squared Fejér kernel $K_m$ of bandwidth $H\asymp\log T$. On this coordinate the explicit formula gives $\sum_{1\le |k|\le H}|\widehat\nu_T(k)|=O(1/\log T)$. Thus $\nu_T*K_m$ has density $1+O(1/\log T)$ uniformly relative to uniform circle measure. An independent shift $Z$ drawn from $K_m$, with circle distance $\|Z\|$ from zero, satisfies $\Pr(\|Z\|\le H^{-1})\ge c_0>0$ and $\mathbb E\|Z\|=O(H^{-1})$. [Six-prime explicit formula and smoothing estimates](ch03-s04-poisson-preparations-and-clock-readouts.md)

Let $B_r$ be the closed $r$-neighborhood of the at most four endpoints of $A_w$. Its circle length is at most $8r$. From $B_r$ a shift of length at most $H^{-1}$ lands in $B_{r+H^{-1}}$, so $c_0\nu_T(B_r)\le(\nu_T*K_m)(B_{r+H^{-1}})=O(r+H^{-1})$. For a fixed shift $z$, membership in $A_w$ can change only from a starting point in $B_{\|z\|}$, including ties. Averaging over shifts and integrating the smoothed density over $A_w$ gives

$$
\left|\nu_T(A_w)-2^{-d}\right|=O(1/\log T).
$$

The constant is independent of $w$ and $d$. Hence $\log T\ge C2^d$ gives every prescribed word mass at least $2^{-d-1}$ and covers all depths $1\le d\le\lfloor\log_2(\log T/C)\rfloor$ at the same height. For arbitrary events of depth $d$ over the $64$ gates, the six-prime law gives a total variation bound of $O((2^d+1)/\log T)$. Such an event can involve every cut at every step.

To allow for readout error, restrict $I_w$ to its middle half. Its circle preimage has length $2^{-d-1}$ and still has at most four endpoints. The same estimate, with a larger $C$, gives this set mass at least $2^{-d-2}$. The middle half is at distance at least $2^{-d-2}$ from either end of $I_w$. Since folding is $2$-Lipschitz, an error of less than $2^{-d-3}$ in the initial circle phase preserves the entire word. For an ordinate estimate it suffices that $|\widehat\gamma-\gamma|<(2\pi/\log 2)2^{-d-3}$.

The Riemann–von Mangoldt count gives $N(T)\asymp T\log T$. Subtracting the counting formula with its $O(\log t)$ remainder at $\gamma+1$ and $\gamma-1$ bounds the analytic multiplicity by $m_\gamma\le N(\gamma+1)-N(\gamma-1)=O(\log(T+2))$. Under the height condition above, divide the zero count in the middle half by this multiplicity bound. Each word then has at least $cT2^{-d}$ distinct ordinates with the stated phase margin. Let $R$ be the largest number of occurrences of any complete word in the equal-weight list. The additional condition $T\ge C'R2^d$ supplies a different ordinate for each occurrence of that word. Distinct complete words have disjoint phase sets, so all ordinates selected for the list are distinct. [Riemann–von Mangoldt count in Chapter 3](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-2)

## Rational rotational steps under the full signed zero spectrum {#ou-app-pade-arc-error}

The [Euler and Cayley comparison](ch03-s04-poisson-preparations-and-clock-readouts.md) uses the unwrapped angle $\phi=\omega\Gamma$ for a draw from the full signed Poisson zero law, with fixed $\omega\ne0$. For a fixed finite mixture of centers, assign each signed zero occurrence its usual probability $W(\gamma)$ and put $A=\sum_j p_j a/Z_a(u_j)>0$. The paired positive-ordinate weight is $W(\gamma)+W(-\gamma)=2A/\gamma^2+O(\gamma^{-4})$. The critical-line theorem lets signed ordinates represent every nontrivial zero in this preparation. The positive zero count is $N_+(T)=T\log T/(2\pi)+O(T)$.

`ARGUED` Let $B\to\infty$ and suppose a family of test functions $F_B(x)$ converges uniformly on compact subintervals of $(0,\infty)$ to a continuous function $F(x)$, with $|F_B(x)|\le C\min(x^p,1)$ for some fixed $p>1$. Then

$$
\frac{B}{\log B}\mathbb E F_B(|\Gamma|/B)\longrightarrow
\frac A\pi\int_0^\infty F(x)\frac{dx}{x^2}.
$$

On each compact interval away from zero, the counting measure of positive ordinates $\gamma/B$, divided by $B\log B$, converges to $dx/(2\pi)$ by the count at interval endpoints. Their paired weights on this interval are uniformly $2A/(B^2x^2)+O(B^{-4})$. The compact-interval limit follows by Riemann sums. Splitting the remaining sums into dyadic blocks gives an upper bound $O(\delta^{p-1})+o(1)$ after normalization for $x\le\delta$, and upper limiting bound $O(1/M)$ for $x\ge M$. These estimates use the paired weight bound $C/(1+\gamma^2)$ and $N_+(T)=O(T\log(e+T))$. Let $\delta\downarrow0$ and $M\uparrow\infty$.

`MODEL` Perform $N$ identical norm-preserving rational rotation steps with real increment $y=\phi/N$. Suppose their continuous unwrapped odd phase function $f(y)$ has $y-f(y)=\kappa y^m+o(y^m)$ at zero, with an odd integer $m\ge3$ and $\kappa>0$. Take $B=N^{(m-1)/m}/|\omega|$. The squared endpoint chord is $4\sin^2(N(y-f(y))/2)$. In terms of $x=|\Gamma|/B$ it converges on compact intervals to $4\sin^2(\kappa x^m/2)$, and is bounded by $C\min(x^{2m},1)$ from the local defect and the global chord bound. Therefore its exact leading expectation is

$$
\mathbb E\,|e^{iN f(\phi/N)}-e^{i\phi}|^2
\sim\frac A\pi\frac{\log B}{B}\,
2\kappa^{1/m}\Gamma(1-1/m)\cos\frac{\pi}{2m}.
$$

Here the Gamma integral follows on setting $t=\kappa x^m$ and integrating $(1-\cos t)t^{-1-1/m}$ by parts, which gives $m\int_0^\infty t^{-1/m}\sin t\,dt$. Introducing an exponential damping factor and passing to its zero-damping limit by the Dirichlet tail bound gives the stated constant. Uniform chord convergence for growing phase bands $|\phi|\le P_N$ holds exactly when $P_N=o(N^{(m-1)/m})$. At a nonzero fixed fraction of that critical phase scale the local defect tends to a nonzero constant, with a nonzero chord for a sufficiently small fraction.

**The complete family of diagonal rational steps.** For a positive integer $r$, define the exponential Padé polynomial and the associated rotation

$$
P_r(z)=\sum_{k=0}^r\frac{(2r-k)!r!}{(2r)!(r-k)!k!}z^k,\qquad R_r(y)=\frac{P_r(iy)}{P_r(-iy)}.
$$

The ratio is well-defined for every real $y$ and has unit modulus. Its continuous phase $f_r$, with $f_r(0)=0$, obeys

$$
1-f_r'(y)=\frac{[r!/(2r)!]^2 y^{2r}}{|P_r(iy)|^2}.
$$

`ARGUED` Write $h(t)=t^r(1-t)^r$. Finite integration by parts, terminating because $h$ is a polynomial of degree $2r$, gives

$$
e^zP_r(-z)-P_r(z)=\frac{(-1)^r z^{2r+1}}{(2r)!}\int_0^1 e^{tz}t^r(1-t)^r\,dt.
$$

Indeed the boundary derivatives below order $r$ vanish, while $h^{(r+k)}(0)=(r+k)!(-1)^k\binom rk$ and $h^{(r+k)}(1)=(-1)^{r+k}h^{(r+k)}(0)$. Reindexing the boundary sum by $r-k$ gives the displayed identity. It implies that the logarithmic derivative of $P_r(z)/P_r(-z)$ is $1+O(z^{2r})$ near zero. Thus the polynomial

$$
P_r(z)P_r(-z)-P_r'(z)P_r(-z)-P_r(z)P_r'(-z)
$$

vanishes through degree $2r-1$. Its degree is at most $2r$, and its leading coefficient is $(-1)^r[r!/(2r)!]^2$. Substituting $z=iy$ proves the derivative identity. If $P_r(iy)$ vanished, that polynomial identity would force $y=0$, contrary to $P_r(0)=1$. Its real coefficients give conjugate numerator and denominator, so the step preserves the norm exactly. For rational $y$ its Cartesian coordinates are rational.

Its local phase defect is $[r!/(2r)!]^2y^{2r+1}/(2r+1)+o(y^{2r+1})$. Hence the full-law RMS error has order $N^{-r/(2r+1)}\sqrt{\log N}$, with the exact constant above. In particular the ordinary Cayley step has $(m,\kappa)=(3,1/12)$, and the fourth-order ratio $(1+iy/2-y^2/12)/(1-iy/2-y^2/12)$ has $(m,\kappa)=(5,1/720)$. These are errors of repeated rational approximations to an unwrapped continuous rotation. The exact arc rotation composes with zero integration error. Both rational steps preserve the norm at every increment, so the residual error here measures phase rather than norm drift.

**The best rate at fixed total rational degree.** Keep the same signed zero law. Allow any fixed rational response $U$ of reduced denominator degree at most $K$, with complex coefficients, no real poles, and $|U(x)|=1$ on the real line. Over this class both the optimal RMS chord error and the square root of the mean projective fidelity deficit, for the original unwrapped input $\phi$, have order $\sqrt{\log K/K}$. This includes compositions of predetermined rational rotational steps whose total degree is at most $K$. A single Padé step of order $K$ attains both orders.

`ARGUED` For the uniform estimates, use the positive norm polynomial. The coefficient ratio in $P_r$ gives $zP_r''-(2r+z)P_r'+rP_r=0$. With $f=P_r(z)$, $g=P_r(-z)$, set $H=fg$, $J=f'g-fg'$ and $S=f'g'$, differentiating with respect to $z$. The two polynomial equations imply $H''=(2r/z)H'+J+2S$, $J'=(2r/z)J+H'-(2r/z)H$ and $S'=(4r/z)S+(r/z)J$. Elimination gives

$$
z^2H'''-6rzH''+(2r+8r^2-z^2)H'+2rzH=0.
$$

Write $H(z)=\sum_{k=0}^r(-1)^k a_k z^{2k}$. With $a_0=1$, comparison of the coefficient of $z^{n-1}$ for $n=2k$ gives

$$
\frac{a_k}{a_{k-1}}=\frac{2r-n+2}{n(n-2r-1)(n-4r-2)}>0\quad (1\le k\le r).
$$

Therefore $|P_r(iy)|^2\ge1$. The phase derivative identity bounds $|y-f_r(y)|\le\kappa_r|y|^{2r+1}$ globally, with $\kappa_r=[r!/(2r)!]^2/(2r+1)$. For $r=K,N=1$, use $K!/(2K)!\le(K+1)^{-K}$, so $\kappa_K K^{2K+1}\le1/2$. The squared chord error is bounded by $4\min((|\phi|/K)^2,1)$. Counting the zeros below $K/|\omega|$ and summing the remaining Poisson tail gives an upper expectation of order $\log K/K$.

For the lower bound let $U^*(z)=\overline{U(\bar z)}$. The rational identity $UU^*=1$ pairs every pole $z_j=a_j+ib_j$ with its conjugate zero, counting multiplicity. Their numerator and denominator degrees agree because $|U|=1$ on the real line. In reduced form

$$
U(x)=c\prod_{j=1}^m\frac{x-\bar z_j}{x-z_j},\qquad |c|=1,\quad m\le K.
$$

For a continuous phase lift $F$ the derivative is $F'(x)=-\sum_j2b_j/[(x-a_j)^2+b_j^2]$. Each summand has absolute integral $2\pi$ over the real line, so the total variation of $F$ is at most $2\pi K$. If $\omega<0$, replace $U(x)$ on the positive ray by $\overline{U(-x)}$; both losses and the variation bound are retained.

Partition $[192\pi K,384\pi K]$ into $48K$ cells of length $4\pi$. At most $24K$ cells have phase variation greater than $\pi/12$. In each other cell $[a,a+4\pi]$, the phase $x-F(a)$ crosses a whole translate of $[5\pi/12,7\pi/12]$ by a multiple of $2\pi$. Retain this interval of $x$ of length $\pi/6$. Since $|F(x)-F(a)|\le\pi/12$, the actual defect $D=x-F(x)$ stays in $[\pi/3,2\pi/3]$ modulo $2\pi$. The chord square is at least one and the real projective fidelity deficit $\sin^2D$ is at least $3/4$ there.

This step also uses the local zero-count bound deduced from the critical-line theorem. The counting remainder $O(\log T/\log\log T)$ used in Chapter 3 implies that each retained ordinate interval, of common positive length $\pi/(6|\omega|)$ at height comparable to $K$, contains order $\log K$ zeros uniformly in its position. Their Poisson weights per occurrence are bounded below by a fixed multiple of $K^{-2}$. Summing over at least $24K$ disjoint retained intervals gives both expected losses a lower bound proportional to $\log K/K$ uniformly in the fixed response. The chord upper bound already obtained applies to the projective deficit by $\sin^2D\le4\sin^2(D/2)$. [RH zero-count bound](https://arxiv.org/pdf/1503.00955)

This comparison fixes a polynomial degree cost and the original Poisson probability law. Rational coefficient construction, bit complexity, and the physical preparation of the unwrapped phase are additional implementation questions.

**The second coefficient at fixed approximation order.** Keep the fixed Padé order $r$, write $m=2r+1$, $\kappa=[r!/(2r)!]^2/m$, $B=N^{(m-1)/m}/|\omega|$ and $\eta=2/[(m-1)(m+2)]$. Let $E_N$ be the mean squared oriented chord of the two original unwrapped endpoints. Let $J=2\kappa^{1/m}\Gamma(1-1/m)\cos(\pi/(2m))$ and $\psi$ be the Euler Gamma function's logarithmic derivative. Its next coefficient is

$$
E_N=\frac{AJ}{\pi B}(\log B+C_r)+O(B^{-1-\eta}\log B),\qquad
C_r=1-\log(2\pi)+\frac{\psi(1-1/m)-\log\kappa+(\pi/2)\tan(\pi/(2m))}{m}.
$$

`ARGUED` Write $g(x)=2(1-\cos(\kappa x^m))$ and $\epsilon=N^{-1/m}$. The Padé phase identity and its even norm polynomial give $y-f_r(y)=\kappa y^m+O(y^{m+2})$ near zero. On $x\le B^\eta$ the squared-chord difference between the actual $N$-step phase and $g(x)$ is therefore $O(\epsilon^2 x^{m+2})$. Summing against the paired weights on ordinates up to $B^{1+\eta}$ costs $O(\epsilon^2 B^{\eta(m+1)}\log B/B)$, using the zero-count bound. Above that height boundedness of the chord gives a tail $O(B^{-1-\eta}\log B)$. The chosen $\eta$ balances the two errors.

Replacing the paired weight by $2A/\gamma^2$ costs $O(B^{-3}\log B)$ since $g(x)=O(\min(x^{2m},1))$. Write the positive count as its Riemann–von Mangoldt main term plus an $O(\log t)$ remainder. Integrating the latter by parts for $g(t/B)/t^2$, truncated at $B^{1+\eta}$, costs $O(B^{-2}\log B[1+B^{\eta(m-2)}])$. Indeed the rescaled derivative is $O(x^{2m-3})$ near zero and $O(x^{m-3}+x^{-3})$ at infinity. The counting error is within the claimed remainder because $\eta(m-1)<1$. Extending the main integral to infinity then gives

$$
\frac{A}{\pi B}\int_0^\infty g(x)\big[\log B+\log(x/(2\pi))\big]\frac{dx}{x^2}.
$$

For $s$ near one the same damped Gamma integral used above yields

$$
M(s)=\int_0^\infty g(x)x^{-1-s}dx
=\frac{2\kappa^{s/m}}{s}\Gamma(1-s/m)\cos\frac{\pi s}{2m}.
$$

Boundedness at infinity and the order $x^{2m}$ at zero justify differentiation with the additional logarithm. The coefficient of the constant term in the bracket is $-M'(1)-\log(2\pi)M(1)=JC_r$, proving the formula.

For the real projective fidelity of the same unit spinors, the loss is $1-\kappa_{\rm proj}=\sin^2D$, where $D$ is the unwrapped phase defect. Since $4\sin^2D$ is the oriented chord square for doubled endpoints, its expectation is exactly one quarter of $E_{2N}$ evaluated at frequency $2\omega$. The step argument is unchanged, while the new scale is $2^{-1/m}B$. Hence

$$
\mathbb E[1-\kappa_{\rm proj}]=\frac{2^{1/m}AJ}{4\pi B}\big[\log B+C_r-\tfrac1m\log2\big]+O(B^{-1-\eta}\log B).
$$

The two losses have different exact coefficients and both depend on the same original full-spectrum law. The proof of this fixed-order expansion uses the ordinary global zero-count remainder once the critical-line theorem has given the full signed-ordinate law.

## The exact rational phase budget on separate spectral bands {#ou-app-rational-band-coefficient}

`ARGUED` A finite rational degree allocates a total phase variation across disjoint bands. Keep the preceding signed Poisson law and let $S$ be a fixed finite union of bounded intervals of positive length, with overlapping or touching components merged. For $K\to\infty$, choose one rational $U$ before the draw, with reduced denominator degree at most $K$, no real poles and $|U(x)|=1$ for real $x$. Write $F$ for a continuous phase lift and $D(x)=x-F(x)$. For either $\ell(d)=2-2\cos d$ or $\ell(d)=\sin^2d$, let $b$ be its periodic mean ($2$ or $1/2$ respectively). Define the best unnormalized band loss by

$$
R_{K,\ell}(S)=\inf_U\mathbb E[\mathbf 1_{\{\phi\in KS\}}\ell(D(\phi))].
$$

If $|S|<2\pi$ then $R_{K,\ell}(S)=o(\log K/K)$. For $|S|\ge2\pi$, choose the least $\rho$ with $|S\cap[-\rho,\rho]|=2\pi$. Then

$$
\lim_{K\to\infty}\frac{K}{\log K}R_{K,\ell}(S)
=\frac{A|\omega|b}{2\pi}\int_{S\cap\{|s|>\rho\}}\frac{ds}{s^2}.
$$

The critical total length is $2\pi K$ across all bands and both signs. At equality the coefficient vanishes. Above it the optimal loss retains the stated positive weighted contribution. The infimum uses a single function of the unwrapped input on all bands.

**Uniform spectral transfer.** For a fixed finite union $C$ separated from zero, the signed occurrence weight satisfies $W(\gamma)=A/\gamma^2+O(|\gamma|^{-3})$. Applying the [critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) to the argument-term estimate in the Riemann–von Mangoldt formula gives $O(\log K/\log\log K)$ discrepancy from its smooth density over subintervals of $KC$ after rescaling to $x=\omega\gamma$. The identity $U(z)\overline{U(\bar z)}=1$ yields a unit constant times at most $K$ factors $(x-\bar z_j)/(x-z_j)$, with nonreal poles $z_j$ counted with multiplicity. Consequently $\int_{\mathbb R}|F'|\le2\pi K$. The bounded test $s^{-2}\ell(D(Ks))$ on $C$ has variation $O(K)$ uniformly in the response, since $\ell$ is Lipschitz. Stieltjes integration by parts against the counting discrepancy, and replacement of the smooth density by $\log K/(2\pi|\omega|)$, give

$$
\frac K{\log K}\mathbb E[\mathbf 1_{\{\phi\in KC\}}\ell(D(\phi))]
=\frac{A|\omega|}{2\pi K}\int_{KC}\frac{\ell(D(x))}{(x/K)^2}\,dx+o(1).
$$

The error is uniform under the total degree bound. At a nonzero scaled boundary the same counting discrepancy makes a single endpoint contribution $o(\log K/K)$, even with multiplicity.

**Lower bound.** Write a primitive of $\ell$ as $bd+P(d)$ with $P$ bounded and periodic. Since $D'=1-F'$,

$$
\ell(D)=b+(\ell(D)-b)F'+(P(D))'.
$$

For a bounded nonnegative weight $q(s)$ of bounded variation on $C$, the last term integrated against $q(x/K)$ contributes $O(1)$ by parts. As $|\ell-b|\le b$, one obtains the bound $K^{-1}\int_{KC}q(x/K)\ell(D(x))dx\ge b(\int_C q(s)ds-2\pi\|q\|_\infty)-O(K^{-1})$. Use $C=S\cap\{|s|\ge\varepsilon\}$ and the capped weight $q(s)=\min(s^{-2},\rho^{-2})$ for $|S|\ge2\pi$. Apply the spectral transfer, let $\varepsilon\downarrow0$ and use the central length $2\pi$. This gives the claimed coefficient from below.

**Construction inside a strict phase budget.** Take any fixed target union $T$ of $r$ intervals with $|T|<2\pi$. Choose $\eta>0$ such that $|T|+2r\eta<2\pi$. Put $h=3\log(K+2)$, $\delta=h^{-3}$ and $M=h^2$. The factors $(x-c-ih)/(x-c+ih)$ have derivative $p_h(x-c)$ in their phase, where $p_h(u)=2h/(u^2+h^2)$. The $2\pi$-lattice sum of $p_h$ has Fourier coefficients $e^{-h|j|}$, so it equals $1+O(e^{-h})$ uniformly. Keep the factors with centers within $\eta K$ of $KT$. Their count is at most $(|T|+2r\eta)K/(2\pi)+O(r)$. Partition $[-MK,MK]$ into blocks of length at most $\delta K$. In each block replace its $v$ remaining lattice centers by one factor centered at one of them and of width $vh$. Discard centers outside that large interval. For $x\in KT$, the original and replacement block sums both equal $2vh/(x-c)^2$ with relative error $O_\eta(\delta+(h\delta+h/K)^2)$. The sum over all remote centers is $O_\eta(h/K)$ and the discarded tail is $O(h/(MK))$. The resulting product $Q$ has a phase lift $H$ satisfying $\sup_{KT}|H'-1|=o(K^{-1})$ and consumes only the kept factors plus $O(h^5)=o(K)$ replacements.

Calibrate the constant phase on each component without losing this bound. Choose $x_j\in KT_j$, taking $x_j=0$ for a component containing zero, and choose $\theta_j\in[-\pi,\pi]$ so that $e^{i\theta_j}=e^{ix_j}/Q(x_j)$. Choose real $C^1$ functions $g_j$ on a bounded interval containing $T$ and zero, equal to $1$ on $T_j$ and $0$ on other components. Approximate each derivative by real polynomials of degree at most $\lfloor\sqrt K\rfloor-1$ with uniform error $o(1)$. Integrate from zero with the exact initial value to get polynomials $P_j$ converging in $C^1$. Put $P_K=\sum_j\tan(\theta_j/4)P_j$ and multiply $Q(x)$ by

$$
\left(\frac{1+iP_K(x/K)}{1-iP_K(x/K)}\right)^2.
$$

This adds at most $2\lfloor\sqrt K\rfloor$ to the denominator degree. On each band its phase tends uniformly to the required constant and its derivative is $o(K^{-1})$. The resulting single rational response therefore has uniform chord error $o(1)$ on $KT$. If a component contains zero, the calibration is exact there, so its loss is bounded by $o(1)x^2/K^2$. The actual truncated second moment is $O(K\log K)$, since $\gamma^2W(\gamma)$ is bounded and the zero count is $O(K\log K)$. All components separated from zero have mass $O(\log K/K)$. This proves the strict subcritical estimate.

**Matching the weighted coefficient.** When $|S|\ge2\pi$, use the construction for $T=S\cap[-r_0,r_0]$ with $0<r_0<\rho$ close to $\rho$. The phase variation spent there is at least $K|T|-o(1)$, leaving at most $K(2\pi-|T|)+o(1)$ for the exterior. On $C=S\cap\{|s|>r_0\}$ apply the same primitive identity with weight $s^{-2}$, now bounding the derivative term above by $b r_0^{-2}$ times the remaining variation. The spectral transfer gives

$$
\limsup_{K\to\infty}\frac K{\log K}R_{K,\ell}(S)
\le\frac{A|\omega|b}{2\pi}\left[\int_C\frac{ds}{s^2}+r_0^{-2}(2\pi-|T|)\right].
$$

As $r_0\uparrow\rho$, the second term vanishes. Together with the lower bound this proves the limit, including the equality case. For example, $S=[-2\pi,-\pi]\cup[\pi,3\pi]$ has $\rho=2\pi$ and coefficient $A|\omega|b/(12\pi^2)$. The following section gives the loss rate at this critical total length.

## The critical finite-band loss beyond its vanishing leading coefficient {#ou-app-critical-band-rate}

`ARGUED` Keep the full signed Poisson zero law, one fixed nonzero clock gain $\omega$, and the rational degree budget of the preceding result. For any fixed finite union $S$ of bounded positive-length intervals with positive separation between components and total length $2\pi$, there are constants $0<c<C$ such that, for either chord or projective loss and all sufficiently large integers $K$,

$$
 c\frac{(\log K)^3}{K^2}
 \le R_{K,\ell}(S)\le C\frac{(\log K)^3}{K^2}.
$$

These bounds use the actual zero occurrences, with multiplicity and their original probability weights. The estimates give the sharp order for every such critical union, with constants allowed to depend on the fixed law, gain, and intervals. Endpoints may be included or omitted. The lower bound allows poles in both half-planes.

**Counting and winding.** Write $T=\log K$, $t=\log T$, $x=\omega\gamma$ and $I=KS$, of total length $2\pi K$. The signed occurrence weight is comparable to $(1+x^2)^{-1}$, hence at least $c_1/K^2$ on $I$. Applying the argument-term estimate derived above from the critical-line theorem, we find that the counting discrepancy on any interval of heights comparable to $K$, after rescaling to $x$, is $O(T/t)$ relative to density $(2\pi|\omega|)^{-1}\log(|x|/(2\pi|\omega|))$. This yields one occurrence in each interval of length $\delta=A_0/t$ for a sufficiently large fixed $A_0$. The right and left limits of the counting formula handle interval endpoints and all multiplicities. Fixed-length intervals at large heights have count bounded below by a positive multiple of the logarithm of their height.

Factor $U=B_+/B_-$ into products of the factors $b_j(z)=(z-a_j-ih_j)/(z-a_j+ih_j)$ with $h_j>0$, assigning the unit constant to $B_+$. The total number of factors, with multiplicity, is at most $K$. Write $p_j(x)=2h_j/((x-a_j)^2+h_j^2)$, $P=P_++P_-$ for the sum of all kernels, and $F'=P_+-P_-$. Then $\int_{\mathbb R}P\le2\pi K$. Let $D=x-F(x)$ and $p=2\pi$ or $\pi$ be the loss period, so $\ell(D)\ge(4/\pi^2)\operatorname{dist}(D,p\mathbb Z)^2$.

Suppose the loss of the chosen response is $Q\le\kappa T^3/K^2$, with $0<\kappa\le1$ to be chosen small. Put $M=1+K^2Q/T=O(T^2)$, $\lambda=1+K^2Q/T^2\le1+\kappa T$. Partition each component of $I$ separately into full cells of length $s=p/16$, and choose a representative occurrence in any cell containing a point with loss-phase distance at most $\eta=s/16$ from $p\mathbb Z$. At most $O(K^2Q)$ occurrences fail this goodness test, and every occurrence in $|x|\le2\sqrt K$ passes for large $K$. Outside a bounded central interval the fixed-length cells there contain occurrences. The remaining cells have $\gg T$ occurrences, hence only $O(M)$ full cells lack representatives. Each component has representatives. Let $C$ be the union of the intervals bracketed by the first and last representatives of each component. The missed length is $E=2\pi K-|C|=O(M)$, and successive gaps longer than $2s$ within components have total length $O(M)$.

At representatives write $D=pn+e$, $n$ integral and $|e|\le\eta$. On a gap of length at most $2s$ with $\Delta n>0$, $p\Delta n\le2s+2\eta+\int P_-$, thus $p(\Delta n)_+\le\alpha\int P_-$ with $\alpha=p/(p-2s-2\eta)<2$. On a longer gap the bound is its length plus $2\eta+\int P_-$. Summing only within component brackets bounds the sum of component endpoint differences above by $\alpha\int_C P_-+O(M)$, including the two bounded errors per component. With $V=\int_{\mathbb R\setminus C}P$, direct integration and the degree budget bound this same sum below by $V+2\int_C P_--E$. Consequently $V+\int_C P_-=O(M)$. There are $O(M)$ negative factors and the sum of absolute winding jumps within components is $O(M)$. For any two ordered representatives $u,v$ in the same component, $\int_u^v P\le v-u+O(M)$.

**Selection of a positive pole.** Let $L$ be the rightmost endpoint of $I$ after reflecting if necessary to make this endpoint nonzero. Reflection sends the response to $\overline{U(-\bar z)}$ and reflects the weights, preserving the estimates. Then $|L|$ is comparable to $K$ and the intervals $[L-5d,L-d/4]$ below lie inside this component. For dyadic $d$ in $[K^{1/3},K^{2/3}]$ use the shell $J_d=[L-2d,L-d]$. A factor is local when $d/2\le L-a_j\le4d$, hence local to at most four scales. Let $\tau_j=\int_L^\infty p_j$. Since $\sum\tau_j\le V$, one shell has total local tail $O(M/T)=O(\lambda)$. For local factors $\tau_j=2\arctan(h_j/(L-a_j))$. The sum of local heights at most $d$ is $O(d\lambda)$, and $O(\lambda)$ heights exceed $d$. The number of local heights at most $d$ is $O(d)$ because each puts a fixed positive kernel mass in $[L-5d,L-d/4]$, whose representative-bracketed mass is $O(d)$. On $J_d$ every nonlocal kernel satisfies $p_j(x)\le C\tau_j/d$. Indeed, centers with $a_j\ge L$ have $\tau_j\ge\pi$ and distance at least $d$. For the remaining nonlocal centers, the distance is at least $d/2$, and also at least $(L-a_j)/2$ if $L-a_j>4d$. When $h_j\le L-a_j$ use the inverse-square bound and $\tau_j\gg h_j/(L-a_j)$, and otherwise use $\tau_j\ge\pi/2$ and $p_j(x)\le1/|x-a_j|$. Hence nonlocal factors contribute $O(V)=o(d)$ kernel mass.

Choose a large fixed $J_0$ and a small fixed $\varepsilon>0$. Remove the intervals of radius $J_0h_j$ of local factors with $h_j<\varepsilon$. Their intersections with $J_d$ have total length $O(J_0\varepsilon d)$ and contain $O(J_0\varepsilon dT+dT/t)$ occurrences. The further $O(K^2Q)$ bad occurrences are $o(dT)$. In each full $s$-cell of $J_d$ take its first and third quarter windows. Each has $\gg T$ occurrences. With $\varepsilon$ small enough after fixing $J_0$, at least $d/(3s)$ cells provide a good surviving point in each window. These disjoint pairs $u,v$ have $s/4\le v-u\le3s/4$. Because $F(v)-F(u)=v-u-p\Delta n-\Delta e$ and $|\Delta e|\le s/8$, the sum of their distances from $2\pi\mathbb Z$ is at least $d/24$.

For each removed narrow factor, its removed interval is wholly inside one pair or disjoint from all pair interiors except where it lies outside the pairs. Replace its signed phase increment by the full signed turn if the pair contains its center and zero otherwise. The total error across the pairs is at most twice its tail mass outside the removed interval, at most $8/J_0$. The $O(d)$ narrow factors therefore contribute total error at most $d/100$ for large $J_0$. Nonlocal factors contribute $o(d)$. Choose $H=C_H\lambda$ with large fixed $C_H$. The local factors with $h_j>H$ number $O(d\lambda/H+\lambda)$, so their total mass is at most $d/100+o(d)$. By subadditivity of distance from $2\pi\mathbb Z$, at least $c_2d$ local factors have $\varepsilon\le h_j\le H$. Removing the $O(M)$ negative factors still leaves order $d$ positive candidates.

An interval of length $b$ contains at most $O(b+H+M)$ candidate centers with multiplicity. Enlarge it by $H$ on each side and bracket by representatives with excess length $O(M)$. Each enclosed candidate contributes at least $\pi$ kernel mass, and the representative bound applies. Fix $a_0=1/20$, put $R=\beta T/t$ for a small fixed $\beta>0$, and let $B=H+10R+10$. Exclude centers within $B$ of any occurrence in $I$ with loss greater than $K^{-2a_0}$, within $B$ of gaps longer than $2s$ or with nonzero winding jump, and within $B+T^4$ of each negative center. The first exclusion uses $O(K^{2a_0}T^3)$ occurrences, and the others $O(M)$ gaps of length $O(M)$ or centers. Here $B=O(T)$, and the center-count bound makes the total excluded candidates $o(d)$, since $2a_0<1/3$. Choose a remaining $w=c+ih$ with $B_+(w)=0$ and $\varepsilon\le h\le H$. Every occurrence in $[c-B,c+B]$ has loss at most $K^{-2a_0}$. Any subinterval $J'$ inside this neighborhood with margin $2s$ can be bracketed by representatives with overshoot at most $2s$ on each side. Winding is constant and $P_-=O(M/T^4)$ throughout that bracket. Thus $\int_{J'}P\le C(|J'|+1)$.

**Control of nearby poles on growing disks.** Let $G(z)=B_+(z)^m-e^{imz}B_-(z)^m$, with $m=1$ for chord loss and $m=2$ for projective loss. It is holomorphic and bounded by $2$ in the upper half-plane. On the real axis its squared modulus equals the chord loss or four times the projective loss. On the selected neighborhood all zero occurrences have $|G|\le2K^{-a_0}$. For the real interval $J=[c-h/2,c+h/2]$, write $q_j=a_j-ih_j$ for the lower-half-plane poles of the factors of either product, repeating indices for multiplicity. For $x\in J$ let $n_x(r)$ count $|q_j-x|\le r$. For $0<r\le4R$, every counted factor contributes $\pi$ to the kernel mass in $[x-2r,x+2r]$, so $n_x(r)\le C(r+1)$. For $0<r\le1$, there are only $O(h+1)$ possible indices contributing to this count anywhere in $J$, since each contributes $\pi$ mass in $J$ enlarged by two. Each index contributes on a set of length at most $2r$, giving $\int_J n_x(r)dx\le C(h+1)r$.

Put $S(x)=\sum_{|q_j-x|\le4R}\log(8R/|q_j-x|)$. By integrating the counting function,

$$
 S(x)=n_x(4R)\log2+\int_0^{4R}n_x(r)\frac{dr}{r}.
$$

The bounds for small and large $r$ give $\int_J S(x)dx\le ChR$, using $h\ge\varepsilon$ and $R\ge1$. Also $\int_J P\le Ch$. Hence a measurable set $E_*\subset J$ of length at least $h/2$ has $P(x)\le C_1$ and $S(x)\le C_1R$ there.

For each $x\in E_*$ put $Q_x(z)=\prod_{|q_j-x|\le4R}((z-q_j)/(8R))^m$ and $H_x=Q_xG$. This clears all nearby poles with their full multiplicities, so $H_x$ is holomorphic on the disk $|z-x|\le R$ and a neighborhood thereof. After cancellation, each local factor in each term of $H_x$ is bounded by one because $|z-q_j|$ and $|z-\bar q_j|$ are at most $5R$. For an external factor $|z-q_j|\ge3|x-q_j|/4$. The identity $|b_j(z)|^2=1-4h_j\operatorname{Im}(z)/|z-q_j|^2$ gives $|b_j(z)|^2\le\exp(CR p_j(x))$. Multiplying the bounds and using $P(x)\le C_1$ gives $|H_x|\le2e^{C_2R}$ throughout the disk. On the real segment $|y-x|\le R/4$, $|Q_x(y)|\le1$, so at every sampled occurrence there $|H_x(y)|\le2K^{-a_0}$.

**Interpolation from the actual zero mesh.** Set $N_*=\lfloor R/(4\delta)\rfloor$, which grows as $\beta T/(4A_0)$. Choose a distinct actual ordinate from each interval $[x-R/4+2j\delta,x-R/4+(2j+1)\delta]$, $0\le j<N_*$. All lie in the accurate neighborhood and within $R/4$ of $x$. Their mutual separation is at least $|i-j|\delta$. Let $W_*(z)=\prod_j(z-y_j)$ for these nodes. If $x$ is a node the sample bound applies directly. Otherwise the contour formula for Lagrange interpolation of $H_x$ at $x$ has remainder

$$
 \frac{1}{2\pi i}\oint_{|z-x|=R}\frac{H_x(z)W_*(x)}{(z-x)W_*(z)}\,dz.
$$

Its modulus is bounded by $2e^{C_2R}3^{-N_*}$. The sum of absolute interpolation coefficients is at most $(R/(4\delta))^{N_*-1}2^{N_*-1}/(N_*-1)!\le(6e)^{N_*}$. Choose $\beta$ so that $(\beta/(4A_0))\log(6e)<a_0/2$. Then the sample contribution is at most $2K^{-a_0/2}$. Since $R=o(T)$, the remainder is $O(K^{-c_3})$ for fixed $c_3>0$. At the evaluation point $|Q_x(x)|=e^{-mS(x)}\ge e^{-mC_1R}$, so restoring the nearby poles costs only $e^{O(R)}=e^{o(T)}$. Thus $|G(x)|\le C K^{-c_4}$ for every $x\in E_*$, with fixed $c_4>0$.

The upper half-plane Poisson measure at $w$ has density at least $4/(5\pi h)$ on $J$, assigning $E_*$ mass at least $2/(5\pi)$. Apply the Poisson submean inequality to the bounded subharmonic function $\log(|G|+K^{-c_4})$. Its value on $E_*$ is at most $-c_4T+O(1)$ and elsewhere at most a fixed constant. This gives $|G(w)|\le C K^{-c_5}$ for fixed $c_5>0$. At the selected positive zero, $|G(w)|=e^{-mh}|B_-(w)|^m$. Each negative factor satisfies $1-|b_j(w)|^2\le2h/|c-a_j|$ from its exact upper-half-plane modulus formula. Consequently $1-|B_-(w)|^2\le2h n_-/T^4=O(1/T)$, so $|B_-(w)|\ge1/2$ for large $K$. This forces $h\ge(c_5/m)T-O(1)$, contradicting $h\le H=C_H(1+\kappa T)$ for sufficiently small fixed $\kappa$. All estimates are uniform in the admissible response, yielding the matching lower bound.

**Critical construction.** Take $h_0=4\log(K+2)$ and $w_0=C_0(\log K)^2$. From each component of $I$ trim length $2w_0$ at each nonzero endpoint, leaving any endpoint at zero intact, to obtain a retained union $I_0$. The infinite positive lattice of centers $2\pi j$ and width $h_0$ has phase derivative $1+O(K^{-4})$. Keep centers within distance $w_0/2$ of $I_0$. For $r$ components the enlarged union has length at most $2\pi K-rw_0$, saving $rw_0/(2\pi)-O(r)$ degrees. Discard centers with $|c_j|>K^4$, at derivative cost $O(h_0/K^4)$. Split each remaining complementary gap at its midpoint and assign the unkept centers to the nearer endpoint of $I_0$, with boundary ties assigned once. On each resulting side and exterior ray group the centers by distances $[d,(1+1/16)d)$ from the endpoint, beginning at $d=w_0/2$. There are $O_S(\log K)$ blocks. For each block choose $c$ on its assigned side at distance $d$ from its endpoint of $I_0$. Then $\operatorname{dist}(c,I_0)=d$ and $|c_j-c|\le d/16$ for all centers in the block. Set $y=1/(x-c)$ and $a_j=c_j-c$. On $|y|\le2/d$ define

$$
 E(y)=\exp\left(\tfrac12\sum_j[\log(1-(a_j+ih_0)y)-\log(1-(a_j-ih_0)y)]\right).
$$

The logarithms use their analytic branches at one. Here $|a_j|,h_0\le d/16$, and the log difference is $O(h_0/d)$ per center. A block has $O(d)$ centers, so $|E|\le e^{C_5h_0}$ on the disk. On real $y$, $|E|=1$ and its ratio to its complex conjugate is the exact block product. Replace that product by the ratio of the degree $m_0=\lceil C_6\log K\rceil$ Taylor polynomial of $E$ to its coefficient-conjugate polynomial. Clearing powers of $x-c$ gives a rational response of degree at most $m_0$, whose real zeros and poles cancel. Cauchy estimates on $|y|\le1/d$ give Taylor error at most $H_0 2^{-m_0}$ and derivative error at most $C H_0d(m_0+1)2^{-m_0}$, where $H_0=e^{C_5h_0}$. The polynomial has modulus at least $1/2$ there for sufficiently large fixed $C_6$. Since $|dy/dx|\le d^{-2}$, the phase derivative error is at most $CH_0^2(m_0+1)2^{-m_0}/d$. Taking $C_6$ large makes the numerator $O(K^{-5})$. The $O((\log K)^2)$ total replacement degrees fit the saved budget for large fixed $C_0$.

All block estimates hold on the entire union, since the distance of the block reference from $I_0$ is at least $d$. The resulting product $U_0$ has $|F_0'-1|=O(K^{-3})$ on every retained component. At an anchor of component $j$ choose $\theta_j\in[-\pi,\pi]$ such that multiplying by $e^{i\theta_j}$ makes the phase exact there, and put $v_j=\tan(\theta_j/4)$. Affinely send a fixed real interval containing $S$ into $[0,1]$. In each intervening gap choose a fixed threshold $u_j$ in that coordinate. The real Bernstein polynomial

$$
 B_{n,u}(z)=\sum_{k\ge\lceil nu\rceil}\binom nk z^k(1-z)^{n-k}
$$

approximates the step $1_{z>u}$ exponentially uniformly on the components by the binomial tail bound, since the components have positive distance from the threshold. Taking $n=O_S(\log K)$ large enough, the polynomial $P(x/K)=v_1+\sum_{j<r}(v_{j+1}-v_j)B_{n,u_j}(z(x/K))$ approximates $v_j$ to $O(K^{-3})$ on component $j$. Multiply $U_0$ by $((1+iP)/(1-iP))^2$, of unit modulus and reduced degree at most $2n$. Its phase $4\arctan P$ approximates $\theta_j$ there. Choose $C_0$ large enough for the block replacements and the phase calibration degrees. Integrating the derivative bound of $U_0$ from each anchor gives phase error $O(K^{-2})$ modulo $2\pi$ on the entire retained union. The normalized zero law therefore contributes $O(K^{-4})$ loss there. The removed strips lie only at nonzero endpoints, where $|x|$ is comparable to $K$. Their total count is $O_S((w_0+1)\log K)$ and their weights are $O(K^{-2})$. The bounded loss on these strips proves the upper estimate, including a component ending at zero. One common rational response is chosen before the draw and remains within total reduced degree $K$.

## Which clock-sharing partitions can three heights identify? {#ou-app-three-heights-clock-partitions}

`MODEL` A different measurement needs just three calibrated zero heights. Use two ordered gate slots on each of the two routes and draw a partition afresh for each preparation. Each block independently picks one of the first three positive ordinates, and its slots share that height. Let the known probabilities of the three ordinates be $a,b,c>0$ with sum $1$. In each slot read a $\pm1$ sign for each prime $p=11,13$ with conditional mean $\cos(\gamma\log p)$. All signs are independent given the four heights. The three feature rows $(1,\cos(\gamma\log11),\cos(\gamma\log13))$ have determinant between $0.04512312$ and $0.04512313$. Inverting this matrix separately at each slot recovers the joint law of the four ordered height labels from population means of observed products. [Two-prime readings and zero calibration](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7295564603)

`ARGUED` With uniform height probabilities, the probability of each label sequence under a given partition depends only on which slot labels coincide. Three labels realize $14$ equality patterns. Select a representative of each pattern and pair the resulting rows with the $14$ partitions having at most three blocks. Ordering by refinement gives a triangular matrix with nonzero diagonal, so the rank is exactly $14$. For a nonuniform law, name two unequal probabilities $a,b$ and label the three heights $0,1,2$ in that order. Let $d$ be the mixture weight of four independent blocks and $s$ the weight of the partition tying only slots one and two. The decoded label probabilities satisfy $P(0012)=abc(ad+s)$ and $P(1102)=abc(bd+s)$. Their difference determines $d$. For each remaining partition, assign distinct labels to its blocks. Subtract the probabilities contributed by its previously recovered refinements and divide by the product of its block-label probabilities. This determines all $15$ weights.

The calibration also governs error. Recovering $d$ from the difference of the two sequence probabilities multiplies an error in that difference by $1/(abc|a-b|)$. At $(a,b,c)=(1/2,1/4,1/4)$ the factor is $128$. This coefficient applies to one contrast after decoding the prime readings. [Three-height inverse, rank and error calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7295680472)

`CERT` Add a fifth reference slot to the four gate slots and read the same two prime signals at every slot. The choice of height probabilities now changes which preparations are visible. There are $52$ sharing partitions, and decoding gives probabilities for $3^5=243$ ordered label words. The three height laws $(1,1,1)/3$, $(1,1,2)/4$ and $(1,2,3)/6$ give probability matrices of column ranks $41,51,52$, respectively. For the middle law, assign each labelled partition a coefficient according to its block sizes. In the order $5,41,32,311,221,2111,11111$ the coefficients are $-3,3,1,-4,-2,8,-32$, where $311$ means a triple and two singletons. The positive coefficients sum to $105$, as do the absolute values of the negative ones. Dividing each side by $105$ gives two distinct mixtures with identical probabilities for all $243$ words. To check a word, each partition gives it probability zero if a block has conflicting labels. Otherwise multiply one label probability per block. A nonuniform calibration that separates all four-slot mixtures can thus leave one direction undetermined when a reference slot is added. [Five-slot coefficients and rank calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7296293276)

`CERT` If the instrument discards a sequence using signs already observed, the filtering rule must use quantities that can be decoded on each trial. In a separate experiment use the first, second and fourth positive zero ordinates. On beat $j$ record the deterministic sign $\operatorname{sgn}\cos(2^{j-1}\gamma\log\ell)$ for each selected prime $\ell$. Among $2,3,5,7,11,13$, the unique pair that distinguishes all three heights on each of the first four beats is $\{5,13\}$. For five beats the minimum is three primes, attained by $\{3,5,11\}$ or $\{3,5,13\}$. Keep only records whose first two decoded heights agree. This leaves $81$ five-beat words. Their probabilities per launched preparation form a matrix of rank $14$ for equal height weights, $29$ for exactly two equal weights and $30$ for three distinct weights. At $(1,1,3)/5$, for example, the unfiltered word law determines all $52$ partition weights, while filtering leaves $23$ undetermined directions. Why does measuring the total acceptance rate add no information here? If the first two beats originally share a block with probability $\alpha$ and label $i$ has weight $p_i$, the raw probability of accepting a word that starts with $i$ is $p_i[\alpha+(1-\alpha)p_i]$. Divide the first-label frequencies among accepted words by $p_i$ and fit a line against $p_i$. Its intercept plus its slope is the reciprocal of the total acceptance rate. Two different weights already determine the line. [Prime-sign decoding, filtered ranks and acceptance rate](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7296790797)

<a id="ou-two-clock-jensen-cutoff"></a>

Two equal-duration legs have rates zero and one. Probe the rate on a randomly sampled leg at common delay $t$ and compare the expected reading with a probe at the mean of the two rates. At the exact cutoff $H=\kappa\log(1/t)/t$, the difference between the mixed-rate and mean-rate readings is eventually positive as $t\downarrow0$ for $\kappa>2/(\pi\log2)$ and negative for $0<\kappa\le2/(\pi\log2)$. [Tail calculation at critical spectral bandwidth](appendix-a-prime-weights-at-critical-bandwidth.md#ou-two-clock-jensen-cutoff-proof)

## Three-time memory and independent record counts {#ou-app-window-memory}

Prepare uniform labels $i$ from the first three zero pairs. Conditional on that label, the two phase gains have reversal contrasts $v_1(i)=D(\gamma_i)$ and $v_2(i)=D(\gamma_i/2)$. Together with the constant they span all functions of the three labels, so independent phase readouts can measure the real and imaginary parts of the character used below.

`ARGUED` Consider two stationary preparations of the first three zero labels. Index the three selected zero labels by $\mathbb Z/3$. The first clock assigns independent uniform labels to every site of a doubly infinite sequence. The second draws independent uniform $U,V$ for each block of three sites and writes $U,V,-U-V$ in that order. Different blocks are independent. Choose an independent uniform offset among the three possible block alignments to make the sequence stationary under shifts. Both clocks advance one site at Poisson times of rate $\lambda$, independently of the sequence, and read the current site.

Every two distinct sites of the second clock are independent and uniform. Within one block any two sites determine the third, but their own joint law is uniform. Consequently both clocks give the same two-time transition matrices $P_\tau=e^{-\lambda\tau}I+(1-e^{-\lambda\tau})\Pi$, where every entry of $\Pi$ is $1/3$. These matrices compose exactly at all splits.

A three-time experiment distinguishes the clocks. Write $\chi(j)=e^{2\pi i j/3}$. A linear combination of the two preceding gains and the constant reads this character in conditional expectation, measuring its real and imaginary parts separately. Use independent measurement noise at the three times and take the mean product of the characters. For successive durations $s,t>0$ put $u=\lambda s,v=\lambda t$. The first clock gives mean $e^{-(u+v)}$. The second adds

$$
\frac{uv}{3}e^{-(u+v)} .
$$

With no jumps in either leg all labels coincide and the product equals one. With exactly two distinct sites the character product has mean zero. For three distinct sites of the second clock a nonzero mean requires them to form an entire block, in which case the product is always one. This requires one jump in each leg and the first site at the start of a block, giving the extra term above. Its maximum at $u=v=1$ is $e^{-2}/3$. Thus a three-time record can reveal path memory even when the endpoint transition matrices compose exactly. A single gate law can give the same effect from two different starts.

`MODEL / ARGUED` **One gate law after two equal-time arrivals.** An external mount uses the magnitude of the arrival tangent comparison to prepare root $s=0$ after one waist turn and root $s=1$ after two. Each root has color $0$ and belongs to a separate seven-state component. Join it to two neighbors of colors $a=0,1$ with symmetric weights $1/2$. Join each neighbor to two private leaves of colors $b=0,1$ with symmetric weights $1/4$. For $a=s$, give each leaf a loop of weight $3/4$. Otherwise join the two leaves at that weight. Before each of three synchronized checkpoints, draw a gate independently from the same law on equally weighted inverse pairs of permutations. Under classical RH, take the same actual nontrivial zero $\rho=1/2+i\gamma$ with $|\gamma|\ge14$ on both routes. Put $z=(\rho-1)/\rho$ and $A=1-\lvert(1+z^2)/2\rvert^2$. A fixed nondisturbing folded projection reports $A,3A$ for colors $0,1$. The probability of returning to the root at step two is $1/2$. Returns to the root and last-step backtracks from a leaf to its neighbor have combined mass $5/8$ and give the same word law on both routes. The other $3/8$ is uniform on words of parity $s$. All three pair laws therefore agree, while $000$ has probabilities $1/4,5/32$ and the ordered triples have total variation distance $3/8$. Invert the realized gates in reverse order to restore the register. [Equal-length waist routes](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport) · [Classical RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [Cayley criterion](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-fejer-gap) · [Gate decomposition and exact calculation](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7386344669) When a shared phase controls the preparation laps, [parity alone retains a finite-height route difference](appendix-g-fixed-clock-shutters.md#ou-waist-shared-offset-odd-clicks).

`ARGUED` The three-time test can be placed at the pivot of a small orthogonal arc pair. Take a right spherical triangle on the unit $S^3$, with legs $a,b\in(0,\pi/2)$ and direct angle $d$, so $\cos d=\cos a\cos b$. Calibrate duration by $T(x)=-K\log\cos x$ with $K>0$. Then $T(d)=T(a)+T(b)$. Use the two clock preparations above and sample at the start, pivot and endpoint. Put $w=\lambda T(d)$ and fix $d$ and the label jump rate $\lambda$. Over all such right-triangle splits the block clock's excess over the independent mark clock has a unique maximum in the leg lengths,

$$
\frac{w^2 e^{-w}}{12},\qquad
\cos a=\cos b=\sqrt{\cos d}.
$$

Indeed the dimensionless leg durations have fixed sum $w$, and their product is maximal only when both equal $w/2$. At this optimal pivot, fixing $\lambda$ and taking $d\downarrow0$ gives excess $\lambda^2K^2d^4/48+O(d^6)$. If the label clock can be retuned at each $d$, choosing $\lambda=2/T(d)$ maintains the excess at $e^{-2}/3$, at the cost of a jump rate asymptotic to $4/(Kd^2)$.

`ARGUED` If the physical clock times each short arc by its length at constant speed, take speed $v>0$ in the same equal-leg right triangle. Each leg lasts $a/v$. The same three-time experiment then has excess $(\lambda a/v)^2e^{-2\lambda a/v}/3=\lambda^2d^2/(6v^2)+O(d^3)$, since $a/d\to1/\sqrt2$ and $a=d/\sqrt2+O(d^3)$. The two-leg duration divided by the direct duration tends to $\sqrt2$. Thus when angles are calibrated independently and the physical jump rate is fixed, quadratic or quartic decay of the measured three-time excess tests the proposed timing law for these orthogonal arcs.

`ARGUED` The cost of detecting the three-time excess on a small arc depends on how much of each label can be read. First suppose an independent record resolves the three actual labels without error. For the two clocks in the equal-leg experiment, put $u=v=m$, $\alpha=m^2e^{-2m}/3$ and $d_0=1-e^{-m}$. Write $P$ for the independent mark clock's triple distribution and $Q$ for the block clock's. For each ordered triple $x,y,z\in\mathbb Z/3$,

$$
Q(x,y,z)-P(x,y,z)=\frac{\alpha}{27}\big(3\mathbf1_{x+y+z=0}-1\big).
$$

The only differing component has one jump per leg and the first site at a block boundary. Its weight is $\alpha$. Within that component the block clock is uniform on the nine triples of sum zero, while the independent clock is uniform on all $27$. In particular, three distinct labels always sum to zero. This event has probability $2d_0^2/9$ under the independent clock and $2d_0^2/9+4\alpha/9$ under the block clock. Threshold its observed frequency midway between these predictions. The single-record indicator variance is itself $O(m^2)$, so $O(m^{-2})$ independent records suffice for any fixed positive error tolerance.

This order is necessary even with the full label triple. The independent clock has kernel $K=(1-d_0)I+d_0\Pi$, giving $P(x,y,z)=K_{xy}K_{yz}/3$. In the $12$ cells with $x\ne y,\ y\ne z$, this probability is $d_0^2/27$. Of these, $6$ have all labels distinct and the other $6$ return to the starting label. Together they contribute $30\alpha^2/(27d_0^2)$ to $\chi^2(Q\Vert P)=\sum(Q-P)^2/P$. The remaining cells have probability at least a constant times $m$ for sufficiently small $m$ and contribute only $O(m^3)$. Hence

$$
\chi^2(Q\Vert P)\sim 10m^2/81 .
$$

For $n$ independent records total variation is at most $\tfrac12\sqrt{(1+\chi^2(Q\Vert P))^n-1}$. Keeping both testing errors at most $1/4$ requires $n=\Omega(m^{-2})$. At fixed jump rate with ideal label readings, the required record count as a function of direct angle $d$ is therefore $\Theta(d^{-4})$ for the logarithmic clock and $\Theta(d^{-2})$ for the constant-speed clock. Attaining these costs from noisy phase readings depends on their record distributions.

`ARGUED` Suppose each observation returns just one phase sign. Choose either of the two gains $k$ with equal probability and record the choice. Select window $B$ or $F$ with equal probability, reverse the binary phase reading in $F$, then replace the result by an independent fair sign with probability one half. Conditional on a retained zero label $i$, the sign has mean $v_k(i)/4$. A single output $y=(k,\sigma)$ has conditional probability $G_{iy}=(1+\sigma v_k(i)/4)/4$. The instrument noises at the three times of a record are independent given its labels.

Put $U_{ij\ell}=(3\mathbf1_{i+j+\ell=0}-1)/27$, with index sums taken modulo $3$. For each output triple $(a,b,c)$ define

$$
L_{abc}=\sum_{ij\ell}U_{ij\ell}G_{ia}G_{jb}G_{\ell c},\qquad
p^*_{abc}=\tfrac13\sum_i G_{ia}G_{ib}G_{ic}.
$$

The two clocks' output probabilities differ by exactly $\alpha L_{abc}$. As $m\downarrow0$ both clocks keep the initial label with probability tending to one. The independent mark clock's output probability tends to $p^*_{abc}>0$. Writing $P_G,Q_G$ for the output laws and dividing cell by cell gives $\chi^2(Q_G\Vert P_G)/\alpha^2\to C=\sum_{abc}L_{abc}^2/p^*_{abc}$.

`CERT` On the first three zero pairs, evaluating all $64$ output cells gives $0.000014948<C<0.000014949$. At least one cell therefore has a probability gap equal to a fixed nonzero multiple of $\alpha$. Thresholding its frequency in independent records and applying the preceding product-law lower bound yields a sharp cost of $\Theta(m^{-4})$ records for both error probabilities at most $1/4$. At fixed jump rate with this readout, the logarithmic clock requires $\Theta(d^{-8})$ records and the constant-speed clock requires $\Theta(d^{-4})$. These costs describe the specified instrument's ability to detect three-time memory.

`ARGUED` If the instrument can hold the label at one observation time, how many repeated phase readings recover the ideal record count? Fix a depth of $r$ unit-gain readings per observation time. Retain the fair-sign replacement and use independent noise conditional on the label. Label $i$ gives a positive sign with probability $p_i=(1+v_1(i)/4)/2$.

`CERT` On the first three zero pairs $0.03385<\delta<0.03386$, where $\delta=\min_{i\ne j}|p_i-p_j|$. Assign the observed positive-sign frequency to its nearest $p_i$. Hoeffding's bound gives probability at most $6\exp(-r\delta^2/2)$ that any label in a record is misclassified. A sufficiently large constant times $\log(1/m)$ repetitions makes this bound smaller than $\alpha/18$. Under either clock the probability assigned to three distinct labels then changes by at most that amount, preserving a fixed fraction of the original gap $4\alpha/9$, with event probability still $O(m^2)$. Hence $O(m^{-2})$ records suffice to distinguish the clocks.

`ARGUED` Logarithmic depth is also necessary for this bounded, conditionally independent phase readout. For a fixed sign transcript, its likelihood under any label triple is at most $3^{3r}$ times its likelihood under any other triple, since either sign has conditional probability in $[1/4,3/4]$. Write $P_r,Q_r$ for the observed laws. Using $\sum|U_{ij\ell}|=4/3$ and the fact that the output probability is a convex combination of the conditional likelihoods gives $|Q_r-P_r|/P_r\le(4/3)\alpha\,3^{3r}$ in each cell. Squaring and averaging under $P_r$ bounds the single-record chi-square divergence. If $r=o(\log(1/m))$, the total variation distance for $O(m^{-2})$ independent records still tends to zero. Thus the minimum fixed depth per observation time for both errors at most $1/4$ with the ideal record count has order $\Theta(\log(1/m))$. This protocol assumes the same label survives throughout its repeated readings.

### How many observations can agree under one height preparation? {#ou-four-click-shared-preparation}

Can two distinct terminal spins give the same probabilities for every three-click report with **the same preparation and retention rate**? Vary the routes themselves. Take symmetric waist routes with the same travel time, length and endpoints, and let both outer legs of the two-turn route have angular length $\epsilon$. Initialize and redraw the mounting from Haar measure. Conditional on mounting, height and address, clicks are independent across exposures. At each exposure independently redraw the height and draw the address given this height, using the five-zero preparation on $[992,1008]$ with probability $\lambda$ and the uniform preparation on the same window otherwise. Both routes have mounting retention $\rho\in(0,1]$. There is an exact solution near $\epsilon=0.0510458512781165$ radians and $\lambda=0.5212318912268274454$. The tangents of the two terminal spin parameters are about $0.00758705$ and $0.00629340$. `ARGUED / CERT` At a fixed mounting average the click probability over height and address, then subtract $2/3$. On $0\le t\le1/20$ both route parameters increase strictly with $\epsilon$, and the variance function satisfies $a_\lambda^{\prime\prime}(t)<-0.0048$ for the mixtures under consideration. The secant slope between the route parameters decreases strictly and has opposite signs at $\epsilon=1/256,1/8$. Each such $\lambda$ therefore gives a unique, continuously varying variance-matching angle. Along this curve the third centered moment difference has opposite signs at the ends of a small interval in $\lambda$, so both moments match at some interior value. [Symmetric routes and the second-moment match](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7338209290)

A mounting refresh makes the blocks on its two sides independent. For a block of at most three clicks the joint probabilities use only moments of orders one through three, which already agree. Thus any three fixed observation times give identical cell probabilities. For four times with successive positive integer gaps $k,l,m$, only a mounting that survives all three gaps can contribute the fourth centered moment difference $d_4$. With all lower marginals equal, the sixteen signed cell differences alternate with parity. The total variation distance is exactly $8\rho^{k+l+m}|d_4|$. Seventeen equally spaced nodes on each of the two Hopf circles and five radial Gauss nodes integrate the mounting polynomial of degree at most sixteen exactly. Independent Cartesian monomial integration gives the same enclosure $d_4\in(-2.2180180,-2.2180179)\times10^{-10}$. Four consecutive clicks therefore have total variation distance about $1.77441437\times10^{-9}\rho^3$. [Joint parameter certificate and four-click total variation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7339227386)

### How does a click change the probability of the next pulse? {#ou-post-click-prediction}

By how much can a click raise the predicted probability for the next pulse? Specialize to independent redraws of the height and address at every exposure, with only the mounting retained. Write $p$ for the click probability averaged over height and address at that mounting, and $B=1$ for a click. Each gap retains $p$ with probability $r\in(0,1)$ and otherwise draws independently from a fixed distribution with moments $e=\mathbb E p>0$ and $v=\mathbb E p^2$. Conditional on the current $p$ and the entire earlier record, the present bit is a fresh Bernoulli emission with probability $p$. Each gap makes its retain-or-redraw decision independently of the latent value, past record and emission randomness. Let $z,w$ be the first two moments of the posterior after the preceding observation, before this gap. If the current pulse clicks ($B=1$), likelihood weighting gives the posterior mean $Q=(b+rw)/(a+rz)$, with $a=(1-r)e$ and $b=(1-r)v$. After the next gap the probability of another click is $a+rQ$. Conditional on the earlier record, let $u=a+rz>0$ and $\sigma^2=b+rw-u^2$ be the mean and variance of $p$ just before emission. Observing the click raises the next-pulse prediction by $r(Q-u)=r\sigma^2/u$ relative to skipping the observation. The increment vanishes when $p$ is already determined. After observing $B=0$, use $1-p$ with its own preparation and posterior moments in the same formula to predict another miss.

::: {.theorem #ou-binary-refresh-post-click-image lean="D5/S3/Observer/Conditioning/BinaryRefreshExactImage.attainable_interval"}
Let $a>0$, $0\le b\le a$ and $r>0$ be real. Set $c=(\sqrt{a^2+rb}-a)/r$. As $0\le z\le1$ and $z^2\le w\le z$ vary, $Q(z,w)=(b+rw)/(a+rz)$ takes exactly the values in $[2c,(b+r)/(a+r)]$. For every value $y$ in this interval there is exactly one $z\in[c,1]$ for which $Q(z,z^2)=y$.
:::

::: {.proof}
The identity $b=2ac+rc^2$ gives $(a+rz)(Q-2c)=r[(z-c)^2+w-z^2]\ge0$. For the upper bound, replace $w$ by $z$. The resulting ratio is nondecreasing because $a\ge b$. The deterministic curve $w=z^2$ joins the two endpoints as $z$ runs from $c$ to $1$. Its derivative is $r(z-c)[2a+r(z+c)]/(a+rz)^2$, positive for $z>c$, which gives uniqueness on that branch. The full proof is checked by the Lean kernel.
:::

For an example of the abstract binary model, redraw $p$ with equal probability from $1/4$ and $3/4$, and retain it with probability $1/2$. Then $a=1/4$, $b=5/32$ and $c=1/4$. Allowing all inherited moment pairs gives $Q\in[1/2,7/8]$, hence next-bit predictions in $[1/2,11/16]$. The upper endpoint uses a point mass at $p=1$. A stationary record of the specified two-point process carries only its own two values of $p$, which already confines its next-click predictions to $[1/2,3/5]$. Indeed, if the inherited law assigns mass $s\in[0,1]$ to the higher click probability, the next-click prediction is $(3+3s)/(6+4s)$. More generally, let the stationary hidden sign $S=\pm1$ be equiprobable, with click probability $(1+hS)/2$. Each gap retains the sign with probability $r$ or redraws independently. Emissions are independent given the trajectory, and $0<h,r<1$. If $x$ is the conditional mean of the sign before an emission, then after a click or miss the next pre-emission mean is $F_\pm(x)=r(x\pm h)/(1\pm hx)$, respectively.

`ARGUED` Starting from the stationary mean $x=0$, both maps increase. Put $s_n=F_+^n(0)$. Among length-$n$ histories ending in a click, the extreme means are $F_+(-s_{n-1})$ and $s_n$. In the infinite-past limit $s=\lim s_n$ solves $hs^2+(1-r)s-rh=0$. In the coordinate $\operatorname{arctanh}x$ both maps contract by a factor at most $r$. The images $F_\pm([-s,s])$ meet or overlap when $r\ge(1+h^2)/2$, filling the limiting prediction interval. Below the threshold, each interval splits into two disjoint subintervals at every step, giving a Cantor set. For the original example $h=r=1/2$, the closed hull of predictions after a click is approximately $[0.520498268,0.591506351]$. Let $L,U$ be the lower and upper endpoints of the infinite-past prediction support after a click. For exact endpoints from this model, $A=2U-1=hs$ and $B=2L-1=hF_+(-s)$ satisfy $0<A<1$ and $-A<B<A$. The fixed-point and final-click equations yield $r=[1+A-(1-A)B/A]/2$ and $h=\sqrt{A(1+A)/r-A}$. [Extremal histories and prediction support](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7343639780) · [Calibration from the two extremes](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7344084850)

Which suffix leaves the greatest uncertainty about an earlier history? For a fixed suffix of length $n$, let $P_+,P_-$ be its likelihoods at the two extremal priors. Each fractional update has determinant $r(1-h^2)$, so prediction width is proportional to $(P_+P_-)^{-1}$ with a factor depending only on $n,h,r$. Fix a partition into redraw segments separately for each likelihood. Write $\phi=\operatorname{arctanh}h$. Up to common factors, a segment after a redraw contributes $\cosh(k\phi)$, where $k$ is its sign sum. Average over interchanging the two partitions. If their first segments have sums $u,v$, their factor is $[(1-s^2)\cosh((u+v)\phi)+(1+s^2)\cosh((u-v)\phi)]/2$. In an alternating word every even segment sums to zero, every odd segment sums to $\pm1$, and two odd first segments have the same sign. Checking the length parities shows that these choices minimize every factor at once. Thus an alternating suffix attains the largest width $W_n$. In alternating sign coordinates the one-step matrix is $\bigl(\begin{smallmatrix}-r&-rh^2\\1&1\end{smallmatrix}\bigr)$. Its eigenvalues $\lambda_\pm=(1-r\pm\sqrt{(1+r)^2-4rh^2})/2$ give $W_n^{1/n}\to\theta=|\lambda_-|/\lambda_+$. The midpoint gives minimax absolute error $W_n/2$. For natural log loss, minimize the worst expected excess over the compatible full-history predictors. The optimal report equalizes the two endpoint Bernoulli divergences. Negative entropy has second derivative between $4$ and $4/(1-A^2)$ throughout the prediction hull. The largest suffix minimax risk therefore satisfies $W_n^2/2\le R_n\le W_n^2/[2(1-A^2)]$, giving $R_n^{1/n}\to\theta^2$. [Extremal width of alternating suffixes](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7345416995) · [Optimal log scoring from the two extremal predictions](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7346924673)

`ARGUED` Suppose the observer has seen the whole past and only needs to send the next-click probability to someone else. How many labels are necessary? At absolute tolerance $\varepsilon$, the least number $M(\varepsilon)$ is the number of closed intervals of radius $\varepsilon$ needed to cover the prediction support. In prediction coordinates $y=2p-1$ the two updates are $f_\sigma(y)=r(y+\sigma h^2)/(1+\sigma y)$ for $\sigma=\pm1$, and the hull is $[-A,A]$. The contraction in the hyperbolic coordinate above and strict separation at $r<(1+h^2)/2$ give the cylinder intervals used below. When the support fills an interval, $M(\varepsilon)=\lceil A/(2\varepsilon)\rceil$. When the two first-level intervals are disjoint, gaps save report values. Let $L_w$ be the length of each suffix image relative to the full interval and let $d$ be the unique solution of $\lim_n n^{-1}\log\sum_{|w|=n}L_w^d=0$. Then $0<d<1$ and $M(\varepsilon)$ has order $\varepsilon^{-d}$. The fractional linear maps explain this scaling. On any subinterval the length expansion of a composition, divided by its average expansion on the full interval, lies between $(1-s)/(1+s)$ and its reciprocal. Stop subdividing when the interval first reaches the error scale. The resulting disjoint intervals have comparable lengths, and the sum of their relative lengths to the power $d$ stays bounded above and away from zero. `CERT` For $h=1/2,r=7/15$, derivative sums over all sixteen-sign words give $0.67890<d<0.68160$. A positive even polynomial of degree twelve sharpens this to $0.68013824020<d<0.68013824025$. After one application of the transfer operator its residual relative to the original polynomial has opposite strict signs throughout the interval at the two trial exponents. The cited seven rational coefficients give $g(y)=\sum_{j=0}^6a_j(6y)^{2j}$. Second-derivative Taylor enclosures on 2,048 closed cells of $[0,1/6]$ put the two signed residuals above $2.09\times10^{-11}$ and $1.70\times10^{-11}$, respectively. Encoding one prediction after observing the whole past therefore takes $d\log_2(1/\varepsilon)+O(1)$ bits in this model. [Prediction support, covering numbers and a certified exponent interval](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7347551184) · [One-step interval certificate with a positive polynomial](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7347934199)

`ARGUED` With logarithmic scoring, the placement of the labels also accounts for the cost of a probability error towards the edges. Write $U=\arcsin A$ on the interval side. The least worst-case excess log loss with $N$ labels for a single prediction is $R_N=U^2/(2N^2)+U^4[1/36-\tan(U)/(9U)]/N^4+O(N^{-6})$. In the Fisher coordinate $x=\arcsin(2p-1)$, a cell centered at $x$ with half-length $a$ has optimal endpoint risk $a^2/2-(1/12+\tan^2(x)/9)a^4+O(a^6)$. A uniform grid thus gives the leading term. With $h_0=U/N$, moving each grid point $t$ to $t+h_0^2[\tan t-t\tan(U)/U]/9$ also equalizes the fourth-order cell costs. Minimize over every encoder on the attainable support and every set of $N$ receiver reports, with the worst case taken over all attainable probabilities. The upper bound uses the optimal report for each cell. Any encoder assigns a common label to two of the $N+1$ grid endpoints. Their optimal two-point risk is at least that of an intervening adjacent cell. The minimum and maximum cell risks on the corrected grid have the same second- and fourth-order coefficients, giving the stated expansion. On the Cantor side, the quadratic bounds for divergence on the attainable interval imply that the label count required for worst-case excess loss at most $\varepsilon$ has order $\varepsilon^{-d/2}$. [Fourth-order log loss with a finite report set](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7348184897)

`ARGUED` Suppose the detector retains only the last $n$ signs and must choose from $N$ reports. Where should the reports go? Let $l_w,u_w$ be the extreme predictions after suffix $w$. To guarantee absolute error at most $e$, one may restrict all reports to the global prediction interval $[a,b]=[(1-A)/2,(1+A)/2]$, since projection to it never increases the distance to a true prediction. The feasible reports for this suffix then form $[u_w-e,l_w+e]\cap[a,b]$. An empty interval calls for a longer memory. Otherwise select the leftmost right endpoint as a report and remove every interval containing it. Repeat until none remain. The intervals that determine successive reports are pairwise disjoint, so the construction uses the fewest possible reports.

For a one-bit message consider the two global endpoints. With one report covering each end, pushing the reports inward to $a+e,b-e$ extends their coverage as far as possible. The optimal error is exactly $\max_w\min(u_w-a,b-l_w)/2$. If the two first images are disjoint or just touch, the last sign alone attains the one-bit precision of a complete history. Under strict overlap, every finite depth has a suffix interval containing $1/2$ in its interior, so its error strictly exceeds the full-history optimum $A/4$. Indeed, choose $h^2<A'<A$. The two images of the bias interval $[-A',A']$ together cover it, so the center has a backward path that stays inside this smaller interval. If the $n$ raw memory bits and the $\lceil\log_2 N\rceil$ bits per message are charged separately and added, the minimum total for error $e$ is $[1/\log(1/\theta)+d/\log 2]\log(1/e)+O(1)$, with $d=1$ for an interval support. The maximum suffix width $W_n$ divided by $\theta^n$ tends to a positive constant. Requiring $W_n\le2e$ therefore determines the minimum memory length up to a constant number of bits. The full-history covering number gives the other lower bound. Conversely, take a suffix width of at most $e/2$ and encode any attainable endpoint of each suffix by a covering center within $e/2$. Adding the two errors gives the required guarantee. [Joint error with finite suffixes and finite reports](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7349085327) At the point where the first images just touch, $N$ reports attain the full-history error $A/(2N)$ if and only if every equally spaced interior cut is a suffix endpoint. For $N\ge3$ rational calibrations cannot attain equality, and one quadratic calibration first attains four-report precision with four bits of suffix. [Proof and example at the critical partition](appendix-d.md#ou-critical-grid-finite-suffix)

The same one-bit encoding rule works under logarithmic scoring. Assign suffixes with $l_w+u_w\le1$ to the lower report and the rest to the upper one. Write $T=\max_w\min(u_w,1-l_w)$ and let $R(a,T)$ be the optimal equal-divergence risk on $[a,T]$. The exact one-bit risk is $R(a,T)$. If the lower report serves $w$, it must cover $a$ and $u_w$. The upper report must cover $l_w$ and $b$ if it serves $w$. Complementing both Bernoulli probabilities leaves divergence unchanged, so the latter cost equals that for $a$ and $1-l_w$. The equal-divergence report for $[a,T]$ and its complement attain the lower bound. [Optimal one-bit suffix assignment under log loss](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7349433895)

## Calibrating six clock slots and observing two accepted words {#ou-app-six-position-weight-calibration}

`MODEL` The preparation can also control the amplification of measurement error. Use six labelled positions with a fixed unknown mixture of their $203$ sharing partitions. In each preparation the blocks independently draw from three heights with probabilities $p$ and share their label within each block. Read the full ordered label word. For example, use the first, fourth and eleventh positive zero ordinates. On beat $j$ the two signs of $\cos(2^{j-1}\gamma\log\ell)$ at $\ell=5,13$ distinguish the three labels at all six positions. Multiplying the block-label probabilities for each compatible word gives a $729\times203$ likelihood matrix $T(p)$. Its column rank is $122$ at uniformity and $198$ for pairwise distinct positive weights sufficiently close to it. Ten directions there carry signals smaller than a first-order displacement. [Six-position likelihood matrix and zero readout](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7297047036)

`ARGUED` How should the calibrations be allocated to keep these weak directions visible? Put $p_0=(1,1,1)/3$ and use settings $p_j=p_0+tq_j$ with $\sum_i(q_j)_i=0$, $\|q_j\|_2\le1$ and sufficiently small $t>0$. Record the setting on every trial and let $h_j$ be its trial fraction. Measure error by the weighted mean squared Euclidean distance between record-probability vectors, so the observation matrix stacks the blocks $\sqrt{h_j}T(p_j)$. Compare all designs on the same $198$-dimensional subspace, the orthogonal complement of the five-dimensional common kernel. A design that loses an additional direction on this subspace has smallest singular value zero. In every $89$ trials use $p_0$ on $25$ and $p_0+t(1,0,-1)/\sqrt2$ on the other $64$. On the identifiable subspace the smallest singular value has leading coefficient $32/(125\sqrt{89})\approx0.027136$ multiplying $t^2$, the largest attainable under this budget. For instance, at $t=1/80$, direct evaluation of the smallest positive singular value divided by $t^2$ gives approximately $0.0271073$. Five directions remain invisible. The improvement concerns precision along the identifiable directions. To see where the allocation comes from, put $u=\sum_j h_j\|q_j\|^2$. The square of the weakest leading coefficient is bounded by $(128u-89u^2)/62500$. Its maximum occurs at $u=64/89$, and the two settings above attain it. [Two-setting allocation, coefficients and proof](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7297636889)

`MODEL / ARGUED` The six prime gate bits can prepare the three colors. The [classical RH theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) places each nontrivial zero on the line of real part $1/2$. Draw a positive ordinate $\gamma$ uniformly with multiplicity up to $T$, then draw six conditionally independent signs $b_p$ with means $\cos(\gamma\log p)$ at $p=2,3,5,7,11,13$. Divide the $64$ addresses equally among three color bins and a veto bin, repeating the draw after a veto. Each partition block prepares an accepted color independently and shares it across its positions. Write $L=2\pi N(T)/T$, where $N(T)$ counts the positive ordinates with multiplicity. The fixed-frequency Landau formula applied to products of these cosines gives a first-order shift in address probability proportional to $-s(b)/L$, with $s(b)=\sum_p b_p\log(p)/\sqrt p$.

In each $89$ accepted, setting-labelled trials, use a decoder with eight opposite address pairs per bin on $25$ trials. On another $32$, sort the scores into four quartiles and veto one inner quartile. On the remaining $32$, reverse all signs before using the same decoder. For the Euclidean error above, $L^2$ times the smallest identifiable singular value tends to $0.0268890$, the maximum over equal-size bins and fixed allocation fractions. At the uniform mixture over all $203$ partitions, multinomial Fisher information weights each squared word error by the reciprocal of its probability. At this reference mixture, as the height cutoff $T\to\infty$, the combined fraction maximizing the leading weakest Fisher information for the two opposite sorted settings is approximately $0.6817233$, split equally between them. Changing the partition mixture changes the word probabilities and their Fisher weights. These fractions count accepted trials. The raw ordinate cost also depends on how many fresh blocks each trial prepares. [Decoders, information matrix and exact allocations](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7298007518)

`MODEL / ARGUED` Keeping the veto bin as a fourth label lets us test whether two preparations share an ordinate. Use the same decoder with four bins of $16$ addresses for both gate words. Redraw all signs independently conditional on the assigned ordinates and retain the ordered label pair, including every fourth-bin outcome. Compare one ordinate shared by the pair with a fresh ordinate for each word. The one-label marginals agree at every cutoff. As $T\to\infty$, the largest total variation distance between the joint laws over all such decoders is $5/16$. With equal prior odds the best success probability from one pair is $21/32$. Reading the two bits for primes $11,13$ attains it. Each ordered table entry for identical labels, labels differing in one bit and labels differing in two bits has shared-ordinate probability $9/64$, $3/64$ and $1/64$, respectively. Fresh ordinates give $1/16$ in every cell. The optimal decision for this decoder tests equality of the two labels. [Optimal four-label test of shared and fresh ordinates](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7298426713)

How should the three labels be assigned if both words must pass the veto? `MODEL / ARGUED / CERT` For shared ordinates in the limit above, the largest conditional probability of equal kept labels over all balanced decoders is $9/13$. Choose three sign coordinates and veto an antipodal vertex pair of their three-cube. The remaining six vertices form a hexagon. Either matching of three alternating edges gives three kept labels, with the other three coordinates free. This yields $160$ optimal unordered triples. Both words pass with probability $39/64$. Conditional on acceptance, each diagonal table entry is $3/13$ and each off-diagonal entry is $2/39$. Fresh independent ordinates give $1/9$ in each of the nine limiting entries. The complete conditional tables for this decoder therefore have total variation distance $14/39$. The integer certificate for the global equality bound uses the six-cube kernel $3^{6-d}$ at Hamming distance $d$. An integer upper bound for the remaining third cell forces all three kept cells to be codimension-two coordinate faces at equality. Counting the disjoint face triples then gives the extremizers above. [Balanced veto optimum and integer certificate](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7299374468)

At finite height $T$, let $N(T)$ count positive ordinates with multiplicity and put $t=T/(2\pi N(T))$. For the three-coordinate extremizers, the first correction to the conditional equality probability is $-(20/169)t\sum_{p}\log(p)/p$, summed over the chosen primes, with remainder $O(t^2+\log^2(3T)/N(T))$. Among the six instrument primes this selects $7,11,13$ for all sufficiently large $T$. With unordered spectral bins, independent draws can still land in the same bin. A [five-bin comparator](appendix-d-agreement-counts-and-height-reuse.md#ou-unordered-heat-bin-copy-moment) cancels that contribution to the product mean.

## Height tags and paired clicks in the critical window {#ou-retained-critical-height-readouts}

Use the [fixed waist routes at the window where zero 592 enters](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md). Their terminal spins are proportional to $(745,144,0,0)$ and $(756,65,0,0)$, respectively.

How can we distinguish the height preparations after their one-click readings agree? `ARGUED / CERT` At the critical window, containing zeros 592 through 706, record whether the sampled height came from zero 592. Suppose the two routes already have equal single-click probabilities at every mounting. Over all such preparations, the first route's flag probability minus the second's fills a closed interval with endpoints approximately $0.1683934134$ and $0.2468372462$. Now release the single-click matching constraint while keeping one fixed height distribution per route across all coordinates. Use the 21 quaternion directions listed as $H$ in the interval certificate below. Record the raw click probability at each mounting together with the flag probability. The smallest possible maximum coordinate difference between the two reports is about $0.0002412128057044358$. With bounded error in each probability, half this distance is the first error radius at which both routes can give the same report. The two preparations have 230 nonnegative weights on the 115 heights. Each flag endpoint uses 23 nonzero weights to satisfy 21 equalities of click probabilities and the two mass normalizations. Solving the transposed basis system gives a dual certificate. The smallest slack among the other 207 columns exceeds $0.01694$ for the lower endpoint and $0.02353$ for the upper one. For the joint report, preparations supported on 10 and 13 heights give all 22 coordinate differences the same magnitude. A dual linear readout whose coefficients have absolute sum one gives the matching lower bound, with slack exceeding $0.00002194$ at each of the other 207 columns. [Interval certificates for the height flag and the 22 probabilities](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7340209281)

The clicks alone can also reveal the difference. Retain the height between two exposures with common probability $0<\eta\le1$, independently of its value, and otherwise draw a fresh height from the same route's preparation. Given the two heights and the mountings chosen in advance, draw the gate addresses and the click random variables independently for each exposure. Write $f_s(n,h)$ for the click probability on route $s$ at height $n$ and mounting $h$. If all single-click mounting probabilities match, the difference in the probability of two clicks is $\eta\Delta_{hk}$, where $\Delta_{hk}=E_1[f_1(n,h)f_1(n,k)]-E_2[f_2(n,h)f_2(n,k)]$ uses each route's own height weights. The matching marginals force the four binary-report probabilities to differ by two copies each of $+\eta\Delta_{hk}$ and $-\eta\Delta_{hk}$, giving total variation $2\eta|\Delta_{hk}|$. In this critical closed window, use mounting $j$ first and $1$ second. The least total variation over preparations matching every single-click mounting is approximately $0.007052107421436576\,\eta$. Repeating the one mounting $(1-i-j-k)/2$ gives a minimum of about $0.003076397345245946\,\eta$. Both minima are attained. For each protocol, maximize $\Delta_{hk}$ to bring its negative value closest to zero. The maxima are approximately $-0.003526053710718288$ and $-0.001538198672622973$, respectively. Each attaining pair of preparations has 23 strictly positive weights in its support. Every one of the remaining 207 columns has dual slack exceeding $0.0006485$ for the first protocol and $0.0007875$ for the second. [Attainable endpoints and dual certificates for the two mounting protocols](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7340359818) If two banks instead share the ordered bin of a single zero draw, [three synchronized population moments recover the bin counts](appendix-d-agreement-counts-and-height-reuse.md#ou-paired-click-bin-count-recovery).

## How can one probe axis distinguish rows in two high-zero tables? {#ou-app-two-high-zero-tables-one-axis}

Use the [Hopf chord criterion for a finite dictionary](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-right-frame-rh-clock) at the fixed scale $s=\lambda/2=1/2$, with $W(h)$ in $(k,j)$ order. The actual zeros lie on the critical line by [@thm-ou-ch03-imported-rh]. Odlyzko's `zeros4` and `zeros5` each list $10{,}000$ positive zero ordinates, starting at zero numbers $10^{21}+1$ and $10^{22}+1$, respectively. Restore the integer offset in each header and allow an independent error of $\pm10^{-6}$, inclusive, on every printed height. The headers describe this accuracy as probable. The guarantees below are conditional on that error box. Both tables share a calibrated $(k,j)$ frame, and the probe may point in any unit direction. The resolution radius is the smallest error bound at which two distinct row labels can share a report. It is half the worst-case gap, with Euclidean error for the two-component readout and absolute error for the scalar readout. [Source table zeros4](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/zeros4) · [Source table zeros5](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/zeros5)

`ARGUED` For two adjacent rows, move the lower height to the upper end $a$ of its interval and the higher height to the lower end $b$ of its interval. Both tables lie in $h>s$, where $k$ strictly increases and $j$ strictly decreases with height. On any unit axis with a nonnegative $k$ component and a nonpositive $j$ component, those inner endpoints give the worst projected gap. They also give the worst Euclidean chord for the two-component readout. Both coordinates are monotone, so checking adjacent rows suffices to exclude any farther pair. The half-chord length is

$$
\frac{\|W(b)-W(a)\|_2}{2}=\frac{s(b-a)}{\sqrt{(s^2+a^2)(s^2+b^2)}}.
$$

`CERT` The unique shortest chords join rows $1635,1636$ of `zeros4` and rows $6442,6443$ of `zeros5`, counting from $1$. Let $u_4,u_5$ be their unit directions, oriented toward increasing height. Exact rational dot products show that on both axes, the same pair still determines the gap in each table, with strict slack for every other adjacent pair. The ordering therefore holds for nonzero linear combinations of the two directions with nonnegative coefficients. Each table attains its two-component resolution radius along its own shortest chord, about $1.27438439\times10^{-43}$ and $2.34360426\times10^{-45}$, respectively. [Per-table certificate and replay](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7292492681)

**Absolute gap for the pooled catalog.** Along $u_5$, the smallest projected gap in `zeros4` and the projected gap between the two tables both strictly exceed the shortest chord length in `zeros5`. The pooled catalog thus retains a resolution radius of about $2.34360426\times10^{-45}$. A unit projection can preserve at most the full length of that shortest chord. Equality requires alignment with $u_5$, so the axis is unique up to sign.

**Fraction retained within each table.** Divide the resolution radius on the shared axis by each table's own best radius and take the smaller ratio. For any unit axis, the absolute cosines of its angles with the two shortest chords bound the respective ratios from above. Let $\Delta$ be the acute angle between the chords. Choose a sign for each of $u_4,u_5$ so both project nonnegatively onto the axis $n$. Twice the smaller projection is at most their sum, which Cauchy–Schwarz bounds by $\max(\|u_4+u_5\|,\|u_4-u_5\|)=2\cos(\Delta/2)$. Along $u_4+u_5$, both ratios are $\cos(\Delta/2)$ and the other pairs still have slack, so the bisector is optimal. The smallest fractional loss $1-\cos(\Delta/2)$ lies in $[4.81505973815431,4.81505973815433]\times10^{-42}$. On the $u_5$ axis the smaller fraction is $\cos\Delta$. Turning to the bisector brings it up to $\cos(\Delta/2)$. [Shared-axis certificate and replay](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7292805883)

## Signed area from three labelled means {#ou-app-labelled-common-delay-area}

`MODEL / CERT` By the frozen Riemann Hypothesis theorem, every nontrivial zero has the form $\rho=1/2+i\gamma$. Use the fourth-power window from the prime-power scan with $B=1/16$. Give signed zero ordinates $|\gamma|\le T$ weight $h(\gamma)=(3B/4)\operatorname{sinc}^4(B\gamma/4)$, counting multiplicity. Let $Z_T$ be the total weight and $V_T(s)=\sum_{|\gamma|\le T}h(\gamma)\cos(\gamma s)$ the weighted cosine sum. The total weight of the full spectrum is $Z_\infty$. For a direct arc and an orthogonally joined pair with the same endpoint, assign preparation weights $h(\gamma)(1-\sigma\sin(B\gamma)/2)$, with $\sigma=+1$ for the direct arc and $\sigma=-1$ for the broken route. The assignment is an instrument assumption. [Frozen Riemann Hypothesis theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [Fourth-power window from the prime-power scan](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) · [Orthogonal Turns and Continued Paths](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-isotropic-continuations)

Each normalized preparation reports the real and imaginary parts of $\mathbb E e^{i\gamma t}$. Before the common affine detector acts, apply the calibrated $\pi$ phase shift only to the second reference mean. The first reference and the route preparation use zero added phase. Label the two references first and the route mean third. Their coordinates are $(u,0),(-u,0),(u,\sigma v)$, where $u=V_T(t)/Z_T$ and $v=[V_T(t+B)-V_T(t-B)]/(4Z_T)$. All three share $t=\log 2+Bx$, cutoff $T$, and detector map $y\mapsto Ay+b$. With $\det A>0$, the determinant of the two differences from the second point is $2u\sigma v\det A$. For any pair of labels, choose the same delay and cutoff for the two routes. Their difference vectors are then mirror images, so a rotation aligns the vectors and a translation aligns their origins. Each candidate route may fit its own delay, cutoff, detector matrix and offset.

For $x\in[29/64,37/64]$, first apply the fourth-power window to the full-spectrum explicit formula. The windows centered at $t$ and $t-B$ each contain only the prime-power atom at $\log 2$, and the window centered at $t+B$ contains none. Bounding the total omitted weight of the signed ordinates then gives $u<0<v$ for every $T\ge8192$ and for the full spectrum. For example, at $x=1/2$ with the full spectrum, $-Z_\infty u$ lies in $(0.0650,0.0654)$ and $Z_\infty v$ in $(0.0325,0.0328)$, so the direct arc gives a negative determinant. If the detector's least singular value is at least $g>0$, a total Frobenius error across the three readings below $0.017g/Z_\infty$ preserves the determinant sign throughout the specified range. [Prime-window bounds and sharp error radius](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7300442495) A detector that reports only power can also distinguish the signed tilts with two pilot settings. [Four labelled port powers](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#ou-labelled-port-power-radius)

## The local testing constant for fixed-lag height recovery {#ou-app-fixed-lag-local-testing}

In the [fixed arithmetic-lag experiment](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-right-frame-rh-clock), fix the spectral cutoff and the conditional record laws $K_0,K_1$ of the two comparator outcomes. A click probability $p$ gives record law $P_p=(1-p)K_0+pK_1$. The records are independent across repetitions. They may retain a separately drawn spectral label with a sampling and acceptance rule common to both candidate heights.

`ARGUED` Write $\mu=K_0+K_1$ and $k_i=dK_i/d\mu$. The record's Fisher information for $p$ is

$$
I(p)=\int\frac{(k_1-k_0)^2}{(1-p)k_0+pk_1}\,d\mu .
$$

This is the coefficient of $(p-q)^2$ in $\chi^2(P_p\Vert P_q)$ when evaluated at $q$. The bounded score with conditional mean separation $D_Q>0$ gives $D_Q^2\le I(1/4)\le16/3$.

For the positive fold, $p(h)=1/4+h^{-2}/[8(1+h^{-4}/16)]$. Take two heights $h_0=U+o(b_U)$ and $h_1=U+t b_U+o(b_U)$, with fixed $t\ne0$, $0<b_U=o(U)$ and $U\to\infty$. For $N_U$ repetitions with $N_U b_U^2/U^6\to\kappa\in(0,\infty)$, the least possible larger of the two testing errors tends to

$$
\Phi\!\left(-\frac{|t|\sqrt{\kappa I(1/4)}}8\right),
$$

where $\Phi$ is the standard normal distribution function.

The click gap is $\Delta p\sim-tb_U/(4U^3)$. Under the first record law the ratio for one record is $1+\Delta p\,g$, with score $g=(k_1-k_0)/[(1-p(h_0))k_0+p(h_0)k_1]$. The score has mean zero, is uniformly bounded, and has second moment tending to $I(1/4)$. Expanding the log ratio, the sum of cubic remainders is $O(N_U|\Delta p|^3)=o(1)$. The central limit theorem for the linear term and concentration of the quadratic term give a normal limit of mean $-v/2$ and variance $v=\kappa t^2 I(1/4)/16$. Interchanging the two laws gives mean $v/2$ and the same variance for the original log ratio under the second law. The likelihood-ratio test at threshold one attains the displayed limit. The minimum average error with equal priors lower bounds the larger error.

The critical-line theorem [@thm-ou-ch03-imported-rh] supplies the zero-location input to Littlewood's bound on the argument term. The zero counting formula then gives an actual zero ordinate within $O(1/\log\log U)$ of each target. When $b_U\log\log U\to\infty$, the two actual ordinates are distinct and satisfy the same local scaling. [Derivation and zero pair](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7290679063)
