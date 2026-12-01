# Calibration and Clocks for Native Gate Paths

A native gate acts on a unit quaternion spinor. Of the $4096$ ordered pairs of native gates, $640$ agree on every input with a single gate. The [right-turn construction and pair classification](appendix-a-rational-orthogonal-gates.md#sec-ou-rational-orthogonal-gates) give the gate convention and the integer example used below. A return test applies a word expected to close and measures the discrepancy at its endpoint.

## Calibrating the two gate components

`CERT` Does checking every native two-to-one gate identity on every input calibrate transport along longer paths? Give each gate the sign $\sigma\in\{-1,1\}$ obtained by multiplying the six imaginary signs of its left and right trigrams. Join the two instructions and their replacing gate by edges for every valid identity. Among all $64^2$ ordered gate pairs, the $640$ identities give two connected components, each containing $32$ gates and $320$ identities, one for each value of $\sigma$. To reproduce the count, multiply the quaternion pairs. For $H_a$ followed by $H_b$, compare $(L_bL_a,R_bR_a)$ with each native pair, allowing a simultaneous sign change. From any address the resulting edges reach precisely the addresses with the same sign.

`ARGUED` In the $\sigma=-1$ component replace every gate by $WHW^{-1}$ for one change of coordinates $W$, retaining the original calibration in the other component. Every identity still holds at every input because its three gates belong to a single component. For an explicit isometry take $W(q)=e^{ti}q,\ \tan t=1/10$. Gates $30030,14$ and their replacement $910$ all have $\sigma=1$, so the right-turn example with matching endpoints in this appendix gives the same readings under both calibrations. Now execute $1001,1,30,30030$ in chronological order. Its original product is the identity. The new product acts by left multiplication by

$$
K=\frac{9900-990i+2101j-810k}{10201}.
$$

Applying the four gates to the quaternion basis checks the product. For every unit input, the signed AXIOM-Ω score against the expected endpoint falls short of $1$ by $301/20402$. Repeating the mixed circuit $N$ times produces endpoint chord error $2|\sin(N\arccos(9900/10201)/2)|$. This mixed circuit supplies a calibration measurement independent of the table of two-to-one identities.

`ARGUED` Suppose every gate in the negative component has been recalibrated by the same left multiplication $W(q)=uq$ for a unit quaternion $u$. How many mixed circuits of this type determine whether the frame changes any gate action? For a unit body diagonal $n$, set $A=(1+\sqrt3\,n)/2$ and $B=uA\bar u$. In execution order choose the left and right factor pairs $(\bar A,A),(\bar A,\bar A),(A,\bar A),(A,A)$. The gate components alternate negative, positive, negative, positive. After recalibration the right factors still cancel, and the circuit acts by left multiplication by $K=ABA^{-1}B^{-1}$. Write $R(n)=un\bar u$. For any specified signed unit input the chord distance from the final spinor to the initial one is

$$
|K-1|=|AB-BA|=\tfrac32|n\times R(n)|.
$$

The last equality uses twice the cross product of the two imaginary parts. Exact closure thus says that $R$ preserves the unoriented diagonal, allowing an exchange of its two ends. The three native words below, read from left to right, correspond respectively to the directions $(1,1,1),(1,-1,-1),(-1,1,-1)$,

$$
(1001,1,30,30030),\qquad(105,2145,286,14),\qquad(110,910,273,33).
$$

If two words close, each unit axis maps to itself up to sign. Their inner product is $-1/3$, so its invariance forces the two signs to agree. Two positive signs give the identity rotation. Two negative signs give a half-turn about the common normal. For the first two axes take the normal $(0,1,-1)/\sqrt2$. The formula above gives return distance $\sqrt2$ on the third circuit at every unit input for this half-turn. If all three words close, the three independent axes must carry the same sign. Taking all signs negative would give determinant $-1$, so $R$ is the identity and $u=\pm1$. All gates then act as originally calibrated. Any two distinct body diagonals admit the half-turn just described, making three tests minimal within this family of four-gate commutators. The conclusion assumes the same left multiplication throughout the negative component and a full signed return reading.

Why does a single slope determine the first angle of coincidence? Use the chapter’s prepared orthonormal pair $u=(2,-6,-5,-4)/9$, $v=(5,6,-2,-4)/9$. For two distinct addresses put $A=1-\langle H_su,H_tu\rangle$ and $B=\langle H_su,H_tv\rangle$. At tilt $E$ their reading is $(1-A)\cos E+B\sin E$, while equal addresses give $\cos E$. Comparing a family of such channels brings the largest transverse response per unit loss into view.

::: {.theorem #thm-ou-ch03-angular-collision-threshold title="Collision threshold for signed angular readings" lean="D5/S3/Geometry/AngularReadouts/AngularCollisionThreshold.collision_threshold"}
For an arbitrary index family, let $A_i>0$ and $B_i$ be real, and suppose the ratios $B_i/A_i$ have a real least upper bound $S$. Write $\theta(s)=\pi/2-\arctan s$ and $D_i(E)=(1-A_i)\cos E+B_i\sin E$. On $0\le E\le\pi$, the inequality $D_i(E)<\cos E$ holds exactly when $E<\theta(B_i/A_i)$, and equality holds exactly at $E=\theta(B_i/A_i)$. The set of angles at which any index gives equality has infimum $\alpha=\theta(S)$. Index $i$ gives equality at $\alpha$ exactly when $B_i/A_i=S$. If no index attains $S$, every reading at $\alpha$ is strictly below the reference, and for each $\epsilon>0$ an actual collision angle lies in $(\alpha,\alpha+\epsilon)$. If $S>0$, then $\alpha=\arctan(1/S)$.
:::

::: proof
Multiplying $D_i(E)-\cos E$ by the positive factor $\cos(\arctan(B_i/A_i))$ gives $A_i\sin(E-\theta(B_i/A_i))$. The angle difference lies in $(-\pi,\pi)$, where its sine has the same sign. The continuous, strictly decreasing function $\theta$ takes the supremum of the slopes to the infimum of the collision angles. The full proof is checked by the Lean kernel.
:::

For these gates, an exact enumeration of the $4032$ ordered pairs of distinct addresses gives $S=6$, attained by ten pairs. Index the six-sign strings from $0$ to $63$ in lexicographic order with minus first, so $0$ is all minus and $63$ all plus. The pair $(0,63)$ has $A=1/27$ and $B=2/9$, so it collides at $\arctan(1/6)$. [Integer enumeration and witness](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7293636363)

<a id="ou-native-cycle-rh-loss"></a>

## RH mean comparison for the finite native cycle

One resettable native input already compares identity with the native conjugation cycle. Does the actual-zero response preserve a positive mean gap, and how much variance does finite-ensemble loss control? The following is a `written deduction / ARGUED`. Use [the response $R_Q$ in the main text](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-right-frame-rh-clock), with its full normalization, $Q\ge4096$ including $Q=\infty$, and all secant slopes in $[c,3c]$, where $c=gA_2/(2d^2MS)>0$. Signed zero occurrences, with multiplicity, follow the full Poisson law. Scores outside the cutoff are zero and the denominator remains the full-spectrum $MS$, without conditioning on the cutoff.

Classical RH is a proved input: Levent Alpöge's [frozen theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) puts the actual nontrivial zeros on real part $1/2$, with official axiom record `{Classical.choice, Quot.sound, propext}`. The main text's explicit formula, background, and cutoff estimates provide the secant interface used here. The finite-group and variance deductions below add no Lean verification or strict Omega `axioms=[]` record. Rational preparation nodes do not make the spectral probabilities or $R_Q$ means rational.

### Endpoint loss for both preparations and all equality cases

The [six-direction joint law](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#ch38-native-cycle-finite-loss) uses $H_i(q)=qi\bar q$ and $C(q)=u q\bar u$, $u=(1+i+j+k)/2$. Uniform twelve-projective-state and uniform sixty-four-address preparation are different laws. Put $p=1/3$ or $1/2$, respectively. The scalar $x=H_i(q)\cdot i$ has masses $p/2,1-p,p/2$ at $-1,0,1$. The pair $(x,x(Cq))$ has mass $p/4$ at each of the four endpoint pairs $(\pm1,\pm1)$ and remaining mass $1-p$ at $(0,0)$.

First take any real function $R$ with finite values at these three points. Set

$$
s=R(0)-R(-1),\quad t=R(1)-R(0),\quad
\Delta=s+t,\quad h=t-s.
$$

After subtracting $R(0)$, the readings are $-s,0,t$, with mean $ph/2$ and second moment $p(s^2+t^2)/2$. Only the two opposite-sign endpoint pairs contribute to the loss, so

$$
D_p^2=\frac{p\Delta^2}{2},\qquad
V_p=\frac{p\Delta^2}{4}+\frac{p(1-p)h^2}{4}
=\frac{D_p^2}{2}+\frac{p(1-p)h^2}{4}.
$$

Thus twelve points give $D_{12}^2=\Delta^2/6$ and $V_{12}=\Delta^2/12+h^2/18$; sixty-four addresses give $D_{64}^2=\Delta^2/4$ and $V_{64}=\Delta^2/8+h^2/16$. Without secant restrictions, $D_p=0$ exactly when $R(1)=R(-1)$, and $V_p=0$ exactly when all three values agree. These statements do not control values between the nodes. If $\Delta=0$ but $h\ne0$, variance is still positive.

Suppose every secant slope of $R$ on $[-1,1]$ lies in $[a,b]$, with $0<a\le b$. Then $s,t\in[a,b]$ and

$$
\frac{|t-s|}{t+s}\le\frac{b-a}{b+a},\qquad
\frac12D_p^2\le V_p\le
\left[\frac12+\frac{1-p}{2}\left(\frac{b-a}{b+a}\right)^2\right]D_p^2.
$$

The lower bound is equality exactly when $s=t$. For $a<b$, the upper bound is equality exactly when $(s,t)=(a,b)$ or $(b,a)$. For necessity, on $t\ge s$ the ratio $(t-s)/(t+s)$ increases with $t$ and decreases with $s$; the other half is symmetric. When an endpoint secant attains $a$, the function $R(x)-ax$ is nondecreasing with equal endpoints on that half-interval and hence constant throughout it. Apply the same argument to $bx-R(x)$ for an attained upper slope. Thus upper equality means precisely that $R$ is affine on the two half-intervals with slopes $a,b$ in either order. The loss range is $a\sqrt{2p}\le D_p\le b\sqrt{2p}$, with endpoint equality precisely when $R$ is affine on all of $[-1,1]$ with slope $a$ or $b$, respectively. If $a=b$, the whole class consists of affine functions of that slope, and both variance constants equal $1/2$.

For the actual $R=R_Q$, take $a=c,b=3c$ to obtain

$$
\begin{aligned}
&2c\le\Delta_Q\le6c,\\
&\frac12D_{12}^2\le V_{12}\le\frac7{12}D_{12}^2,
\qquad c\sqrt{2/3}\le D_{12}\le3c\sqrt{2/3},\\
&\frac12D_{64}^2\le V_{64}\le\frac9{16}D_{64}^2,
\qquad c\le D_{64}\le3c.
\end{aligned}
$$

Every constant is sharp for the stated secant class: a continuous piecewise affine function with slopes $c,3c$ on the two halves attains each upper variance bound, and constant slope $c$ or $3c$ attains the loss endpoints. For the actual analytic response $R_Q$ we use the bounds without asserting attainment of these class extrema or treating it as a band-limited affine function. At the boundary $a=0<b$, the variance upper bound still holds for $D_p>0$; monotonicity makes $D_p=0$ force constancy on the interval. If $a=b=0$, both quantities vanish and their ratio is undefined.

### A conservative rational gain without a zero table

The main text normalizes with $L=\log2$, $g=\log(3/2)/16$, $d=6g$, $Y=16\pi/L$, $A_2=L/\sqrt2$, and $M=1/4+2Y^2+8/d^2$. The full-spectrum mass identity is $S=2+\gamma_{\rm E}-\log(4\pi)$; see [the Poisson mass in the same chapter](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#ou-local-prime-power-recovery), where the letter $M$ denotes the present $S$. Only elementary strict bounds are needed below.

In $\log((1+z)/(1-z))=2\sum_{n\ge0}z^{2n+1}/(2n+1)$, substitute $z=1/5,1/3$ to get $\log(3/2)>2/5$ and $L>2/3$. The integral $\int_1^{3/2}dt/t<1/2$ supplies the upper bound. Together with $\sqrt2<3/2$ and $\pi<22/7$, these give

$$
\frac1{40}<g<\frac1{32},\qquad
A_2>\frac49,\qquad Y<\frac{528}{7}<76,
\qquad M<\frac14+2\cdot76^2+\frac{3200}{9}
=\frac{428681}{36}<12000.
$$

Positive full-spectrum mass gives $S>0$. Comparing harmonic sums with their integrals gives $\gamma_{\rm E}<1$; $e<3$ and $\pi>3$ give $e^2<9<4\pi$, hence $\log(4\pi)>2$ and $S<1$. Therefore

$$
c=\frac{A_2}{72gMS}
>\frac{4/9}{72(1/32)12000}
=\frac1{60750}>c_*:=\frac1{100000}.
$$

This conservative rational bound uses the full normalization and is uniform for $Q\ge4096$. It follows from the main text's secant constant, which already includes the cutoff error. It is not an instrument precision obtained by executing spectral sampling.

### The strict error boundary at one fixed input

`MODEL` Retain preparation labels, or reset to known input $q=i$ before each report, using one oriented reference axis and the same score law. Identity and $C$ have ideal scalar inputs $+1,-1$, candidate means $R_Q(1),R_Q(-1)$, and distance $\Delta_Q\ge2c$. Closed absolute-error balls of radius $\varepsilon$ around the two candidate means are disjoint exactly when $2\varepsilon<\Delta_Q$; at equality they share their midpoint. Thus $\varepsilon<c$ is a uniform sharp sufficient radius over the secant class, while $\varepsilon<c_*$ is a conservative choice requiring no zero table. This error is the radius of each candidate mean report. If a difference of two reports is used, its error must instead be added by the triangle inequality.

For mean vectors retaining all preparation labels, use $\|z\|_{2,\mu}^2=\sum_q\mu(q)z_q^2$. The candidate distance is $D_{12}$ or $D_{64}$ above, so the exact conditions for equal-radius candidate balls are $\varepsilon<\Delta_Q/(2\sqrt6)$ and $\varepsilon<\Delta_Q/4$, respectively. Uniform sufficient conditions are $\varepsilon<c/\sqrt6$ and $\varepsilon<c/2$, with boundaries attained by an affine response of slope $c$ and midpoint reports. These are candidate-ball conditions, distinct from a protocol comparing zero residual with nonzero residual.

Input calibration has a separate budget. If each candidate's actual scalar input differs from its ideal input by at most $\eta\in[0,1]$, the actual input stays in $[-2,2]$. If additional score-mean error is at most $\epsilon\ge0$, the $3c$-Lipschitz bound gives total radius at most $\epsilon+3c\eta$. A sufficient budget at the fixed input is $\epsilon+3c\eta<c$; the more conservative $\epsilon+3c\eta<c_*$ also suffices. For vectors, bound the additional error in the same weighted RMS norm and control input error at every label; replace the right side by $c/\sqrt6$ or $c/2$, respectively. This is a sufficient budget, not the exact input-error limit of the particular $R_Q$.

Both uniform twelve-point and uniform sixty-four-address preparation are preserved by $C$. For any common output readout kernel, erasing preparation labels gives exactly the same full output law under identity and $C$. Positive ensemble loss therefore does not imply discrimination from unlabelled pooled samples. The two candidate mean reports at fixed $q=i$ already consume the existing mean-report contract, with no new twelve- or sixty-four-setting sampling schedule. Actual preparation, reset, frame, signed lag control, score law, and achieved errors still require model or experimental premises. The mathematical gap does not establish continuum gravitational dynamics or physical unification.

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

## Finite-precision return tests

`ARGUED` How tightly do three finite-precision return readings constrain a frame already calibrated near its reference? Suppose an independent calibration places the principal angle of $R$ in $\beta\in[0,\pi/2]$. Write $E$ for the largest signed spinor chord residual on the three circuits above. Over all rotations with this fixed angle,

$$
\min E=\tfrac12\sqrt{9-(1+2\cos\beta)^2}.
$$

For rotation axis $a$ and tested diagonal $n$, Rodrigues' formula gives $n\cdot Rn=\cos\beta+(1-\cos\beta)(a\cdot n)^2$. The three diagonal projectors sum to $(4/3)I-n_4n_4^\mathsf T$, where $n_4$ is the omitted unit body diagonal. In fact every $a$ has $|a\cdot n|\le1/\sqrt3$ on at least one tested line. To see why three larger projections are impossible, order the absolute coordinates of $a$ as $x\ge y\ge z\ge0$. The four unnormalized absolute diagonal projections are $x+y+z,x+y-z,x-y+z,|x-y-z|$. The last two are at most $x\le1$, so any three lines include a value at most $1$. Since $\cos\beta\ge0$, the corresponding circuit supplies the displayed lower bound. A rotation around any cube coordinate axis gives squared projection $1/3$ on every diagonal and attains it.

Let $\widehat E$ be the largest of the three reported residuals. If each reported residual has absolute measurement error at most $\delta$, then every true residual is at most $e=\widehat E+\delta$. For exact measurements take $\delta=0$. When $e\le\sqrt2$, the small-angle prior gives $\beta\le\arccos((\sqrt{9-4e^2}-1)/2)$. Its first-order term at small error is $\sqrt{2/3}\,e$. Large angles can reverse the axes. Rotating through $\pi$ about the omitted fourth body diagonal, for example, gives $n\cdot Rn=-7/9$ on all three tested lines and hence $E=2\sqrt2/3$. Using the small-angle inversion on this reading would underestimate the actual rotation.

`CERT` A bilateral frame $W(q)=uq\bar v$ on the negative component can make all three circuits appear to close on the same input. Take $u=i,v=j$ and keep the original calibration on the positive component. Multiplying the addressed gates gives net left and right factors $(j,j),(-j,-j),(j,j)$ for the three circuits in order. Each acts on every input by conjugation $q\mapsto jq\bar j$. On the ordered basis $1,i,j,k$ the outputs are $1,-i,j,-k$. Testing the two preparations $1,j$ passes every circuit. Adding input $i$ gives chord distance $2$ on each return.

`ARGUED` For arbitrary unit $u,v$ it suffices to test each circuit on three real-linearly independent signed unit inputs. A circuit is an orientation-preserving orthogonal transformation of real four-space. If it fixes three independent inputs, it must also act by the positive sign on their one-dimensional orthogonal complement. Hence the circuit is the identity. Let $K_L,K_R$ be its net left and right factors. Evaluation at $1$ gives $K_L=K_R$. The common factor must commute with every input, so it is $\pm1$.

Write $[A,B]=ABA^{-1}B^{-1}$. Multiplying the same four addressed gates gives $K_L=[A,uA\bar u]$ and $K_R=[A,v\bar A\bar v]$. Both factors have chord distance at most $3/2$ from $1$, since both imaginary parts in each commutator have length $\sqrt3/2$. The common factor must therefore be $+1$. Each trivial commutator requires the corresponding frame rotation to preserve the unoriented body diagonal. Applying the preceding diagonal criterion to the three circuits gives $u,v\in\{1,-1\}$, which restores the original action of every gate in the negative component.

`ARGUED` What uniform guarantee follows from finite-precision tests on a few inputs? Let the net action of a mixed circuit be an orientation-preserving linear isometry $T$ of real four-space. Measure the signed endpoint chord $\|Tq-q\|$ relative to an ideal return. If three mutually orthogonal unit inputs each give a chord at most $\delta$, then every unit input gives a chord at most $\min(2,\sqrt3\,\delta)$. Testing all four vectors of an orthonormal basis improves this to $\min(2,\sqrt2\,\delta)$. Both coefficients are optimal over the class of such isometries.

Decompose $T$ into rotations of two orthogonal planes. The singular values of $T-I$ on the planes are $a,a$ and $b,b$ with $0\le b\le a\le2$. The squared return chords of four orthonormal basis vectors sum to $2a^2+2b^2$. If the fourth direction is omitted, its contribution is at most $a^2$, leaving a sum of at least $a^2$ on the other three. With all four readings the sum is at least $2a^2$. This gives both guarantees. For three inputs $e_1,e_2,e_3$, rotate the plane spanned by $e_4$ and $(e_1+e_2+e_3)/\sqrt3$ while fixing its orthogonal complement. Each tested chord is exactly $a/\sqrt3$. For four inputs take the rotation plane spanned by $(e_1+e_2)/\sqrt2$ and $(e_3+e_4)/\sqrt2$. Each tested chord is then $a/\sqrt2$. These readings bound the action of a given circuit over its inputs. Attributing a discrepancy to a specific stage also requires a model of the gate sequence.

Let $R_1,R_2\in SO(3)$ transport an oriented spatial frame along two paths. Suppose $Q=R_1^{-1}R_2$ has angle $\beta>0$ and unit axis $a$. Comparing the two output vectors on a unit input $w$ gives the chord $d(w)=\|R_1w-R_2w\|=D\sqrt{1-(a\cdot w)^2}$, with maximum $D=2\sin(\beta/2)$. By the [two-axis chord bound for four-leg routes](ch03-s04-s02-four-leg-orthogonal-routes.md), the probes $u=(1,0,0)$ and $v=(3/5,4/5,0)$ give a chord of at least $D/\sqrt5$ on one of the two inputs. The axis $(2,1,0)/\sqrt5$ gives equality on both. If the instrument records only unoriented output lines, a half-turn about the normal to the probe plane reverses both probes and reproduces the two identity readings.

For a fixed relative rotation, one can also choose $k$ oriented unit probes independently and uniformly on the sphere. Since $|a\cdot w|$ is uniform on $[0,1]$, the probability that all chords are at most $\varepsilon$ equals $[1-\sqrt{1-(\varepsilon/D)^2}]^k$ for $0\le\varepsilon\le D$. At $\varepsilon/D=3/5$ three probes miss the discrepancy with probability $1/125$. The randomness here comes from the choice of input directions.

A finite set of unoriented lines can also detect frame rotation. Give each coordinate axis weight $2/15$ and each of the four body diagonals weight $3/20$. For either unit representative $v$ of each line, measure the squared sine $1-(v\cdot Qv)^2$ of the angle between its two unoriented outputs. With $c=\cos\beta$ the weighted average is
$$
L=\sum_v w_v[1-(v\cdot Qv)^2]=\frac{4(1-c)(2c+3)}{15}.
$$
Indeed, write $z=(a\cdot v)^2$. In each set of lines the mean of $z$ is $1/3$. The coordinate axes contribute $(2/15)\sum_i a_i^4$ to $\sum_v w_v z^2$. The four body diagonals contribute $[\sum_i a_i^4+6\sum_{i<j}a_i^2a_j^2]/15$ because terms odd in any coordinate cancel. The total is $(\sum_i a_i^2)^2/5=1/5$. Substitution into $v\cdot Qv=c+(1-c)z$ gives the formula. For $c\in[-1,1)$ the mean is positive, so the seven lines detect every nonidentity relative rotation. A single mean gives only partial information about the angle. For example, rotations through $\pi$ and $\pi/3$ both give $L=8/15$.

Can repetitions of the same relative rotation $Q$ distinguish all rotation angles? Write $L_n=L(\cos n\beta)$ for the seven-ray mean on $Q^n$. If two different principal angles with cosines $c,d$ give equal $L_1$, factoring the difference of the two quadratic values yields $c+d=-1/2$. Their double-angle cosines $2c^2-1$ and $2d^2-1$ are distinct, since $c^2=d^2$ would force $c=-d$. If $L_2$ also agrees, the double-angle cosines must likewise sum to $-1/2$. Thus $c^2+d^2=3/4$ and $cd=-1/4$, giving $c,d=(-1\pm\sqrt5)/4$, the cosines of $2\pi/5$ and $4\pi/5$. Conversely, for both angles $L_n=0$ when $5\mid n$. For every other $n$ the cosine stays in the same two-element set and $L_n=2/3$. The first two means therefore distinguish all remaining principal angles, while the pair of order-five angles has the same sequence of means at every positive power.

`ARGUED` Higher moments from a single transport distinguish the two order-five angles. Draw a unit input $v$ uniformly on the sphere and put $U=a\cdot v$ and $C=v\cdot Qv=c+(1-c)U^2$. Unoriented outputs give $|C|$, so every even moment $M_{2j}=\mathbb E[C^{2j}]$ is observable. The variable $U$ is uniform on $[-1,1]$. Since the integrand is even, the integral for $M_r$ reduces to $u\in[0,1]$. Integrating the derivative of $u[c+(1-c)u^2]^r$ gives $(2r+1)M_r=1+2rcM_{r-1}$ with $M_0=1$. Substituting $c_\pm=(-1\pm\sqrt5)/4$ into the recurrence yields
$$
M_2=\frac13,\qquad M_4=\frac{11}{63},\qquad M_6(c_\pm)=\frac{111}{1001}\pm\frac{8\sqrt5}{3003}.
$$
Six is therefore the lowest positive even order that distinguishes the two angles. This measurement uses uniform spherical preparation or quadrature exact through degree twelve in the input coordinates. The seven-ray formula above uses exactness through degree four.

`ARGUED` An individual unoriented reading can distinguish these two rotations with a one-sided threshold. Write $a=c_+$, $b=c_-$ and $Y=|v\cdot Qv|$. Suppose each reported value $X$ satisfies $|X-Y|\le\delta$, with $0\le\delta<a/2$. Record a hit when $X<a-\delta$. At cosine $a$ we have $Y\ge a$, so a hit is impossible. At cosine $b$, every $Y<t=a-2\delta$ guarantees a hit. Reporting $X=Y+\delta$ attains this worst case. Since $U^2$ has distribution function $z\mapsto\sqrt z$ on $[0,1]$, the single-trial worst-case hit probability is
$$
p(t)=\sqrt{\frac{t-b}{1-b}}-\sqrt{\frac{-t-b}{1-b}}.
$$
For independent uniform input directions the worst-case probability of missing all $N$ times is $(1-p(t))^N$, even when the measurement errors are dependent. The least $N$ making that probability less than $1\%$ is $16,17,19,25$ for $\delta=0,1/100,1/40,1/20$, respectively. For instance, at $\delta=1/20$ the miss probabilities at $24$ and $25$ trials are about $0.010098$ and $0.008338$. With exact readings, using the fixed cutoff $1/4$ in place of $a$ gives $p(1/4)\approx0.209228$ and requires $20$ trials. These counts use a fresh uniform input for every trial.

`ARGUED` Can three fixed orthogonal directions distinguish the same rotations? Suppose the axis is unknown and the three readings are exact. For an orthonormal basis $e_i$, write $d_i=e_i\cdot Qe_i$ and $y_i=|d_i|$. At cosine $c$, the possible signed triples are exactly those with $d_i\ge c$ and $\sum_i d_i=1+2c$. Indeed, the squared coordinates of a unit rotation axis are $(d_i-c)/(1-c)$. This also constructs an axis for every such triple.

The two angles can produce the same ordered unsigned readings precisely at the permutations of
$$
\left(\tfrac12,r,\tfrac{\sqrt5}{2}-r\right),\qquad a\le r\le -b.
$$
At cosine $a$, every reading is positive. At $b$, matching the unsigned sum $1+2a$ and the signed sum $1+2b$ requires the negative entries to have total magnitude $a-b=\sqrt5/2$ and the positive entries to sum to $1+a+b=1/2$. One negative entry has magnitude at most $-b<\sqrt5/2$, so there are exactly two. Their magnitudes each lie in $[a,-b]$, and any pair in this interval with the required sum realizes both angles by the axis formula. For example, $(1/2,\sqrt5/4,\sqrt5/4)$ occurs for both. If a sign-sensitive measurement is available, choose any entry of a shared triple whose magnitude differs from $1/2$. Such an entry exists since $1+2a\ne3/2$. Its sign is positive at $a$ and negative at $b$. Thus one adaptively chosen sign resolves every ambiguity of this exact three-direction measurement.

`ARGUED` The collision above allows each candidate to fit its own unknown axis. What if two transports act about the same physical axis $n$ and we can read both? Put $x_i=(e_i\cdot n)^2$, so $\sum_i x_i=1$. The absolute difference of the two unsigned reports on a direction with squared projection $x$ is
$$
f(x)=
\begin{cases}
|5x-1|/2,&0\le x\le 1/\sqrt5,\\
\sqrt5(1-x)/2,&1/\sqrt5\le x\le1.
\end{cases}
$$
The smallest possible value of $\max_i f(x_i)$ over common axes is $\sqrt5-2$. To see the lower bound, suppose every difference is at most $m<\sqrt5-2$. The first branch requires $(1-2m)/5\le x_i\le(1+2m)/5<1/3$. The second requires $x_i\ge1-2m/\sqrt5>1/2$. Exactly one coordinate must use the second branch because the three coordinates sum to one. Adding their three lower bounds gives $1\ge1-2m/\sqrt5+2(1-2m)/5$, which forces $m\ge\sqrt5-2$. For equality take $m=\sqrt5-2$, set two coordinates to $(1-2m)/5$ and the third to $1-2m/\sqrt5$. All three differences then equal $m$. Thus a fixed orthogonal triad always distinguishes these paired, common-axis transports in at least one direction. The shared-axis condition must be established for the comparison.

Let $M=\sqrt5-2$. If the two reports on each labelled direction can each move by at most $\delta$, the smallest possible maximum difference between reported triples is $\max(M-2\delta,0)$. Each pair of entries can be moved toward its midpoint, attaining this bound on an axis that realizes $M$. Hence a difference must remain visible when $\delta<M/2$. To rule out a single arbitrary noiseless triple compatible with both reports at that same tolerance requires their maximum difference to exceed $2\delta$. For smaller or equal differences their midpoint fits both. The sharp uniform guarantee for that test is $\delta<M/4$. Both thresholds assume errors on the two reports can take any values within the stated bounds.

`ARGUED` A fixed set of probes on two great circles can identify a single transport promised to have one of the two order-five angles. Choose orthogonal coordinates. In both the $xy$ and $xz$ planes take directions at angles $j\pi/12$ from the $x$-axis for integers $0\le j<12$. The planes share the $x$-axis, giving $23$ distinct unoriented rays. For an unknown unit rotation axis $n$, the two squared projection lengths are $1-n_z^2$ and $1-n_y^2$. At least one of these, say $A^2$, is at least $1/2$. Along that plane's great circle the squared projection onto a probe is $(n\cdot v(\theta))^2=A^2\cos^2(\theta-\phi)$, where $\phi$ is the direction of the projected axis. At cosine $b$, the squared projection needed for $C=v\cdot Qv$ to vanish is $-b/(1-b)=1/\sqrt5<1/2$, so a zero occurs on this circle.

The nearest grid ray lies within $\pi/24$ of that zero. Using $|\cos^2 s-\cos^2 t|=|\sin(s+t)\sin(s-t)|$, the smallest unsigned reading at $b$ is at most $B=(1-b)\sin(\pi/24)<1/4$. The strict inequality also follows from $\sin x<x$, $\pi<22/7$ and $\sqrt5<9/4$. At cosine $a$ every reading is at least $a>1/4$. Testing whether any reading falls below $1/4$ therefore identifies the angle for every rotation axis. If each report has absolute error at most $\delta$, the threshold $(a+B)/2$ still separates the angles whenever $\delta<(a-B)/2$. This construction gives an upper bound on the number of fixed probes required.

The earlier seven quadrature rays can miss an event at this threshold. For angle cosine $b$ take $n=(2,1,1)/\sqrt6$. The three coordinate axes and four body diagonals give squared projections in $\{0,1/6,2/9,2/3,8/9\}$. Substitution into $|b+(1-b)(n\cdot v)^2|$ gives the smallest value at $2/3$, namely $(7-\sqrt5)/12>1/4$.

`ARGUED` Suppose the instrument reports the exact unsigned value $|v\cdot Qv|$ and the fourth direction can depend on the first three readings. The three coordinate axes and at most one additional ray suffice to identify which order-five angle occurred. If the three magnitudes $y_i$ fit only one angle, stop. When both fit, all signed diagonal readings at cosine $a$ are positive. At cosine $b$ exactly one is positive and equals $1/2$. If only one magnitude equals $1/2$, choose its coordinate $i$ and any other coordinate $j$. If two equal $1/2$, choose those two. Every candidate at $b$ then has opposite signs on the selected coordinates.

Probe the coordinate plane with $v(t)=(e_i+t e_j)/\sqrt{1+t^2}$. For each cosine $c$ and feasible pair of signed diagonal readings $d_i,d_j$, the unsigned response has the form $|P(t)|/(1+t^2)$ with
$$
P(t)=d_i+2ht+d_jt^2,\qquad h=\pm\sqrt{(d_i-c)(d_j-c)}.
$$
This quadratic form comes from restricting $cI+(1-c)nn^\mathsf T$ to the chosen plane. There are at most two polynomials at $a$ and four at $b$, where at most two choices exist for the positive coordinate. For any pair $P_a,P_b$ from opposite angles, the constant and quadratic coefficients have the same sign at $a$ and opposite signs at $b$. Thus $P_a\ne\pm P_b$, and $P_a^2-P_b^2$ is a nonzero polynomial of degree at most four. Across at most eight pairs there are at most $32$ distinct real slopes to avoid. Test the integers $1,\ldots,33$ in order and take the first for which the two sets of predicted magnitudes are disjoint. One reading in this direction identifies the angle. The shared triples above show that an additional observation is necessary in the worst case when the three coordinate measurements come first. Choosing the slope uses their exact values.

`ARGUED` For a rotation whose angle cosine is promised to be $a=(\sqrt5-1)/4$ or $b=-(1+\sqrt5)/4$, nine predetermined ray magnitudes identify the branch for any unknown axis. In each of the $xy$ and $xz$ planes measure the rays at angles $k\pi/5$, $k=0,\ldots,4$, using the shared $x$-axis reading once. Write $q(v)=v\cdot Qv=c+(1-c)(n\cdot v)^2$ for unit rotation axis $n$. In each plane $q$ is a trigonometric polynomial of degree at most one in $u=2\theta$, so $q^2$ has degree at most two. The five equally spaced squared magnitudes determine $q^2$ on the entire circle. Take the minimum of the two reconstructed functions over their circles. At $c=a$ every $q\ge a$, giving a minimum of at least $a^2$. At $c=b$ the squared lengths of the two projections of the axis sum to $1+n_x^2$. In at least one plane the squared length $r^2$ is at least $1/2$. There $q$ ranges from $b<0$ to $b+(1-b)r^2\ge(1+b)/2>0$, giving a minimum squared value of zero.

Suppose each reported unsigned magnitude differs from its true value by at most $\delta$. Clipping each report to $[0,1]$ and squaring gives sample errors of at most $2\delta$. For nodes $u_k=2\pi k/5$ the interpolation weights are $L_k(u)=(1+2\cos(u-u_k)+2\cos(2(u-u_k)))/5$. Orthogonality of the fifth roots of unity gives $\sum_k L_k(u)^2=1$, hence $\sum_k|L_k(u)|\le\sqrt5$. Both the uniform reconstruction error and the error in the minimum over the two circles are at most $2\sqrt5\,\delta$. When $\delta<a^2/(4\sqrt5)$, a reconstructed minimum above $a^2/2$ identifies $a$, and one below it identifies $b$. If the prepared unit vector $w$ deviates from the prescribed ray by $\min_{s=\pm1}\|w-sv\|\le\eta$, norm preservation by $Q$ gives $|q(w)-q(v)|\le2\eta$. The same test then uses $\delta+2\eta$ in the error condition, with $\delta$ measured relative to the prepared ray.

`ARGUED` A pair of explicit axes gives equal magnitudes throughout an entire measurement plane. Take that plane as $xy$. At $c=a$ choose an axis whose projection points along $x$ and has squared length $s_a=1/[2(1-a)]$. At $c=b$ point the projection along $y$ with squared length $s_b=1/[2(1-b)]$. Both lie in $(0,1)$ since $a<1/2$ and $b<0$. Normal components $\sqrt{1-s_a}$ and $\sqrt{1-s_b}$ complete the unit axes. For any planar unit vector $(x,y,0)$ the signed readings are $q_a=a+x^2/2$ and $q_b=b+y^2/2=-a-x^2/2$, using $a+b=-1/2$. Thus any number of unsigned measurements confined to one plane admits this ambiguity, even when each new ray in the plane is chosen from previous readings.

`ARGUED` In the model that recalibrates the negative component by one left multiplication, adding the fourth body diagonal gives an error bound at arbitrary rotation angles. Add the word $(78,462,385,65)$ to the three four-gate circuits above. For each word measure the return chord $d_j$ on any known signed unit spinor, and put $E^2=\sum_{j=1}^4 d_j^2/4$. Write $0\le\beta\le\pi$ for the spatial rotation angle of the frame and $t=1-\cos\beta$. Then

$$
3t-\tfrac43t^2\ \le E^2\le\ 3t-t^2 .
$$

Indeed, for unit rotation axis $v$ and unit body diagonal $n_j$, put $x_j=(v\cdot n_j)^2$. Rodrigues' formula gives $n_j\cdot Rn_j=1-t(1-x_j)$, and the four-gate commutator has chord $\tfrac32\sqrt{1-(n_j\cdot Rn_j)^2}$. Expanding over the four sign directions gives $\langle x_j\rangle=1/3$ and $\langle x_j^2\rangle=(3-2\sum_i v_i^4)/9$. The range of $\sum_i v_i^4$ is $[1/3,1]$. A body-diagonal rotation axis attains the lower bound and a coordinate axis attains the upper bound. Continuity as the axis moves realizes every mean square between the bounds.

In particular, suppose the reported root mean square of the four chords is $\widehat E$ and the root mean square reporting error is at most $\delta$. Put $e=\widehat E+\delta$. If $e<\sqrt{2/3}$, then even without a small-angle prior,

$$
1-\cos\beta\le\frac{9-\sqrt{81-48e^2}}8 .
$$

The lower envelope is a concave quadratic in $t$ and takes the value $2/3$ at $t=2$. At $e=\sqrt{2/3}$ a half-turn about a body diagonal attains this root mean square. Thus at the threshold the readings admit a large frame rotation that respects the original gate composition identities. Attributing the chords to a single left frame is the calibration assumption in this inversion.

`ARGUED` If both frames change, readings on different inputs can prevent cancellation between the two sides. For each of the four words above, measure return chords on the four signed spinors of a real orthonormal basis. Let $D$ be the root mean square of all $16$ chords. The fixed left and right frames have spatial angles $\beta_L,\beta_R\in[0,\pi]$ and act only on the negative component as above. If $D<\sqrt{2/3}$, then for $i=L,R$,

$$
1-\cos\beta_i\le\frac{9-\sqrt{81-48D^2}}8 .
$$

For noisy observations the reported root mean square plus an upper bound on the root mean square error may replace $D$, provided their sum stays below the threshold.

For word $j$ write $K_L,K_R$ for its commutator factors and put $a=\Re K_L,\ b=\Re K_R$. Each unit factor has chord at most $3/2$ from $1$, so $-1/8\le a,b\le1$. The map $q\mapsto K_L q\overline{K_R}$ has real trace $4ab$. Indeed, averaging conjugations over the quaternion basis $1,i,j,k$ cancels each imaginary component and retains the real part of the right factor. The mean squared chord on any real orthonormal basis is consequently exactly $2(1-ab)$.

In this scalar range $1-ab\ge(7/8)(1-a)$, and the inequality holds upon exchanging the sides. Write $E_i$ for the four-word root mean square with only side $i$ present. Then $D^2\ge(7/8)E_i^2$. If both real parts are nonnegative in every word, then $ab\le\min(a,b)$, so $D^2\ge E_i^2$. The preceding one-sided angle bound now applies to each side. A half-turn about a body diagonal on one side with the other side fixed attains $D=\sqrt{2/3}$.

`CERT` Why must all real parts be nonnegative below the threshold? Suppose one side has a nonpositive real part on some word. Let $x$ be the squared projection of its rotation axis $v$ on the corresponding diagonal and put $t=1-\cos\beta_i$. The commutator formula gives $|1-t(1-x)|\le1/3$. The reproducible bound below gives $E_i^2>16/21$ on this region, hence $D^2>2/3$.

Put $K=\sum_l v_l^4$. The four-diagonal average gives $E_i^2=3t-(3-K)t^2/2$. Coordinate signs can be chosen to align the chosen diagonal with $(1,1,1)$, and the axis can be written $v_l=\sqrt{x/3}+b_l$, with $\sum_l b_l=0$ and $\sum_l b_l^2=1-x$. On this plane $\sum_l b_l^4=(1-x)^2/2$ and $|\sum_l b_l^3|\le(1-x)^{3/2}/\sqrt6$, with equality in the latter bound when two components coincide. Hence

$$
K\ge \max\left\{1/3,\ x^2/3+2x(1-x)+(1-x)^2/2-\sqrt{8x(1-x)^3}/3\right\}.
$$

Start with the $(t,x)$ rectangle $[0,2]\times[0,1]$. Discard a rectangle if the range of $1-t(1-x)$ misses $[-1/3,1/3]$. On the remaining rectangles bound $K$ below by lower endpoints of its positive terms, using upper endpoints of the positive factors under the radical and rounding the square root up to a multiple of $10^{-7}$. For $2x(1-x)$ take the smaller endpoint value. Substitute the lower bound for $K$ in $E_i^2$. Concavity in $t$ leaves just the two endpoints to check. If the lower bound does not yet exceed $16/21$, bisect both coordinates. All $39$ retained terminal rectangles have lower bound greater than $16/21$.

### Rational axis denominators and frame resolution {#ou-rational-quarter-turn-resolution}

`CERT` In the [spatial quarter-turn experiment](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-rational-quarter-turn-parity), let the target $T$ be one positive quarter turn about $k=e_3$. Turn first about $a=A/d$ and then about $b=B/e$. Let $\delta\in[0,\pi]$ be the principal angle of $T^{\mathsf T}R_bR_a$, measured in radians. The height of an axis is the least positive common denominator of its coordinates, so $(A,d)$ and $(B,e)$ are primitive integer tuples. For $29\le H\le41$, the minimum of $\sin^2(\delta/2)$ over all ordered pairs of axes of individual height at most $H$ is $1/1682$. To see the attaining value by hand, take $A=(-6,-2,3)$, $d=7$, $B=(11,24,12)$, and $e=29$. The Hamilton product $(e,B)(d,A)=(281,-1,5,293)$ is made unit by dividing by $2de$. Comparing with the target unit spinor $(1,0,0,1)/\sqrt2$ gives $\sin^2(\delta/2)=1-(281+293)^2/(8d^2e^2)=1/1682$, or $\delta\approx2.79436^\circ$. Allow each report to be any frame within $r$ radians of the true frame in $\mathrm{SO}(3)$. In this range of $H$, the target $T$ can be distinguished with certainty from every admissible two-beat output if and only if $2r<2\arcsin(1/\sqrt{1682})$. At equality the midpoint of a shortest path can be reported for either frame.

Enumerating primitive integer sphere points with $d\le41$ gives $2{,}886$ oriented axes. For each of the $8{,}328{,}996$ ordered pairs, compare $1-M^2/(8d^2e^2)$, where $M=de-A\cdot B+eA_z+dB_z+(B\times A)_z$. Assign each pair to height $\max(d,e)$ to recover the minima for all cutoffs. If both axes must admit a common denominator at most $H$, assign the pair to $\operatorname{lcm}(d,e)$ instead. The minimum at $H=41$ is then $17/7938$, first attained at $H=21$. [Published enumeration for all cutoffs and matrix replay](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7301290378)

`ARGUED` Fix the first axis $a=(x,y,t)$ and let the second vary. The unit spinor for the target composed with the inverse of the first turn has scalar part $(1+t)/2$. When the vector part is nonzero, aligning the second axis with it minimizes angular error, and rational axes can approach this direction. At $t=1$ the compensating spinor is the identity and every second axis gives an error of $\pi/2$. In both cases the angular infimum is $d_*(t)=\lvert2\arccos((1+t)/2)-\pi/2\rvert$. If the first height is at most $H$, write $t=p/m$ in lowest terms. The nonzero integer $(p+m)^2-2m^2$ gives $d_*(t)\ge[(2+\sqrt2)H^2]^{-1}$ radians. With both axes free, the approximation can hold the target axis fixed. Take rational unit axes with $0<t<1$ and let their vertical component $t$ approach $\sqrt2-1$ on the rational unit sphere, put $C=(1-t^2)/(1+t^2)$ and $S=2t/(1+t^2)$, and choose $b=(-Cx+Sy,-Sx-Cy,t)$. Then $(1,b)(1,a)/2=(C,Sk)$, the spatial angle $4\arctan t$ tends to $\pi/2$, and the axial probe $k$ stays fixed. [Coaxial construction and lower bound](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7301604663)

`CERT` Fix $a=(16,21,12)/29$ and use the dimensionless operator error $\Delta=\lVert R_bR_a-T\rVert_{\mathrm{op}}=2\sin(\delta/2)$. Its infimum satisfies $\Delta_*^2=2-41\sqrt{1683}/841$. The least second-axis height with $\Delta\le2\Delta_*$ is $1477$. The unique qualifying axis at that height is $(181,-1332,612)/1477$. To replay the search, set $g=(5,-37,17)$ and use $\Delta^2=4-(41+g\cdot b)^2/1682$. Rational bounds place every qualifying axis in the cap around $g/\sqrt{1683}$ at distance less than $1/400$. This leaves an integer square test and an error comparison at each denominator. This calculation fixes the first axis and measures operator error. Converting spatial angles to elapsed time requires a clock law. [Published cap search, integer threshold, and witness](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7301577583)

## Accumulated error and path time

### Worst closed gate errors at a fixed step count {#ou-closed-error-finite-polygon-optimum}

`ARGUED` Let $m\ge3$ be fixed. The transported angular error vectors satisfy $\sum_jz_j=0$ and $\sum_j|z_j|^2=E>0$. For sufficiently small $0<|\epsilon|\sqrt E$, the largest principal angle of $\exp(\epsilon[z_m]_\times)\cdots\exp(\epsilon[z_1]_\times)$ is attained by the edge sequence of a regular planar $m$-gon. All maximizing sequences lie in its common-rotation orbit. With $a=|\epsilon|\sqrt{E/m}$ the angle is

$$
m\left[2\arccos\big(\cos(\pi/m)\cos(a/2)\big)-2\pi/m\right].
$$

Normalize $E$ to one. On the compact sphere of zero-sum sequences, the squared norm of the principal logarithm divided by $\epsilon^4$ extends smoothly to $\epsilon=0$ because its linear term vanishes. The limit is the squared vector area. In a local section through the regular polygon, rotate the area axis to a fixed normal and fix the phase of its first planar Fourier mode. Write $E_k$ for planar mode energies, $E_\perp$ for normal energy and $C=\cot(\pi/m)/4$. The exact area deficit is $CE_\perp+\sum_{k=2}^{m-1}[C-\cot(\pi k/m)/4]E_k$. All these coefficients are positive. The discarded modes give an injective differential on the section. If they vanish to first order, only the first mode varies, whose real and imaginary variations are fixed by energy and phase. The Hessian of the squared area is therefore negative definite in the section.

The finite-angle objective is invariant under common rotations and cyclic shifts. At a regular edge sequence, one shift combined with the inverse rotation through $2\pi/m$ fixes the sequence. Its fixed tangent space consists only of changes to the common planar phase. The gradient lies in that space, and rotation invariance makes it zero. The implicit function theorem now makes the regular class the only nearby stationary class for small amplitude. Compactness places all maxima nearby because the limit objective is maximized exactly on that orbit. The regular polygon product gives the displayed angle on its small principal branch. [Second-order area bound](https://github.com/the-omega-institute/trureturing-books/pull/4842) · [Derivation and independent review](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7298886889)

`ARGUED` What do the return tests guarantee along a longer gate path? Keep the common bilateral frame $W$ and suppose the preceding error-adjusted root mean square bound is $e<\sqrt{2/3}$, giving $\beta_L,\beta_R\le B$. For a specified word let $m$ be its number of maximal consecutive runs of negative-component gates. On every signed unit input the chord between the ideal and recalibrated endpoints is at most

$$
\min\{2,\ 4m\sin(B/2)\}.
$$

Within each negative run the intermediate factors $W^{-1}W$ cancel. Its ideal product $P$ becomes $WPW^{-1}$. Choose the signs of the quaternion lifts so their spinor angles are $\beta_L/2,\beta_R/2$. Changing the overall sign of $W$ preserves conjugation. The spherical distance through which $W$ moves any unit input is at most the sum of these angles, giving $\|W-I\|_{\rm op}\le2\sin((\beta_L+\beta_R)/4)$. Each run contributes operator error at most $2\|W-I\|_{\rm op}$, and the other gates act isometrically. Replacing the $m$ runs successively and applying the triangle inequality gives the bound.

For words of unrestricted length, every positive calibration tolerance admits paths ending arbitrarily near the antipode of their ideal endpoint. Fix the right frame and take the left lift proportional to the rational quaternion $(n,1,0,0)$ for positive integers $n$ tending to infinity. All $16$ return errors tend uniformly to zero. The first mixed word $(1001,1,30,30030)$ acts by left multiplication by a unit quaternion $K_n$. Its coordinates are rational since the inner conjugation divides only by $n^2+1$. For sufficiently large finite $n$ the small nonzero coordinate-axis rotation moves the chosen body diagonal off its line. Hence $K_n\ne1$, while $\Re K_n\to1$.

Put $\alpha_n=\arccos(\Re K_n)$. For sufficiently large $n$ one has $1<2\Re K_n<2$. If $\alpha_n/(2\pi)$ were rational, then $2\cos\alpha_n$, the sum of a root of unity and its inverse, would be a rational algebraic integer and hence an integer. The displayed interval excludes this. Repeating the word therefore gives phases dense on the circle. Some repetition counts $N$ make the signed endpoint chord $2|\sin(N\alpha_n/2)|$ arbitrarily close to $2$. All repetitions use the same fixed frame. This exhibits the distinction between finite return accuracy and transport along paths of unbounded length.

`ARGUED` If an individual gate can take zero time on some inputs, does a finite clock budget still bound the number of negative runs? Consider an ideal native-gate path on which each step has signed overlap $h>0$ and costs $-K\log h$ for $K>0$. At every unit spinor joining consecutive gates of opposite components, the combined time of those two steps is at least

$$
\tau_*=-2K\log\left(\frac{1+2\sqrt2}{4}\right)>0 .
$$

The bound is attained. On any path of total clock time at most $T$, the number of maximal negative runs satisfies $m\le1+\lfloor T/\tau_*\rfloor$. For each negative run after the first, pair its first gate with the immediately preceding positive gate. These pairs use disjoint steps. Inserting this bound on $m$ into the preceding finite-word estimate controls the signed endpoint chord by the clock budget and frame error. The budget counts the ideal time of every native gate along the path.

To minimize the cost of two steps, let $q$ be the spinor at their junction. Write $n_j,m_j$ for the left and right unit body diagonals of gate $j$, with $j=1,2$. The first step ending at $q$ has the same overlap as its inverse starting there. Both overlaps thus take the form $h_j=(1+3n_j\cdot R_q m_j)/4$, where $R_q$ is spatial conjugation by $q$. Let $\alpha$ be the angle between the two left axes and $\beta$ that between the two right axes. Resolving each pair into its sum and difference gives orthogonal directions within each pair. Cauchy's inequality yields

$$
n_1\cdot R_qm_1+n_2\cdot R_qm_2\le2\cos((\alpha-\beta)/2).
$$

A rotation taking the unit sum and difference directions of the right pair to their respective left counterparts makes both dot products equal to that upper average. Parallel degeneracies follow by continuity. The product of positive overlaps is bounded by their squared arithmetic mean.

Let $d_L,d_R$ be the respective Hamming distances between the left and right trigram sign vectors. The angle is $\arccos(1-2d/3)$ for $d=0,1,2,3$. Opposite gate components make $d_L+d_R$ odd. The smallest allowed separation of these angles occurs at distances $1,2$ and equals $2\arcsin(1/3)$. The greatest mean overlap is thus $(1+2\sqrt2)/4$, with equal overlaps attainable. For example, gate $30030$ followed by $195$ has distances $1,2$, and the alignment of the two axis pairs above gives an attaining junction spinor. Interpreting a gate sequence as a physical path with these ideal times also requires calibration of the clock scale and accessible spinor preparations.

`ARGUED` The clock budget can also be measured along the recalibrated path itself. Let the actual left and right spatial frame angles be $\beta_L,\beta_R$, and put $s=\beta_L+\beta_R$ and $\Delta=2\arcsin(1/3)$. All negative-component gates share these frames while positive gates retain their reference calibration. When $s<\Delta$, every two consecutive gates of opposite components cost at least

$$
\tau_{\rm pair}\ge -2K\log\left[\frac{1+3\cos((\Delta-s)/2)}4\right]>0
$$

along the actual path. If each angle is bounded by $B$ and $2B<\Delta$, one may replace $s$ by $2B$ on the right. The preceding bounds on negative runs and endpoint error then apply using an upper bound on the total time reported by the recalibrated clock.

In each left axis pair exactly one axis rotates, so its included angle changes by at most $\beta_L$. The same holds on the right. The absolute difference between the two included angles therefore remains at least $\Delta-s$. Applying the sum and difference axis calculation at the actual junction gives the bound. The lower bound is attained when only the two frame angles are prescribed. For addresses $30030,195$ the left reference pair has smaller angle than the right pair. Rotate the negative gate's left axis outward in its pair plane by $\beta_L$ and its right axis inward in its pair plane by $\beta_R$. The resulting angle difference is $\Delta-s$. Choose the junction spinor to align the respective sum and difference axes.

At $s=\Delta$ the two included angles agree and the same junction spinor is fixed by each gate. Arbitrarily many alternating applications of these two gates have zero total measured clock time and can contain arbitrarily many negative runs. This gives the critical total frame angle for a positive uniform switch cost. For the preceding four-loop root mean square test put $t_*=1-2\sqrt2/3$ and $e_*=\sqrt{3t_*-4t_*^2/3}$. If the true signed root mean square is bounded by $e<e_*$, the angle inversion above gives $B<\Delta/2$. Independent return calibration can thus test the condition required to bound the run count with measured clock time.

`CERT` At the critical frame angle, how far can zero-time alternating gates carry the signed endpoint from its ideal transport? Start at $q=(3-i-j-k)/\sqrt{12}$ and apply gates $30030,195$ in order, repeating the pair six times. The positive gate $30030$ fixes $q$ under both calibrations. For the negative gate $195$, the reference left and right unit axes are $p=(-1,1,1)/\sqrt3$ and $m=(-1,-1,1)/\sqrt3$. Direct conjugation gives

$$
R_qm=p'=(-5,1,1)/(3\sqrt3),\qquad p\cdot p'=7/9=\cos\Delta .
$$

On the negative component use the left frame rotation taking $p$ to $p'$ along the shorter great-circle arc, and keep the right frame fixed. Its angle is exactly $\Delta$. The new left axis is the image of the right axis under $q$, so this gate fixes $q$ as well. Every implemented overlap is $1$, giving zero total logarithmic clock time over all twelve steps.

In the reference calibration one application of the pair has left and right factors $L=A_{195}A_{30030}$ and $R=B_{195}B_{30030}$, where $A_j,B_j$ are the left and right trigrams of address $j$. Their real parts are $0,1/2$ respectively, so $L^6=-1,\ R^6=1$. The ideal program acts as the negative identity on every signed input, while the implemented program stays at the specified $q$. The final chord is $2$. A detector of real rays sees the original ray after twelve steps. Measuring after the sixth step instead gives inner product $0$ between the reference state $L^3q\overline{R^3}$ and the implemented state $q$, so the two rays are already orthogonal. This example uses a preparable input, a common left frame drift, and the positive-overlap logarithmic clock.

`CERT` If each reference step must also have positive overlap, which zero-time programs in the preceding example permit a comparison of both clocks? Keep $q=(3-i-j-k)/\sqrt{12}$ and use the unit lift $u=(4-j+k)/\sqrt{18}$ for the left frame on the negative component. It rotates $p$ to $p'$ with angle cosine $7/9$. For this fixed input, among all programs with exactly zero implemented clock time and well-defined reference clock time, the greatest chord between reference and implemented endpoints is exactly $1$.

The enumeration can be reproduced entirely with rational quaternions. Every implemented step has nonnegative cost, so zero total cost requires each step to fix $q$. For all $64$ addresses $j$ take the trigram pairs $(A_j,B_j)$, replacing the left factor by $uA_j\bar u$ on the negative component. Direct evaluation gives exactly the fixing addresses $1,154,195,30030$. On the reference side start at $q$ and try each of these four unmodified gates from every visited state $x$, retaining $y=A_jx\overline{B_j}$ only if $x\cdot y>0$. Stop when no new state appears. The integer representative $(3,-1,-1,-1)$ of the initial state can be used throughout, dividing dot products by $12$ at the end.

The closure contains $17$ reference states. Their dots with $q$ are $1$ for $1$ state, $5/6$ for $6$, $2/3$ for $6$, and $1/2$ for $4$. The greatest squared chord $2(1-q\cdot x)$ is therefore $1$. The word $(154,1,154)$ attains the maximum, with successive reference overlaps $5/6,2/3,1/2$. The implemented state stays at $q$, while the reference clock accumulates $K\log(18/5)$. This compares the paths and readings obtained by executing the same instructions under the two calibrations.

`ARGUED` How well does the unit-chord bound survive arbitrarily many steps with preparation uncertainty? Keep the critical frame above and start both calibrations at the same signed unit input $y$, with $\|y-q\|\le\delta$. Let $T_{\rm imp},T_{\rm ref}$ be the permitted total logarithmic clock budgets under the two calibrations. If

$$
e^{-T_{\rm imp}/K}>2/3+2\delta,\qquad e^{-T_{\rm ref}/K}>2\delta ,
$$

then the endpoint chord of every word admissible under both clocks and budgets is at most $1+2\delta$.

Evaluating the $64$ recalibrated gates at $q$ gives only the signed overlaps $1,2/3,0,-1/3$. Exactly four gates fix $q$. While those gates are used, the implemented state stays within $\delta$ of $q$. For any linear isometry $H$ the overlap function $x\mapsto x\cdot Hx$ changes by at most $2\|x-x'\|$ on the unit sphere. Hence the first gate that does not fix $q$ would have overlap at most $2/3+2\delta$ and would exceed the implemented budget on that step alone. Now execute the same reference word from both $q$ and $y$. Their pointwise distance stays at $\|y-q\|$. Each accepted reference overlap from the prepared state is at least $e^{-T_{\rm ref}/K}$, so the reference path from $q$ has strictly positive overlaps throughout. Its endpoint belongs to the preceding list of $17$ states and lies within chord $1$ of $q$. Two triangle inequalities give the stated bound, regardless of word length.

For example, take $\delta=0.01$, $T_{\rm imp}=0.3K$ and $T_{\rm ref}=2K$. The word $(154,1,154)$ is admissible for every such preparation. Its implemented step chords are at most $2\delta$, so its total implemented time is at most $-3K\log(1-2\delta^2)<0.00061K$. Its reference overlaps are at least $5/6-2\delta,2/3-2\delta,1/2-2\delta$, respectively, and its reference time is below $2K$. This word gives endpoint discrepancy at least $0.98$, while every word satisfying both budgets gives discrepancy at most $1.02$.

### The length needed for a closed error to rotate the frame {#ou-closed-error-exact-holonomy}

`ARGUED` Consider the continuous rotation model for transported gate errors. Let $u(t)$ be the laboratory angular perturbation and $R'(t)=[u(t)]_\times R(t)$, with $R(0)=I$. Impose first-order cancellation $\int_0^1 u(t)\,dt=0$. Write $L=\int_0^1|u(t)|\,dt$ for the accumulated angle. For any prescribed terminal principal angle $0<\phi\le\pi$, the least possible $L$ is

$$
L_{\min}(\phi)=\sqrt{\phi(4\pi+\phi)}.
$$

Reparameterize by arc length so that minimizing $L$ is equivalent to minimizing the energy $\frac12\int_0^1|u|^2\,dt$. A bounded-energy sequence has weakly convergent controls and uniformly convergent rotations along a subsequence. Its integral equation and endpoint constraints pass to the limit. For a nonidentity terminal rotation, the derivatives of the joint constraints $\int u=0$ and $R(1)$ are onto. Otherwise a nonzero endpoint multiplier would give a constant vector of the form $R(t)R(1)^{-1}b$. Then $u(t)$ lies on its fixed axis and the zero integral forces $R(1)=I$.

The energy multiplier therefore has the form $u=p+R(t)w$ for constant $p,w$. Differentiating gives $u'=p\times u$. A nontrivial closed control must lie perpendicular to $p$ and complete $k$ revolutions, with $|p|=2\pi k$ and $k\ge1$. In this case

$$
R(t)=\exp(t[p]_\times)\exp(t[u(0)-p]_\times).
$$

Its terminal rotation has unfolded angle $\sqrt{L^2+4\pi^2k^2}$. To have principal angle $\phi$, the smallest unfolded angle exceeding $2\pi k$ is $2\pi k+\phi$. Minimizing over $k$ gives the bound and a one-revolution control attains it. Conjugating the solution sets the prescribed axis. This argument also bounds every piecewise constant gate-error control. The small-budget maximum angle has leading coefficient $1/(4\pi)$ in $L^2$.

The signed spinor equation $Q'=uQ/2$ has the same constraint derivative argument and rotating minimizers, now with $Q(1)=(-1)^k\exp((u(0)-p)/2)$. For signed angle $\psi=2\arccos\operatorname{Re}Q(1)\in(0,2\pi]$, the minimum length is $\sqrt{\psi(4\pi+\psi)}$. In particular, $Q(1)=-1$ first becomes possible at $L=2\pi\sqrt3$. The two signs yield identical Hopf readings on every axis, while the signed spinor comparison distinguishes them. [The native gate error model](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-word-error-transport)

For a regular polygon of $m\ge3$ equal perturbations and total length $L$, put $A=\exp(p/(2m))$ and $B=\exp(u(0)/(2m))$, where $|p|=2\pi$. The signed product telescopes to $A^m(A^{-1}B)^m$. Perpendicular axes give $\operatorname{Re}(A^{-1}B)=\cos(\pi/m)\cos(L/(2m))$. At fixed $L$, write $S=\sqrt{4\pi^2+L^2}$. The unfolded angle, measured from the full turn, is

$$
2m\arccos\!\left(\cos(\pi/m)\cos(L/(2m))\right)-2\pi
=S-2\pi-\frac{\pi^2L^2}{6Sm^2}+O_L(m^{-4}).
$$

The signed and projective principal angles use their respective branches. The correction describes the convergence of this polygon family. [Independent review and quaternion replay](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7298475679)

### Relative composition error between subdivision scales {#ou-clock-relative-subdivision}

`ARGUED` Use the logarithmic angle coordinate $x=-\log\cos a$, which adds across the two legs of a spherical right triangle. Let $f(0)=0$ and suppose the tolerated defect satisfies $|f(x+y)-f(x)-f(y)|\le\varepsilon(x+y)$ for $x+y\le L$. For a positive integer $n$, put $k=\lfloor\log_2 n\rfloor$. The sharp bound on the difference of calibrated slopes is

$$
\left|\frac{f(L)}L-\frac{f(L/n)}{L/n}\right|
\le\varepsilon\left(k+2-\frac{2^{k+1}}n\right).
$$

Combine the $n$ subarcs of coordinate $L/n$ by a binary tree. Each merger costs at most $\varepsilon$ times the total coordinate below that node. The total is bounded by $\varepsilon L$ times the mean leaf depth. Starting with $2^k$ leaves at depth $k$ and expanding $n-2^k$ of them gives $2^{k+1}-n$ leaves at depth $k$ and the others at depth $k+1$, yielding the displayed bound.

For sharpness write $d=L/n$ and $f(x)=\varepsilon dG(x/d)$. Take $G=0$ on $[0,1]$ and $G(z)=(j+2)z-2^{j+1}$ on $[2^j,2^{j+1}]$ for integers $j\ge0$. Convexity gives $0\le G(x+y)-G(x)-G(y)\le G(x+y)-2G((x+y)/2)$. The last expression is at most $x+y$, with equality whenever $x+y\ge2$. This gives an admissible continuous nondecreasing clock attaining the slope difference.

For $\varepsilon>0$, the continuous increasing reading $f(x)=\varepsilon x\log_2(eL/x)$ for $0<x\le L$ has the same defect bound. Its defect divided by $\varepsilon(x+y)$ is the binary entropy of $x/(x+y)$, at most one. Its slope $f(x)/x$ grows unboundedly as $x$ tends to zero. [Subdivision bound and attaining readings](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7291740351)

### Rank and timing tolerance for four shutters {#ou-clock-four-shutter-rank}

`MODEL` The three-shutter design at $1/4,1/2,3/4$ uses the shape of the octant. How many shutters suffice if the same times must work for every right spherical triangle with legs $0<a,b\le\pi/2$? Use one fixed signed unit detector axis in the three-dimensional position space. Let each route travel at constant speed and take the readings at matching fractions $u$ of the respective travel times. Any four distinct interior times distinguish the routes in at least one reading. Three fixed times can miss. For instance, take $1/8,3/8,5/8$ and $a+b=\pi/2$. There are shapes with $a/(a+b)$ approximately $0.236985$ and $0.561766$ for which the three position differences are coplanar. A detector on their common normal gives identical readings at all three times.

`ARGUED` To see why four times suffice, put $L=a+b$, $d=\arccos(\cos a\cos b)$ and $k=d/L$. Scale each position difference to have component one along the endpoint-plane normal directed toward the corner. If three shutters fall on one leg, any signed difference on that leg is a combination of sines and cosines of frequencies $1,k$, and also vanishes at the adjacent endpoint. Divide by a positive frequency-$k$ cosine and apply Rolle's theorem twice. Three further interior zeros would force the frequency-one part to vanish, followed by the entire scalar difference. This is impossible for a unit axis because the two initial tangents and their common endpoint span three dimensions. With two shutters on each leg, the two secants of the normalized points have directions strictly inside the disjoint angular intervals $(0,ka)$ and $(ka,d)$ in the plane of the endpoints. The four points cannot be collinear. Conversely, for any three fixed times $x<y<z$, vary the corner fraction $\tau=a/L$. The determinant of the three differences has the same sign at $\tau=x,z$ and the opposite sign at $\tau=y$, producing a blind shape in each intervening interval. [Four-shutter angular sectors and the three-shutter sign change](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7296788161)

How closely must the two clocks agree? Form a matrix with the four position differences as rows. For fixed shutters as $L$ tends to zero, its least singular value is of order $abL$, uniformly over the leg ratio. Keep the broken-route shutters on time. If the direct shutter fractions can each move by at most $\delta$, each row changes by at most $d\delta$, giving an operator-norm perturbation of at most $2d\delta$. Full rank therefore survives for $\delta<c\,ab$ with a sufficiently small constant $c>0$. Conversely, for one choice of axis there is a monotone direct-route clock with drift at most $C ab$ that gives identical readings along the entire trajectory. The worst-case tolerance for small arcs is thus of order $ab$, with constants allowed to depend on the four shutter times.

### How close can retiming bring the two spherical routes? {#ou-clock-full-right-arc-error}

On the unit sphere put the corner at $O=(0,0,1)$ and the endpoints at $P=(0,\sin a,\cos a)$ and $Q=(\sin b,0,\cos b)$, with $0<a,b<\pi/2$. Compare the direct minor arc $PQ$ with the broken route along the minor arcs $PO,OQ$. `ARGUED` Among continuous time matchings that preserve order and endpoints, the least maximum spherical separation (the Fréchet distance) equals the Hausdorff distance between the two path images. Both are the altitude $h=\arctan((\cot^2 a+\cot^2 b)^{-1/2})$. Every matching must pair the corner with a point on the direct arc, giving the lower bound $h$. Let the direct traveler reach the perpendicular foot $F$ when the other passes $O$. Use constant speeds on each of the two matched pairs of arcs. Their separation increases toward the corner and decreases after it, with maximum exactly $h$.

If the speed must be constant along each entire route, put $d=\arccos(\cos a\cos b)$ and $s_F=\arccos(\cos a/\cos h)$. At corner time the direct traveler is $s_0=ad/(a+b)$ from $P$. The full-path maximum distance is then $\arccos(\cos h\cos(s_0-s_F))$. It equals $h$ precisely when $a=b$. [Full-path extrema under both clocks and the scalar viewing cone](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7299530418)

For equal legs $a=b=\epsilon$, keep each speed constant and record the positions along one fixed unit axis at uniform normalized time. Put $G=\int_0^1 D(t)D(t)^{\mathsf T}\,dt$, with $D$ the direct position minus the broken-route position. The square roots of the three eigenvalues of $G$ are the principal RMS discrepancies. In descending order they are asymptotic to $\epsilon/\sqrt6$, $\epsilon^2/(16\sqrt5)$ and $\epsilon^3/(6\sqrt{105})$ as $\epsilon\to0$. Interchanging the two halves of the run swaps the $x$ and $y$ coordinates, so the chord direction $(1,-1,0)/\sqrt2$ is an exact eigenvector. For sufficiently small positive $\epsilon$ it gives the least RMS discrepancy. A free change of clock along this same axis matches the two scalar records exactly. [Gram matrix, principal directions and error coefficients](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7299545641)

`MODEL / ARGUED` Can a free clock hide the turn if an orthographic screen keeps both coordinates on the same clock? For fixed legs $0<a,b<\pi/2$, every screen leaves a positive Hausdorff distance between the two images. The spherical preimage of the projected direct arc lies in its great circle and the reflection of that circle in the screen plane. The two open legs belong to distinct great circles, each different from the direct circle, so the reflected circle cannot contain both legs. Continuity in the screen orientation gives a positive minimum over all screens.

Set $a=A\lambda\epsilon$, $b=B\lambda\epsilon$ with fixed $A,B>0$ and $0<r\le\lambda\le1$. Use one screen for the entire scale interval and allow a separate continuous, order- and endpoint-preserving alignment at each scale. In Euclidean screen distance the minimum, over screens, of the worst-scale Fréchet distance is $H_*^2\epsilon^2(1-\beta)^2/2+o(\epsilon^2)$, where $H_*=AB/\sqrt{A^2+B^2}$. Here $\beta=1/2$ for $r\le1/2$ and $\beta=1+r-\sqrt{2r}$ otherwise. Aim the viewing direction along the horizontal chord normal $(A,B)/\sqrt{A^2+B^2}$ and tilt it downward through $\beta H_*\epsilon$. Matching the horizontal screen coordinate leaves a normalized vertical discrepancy $[(\lambda-\beta)^2-(y-\beta)^2]/2$ with $0\le y\le\lambda$. Balancing the positive error on a leg at the largest scale against the negative corner error gives the coefficient above. Using the critical-line result [@thm-ou-ch03-imported-rh], scale both legs by $\kappa\gamma/(\gamma^2+1/4)$ with $\kappa>0$. The zero count makes the available normalized scales dense in the limit on $[1/2,1]$ for $T\le\gamma<2T$. The optimal common screen then gives $H_*^2\kappa^2/(8T^2)+o(T^{-2})$. [Optimal orientation, lower bound over all clock alignments, and spherical calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7300490214)

`MODEL / ARGUED` If all heights in an octave must share one clock alignment, how quickly must the clock change speed? Take legs of lengths $r\lambda\epsilon,\lambda\epsilon$, with $r\ge1$ and $1/2\le\lambda\le1$. Traverse the broken route at constant speed in total arclength. The normalized direct time $w:[0,1]\to[0,1]$ is increasing and onto, with velocity $w'$ Lipschitz of constant at most $L$. For a fixed unequal leg ratio $r>1$, the free-clock second-order coefficient above is attainable precisely when $\epsilon L\to\infty$. If $\epsilon L\to0$, the optimal coefficient equals the uniform-clock coefficient. When $\epsilon L$ tends to a finite positive limit, the discrepancy remains quadratic with a coefficient strictly above the free-clock value. Equal legs admit the free-clock value at uniform speed. With $\epsilon=\kappa/T$, the transition is on the scale $L$ of order $T$.

The threshold comes from the difference in speed across the corner. In the tangent plane the exact matching clock has a speed jump of magnitude $J$. Its centered second difference at spacing $s$ has magnitude $Js$, while the acceleration bound allows at most $Ls^2$. Let $t_0=r/(r+1)$ be the corner time. For $0<s\le\min(t_0,1-t_0)$, the maximum time error at the three samples is at least $(Js-Ls^2)/4$. If $L>0$ and $J/(2L)\le\min(t_0,1-t_0)$, choosing $s=J/(2L)$ gives $J^2/(16L)$. For bounded $L$ one can use a sufficiently small fixed spacing within that interval. For fixed positive slopes and large $L$, a linear speed ramp with its positive and negative time errors centered attains the optimized bound to leading order. Since the horizontal screen span is of order $\epsilon$, the competition is between a screen error of order $\epsilon/L$ and the quadratic geometric discrepancy. For instance, at $r=2$ the free-clock coefficient is $1/10$ and the two flat matching speeds at the optimal azimuth are $6/5$ and $3/5$. [Variational formula for bounded acceleration and spherical examples](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7301131078)

### An explicit amplitude bound for every step count {#ou-closed-error-explicit-polygon-radius}

`ARGUED` Let $m\ge3$, $\sum_jz_j=0$, and $E=\sum_j|z_j|^2>0$. If $0<|\epsilon|\sqrt{mE}\le2^{-21}$, a regular planar $m$-gon of error edges maximizes the principal angle of $\exp(\epsilon[z_m]_\times)\cdots\exp(\epsilon[z_1]_\times)$. Every maximizing sequence is a common rotation of that polygon. This is a sufficient amplitude bound.

Normalize $E=1$ and set $t=\epsilon\sqrt m$. The complex cross-product operator satisfies $\|[z]_\times\|_{\rm op}=|z|$, so the sum of the factor exponent norms is at most $h=|t|\|z\|_2$. Cancellation gives $\|P_t-I\|\le e^h-1-h$. For $|t|\le1/8$ and $\|z\|_2\le2$, the logarithm series gives $\|\log P_t\|\le h^2$. Let $F_t$ be the square of the axis vector of $\log P_t/t^2$, extended holomorphically using the complex bilinear inner product. Then $|F_t|\le16$ on this domain. For $G_t=F_t-F_0$, Cauchy estimates in $t$ and in one or two edge directions of radius $1/2$ give $\|DG_t\|\le512|t|$ and $\|D^2G_t\|\le1024|t|$ on $\|z\|_2\le1$, for $|t|\le1/16$.

The limit is $F_0=|B|^2/m^2$, where $B$ is the vector area of the closed polygon. Project onto the area plane and write $E_1$ for its first positive Fourier mode's edge energy. The normalized area-to-energy coefficient is $C_m=\cot(\pi/m)/(4m)>1/24$. The other planar modes and the perpendicular energy each lose at least $1/32$, from the Fourier coefficient gap $1/[4m\sin(2\pi/m)]\ge1/(8\pi)$. The normalized first mode is a regular polygon at squared edge distance at most $2(1-E_1)$. Taking a nearest regular polygon $r$ and $D=\|z-r\|_2$ gives

$$
F_0(r)-F_0(z)\ge D^2/1536.
$$

A cyclic shift followed by the inverse plane rotation fixes $r$. The fixed tangent vectors change only its phase, so rotational invariance makes $r$ stationary on the sphere for both $F_t$ and $F_0$. Thus $DG_t(r)$ is radial. On the straight segment from $r$ to $z$, use $\langle r,z-r\rangle=-D^2/2$ and the derivative bounds to get $|G_t(z)-G_t(r)|\le768|t|D^2$. For $|t|\le2^{-21}$ this is strictly smaller than the area deficit whenever $D>0$. [Explicit constants and independent review](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7299417376)

## Clock comparisons on closed routes

`CERT` Can the words that stand still on one side test equal timing for a direct step and two orthogonal steps? Return to the exact preparation $q$ and the critical frame above. From any of the $17$ reachable reference states take two consecutive positive-overlap native steps $x\to y\to z$ of nonzero length, requiring the implemented state to stay at $q$. Let $h=x\cdot y,\ k=y\cdot z,\ g=x\cdot z$. At $y$ the unit tangents toward $x$ and $z$ make an angle $\phi$ satisfying

$$
\cos^2\phi=\frac{(g-hk)^2}{(1-h^2)(1-k^2)}\ge\frac1{55}.
$$

Every nondegenerate reference junction in this finite graph thus lies at least $\arcsin(1/\sqrt{55})$ from a right angle. Equal logarithmic time for the two steps and the direct path timed by endpoint overlap would require $g=hk>0$. The lower bound excludes that equality here.

For a replay try each ordered pair of the four fixing addresses from each of the $17$ states and retain $0<h,k<1$. This yields $188$ address-labeled two-step instances. Evaluating the squared ratio above in rational arithmetic gives minimum $1/55$. For example, reach $x$ by first executing $154$ from $q$, then take $154,1$ as the measured steps. These give $h=5/6,\ k=2/3,\ g=1/2$ and attain the bound. If all three reported overlaps have absolute error strictly below $1/54$, clip them to $[-1,1]$. The reported $g-hk$ then has the correct sign. Across these $188$ instances the least $|g-hk|$ is $1/18$, while the combined error in the product and the endpoint overlap is at most three times the individual error bound.

`ARGUED` How much calibration error permits a switch between opposite components to cost zero clock time? Let $D_{\rm crit}$ be the infimum of the root mean square of the $16$ return chords over common bilateral calibrations that allow two opposite-component gates to fix the same signed spinor. Put $t=1-2\sqrt2/3$, $P(Z)=3Z-13Z^2/6$, and $a(x)=1-9[1-(1-t(1-x))^2]/8$. Then

$$
0.56106<\sqrt{P(2t)}\le D_{\rm crit}\le\sqrt{2-a(0)^2-a(2/3)^2}<0.56351 .
$$

Consequently a root mean square error bound of $1/2$ guarantees a uniform positive time floor for adjacent opposite-component gates when the clock follows the implemented path. The minimum inside the bracket remains open.

On either side set $z=1-\cos\beta$ and $x=(n\cdot v)^2$, averaging over the four body diagonals. The commutator real part $b$ satisfies $1-b=9[2z(1-x)-z^2(1-x)^2]/8$. The moments $\langle x\rangle=1/3,\ \langle x^2\rangle\le7/27$ give $\langle b\rangle\le1-3z/2+2z^2/3$ and $\langle(1-b)^2\rangle\le3z^2$. For a true reading $D<0.57$, the preceding single-side angle inversion gives $z_L,z_R<1/8$. Expand $D^2=2(1-\langle b_Lb_R\rangle)$, apply Cauchy's inequality to the product of the two deficits, and use $z_Lz_R\le Z^2/4$. This yields $D^2\ge P(Z)$ with $Z=z_L+z_R$. This polynomial increases on $[0,1/4]$. A common fixed spinor requires $\beta_L+\beta_R\ge\Delta$, so concavity of cosine gives $Z\ge2t$.

For the upper bound take gates $30030,78$. On both sides of the negative component rotate about $(-1,1,0)/\sqrt2$ through $\Delta/2$. The original left imaginary axis vector $(1,1,-1)$ of gate $78$ becomes $(1,1,-2)/\sqrt2$, and the right vector is its negative. Both are perpendicular to $(1,1,1)$, so conjugation by the pure spinor $(i+j+k)/\sqrt3$ carries the right axis to the left and fixes the axis of gate $30030$. Both gates therefore fix this spinor. Half of the four calibration diagonals have $x=0$ and half have $x=2/3$. The identical rotations make the left and right real parts agree term by term, giving the root mean square in the upper bound.

`CERT` Can a native single gate and a nondegenerate exact right turn both stand still under a different calibration? Take the unit spinor $r=(i+j)/\sqrt2$ and the unit input $p$ of the earlier integer right turn, with homogeneous coordinates $(-109,25,63,-13)$. Put $q=rp$. Conjugation $v\mapsto rv\bar r$ interchanges the first two imaginary coordinates and negates the third. Apply this conjugation to the left factor of each original gate, retaining its right factor. The gates $30030,14,910$ become the negative-component native addresses $6006,105,273$, respectively. Left multiplication by $r$ intertwines the original and new actions isometrically. Thus $6006$ followed by $105$ and the single gate $273$ act identically on every signed input.

Starting at $q$, the two successive reference overlaps and the direct overlap of the new gates are

$$
h=54/73,\qquad k=50/57,\qquad g=900/1387=hk.
$$

The broken route has an exact right angle at its junction, and each route takes time $K\log(1387/900)$. Now conjugate every negative-component left factor by the same $u=q\bar r$. For these three gates, if $B$ is the right factor then the reference left factor is $rB\bar r$, making the implemented left factor $qB\bar q$. Each implemented gate fixes $q$, so each route takes zero time. Both calibrations satisfy equality of the one-step and two-step endpoints and equality of their times. The AXIOM-Ω comparison of the terminal spinor with an independently prepared initial state, $(1+g)/2$ in the reference calibration, reads $2287/2774$ there and $1$ in the implemented calibration. This absolute reading detects the shared calibration change missed by the relative route comparison.

`ARGUED` Which preparations can stand still for this pair of gates under one fixed calibration? Let unit spinors $u,v$ conjugate the negative-component left and right factors respectively. The two distinct gates above both fix the input $q$ exactly when

$$
q=\pm u r\bar v .
$$

Indeed, $\bar v\bar q u r$ must commute with both right trigram factors. Their imaginary axes are nonparallel, so quaternion commutation forces this unit spinor to be real. Substitution gives the converse. Thus one fixed calibration allows only this antipodal pair of stationary preparations. Repeating the experiment on a second independently prepared real ray distinct from the first tests the common-stationarity assumption.

Let $\beta(w)=2\arccos|\Re w|$ be the principal spatial angle of a unit spinor. The minimum total angle $\beta(u)+\beta(v)$ needed to make a specified $q$ stationary is exactly $\beta(q\bar r)$, and the minimum of $\max(\beta(u),\beta(v))$ is half that value. The spatial rotation of $q\bar r$ factors as the rotation of $u$ times that of $r\bar v\bar r$. The triangle inequality for rotation distance gives the lower bound. Splitting a shortest axis-angle rotation into two halves about its axis and assigning them to $u$ and $r\bar v\bar r$ attains equality.

Let $a$ be the common leg angle in the [real equal-leg right-turn family](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-octant-orthogonal-routes), and set $s=\cos a$. Here $q=rp_s$ and $\Re p_s=\sqrt{s(1+s)/2}$, so

$$
\beta(q\bar r)=2\arccos\sqrt{s(1+s)/2}\sim\sqrt3\,a .
$$

At every positive scale a calibration makes the implemented time vanish for both routes, and the minimum total angle of that calibration tends to zero with the arcs. The reference logarithmic clock reads $-2K\log s\sim Ka^2$ on both routes. Requiring common calibration across scales makes the stationary-input criterion directly testable with distinct preparations.

### Two displacements measured on a common Hopf axis {#ou-native-gate-common-hopf-axis}

`ARGUED` Can a change of viewing angle completely hide motion along the reference right turn? On independent repetitions of the same preparation observe the junction $y$ and endpoint $z$ separately. Fix one unit imaginary quaternion $n$ as the common Hopf axis of the two readings and measure the Euclidean chord from $P_n(x)=xn\bar x$ to the initial reading $P_n(q)$. Put $h=q\cdot y,\ k=y\cdot z,\ g=q\cdot z=hk$, with $0<h,k<1$. Write $v=\operatorname{Im}(\bar q y),\ w=\operatorname{Im}(\bar q z)$. Even the common axis that best hides motion gives the following exact value for the larger of the two chords:

$$
\min_{|n|=1}\max_{x\in\{y,z\}}\|P_n(x)-P_n(q)\|
=\frac{2|v\times w|}{|v+w|}
=\frac{2\sqrt{(1-h^2)(1-k^2)}}{\sqrt{(1-h^2)(1+2k)+1-g^2}} .
$$

Both chords vanish in the stationary implementation above. If the viewing axis can be chosen afresh each time, axes along $v,w$ hide the respective displacements individually.

The chords are $2|v\times n|,2|w\times n|$. Here $v\cdot w=k-hg=k(1-h^2)>0$ and the squared cross product is $(1-h^2)(1-k^2)$. Projecting the axis into the plane of $v,w$ and normalizing increases the absolute axial projections, so it suffices to consider unoriented lines in that plane. The two vectors enclose an acute angle. For an axis to approach both lines within a given chord error, the two allowed angular widths must together cover the shorter intervening angle. At the minimum error the two widths just meet, at $n=(v+w)/|v+w|$, where the two cross products have equal length. For the integer example the squared minimum is $33782/147747$. For equal real leg angles $a$ and $s=\cos a$ the minimum is $2\sqrt{(1-s^2)/(2+2s+s^2)}\sim2a/\sqrt5$. Alongside angular resolution, the position of a measurement error relative to transport and normalization also matters.

`MODEL / ARGUED` Return to the round-sphere octant with routes $e_1\to e_3$ and $e_1\to e_2\to e_3$, and prepare the same unit tangent $e_2$ on both. Their transported vectors are $e_2,-e_1$. Measure the direct reading minus the broken one along the registered unit axis $p=(e_1+e_2)/\sqrt2$. For preparations with a radial component, use [the ambient rotations of the octant](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-octant-orthogonal-routes). Each sends the initial normal $e_1$ to the final normal $e_3$ and acts by parallel transport on tangent vectors. The direct rotation thus sends the ordered basis $(e_1,e_2,e_3)$ to $(e_3,e_2,-e_1)$, and the broken rotation sends it to $(e_3,-e_1,-e_2)$. Allow a common vector offset of Euclidean norm at most $\sqrt2/8$ and normalize after adding it. If the offset is applied before transport, the exact contrast interval is $[\sqrt{31}/4,\sqrt2]$. If applied in laboratory coordinates after transport, each transported vector is normalized separately and the exact interval becomes $[8/\sqrt{41},8/5]$. The endpoints of the latter interval are attained at offsets $\pm(e_2-e_1)/8$. Its maximum exceeds the nominal contrast by more than the permitted raw offset norm.

Along the common endpoint axis $e_3$, every shared pre-transport offset gives zero contrast. With the post-transport offset $(e_1+e_2+e_3)/16$, the contrast becomes $1/\sqrt{291}-1/\sqrt{227}$. The location of the offset therefore changes which scalar readings preserve endpoint equivalence. [Sharp finite error bounds and independent computation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7292853528)

`MODEL / ARGUED` Use [@thm-ou-ch03-imported-rh] to prepare $x_\gamma=e_1\cos(t\gamma)+e_2\sin(t\gamma)$. For $h=\log(65/64)$, assign each signed ordinate with multiplicity the positive normalized weight $G(\gamma)/Z$, where $G(u)=2(\cosh h-\cos(hu))/(1+u^2)$ and $Z=\sum_\gamma G(\gamma)$. At the same analyzer $p$, the mean contrast vanishes under every fixed shared pre-transport offset orthogonal to $e_2$ of norm less than one. Its slope at zero offset in the $e_2$ direction is $(1+H(2t)/Z)/\sqrt2$, where $H(s)=\sum_\gamma G(\gamma)\cos(s\gamma)$. The explicit formula for the compact window $\sinh(h-|v|)$ on $|v|\le h$ yields $H(\log3)<-9/1280$ and $H(\log6)>0$. Thus preparation scales $(\log3)/2$ and $(\log6)/2$ have slopes on opposite sides of $1/\sqrt2$, while the nominal population mean contrast vanishes at both scales. The offset is shared across the signed spectral draws, and interpreting the preparation scale as elapsed physical time requires a separate calibration. [Prime smoothing and slope calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7292853528)

`MODEL` For the integer right-turn preparation, can a zero-spectrum detector register motion without knowing the direction of the Hopf axis? Fix one common axis before each record, choose the junction or endpoint with equal probability, and obtain its projected chord $d$. The choice is independent of the axis and spectral draw. Assume an ideal detector with conditional click probability $[1-\cos(b\Gamma d)]/2$ for a signed ordinate $\Gamma$, with calibrated gain $b=0.22226$. Either vertex of the stationary implementation gives $d=0$. On the reference route, the lower bound for the larger of the two Hopf chords projected along a common viewing axis puts at least one vertex in the range

$$
\sqrt{33782/147747}\ \le d\le 2\sqrt{1-(900/1387)^2}.
$$

The upper bound follows from $2|w|$ since the terminal displacement has the larger imaginary norm of the two.

`CERT` The critical-line theorem [@thm-ou-ch03-imported-rh] fixes the real parts of the zeros. In the same centered Poisson preparation of width $1/2$, the first zero pair has mass exceeding $0.216$. Enclose its positive ordinate in $14.134725142\pm0.000000003$. Throughout the chord interval, $1-\cos(b|\Gamma|d)>0.93$. The phase interval contains $\pi$ and lies in $(0,2\pi)$, so only its two endpoints need to be checked. The remaining zeros and the other vertex all contribute nonnegative click probabilities. Hence the reference click probability per record is at least $0.216\times0.93/4>0.05$, uniformly in the fixed axis. Over $90$ independent records the reference probability of missing every click is below $0.01$. The ideal stationary route always gives zero clicks. The gain, phase coupling to a measured chord, and zero detector background are observation assumptions.

`MODEL` If the signed endpoints agree exactly in both calibrations, can the zero-spectrum clock distinguish their elapsed times? Return to the experiment with $17$ reachable reference states. Prepare $q=(3-i-j-k)/\sqrt{12}$, use the unit lift $u=(4-j+k)/\sqrt{18}$ for the negative component's left frame, and retain the reference right frame. In each block choose one of the following four-step programs with equal probabilities: $(30030,30030,30030,30030)$, $(195,154,30030,30030)$, or $(195,1,30030,154)$. Every block returns to $q$ in both calibrations with positive overlap at every step. Its implemented time is zero. In the reference calibration the three times in units of $K$ are $0,A,A+B$, where

$$
A=2\log(6/5),\qquad B=2\log(3/2).
$$

The nontrivial overlaps in the last two programs are $5/6,5/6$ and $5/6,2/3,2/3,5/6$, respectively. Set the phase gain in these time units and couple the difference of the accumulated reference and implemented times to the spectral readout.

Draw one signed ordinate $\Gamma$ per preparation from the full centered Poisson spectrum of width $1/2$. Share it across all $n$ blocks within the preparation. The block choices are independent of each other and of the ordinate. Conditional on $\Gamma=\gamma$ the mean phase factor is $m(\gamma)^n$, where

$$
m(\gamma)=[1+e^{i\gamma A}+e^{i\gamma(A+B)}]/3 .
$$

`ARGUED` Every nonzero real $\gamma$ satisfies $|m(\gamma)|<1$. Otherwise both $\gamma A$ and $\gamma B$ would be integer multiples of $2\pi$. This requires rational $A/B$, yet $(6/5)^u=(3/2)^v$ is impossible for positive integers $u,v$ since the prime factor $5$ appears only on the left. Dominated convergence gives $\mathbb E[m(\Gamma)^n]\to0$. Coupling only the implemented zero time to the same phase gives a reading of $1$ throughout. The chosen clocks therefore have distinguishable spectral responses even on paths with identical endpoints.

`CERT` Already at $n=100$ one has $|\mathbb E[m(\Gamma)^{100}]|<0.0081$. To reproduce the bound, enclose each of the first $100000$ positive tabulated ordinates $g$ in $g\pm0.000000003$ and use the lower conjugate-pair mass $w_g=[0.023096(1/4+(g+0.000000003)^2)]^{-1}$. Apply interval cosines to $|m(\gamma)|^2=[3+2\cos(\gamma A)+2\cos(\gamma B)+2\cos(\gamma(A+B))]/9$, and let $U_g$ be its upper bound capped at $1$. Then $1-\sum_g w_g(1-U_g^{50})<0.0081$, assigning modulus $1$ to all unallocated mass. This bounds the expectation in the ideal preparation. [Tabulated heights and accuracy](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

`CERT` How much delay drift can the closed-route experiment tolerate? Suppose the three possible reference delays in each four-gate block differ from their nominal values by at most $0.0001$ in units of $K$. Calibrations may vary between blocks. Conditional on the ordinate and the preassigned calibrations, the program choices remain uniform and independent. The calibrations do not adapt to the realized program history. Since $|e^{ix}-e^{iy}|\le |x-y|$, the conditional mean in block $j$ satisfies

$$
|m_j(\gamma)|\le \min(1,|m(\gamma)|+0.0001|\gamma|).
$$

Taking the product over $100$ blocks and averaging over the ordinate bounds the modulus of the reference phase factor below $0.030$. The first $10000$ ordinate pairs in the preceding table suffice. With the same lower masses and $U_g$, replace $U_g^{50}$ by $\min(1,\sqrt{U_g}+0.0001(g+0.000000003))^{100}$ and assign modulus $1$ to all unallocated mass. The delay error here includes the gain conversion from logarithmic clock units.

`MODEL` Feed the phase $\varphi$ of each preparation to a binary detector with click probability $[1-v\cos\varphi]/2$. Its contrast obeys $0.9\le v\le1$ and is independent of the ordinate and word within the preparation. Suppose the zero-input channel delivers exactly zero phase. Its click probability is at most $0.05$. Under the stated drift the reference-delay channel clicks with probability at least $(1-0.030)/2>0.45$. Take $40$ independent preparations and select the reference channel on at least $8$ clicks. Binomial tails at the worst-case probabilities $0.05$ and $0.45$ give a false reference probability below $0.00072$ and a false zero-input probability below $0.00025$. Each preparation supplies just one bit. These error rates depend on the contrast and independence assumptions.

`CERT` How many prime phases can equal-length instruction words resolve independently at the critical preparation? Enumerating all positive-overlap edges from the preceding $17$ reference states with the four implemented fixing gates gives possible overlaps $1,5/6,2/3,1/2$. Hence every admissible reference time divided by $K$ is an integer linear combination of $\log2,\log3,\log5$. The following four closed reference programs each use seven native gates. The table lists the required instructions, padded after return to $q$ by address $1$ to the common length. Every implemented gate fixes $q$.

| Program | Addresses in execution order | $\exp(T/K)$ |
| --- | --- | --- |
| $W_0$ | $154,154,154$ | $216/125$ |
| $W_1$ | $154,1,1,1,195$ | $243/50$ |
| $W_2$ | $154,1,154,195,30030,195$ | $324/25$ |
| $W_3$ | $154,1,154,154,154,30030,195$ | $648/25$ |

Relative to $W_0$, the prime-exponent differences of the last three rows are $(-4,2,1),(-1,1,1),(0,1,1)$ in the column order $2,3,5$. The integer matrix has determinant of magnitude $1$. Thus the additive group generated by equal-instruction-count closed time differences is precisely $\mathbb Z\log2+\mathbb Z\log3+\mathbb Z\log5$, where the group permits differences and integer combinations of recorded times.

`MODEL` Suppose all four unit phases use the same ordinate $\gamma$, common phase gain and common unknown additive phase offset, with both cosine and sine available. For $j=1,2,3$ let $P_j$ be the oriented phase ratio of $W_j$ to $W_0$. In phase units normalized by $K$,

$$
e^{i\gamma\log2}=P_3/P_2,\qquad
e^{i\gamma\log3}=P_1P_2^{-4}P_3^3,\qquad
e^{i\gamma\log5}=P_1^{-1}P_2^4P_3^{-2}.
$$

The common offset cancels in each ratio. If each input ratio has angular error at most $\epsilon$, the three output circle distances are bounded by $2\epsilon,8\epsilon,7\epsilon$, respectively, from the sum of absolute exponents in each formula. The same calculation applies preparation by preparation to a shared Riemann zero ordinate. Averaging separately over different ordinates changes the readout model.

`CERT` Why use seven gates? At the fixed input and critical calibration above, require zero implemented time, positive reference overlap at each step and return to the same signed reference input. Seven steps are the shortest common length that generates all three prime exponents. Let $n$ be the nonnegative integer instruction count. At $n=1,2,3,4,5,6,7$ the respective numbers of distinct closed exponent vectors are $1,2,3,5,8,13,21$. At $n=6$ every vector $(v_2,v_3,v_5)$ has even $v_2+v_3$, and their generated sublattice has index exactly $2$. If the three unit prime phases are independent unknowns, multiplying the first two by $-1$ simultaneously preserves the phase of every path. This ambiguity applies to free prime phases. Restriction to a known set of ordinates adds a separate input.

To reproduce the counts, start from $(q,(0,0,0))$. At each stored pair $(x,v)$ try the four implemented fixing addresses. If the reference gate takes $x$ to $y$ with $h=x\cdot y>0$, add $(y,v+e_h)$ to the next layer and remove duplicates. For $h=1,5/6,2/3,1/2$, respectively, the increments $e_h$ are $(0,0,0),(1,1,-1),(-1,1,0),(1,0,0)$. In each layer retain the exponent rows with $y=q$ and take the greatest common divisor of the absolute three-row determinants. All determinants vanish through the fifth layer. The sixth and seventh layers give greatest common divisors $2,1$, respectively. At full rank this is the index of the generated sublattice, as also follows by integer row and column reduction. Address $1$ gives the zero vector at any length, so differences at the same length generate the same lattice. The four seven-step programs above realize an explicit inverse at the minimum length.

`CERT` If each word directly reports a unit phase with a common offset, which words minimize angular error amplification? Keep seven gates and four phase readings, each with circle distance error at most $\epsilon$. In order, the four complete words below give readings $Q_0,Q_1,Q_2,Q_3$.

$$
\begin{aligned}
&(1,1,1,1,154,154,154),\\
&(1,154,1,154,195,30030,195),\\
&(154,1,1,154,195,1,195),\\
&(154,1,154,154,154,30030,195).
\end{aligned}
$$

Their exponent vectors are $(3,3,-3),(2,4,-2),(1,5,-2),(3,4,-2)$. The phases for primes $2,3,5$ are respectively $Q_3/Q_1,\ Q_2Q_3/Q_1^2,\ Q_1^2/(Q_0Q_2)$. The exponents in each expression sum to zero, canceling the shared offset. The three circle distances are bounded respectively by $2\epsilon,4\epsilon,4\epsilon$.

The worst local amplification factor $4$ is the smallest possible under these constraints. For a replay enumerate all $5985$ four-element subsets of the $21$ closed exponent vectors above. Subtract the first selected row from the others. Retain the subsets whose difference determinant has magnitude $1$, exactly those allowing globally unique recovery for arbitrary independent unit phases and a common offset. For each row $r$ of the integer inverse the exponents on the four raw readings are $(-\sum r_j,r)$. Take the sum of their absolute values, then the maximum over the three rows. Four subsets attain the minimum $4$. For sufficiently small independent angular errors the signs of a worst row realize this local amplification.

### Endpoint tangents and frame transport on routes with identical clock readings {#ou-transverse-route-transport}

On the unit rotor sphere $S^3\subset\mathbb R^4$, let the leg lengths be $0<a_i<\pi/2$ and put $s_i=\cos a_i$. Assume that on every contiguous subpath the endpoint inner product equals the product of the leg cosines. First compare endpoint tangents on routes of equal length. Then compare a three-leg route with its first two legs merged to compute the rotation of a full frame.

Under the same cosine product rule, routes with one and two right turns can share endpoints, length, and clock readings. Take $0<b<\pi/4$ and set $x=2\arctan(\sin 2b)$ and $a=x/2+b$. Use leg angles $(a,a)$ and $(x,b,b)$. Both angular lengths are $x+2b$. The identity $1-\cos x=\sin x\sin 2b$ gives $\cos^2a=\cos x\cos^2 b$, so the endpoint inner products agree as well. Rotate the routes into the same pair of endpoints. In the [static product spacetime](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-isotropic-speed-transport), let them travel at a common constant speed with changes of direction allowed at the joins. They then arrive together and accumulate the same proper time.

Take the outgoing unit tangent $v$ at the start and the forward unit tangent $w$ on arrival. Project both onto the orthogonal complement of the plane spanned by the endpoints. Its orientation comes from the starting point $q_0$ and the direct unit tangent $n$ toward the endpoint. Read the signed area $D=\det(q_0,n,v,w)$. For endpoint angle $d$, substitute $n=(q_m-\cos d\,q_0)/\sin d$ and expand $v,w$ along their first and last legs to obtain

$$
D=-\frac{\det(q_0,q_m,q_1,q_{m-1})}{\sin d\,\sin a_1\,\sin a_m}.
$$

For two legs, both inner entries of the determinant refer to the same corner and $D=0$. For three legs, the successive orthogonal residuals give the numerator magnitude $\sin a_1\sin a_2\sin a_3$. Thus $|D|=\sin a_2/\sin d$ recovers the middle leg. A common orientation-preserving rotation preserves $D$, and a common reflection changes its sign. The experiment measures one tangent at each endpoint and reports a single scalar. For $\cos b=24/25$ and $\sin b=7/25$, the three-leg reading has $|D|\approx0.32514$. Absolute reporting errors below $|D|/2$ on both routes guarantee separation. At that threshold the midpoint is a possible report for either route.

For the frame measurement the original vertices are $q_0,q_1,q_2,q_3$ and the merged route follows $q_0,q_2,q_3$. Put $t=\arccos(s_1s_2)$ and $d=\arccos(s_1s_2s_3)$.

`ARGUED` To recover directional information lost by the endpoint and total clock, start both routes with the same tangent frame at $q_0$. Along each route with successive vertices $v_0=q_0,\ldots,v_m=q_3$, transport this frame forward along each short arc and return directly along the short arc from $q_3$ to $q_0$. Writing $P_{uv}$ for Levi–Civita parallel transport from $u$ to $v$ along the short arc of the unit sphere, the resulting rotation is $F=P_{v_m v_0}\circ P_{v_{m-1}v_m}\circ\cdots\circ P_{v_0v_1}$. Let $n$ denote the initial unit tangent of $q_0q_3$. Choose orthonormal transverse vectors $e,f$ with $e\times f=n$. Take two readings with the input and analyzer exchanged, and halve their difference.

$$
\chi=\tfrac12(\langle f,Fe\rangle-\langle e,Ff\rangle)
=\frac{\det(q_0,q_1,q_2,q_3)}{2\sin d}.
$$

A single turn rotates in a triangular tangent plane containing $n$, so its $\chi$ vanishes. For the three-leg route, split the rotation into two triangular rotations along $q_0q_2$. A right triangle on the unit sphere with legs $A,B$ has spherical excess $H$ with $\tan(H/2)=\sin A\sin B/[(1+\cos A)(1+\cos B)]$. At $q_0$, choose a positive frame $(E_1,E_2,E_3)$ with $E_1$ pointing toward $q_2$ and with the $E_2$ component of $q_1$ negative. Set $\sigma=\operatorname{sgn}\det(q_0,q_1,q_2,q_3)$. The two rotations act successively about $E_3$ and $-\sigma E_2$, with excesses from legs $(a_1,a_2)$ and $(t,a_3)$. Multiply the vector part of their rotor product by twice its scalar part and project onto $n=(s_3\sin t\,E_1+\sigma\sin a_3\,E_3)/\sin d$. This gives $\chi=\sigma\sin a_1\sin a_2\sin a_3/(2\sin d)$. The product of the three perpendicular residual lengths is the absolute determinant.

With fixed ordered leg lengths, the sign of $\chi$ distinguishes the two mirror classes under common orientation-preserving isometries. Allowing a common reflection merges these classes, while $|\chi|$ still distinguishes the two turn counts. For a fixed endpoint reference direction, $F\mapsto\chi$ has gain exactly one in operator norm, and recovering the determinant has gain $2\sin d$. If each route's scalar reading has error at most $\eta$, the two error intervals are disjoint exactly when $2\eta<|\chi|$. For equal legs of length $a$ shrinking to zero, the gap is $a^2/(2\sqrt3)+o(a^2)$. For instance, if each leg has cosine $3/5$, choosing positive orientation for the three successive perpendicular residuals gives $\sin d\,\chi=32/125$. A single turn gives zero.

[Endpoint tangent calculation](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7299256624) · [Frame transport calculation](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7299254770)

### Registering continuous attitudes on the two equal-length arcs {#ou-continuous-gate-tag-registration}

The [common arclength parameter for the fiber clocks](appendix-a-hopf-fiber-clocks.md#ou-fiber-clock-finite-slew) lets the observer compare full attitudes throughout each route.

How closely can the two records agree if both routes use the standard horizontal lift and the observer reads an ordered pair of oriented orthogonal axes? **MODEL.** Start the outer semicircle and the S-arc at the same fiber phase and advance them by the same planar arclength. Use one fixed bilateral gate for both movies in a trial. A gate tag selects a fixed relative laboratory frame. Let $R_K$ be the smallest error per attitude report that allows the two interpretations to give the same continuous record at every address and every time. Measure error by the principal rotation angle in $SO(3)$ and allow $K$ tag values.

**ARGUED.** The continuous relative lift $T=q_S\bar q_O$ runs from $1$ to $k$. The left trigram $a$ sends the whole curve to $aT\bar a$, and the right trigram cancels. With a common frame for all gates, $R_1=90^\circ$. The tracks start together and some oriented endpoints are negatives of each other, so any registration is orthogonal to a true relative lift at some gate and time. Labeling the four possible directions of $ak\bar a$ permits a separate registration for each direction and gives $R_4=45^\circ$. [Continuous lifts and the frame midway between the endpoints](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7297675087)

The intermediate radii satisfy $56.8629^\circ<R_2<56.8631^\circ$ and $55.8432^\circ<R_3<55.8434^\circ$. A unit registration $L$ shared by a group of gates can attain a radius $R<90^\circ$ only if $L\cdot(aT\bar a)\ge\cos R$ along every lift in the group. A convex combination of sampled lifts with norm below $\cos R$ therefore excludes that assignment. For the upper bound, choose one frame per group and verify the overlap along both segments of the horizontal lift. The midpoint of the two registered attitudes then gives a common report at every time. The third tag value lowers the required error per report by at least $1.0195^\circ$. This comparison uses both the gate identity and the temporal order of the attitudes. Recording only the two endpoints discards that order. [Bounds for every tag assignment and a certificate for the entire movie](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7297930200)

**MODEL.** If each route has its own monotone time calibration, how can an observer check progress within the same trial? Let a single progress register drive the attitude and a spectral probe. Draw a positive height $h_j$ with probability $p_j$ from the [actual zero-spectrum clock](appendix-a-transfer-spectrum.md#ou-native-pell-link-reflection). At progress $t\in[0,1]$, read the survival mean $H(t)=\sum_jp_j e^{-h_jt/h_1}$. **ARGUED.** Convexity makes $H(v)-H(v+a)$ smallest at the end of the interval. With an absolute clock error $\epsilon$ per reading, the largest progress mismatch $a$ compatible with a common report therefore solves $H(1-a)-H(1)=2\epsilon$, saturating at one when the error reaches half the full clock range. The outer attitude turns through $\pi$ in $SO(3)$ per unit progress. Aligning the reports again at each S-arc time shows that the minimum attitude error per report can fall by at most $\pi a/2$ from its synchronized value. For $a=1/90$, half the terminal clock difference for the entire zero spectrum is about $0.000995982$. At a normalized clock error of at most $0.00099598$ per reading, the minimum two- and three-tag attitude errors still differ by more than $0.0195^\circ$. This guarantee uses the joint preparation of clock and attitude at the same progress. [Progress inversion, angular speed and the full spectral bound](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7298332809)

The same progress register can drive the [finite-band window at prime two](ch03-s04-s09-zero-readouts-and-prime-smoothing.md). Take $Q=4096$ and clock the trial by the signed reading $R_Q(x)$ of the actual zeros. This reading is strictly increasing on $[-2,2]$. Write $B=R_Q(2)-R_Q(-2)$ and set the window parameter to $x(t)=R_Q^{-1}(R_Q(-2)+Bt)$. With absolute error $\epsilon$ per window reading, a common report allows a progress difference of at most $2\epsilon/B$. To resolve progress to $1/90$, this calibration tolerates $\epsilon=B/180$. Every increasing calibration that covers the entire range must distribute $B$ across ninety equal progress steps. At least one step has a reading increment of at most $B/90$, so a larger error cannot guarantee the required resolution. Summing the $3573$ positive ordinates and their negative partners gives $B\approx0.0042637076513$ and an error bound of about $2.36872647\times10^{-5}$ per raw prime-window reading. [Prime-two contribution, optimal window calibration and finite-spectrum calculation](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7298482544)

The pre-gate position in the same trial can drive the progress register. In the unit chart, orient the outer semicircle and the S-arc from left to right. On the union of the two arcs the common arclength progress at $z\ne0$ is $T(z)=\arccos(-\Re z/|z|)/\pi$, with $T(0)=1/2$. For a progress difference $a\le1/2$, the minimum chord length between true positions on either route is exactly $\sin(\pi a)$. Given a Euclidean position error $\sigma<1/2$, return the midpoint of the range of progress values at all feasible arc points in the error disk. The worst error of this estimate is exactly $\arcsin(2\sigma)/(2\pi)$. Driving the prime-two window by this estimate and allowing error $\epsilon$ in each raw window reading gives a progress mismatch of at most $\arcsin(2\sigma)/\pi+2\epsilon/B$ for a common report. For example, at a position error of $0.01$, each window reading can still tolerate an error of $1.01145\times10^{-5}$ while retaining progress resolution $1/90$. The sensor uses the calibrated pre-gate chart and supplies only the scalar progress to the attitude instrument. [Chord distances on both arcs and the position error budget](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7298589778)

## Rational cubature at one native clock time {#ou-app-exact-native-prefix-cubature}

The prefixes, loop clock and frame distribution come from [equal-clock native prefix calibration](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-s3-native-prefix-calibration). [Two-step mixing](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-s3-native-holonomy-mixing) specifies the rational loop pair $g,h$, their averaging operator $P$, the two-step norm $q$, and the covering exponent $\beta$. The [finite common-frame test](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-s3-native-finite-common-frame) gives the moment conditions for the band-limited space.

`ARGUED` For $L\ge1$, sufficiently dense prefix coverage lets us choose new weights so that native frames of exact word length $n$ integrate $V_{2L}$ exactly. Here $V_{2L}$ is the real space of spin at most $2L$, of dimension $d=d_{2L}=\sum_{\ell=0}^{2L}(2\ell+1)^2$. Start with Euler-angle cubature of bandwidth $2L$, which integrates the square of every readout in this space. Write $X_i,p_i$ for its nodes and positive normalized weights. Replace each node by a reachable frame $X_i'$ at distance at most $r$. The weighted derivative estimate gives

$$
\left(\sum_i p_i|G(X_i')-G(X_i)|^2\right)^{1/2}
\le\kappa\|G\|_2,\qquad
\kappa=e^{r\sqrt{(2L)(2L+1)}}-1 .
$$

Point evaluation has norm $\sqrt{d-1}$ on the mean-zero subspace. Indeed, the sum of the squared values of any orthonormal basis of that subspace is translation invariant, and its Haar average is $d-1$. Take any nonzero mean-zero readout $G\in V_{2L}$. If all $G(X_i')\ge0$, then $G(X_i')^2\le \sqrt{d-1}\|G\|_2G(X_i')$. The weighted root mean square at the original nodes is $\|G\|_2$ and their weighted mean is zero. The perturbation bound therefore gives

$$
\frac{(1-\kappa)^2}{\sqrt{d-1}}\|G\|_2
\le \sum_i p_iG(X_i')
\le\kappa\|G\|_2 .
$$

For $\kappa\le1/(4\sqrt{d-1})$, we have $\kappa\le1/4$ and $(1-\kappa)^2\ge9/16>1/4$, so the bounds contradict each other. Applying the same argument to $-G$ shows that every nonzero mean-zero readout takes both signs at the moved nodes.

Choose a basis of monomials in the rotation entries that includes the constant $1$. Map each reachable frame to the vector of its remaining basis values. If the Haar moment vector lay on the boundary or outside the convex hull of these vectors, a hyperplane through it would place all nodes in one closed half-space. The affine functional defining that hyperplane would give a nonzero mean-zero band-limited readout, contradicting the sign condition. The Haar moment vector is therefore in the interior of the convex hull. Carathéodory's theorem gives at most $d$ nodes. A smallest subset whose convex hull still contains the Haar moment vector is affinely independent with strictly positive barycentric weights. In coordinates based at the reference frame, rational native rotation entries give rational weights, since the Haar moments are rational and the barycentric equations have a unique solution. For the fixed physical rounded loops, the weights likewise belong to the real algebraic field of the rotation entries.

A sufficient radius threshold is

$$
r_*=\frac{\log(1+1/(4\sqrt{d-1}))}{\sqrt{(2L)(2L+1)}}\asymp L^{-5/2}.
$$

Depth $n=(15/(2\beta))\log L+O(1)$ therefore suffices to obtain the required native prefix coverage. For prefixes selected by zeros, $\log T$ at least a sufficiently large constant times $L^{(15/2)(1+\log 2/\beta)}$ also suffices for this radius. All three suffixes at each frame reuse that frame's prefix. Both squared pair differences belong to $V_{2L}$, so the new weights give their exact Haar root-mean-square values.

Exact quadrature is also possible when every frame must be prepared by rational loops at the same depth. For $L\ge1$, write $D=d_{2L}-1$, $E=d_{4L}-1$ and use $s_n=q^{\lfloor n/2\rfloor}$ from the two-step mixing bound. Let $S$ consist of the frames of all length-$n$ words, or of the frames actually reached by the zero-ordinate words through height $T$. Set $\varepsilon=0$ in the first case and use the word-law total variation bound derived using the critical-line theorem [@thm-ou-ch03-imported-rh], $\varepsilon=\varepsilon_{n,T}$ in the second. If
$$
\bigl(D+\sqrt{E(D-1)}\bigr)s_n+2D\varepsilon<1,
$$
then at most $d_{2L}$ frames from $S$ with positive rational weights suffice for exact quadrature. The common preparation depth gives the selected paths the same endpoint and clock reading. For $L=0$, any available frame suffices.

To test whether the Haar moment vector is interior to the convex hull of these frames, take any real $f\in V_{2L}$ of Haar mean zero and unit $L^2$ norm. The sum of squares of an orthonormal basis of the mean-zero subspace is invariant under left translation and integrates to $D$. Therefore $|f|\le\sqrt D$. In the same way, the point-evaluation norm on the mean-zero part of $V_{4L}$ is $\sqrt E$. Let $\nu_n$ be the frame distribution of fair length-$n$ words. For any mean-zero function $H$ in either space, $\int H\,d\nu_n=(P^nH)(I)$, with $P$ the fair right average above. The spectral gap therefore gives $\left|\int f\,d\nu_n\right|\le\sqrt D\,s_n$. Also $f^2-1$ belongs to the mean-zero part of $V_{4L}$ and $\|f^2-1\|_2^2=\int f^4\,d\mu-1\le D-1$, so
$$
\int(f^2-\sqrt D\,f)\,d\nu_n\ge 1-\bigl(D+\sqrt{E(D-1)}\bigr)s_n.
$$
If $f$ is nonnegative throughout $S$, then $f^2-\sqrt D\,f$ is at most zero on $S$ and at most $2D$ on the whole group. Since $\nu_n(S^c)\le\varepsilon$, the integral is at most $2D\varepsilon$, contradicting the threshold. Applying this to $-f$ as well gives both signs of every nonzero linear direction on $S$. The separating hyperplane theorem gives the required convex-hull interior. The rational moment equations above then give at most $d_{2L}$ nodes with positive rational weights. In the full-word case one can increase $n$ until the threshold holds. At any fixed sufficiently large depth, the RH word-law error tends to zero as $T$ increases.

Both $D$ and $E$ grow cubically with $L$. An even depth $n=(3/\beta)\log L+O(1)$ with a sufficiently large additive constant makes the spectral-gap term at most $1/2$. It then suffices to have $\varepsilon<1/(4D)$. By the zero-word estimate above, taking $\log T$ to be a sufficiently large constant times $L^{3(1+\log 2/\beta)}$ gives this bound.

To compute a depth bound, only the two-step operators on spins $1,\ldots,4L$ are needed. With $\rho_\ell$ the spin-$\ell$ representation, put $A_\ell=((\rho_\ell(g)+\rho_\ell(h))/2)^2$. Use the two-dimensional complex matrices of the unit quaternions acting on the symmetric power of degree $2\ell$. In the monomial basis the Gram matrix is $G_\ell=\operatorname{diag}_{0\le j\le2\ell}\binom{2\ell}{j}^{-1}$. All operator entries belong to $\mathbb Q(i)$, so positive definiteness of $q_*^2G_\ell-A_\ell^*G_\ell A_\ell$ can be checked by exact principal minors. Once every check passes, the condition can use $s_n=q_*^{\lfloor n/2\rfloor}$. For $L=1$, the rational loops pass all four spin tests with $q_*=97/100$. With $D=34$ and $E=164$, depth $n=354$ gives $(D+\sqrt{E(D-1)})(97/100)^{177}<1/2$. Thus at this depth the full word set supplies exact quadrature, and $\varepsilon<1/136$ suffices for the RH sample.

## Spatial curvature from frame comparisons

### Does finite testing determine flatness under all native gate symmetries? {#ou-app-native-finite-frame-symmetry}

`ARGUED` The [single-triangle criterion](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-direct-broken-frame-alias) assumes invariance under **all** left and right translations. Requiring the finite native gate symmetries of §38.18 allows an analytic counterexample on any prescribed finite set of great-circle arcs. Let $\mathcal P$ contain their two-dimensional linear planes and all images of these planes under the native gate group. On the unit spinor sphere put

$$
f(q)=c\prod_{P\in\mathcal P}\|\operatorname{pr}_{P^\perp}q\|^2 .
$$

Each gate acts orthogonally and permutes the planes, so $f$ is gate-invariant. It vanishes on every tested arc. A finite union of proper planes cannot cover the sphere, so choose $c>0$ to give $\max f=M$ for any prescribed $M>1$.

In the left translation frame, add the bilinear tensor $f(q)[X,Y]$ to the flat connection $\nabla^0$, obtaining $\nabla^f$. Each bilateral rotation acts on left coordinates by a single bracket-preserving rotation, so every native gate preserves this connection. The cross-product term preserves the metric and, since $[X,X]=0$, preserves every parametrized great-circle geodesic. Along each chosen arc the frame transport of $\nabla^f$ agrees pointwise with that of $\nabla^0$. Its curvature on left-invariant fields is

$$
R^f(X,Y)Z=(Xf)[Y,Z]-(Yf)[X,Z]+f(f-1)[[X,Y],Z].
$$

At a maximum $f=M$ the first two terms vanish, leaving coefficient $M(M-1)$ in the last term, as large as desired. Even with all native gate symmetries, the same great-circle speeds, the same logarithmic clock and finitely many ideal frame comparisons, a deduction of global flatness therefore needs an additional constraint on spatial variation of the connection.

### What do measurements throughout the sphere determine? {#ou-app-spatial-curvature-control}

`ARGUED` What do the metric and parametrized great circles determine if comparisons extend to every point? Let a smooth connection preserve the round metric and have the same parametrized geodesics as $\nabla^0$. Form the difference tensor $A=\nabla-\nabla^0$. The geodesic equation gives $A(X,X)=0$, so polarization makes $A$ alternating in its first two inputs. Metric compatibility also makes $\langle A(X,Y),Z\rangle$ alternating in its last two inputs. This tensor is a three-form. On an oriented three-dimensional tangent space a three-form has just one independent coefficient, so in left coordinates there is a unique smooth real function $f$ with $A(X,Y)=f(q)[X,Y]$. The variable-coefficient family above therefore exhausts these connections.

Take arbitrary orthonormal left-invariant fields $X,Y$ and put $Z=X\times Y$. Substitution in the curvature expression gives

$$
R^f(X,Y)Y=4f(1-f)X-2(Yf)Z .
$$

At a given point one infinitesimal orthogonal direction pair suffices to recover the in-plane component $K(q)=\langle R^f(X,Y)Y,X\rangle=4f(q)(1-f(q))$ from frame transport. If this component vanishes at every point, then $f(q)\in\{0,1\}$. Connectedness leaves precisely two global possibilities $f\equiv0,1$, and both give flat transport. This conclusion uses infinitesimal comparisons throughout the sphere.

There is also a stability bound. Suppose $|K(q)|\leq\epsilon<1$ on the entire sphere. The function $f$ cannot cross $1/2$, where $K=1$, and continuity keeps the entire image on one side. Using $(2f-1)^2=1-K$ gives a single $j\in\{0,1\}$ such that

$$
\sup_q |f(q)-j|\leq \frac{1-\sqrt{1-\epsilon}}2 .
$$

The constant choice $f=(1-\sqrt{1-\epsilon})/2$ attains the bound. This estimate controls the connection coefficient. Its spatial derivatives also enter the transverse component of the frame rotation above.

How can sampling at different basepoints yield a global bound? Assume $0\leq f\leq1$, let $L>0$ bound its Lipschitz constant in round angular distance, and denote by $\mu$ the average of $K=4f(1-f)$ in normalized spherical volume. A ball of radius $r\in[0,\pi]$ in the unit three-sphere has volume fraction $v(r)=(r-\sin r\cos r)/\pi$. If $f=1/2$ at some point, then $1/4\leq f\leq3/4$ throughout the ball of radius $r_0=\min(\pi,1/(4L))$ around it. Consequently $\mu\geq3v(r_0)/4$. A mean below this threshold forces the whole sphere onto the same side between the two flat branches.

Choose the flat constant $j\in\{0,1\}$ on that side, and let $m=\max_q|f(q)-j|$. In a ball of radius $\min(\pi,m/(2L))$ about a maximizer, $|f-j|\geq m/2$, while $K\geq2|f-j|$. Thus

$$
\mu\geq m\,v\!\left(\min\!\left(\pi,\frac{m}{2L}\right)\right).
$$

For fixed $L$, the expansion $v(r)\sim2r^3/(3\pi)$ gives $m=O((L^3\mu)^{1/4})$ as $\mu\to0$. The fourth-root order can be attained. In a small geodesic ball use a fixed smooth radial bump of height $m$ and radius proportional to $m/L$, vanishing outside the ball. A bound on the slope of the normalized profile fixes the required Lipschitz constant. The bump has height at least $m/2$ on a central ball of fixed relative radius, so its mean curvature has order $m^4/L^3$. The bound uses the true spatial mean. Finite sampling also contributes uncertainty.

### Recovering spatial variation from one calibrated plane {#ou-app-horizontal-curvature-recovery}

`ARGUED` If the same left-invariant orthonormal directions $X,Y$ are available at every basepoint, the full **signed** infinitesimal frame response can determine spatial variation as well. Put $Z=X\times Y$, so $[X,Y]=2Z$. Besides the in-plane value $K$, the operator $R^f(X,Y)$ gives

$$
Xf=-\tfrac12\langle R^f(X,Y)X,Z\rangle,\qquad
Yf=-\tfrac12\langle R^f(X,Y)Y,Z\rangle,\qquad
Zf=\tfrac12\{X(Yf)-Y(Xf)\}.
$$

The first two identities follow from the curvature formula and the third from the bracket of the left-invariant fields. If a second smooth connection $\nabla^g$ gives the same operator on this one plane at every point, then all three directional derivatives of $f-g$ vanish. Hence $g=f+c$ for a constant $c$. The common in-plane component $K=4f(1-f)$ yields $c(1-2f-c)=0$. Thus these data uniquely determine every nonconstant $f$. A constant coefficient has precisely the ambiguity between $f$ and $1-f$, with the two coinciding at $f=1/2$.

There is an explicit recovery step. Wherever $Xf$ or $Yf$ is nonzero, choose that direction $D$. Then $f=(1-(DK)/(4Df))/2$. Starting from such a point, the three recovered derivatives determine the value elsewhere by integration. If $Xf=Yf=0$ everywhere, the bracket makes $f$ constant. This identification uses oriented frame readings and their variation with basepoint. Measuring only unsigned frame angles loses the signs used to obtain the directional derivatives.

## Calibration on real spinor rays

`ARGUED` Which preparations can test the bilateral frame if the detector compares only real spinor rays $[q]=\{q,-q\}$? Use three independently calibrated states

$$
x_1=1,\qquad x_2=(1+i+j+k)/2,\qquad x_3=(1+i-j-k)/2 .
$$

In the reference frame the last two are the images of $1$ under native addresses $165,10010$, respectively. Their relative rays must be known independently of the frame under test. The three vectors are linearly independent, and $\langle x_1,x_2\rangle=\langle x_1,x_3\rangle=1/2$. If the real action $T\in SO(4)$ of a mixed loop fixes each ray, write $Tx_j=s_jx_j$. Orthogonality forces all three signs $s_j$ to agree. On the complement of their three-dimensional span the sign must also agree because $\det T=1$. Thus $T=I$ or $T=-I$.

The negative identity is impossible for the four-gate commutators here. If $K_L q\overline{K_R}=-q$ for every $q$, then $q=1$ gives $K_L=-K_R$. Using all quaternions forces the factors to be real scalars of opposite sign. One has chord $2$ from $1$, exceeding the native commutator bound $3/2$. Hence passing one loop on all three projective preparations forces an identity return on every signed input. Passing the mixed loops about the three distinct body diagonals above then constrains both fixed frames by the preceding commutator criterion. In contrast, all four orthogonal basis rays $[1],[i],[j],[k]$ are insensitive to the sign reversals of the explicit native loop $q\mapsto jq\bar j$ above.

At finite precision there is also a sign consistency test. Suppose each projective chord $\min_{s=\pm1}\|Tx_j-sx_j\|$ is at most $\eta<1/2$, and take the nearest signs. The triangle inequality for inner products of unit vectors gives $|\langle Tx_1,Tx_j\rangle-s_1s_j\langle x_1,x_j\rangle|\le2\eta$. For $j=2,3$, opposite signs would make the left side equal to $1$. Thus the three signs still agree inside this error window. This finite-error conclusion synchronizes the signs. Quantitative angle recovery also depends on the sizes of the measured returns.

`ARGUED` The same three projective inputs also give a quantitative signed return bound. Suppose their true projective chords on one word are all at most $\eta$. For noisy reports one can use the largest reported value plus the absolute error bound per reading as $\eta$. Write $\lambda=1-1/\sqrt2$ and $C=\sqrt{3/\lambda}$. If $\eta<\sqrt{7\lambda/12}$, then the return chord on every signed unit input is at most $C\eta$.

The Gram matrix of the three preparations has diagonal entries $1$. The first preparation has inner product $1/2$ with each of the others, which are mutually orthogonal. Its smallest eigenvalue is $\lambda$. The prescribed $\eta$ is below $1/2$, so the nearest signs have a common value $s$. Let $U$ be their span, $\Pi_U$ its orthogonal projection, and $A=T-sI$. Since $\sum_j x_jx_j^\mathsf T\ge\lambda\Pi_U$,

$$
3\eta^2\ge\sum_j\|Ax_j\|^2\ge\lambda\,\operatorname{tr}(\Pi_U A^\mathsf T A)\ge\lambda\|A\|_{\rm op}^2 .
$$

The last inequality follows from the two rotation planes in real dimension four. Since $sT$ preserves orientation, the largest singular value of $A$ occurs at least twice. Removing one direction still leaves at least its square in the trace. If $s=-1$, the real parts $a,b\in[-1/8,1]$ of the commutators give $\|T+I\|_{\rm op}^2\ge2(1+ab)\ge7/4$, where the middle expression is the mean squared chord on an orthonormal basis. This conflicts with $C^2\eta^2<7/4$. The three projective readings therefore select the positive sign and give the stated signed bound.

If all three projective probes on each of the four loops satisfy $\eta<\sqrt{2\lambda/9}$, then $C\eta<\sqrt{2/3}$. Using $C\eta$ as the upper bound for $D$ in the bilateral angle formula constrains both frame angles. This uses $12$ projective readings and allows a detector that cannot distinguish the two signs on a ray. The finite-error thresholds are sufficient conditions.

`CERT` The same number of inputs allows a choice of native rays with a better error bound. Keep $x_1=1$ and $x_2=(1+i+j+k)/2$, and choose $x_3'=(1+i+j-k)/2$ as the third state. With an independent reference calibration, addresses $165$ and $3$ prepare the last two states from $1$, respectively. All pairwise inner products are $1/2$. The Gram eigenvalues are $2,1/2,1/2$, improving the preceding coefficient to $C=\sqrt6$. For each word, if all three true projective chords are at most $\eta<1/3$, then $C\eta<\sqrt{2/3}$. Applying the same true error bound to the $12$ reports on four words therefore controls both angles by the preceding bilateral formula.

Among the $12$ real rays determined by the $24$ Hurwitz units, this choice maximizes the smallest Gram eigenvalue used in the three-input sign test. Here the edges joining nonorthogonal preparations must connect the three vertices. The absolute inner product of two different native rays is either $0$ or $1/2$, directly from the coordinate basis and the half-integral sign vectors. A connected triple contains a pair of absolute inner product $1/2$, whose two-dimensional Gram submatrix has smallest eigenvalue $1/2$. Extend a minimizing eigenvector on those two coordinates by zero and use its Rayleigh quotient in the full matrix to get $\lambda_{\min}\le1/2$. The stated triple attains the bound. This optimality concerns the Gram error estimate. The actual tolerance of a bilateral calibration also depends on the loop structure.

[Continue with gate actions that agree at one initial state.](appendix-a-rational-orthogonal-gates.md#sec-ou-gate-coincidences)

## Approximating a fiber phase with native words under Hopf observation {#ou-native-word-hopf-phase-approximation}

The [single-word and randomized simulations of a continuous fiber phase](appendix-a-hopf-fiber-clocks.md#ou-fiber-phase-native-word-readouts) use a signed-spinor readout. Here the target is still right multiplication $T_a$, and each record yields a Hopf direction. The input is uniform over the $24$ Hurwitz spinors, and the word is sampled independently.

The numerical example below uses the [four-center preparation in Chapter 14](ch14-624-channels-and-memory-rank.md). The short-time error uses its [real-part cusp](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp) and [signed slope](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-paired-ordinate-sine-derivative).

`MODEL` Averaging the Hopf directions on individual records gives another test of an attempted continuous fiber phase. Use all $24$ Hurwitz input spinors $q$ equally often, with a random native word $W$ chosen independently of the input. Write $h_n(q)=qn\bar q$. Record two correlations,

$$
I=\mathbb E[h_i(Wq)\cdot h_i(q)],\qquad C=\mathbb E[h_j(Wq)\cdot h_k(q)] .
$$

The first reads the preservation of the original fiber axis. The second reads a signed transverse rotation. The attainable pairs for arbitrary mixtures of arbitrary-length native words are exactly $|I|+|C|\le1$.

`ARGUED` For a fixed $Wq=u q\bar v$, averaging over the Hurwitz inputs replaces the left rotation $R_u$ by $(\operatorname{tr}R_u)I_3/3$ in the input frame. On the right the three axes are permuted cyclically up to sign. If $R_{\bar v}$ sends $j$ to $\pm k$, it carries $i$ away from the $i$ axis, so at most one correlation is nonzero for any word. Pure right actions attain $(1,0),(-1,0),(0,1),(0,-1)$, proving the claim by mixing. An exact fiber phase $q\mapsto qe^{ia}$ instead gives $(1,\sin(2a))$. The smallest possible maximum absolute error in these two correlations for a native mixture is $|\sin(2a)|/2$. For $0<a<\pi/2$ it is strictly positive even though the normalized signed-spinor mean in the preceding experiment reproduces the target direction exactly.

`MODEL` A clock using the shared signed ordinate sends $q$ to $qe^{i\gamma t/2}$ on each record. Consider its mean Hopf direction separately for every unit input $q$ and every unit analyzer axis $n$. In the frame of the input rotation $R_q$, the mean action on $n$ fixes $i$ and multiplies the transverse plane as a complex line by $F(t)=A+iB$. A simulator may sample any native word independently of $q,n$. Measure its error by the largest Euclidean difference of the two mean vectors over all $q,n$. If $|A|\le1-2|B|/3$, the smallest possible error is exactly $2|B|/3$.

`ARGUED` To bound the error from below, average the response in the input frame over the $24$ Hurwitz inputs. Let $I$ be the axial entry and $S$ half the difference of the two opposite off-diagonal transverse entries, signed so that the target gives $S=B$. A fixed word gives a tetrahedral rotation times the normalized trace of its left rotation. A right action carrying $j$ to $\pm k$ or $k$ to $\pm j$ has zero axial entry and at most one of those off-diagonal entries is nonzero. Hence $|S|\le(1-I)/2$ for every mixture. An error at most $\epsilon$ requires $I\ge1-\epsilon$ and $|S-B|\le\epsilon$. Conversely put weight $2|B|/3$ on the uniform mixture of the four pure right actions whose transverse skew has sign $B$ and magnitude $1/2$. Their mean has zero axial and diagonal entries and transverse skew of that same signed magnitude. With the remaining weight, mix the identity and right multiplication by $i$ to set the transverse real part to $A$. This attains the bound on the full sphere. For $B=0$ only the last two words are needed.

`CERT` At $t=1/7000$ the full four-center Poisson preparation of width $10^{-5}$ satisfies the real-part condition, and the optimal uniform error lies between $0.6664115762$ and $0.6664115771$. The interval retains each component's central atom and bounds all other signed ordinates by their total mass. The finite-word obstruction and the condition on $A,B$ apply to any phase distribution with that mean.

`ARGUED` The same simulator has an exact optimization for *every* complex mean phase $A+iB$. Put $u=1-|A|$, $b=|B|$ and write $x_+=\max(x,0)$. Its best uniform error is

$$
\min_{0\le f\le\min(1,2b)}\max\left\{ f,\ \sqrt{(f-u)_+^2+(b-f/2)^2}\right\}.
$$

To obtain the lower bound, average in the Hurwitz input frame and average the resulting matrix under conjugation by quarter turns around $i$. These averages preserve the target and cannot increase the operator error. Write $I$ for the resulting axial entry and $C+iS$ for the transverse block. Every native word satisfies $I+2|S|\le1$ and $|C|+2|S|\le1$. Taking $f=2|S|$ gives the displayed lower bound. A value above $2b$ is dominated by reducing it to $2b$. The mixtures just constructed attain every trial value with $I=1-f$, transverse skew of the target sign and the nearest allowed real part.

For a fixed nonzero ordinate $\gamma$, $F(t)=e^{i\gamma t}$ has $u/b\to0$. The optimum error is asymptotic to $2|\gamma t|/\sqrt5$. Indeed the transverse distance is minimized at $f=(4u+2b)/5$ in this regime and exceeds the axial error there. The full signed four-center clock instead has $u$ of order $|t|\log(1/|t|)$ and $b\sim|I'(0)t|$, where $I(t)=\Im F(t)$. Thus for all sufficiently small nonzero $t$ its optimal error is exactly $2|\Im F(t)|/3$. The positive and negative zero weights differ by $O(|\gamma|^{-3})$ in each remote pair, giving the finite signed slope. The change in the native simulation error depends on how the spectral law approaches the real point $1$.

`ARGUED` For the input-frame average used above, how many different native preparations are necessary? Overall spinor sign does not change its rotation, so combine antipodal inputs from the $24$ Hurwitz units into $12$ rays. Suppose the average of $R_q^T M R_q$ is required to equal $(\operatorname{tr} M)I_3/3$ for every real matrix $M$. Then **every one of the twelve rays must have weight $1/12$**. Each ray acts on coordinates by one of three cyclic permutations with one of four sign patterns of product $1$. The tests on diagonal matrix units require total weight $1/3$ in each permutation. For an off-diagonal matrix unit each permutation contributes to its own entry. Its sign is a product of two signs, equal to the third sign. The tests therefore require three vanishing weighted sign sums in each permutation. Inverting these sums together with the total weight gives four equal probabilities within that permutation.

This calibration has a sharp finite tolerance. If every matrix-unit test is accurate to $\eta$ in each entry, every ray probability differs from $1/12$ by at most $\eta$. Indeed each probability is one quarter of the permutation weight plus its three appropriately signed sums, all four terms enclosed to accuracy $\eta$. Omitting one ray therefore costs at least $1/12$ in some tested entry. The bound is attained by leaving the other three weights in its permutation unchanged and distributing the missing mass equally among the eight rays of the other two permutations. This minimum concerns a single distribution that calibrates the entire conjugation average.

## The six exact arithmetic states of the native and half-beat words {#ou-native-six-state-continuation}

`ARGUED` Extend the 64 bilateral native letters by the rational left and right half-beat multipliers $1+i$ and $1+j$, and their rational inverses. The two sheets are indexed by $s=v_2(N(q))\bmod2$ for a nonzero rational quaternion $q$, where $N(q)=q\cdot q$. Scale the representative by a power of two to make its norm valuation exactly $s$. The remaining odd clearing denominator $D$ is irrelevant to the residue and can be any positive odd integer for which the following coordinates are integral. On sheet zero write $2Dq=B(X)$, and on sheet one write $2Dq=(1+i)B(X)$, with

$$
B(a,b,c,d)=(2a+d,2b+d,2c+d,d),\qquad X=(a,b,c,d)\in\mathbb Z^4.
$$

To justify this chart, express the normalized quaternion with a primitive integral numerator over a denominator $2^j D$. According as one, two, three or four numerator coordinates are odd, its norm valuation is $0,1,0,2$ respectively by squares modulo eight. Thus on sheet zero it has either an odd-norm integral numerator over an odd denominator, or four odd half-integral coordinates over an odd denominator. On sheet one it has two odd integral coordinates over an odd denominator. In the second case multiplication by the conjugate of $1+i$ gives four coordinates of common parity in the doubled chart. The displayed $B$ is the exact common-parity coordinate chart in both cases. Its inverse uses $d=B_z$ and the three even differences $(B_l-d)/2$.

The norm of $B(X)/2$ is $a^2+b^2+c^2+d(a+b+c)+d^2$. Modulo two this is $r+rd+d$ with $r=a+b+c\pmod2$. It is odd exactly when $(r,d\bmod2)\ne(0,0)$. Label the three possibilities $(1,0),(0,1),(1,1)$ by $k=0,1,2$ respectively. Odd rescaling acts trivially on these residues, so $(s,k)$ is intrinsic to the rational ray. Equivalently it records the integral or two strict half-integral Hurwitz residue classes after removing the sheet-one factor $1+i$.

For a native letter $q\mapsto a q\bar b$, let $A,B\in\{1,-1\}\subset\mathbb Z/3$ be the products of the three signs of the respective doubled trigrams $(1,\pm1,\pm1,\pm1)$. The exact continuation rule is

| Letter | Output from $(s,k)$ |
|:--|:--|
| native $(a,b)$ | $(s,k+(-1)^s A-B)$ |
| left multiplication by $1+i$ | $(1-s,k)$ |
| left multiplication by $1+j$ | $(1-s,k+(-1)^s)$ |
| right multiplication by $1+i$ | $(1-s,-k)$ |
| right multiplication by $1+j$ | $(1-s,1-k)$ |

All second coordinates are modulo three; inverse letters use inverse permutations. The normalized connector factor divides by two exactly when the source sheet is one. An inverse literal connector also has its original denominator two, which must be tracked separately in literal execution.

`CERT` The arbitrary-input rule has a finite integer certificate. Define $Q_0(X)=B(X),Q_1(X)=(1+i)B(X)$. The numerator matrix $M$ of a native letter is $Y\mapsto(2a)Y\overline{2b}$ with cleared denominator $E=4$, and for a connector it is the specified left or right integer multiplication with $E=2^s$. For each letter and source sheet, on each coordinate basis vector $e_l$ divide the integer output into the target chart and verify $M Q_s(e_l)=E Q_{s'}(v_l)$. The four decoded column vectors define the integer-linear map $C$ and hence the equality for every integer $X$. The kernel of the residue $(a+b+c,d)\bmod2$ is generated by $e_0+e_1,e_0+e_2$ and twice all integer vectors. Testing the two generators and the three residue representatives $(1,0,0,0),(0,0,0,1),(-1,0,0,1)$ proves the stated output rule for arbitrary $X$. Exact replay with all 64 native addresses and the eight forward/inverse connectors on both sheets gives 576 column identities, 288 kernel checks and 432 representative checks. These are finite cleared integer equalities and residue comparisons. The arbitrary word theorem then follows by induction on letters.

More explicitly, write $P$ for the unreduced integer output numerator on a prefix containing $n$ native letters and $m$ connectors of either direction, starting from $Q_s(X)$. Let $s'=(s+m)\bmod2$, $e=\lfloor(s+m)/2\rfloor$. The repeated chart identity gives $P=4^n2^e Q_{s'}(X')$. Set $T=P$ on sheet zero and $T=\overline{(1+i)}P$ on sheet one, and $L=4^n2^{e+s'}$. Then $T=L B(X')$. All its coordinates are zero modulo $2L$ for $k'=0$ and all are $L$ modulo $2L$ for $k'=1,2$. In the latter two cases their sum is respectively zero or $2L$ modulo $4L$. This recovers the exact residue of every prefix without a real normalization.

The six states are minimal for predicting the normalized residue test $k=0$ under all native continuations. Integer inputs $Q_s(R_k)$ for the six representatives in order $(0,0),(0,1),(0,2),(1,0),(1,1),(1,2)$ give the actual vectors $(2,0,0,0),(1,1,1,1),(-1,1,1,1),(2,2,0,0),(0,2,0,2),(-2,0,0,2)$. Test after each single address in order $(2,1,14,7)$. Their four-bit signatures are $0110,1000,0001,1001,0100,0010$, all distinct. Hence no smaller deterministic quotient can predict all of those tests. In particular addresses 1 and 30030 have identical shift on sheet zero but different shifts on sheet one. The same two native operations after a left $1+i$ connector on input $1$ produce respectively $1+k$ and $1+j$, which a subsequent native residue test distinguishes.

The four native shift pairs on the two sheets are $(0,\pm1),(\pm1,0)$, each from sixteen addresses. Thus the native words generate independent $C_3$ translations on the two sheets. The left $1+i$ connector swaps sheets, so the left-extended permutation group has order 18, isomorphic to $S_3\times C_3$. The right $1+i$ connector swaps sheets and negates the residue. The two commuting involutions act on the independent translation coordinates $(A,B)$ by separate signs, giving the group $S_3\times S_3$ of order 36. This is the exact arithmetic quotient of the corresponding $S_4\times S_4$ projective connector action (kernel the two Klein-four subgroups). Adding the half-beat diamond Householder yields the group of order 72 preserving or exchanging the two triples. These actions refer to specified normalized projective residues.

**Literal integer prefixes also read scale.** On a nonzero fixed rational lift keep $h=v_2(N(q))$ itself. Each forward connector increments $h$ and each inverse decrements it, while native letters preserve it. Membership of all coordinates in the dyadic rationals is invariant under these invertible dyadic matrices. If some coordinate has an odd denominator in lowest terms, every literal integer guard fails. For a dyadic input the endpoint is integral exactly when $h>0$, or $h=0$ and $k=0$, by the primitive norm chart above. Apply this to every prefix, including the initial state, to decide literal all-prefix execution. With forward and inverse connectors this height together with $k$ is necessary for arbitrary endpoint continuation: adjust two equal-height states to height zero by copies of the $1+i$ connector or its inverse (preserving $k$), then use a native shift to send just one residue to zero. For unequal heights adjust the larger to zero and the smaller becomes negative. Thus the finite projective quotient and raw integrality are linked by an exact computable scale counter. The word of four left $1+i$ connectors is $-4I$ and has identity ray action. Appending the inverse connector to input $1$ then gives $-2+2i$, whereas appending it to the empty word gives $(1-i)/2$. Only the former passes the integer guard. The 64-gate word algebra therefore retains additional arithmetic data when actual integer prefixes are part of the physical execution.

## Double-Gate Clock Equivalence and Hopf Transport {#ou-hopf-clock-equivalence-details}

With an unknown preparation phase, whether a known gate preserves the clock equivalence depends on where it acts. The two placements use the setup for [clock readouts on Poisson preparations](ch03-s04-poisson-preparations-and-clock-readouts.md).

<a id="ou-unread-spin-input-registration"></a>

**Unread states with a gate-dependent input rotation.** `MODEL`

When can two orthogonal measurements be reduced to one if the instrument retains the final state? Take the right trigram $q=b$ of a native address $(a,b)$ to rotate a separate probe spin. The left label $a$ has no action on this spin. Write $R_q x=q x\bar q$. Before the first measurement along $i$, rotate the common input by $R_q^{-1}$ using the gate label. Apply $R_q$ after that measurement, then measure along $n$ in the common frame. The first measurement thus selects the axis $u=R_q i$ on the common input. A clock-only experiment can discard the spin. Here the spin is retained and both measured signs are discarded. A single ideal unread measurement acts on the Bloch ball by $P_w=ww^{\mathsf T}$. [Idempotence of record pinching](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent) gives the reduction to one measurement when the same unoriented axis is repeated.

`ARGUED` In this qubit model the two-step matrix is $P_nP_u=(n\cdot u)nu^{\mathsf T}$. Put $c=|n\cdot u|$. The diamond-norm distance to the closest single measurement with a common input and output basis is $(1-c+\sqrt{1-c^2})/2$, using the convention without a factor of one half. For oblique axes, choose signs to make their inner product positive and measure along their bisector. For perpendicular axes, two measurements give the completely mixed state and the distance to every single-axis measurement is 1. The distance follows from the largest singular value of the difference matrix. Its rank is at most two, and after diagonalization the absolute coefficients of its Pauli conjugation decomposition sum to that singular value.

Can a change of viewing angle account for the two final states? Even if the input and output frames of the same spin can be rotated separately, the closest one-step channel is still at distance $1-c$ from the two-step channel. Rotations preserve polarization length. A one-step eigenstate input can give unit output polarization, whereas the two-step output has length at most $c$. Aligning the principal axes at the two ends attains the bound.

If the observer can select either of two output spins $A,B$ of a single preparation, the routes are exactly its two marginals. Put $p=(1+n\cdot u)/2$ and $r=1-p$. Use $u$ as the eigenaxis of $A$ and $n$ as the eigenaxis of $B$. Send the first eigenstate $|+\rangle$ to $|+\rangle_A(\sqrt p|+,0\rangle+\sqrt r|-,1\rangle)_{BE}$ and $|-\rangle$ to $|-\rangle_A(\sqrt r|+,1\rangle+\sqrt p|-,0\rangle)_{BE}$. The two parenthesized vectors are orthogonal. Reading only $A$ gives the one-step unread projection, and reading only $B$ gives the two-step unread projection, including on coherent inputs. For $c<1$ the extra environment qubit $E$ is necessary as well. A pure eigenstate input leaves $A$ pure while $B$ has two positive eigenvalues, so a pure realization needs two orthogonal states in $E$. [Common pure preparation, minimal environment and matrix-unit calculation](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7287811095)

Now draw the 64 gates uniformly. Use the label for the input rotation before the first measurement and erase it at readout. Each gate acts on the common input by $P_n R_qP_iR_q^{-1}=P_nP_u$. If the laboratory input is kept fixed and the input rotation is omitted, the matrices are $P_nR_qP_i$. Their mean is zero because $\mathbb E[R_q i]=0$. With the input rotation, the transported axis $u$ takes $\pm j,\pm k$ with equal probability. For every transverse final axis $n$, the mean two-step channel is $P_n/2$. The closest single measurement uses $n$ and has diamond-norm distance $1/2$. If the gate is labeled and a sequence of axes is fixed, successive pinchings multiply the outer product of the endpoint axes by all the adjacent inner products. Exact equality with a single common-basis measurement requires every adjacent inner product to have absolute value 1, since a single projection has operator norm 1. This specifies the equivalence when the full unread state is retained. [Bisector argument, 64-gate average and fidelity calculation](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7285874199)

**Final spin signs and reference spins.** `MODEL` In the following experiment the two routes pass through the same native gate, after which the observer records the final spin sign and gate tag.

When only the final spin sign is retained, the gate tag and a reference spin can still change how well the routes can be distinguished. Prepare the common input independently of the gate label. Draw the same uniform address $(a,b)$ on both routes and rotate the probe spin only by conjugation with its right trigram $b$. Use the same final axis $n=n_jj+n_kk$ on both routes. The broken route inserts an unread measurement along $i$ before the gate. Generate the tag $\tau$ with known conditional probability $K(\tau\mid a,b)$ given the gate. Write $v_b=R_b^{-1}n-(i\cdot R_b^{-1}n)i$ and $V_\tau=64^{-1}\sum_{a,b}K(\tau\mid a,b)v_b$. With access to a reference spin, the largest output trace distance for the channels recording the final sign and tag is $\sum_\tau|V_\tau|/2$, attained with a Bell input. With a single spin, every $V_\tau$ must be projected onto the same input vector $r$.

`ARGUED` The vectors $v_b$ belong to four groups, $\pm n_k j,\pm n_j k$, with 16 gates per group. Put $s=|n_j|+|n_k|$. With at most one, two, three or four tag values, the best trace distances with a reference are $0,1/4,(1+s)/8,s/4$, respectively. A binary tag can group two perpendicular rays together and the remaining two together. With three tags, only one pair of perpendicular rays needs to be grouped. Even with the full gate label, a single spin attains at most $1/4$. If the final sign $Y=\pm1$ is encoded at a common duration $S$ as the zero phase $e^{i\gamma S Y}$, its cosine always reads $\cos(\gamma S)$. When $\sin(\gamma S)\ne0$, the signed sine preserves the sign and tag correlations needed for this comparison. [Exact discrimination with gate tags, a reference spin and the final sign](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7286039126)

For a pure two-qubit input with concurrence $C\in[0,1]$, the diagonal axis $n=(j+k)/\sqrt2$ gives optimal trace distances $\sqrt{1+C^2}/4$ with four tags and $(1+\sqrt{1+C^2})/8$ with three. A tag vector $V$ contributes through the reference trace norm $\sqrt{C^2|V|^2+(1-C^2)(r\cdot V)^2}$, where $r$ is the Bloch direction of the reduced spin when defined. Mixing the pure input with the completely mixed state at visibility $p$ multiplies the reading difference by $p$. For instance, at $C=1$ the four-tag experiment exceeds the ideal single-spin value $1/4$ precisely when $p>1/\sqrt2$. [Optimal readings with partial entanglement and white noise](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7286129222)

**Which further gates preserve the clock equivalence?** In the projective Hurwitz group put $h=(1,R_i(\pi))$. The unknown common phase pairs the gate actions $g$ and $gh$. A known output gate $k$ sends them to $kg$ and $kgh$, preserving the equivalence. Placing $k$ between the clock preparation and the unknown action instead gives $gk$ and $gk(k^{-1}hk)$. This preserves the equivalence exactly when $k^{-1}hk=h$. The right factor must therefore preserve the unoriented $i$ axis. The left factor is arbitrary. The four even sign changes on the right and the twelve rotations on the left give $48$ such actions.

One native right trigram always shifts the axes cyclically. The full native alphabet is executable on a preparation in $D_4$. A two-gate preparation-side word has zero shift exactly when its right trigram orientations are opposite. There are $2\cdot4^2$ ordered right choices and $8^2$ left choices. Thus $2048$ of the $4096$ ordered double gates preserve the equivalence. The insertion order matters. The gate classes are left cosets $g\langle h\rangle$, and $\langle h\rangle$ is nonnormal in the full group, so composing arbitrary representatives can change the resulting class.

These $2048$ words are evenly split by the sign of the oriented axis. Fix any first native gate and take the second right rotor from the opposite cycle class. The four possible right products are exactly the four diagonal sign matrices of determinant $+1$. Two send $i$ to $+i$ and two send it to $-i$. The second left rotor has eight choices, giving $16$ completions per sign for each first gate. If the completed word $G(q)=Aq\bar B$ satisfies $Bi\bar B=\sigma i$, then $G(qe^{i\phi})=G(q)e^{i\sigma\phi}$. Applying one adjustable phase $\phi$ to both preparations leaves their fixed-axis endpoint readings unchanged. If the signs agree, the relative phase cancels. If they are opposite, the relative adjoint angle varies by $\pm4\phi$, sweeping out the rotation fiber of the two fixed endpoint readings. One can therefore fix the first two gate labels in the difference-clock experiment and use two known completions to realize the initial phase freedom. This preparation fixes the endpoint readings and allows the completion labels to be chosen. [Completion counts and phase construction](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7272810443)

When a specified pair of gates preserves a readout equivalence, one can ask which transports that equivalence carries. On the full real unit-quaternion carrier, use the single-axis readout $n(q)=qi\bar q$ and the ternary transport $[x,y,z]=x\bar y z$. Given $u=n(x)$, $v=n(y)$ and $w=n(z)$, put $t=v\cdot w$. The hidden phases of the first two inputs enter through their relative phase, which rotates the output about $u$. The possible readings are exactly the latitude $u\cdot\xi=t$. Its center $tu$ attains worst-case Euclidean error $\sqrt{1-t^2}$, and the two ends of any diameter give the same lower bound. If the estimate must have unit length, the pole with the sign of $t$ gives the exact worst-case chord $\sqrt{2-2|t|}$, with either pole allowed at $t=0$. If all three given readings admit rational quaternion lifts, the outputs from those lifts are dense in the latitude. A second nonparallel axis makes the joint fibers $\{q,-q\}$, so that ternary transport is well defined on projective quaternions.

One can also probe the relative rotation of the first two inputs directly. Let $R=\operatorname{Ad}_{x\bar y}$, so $Rv=u$ and the target reading is $Rw$. Choose a unit probe axis $a$ with $s=\sqrt{1-(a\cdot v)^2}>0$, and observe $Ra+e$ with $\|e\|\le\eta$, keeping the preceding $u,v,w$ exact. Put $r=\sqrt{1-t^2}$ and $q_0=\min(1,\eta/s)$. The exact worst-case error for an ambient Euclidean estimate is $rq_0$, and for a unit-sphere estimate the exact worst-case chord is $\sqrt{2-2\sqrt{1-r^2q_0^2}}$. Two ideal probe readings can share a midpoint observation while their targets have chord $2rq_0$. Transverse projection, rotation and rescaling attain the Euclidean upper bound. Below the noise saturation threshold $s$, the Euclidean error gain is exactly $r/s$. A probe perpendicular to $v$ has gain at most one. For a fixed transverse target, a probe approaching the direction of $v$ can have arbitrarily large gain. [Error bounds for the relative probe](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7271637346)

A scalar instrument can read $d_j\cdot Ra$ along a unit detector direction $d_j\in u^\perp$. For a common $R$, one exact scalar can still admit two antipodal points on the probe circle, giving worst-case ambient error $r$ and worst-case unit-sphere chord $\sqrt{2-2|t|}$. With two nonparallel directions the readout matrix has smallest singular value $\sigma=\sqrt{1-|d_1\cdot d_2|}$. When the two errors together have Euclidean norm at most $\eta$, replacing $q_0$ in both formulas above by $q=\min(1,\eta/(s\sigma))$ gives the exact errors. A chord in the least singular direction gives two ideal readings that can share a noisy midpoint, yielding the lower bound. Perpendicular directions give $\sigma=1$ and minimize the error gain. [Matching bounds for scalar probes of one rotation](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7271832126)

For detector directions spanning $u^\perp$ and separate bounds $|e_j|\le\eta$ on the scalars, let $M$ have rows $d_j^\top$ and put $\tau=\min_{\|z\|_2=1}\|Mz\|_\infty$ for $z\in u^\perp$. If the largest gap between detector axes modulo $\pi$ is $\Delta_{\max}$, then $\tau=\cos(\Delta_{\max}/2)$. Below the saturation threshold the two exact errors use $q=\eta/(s\tau)$. Find the threshold by taking three points of the probe circle whose convex hull contains its center and finding the widest coordinate range of their readings. Minimize this width over such triples and halve it. At and above the threshold the three points can share an observation, and the error uses $q=1$. Three equally spaced axes give threshold $3s/4$. For $r>0$, the worst Euclidean error jumps there from a left limit of $\sqrt3\,r/2$ to $r$. [Saturation under separate scalar error bounds](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7272230163)

Sequential probes also need a drift bound. Keep the first scalar exact and take the target to be $Rw$ at that first reading. If the second rotation can drift only about $u$, through an angle of magnitude at most $\delta$, perpendicular detector directions still minimize the worst error. With perpendicular directions and scalar error at most $\eta$ in the second reading, the two exact error formulas use $q=\sin\min\{\pi/2,\,\delta+\arcsin\min(1,\eta/s)\}$. The first scalar fixes a mirror pair of phases. The second scalar cannot distinguish the two exactly when their feasible reading intervals intersect. For perpendicular directions with exact instruments, the worst Euclidean error is $r\sin\min(\delta,\pi/2)$. If the acute angle between the detectors is at most $\delta$, the allowed drift can align them and saturate the error. This comparison uses exact input directions and a calibrated drift axis. [Bounds and calibration conditions for sequential probes](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7272569217)

Phase drives after the two gate words realize the difference angle. Let $x,y$ be the outputs of the words. In common time $\ell$, right multiply them by $e^{i\gamma_1\ell/2}$ and $e^{i\gamma_2\ell/2}$. Their Hopf endpoints stay fixed, and their relative rotation acquires an angle $(\gamma_1-\gamma_2)\ell$ about $u$. A drive applied before the words has its output rate multiplied by the axis sign $\sigma_j$ of word $j$. With opposite completion signs, driving both inputs in the same sense produces a sum frequency. Choosing the input drive sense of each channel to be its sign $\sigma_j$ restores the same difference-angle law. The common initial phase can be adjusted with either calibrated ordering. [Drive order and sign calibration](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7272936150)

Fix ordered gate labels and a nominal height difference $b\in(0,1/2)$. Two actual pairs of zeros can have differences in $b+[-6,-2]\pi A/L$ and $b+[2,6]\pi A/L$, where $L=\log T$ and $A$ is the fixed scale of the shifted test. Assume that the relative rotation during a delay $\lambda>0$ turns through $\lambda d$ about $u$ for a difference $d$, and subtract the predicted angle $\lambda b$. If the initial phase can vary freely for each zero pair, mirror phases give identical noiseless readings at the two perpendicular settings. For an experiment restricted to these two windows, the worst Euclidean error lies between $r\sin(2\pi A\lambda/L)$ and $r\sin(6\pi A\lambda/L)$ for large $T$ at fixed $\lambda$, with sphere chord bounds of the same order. The classical RH theorem and the shifted test together supply actual zero pairs with the specified gate labels. The error comparison uses the stated angular calibration and phase freedom. [Matching difference-clock error bounds](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7272659006)

Preserving this error order requires distinguishing two kinds of rate error. If the two rates are multiplied by $1+c+e$ and $1+c-e$, the residual angle after subtracting the predicted angle is exactly $\lambda[(d-b)+cd+e(\gamma_1+\gamma_2)]$. Let $|c|\le e_c$ and $|e|\le e_d$ vary independently. With two exact scalars and perpendicular detectors, if the set $S$ of attainable drifts lies in $(-\pi/2,\pi/2)$, both exact errors use $q=\sin(\operatorname{diam}S/2)$. The first scalar leaves mirror phases, and the difference of two drifts can exactly cancel their phase difference. The outward admissible drifts from the two zero-pair windows supply a lower bound on the same error. For fixed $b,r,\lambda>0$, both worst-case errors have order $r\lambda(L^{-1}+b e_c+T e_d)$. Thus preserving the ideal $L^{-1}$ order requires common rate error $O(L^{-1})$ and opposing rate error $O((TL)^{-1})$. [Exact risk for drift sets and calibration tolerances](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7273271042)

If the two scalars have separate error bounds $s\kappa A_1$ and $s\kappa A_2$, with fixed $A_1,A_2>0$, write the attainable drift set as $\kappa S_0$. Put $c_0=(\max S_0-\min S_0)/2$ and $\mu_0=(\max S_0+\min S_0)/2$. With perpendicular detectors and sufficiently small $\kappa$, the extremes of $S_0$ attain the largest candidate phase half-angle $h_*$ at a common noisy reading. Each detector confines the candidate mean phase to a circular arc. The two arcs meet at the limiting half-angle when
$$
\arcsin\frac{\kappa A_1}{\sin h_*}+\arcsin\frac{\kappa A_2}{\sin(h_*-\kappa c_0)}
=\frac{\pi}{2}-\kappa|\mu_0| .
$$
Both exact worst-case errors use $q=\sin h_*$. Let $H>\max(A_1,c_0+A_2)$ satisfy $A_1^2/H^2+A_2^2/(H-c_0)^2=1$, and let $J$ be the negative derivative at $H$ of $F(x)=\arcsin(A_1/x)+\arcsin(A_2/(x-c_0))$. Both errors expand as $r\kappa H+r\kappa^2|\mu_0|/J+O(r\kappa^3)$. When the drift midrange is known, setting the second detector at angle $\pi/2+\kappa\mu_0$ to the first removes the quadratic term. For $r>0$ this is the unique optimal direction modulo $\pi$. The actual-zero difference clock above admits $\kappa=1/L$. The expansion is uniform over bounded families of $S_0$, with the leading term using the actual drift diameter and the detector correction using the actual midrange. [Exact endpoint bound and optimal angle](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7274274453)

The detector tolerance can be compared in the same two losses. If the second direction deviates by a small angle $\varepsilon$ from the optimum, both worst-case errors increase by $r\kappa|\varepsilon|/J+O(r\kappa|\varepsilon|(|\varepsilon|+\kappa^2))$. For $r>0$, an increase of order at most $r\kappa^3$ requires and is achieved by $|\varepsilon|=O(\kappa^2)$. At the exactly centered angle the Euclidean error satisfies $E_{\rm A}\le r\kappa H$, with strict inequality when $r,c_0>0$. The strict bound follows from $\sin h_*-\sin(h_*-\kappa c_0)<\kappa c_0$. The unit-sphere chord error $E_{\rm S}$ exceeds $E_{\rm A}$ by $(r\kappa H)^3/8+O(r^3\kappa^5)$. The two estimator domains therefore differ at cubic order, and the angle tolerance applies to both. [Detector tolerance near the optimal angle](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7274473983) · [Cubic terms at the centered angle](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7274576136)

In the actual-zero difference-clock model above, one Hopf reference reading can calibrate the second detector when the common and opposing rate errors stay fixed across labels and through the experiment. Set $\kappa=1/\log T$. Suppose the catalogue supplies the nominal phases $f_i=\lambda(d_i-b)$ and their midrange $m_0$, with $d_i$ the ordinate difference. Let $H_i$ be the ordinate sum. The actual drift is $\delta_i=f_i+\lambda(cd_i+eH_i)$, with $|c|=O(\kappa)$ and $|e|=O(\kappa/T)$. For any known label $*$, an oriented transverse projection of a fixed zero-phase reference measures $\sin\delta_*$. Clip to the small-angle readout range before inversion. With normalized scalar error at most $\eta$, the decoded angle is $v=\delta_*+O(\eta)$. Set the second detector to $\pi/2+\widehat m$, with $\widehat m=m_0+v-f_*$. The widths of $d_i$ and $H_i$ across the catalogue are $O(\kappa)$ and $O(T\kappa^2)$, respectively. Thus the common shift $v-f_*$ approximates $\delta_i-f_i$ at every label with error $O(\eta+\kappa^2)$. Taking minima and maxima preserves this uniform bound, so it also bounds the midrange error.

If the opposing-rate budget permits errors of both signs of order $\kappa/T$, the worst absolute midrange error without a reference has a lower bound of order $\kappa$. With one noisy reference, opposite rate errors that share the same reading give a lower bound $\Omega(\min\{\eta,\kappa\})$ for the same loss. The minimum is therefore one reference reading, and error $O(\kappa^2)$ is necessary and sufficient to preserve cubic-order error control in both output domains. The labeled zero windows above supply the samples. The catalogue coefficients and repeatable reference preparation are model inputs. [Single-reference error bounds](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7275160370)

Two references also determine the leading noise constant. Keep the oriented Hopf reference, with the common and opposing rate errors $c,e$ fixed across labels and through the experiment. Each normalized sine reading has its own error in $[-\eta,\eta]$, and the same error can recur in repeated readings. Select the labels at the smallest and largest ratios $d_i/H_i$. Since $H_i>0$, every row $(d_i,H_i)$ is a nonnegative combination of the two extreme rows, with coefficient sum at most $H_{\max}/H_{\min}$. If the ratios all coincide, one reference suffices by proportionality. Clip each reference reading to the allowed sine range and invert it, subtract their nominal phases, and combine the residuals with the row weights. For phases in $[-L,L]$, $L<\pi/2$, scalar noise $\eta$ gives a midrange error at most $\eta\sec L\,H_{\max}/H_{\min}$. Suppose the same catalogue permits $c=0$ and both signs of $|e|\le E$, with all drifts still in $[-L,L]$. If $\eta\le\lambda H_{\max}E$, take $e=\pm\eta/(\lambda H_{\max})$. Both choices admit the same records at every label. Their midranges are separated by at least $2\eta H_{\min}/H_{\max}$. In this catalogue $L=O(\kappa)$ and $H_{\max}/H_{\min}=1+O(\kappa^2)$, so even the complete catalogue cannot improve the leading noise coefficient of $1$. [Two-reference noise constant](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7275572711)

The interpolation also works with bounded ordinate errors when the set of labels is known. Compute ratios and weights from the representative values $\widehat d_i,\widehat H_i$, with $\widehat H_i>0$. Let $\nu_d,\nu_H$ bound the errors in $d_i,H_i$, and put $Q=\widehat H_{\max}/\widehat H_{\min}$. The midrange error is at most $Q\eta\sec L+(1+Q)\lambda(|1+c|\nu_d+|e|\nu_H)$. The extra term accounts for the phase residual from replacing each coefficient row, as well as the same residuals at the reference labels accumulated with nonnegative weights. The gap between the extreme ratios does not enter this bound. If each ordinate has error at most $\rho$, then $\nu_d,\nu_H\le2\rho$. In the fixed-$\lambda$ zero catalogue above, $|c|=O(\kappa)$, $|e|=O(\kappa/T)$, and $H_i=4T+O(T\kappa^2)$. Thus $\rho,\eta=O(\kappa^2)$ give $Q=1+O(\kappa^2)$ and suffice for the required angle precision. Membership of labels at the window boundaries requires a separate check. [Error propagation from interval ordinates](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7275748565)

Labels near a window boundary can also change the midrange. Let $B\ne\varnothing$ be the guaranteed labels and $P$ the possible labels. Suppose each possible phase is enclosed by an interval of radius $U$ around its representative value. If the possible labels lower the smallest representative phase by $M_-$ and raise the largest by $M_+$, the midrange error is at most $U+(M_-+M_+)/4$. The lower endpoint averages the least lower bound over possible labels and the greatest lower bound over guaranteed labels. The upper endpoint averages the least upper bound over guaranteed labels and the greatest upper bound over possible labels. Their midpoint gives the stated error bound. [Derivation for uncertain window membership](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7276210956)

Take Platt's ordinate band $(44320,44643]$ and the difference windows $[1/4,7/20]$ and $[9/20,11/20]$. Label ordered zero pairs by the six-prime cosine signs of §38.18. For earlier and later gate labels $3,1$, the two windows contain one pair each, with indices $(55645,55646)$ and $(55645,55647)$. Let $d_\ell,d_h$ be their representative differences and use nominal phase $d-2/5$. At the certified ordinate radius $10^{-30}$, membership is fixed and the representative midrange is about $0.03031724$, with error at most $2\cdot10^{-30}$ around the exact representative value. If the observation model widens each ordinate interval to radius $\rho=1/500$, the lower pair can cross $7/20$ while the higher pair stays in its window. Shift the shared early ordinate by $+\rho$ and both later ordinates by $-\rho$ to reach the lower midrange endpoint. Reverse all three signs to remove the lower pair and reach the upper endpoint. Both assignments share the reported intervals, so the exact worst midrange error is $2\rho+(d_h-d_\ell)/4\approx0.04541165$. This finite calculation uses the certified zero table. The asymptotic windows above use the critical-line theorem [@thm-ou-ch03-imported-rh] and the shifted test. [Data, interval replay, and witnesses](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7277054980)

The same catalogue compares the action of one and two gates on the fibers. Write a gate as $F(q)=AqB^{-1}$. For two gates the right factor $B$ is the later right factor times the earlier one. The inputs $q,qi$ share an $i$-Hopf fiber. After applying the gate, the chord distance between their $i$-Hopf readings is $\lVert mim^{-1}-i\rVert$, with $m=BiB^{-1}$. A single native gate gives only $\pm j,\pm k$, so its chord distance is always $2$. With two gates, $m=\pm i$ preserves the full fiber equivalence, gives chord distance $0$, and induces $\pm\operatorname{Ad}_A$ on the base sphere. The other four directions still give distance $2$. Of the $28$ low-window pairs, $6$ keep the axis orientation and $10$ reverse it. Of the $64$ high-window pairs, $15$ keep it and $17$ reverse it. The boundary example with labels $(3,1)$ gives $+j$ in both windows and hence distance $2$. These criteria concern the fixed-axis readings. A comparison of the spacetime clocks requires the corresponding clock quantities. [Gate order, orientation, and rational replay](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7277390557)

Adding the clock tests how the two equivalences are related. Use the [logarithmic shortest-arc clock](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-projective-clock-sign). For the three spinors $q,q_1,q_2$, write $a=\langle q,q_1\rangle$ and $b=\langle q_1,q_2\rangle$ for adjacent overlaps, and $c=\langle q,q_2\rangle$ for the direct overlap. When $0<a,b<1$ and $0<c\le1$, the split-minus-direct clock difference is $K\log(c/(ab))$. It vanishes exactly at a right junction because $c-ab$ is the numerator of the inner product of the middle tangent directions. At the single preparation $q=(2+4i-2j-5k)/7$, the gate sequences $455\to65$, $91\to5005$, $22\to78$, and $78\to195$ from the same finite catalogue give, respectively, fiber equivalence only, both equivalences, clock equivalence only, and differences in both readings.

Keep the gate sequence $91\to5005$, whose composite right factor is $i$. Replacing $q$ by its same-fiber representative $qi$ preserves the initial and final Hopf readings and the direct overlap $36/49$. The two leg overlaps change from $(6/7,6/7)$ to $(3/7,12/49)$, changing the clock difference from $0$ to $K\log 7$. Thus the same initial and final Hopf directions and direct clock reading admit two different split clock readings. [Four gate sequences and the same-fiber witness](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7277706156)

The same endpoint records accommodate the whole phase fiber $qe^{i\phi/2}$, with $\phi$ taken modulo $2\pi$. In the coordinate $t=\tan(\phi/2)$, the two leg overlaps have product

$$
p(t)=\frac{252+102t+136t^2+69t^3+36t^4}{343(1+t^2)^2}.
$$

Both legs remain acute and nonzero, and the direct overlap stays at $36/49$. Write $G(\phi)=K\log((36/49)/p(t))$. The global extrema of $p$ put the range of $G$ at approximately $K[-0.02704105,2.43173688]$. The same endpoint records admit both extremizing phases, so half the range bounds the worst absolute clock error from below. Its midpoint attains that bound, about $1.229389K$. [Interval replay on the full fiber](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7277874679)

The full intermediate $i$-Hopf direction resolves the hidden phase. Let $x$ be the first gate's output on $q$. Its right factor sends $i$ to $k$ by conjugation, so the output with phase $\phi$ is $xe^{k\phi/2}$. Its $i$-Hopf reading is $u\cos\phi+v\sin\phi$ on the calibrated unit circle, with $u,v$ orthonormal. A fixed scalar projection gives at most a shifted cosine and leaves a reflection ambiguity. The first two harmonics of this $p$ have no common reflection axis, so every single scalar merges some phases with different clocks. Two projections with independent restrictions to the circle plane determine the full direction.

If the instrument supplies one noiseless fixed linear projection at axis angle $\alpha$, a common reading has phases $\alpha\pm s$. Taking the midpoint of their clock values gives a worst error of $K\max_{0\le s\le\pi}|\log(p(\alpha+s)/p(\alpha-s))|/2$, with $p$ written as a function of phase. A rational semicircle grid checks the clock differences of matching reads, and the slope bound covers the intervals between grid points. Over all axes, the best worst error lies strictly between $0.149K$ and $0.152K$. The lower bound uses a pair of witnesses at each grid axis, and the upper bound uses the axis angle $2\arctan(129/500)$. [Single-scalar worst error and exact comparisons](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7279646654)

Give the full intermediate direction a Euclidean error radius $\eta$. Two phases can share a report exactly when their shorter angular distance is at most $\delta=2\arcsin(\min\{1,\eta\})$, by the unit-circle chord and the intersection of the two error balls. For each feasible report take the midpoint of its compatible clock values. The worst absolute error is exactly $\tfrac12\max_{d(\phi,\psi)\le\delta}|G(\phi)-G(\psi)|$, where $d$ is shorter angular distance. For small $\eta$ this is $K L\eta+O(K\eta^3)$, with $L=\max_\phi|G'(\phi)|/K\approx1.639168059$. Integrating the derivative along the short arc gives the upper bound. Phases on either side of a maximum-slope point share a report and give the lower bound to the same order. [Intermediate readout and noise gain](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7279420292)

Two scalar readings with separate error bounds let us compare axis choices in the same clock loss. Write $x(\phi)=(\cos\phi,\sin\phi)$ in the circle plane and use two nonparallel unit axes $d_1,d_2$. Each reading has absolute error at most $\eta$. Put $\tau(\mu)=\max_j|d_j\cdot x'(\mu)|$. The endpoints $\mu\pm h$ of a short arc can share a report exactly when $\sin h\,\tau(\mu)\le\eta$, since the two scalar differences are $2\sin h\,d_j\cdot x'(\mu)$. The midpoint of the extreme compatible clock values attains the exact worst error

$$
E(\eta)=\frac12\max_{\mu,\ 0\le h\le\arcsin(\min\{1,\eta/\tau(\mu)\})}|G(\mu+h)-G(\mu-h)|.
$$

For fixed axes, symmetric expansion gives $E(\eta)=KS\eta+O(K\eta^3)$, where $S=\max_\mu |G'(\mu)|/(K\tau(\mu))$. Since unit axes give $\tau\le1$, we have $S\ge L$. Take the tangent at the maximum-slope phase as the first axis. The second can be perpendicular or can make an angle with cosine $5/13$ and sine $12/13$ with the first. Both attain $S=L$ for this clock. The rational interval replay checks that at least one axis provides the required slope bound on every part of the phase circle. [Two-scalar error and axis certificates](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7280819156)

On a single-axis carrier spanning $\mathbb R^3$, suppose a candidate ternary transport satisfies cancellation and ternary associativity in the first law of AXIOM-Ω in OMEGA MATH §1.3. Fixing an origin $e$ gives the group law $x*z=[x,e,z]$. If the fidelity $(1+u\cdot v)/2$ also satisfies bilateral invariance in the second law, the group's left and right translations become commuting orthogonal actions. The orthogonal centralizer of a rotation other than the identity or a half-turn is abelian. If every nonidentity orientation-preserving right translation is a half-turn, any two distinct half-turns have perpendicular axes and their common centralizer is again abelian. When the orientation-preserving subgroup has at most two elements, the entire group has order at most four. All three cases force the group to be abelian, which rules out the third law's outer-slot noncommutativity. These geometric arguments are independent of RH. [Single-axis error and two-axis fibers](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7271107481) · [Obstruction for bilateral fidelity](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7271232412)

Uniform averaging over these double gates gives an exact memory statistic. Expand a real-linear observer in the sixteen maps $L_aR_b(q)=aqb$ for $a,b\in\{1,i,j,k\}$. Bilateral conjugation rotates the left and right imaginary units independently. The four even signed versions of each cyclic shift have zero mean rotation. Among the permitted double gates the right side is uniform over the four even signs. The left side independently covers those four signs uniformly for each cyclic shift. Hence the average conjugate of an observer $A$ is $(\operatorname{tr}A)I/4$. A rank-two memory plane therefore has mean share $1/2$ on every unit input. Uniform averaging over the single native gates gives the same result.

## Reading two CKM probabilities with two or three clock harmonics {#sec-ou-appa-ckm-harmonic-means}

**`MODEL`** In the calibrated six-face model of Chapter 12 the height $g$ enters the two CKM probabilities through $c=C\cos\phi$, where $C=816/\sqrt{667443}$ and $\phi=(\theta_{804}-\theta_{724})g$, with $\theta_d=\arccos(1-d/1734)$. The drive continues through the whole angle at every height. **`ARGUED`** With actual spatial rotation angles $\alpha=j\phi$ and $\delta$ about the $x$ and $y$ axes, respectively, the $yy$ reading of $R_y(\delta)R_x(\alpha)$ equals $\cos\alpha$ for every $\delta$. Thus a fixed phase origin and normalization give $m_j=\mathbb E_\nu\cos(j\phi)$, with $m_0=1$. A frequency offset $\Delta\omega$ changes the first rotation by $jg\Delta\omega$ and requires its own calibration. [Two-axis readout](ch03-s04-s04-prime-frequency-clock-filters.md) · [Six-face model](ch12-shared-arithmetic-clock.md)

**`CERT`** Multiply each row by $(1,m_1,\ldots,m_n)$ and divide by $10^{17}$. The last column bounds the pointwise approximation error for exact readings with the six-face model calibrated at any height in the interval below. The same bounds hold after averaging under any flavor law $\nu$. **`ARGUED`** If each measured mean has absolute error at most $\epsilon$, add $0.000911497\epsilon$ for the up row or $0.000781507\epsilon$ for the charm row. These factors bound the sums of the absolute nonconstant coefficients in either degree.

| Quantity | $n$ | Constant | $m_1$ | $m_2$ | $m_3$ | Error below |
|---|---:|---:|---:|---:|---:|---:|
| $\mathbb E_\nu\lvert V_{ub}\rvert^2$ | 2 | 91523392902452 | −91143526741350 | −6115759429 | — | $2.239\times10^{-12}$ |
| $\mathbb E_\nu\lvert V_{cb}\rvert^2$ | 2 | 97695580352502 | 78143873795638 | 6754972061 | — | $3.961\times10^{-12}$ |
| $\mathbb E_\nu\lvert V_{ub}\rvert^2$ | 3 | 91523392902452 | −91143526741350 | −6115759418 | −223792 | $1.14\times10^{-16}$ |
| $\mathbb E_\nu\lvert V_{cb}\rvert^2$ | 3 | 97695580352502 | 78143873795638 | 6754972068 | 396001 | $7.24\times10^{-17}$ |

**`MODEL`** Write the reference matrix $Y(c)$ in the up-quark mass basis $(u,c,t)$ ordered by increasing mass. Let $V_0$ be the standard CKM matrix with exact sines of $\theta_{12},\theta_{23},\theta_{13}$ and CP phase $(0.22501,0.04183,0.003732,1.147)$, with phase in radians. Use the down-type Yukawa singular values at calibration $y=(0.0000135,0.000268,0.01401)$. Set $B_{ij}=(V_0)_{ij}y_j\,\overline{(V_0)_{jj}}/|(V_0)_{jj}|$ and fix $Y_{ii}=B_{ii}$. Put $s=e^{i\arccos(c)/3}$. For $i\ne j$, take $(u_s,v_s)=(s,\bar s^2)$ if $i-j\equiv1\pmod3$ and $(\bar s,s^2)$ otherwise. Set $Y_{ij}=a_{ij}u_s+b_{ij}v_s$, with the unique real coefficients fixed by $Y_{ij}(c_*)=B_{ij}$ at $c_*=C\cos((\theta_{804}-\theta_{724})\gamma_{11661})$. [Reference matrix calibration](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-chiral-neutral-flavor-phase.py#L38-L86)

**`ARGUED`** Put $H=YY^\dagger/(0.01401)^2$ and write its characteristic polynomial as $p(t)=t^3-e_1t^2+e_2t-e_3$. When the largest eigenvalue $t$ is positive and simple, the first two diagonal entries of its spectral projector are the two probabilities. They equal $[(H^2)_{ii}+(t-e_1)H_{ii}+e_3/t]/p'(t)$. The table uses the polynomial basis $T_j(x)=\cos(j\phi)$ for $x=\cos\phi$.

**`CERT`** Use the exact decimal endpoints $(a,b)=(11282.45619319082459115659611507693504937,\,11282.45619319082459115659611507693504938)$. At 256-bit precision, Python-flint 0.9.0 verifies that the imaginary part of `acb.zeta_zero(11661)` lies strictly in $(a,b)$. Applying `arb.zeta_nzeros` at the endpoints gives the cumulative positive-ordinate counts $N(a)=11660$ and $N(b)=11661$, counted with analytic multiplicity, so the enclosed zero is simple. The model error bounds use the exact parameters above and hold for any calibration height in $[a,b]$. The archived replay uses the enclosure of the indexed zero. To replay the full-interval checks, substitute an Arb enclosure of $[a,b]$ for the height inside `singlet(11661)` before constructing the reference matrix, and keep the printed estimator coefficients fixed. The probability calculation divides $x\in[-1,1]$ into 1024 equal cells. On each it checks $p(0.85)<0<p(1.15)$, $p'>0$ on $[0.85,1.15]$, and $p''(0.85)>0$, isolating a simple positive largest eigenvalue. It encloses the residual and its first derivative at each midpoint and the second derivative on the whole cell to obtain the tabulated bounds. [Calibration height in the pinned model](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-chiral-neutral-flavor-phase.py#L13-L17) · [Spectral projector and largest-eigenvalue checks](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-two-ckm-probabilities.py#L37-L58) · [Harmonic and four-phase replay at the indexed zero](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7294369003)

**`ARGUED`** When arbitrary phase laws are allowed, take base weights $1,2,2,1$ at $\phi=k\pi/3$ for $k=0,1,2,3$ and normalize the even and odd indices separately. Both laws give $m_1=m_2=0$. For each observable, take half the absolute difference between the two mean probabilities. Any rule using only $m_1,m_2$ incurs at least that much error on one of the laws. **`CERT`** An Arb interval calculation at the four phases using the same calibration interval gives absolute half-gaps above $2.2379\times10^{-12}$ for up and $3.9600\times10^{-12}$ for charm. **`OPEN`** Sharpness on selected zeta ordinates remains open.

**`MODEL`** For the signed Jarlskog invariant $J$, use the intrinsic flavor angle $\beta=\arccos c$ on the reference branch $e^{i\beta/3}$. A probe calibrated to $j\beta$ supplies $s_j=\mathbb E_\nu\sin(j\beta)$. The first arm for $m_j$ turns through $j\phi$.

**`ARGUED`** Use one-based indices and write $H=V\operatorname{diag}(\lambda_1,\lambda_2,\lambda_3)V^\dagger$ in the up-quark mass basis above. For unitary $V$ and real eigenvalues $\lambda_1<\lambda_2<\lambda_3$, the CKM quartet convention $J=\operatorname{Im}(V_{12}V_{23}\overline{V_{13}V_{22}})$ gives

$$
J=\frac{\operatorname{Im}(H_{12}H_{23}H_{31})}{(\lambda_2-\lambda_1)(\lambda_3-\lambda_1)(\lambda_3-\lambda_2)}.
$$

The formula follows from the frozen cycle identity `down_cycle_im` by shifting to one-based indices and dividing by the positive Vandermonde product. The denominator is the positive square root of the discriminant of $p$. Reversing the cycle conjugates the product and flips its imaginary part. Conjugating the flavor branch also reverses the sign of $J$. For the reference matrix the numerator equals $\sin\beta\,Q(c)$ with $\deg Q\le3$. After factoring out $\sin\beta$, the estimator uses $\sin\beta\,U_{j-1}(\cos\beta)=\sin(j\beta)$. [Frozen cycle identity](https://github.com/the-omega-institute/trureturing/blob/a93ac745c3afb58d6ec61d9a0a8ba002948f43b7/D5/S3/Quantum/Gauge/KobayashiMaskawaJarlskogRigidity.lean#L483-L485) · [Reference readout sign convention](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-chiral-neutral-flavor-phase.py#L48-L64)

**`CERT`** Using the same calibration interval, Arb verifies that the discriminant of $p$ is positive on each of 1024 equal cells covering $c\in[-1,1]$ and encloses the residual after factoring out $\sin\beta$. The estimate $(1573280984609831s_1+214106105710785s_2-2451200400255s_3)/10^{19}$ for $\mathbb E_\nu J$ has absolute error below $6.11\times10^{-9}$ for exact readings. [Signed readout replay at the indexed zero](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7294369003)
