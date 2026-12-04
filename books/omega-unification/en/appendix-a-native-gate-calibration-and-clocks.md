# G.7 Calibration and Clocks for Native Gate Paths

A native gate acts on a unit quaternion spinor. Of the $4096$ ordered pairs of native gates, $640$ agree on every input with a single gate. The [right-turn construction and pair classification](appendix-a-rational-orthogonal-gates.md#sec-ou-rational-orthogonal-gates) give the gate convention and the integer example used below. A return test applies a word expected to close and measures the discrepancy at its endpoint. <a id="ou-native-right-corner-order"></a>[Comparing two right-corner loops](appendix-a-cayley-label-information.md#ou-native-corner-holonomy) gives identical clock readings and a nonzero frame rotation.

## Rational bounds for the twelve frame rates {#ou-fixed-sample-rational-data}

For the [binary frame experiment](ch03-s04-s16-individual-gate-word-frequencies.md#ou-native-frame-binary-trial-count), the ordered rates satisfy $a_i/10^{26}<p_i<(a_i+1)/10^{26}$. The lower and upper sample sizes are $n=4{,}582{,}255{,}514$ and $n+1$. At the upper sample size a report count equal to the $i$th boundary assigns the lower of the two adjacent frames with probability $u_i/2^{32}$. The cumulative probability of a decision on the lower side of this boundary is $\Pr(S<k_i)+(u_i/2^{32})\Pr(S=k_i)$ for $S\sim\operatorname{Bin}(n+1,p)$. Subtract consecutive cumulative probabilities to obtain each frame's success rate. For the lower bound the adjacent weighted likelihoods are equal at every listed boundary, so the Bayes success is independent of which side receives a tie.

| Frame rank $i$ | $a_i$ | Boundary at $n$ | Boundary at $n+1$ | $u_i$ |
|---:|---:|---:|---:|---:|
| 1 | 37474286621219397570872910 | 1717221462 | 1717221462 | 3314735365 |
| 2 | 37478702370317716941444624 | 1717423805 | 1717423805 | 3807099708 |
| 3 | 37490859397344857613443064 | 1717980874 | 1717980874 | 2109923279 |
| 4 | 37494254005459643023191109 | 1718136732 | 1718136733 | 38961684 |
| 5 | 37496890253139004496988327 | 1718265484 | 1718265484 | 3929160984 |
| 6 | 37499497517018848936441269 | 1718399238 | 1718399238 | 3070147203 |
| 7 | 37502347115601627953650779 | 1718557969 | 1718557969 | 2199389337 |
| 8 | 37505819920326644054481727 | 1718707129 | 1718707129 | 3863121874 |
| 9 | 37509066676868855308884098 | 1718865303 | 1718865300 | 483262872 |
| 10 | 37512514303326691079549220 | 1719038403 | 1719037667 | 2222614806 |
| 11 | 37516308822314906852589541 | 1719185043 | 1719178242 | 3214909028 |
| 12 | 37519452997061806168463326 | — | — | — |

## Calibrating the two gate components

`CERT` Does checking every native two-to-one gate identity on every input calibrate transport along longer paths? Give each gate the sign $\sigma\in\{-1,1\}$ obtained by multiplying the six imaginary signs of its left and right trigrams. Join the two instructions and their replacing gate by edges for every valid identity. Among all $64^2$ ordered gate pairs, the $640$ identities give two connected components, each containing $32$ gates and $320$ identities, one for each value of $\sigma$. To reproduce the count, multiply the quaternion pairs. For $H_a$ followed by $H_b$, compare $(L_bL_a,R_bR_a)$ with each native pair, allowing a simultaneous sign change. From any address the resulting edges reach precisely the addresses with the same sign.

`ARGUED` In the $\sigma=-1$ component replace every gate by $WHW^{-1}$ for one change of coordinates $W$, retaining the original calibration in the other component. Every identity still holds at every input because its three gates belong to a single component. For an explicit isometry take $W(q)=e^{ti}q,\ \tan t=1/10$. Gates $30030,14$ and their replacement $910$ all have $\sigma=1$, so the right-turn example with matching endpoints in this appendix gives the same readings under both calibrations. Now execute $1001,1,30,30030$ in chronological order. Its original product is the identity. The new product acts by left multiplication by

$$
K=\frac{9900-990i+2101j-810k}{10201}.
$$

Applying the four gates to the quaternion basis checks the product. For every unit input, the signed AXIOM-Ω score against the expected endpoint falls short of $1$ by $301/20402$. Repeating the mixed circuit $N$ times produces endpoint chord error $2|\sin(N\arccos(9900/10201)/2)|$. This mixed circuit supplies a calibration measurement independent of the table of two-to-one identities.

### Calibration circuits for the left frame {#ou-native-left-frame-four-gate-circuits}

<a id="ou-protocol-four-body-diagonals"></a>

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

See [Three-label score thresholds across the projective seam](appendix-a-window-cutoffs-and-path-memory.md#ou-wrapped-fold-algebraic-score) in the spectral-cutoff appendix.

### Bounding the score threshold with a finite report grid and zero cutoff {#ou-wrapped-fold-margin-certificate}

See [Bounding the score threshold with a finite report grid and zero cutoff](appendix-a-window-cutoffs-and-path-memory.md#ou-wrapped-fold-margin-certificate) in the spectral-cutoff appendix.

### The decision threshold with two noisy reference scores {#ou-wrapped-fold-noisy-references}

See [The decision threshold with two noisy reference scores](appendix-a-window-cutoffs-and-path-memory.md#ou-wrapped-fold-noisy-references) in the spectral-cutoff appendix.

## Finite-precision return tests

- [Finite-precision return tests](appendix-a-native-frame-return-tests.md#ou-app-native-finite-precision)
- <a id="ou-rational-quarter-turn-resolution"></a>[Rational axis denominators and frame resolution](appendix-a-native-frame-return-tests.md#ou-app-native-rational-quarter-turn-resolution)

## Recovering a prime phase from click parity {#ou-app-retained-click-prime-phase}

In this model with a common positive retention rate across frequencies, a zero-frequency measurement gives the calibration scale. Dividing the complex combination of three population parity means at the target frequency by that scale recovers the complex phase of the height distribution. Fix $n\ge2$, draw a height $\gamma$ from a stationary law $\mu$ and, independently, a uniform index $j\in\{0,\ldots,n-1\}$. Set $\theta=u\gamma+2\pi j/n$. At each gap retain the entire pair $(\gamma,j)$ with probability $\rho$, otherwise drawing a fresh pair from the same product law. The initial state, retention coins and fresh draws are jointly independent. Given the hidden trajectory, clicks are conditionally independent with success probability $(1+\cos(\theta-\beta))/2$ and a fixed offset $\beta$ throughout each record.

::: {.theorem #ou-binary-history-leading-moment lean="D5/S3/Observer/Conditioning/BinaryHistoryMomentParity.word_parity"}
In the binary-history moment recurrence for retention and redraw, take real moment sequences $M,N$ and a real parameter $\rho$. If $M_k=N_k$ for $0\le k<n$, the values assigned to every binary word of length $n\ge1$ differ by $\rho^{n-1}(-1)^{\#\mathrm{failures}}(M_n-N_n)$. In the probability model above the sequences contain the moments of the latent success probability and a word specifies an ordered event.
:::

::: {.proof}
A success increments the index of the weighted moment. A failure subtracts the incremented moment from the original one. Every redraw factors the record into shorter runs, whose lower moments agree. The leading term comes from retaining the state in all $n-1$ gaps, with a negative sign for each failure. The full proof is checked by the Lean kernel.
:::

Let $S(\beta,u)$ be the expectation of $(-1)^{\#\mathrm{failures}}$ in a length-$n$ record. For offsets $\beta_j=2\pi j/(3n)$, put $\zeta=e^{2\pi i/3}$ and $Z(u)=\tfrac23\sum_{j=0}^2\zeta^j S(\beta_j,u)$. In a retained run of length $k<n$, averaging $\cos^k(\theta-\beta)$ over the angular grid leaves only an offset-independent constant. With no redraw throughout the record, the harmonics at $\pm n$ each have coefficient $2^{-n}$. The three-point sum cancels the constant and the conjugate term, giving $Z(u)=(\rho/2)^{n-1}\int e^{inu\gamma}\,d\mu(\gamma)$. For $\rho>0$ the zero-frequency reading gives $\rho=2|Z(0)|^{1/(n-1)}$, and $Z(\log p/n)/Z(0)$ recovers $\mathbb E[p^{i\gamma}]$. If each real reading has absolute error at most $\tau$, the combination has error at most $e=4\tau/3$, with equality possible. If both combinations satisfy this bound and $e<\alpha=(\rho/2)^{n-1}$, the complex ratio has error at most $2e/(\alpha-e)$. Compare the [five-class matched preparation in C.7.2](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#ou-native-ordered-midpoint) with the uniform scan on $[992,1008]$. At positive zeros 644, 649, 651, 652 and 653, the matched weights are approximately $(0.07242063342,0.29095264102,0.01025586952,0.25511039873,0.37126045731)$, respectively. For these preparations the largest absolute difference in phase average among the first six primes occurs at $p=3$ and is about $0.598054941491856192$. [Three-angle formula, zero-frequency calibration and interval checks](https://github.com/the-omega-institute/trureturing/issues/38242#issuecomment-7339957516)

Suppose the heights are known to be zeros 644, 649, 651, 652 and 653. Their five normalized weights have four free parameters. For any two of the first six primes, the real and imaginary parts of both phase averages, together with normalization, determine all weights. Each of the fifteen determinants is nonzero. Measure input error by the largest complex modulus among the errors in the calibrated phases, and output error by the largest absolute error among the five weights. Of the prime pairs, $(2,11)$ gives the lowest optimal linear reconstruction factor, about $1.35859444$. With all six phases, the optimal factor for an exact real-affine reconstruction on the known five-point support with total mass one lies strictly between $0.9222071194$ and $0.9222071200$. Feasible zero-sum weight perturbations provide the lower bound and dual norms of linear functionals on the six complex readings provide the upper bound. This norm estimate bounds the linear part of the affine estimate for each coordinate. Projecting an inconsistent noisy result onto the probability simplex requires its own error bound. [Invertibility for fifteen prime pairs](https://github.com/the-omega-institute/trureturing/issues/38242#issuecomment-7340306525) · [Primal and dual bounds for the six-prime reconstruction](https://github.com/the-omega-institute/trureturing/issues/38242#issuecomment-7340715140)

## Scheduling with smoothed prime powers {#ou-smoothed-prime-power-native-scheduling}

Use the registered slope diamond $d(s)=(\sigma_xas,\sigma_yb(1-s))$, where $s$ is the probability of selecting the cosine setting and $L$ is the gain floor in the two-reference calibration. [Address rounding and score thresholds](appendix-a-window-cutoffs-and-path-memory.md#ou-native-64-label-slope-grid)

Take $X>3$ and assign the 64 odd classes modulo $128$ to addresses by $2j+1\mapsto j$. Independently draw an odd integer $m\le X$ with weight $\Lambda(m)(1-m/X)$. The weight is supported on odd prime powers. Write $W_\chi=\sum_{m\le X}\Lambda(m)(1-m/X)\chi(m)$ for the Dirichlet characters modulo $128$. The principal character gives the total mass $W_0>0$. Write $\mu_X$ for the resulting address distribution. Character orthogonality gives, for each set $A$ of $k$ addresses,

$$
\begin{aligned}
\mu_X(A)-\frac{k}{64}
  &=\frac{\sum_{\chi\ne\chi_0}W_\chi\sum_{r\in A}\overline{\chi(r)}}{64W_0},\\
\left|\mu_X(A)-\frac{k}{64}\right|
  &\le \frac{\sqrt{k(64-k)}}{64}E_X,\qquad
E_X=\frac{\big(\sum_{\chi\ne\chi_0}|W_\chi|^2\big)^{1/2}}{W_0}.
\end{aligned}
$$

In the first line, identify $A$ with its odd residue classes. Dividing the principal term by the same total mass gives exactly $k/64$. The second line uses the squared norm $64k-k^2$ of the nonprincipal character coefficients. For example, select the 32 addresses with residues $1$ modulo $4$. Their bias is exactly $W_{\chi_4}/(2W_0)$, where $\chi_4$ is the lift to modulus $128$ of the nonprincipal character modulo $4$.

A single linear smoothing gives the zero term a denominator $\rho(\rho+1)$. For a primitive character, divide Ethan S. Lee's integrated explicit formula in §4 before equation (22) by $X$. The nontrivial-zero term is $-\sum_\rho X^\rho/[\rho(\rho+1)]$. The remaining residues and trivial zeros contribute $O(1+\log X)$ at fixed conductor, alongside $X/2$ from the pole in the zeta case. Each nonprincipal primitive conductor has the same prime divisor $2$ as $128$, so lifting preserves its weighted sum exactly. For the principal character, removing powers of $2$ from the zeta sum costs at most $\log X$. Frozen classical RH and Dirichlet GRH put the nontrivial zeros of zeta and the nonprincipal primitive $L$-functions, respectively, on the critical line. Zero counting at fixed conductor makes the reciprocal denominators absolutely summable. Thus $W_0=X/2+O(\sqrt X)$, nonprincipal $W_\chi=O(\sqrt X)$, and $E_X=O(X^{-1/2})$. [Integrated explicit formula and zero counting](https://arxiv.org/pdf/2301.13457#page=15) · [Frozen classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [Frozen Dirichlet GRH](lean:D5/S3/Zeros/GRH.LFunction_eq_zero_re)

Round a continuous optimal weight $s_*$ to $k/64$ and use the actual weight $\mu_X(A)$ of the selected set. The score-error threshold loses at most

$$
\frac{LC}{2}\sqrt{a^2+b^2}
\left(\left|s_*-\frac{k}{64}\right|+\frac{\sqrt{k(64-k)}}{64}E_X\right)
$$

against the continuous optimum. Here $C=1$ for full circular distance and $C=\sin(h/2)$ for a single lift of known orientation. The empty and full sets realize the pure settings exactly. The bound uses a label draw independent of both the candidate state and the arithmetic score sample. At $X=4096$, rational enclosures of the logarithms give $0.179029<E_X<0.179031$. The weight of the residues $1$ modulo $4$ exceeds $1/2$ by between $0.000383$ and $0.000384$. [Arithmetic scheduling derivation and interval check](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7308792211)

### Residue labels that preserve the change-of-line shells {#ou-native-gate-shell-residues}

To distinguish the change-of-line shells, register the addresses so that the residue retains the mask of changed lines. Encode the two trigrams by three-bit addresses $a,b$. Put $t=a\mathbin{\mathrm{xor}}b=t_0+2t_1+4t_2$, $p=(t_0+t_1+t_2)\bmod2$, and $u=t_1+2t_2$. Register the pair as $r=(-1)^p5^{4a+u}\pmod{128}$. Since $5$ has order $32$ modulo $128$, $r$ determines the sign $p$ and exponent $4a+u$, which recover $a,b$. Modulo $4$ reads parity and modulo $16$ reads the whole mask $t$. The four shells $d_H=0,1,2,3$ correspond respectively to residues $\{1\},\{7,11,15\},\{5,9,13\},\{3\}$ modulo $16$. Each odd class modulo $16$ has eight lifts modulo $128$. Modulo $8$ and smaller powers of two, every such fiber contains at least sixteen addresses. The eight pure doubled hexagrams thus force $16$ as the smallest power-of-two modulus that distinguishes all four shells. [Change-of-line stratification of the 64 bilateral rotors](https://github.com/the-omega-institute/trureturing-books/blob/79d3970974ce7dee229c07d4cde7ede2198725a3/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-3)

On the identity seed, the relative rotor's scalar fidelity is $\kappa=(1-d_H/2)^2$. With $H=\{r\equiv1\bmod16\}$ and $K=\{r\equiv1\bmod4\}$, write $\kappa=1_H+\tfrac14 1_{K^{\mathrm c}}$. Let $S$ be the sum of the six characters modulo $16$ other than the principal character and $\chi_4$. Orthogonality gives $S=8\,1_H-1-\chi_4$, so

$$
\kappa=\frac14+\frac18S,\qquad \kappa^2=\frac5{32}+\frac3{32}\chi_4+\frac18S.
$$

The parity character $\chi_4$ cancels in the mean fidelity and survives in the second moment. Under the same smoothed arithmetic weights, the deviation of the mean from $1/4$ is at most $\sqrt6/8$ times the Euclidean norm of the corresponding six values $W_\chi/W_0$, with each character lifted to modulus $128$. The weight bound above gives $O(X^{-1/2})$. At $X=4096$, rational enclosures place the mean deviation between $-0.001568299$ and $-0.001568298$. [Residue labels and fidelity moments](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7309212408)

**Recovering four shells from a prime window.** `MODEL` Fix the identity seed and use the positive-real-part representatives of both trigram rotors. The signed real part of the endpoint in shell $i$ is $x_i=1-i/2$ for $i=0,1,2,3$. Write $w_i$ for the shell masses. The three moments $m_j=\sum_i w_i x_i^j$ for $j=0,1,2$ allow the masses to vary along $u=(1,-3,3,-1)$. Take a fourth reading $y_Q=\sum_i w_i r_{i,Q}$, where $r_{i,Q}$ is the prime-window score for shell $i$. Put $D_Q=\sum_i u_i r_{i,Q}$. When $D_Q\ne0$, an absolute error $\epsilon$ in the fourth reading changes any shell mass by at most $3\epsilon/|D_Q|$. Small symmetric perturbations along $u$ inside the probability simplex attain the bound.

`ARGUED / CERT` Use the chapter's [smoothed prime-two readout](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-right-frame-rh-clock), with the shell label selecting the lag $s_i=L+3g+gx_i$. Both readouts use the same carrier $Y$, normalization $MS$, and actual zero spectrum counted with multiplicity. Halve the two triangular kernel widths from $(d,g)$ to $(d/2,g/2)$. At the four lags, both convolutions encounter only the prime power $2$. With the wider window its contribution is affine through the four values and cancels against $u$. With the narrower window the first two lags lie outside the support of the prime term and the last two lie inside it, adding $L/(36\sqrt2\,gMS)$ to $D_\infty$. The frozen classical RH theorem permits pairing the zeros on the critical line. An interval sum through $Q=11000$ and an absolute tail bound cover every $Q\ge4096$ and the full spectrum. The narrower window gives $3/|D_Q|<2827$, a reduction by at least a factor of $293$ in the same units. The error bound uses exact first three moments and the specified calibration from label to lag. [Prime contribution, cutoff enclosures, and spectral tail](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7330349425)

<a id="ou-native-parity-registration-averaging"></a>

[Parity-preserving registration averages](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md#ou-native-parity-registration-averaging-details)

<a id="ou-native-joint-registration-averaging"></a>

[Joint registration for signed scalar and squared fidelity](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md#ou-native-joint-registration-averaging-details)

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

[Single-side derivation](appendix-g-closed-gate-errors.md#ou-closed-error-exact-holonomy).

[Bilateral derivation](appendix-g-closed-gate-errors.md#ou-bilateral-closed-error-length).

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

On either side set $z=1-\cos\beta$ and $x=(n\cdot v)^2$, averaging over the four body diagonals. The commutator real part $b$ satisfies $1-b=9[2z(1-x)-z^2(1-x)^2]/8$. The moments $\langle x\rangle=1/3,\ \langle x^2\rangle\le7/27$ give $\langle b\rangle\le1-3z/2+2z^2/3$ and $\langle(1-b)^2\rangle\le3z^2$. For a true reading $D<0.57$, [the return-test angle bound](appendix-a-native-frame-return-tests.md#ou-app-native-finite-precision) gives $z_L,z_R<1/8$. Expand $D^2=2(1-\langle b_Lb_R\rangle)$, apply Cauchy's inequality to the product of the two deficits, and use $z_Lz_R\le Z^2/4$. This yields $D^2\ge P(Z)$ with $Z=z_L+z_R$. This polynomial increases on $[0,1/4]$. A common fixed spinor requires $\beta_L+\beta_R\ge\Delta$, so concavity of cosine gives $Z\ge2t$.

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

### A two-frame clock after a hidden gate {#ou-postgate-two-frame-progress}

`MODEL` Place an attitude sensor after one of the 64 gates. It reads two ordered, oriented orthogonal axes in calibrated native coordinates. Under standard horizontal Hopf transport, the outer semicircle and the S-arc start at $q_0=(1-j)/\sqrt2$ and end at $i q_0$ and $q_0j$, respectively. Two gates can give the same single frame at departure and arrival. Take $b=(1+i-j+k)/2$. For any left trigram $a$, the departure reading $a q_0\bar b$ equals the S-arrival reading $a(q_0j)\overline{bj}$. With initial right phase calibrated to zero, a noiseless gate tag can distinguish these events. `CERT` Enumeration of the full alphabet requires at least four tag values. With four through seven tags, the principal angular error per frame must be strictly below $60^\circ$ for guaranteed endpoint classification. Eight tags raise the sharp threshold to $90^\circ$. Within a tag class, the midpoint on a shortest rotation between the nearest departure and arrival attitudes gives the first common report. [Minimum tag count and endpoint error certificates](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7298753839)

`ARGUED` Save a reference frame at departure. The address and initial right phase can both be unknown if each stays fixed during a trial. Multiply the current attitude by the inverse reference on the right. The resulting rotation is represented by $a q(t)\bar q_0\bar a$. On the outer arc its angle is $\pi t$ and its axis is a native coordinate axis. On the S-arc the angle also increases strictly from zero to $\pi$, and the axis has at least two nonzero coordinates at every interior point. The axis selects the appropriate inverse angle function. Both inverses agree at the endpoints and together give a continuous progress reading. Angle alone gives the same value halfway along the S-arc and at about $0.56317$ of the outer arc.

`CERT` Whenever two true progress values differ by at least $1/180$, their relative attitudes are separated by more than $0.99^\circ$ for every choice of gates and routes. `ARGUED` Two explanations of the same pair of noisy frames can have relative attitudes at most $4\eta$ apart if each frame has angular error at most $\eta$. At $\eta=0.2475^\circ$, the midpoint of the feasible progress range therefore errs by less than $1/360$ in one trial. Drive the uniformly calibrated prime-two window of bandwidth parameter $Q=4096$ and total range $B$ with that estimate. Even with an additional absolute error of $B/360\approx1.18436\times10^{-5}$ per raw window reading, a common report implies a true progress difference below $1/90$. The geometric decoder can be checked directly. Expressing the prime window in terms of the actual zero ordinates uses the book’s frozen classical RH theorem and the explicit formula with its pole and gamma terms. [Continuous decoder and interval angular separation](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7298839800) · [Prime window calibration](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7298482544)

### Endpoint tangents and frame transport on routes with identical clock readings {#ou-transverse-route-transport}

Equal-length routes can share endpoints and clock readings. Endpoint tangents, the rotation angle around a closed path and the signed area read from a frame provide separate measurements. The [tangent and frame transport calculation](appendix-a-arc-body-transport.md#ou-equal-clock-route-frame-details) compares paths with one and two turns.

`ARGUED` Place a half-turn about the first coordinate axis beside a half-turn about the second. Both rotations have zero off-diagonal entries. All eight native right trigrams give the same readings on them, even though they send the first basis vector in opposite directions. A ninth reading can resolve this ambiguity. In the same registered orthonormal basis at the common base point, send a unit tangent $v$ around the loop. For transport $U\in SO(3)$ its inner product with the initial direction is $h_v(U)=v^TUv$.

Which direction resolves every rotation depends on how the probe is mounted. A single probe suffices with known registration. A common mounting and two independent mountings give different tolerances. [Probe direction, native readings and mounting tolerance](appendix-a-arc-body-transport.md#ou-native-tangent-probe-calibration)

**Measuring a transported time axis with two light beams at the station.** `MODEL / ARGUED` Draw the outer Taiji semicircle and the S of equal length in initial arclength coordinates on the two central great circles of the evolving double waist. Both travelers maintain the same local speed $v$ relative to the Gaussian observers, in units where light speed is one. Parallel transport the initial unit Gaussian time vector along each route using the Levi-Civita connection. At the station write each transported vector as $P=EN+p$, where the station is comoving with the Gaussian observers and $N=\partial_\tau$ is the future unit normal of the receiving slice. Normalize two opposite light beams to have momenta $N\pm j$ in the station frame. Their frequencies relative to $P$ are $E\mp p_j$. Subtracting the forward frequency from the backward frequency and dividing by two measures the signed component $p_j$. The apparatus must implement this comparison of velocities at a single event or reconstruct the corresponding inner products. Register the gate's $j$ axis with the vertical direction in the drawing. Use the unit-seed output $q=u_\alpha\bar u_\beta$ to aim a beam along $qk\bar q$. The six-prime product addresses $5,2$ give $+j,-j$, respectively. Each of these two directions occurs at eight addresses in the full table.

Let $\Delta p_T$ be the outer arc's vertical reading minus the S arc's, and let $T(L)$ be their common onboard time at initial total length $L$. Restart from the same time-reflection-symmetric field data at each size, so the central scale satisfies $A(-\tau)=A(\tau)$. If the central expansion scale $A$ has nonzero second derivative $u=A''(0)$, then $T(L)\Delta p_T/[T(2L)-2T(L)]$ tends to $2v/\pi^2$ in the short-arc limit. At the exceptional coupling where the second derivative vanishes and the fourth derivative is nonzero, the limit is $v(5\pi^2-16)/(2\pi^4)$. The first coefficient comes from the difference of the first moments of the vertical tangents $\cos\pi t,\cos 2\pi t$ in the arclength fraction $t$. The exceptional coupling picks out the third moments.

The same station can also measure a pair of right-angled tracks. One goes horizontally and then vertically for $L/2$ each. The other goes horizontally for $L/8$, vertically for $L/2$ and horizontally for $3L/8$. These travelers also reach the same event with equal elapsed times. Translate the pair to end at the station used for the Taiji drawing and measure their vertical difference $\Delta p_P$ with the same registration. The first and third tangent moments for the two drawings have determinant $3(53\pi^2-384)/(512\pi^4)>0$. Thus a directional signal survives even when the common coupling is retuned at every size. Optimize over a compact interval of admissible couplings containing the exceptional value in its interior. The smallest possible maximum of the two absolute readings is $(0.05086838530\ldots)v(L/v)^4+o((L/v)^4)$. Its coefficient uses the central fourth derivative supplied by the double-waist field equations. [Native addresses, beam frequencies, and the sharp coefficient with a replay](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7368723346)

### Registering continuous attitudes on the two equal-length arcs {#ou-continuous-gate-tag-registration}

The [common arclength parameter for the fiber clocks](appendix-a-hopf-fiber-clocks.md#ou-fiber-clock-finite-slew) lets the observer compare full attitudes throughout each route.

How closely can the two records agree if both routes use the standard horizontal lift and the observer reads an ordered pair of oriented orthogonal axes? **MODEL.** Start the outer semicircle and the S-arc at the same fiber phase and advance them by the same planar arclength. Use one fixed bilateral gate for both movies in a trial. A gate tag selects a fixed relative laboratory frame. Let $R_K$ be the smallest error per attitude report that allows the two interpretations to give the same continuous record at every address and every time. Measure error by the principal rotation angle in $SO(3)$ and allow $K$ tag values.

**ARGUED.** The continuous relative lift $T=q_S\bar q_O$ runs from $1$ to $k$. The left trigram $a$ sends the whole curve to $aT\bar a$, and the right trigram cancels. With a common frame for all gates, $R_1=90^\circ$. The tracks start together and some oriented endpoints are negatives of each other, so any registration is orthogonal to a true relative lift at some gate and time. Labeling the four possible directions of $ak\bar a$ permits a separate registration for each direction and gives $R_4=45^\circ$. [Continuous lifts and the frame midway between the endpoints](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7297675087)

The intermediate radii satisfy $56.8629^\circ<R_2<56.8631^\circ$ and $55.8432^\circ<R_3<55.8434^\circ$. A unit registration $L$ shared by a group of gates can attain a radius $R<90^\circ$ only if $L\cdot(aT\bar a)\ge\cos R$ along every lift in the group. A convex combination of sampled lifts with norm below $\cos R$ therefore excludes that assignment. For the upper bound, choose one frame per group and verify the overlap along both segments of the horizontal lift. The midpoint of the two registered attitudes then gives a common report at every time. The third tag value lowers the required error per report by at least $1.0195^\circ$. This comparison uses both the gate identity and the temporal order of the attitudes. Recording only the two endpoints discards that order. [Bounds for every tag assignment and a certificate for the entire movie](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7297930200)

**MODEL.** If each route has its own monotone time calibration, how can an observer check progress within the same trial? Let a single progress register drive the attitude and a spectral probe. Draw a positive height $h_j$ with probability $p_j$ from the [actual zero-spectrum clock](appendix-a-transfer-spectrum.md#ou-native-pell-link-reflection). At progress $t\in[0,1]$, read the survival mean $H(t)=\sum_jp_j e^{-h_jt/h_1}$. **ARGUED.** Convexity makes $H(v)-H(v+a)$ smallest at the end of the interval. With an absolute clock error $\epsilon$ per reading, the largest progress mismatch $a$ compatible with a common report therefore solves $H(1-a)-H(1)=2\epsilon$, saturating at one when the error reaches half the full clock range. The outer attitude turns through $\pi$ in $SO(3)$ per unit progress. Aligning the reports again at each S-arc time shows that the minimum attitude error per report can fall by at most $\pi a/2$ from its synchronized value. For $a=1/90$, half the terminal clock difference for the entire zero spectrum is about $0.000995982$. At a normalized clock error of at most $0.00099598$ per reading, the minimum two- and three-tag attitude errors still differ by more than $0.0195^\circ$. This guarantee uses the joint preparation of clock and attitude at the same progress. [Progress inversion, angular speed and the full spectral bound](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7298332809)

The same progress register can drive the [finite-band window at prime two](ch03-s04-s09-zero-readouts-and-prime-smoothing.md). Take $Q=4096$ and clock the trial by the signed reading $R_Q(x)$ of the actual zeros. This reading is strictly increasing on $[-2,2]$. Write $B=R_Q(2)-R_Q(-2)$ and set the window parameter to $x(t)=R_Q^{-1}(R_Q(-2)+Bt)$. With absolute error $\epsilon$ per window reading, a common report allows a progress difference of at most $2\epsilon/B$. To resolve progress to $1/90$, this calibration tolerates $\epsilon=B/180$. Every increasing calibration that covers the entire range must distribute $B$ across ninety equal progress steps. At least one step has a reading increment of at most $B/90$, so a larger error cannot guarantee the required resolution. Summing the $3573$ positive ordinates and their negative partners gives $B\approx0.0042637076513$ and an error bound of about $2.36872647\times10^{-5}$ per raw prime-window reading. [Prime-two contribution, optimal window calibration and finite-spectrum calculation](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7298482544)

The pre-gate position in the same trial can drive the progress register. In the unit chart, orient the outer semicircle and the S-arc from left to right. On the union of the two arcs the common arclength progress at $z\ne0$ is $T(z)=\arccos(-\Re z/|z|)/\pi$, with $T(0)=1/2$. For a progress difference $a\le1/2$, the minimum chord length between true positions on either route is exactly $\sin(\pi a)$. Given a Euclidean position error $\sigma<1/2$, return the midpoint of the range of progress values at all feasible arc points in the error disk. The worst error of this estimate is exactly $\arcsin(2\sigma)/(2\pi)$. Driving the prime-two window by this estimate and allowing error $\epsilon$ in each raw window reading gives a progress mismatch of at most $\arcsin(2\sigma)/\pi+2\epsilon/B$ for a common report. For example, at a position error of $0.01$, each window reading can still tolerate an error of $1.01145\times10^{-5}$ while retaining progress resolution $1/90$. The sensor uses the calibrated pre-gate chart and supplies only the scalar progress to the attitude instrument. [Chord distances on both arcs and the position error budget](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7298589778)

`ARGUED` Can a position sensor recover departure and arrival from shared outputs that are real analytic on an open neighborhood of the closed disk? Set $s=\pi t$, $c=-\cos s$ and $w=\sin s$. The outer route is $(c,w)$ and the S-arc is $(c|c|,-cw)$. The first half of the S-arc extends analytically as $(-\cos^2s,\cos s\sin s)$. This continuation remains in the disk and has period $\pi$. If the two routes give the same output at each time, the identity theorem forces that period on the continued outer readings as well. Each analytic output thus identifies $t=0$ and $t=1$.

Two rational polynomials suffice to recover progress on the interval with those endpoints identified. Put $n=x^2+y^2$ and take

$$
P=x^2+n-n^2,\qquad Q=xy(n^2-x^2)+(n-1)y .
$$

The outer route satisfies $n=1$, while the S-arc has $n=c^2$ and $x^2=c^4$. Both report $(c^2,cw^3)$. The first component gives $|c|$ and the second gives its sign when $0<|c|<1$. A single continuous scalar cannot be injective on the interval with identified endpoints, since the two circular arcs between its minimum and maximum each attain an intermediate value.

Within the same half of the traversal, the first component changes by at least $\sin^2|s-s'|$. For opposite halves, fold the two angles into $a,b\in[0,\pi/2]$. The absolute change in the second component is $\cos a\sin^3a+\cos b\sin^3b$. If both angles have the same nearest endpoint, their distances to it sum to $\pi d$, where $d=\min(|t-t'|,1-|t-t'|)$. The change in the second component is then at least $d^3/(2\sqrt2)$. If their nearest endpoints differ and one angle lies in $[\pi/6,\pi/3]$, the second component changes by at least $1/16$. Otherwise the first component changes by at least $1/2$. Thus the largest component difference is at least $d^3/4$. In the disk, Euclidean position error $\sigma$ gives an error of at most $7\sigma$ in either polynomial. With additional error $\eta$ in each component, a common report allows quotient distance at most $(8(7\sigma+\eta))^{1/3}$. For $s$ and $\pi-s$ approaching the endpoints, the output gap is $2\cos s\sin^3s$, so the two outputs attain cube-root order. For any shared analytic reading, the arrival tangents are opposite, so the common reading $g$ has derivative $g'(\pi)$ equal to zero. Periodicity then gives $g'(0)=0$. Periodicity and Taylor expansion give $g(s)-g(\pi-s)=g(s)-g(-s)=O(s^3)$, which rules out a better inverse exponent for any such readout.

These outputs report planar arclength progress. The laboratory clock can distinguish departure from arrival. Proper time and fibre phase retain their own comparison through a common metric and connection. [The two clocks and fibre phase under horizontal lifting](appendix-a-hopf-fiber-clocks.md#ou-fiber-clock-finite-slew)

### Shutter timing for one intermediate Hopf reading {#ou-native-path-shutter-corner-probe}

`ARGUED` Can uncertainty in shutter timing hide a corner when one native gate and two native gates share an initial state and an endpoint ray? Prepare three mutually orthogonal unit spinors $x,y,z$ on the Clifford divider $q_0^2+q_i^2=q_j^2+q_k^2=1/2$, with $y=Fx$ and $z=Gy$. The direct gate takes $x$ to $\pm z$. Suppose $u=\bar x y$ and $v=\bar x z$ are signed units on different coordinate axes. Each leg follows the short great-circle arc. The two routes traverse their respective lengths at constant speeds over the same external duration. In units of that duration, the actual shutter times on the direct and bent routes may vary independently in $[a,1-a]$ and $[b,1-b]$, where $0\le a,b\le1/2$. The endpoint report retains two oriented Hopf axes. The intermediate report retains $q e\bar q$ with the actual shutter time unreported.

For $e$ along the relative endpoint axis $v$, the minimum Euclidean chord between intermediate reports is $2\sin(\pi b)$. For either other coordinate axis it is $2\sin(\pi a/2)$. Left multiplication by $\bar x$ takes the initial state to $1$. In the first half of the bent route the frame rotates about $u$ through $2p$, while on the direct route it rotates about $\pm v$ through $2\alpha$. Here $p=\pi s$ and $\alpha=\pi t/2$, with $s,t$ the actual shutter times on the bent and direct routes. Along $v$ the direct direction is constant, so the chord is $2\sin p$. Along $u$ the bent direction is constant, giving the chord $2\sin\alpha$. For the third axis the two directions have dot product $\cos(2p)\cos(2\alpha)$, so the chord is at least $2\sin(\pi a/2)$. Reading the second half backward from the endpoint keeps the axis line of $v$ and interchanges the roles of the other two axes. The window endpoints attain the respective bounds.

For example, start with $2x=(1,-1,-1,-1)$ and apply $91,1$ in that order. This gives $2y=(-1,1,-1,-1)$ and $2z=(-1,-1,-1,1)$. Gate $143$ gives the same $z$, and $\bar x z=-j$. For $\tan(\pi a/2)=1/3$ and $\tan(\pi b)=1/2$, the minimum squared chords along $i,j,k$ are $2/5,4/5,2/5$. With a closed Euclidean error ball for each vector report, the two routes can first agree at half the corresponding chord. The midpoint of two attaining readings is a common report. The empty word has an endpoint ray distinct from that of $z$. The endpoint report therefore permits length one, while adding the intermediate report below its error threshold requires length two for the bent route.

### Native gates with the same vertex readings {#ou-native-closed-vertex-readings}

`CERT` For the $64$ bilateral gates in [Clifford–Hopf geometry and the six-prime register](https://github.com/the-omega-institute/trureturing-books/blob/f464d19f12437e14b3bd2bffcf911bb4d237a85d/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md), keep the lab frame fixed and require each of the six octant sign sums to vanish. Each sign fixes a component of the fixed-angle generator, so the sum tests first-order closure on both sides. In doubled quaternion coordinates, the one-side recurrence starts at $(0,1)$ and takes $(s,Q)$ to $(s+a,u_a Q)$ for every $a\in\{\pm1\}^3$. At closed depths $0,2,4,6$ it gives $1,1,15,24$ signed endpoints. The four-gate endpoints have nonnegative real part. Every odd depth has a nonzero sign sum. Opposite signed actions that agree projectively on every input first occur at depth four. Reaching $-I$ or the specified lift $(-1,-1)$ first requires six gates.

Apply $(13,715,2310,42)$ or $(195,429,154,70)$ to the signed preparation $1$. Their lifts are $(-k,-j)$ and $(k,-j)$, so the signed terminal spinors are $i$ and $-i$. The isometry $x+yi+zj+wk\mapsto x-yi-wj+zk$ matches all five vertices and preserves all pairwise overlaps. Every consecutive overlap is $1/2$, giving equal signed short-arc lengths and a common log time $4K\log 2$. Both words give the $i$-axis Hopf report $(i,-j,i,-k,i)$ at the vertices. Their first arc midpoints have reports $(2i-2j\pm k)/3$. [Exact endpoint recurrence, vertices and independent review](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7300158587)

`ARGUED` A midpoint of each positive-overlap short arc resolves the signed trajectory on this preparation. All vertices are signed Hurwitz units. Starting at a known $p$, two possible endpoints with the same $i$-axis Hopf value differ by a right phase in $\{1,-1,i,-i\}$. An unchanged Hopf value and positive overlap force the endpoint to be $p$. On a moving leg the two positive-overlap candidates have relative quaternions $r=(1+ai+bj+ck)/2$ and $r(-ai)$, with $a,b,c\in\{\pm1\}$. The midpoint of $1$ and $r$ has Hopf value

$$
\tfrac23 i+\tfrac{ab+3c}{6}j+\tfrac{ac-3b}{6}k .
$$

The second candidate reverses the transverse coefficient of magnitude $1/3$, preserving the other two coefficients. Left multiplication by $p$ rotates both readings together, so the midpoint separation is $2/3$. Vertex reports are signed coordinate axes and are separated by at least $\sqrt2$. Successive nearest-candidate reconstruction works with Euclidean report errors below $1/3$. The two four-gate words above attain this threshold for ambient vector reports, since their four pairs of midpoint readings are all separated by $2/3$.

`ARGUED` Exact reconstruction extends to every known signed unit preparation. For one native gate $q=u_ap\bar u_b$, suppose $h_i(q)=h_i(p)$, so $r=\bar p q=w+xi$. The real part of $ru_b=\bar p u_ap$ gives $w-b_1x=1$. The unit circle and positive overlap $w>0$ then force $r=1$. On a moving arc, $p,q$ are independent over the complex numbers acting on the right in $\mathbb R+\mathbb R i$. A competing endpoint with the same Hopf reading is $qc$ for a unit right phase $c$. Equality of the two midpoint readings gives $p+qc=(p+q)d$ for a nonzero complex $d$ absorbing the normalization. Independence forces $c=d=1$. Inducting from the known seed recovers the signed trajectory. With the body-diagonal axis $(i+j+k)/\sqrt3$, addresses $165$ and $455$ at $p=1$ give distinct positive-overlap endpoints while keeping the Hopf reading constant on both arcs. For a zero-spectrum preparation of these words, the [critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) supplies the location used to calibrate the phases. The preparation must realize the addresses in order. [Arbitrary-seed derivation, independent review and rational replay](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7300298124)

### Joint clock and transport readings for two local right angles {#ou-two-local-right-turn-transport}

`ARGUED` On the signed unit rotor sphere $S^3$, let the three leg angles be $a_i\in(0,\pi/2)$, with $s_i=\cos a_i$ and $t_i=\sin a_i$. Put $g=q_0\cdot q_3$, $d=\arccos g$, $r=g-s_1s_2s_3$, and $D=\det(q_0,q_1,q_2,q_3)$. When both local turns are right, the endpoint residuals $q_0-s_1q_1$ and $q_3-s_3q_2$ are perpendicular to the middle plane. Their oriented angle $\theta$ in the complement, oriented by $q_1,q_2$ and the ambient orientation, satisfies

$$
\left(\frac{r}{t_1t_3},\frac{D}{t_1t_2t_3}\right)=(\cos\theta,\sin\theta).
$$

For fixed leg lengths, an orthonormal frame for the middle plane, the normalized initial residual and its positive complement recover all four vertices from these readings. Each point of the unit circle corresponds to one ordered $SO(4)$ orbit. At clock agreement, $r=0$ and $|D|$ is maximal. When $D=0$, the route has rank three and $r=\pm t_1t_3$.

`ARGUED` Once the experimenter drops the directional labels of the tangent frames, can the closed-loop trace still distinguish routes with two local right turns? Give the three-leg route angles $(a,b,a)$ and write $s=\cos a$, $C=\cos b$, $L=2a+b<\pi/2$, and $p=g$. For a two-leg route with a right angle at the join, the legs $\alpha,\beta$ can match the endpoints and total length exactly when $\cos L<p\le\cos^2(L/2)$, because $2p=\cos L+\cos(\alpha-\beta)$. Rotate the two routes to the same signed endpoints. Their length, elapsed time and proper time then agree at a common speed in the [static product spacetime](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-isotropic-speed-transport). Close each route along the same short arc. The normalized trace $M=\operatorname{tr}F/3$ records only the principal rotation angle.

Set $k=\cos(L/2)$, $x=\sqrt{1+p-k^2}$, $m=\sqrt{1+C}/[\sqrt{2}(1+s)]$, and $B(p)=m[1+2s+s^2(1-C)+p]$. The lift of the short arc $q\to r$ is $(1+rq)/\sqrt{2(1+q\cdot r)}$. Expanding the three or four closed-loop factors gives Clifford scalar parts $(k+x)/\sqrt{2(1+p)}$ for two legs and $B(p)/\sqrt{2(1+p)}$ for three. Both are positive, and $M$ is $4/3$ times the square of the scalar part minus $1/3$. The traces therefore agree exactly when

$$
P(x)=mx^2-x+m[2s+s^2(1-C)+k^2]-k=0.
$$

Fix $u=\tan(a/2)\in(0,1/5]$ and vary the middle leg through $\lambda=\tan(b/2)/u$. The discriminant is

$$
\Delta=\frac{u^4(\lambda^4-4\lambda^3-2\lambda^2-4\lambda+1)}{(1+\lambda^2u^2)^2}.
$$

The quartic in the numerator has one zero $\lambda_*\approx0.2168453354$ in $(1/5,1/4)$. Dividing by $\lambda^2$ gives $\lambda_*+\lambda_*^{-1}=2+2\sqrt2$. The double root $x_*=1/(2m)$ satisfies $k<x_*<1$, since $\sqrt{1+\lambda_*^2u^2}\,x_*=(1+\lambda_*^2u^2)/(1+u^2)$ and $\sqrt{1+\lambda_*^2u^2}\,k=(1-u^2-2\lambda_*u^2)/(1+u^2)$. Substituting $p_*=x_*^2+k^2-1$ into $r/(1-s^2)$ gives

$$
\frac{p_*-s^2C}{1-s^2}=
\frac{-2-u^2+2\lambda_*^2+\lambda_*^4u^2-4(1-u^2)\lambda_*}
     {4(1+\lambda_*^2u^2)}\in(-1,0).
$$

Thus the three-leg route is nonplanar at the double root, and both routes lie inside the feasible range. At fixed $u$, in a neighborhood of the critical parameter, as $\lambda$ passes through $\lambda_*$ from below, two endpoint overlaps with equal traces merge and then disappear. At the critical setting the exact trace gap is $2[B(p)+k+x]m(x-x_*)^2/[3(1+p)]$, with $x-x_*=(p-p_*)/(x+x_*)$. Inverting this gap bounds $|p-p_*|$ at square-root order, attained by perturbations on either side. For $u=1/5$, the overlap is $p_*\approx0.7463074853$ and the normalized trace is about $0.9987641471$. For two routes that still have the same trace, the oriented exchange reading below retains the nonzero volume of the three-leg route. [Feasibility and local trace splitting at the double root](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7342662794)

Transport along the three legs and return along the direct short arc. For the transverse exchange reading $\chi$ of the preceding section, the exact formula throughout this family is

$$
\chi=\frac{D}{2\sin d}\left(1+\frac{r}{(1+s_1)(1+s_3)}\right).
$$

To compute it, write $J_i=(q_{i-1}+q_i)q_i^\top/(1+s_i)$ so that transport along leg $i$ is $I-J_i$. Define the linear functional $\mathcal L(ab^\top)=\det(q_0,q_3,b,a)$. The direct return correction lies along $q_0+q_3$ and vanishes in $\mathcal L$, so $2\sin d\,\chi=\mathcal L[(I-J_3)(I-J_2)(I-J_1)]$. With $A=1+s_1$, $B=1+s_2$, $C=1+s_3$, the terms $-J_2,J_2J_1,J_3J_1,-J_3J_2J_1$ contribute $D/B,s_2D/B,(g+s_2s_3)D/(AC),-s_2s_3D/C$, respectively. All other terms have repeated columns. Summing gives the formula. Since $|r|\le t_1t_3<(1+s_1)(1+s_3)$, $\chi$ has the same sign as $D$. Given $r$, its sign distinguishes the two mirror routes. At zero volume there is just one orbit for each $r$.

`ARGUED` Compare a two-leg route and a three-leg route with the same transport trace, signed endpoints, and direct short return arc. Assume $0<g<1$. Let $F$ be the closed-loop transport for the round sphere's Levi-Civita connection, and let $n$ be the initial unit tangent toward the endpoint. Transport a probe along the loop and read $B=\langle n,Fn\rangle$. Write $c=(\operatorname{tr}F-1)/2=\cos\Theta$. Rodrigues' formula gives $B=c+(1-c)(u\cdot n)^2$ for a unit rotation axis $u$. The two-leg route and its return arc lie on a great two-sphere. Transport fixes its normal, so $B=c$. For the three-leg route, $\chi=\sin\Theta(u\cdot n)$. If the four vertices are linearly independent, the determinant formula above gives $\chi\ne0$, hence $-1<c<1$. For equal traces the longitudinal gap is $\Delta=B_3-B_2=\chi^2/(1+c)>0$. If the four vertices are dependent, the three-leg route also lies on a great two-sphere, so $B_3=B_2=c$. This comparison requires a single probe aligned along the endpoint direction. For known $c<1$, $B$ gives the unsigned inclination of the axis to the transverse plane. The signed exchange reading above distinguishes mirror three-leg routes.

`CERT` The nonplanar equal-trace pair is attainable. At parameter values $h=1/20$ and $h=3/50$, exact rational arithmetic gives opposite signs for $c_3^2-c_2^2$. Both $c_2$ and $c_3$ are positive at these endpoints, so $c_3-c_2$ changes sign and the traces agree somewhere between them by continuity. The construction also matches the total arc lengths. In the static product metric, a shared constant subluminal speed gives the same elapsed coordinate time and proper time. The same pair of endpoints gives the same endpoint logarithmic clock. [Exact construction with equal clocks and traces](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7333466298)

`ARGUED` For an equal-trace pair with $\Delta>0$, exact alignment and a scalar error bound $\eta<\Delta/2$ on each report guarantee separation. At equality both reports can take the midpoint. Now use the same actual probe direction for both routes, with exact scalar readouts. The probe may deviate from $n$ by at most $\delta$, and the two routes can rotate independently about the direction between their shared endpoints. Let $\beta=\arcsin|u\cdot n|$ be the unsigned inclination of the three-leg axis to the transverse plane. For $0\le\delta\le\beta/2$, the absolute projection of the planar axis onto the probe is at most $\sin\delta$, and that of the three-leg axis is at least $\sin(\beta-\delta)$. Both bounds are attained by putting both axes in a plane containing the probe and $n$, with the probe tilted by $\delta$ toward the planar axis and away from the three-leg axis. The minimum gap is therefore $(1-c)\sin\beta\sin(\beta-2\delta)$. At $\delta=\beta/2$ the two readings can coincide.

For short equal legs the inverse error has a definite order. Take $0<a_1=a_2=a_3=a\le\pi/6$, set $s=\cos a,t=\sin a$, and write $(x,y)=(\cos\theta,\sin\theta)$. Then $g=s^3+t^2x$ and $\chi=t^2 f_a(x)y$, where

$$
f_a(x)=\frac{1+[(1-s)/(1+s)]x}{2\sqrt{(\rho-x)(1+s^3+t^2x)}},\qquad
\rho=\frac{1+s+s^2}{1+s}.
$$

On this angle range $f_a$ has a uniform positive lower bound, and $f_a,f_a'$ are uniformly bounded. Recovering $x$ from $g$ and then $y$ from $\chi$ shows that the distance between reading pairs is of the same order as $t^2$ times the unit circle chord. The endpoint overlap is bounded away from zero, so the direct logarithmic clock has the same order in place of $g$. The inverse gain is of order $a^{-2}$, attained in order by keeping $x$ fixed and reversing a nonzero $y$. [Four-leg Gram calculation](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-four-leg-gram)

`MODEL` Replacing the right-angle joins by fillets lets us compare free gyroscopes at rest at the endpoints. The small-circle construction and Fermi–Walker equation in §G.1 also apply to open routes. [Small-circle construction and Fermi–Walker equation](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-s3-rounded-gyroscope-words) In an oriented orthonormal basis $(p,e_1,e_2,e_3)$ put $q=\cos a\,p+\sin a\,e_1$, $z=\cos b\,q+\sin b\,e_2$, and $y=\cos c\,z+\sin c\,e_3$, with three positive acute angles. The parent routes are $p\to z\to y$ for one turn and $p\to q\to z\to y$ for two. Round each corner in its own great two-sphere, leaving geodesic pieces of positive length. Use ultrastatic round-sphere space-time with unit light speed. Allow independent constant speeds on the fillets, continuous speed changes on the geodesic pieces, and waiting at the endpoints.

`ARGUED` Let $W$ be gyroscope transport from $p$ to $y$ and put $m=-\sin a\,p+\cos a\,e_1$. The first part of the two-turn route fixes $e_3$. The second preserves the inner product with $m$, so $m\cdot We_3=0$. This also characterizes the attainable frames for two turns when the two clocks are free. Each fillet turns the gyroscope back by $h=(\Gamma-1)\Phi$ relative to spatial parallel transport, where $\Phi$ is the tangent's turn relative to a parallel frame. Every phase admits a positive representative $h$. Use the second fillet to send the initial axis to $We_3$ in $m^\perp$, then use the first to supply the remaining rotation about $e_3$. The one-turn transport relative to direct parallel transport $P$ rotates about the normal to its own great two-sphere. The vector $We_3$ traces a great circle through $Pe_3$. The direct reading $m\cdot Pe_3=\sin a\sin c/(1+p\cdot y)>0$ makes its intersection with $m^\perp$ exactly an antipodal pair. Calibrating the one-turn route to $P$ makes this single reading sufficient. In a shared frame, the routes are distinguishable if each scalar error is strictly below half the direct reading.

A shared frame still leaves the two clocks to be checked. Fix the positive representatives of the fillet phases. Let $C_T$ be the sum of their coordinate durations, $C$ the sum of their coordinate durations minus proper durations, and $G$ the total remaining geodesic length. For a prescribed shared reading $(T,\tau)$ put $X=T-\tau-C$. The route realizes both readings exactly when

$$
0<X<G,\qquad T>C_T+\frac{G^2+X^2}{2X}.
$$

Integrate with respect to geodesic arclength $s$ and put $x=(1-\sqrt{1-v^2})/v$. The clock-difference density is $x\in(0,1)$ and the coordinate-time density is $(x+x^{-1})/2$. At fixed $\int x\,ds=X$, convexity gives the displayed time infimum. Rest at the endpoints and continuity of speed make the inequality strict. Use the same interior cruise speed on the geodesic pieces, with short ramps at both ends of each piece to meet the prescribed speeds. Adjusting the cruise speed restores $X$ exactly while the elapsed time approaches the infimum. Waiting at the start fills the remaining time. When $T$ can be chosen, the routes therefore admit shared clocks exactly when their open intervals $(C,C+G)$ overlap.

`CERT` An extra full turn of gyroscope compensation preserves the frame and increases the clock difference. On the unit sphere take $a=0.55$, $b=0.8$, and $c=\arccos(\cos a\cos b)$. The one-turn cut angle is $0.93$, and the two-turn cut angles are $0.27,0.39$. Choose the one-turn matching phase with representative in $(0,\pi]$. Add eight full turns to each matching phase of the two-turn route. The frames agree, while the one-turn route has $C+G<0.985$ and the two-turn route has $C>0.998$. The clock-difference intervals are disjoint. [Clock interval enclosures](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7355920797)

## Rational cubature at one native clock time {#ou-app-exact-native-prefix-cubature}

`ARGUED` Equal-clock loops at a common prefix depth give the selected preparations the same endpoint and clock reading. For $L\ge1$, if the native frames at depth $n$ cover the rotation group densely enough, positive weights on at most $d_{2L}=\dim V_{2L}$ frames integrate all readouts of spin at most $2L$ exactly. Rational rotation entries allow rational weights. For $F\in V_L$, these weights also give the exact Haar root mean square of each pairwise suffix difference when the suffixes share a prefix. For $L=0$, any available frame suffices.

For rational loops, finite-spin mixing and word-law error give another criterion for exact cubature. At $L=1$, depth $354$ suffices with the full word set. For zero-ordinate words, the RH word-law estimate must bound the total variation error below $1/136$ for this certificate to apply. [Covering radius, moment criterion, and finite-spin certificate](appendix-a-native-haar-moment-denominators.md#ou-native-haar-clock-cubature)

### Exact Equal-Weight Cubature at One Native Clock Time {#ou-s3-native-equal-weight-existence-derivation}

`ARGUED` For the unrounded rational pair and the fixed algebraic rounded pair, positive rational weights give repetition counts for prefixes at one clock time. The resulting equal-weight list integrates $V_{2L}$ exactly with $\log N=O(L^4\log(L+1))$. The part of the common Haar moment denominator coprime to the denominator-clearing factor $D$ must divide the list length $N$. [Equal-weight construction, length lower bounds, and zero heights for individual words](appendix-a-native-haar-moment-denominators.md#ou-native-haar-equal-weight-clock-cubature)

## Sampling proper time with bounded acceleration {#ou-two-axis-proper-time-acceleration}

The [feasible interval and sign stability for two-axis samples](appendix-a-induced-geodesic-orthogonal-clocks.md#ou-two-axis-proper-time) assume only a speed cap.

`ARGUED` Use exact samples of two nonparallel oriented Hopf axes, a known signed starting spinor, a fixed laboratory duration $L$ and a speed cap $0<v<1$. In the unit spherical spatial factor, let the ambient velocity be absolutely continuous with acceleration of norm at most $A$. If the maximum sample interval $\Delta$ obeys $v\Delta<\pi/2$, the nearer lift gives the signed spinor at each sample. Write $d_j$ for the spherical distance over a sample interval of duration $\Delta_j$. The geodesic estimate satisfies

$$
0\le \sum_j\sqrt{\Delta_j^2-d_j^2}-\tau(q)
\le \frac{A^2 L\Delta^2}{24(1-v^2)^{3/2}} .
$$

In a gap of duration $h$, the spherical endpoint distance is at least the Euclidean chord $h|\bar u|$, where $\bar u$ is the mean ambient velocity. The Hessian bound for $\sqrt{1-|u|^2}$ then controls the error by $\int|u-\bar u|^2/[2(1-v^2)^{3/2}]$. The velocity variance is at most $A^2h^3/12$ because $|u(s)-u(t)|\le A|s-t|$. Cumulative errors give the bound. The estimator uses separate shortest arcs between the samples. [Proof and independent review](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7302849227)

When all signed samples coincide on a uniform mesh of spacing $h$ and endpoint velocities are free, the largest proper-time deficit from rest is $A^2Lh^2/24+O(h^4)$. In each gap the mean velocity is zero, so the variance bound and $|u|\le Ah/2$ give the upper coefficient. For attainment at leading order, move on a fixed great circle with angular velocity $(-1)^jA_h(t-T_{j-1}-h/2)$ in gap $j$, where $A_h=A/\sqrt{1+A^2h^4/16}$. This ramp integrates to zero and matches endpoint velocities across the joins. The ambient acceleration squared is at most $A_h^2+A_h^4h^4/16\le A^2$. Integrating the squared speed gives $A_h^2Lh^2/12$, yielding the sharp proper-time coefficient. [Sharp coefficient and independent review](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7302901744)

### Moving geodesic samples {#ou-two-axis-proper-time-moving-samples}

`ARGUED` For a gap of duration $h$, put $s=d/h$, with $d$ the signed endpoint distance. The loss from the geodesic estimate is bounded by

$$
\frac{A^2-s^4}{24(1-s^2)^{3/2}}h^3+O_{A,v}(h^4).
$$

In normal coordinates based at the first spinor, the deviation of the velocity from the radial direction is $O_{A,v}(h)$ and the transverse metric differs from the identity by $O_v(h^2)$. Hence the squared-speed correction is $O_{A,v}(h^4)$. The ambient normal acceleration already has squared norm $|\dot q|^4=s^4+O_{A,v}(h)$. The remaining acceleration bound gives the variance coefficient $A^2-s^4$. The Hessian norm at the mean speed is $(1-s^2)^{-3/2}$.

For samples a uniform time $h$ apart on a fixed constant-speed great circle, the resulting leading cumulative coefficient is sharp when $0<s<v$ and $s^2<A$. Add the alternating ramps to the angular speed $s$ with slope magnitude $B_h=\sqrt{A^2-(s+Bh/2)^4}$, where $B=\sqrt{A^2-s^4}$. They preserve every signed sample and match velocities across joins. The radial and tangential acceleration squares satisfy the budget, and their proper-time loss is $(A^2-s^4)Lh^2/[24(1-s^2)^{3/2}]+O(h^3)$. At $s=\sqrt A$ feasibility forces uniform shortest motion. [Moving samples and independent review](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7303135222)

## Spatial curvature from frame comparisons

### How do two native replacement errors constrain the variance of a frame reading? {#ou-native-corner-haar-gap}

`MODEL` At the $t=1/2$ right corner, close both the direct and broken routes with the reverse direct arc. A replacement right-multiplies the net frame by $H_k$. Prepare a second corner by native cyclic conjugation and identify the two calibrated frame spaces. A replacement there gives $H_i$. Orient the loops so that both turns have angle $\theta=2\arctan(1/4)$. The continuous spin lifts and their inverses are $(4\pm i)/\sqrt{17}$ and $(4\pm k)/\sqrt{17}$. The average below includes both traversal directions. [Angle and orientation of the closed routes](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-direct-broken-biased-trace)

`ARGUED` Both lifts have algebraic matrix entries in $SU(2)$. Since $e^{i\theta}=(15+8i)/17$ and the only roots of unity in $\mathbb Q(i)$ are $\pm1,\pm i$, the angle $\theta/(2\pi)$ is irrational. The powers of each lift are dense in its spin circle. The circles about these perpendicular axes generate $SU(2)$ by Euler-angle decomposition. Theorem 1 of Bourgain and Gamburd therefore applies to this pair. Their operator sums four left translations and has eigenvalue $4$ on constants. Inversion changes that sum into the sum of right translations, and division by $4$ gives the normalization used here. [Bourgain and Gamburd, *A spectral gap theorem in SU(d)*, p. 1455](https://doi.org/10.4171/JEMS/337)

Write $g_s=H_s$ on $G=SO(3)$. An apparatus that also records a spin lift of the net frame may instead use $g_s=(4+s)/\sqrt{17}$ on $G=SU(2)$, for $s=i,k$. Use probability Haar measure, a square-integrable readout $F$ and right translations $R_gF(x)=F(xg)$. Set $T=(R_{g_i}+R_{g_i^{-1}}+R_{g_k}+R_{g_k^{-1}})/4$. Define $\gamma_G$ as the infimum of $\langle F,(I-T)F\rangle$ over mean-zero functions of unit norm. This is the gap between $1$ and the top of the nonconstant spectrum. The cited theorem gives $\gamma_{SU(2)}>0$. Pullback along the double cover identifies frame readings isometrically with the even spin functions, so $\gamma_{SO(3)}\ge\gamma_{SU(2)}$. For $\Delta_s^2=\int_G|F(xg_s)-F(x)|^2\,dx$,
$$
\langle F,(I-T)F\rangle=\frac{\Delta_i^2+\Delta_k^2}{4},
\qquad
\operatorname{Var}_{\rm Haar} F\le
\frac{\Delta_i^2+\Delta_k^2}{4\gamma_G}.
$$
A translation and its inverse give the same squared residual. Subtracting the mean of $F$ preserves each residual, which extends the inequality to every square-integrable reading.

Linear frame readings provide an upper bound on the gap. The average of the four spatial rotation matrices in the $i,j,k$ basis is $\operatorname{diag}(16,15,16)/17$. For any fixed unit vector $u$, the reading $F(R)=u\cdot Ri$ has Haar mean zero and variance $1/3$. It satisfies $TF=(16/17)F$, giving $\gamma_{SO(3)}\le1/17$. The lift-sensitive reading $F(q)=\operatorname{Re}q$ satisfies $TF=(4/\sqrt{17})F$, giving $\gamma_{SU(2)}\le1-4/\sqrt{17}$. This odd function applies only to the spin apparatus. A numerical variance tolerance requires a certified **lower** bound on the gap.

Both residuals are mean squares over Haar-distributed starting frames. An experiment can pair the readings before and after each replacement at the same starting frame and bound the residuals using its calibrated sampling and detector errors. For a fixed finite set of starting frames, one can choose a continuous reading supported in an open set disjoint from all visited frames. Its measured residuals vanish although its Haar variance is positive.

### How much frame variation can one terminal replacement axis control? {#ou-native-corner-single-axis-bandwidth}

`MODEL` Keep only the terminal replacement about $k$ at $t=1/2$. Write $C_\phi$ for the positive rotation about $k$. One replacement sends $R$ to $RC_\theta$ with $\theta=2\arctan(1/4)$. Give $SO(3)$ its probability Haar measure. For a square-integrable readout $F$, define
$$
(PF)(R)=\frac1{2\pi}\int_0^{2\pi}F(RC_\phi)\,d\phi .
$$
This is the conditional mean given the terminal direction $Rk$. Since $\theta/(2\pi)$ is irrational, the readings fixed by one replacement are precisely the functions of $Rk$, up to Haar-null sets. Adding a second axis gives a variance bound in terms of the two residuals. [Two-axis variance bound](#ou-native-corner-haar-gap)

`ARGUED` Suppose the calibrated readout contains only Fourier weights $|m|\le B$ along this right circle action, for an integer $B\ge1$. Distinct weights are orthogonal, and the residual multiplier at weight $m$ has magnitude $2|\sin(m\theta/2)|$. The sharp bound relative to the fiber mean is therefore
$$
d_B\,\|F-PF\|_2\le \|F(\,\cdot\, C_\theta)-F\|_2,\qquad
d_B=\min_{1\le m\le B}2|\sin(m\theta/2)|.
$$
Every term in the minimum is attained by a real observable of the frame itself. Set $z(R)=R_{11}+\mathrm i R_{12}$. Then $z(RC_\phi)=e^{-\mathrm i\phi}z(R)$. For $m\ge1$ the continuous reading $\operatorname{Re}(z^m)$ is nonzero, has zero mean on each circle fiber, and its two conjugate weights have residual multipliers of equal magnitude. Choosing a minimizing $m$ gives equality. [Residual calculation for a planar angular bandwidth](appendix-a-two-shape-tangent-clocks.md#ou-clock-precision-harmonics)

This angle also admits an integer calculation. Since $e^{\mathrm i\theta/2}=(4+\mathrm i)/\sqrt{17}$, one has $|\sin(m\theta/2)|=|\operatorname{Im}((4+\mathrm i)^m)|/17^{m/2}$ with a nonzero integer numerator. Among the $B+1$ points $0,\theta,\ldots,B\theta$ modulo $2\pi$, the shortest circular gap between adjacent points is at most $2\pi/(B+1)$. Hence $2\,17^{-B/2}\le d_B\le2\sin(\pi/(B+1))$. For example, at $B=13$ the minimum occurs at $m=13$, giving $d_{13}\approx0.08623$. As the bandwidth grows, normalize the corresponding real readings to unit norm. Their fiber means vanish and their replacement residuals tend to zero.

### Does finite testing determine flatness under all native gate symmetries? {#ou-app-native-finite-frame-symmetry}

With only finite native gate symmetry, a triangle test can miss local curvature. [Counterexample and proof under finite gate symmetry](appendix-a-native-frame-return-tests.md#ou-app-native-finite-frame-symmetry)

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

## Native geometry of the critical-line preparation

### Height-dependent resolution of a native arc {#ou-native-arc-height-resolution}

`MODEL` Take a nontrivial zero of the Riemann zeta function with ordinate $\gamma>0$. The frozen classical RH theorem gives $\rho=1/2+i\gamma$. In the unit quaternion convention $q=a-jb$ for the Cayley pair $(a,b)\propto(\rho,\rho-1)$, put $t=1/(2\gamma)$ and prepare the signed spinor $p_t=(t,1,t,1)/\sqrt{2(1+t^2)}$. Choose a native address and compare signed shortest arcs between successive outputs. The arc clock measures their positive overlap. Physical use requires the signed preparation, gate and clock to be realized together. [Frozen classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis)

`ARGUED` On $p_t$ the addresses $110,42$ yield $q_\pm=A(t\pm i)/\sqrt{1+t^2}$ with $A=(i+k)/\sqrt2$. The signed endpoint chord is $2/\sqrt{1+t^2}$. Both endpoints have the same $i$-axis Hopf value and the same positive overlap $t/(1+t^2)$ with the seed. For common coefficients $a,b\ge0$ along the short arcs, the Hopf chord between their normalized points $ap_t+bq_\pm$ is

$$
\frac{4abt}{(1+t^2)(a^2+b^2)+2abt}.
$$

Its maximum is $2t/(1+t+t^2)$ at $a=b$. For any equally clocked endpoints $q,q'$ that share the $i$-axis report, the corresponding maximum is the midpoint chord $\|h_i(p)-h_i(q)\|\|q-q'\|/(\|p+q\|\|p+q'\|)$. This follows by writing $q'=qc$ for a unit right phase and expanding the two-dimensional complex determinant. Thus the resolution of the complete optical trace decays as $1/\gamma$ in this example as the signed endpoint chord tends to $2$.

`CERT` For $0<t\le1/28$, comparing integer coefficients of the overlap numerator and the three Hopf numerators gives $20$ positive-report classes among $48$ addresses. A nonzero difference of two such quadratics has integer coefficients of magnitude at most $8$. Its leading term controls the sign because $8t+8t^2<1$. After identifying coincident signed outputs, $12$ classes have two outputs. The smallest maximum Hopf chord among the pairs with signed separation at least $1$ is exactly $2t/(1+t+t^2)$, achieved by $110,42$. The smallest over all distinct outputs is $2t^2/(2+t^2)$, achieved by $11,105$ at signed separation $2t/\sqrt{1+t^2}$.

`CERT` With the $k$-axis report there are $16$ projected classes with two distinct signed outputs each. A log-time reading distinguishes the two values in every class. The sharp simultaneous decoding bounds are vector error less than $\sqrt2t/(1+t^2)$ and log-time error less than $(K/2)\log[(1+t)/(1-t)]$, with ambient vector reports and fixed $K>0$. The equal-clock addresses $2,110$ attain the first boundary and the equal-report addresses $1,770$ attain the second. In the native orbit of $p_t$, the unique coordinate axis that the known signed starting spinor sends to a coordinate axis under conjugation is the corresponding probe. Native factors permute the signed axes. Thus the recovery applies along a word when each recorded positive-overlap arc corresponds to one gate. [Exact classification, proof and replay](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7300944226)

### Right corners on the native orbit of a critical-line preparation {#ou-native-height-right-corners}

`CERT` Fix the signed Cayley preparation $P=(t,1,t,1)$ with $0<t=1/(2\gamma)\le1/28$ and normalize it to the unit sphere. Use one acute shortest arc between successive recorded vertices, each given by some native word. An inverse native action can send the middle vertex back to $P$ and preserves the available orbit. Let $V=P\cdot P$ and let $Q,R$ be two distinct moving neighbors with $B_Q=P\cdot Q,B_R=P\cdot R>0$. The signed radial overlap defect is $F/V^2$ for $F=V(Q\cdot R)-B_QB_R$.

The doubled Hurwitz multiplication gives $144$ signed orbit points. At the fixed middle there are $66$ positive-overlap moving neighbors, with $2145$ unordered pairs. Checking the integer polynomials by their first nonzero term on $0<t\le1/28$ gives $|F|\ge4t^4$. The unit-tangent cosine has absolute value at least $t^4/(1+t^2+t^4)$. If $Q\cdot R>0$, the discrepancy between the direct log time and the two-arc total is at least $-K\log(1-t^4)$. Consequently every nonzero two-leg corner in this orbit falls outside exact right replacement. These conclusions include one or two consecutive right-corner tests.

The neighbors $2,110$ attain the overlap and tangent bounds with $B_Q=B_R=2t$ and $Q\cdot R=2t^2$. The neighbors $11,105$ attain the overlap and log-time bounds with $B_Q=B_R=2$ and $Q\cdot R=2-2t^2$. The bound and examples concern the measured shortest arcs. When the input comes from a Riemann zeta zero, the preparation must realize the prescribed signed lift. [Polynomial enumeration and exact bounds](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7300944226)

`ARGUED` Short arcs of length below $\pi/4$ stay within the six vertices over the same $t=0$ point. Distinct points at $t=0$ are separated by at least $\pi/3$, and each vertex moves by $\arctan t$. At $A=(i+k)/\sqrt2$, the stabilizing Hurwitz pairs give the six points $A(1+tv)/\sqrt{1+t^2}$ for $v=\pm i,\pm j,\pm k$. Their positive leg times are $T_s=K\log(1+t^2)$ for transverse directions and $T_r=K\log[(1+t^2)/(1-t^2)]$ for opposite directions. Thus $T_r-2T_s=-K\log(1-t^4)$. In this short-arc cluster the minimum unit-tangent cosine magnitude is $t^2/(2+t^2)$, attained by two opposite transverse neighbors. Comparing two paths with fewer than $t^{-2}-1$ nonzero arcs each, exact equality of total times forces the same number of each leg type. The difference is an integer multiple of $T_s$ plus an integer multiple of $T_r-2T_s$, and the latter contribution is strictly smaller than $T_s$ in magnitude.

### Phase selection restores right corners on the same Hopf input {#ou-native-height-phase-corners}

`ARGUED` Normalize $P(t)(1+si)$ to a spinor $p$ with $0<s,t\le1/28$. The added right phase leaves the $i$-axis Hopf input unchanged. Use the native words $(26,1430)$ and $(35,1365)$, which implement $G(q)=i q\bar k$ and $H(q)=k q\bar i$. These are commuting involutions. Put $u=(1-s^2)/(1+s^2)$ and $v=(1-t^2)/(1+t^2)$. Direct expansion gives $p\cdot Gp=u$, $p\cdot Hp=v$ and $Gp\cdot Hp=uv$.

The route $Gp,p,Hp,HGp$ has two successive right corners. In order its vertices use $(t,-s),(t,s),(-t,s),(-t,-s)$ in the normalized preparation. The actual start thus shares the initial Hopf projection of $P(t)$. Its positive consecutive overlaps are $u,v,u$, and the direct overlap is $v$. A replacement at the first right corner preserves the clock on those two arcs. The full route's log time exceeds its direct time by $-2K\log u$. At unit angular speed the full route also exceeds the direct duration by $2\arccos u=4\arctan s$. When $s=0$ the outer legs have zero length.

`CERT` A phase can also give one exact right corner whose adjacent vertices are each a single native letter from the middle. For addresses $11,105$, set $A=1-t^2-t^4$ and $B=2-2t+t^2+2t^3-t^4$. The raw overlap defect is $-4(t^4-Bs^2-As^4)$, which vanishes at $s=t^2\sqrt{2/(B+\sqrt{B^2+4At^4})}$. The two leg overlaps are positive and below one on the chosen band. [Native words, phase calculation and exact replay](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7300944226)

## Calibration on real spinor rays

Three calibrated rays test the bilateral frame shared by the negative component on the four prescribed mixed commutator circuits. [Preparation, stability and replay](appendix-a-hopf-fiber-clocks.md#ou-fiber-real-spinor-ray-calibration)

## Approximating a fiber phase with native words under Hopf observation {#ou-native-word-hopf-phase-approximation}

When each record reports a Hopf direction, axial and transverse correlations can test the phase approximation together. [Optimal errors and calibration for Hopf readouts](appendix-a-hopf-fiber-clocks.md#ou-fiber-phase-hopf-direction-errors)

Choose the positive zeros with indices $1,2,6,7,11$ and take their phases $z_j=\exp(i\gamma_j\log2)$. Choose positive weights with $M_0=1,\ M_1=M_2=0$, where $M_n=\sum_j w_jz_j^n$. Each tick waits with probability one half and otherwise takes the phase difference of two independent draws. How can a native gate test the half tick if a rotor is retained only up to its overall sign? Hold one phase $z=e^{i\theta}$ fixed throughout a preparation and accumulate it along the fibre to obtain $q=z^n$. Both factors of address $30030$ are $g=(1+i+j+k)/2$, with $gig^{-1}=j$. The output $q'=gqg^{-1}$ therefore has Hopf direction $q'i(q')^{-1}$ whose component on the $i$ axis is $\cos(2n\theta)$. The analyzer uses one native gate. Phase accumulation requires the fibre rotor and a calibrated axis.

For the squared phase $w=z^2$, choose $b=(2,1,-2,-2,0,1,0,0,0,1,0,-2,-2,1,2)$. The reading $|\sum_{j=0}^{14}b_jw^j|^2/256$ lies in $[0,1]$ and expands in the cosines just measured. The positive square root of the whole-tick spectrum assigns each even harmonic the multiplier $\sqrt{(1+|M_{2n}|^2)/2}$. Starting at the unit phase, these multipliers give a reading of about $-0.000121513$, so random phases cannot produce the proposed half-tick readings. The first fourteen leading principal minors of the corresponding moment matrix are strictly positive. Every nonnegative trigonometric polynomial of degree at most thirteen in the squared phase therefore has nonnegative mean under this test. The highest harmonic requires fourteen uses of the same phase. Drawing a new phase at every use measures different moments. [The five actual phases, native axis rotation, and degree-fourteen test](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7333977621)

[Continue with gate actions that agree at one initial state.](appendix-a-rational-orthogonal-gates.md#sec-ou-gate-coincidences)

- <a id="ou-native-character-visibility"></a>[Four independent relative phases suffice to distinguish twelve frames](appendix-a-native-frame-return-tests.md#frame-ou-native-character-visibility)
- <a id="ou-native-independent-and-shared-calibration"></a>[Independent calibration errors and a shared axial drift](appendix-a-native-frame-return-tests.md#frame-ou-native-independent-and-shared-calibration)
- <a id="ou-native-independent-center-offsets"></a>[Independent choices of the two centers](appendix-a-native-frame-return-tests.md#frame-ou-native-independent-center-offsets)
- <a id="ou-native-shared-center-offset"></a>[One offset common to the two preparations](appendix-a-native-frame-return-tests.md#frame-ou-native-shared-center-offset)

<a id="ou-native-six-state-continuation"></a>[Six exact arithmetic states of the native and half-beat words](appendix-a-hopf-fiber-clocks.md#ou-fiber-six-state-native-continuation).

## Double-Gate Clock Equivalence and Hopf Transport {#ou-hopf-clock-equivalence-details}

With an unknown preparation phase, whether a known gate preserves the clock equivalence depends on where it acts. For a known seed whose three coordinates of $R_{q_*}i$ have nonzero, pairwise distinct absolute values, repeat all [four labelled settings](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-four-projective-continuation-readings) on the same unknown bilateral gate at $t_k=\phi+2\pi k/3$, $k=0,1,2$, with one common unknown offset $\phi$. The twelve readings recover the constant and the two first-harmonic coefficients relative to that offset. The two placements use the setup for [clock readouts on Poisson preparations](ch03-s04-poisson-preparations-and-clock-readouts.md).

`ARGUED` With a fixed gate word and the same calibrated real plane at input and output, can survival counts test whether one beat and two beats are equivalent? Take the conjugation half-turn $R$ about $i$ and prepare real unit amplitudes $u+vn$ in $E_n=\operatorname{span}(1,n)$. Each beat applies the same gate word followed by an ideal orthogonal projection. The one-beat route projects back onto $E_n$. The two-beat route projects first onto $E_w$ and then onto $E_n$. A failure ends the trial. Success preserves coherence between the real scalar and $n$ components. The two success maps in coordinates $(u,v)$ are $\operatorname{diag}(1,k)$ and $\operatorname{diag}(1,s)$, where $k=n\cdot Rn$ and $s=(w\cdot Rn)^2$. Returning to the same end scale makes the two projection factors equal by self-adjointness. The survival probability for any input depends only on the squared multiplier. Choose axes with integer homogeneous coordinates, $n=(i+2j)/\sqrt5$ and $w=(i-j+ij)/\sqrt3$. Then $k=-3/5$ and $s=3/5$. When each trial reports only its final pass/fail outcome, every preparation gives the same probabilities on both routes. [The two projection factors](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7322498418)

If both routes use the same elapsed clock time $2h$, one arrival check can also give the same survival rate as a schedule with an extra check halfway through. In the [zero clock with a smooth cutoff](appendix-g-timed-hopf-proper-time.md#ou-tapered-survival-crossing), the two survival rates cross exactly once as the cutoff rises, for sufficiently small $h$.

Interference in the successful output can detect the relative phase. Write $a=3/5$. Give the routes equal prior probabilities and report the same erasure symbol on failure. The difference of the unnormalized success density matrices has zero diagonal and off-diagonal entries of magnitude $2a|uv|$. The common failure contribution cancels. The difference matrix has eigenvalues $\pm2a|uv|$, so every final measurement gives total variation at most $2a|uv|$. Measurement in the $(1\pm n)/\sqrt2$ basis attains the total variation distance $2a|uv|$. A balanced input maximizes this distance at $a$, so the minimum overall error in one independent trial with a required binary decision is $1/5$. With $|u|:|v|=3:5$, the two successful outputs are orthogonal. Every successful trial then identifies the route, and each route succeeds with probability $9/17$. The two figures use different scoring rules. [Survival and phase-sensitive readout](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7325915094)

Suppose the observer gives a route answer with probability $P=3/5$ in a single trial, averaged over the two equally likely routes. What is the smallest overall probability of error? Keep $a=3/5$. The observer knows the target $P$ and chooses the input and measurement before learning which route is used. The observer can answer or abstain after a success and can guess after an erasure. Let $D$ be the probability of a correct answer minus that of a wrong answer, both measured over all trials. The overall error is $(P-D)/2$. At $P=3/5$ an optimal input has $|u|^2=3/8$. Measure every success in the $(1\pm n)/\sqrt2$ basis and abstain on every erasure. The minimum error is $(12-3\sqrt{15})/40$, about $0.95\%$ of all trials or $1.59\%$ of answered trials.

Two weights certify optimality. Average the measurement over the sign symmetry that exchanges the equally likely routes. The two answer effects on the success branch then sum to $\operatorname{diag}(d_0,d_1)$. Write $x=d_0|u|^2$ and $y=d_1a^2|v|^2$. Guessing on a common erasure adds to the answer rate and contributes zero to $D$. Positive semidefiniteness of the two effects gives $D\le 2\sqrt{xy}$. Normalization and the answer rate give $x+y/a^2\le1$ and $x+y\le P$. Here the product $xy$ is largest where the two boundaries meet, at $(x,y)=(3/8,9/40)$, and the measurement above attains the bound. As $P$ varies, $9/17$ is the highest answer rate compatible with zero error. From $17/25$ onward, a balanced input is optimal. For rates above this threshold, guess on erasures as needed to reach the prescribed rate. [Derivation for all answer rates](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7326416388)

When the successful rays already coincide, the success and failure counts can still depend on detector efficiency. Take the single-projection success amplitude $A=\operatorname{diag}(1,1/\sqrt2)$ and the double-projection amplitude $B=R_\theta A R_\theta^{\mathsf T}A$, where $R_\theta$ is a plane rotation. With the input and output frames aligned separately, the amplitudes differ by a positive scalar at $\cos^2\theta=3\sqrt2-4$. Put $\rho=1/\sqrt2$. The determinant ratio gives a success probability for two projections equal to $\rho$ times that for one. Let the detector efficiencies be $e_1,e_2\in[q,1]$ with $0<q\le1$. If $e_1=\rho e_2$, both instruments give the same successful state and the same flag probabilities on every input. Such efficiencies exist precisely when $q\le\rho$.

Give each instrument a transparent reference that bypasses its filter. A success retains the output state, and a failure returns the same flag for both routes. Calibrate both reference paths to implement the identity channel in the input and output frames already chosen for the main experiment. A bypass can do this by compensating the rotation between its input and output frames. Each instrument uses its original detector with fixed efficiency across settings. In the main experiment the maximum trace distance between the reports over all inputs is $|e_1-\rho e_2|$, attained on the fully transmitted axis of the single projection. The reference gives distance $|e_1-e_2|$. Over the allowed efficiencies, the minimum of the larger of these distances is $\max\{q(1-\rho)/(1+\rho),q-\rho\}$. For example, at $q=1/2$ the main experiment alone can give identical reports. With the reference, at least one setting gives distance $0.0857864$ or greater. This calibration example uses half the trace norm for trace distance. [Frame alignment, optimal efficiencies and a replay with an ancilla](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7327891552)

The setting can also be drawn at random before the efficiencies are known. For $q\le(1+\rho)/2$, run the main experiment with probability $1/(1+\rho)$ and use the transparent reference on the remaining trials. Guess a single projection after a success in the main experiment or a failure in the reference. Guess two projections otherwise. Use the fully transmitted axis in the main experiment. The two routes then give probabilities of guessing a single projection that differ by $[(e_1-\rho e_2)-\rho(e_1-e_2)]/(1+\rho)=e_1(1-\rho)/(1+\rho)$, so the second detector's unknown efficiency cancels. For $q>(1+\rho)/2$, run the main experiment alone and guess a single projection on success. Each rule attains the sharp bound in its range because the efficiency pair attaining that bound limits the report distance in every setting. With equal route priors and $q=1/2$, the worst-case error for one trial is about $45.71\%$.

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

**Which further gates preserve the clock equivalence?** In the projective Hurwitz group put $h=(1,R_i(\pi))$. For these twelve readings the unknown common phase pairs the gate actions $g$ and $gh$. A known output gate $k$ sends them to $kg$ and $kgh$, preserving the equivalence. Placing $k$ between the clock preparation and the unknown action instead gives $gk$ and $gk(k^{-1}hk)$. This preserves the equivalence exactly when $k^{-1}hk=h$. The right factor must therefore preserve the unoriented $i$ axis. The left factor is arbitrary. The four even sign changes on the right and the twelve rotations on the left give $48$ such actions.

One native right trigram always shifts the axes cyclically. The full native alphabet is executable on a preparation in $D_4$. A two-gate preparation-side word has zero shift exactly when its right trigram orientations are opposite. There are $2\cdot4^2$ ordered right choices and $8^2$ left choices. Thus $2048$ of the $4096$ ordered double gates preserve the equivalence. The insertion order matters. The gate classes are left cosets $g\langle h\rangle$, and $\langle h\rangle$ is nonnormal in the full group, so composing arbitrary representatives can change the resulting class.

These $2048$ words are evenly split by the sign of the oriented axis. Fix any first native gate and take the second right rotor from the opposite cycle class. The four possible right products are exactly the four diagonal sign matrices of determinant $+1$. Two send $i$ to $+i$ and two send it to $-i$. The second left rotor has eight choices, giving $16$ completions per sign for each first gate. If the completed word $G(q)=Aq\bar B$ satisfies $Bi\bar B=\sigma i$, then $G(qe^{i\phi})=G(q)e^{i\sigma\phi}$. Applying one adjustable phase $\phi$ to both preparations leaves their fixed-axis endpoint readings unchanged. If the signs agree, the relative phase cancels. If they are opposite, the relative adjoint angle varies by $\pm4\phi$, sweeping out the rotation fiber of the two fixed endpoint readings. One can therefore fix the first two gate labels in the difference-clock experiment and use two known completions to realize the initial phase freedom. This preparation fixes the endpoint readings and allows the completion labels to be chosen. [Completion counts and phase construction](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7272810443)

When two routes give the same clock reading, can one replace the other in any position of the ternary transport $[x,y,z]=xy^{-1}z$? If this is possible for all inputs, the elements equivalent to the identity form a normal subgroup. Ternary substitution preserves inversion, multiplication and common conjugation. Conversely, the cosets of every normal subgroup permit all three substitutions. Among all $SO(3)$ rotations, identifying any rotation of nonzero angle $\theta$ with the identity identifies every rotation with it. Two conjugates of angle $\theta$ about unit axes $u,v$ have product lift with scalar part $\cos^2(\theta/2)-\sin^2(\theta/2)u\cdot v$. Their product can have any angle from zero to $\min(2\theta,\pi)$. Adding factors along the target axis shows that the least uniform number needed to reach the whole group is $\max(2,\lceil\pi/\theta\rceil)$. The lower bound follows from the angle triangle inequality and the fixed angle of a single factor.

This count measures a difference between actual routes. For the [equal-time one-turn and two-turn routes with the same loop angle](appendix-a-arc-body-transport.md#ou-equal-clock-route-frame-details), turning each frame about the common endpoint axis to its closest orientation leaves a relative rotation of about $0.37118836^\circ$. Exactly $485$ factors from its conjugacy class are needed to reach a half-turn, allowing arbitrary spatial axes. Restricting the carrier to the tangent-frame rotations generated by the eight native right trigrams gives the twelve-element tetrahedral group. The three coordinate half-turns and the identity form the normal subgroup $V_4$. A normal subgroup containing a three-cycle contains its conjugates and inverses, hence all eight three-cycles, and must be the whole group. The native right action therefore has exactly one ternary congruence between pointwise equality and a single readout class. Its three classes are the cosets of $V_4$. [Normal closure, the half-turn threshold and integer enumeration of the native right trigrams](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7312767747)

Which readouts admit substitution when both sides of the 64 addresses are retained? Comparing the transformations $X\mapsto aX\bar b$ on all input rays gives the group $A_4\times A_4$. Choosing the trivial kernel, the half-turn kernel $V_4$, or the full group independently on each side gives nine ternary congruences. Two more retain the sum or difference of the left and right cycle residues in $A_4/V_4\simeq C_3$. These exhaust the extra readouts because the intersection of a normal kernel with either coordinate factor contains all commutators of that factor with the projection, and $[A_4,V_4]=[A_4,A_4]=V_4$. Where the two residues can still be related, the correspondence between the two cyclic quotients of order three must preserve or reverse their signs. Keeping the signs of inputs and outputs gives a transformation group of order 288 with one additional congruence, equality of individual transformations, for a total of twelve. The other eleven identify the overall sign. If a noncentral normal kernel projects to a half-turn on one side, commuting its lift with a perpendicular quaternion axis on that side produces the overall sign reversal. If the projection contains a three-cycle, commuting first with a half-turn on that side produces a nontrivial half-turn in the projection. [Normal kernels of the bilateral transformations and the integer multiplication table](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7312867489)

Fix a word length $k\ge2$ and draw each gate independently and uniformly from the 64 native bilateral gates. Write $P$ for the resulting law of the signed endpoint $T$. Multiply that same endpoint by an independent fair sign to obtain the comparison law $Q$. On the support of $Q$, the likelihood ratio is $P(T)/Q(T)=1+4^{1-k}\operatorname{tr}T$, so the trace retains the full likelihood of one endpoint observation. Which equivalence also permits substitution in subsequent transports? In the signed group $G$, only the identity has trace $4$, since $\lVert I-T\rVert_F^2=8-2\operatorname{tr}T$. Any ternary congruence refining the trace partition must therefore distinguish every transformation. Conversely, if a congruence accepts every equal-trace substitution, it equates $(u,1)$ and $(u^{-1},1)$ for each positive-real-part trigram $u$. Their quotient $(u^2,1)$ then belongs to the identity class. The squares of the eight trigrams generate the entire Hurwitz group. The same argument applies on the right, so every transformation belongs to one class.

Actual prime-phase words display this distinction. Use the first twelve primes to select the address bits of two steps. Positive zeros $502$ and $43$ give left multiplication by $\mathbf i$ and by $-\mathbf i$, both with trace zero. Appending the same single native instruction always gives an absolute trace difference of $2$. Appending the two-step word of zero $43$ gives $I$ and $-I$, attaining a trace difference of $8$. Select on each side the four trigrams whose three signs have positive product. The sixteen possible appended instructions give the outer product of the left and right coordinate vectors in two bases, which identifies all $288$ signed transformations. [Ternary congruences, actual positive zeros, and integer gate products](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7314130303)

With one predetermined native instruction appended per setting, eight settings are necessary and sufficient to identify every bilateral transformation. The prime addresses $1,65,33,105,182,10010,858,2310$ give trace reports separated by at least $1$ trace unit in the maximum norm. To test whether seven settings could suffice, list the distinguishing settings for each pair of transformations. Symmetry of the left and right sign axes fixes the first setting. Exhausting the remaining choices leaves an indistinguishable pair for every set of seven. [Eight-setting signatures and the exhaustive seven-setting lower bound](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7314418962)

When a specified pair of gates preserves a readout equivalence, one can ask which transports that equivalence carries. On the full real unit-quaternion carrier, use the single-axis readout $n(q)=qi\bar q$ and the ternary transport $[x,y,z]=x\bar y z$. Given $u=n(x)$, $v=n(y)$ and $w=n(z)$, put $t=v\cdot w$. The hidden phases of the first two inputs enter through their relative phase, which rotates the output about $u$. The possible readings are exactly the latitude $u\cdot\xi=t$. Its center $tu$ attains worst-case Euclidean error $\sqrt{1-t^2}$, and the two ends of any diameter give the same lower bound. If the estimate must have unit length, the pole with the sign of $t$ gives the exact worst-case chord $\sqrt{2-2|t|}$, with either pole allowed at $t=0$. If all three given readings admit rational quaternion lifts, the outputs from those lifts are dense in the latitude. A second nonparallel axis makes the joint fibers $\{q,-q\}$, so that ternary transport is well defined on projective quaternions.

One can also probe the relative rotation of the first two inputs directly. Let $R=\operatorname{Ad}_{x\bar y}$, so $Rv=u$ and the target reading is $Rw$. Choose a unit probe axis $a$ with $s=\sqrt{1-(a\cdot v)^2}>0$, and observe $Ra+e$ with $\|e\|\le\eta$, keeping the preceding $u,v,w$ exact. Put $r=\sqrt{1-t^2}$ and $q_0=\min(1,\eta/s)$. The exact worst-case error for an ambient Euclidean estimate is $rq_0$, and for a unit-sphere estimate the exact worst-case chord is $\sqrt{2-2\sqrt{1-r^2q_0^2}}$. Two ideal probe readings can share a midpoint observation while their targets have chord $2rq_0$. Transverse projection, rotation and rescaling attain the Euclidean upper bound. Below the noise saturation threshold $s$, the Euclidean error gain is exactly $r/s$. A probe perpendicular to $v$ has gain at most one. For a fixed transverse target, a probe approaching the direction of $v$ can have arbitrarily large gain. [Error bounds for the relative probe](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7271637346)

A scalar instrument can read $d_j\cdot Ra$ along a unit detector direction $d_j\in u^\perp$. For a common $R$, one exact scalar can still admit two antipodal points on the probe circle, giving worst-case ambient error $r$ and worst-case unit-sphere chord $\sqrt{2-2|t|}$. With two nonparallel directions the readout matrix has smallest singular value $\sigma=\sqrt{1-|d_1\cdot d_2|}$. When the two errors together have Euclidean norm at most $\eta$, replacing $q_0$ in both formulas above by $q=\min(1,\eta/(s\sigma))$ gives the exact errors. A chord in the least singular direction gives two ideal readings that can share a noisy midpoint, yielding the lower bound. Perpendicular directions give $\sigma=1$ and minimize the error gain. [Matching bounds for scalar probes of one rotation](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7271832126)

For detector directions spanning $u^\perp$ and separate bounds $|e_j|\le\eta$ on the scalars, let $M$ have rows $d_j^\top$ and put $\tau=\min_{\|z\|_2=1}\|Mz\|_\infty$ for $z\in u^\perp$. If the largest gap between detector axes modulo $\pi$ is $\Delta_{\max}$, then $\tau=\cos(\Delta_{\max}/2)$. Below the saturation threshold the two exact errors use $q=\eta/(s\tau)$. Find the threshold by taking three points of the probe circle whose convex hull contains its center and finding the widest coordinate range of their readings. Minimize this width over such triples and halve it. At and above the threshold the three points can share an observation, and the error uses $q=1$. Three equally spaced axes give threshold $3s/4$. For $r>0$, the worst Euclidean error jumps there from a left limit of $\sqrt3\,r/2$ to $r$. [Saturation under separate scalar error bounds](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7272230163)

`ARGUED` A single pair of calibrated directions can serve both fidelity inversion and tangent readout. For a projective rotor $[w:x]$ about $i$, use the transverse probe $j$ to read the phase $e^{i\phi}=(w+ix)^2/(w^2+x^2)$. Write $v=(\cos\phi,\sin\phi)$ and take unit reference directions $u_0,u_\beta$ with shorter angular separation $0<\beta<\pi$. The fidelity readings are $\kappa_a=(1+u_a\cdot v)/2$. With the two directions as rows of $U$, we have $\Delta\kappa=U\Delta v/2$, and $UU^T$ has eigenvalues $1\pm\cos\beta$. Thus the worst gain from Euclidean fidelity differences to chord length is $2/\sqrt{1-|\cos\beta|}$. A unit-circle chord parallel to the least sensitive singular direction attains the gain.

Use the same two directions for the tangent charts $x_a=\tan((\phi-a)/2)$, with the diameter as the unit of length. For a closed arc of length $d$ and midpoint phase $m$, let $\rho_a\in[0,\pi]$ be the circular distance from $m$ to the chart pole $a+\pi$. The chart covers the whole arc exactly when $\rho_a>d/2$. In that case the tangent subtraction identity gives the absolute endpoint coordinate difference $2\sin(d/2)/(\cos(d/2)-\cos\rho_a)$. Choose the chart with the farther pole. The poles are separated by $\beta$, so $\max(\rho_0,\rho_\beta)\ge\beta/2$, with equality at the midpoint of the shorter arc between them. Hence for $0<d<\beta$, the worst coordinate difference after choosing the better chart is $2\sin(d/2)/(\cos(d/2)-\cos(\beta/2))$.

A finite fidelity inversion budget $K\ge2$ requires $|\cos\beta|\le1-4/K^2$. The worst tangent coordinate difference decreases strictly with $\beta$. On the real circle the optimal separation is therefore $\beta_*=\arccos(4/K^2-1)$, giving
$$
B_*(d)=\frac{2\sin(d/2)}{\cos(d/2)-\sqrt2/K},\qquad 0<d<\beta_*.
$$
Taking $d\downarrow0$ gives the worst local gain per radian, $1/(1-\sqrt2/K)$. For $\beta_*\le d\le\pi$, every feasible separation admits a closed arc of length $d$ containing both poles. With rational projective reference rotors, attaining the real-circle optimum additionally requires those rotors to realize $\beta_*$. [Derivation for the two calibrated directions](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7301280802)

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

See [Reading two CKM probabilities with two or three clock harmonics](appendix-a-native-ckm-clock-harmonics.md).
