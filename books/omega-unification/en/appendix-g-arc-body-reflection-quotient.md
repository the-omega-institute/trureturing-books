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

**How much of the RH projection criterion survives reflection?** `MODEL` First place the [two rational rays of §15.5.1](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#sec-ou-ch15-5-1) on a common meridian. Take $e=i\cos\phi+j\sin\phi$, write $q(t)=(1+te)/\sqrt{1+t^2}$ and set $A=q(n)$, $B=q(u_n)$. Here $u_n$ is the rational approximation constructed from the least common multiple in that section and $D_n$ is the normalized Gram determinant. The azimuth $\phi$ is arbitrary.

`ARGUED` Set $\alpha=\arctan n$ and $\beta=\arctan u_n$. By the line element, every joining path has length at least $|\alpha-\beta|/\sqrt2$. A monotone meridian arc attains the bound. Also $\bar A B=\cos(\beta-\alpha)+e\sin(\beta-\alpha)$. Use the [memory window of §15.5.2](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#sec-ou-ch15-5-2) and take $\operatorname{span}_{\mathbb R}\{A,Aj\}$ for the second window $M_j$. This gives

$$
\begin{aligned}
D_n&=\sin^2(\sqrt2\,d_{\mathrm{body}}(A,B)),\\
1-M_i(A,B)&=D_n\sin^2\phi,\\
1-M_j(A,B)&=D_n\cos^2\phi.
\end{aligned}
$$

Along $i$ the first window misses the difference. The losses always sum to $D_n=|H_k(A)-H_k(B)|^2/4$. How can one fixed memory plane read both terms? Put $h=(1+i+j+k)/2$. The [bilateral gate of §15.5.3](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#sec-ou-ch15-5-3) $T(q)=\bar h qh$ sends $(i,j,k)$ to $(k,i,j)$. Given a preparation of the relative spinor $R=\bar A B$, reading $R,T(R)$ in the same memory plane $\operatorname{span}_{\mathbb R}\{1,i\}$ gives $M_i(A,B),M_j(A,B)$ respectively. Here the gate acts on real unit spinors and can leave the original meridian plane.

Now keep only the disk reports and compare their radii, writing $\delta_n=\bigl||P(A)|-|P(B)|\bigr|$. At $n=2$ we have $u_2=1/2$. The points are reflections of each other, so $\delta_2=0$ despite $D_2=9/25$. For $n\ge3$ the least common multiple is nondecreasing, so $u_n\ge u_3=5/4$. Both points lie on the same side of the waist. Reflecting one cannot shorten the distance, hence $d_I([A],[B])=d_{\mathrm{body}}(A,B)$. The disk radii are $\sin(2\alpha)$ and $\sin(2\beta)$, giving

$$
\begin{aligned}
\delta_n&=|\sin(2\alpha)-\sin(2\beta)|
=2\sqrt{D_n}\,|\cos(\alpha+\beta)|,\\
\frac{22}{\sqrt{410}}\sqrt{D_n}&\le\delta_n\le2\sqrt{D_n}\qquad(n\ge3).
\end{aligned}
$$

The angle sum is nondecreasing in $(\pi/2,\pi)$. At $n=3$ we have $|\cos(\alpha+\beta)|=11/\sqrt{410}$, giving equality on the left. Since $L_n\ge n$, we have $u_n\to\infty$ and the angle sum tends to $\pi$. At every multiple of $6$, $L_{n-1}=L_n$. Two different integers then share an approximation, so at least one Gram determinant in each such pair is nonzero. This makes the upper constant sharp as well.

We can also prepare the two endpoints separately. Since $T^2$ sends $i,j$ to $j,k$, the same window reads $m(t)=M_i(1,T^2(q(t)))=1/(1+t^2)$. Twice the geometric mean of the memory share and its complement is exactly the disk radius $2\sqrt{m(t)(1-m(t))}$. Reflection exchanges the shares and preserves the radius.

For $n\ge3$ both original slopes exceed $1$, so $m(t)$ is the smaller share even if the pair is unordered. With $p=m(n),\,q=m(u_n)$, the sine subtraction formula recovers

$$
D_n=\bigl(\sqrt{p(1-q)}-\sqrt{q(1-p)}\bigr)^2.
$$

Even when the two endpoints differ in azimuth by $\eta$, both radii and the sharp bounds stay the same. The cosine rule gives the squared distance between the reports as $\delta_n^2+2\sin(2\alpha)\sin(2\beta)(1-\cos\eta)$.

Thus replacing $n^3D_n\le C h_n^4$ in §15.5.1 by $n^3\delta_n^2\le C' h_n^4$ gives an equivalent criterion, allowing a new constant and starting index. The bound must hold for every sufficiently large integer. A finite set of disk readings cannot replace the analytic argument in that section. With the frame orientation unknown, [three memory windows](appendix-a-rational-arc-clock-classification.md#ou-actual-body-memory-axes) can still recover $D_n$ from endpoints on a common meridian for $n\ge4$.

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

Let $T=\sqrt X$, $L=\log(T/(2\pi))$, $h_X=\sqrt{\log\log T}/(TL)$, $a(v)=\operatorname{artanh}(\sqrt v)$, and $I_J=\int_J a(v)^2\,d\nu(v)$. Fix a null rejection cap $\alpha>0$ and alternative acceptance cap $\beta>0$ with $\alpha+\beta<1$. The optimal maximum number of independent blocks satisfies, uniformly in integer $B\ge1$ for large $X$,
$$
 c\min\{L^2,(B h_X^2)^{-1}\}\le N_*(X,B)\le C L^2.
$$
In particular, the order $L^2$ persists for $B\le C_0 X/\log\log T$ with any fixed $C_0>0$. If $B=B_X\to\infty$ and $B_X=o(X/\log\log T)$, the leading constant is
$$
 \lim_{X\to\infty}\frac{N_*(X,B_X)}{L^2}
 =\frac{(z_{1-\alpha}+z_{1-\beta})^2}{I_J},
 \qquad z_p=\Phi^{-1}(p),
$$
where $\Phi$ is the standard normal distribution function. The lower bounds allow collective or adaptive measurements. Pauli $Z$ measurements followed by a likelihood-ratio test of the block counts attain the constant.

For the proof, take continuous latent laws $dP_0(v,s)=d\nu(v)/2$ and $dP_{1,X}(v,s)=(1-sa(v)/L)\,d\nu(v)/2$. These are probabilities for large $X$. For positive ordinate $\gamma$, put $y=\gamma/T$ and $x(y)=(1-y^2)/(1+y^2)$. The weighted continuous count uses $(T/(2\pi))(L+\log y)\,dy/(1+y^2)$. Each branch pushes $dy/(1+y^2)$ to $dv/(4\sqrt{v(1-v)})$ and satisfies $\log y=-s a(v)$. Inversion exchanges the branches, preserves this weight and reverses $\log y$. Hence the continuous band normalization has order $TL$, and the normalized signed count gives exactly $P_{1,X}$.

On a sign branch, let $A(v)$ be the finite weighted cumulative count and $M(v)$ its continuous main term, both with the common resolvent factor removed. For the radial law use the sum of both branches. The Riemann–von Mangoldt remainder $E(t)=S(t)+O(1)$ away from ordinates satisfies $\int_0^U |E(t)|^2dt=O(U\log\log U)$ by Selberg's mean-square bound. The usual pointwise $O(\log T)$ bound on the compact scaled intervals also bounds both one-sided counts and endpoint atoms. Abel summation on a branch writes $A(v)-M(v)=b+R(v)$ almost everywhere, where $b=O_J(\log T)$ comes from the fixed endpoint. With $w(y)=(1+y^2)^{-1}$, $R$ consists of a running endpoint term $\pm w(y(v))E(Ty(v))$ and a signed integral of $w'(y)E(Ty)$ over the branch interval up to the running endpoint. The branch Jacobians are bounded above and below in absolute value on $J$. The mean-square bound controls the running term in $L^2(J)$, and Cauchy–Schwarz controls the integral uniformly. Thus $\|R\|_{L^2(J)}=O_J(\sqrt{\log\log T})$. The same estimates apply to the sum. [Selberg's bound as stated by Chirre and Quesada-Herrera, Eq. (1.4)](https://arxiv.org/html/2006.08503v2#S1.E4)

Write $v_+=\sup J$, $F=A/A(v_+)$, $G=M/M(v_+)$, $k=A(v_+)/M(v_+)$ and $d=-b/M(v_+)$. Each full branch main term has order $TL$, so $|k-1|+|d|=O_J(T^{-1})$. Clip $kF+d$ to $[0,1]$ below $v_+$ on $J$, and extend it by zero to the left of $J$ and one from $v_+$ onward, yielding a distribution function $F^*$. Since $G$ lies in $[0,1]$, clipping gives $\|F^*-G\|_{L^2(J)}=O_J(h_X)$. The law of $F^*$ differs from the law of $F$ by $O_J(T^{-1})$ in total variation. Indeed, for uniform $U$ on $[0,1]$, feed $[(U-d)/k]_0^1$ into the generalized inverse of $F$, using the band endpoints at input zero and one. This produces $F^*$, and the input distribution has density $k$ on a subinterval of $(0,1)$ missing length $O_J(T^{-1})$, with the remaining probability at the endpoints. Its total variation from uniform has the stated order.

The reference density $G'$ is bounded above and below on $J$ uniformly in $X$. It suffices to compare $H=F^*\circ G^{-1}$ to uniform on $[0,1]$ and then transport back by the Lipschitz map $G^{-1}$. For any distribution function $H$ on $[0,1]$, the common-quantile squared distance from uniform is exactly $\int_0^1(H(t)-t)^2\,dt$. To see this, for independent $Z_1,Z_2$ with law $H$, the two cross integrals satisfy $\int H^2=1-\mathbb E\max(Z_1,Z_2)$ and $2\int tH(t)\,dt=1-\mathbb E Z_1^2$. Also $\mathbb E\max(Z_1,Z_2)=2\int_0^1 qH^{-1}(q)\,dq$. Expanding the squares gives $\int(H(t)-t)^2dt=\int(H^{-1}(q)-q)^2dq$, including for atoms. The density upper bound and $\|F^*-G\|_{L^2(J)}=O_J(h_X)$ therefore give a coupling with mean squared radial displacement $O_J(h_X^2)$.

For the alternative, replace each finite branch law by its adjusted law and use the reference sign masses, which differ from the finite ones by $O_J(T^{-1})$. For the null adjust the radial sum law and keep its independent fair sign. The change costs $O_J(N/T)$ in total variation for $N$ blocks. Couple the adjusted and reference radii independently with identical signs. If $x_j,x'_j$ are the coupled Bloch directions, the product pure-state half trace distance is at most $\tfrac12\sqrt{B\sum_j|x_j-x'_j|^2}$, by the product of squared overlaps $1-|x_j-x'_j|^2/4$ for individual copies. Since the directions are Lipschitz in radius, Jensen's inequality gives half trace distance $O_J(h_X\sqrt{NB})$ for the mixtures. Thus finite and reference states under either hypothesis differ by at most $C_J(N/T+h_X\sqrt{NB})$. The latent reference divergence is at most $I_J/L^2$ per block by the chi-squared bound. By data processing, additivity and Pinsker's inequality the half trace distance of the finite experiment is therefore at most $C_J(\sqrt N/L+N/T+h_X\sqrt{NB})$. An adaptive protocol is a channel of $N$ full blocks, since unused copies can be discarded. The error caps require distance at least $1-\alpha-\beta$. With $L^2/T\to0$, this excludes $N<c\min\{L^2,(B h_X^2)^{-1}\}$ for small enough $c$ and large $X$.

For a uniform upper bound, one Pauli $Z$ measurement per block has null mean zero. Its alternative mean is $\int_J\sqrt v\,d\rho_X=-L^{-1}\int_J\sqrt v\,a(v)\,d\nu(v)+O_J(T^{-1})$ by the signed expansion. The leading integral is positive. A threshold at half the leading negative mean and Hoeffding's inequality give $O_J(L^2)$ blocks.

To obtain the constant, let $U=-s a(v)$ be the bounded latent score under $P_0$, of mean zero and second moment $I_J$. After any classical observation of the reference pair the likelihood ratio is $1+S/L$, where $S$ is the conditional expectation of $U$ under $P_0$. If $\mathbb E_0 S^2\to I_*>0$ and $N/L^2\to c_*>0$, the log likelihood ratio is
$$
 L^{-1}\sum_{j=1}^N S_j-\frac1{2L^2}\sum_{j=1}^N S_j^2+O(N/L^3).
$$
Under the alternative the score has mean $\mathbb E_0S^2/L$ and its second moment differs from the null by $O(1/L)$. The scores are uniformly bounded. The central limit theorem for the linear term and the law of large numbers for the quadratic term give normal limits with means $\mp c_*I_*/2$ under null and alternative, respectively, and common variance $c_*I_*$. The Neyman–Pearson threshold therefore gives limiting alternative acceptance $\Phi(z_{1-\alpha}-\sqrt{c_*I_*})$ at null size tending to $\alpha$. Threshold randomization at atoms gives the same limit since the limiting null distribution is continuous and strictly increasing. If $N/L^2\to0$, the reference divergence tends to zero.

Observing the latent pair itself gives $I_*=I_J$, and every quantum reference test is a randomized test of that pair sequence by state preparation. For the converse, measure all $B$ copies in Pauli $Z$ in each block. Their mean $M$ estimates $s\sqrt v$ with conditional mean squared error at most $1/B$. The function $-\operatorname{artanh}$ on $[-\sqrt{\sup J},\sqrt{\sup J}]$ has a bounded Lipschitz extension by clipping its argument. Evaluated at $M$ it estimates $U$ with mean squared error $O_J(B^{-1})$. The conditional expectation of $U$ given the count has at most this error by orthogonal projection, so its second moment tends to $I_J$. At bounded $N/L^2$ both finite error probabilities differ from the corresponding reference errors by $o(1)$ under the stated condition on $B_X$. The latent lower bound and the count test with strict margins on either side of the Gaussian threshold prove the limit.

### Collective testing with one copy per block {#ou-hopf-zeta-single-copy-collective}

Keep the finite sign test and set $B=1$. Put $r=\int_J\sqrt{1-v}\,d\nu(v)\in(0,1)$ and $d=\int_J\sqrt v\,a(v)\,d\nu(v)>0$. Define the thermal oscillator state $\phi_0=(1-p)\sum_{k\ge0}p^k|k\rangle\langle k|$ with $p=(1-r)/(1+r)$ and its displacement $\phi_h=D(h)\phi_0D(h)^*$ for real $h\ge0$, where $D(h)=\exp(h \mathfrak a^*-h \mathfrak a)$ uses the oscillator annihilation operator $\mathfrak a$. Let $R(h,\alpha)$ be the maximum of $\operatorname{tr}(\phi_h E)$ over effects $0\le E\le\mathrm{Id}$ satisfying $\operatorname{tr}(\phi_0E)\le\alpha$. There is a unique $h_*>0$ with $R(h_*,\alpha)=1-\beta$, and
$$
 \lim_{X\to\infty}\frac{N_*(X,1)}{L^2}=\frac{4rh_*^2}{d^2}
 <\frac{(z_{1-\alpha}+z_{1-\beta})^2}{d^2}.
$$
The right-hand constant is optimal among separate measurements that retain only classical memory, including adaptive choices. Measuring Pauli $Z$ in every block attains it.

In rotated Pauli axes $X_0=-Z_P$, $Z_0=X_P$ and $Y_0=Y_P$, the continuous reference states are $(\mathrm{Id}+rZ_0)/2$ and $(\mathrm{Id}+rZ_0+(d/L)X_0)/2$. For $N=O(L^2)$ the finite and reference product states are within $o(1)$ in trace distance from the previous comparison. Rotate the null by $\theta_X=\arctan(d/(rL))$ about $Y_0$. The rotated state commutes with the reference alternative. Their Bloch lengths differ by $O(L^{-2})$, and both eigenvalue pairs are bounded away from zero. The common-basis chi-squared bound gives relative entropy $O(L^{-4})$ per block. Additivity and Pinsker give $o(1)$ trace distance on $N$ blocks.

Suppose $N/L^2\to c>0$. In the notation of Guță and Kahn, the null eigenvalue is $\mu=(1+r)/2$ and the local rotation has $u_x=0$, $u_y=-\sqrt N\,\theta_X/2$. Their two-channel local asymptotic normality theorem maps the rotated experiment in both directions with vanishing trace error on bounded local parameters. The oscillator displacement tends to $\sqrt{2\mu-1}(-u_y+i u_x)\to d\sqrt c/(2\sqrt r)$. Weyl displacement is continuous in trace norm on trace-class states. A transported test of size at most $\alpha+\epsilon$ can be multiplied by $\alpha/(\alpha+\epsilon)$, reducing its power by at most $\epsilon/\alpha$. Applying this in both directions gives limiting optimum power $R(d\sqrt c/(2\sqrt r),\alpha)$. If $N/L^2\to0$, the preceding divergence and trace estimates give limiting optimum power $\alpha$. [Guță and Kahn, Theorem 1.1](https://arxiv.org/html/quant-ph/0512075#S1.Thmtheorem1)

The oscillator maximum exists by weak-* compactness of effects. Both states are faithful, so at $0<\alpha<1$ the optimum has power less than one and uses the full size. The optimal power is concave as a function of size and has a finite supporting slope $\lambda\ge0$ at $\alpha$. Consequently an optimal effect maximizes $\operatorname{tr}(E(\phi_h-\lambda\phi_0))$ over all effects. It equals one on the positive spectral subspace of the difference and zero on the negative subspace, by expansion in its eigenbasis. Thus it commutes with the difference and, for $h>0$, has an eigenvalue zero or one.

For $0<h_1<h_2$, attenuate with a beam splitter of amplitude $\kappa=h_1/h_2$ and environment $\phi_0$. Preservation of total oscillator number preserves $\phi_0\otimes\phi_0$, so the channel fixes the null and maps $\phi_{h_2}$ to $\phi_{h_1}$. Every density matrix has faithful output under this channel. Indeed $\phi_0$ is the Gaussian mixture of coherent states with variance $p/(1-p)>0$, obtained by integrating their number expansions. A coherent environment gives vacuum attenuation followed by a displacement scaled by $\sqrt{1-\kappa^2}$. Averaging these displacements against the strictly positive Gaussian density gives faithfulness. For any two nonzero vectors, some Weyl displacement has nonzero overlap between them by irreducibility, and the overlap is continuous. The pullback of an optimal effect at $h_1$ thus has expectation strictly between zero and one on every unit vector, since the effect and its complement are both nonzero. It has exact size $\alpha$ and power $R(h_1,\alpha)$ at $h_2$, and the spectral condition excludes optimality there. Hence $R$ is strictly increasing for positive $h$. It is continuous by trace-norm continuity at fixed size. Measuring the position quadrature gives variance $1/(2r)$ and mean shift $\sqrt2 h$, hence power $1-\Phi(z_{1-\alpha}-2\sqrt r h)$. This is greater than $\alpha$ for $h>0$ and tends to one. The unique root follows, and the two-channel limit gives the cost by comparing block ratios strictly above and below the root.

To check strict improvement over quadrature thresholding, let $q_\alpha$ be the size-$\alpha$ threshold. Mehler's formula gives a strictly positive position kernel $K_0(x,y)$ for the thermal state. The displaced kernel has ratio
$$
 \frac{K_0(x-\delta,y-\delta)}{K_0(x,y)}
 =\exp\!\bigl(r\delta(x+y)-r\delta^2\bigr),\qquad \delta=\sqrt2 h .
$$
Indeed the coefficients of $-(x^2+y^2)$ and of $xy$ in the Gaussian exponent are $(1+p^2)/(2(1-p^2))$ and $2p/(1-p^2)$, with twice the first minus the second equal to $r$. The ratio varies on $x>q_\alpha$, $y<q_\alpha$ for $h>0$. Thus the cross-kernel of $\phi_h-\lambda\phi_0$ is nonzero for every finite $\lambda$, and the quadrature threshold projection fails the commutation condition for optimality. In the separate Pauli $Z$ experiment the null is fair and the reference alternative has mean $-d/L$. The classical likelihood limit gives power $1-\Phi(z_{1-\alpha}-d\sqrt c)$ at block ratio $c$. This equals the quadrature power at the corresponding displacement. At the separate-measurement constant it is $1-\beta$, so the strictly larger joint power and continuity give the claimed strict inequality.

The separate Pauli test is optimal even among single-block measurements chosen adaptively with classical memory. In the rotated reference axes, write $\sigma_0=(\mathrm{Id}+rZ_0)/2$, $\dot\sigma=dX_0/2$ and $A=dX_0$. Then $\dot\sigma=(\sigma_0A+A\sigma_0)/2$. Conditional on any history, let the chosen measurement have outcome laws $dp_1=(1+s/L)\,dp_0$. Under the null, $s$ has mean zero and is uniformly bounded, since $\sigma_0$ has strictly positive minimum eigenvalue. Its conditional second moment $I$ is at most $d^2$. For a measurement density $M_y$ relative to its trace measure, $s=\operatorname{Re}\operatorname{tr}(M_y A\sigma_0)/\operatorname{tr}(M_y\sigma_0)$. Apply Cauchy–Schwarz to $M_y^{1/2}\sigma_0^{1/2}$ and $M_y^{1/2}A\sigma_0^{1/2}$. Integration gives $I\le\operatorname{tr}(\sigma_0 A^2)=d^2$.

Augment the classical experiment at each step $j$ with an independent auxiliary sign conditional on the past. If its measurement information is $I_j$, the auxiliary score is $t_j=\sqrt{d^2-I_j}\,\xi_j$, where $\xi_j=\pm1$ is fair at the null and has alternative likelihood ratio $1+t_j/L$. The original policy sees no auxiliary signs, and discarding them recovers its original two transcript laws. Random seeds may be included with the same law under both hypotheses. A protocol with at most $N$ steps can be padded by discarding all remaining blocks. On the augmented experiment the log likelihood ratio is
$$
 L^{-1}\sum_{j=1}^N(s_j+t_j)-\frac1{2L^2}\sum_{j=1}^N(s_j^2+t_j^2)+O(N/L^3).
$$
The linear increments have null conditional mean zero and variance $d^2$. Under the alternative they have conditional mean $d^2/L$ and variance $d^2+O(L^{-1})$. The conditional expectations of the quadratic summands are $d^2$ and $d^2+O(L^{-1})$, respectively. Bounded scores give the martingale central limit theorem for the centered linear term and variance $O(N/L^4)$ for the centered quadratic term after scaling. For every sequence of policies with $N/L^2\to c>0$, the augmented likelihood has the two Gaussian limits with means $\mp cd^2/2$ and variance $cd^2$. Neyman–Pearson testing at null size tending to $\alpha$ therefore has limiting power $1-\Phi(z_{1-\alpha}-d\sqrt c)$. Removing the auxiliary signs can only lower power. The finite-to-reference comparison transfers the same upper bound to the finite experiment, and the fixed Pauli $Z$ test attains it. The vanishing-ratio case follows from the preceding divergence bound. Hence the strict inequality of constants holds against all adaptive separate measurements with classical memory.

### Collective and separate testing at any fixed copy cap {#ou-hopf-zeta-fixed-copy-collective}

Fix an integer $B\ge1$. Let $\tau$ be the continuous null block state on the symmetric $B$-copy space and $\tau+\Delta/L$ the continuous alternative. Here $\Delta$ integrates each pure block against the null latent law with weight $-s a(v)$. Write $\lambda_1>\cdots>\lambda_{B+1}>0$ for the eigenvalues of $\tau$ and use its eigenbasis for $\Delta$. Define
$$
 I_B=4\sum_{i<j}\frac{|\Delta_{ij}|^2}{\lambda_i+\lambda_j},
 \qquad p_{ij}=\frac{\lambda_j}{\lambda_i},
 \qquad h_{ij}(c)=\frac{\sqrt c\,|\Delta_{ij}|}{\sqrt{\lambda_i-\lambda_j}}.
$$
Let $R_B(c,\alpha)$ be the optimum alternative rejection probability at null size $\alpha$ when testing the product of thermal states with ratios $p_{ij}$ against applying a real Weyl displacement of amplitude $h_{ij}(c)$ in each mode. It increases continuously and strictly from $\alpha$ to the limit one. For the unique $c_B$ satisfying $R_B(c_B,\alpha)=1-\beta$,
$$
 \lim_{X\to\infty}\frac{N_*(X,B)}{L^2}=c_B
 <\frac{(z_{1-\alpha}+z_{1-\beta})^2}{I_B}.
$$
The constant on the right is the optimum among adaptive measurements performed separately on each entire block with classical memory. A fixed measurement of the symmetric logarithmic derivative attains it.

To see that the null spectrum is simple, represent each pure meridian vector by its positive coordinate ratio $t$. The symmetric $B$-copy coordinates are $\binom{B}{k}^{1/2}t^k/(1+t^2)^{B/2}$ for $0\le k\le B$. Thus $\tau$ is a Hankel moment matrix for a positive measure $\mu$ with density positive on an interval, multiplied on both sides by positive diagonal factors. The weight included in $\mu$ is $(1+t^2)^{-B}$. For increasing exponent lists $i_a,j_a$ of length $m$, the corresponding moment minor equals
$$
 \frac1{m!}\int \det(t_\ell^{i_a})_{a,\ell}\det(t_\ell^{j_a})_{a,\ell}\prod_{\ell=1}^m d\mu(t_\ell)
$$
by expanding the determinants and relabeling variables. Each determinant is positive on $0<t_1<\cdots<t_m$. It cannot vanish there by Descartes' rule of signs. Its sign follows by coalescing the $t_\ell$, since the Taylor determinant uses the positive Vandermonde in the increasing exponents through their falling factorials. Their product is permutation invariant and positive on a set of positive measure, so all minors are strictly positive. In particular $\tau$ is positive definite. Each matrix $\wedge^k\tau$, $1\le k\le B$, has positive entries and hence a simple top eigenvalue by Perron–Frobenius. A tie $\lambda_k=\lambda_{k+1}$ would repeat the top product eigenvalue of $\wedge^k\tau$. This rules out ties.

Branch reversal $X_P^{\otimes B}$ commutes with $\tau$ and negates $\Delta$. Simplicity makes each null eigenvector a parity eigenvector, so $\Delta_{ii}=0$. Pairing $\Delta$ with Pauli $Z_P$ on one copy gives $-d\ne0$. Set $K_{ij}=\Delta_{ij}/(\lambda_j-\lambda_i)$ off the diagonal and $K_{ii}=0$. Then $K$ is skew-Hermitian and $[K,\tau]=\Delta$. The rotated null $e^{K/L}\tau e^{-K/L}$ differs from the affine alternative by $O(L^{-2})$. The states are uniformly full rank in this fixed space. The bound $D(\sigma\|\sigma')\le\operatorname{tr}((\sigma-\sigma')^2(\sigma')^{-1})$ gives $O(L^{-4})$ per block. Thus the product trace error is $o(1)$ at $N=O(L^2)$, as is the finite-to-reference error.

In the finite-dimensional local asymptotic normality theorem, the upper $ij$ rotation entry to first order is $-\overline\zeta_{ij}/(\sqrt N\sqrt{\lambda_i-\lambda_j})$, and the mode displacement is $\zeta_{ij}$ with thermal ratio $p_{ij}$. Matching it to $K_{ij}/L$ gives modulus $\sqrt N|\Delta_{ij}|/(L\sqrt{\lambda_i-\lambda_j})$. Rotate each mode phase to make its displacement nonnegative. The classical Gaussian component has the same law in both hypotheses because the spectrum stays fixed. At $N/L^2\to c>0$, the two channels give the stated product oscillator experiment with trace errors tending to zero. The fixed-size transfer is the same as at one copy. At $c=0$, the latent relative entropy bound gives limiting power $\alpha$. [Kahn and Guță, Theorem 4.3](https://arxiv.org/html/0804.3876#S4.Thmthm3)

For $0<c_1<c_2$, attenuate all modes by amplitude $\sqrt{c_1/c_2}$ with their respective thermal environments. As at one copy, vacuum attenuation followed by a Gaussian displacement of everywhere-positive joint density gives faithful output, now by irreducibility of the multimode Weyl representation. The pullback of an optimum effect has expectation strictly between zero and one on all vectors, and cannot be optimal for $c_2$ by the spectral condition for a fixed-size test. Hence the power increases strictly. It is continuous by trace-norm continuity. Separate oscillator position observations have variances $(\lambda_i+\lambda_j)/(2(\lambda_i-\lambda_j))$ and mean shifts $\sqrt2 h_{ij}(c)$. The linear Gaussian likelihood score has squared standardized shift $c I_B$, so its power is $1-\Phi(z_{1-\alpha}-\sqrt{c I_B})$. It is greater than $\alpha$ for $c>0$ and tends to one. The joint oscillator optimum strictly exceeds it at $c>0$. The product Mehler-kernel ratio is an exponential of an affine function of the sum of the two position scores, with a nonzero linear term. On opposite open threshold half-spaces it varies, so for every finite Neyman–Pearson multiplier the cross-kernel of the difference is nonzero. The position threshold projection violates the commutation condition for optimality. These facts give the unique root, the limiting collective cost and the strict inequality.

For separate blocks the symmetric logarithmic derivative $A$ solves $\Delta=(\tau A+A\tau)/2$, so its entries are $2\Delta_{ij}/(\lambda_i+\lambda_j)$ and $\operatorname{tr}(\tau A^2)=I_B$. The same measurement Cauchy–Schwarz inequality and auxiliary-sign construction as in the one-copy case apply with $I_B$ in place of $d^2$. Full rank gives uniform boundedness of the scores for fixed $B$. Measuring $A$ gives a score equal to the observed eigenvalue and attains $I_B$. Its Gaussian likelihood limit therefore attains the adaptive separate-block upper bound and yields the stated cost.

#### Large-copy information loss

Let $I_{Z,B}$ be the information from measuring Pauli $Z$ on all copies of a single block. The information in the unreported sign and radius is $I_J$. For $K_J=\int_J(1-v)^{-1}\,d\nu(v)$,
$$
 \lim_{B\to\infty} B(I_J-I_B)
 =\lim_{B\to\infty} B(I_J-I_{Z,B})=K_J.
$$
The best separate-block cost coefficient therefore equals the latent coefficient times $1+K_J/(BI_J)+o(B^{-1})$. The collective coefficient lies between the latent and separate coefficients, so the improvement is $O(B^{-1})$.

Use meridian angle $\theta$ with $z=s\sqrt v=\cos\theta$. Its null density $\pi$ is smooth and positive on two compact intervals inside $(0,\pi)$. The latent score $U=-\operatorname{artanh}(\cos\theta)$ has derivative $1/\sin\theta$ and $\mathbb E[(U')^2]=K_J$. For each measurement the observed score is the conditional mean of $U$. Its information loss from $I_J$ equals the mean squared error of that conditional mean. The score measurement above optimizes the information, so $I_J-I_B$ is the best squared error over all block measurements.

For any measurement of the pure block $\psi_\theta^{\otimes B}$, its outcome density $q_\theta(y)$ has conditional Fisher information at most $B$. With measurement density $M_y$, Cauchy–Schwarz bounds $(\partial_\theta q_\theta)^2/q_\theta$ by $4\|M_y^{1/2}\partial_\theta\psi_\theta^{\otimes B}\|^2$ where $q_\theta>0$, and the derivative vanishes at zeros. The $B$ tensor derivative terms are orthogonal and each has squared norm $1/4$. For a smooth weight $g$ of compact support inside the two intervals, integration by parts gives
$$
 \mathbb E[(\widehat U-U)(g'+g\pi'/\pi+g\,\partial_\theta\log q_\theta)]
 =\mathbb E[g U'] .
$$
The second factor has second moment at most $B\mathbb E[g^2]+\mathbb E[(g'+g\pi'/\pi)^2]$, since the outcome score has conditional mean zero. Cauchy–Schwarz bounds the limit inferior of $B$ times the optimal risk below by $(\mathbb E[gU'])^2/\mathbb E[g^2]$. Approximating $U'$ in $L^2(\pi)$ by these weights gives $K_J$.

For a matching upper bound let $M$ be the Pauli $Z$ sample mean. At $z$ it has variance $(1-z^2)/B$ and fourth centered moment $O(B^{-2})$. Apply a smooth bounded extension of $-\operatorname{artanh}$ to $M$, equal to that function on a neighborhood of the possible $z$. Taylor's formula and the fourth-moment bound give conditional risk $1/(B(1-z^2))+O_J(B^{-3/2})$. Averaging proves both limits. The latent experiment dominates every collective experiment by state preparation and gives the lower bound on its limiting cost. Expanding $I_B^{-1}$ gives the cost comparison.

### Finite interval records of the signed score {#ou-hopf-zeta-finite-score-record}

Partition the score $U=-s a(v)$ into at most $m$ intervals and assign a representative score to each cell. Prepare the meridian qubit whose Pauli $Z$ mean is $-\tanh$ of that representative. Use the same map under both hypotheses. Each copy in the block carries this cell label through the same prepared direction.

Under the continuous reference null, $U$ has density $f(u)=C_J\operatorname{sech}u$ on $K=[-a_1,-a_0]\cup[a_0,a_1]$, where $a_0=a(\inf J)$ and $a_1=a(\sup J)$. It vanishes elsewhere. Indeed $v=\tanh^2u$ and $|dv/du|=2|\tanh u|\operatorname{sech}^2u$. Multiply by the arcsine density $C_J/\sqrt{v(1-v)}$ and the probability $1/2$ of the sign. Write $D_m$ for the least squared error of reconstructing $U$ from a record with at most $m$ labels. For $m\ge2$ and $B_X\to\infty$, the optimal leading block cost over such interval preparations is
$$
 \frac{(z_{1-\alpha}+z_{1-\beta})^2}{I_J-D_m}.
$$
There is no upper growth restriction on $B_X$. The information loss satisfies
$$
 \lim_{m\to\infty}m^2D_m=\frac1{12}\left(\int_K f^{1/3}\right)^3 .
$$
If both $m_X\to\infty$ and $B_X\to\infty$, and $L^2 m_X/(T\log\log T)\to0$, there are interval preparations with leading constant $(z_{1-\alpha}+z_{1-\beta})^2/I_J$.

For a record $Q$, the outcome score is $\mathbb E_0[U\mid Q]$ and its information is $I_J-\mathbb E_0[(U-\mathbb E_0[U\mid Q])^2]$. The minimum distortion is attained by a nearest-representative partition, since for any reconstruction list the squared loss is minimized pointwise by the nearest representative, giving intervals. One can minimize $\int_K \min_j (u-b_j)^2 f(u)\,du$ over lists in the compact interval $[-a_1,a_1]$. The continuous objective attains a minimum, and taking cell means can only lower the loss. In particular $D_m>0$ for finite $m$ because the score has a continuous law. Recording the two signs gives positive information. With one label both preparations are identical.

To compare the finite and continuous record laws, use the counting bound $O(\log T/\log\log T)$ on the two scaled ordinate intervals, with its RH hypothesis supplied by the frozen theorem [@thm-ou-ch03-imported-rh]. By Abel summation, every radial subinterval on either branch has finite and reference weighted probabilities differing by $O_J((T\log\log T)^{-1})$, including endpoint atoms. The same bound holds for the radial sum and its fair split under the null. Each score interval pulls back to at most one radial interval per branch, so the $N$-block record laws under either hypothesis differ by $O_J(Nm/(T\log\log T))$ in total variation. This also bounds decision error after state preparation for every copy cap. Observing the label dominates any quantum preparation of it. Even when the partition varies with $X$, the uniformly bounded reference scores have information at most $I_J-D_m$. The Gaussian likelihood argument on subsequences with convergent information gives the lower bound, using vanishing relative entropy if the information tends to zero. For a fixed optimum record, the Pauli $Z$ sample mean identifies its distinct representatives with error tending to zero by Chebyshev's inequality. Hence the conditional score given the count converges in mean square to the label score and attains the constant. [Zero counting on the two branches](appendix-g-paired-reciprocity-spectral-bands.md#ou-native-finite-spectrum-reflection-moments)

For the sharp coefficient, divide each component of $K$ into intervals of equal $f^{1/3}$-mass within that component, with half the cells on each side up to integer rounding. Each length is $O_J(m^{-1})$ because the density is bounded below. A midpoint reconstruction contributes squared error between the cell length cubed times the minimum and maximum densities divided by $12$. Their ratio tends uniformly to one. Equal $f^{1/3}$-mass and symmetry give the displayed upper constant. For the lower bound split any optimum nearest-representative cell that crosses the gap in $K$, giving at most $m+1$ pieces. A piece of length $\ell_j$ has distortion at least $\ell_j^3\inf_{J_j} f/12$ for any representative. The upper bound implies that the longest piece has length $O_J(m^{-2/3})$. By Hölder's inequality, the total distortion is at least
$$
 \frac{1}{12(m+1)^2}\left(\sum_j\ell_j(\inf_{J_j}f)^{1/3}\right)^3.
$$
The sum tends to $\int_Kf^{1/3}$ as the maximal length tends to zero. Thus the quantization coefficient is sharp.

Finally the equal-mass cells have score error $O_J(m_X^{-1})$. The Pauli sample mean estimates the representative's $-\tanh$ with mean squared error at most $1/B_X$. Applying a bounded Lipschitz extension of $-\operatorname{artanh}$ recovers the original score to mean squared error $O_J(m_X^{-2}+B_X^{-1})$. The observed score under the reference has at most this error by conditional expectation. Since the $N$-block finite-to-reference error tends to zero for bounded $N/L^2$, the Gaussian likelihood limit attains the latent constant. This coarse preparation retains the latent statistical limit even when the copy cap would have resolved the spectrum under exact directions.

### Native directions with linear copy cost {#ou-hopf-zeta-native-record-copies}

Fix integers $m\ge2$ and $B\ge1$. Keep the interval record. Generate one normalized native Hopf direction per label from a fixed seed with the fixed alphabet containing the extra rational gate. The receiver obtains $B$ identical qubit copies. The word and label are unreported. A protocol can discard unused copies. Let $\mathcal D_{m,B}$ be the infimum squared error of reconstructing the reference score $U$ over preparations with at most $m$ interval labels and arbitrary joint block measurements. Then
$$
 \mathcal D_{m,B}\ge\max\{D_m,c_J/(B+1)^2\}.
$$
For $B\ge C_Jm$, words of depth $O_J(\log m)$ and separate measurements of two Pauli axes attain $\mathcal D_{m,B}=O_J(m^{-2})$. Thus linear copy count and logarithmic depth are optimal in order for squared error of order $m^{-2}$. As $m\to\infty$ with $B/m\to\infty$, $m^2\mathcal D_{m,B}\to\frac1{12}(\int_K f^{1/3})^3$.

Observing the label dominates state preparation, giving the bound $D_m$. For an estimate with squared error $D$, use the Gaussian density centered at the estimate with variance $D$ as a conditional reference density. Nonnegativity of conditional relative entropy gives $I(U;Y)\ge h(U)-\frac12\log(2\pi eD)$ for measurement output $Y$. The score has finite differential entropy $h(U)$. The padded block is supported on the symmetric $B$-copy space of dimension $B+1$, so the Holevo bound gives $I(U;Y)\le\log(B+1)$. The same argument with variance tending to zero excludes zero error. A finite alphabet has at most exponentially many words in its depth. Since any reconstruction from $M$ possible directions has squared error at least $D_M\gtrsim_J M^{-2}$, depth $\Omega_J(\log m)$ is necessary.

For the upper bound take $n=\lfloor m/2\rfloor$ equal-$f^{1/3}$-mass cells in each score component. Their midpoint values differ by at most $C_J|i-i'|/n$ for distinct indices $i,i'$. Encode the two components in fixed small squares separated along the $x$ axis of the chart $(x,z)\mapsto(x,\sqrt{1-x^2-z^2},z)$. In each square use binary coordinate trees of depth $\ell=\lceil\log_4 n\rceil$. At level $j$ leave a gap $g_j=\kappa 2^{-\ell}\sqrt{\ell-j+1}$ between the two coordinate children. The coordinate span $\sum_j 2^{j-1}g_j$ is bounded by a constant times $\kappa$, so both trees fit for fixed small $\kappa$. A pair of bits at each level represents one base-four digit. Assign cell $i$ the code $\lfloor i4^\ell/n\rfloor$ and approximate each code direction to geodesic error at most $g_\ell/8$. The word approximation uses depth $O_J(\log m)$. [Normalized native directions](#ou-hopf-native-direction-menu)

Use the two Pauli sample means to identify the square and then compare each coordinate to its gap midpoint at successive levels. Round unused codes to the nearest assigned integer code. Hoeffding bounds a square error by $Ce^{-cB}$. Given a correct square, a first digit error at level $j$ implies crossing a midpoint of the true parent at distance at least $3g_j/8$ from its expected coordinate. Its probability is at most $4e^{-cBg_j^2}$. On this event the decoded raw code shares its first $j-1$ digits with the true code. The integer difference is less than $4^{\ell-j+1}$ before rounding and at most twice that after rounding. Its midpoint score error is $O_J(4^{\ell-j+1}/n)$, because consecutive assigned integer codes differ by at least one. Hence the mean squared difference between decoded and true midpoints is at most
$$
 C_J e^{-cB}+\frac{C_J}{n^2}\sum_{k=1}^{\ell}16^k\exp[-c'(B/n)k].
$$
The sum is bounded for $B\ge C_Jm$ and tends to zero for $B/m\to\infty$. The root-mean-square triangle inequality combines this with the midpoint quantization loss, which has the sharp coefficient above since $2n/m\to1$. Bounded small label counts can use the two separated squares directly. The comparison of finite and reference label laws still applies to this preparation. For $m=m_X\to\infty$ with $L^2m_X/(T\log\log T)\to0$ and $B\ge C_Jm_X$, the decoded score error tends to zero and the finite test attains the same Gaussian leading block cost.

### Resolving the discrete sign support with many copies {#ou-hopf-discrete-zeta-support}

Keep the fixed band $J\subset(0,1)$, exact meridian preparation and error caps above. Fix $X>0$ with positive band mass. Let $\mathcal M_X$ be the actual means $m_\gamma=(X-\gamma^2)/(X+\gamma^2)$ with $m_\gamma^2\in J$, and merge coincident labels in $\mathcal A_X=\mathcal M_X\cup(-\mathcal M_X)$. On this alphabet define
$$
 P(m_\gamma)=\frac{n(\gamma)}{Z_X(X+\gamma^2)},\qquad
 Z_X=\sum_{\gamma:m_\gamma^2\in J}\frac{n(\gamma)}{X+\gamma^2},\qquad
 Q(m)=\frac{P(m)+P(-m)}2,
$$
where the sum is over distinct positive ordinates, $n(\gamma)$ is their multiplicity, and $P=0$ off the actual support. Thus $Q(m)>0$ on $\mathcal A_X$. For fixed integers $N,B\ge1$, index the tuples in $\mathcal A_X^N$ by $i$, and put
$$
 p_i=P^{\otimes N}(i),\quad q_i=Q^{\otimes N}(i),\quad \ell_i=p_i/q_i,\qquad
 u_m=\begin{pmatrix}\sqrt{(1+m)/2}\\\sqrt{(1-m)/2}\end{pmatrix},\quad
 U_i(B)=\bigotimes_{b=1}^N u_{m_{i_b}}^{\otimes B}.
$$
The null and alternative states are $\sigma_{0,N,B}=\sum_iq_iU_i(B)U_i(B)^*$ and $\sigma_{1,N,B}=\sum_ip_iU_i(B)U_i(B)^*$. Let $R_{N,B}(\alpha)$ be the maximum alternative rejection probability over all joint effects $0\le E\le\mathrm{Id}$ with null rejection probability at most $\alpha$, where $0<\alpha<1$ is fixed. Let $R_N(\alpha)$ be the analogous classical maximum when the tuple itself is observed. Write $q(D)=\sum_{i\in D}q_i$.

**Fixed-scale theorem (written proof).** The symmetry $P=Q$ holds if and only if each included ordinate $\gamma$ has the included partner $\gamma'=X/\gamma$ and
$$
 \frac{n(\gamma')}{n(\gamma)}
 =\frac{X+\gamma'^2}{X+\gamma^2}=\frac{\gamma'}\gamma.
$$
In this case the two states agree for every $N,B$, so no block budget meets $\alpha+\beta<1$. Otherwise put $H=\{i:\ell_i=\max\ell\}$ and $K=\{i:\ell_i=\min\ell\}$. With $X,N$ fixed, $R_{N,B}(\alpha)\uparrow R_N(\alpha)$ as $B\to\infty$. Equality holds for all sufficiently large $B$ exactly in the open extreme intervals
$$
 0<\alpha<q(H)\quad\text{or}\quad 1-q(K)<\alpha<1.
$$
Throughout the closed middle $q(H)\le\alpha\le1-q(K)$ it is strict at every finite $B$, including both endpoints.

There is an exact finite-copy criterion. In the tuple span let $\Pi_D(B)$ project onto the orthogonal complement of all $U_i(B)$ with $i\notin D$, and set $a_D(B)=\operatorname{tr}(\sigma_{0,N,B}\Pi_D(B))$. Then
$$
 R_{N,B}(\alpha)=R_N(\alpha)
 \quad\Longleftrightarrow\quad
 \alpha\le a_H(B)\ \text{or}\ 1-\alpha\le a_K(B),
 \qquad a_D(B)<q(D),\quad a_D(B)\longrightarrow q(D)\quad(D=H,K).
$$
For the convergence rate, fix a likelihood multiplier $\lambda\ge0$ and put $C_i=p_i-\lambda q_i$. Define
$$
 S(\lambda)=\sum_{C_i>0}C_i,\qquad
 S_B(\lambda)=\operatorname{tr}\!\left[\left(\sum_i C_iU_i(B)U_i(B)^*\right)_+\right],\qquad
 a_{ij}=\prod_{b=1}^N\cos\!\left(\frac{\arcsin m_{i_b}-\arcsin m_{j_b}}2\right).
$$
Here $A_+$ denotes the positive part of a self-adjoint matrix. If both strict signs occur, let $r_\lambda=\max_{C_i>0>C_j}a_{ij}\in(0,1)$. Then
$$
 S(\lambda)-S_B(\lambda)=\Theta_{X,N,\lambda}(r_\lambda^{2B}).
$$
If one strict sign is absent, $S_B(\lambda)=S(\lambda)$ for every $B$. At any fixed $\alpha$ in the closed middle, choose a supporting multiplier strictly between adjacent likelihood levels at a vertex of the classical power curve, or equal to the ratio of the partially selected non-extreme tie layer. For this choice,
$$
 R_N(\alpha)-R_{N,B}(\alpha)=\Theta_{X,N,\alpha}(r_\lambda^{2B}).
$$
The constants in these rates may depend on the fixed $X,N$.

**Proof.** The map $\gamma\mapsto m_\gamma$ is injective, and $m_\gamma=-m_{\gamma'}$ is equivalent to $X=\gamma\gamma'$. Equal masses at these two labels give exactly the multiplicity ratio above. The band excludes $m=0$, so there are no self-pairs. This proves the symmetry criterion.

For distinct tuples, $0<a_{ij}<1$ and $\langle U_i(B),U_j(B)\rangle=a_{ij}^B$. For any subfamily of $d$ tuples its Gram matrix $G_B$ satisfies $\|G_B-I\|\le(d-1)r^B\to0$, where $r<1$ bounds its distinct overlaps (the one-vector case is immediate). Hence its inverse has bounded norm for large $B$. If a unit vector outside that subfamily has overlap column $g$ with it, its squared projection onto the subfamily span is $g^*G_B^{-1}g$. We use this same estimate for every projection below.

The optima exist by compactness of effects on the finite-dimensional tuple span and of classical decisions. Every joint effect induces a classical randomized decision $e_i=\langle U_i(B),EU_i(B)\rangle$ at the same size and power. Thus $R_{N,B}\le R_N$. Discarding an extra copy per block proves monotonicity. Spectral decomposition shows that the maximum of $\operatorname{tr}(E A)$ over effects is $\operatorname{tr}(A_+)$. The maximizing effect takes value one on positive eigenvectors and zero on negative ones. See the spectral testing rule in the review by Barnett and Croke. [Quantum state discrimination](https://arxiv.org/abs/0810.1970)

The loss from any effect at multiplier $\lambda$ is
$$
 L_\lambda(E)=\sum_{C_i>0}C_i(1-e_i)+\sum_{C_j<0}|C_j|e_j.
$$
For an opposite pair, split its overlap through $E$ and $\mathrm{Id}-E$. Cauchy–Schwarz gives
$$
 a_{ij}^B\le\sqrt{e_i e_j}+\sqrt{(1-e_i)(1-e_j)}
 \le\sqrt{e_j}+\sqrt{1-e_i},\qquad
 L_\lambda(E)\ge\tfrac12\min(C_i,|C_j|)a_{ij}^{2B}.
$$
Choose a pair attaining $r_\lambda$ for the lower bound, valid at every finite $B$. For the upper bound take $E_+$ to project onto the positive-vector span. Positive loss is zero, and for every negative vector the Gram estimate bounds $e_j$ by $O_{X,N}(r_\lambda^{2B})$. Summing proves the multiplier rate. Use the identity when there are no negative coefficients and use zero when there are no positive coefficients.

The classical likelihood test has $R_N(\alpha)=S(\lambda)+\lambda\alpha$ for the stated supporting multiplier. In the closed middle both strict signs occur, including at its endpoints. For a quantum test of size at most $\alpha$, the power gap is $L_\lambda(E)+\lambda(\alpha-\operatorname{tr}(\sigma_{0,N,B}E))$, so the lower bound proves strictness and the claimed fixed-size lower rate. At a vertex choose $\lambda$ between its adjacent levels. There are no zero coefficients, and $E_+$ has size $\alpha+O(r_\lambda^{2B})\ge\alpha$. Multiplying it by $\alpha/\operatorname{tr}(\sigma_{0,N,B}E_+)$ restores exact size with power loss $O(r_\lambda^{2B})$. Inside a non-extreme tie layer take $\lambda$ at that ratio. Let $E_0$ project onto the orthogonal complement of all strict-sign vectors in the tuple span. It is orthogonal to $E_+$ and has zero response on every strict-sign vector. The Gram estimate gives sizes tending to $q(\{C>0\})$ for $E_+$ and $q(\{C=0\})$ for $E_0$. Since $q(\{C>0\})<\alpha<q(\{C>0\})+q(\{C=0\})$, $E_++tE_0$ has exact size $\alpha$ for some $0<t<1$ for large $B$. Its multiplier loss equals that of $E_+$, proving the fixed-size upper rate.

In the upper extreme, classical power is $\alpha\max\ell$. Attaining it forces exact size and zero response outside $H$. Positivity then forces $E$ to annihilate those vectors, so $E\le\Pi_H(B)$ on the tuple span and $\alpha\le a_H(B)$. Scaling $\Pi_H(B)$ realizes every eligible size and attains that power. In the lower extreme apply the argument to $F=\mathrm{Id}-E$. Equality in $R_N(\alpha)=1-\min\ell(1-\alpha)$ forces $F$ to annihilate all vectors outside $K$. If $\min\ell>0$ it also forces exact size. If $\min\ell=0$, power one still forces that annihilation, and $\operatorname{tr}(\sigma_{0,N,B}F)\ge1-\alpha$ gives the same necessity $1-\alpha\le a_K(B)$. Scaling $\Pi_K(B)$ and taking its complement proves sufficiency, including this zero-ratio case. This is an application of Chefles’s unambiguous subspace construction. Their sizes tend to $q(D)$ by the Gram estimate. At finite $B$, each in-$D$ vector has positive overlap with every outside vector and hence projection norm strictly less than one, so $a_D(B)<q(D)$. Together with middle strictness this proves the finite-copy criterion and the eventual extreme intervals. It also proves convergence everywhere. $\square$ [Unambiguous discrimination between linearly independent quantum states](https://arxiv.org/abs/quant-ph/9807022)

Consequently, for $P\ne Q$ and the fixed caps $\alpha,\beta>0$, $\alpha+\beta<1$, the eventual integer block budget is
$$
 N_\infty(X)=\min\left\{N\ge1:\ R_N(\alpha)>1-\beta\ \text{or}
 \bigl[R_N(\alpha)=1-\beta\ \text{and}\ (\alpha<q(H)\ \text{or}\ \alpha>1-q(K))\bigr]\right\},
 \qquad N_*(X,B)=N_\infty(X)\quad\text{for all sufficiently large }B.
$$
Here $H,K,q$ are formed separately for each $N$. To see that the minimum exists, threshold the empirical frequency of any label on which $P,Q$ differ between its two means. Both errors tend to zero by Chebyshev’s inequality as $N\to\infty$. At the first eligible $N$ the theorem gives feasibility for large $B$. Domination and the equality criterion exclude every smaller $N$ at every finite $B$.

In particular, put
$$
 n_0=\left\lceil\log_2\frac{1-\beta}{\alpha}\right\rceil .
$$
If $\mathcal M_X\cap(-\mathcal M_X)=\varnothing$, then $\max\ell=2^N$, $\min\ell=0$, $q(H)=2^{-N}$ and $R_N(\alpha)=\min\{2^N\alpha,1\}$. Thus $N_\infty(X)=n_0$. When $1-\beta=\alpha2^{n_0}$, the inequality $1-\beta<1$ places $\alpha$ strictly inside the upper extreme interval. Collisions require $X=\gamma\gamma'$, so disjointness holds outside a countable set of scales.

Moreover, for every $\varepsilon>0$ there is $C>0$ such that for every sufficiently large $Y$, outside a subset of $[Y,2Y]$ of length at most $\varepsilon Y$, the bound $N_*(X,B)\le n_0+1$ holds for all $B\ge C Y(\log Y)^2$. The upper bound is $n_0$ if $1-\beta<\alpha 2^{n_0}$.

The null on $N$ blocks contains the actual joint law with mixture weight $2^{-N}$. This identity holds for the full capped quantum blocks and remains valid under a joint decision channel. Hence an alternative rejection probability at least $1-\beta$ forces null rejection at least $2^{-N}(1-\beta)$, and $N\ge n_0$ for every $B$.

For a quantitative upper bound over a scale window, put $H=\sqrt Y$. For $X\in[Y,2Y]$, any ordinate in the band lies in $[c_J H,C_J H]$. The weighted band normalization gives probability at most $C_J/(H\log Y)$ per ordinate occurrence, counting multiplicities. Riemann–von Mangoldt bounds the total number of occurrences in this common range by $C_J H\log Y$. Define $q_X(d)$ to be the actual probability of a mean within $d$ of the reflected set. For each pair of possible ordinates, the derivative with respect to $X$ of $m_\gamma(X)+m_{\gamma'}(X)$ is at least $c_J/Y$, because each derivative is $2\gamma^2/(X+\gamma^2)^2$ at its respective ordinate. Hence the pair is within tolerance on a set of scales of length at most $C_J dY$. Summing over ordered pairs and using the probability bound gives
$$
 \frac1Y\int_Y^{2Y}q_X(d)\,dX\le C_J d H\log Y .
$$
For any fixed small $q>0$, take $d=\kappa/(H\log Y)$ with $C_J\kappa\le\varepsilon q$. By Markov's inequality, $q_X(d)\le q$ outside a set of length at most $\varepsilon Y$.

On those scales, measure Pauli $Z$ on all copies of a block and assign the mean to the nearer of the two support sets. If the true mean has distance greater than $d$ from the opposite set, a measurement error less than $d/2$ gives the correct label. Hoeffding bounds the probability of a larger error by $2e^{-Bd^2/8}$. A null block can be generated by independently flipping the sign of an actual draw with probability one-half. Hence under either hypothesis the observed label differs from the actual-versus-reflected component label with probability at most $q+2e^{-Bd^2/8}$. In the ideal component labels the all-valid event has alternative probability one and null probability $2^{-N}$. Choose $N=n_0$ if $1-\beta<\alpha 2^{n_0}$ and $N=n_0+1$ otherwise. Randomizing rejection on the all-valid event with probability in $(1-\beta,\min\{1,\alpha 2^N\})$ gives strict margins for both caps. Choose $q$ small and then $C$ large enough that $N(q+2e^{-Bd^2/8})$ is smaller than both margins for $B\ge C Y(\log Y)^2$. The union bound on label errors transfers the caps to the measured test.

### Local limits at a reciprocal zero collision {#ou-hopf-zeta-local-collision}

Keep the exact meridian preparation and the fixed closed band $J\subset(0,1)$ of the preceding reflection experiment. Fix a scale $X_0>0$ of positive band mass and assume that no ordinate at $X_0$ has its squared mean at either band endpoint. Write $X_B=X_0\exp(\varepsilon_B)$ with $\varepsilon_B\to0$. For each fixed block count $N$, the optimal power against the radially matched reflection null has a local limit whenever $\sqrt B\,\varepsilon_B\to\tau$ in the extended real line. The limit is a finite quantum test. An exact reciprocal coincidence splits into two states whose overlap depends on $\tau$. All labels with different means at $X_0$ occupy orthogonal subspaces.

For each included ordinate $\gamma$ use two labels, actual and reflected, with means $m_\gamma(X)=(X-\gamma^2)/(X+\gamma^2)$ and $-m_\gamma(X)$. For each block the alternative puts normalized resolvent weight $w_\gamma(X)\propto n(\gamma)/(X+\gamma^2)$ on the actual label. The null places $w_\gamma(X)/2$ on each of the two labels. Group labels by their common signed mean $m$ at $X_0$. A group has either one label or a reciprocal pair consisting of the actual label of $\gamma$ and the reflected label of $\gamma'=X_0/\gamma$.

Use one Hilbert summand per group. Represent a singleton by a unit vector and a pair by unit vectors with real inner product

$$
 c_m(\tau)=\exp[-(1-m^2)\tau^2/8],\qquad c_m(\pm\infty)=0.
$$

Prepare the two mixtures using $w_\gamma(X_0)$ and the same actual-versus-reflected assignments. The limiting power curve is that of the $N$-fold product of these two mixtures. The convergence is uniform in the null rejection cap $\alpha\in[0,1]$ for each fixed $N$. If $X_B=X_0\exp(\tau/\sqrt{B})$, the uniform error is $O(B^{-1/2})$ for $\tau$ in each fixed compact interval. At $\tau=0$ the two labels of each pair give the same state and the power curve is the classical curve of the grouped experiment. At $|\tau|=\infty$ the tag is readable, and the limiting power is $\min(2^N\alpha,1)$. The limiting power is nondecreasing in $|\tau|$.

**Proof.** Local finiteness lets us treat the same finite ordinate set for all sufficiently small $\left|\log(X/X_0)\right|$. Indeed, for $X$ in a compact neighborhood of $X_0$ every eligible ordinate lies in a common compact interval, and none of its finitely many possible band-membership inequalities is at equality at $X_0$. The weights there are Lipschitz functions of $\log X$.

Use the real meridian unit vector $u_m=(\sqrt{(1+m)/2},\sqrt{(1-m)/2})$. The Gram entries for one full block are $\cos((\arcsin m_i-\arcsin m_j)/2)^B$, where the means come from the tagged labels at $X_B$. Distinct groups have uniformly positive angular separation for $X_B$ close enough to $X_0$. Their entries decay exponentially. For a reciprocal pair with signed mean $m$ at $X_0$, put $b=\operatorname{artanh}m$ and $\theta(x)=\arcsin(\tanh x)$. The angle difference equals

$$
 \theta(b+\varepsilon_B/2)-\theta(b-\varepsilon_B/2)
 =\sqrt{1-m^2}\,\varepsilon_B+O(\varepsilon_B^3).
$$

The identity follows from $\theta'(b)=\operatorname{sech}b$. Expansion of $\log\cos$ gives the logarithm of the Gram entry as
$-B(1-m^2)\varepsilon_B^2/8+O(B\varepsilon_B^4)$. For finite $\tau$ this tends to the stated logarithm. When $|\tau|=\infty$, the error is $o(B\varepsilon_B^2)$ and the entry tends to zero. At the exact parametrization with bounded $\tau$, all Gram entries differ from the claimed limit by $O(B^{-1})$.

The columns of the positive square root of the Gram matrix give another realization of the pure states. The two realizations are isometrically equivalent on their spans because the squared norm of every linear combination equals the same Gram quadratic form. The Gram square roots converge in the fixed finite-dimensional label space. For the rate, if two positive semidefinite Gram matrices $A,D$ differ in norm by $h>0$, add $hI$ to each. The difference $Z=\sqrt{A+hI}-\sqrt{D+hI}$ solves $S Z+Z T=A-D$ with $S=\sqrt{A+hI}$ and $T=\sqrt{D+hI}$. Integrating $e^{-tS}(A-D)e^{-tT}$ over $t\ge0$ bounds $\|Z\|$ by $\sqrt h/2$. Removing the two regularizations costs at most $2\sqrt h$. Thus the convergence of the columns has error $O(B^{-1/2})$ even at $\tau=0$. The same bound holds for both mixtures since the weights differ by $O(B^{-1/2})$ and the trace norm between two unit-vector states is bounded by twice the norm distance of their vectors. The triangle inequality and a telescoping tensor-product sum yield convergence of both $N$-block matrices, with the stated rate for fixed $N$.

To transfer the convergence to the power curves, each state pair satisfies the operator order $\rho_{1,N}\le2^N\rho_{0,N}$. If two pairs have trace-norm discrepancy at most $d$ in each state, any effect of null size at most $\alpha$ on the first pair has size $a\le\alpha+d$ on the second. If $a>\alpha$, scale the effect by $\alpha/a$. Its power on the second pair decreases by at most $2^N(a-\alpha)$ by the operator order. The initial power discrepancy was at most $d$. Interchanging the two pairs bounds the difference of the power curves by $(1+2^N)d$ for every $\alpha$.

When $\tau=0$, each group state depends only on the merged label. Orthogonality between groups identifies the classical grouped test. At infinite $|\tau|$ all limiting actual and reflected tags are mutually orthogonal. The likelihood ratio for $N$ readable tags equals $2^N$ exactly when all tags are actual and equals zero otherwise. Finally, for $0\le t_1\le t_2\le\infty$, a quantum channel takes the experiment at $t_2$ to that at $t_1$. For each pair with $c_m(t_1)>0$, choose two environment unit vectors with overlap $c_m(t_2)/c_m(t_1)$. Mapping each source vector to the target vector tensored with its environment vector preserves the pair Gram matrix. With orthogonal group summands the maps combine into an isometry, and tracing out the environment gives the channel. If $c_m(t_1)=0$, both sets of vectors are orthogonal and the same conclusion holds by an isometry alone. The channel preserves the two mixtures and works independently on the $N$ blocks. This proves monotonicity of optimal power.

Suppose the band contains just one reciprocal pair $\gamma<\gamma'$ of equal multiplicity. For $N=1$ and $\alpha=1/2$, the limiting power is

$$
 \frac{1+\sqrt{1-(1-m^2)e^{-(1-m^2)\tau^2/4}}}{2},
 \qquad m=\frac{\gamma'-\gamma}{\gamma'+\gamma}.
$$

To compute it, set $p=(1+m)/2$, $r=1-p$, and choose rank-one states $A,D$ with vector overlap $c=c_m(\tau)$. Identify the two mean summands so that the null in each is $(pA+rD)/2$. The alternative is $pA$ in the positive summand and $rD$ in the negative one. Thus the two blocks of the difference of the alternative and null states are $(pA-rD)/2$ and its negative. For $c<1$, the positive spectral projections in the two blocks are complementary under the identification. Their total null size is $1/2$. The optimizing power at that size is $1/2+\|pA-rD\|_1/2$. On the two-vector span $pA-rD$ has trace $p-r$ and determinant $-pr(1-c^2)$, which give $\|pA-rD\|_1=\sqrt{1-4prc^2}$. The formula extends to $c=1$ by continuity, or directly by the grouped classical test. It rises strictly from $p$ to one as $|\tau|$ runs from zero to infinity.

For a target power $p<q<1$ at size $1/2$, the critical rescaled displacement is

$$
 \tau_q=\frac{2}{\sqrt{1-m^2}}
 \sqrt{\log\!\left(\frac{1-m^2}{4q(1-q)}\right)}.
$$

Along a sequence with $|\tau|>\tau_q$ the one-block experiment eventually meets the target. With $|\tau|<\tau_q$ it eventually falls short. Both statements follow from the strict limiting inequalities and convergence of the power.

**Band endpoints.** For a positive-length band $J=[v_-,v_+]$, the same argument gives one-sided limits when ordinates land on the band endpoints at $X_0$. In the one-sided limit with $\operatorname{sgn}(\varepsilon_B)=s$ eventually, retain the interior labels and retain a lower-endpoint ordinate iff $s m_\gamma(X_0)>0$. At the upper endpoint retain it iff $s m_\gamma(X_0)<0$. Indeed, the derivative of $m_\gamma(X)^2$ with respect to $\log X$ is $m_\gamma(X)(1-m_\gamma(X)^2)$, which is nonzero at either endpoint. If the selected one-sided set has positive mass, normalize on that set and repeat the Gram proof. Exact visits to $X_0$ use the full closed band and the $\tau=0$ construction. Thus at $\tau=0$ sequences with different membership behavior can have different subsequential limits. For example, place an isolated reciprocal pair of equal multiplicity at the lower endpoint of a narrow band that contains no other ordinate. At $X_0$ both are included and the limiting one-block power at size $1/2$ is $p<1$. On either side only one is included. Its actual and reflected means stay separated, so the limiting one-block power is one.

### A fixed two-rule program for reciprocal collisions {#ou-hopf-zeta-fixed-program}

`MODEL / ARGUED` A fixed ordered Ω-FRACTRAN program with two bilateral rules suffices to prepare the local reciprocal collision experiment. For a block of $B$ identical pure preparations, each label requires an encoded input of $O(\log B)$ bits and $O(\log B)$ firings to specify its direction. The normalized products use gates from the extension of the 64 Hurwitz letters by one rational bilateral connector. Use the preceding local experiment at $X_B=X_0e^{\tau/\sqrt B}$, with a fixed band away from membership boundaries, a fixed number of independent blocks and the prescribed spectral label law. The two rules execute an already selected preparation word. We obtain that word-length bound from the algebraic spectral gap.

#### Two generators that can be used in either direction

Set $g_j=(3+4j)/5$, $s=(1+i+j+k)/2$, and

$$
a=i,\qquad b=g_j s\bar g_j=\frac{25+17i+25j-31k}{50}.
$$

The extended alphabet realizes the pure left factor $i$, the pure left factor $s$, and the bilateral pair $(g_j,g_j)$. Conjugating $(s,1)$ by this pair realizes $(b,1)$. These are fixed words in the extended alphabet. Directly $a^4=b^6=1$. Thus every inverse letter has a positive-word replacement, $a^{-1}=a^3$ or $b^{-1}=b^5$. [Pure factors of the extended alphabet](appendix-a-arc-body-transport.md#ou-body-single-dense-bilateral-gate)

The scalar part of $ab$ is $-17/50$. If $ab$ had finite order, $2\operatorname{Re}(ab)=-17/25$ would be a rational algebraic integer, since it would be the sum of a root of unity and its inverse. Hence the powers of $ab$ are dense on the circle of rotations about its imaginary axis. The closure also contains the circle obtained by conjugating this one by $b$. Conjugation by $b$ has order three on the imaginary quaternions. If it preserved the first axis as an unoriented line, it would fix its oriented unit vector, so $b$ would commute with $ab$ and therefore with $a$. The imaginary part of $b$ has nonzero $j$-coordinate, which excludes commutation with $i$. The two circles have distinct axes. Their Lie algebra generators and their bracket span the imaginary quaternions, so the closure is all of $\mathrm{SU}(2)$.

The symmetric set $a^{\pm1},b^{\pm1}$ is algebraic and generates a dense subgroup of $\mathrm{SU}(2)$. Its complex Zariski closure is $\mathrm{SL}_2(\mathbb C)$ because it contains $\mathrm{SU}(2)$, whose Lie algebra spans $\mathfrak{sl}_2(\mathbb C)$ over $\mathbb C$. For the lazy symmetric walk, the Bourgain–Gamburd gap bounds the absolute deviation from one in the correlation of the normalized indicators of two radius-$r$ balls by $(1-\kappa)^L O(r^{-3})$. Each indicator has integral one and $L^2$ norm $O(r^{-3/2})$. Take the first ball at the identity and the second at a target. A positive correlation then gives a walk word within $2r$ of that target by bi-invariance. Consequently every spinor target has approximants of length $O(\log(1/r))$, also in positive letters after the inverse replacements. For the Hopf map $q\mapsto qi\bar q$, the chordal displacement is at most twice the Euclidean spinor displacement, by adding and subtracting $qi\bar q'$. Round angle is at most $\pi/2$ times chordal distance on the unit sphere. Applying the covering bound to a preimage at a constant multiple of the desired tolerance gives the same word-length order for each Bloch direction. [Bourgain–Gamburd, Theorem 1](https://arxiv.org/pdf/1108.6264v1)

#### One exact program for all selected words

Use $M=50$, $C_A=Ma$, $C_B=Mb$, $X_A=3+2i$, and $X_B=3+2j$. All four quaternions have integer coordinates. With $N(q)=q\bar q$, we have $N(C_A)=N(C_B)=M^2$ and $N(X_A)=N(X_B)=13$. The fixed list is $R_A,R_B$, with

$$
R_e(Q)=\frac{C_eQ\bar X_e}{13M}\qquad(e=A,B),
$$

enabled when the full numerator is coordinatewise divisible by $13M$. For a word $w_1\cdots w_L$ in time order define the states

$$
P_k=C_{w_k}\cdots C_{w_1},\qquad S_k=X_{w_L}\cdots X_{w_{k+1}},\qquad Q_k=M^{L-k}P_kS_k\quad(0\le k\le L),
$$

with empty products equal to one. At $k<L$, the matching numerator equals $13M^{L-k}P_{k+1}S_{k+1}$. It is divisible by $13M$ and gives precisely $Q_{k+1}$.

For the other rule, use the quaternion representation modulo 13 given by

$$
\rho(w+xi+yj+zk)=\begin{pmatrix} w+5x&y+5z\\-y+5z&w-5x\end{pmatrix}.
$$

The images of $i,j$ square to $-I$ and anticommute, their four basis images are independent, and $\det\rho(q)=N(q)$. The rank-one matrices of $X_A,X_B$ are $u_Av_A^{\mathsf T},u_Bv_B^{\mathsf T}$, where $u_A=(0,1)^{\mathsf T}$, $v_A=(0,6)^{\mathsf T}$, $u_B=(3,11)^{\mathsf T}$, and $v_B=(1,5)^{\mathsf T}$. All four contractions $v_e^{\mathsf T}u_f$ are nonzero, with values $6,1,5,6$ in order $AA,AB,BA,BB$. Thus for $k<L$, $\rho(S_k)$ is nonzero and has the right kernel of its rightmost letter $X_{w_{k+1}}$. The image of $\rho(\bar X_e)=\operatorname{adj}(\rho(X_e))$ is the right kernel of $\rho(X_e)$. Since $v_A,v_B$ are nonproportional, only the matching letter makes the product zero modulo 13. The matrices $\rho(C_eP_k)$ are invertible and the scalars $M^{L-k}$ are units because $13\nmid M$, so these factors preserve the zero test. At $k=L$, $S_L=1$ and both numerators are nonzero modulo 13. The empty word therefore halts immediately as well. [Ordered divisibility and the original two-letter suffix construction](appendix-a-ordered-mark-native-optimum.md#ou-ordered-fixed-fractran)

It follows that the program fires exactly $L$ times and halts at $Q_L=P_L$. The normalized output is $Q_L/M^L$, the pure spinor product acting on the fixed preparation seed $1$. From $N(Q_k)=M^{2L}13^{L-k}$, the four integer coordinates throughout the run have $O(L+1)$ bits. The encoded input carries the word through a right suffix, so the intermediate normalized integer states include that suffix. The experiment reads the normalized output at halt.

#### Collision limit

For each direction in the experiment take angular accuracy $\epsilon_B=B^{-1/2-\sigma}$ with fixed $\sigma>0$. For a common tuple of labels from $N_0$ independent blocks, the squared overlap of the ideal and compiled product states is at least $\cos^{2N_0B}(\epsilon_B/2)$. Their half trace distance is bounded by $d=\sqrt{N_0B}\epsilon_B/2$, using $1-(1-u)^m\le mu$ and $\sin(\epsilon_B/2)\le\epsilon_B/2$. Convexity gives the same bound for the two mixtures under each hypothesis. Within either experiment pair the alternative density operator is bounded by $2^{N_0}$ times the null density operator, since the fair reflection coins keep all original preparations with probability $2^{-N_0}$. In the destination experiment, if a transferred effect has size $s>\alpha$, scale it by $\alpha/s$. Its power $p$ drops by $p(s-\alpha)/s\le 2^{N_0}d$, since $p\le 2^{N_0}s$ and $s-\alpha\le d$. Transfer itself changes power by at most $d$, so applying both directions gives uniform convergence of the power curves at rate $O(B^{-\sigma})$ for fixed $N_0$. The angle between the two compiled directions of a reciprocal pair differs from the ideal angle by at most $2\epsilon_B=o(B^{-1/2})$, which preserves its intermediate tensor-overlap limit. [Local reciprocal collision limit](#ou-hopf-zeta-local-collision)

The logarithmic bound here counts firings for a supplied word. For a pair with limiting overlap amplitude $c\in(0,1)$, the relation $\cos^B(d_B/2)\to c$ forces its one-copy angular separation $d_B$ to tend to zero, and the quadratic expansion of $\log\cos(d_B/2)$ gives $Bd_B^2\to-8\log c$. For positive words of length at most $L$ from this alphabet, the two directions have coordinates in $M^{-2L}\mathbb Z$ since the Hopf formula is quadratic. Distinct directions are therefore separated by at least $M^{-2L}$ in chord distance. This gives $L\ge(\log B)/(4\log M)-O(1)$ for the maximum of the two word lengths. Thus the order of the firing bound is sharp for this preparation interface at a nontrivial collision.

#### The cost of requiring the exact Bloch meridian

Place the collision directions in the $i,k$ meridian of the Bloch sphere and start at spinor $1$. If both prepared outputs of a reciprocal pair must lie exactly on that meridian, a nontrivial limiting $B$-copy overlap requires word length at least $c_0 B^{\eta}$ for some $\eta>0$, even in the full extended alphabet. Here length counts normalized gate letters and each preparation uses one repeated pure direction.

Indeed, every length-$L$ normalized word in the extended alphabet has coordinates in $\mathbb Z[1/2,1/5]$ with five-exponents $O(L)$. The quadratic Hopf map preserves this ring and multiplies the denominator exponent bound by at most two. On the meridian a unit output is represented by the complex number $z=x+\mathrm i y$, where $x,y$ are the $i,k$ coordinates. Its primitive common denominator is odd. Otherwise reducing the equation $u^2+v^2=d^2$ modulo four would make both numerator coordinates even, contradicting primitivity. Thus $d=5^e$ with $e=O(L)$. Unique factorization in the Gaussian integers and $5=(2+\mathrm i)(2-\mathrm i)$ give
$$
  z=\xi\gamma^n,\qquad
  \gamma=\frac{2+\mathrm i}{2-\mathrm i}=\frac{3+4\mathrm i}{5},\qquad
  \xi\in\{1,-1,\mathrm i,-\mathrm i\},\qquad |n|\le e.
$$
In detail, a numerator of norm $5^{2e}$ has prime exponents $r,2e-r$ above five. Dividing by $5^e$ gives $n=r-e$. This argument uses the output coordinates, so it also covers words whose intermediate Hopf directions leave the meridian.

For the ratio of two such outputs of depth at most $L$, the corresponding exponent satisfies $|n|=O(L)$. If $n=0$, distinct outputs have chordal distance at least $\sqrt2$. Otherwise $\gamma^{4n}\ne1$ since $\gamma$ has nonintegral rational trace. Write $\gamma=e^{\mathrm i\theta}$, take $m$ to be a nearest integer to $4n\theta/(2\pi)$, and apply the Baker–Wüstholz lower bound to the nonzero form $4n\log\gamma-2m\log(-1)$ with these imaginary logarithms. Since $|m|=O(|n|)$, its absolute value is at least $c_1(1+|n|)^{-A}$ for constants $c_1>0$ and $A\ge1$. This imaginary form lies between $-\mathrm i\pi$ and $\mathrm i\pi$, and its exponential is $\gamma^{4n}$. Consequently $|\gamma^{4n}-1|\ge c_2(1+|n|)^{-A}$. The unit circle inequality $|z^4-1|\le4|z-1|$ removes the fourth-root factor. Distinct exact-meridian directions therefore have chordal separation at least $c_3(1+L)^{-A}$. Combining this with $d_B=\Theta(B^{-1/2})$ gives the stated lower bound with $\eta=1/(2A)$. [Baker and Wüstholz, *Logarithmic forms and group varieties*](https://doi.org/10.1515/crll.1993.442.19)

Exact-meridian approximation is possible with a polynomial length bound. The pure left factor $g_j^2$ belongs to the extended alphabet at bounded cost. Its powers from seed $1$ produce meridian phases $\gamma^{-4n}$, because conjugation doubles the angle of the spinor. Let $q_\ell$ be the continued-fraction denominators of $\alpha=4\theta/(2\pi)$. The same separation inequality gives $q_{\ell+1}\le C q_\ell^A$, using $\|q_\ell\alpha\|<1/q_{\ell+1}$. The first $q_\ell$ multiples of $\alpha$ pass within $1/q_{\ell+1}$ of the corresponding evenly spaced grid for its convergent, so they have covering radius $O(1/q_\ell)$. Take the first denominator exceeding a sufficiently large constant times $1/\epsilon$. Its predecessor is below that threshold, so $q_\ell=O(\epsilon^{-A})$. Thus all directions on the meridian admit exact-meridian approximants at angular error $\epsilon$ with word length $O(\epsilon^{-A})$. Applying the same trace-distance transfer with $\epsilon=\epsilon_B$ gives exact-meridian realization of the collision limit at polynomial depth. [Continued-fraction covering on a fixed axial circle](appendix-a-endpoint-axis-and-trace-noise.md#ou-body-fixed-axis-minimal-depth)

#### A finite preparation set cannot reproduce the full power curve {#ou-hopf-zeta-native-randomization-obstruction}

Consider the one-block limit for an isolated equal-multiplicity reciprocal pair. Use $p=(1+m)/2$, $r=1-p$, and the limiting amplitude $c=\exp[-(1-m^2)\tau^2/8]$, with $0<|\tau|<\infty$ and $m\in(0,1)$. Write $R_*(\alpha)$ for the limiting size-$\alpha$ power. Fix a seed and use only the original 64 Hurwitz letters. Even if the program draws a random word by arbitrary $B$-dependent probabilities, and even if each of the two hypotheses can choose its own word distribution, its power curve $R_B$ satisfies
$$
 \liminf_{B\to\infty}\ \sup_{\alpha\in[0,1]}|R_B(\alpha)-R_*(\alpha)|
 \ \ge\ \frac{c^2(1-c^2)p^2r^2}{2(M+1)^2},
$$
where $M$ is the number of distinct Hopf directions reachable from the seed. The preparation draws one direction per block and supplies $B$ identical pure copies conditional on the draw. For seed $1$, the reachable quaternions lie in the signed Hurwitz unit group. Its conjugation action sends $i$ to exactly the six signed coordinate axes, so $M=6$ when the full native word set is available. [Native bilateral factors](appendix-a-arc-body-transport.md#ou-body-single-dense-bilateral-gate)

For hypotheses with states $(\rho_0,\rho_1)$, use the supporting function $h(\lambda)=\operatorname{tr}(\rho_1-\lambda\rho_0)_+$ for $\lambda\ge0$. Maximizing over effects gives $h(\lambda)=\sup_{\alpha\in[0,1]}(R(\alpha)-\lambda\alpha)$: the size of any effect furnishes an admissible $\alpha$, and an effect attaining $R(\alpha)$ has size at most $\alpha$. Hence power curves within uniform error $\delta$ have supporting functions within $\delta$.

For the finite preparation set, let $\mu_i(B)$ and $\nu_i(B)$ be the probabilities of direction $i$ under the two hypotheses. The Gram matrix of the $M$ block vectors converges to the identity at an exponential rate. Indeed, an off-diagonal entry has absolute value at most $a^B$ with a fixed $a<1$, since the directions are distinct. Using the columns of the positive Gram square root to represent the states, their distance to the individual coordinate vectors is $O(a^B)$ in norm. This follows from $\|\sqrt G-I\|=\|(G-I)(\sqrt G+I)^{-1}\|\le\|G-I\|$. The two mixtures therefore differ from the diagonal matrices of $\mu_i(B)$ and $\nu_i(B)$ by $O(a^B)$ in trace norm, uniformly in the weights. By the variational formula over effects, on $[1/2,3/2]$ each resulting supporting function differs by $O(a^B)$ from
$$
 h_B^{\rm cl}(\lambda)=\sum_{i=1}^{M}\big(\nu_i(B)-\lambda\mu_i(B)\big)_+.
$$
This function has at most $M$ breakpoints.

For the reciprocal experiment, identify its two summands so the null in each is $(pA+rD)/2$ and the alternatives are $pA$ and $rD$, with pure $A,D$ of vector overlap $c$. On $0<\lambda<2$, each block of $\rho_1-\lambda\rho_0$ is of the form $uA-vD$ or $uD-vA$, with $u,v>0$. Its only positive eigenvalue is
$$
 \frac{u-v+\sqrt{u^2+v^2+2(1-2c^2)uv}}2 .
$$
This follows from trace $u-v$ and determinant $-uv(1-c^2)$. The two coefficient pairs are $(p(1-\lambda/2),r\lambda/2)$ and $(r(1-\lambda/2),p\lambda/2)$. Write the square root as $f=\sqrt{x^{\mathsf T}Gx}$ with $x=(u,v)$ and $G$ having diagonal entries one and off-diagonal entry $1-2c^2$. This matrix is positive definite with determinant $4c^2(1-c^2)$. For affine $x$, twice differentiating gives
$$
 f''=\frac{(x^{\mathsf T}Gx)(x'^{\mathsf T}Gx')-(x^{\mathsf T}Gx')^2}{f^3}
      =\frac{\det(G)\det(x,x')^2}{f^3}.
$$
In either block $\det(x,x')=pr/2$. The two roots $f_+,f_-$ have $f_++f_-\le1$ because each $f\le u+v$ and the four coefficients sum to one. Convexity of $s^{-3}$ gives $f_+^{-3}+f_-^{-3}\ge16$. Thus the sum $h_*$ of the two positive eigenvalues has $h_*''\ge8c^2(1-c^2)p^2r^2$. The finite breakpoints partition $[1/2,3/2]$ into at most $M+1$ intervals. One interval has length $s\ge1/(M+1)$ and $h_B^{\rm cl}$ is affine there. For a twice differentiable function with second derivative bounded below by $\kappa$, the mean of its values at the endpoints exceeds its midpoint value by at least $\kappa s^2/8$, by subtracting $\kappa\lambda^2/2$ and applying convexity. A uniform affine approximation on the interval therefore errs by at least $\kappa s^2/16$. Apply this to $h_*$, subtract the $O(a^B)$ Gram error, and use the inequality between the errors of power curves and supporting functions. This proves the bound. [The two-zero limiting experiment](#ou-hopf-zeta-local-collision)

The $M^{-2}$ order is attained if classical outcomes and both hypothesis laws are freely chosen. In the block formula each coefficient pair is nonzero on the closed interval $[0,2]$, so its radicand has a positive minimum there. The formula gives a finite upper bound on $h_*''$ up to each endpoint from inside the interval. Interpolating $h_*$ on a uniform grid of $J$ intervals in $[0,2]$ therefore gives a continuous piecewise-affine function $h_J$ with uniform error $O(J^{-2})$, by the usual interpolation remainder for a bounded second derivative. The interpolant is convex and nonincreasing, satisfies $h_J(0)=1$ and $h_J(2)=0$, and extends by zero for $\lambda\ge2$.

At the positive knots $\lambda_i$, including $2$, let $\mu_i$ be the nonnegative slope jumps of $h_J$, and set $\nu_i=\lambda_i\mu_i$. The identity $h_J(\lambda)=\sum_i\mu_i(\lambda_i-\lambda)_+$ follows by matching slope jumps and the zero tail. Thus $\sum\nu_i=1$. The positive-knot $\mu_i$ sum to minus the first secant slope, which is at most one because every testing support function changes by at most $|\lambda-\lambda'|$, as $\operatorname{tr}(\rho_0 E)\le1$ for every effect $E$. Add the missing $\mu$-mass at likelihood ratio zero, with $\nu=0$. This yields a classical experiment on at most $J+1$ outcomes with support function $h_J$. Mixing effects gives concavity of the power curves, and enlarging the size cap gives monotonicity. Both this experiment and the two-zero limit satisfy the likelihood bound two, so scaling effects down bounds the slopes in $[0,2]$. Consequently $R(\alpha)=\inf_{0\le\lambda\le2}\{h(\lambda)+\lambda\alpha\}$, by a supporting line at $\alpha$ and the slope bounds at the endpoints. In particular, the uniform power-curve error is at most $\|h_J-h_*\|_\infty=O(J^{-2})$. Together with the curvature lower bound, this gives the order $\Theta(\delta^{-1/2})$ for the number of freely chosen classical outcomes required for uniform power error $\delta\downarrow0$.

For a finite band with additional labels, any one reciprocal pair with positive weights $w_1,w_2$ contributes the same two-summand support multiplied by $s=w_1+w_2$, with $p=w_1/s$, $r=w_2/s$. The other summands add convex functions, so the same separation proof gives the lower bound multiplied by $s$. Each singleton summand contributes an affine function on $[0,2]$, and every pair summand has bounded second derivative there from the interior. The interpolation upper bound therefore extends to the whole band.

### Reciprocal overlaps and consecutive zero gaps {#ou-hopf-zeta-reciprocal-spacings}

Keep the fixed band $J=[v_-,v_+]$ with $0<v_-<v_+<1$. Write $Y=T^2$ and $x=X/Y$. Put
$$
 D_T=\frac{T\log T}{2\pi},\qquad
 K=\left\{u>0:\left(\frac{1-u^2}{1+u^2}\right)^2\in J\right\},\qquad
 C_J=\int_K\frac{du}{1+u^2}.
$$
At $X=xY$, let $P_X(\gamma)$ be the normalized per-occurrence resolvent weight $1/(X+\gamma^2)$ of an in-band positive zero ordinate. Every sum over ordinates below counts multiplicity. Write $\theta_\gamma(X)=\arcsin m_\gamma(X)$, where $m_\gamma(X)=(X-\gamma^2)/(X+\gamma^2)$. For any $\lambda>0$ and integer sequence $B_T/D_T^2\to\lambda$, the sum of squared overlaps with the reflected $B_T$-copy states has the following limit after averaging over the actual draw and the scale.
$$
 \begin{aligned}
 &\frac1Y\int_Y^{2Y}\ \sum_{\gamma\ {\text{in band}}}P_X(\gamma)
 \sum_{\gamma'\ {\text{in band}}}
 \cos^{2B_T}\!\left(\frac{\theta_\gamma(X)+\theta_{\gamma'}(X)}2\right)\,dX\\
 &\hspace{1.6em}\longrightarrow
 \frac{\sqrt{\pi/\lambda}}{C_J}
 \left(\int_1^2\sqrt x\,dx\right)
 \left(\int_K u^{-2}\,du\right).
 \end{aligned}
$$
Here the mean over actual states uses the original draw weights. The inner sum counts each candidate reflected ordinate once per occurrence.

**Proof of the overlap limit.** Set $g=\gamma/T$, $h=\gamma'/T$, and $M(g,x)=(x-g^2)/(x+g^2)$. All eligible $g,h$ lie in the interior of a common compact subinterval $I$ of $(0,\infty)$ as $x$ runs through $[1,2]$. By Riemann–von Mangoldt, the empirical zero-occurrence measure
$\mu_T=D_T^{-1}\sum_{\gamma/T\in I}\delta_{\gamma/T}$ converges to Lebesgue measure on $I$. Its cumulative mass converges uniformly, because the limiting distribution function is continuous and the cumulative masses are monotone. In particular, the weighted band mass
$$
 C_T(x)=\int_{\sqrt{x}K}\frac{d\mu_T(g)}{x+g^2}
$$
converges uniformly to $C_J/\sqrt x$. Indeed, $\sqrt{x}K$ consists of two intervals with endpoints in $I$, and endpoint discrepancies are controlled by the uniform cumulative bound. Integration by parts controls the weighted difference by that bound times a uniform bound on the endpoint weights and the total variation of $g\mapsto(x+g^2)^{-1}$. Thus $P_X(\gamma)=[D_TC_T(x)(x+g^2)]^{-1}$.

For fixed $g,h>0$, put $G_{g,h}(x)=\arcsin M(g,x)+\arcsin M(h,x)$. Each term is strictly increasing in $x$, with derivative bounded below on the common compact parameter range. The only root is $x_0=gh$. At that root the derivative is $2/((g+h)\sqrt{x_0})$, because $M(g,x_0)=(h-g)/(h+g)$ and both derivatives $\partial_xM(\cdot,x_0)$ equal $2/(g+h)^2$.

Write the left side of the theorem as $\int_{I^2}K_T(g,h)\,d\mu_T(g)d\mu_T(h)$, where
$$
 K_T(g,h)=D_T\int_1^2
 \frac{\mathbf1_{\{g,h\in\sqrt{x}K\}}}{C_T(x)(x+g^2)}
 \cos^{2B_T}\bigl(G_{g,h}(x)/2\bigr)\,dx.
$$
Change variables to $z=D_TG_{g,h}(x)$. The kernel $\cos^{2B_T}(z/(2D_T))$ tends to $e^{-\lambda z^2/4}$ for bounded $z$. On the common compact parameter range, $\left|G_{g,h}(x)/2\right|<\pi/2$ uniformly. The inequality $\cos t\le e^{-t^2/2}$ there gives an integrable uniform Gaussian bound in $z$ for large $T$. Uniform bounds on the inverse derivative and denominator give a uniform bound on $K_T$. When $1<x_0<2$ and $((h-g)/(h+g))^2$ is in the interior of $J$, its limit is
$$
 K_T(g,h)\longrightarrow
 \frac{2\sqrt{\pi/\lambda}}{(C_J/\sqrt{x_0})(x_0+g^2)\,G'_{g,h}(x_0)}.
$$
If the root lies strictly outside the scale window or strictly outside the band at the root, the limit is zero. On compact subsets away from the boundary curves the convergence is uniform. This follows by truncating the Gaussian tails uniformly and observing that bounded $z$ keeps $x$ within $O(D_T^{-1})$ of the root whenever that part of the integral is present. The scale and band boundary curves have planar Lebesgue measure zero. The product measures $\mu_T\otimes\mu_T$ converge weakly to planar Lebesgue measure on $I^2$, so closed shrinking neighborhoods of the curves have arbitrarily small limiting upper mass. The uniform kernel bound and uniform convergence off these neighborhoods justify integrating the limit.

Finally, use $g=\sqrt{x}u$, $h=\sqrt{x}/u$ on the root set. Its Jacobian is $1/u$, and the two band conditions become $u\in K$ and $u^{-1}\in K$, which are equivalent. The factor $1/[(C_J/\sqrt{x})(x+g^2)G'_{g,h}(x)]$ becomes $\sqrt{x}/(2C_Ju)$. The displayed constant follows after multiplying by the Gaussian integral and the Jacobian.

The same proof, with the indicator $\mathbf1_{\{|D_TG_{g,h}(x)|\le\eta\}}$ in place of the overlap, gives the weighted expected count of reflected candidates within angular tolerance $\eta/D_T$.
$$
 \frac{\eta}{C_J}
 \left(\int_1^2\sqrt x\,dx\right)\left(\int_Ku^{-2}\,du\right).
$$

A matched-pair count combines contributions from all candidates. The next formula resolves the probability of at least one such candidate using consecutive ordinate gaps.

**Probability of a reflected candidate.** Use the same empirical measure $\mu_T$, taking $I$ large enough that all possible in-band $\gamma/T$ lie in its interior. List its ordinate locations as $h_1\le\cdots\le h_M$, with repetitions. Set
$$
 \nu_T=\frac1{D_T}\sum_{j=1}^{M-1}\delta_{(h_j,D_T(h_{j+1}-h_j))}.
$$
Along any subsequence with $\nu_T\Rightarrow \nu$, the averaged probability tends to
$$
 \int_{I\times I\times[0,\infty)}
 \mathbf1_{\{1<gh<2,\ \sqrt{g/h}\in K^\circ\}}
 \frac{g\,\min\{s,\,\eta(g+h)\sqrt{gh}/g\}}
 {(C_J/\sqrt{gh})(gh+g^2)}\; dg\,d\nu(h,s).
$$
Subsequential gap measures exist by the uniform bounds on total mass and first moment, and each has Lebesgue $h$-marginal on $I$. If the gap limit is homogeneous, $\nu(dh,ds)=dh\,\mathcal G(ds)$, then the formula reduces to
$$
 \frac1{C_J}\int_1^2\int_K
 \frac{\mathbb E_{s\sim\mathcal G}\min\{s,\eta\sqrt{x}(1+u^{-2})\}}
 {1+u^2}\,du\,dx.
$$

**Proof of the gap formula.** In the averaged experiment the measure for the actual ordinate and scale is
$$
 \mathbf1_{\{g\in\sqrt{x}K,\ 1\le x\le2\}}
 \frac{d\mu_T(g)\,dx}{C_T(x)(x+g^2)}.
$$
Replace $C_T(x)$ by $C_J/\sqrt x$ at a uniform $o(1)$ cost. Fix $g$ and use $y=x/g$. At $y=h_j$ the actual and reflected angles coincide. The allowed interval $I_g$ of $y$'s then has $1\le gy\le2$ and $\sqrt{g/y}\in K$. Its endpoints consist of the scale endpoints and finitely many band endpoints, with their number bounded independently of $g$. Integrating within $\delta$ of these endpoints costs $O(\delta)$ uniformly in $g$. Away from them, all candidates $\eta/D_T$-close in angle are automatically in the reflected band when $T$ is large. This follows because their scaled ordinate is $O(D_T^{-1})$ from $y$ and $K$ is invariant under inversion.

For a candidate $h_j$, hold $h_j$ fixed while $x=g y$ varies. If $G_{g,h_j}(x)$ is the signed angular mismatch, its $y$-derivative at $y=h_j$ is
$$
 g G'_{g,h_j}(g h_j)=\frac{2g}{(g+h_j)\sqrt{g h_j}}.
$$
In fact, $\arcsin((x-g^2)/(x+g^2))=\pi/2-2\arctan(g/\sqrt x)$. The tangent addition formula gives
$$
 \tan\!\left(G_{g,h}(x)/2\right)=\frac{x-gh}{(g+h)\sqrt x},
 \qquad
 \cos^{2B}\!\left(G_{g,h}(x)/2\right)=
 \left(1+\frac{(x-gh)^2}{(g+h)^2x}\right)^{-B}.
$$
In the first identity, set $x=(gh)\exp(e)$ to see that angular tolerance $d\in(0,\pi)$ gives the exact bound
$\lvert e\rvert\le 2\operatorname{arsinh}((g+h)\tan(d/2)/(2\sqrt{gh}))$.
The mismatch derivative has a uniform positive lower bound near the roots, and the second derivatives are uniformly bounded. At tolerance $d=\eta/D_T$ the interval in $y$ thus has endpoints
$$
 h_j\pm D_T^{-1}r(g,h_j)+O(D_T^{-2}),\qquad
 r(g,h)=\frac{\eta(g+h)\sqrt{gh}}{2g}.
$$
Replacing each of $O(D_T)$ intervals by its symmetric approximation changes total covered length by $O(D_T^{-1})$. Since $r(g,\cdot)$ is uniformly Lipschitz, the left endpoints and the right endpoints of the approximating intervals are each ordered by their centers for all large $T$. In the gap $[h_j,h_{j+1}]$, coverage is therefore exactly
$$
 \frac{\min\{D_T(h_{j+1}-h_j),\,r(g,h_j)+r(g,h_{j+1})\}}{D_T}.
$$
This expression includes repeated ordinates through zero gaps. Replacing the second radius with $r(g,h_j)$ costs $O(D_T^{-1}\sum_j(h_{j+1}-h_j))=O(D_T^{-1})$, uniformly in $g$.

The maximum gap between successive scaled ordinates in $I$, including the gaps to the two endpoints of $I$, tends to zero by the uniform cumulative limit. In each covered gap, replace the weight $g/[(C_J/\sqrt{gy})(gy+g^2)]$ by its value at $h_j$. Uniform continuity bounds the resulting error by a quantity tending to zero times the total length of $I$. Discard any gap crossing an endpoint of $I_g$. Its length is bounded by the maximum gap, and there are uniformly finitely many such gaps for each $g$. Letting $\delta\downarrow0$ now gives the claimed integral with $d\mu_T(g)d\nu_T(h,s)$ in place of $dg\,d\nu(h,s)$, up to $o(1)$.

Riemann–von Mangoldt bounds the total mass of $\nu_T$ by $M/D_T=O(1)$. Its first moment in $s$ is $\sum_j(h_{j+1}-h_j)\le|I|$. Since $I$ is compact, the bound $\nu_T(s>L)\le |I|/L$ gives tightness. Its $h$-marginal equals $\mu_T-D_T^{-1}\delta_{h_M}$, so the limiting marginal is Lebesgue measure on $I$. Along the subsequence the product measures converge to $dg\,d\nu(h,s)$. The clipped integrand is bounded, and its only discontinuities lie above the scale and band boundary curves in $(g,h)$. Those curves have zero planar Lebesgue measure, which is the $(g,h)$-marginal of the product limit. This justifies the convergence of the integrals. Finally, when the gap limit is homogeneous, substitute $g=\sqrt{x}\,u$, $h=\sqrt{x}/u$. The Jacobian is $1/u$, which cancels the factor $u$ from the weight, and $2r(g,h)=\eta\sqrt{x}(1+u^{-2})$.

### Recovering consecutive zero-gap laws from contact probabilities {#ou-hopf-zeta-gap-law-inversion}

**One scale window.** Assume a homogeneous subsequential gap limit $\nu(dh,ds)=dh\,\mathcal G(ds)$ on a common $I$ containing all the scaled ordinates used by the bands below. Put $f(t)=\mathbb E_{s\sim\mathcal G}\min(s,t)$. For each fixed $J$, the contact curve is nondecreasing and concave in $\eta$. Its right derivative at zero is
$$
 (1-\mathcal G(\{0\}))
 \frac{\left(\int_1^2\sqrt x\,dx\right)\left(\int_Ku^{-2}\,du\right)}{C_J}.
$$
Indeed, $f(t)/t\to\mathcal G((0,\infty))$ by bounded convergence. The limiting atom at zero records both repetitions and positive gaps whose normalized lengths tend to zero.

Let $J_\epsilon=[\epsilon,2\epsilon]$ for $0<\epsilon\le\epsilon_0<1/2$, with $\epsilon_0$ small enough that the scaled ordinates for these bands lie in the interior of $I$. First take the large-$T$ subsequential limit for each fixed band, then let $\epsilon\downarrow0$. Every $u$ in the associated $K$ tends uniformly to one. The measure $C_{J_\epsilon}^{-1}\mathbf1_K(1+u^2)^{-1}du$ is a probability, and $f$ is $1$-Lipschitz. The resulting contact curve is
$$
 L(\eta)=\int_1^2 f(2\eta\sqrt x)\,dx.
$$
It determines the entire gap law. Define $H(t)=t^2L(t/2)/2$ for $t>0$. Substitution $v=t\sqrt x$ gives $H(t)=\int_t^{\sqrt2t}v f(v)\,dv$. Continuity of $f$ gives $H'(t)/t=2f(\sqrt2t)-f(t)$. Iterating this identity toward zero yields
$$
 f(t)=\sum_{j=1}^{\infty}2^{-j}\frac{H'(t/2^{j/2})}{t/2^{j/2}}.
$$
The remainder after $n$ terms has absolute value $2^{-n}f(t/2^{n/2})\le t\,2^{-3n/2}$. The right derivative $f'_+(t)=\mathcal G((t,\infty))$ follows by bounded convergence of the difference quotients of $\min(s,t)$, so the formula recovers the distribution including its atom at zero.

**Sharp stability under contact error.** For a homogeneous probability law $\mathcal G$ on $[0,\infty)$, write $f(t)=\int\min(s,t)\,d\mathcal G(s)$ and $L(\eta)=\int_1^2 f(2\eta\sqrt x)\,dx$. For any two such laws, any $T_0>0$ and any $\delta\ge0$, the implication
$$
 \sup_{0\le\eta\le T_0/2}|L_1(\eta)-L_2(\eta)|\le\delta
 \quad\Longrightarrow\quad
 |f_1(t)-f_2(t)|\le C\sqrt{\delta t}\quad(0\le t\le T_0)
$$
holds with an absolute constant $C$. The exponent $1/2$ is optimal even among unit-mean laws, on any fixed positive interval $[0,T_0]$. The estimate concerns the clipped-mean function, whose right derivative is the gap tail. At atoms, a small error in contact data allows order-one error in the pointwise tail.

Let $g=f_1-f_2$, $D(t)=L_1(t/2)-L_2(t/2)$, and $H(t)=t^2D(t)/2$. On $t>0$,
$$
 H(t)=\int_t^{\sqrt2 t}v g(v)\,dv,\qquad
 H'(t)=t\bigl[2g(\sqrt2t)-g(t)\bigr].
$$
For $0\le x\le y$, each $f_i(y)-f_i(x)$ belongs to $[0,y-x]$. Thus $g$ is $1$-Lipschitz and $|g(t)|\le t$. Write $A(t)=H'(t)/t$. Both $\operatorname{Lip}(A)$ and $|A(t)|/t$ are at most $2\sqrt2+1$. For $0<h\le t/4$ and $0\le z\le h$, expand $(t+z)A(t+z)-tA(t)$ as $t[A(t+z)-A(t)]+zA(t+z)$. This bounds $|H'(t+z)-H'(t)|$ by $C_1 t z$. For $t\le T_0/\sqrt2$, we also have $t+h<T_0$. Consequently
$$
 |A(t)|\le
 \frac{|H(t+h)-H(t)|}{th}+C_2 h
 \le C_3\bigl(\delta t/h+h\bigr).
$$
If $t\ge16\delta>0$, take $h=\sqrt{\delta t}$. If $t<16\delta$, use $|A(t)|\le(2\sqrt2+1)t$. If $\delta=0$, $H$ and its derivative vanish on $(0,T_0)$. In every case $|A(t)|\le C_4\sqrt{\delta t}$ for $0<t\le T_0/\sqrt2$. Rearranging $2g(t)=A(t/\sqrt2)+g(t/\sqrt2)$ and iterating gives
$$
 g(t)=\sum_{j\ge1}2^{-j}A(t/2^{j/2}) \qquad(0<t\le T_0).
$$
The remainder after $n$ terms has magnitude at most $t2^{-3n/2}$. The resulting geometric sum proves the estimate, and $g(0)=0$.

For optimality, fix $x\in(0,\min\{T_0,1\})$ and take $0<\epsilon<x/2$ with $x+\epsilon<T_0$. Use $\mathcal G_1=\frac12\delta_x+\frac12\delta_{2-x}$ and $\mathcal G_2=\frac14\delta_{x-\epsilon}+\frac14\delta_{x+\epsilon}+\frac12\delta_{2-x}$. Both have mean one. Their clipped means differ by a nonnegative triangle supported on $[x-\epsilon,x+\epsilon]$ with peak $\epsilon/4$. If the integration interval $[t,\sqrt2t]$ meets that support, $t\ge(x-\epsilon)/\sqrt2$, while $\int_{t}^{\sqrt2t}v g(v)\,dv\le (x+\epsilon)\epsilon^2/4$ by the area of the triangle. Hence $\|D\|_\infty\le C_5\epsilon^2/x$, and $g(x)=\epsilon/4$ excludes any Hölder exponent above $1/2$. For the pointwise tail, use instead the unit-mean laws $(\delta_{x+\epsilon}+\delta_{2-x-\epsilon})/2$ and $(\delta_{x-\epsilon}+\delta_{2-x+\epsilon})/2$ with $x+\epsilon<1$. Their tails at $x$ differ by $1/2$, yet their clipped-mean functions, and hence their contact data, differ uniformly by $O(\epsilon)$.

**Sharp stability of integrated gap tails.** Under the same contact error assumption, the difference of the gap tails satisfies
$$
 \int_0^{T_0}\left|\mathcal G_1((t,\infty))-\mathcal G_2((t,\infty))\right|\,dt
 \le C T_0^{2/3}\delta^{1/3}.
$$
In particular, this bounds the Wasserstein-1 distance when both laws are supported on $[0,T_0]$. Indeed, the absolute tail difference at each level is at most the probability that a coupling straddles that level. The monotone quantile coupling attains equality simultaneously at all levels, and integration gives the Wasserstein-1 identity. The exponent $1/3$ is optimal even for unit-mean laws supported on $[0,2]$, with uniform error control of the contact curve on the whole positive axis.

To prove the upper bound, retain $H,t,A,g$ from the preceding argument, so $H'=tA$. The derivative $g'$ is the difference of the two tails almost everywhere. It has sup norm at most one and total variation at most two. By $A(t)=2g(\sqrt2t)-g(t)$, the derivative $A'$ has bounded sup norm and total variation on the positive axis with absolute bounds. The function $H''=A+tA'$ thus has total variation $O(r)$ on $[3r/4,9r/4]$ for every $r>0$. The first term has that variation bound by Lipschitz continuity, and the product bound for total variation gives it for $tA'$.

Set $U=T_0/\sqrt2$ and consider an interval $[r,2r]\subset(0,U]$. For $h\le r/4$, the centered second difference of $H$, divided by $h^2$, is the average of $H''(t+s)$ against the triangle kernel $(h-|s|)/h^2$ on $[-h,h]$. This follows by integrating $H''$ twice. For a function with total variation $V$ on the enlarged interval, the $L^1([r,2r])$ distance of its translate by $s$ is at most $V|s|$, by integrating the variation measure over the intervals between $t$ and $t+s$. Therefore the second difference approximates $H''$ in $L^1([r,2r])$ with error $O(rh)$. Since $2r+h\le9U/8<T_0$, the data bound $|H(t)|\le\delta t^2/2$ bounds the second difference itself in $L^1$ by $O(\delta r^3/h^2)$. Using $A'=H''/t-A/t$ and $|A(t)|\le C\sqrt{\delta t}$ gives
$$
 \int_r^{2r}|A'(t)|\,dt\le C\bigl(\delta r^2/h^2+h+\sqrt{\delta r}\bigr).
$$
For $0<\delta\le r/64$, take $h=(\delta r^2)^{1/3}$, yielding an upper bound $C\delta^{1/3}r^{2/3}$. If $\delta>r/64$, the boundedness of $A'$ gives the same bound from $O(r)$. The zero-error case follows from exact inversion. Summing over the dyadic intervals that partition $(0,U]$ gives $\|A'\|_{L^1(0,U)}\le C\delta^{1/3}T_0^{2/3}$. Differentiating the exact identity $g(t)=[A(t/\sqrt2)+g(t/\sqrt2)]/2$ almost everywhere and changing variables in each integral gives
$$
 \|g'\|_{L^1(0,T_0)}
 \le\frac12\|A'\|_{L^1(0,U)}+\frac12\|g'\|_{L^1(0,U)}
 \le\|A'\|_{L^1(0,U)}.
$$
The last inequality follows by moving the upper bound $\frac12\|g'\|_{L^1(0,T_0)}$ to the left. This proves the result.

For optimality, fix a smooth cutoff $\chi$ supported in $(1/4,3/4)$ and equal to one on $[3/8,5/8]$. For positive integers $n$, put $g_n(t)=a n^{-2}\chi(t)\sin(nt)$ with $a>0$ fixed and small. The signed density $\sigma_n=-g_n''(t)\,dt$ has total mass and first moment zero by integration by parts, and has uniformly bounded total variation proportional to $a$. Its positive and negative parts have the same mass $b_n\le1/2$ and the same first moment $m_n$. Add the same atom of mass $1-b_n$ at $(1-m_n)/(1-b_n)$ to each part. The two resulting unit-mean probabilities are supported on $[0,2]$, since $0\le m_n\le(3/4)b_n$. Their clipped means differ by $g_n$, as both second derivatives agree with $g_n''$ in the difference and both the difference and its derivative vanish near zero. On $[3/8,5/8]$ the derivative of $g_n$ equals $a n^{-1}\cos(nt)$. Its integral in absolute value on this interval is bounded below by $c/n$ for all large $n$, by counting complete periods. On the other hand,
$$
 \left|\int_t^{\sqrt2t} v g_n(v)\,dv\right|=O(n^{-3})
$$
uniformly in $t>0$, by one integration by parts of $v\chi(v)\sin(nv)$. When the integral can be nonzero, $t\ge1/(4\sqrt2)$, so dividing by $t^2/2$ gives uniform contact error $O(n^{-3})$. This rules out an exponent above $1/3$ for integrated tails and Wasserstein-1.

**Localized scale windows.** Allow the average over $X$ to run through $[aY,bY]$, where $0<a<b$ and $[\sqrt a,\sqrt b]$ lies in the interior of $I$. Use the same density scale $D_T$ and tolerance $\eta/D_T$. For sufficiently narrow $J_\epsilon=[\epsilon,2\epsilon]$ the band ranges lie inside $I$. The gap proof applies with $a<gh<b$ in place of $1<gh<2$ and with the normalization factor $1/(b-a)$.

Disintegrate the gap limit as $\nu(dh,ds)=dh\,\mathcal G_h(ds)$, and write $f_h(t)=\mathbb E_{s\sim\mathcal G_h}\min(s,t)$. In the gap formula substitute $g=u^2h$ with $h$ held fixed. This gives the contact probability
$$
 \frac{1}{(b-a)C_J}\int_K\frac{du}{1+u^2}\int_I
 \mathbf1_{\{a<u^2h^2<b\}}
 2u^2h\, f_h\!\bigl(\eta u h(1+u^{-2})\bigr)\,dh.
$$
Indeed, $dg=2uh\,du$ and the weight $g/[(C_J/\sqrt{gh})(gh+g^2)]$ becomes $u/[C_J(1+u^2)]$. For each fixed $\eta$, as $u\to1$ the integrand inside the $h$-integral converges almost everywhere by the $1$-Lipschitz bound on each $f_h$, and it is uniformly bounded on compact $I$. Taking the large-$T$ subsequential limit first and then $\epsilon\downarrow0$ therefore yields
$$
 L_{a,b}(\eta)=\frac1{b-a}\int_a^b f_{\sqrt x}(2\eta\sqrt x)\,dx.
$$
The data $L_{a,b}(\eta)$ for intervals within the squared interior of $I$ determine $\mathcal G_h$ for almost every $h$. For each positive rational $\eta$, the interval integrals determine $x\mapsto f_{\sqrt x}(2\eta\sqrt x)$ almost everywhere by Lebesgue differentiation. A countable intersection of these full-measure sets supplies the values for every positive rational $\eta$ at almost every height. Continuity of $f_h$ determines the values for every $t>0$, and $f'_{h,+}(t)=\mathcal G_h((t,\infty))$ recovers the tail. The limit as $t\downarrow0$ of the tail recovers the atom at zero.

## Joint gap recovery at a fixed positive band {#ou-zeta-fixed-band-gap-law}

Fix a closed interval $J\subset(0,1)$ of positive length. Use $K,C_J$ from the reciprocal contact formula. Under $z=\log v$ the probability measure $C_J^{-1}\mathbf1_K(v)\,dv/(1+v^2)$ becomes $dm(z)=(2C_J\cosh z)^{-1}\mathbf1_{\log K}(z)\,dz$. Compare two measurable families of gap laws that coincide off a compact height interval $I_0=[h_0,h_1]\subset(0,\infty)$. The observed scale interval $[A,B]$ contains $\{v^2h^2:v\in K,\ h\in I_0\}$ in its interior and lies in the range where the fixed-band formula applies. Write $L_{J;A,x}(t)$ for the fixed-band contact probability on the scale window $[A,x]$. The cumulative readings are $P_J(x,t)=(x-A)L_{J;A,x}(t)$ for $A\le x\le B$ and $t>0$.

**Exact recovery.** Equality of the two cumulative functions implies equality of the gap laws almost everywhere in height, for arbitrary nonnegative gaps.

Write $\mathcal H_h$ for the law of $s/(2h)$ and put
$$
 f_H(t)=\int\min(u,t)\,d\bigl(\mathcal H^{(1)}_{e^H}-\mathcal H^{(2)}_{e^H}\bigr)(u).
$$

In the fixed-band formula substitute $y=v^2 h^2$ at each $v\in K$, where $y$ is scale. The factor $2v^2h\,dh$ becomes $dy$, and the clipping argument becomes $t\sqrt y(1+v^{-2})$. At $y=e^{2H}$ and $v=e^z$ the height is $e^{H-z}$. Dividing the clipping argument by $2e^{H-z}$ gives $t\cosh z$. The resulting difference of the derivatives of the two prefixes at $x=e^{2H}$, divided by $2e^H$, is
$$
 D(H,t)=\int e^{-z} f_{H-z}(t\cosh z)\,dm(z).
$$
For each positive rational $t$, absolute continuity gives $D(H,t)=0$ for almost every $H$ in the observed interval. The right side vanishes outside the interval by the compact support in $H$ and the scale coverage assumption. The intersection of the full-measure height sets, and continuity of $D(H,\cdot)$, give $D(H,t)=0$ for every $t>0$ at almost every $H$.

Let $\sigma_H$ be the difference of the two normalized gap laws restricted to $u>0$ and pushed forward by $\log u$. Then $\sigma(dH,d\tau)=dH\,\sigma_H(d\tau)$ is finite because $\|\sigma_H\|_{\rm TV}\le2$ and the height support is compact. The right derivative of $D(H,t)$ is
$$
 \int e^{-z}\cosh z\,\sigma_{H-z}\big((\log t+\log\cosh z,\infty)\big)\,dm(z).
$$
In fact, the right derivative of $\min(u,t)$ is $\mathbf1_{\{u>t\}}$ and the difference quotients are bounded by one, so dominated convergence applies twice. This derivative is the tail at $\log t$ of the conditional signed measure at $H$ of
$$
 \int e^{-z}\cosh z\,(S_z)_*\sigma\,dm(z),
 \qquad S_z(H,\tau)=(H+z,\tau-\log\cosh z).
$$
The tails vanish at every threshold for almost every $H$, so this finite measure is zero. With Fourier convention $e^{-i(\xi H+\eta\tau)}$, its multiplier is $\int e^{-z}\cosh z\,e^{-i\xi z+i\eta\log\cosh z}\,dm(z)$. This is real analytic because the shifts are bounded and is positive at $(0,0)$. Its nonzero set is dense. The Fourier transform of $\sigma$ is continuous and vanishes on that set, hence everywhere. By Fourier uniqueness for finite measures, $\sigma=0$. This gives equality of the conditional positive-gap laws almost everywhere. The conditional masses are one, which also determines the atoms at zero.

**Instability from a fixed positive band.** Even on unit-mean conditional laws supported on $[0,2]$, uniform prefix error on the entire tolerance axis cannot control joint $W_1$ with an exponent above $1/4$. Take the joint height marginal to be uniform in $h^2$ on $I_0$ as in the narrow-band result, and the distance to be $|h-h'|+|s-s'|$.

Start with $s$ uniform on $[0,2]$ at every height, so $u=s/(2h)$ has conditional density $h\mathbf1_{[0,1/h]}$. Fix nonzero smooth cutoffs $\zeta$ and $\chi$ with supports inside $(\log h_0,\log h_1)$ and $(0,1/h_1)$ respectively. Set $v_n(u)=\chi(u)\cos(n\log u)$. Use opposite density perturbations $\pm c n^{-2}\zeta(H)\sin(nH)v_n''(u)$ with $c>0$ small. Their conditional masses and first moments are zero by integration by parts. They are uniformly bounded by $Cc$ because the gap cutoff is away from zero, so the baseline guarantees positivity. The identity $\int\min(u,t)v_n''(u)\,du=-v_n(t)$ gives $f_H(t)=-2c n^{-2}\zeta(H)\sin(nH)v_n(t)$.

Apply the derivative formula and integrate with $dx=2e^{2H}dH$. Expanding the sine and cosine expresses the prefix difference as a sum of fixed multiples of the real or imaginary parts of
$$
 n^{-2}\int_{\log K}\int_{\frac12\log A}^{\frac12\log x}
 b(H,z,t)e^{in[H-z\ \pm\ (\log t+\log\cosh z)]}\,dH\,dz ,
$$
where $b$ is a fixed smooth factor in $H,z$ times $\zeta(H-z)\chi(t\cosh z)$. The $H$ derivatives through order one and their first $z$ derivatives are uniformly bounded. The factor involving $t$ and its $z$ derivative vanish unless $t$ is in a fixed positive compact interval because $\log K$ is compact and $\chi$ is supported away from zero. Integrating by parts in $H$ gives $1/n$ in both boundary terms and the integral containing $\partial_H b$. In each of these terms integrate by parts in $z$ separately on the two component intervals of $\log K$. The $z$-phase derivative is $-1\pm\tanh z$, bounded away from zero on these intervals, and its first derivative is bounded. Every boundary and integral term is bounded by an additional $C_J/n$ uniformly in $x,t$. Thus the uniform prefix difference is $O_J(n^{-4})$.

The test $n^{-1}\zeta(\log h)\sin(n\log h)v_n(s/(2h))$ has a Lipschitz constant uniformly bounded in $n$ since its derivatives are supported in a compact set with $h,u>0$. Its signed integral in absolute value is
$$
 2c n^{-3}
 \left(\int_{\log h_0}^{\log h_1}\frac{2e^{2H}}{h_1^2-h_0^2}\zeta(H)^2\sin^2(nH)\,dH\right)
 \left(\int_0^\infty |v_n'(u)|^2\,du\right).
$$
The first integral tends to half its positive nonoscillatory counterpart. The second divided by $n^2$ tends to $\frac12\int_0^\infty\chi(u)^2/u^2\,du$ by expanding the derivative and using the variable $\log u$ in the oscillatory term. Therefore $W_1\ge c'/n$. The $O(n^{-4})$ data error excludes exponents above $1/4$. For any fixed finite collection of bands, the same perturbations satisfy the bound simultaneously, with the maximum of the finitely many constants, provided the scale interval covers each band.

## Finite-height transfer from reflection angles to joint gaps {#ou-zeta-finite-height-gap-transfer}

Joint gap sampling can target consecutive ordinates at finite height. Fix $0<a<b$ and compact ordinate intervals $I\subset\operatorname{int} I^+$ in $(0,\infty)$ with $[\sqrt a,\sqrt b]$ in the interior of $I$. For a sufficiently narrow fixed positive band $J=[\epsilon,2\epsilon]\subset(0,1/2)$, require both ordinate ranges used by the reflection formula for $x\in[a,b]$ to lie inside $I$. Write $\rho_T(h)=1+\log(h/(2\pi))/\log T$ and $D_T=T\log T/(2\pi)$. Partition $I$ into intervals with lengths comparable to $\ell=T^{-1/2}$. For each cell $A$ use all zeros with left endpoint $h_j=\gamma_j/T$ in $A$, with repetitions. Let $G_{T,h}$ for $h\in A$ be the equal-weight law of the associated consecutive gaps $D_T(h_{j+1}-h_j)$ divided by their sample mean in $A$. The next zero for the final cell can use $I^+$. For all sufficiently large $T$ these laws are well defined, have mean one, and have a uniformly bounded integrated second moment on $I$.

The model $\mu_T^*$ has uniform $x\in[a,b]$ and conditional gap law $G_{T,\sqrt{x}}$. Compare its ideal equilibrium observation $\nu_{\mu_T^*}$ to the original band experiment using $Y_T=2\sqrt{x}\rho_T(\sqrt{x})Z_T$, with $Z_T=D_T$ times the nearest reflected angular distance. For the bounded observation metric
$$
 d_*((x,y),(x',y'))=|x-x'|+\min\{1,|\log(1+y)-\log(1+y')|\},
$$
the exact finite-height readout has discrepancy at most $C_{a,b,I}(\sqrt\epsilon+(T\epsilon)^{-1/2})$, uniformly in the narrow band when $T\sqrt\epsilon$ is sufficiently large. A classical trial with a synthetic continuous ordinate and one exact reference query obeys the same bound. The target is directly defined at each $T$. [Finite-band sampling bound](appendix-g-paired-reciprocity-spectral-bands.md#ou-zeta-joint-gap-raw-qubit-error)

### Cell normalization

On $I^+$ the empirical zero-occurrence measure $\lambda_T=D_T^{-1}\sum_{\gamma/T\in I^+}\delta_{\gamma/T}$ differs cumulatively from $\rho_T(h)\,dh$ by $O_I(T^{-1})$, including either endpoint convention. This follows by differentiating the Riemann–von Mangoldt main count and using $O(\log T)$ for the counting remainder, including the values just before and after a jump. The same remainder bounds the largest scaled gap in $I$ by $O_I(T^{-1})$ by comparing counts across a sufficiently large constant unscaled interval.

Let $n_A$ be the occurrence count in a cell, and put $\overline\rho_A=|A|^{-1}\int_A\rho_T$. Then $n_A=D_T|A|\overline\rho_A+O_I(\log T)$. The sum of the consecutive scaled gap lengths with left endpoints in $A$ telescopes to $|A|+O_I(T^{-1})$ even when an endpoint is a repeated zero. Thus the sample mean $m_A$ of the normalized gaps equals $\overline\rho_A^{-1}(1+O_I((T\ell)^{-1}))$. In the cell, $m_A^{-1}/\rho_T(h)=1+O_I((T\ell)^{-1}+\ell/\log T)$. The moment bound for the actually listed gaps on $I^+$ controls $\int_I \int s^2\,dG_{T,h}(s)\,dh$ since $|A|/n_A\asymp D_T^{-1}$ and $m_A\asymp1$. That bound holds at finite $T$. [Finite-height moment bound](appendix-g-paired-reciprocity-spectral-bands.md#ou-zeta-gap-wasserstein-tails)

### Quantitative prefix comparison

Let $P_T(u,t)=(b-a)\Pr(x\le u,Z_T\le t)$ for $u\in[a,b]$. The weighted actual-band normalization is, uniformly in $x$,
$$
 C_T(x)=\frac{C_J}{\sqrt x}\rho_T(\sqrt x)+O_{I,J}(T^{-1}).
$$
Indeed replace $\lambda_T$ by $\rho_T(g)\,dg$ in the interval integral using its bounded cumulative error and the smooth resolvent weight. The main integral becomes $\int_K \rho_T(\sqrt x v)/(1+v^2)\,dv/\sqrt x$. The term $\log v$ integrates to zero because $K$ and $dv/(1+v^2)$ are invariant under inversion. Both normalizations are bounded below at fixed $J$.

Let $\nu_T=D_T^{-1}\sum_{h_j\in I}\delta_{(h_j,s_j)}$ with $s_j=D_T(h_{j+1}-h_j)$. With $C_{T,\rho}(x)=C_J\rho_T(\sqrt x)/\sqrt x$, repeat the gap-union argument for $a<x\le u$:
$$
 P_T(u,t)=\int\mathbf1_{\{a<gh\le u,\ \sqrt{g/h}\in K\}}
 \frac{g\,\min\{s,t(g+h)\sqrt{gh}/g\}}{C_{T,\rho}(gh)(gh+g^2)}
 \, d\lambda_T(g)\,d\nu_T(h,s)
 + O_{a,b,I,J}\big((1+t^2)/D_T+1/T\big).
$$
This estimate holds uniformly for $0\le t\le T^{1/6}$. Here is the quantitative justification. In the $y=x/g$ coordinate each near-match root $h_j$ gives a symmetric interval of radius $t(g+h_j)\sqrt{gh_j}/(2gD_T)$ up to endpoint error $O(t^2/D_T^2)$ by the uniform second-derivative and inverse-derivative bounds. Summing the endpoint errors over $O(D_T)$ roots costs $O(t^2/D_T)$. Remove a strip of width $O(t/D_T)$ from every scale or band boundary of the admissible $y$ set. Away from it all nearby candidate roots have the same in-band condition as $y$. In the symmetric intervals the two endpoint functions of $h_j$ are increasing because the radius has Lipschitz constant $O(t/D_T)$. Therefore the covered length in a gap is the gap length clipped at the sum of the two radii. Replacing the second radius by the first costs at most $O((t/D_T)\sum_j(h_{j+1}-h_j))$. Freeze the smooth weight at the left endpoint and drop the bounded number of endpoint-crossing gaps at a combined $O_{I,J}(T^{-1})$ cost. Replacing $C_T$ by $C_{T,\rho}$ costs $O_J(T^{-1})$ in the original probability. These bounds also hold at zero tolerance.

For each $(h,s)$ the integrand as a function of $g$ is supported on a union of a bounded number of intervals. Its supremum and total variation in $g$ are $O_{I,J}(t)$ uniformly in $s$ and $u$, since $\min(s,t(g+h)\sqrt{gh}/g)$ is bounded by $O(t)$ and Lipschitz in $g$ with constant $O(t)$. Replace $d\lambda_T(g)$ by $\rho_T(g)\,dg$ for error $O_J(t/T)$. The resulting test as a function of $(h,s)$ is bounded by $C_{I,J}t$ and is Lipschitz with constants $C_{I,J}t$ in $h$ and $C_{I,J}$ in $s$. For the first assertion on Lipschitz dependence, the endpoints of the eligible $g$ intervals are formed by intersecting the scaled bands $h K^2$ with $[a/h,u/h]$ and $I^+$, so any change of $h$ moves at most $O(|\Delta h|)$ of their length. The integrand itself has the same $O(t)$ Lipschitz bound away from these moving endpoints.

Replace the mass in each cell of $\nu_T$ by $\rho_T(h)\,dh$ on that cell with the uniform choice of its empirical gap label. The cell masses differ by $O_I(T^{-1})$ before matching, totaling $O_I((T\ell)^{-1})$. Moving the $h$ coordinate costs $O_J(t\ell)$. In the matched law also replace the chosen $s_j$ by $s_j/(m_A\rho_T(h))$. Its change is bounded by $C_I s_j[(T\ell)^{-1}+\ell/\log T]$, which integrates to $O_I((T\ell)^{-1}+\ell/\log T)$ by the uniformly bounded first moment. These errors and the geometry remainder bound the cumulative discrepancy by
$$
 \delta_T(R)\le C_{a,b,I,J}\big((1+R)T^{-1/2}+(1+R^2)/D_T\big),\qquad 0\le t\le R\le T^{1/6}.
$$

After changing variables $x=gh$ and $v=\sqrt{g/h}$, the new comparison law has uniform $x$ and conditional $Z$ distribution function
$$
 \int_K
 \frac{\rho_T(\sqrt xv)}{\rho_T(\sqrt x)}
 f_{T,\sqrt{x}/v}\!\bigl(\rho_T(\sqrt{x}/v)\,t\sqrt x(1+v^{-2})\bigr)
 \frac{dv}{C_J(1+v^2)}.
$$
Here $f_{T,h}(t)=\int\min(s,t)\,dG_{T,h}(s)$. The density $\rho_T(h)\,dh$ cancels its inverse in the clipped gap contribution. The factor $\rho_T(\sqrt{x}v)/\rho_T(\sqrt{x})$ integrates to one by the reciprocal invariance as before. The conditional cell means one therefore give a probability law. Its expected $Z$ is bounded uniformly in $T$ at fixed $J$, by the integrated second moment after the change $x/v^2=h^2$.

### Transport and band error

Direct comparison of the joint observation laws yields the uniform bound
$$
 W_{1,d_*}(\mathcal L(x,Y_T),\nu_{\mu_T^*})
 \le C\left(\sqrt\epsilon+(T\epsilon)^{-1/2}\right).
$$
It also holds for the classical trial which draws uniform $x$ and then a continuous ordinate $g\in\sqrt x K$ of density $\rho_T(g)/[(x+g^2)C_{T,\rho}(x)]$, with one nearest reflected reference query at $\theta_g(x)$. The density integrates to one by the reciprocal symmetry used above.

Write $D=D_T$, $\rho=\rho_T$, $w(x)=2\sqrt{x}\rho(\sqrt{x})$, and let $\chi$ be $\lambda_T$ in the actual experiment or $\rho(g)\,dg$ in the classical trial, restricted to $I$. Put
$$
 A(g,h)=\frac{g}{(b-a) C_{T,\rho}(gh)(gh+g^2)},\qquad
 \kappa(g,h)=\frac{w(gh)\sqrt{gh}}{gh+h^2}.
$$
Let $\mathcal E(g,h)$ denote $a\le gh\le b$ and $\sqrt{g/h}\in K$. On the fixed compact positive rectangle the function $A$ and its first derivatives are $O(\epsilon^{-1/2})$, while $\kappa$ and its reciprocal have uniformly bounded first derivatives and values. A normalized $1$-Lipschitz test $F$ for $d_*$ is uniformly bounded. Replacing $C_T$ by $C_{T,\rho}$ in the actual experiment costs $O((T\sqrt\epsilon)^{-1})$ by the uniform relative normalization error. Then $h=x/g$ gives the density $\mathbf1_{\mathcal E} A(g,h)\,dh\,d\chi(g)$ for either trial.

For each $g$ the admissible $h$ set consists of at most two intervals within the fixed ordinate range. Write $\Delta_T=O(T^{-1})$ for the maximum scaled gap there. Discard every gap that meets a strip of width $L\Delta_T$ at a scale or band boundary, for a sufficiently large fixed $L$. These discarded intervals have total length $O(\Delta_T)$ per $g$, because each gap extends the finite union of strips by at most $\Delta_T$. The corresponding test error is $O((T\sqrt\epsilon)^{-1})$. In each retained admissible gap the ratio $\sqrt{h/g}$ lies in $K$ by reciprocity and its distance from the endpoints of its component is at least $cL\Delta_T$, by the lower derivative bound in $h$. The endpoint ratios $h_j/\sqrt{gh}$ and $h_{j+1}/\sqrt{gh}$ differ from it by at most $C\Delta_T$. Thus both reference endpoints are eligible throughout the gap. At $x=gh$ we have $\theta_g(x)=-\theta_h(x)$, and the monotonicity of the angle in the ordinate makes the nearest reference one of these endpoints.

At $h=h_j+\tau(h_{j+1}-h_j)$, the derivative magnitude $2\sqrt x/(x+h^2)$ and the factor $w$ can be frozen at the left endpoint with relative error $O(T^{-1})$, since they are smooth and positive on the compacts. The reading is $\kappa(g,h_j)s_j\,2\min(\tau,1-\tau)$ up to this same relative error. A relative error of this size costs $O(T^{-1})$ in the log metric, including at a zero reading. The scale moves by $O(T^{-1})$. Under uniform $\tau$, $2\min(\tau,1-\tau)$ is uniform on $[0,1]$. Freezing $A$ costs $O((T\sqrt\epsilon)^{-1})$ by summing gap lengths. Zero-length gaps carry zero mass. On adding back the terms in the enlarged boundary strips, their cost is still $O((T\sqrt\epsilon)^{-1})$. Consequently the expectation of $F$ differs by at most that order from
$$
 \int\mathbf1_{\mathcal E(g,h)} s A(g,h)
 \int_0^1 F(gh,\kappa(g,h)sv)\,dv\,d\chi(g)\,d\nu_T(h,s).
$$
For fixed $(h,s)$ the integrand has sup norm and total variation in $g$ of order $s/\sqrt\epsilon$. Indeed the smooth factors and the finitely many moving interval endpoints have bounded derivatives after removing the factor $\epsilon^{-1/2}$, and scaling the vertical coordinate of $F$ by a factor $\kappa'/\kappa$ costs at most $|\log(\kappa'/\kappa)|$, independently of $s,v$. The cumulative counting bound permits replacing $\lambda_T$ by $\rho(g)\,dg$ at cost $O((T\sqrt\epsilon)^{-1})$ using $\int s\,d\nu_T=O(1)$.

Denote the inner integral against $\rho(g)\,dg$ by $H(h,s)$. Its size is at most $Cs/\sqrt\epsilon$. Moving $h$ costs at most $Cs|\Delta h|/\sqrt\epsilon$ by the same Lipschitz bounds and the Lipschitz motion of the admissible intervals in $g$. Replacing $s$ by $(1+\delta)s$ for $|\delta|\le1/2$ costs at most $Cs|\delta|/\sqrt\epsilon$, using the log metric and the factor $s$. On each ordinate cell $Q$, spread each empirical left endpoint using the normalized $\rho$-density in that cell. Then replace the cell's total mass $n_Q/D$ by $\int_Q\rho$, with relative error $O((T\ell)^{-1})$. Finally replace each $s_j$ by $s_j/(m_Q\rho(h))$, with relative error $O((T\ell)^{-1}+\ell/\log T)$. The three changes together cost $C(\ell+(T\ell)^{-1})/\sqrt\epsilon$ by the first gap moment, which is $O((T\epsilon)^{-1/2})$ for $\ell=T^{-1/2}$.

Make the change $x=gh$ and $u=\sqrt{g/h}$, of Jacobian $1/u$. In the continuous expression the factor $\rho(h)$ cancels the $1/\rho(h)$ in the size-biased gap. For $s^*$ of law $G_{T,h}$ with mean one, weighting its law by $s^*$ and drawing an independent uniform multiplier yields the equilibrium density $\Pr(s^*>y)$ on $y>0$. Thus the new probability law has uniform $x$ and conditional $u$ density proportional to $\rho(\sqrt xu)/[\rho(\sqrt x)C_J(1+u^2)]$ on $K$ (this is normalized by reciprocal symmetry). The equilibrium reading at $h=\sqrt x/u$ is multiplied by
$$
 \frac{\kappa(\sqrt xu,\sqrt x/u)}{\rho(\sqrt x/u)}
 =\frac{2\rho(\sqrt x)}{(1+u^{-2})\rho(\sqrt x/u)} .
$$
Removing the tilt costs $O(\sqrt\epsilon/\log T)$ in total variation. At fixed $u$, couple the scale $x/u^2$ to a uniform point on $[a,b]$ by the common part of the two densities. The unmatched probability, scale displacement on the matched part, and change in the log of the multiplier are all $O(|u-1|)$. Since $|u-1|=O(\sqrt\epsilon)$, this completes the direct transport bound.

### Bandwidth varying with the sample size

Uniformly for sufficiently narrow bands, $C_J\asymp\sqrt\epsilon$. The prefix bound above also has the explicit factor $C/\sqrt\epsilon$ in place of its band-dependent constant: the inverse normalization and all weight derivatives are $O(\epsilon^{-1/2})$, while the interval geometry is uniform on the fixed compacts. In the direct transport bound the choice $\epsilon=c/N$ with fixed small $c>0$ now gives $\eta_{\rm model}=O(N^{-1/2})$ whenever $N\lesssim T^{1/2}$. Taking $e\asymp N^{-1/4}$, the classical trial gives expected joint recovery error $O(N^{-1/4})$ from $N$ independent exact reference queries and zero Pauli copies, by the same smoothing and empirical shell bound. This recovers the target gap law using the supplied reference query. The actual Pauli experiment also preserves the rate in this range with $B\gtrsim D_T N^{1/2}$, or with $B\gtrsim D_T$ under half-count randomization. Indeed $T\sqrt\epsilon$ and $D_Te\sqrt\epsilon$ diverge uniformly, and the normalized Gaussian shift term for the latter is at most $C(N+N^{3/4}\log T)/\sqrt{D_T}$, bounded throughout this range. [Scale-averaged Pauli bias](appendix-g-paired-reciprocity-spectral-bands.md#ou-zeta-joint-gap-pauli-bias) · [Half-count randomization](appendix-g-paired-reciprocity-spectral-bands.md#ou-zeta-joint-gap-pauli-dither)
