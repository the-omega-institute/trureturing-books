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

## Directional tests for reflection on the full Hopf sphere {#ou-hopf-directional-reflection-kernels}

Use the full Hopf report $x\in S^2$, in which the body reflection acts by $I(x_1,x_2,x_3)=(x_1,x_2,-x_3)$. For a probability law $\mu$ on the report let $\sigma=\mu-I_*\mu$, and put $A(x)=-x$. A paired directional query at $a\in S^2$ returns the difference of the scalar means of $K(a\cdot x)$ and $K(Ia\cdot x)$ under $\mu$. Its true value is
$$
F_K(a)=\int_{S^2}K(a\cdot x)\,d\sigma(x).
$$
Each query may use any direction. This is a model of paired analyzer readings on the Hopf report, with one unknown additive error per paired reply, fixed as a function of direction before randomization and bounded by $\eta$ in absolute value.

**Exact identification.** For even $k\ge4$, fix $0<t<1$ and take $K_{\rm rec}(u)=u^{k-1}/(1-tu^2)$. Its readings vanish in every direction exactly when $A_*\sigma=\sigma$. For example, with normalized spherical area $\omega$ and $0<|b|<1$, the law $(1+b x_1x_3)\omega$ has the same reflection quotient as $\omega$. Its defect $2b x_1x_3\,\omega$ is nonzero and all reciprocal readings vanish. For any fixed real $z$ with $0<|z|<1$, the asymmetric kernel $K_{\rm as}(u)=u^{k-1}/(1+zu)$ gives zero readings in every direction exactly when $\sigma=0$.

For the proof write $\lambda_\ell(K)=\tfrac12\int_{-1}^1K(u)P_\ell(u)\,du$ for the Legendre multiplier. Rodrigues' formula and $\ell$ integrations by parts give zero contribution from $u^j$ when $j<\ell$ or $j-\ell$ is odd. For $j\ge\ell$ of matching parity the contribution is positive, since it is a positive multiple of $\int_{-1}^1u^{j-\ell}(1-u^2)^\ell\,du$. The boundary terms vanish because $(1-u^2)^\ell$ vanishes to order $\ell$ at both endpoints. In the uniformly convergent series for $K_{\rm rec}$, every odd multiplier is positive and every even multiplier is zero. For $K_{\rm as}$ the coefficient at degree $j\ge k-1$ is $(-z)^{j-(k-1)}$. All contributing terms at a given parity have the same sign, so every multiplier is nonzero. The Funk–Hecke formula multiplies each degree-$\ell$ harmonic moment of $\sigma$ by $\lambda_\ell$ to give the corresponding moment of $F_K$ against $\omega$. Since spherical polynomials are dense in continuous functions, the reciprocal data test the antipodally odd moments, while the asymmetric data determine $\sigma$.

**Sharp stability.** For the asymmetric kernel use the bounded Lipschitz norm of $\sigma$ with the spherical geodesic metric and test functions of supremum norm and Lipschitz constant at most one. The sharp separation order under bounded error is $1/\log(1/\eta)$ as $\eta\downarrow0$, even when the reflection quotient law is fixed to that of $\omega$. A fixed set of $O(\log^2(1/\eta))$ directions suffices for the upper bound.

For $\ell\ge k$, the individual term of degree $\ell$ gives
$$
|\lambda_\ell(K_{\rm as})|
\ge \frac{|z|^{\ell-(k-1)}}{2^{\ell+1}}\int_{-1}^1(1-u^2)^\ell\,du
\ge c_z\,\frac{(|z|/2)^\ell}{\sqrt{\ell+1}}.
$$
The second inequality follows by restricting the integral to $|u|\le(2\ell)^{-1/2}$. The smaller nonzero multipliers can be included by reducing $c_z$. To approximate a unit bounded Lipschitz function, convolve it with the normalized positive zonal polynomial whose value at geodesic distance $\theta$ is proportional to
$$
J_r(\cos\theta)=\left(\frac{\sin(r\theta/2)}{\sin(\theta/2)}\right)^4 .
$$
Its degree in $\cos\theta$ is at most $2(r-1)$. The unnormalized mass is at least a positive multiple of $r^2$ by integrating over $0\le\theta\le1/r$. The first angular moment is $O(r)$ by $J_r\le\min\{r^4,C\theta^{-4}\}$ and integration against $\theta\sin\theta\,d\theta$. Hence the normalized convolution approximates uniformly to $O(1/r)$. Take $r=\lfloor n/2\rfloor+1$ to obtain a polynomial $P$ of degree at most $n$ within $C/n$ of the test, with $\|P\|_2\le1+C/n$ for normalized area. Dividing its harmonic coefficients by the multipliers produces $Q$ with $\|Q\|_2\le C C_0^n$ for some fixed $C_0>2/|z|$. Putting $s=\|F_{K_{\rm as}}\|_\infty$, the identity $\int P\,d\sigma=\int QF_{K_{\rm as}}\,d\omega$ and $\|\sigma\|_{\rm TV}\le2$ give $\|\sigma\|_{\rm BL}\le C(n^{-1}+C_0^n s)$. A sufficiently small fixed multiple of $\log(1/s)$ for $n$ gives the upper modulus. The case $s=0$ follows from exact identification.

