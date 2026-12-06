# Reflection Quotients and Proper Time of the Arc Body

[Arc-body registration and tangent transport](appendix-a-actual-body-transport.md)

## A global perpendicular report and its reflection quotient {#ou-actual-body-global-hopf-quotient}

`ARGUED` On the selected three-dimensional spindle, write $q=\cos\theta+\sin\theta(\cos\phi\,i+\sin\phi\,j)$ for $0\le\theta\le\pi/2$. The one-axis report with the perpendicular analyzer is
$$
H_k(q)=(\sin(2\theta)\sin\phi,-\sin(2\theta)\cos\phi,\cos(2\theta)).
$$
It is independent of $\phi$ at the tips and gives a continuous bijection from the closed spindle boundary to the unit sphere. The actual reflection $\theta\mapsto\pi/2-\theta$ changes only its last coordinate. With the body metric $d\theta^2/2+r(\theta)^2d\phi^2$, the radial stretch is $2\sqrt2$ and the transverse stretch is $\sin(2\theta)/r(\theta)=2(1+\cos\theta+\sin\theta)$. These give the sharp global report-chord bounds
$$
\frac{4\sqrt2}{\pi}\,d_{\rm body}(x,y)
\le |H_k(x)-H_k(y)|
\le 2(1+\sqrt2)\,d_{\rm body}(x,y).
$$
The intrinsic report distance is between $2\sqrt2$ and $2(1+\sqrt2)$ times body distance by integration on regular paths and completion at the tips. The ratio of spherical chord to arclength is between $2/\pi$ and $1$. The tip pair realizes the lower chord bound, and short angular secants at the waist approach the upper bound.

With $q=a+bi+cj$, the equatorial report $P(q)=(2ac,-2ab)$ takes values in the closed disk and identifies exactly the body reflection classes. Write $u,v$ for two reports, $b_0=|u-v|$, and $D$ for the smallest full-sphere chord after either point may be reflected. Matching the signs of the hidden coordinates gives
$$
D^2=b_0^2+\big(\sqrt{1-|u|^2}-\sqrt{1-|v|^2}\big)^2.
$$
If $r_0=|u|\ge s_0=|v|$, then $s_0\ge|r_0-b_0|$. Hence the height difference is at most $\sqrt{1-(r_0-b_0)^2}-\sqrt{1-r_0^2}$. This expression increases for $b_0/2\le r_0\le1$, because $x/\sqrt{1-x^2}$ increases on $(-1,1)$. Its maximum at $r_0=1$ gives the sharp bounds $b_0\le D\le\sqrt{2b_0}$. Two equatorial reports attain the lower bound. The reports $(1,0),(1-b_0,0)$ attain the upper bound.

Let $d_I([x],[y])=\min(d_{\rm body}(x,y),d_{\rm body}(x,Iy))$, where $I$ is the body reflection. The largest pairwise quotient distance for equatorial report discrepancy at most $\delta\le1$ is
$$
\frac{1}{\sqrt2}\arcsin\sqrt{\delta/2}
=\frac{\sqrt{\delta}}{2}+O(\delta^{3/2}).
$$
Indeed the report quotient arclength is $2\arcsin(D/2)$, and the two extremal disk points have full representatives on a common meridian for $\delta\le1$. Their body distance attains the radial stretch bound. Thus the reflection-invariant projection preserves the exact classes and has a square-root inverse modulus at the waist. [Proof and independent review](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7304837015)

## Proper time of a timed reflection quotient {#ou-actual-body-quotient-proper-time}

`ARGUED` Use the static product metric in units $c=1$ and an absolutely continuous lift $q$ with $|\dot q|_g\le1$ almost everywhere. With exact continuous timed reports, the reflection quotient determines its proper time. At any body point $x$ fixed by $I$, the quotient distance to a nearby point is exactly the body distance. At $x\ne Ix$ the same holds for all $y$ with $d_{\rm body}(x,y)<d_{\rm body}(x,Ix)/2$ by the triangle inequality. Thus an absolutely continuous lift has the same metric speed almost everywhere as its quotient path, and its proper time is the integral of $\sqrt{1-|\dot{\pi q}|^2}$ along the timed quotient.

