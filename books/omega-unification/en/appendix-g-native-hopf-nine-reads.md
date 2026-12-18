# Nine Fixed Hopf Readouts under Joint Angular Errors

Nine fixed Hopf direction readings are necessary and sufficient to attain the full sharp angular tolerance for the squared-norm-three native gate model. The observer faces one unknown rotation common to the readings and an angular error at each reading. The nine requests use three preparations on each coordinate axis. The computer-assisted proof combines a written argument for relative right factors of cyclic grade zero with an exhaustive integer interval proof for the nonzero grades.

The nine requests can share four preparation rays, which is also the minimum for attaining the full curve. In the spectral readout model built from the classical zeta zeros, a measurement sign and one acceptance bit per call suffice, even when the reported direction changes between calls.

## Model and sharp threshold {#ou-nine-hopf-angular-threshold}

Let $C$ cyclically permute the ordered imaginary quaternion coordinates $i,j,k$ by $i\mapsto j\mapsto k\mapsto i$. Let $\mathcal D$ be the four diagonal rotations with entries $\pm1$ and determinant one. Each of the 48 projective gate operators is described by $G=(U,V)$, where $U,V\in\mathcal D\langle C\rangle$ have the same exponent of $C$. Quaternion lifts $u,v$ act by $p\mapsto up\bar v$. The projective convention identifies endpoints differing by an overall sign. The preparation set consists of the sixteen rays represented by the integer quaternions with one zero and three coordinates equal to $\pm1$. Write $Y=R_p$ for the rotation induced by the unit normalization of $p$. Request $(p,n)$ has center $F U Y V^{-1}e_n$, where $F\in SO(3)$ has principal rotation angle at most $r$. A report is a unit vector within shorter-arc distance $\eta$ of its center. The errors may vary independently subject to this bound.

Put $r_1=\tfrac12\arccos(4/5)$ and $r_2=\arccos(3/4)$. For $0\le r<\pi/2$, the optimal threshold is
$$
\rho(r)=
\begin{cases}
\tfrac12\arccos((4-5\cos(2r))/9),&0\le r\le r_1,\\
\pi/4,&r_1\le r\le r_2,\\
\arcsin((2\sqrt2/3)\cos r),&r_2\le r<\pi/2.
\end{cases}
$$
The following requests identify $G$ whenever $\eta<\rho(r)$. At $\eta\ge\rho(r)$ there is a common report for every possible request for two distinct operators, which also prevents identification by adaptive requests. For $r\ge\pi/2$ this can happen at $\eta=0$.

| Axis | Quaternion representatives, scalar coordinate first | Gate addresses from $i+j+k$ |
| --- | --- | --- |
| $i$ | $(0,1,-1,1)$, $(0,1,1,-1)$, $(1,-1,-1,0)$ | $65,14,39$ |
| $j$ | $(0,1,-1,-1)$, $(0,1,1,-1)$, $(1,0,-1,1)$ | $33,14,77$ |
| $k$ | $(1,-1,1,0)$, $(1,0,-1,-1)$, $(1,1,-1,0)$ | $91,35,10$ |