To implement the test, truncate the geometric kernel series so that the response polynomial in $a$ has degree $n=O(\log(1/\eta))$ and uniform error at most $\eta$. A maximal geodesic $1/(2n)$-separated set is a net with $O(n^2)$ points by the disjoint cap area bound. Along each great circle the response polynomial restricts to a trigonometric polynomial of degree at most $n$. Bernstein's derivative inequality makes its spherical Lipschitz constant at most $n$ times its sup norm. Its full norm is therefore at most twice its maximum magnitude on the net. Accept only when every sampled reply is at most $\eta$ in magnitude. Then the polynomial at the nodes has magnitude at most $3\eta$, and the true full norm is at most $7\eta$. The modulus gives the claimed upper bound.

For the lower bound write $\theta$ for colatitude and $\phi$ for azimuth, and take $g_n(x)=x_3\cos(n\phi)$ away from the poles, with arbitrary bounded values at the poles. The probability $(1+g_n/2)\omega$ has the same reflection quotient as $\omega$, and its defect is $g_n\omega$. The azimuthal frequency makes the defect annihilate every spherical polynomial of degree less than $n$. Truncating the kernel series shows that the full response has norm $O_z(|z|^n)$. The test $\kappa x_3\sin\theta\cos(n\phi)/n$ extends continuously to the poles and has uniformly bounded gradient for fixed $\kappa>0$, since the azimuthal derivative is divided by $\sin\theta$ in the spherical metric. For sufficiently small fixed $\kappa$ it is a unit bounded Lipschitz test, and its integral against $g_n\omega$ is a positive constant times $1/n$. Take $n$ of order $\log(1/\eta)$ large enough that the full response is at most $2\eta$. Its midpoint with zero is an admissible reply function for both inputs, so even arbitrary adaptive randomized directions cannot meet error caps summing to less than one at that separation.

### Sharp separation with finitely many directions {#ou-hopf-directional-query-budget}

Fix $K_{\rm as}$ and test the null $\sigma=0$ against $\|\sigma\|_{\rm BL}\ge\delta$. With at most $Q\ge1$ queries and sufficiently small $\eta>0$, the smallest detectable separation has order
$$
\max\!\left\{Q^{-1/2},\,\frac{1}{\log(1/\eta)}\right\}.
$$
This holds for deterministic adaptive tests and for randomized adaptive tests whose probability of accepting the null under each alternative is zero and whose null rejection probability is at most a fixed $\beta<1$. Both lower bounds hold with the reflection quotient law fixed to that of $\omega$. Thus reaching the full-direction noise rate in these two classes requires order $\log^2(1/\eta)$ queries.

The degree-$m$ truncation $P_m$ of the response has uniform error at most $Ce^{-cm}$ by the geometric series. Use the spherical net and polynomial norm bound above. Choose $m$ of order $\min\{\sqrt Q,\log(1/\eta)\}$ with a small enough coefficient for the net to use at most $Q$ nodes. Accept when every reply has magnitude at most $\eta$. The null always passes. On acceptance the true node values have magnitude at most $2\eta$, so the full true response has norm at most $4\eta+3Ce^{-cm}$. The logarithmic modulus gives $\|\sigma\|_{\rm BL}\le C'/m$. The trivial bound $\|\sigma\|_{\rm BL}\le2$ covers bounded $m$, including budgets too small for this net. The midpoint construction above gives the noise-dependent lower bound.

For the query-dependent lower bound, fix any list of $q\le Q$ directions. Put $2Q$ disjoint geodesic balls $B_i$ of radius $r=c_0/\sqrt Q$ in a fixed cap strictly inside the northern hemisphere. Take a maximal $3r$-separated set in a smaller cap. Its radius-$3r$ balls cover that cap, and each has area $O(r^2)$, so a sufficiently small $c_0$ gives at least $2Q$ centers. Their reflected balls $IB_i$ lie in the southern hemisphere. Set $\psi_i=\mathbf 1_{B_i}-\mathbf 1_{IB_i}$. Vanishing responses at the $q$ directions give a homogeneous linear system $Mv=0$ for the density $g=\sum_i v_i\psi_i$. An extreme point of $\ker M\cap[-1,1]^{2Q}$ has at least $2Q-q$ coordinates of magnitude one. With more than $q$ interior coordinates, a nonzero kernel vector supported on those coordinates would give a feasible perturbation in both directions.

The density $g$ is reflection odd and $|g|\le1$, so $(1+g/2)\omega$ is a probability with the quotient law of $\omega$ and defect $g\,\omega$. Sum the functions $\operatorname{sgn}(v_i)(r-d(x,y_i))_+$ on the northern balls with centers $y_i$, where $d$ is geodesic distance. The sum has sup norm at most $r\le1$ and Lipschitz constant at most one. A shortest arc between points in distinct balls crosses both boundaries, so its length bounds the sum of the two heights. Each unsigned function has integral at least $c_1r^3$ by restricting to the concentric ball of radius $r/2$. The signed test gives $\|g\,\omega\|_{\rm BL}\ge c_1 r^3\sum_i|v_i|\ge c_1 Qr^3$. For a deterministic adaptive test, take the directions from the all-zero null transcript. The constructed alternative gives the same transcript.