Two disjoint smooth meridian excursions $\alpha_1,\alpha_2$ from the waist give paths at $\theta(t)=\pi/4+\alpha_1(t)\pm\alpha_2(t)$. They share endpoints, all timed disk reports and proper time. Between the two excursions at nonzero values $a_1,a_2$, the full report overlaps are $\cos(2(a_1-a_2))$ and $\cos(2(a_1+a_2))$, giving different positive-overlap logarithmic clock readings for small excursions.

The disk projection also changes the deterministic noise scale. With a stationary waist path as one candidate, use $\theta_\delta(t)=\pi/4+a\sin(2\pi m t/L)$ as the other, where $a$ is a small fixed multiple of $\sqrt\delta$ and the integer $m$ has order $a^{-1/4}$. The signed endpoints agree, the paths have uniformly bounded $C^{3,1}$ norms and the disk report difference is at most $2a^2\le\delta$ throughout. The body speed squared of the moving path is $\dot\theta_\delta^2/2$. Its proper-time deficit has leading term $\pi^2a^2m^2/(2L)$, of order $\delta^{3/4}$. One common noisy report therefore forces a worst-case error at least a fixed multiple of $\delta^{3/4}$, even with continuous sampling. [Proof and independent review](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7304978990)

The same rate is an upper bound for the clock deficit near a stationary waist report. A disk history at uniform distance $O(\delta)$ from that report has $|\theta-\pi/4|=O(\sqrt\delta)$ and azimuth error $O(\delta)$. A one-sided four-point derivative formula reproduces cubics and bounds $\|f'\|_\infty$ by $C(\|f\|_\infty/h+h^3)$ for a bounded $C^{3,1}$ coordinate difference. Taking $h$ of order $\|f\|_\infty^{1/4}$ gives radial speed $O(\delta^{3/8})$ and angular speed $O(\delta^{3/4})$. Thus the body speed squared and the total proper-time deficit are $O(\delta^{3/4})$. [Stationary waist upper bound](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7305068130)

## A relative reflection sign in the right-join clock {#ou-actual-body-right-join-parity}

`ARGUED` For a three-point comparison with middle report $B$ on the waist, denote the equatorial reports by $p_A,p_B,p_C$ and the nonzero hidden height magnitudes of $A,C$ by $a,c$. Both leg overlaps, $u=p_A\cdot p_B$ and $v=p_C\cdot p_B$, are known. With $w_0=p_A\cdot p_C$, the direct overlap is $w=w_0\pm ac$ according to the relative signs of the heights. The positive-overlap logarithmic clock is additive when $w=uv$. If $|uv-w_0|\ne ac$ then neither parity gives additivity. If $|uv-w_0|=ac$ exactly one does. A common reflection preserves the relative sign.

For $A=(49,10,10)/51$, $B=(1,0,0)$ and $C=(49,-10,10)/51$ in full report coordinates, the registered spinor rays are $61-10i+49j$, $1+j$ and $61+10i+49j$. Reflecting $C$ gives ray $41+10i+49j$ with the same equatorial report. The two leg overlaps stay $49/51$. The direct overlap is $2401/2601$ with $C$, giving exact additivity, and $2201/2601$ with the reflected lift, giving a direct-minus-folded defect $\log(2401/2201)$ on the unit log-clock scale. This is an exact right angle in the report sphere. The pullbacks of its two report tangent directions have nonzero inner product in the actual body metric because its two reciprocal squared stretches are unequal. [Rational replay and proof](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7305083357)

A continuous exact disk record gives the magnitude of the omitted height $z$ through $z^2=1-|P|^2$. For a finite-order zero of a smooth height, the sign changes across the zero precisely at odd order. At a flat enough zero, smooth reflected continuations can preserve the disk record and leave the sign undetermined. If the height is analytic on a connected interval, two compatible analytic heights satisfy $(z_1-z_2)(z_1+z_2)=0$. The identity theorem makes one global choice of sign sufficient. The frozen critical-line statement [@thm-ou-ch03-imported-rh] supplies $\rho=1/2+i\gamma$ for the nontrivial zeros. A model height prepared as a finite real trigonometric sum at selected ordinates $\gamma$ is analytic, so the global sign conclusion applies to it. An infinite zero law needs its own time-regularity estimate. [Signed lift from an exact timed quotient](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7305185516)

## Exact coherent reflection with an undisclosed meridian {#ou-actual-body-hidden-axis-reflection}