For each address take the sign corresponding to a prime in $(2,3,5,7,11,13)$ to be positive when the prime divides the address and negative otherwise. Each triple $(a,b,c)$ represents $(1+ai+bj+ck)/2$. Multiplying the seed on the left by the first rotor and on the right by the conjugate of the second gives the listed ray. The factor grades agree for each preparation. [Six-prime gate convention](https://github.com/the-omega-institute/trureturing-books/blob/42b38b5e80b21702d98a9c94ad6d39729d9350a4/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md?plain=1#L577-L589)

To identify the native actions on the integer shell, set $t=(1+i+j+k)/2$. The eight trigram rotors represent $\ell t^s$ up to sign, with $\ell\in\{1,i,j,k\}$ and $s=1,2$. Coordinate-unit conjugation of $t$ or $-t^2=\bar t$ gives the sign triples of product $+1$ or $-1$, respectively. Conjugation by $t$ induces $C$. At equal grades, $t^s p t^{-s}$ preserves the integer rays, as does multiplication on either side by a coordinate unit. At distinct grades, the remaining factor $t^{s-s'}$ has four coordinates of magnitude $1/2$. Multiplication by it sends a representative with three signed unit coordinates to four odd half-integers. Coordinate-unit multiplication preserves that property. The calculation also applies to grade zero, whose lifts are the coordinate units. The 32 equal-grade one-step addresses exhaust the two nonzero layers. Products from opposite layers supply all 16 diagonal pairs. The resulting 48 projective actions therefore give the native word actions on the integer shell.

## Comparing two candidate operators {#ou-nine-hopf-relative-rotations}

Write $A=U_0^{-1}U_1$, $B=V_0^{-1}V_1$ and $T=U_0^{-1}F_0^{-1}F_1U_1$. Removing the first world's left rotation and relabeling the axes by $V_0^{-1}$ gives centers $Ye_n$ and $TYB^{-1}e_n$. The signs of the relabeled axes appear in both vectors, and hence disappear from their inner product. For each actual axis $a$, the relabeled axis index is $n=a-g\bmod3$ for one common shift $g$. The factors $A,B$ have the same grade and $d(T,A)\le2r$ in principal rotation distance. Conversely, choose a first operator with the prescribed right shift and any left factor of the same grade. Split the rotation $U_0 T A^{-1} U_0^{-1}$ into two opposite half rotations for $F_0,F_1$. This realizes the proposed relative configuration.

Two closed spherical error caps have a common report exactly when the center separation is at most $2\eta$. The triangle inequality gives necessity and a midpoint of a shortest arc gives sufficiency. It therefore suffices to bound the minimum, over all pairs of distinct operators and compatible frames, of their maximum center separation across the requests.

## Relative right factors of grade zero {#ou-nine-hopf-diagonal-factors}

Every scaled column $3Ye_n$ has diagonal magnitude one and other component magnitudes two. Orient the column to have positive diagonal entry. For each actual axis and each slot $n$, the selected triple realizes three distinct pairs of off-diagonal signs among the four possibilities. The integer replay checks this directly. Each triple consequently contains an opposite pair for that slot.

If $B=I$, then $A$ is a coordinate half-turn. Let its axis be $e_h$ and let $T$ have rotation axis $a$ and angle $\theta$. The distance constraint gives $|a_h|\sin(\theta/2)\ge\cos r$ from the inner product of unit quaternion representatives. Choose the two signed columns in slot $h$ as $y_\pm=(e_h\pm2u)/3$ where $u\perp e_h$ and $\|u\|^2=2$. Averaging squared projections yields
$$
\min_\pm |a\cdot y_\pm|^2
\le (a_h^2+4(a\cdot u)^2)/9
\le (8-7a_h^2)/9.
$$
For each unit direction $y$, the half-chord of its displacement under $T$ is $\sin(\theta/2)\sqrt{1-(a\cdot y)^2}$. The maximum half-chord is at least $\sqrt8\cos r/3$ by the projection estimate and $\sin(\theta/2)\ge |a_h|\sin(\theta/2)$. Taking $T$ about $e_h$ through $\pi-2r$ attains this across all sixteen preparations, using the possible magnitudes $1/3,2/3$ of the $h$ coordinate. For $r\ge\pi/2$ take $T=I$.

If $B$ is the half-turn about $i$, the center inner products in slot $i$ are $c+(1-c)(a\cdot y)^2$ with $c=\cos\theta$. At the other two slots they have the opposite sign. Put $u=|a_i|$, $v=|a_j|$, $w=|a_k|$ and name the last two axes so $v\ge w$. At the positive slot some retained scaled projection has magnitude at most $u+2(v-w)$ since at least one of the two patterns $|u\pm2(v-w)|$ is present. At the negative slot with small component $w$, at least one of $|w\pm2(u+v)|$ is present. Its value is at least $2(u+v)-w\ge u+2(v-w)$. Thus one signed inner product is nonpositive for every $T$.

There is also a scaled projection of magnitude at most two in the positive slot. Reflecting the tangential coordinates lets us take the retained patterns to be $|u+2(v-w)|$, $|u-2(v-w)|$ and $|u+2(v+w)|$ with $u\ge0$ and now signed tangential coordinates $v,w$. If both of the first two exceed two, then $|v-w|>1+u/2$. The unit norm gives $(v+w)^2<1-u-9u^2/4\le(1-u/2)^2$, so the third is below two. For $r\le r_1$ and $A$ a half-turn, $c\le-\cos(2r)$, giving one inner product at most $(4-5\cos(2r))/9$. If $A=I$, a negative slot has inner product at most $-c\le-\cos(2r)$, which suffices as well.

To attain the bounds for a relative right half-turn, take $B$ about $i$, $A$ a half-turn about $j$, and $T$ about $j$ through $\pi-2\min(r,r_1)$. In slots $i,j,k$ the three inner products, for any preparation, are respectively $(4+5c)/9$, $-(1+8c)/9$ and $-(4+5c)/9$. Their minimum is $(4+5c)/9$ up to $r_1$ and zero after $r_1$. Half the smaller of the two attained maximum center separations gives $\rho(r)$ above.

## Relative right factors of nonzero grade {#ou-nine-hopf-interval-proof}

Write $A=D_a C^s$, $B=D_b C^s$, $s=1,2$. Let $b_n$ be the $n$-th diagonal entry of $D_b$. There are $2\cdot4\cdot3\cdot4=96$ choices of $(s,D_a,g,D_b)$. Take $T=A R_q$ where $q$ is any nonzero real quaternion representing the relative rotation, set $N=|q|^2$, and write $q=(q_0,q_1,q_2,q_3)$. Its smallest compatible frame budget is $r_q=\arccos(|q_0|/\sqrt{N})$. If $m=n-s\bmod3$, the center inner product has numerator
$$
P(q)=b_n(3Ye_n)^{\mathsf T}D_a C^s\,\bigl(NR_q\bigr)(3Ye_m)
$$
over $9N$. Here $NR_q$ acts on imaginary vectors by $qv\bar q$. Each $P$ is a homogeneous quadratic with integer coefficients.

For every one of the 96 cases, a request at $q=1$ has inner product at most $-7/9$. If $r\le r_1$, rotating by at most $2r$ leaves separation at least $\arccos(-7/9)-\arccos(4/5)>\arccos(-1/9)$. The strict inequality follows by evaluating the cosine of the difference as $(-28+12\sqrt2)/45<-1/9$. This proves the required separation in the first regime.

For $r_1\le r<\pi/2$ set $H(q)=16q_0^2-9N$. When $H\ge0$, verify that some $P\le0$. When $H\le0$, verify that some $P+H\le0$. The second inequality bounds the inner product by $1-16q_0^2/(9N)=\cos(2\rho(r_q))$. For a compatible $q$, $r_q\le r<\pi/2$. Monotonicity of the last branch gives the required bound at $r$. At $H=0$ both tests coincide.

The finite verification is a covering proof. Normalize a maximal absolute coordinate of $q$ to $1$, reversing the overall sign if necessary. The four resulting charts are cubes $[-1,1]^3$ with one fixed coordinate. On each dyadic box bound every quadratic above by summing upper bounds for its signed monomials. Discard a box if the cap polynomial is strictly negative throughout or if one required strict inequality is nonpositive throughout. The code checks that the whole cube is discarded in both regimes for every case. A depth limit raises an error if coverage is incomplete. All bounds and subdivisions are integer operations. This closes all 192 continuous cases.

## Why eight cannot suffice {#ou-nine-hopf-count-lower-bound}

Fix an interior late-branch budget $r_2<r<\pi/2$. With at most eight fixed requests some actual axis is queried at most twice. If two preparations gave opposite tangential patterns in all three slots, their matrices would satisfy $Y'=(2\operatorname{diag}Y-Y)D$ for a diagonal sign matrix $D$. Two distinct columns $j,k$ of the matrix in parentheses have inner product $2Y_{\ell j}Y_{\ell k}\ne0$ with $\ell$ the remaining row, by orthogonality of $Y$. Such $Y'$ is impossible. Thus a common right factor can send the under-queried axis to a slot $h$ lacking an opposite pair.

Use $B=I$ and $A$ a half-turn about $h$. Start with $T$ about $h$ through $\pi-2r$. Only the requests relabeled to slot $h$ can attain the largest half-chord, since other directions have $h$-coordinate magnitude $2/3$. Orient the at most two tight directions to have positive $h$ component. Their tangential components have equal length and are not opposite. Choose a tangent direction with positive inner product with every tight component. Tilt the rotation axis $a$ from $e_h$ toward that direction and adjust its angle by $\sin(\theta/2)=\cos r/(a\cdot e_h)$. This keeps $d(T,A)=2r$. The angle changes only to second order and all tight absolute projections increase to first order. The largest half-chord therefore decreases strictly, while the previously slack requests stay slack for small enough tilt. If there are no tight directions the starting rotation already gives a strict decrease. A midpoint ambiguity then occurs below $\rho(r)$. This proves that nine is the minimum for a fixed design attaining the full curve.

## A minimum design with four preparation rays {#ou-nine-hopf-four-preparations}

Nine fixed requests can share four preparation rays and attain the full threshold curve. In address order $14,91,35,21$, the projective representatives are $(0,1,1,-1)$, $(1,-1,1,0)$, $(1,0,-1,-1)$ and $(1,1,0,1)$. Use the following addresses on each axis.

| Axis | Preparation addresses |
| --- | --- |
| $i$ | $14,91,35$ |
| $j$ | $14,91,21$ |
| $k$ | $14,35,21$ |

The integer replay checks the addresses, the three tangential patterns in each slot and the inner-product bound at $q=1$. The written proof for cyclic grade zero uses only these tangential patterns. The interval test for nonzero grade covers all 192 cases for this design in 237,456 dyadic boxes.

Attaining the full curve requires each actual axis to read rays from at least three right orbits. These are the orbits of $p\mapsto pe$ for $e\in\{1,i,j,k\}$, modulo overall sign. There are four orbits of size four, and each has exactly one scalar-zero ray. Right multiplication by a coordinate unit changes only the column signs of the rotation matrix, so rays in the same orbit have the same tangential patterns after orienting each diagonal entry positively. For the scalar-zero representative $[0,\epsilon_1,\epsilon_2,\epsilon_3]$, the tangential signs in slot $n$ are $-\epsilon_n\epsilon_\ell$ for $\ell\ne n$. The representatives of two distinct orbits can be oriented to differ in exactly one sign. They give opposite patterns only in that slot. If an actual axis uses at most two orbits, some slot lacks an opposite pair. Choose the common right factor to send the axis to that slot. The tilt from the preceding section then strictly reduces the maximum separation at an interior late-branch budget. Repeated patterns from the same orbit do not affect the tilt.

With only three preparation rays, all three axes would therefore have to read the same triple drawn from distinct orbits. There are $\binom43 4^3=256$ such triples. Fix the plateau budget $r_*=\arccos(2/\sqrt7)$. Enumerate $q=(2,x,y,z)$ with $x,y,z\in\{-1,0,1\}$ and at least one nonzero. Each has $N\le7$, so $r_q\le r_*$. For each $q$ take both grades $s=1,2$ and all pairs $D_a,D_b$, with relative factors $A=D_aC^s$, $B=D_bC^s$ and axis shift $g=0$. Use the [integer numerators above](#ou-nine-hopf-interval-proof) to find rays whose numerators in all three slots are strictly positive. Remove every three-orbit triple contained in that set.

The integer replay removes all 256 triples. Each triple thus admits a pair of compatible distinct operators with all nine center inner products at least $1/(9N)\ge1/63$. The two operators can share reports for every request at error $\frac12\arccos(1/63)<\pi/4=\rho(r_*)$. The two minima of nine fixed requests and four preparation rays are attained together. [Integer replay](https://github.com/the-omega-institute/trureturing-experiments/blob/0760b35459657060271ab8b054836dc26d0860de/experiments/native-hopf-nine-reads/verify.py)

## Replaying the integer proof {#ou-nine-hopf-proof-replay}

In the sign tests, the common dyadic denominator cancels. For a variable interval $[l,u]$, the square ranges from zero if it contains zero, or from $\min(l^2,u^2)$ otherwise, up to $\max(l^2,u^2)$. For two distinct variables the product is bounded by the minimum and maximum of the four endpoint products. Multiplying each interval by its coefficient and summing upper endpoints gives the upper bound used in the covering proof. The replay verifies the table of gate addresses, the three sign patterns per slot, all exact-center inequalities and the full continuous cover. The default mode replays the first design in 108,720 dyadic boxes. Use `--four-preparations` to replay the four-ray design and the three-ray obstruction. [Integer verifier](https://github.com/the-omega-institute/trureturing-experiments/blob/0760b35459657060271ab8b054836dc26d0860de/experiments/native-hopf-nine-reads/verify.py)

## Changing directions and one-bit spectral readout {#ou-nine-hopf-single-bit-drifting}

*Hand derivation.* Let $0\le r<\pi/2$ and keep the common rotation fixed. On each spectral call the unit report $z$ and timing offset $\beta$ may depend on the request and the entire past. They satisfy $\angle(z,x)\le\eta$ at the request center $x$ and $|\beta|\le b$ with $b>0$. The analyzer, fair shift sign and spectral ordinate are drawn independently after $(z,\beta)$ is fixed. The ordinate follows the Poisson law of width $1/2$ conditioned on $0<|\Gamma|\le H$, with $H=\infty$ for the full law. A call returns the measurement sign $Z$ and one acceptance bit. Fix the maximum absolute nominal setting $M>0$ and put $U=\min(H,1/(2b))$ and $d=\rho(r)-\eta>0$. For sufficiently large $U$ and $0<\alpha\le1/8$, the optimal deterministic budget for worst-case operator error at most $\alpha$ is

$$
\Theta_M\left(\frac{\log(1/\alpha)}{d^2b^2U\log U}\right).
$$

The constants and the threshold on $U$ are independent of $d$. [Spectral measurement law](appendix-g-prime-moment-resolution.md#ou-zeta-signed-window-timing-visibility)

Use nominal setting $s=M$ and write $\gamma=|\Gamma|$. Set the acceptance bit $B=1$ exactly when $U/4<\gamma\le U/2$ and $\sin(M\gamma)\ge1/2$. The band contains $\asymp_M U$ complete intervals of the form $[(2\pi k+\pi/4)/M,(2\pi k+3\pi/4)/M]$. Each has $\asymp_M\log U$ positive occurrences counted with multiplicity by Riemann–von Mangoldt and the estimate $S(t)=O(\log t/\log\log t)$ from the frozen classical Riemann hypothesis. The band has $O(U\log U)$ occurrences in total. Each occurrence has probability comparable to $U^{-2}$ because the truncated normalizer lies between one fixed zero's unnormalized weight and the full normalizer. Thus $p=\Pr(B=1)\asymp_M\log U/U$. [Fixed-length zero count](appendix-g-prime-moment-resolution.md#ou-zeta-signed-window-spaced-ordinate-test)

Choose $J$ uniformly among the three coordinate axes and let $q$ be the fair shift sign. Use $\langle e_J,z\rangle$ as the scalar in the spectral measurement law. The conditional mean of $Z$ at $\gamma,q,J,z,\beta$ is

$$
\cos((s+\beta)\gamma)\cos(b\gamma)
-q\langle e_J,z\rangle\sin((s+\beta)\gamma)\sin(b\gamma).
$$

Set $X=-3qZB e_J$. Averaging over $q$ cancels the cosine term. Averaging over $J$ and the ordinate gives $\mathbb E[X\mid z,\beta,\mathrm{past}]=w(\beta)z$, where $w(\beta)=\mathbb E_\gamma[B\sin((s+\beta)\gamma)\sin(b\gamma)]$. On acceptance, $bU/4<b\gamma\le bU/2\le1/4$ and $\sin((s+\beta)\gamma)\ge1/4$, so $w(\beta)\asymp pbU$ uniformly over offsets. Also $\mathbb E[\|X\|^2\mid z,\beta,\mathrm{past}]=9p$.

In a block of $n$ calls at one request, let $m$ be the block average of the vector means conditional on the observed past. It is a positively weighted combination of report directions. If $W$ is its total weight, then $\langle x,m\rangle\ge W\cos\eta$ and $\|m\|\le W$, so $m/\|m\|$ is in the original cap. Since $\cos\eta\ge\cos\rho(0)=2/3$, we have $\|m\|\ge c_0pbU$ for an absolute $c_0>0$. The difference between the sample mean $\widehat m$ and $m$ is an average of martingale differences with second moment at most $9p/n$ conditional on the initial history. Take $n=\lceil C/(pb^2U^2d^2)\rceil$. For a sufficiently large absolute $C$, Chebyshev's inequality bounds the conditional probability of $\|\widehat m-m\|>c_0pbUd/(4\pi)$ by $1/36$. Otherwise $\widehat m\ne0$ and the normalized chord error is at most $2\|\widehat m-m\|/\|m\|$. The arc error is at most $\pi/2$ times this chord error. The estimated direction thus lies within $\eta+d/4$ of $x$. Use a fixed unit direction if $\widehat m=0$.

Use one block per request in each batch of nine. All estimates reach the stated precision with conditional probability at least $3/4$. In a $d/4$-net of the allowed rotations the true operator has a frame fitting every estimate within $\eta+d/2$. If two operators had such fits, the center distances would be at most $2\eta+d<2\rho(r)$ at all nine requests, contradicting the separation bound. Choose a fitting operator for each batch and use a fixed default if there is none. For the batch error indicator $E_k$, the conditional estimate is $\mathbb E[3^{E_k}\mid\mathrm{past}]\le3/2$. Iteration and Markov's inequality bound the probability that at least half of $K$ batches err by $(\sqrt3/2)^K$. Taking $O(\log(1/\alpha))$ batches gives the upper bound, counting every rejected call.

For the lower bound take a pair of operators and frames attaining the geometric threshold. Their centers are at most $2\rho(r)$ apart at every request. Move each center toward the midpoint along a shortest arc by up to $\eta$. The two admissible reports are then at most $2d$ apart. Their scalar projections differ by at most $2d$ on any unit analyzer. Use independent offsets uniform on $[-b,b]$ in both experiments. Put $t=b\gamma$, $v=s\gamma$ and $\operatorname{sinc}(t)=\sin(t)/t$. At scalar value $y$, the sign mean is $u_y=\operatorname{sinc}(t)(\cos t\cos v-qy\sin t\sin v)$. For $R=\cos t\sin v+qy\sin t\cos v$ one has

$$
1-u_y^2=1-\operatorname{sinc}^2(t)+\operatorname{sinc}^2(t)\bigl(R^2+(1-y^2)\sin^2 t\bigr).
$$

For $0<t\le1/2$ the right side is bounded below by a constant times $t^2+R^2$, and hence by a constant times $\sin^2v$ because $\cos t\,|\sin v|\le |R|+t$. The squared difference of means is at most $|y-y'|^2t^2\sin^2v$. The Bernoulli relative entropy is at most $C|y-y'|^2t^2$ and is zero when $\sin v=0$. For $t\ge1/2$, $|\operatorname{sinc}(t)|$ is bounded away from one and the relative entropy is at most $C|y-y'|^2$. Summing the Poisson weights below $U$ gives $O(b^2U\log U)$. If $H>U=(2b)^{-1}$, the tail probability is bounded by $O(\log U/U)=O(b^2U\log U)$. Thus the conditional relative entropy of each call is $O(d^2b^2U\log U)$ even with the full ordinate. The adaptive chain rule and the two-point bound $e^{-D}/4$ on maximal testing error, where $D$ is the total transcript relative entropy, give the lower bound. At $\eta\ge\rho(r)$ the common midpoint can be used at each request. Both laws then produce identical transcripts, including for adaptive request selection. [Spectral relative entropy estimate](appendix-g-prime-moment-resolution.md#ou-zeta-signed-window-high-band-cost)

## Readout when the analyzer is visible to the errors {#ou-nine-hopf-visible-analyzer}

*Hand derivation.* Allow the unit report $z$ and timing offset $\beta$ to be chosen after the current unit analyzer $a$ is visible. The shift sign, ordinate and encoding randomness are fresh after that choice. The common rotation remains fixed and unknown. Keep the preceding spectral parameters and put $d=\rho(r)-\eta$. When arbitrary unit analyzers can be chosen, the exact identifiability threshold remains $\eta=\rho(r)$. Below it, a measurement sign and one bit of ordinate information per call give the following deterministic upper bounds.

| Ordinate information per call | Range of angular margins | Call upper bound |
| --- | --- | --- |
| Band acceptance bit | Every $d>0$ | $O_M((\log(1/\alpha)+\log(1/d))/(d^{7/2}b^2U\log U))$ |
| Encoded scalar calibration bit | Fixed $A>0$ and $b^{(\log U)^A/4}\le d/256$ | $O_{M,A}((\log(1/\alpha)+\log(1/d))/(d^{5/2}b^2U\log U))$ |

The preceding adaptive two-point lower bound $\Omega(\log(1/\alpha)/(d^2b^2U\log U))$ still holds with the full ordinate. At the threshold the two fixed worlds can still use the same midpoint report for each request. The coded calibration bit gives sharp budgets for both preselected and adaptive analyzers, as shown below.

### Detecting projection signs with the acceptance bit {#ou-nine-hopf-visible-analyzer-sign}

At a fixed request and analyzer, use the same band indicator $B$. Conditional on the current report, offset and past, the scalar score $-qZB$ has mean $w(\beta)\langle a,z\rangle$ and second moment $p$, where $w(\beta)\asymp pbU$ and $p\asymp_M\log U/U$. Write $\tau_a(x)=\pi/2-\angle(a,x)$ for the signed arc distance of the center from the analyzer's equator. This distance is 1-Lipschitz in either the center or the analyzer. If $|\tau_a(x)|\ge\eta+d/4$, every report in the cap has the same projection sign and magnitude at least $\sin(d/4)\gtrsim d$. Use the sign of the mean in a block of $\lceil C/(pb^2U^2d^2)\rceil$ calls. Martingale orthogonality and Chebyshev's inequality bound the conditional error of a prescribed sign by $1/4$. For $J$ tests, take a majority over $O(\log(J/\alpha))$ blocks per test. The preceding conditional amplification ensures that all signs prescribed by the true centers are recovered with probability at least $1-\alpha$.

For any pair of frames of distinct operators, choose one request for which the centers are $2t\ge2\rho(r)$ apart. Write the centers as $x_\pm=\pm\sin t\,a_*+\cos t\,c_*$ for orthogonal unit vectors $a_*,c_*$. If $t=\pi/2$, choose any $c_*\perp a_*$. Let $k$ be a unit normal to both and put $h=\sqrt d/4$. On the arc $a(w)=\sqrt{1-w^2}\,a_*+wk$ for $|w|\le h$, both oriented projections are at least $\sin\rho(r)-d/16$. Since

$$
\sin\rho(r)-\sin(\eta+d/2)\ge(d/2)\cos\rho(r)\ge d/3,
$$

every analyzer within chord distance $d/16$ of this arc still forces opposite signs with signed arc margins at least $\eta+d/2$ in magnitude.

For each of the three coordinates, take equally spaced levels in $[-1,1]$ including both endpoints, with spacing at most $h$. Sample the intersection circles with the sphere at arclength gaps at most $d/16$, taking a single point at each degenerate circle. The list has $O(d^{-3/2})$ analyzers. Some coordinate satisfies $|k_j|\ge1/\sqrt3$. The arc endpoints differ by $2h|k_j|>h$ in that coordinate, so the arc crosses a sampled level. A sample on that circle lies within the required chord distance.

Use this analyzer list at each of the nine requests. In an internal $d/4$-net of allowed rotations, accept a candidate when it matches the estimated signs for which its own center has $|\tau_a(x)|\ge\eta+d/2$. A frame within $d/4$ of the true frame imposes only signs forced by the true centers, so it passes on the success event. Two frames of distinct operators impose opposing signs at some test, so at most one operator passes. Counting all calls gives the first row of the table. If the common rotation is known, undo it to use the $r=0$ threshold. The pairs of operators then form a fixed finite list, and one exact separating analyzer per pair suffices. The lower bound at $r=0$ gives the sharp budget $\Theta_M(\log(1/\alpha)/(d_0^2b^2U\log U))$ for $d_0=\rho(0)-\eta>0$.

### Estimating cap projection intervals with the calibrated bit {#ou-nine-hopf-visible-analyzer-calibrated}

At $\theta=\angle(a,x)$ the cap projection interval is

$$
I_a(x)=[\cos(\min(\pi,\theta+\eta)),\ \cos(\max(0,\theta-\eta))].
$$

At a fixed request and analyzer use one-bit scalar calibration at nominal setting $s=M$. Conditional on the current $y=\langle a,z\rangle$ and $\beta$, the two score means are $\mu(\beta)$ and $y(\mu(\beta)-r_0(\beta))$, where $\mu(\beta)\ge1/4$ and $0\le r_0(\beta)\le\varepsilon/16$. Even if $y$ and $\beta$ vary jointly with the history, the ratio of the block's predictable means with $r_0$ omitted is a positively weighted average in $I_a(x)$. Restoring $r_0$ changes the numerator by at most $\varepsilon/16$. If both empirical means are within $\varepsilon/16$ of their predictable averages, the empirical denominator is at least $1/4-\varepsilon/16$ and their ratio is within $\varepsilon$ of $I_a(x)$. The variance bounds for the calibrated scores ensure this joint event with conditional probability at least $3/4$ using $O_{M,A}((\varepsilon^2b^2U\log U)^{-1})$ calls. Amplify confidence by the block median. The encoding uses shared randomness drawn after the report and offset. [Single-bit calibration and its precision condition](appendix-g-prime-moment-resolution.md#ou-zeta-signed-window-unknown-scalar)

Use the centers $x_\pm$ of a separating request as above. Set $\ell=1/10$ and consider the arc $a(\phi)=\cos\phi\,a_*+\sin\phi\,c_*$ for $|\phi|\le\ell$. Coordinate levels now need only spacing at most $\sin\ell$, because the endpoints differ by at least $2\sin\ell/\sqrt3$ in one coordinate. Sample their circles with arclength gaps at most $\kappa\sqrt d$ for $\kappa=1/100$. This gives $O(d^{-1/2})$ analyzers, including one $a'$ within spherical distance $\kappa\sqrt d$ of a point of the arc.

If $t\le\pi/2-2\ell$, project $a'$ to the plane of $a_*,c_*$ and normalize. The result is $a(\phi')$ with $|\phi'|\le3\ell/2$. The two center distances there are $\pi/2-t-\phi'$ and $\pi/2+t-\phi'$ in $[\ell/2,\pi-\ell/2]$. At $a'$ their cosines are multiplied by a factor between $1-\kappa^2d$ and one, so each distance moves toward $\pi/2$ by at most $\kappa^2d/\sin(\ell/2)<d/8$. The distances differ by at least $2t-d/4\ge2\eta+7d/4$. The nearer distance plus $\eta$ and the farther distance minus $\eta$ stay in the same interior interval. The cosine derivative then yields a projection interval gap greater than $d/16$. If $t>\pi/2-2\ell$, the two oriented projections on the original arc are at least $\cos(3\ell)$. After sampling, both signed equator margins have magnitude at least $\pi/2-3\ell-\kappa\sqrt d$, above $\eta$ by a fixed positive constant. The projection intervals again have gap at least $d/16$.

Take $\varepsilon=d/256$ and an internal $\varepsilon$-net of allowed frames. Rotating a cap through an angle at most $\varepsilon$ changes either projection endpoint by at most $\varepsilon$. Thus some frame of the true operator fits every scalar estimate within distance $2\varepsilon$ of its interval. Two distinct operators with successful fits would have interval gap at most $4\varepsilon<d/16$ at their separating test. Allocate confidence across the analyzers for all nine requests and use the scalar precision condition at $\varepsilon$. This gives the second row of the table.

### Lower bound for preselected analyzers on the plateau {#ou-nine-hopf-plateau-fixed-analyzers}

Fix $r_1<r\le r_2$, and take $0<d\le r_1$ and $\eta=\pi/4-d$. If all requests and analyzers are chosen before any observations, every deterministic call budget guaranteeing worst-case error at most $0<\alpha\le1/8$ is at least

$$
\Omega_r\left(\frac{\log(1/\alpha)}{d^{5/2}b^2U\log U}\right).
$$

For sufficiently large $U$ as above, the preselected list may be randomized, nominal settings may depend on the history, and each call may retain the full ordinate. The controller may stop early. The budget counts every call before stopping. In the precision range of the calibrated upper bound, the two bounds have the same power of the angular margin $d$, up to a logarithmic factor.

Use the [attaining pair for a relative right half-turn](#ou-nine-hopf-diagonal-factors) at budget $r_1$. Let $A$ and $B$ be the half-turns about $j$ and $i$, respectively, and let $T$ rotate about $j$ through $\pi-2r_1$. Use the identity factors for the first operator and $A,B$ for the second. Since $T$ and $A$ are $2r_1$ apart, two frames of angle $r_1$ realize this pair. For every preparation the two centers are orthogonal on axes $i,k$ and have inner product $3/5$ on axis $j$. Multiply both frames on the left by $G$ drawn from normalized Haar measure restricted to the ball of rotation angle at most $r-r_1$. The operators are fixed. The triangle inequality puts the two new frames within budget $r$.

For an analyzer $a$, the two projection intervals can be disjoint only if its angles to the centers differ by more than $2\eta$. At a request on axis $j$, the centers are $\arccos(3/5)=\pi/2-2r_1\le2\eta$ apart and the intervals always intersect. At a request on axis $i$ or $k$, let $k_*$ be a unit normal to the plane of the centers before applying $G$. Write $x_0,x_1$ for the rotated centers, $z_*=a\cdot Gk_*$, and $p_i=|a\cdot x_i|$ for $i=0,1$. The difference of analyzer-to-center angles in absolute value is at most $F=\arcsin p_0+\arcsin p_1\le\pi/2$. Since $p_0^2+p_1^2=1-z_*^2$,

$$
\cos F=\sqrt{z_*^2+(p_0p_1)^2}-p_0p_1\ge z_*^2.
$$

For the inequality, the square root minus the product is nonincreasing in the product, which is at most $(1-z_*^2)/2$. Thus disjoint intervals require $|a\cdot Gk_*|<\sqrt{\sin(2d)}\le\sqrt{2d}$. Under full Haar measure, $Gk_*$ is uniform on the sphere, so the belt has probability at most $\sqrt{2d}$. Conditioning on the fixed positive-measure rotation ball gives a probability at most $C_r\sqrt d$ for disjoint intervals at each preselected request and analyzer.

In each world choose the midpoint of the intersection as the scalar projection when the intervals intersect. When they are disjoint, use their nearest endpoints. For a chosen projection $y$, let $u$ be the normalized projection of the center onto $a^\perp$ and take the report $ya+\sqrt{1-y^2}\,u$. When the center is collinear with $a$, use the normalized projection onto $a^\perp$ of the coordinate axis least aligned with $a$, breaking ties in coordinate order. This rule places the report in the required cap. Since the centers are at most $\pi/2$ apart, moving each toward their common midpoint by up to $\eta$ gives two admissible reports at most $2d$ apart. The projected gap between the nearest endpoints is therefore at most $2d$. These choices precede the fresh shift and ordinate. Use independent offsets uniform on $[-b,b]$ in both worlds. The conditional laws agree on intersecting intervals. For disjoint intervals the uniform-offset estimate above bounds the per-call relative entropy by $O(d^2b^2U\log U)$, uniformly over nominal settings and with the full ordinate.

Include $G$ and the preselected list's random seed in the transcript. Their joint law is common to the two worlds, with the seed independent of $G$. Conditional on the seed, each request and analyzer is fixed. In the relative entropy chain rule the expected contribution of a call is at most $C_r\sqrt d$ times the bound for disjoint intervals. For a controller that stops early, pad each unused slot with a fixed symbol in both worlds. Summing over at most $N$ calls and forgetting $G$ bounds the relative entropy by $C_rN d^{5/2}b^2U\log U$. A worst-case error guarantee of $\alpha$ also applies to each mixture over $G$. The two-point testing inequality gives the stated lower bound.

The same bound holds for worst-case expected calls when the preselected sequence is followed in order. If the stopping time $\tau$ has worst-case expectation at most $n$, truncate at $\lfloor4n\rfloor$ calls. By Markov's inequality the event of stopping and outputting the second operator by then has probability at least $1-\alpha-1/4\ge5/8$ in the second world and at most $\alpha$ in the first. The relative entropy of this binary event is at least $(5/8)\log(1/\alpha)-\log 2\ge (7/24)\log(1/\alpha)$. Applying the same relative entropy bound to the truncated transcript gives the lower bound for $n$.

### Optimal call budgets for preselected and adaptive analyzers {#ou-nine-hopf-sharp-analyzer-cost}

*Hand derivation.* Fix $0\le r<\pi/2$ and $M,A>0$. Put $d=\rho(r)-\eta>0$ and take $0<\alpha\le1/8$, sufficiently large $U$, and $b^{(\log U)^A/4}\le d/256$. With visible analyzers, the optimal deterministic call budgets for worst-case identification error at most $\alpha$ are the entries below multiplied by $\log(1/\alpha)/(b^2U\log U)$. Constants may depend on the fixed $r,M,A$. The constructions use the full set of 48 requests and retain a measurement sign and one encoded ordinate bit per call.

| Common rotation budget | Preselected requests and analyzers | Adaptive choices |
| --- | --- | --- |
| $0\le r\le r_1$ or $r_2<r<\pi/2$ | $\Theta(d^{-2})$ | $\Theta(d^{-2})$ |
| $r_1<r\le r_2$ | $\Theta(d^{-5/2})$ | $\Theta(d^{-2})$ |

The uniform-offset relative entropy bound and the preselected lower bound on the plateau give the lower orders. On the plateau with $d>r_1$, the quadratic lower bound already has the required order since $\sqrt d\ge\sqrt{r_1}$. For the upper bounds, the geometry of pairs close to the threshold controls the candidate frame sets as the calibration becomes more precise.

#### Relative rotations close to the threshold {#ou-nine-hopf-relative-rotation-stability}

Use the relative factors $A,B,T$ above and write $m_r=\cos(2\rho(r))$. Take frames for two distinct operators and suppose every center inner product is at least $m_r-\epsilon$. For sufficiently small $\epsilon$, the rotation $T$ lies within $O_r(\epsilon)$ of one of a finite set of rotations.

For a relative right factor of grade $s\ne0$, the compared columns after relabeling are $Ye_n$ and $Ye_{n-s}$. Replacing $Y$ by $YR_n$, where $R_n$ is the half-turn about $e_n$, fixes the first column and reverses the second. Both preparations are allowed because right multiplication by a coordinate quaternion preserves the integer rays of norm three. If all inner products are nonnegative, it follows that all $(Ye_n)^{\mathsf T}T(Ye_{n-s})$ vanish. Let $W=3R_{i+j+k}$, with diagonal entries $-1$ and off-diagonal entries $2$. The preparations include $3Y=DW$ for all four diagonal rotations $D$. Averaging the zero equations over $D$ gives a relation among the diagonal entries. Multiplying by $D_{ii}D_{jj}$ before averaging gives a relation involving only $T_{ij},T_{ji}$. For $s=1$ and $(i,j)=(0,1)$, the column pairs $(n,n-s)=(0,2),(1,0)$ give coefficient rows $(-2,4),(4,1)$ of determinant $-18$. Cyclic relabeling treats the other pairs. Reversing the column pairs treats $s=2$. The diagonal row $(-2,4,-2)$ and its cyclic shifts force equal diagonal entries, so $T=I$. For $r_1\le r\le r_2$, this contradicts $d(T,A)\le2r$, since a nonzero-grade $A$ has rotation angle $2\pi/3>2r_2$. Compactness gives a uniform strictly negative bound on the smallest center inner product. For $r>r_2$, the sign reversal already gives a minimum of at most zero, below $m_r>0$. For $r\le r_1$, the preceding $-7/9$ bound at $q=1$ and the $2r_1$ rotation bound give a minimum uniformly below $-1/9\le m_r$. Thus a sufficiently small $\epsilon$ excludes nonzero grade on all three branches.

On the plateau with diagonal $B\ne I$, relabel its axis as $i$. Let $u$ be the absolute $i$ component of the rotation axis $a$ of $T$, and let $v\ge w$ be the other absolute components. Set $c=\cos\theta$ for its rotation angle, and write $P_+$ for the smallest $|a\cdot3Ye_n|$ in the positive slot and $P_-$ for the largest in the negative slots. Opposite tangential patterns give $P_+\le u+2(v-w)$ and $P_-\ge2(u+v)-w$. Thus $P_--P_+\ge u+w$ and $P_-\ge1/\sqrt3$. The inner product assumption gives

$$
c+(1-c)P_+^2/9\ge-\epsilon,\qquad
c+(1-c)P_-^2/9\le\epsilon.
$$

Consequently $c\le\epsilon$, and subtraction gives $(1-c)(P_-^2-P_+^2)\le18\epsilon$, so $u+w=O(\epsilon)$. Both projection extrema equal two at the signed coordinate axis associated with $v$. Their deviations from two are $O(\epsilon)$ because the scaled columns have length three. The inequalities now give $c=-4/5+O(\epsilon)$. The four limiting rotations have angle $\arccos(-4/5)$ about signed coordinate axes perpendicular to the axis of $B$. For $r<r_2$ on the plateau, the right-identity upper bound $1-16\cos^2r/9$ is strictly below zero. At the right endpoint the right-identity case is covered with the last branch below.

On the first branch let $c_*=-\cos(2r)$, so $m_r=(4+5c_*)/9$. The upper bound for $B=I$ lies below $m_r$. With $B\ne I$ and $A=I$, a negative slot gives an inner product at most $-\cos(2r)<m_r$. In the remaining case $A$ is a half-turn and $c\le c_*$. The four tangential patterns give $P_+\le|u-2(v-w)|\le2$. The deficit in the positive slot from $m_r$ is $[5(c_*-c)+(1-c)(4-P_+^2)]/9$. Both terms are nonnegative and the deficit is at most $\epsilon$. Hence $c_*-c=O(\epsilon)$ and $P_+\ge2-O(\epsilon)$. Since $u\le1$, the latter forces $2(v-w)-u\ge2-O(\epsilon)$ and $u+2w=O(\epsilon)$. The limiting axis must be the axis of $A$, since a perpendicular axis would put the limit at distance $\pi$ from $A$. The two limiting rotations are through angle $\pi-2r$ about the two orientations of that axis. Both saturate $d(T,A)=2r$.

For $r>r_2$, a nonidentity diagonal $B$ gives a minimum at most zero, strictly below $m_r$. At $r=r_2$, these right factors still use the plateau templates. For $r\ge r_2$ with $B=I$ let $h$ be the axis of $A$, $p=|a_h|$, $s_\theta=\sin(\theta/2)$ and $c_r=\cos r$. The frame constraint gives $ps_\theta\ge c_r$. The largest squared half-chord for an opposite pair in slot $h$ is at least $c_r^2(7+p^{-2})/9$, and the dot hypothesis bounds it above by $8c_r^2/9+\epsilon/2$. Thus $p^{-2}\le1+9\epsilon/(2c_r^2)$. The sum of the transverse absolute components is $v_\perp=O_r(\sqrt\epsilon)$. For sufficiently small $\epsilon$, one of the four sign patterns gives absolute scaled projection $p-2v_\perp>0$. Its half-chord gives $(p-2v_\perp)^2\ge1-9\epsilon/(2c_r^2)$ and hence $v_\perp=O_r(\epsilon)$. The same half-chord gives $c_r^2\le s_\theta^2\le c_r^2+9\epsilon/16$. The two limiting rotations again have angle $\pi-2r$ about the two orientations of the axis of $A$ and saturate $d(T,A)=2r$.

#### Readout at successively finer precisions {#ou-nine-hopf-multiscale-analyzers}

Begin at a fixed small resolution $e_0(r)\le1/8$ and halve the resolution $e$ until the final stage, which uses $e=d$. If $d\ge e_0(r)$, use only the final stage. The frame candidates for each operator start from a fixed internal $d/1024$-net of the allowed ball. At resolution $e$, estimate projections to precision $e/256$ and keep candidate frames whose projection intervals are within $e/256+d/1024$ of each consulted estimate. Rotating a cap moves its projection endpoints by at most the rotation angle. Thus the same candidate frame within $d/1024$ of the truth survives whenever all consulted estimates succeed.

The adaptive strategy takes an internal $e/1024$-net of each surviving frame set. For each cross-label representative pair choose a request of maximal center distance $\Delta$ and the analyzer along the center difference. If $\Delta>2\eta$, its interval gap is at least $2\sin(\Delta/2-\eta)$. If any surviving pair had a center distance at least $2\rho(r)+e$, its representatives would have maximal distance at least $2\rho(r)+e-2e/1024$. Moving from the representatives to the candidate pair changes the gap by at most $2e/1024$, so the intervals cannot both fit the same estimate. Hence after the stage all cross-label pairs have minimum center dot product at least $\cos(2\rho(r)+e)\ge m_r-e$. At the final stage every cross-label pair has some distance at least $2\rho(r)$ by the sharp threshold, so the representatives have distance at least $2\rho(r)-2d/1024$. The same gap argument leaves at most one label.

Whenever more than one label survives, fix a frame $F_0$ of a second label. For the label under consideration, stability places all its frames $F_1$ in finitely many balls of radius $O_r(e)$, since $F_1=F_0 U_0 T U_1^{-1}$. The volume packing bound in the compact three-dimensional rotation group bounds the number of points of the next internal net because the next resolution is at least $e/2$. The first resolution is also bounded below in terms of $r$. Thus every stage uses $O_r(1)$ representatives and analyzer tests. The argument uses the geometric constraint for every pair of surviving labels, so the test count holds on every history. Once only one label remains, output it. Use a fixed default on an empty set. End adaptive measurements at that point or complete the preselected list and disregard the remaining readings.

On the plateau one can perform each stage's measurements in advance. Use the earlier coordinate circles with arclength spacing $\sqrt e/200$. When representative centers have distance $\Delta\ge2\eta+e/2$, some sampled analyzer gives a projection gap of at least $e/64$. If $\Delta/2\le\pi/2-1/5$, the normal deviation reduces the polar angle difference by less than $0.01e$. Each cosine is multiplied by a factor between $1-e/40000$ and one, and the polar angles stay in $[1/20,\pi-1/20]$. After subtracting $2\eta$, the cosine slope gives a gap of at least $0.49e\sin(1/20)>e/64$. If $\Delta/2>\pi/2-1/5$, both signed equator margins are at least $\pi/2-3/10-\sqrt e/200$ in opposite directions, which also suffices. At the beginning of the stage select one such test per qualifying representative pair from the predetermined list. Moving to the actual candidates costs at most $2e/1024$ in interval gap, so the separation still exceeds twice the fit tolerance. Both the stage contraction and the final exclusion follow. The physical list has $O(e^{-1/2})$ tests at each stage, and the fit consults $O_r(1)$ of them. Their indices depend only on previous stages, so conditioning on those stages and averaging over the intervening calls preserves the scalar error bound at each consulted test.

On the first and last branches, one can preselect only $O_r(1)$ tests per stage. Take $r>0$. For two candidates whose maximum center distance exceeds the threshold by at most $e$, the first- and last-branch templates put $F_0^{-1}F_1$ within $O_r(e)$ of a fixed rotation of angle $2r$. Write $t_i$ for the angle of $F_i$ and lift each frame to $(\cos(t_i/2),\sin(t_i/2)u_i)$. The triangle inequality gives $t_i=r+O_r(e)$. The quaternion inner product is at most $\cos r+O_r(e)$ and equals $\cos((t_0+t_1)/2)+\sin(t_0/2)\sin(t_1/2)(1+u_0\cdot u_1)$. Therefore $u_0+u_1=O_r(\sqrt e)$. The vector part of the relative quaternion is $-\sin((t_0+t_1)/2)u_0+O_r(\sqrt e)$. Its axis lies within $O_r(e)$ of the fixed template axis, so the two frames are within $O_r(\sqrt e)$ of the equal-angle split of that rotation.

For each request and each template pair, place a net of mesh $\sqrt e/8$ in the sphere cap of radius $O_r(\sqrt e)$ about the template center-difference direction. It suffices to use requests with template center distance at least $\rho(r)$. At a maximizing request whose actual distance exceeds $2\rho(r)$ by at most $e$, the actual center-difference direction lies in one such cap. The unnormalized difference has length at least $2\sin\rho(r)>0$. Each cap needs a bounded number of points. For excess in $[e/2,e]$, projecting a nearby sampled analyzer into the center plane shifts the two polar angles equally. Restoring the normal component reduces their difference by at most $e/32$, since the angles stay in $[\pi/6,5\pi/6]$. After subtracting $2\eta$, the angular gap is at least $15e/32$, giving a projection interval gap of at least $15e/64$. The final scale also handles excess below $d/2$ because the original surplus is at least $2d$. For excess above $e_0$, use a fixed sphere net of mesh at most $e_0/8$. The exact analyzer gives a gap at least $2\sin(e_0/2)$, and moving to the net costs at most $e_0/4$, leaving more than twice the fit tolerance. If $d\ge e_0$, use the same net at the final precision. The exact gap is at least $2\sin d$ and the loss is at most $d/4$. The same simultaneous interval fit suffices. At $r=0$ the frame constraint gives $T=A$, and the known-frame construction above applies directly.

For planned stages $j=0,\ldots,J$, allocate failure probability $\alpha 2^{-(J-j+1)}$ across the bounded number of tests consulted at stage $j$. Conditional median amplification gives $O((\log(1/\alpha)+J-j+1)/(e_j^2b^2U\log U))$ calls per test. A preselected procedure can complete its entire physical list after fixing the decoded output. Counting all physical calls gives one extra factor $O(e_j^{-1/2})$ for a preselected schedule on the plateau. The resolutions decrease geometrically to $d$, so summing the weighted costs gives the quadratic and $5/2$ powers in the table with no additional logarithm in the number of scales.

### Adaptive analyzers using the band acceptance bit {#ou-nine-hopf-adaptive-band-bit}

*Hand derivation.* For each fixed $0\le r<\pi/2$ and $M>0$, the visible-analyzer experiment has optimal adaptive deterministic call budget

$$
\Theta_{r,M}\left(\frac{\log(1/\alpha)}{d^2b^2U\log U}\right),
\qquad U=\min(H,1/(2b)),\qquad d=\rho(r)-\eta.
$$

This holds for every $0<d\le\rho(r)$, $0<\alpha\le1/8$, and sufficiently large $U$ depending only on $M$. Each call retains the measurement sign $Z$ and the single band bit $B$. The controller knows its own fresh shift sign $q$. The construction uses all 48 requests and discards candidate frames using signs forced by their caps.

Use the preceding resolution schedule and internal nets. At resolution $e$, choose one request and analyzer for each pair of representatives from distinct labels. Use a request of maximal center distance $\Delta$ and the unit analyzer along the difference of those centers. At nominal setting $s=M$, estimate the sign by the block statistic $-qZB$. If the true center $x$ satisfies $|\tau_a(x)|\ge\eta+e/8$, then every admissible report has projection of the same sign and magnitude at least $\sin(e/8)$. The conditional score means have that sign and magnitude at least a constant times $pbUe$, and the second moment is $p\asymp_M\log U/U$. The conditional block and majority bounds from the acceptance-bit sign test apply at margin $e/8$. A sign test at such a true center therefore has conditional error at most $\delta$ with $O_M(\log(1/\delta)/(e^2b^2U\log U))$ raw calls. All chosen tests use this budget, including those whose true center does not force a sign.

Keep a candidate if its sign agrees with each test for which its own center has $|\tau_a|\ge\eta+e/4$. A candidate frame within $d/1024$ of the truth imposes only signs forced at a true margin of at least $\eta+e/8$, by the Lipschitz bound on $\tau_a$ and $e\ge d$. This candidate survives as long as every forced test succeeds.

If two surviving frames of distinct labels have center distance at least $2\rho(r)+e$ at any request, their representatives have maximal center distance $\Delta\ge2\rho(r)+e-2e/1024$. At the chosen analyzer the representative centers have signed equator distances $\Delta/2$ and $-\Delta/2$, including for antipodal centers. Transferring back to the two frames changes each distance by at most $e/1024$. The two candidates must then agree with opposite signs at the same test, since both absolute distances exceed $\eta+e/4$. At the final resolution $e=d$, the geometric threshold alone gives maximal center distance at least $2\rho(r)$ for any two distinct labels. After both net transfers the two absolute distances are at least $\rho(r)-2d/1024>\eta+d/4$. Thus at most one label survives. Use the sole remaining label when one survives and a fixed default if none survives.

The contraction gives minimum center dot product at least $m_r-e$ for every cross-label pair. Relative rotation stability and packing therefore give a bounded number of tests per stage, as in the preceding multiscale fit. Conditional on the history at the start of a stage, allocate its failure budget $\alpha 2^{-(J-j+1)}$ across these tests. Count every raw call, including rejections. The same weighted geometric sum gives the stated upper bound. The uniform-offset adaptive lower bound with full ordinates applies to the band experiment by data processing and matches the upper bound.