For a randomized test, the seeds accepting the all-zero null transcript have probability at least $1-\beta$. Among these seeds, some query count $q$ occurs with positive probability. Take a support point of the conditional distribution of their ordered direction lists and use the preceding construction at that list. The true response $F=F_{K_{\rm as}}$ is continuous and vanishes at every listed direction. Some product neighborhood has positive conditional probability and all its listed responses have magnitude at most $\eta$. If $q=0$ the space consists of the empty list. Fix the alternative's error function to $-\operatorname{clip}_{[-\eta,\eta]}F$. Every seed in that neighborhood follows its all-zero transcript and accepts the alternative. This rules out zero false acceptance at separation of order $Q^{-1/2}$.

At $\eta=0$ the deterministic query lower bound still holds. A randomized test can query one uniform direction and accept exactly at zero. For a nonzero defect, exact identification gives a nonzero response function. Uniform extension of the kernel series to a complex neighborhood of each real direction gives real analyticity, so its zero set has spherical area zero.

### One uniform direction with positive false acceptance {#ou-hopf-single-random-query}

For any fixed false-acceptance cap $\alpha>0$ and null false-rejection cap $\beta\ge0$ with $\alpha+\beta<1$, one paired query attains the sharp separation order $1/\log(1/\eta)$. Draw the direction uniformly on $S^2$ and accept the null exactly when the reply has magnitude at most $\eta$. The null always passes. We show that on sufficiently separated alternatives the true response lies in $[-2\eta,2\eta]$ on a set of spherical area less than $\alpha$ under $\omega$. Only directions in that set can give an accepted reply under an admissible error function. The common midpoint above supplies the matching lower bound under the fixed reflection quotient.

Write $F=F_{K_{\rm as}}$ and $H(u,v)=F(\cos u\cos v,\cos u\sin v,\sin u)$. Holding either real coordinate fixed, $H$ is holomorphic and bounded by a common constant $M$ on every complex disk of a fixed small radius $R$ about a real center. Indeed, on such disks the direction changes from its real center value by at most $C R$, uniformly in both real angles. Since $|z|<1$, taking $R$ small keeps $1+z\,a\cdot x$ bounded away from zero for every $x\in S^2$. This gives the uniform bound using $\|\sigma\|_{\rm TV}\le2$ and justifies holomorphic integration.

Set $\tau=\alpha/\pi$ and $A=6e/\tau$. Choose $L=\pi/(4N)$ for an integer $N$ large enough that $R/L>A^2$. On any real interval $J$ of length $2L$, let $h$ be holomorphic with bound $M$ on the concentric radius-$R$ disk. If $|h|\le s$ on a closed subset of $J$ of relative length at least $\tau$, then $\|h\|_{\infty,J}\le C s^{1/2}$ for $0<s\le1$. To prove it, take $n=\lceil\log(C_0/s)/\log(R/L)\rceil\ge1$ for a fixed large $C_0$. Cauchy's coefficient bound makes the degree-$n$ Taylor error at most $s$ on $J$. Choose $n+1$ interpolation nodes in the small-value set at equal interior quantiles of its length. Consecutive nodes are separated by at least $2L\tau/(n+2)$ because accumulated length is $1$-Lipschitz. For the Taylor polynomial the sum of absolute Lagrange basis values on $J$ is bounded by $((n+2)/\tau)^n 2^n/n!\le A^n$. Its nodal magnitudes are at most $2s$. Thus $\|h\|_{\infty,J}\le 2s A^n+s\le C s^{1/2}$.

If $\omega\{|F|\le2\eta\}\ge\alpha$, the small-value set in the angle rectangle $[-\pi/2,\pi/2]\times[-\pi,\pi]$ has relative Lebesgue area at least $2\tau$, since spherical area has density $\cos u/(4\pi)$ there. Partition the rectangle into squares of side $2L$. In some square $J_u\times J_v$ the small-value set has relative area at least $2\tau$. The set of $u$ with vertical small-value slices of relative length at least $\tau$ has relative length at least $\tau$, since otherwise the average slice fraction is less than $\tau+(1-\tau)\tau<2\tau$. Apply the interval bound first to these vertical slices, then at each $v\in J_v$ in the horizontal direction. The closure of the selected set of $u$ preserves the small-value bound by continuity. This gives $\|H\|_{\infty,J_u\times J_v}\le C\eta^{1/4}$.

Extend the estimate in $u$ using intervals of length $2L$ shifted by $L$. Successive intervals overlap on half their length, so each step uses the same interval bound. Extend in $v$ by the same argument after covering the entire latitude range. The number of steps is bounded by a constant depending on $L$ alone, giving $\|F\|_\infty\le C'\eta^\gamma$ for a fixed $\gamma>0$. The full-direction inverse bound above gives $\|\sigma\|_{\rm BL}\le C''/\log(1/\eta)$ for sufficiently small $\eta$. At separations above this bound the small-value set has spherical area less than $\alpha$, as required.

### A finite menu of normalized native directions {#ou-hopf-native-direction-menu}