`MODEL / ARGUED` Fix the quaternion amplitude space $\mathbb C^4$ with its real orthonormal coordinates $(1,i,j,k)$. An occurrence supplies fresh independent copies of the pure ray $q=c+s u$, where $u\in S^2$ is a fixed but undisclosed imaginary unit, $c=\cos(\theta_o/2)$, $s=\sin(\theta_o/2)$, and $e^{i\theta_o}=(\gamma_o+i/2)/(\gamma_o-i/2)$. The processor receives neither occurrence nor meridian label, and its instruments are independent of both. It must work for every $u$ and every actual occurrence, keeping the same input through any retries. The desired pure carrier ray is the [actual rational body reflection](appendix-a-actual-body-transport.md#ou-revolved-projective-reflection), $F(w+v)=|v|^2+w v$ for ordinary registered rays, where here $|v|^2$ denotes the real sum of squares. On this input it is the ray of $s+c u$, since $F(q)=s(s+cu)$.

The optimal first nonzero finite budget is two copies and its optimal success probability is $s^2/3$. Every exact protocol stopping almost surely has pointwise mean count at least $\max(2,c^2/s^2)$, and a fixed repeated two-copy filter gives mean $6/s^2$. In particular
$$
\max(2,4\gamma_o^2)\le\inf\mathbb E_{o,u}T\le6(4\gamma_o^2+1).
$$
The mean count averaged over the original signed occurrence law $p_o=A/(b^2+\gamma_o^2)$ is infinite for every such protocol. These are costs for coherent pure carrier copies in the specified model.

### Exact first-threshold filter

A finite $N$-copy success Kraus amplitude is a homogeneous polynomial vector of degree $N$ in $(w,x,y,z)$, the four coordinates of $q$. Its collinearity minors with the polynomial target vanish on the actual circle for each $u$. Those minors are trigonometric polynomials with infinitely many distinct zeros accumulating at the scalar anchor. Hence they vanish on that entire circle, and varying $u$ gives the real unit sphere. Homogeneity extends the polynomial identity to the whole real space and thus to its complexification. The four target coordinates $(x^2+y^2+z^2,wx,wy,wz)$ have gcd one over $\mathbb C[w,x,y,z]$. By unique factorization any collinear polynomial vector is their common polynomial multiple. Therefore the degree must be at least two for nonzero success. At degree two all successful Kraus operators on the symmetric subspace are constant multiples of the same map $C$.

In the normalized symmetric basis $D_{ii}=e_i\otimes e_i$, $D_{ij}=(e_i\otimes e_j+e_j\otimes e_i)/\sqrt2$ for $i<j$, use
$$
CD_{ii}=e_0\ (i=1,2,3),\qquad CD_{0i}=e_i/\sqrt2,\qquad CD_{00}=CD_{ij}=0\ (0<i<j).
$$
Then $Cq^{\otimes2}=F(q)$ and $CC^\dagger=\operatorname{diag}(3,1/2,1/2,1/2)$. Trace nonincrease implies that the squared scalar coefficients of all success Kraus operators sum to at most $1/3$. The Kraus operator $C/\sqrt3$ attains the bound, with the complementary failure effect. Since $\|F(q)\|^2=s^2$, its probability is exactly $s^2/3$. Repeating this filter on independent pairs at the same occurrence until its first success has mean $6/s^2$ and preserves the occurrence law.

### The stopping cost under changes of meridian

At a fixed actual phase, compare $u$ with a nearby unit axis $u_\delta$ satisfying $u\cdot u_\delta=\cos\delta$. Their one-copy positive root overlap is $a_\delta=c^2+s^2\cos\delta$ for small $\delta$, and the reflected pure targets have overlap $b_\delta=s^2+c^2\cos\delta$. At a finite horizon $N$ retain every stop/continue flag and write $s_N(u)=\Pr_{o,u}(T\le N)$. By monotonicity of root fidelity, appending a fresh copy on each continuing branch gives for the root fidelity $\mathcal F_N$ of the two truncated output states
$$
1-\mathcal F_N\le(1-a_\delta)\sum_{k=0}^{N-1}\sqrt{\Pr_{o,u}(T>k)\Pr_{o,u_\delta}(T>k)}.
$$
Indeed the appended copy multiplies the continuing block's fidelity by $a_\delta$, while the block's fidelity before appending is at most the square root of the product of its masses. Discarding other registers at the final horizon, the exact success rays and classical success flag give
$$
1-\mathcal F_N\ge\sqrt{s_N(u)s_N(u_\delta)}(1-b_\delta).
$$
Finite-horizon probabilities are continuous in $u_\delta$ because they are fixed effects on finitely many copies. Divide by $1-a_\delta$ and take $\delta\to0$ to obtain $s_N(u)c^2/s^2\le\mathbb E_{o,u}\min(T,N)$. As $N\to\infty$, almost-sure termination and monotone convergence give the claimed mean lower bound. The primitive degree also forces $T\ge2$. For the Cayley input, $c^2/s^2=4\gamma_o^2$, so the summands in $\sum_o p_o\mathbb E_{o,u}T$ are at least $4A\gamma_o^2/(b^2+\gamma_o^2)$ and fail to tend to zero. Any finite-budget success effect also vanishes at $q=1$, since every Kraus polynomial is a multiple of $F$. Its infimum success on the actual support is therefore zero by continuity at the accumulating anchor.

If the oriented meridian $u$ is supplied in advance, the same reflection is the fixed unitary swapping the coordinate vectors $1,u$ and preserving their orthogonal complement, with exact cost one copy. The two signs of $s$ give the same ray prescription. Thus the body reflection is a projective equivalence, while the resource for realizing it on undisclosed coherent carriers depends on meridian information. The known-meridian [harmonic and heap-continuation cost theorem](appendix-g-finite-trigram-channel-moments.md#ou-hopf-circle-joint-harmonics) uses that oriented calibration explicitly.

### The coherent one- and two-step heap targets with hidden axis {#ou-heap-hidden-axis-first-threshold}

Under the same undisclosed-axis input contract, the pure target $q^2=[q,1,q]$ has first nonzero threshold two and optimal probability $1/4$ there. The joint pure target $q\otimes q^2$ has threshold three and optimal probability $(5-\sqrt{13})/4$ there. In contrast with the known circle, the hidden-axis joint threshold probability is strictly below $1/2$.

To see this, write the square polynomial tuple $S(q)=(w^2-x^2-y^2-z^2,2wx,2wy,2wz)$, and $T(q)=q\otimes S(q)$. Each tuple has relatively prime coordinates, so the preceding collinearity argument gives the thresholds by degree, and gives only constant multiples of the canonical polynomial map at the threshold. Each target has norm one for real unit $q$. For a degree $N$ polynomial tuple $P$ its map $B_N$ on normalized symmetric basis vectors indexed by occupation $\alpha$ has column equal to the coefficient of $q^\alpha$ in $P$ divided by $\sqrt{N!/\prod_i\alpha_i!}$. This follows by expanding $q^{\otimes N}$. The best success probability is $1/\|B_N\|^2$, by trace nonincrease and scaling the map to a contraction.

For $S$, direct coefficient multiplication gives $B_2B_2^\dagger=\operatorname{diag}(4,2,2,2)$. For $T$, let $e_{ab}=e_a\otimes e_b$, $t=e_{11}+e_{22}+e_{33}$, and $D=B_3B_3^\dagger$. The scalar-trace block has $De_{00}=2e_{00}-(2/3)t$, $Dt=-2e_{00}+(4/3)t$, with eigenvalues $(5\pm\sqrt{13})/3$. Each mixed block $(e_{0i},e_{i0})$ has matrix $\begin{pmatrix}4/3&2/3\\2/3&2\end{pmatrix}$ and eigenvalues $(5\pm\sqrt5)/3$. The symmetric traceless imaginary-index space has eigenvalue $4/3$ (dimension five), and its antisymmetric space has eigenvalue zero (dimension three). These exhaust all 16 output dimensions. Hence the highest eigenvalue of $D$ is $(5+\sqrt{13})/3$. The stated threshold probabilities follow.

For almost-sure exact stopping, restricting to any one known meridian gives the pointwise lower bounds four for the square and five for the joint target by the known-circle theorem. Repeating the respective optimal threshold filter until success supplies upper bounds eight and $5+\sqrt{13}$ on their optimal expected copy counts. The first-threshold optimum is exact, while the stopping bounds leave a gap for the undisclosed-axis contract.