Keep the paired scalar analyzer and a fixed positive false-acceptance allowance as in the preceding result. With one extra rational gate, a single query from a fixed menu attains separation of order $1/\log(1/\eta)$ for sufficiently small $\eta>0$. The menu has order $\log^2(1/\eta)$ possible directions, and each direction can be prepared at normalized gate depth $O(\log\log(1/\eta))$. Both menu size and depth have matching lower bounds at this separation order.

Choose $m$ of order $\log(1/\eta)$ so that the degree-$m$ spherical polynomial $P$ obtained by geometric truncation satisfies $\|P-F\|_\infty\le\eta$. Acceptance at a direction $b$ implies $|P(b)|\le3\eta$. Choose regular values $t_+\in(4\eta,5\eta)$ and $-t_-\in(-5\eta,-4\eta)$ of $P$ on the sphere and set $E=\{-t_-\le P\le t_+\}$. Then $\omega(E)\le\omega\{|F|\le6\eta\}$, which is below $\alpha/2$ on sufficiently separated alternatives by the preceding uniform small-value estimate. The set $E$ depends on $P$ and is used in the analysis of the fixed query design.

A regular level $C=\{P=t\}$ has length $O(m)$ by the spherical Crofton formula. On a great circle the restriction of $P-t$ is a trigonometric polynomial of degree at most $m$ and gives at most $2m$ intersections unless it is identically zero. A contained great circle is a component of the regular level. The smooth compact level has finitely many components, so contained circles form a set of measure zero among great circles.

The number of components is $O(m^2)$. A generic linear height $a\cdot x$ is Morse on $C$, since the derivative of the height along the curve varies surjectively with $a$. Each component has at least two critical points, which satisfy
$$
x\cdot x=1,\qquad P(x)=t,\qquad (a\times x)\cdot\nabla P(x)=0.
$$
Use a polynomial representative of degree at most $m$. At a critical point the first two gradients are independent and the Morse condition gives a nonzero tangential derivative of the third polynomial. The three gradients are therefore independent and the point is an isolated complex zero. The affine Bézout bound gives at most $2m^2$ such zeros, from the degrees $2,m,m$. These estimates also cover empty regular levels.

An arc-length grid on each regular level has $O(m/r+m^2)$ points in total when the spacing is at most $r$. Balls around the grid points of radius a fixed multiple of $r$ cover the $r$-neighborhood of the levels. Their total area is $O(mr+m^2r^2)$. A point outside $E$ and within distance $r$ of it is within distance $r$ of its boundary, which lies in the two regular levels. Thus choosing $r=c_\alpha/m$ makes the outside area at most $\alpha/2$.

Use a geodesic $r/2$-net with $O(m^2)$ nodes. Approximate each node within $r/2$ by a normalized native direction. The algebraic spectral gap yields this approximation with words of length $O(\log(1/r))$ in the fixed generators. For a realized direction $b=qi\bar q$ given by a pure left word $q$, its reflection is $Ib=(kqj)i\overline{kqj}$ because $ji\bar j=-i$ and conjugation by $k$ acts as $-I$ on the direction coordinates. The two additional pure factors have bounded length. [Native pure factors](appendix-a-arc-body-transport.md#ou-body-single-dense-bilateral-gate) · [Logarithmic word approximation](appendix-a-arc-body-transport.md#ou-short-waist-native-replay)

Sample a realized direction with the weight of its ideal node's nearest-node cell under $\omega$. This couples the realized direction to a uniform direction at distance at most $r$. Acceptance implies that the realized direction lies in $E$, so its probability is at most the area of the $r$-neighborhood of $E$, bounded by $\alpha$ on separated alternatives. The null always passes.

For a fixed menu of $S$ possible directions, the disjoint-ball construction above gives a defect of norm at least $cS^{-1/2}$ with zero true response at every menu entry. The exact zero replies force identical transcript distributions at the null and at this alternative, which is incompatible with $\alpha+\beta<1$. Attaining separation $C/\log(1/\eta)$ therefore requires $S$ at least a constant times $\log^2(1/\eta)$. A fixed finite alphabet yields at most exponentially many words of length at most $D$. The same lower bound on $S$ gives depth at least a constant times $\log\log(1/\eta)$ for small $\eta$.

### Paired scalar estimates from copies sharing one direction {#ou-hopf-shared-direction-copies}

Each independent block draws an unreported $x\sim\mu$ and supplies conditionally independent copies of the pure qubit $\rho_x=\tfrac12(\mathrm{Id}+x_1 X+x_2 Y+x_3 Z)$, with Pauli matrices $X,Y,Z$. Pauli measurements along $a$ and $Ia$ are available. For fixed $k,z$ and sufficiently small $\eta>0$, one can estimate $F(a)$ to absolute error $\eta$ with failure probability at most $\varepsilon\in(0,1)$ using $O(\eta^{-2}\log(2/\varepsilon))$ blocks. Each block requests at most $O(\log(1/\eta))$ copies, with bounded mean copy count.

Put $q=|z|$ and choose $m$ so that $2q^{m+1}/(1-q)\le\eta/2$. The truncated kernel is $P_m(u)=\sum_{j=0}^m(-z)^j u^{k-1+j}$, whose error is at most $q^{m+1}/(1-q)$ on $[-1,1]$. For one block choose $J=j$ with probability $q^j/S_m$, where $S_m=\sum_{j=0}^m q^j$. Choose the measuring axis independently, taking $a$ and $Ia$ with equal probabilities and signs $+1$ and $-1$. Multiply $k-1+J$ Pauli outcomes along that axis and scale by its sign times $2S_m(-z/q)^J$. Conditional independence gives mean $P_m(a\cdot x)-P_m(Ia\cdot x)$ given $x$. The output is bounded by $2/(1-q)$, and the mean number of copies is at most $k-1+q/(1-q)$ because the degree law is geometric conditioned on $J\le m$. Hoeffding's inequality makes the independent block average accurate to $\eta/2$ around its mean at the stated block count. The two kernel tails cost at most the other $\eta/2$.

For a fixed $a$ off the reflection equator, order $\eta^{-2}$ independent draws are necessary for scalar estimation at any fixed failure cap below $1/2$, even if the latent directions are revealed. Indeed, $h(x)=K_{\rm as}(a\cdot x)-K_{\rm as}(Ia\cdot x)$ is nonzero and reflection odd. The kernel is strictly increasing because its derivative is positive for $u\ne0$, with numerator $u^{k-2}[(k-1)+(k-2)zu]$. Put $g=h/\|h\|_\infty$ and $c=\int hg\,d\omega>0$. For $0<t<1/2$, the laws $(1\pm t g)\omega$ have the same reflection quotient as $\omega$ and paired means $\pm tc$. Their single-draw relative entropy is $O(t^2)$ by the chi-squared bound, since both densities are at least $1/2$. Taking $t=2\eta/c$ makes estimation to error $\eta$ distinguish them. Additivity and Pinsker's inequality give the lower bound. Outcomes from copies conditional on the drawn directions are obtained by a channel of the revealed draws and obey the same bound.

For reflection testing at separation of order $1/\log(1/\eta)$, the worst-case copy cap $B$ within a shared-direction block must be of order at least $\log(1/\eta)$. The averaged block state $\int\rho_x^{\otimes B}\,d\mu(x)$ depends only on moments of degree at most $B$. Conversely, Pauli products on distinct copies read all such monomials in expectation, using identities on the other copies. The oscillatory defect $g_{B+1}(x)=x_3\cos((B+1)\phi)$ from above annihilates every such moment and has norm at least $c'/(B+1)$. The null $\omega$ and the alternative $(1+g_{B+1}/2)\omega$ therefore give identical averaged block states. Padding shorter requests to $B$ copies gives identical experiments even with adaptive measurements of independently drawn blocks. A fresh hidden direction on every copy supplies only the one-copy mixed state and leaves some reflection defects invisible.

For testing with positive error caps $\alpha,\beta$, take a scalar report with failure probability less than $\min(\alpha/2,\beta)$ and use a one-query direction law with directional false-acceptance cap $\alpha/2$. On accurate reports, acceptance requires $|F(a)|\le2\eta$ as above. A cap of zero on null rejection has a different consequence. For any nonzero reflection-odd $g$ with $|g|\le1$ and $0<t<1/2$, each finite latent product law under $(1+t g)\omega$ is absolutely continuous with respect to that under $\omega$. The same holds for any measured finite transcript. An event rejecting with null probability zero therefore has probability zero on this alternative. The conclusion extends to almost surely finite stopping by taking the countable union of its finite rejection events.

### Copy capacity and statistical testing cost {#ou-hopf-block-testing-cost}

Let $\delta$ be the desired reflection separation, $B$ the maximum copies per independent shared-direction block, and $N$ the maximum number of blocks. Fix positive error caps $\alpha,\beta$ with $\alpha+\beta<1$. At sufficiently small $\delta$, testing is impossible for $B<c_3/\delta$. When testing is possible, it requires $N\ge c_1\exp(c_2/(B\delta^2))$. For $B\ge C_1/\delta$, a test uses at most $C_2\delta^{-4}\exp(C_3/(B\delta^2))$ blocks. In particular, at $B=\lceil K/\delta\rceil$ with a sufficiently large fixed $K$, the optimal block count has order $\exp(\Theta(1/\delta))$.

Write $d=B+1$ and $L_B(g)=\int g(x)\rho_x^{\otimes B}\,d\omega(x)$. Under the area null, the average state is $\tau_0=\mathrm{Id}_{\rm sym}/d$ by irreducibility on the symmetric tensor power. The squared Hilbert–Schmidt norm of $L_B(g)$ for real $g$ is the quadratic form with kernel $\operatorname{tr}(\rho_x^{\otimes B}\rho_y^{\otimes B})=((1+x\cdot y)/2)^B$. For $0\le\ell\le B$, Rodrigues' formula and $\ell$ integrations by parts give the Funk–Hecke multiplier
$$
\lambda_{B,\ell}
=\frac{B!}{2^{B+\ell+1}\ell!(B-\ell)!}
\int_{-1}^{1}(1+t)^B(1-t)^\ell\,dt
=\frac{(B!)^2}{(B-\ell)!(B+\ell+1)!}.
$$
The endpoint terms vanish by $(1-t^2)^\ell$. The last integral is a beta integral. Higher degrees have zero multiplier. The normalized multipliers $b_{B,\ell}=d\lambda_{B,\ell}$ decrease in $\ell$, with $b_{B,0}=1$ and
$$
b_{B,n}=\prod_{j=0}^{n-1}\frac{B-j}{B+2+j}.
$$
Summing $\log(1-x)\le-x$ gives $b_{B,n}\le e^{-c n^2/B}$ for $1\le n\le B$. Summing $\log(1+x)\le x$ in the reciprocal product gives $b_{B,n}^{-1}\le e^{C n^2/B}$ for $B\ge2n$.

For the lower bound choose the oscillatory defect $g_n\,\omega$ with $n$ of order $1/\delta$ so that $\|g_n\,\omega\|_{\rm BL}\ge\delta$. It has no harmonic degree below $n$ and $\|g_n\|_2\le1$. The alternative block state is $\tau_1=\tau_0+L_B(g_n)/2$. When $B<n$ the two states agree. Otherwise the relative entropy in the eigenbasis of $\tau_1$ is at most the chi-squared divergence from the scalar state $\tau_0$, giving $D(\tau_1\|\tau_0)\le d\|L_B(g_n)/2\|_2^2\le b_{B,n}/4$. Padding each request to $B$ copies realizes any adaptive protocol with at most $N$ blocks as a channel of the product of $N$ full block states. Additivity, data processing, and Pinsker's inequality force $N b_{B,n}\ge8(1-\alpha-\beta)^2$. This proves the lower bound with the reflection quotient fixed to that of $\omega$.

For the upper bound, measure each block with the positive operator-valued measure $d\,\rho_y^{\otimes B}\,d\omega(y)$, which integrates to the identity on the symmetric subspace. Conditional on latent $x$, the outcome $U$ has zonal density $d((1+x\cdot y)/2)^B$. Let $Y_{\ell j}$ be a real orthonormal basis of spherical harmonics for normalized area. Funk–Hecke and reflection invariance of the kernel give
$$
\mathbb E\!\left[\frac{Y_{\ell j}(U)-Y_{\ell j}(IU)}{b_{B,\ell}}\right]=\int Y_{\ell j}\,d\sigma
\qquad(\ell\le n\le B).
$$
The squared norm of this random vector is at most $4(n+1)^2/b_{B,n}^2$ by the addition formula. Averaging $N$ blocks divides the mean squared estimation error bound by $N$. The mean vector vanishes under the null. Under an alternative, the spherical Jackson approximation above supplies a degree-$n$ polynomial with $L^2$ norm at most two and defect pairing at least $\delta/2$, once $n=\lceil C'/\delta\rceil$ with $C'$ large enough. The true moment vector thus has norm at least $\delta/4$. Reject if the estimated norm exceeds $\delta/8$. Markov's inequality gives both error caps for $N\ge C(n+1)^2/(\delta^2 b_{B,n}^2)$. For $B\ge2n$ the reciprocal multiplier bound gives the claimed cost.

### Detecting the actual finite zeta sign split {#ou-hopf-actual-zeta-block-cost}

How many independent blocks reveal the reflection asymmetry of the finite $\zeta$ spectrum? Fix a closed band $J\subset(0,1)$ of positive length and condition the finite resolvent law on $v=x^2\in J$. Write $\nu_X$ for its radial probability, $\rho_X$ for its positive-minus-negative radial measure, and $\nu$ for the limiting conditional arcsine probability. The alternative keeps the actual sign $s$ of $x$. The null gives each sign probability $1/2$ conditional on the same $\nu_X$. Each independent block draws an unreported pair $(v,s)$ and supplies at most $B$ pure qubit copies with Bloch direction $x_s(v)=(\sqrt{1-v},0,s\sqrt v)$. [Finite spectral law and signed expansion](appendix-g-paired-reciprocity-spectral-bands.md#ou-native-actual-zeta-reflection-calibration)

Let $T=\sqrt X$, $L=\log(T/(2\pi))$, $r_X=1/(T\log\log T)$, $a(v)=\operatorname{artanh}(\sqrt v)$, and $I_J=\int_J a(v)^2\,d\nu(v)$. Fix a null rejection cap $\alpha>0$ and alternative acceptance cap $\beta>0$ with $\alpha+\beta<1$. The optimal maximum number of independent blocks satisfies, uniformly in integer $B\ge1$ for large $X$,
$$
 c\min\{L^2,(B r_X^2)^{-1}\}\le N_*(X,B)\le C L^2.
$$
In particular, the order $L^2$ persists for $B\le C_0/(L^2 r_X^2)$ with any fixed $C_0>0$. If $B=B_X\to\infty$ and $B_X L^2r_X^2\to0$, the leading constant is
$$
 \lim_{X\to\infty}\frac{N_*(X,B_X)}{L^2}
 =\frac{(z_{1-\alpha}+z_{1-\beta})^2}{I_J},
 \qquad z_p=\Phi^{-1}(p),
$$
where $\Phi$ is the standard normal distribution function. The lower bounds allow collective or adaptive measurements. Pauli $Z$ measurements followed by a likelihood-ratio test of the block counts attain the constant.

For the proof, take the continuous latent reference laws $dP_0(v,s)=d\nu(v)/2$ and $dP_{1,X}(v,s)=(1-sa(v)/L)\,d\nu(v)/2$. These are probabilities for large $X$. We compare cumulative probabilities on each branch. For $y=\gamma/T$ with $\gamma$ a positive $\zeta$ ordinate, $x(y)=(1-y^2)/(1+y^2)$. The preimage of $J\cap(-\infty,u]$ in each sign branch is an interval in a fixed compact range of $y>0$. The RH-conditional Riemann–von Mangoldt remainder $O(\log T/\log\log T)$ gives that error uniformly in the two ordinate endpoints, including one-sided counts. By Abel summation the same order bounds the error in the sum of $(1+y^2)^{-1}$, since the weight and its variation are uniformly bounded on those branches. The continuous weighted count uses $(T/(2\pi))(L+\log y)\,dy/(1+y^2)$. Inversion exchanges the full branches, preserves $dy/(1+y^2)$ and reverses $\log y$. On either branch $dy/(1+y^2)$ pushes forward to $dv/(4\sqrt{v(1-v)})$. The continuous band normalization thus has order $TL$, and on branch $s$ the identity $\log y=-s a(v)$ gives precisely $P_{1,X}$ after normalization. Dividing the cumulative error by the band normalization gives $O_J(r_X)$ on either branch. Adding the branches and splitting them equally gives the same estimate for the finite null relative to $P_0$. [Counting input on the frozen classical RH source](appendix-g-paired-reciprocity-spectral-bands.md#ou-native-finite-spectrum-reflection-moments)

For either hypothesis, couple its finite and reference branch labels with mismatch probability $O_J(r_X)$. Each branch has mass bounded below, so the two conditional distribution functions on a common branch still differ uniformly by $O_J(r_X)$. The reference conditional density has a uniform positive lower bound. The common-quantile coupling therefore has $|v-v'|\le C_J r_X$ on matching branches, since a cumulative error $\varepsilon$ shifts the reference inverse by at most its Lipschitz constant times $\varepsilon$. The maps $x_s$ are Lipschitz on $J$.

Couple the $N$ block draws independently. The chance of any branch mismatch is $O_J(Nr_X)$. For matched signs, let $x_j,x'_j$ be the coupled directions. The half trace distance between their pure $B$-copy block product states is
$$
 \sqrt{1-\prod_{j=1}^N (1-|x_j-x'_j|^2/4)^B}
 \le \tfrac12\sqrt{B\sum_{j=1}^N |x_j-x'_j|^2}
 \le C_J r_X\sqrt{NB}.
$$
Averaging gives a half trace distance of at most $C_J(Nr_X+r_X\sqrt{NB})$ between the finite and reference states under each hypothesis. The latent reference divergence satisfies $D(P_{1,X}\|P_0)\le I_J/L^2$ by the chi-squared bound. Data processing, additivity and Pinsker's inequality then bound the half trace distance of the finite experiment by $C_J(\sqrt N/L+Nr_X+r_X\sqrt{NB})$. Adaptive choices are channels of $N$ full blocks, since unused copies can be discarded. Success requires distance at least $1-\alpha-\beta$. Taking $N<c\min\{L^2,(B r_X^2)^{-1}\}$ contradicts this for small enough $c$ and large $X$, using $L^2r_X\to0$.

For a uniform upper bound, one Pauli $Z$ measurement per block has null mean zero. Its alternative mean is $\int_J\sqrt v\,d\rho_X=-L^{-1}\int_J\sqrt v\,a(v)\,d\nu(v)+O_J(T^{-1})$ by the signed expansion. The leading integral is positive. A threshold at half the leading negative mean and Hoeffding's inequality give $O_J(L^2)$ blocks.

To obtain the constant, let $U=-s a(v)$ be the bounded latent score under $P_0$, of mean zero and second moment $I_J$. After any classical observation of the reference pair the likelihood ratio is $1+S/L$, where $S$ is the conditional expectation of $U$ under $P_0$. If $\mathbb E_0 S^2\to I_*>0$ and $N/L^2\to c_*>0$, the log likelihood ratio is
$$
 L^{-1}\sum_{j=1}^N S_j-\frac1{2L^2}\sum_{j=1}^N S_j^2+O(N/L^3).
$$
Under the alternative the score has mean $\mathbb E_0S^2/L$ and its second moment differs from the null by $O(1/L)$. The scores are uniformly bounded. The central limit theorem for the linear term and the law of large numbers for the quadratic term give normal limits with means $\mp c_*I_*/2$ under null and alternative, respectively, and common variance $c_*I_*$. The Neyman–Pearson threshold therefore gives limiting alternative acceptance $\Phi(z_{1-\alpha}-\sqrt{c_*I_*})$ at null size tending to $\alpha$. Threshold randomization at atoms gives the same limit since the limiting null distribution is continuous and strictly increasing. If $N/L^2\to0$, the reference divergence tends to zero.

Observing the latent pair itself gives $I_*=I_J$, and every quantum reference test is a randomized test of that pair sequence by state preparation. For the converse, measure all $B$ copies in Pauli $Z$ in each block. Their mean $M$ estimates $s\sqrt v$ with conditional mean squared error at most $1/B$. The function $-\operatorname{artanh}$ on $[-\sqrt{\sup J},\sqrt{\sup J}]$ has a bounded Lipschitz extension by clipping its argument. Evaluated at $M$ it estimates $U$ with mean squared error $O_J(B^{-1})$. The conditional expectation of $U$ given the count has at most this error by orthogonal projection, so its second moment tends to $I_J$. At bounded $N/L^2$ both finite error probabilities differ from the corresponding reference errors by $o(1)$ under the stated condition on $B_X$. The latent lower bound and the count test with strict margins on either side of the Gaussian threshold prove the limit.

### Resolving the discrete sign support with many copies {#ou-hopf-discrete-zeta-support}

Keep the fixed band, preparation and error caps above. At a scale $X$ with positive band mass, let $\mathcal M_X$ be the finite set of actual Pauli $Z$ means $m_\gamma(X)=(X-\gamma^2)/(X+\gamma^2)$ on the band. The reflected law has support $-\mathcal M_X$, and the radially matched null is the equal mixture of the actual law and its reflection. Put
$$
 n_0=\left\lceil\log_2\frac{1-\beta}{\alpha}\right\rceil .
$$
If $\mathcal M_X$ and $-\mathcal M_X$ are disjoint, then $N_*(X,B)=n_0$ for all sufficiently large $B$ at this fixed $X$. A collision requires $m_\gamma(X)=-m_{\gamma'}(X)$, equivalently $X=\gamma\gamma'$ for some two positive ordinates. Thus disjointness holds outside a countable set of scales.

Moreover, for every $\varepsilon>0$ there is $C>0$ such that for every sufficiently large $Y$, outside a subset of $[Y,2Y]$ of length at most $\varepsilon Y$, the bound $N_*(X,B)\le n_0+1$ holds for all $B\ge C Y(\log Y)^2$. The upper bound is $n_0$ if $1-\beta<\alpha 2^{n_0}$.

The null on $N$ blocks contains the actual joint law with mixture weight $2^{-N}$. This identity holds for the full capped quantum blocks and remains valid under a joint decision channel. Hence an alternative rejection probability at least $1-\beta$ forces null rejection at least $2^{-N}(1-\beta)$, and $N\ge n_0$ for every $B$.

For the fixed-scale upper bound, use the pure meridian vector $\psi_m$ associated with a mean $m$. Let $P_B$ project onto the span of $\psi_m^{\otimes B}$ for $m\in-\mathcal M_X$. The Gram matrix of these finitely many distinct states tends to the identity, since different directions have one-copy overlap of magnitude strictly less than one. For any actual mean the overlap vector with these reflected states tends to zero by disjointness. The squared projection equals the overlap vector paired with the inverse Gram matrix, whose norm is bounded for large $B$. The measurement $(\mathrm{Id}-P_B,P_B)$ thus declares an actual block valid with probability $p_B\to1$ and declares a reflected block valid with probability zero. On $n_0$ blocks, reject when all declare validity, with conditional probability $(1-\beta)/p_B^{n_0}$. This lies in $[0,1]$ for large $B$. The rejection probabilities under alternative and null are exactly $1-\beta$ and $2^{-n_0}(1-\beta)$.

For a quantitative upper bound over a scale window, put $H=\sqrt Y$. For $X\in[Y,2Y]$, any ordinate in the band lies in $[c_J H,C_J H]$. The weighted band normalization gives probability at most $C_J/(H\log Y)$ per ordinate occurrence, counting multiplicities. Riemann–von Mangoldt bounds the total number of occurrences in this common range by $C_J H\log Y$. Define $q_X(d)$ to be the actual probability of a mean within $d$ of the reflected set. For each pair of possible ordinates, the derivative with respect to $X$ of $m_\gamma(X)+m_{\gamma'}(X)$ is at least $c_J/Y$, because each derivative is $2\gamma^2/(X+\gamma^2)^2$ at its respective ordinate. Hence the pair is within tolerance on a set of scales of length at most $C_J dY$. Summing over ordered pairs and using the probability bound gives
$$
 \frac1Y\int_Y^{2Y}q_X(d)\,dX\le C_J d H\log Y .
$$
For any fixed small $q>0$, take $d=\kappa/(H\log Y)$ with $C_J\kappa\le\varepsilon q$. By Markov's inequality, $q_X(d)\le q$ outside a set of length at most $\varepsilon Y$.

On those scales, measure Pauli $Z$ on all copies of a block and assign the mean to the nearer of the two support sets. If the true mean has distance greater than $d$ from the opposite set, a measurement error less than $d/2$ gives the correct label. Hoeffding bounds the probability of a larger error by $2e^{-Bd^2/8}$. A null block can be generated by independently flipping the sign of an actual draw with probability one-half. Hence under either hypothesis the observed label differs from the actual-versus-reflected component label with probability at most $q+2e^{-Bd^2/8}$. In the ideal component labels the all-valid event has alternative probability one and null probability $2^{-N}$. Choose $N=n_0$ if $1-\beta<\alpha 2^{n_0}$ and $N=n_0+1$ otherwise. Randomizing rejection on the all-valid event with probability in $(1-\beta,\min\{1,\alpha 2^N\})$ gives strict margins for both caps. Choose $q$ small and then $C$ large enough that $N(q+2e^{-Bd^2/8})$ is smaller than both margins for $B\ge C Y(\log Y)^2$. The union bound on label errors transfers the caps to the measured test.
