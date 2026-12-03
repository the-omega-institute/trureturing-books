# G.11 Tangent-Plane Clocks from Two Right Triangles

In a Euclidean tangent plane, measure the displacements along two perpendicular legs and add their readings. Compare the sum with the reading of the direct displacement. The tests require equality as the two legs rotate together or change scale together. [The two-shape experiment in Chapter 3](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-two-shape-clock-readings)

## Isotropic speed, spherical transport and the additive orthogonal clock {#ou-shape-isotropic-speed-transport}

Shrinking the arc tests whether the timing and transport discrepancies vanish at the same rate. On a sphere of radius $R$ let the two geodesic legs each subtend $\epsilon$ and meet at a right angle. The direct arc subtends $a_\epsilon=2\arcsin(\sin\epsilon/\sqrt2)$. With common constant speed $v$, the time difference is $R(2\epsilon-a_\epsilon)/v$, with leading term $(2-\sqrt2)R\epsilon/v$. The ratio of the broken time to the direct time tends to $\sqrt2$. In contrast, the magnitude of the relative tangent rotation is the spherical excess $2\arctan(\tan^2(\epsilon/2))$, whose leading term is $\epsilon^2/2$. The path data are compared here before identifying the two clock readings. [Minimal spherical arc geometry](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/en/ch34-s04-infinitesimal-trihedron.md)

Under the [static-product model with timelike motion and waiting](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-proper-time-spacetime-routes), let $\ell=Ra_\epsilon/c$ and $h=2R\epsilon/c$ be the two light travel times, for $0<\epsilon\le\pi/2$. Equality of arrival and proper times is feasible exactly when $T>(\ell^2+h^2)/(2\ell)$. This follows by comparing the direct infimum $T-\ell$ with the broken maximum $\sqrt{T^2-h^2}$. The threshold in units of the direct light time tends to $3/2$ as $\epsilon$ tends to zero and is $5/2$ at the octant. This distinguishes a shrinking absolute time difference from equality at the scale of the local event.

Can the equivalence itself select an isotropic additive reading for small orthogonal arcs? Let $a,b<\pi/2$ be the angular lengths of the two legs that meet at a right angle, with direct arc $c$. The spherical cosine law gives $\cos c=\cos a\cos b$. Suppose a finite nonnegative reading $T$ depends only on angular length and satisfies $T(c)=T(a)+T(b)$ for every such pair. Then $T(a)=-K\log\cos a$ for some $K\ge0$. Indeed, $x=-\log\cos a$ ranges over the nonnegative reals and turns composition into addition. A nonnegative additive function of $x$ is monotone, so its rational values determine it everywhere. For a common sampled zero ordinate $\gamma$ the corresponding clock phase factors exactly along the two legs, record by record. Calling this reading physical time adds a `MODEL` identification and a time scale $K$.

Take two perpendicular legs of angle $\pi/4$. The direct arc is $c=\pi/3$. For $T(h)=-\log\cos h$, each leg reads $(\log 2)/2$ and their sum agrees with the direct reading $\log 2$. To compare the routes, use the same zero height $X=|\Gamma|$, delay $s$ and random threshold $U$ on both. Draw $U$ uniformly on $[0,1]$ independently of $X$ and register a click at phase $v$ when $U<(1-\cos 4v)/2$. With $v=sXT$ the two bits agree on every trial. At unit angular speed an elapsed-time clock reads $\pi/2$ on the broken route and $\pi/3$ on the direct one. Exactly one detector clicks when the common threshold lies between the two click probabilities. Given $X$, this happens with probability $|\sin(5\pi sX/3)\sin(\pi sX/3)|$. For example, at $sX=1/2$ the broken route always clicks and the direct one clicks with probability $3/4$, so the bits disagree with probability $1/4$. The same instrument can therefore test the consequences of the two timing rules on this pair of arcs. [Shared-threshold derivation and numerical check](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7274694756)

Equal legs alone give only $f(2x)=2f(x)$. Even an increasing continuous reading can obey this law and fail unequal-leg additivity, as shown by $f(x)=x[1+0.01\sin(2\pi\log_2x)]$ for $x>0$, with $f(0)=0$. Under the stronger unequal-leg condition the nonzero reading has $T(a)\sim Ka^2/2$ near zero and diverges as $a$ approaches $\pi/2$. Subdividing a fixed geodesic arc into $N$ collinear equal parts gives $NT(a/N)\to0$. The unique reading therefore assigns an additive value to orthogonal composition. Ordinary elapsed time under arbitrary subdivision needs another physical rule.

`ARGUED` The total orthogonal reading and a transported tangent together determine how the reading splits across two legs. On the unit round sphere take a right triangle with leg angles $0<a,b<\pi/2$. Use $x=-K\log\cos a$, $y=-K\log\cos b$, with $K>0$ calibrated, and read $U=x+y$ on the direct arc. Let $\Phi$ be the magnitude of the Levi-Civita rotation around the two legs and the reversed direct arc, measured in their great sphere. Its spherical excess obeys $\tan(\Phi/2)=\tan(a/2)\tan(b/2)$. Substituting the readings gives

$$
\cos\Phi=\frac{\cosh((x-y)/(2K))}{\cosh(U/(2K))},\qquad
|x-y|=2K\operatorname{arcosh}\!\left(\cos\Phi\,\cosh(U/(2K))\right).
$$

Thus $U,\Phi$ recover the two leg readings up to exchange. At fixed $U>0$ the largest rotation is $\Phi_*=\arccos(1/\cosh(U/(2K)))$, attained exactly at equal readings. Close to balance, $\Phi_*-\Phi\sim (x-y)^2/[8K^2\sinh(U/(2K))]$. Recovering a small imbalance from the rotation has a square-root error scale there. This uses a calibrated connection and the orthogonally additive reading on the arcs.

Two legs meeting at a right angle give a product of cosines. Requiring the same rule on every contiguous part of a route yields a measurable discrepancy on the fourth leg. See [Geometry and timing of four-leg orthogonal routes](ch03-s04-s02-four-leg-orthogonal-routes.md).

`MODEL` Can the full parallel transport around a triangle certify that its corner is right? Fix two acute leg angles $a,b$ in an oriented great two-sphere of the unit spinor sphere. Use round Levi-Civita transport along each leg and return by the direct short arc. Write $Z$ for the cosine of the interior angle, $\Phi$ for the spherical area and $k=\tan(a/2)\tan(b/2)$. For a positive orientation and a nondegenerate turn the tangent plane rotates by $\Phi$ and the normal to the two-sphere is fixed. The spherical triangle formula gives

$$
\tan(\Phi/2)=\frac{k\sqrt{1-Z^2}}{1+kZ}.
$$

In fact the oriented triple product of the vertices is $\sin a\sin b\sqrt{1-Z^2}$, and the sum of one and their three pairwise inner products is $(1+\cos a)(1+\cos b)+\sin a\sin b\,Z$.

`ARGUED` The right-turn reading $\tan(\Phi/2)=k$ occurs at exactly two turn cosines, $Z=0$ and $Z=-2k/(1+k^2)$. These give the same full return rotation on the same base tangent space when both triangles are drawn with the same orientation in the fixed two-sphere. At a common angular speed their broken routes also take the same time. For equal legs $a=b$ take $\tan(a/2)=1/n$ with integer $n\ge2$. The starting point, corner and both possible endpoints can have rational unit coordinates because the alternative turn sine is $(1-k^2)/(1+k^2)$. This ambiguity persists on arbitrarily small arcs. The direct endpoint cosine changes by $2k\sin^2 a/(1+k^2)\sim a^4/2$ in magnitude. Signed AXIOM-Ω comparison with the start halves this difference.

A second leg calibration can also resolve the ambiguity. Retain the same interior angle with $|Z|<1$ and use two distinct values of $k$. The quantity $k/\tan(\Phi/2)=(1+kZ)/\sqrt{1-Z^2}$ is affine in $k$. Its slope divided by its intercept recovers $Z$. The two measurements require the same turning rule and calibrated leg angles.

`ARGUED` Three measurements in a *single* triangle also determine whether its corner is right. Measure the total broken length $L=a+b$ by a calibrated constant-speed clock, the endpoint distance $c$ and the return rotation angle $\Phi$ for the round connection. Assume acute legs and a nondegenerate triangle in a great two-sphere. Put $p=\cos(L/2)$, $w=\cos(c/2)$ and $v=\cos(\Phi/2)$. These readings recover $d=\cos((a-b)/2)$ through

$$
d=\frac{w^2-vwp}{vw-p},\qquad \{a,b\}=\{L/2+\arccos d,\ L/2-\arccos d\}.
$$

Indeed the spherical half-area identity gives $v=(w^2+pd)/[w(p+d)]$. The strict triangle inequality $c<L<\pi$ ensures $vw-p=(w^2-p^2)/(p+d)>0$. The corner is right precisely when $d^2=2w^2-p^2$, by the spherical cosine law. Thus the three observations identify the corner and both lengths up to exchange. At fixed $L,c$ the area is maximal at equal legs. Near that maximum it changes to second order in $a-b$, because the derivative of $v$ in $d$ is $(p^2-w^2)/[w(p+d)^2]$ and $1-d\sim(a-b)^2/8$. Resolving a small imbalance from these data consequently has a square-root error scale.

`MODEL` The two rational triangles with the same return rotation give a finite test for a shared arithmetic phase. Take $\tan(a/2)=\tan(b/2)=1/17$. Retain one signed ordinate $\gamma$ across the direct and broken readings on each record. Couple the phase to the logarithmic arc reading with $K=1$, and read $\sin(\gamma t)$ at the direct-minus-broken delay $t$. For the right corner $t=0$. For the other corner the ratio of its direct endpoint cosine to the product of the two leg cosines is $865872575/865956096$, giving $t=-\log(865872575/865956096)$.

`CERT` At width $10^{-5}$ the four-center signed preparation gives the oblique corner a mean reading between $0.8792365430$ and $0.8792365442$. Even allowing a fixed positive phase gain between $0.99$ and $1.01$, the reading lies between $0.8740$ and $0.8844$. For each center, use interval arithmetic to enclose the zero ordinate and the logarithmic derivative of $\xi$ to evaluate its Poisson mass. Across the whole mixture the mass outside the four respective central contributions is below $5.49\times10^{-10}$, and each omitted sine has absolute value at most one. The two triangles have the same broken travel time at constant speed. This phase experiment additionally reads the direct endpoint cosine through the stipulated logarithmic coupling.

`ARGUED` If the second transport experiment must use arcs no larger in half-angle product than the first, resolving the two corners has a sharp precision cost. Let the initial product be $p$ and the second be $k\in[0,p]$. Retain the same candidate turn cosine, either $0$ or $-2p/(1+p^2)$. Write $\Delta\Phi$ for the absolute difference of their return angles at the second setting. Subtracting the two angles gives

$$
\tan(\Delta\Phi/2)=\frac{2kp(p-k)}{1+p^2-2kp+k^2(1-p^2)}.
$$

Differentiation gives the unique maximizing setting $k=p/(1+\sqrt{1-p^2})$, since the derivative has the sign of $pk^2-2k+p$. As $p\to0$ the largest $\Delta\Phi$ is asymptotic to $p^3$. For initial equal legs of angle $a$ this is $a^6/64$. The best second rotation measurement confined to this range therefore has a sixth-order signal, while the first triangle's direct endpoint cosine already separates the same corners at fourth order.

`ARGUED` Extending leg angles through a quarter turn keeps the cosine product for orthogonal concatenations. The range of the observable then matters. Write $s=\cos a$. If its values are invertible operators satisfying $C(st)=C(s)C(t)$, cancellation in $C(0)=C(0)C(t)$ forces every $C(t)=I$. Thus a globally multiplicative reading that takes an invertible value at a quarter turn gives the identity on all angles.

`MODEL` One can allow finite-dimensional self-adjoint contractions as readings. Suppose $C$ is continuous on $[-1,1]$, with $C(1)=I$ and the same product law. In a fixed orthonormal basis each channel equals $s^\lambda$ for $s>0$, with $\lambda\ge0$, and equals $\sigma|s|^\lambda$ for $s<0$, with $\sigma=\pm1$. The projection at $s=0$ retains exactly the channels with $\lambda=0$, all of which have $\sigma=1$. For the derivation, commutativity gives simultaneous diagonalization. At positive $s$ each reading is a square, and continuity at its successive roots tending to $1$ forces strict positivity. Taking logarithms gives the power law, and $C(-1)^2=I$ determines the sign on the negative half-axis. A quarter turn can therefore erase selected channels in a fixed basis while retaining the other readings.

`ARGUED` Requiring the same scalar reading to give a correlation matrix for every finite collection of spinors imposes spectral positivity. Suppose a continuous real $C$ has $C(1)=1$, $C(st)=C(s)C(t)$ and $[C(q_i\cdot q_j)]\succeq0$ for all unit spinors $q_j$. Then precisely the functions $C(s)=s^m$ occur, with $m$ a nonnegative integer and $m=0$ the constant reading. For example $C(s)=|s|$ is multiplicative, yet the four points at angles $0,\pi/4,\pi/2,3\pi/4$ on a great circle give a matrix whose eigenvalue on the alternating sign vector is $1-\sqrt2$.

Two-point positivity first gives $|C|\le1$. On a great circle every cosine coefficient of the matching parity must be nonnegative, since its integral quadratic form is a limit of positive semidefinite finite quadratic forms. For the power exponent $\lambda$ above, these coefficients are proportional to $I_n=\int_0^{\pi/2}\cos^\lambda\theta\cos(n\theta)\,d\theta$. Integration by parts gives $(\lambda+n+2)I_{n+2}=(\lambda-n)I_n$. Starting at positive $I_0$ or $I_1$, the recurrence produces a negative term unless the exponent is an integer of the same parity. Conversely, $(q_i\cdot q_j)^m$ is a Gram entry for the tensor powers $q_j^{\otimes m}$. One further calibration $C(1/2)=1/2$ selects the signed inner product $m=1$ uniquely.

`CERT` Five preparable inputs suffice to test whether these correlation readings admit a four-dimensional real inner-product representation. From the unit input $1$, apply addresses $1,6,15,10,42$ in separate preparations. They give $1,i,j,k,(1+i+j+k)/2$, respectively. For a nonconstant positive semidefinite, orthogonally multiplicative kernel $C(s)=s^m$, the leading block of the Gram matrix is the four-dimensional identity and the fifth state has correlation $2^{-m}$ with each of the first four. The least eigenvalue is $1-2^{1-m}$. Realizability in a four-dimensional real inner-product space on these inputs therefore forces $m=1$. For all $m\ge2$ the least eigenvalue is at least $1/2$. An operator-norm error below $1/4$ in the calibrated matrix still allows the two cases to be distinguished at an eigenvalue threshold of $1/4$.

`ARGUED` On the entire unit spinor sphere the minimum real feature dimension of the kernel $s^m$ is $\binom{m+3}{3}$. A symmetric tensor orthogonal to every $q^{\otimes m}$ gives a homogeneous polynomial vanishing on the unit sphere, hence on the entire space by homogeneity. Thus these tensors span the full symmetric tensor space. Insensitivity to independent sign reversals of the spinors requires even $m$. The smallest nonconstant choice $m=2$ then needs dimension $10$, quantifying the difference between full-spinor and projective readings.

`MODEL` Suppose a preparation draws the tensor degree $j$ with probability $p_j$ and uses it throughout that record. Its mean correlation is $C(s)=\sum_{j=0}^M p_j s^j$. Choose any calibrated leg cosine $0<s<1$. A single equal-leg orthogonal composition tests for a mixture of degrees because $V=C(s^2)-C(s)^2$ is the variance of $s^j$. It vanishes exactly for a single degree.

`ARGUED` With a known degree cap $M\ge2$, put $g=(1-s)s^{M-1}$, the smallest separation of adjacent powers. If $V<g^2/4$, then the largest weight satisfies $p_{\max}\ge[1+\sqrt{1-4V/g^2}]/2$. The pairwise expression for variance first gives $V\ge g^2(1-\sum p_j^2)/2$, so the threshold forces $p_{\max}>1/2$. Keeping the pairs involving the largest weight gives $V\ge g^2p_{\max}(1-p_{\max})$. Mixing the two highest degrees attains the bound. The choice $s=(M-1)/M$ maximizes the minimum separation at $(M-1)^{M-1}/M^M$. This identification uses a common tensor degree within each record and the stated upper bound on degree.

`CERT` A finite orbit allows more exponents than the full-sphere positivity test. Start at $1$ and apply the native gates in arbitrary words. The orbit consists of the $24$ Hurwitz units. For a nonconstant multiplicative reading put $r=C(1/2)=2^{-\lambda}$ and $\sigma=C(-1)$. The Gram matrix on this orbit is positive semidefinite exactly for $\lambda\ge2$ in the even case $\sigma=1$, and for $\lambda\ge1$ in the odd case $\sigma=-1$. In particular the odd reading with $\lambda=3/2$ passes every test on these states.

To compute this, choose one spinor from each opposite pair. The $12$ representatives comprise three orthonormal bases. One is the coordinate basis. The eight half-coordinate representatives with positive first coordinate split into two bases by the parity of their negative coordinates. Between bases every absolute inner product is $1/2$. For even readings the resulting matrix has eigenvalues $1+8r,1-4r,1$ with multiplicities $1,2,9$. For odd readings it equals $(1-2r)I+2rG$, where $G$ is the ordinary Gram matrix of the three bases. Its eigenvalues are $1+4r,1-2r$ with multiplicities $4,8$. Including the opposite spinors duplicates each feature vector with its prescribed sign and preserves positive semidefiniteness. The full-sphere test above uses additional initial directions beyond this orbit.

`ARGUED` A noninteger exponent can already fail on rational projective inputs in any small arc, even when it passes the entire native orbit. Let $\lambda>0$ be nonintegral and put $h=\lfloor\lambda\rfloor+2$. On one great circle normalize $(1,jt,0,0)$ for $j=0,\ldots,h$, using any sufficiently small positive rational $t$. All pairwise cosines are positive. Removing the positive diagonal normalization from the power matrix gives $[(1+ij t^2)^\lambda]$. With weights $w_j=(-1)^{h-j}\binom hj$, its quadratic form has leading term $\binom{\lambda}{h}(h!)^2t^{2h}<0$. Indeed, the weighted moments through degree $h-1$ vanish. Thus $\lfloor\lambda\rfloor+3$ directions suffice at every angular scale. This count is minimal for tests with nonnegative pairwise inner products, by the critical exponent of FitzGerald and Horn. [FitzGerald and Horn on entrywise powers](https://doi.org/10.1016/0022-247X(77)90167-6)

`CERT` For $\lambda=3/2$ and $t=1/8$ these four normalized spinors have a power-Gram Rayleigh quotient between $-3.285\times10^{-7}$ and $-3.284\times10^{-7}$. The test vector after normalization has entries $w_j(1+j^2t^2)^{\lambda/2}$. This supplies an explicit detection scale for a law that passes all the preceding Hurwitz-orbit tests.

The clock composition has a measurable dependence on how the zero is sampled. Use $K=1$ and two equal orthogonal legs with $-\log\cos a=\omega=\theta_{724}-\theta_{244}$, where $\theta_j=\arccos(1-j/1734)$. Use the signed Poisson laws of width $10^{-5}$ centered at positive zero ordinates of indices $11431,11831,11433,11977$, with respective weights $(33,3,1,2)/39$. For this preparation the direct mean phase is $F(2\omega)$. The two legs have the same mean phase product if they share an ordinate. Redrawing an independent ordinate on each leg instead gives $F(\omega)^2$. The modulus of the difference lies between $0.0097849$ and $0.0097850$. This `CERT` interval keeps each component's own central atom and bounds the whole remaining signed spectrum. The sampling choice is a physical input that can be tested with this pair of routes.

More generally, a discrete clock using more than one distinct ordinate cannot factor the separately averaged phases for every pair of positive clock increments. If $F(x+y)=F(x)F(y)$ for every pair, continuity and $F(0)=1$ force the modulus to be an exponential in $x$. It has no zeros because any zero would give zeros at repeated halvings approaching the origin. The arbitrarily late returns of a discrete clock then force the exponential rate to vanish. Unit modulus for every $x$ forces the support to consist of a single ordinate. Thus a nondegenerate shared spectral clock can preserve path composition record by record while correlations survive in the averaged readout.

The logarithmic clock has a finite continuum limit on paths with angular quadratic variation. For a sequence of partitions let $\delta$ be the largest step angle and suppose $\sum_j a_j^2\to Q$ as $\delta\to0$. On $[0,\delta]$ the second derivative of $-\log\cos a$ lies between $1$ and $\sec^2\delta$, giving $a^2/2\le-\log\cos a\le a^2\sec^2\delta/2$. Consequently the accumulated reading converges to $KQ/2$. A path of bounded length has $Q=0$ under angular refinement. Taking $N$ equal angular steps of size $1/\sqrt N$ gives $Q=1$ and a limiting reading $K/2$. These conclusions concern the stated refinements.

<a id="ou-native-brownian-bridge-area"></a>

**What can an area phase distinguish when random loops have the same endpoints and native clock?** `MODEL` In a flat two-dimensional angular tangent plane, let $B$ be a standard Brownian bridge of duration $T>0$ from the origin to itself. Its coordinates are independent, each with covariance $\min(s,t)-st/T$. For a constant positive semidefinite diffusion matrix $\Sigma$ put $X=\Sigma^{1/2}B$. On uniform dyadic grids take $a_j=\|\Delta X_j\|$ as the step angles and use the native logarithmic clock $-K\sum_j\log\cos a_j$ with $K>0$. Continuity eventually puts every step below $\pi/2$. The probability law on closed paths here is the Brownian bridge law.

`ARGUED` The dyadic angular quadratic variation is $T\operatorname{tr}\Sigma$ almost surely. Indeed the standard bridge can be written $W_s-sW_T/T$. The linear correction has finite variation, and Brownian motion has dyadic quadratic covariation matrix $TI_2$. The preceding logarithmic clock estimate therefore gives $C=KT\operatorname{tr}\Sigma/2$. For positive trace, $\sum_j a_j\ge\sum_j a_j^2/\max_j a_j\to\infty$, so the polygonal optical path length diverges.

Use the Stratonovich signed area $A=\tfrac12\int(X_1\circ dX_2-X_2\circ dX_1)$. Choose a positive zero ordinate $\gamma$ and a nonzero calibrated area phase gain $g$, and average the phase over repeated preparations. The linear transformation multiplies area by $\sqrt{\det\Sigma}$. Lévy's conditional characteristic function for a closed planar Brownian curve of duration $2\pi$ is $\pi u/\sinh(\pi u)$. Brownian scaling to duration $T$ scales area linearly in time, giving
$$
 F=\mathbb E e^{i\gamma g A}=\frac{z}{\sinh z},\qquad
 z=\frac{|\gamma g|\,T\sqrt{\det\Sigma}}{2},\qquad F(0)=1 .
$$
[Lévy (1951), §§1.2–1.3, equations (1.3.3)–(1.3.4)](https://digicoll.lib.berkeley.edu/record/112755/files/math_s2_article-14.pdf#page=3)

The function $z/\sinh z$ decreases strictly for $z>0$ since $z\cosh z-\sinh z$ has derivative $z\sinh z>0$. Thus with $K,T,\gamma,g$ calibrated, one population mean phase gives $\det\Sigma$ and the clock $C$ gives $\operatorname{tr}\Sigma$. The two diffusion eigenvalues are the roots of $x^2-(\operatorname{tr}\Sigma)x+\det\Sigma$. Rotating the diffusion eigenframe preserves both readings.

`CERT` Set $T=1$ and take $\Sigma_1=\operatorname{diag}(2r^2,0)$ and $\Sigma_2=r^2I_2$, with $r>0$. Both clocks read $Kr^2$. Setting $g=2/(\gamma_1 r^2)$ with the first positive ordinate $\gamma_1$ gives respective mean phases $1$ and $1/\sinh(1)\in(0.85091,0.85093)$. Holding the gain fixed as $r\downarrow0$ instead gives a gap of $(\gamma_1g)^2r^4/24+O(r^8)$. A separate check uses the four equally spaced vertices $p_j=X(jT/4)$. The closed quadrilateral has signed area $A_4=\det(p_2,p_3-p_1)/2$. From the bridge covariance the diagonal vectors are independent and each has law $N(0,T\Sigma/4)$. Conditioning on the first standard Gaussian vector and using the $\chi^2_2$ law for its squared length gives $\mathbb E e^{i\gamma g A_4}=1/(1+z^2/16)$. At the stated calibration the four-vertex mean phases are $1$ and $16/17$.

<a id="ou-native-hopf-stereographic-bridge"></a>

**Can the Hopf fiber read the planar bridge area phase on a sphere?** `MODEL` Take the [standard planar Brownian bridge of duration $T$](#ou-native-brownian-bridge-area) with $B=(X,Y)$ and $r^2=X^2+Y^2$. Use $z=\rho(X+iY)$ as the stereographic coordinate on the unit Bloch sphere $S^2$, for $\rho>0$. The spherical loop has the image law of this planar bridge. The section $u=(1,z)/\sqrt{1+|z|^2}$ of the Hopf bundle $S^3\to\mathbb CP^1$ gives the connection $\operatorname{Im}(u^\dagger du)$. A horizontal lift $e^{i\theta}u$ satisfies $d\theta=-\operatorname{Im}(u^\dagger\circ du)$, so the observed return in the fiber is $e^{-iH_\rho}$ with
$$
 H_\rho=\rho^2\int_0^T\frac{X\circ dY-Y\circ dX}{1+\rho^2r^2}.
$$

`ARGUED` Set $A_\rho=H_\rho/(2\rho^2)$ and let $A$ be the signed area of the same planar bridge. The bridge drift is radial and hence orthogonal to the tangent vector $(-Y,X)$. Multiplying that vector by a radial weight gives a divergence-free vector field, so the Stratonovich-to-Itô correction vanishes as well. With $v_t=t(T-t)/T$, the sixth radial moment $\mathbb E r^6=48v_t^3$ and the Itô isometry give
$$
 \mathbb E|A_\rho-A|^2
 =\frac{\rho^4}{4}\int_0^T\mathbb E\frac{r^6}{(1+\rho^2r^2)^2}\,dt
 \le\frac{3}{35}\rho^4T^4 .
$$
Keep the calibrated zero frequency $\lambda=|g\gamma|>0$. For a positive integer $m$ choose $\rho^2=\lambda/(2m)$ and take the $m$th power of the observed fiber value. The unit-circle phase is Lipschitz in its angle, so the preceding bound controls the difference from the planar population mean $F(z)=z/\sinh z$,
$$
 \left|\mathbb E e^{-imH_\rho}-F(\lambda T/2)\right|
 \le \sqrt{3/35}\,\frac{\lambda^2T^2}{2m}.
$$
This measurement requires no winding count. The spherical native clock uses base-sphere angular distances. Quadratic variation in the unit-sphere metric $4|dz|^2/(1+|z|^2)^2$ gives its dyadic limit $C_\rho=4K\rho^2\int_0^T(1+\rho^2r^2)^{-2}\,dt$. Using $0\le1-(1+x)^{-2}\le2x$ and $\mathbb E r^2=2v_t$ yields $0\le T-\mathbb E[C_\rho/(4K\rho^2)]\le2\rho^2T^2/3$. `CERT` At $\lambda T=2$ and $m=64$ the mean fiber harmonic is within $0.00915$ of $1/\sinh(1)$, and the relative deficit in the expected normalized clock is at most $1/96$.

There is an exact endpoint test for a `MODEL` with random directions. At each point on the sphere, choose the next tangent direction with zero conditional mean and take a fixed angle $a$ for every step. The conditional mean of the next position is $\cos a$ times the present position. After $N$ steps the mean projection onto the initial position is $(\cos a)^N$. Hence setting $\cos a=\exp[-t/(KN)]$ for $K>0$ gives an accumulated clock reading exactly $t$ and a mean endpoint projection exactly $\exp(-t/K)$ for every $N$. The zero conditional mean of the tangent direction is a physical hypothesis that can be tested separately.

<a id="ou-native-bridge-free-pinned-cut"></a>

**Does cutting a random loop at its midpoint give the same path integral as requiring that midpoint to pass through a marked position?** Use the [tangent-plane Brownian bridge and its area readout](#ou-native-brownian-bridge-area). Let the diffusion duration be $T$, put $h=T/2$, and take $X=\Sigma^{1/2}B$ with $\Sigma$ positive definite, where $B$ is a standard planar Brownian bridge from the origin back to the origin. A zero ordinate $\gamma>0$ and a nonzero gain $g$ give the phase $e^{ig\gamma\mathcal A}$ of the signed area $\mathcal A=\frac12\int(X_1\circ dX_2-X_2\circ dX_1)$. Write $u=|g\gamma| h\sqrt{\det\Sigma}/2$, $F(u)=u/\sinh u$ and $a=u\coth u>1$.

`ARGUED` Given midpoint $X_h=x$, let $y=\Sigma^{-1/2}x$. The two legs are independent endpoint bridges. Lévy's conditional area formula gives the mean phase of the first leg as $F(u)\exp[-|y|^2(a-1)/(2h)]$. The second leg is the time reversal of a bridge of that same kind. Its area changes sign and its mean phase equals the same real number. Multiplying the leg means and integrating over the midpoint recovers the original loop. Indeed, $B_h$ has covariance $(h/2)I$, so $V=|B_h|^2/h$ is exponential with mean one. Hence

$$
\mathbb E e^{ig\gamma\mathcal A}
=F(u)^2\int_0^\infty e^{-(a-1)v}e^{-v}dv
=F(u)^2/a=F(2u).
$$

Requiring the midpoint to return to the origin gives the conditional reading $F(u)^2$. Its value at a probability-zero point is specified by the continuous family of endpoint bridges. A finite aperture accepts only paths with $V\le s$, for $s>0$. Its acceptance probability is $1-e^{-s}$ and its conditional mean phase is

$$
F(2u)\frac{1-e^{-as}}{1-e^{-s}}.
$$

At $u=\log2$, integration over all midpoints gives $16\log2/15$, while a fixed midpoint at the origin gives $16(\log2)^2/9$. Both preparations have the same endpoints and the same native elapsed time defined by quadratic variation. Selecting a midpoint changes the area distribution. Here the phase average uses the specified Brownian bridge probability. Diffusion duration and light propagation time along a guide are separate readings. [Lévy's conditional area formula, §1.3](https://digicoll.lib.berkeley.edu/record/112755/files/math_s2_article-14.pdf)

<a id="ou-native-pinned-midpoint-diffusion-axes"></a>

**Which two midpoint marks recover the diffusion axes?** `MODEL` In the [planar bridge experiment](#ou-native-bridge-free-pinned-cut) take the diffusion duration and gain as calibrated. The native clock and the unconditional area phase supply $\operatorname{tr}\Sigma$ and $d=\det\Sigma$. Put $S=\Sigma^{-1}$, $\tau=\operatorname{tr}S=(\operatorname{tr}\Sigma)/d$ and $Q(x)=x^{\mathsf T}Sx$. The population mean phase at a physical midpoint $x$ is positive and equals $C(x)=F(u)^2\exp(-(a-1)Q(x)/h)$, where $a=u\coth u>1$. Thus $Q(x)=-h\log(C(x)/F(u)^2)/(a-1)$.

`ARGUED` Mark $x=L(\cos\theta,\sin\theta)$ at a common physical radius $L>0$. Write $S_{11}=\tau/2+p$, $S_{22}=\tau/2-p$ and $S_{12}=q$. Then $Q(x)/L^2-\tau/2=p\cos(2\theta)+q\sin(2\theta)$. Two equally weighted settings with angular separation $\beta$ have singular values $\sqrt{1\pm|\cos(2\beta)|}$. A side and the diagonal of a flat equal-leg right-turn template supply the optimal directions $0,\pi/4$, with condition number one. Mark each guide at distance $L$ from the origin. For a finite spherical native corner with side dot products $s\in(0,1)$ and diagonal dot product $s^2$, the initial side and diagonal tangents have dot product $(s-s^3)/(\sqrt{1-s^2}\sqrt{1-s^4})=s/\sqrt{1+s^2}$. Transferring these two bearings to the tangent-plane experiment gives $\beta=\arctan(1/s)$ and condition number $1/s$, tending to one as the legs shrink. Let $y_\theta=Q(x)/L^2-\tau/2$. For the flat settings $p=y_0$ and $q=y_{\pi/4}$. For the finite bearings $p=y_0$ and $q=(y_\beta-y_0\cos(2\beta))/\sin(2\beta)$. Either inversion determines $\Sigma=d(\tau I-S)$ and its eigendirections whenever the eigenvalues differ. For a single direction, reflection in its line preserves the reading and the spectrum. The perpendicular direction gives the negative of the same traceless reading. For example, $S_{11}=S_{22}=2$ with $S_{12}=\pm1$ gives $Q/L^2=2$ on either coordinate axis and respectively $3,1$ on their positive diagonal.

For a midpoint-only acceptance rule of positive probability supported on $|r-x|\le\delta$, apply the log inversion to the accepted mean and call the result $\widehat Q$. It lies between the extreme $Q(r)$ on the disk. In particular $|\widehat Q-Q(x)|\le\|S\|(2L\delta+\delta^2)$, with $\|S\|$ the largest eigenvalue. Accepting the whole circular aperture improves the population bias bound to
$$
-\frac{2(a+1)|Sx|^2}{h}\,\delta^2
\ \le\ \widehat Q-Q(x)\ \le\ \|S\|\delta^2 .
$$
The midpoint density is proportional to $\exp(-Q(r)/h)$. Pair $v=r-x$ with $-v$ in the disk. Write $D=v^{\mathsf T}Sv$, $B=2v^{\mathsf T}Sx$ and $J(t)=\int_{|v|\le\delta}e^{-tD/h}\cosh(tB/h)\,dv$. The bias equals $-h\log(J(a)/J(1))/(a-1)$. The logarithmic derivative of $J$ is the weighted average of $-D/h+(B/h)\tanh(tB/h)$ with these positive integrand weights. For $1\le t\le a$ it lies between $-\|S\|\delta^2/h$ and $4t|Sx|^2\delta^2/h^2$, giving the displayed bound. One may use $|Sx|\le\|S\|L$ before the axes are known. With exact trace and determinant, if both quadratic readings have absolute error at most $E$, then at the optimal settings $\|\widehat\Sigma-\Sigma\|\le d\sqrt2 E/L^2$. Finite-sample uncertainty in the phase means enters separately.

<a id="ou-native-bridge-polygon-area-spectrum"></a>

**How many recorded slices of a closed path are needed before its signed area becomes visible?** For the [Brownian bridge area phase](#ou-native-brownian-bridge-area), retain the positions at the endpoints of $n$ equal time steps and connect them by straight segments. There are $n-1$ interior observation times. Whitening the covariance to the identity changes the area frequency to $\lambda=|g\gamma|\sqrt{\det\Sigma}$. Write $z=\lambda T/2$ and $h=T/n$. The mean phase of the polygonal record is

$$
F_n(z)=\frac{2z}{(1+z/n)^n-(1-z/n)^n},\qquad F_n(0)=1 .
$$

`ARGUED` For planar points set $x\wedge y=x_1y_2-x_2y_1$. Multiply the planar Gaussian transition density at time $h$ by the edge phase $\exp(i\lambda x\wedge y/2)$. Integrating over the successive intermediate positions gives an $m$-step kernel of the form $C_m\exp[-p_m|x-y|^2/(2h)+i\lambda x\wedge y/2]$. It starts with $p_1=1$ and $C_1=(2\pi h)^{-1}$. Completing the square in the next planar Gaussian integral, with $t=z/n$, gives $p_{m+1}=(p_m+t^2)/(1+p_m)$ and $C_{m+1}=C_m/(1+p_m)$. Set $D_m=(1+t)^m-(1-t)^m$. Then $p_m=t[(1+t)^m+(1-t)^m]/D_m$ and $1+p_m=D_{m+1}/D_m$. At the common endpoint zero, dividing $C_n$ by the untwisted return density $(2\pi n h)^{-1}$ gives the displayed formula, with $t=0$ obtained by continuity.

The coefficient of $z^{j-1}$ in $1/F_n$ is $\binom nj/n^j$ for odd positive $j\le n$. For $j\ge3$ each such coefficient increases strictly once it appears. Thus $F_1=F_2=1$. With a single interior observation the polygon simply retraces its first segment. Two interior times already give $F_3=1/(1+z^2/27)$, while four segments give $F_4=1/(1+z^2/16)$. For fixed $z>0$, each extra segment from $n=2$ onward strictly decreases the mean polygonal phase, with limit $F(z)=z/\sinh z$. Expanding $n\log(1\pm z/n)$ gives $F_n/F=1+z^2/(2n)+O(n^{-2})$. The finite-slice bias consequently has a definite sign and a calculable convergence rate.

<a id="ou-native-bridge-weil-prime-trace"></a>

**How does the same closed-loop area phase appear on the Riemann-zero side and the prime side?** In the [planar bridge](#ou-native-brownian-bridge-area), the mean phase at a signed zero ordinate $\gamma$ is $h_b(\gamma)$, where $h_b(t)=bt/\sinh(bt)$, $h_b(0)=1$, and $b=|g|T\sqrt{\det\Sigma}/2$. Use the book's [frozen classical RH declaration](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) to write the nontrivial zeros as $1/2+i\gamma$, with multiplicity. Set $Z_b=\sum_\gamma h_b(\gamma)$, including both signs. For every positive $b$ this sum converges absolutely by exponential decay and the zero count $O(Y\log Y)$. It is the unnormalized spectral trace obtained by adding the mean of each mode.

`ARGUED` Take $0<b<2\pi$. In the convention $\widehat h(x)=\int_{\mathbb R}h(t)e^{-ixt}dt$, the transform is $\widehat h_b(x)=(\pi^2/2b)\operatorname{sech}^2(\pi x/(2b))$. This is the transform pair for the signed-area density of a closed bridge and also follows from the Fourier integral of the squared hyperbolic secant. The nearest poles are at distance $\pi/b>1/2$ from the real axis. Inserting this test in the Guinand–Weil explicit formula and using $h_b(i/2)+h_b(-i/2)=b/\sin(b/2)$ gives

$$
Z_b=\frac{b}{\sin(b/2)}
+\frac1{2\pi}\int_{\mathbb R} h_b(t)
  \bigl[\Re\psi(1/4+it/2)-\log\pi\bigr]dt
-\frac{\pi}{2b}\sum_{n\ge2}\frac{\Lambda(n)}{\sqrt n}
 \operatorname{sech}^2\!\left(\frac{\pi\log n}{2b}\right).
$$

Here $\psi=\Gamma'/\Gamma$ and $\Lambda(p^k)=\log p$, with $\Lambda$ zero at other integers. The last term converges absolutely since $\pi/b>1/2$. The same area reading thus assigns an explicit positive smoothing weight to each prime power. [Explicit formula and Fourier convention](https://arxiv.org/pdf/1309.1526)

At $b=\pi/4$, the subtracted prime term becomes $8\sum_{n\ge2}\Lambda(n)n^{7/2}/(1+n^4)^2$. For an integer cutoff $X\ge2$, using $\Lambda(n)\le\log n$ and an integral comparison bounds the omitted magnitude between zero and $8X^{-7/2}(2\log X/7+4/49)$. At $X=10000$ the sum includes $1280$ prime powers, with a prime tail below $2.18\times10^{-13}$. As a numerical check, the right side at this cutoff is approximately $0.0006748367059953$, while the first $25$ pairs of zeros on the left give approximately $0.0006748367059726$. The analytic estimate concerns the omitted prime terms. The displayed decimals are numerical evaluations.

<a id="ou-native-hopf-finite-polygon-phase"></a>

**Can finitely many spherical images recover the spinor phase of a loop?** In the [stereographic bridge preparation](#ou-native-hopf-stereographic-bridge), take a standard planar bridge and record its complex positions $B_j$ at the endpoints of $n\ge2$ equal time steps over duration $T$, with $B_0=B_n=0$. Join consecutive images by shortest base-sphere geodesics. The northern section assigns the unit spinor $s_j=(1,\rho B_j)/\sqrt{1+\rho^2|B_j|^2}$. The horizontal lift of each edge ends at the phase representative whose overlap with the starting spinor is positive real. Consecutive images are antipodal with probability zero. Multiplying around the loop gives the spinor phase on returning to the starting base point

$$
P_{\rho,n}=\prod_{j=0}^{n-1}
\frac{\overline{1+u_j}}{|1+u_j|},\qquad u_j=\rho^2\overline{B_j}B_{j+1}.
$$

The finite frames determine this product. Intermediate phase conventions cancel around the closed loop. For an integer $m\ge1$ and fixed calibrated frequency $\lambda=|g\gamma|>0$ choose $\rho^2=\lambda/(2m)$. The observable $P_{\rho,n}^m$ requires no winding labels. The corresponding [planar polygon area](#ou-native-bridge-polygon-area-spectrum) gives the mean reading $F_n(z)$ with $z=\lambda T/2$.

`ARGUED` When every frame satisfies $|B_j|\le1/(\sqrt2\rho)$, we have $|u_j|\le1/2$, and the logarithm series gives $|\arg(1+u_j)-\Im u_j|\le |u_j|^2$. Also $m\sum_j\Im u_j$ is $\lambda$ times the signed area of the planar polygon. Both coordinate variances at each interior frame are at most $T/4$, so the probability of exceeding the frame bound is at most $(n-1)\exp[-1/(\rho^2 T)]$. Each frame has $\mathbb E|B_j|^4\le T^2/2$. Cauchy–Schwarz bounds the product of two consecutive squared radii, and $u_j$ vanishes on the first and last edges. Hence

$$
\left|\mathbb E P_{\rho,n}^m-F_n(z)\right|
\le \frac{(n-2)\lambda^2T^2}{8m}
+2(n-1)e^{-2m/(\lambda T)}.
$$

At fixed $\lambda,T$, taking $n=\max(2,\lfloor\sqrt m\rfloor)$ and using the $O(1/n)$ planar polygon bias makes the mean spherical harmonic reading converge to $z/\sinh z$ with error $O(m^{-1/2})$. The lifted curve here follows the prescribed spherical guide connecting the observed frames.

<a id="ou-native-hopf-polygon-martingale"></a>

**As the frame rate increases, do the edge phase errors accumulate with a common sign?** In the [finite-frame Hopf lift](#ou-native-hopf-finite-polygon-phase), put $h=T/n$. Given $B_j$, align the real axis with that frame and write $r=|B_j|$. In these axes the next bridge position is $br+s(U+iV)$, where $b=(n-j-1)/(n-j)$, $s^2=hb$, and $U,V$ are independent standard real Gaussians. Define the local error $d_j=\mathbf1_{\{|u_j|\le1/2\}}(\arg(1+u_j)-\Im u_j)$. Reflecting the tangential component $V$ changes its sign while fixing the past and the truncation event. Each error has conditional mean zero, so the second moment of their sum is the sum of their second moments.

`ARGUED` For $|u|\le1/2$, summing the logarithm series using $|\Im(u^k)|\le k|u|^{k-1}|\Im u|$ gives $|\arg(1+u)-\Im u|\le2|u|\,|\Im u|$. With $v_j=\overline B_jB_{j+1}$, the conditional Gaussian law gives

$$
\mathbb E\!\left[|v_j|^2(\Im v_j)^2\mid B_j\right]
=r^4s^2(b^2r^2+4s^2).
$$

Each frame has $\mathbb E r^6\le3T^3/4$ and $\mathbb E r^4\le T^2/2$, and $s^2\le h$. Summing the expectation of the right side over $n\ge2$ steps gives at most $3T^4/4+2nh^2T^2\le7T^4/4$. Since $u_j=\rho^2v_j$ this gives $\|\sum_j d_j\|_2\le\sqrt7\,\rho^4T^2$ for every frame count.

An edge outside the truncation requires some point on the continuous bridge to satisfy $|B_t|>1/(\sqrt2\rho)$. A one-dimensional real bridge crosses a positive level $x$ with probability $\exp(-2x^2/T)$, by reflecting after the crossing and taking the ratio of the Gaussian endpoint densities at $2x$ and zero. Apply this to both signs of each coordinate at $x=1/(2\rho)$. For $\rho^2=\lambda/(2m)$ we conclude that

$$
\left|\mathbb E P_{\rho,n}^{\,m}-F_n(\lambda T/2)\right|
\le\frac{\sqrt7\,\lambda^2T^2}{4m}
     +8e^{-m/(\lambda T)} .
$$

On the exceptional event the distance between two unit phases is at most two. At fixed $\lambda,T$, taking $n=m\ge2$ and including the planar polygon bias gives total error $O(1/m)$. Edge errors can align on an individual record. The bound uses the conditional reflection symmetry of the specified bridge.

<a id="ou-native-hopf-full-poisson-spectrum"></a>

**Can a single spherical guide preparation approximate the phase averaged over all zero ordinates?** `MODEL` Fix the bridge duration $T>0$, the calibrated gain $g\ne0$ and a Poisson width $w>0$. Independently of the bridge, draw a signed zero ordinate $\Gamma=\gamma$ with normalized mass proportional to $(w^2+\gamma^2)^{-1}$, counting both signs and multiplicities. By the [book's frozen RH declaration](lean:D5/S3/Zeros/GRH.riemannHypothesis), each nontrivial zero of $\zeta$ has real part $1/2$. The preparation samples the imaginary parts of these zeros with the weights specified above. Use the same stereographic scale $\rho$ and $n$ time intervals for every label. From the fiber return $P_{\rho,n}$ read its integer power $\operatorname{sgn}(g\gamma)m_\gamma$, where $\delta=2\rho^2$ and $m_\gamma$ is the nearest integer to $|g\gamma|/\delta$ with a fixed tie rule. The target is the population mean $\mathbb E_\Gamma F(T|g\Gamma|/2)$, with $F(z)=z/\sinh z$ and $F(0)=1$.

`ARGUED` For each label the [edge error estimate](#ou-native-hopf-polygon-martingale) bounds the difference from the planar polygon mean $F_n(Tm_\gamma\delta/2)$ by $\sqrt7\,m_\gamma\rho^4T^2+8e^{-1/(\delta T)}$. Reflection of the bridge makes the mean real for either sign. The zeroth power gives one exactly. Rounding the frequency costs at most $\delta\,\mathbb E|A_n|/2$, where $A_n$ is the polygon area. Given the nodes, each segment has its chord's mean signed area. Indeed its centered bridge fluctuation has mean zero and reflection changes the sign of its own area. Thus $A_n=\mathbb E(A\mid\text{nodes})$ for the continuous area $A$. Expanding the [two area characteristic functions](#ou-native-bridge-polygon-area-spectrum) at zero and subtracting their variances gives
$$
\mathbb E(A-A_n)^2=\frac{T^2}{12}\left(\frac3n-\frac2{n^2}\right),\qquad
\mathbb E|A_n|\le T/\sqrt{12}.
$$

For the population means a bound uniform in frequency is available. For $n\ge4$ and $0<z\le\sqrt n$, put $x=z/n$. The polygon formula gives $F_n/F=(1-x^2)^{-n/2}\sinh(z)/\sinh(n\operatorname{artanh}x)\le\exp(2z^2/(3n))$. Convexity gives $e^{2y/3}-1\le y$ on $0\le y\le1$, and $z^2 F(z)\le6$. Thus $0\le F_n-F\le6/n$ here. For $z\ge\sqrt n$, monotonicity in $n$ gives $F_n\le F_3=(1+z^2/27)^{-1}\le27/n$. This controls the full frequency range.

Put $\epsilon=\delta T$. For $|\gamma|\le Y$, the frequency-dependent edge term is at most a constant times $\epsilon(1+|\gamma|)$ for fixed $g,T$ and $0<\epsilon<1$. For the remaining labels the phase error is at most two. Partial summation of $N(Y)=O(Y\log Y)$ against the Poisson weights gives a truncated first absolute moment $O(1+\log^2Y)$ and tail mass $O((1+\log Y)/Y)$. At $Y=1/\epsilon$ the absolute difference between the two full population means is therefore
$$
O_{T,g,w}\left(\epsilon(1+\log^2(1/\epsilon))+\frac1n\right).
$$
An instrument with finite harmonic range may retain only $|\gamma|\le Y$, using powers of magnitude at most $\lceil|g|Y/\delta\rceil$ and accounting for the discarded mass. Arbitrarily high ordinates use unbounded harmonic order. Each power is an operation on the measured fiber phase. The gate count for realizing the guide is a separate resource. [Poisson tail and truncated moments](appendix-a-cayley-label-information.md#ou-native-right-paired-ordinate-sign-tag)

<a id="ou-native-bridge-weil-critical-band"></a>

**Does the pole in the prime formula make the area reading diverge at $b=2\pi$?** The [zero trace](#ou-native-bridge-weil-prime-trace) $Z_b$ above converges absolutely for every $b>0$. The original prime sum reaches its convergence boundary at $b=2\pi$. Write $r=\pi/b$, $s_j=1/2+jr$, $L(s)=-\zeta'(s)/\zeta(s)$, and let $A_b$ denote the gamma integral above. The subtracted prime kernel is $2r\,n^{-s_1}(1+n^{-r})^{-2}$, multiplied by $\Lambda(n)$.

`ARGUED` For an integer $M\ge0$, set $c_j=(-1)^{j-1}j$ and $S_M(x)=((M+1)+Mx)/(1+x)^2$. Removing the first $M$ powers of $(1+x)^{-2}$ leaves precisely $(-1)^Mx^MS_M(x)$. For $b<2\pi$, the absolutely convergent Euler sum for each extracted power gives $L(s_j)$. This yields a formula valid for $0<b<2\pi(M+1)$

$$
Z_b=A_b+\frac b{\sin(b/2)}-2r\sum_{j=1}^M c_jL(s_j)
+(-1)^{M+1}2r\sum_{n\ge2}
\frac{\Lambda(n)S_M(n^{-r})}{n^{1/2+(M+1)r}} .
$$

The remaining prime sum converges absolutely and locally uniformly in this range. A sufficiently small complex neighborhood of each positive real parameter keeps the real part of its exponent above one. Exponential decay also gives analyticity of the zero sum and the gamma integral there. On the real axis $s>1/2$, the only pole of $L$ is at $s=1$. Nonvanishing of $\zeta$ on $0<s<1$ follows from the alternating Dirichlet series. At $b=2\pi j$ with $1\le j\le M$, take the limit of $b/\sin(b/2)$ together with $-2rc_jL(s_j)$. The expansion $L(s)=1/(s-1)-\gamma_{\rm E}+O(s-1)$ gives the finite combined limit $(-1)^{j-1}(\gamma_{\rm E}-2)$. After removal of these singularities the analytic identity extends throughout the interval.

For example, $M=1$ gives the first boundary value directly

$$
Z_{2\pi}=A_{2\pi}+\gamma_{\rm E}-2+
\sum_{n\ge2}\frac{\Lambda(n)}n
\left[1-(1+n^{-1/2})^{-2}\right].
$$

The bracket lies between zero and $2n^{-1/2}$, giving a tail at integer $X\ge2$ of at most $4(\log X+2)/\sqrt X$. For any given $b>0$, $M=\lfloor b/(2\pi)\rfloor$ suffices. Within this power-subtraction method, removing one fewer term whenever $M\ge1$ leaves a kernel asymptotic to a nonzero constant times $n^{-p}$ with $p\le1$. The prime number theorem then implies that the remaining sum with weights $\Lambda(n)$ fails to converge absolutely. The gain thus determines which prime smoothing formula applies.

<a id="ou-native-bridge-trace-spectrum-recovery"></a>

**Which zero data survive in the full gain curve of the area trace?** Let $Z_b$ be the [bridge area trace over the zero spectrum](#ou-native-bridge-weil-prime-trace), counting both signs with multiplicity. For every required gain $kb$, the [all-gain prime formula](#ou-native-bridge-weil-critical-band) uses $M=\lfloor kb/(2\pi)\rfloor$ Euler terms and its convergent remainder. For $b>0$ set $H(b)=Z_b/(4b)$ and $G(b)=\sum_{\gamma>0}\gamma e^{-b\gamma}$. Expanding $1/\sinh(b\gamma)$ in odd exponential multiples gives

$$
H(b)=\sum_{k\ge1,\ k\ {\rm odd}}G(kb),\qquad
G(b)=\sum_{k\ge1,\ k\ {\rm odd}}\mu(k)H(kb).
$$

`ARGUED` The terms on the right of the first identity are positive. The second uses the ordinary arithmetic Möbius function $\mu$ and the identity $\sum_{d\mid n}\mu(d)=\mathbf1_{n=1}$ for each odd index. Absolute convergence follows from the first positive ordinate $\gamma_1>0$ and exponential decay. More explicitly, given $0<a\le\gamma_1$ and $b\ge b_0>0$, we have $H(kb)\le H(b_0)e^{-a(kb-b_0)}$. Keeping only $k=1,3,\ldots,2J-1$ gives an absolute truncation error of at most

$$
H(b_0)\frac{\exp[-a((2J+1)b-b_0)]}{1-e^{-2ab}}.
$$

With $G$ recovered from the exact trace at all gains, the first positive height and its multiplicity $m_1$ are given by

$$
\gamma_1=-\lim_{b\to\infty}\frac{\log G(b)}b,\qquad
m_1=\lim_{b\to\infty}\frac{e^{b\gamma_1}G(b)}{\gamma_1}.
$$

After multiplication by $e^{b\gamma_1}$, the first group contributes exactly $m_1\gamma_1$, and a summable exponential bound lets the higher contributions tend to zero. Subtracting $m_1\gamma_1e^{-b\gamma_1}$ allows the same two limits to recover the next distinct height and multiplicity in turn. At finite $b$, the ratio $G(2b)/G(b)$ is a positive weighted average of $e^{-b\gamma}$, so $-\log(G(2b)/G(b))/b$ is an upper bound for $\gamma_1$. Successive exact recovery uses the full gain function. Comparisons of finitely precise truncated curves require the measurement and truncation errors.

<a id="ou-native-bridge-inversion-conditioning"></a>

**With a finite precision on the trace, how far should the gain sum extend?** In the [odd-dilation inversion](#ou-native-bridge-trace-spectrum-recovery) fix $b\ge b_0>0$ and a known lower bound $a>0$ on the first positive ordinate. Suppose each **raw trace** $Z_{kb}$ is measured to the same absolute accuracy $\epsilon$. Stop the Möbius sum at odd $K$ and call the estimate from those measurements $\widehat G_K(b)$. Then

$$
|\widehat G_K(b)-G(b)|
\le\frac{\epsilon}{4b}\!
\sum_{\substack{k\le K\\ k\ {\rm odd}}}\frac{|\mu(k)|}{k}
+\frac{H(b_0)e^{-a((K+2)b-b_0)}}{1-e^{-2ab}} .
$$

`ARGUED` The first term uses $H(kb)=Z_{kb}/(4kb)$. If the instrument gives the same error bound $\epsilon_H$ on each normalized value $H(kb)$, that term becomes $\epsilon_H\sum|\mu(k)|$. The latter finite sum counts the odd squarefree integers up to $K$. Counting with $|\mu(k)|=\sum_{d^2\mid k}\mu(d)$ gives the main term $(K/2)\prod_{p>2}(1-p^{-2})=4K/\pi^2$. Integer rounding and the tail of the product's series contribute $O(\sqrt K)$. Partial summation gives $(4/\pi^2)\log K+O(1)$ for the sum with weight $1/k$. At fixed $b$ and in fixed reading units, as $\epsilon\to0$ choose an odd cutoff near $\log(1/\epsilon)/(ab)$. The resulting bound on the combined raw-trace noise and truncation is $O(\epsilon\log\log(1/\epsilon))$. This bound allows measurement errors at different gains to be correlated.

For instance, suppose the estimates at $b,2b$ have absolute error bounds $D_b,D_{2b}$ and $\widehat G(2b)>D_{2b}$. Substituting the ratio lower bound $(\widehat G(2b)-D_{2b})/(\widehat G(b)+D_b)$ in the negative logarithm above gives an upper bound on the first positive ordinate. Fine structure high in a spectrum can be much smaller than the measurement precision. In a model spectrum, inserting one pair of ordinates $\pm Y$ changes every raw trace with $b\ge b_0$ by at most $2b_0Y/\sinh(b_0Y)$, which decays exponentially with $Y$. This compares candidate spectra at a specified observational precision. The book uses the imaginary parts of the actual nontrivial zeros of $\zeta$. Their real part is $1/2$ by the [frozen classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis).

<a id="ou-native-orthogonal-bridge-area-contrast"></a>

**Between the same two endpoints, which path integral changes when the midpoint forms a right angle?** On a planar angular tangent space take a standard Brownian bridge with unit covariance per unit time of diffusion duration $T$ from $0$ to a marked $y\ne0$. Close the path by its direct chord to measure the signed area $\mathcal A=\frac12\int(X_1\circ dX_2-X_2\circ dX_1)$. The chord from $y$ back to zero contributes zero area. Choose the phase orientation $g\gamma>0$. At a calibrated zero frequency $\lambda=|g\gamma|>0$, write $\theta=\lambda T/4$, $a=\theta\coth\theta$ and $F(v)=v/\sinh v$. The [conditional area formula](#ou-native-bridge-free-pinned-cut) with only the endpoints specified gives the mean phase

$$
D=F(2\theta)\exp\!\left[-\frac{|y|^2}{2T}
       (2\theta\coth(2\theta)-1)\right].
$$

Let $J$ rotate the plane through a positive right angle and specify the position $x=(y+Jy)/2$ at $T/2$. The two chords $x$ and $y-x$ are perpendicular and have equal length. This exact midpoint has probability zero. Use the continuous family of endpoint bridges as its regular conditional distribution and normalize the average within that preparation. The legs are independent, and translating the second leg adds $x\wedge y/2=-|y|^2/4$ to its area. Since $|x|^2+|y-x|^2=|y|^2$, the complex mean is

$$
P=e^{-i\lambda|y|^2/4} F(\theta)^2
  \exp\!\left[-\frac{|y|^2}{T}(a-1)\right].
$$

`ARGUED` Both preparations have the same endpoints, diffusion duration and native quadratic-variation time $KT$. Their mean phase magnitudes satisfy

$$
\log\frac{|P|}{D}
=\log(\theta\coth\theta)
 +\frac{|y|^2}{2T}\left(1-\frac{2\theta}{\sinh(2\theta)}\right)>0 .
$$

Pinning this right-angle midpoint therefore strictly increases the magnitude of the signed area reading. The mirror midpoint $(y-Jy)/2$ conjugates the phase. Equal pairing over positive and negative zero heights returns $\cos(\lambda|y|^2/4)|P|$. At gain $\lambda|y|^2/4=\pi/2$ this paired reading vanishes for both mirrored corners, while the endpoint-only reading $D$ stays positive. A signed sine reading distinguishes the corners. The direct and right-angle descriptions specify recorded positions and chords. Each segment between them uses its corresponding bridge law.

<a id="ou-native-hopf-right-leg-inversion"></a>

**When a direct arc and two orthogonal legs give the same clock reading, can transport recover the two lengths?** `MODEL` Start at the north pole $B$ of the unit sphere and follow two perpendicular meridians through distances $0<a,b<\pi/2$ to $A,C$. Let $c$ be the shorter spherical distance from $A$ to $C$. The endpoint dot product is $q=\cos c=\cos a\cos b$. With the base-sphere clock $L(h)=-K\log\cos h$ for $K>0$, this gives $L(c)=L(a)+L(b)$. Fixing this reading fixes $q$ and leaves a continuous choice of leg lengths. The argument $h$ measures angular distance on the base sphere.

Transport a spinor horizontally around the ordered boundary $B,A,C,B$. Put $u=\tan(a/2)$, $v=\tan(b/2)$ and $p=uv$. Choose the positive real and imaginary meridians in that order. In the [north section](#ou-native-hopf-finite-polygon-phase) the spinors are proportional to $(1,0),(1,u),(1,iv)$. The first and last overlaps are positive real. The middle overlap is proportional to $1+ip$, so multiplying the three horizontal lifts gives the return phase $U=(1-ip)/\sqrt{1+p^2}$. Reversing the boundary conjugates $U$. For the stated orientation a calibrated real quadrature suffices to find $p=\sqrt{(\Re U)^{-2}-1}$.

`ARGUED` The clock and phase recover the lengths by a quadratic equation. For $k=(1-q)/(1+q)$,
$$
s=u^2+v^2=k(1+p^2),\qquad
\{u^2,v^2\}=\{\text{the two roots of }z^2-sz+p^2=0\}.
$$

At any given $0<q<1$ the exact range is $0<p\le p_*=(1-\sqrt q)/(1+\sqrt q)$. Real roots require $s\ge2p$, or $2p/(1+p^2)\le k$, whose left side increases strictly on $(0,1)$. Conversely, both roots are positive, their product is $p^2<1$, and $(1-u^2)(1-v^2)=(1-k)(1+p^2)>0$, so both roots are below one and give admissible legs. The upper bound is reached precisely for equal legs. Near that point $(u-v)^2=(p_*-p)[2-k(p_*+p)]$, so a phase error can produce a square-root error in the leg difference. For example $u=1/2,v=1/3$ give $q=12/25$ and $U=(6-i)/\sqrt{37}$. Inversion returns the unordered squares $\{1/4,1/9\}$. A clock on one named arm determines which leg is longer.

<a id="ou-native-bargmann-ported-octant"></a>

**Can one calibrated port probability recover the oriented three-ray invariant?** `MODEL` Let the folded path run from $A$ through the right vertex $B$ to $C$, and the direct path from $A$ to $C$. The positive acute legs have lengths $a,b$ and the clock determines $q=\cos a\cos b$. Write $\sigma$ for the sign of $A\cdot(B\times C)$ on the outward unit sphere. For pure qubit projectors the cyclic product $\mathcal B=\operatorname{tr}(P_A P_B P_C)$ has a [frozen Bloch-vector formula](lean:D5/S3/Quantum/Information/GroupInvariantPsi/C129QubitBargmann.triple_bargmann_bloch). Put $p=\sigma\tan(a/2)\tan(b/2)$ and $\phi=\arctan p$. The real and imaginary parts are $(1+q+\cos a+\cos b)/4$ and $\sigma\sin a\sin b/4$. Their ratio and $q$ give
$$
\mathcal B=\frac{1+q}{2(1-ip)},\qquad
U=\frac{\overline{\mathcal B}}{|\mathcal B|}=e^{-i\phi}.
$$
Here $U$ denotes the folded horizontal lift relative to the direct lift. The inverse phase in $U$ follows by transporting consecutive spinors with real positive overlaps along each short arc.

`ARGUED` Use equal coherent arms and a balanced recombiner with unit visibility. In folded, direct order the normalized path density matrix is $\frac12\left(\begin{smallmatrix}1&U\\\bar U&1\end{smallmatrix}\right)$, which is positive semidefinite. Any shared continuation acts on both lifts by the same fiber transport, so every such continuation gives the original port probability. Apply a calibrated phase $e^{i\alpha}$ to the **folded arm only**. The symmetric port then has probability $P_\alpha=(1+\operatorname{Re}(e^{i\alpha}U))/2$. An [octant circuit](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-octant-orthogonal-routes) of oriented solid angle $-\pi/2$ gives $\alpha=\pi/4$. Its three geodesic sides may each be split into two $\pi/4$ arcs with the same transport. The coarse clock assigns $-K\log\cos(\pi/2)=+\infty$ to an unsplit side. The six-segment calibration preserves the holonomy at additive clock cost $3K\log2$. An independently calibrated reference delay matches the arrival times. The experiment also requires coherent splitting, phase-stable recombination and calibration of extra dynamical phase.

Since $|\phi|<\pi/4$, one calibrated probability gives $\phi=\pi/4-\arccos(2P_{\pi/4}-1)$. Together with the clock this fixes $\mathcal B$. For half-angle tangents $1/2,1/3$ the two mirror paths have $q=12/25$, $\mathcal B=(18\pm3i)/25$ and $U=(6\mp i)/\sqrt{37}$. Both give the same $P_0$. Their calibrated probabilities are $(1+7/\sqrt{74})/2$ and $(1+5/\sqrt{74})/2$, a gap of $1/\sqrt{74}$.

For a separate finite phase model take $U=e^{2\pi i j/N}$, $N\ge3$, and allow integer repetitions of the calibrated octant, so $\alpha=k\pi/4$. Distinct labels $j,l$ collide exactly when $j+l+kN/4$ is an integer multiple of $N$. Such a pair exists precisely when $4\mid kN$, since the involution $j\mapsto-kN/4-j$ fixes at most two labels. Thus one setting suffices if $4\nmid N$. For $4\mid N$ each single setting has an ambiguity, and the two settings $0,\pi/2$ read the real and negative imaginary parts of $U$. For $N=1$ the phase is known in advance. For $N=2$ a single setting suffices, with a collision only for $k\equiv2\pmod4$. These counts assume the given finite phase alphabet and count distinct population-probability settings within the calibration family. The acute triangle supplies its own restricted phase interval.

<a id="ou-native-bargmann-noisy-port"></a>

**When do two spatial slices have distinguishable port probabilities?** `MODEL` At each slice keep the [folded-arm phase convention](#ou-native-bargmann-ported-octant) and write the population probability as $P_\alpha(\phi)=(1+V\cos(\alpha+e-\phi))/2$. The local visibility satisfies $v\le V\le1$, with $v>0$, and the phase reference error in radians satisfies $|e|\le\epsilon<\pi/4$. If two mirror runs at phases $\pm\phi$, $0<\phi<\pi/4$, share the same calibration, the $\alpha=\pi/4$ probabilities differ by $V\sin(\pi/4+e)\sin\phi$. Their exact worst-case gap is $v\sin(\pi/4-\epsilon)\sin\phi$.

`ARGUED` When the calibrations can drift independently between slices, a single probability may agree even with exact phase calibration. In the example $q=12/25$, the two centered scores $2P_{\pi/4}-1$ lie in $[7v,7]/\sqrt{74}$ and $[5v,5]/\sqrt{74}$ at $\epsilon=0$. Their probability intervals are disjoint exactly when $v>5/7$. At equality, visibility $5/7$ on the positive orientation gives the same probability as visibility one on its mirror.

Use two one-arm settings $0,\pi/2$, the second obtained by two calibrated octant circuits. At each slice the settings share $V,e$ and have calibrated relative phase $\pi/2$. Allow $V,e$ to vary independently between slices. The centered probability vector $(P_0-1/2,P_{\pi/2}-1/2)$ is $(V/2)(\cos(\phi-e),\sin(\phi-e))$. If $d\in[0,\pi]$ is the shorter circular distance between the candidate phases, the exact distance between their sets of possible probability vectors is
$$
D=v\sin\!\left(\frac{(d-2\epsilon)_+}{2}\right),\qquad t_+=\max(t,0).
$$
Each set is an annular sector centered at the origin. The closest allowed directions differ by $\Delta=(d-2\epsilon)_+$. At radii $r,s\ge v/2$, the squared distance equals $(r-s)^2+4rs\sin^2(\Delta/2)$ for that angle, with minimum at $r=s=v/2$. If the sectors overlap in angle, choosing the same direction and radius gives identical records. With an additional Euclidean error radius $\tau$ on each probability vector, their possible reported records are disjoint exactly when $D>2\tau$. This compares phase values in locally registered frames. Errors from finite trial counts enter through a confidence radius for the estimated probabilities.

<a id="ou-native-area-splice-observation"></a>

**How can route equivalence be made compatible with subsequent path composition?** For a piecewise smooth planar path starting at the origin, record the displacement $a$ and its signed area relative to its chord, $A=\frac12\int x\wedge dx$, where $x\wedge y=x_1y_2-x_2y_1$. Measure the next segment in coordinates based at its own start, then translate it to the joint. Direct integration gives the composition law

$$
(a,A)(b,B)=(a+b,A+B+\tfrac12 a\wedge b).
$$

Bilinearity of the wedge gives the same record for either grouping of three segments. Reversing a route gives $(-a,-A)$. If an instrument keeps only complex phases at nonzero gains $\lambda_j$, two routes of equal displacement are equivalent under every common prefix and suffix precisely when $A-A'$ is an integer multiple of every $2\pi/|\lambda_j|$. A common extension adds the same term to both areas. The empty extension gives necessity.

`ARGUED` Two orthogonal straight segments give a direct test of order. Take displacements $(d,0)$ and $(0,e)$ with $d,e>0$. Reversing their order preserves the total displacement. The summed native arc-clock reading agrees when each leg uses the same calibration in both orders. Comparing elapsed proper times also requires a spacetime metric and a travel schedule. The signed areas are $de/2$ and $-de/2$. Changing every area record to $A+\phi(a)$ adds only the symmetric term $\phi(a+b)-\phi(a)-\phi(b)$ to the composition correction. The area difference $de$ under exchange of order therefore persists.

In the following area-channel model the direct chord sets zero phase and a reference arm removes the common clock phase. Use a positive zero ordinate and a fixed gain to set $\lambda>0$, with $\lambda de=\pi$. The phases of the two orders are $+i,-i$ and their cosines both vanish. If the instrument can append the same closed loop of signed area $\pi/(2\lambda)$ to either path, the two cosines become $-1,+1$. More generally, an empty continuation and this calibrated loop give the cosine and negative sine of the original phase, enough to recover it and test the equivalence above. The protocol requires a repeatable common continuation with a calibrated net phase shift. A physical implementation requires independent measurements of its area coupling and reference phase.

<a id="ou-native-reflected-arc-inverse"></a>

**How can the readings establish that the legs meet at a right angle?** In the [spherical leg preparation](#ou-native-hopf-right-leg-inversion), allow an unknown oriented angle $\theta$ between the two arms leaving $B$. Repeat the experiment with the same first arm and the same second-arm length, reversing the outgoing tangent of the second arm. Record the full spherical distances $c_+,c_-$ between the outer endpoints and the spinor phase $U_+$ around the original triangular loop. Reversing the tangent can produce a distance beyond $\pi/2$, so the endpoint dot products must retain their signs. Their difference is $2\sin a\sin b\cos\theta$. Since both legs have positive length, equality of the dot products detects a right angle exactly.

`ARGUED` These three readings also determine the oriented angle and the unordered lengths. Put $X=uv e^{i\theta}$, $p=|X|$, with $u=\tan(a/2),v=\tan(b/2)$. Spherical dot products and the overlap in the north section give
$$
Q=\frac{\cos c_++\cos c_-}{2}=\cos a\cos b,\qquad
r=\frac{\cos c_+-\cos c_-}{2(1+Q)}=\frac{2\Re X}{1+p^2},\qquad
U_+=\frac{\overline{1+X}}{|1+X|}.
$$

Writing $\zeta=\sqrt{1+r}\,\overline{U_+}$ gives $\zeta=(1+X)/L$, where $L=\sqrt{1+p^2}$. Substituting $X=L\zeta-1$ in $|X|^2=L^2-1$ yields a quadratic in $1/L$. Its roots are $1/L$ and $\Re X/L$. Since $p<1$, the larger root gives
$$
L=\frac{2}{\Re\zeta+\sqrt{(\Re\zeta)^2-2r}},\qquad X=L\zeta-1.
$$

Read the oriented angle modulo $2\pi$ from $\arg X$, then insert $Q,p$ in the half-angle quadratic from the orthogonal preparation. Exchanging the lengths assigned to the two marked rays preserves all three readings. A length reading on one named arm resolves this ambiguity for unequal legs. For $u=1/2,v=1/3$ and $e^{i\theta}=(3+4i)/5$, the dot products are $96/125$ and $24/125$, the phase is $(33-4i)/\sqrt{1105}$, and inversion returns $X=(3+4i)/30$. Mirroring the experiment by $\theta\mapsto-\theta$ preserves both dot products and conjugates the spinor phase.

<a id="ou-native-mixed-hopf-trace-inverse"></a>

**Can three frames still detect a right angle when all have lost contrast?** `MODEL` In the [three-frame arc experiment](#ou-native-reflected-arc-inverse) prepare each unit direction $\mathbf n_i$ as a two-level density matrix $\rho_i=(I+t\mathbf n_i\cdot\boldsymbol\sigma)/2$, where $\boldsymbol\sigma$ are the Pauli matrices. The three preparations share one unknown Bloch-vector length $0<t\le1$. Read the pair overlaps $X_{ij}=2\,\mathrm{tr}(\rho_i\rho_j)-1$ and the ordered triple reading $Y=4\Im\mathrm{tr}(\rho_1\rho_2\rho_3)$. Write $x=t^2$. Pauli multiplication gives $X_{ij}=x\,\mathbf n_i\cdot\mathbf n_j$ and $Y=t^3(\mathbf n_1\times\mathbf n_2)\cdot\mathbf n_3$. A mirror reflection reverses the latter reading.

`ARGUED` Put the three observed $X_{ij}$ off the diagonal and $x$ on the diagonal of the Gram matrix of the three Bloch vectors. Its determinant is $Y^2$, so
$$
x^3-x(X_{12}^2+X_{23}^2+X_{31}^2)+2X_{12}X_{23}X_{31}-Y^2=0.
$$

Let $m=\max_{i<j}|X_{ij}|$. The derivative of the left side is positive for $x>m$ and nonnegative at $m$. Hence at most one root belongs to $[m,1]$. Any positive root there is realizable. All principal minors of order one or two are nonnegative, and the determinant is $Y^2$, so the matrix is positive semidefinite. Realize it with three real vectors and reflect them together if needed to match the sign of $Y$. Each spherical dot product is then $X_{ij}/x$. For three distinct, pairwise nonantipodal points, testing $xX_{13}=X_{12}X_{23}$ detects perpendicular tangents at the second frame. If all readings vanish, the only root is $x=0$, and the completely mixed preparation carries no directions.

For unverified data set $a=X_{12}, b=X_{23}, c=X_{31}$ and $f(w)=w^3-w(a^2+b^2+c^2)+2abc$. A common preparation with $0\le t\le1$ exists exactly when $m\le1$ and $Y^2\le f(1)$. Indeed if $a=\pm m$ after relabeling, $f(m)=-m(b\mp c)^2\le0$, so the root exists on the interval. For nonzero contrast, if the two acute arcs are independently known to meet at a right angle, then $c=x(\mathbf n_1\cdot\mathbf n_2)(\mathbf n_2\cdot\mathbf n_3)>0$. The pair readings alone give $x=ab/c$. When the angle itself is in question, the triple reading supplies the independent test.

Additional preparations can test the common contrast assumption. Allow each frame its own length $t_i$ and set $X_{12}=1/8$, $X_{23}=X_{31}=0$, $Y=+\sqrt{15/128}$. Both squared length triples $(t_1^2,t_2^2,t_3^2)=(1/2,1/2,1/2)$ and $(3/4,3/4,3/14)$ give this Gram determinant and positive definite matrices. The real part of the triple trace, $(1+X_{12}+X_{23}+X_{31})/4$, agrees as well. Yet the first two unit directions have dot product $1/4$ in one preparation and $1/6$ in the other. The angle reconstruction therefore depends on the calibration across frames.

How much freedom remains when orthogonal composition is accurate only to a fixed tolerance? Put $x=-\log\cos a$ and write the reading as $f(x)$, with $f(0)=0$ and $f\ge0$. Suppose $|f(x+y)-f(x)-f(y)|\le\varepsilon$ for every $x,y\ge0$. Then a unique $K\ge0$ satisfies $|f(x)-Kx|\le\varepsilon$ everywhere. The successive differences of $2^{-n}f(2^nx)$ are bounded by $\varepsilon/2^{n+1}$. The limit is additive and nonnegative, so it is linear. The example $f(x)=Kx+\varepsilon(1-e^{-x})$ attains the error bound in the limit. [Hyers's stability argument](https://doi.org/10.1073/pnas.27.4.222)

A bounded calibration range has a different sharp constant. If the same defect bound is known only for $x+y\le L$, with $L>0$, then $|f(x)-xf(L)/L|\le2\varepsilon$ on $[0,L]$. Extend by assigning $nf(L)+f(r)$ to $nL+r$ for $0\le r<L$. Addition across a multiple of $L$ uses the original estimate twice, by splitting one remainder at the distance to $L$. The extended nonnegative function therefore has defect at most $2\varepsilon$ and its limiting slope is $f(L)/L$. For $L=\varepsilon=1$ take $f(x)=2\lceil Mx\rceil-1$ for $x>0$, with $f(0)=0$ and positive integer $M$. Its defect is at most one. Just above $1-1/M$, its deviation from the endpoint calibration approaches two as $M$ increases. If the slope can be fitted from the whole band, the sharp uniform error is $\varepsilon$. All these results assume a uniform defect bound over the indicated continuum of leg pairs. [Finite-band fitting](#ou-clock-free-finite-calibration)

### Can noisy composition readings calibrate additive time? {#ou-observed-clock-composition-inverse}

`MODEL / ARGUED`. Normalize the raw readings and the finite time band to $[0,1]$. The increasing calibration $H$ fixes $0,1$ and has uniform bi-Lipschitz bounds $0<m<1<M$. The raw report from orthogonal composition is
$$
\Phi_H(y,z)=H^{-1}\!\bigl(\min\{H(y)+H(z),1\}\bigr).
$$
Reports saturate at the end of the band. If every raw report has absolute error at most $\epsilon$, the worst uniform calibration error is $\Theta(\epsilon)$.

For two compatible calibrations put $G=H_2\circ H_1^{-1}$ and $d=1-3M\epsilon$. In the first calibration's time coordinates, if $x+y\le d$, its raw report is at least $3\epsilon$ below saturation. Both candidates are therefore unsaturated. Applying the second calibration gives $|G(x+y)-G(x)-G(y)|\le2M\epsilon$. The preceding finite-band additive stability estimate gives $|G(x)-xG(d)/d|\le4M\epsilon$. Since $G(1)=1$, its Lipschitz bound extends the uniform estimate through the endpoint. For the lower bound, use $H_1(y)=y$ and $H_2(y)=y+a y(1-y)$. Their calibration gap is $a/4$, while clipping and inverse Lipschitz continuity bound the raw discrepancy by $O(a)$. For $a$ a small fixed multiple of $\epsilon$, the candidates can give the same midpoint reports.

Equal legs give only $D_2(y)=\Phi_H(y,y)$. Assume also $[H']_\alpha\le\Lambda$ with $\Lambda>0$ and $0<\alpha\le1$. Compatible candidates satisfy $|G(2x)-2G(x)|\le2M\epsilon$ for $2x\le d$. Writing $A=G'(0)$, iterating backward $k$ times and using $G(x)=Ax+O(x^{1+\alpha})$ gives
$$
|G(x)-Ax|\le C(2^k\epsilon+2^{-k\alpha})\qquad(0\le x\le d).
$$
Taking $2^k$ comparable to $\epsilon^{-1/(1+\alpha)}$ and using endpoint normalization gives worst-case error $O(\epsilon^{\alpha/(1+\alpha)})$.

For sharpness take $H_2(y)=y+a y\chi(y/\tau)\sin(2\pi\log_2 y)$, extended continuously at zero. The smooth cutoff $\chi$ is zero on $[0,1]$ and one on $[2,\infty)$, and $a$ is a small fixed multiple of $\tau^\alpha$. The perturbation derivative has amplitude $O(a)$ and $\alpha$-Hölder seminorm $O(a\tau^{-\alpha})$, so the calibration obeys the bounds. For unsaturated inputs $y\ge2\tau$, doubling preserves the sine factor. All other doubling defects are at most $O(a\tau)$, and $H_2(1/2)=1/2$ aligns the saturation points. Against $H_1(y)=y$, the calibration gap is at least $ca$ at a fixed interior point. Taking $a\tau$ comparable to $\epsilon$ gives the matching lower bound. Under the bi-Lipschitz prior alone, removing the cutoff and keeping a fixed small amplitude gives distinct calibrations with identical exact doubling reports.

### What changes when three equal legs are also recorded? {#ou-observed-clock-two-three-multiplicity}

`ARGUED`. Use only the two maps $D_q(y)=H^{-1}(\min\{qH(y),1\})$ for $q=2,3$, with the bi-Lipschitz bounds $0<m<1<M$. Let $\omega=\log_2 3-1$ and let $q_j$ be its continued-fraction denominators. Exact data determine the calibration uniquely. For sufficiently small positive noise, take $q_j\le\epsilon^{-1/2}<q_{j+1}$. The worst uniform error has order
$$
\min\{q_j^{-1},\,\epsilon q_{j+1}\}.
$$

Use the same $G,d$. For $t\le d$ both reports are unsaturated, so $|G(t)-qG(t/q)|\le2M\epsilon$. Set $f(u)=G(d2^{-u})/(d2^{-u})$. On fixed bounded $u$ intervals, shifts by $1$ and $\log_2 3$ each change $f$ by $O(\epsilon)$. On $[0,1]$ subtract $u(f(1)-f(0))$ and extend periodically to a Lipschitz function $F$. One tripling shift followed by at most two doubling shifts gives $|F(u+\omega)-F(u)|=O(\epsilon)$. For a convergent denominator $q_i$, the first $q_i$ orbit points differ from the uniform grid by at most $1/q_{i+1}$. Thus the oscillation of $F$ is at most $C(q_i\epsilon+q_i^{-1})$. Endpoint normalization gives $F(0)=1+O(\epsilon)$. Applying the doubling estimate toward smaller scales adds only a geometric sum of order $O(\epsilon)$. For positive noise take the better bound from $q_j,q_{j+1}$. In exact data let the denominator tend to infinity, since no positive powers of two and three agree.

For the lower bound use $H_2(y)=y[1+a\sin(2\pi q_j\log_2 y)]$, with $a$ a small fixed multiple of the claimed rate. Its derivative perturbation stays bounded because $aq_j$ is small, giving the same bi-Lipschitz bounds. Its doubling reports match the identity calibration exactly. Below tripling saturation the defect is bounded by $C a\|q_j\omega\|_{\mathbb R/\mathbb Z}$. At saturation, monotonicity bounds any discrepancy by the same order at $y=1/3$. Applying the inverse map bounds the raw tripling difference by $C a/q_{j+1}$, allowing common noisy reports. At $y=2^{-1/(4q_j)}$ the calibration gap is still of order $a$.

## Calibrating a translated chart from signed flux {#ou-chart-flux-translations}

Use the translated disks in the [Poisson clock experiments](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp).

`MODEL` Translating the chart disk changes the calibration for interpreting that arithmetic phase. Let its complex center be $c$ and its radius $R>0$. The region between the upper outer arc and the S-arc decreases strictly by inclusion as $p$ runs from zero to one. Its Hopf curvature flux therefore runs from the whole disk flux down to zero. Rotational invariance about the chart origin gives the whole flux as

$$
T_c=2J(|c|,R)=\pi(1-h),\qquad
h=\frac{1+|c|^2-R^2}{\sqrt{(1+|c|^2-R^2)^2+4R^2}}.
$$

A transverse direction identifies every interior split exactly when $R^2\le1+|c|^2$. At equality the disk maps stereographically to a hemisphere.

For a split-independent phase test, now pair the experiment at center $c$ and split $p$ with the one at center $-c$ and split $1-p$. Central inversion interchanges the complementary regions and preserves the curvature form. Their fiber angles add to $T_c$, so in the detector coordinate $j\mapsto1,\ k\mapsto i$ their product is $e^{-2iT_c}=e^{2\pi i h}$. Since $|h|<1$, this product equals one precisely at $R^2=1+|c|^2$. For a test coordinate $\rho=\beta+i\gamma$ with $R=|(\rho-1)/\rho|$ and $\beta<1/2$, an offset of magnitude $\sqrt{1-2\beta}/|\rho|$ gives that same reading. For example $\rho=1/4+2i$ gives $R^2=73/65$ and $|c|^2=8/65$. Thus using unit product to identify the critical line also requires calibrating the center. The example specifies a complex test point.

`MODEL` Four fixed translations suffice to calibrate an unknown planar chart center $c$ and radius $R$ from **signed fiber phases**. At each known displacement $z$, compare the two outer semicircles using the same S-arc as the intermediate reference. Adding the two complementary fluxes removes the split and gives the full disk phase $e^{-iT}$. Since $0<T<2\pi$, this phase determines $T$. With $h=1-T/\pi$ form the reading

$$
Y(z)=\frac{2h}{\sqrt{1-h^2}}=\frac{1+|c+z|^2-R^2}{R}.
$$

Take $z=0,\ell,-\ell,i\ell$ with known $\ell>0$. The second difference $Y(\ell)+Y(-\ell)-2Y(0)=2\ell^2/R$ determines $R$. The difference of the two horizontal readings then gives $\Re c$, and $Y(i\ell)-Y(0)$ gives $\Im c$.

`ARGUED` Four is the minimum for a fixed translation design covering all centers and radii. For any three noncollinear placements write $z=o+w$, where $|w|=r$ is their common circumradius. Fix $v=(c+o)/R$ with $|v|>1$. All three readings can then be written as $2v\cdot w+(1+r^2)/R+(|v|^2-1)R$. Thus two distinct positive radii with product $(1+r^2)/(|v|^2-1)$ give identical data after choosing $c=Rv-o$ for each. Three collinear placements admit a mirror ambiguity. For an exact example, the placements $0,1,i$ give identical readings at $(c,R)=(0,1/2)$ and $(c,R)=((5+5i)/2,3)$. The additional placement $-1$ separates them. This use of phase requires a signed fiber reference or independent knowledge of the phase branch.

`MODEL` In the same complex detector coordinate each translated whole-circle reading gives $e^{-2iT(z)}=e^{2\pi i h(z)}$. Four adaptively chosen placements recover the center and radius in exact data, even without a fiber reference. Start at $0,1,i$. Each phase admits at most two lifts $h\in(-1,1)$. For each lift triple compute $Y$ as above. Differences of the three readings determine $v$ in the circumcircle formula, and its constant term gives a quadratic in $R$ with at most two positive roots. This leaves at most 16 candidate charts. Choose a fourth translation far enough for every candidate to have $h>0$. There the phase distinguishes all distinct $Y$ values. The equality of $Y$ for any pair of distinct candidate charts describes a circle, a line, or the empty set. Choose the translation outside their finite union. This design needs exact phases and allows arbitrarily large translations.

`ARGUED` Three adaptive placements cannot work for all charts, even with the full signed flux. Give the first two distinct placements the same reading $Y=L>0$. In coordinates with placements $(\pm d/2,0)$ the consistent centers $(0,y)$ have radii satisfying $y^2=R^2+LR-1-d^2/4$, with one positive $R(y)$ for each real $y$. The first two readings fix the third placement $(u,b)$. Its excess over $L$ is $g(y)=(D+2by)/R(y)$, where $D=u^2+b^2-d^2/4$. For $b=0$ the two center signs agree in every reading. Orient the vertical axis so that otherwise $b>0$. The limits of $g$ at the two ends are $-2b$ and $2b$. Its leading corrections there are $(D-bL)/|y|$ and $(D+bL)/|y|$, respectively. Since $bL>0$, at least one tail extends beyond the interval between the limits. A continuous injective real function would be strictly increasing between those limits. Thus two charts give an identical three-reading history. Repeated placements add no information.

## Inferring the clock rate from splits of an S-arc {#ou-s-arc-clock-calibration}

Consider the complementary semicircles in the [same clock experiment](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp).

`ARGUED` Conversely, which clocks make every S-arc take the same time as the outer semicircle? Suppose a semicircle reading depends only on its radius $r$ and its direction of bending. Write the two nonnegative readings as $T_+(r),T_-(r)$ and add readings when arcs join. Every pair of positive radii must obey $T_+(r+s)=T_+(r)+T_-(s)$. Exchanging $r,s$ shows that $T_+-T_-$ is a constant $C$, so $T_-$ is additive. A nonnegative additive function is monotone, and rational approximation gives $T_-(r)=Kr$, $T_+(r)=Kr+C$ with $K,C\ge0$. Requiring the mirrored split to give equal times forces $C=0$. If the local reading per unit arclength depends only on signed curvature, its value at all nonzero curvatures is therefore $K/\pi$. If it can also depend on the tangent angle $\theta$ relative to the observer, the density $1+\eta\cos(2\theta)$ with $|\eta|<1$ gives the same total as unit density on every semicircle. These experiments then leave the pointwise rate undetermined.

For continuous semicircle readings, at each radius it suffices to test the equal split, its mirror, and a split with radii in the ratio $1:2$. The first two give a common reading $T$ for both bend directions and $T(2r)=2T(r)$. The third gives $T(3r)=3T(r)$. Thus $T(r)/r$ is a continuous function of $\log r$ with incommensurable periods $\log2,\log3$, forcing it to be constant. Finite precision can leave a large uncertainty in the rate. For a reference radius $r_0>0$, take $T(r)/r=1+\tfrac14\sin(2\pi\cdot665\log_2(r/r_0))$. The equal split is exact. The absolute $1:2$ split residual divided by $3r$ has a `CERT` upper bound below $0.000100$ over all scales, even though the normalized rate can depart from $1$ by $1/4$.

An independent smoothness calibration makes the split tests quantitatively informative. Write $x=\log_2(r/r_0)$ and $h(x)=T(r)/r$. Assume exact equal splits in both mirror orientations and a Lipschitz constant at most $1$ for $h$ in this scale coordinate, measured in octaves. Set $\alpha=\log_2 3$ and allow an absolute normalized residual $\delta=10^{-4}$ in the one-to-two split, so $|h(x+\alpha)-h(x)|\le\delta$. A `CERT` enclosure places the sharp peak-to-trough bound over all admissible clocks between $0.01037500432693$ and $0.01037500432694$.

`ARGUED` Both calibrations enter the bound. Exact halving makes $h$ periodic with period $1$. Taking $k$ steps of the rotation by $\alpha$ around the scale circle costs at most $|k|\delta$ in reading difference. The smoothness calibration bounds the remaining difference by the circular distance to the target $u$. Thus the largest possible reading difference at separation $u$ is

$$
D(u)=\inf_{k\in\mathbb Z}\bigl(|k|\delta+\|u-k\alpha\|_{\mathbb R/\mathbb Z}\bigr).
$$

The norm here is distance to the nearest integer. The function $D$ itself satisfies both calibrations and vanishes at the origin. Adding a positive constant gives a positive clock attaining this variation. Maximizing the finite envelope for $|k|\le180$ interval by interval gives an upper bound below $181\delta$, so more distant terms cannot improve it. `MODEL` The units and size of the smoothness bound are experimental inputs to this recovery precision.

`MODEL` If the clock rate per unit arclength is a positive function $w$ of position in the plane, the same S-arc can measure its spatial gradient. At disk center $z$, let the unit vector $e$ point along the diameter and the perpendicular unit vector $n$ point toward the outer semicircle. Use the same inner radii $pR,(1-p)R$, the first semicircle on the $n$ side and the second on the opposite side. Subtract the sum of their readings from the outer arc's $\int w\,ds$. Length and the first moment along $e$ cancel. The first moment along $n$ of an upper semicircle of radius $r$ is $2r^2$. For each fixed $0<p<1$ and twice continuously differentiable $w$, the difference is therefore $4(1-p)R^2\,\partial_n w(z)+O(R^3)$. Repeat at every center with two nonparallel normals. Exact timing agreement on all sufficiently small arcs then forces $w$ to be constant on a connected region.

`ARGUED` A single fixed orientation also has a precise interpretation. The first moment gives $\partial_n w=0$ everywhere. The outer arc's second tangential moment exceeds that of the inner pair by exactly $\pi p(1-p)R^3/2$. The next Taylor term thus gives $\partial_e^2 w=0$, making $w$ an affine function of the tangential coordinate. Conversely, every such positive affine function gives equal times on every S-arc in that orientation, by the exact agreement of lengths and first tangential moments. This inference uses an isotropic reading density depending only on position. For direction-dependent clocks the invisible angular harmonics described above are still possible.

### Comparing planar pointers at three ordered addresses {#ou-three-ordered-planar-pointers}

`MODEL` Prescribe a planar pointer readout for the outer semicircle and the S-arc at equal elapsed times. A gyroscope retaining both oriented components can calibrate itself from address readings in one mounting. Consider the planar outer semicircle and the two-semicircle S-arc traversed at the same arclength rate. Index six gate signs by the primes $2,3,5\mid7,11,13$, with address equal to the product of the positively signed primes. For $m=(s_2s_3+s_7s_{11}s_{13})/2$, addresses $2,1,7$ give $m=-1,0,1$ in order. At one setting take $C(x)=(1+ix)/(1-ix)$ and calibrate the ideal pointer to $C(z+md)$, where $z=1/14+b$, $|b|\le1/8$. The model takes the address-to-pointer law and the path-specific steps as calibration inputs, with $d=1/56$ on the outer semicircle and $d=1/28$ on the S-arc. The three readings share an unknown planar translation, an orthogonal mounting and a positive gain. For the ordered observations $P_-,P_0,P_+$, put $V=P_+-P_-$ and $D=P_+-2P_0+P_-$. Clearing the denominators in $C(x)=2/(1-ix)-1$ gives $V/D=(-z-i)/d$ for an orientation-preserving mounting, and its complex conjugate for a reversing mounting. In real coordinates the two parameters are given by
$$
d=\frac{D\cdot D}{|\det(V,D)|},\qquad z=-\frac{V\cdot D}{|\det(V,D)|}.
$$
Any two ordered pairs of distinct points are related by a planar similarity, so two addresses cannot determine the step under an unrestricted positive gain. [Planar calibration and error margins](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7319972428) · [Rational check with dot products and areas](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7320081330)

If the instrument first averages all 64 uniformly chosen addresses at each setting, the multiplicities of $m=-1,0,1$ are $16,32,16$. For example, take all arguments zero at a central setting and arguments $\pm md$ with $z=0$ at the two outer settings. The central mean is $(1,0)$ and both outer means are $(1/(1+d^2),0)$. The outer horizontal coordinates are $3136/3137$ for the semicircle and $784/785$ for the S-arc. Keep all three semicircle gains equal to one. Giving the S-arc unit central gain and outer gain $3140/3137$ makes the three population readings coincide. This construction allows gain to drift between settings. The preceding three-address inversion uses a common gain at a single setting.

## Integrating a fixed spherical reference along a right corner {#ou-spherical-reference-arc-integral}

Use the quaternion-sphere comparison and endpoint transport of the [arc experiment](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp).

Let $b$ be the right-angle vertex, and take perpendicular unit tangents $u,v\in T_bS^3$. For $0<\epsilon\le\pi/2$, write $c=\cos\epsilon$, $s=\sin\epsilon$, $x=cb+su$, and $z=cb+sv$. Each leg of the broken route has length $\epsilon$. The direct short arc has length $d=\arccos(c^2)=2\arcsin(s/\sqrt{2})$, since $\langle x,z\rangle=c^2$. The routes share the endpoint reading $\kappa(x,z)=(1+c^2)/2$.

Choose a fixed reference state $p\in S^3$ and accumulate its reading along spatial arclength, $J_p(\gamma)=\int_\gamma\kappa(p,q)\,ds$. The arclength metric is recovered from $d_{S^3}(x,y)=\arccos(2\kappa(x,y)-1)$. For a short arc of length $0<\alpha<\pi$ with endpoints $a,h$, integrating the unit-speed great-circle parametrization gives $\int_\gamma q\,ds=\tan(\alpha/2)(a+h)$, hence $J_p(\gamma)=(\alpha+\tan(\alpha/2)\langle p,a+h\rangle)/2$. Let $\Delta_p$ be the broken-route reading minus the direct-route reading and set $Q=\sqrt{1+c^2}$. Applying the arc formula gives

$$
\begin{aligned}
L&=2\epsilon-d,\\
A&=2s(1-c/Q),\qquad B=(1-c)-s^2/Q,\\
D&=A b+B(u+v),\qquad
\Delta_p=\frac{L+\langle p,D\rangle}{2}.
\end{aligned}
$$

Here $D$ is the difference of the vector arclength integrals, using $\tan(d/2)=s/Q$. With $p=b$ and $\epsilon=\pi/2$, the exact difference is $\Delta_b=1+\pi/4$. Hold the triangle's tangent frame and the probe fixed. Expanding $L=(2-\sqrt{2})\epsilon+\sqrt{2}\epsilon^3/12+O(\epsilon^5)$ and using $A=sL'$ gives

$$
\begin{aligned}
\Delta_p
&=\frac{2-\sqrt{2}}{2}(1+\langle p,b\rangle)\epsilon+O(\epsilon^2),\\
\Delta_{-b}
&=-\frac{\sqrt{2}-1}{6}\epsilon^3+O(\epsilon^5).
\end{aligned}
$$

The vertex probe therefore distinguishes arbitrarily small triangles of this kind. The antipodal probe first registers a difference at cubic order. The complete blind set is given by $\langle p,D\rangle=-L$. This affine hyperplane cuts $S^3$ in a two-sphere because $0<L<A\le\lVert D\rVert$. Indeed, $L'=2(1-c/Q)>0$ and $A=sL'$. Differentiating gives

$$
(A-L)'=\frac{2(1-c)}{Q^3}\left(1+c-\frac{Q^2}{Q+c}\right)>0
\qquad (0<\epsilon<\pi/2),
$$

since $Q^2\le 1+c\le Q+c$. The difference starts at zero at $\epsilon=0$, and continuity includes $\epsilon=\pi/2$. In the octant example the blind condition reduces to $\langle p,b\rangle=-\pi/4$.

A reading-preserving change of frame $g$ preserves arclength, so transforming the entire path and reference state together gives $J_{gp}(g\gamma)=J_p(\gamma)$ and carries the blind set with them. For example, the unit-quaternion map $g(q)=rqt^{-1}$ also preserves the heap and satisfies $T_{gx,gy}(gw)=gT_{xy}(w)$. Choosing a different physical probe can change the difference. With the same probe throughout, the arc integral is additive on concatenation, so a common prefix and suffix cancel exactly in the difference.

## Angular readings of a homogeneous clock {#ou-clock-homogeneous-shapes}

`ARGUED` If only a few right-triangle shapes can be prepared, which ones identify this clock? Work first in a single tangent plane. Assume a positive continuous reading away from the origin, homogeneous of unknown degree $p$, and allow every orientation. In polar coordinates write $T(r,\theta)=r^p h(\theta)$. Equal clock readings for the direct displacement and two orthogonal legs of equal length give

$$
2^{p/2}h(\theta+\pi/4)=h(\theta)+h(\theta+\pi/2).
$$

Integration over a full turn forces $p=2$ since the angular mean is positive. Along eight directions separated by $\pi/4$ the successive differences of $h$ are then equal. Going around the circle forces that difference to vanish. The equal-leg test therefore allows precisely the positive $\pi/4$-periodic angular functions, including $h=1+\epsilon\cos(8\theta)$ for $0<\epsilon<1$.

Add one right-triangle shape with first and second leg lengths in the ratio $2:1$. The equal-leg test has already made $h$ equal on the two leg directions. The new comparison gives $h(\theta+\delta)=h(\theta)$ with $\delta=\arctan(1/2)$. If $\delta/\pi$ were rational, $e^{2i\delta}$ would be a root of unity and $2\cos(2\delta)=6/5$ would be a rational algebraic integer, a contradiction. Integer iterates of this rotation are therefore dense. Continuity makes $h$ constant. Under these assumptions two shapes tested in all orientations determine the quadratic clock up to one positive scale. Homogeneity needs independent calibration. For instance, $T(r)=r^2[1+\epsilon\cos(2\pi\log r/\log\sqrt2)]$, extended by zero at the origin, passes every equal-leg test at every scale.

## Testing both mirror orientations on a disk {#ou-clock-local-mirrors}

`ARGUED` Measuring both mirror orientations lets the readings determine homogeneity as well. Let $F(r,\theta)$ be a continuous nonnegative displacement reading on a disk in the tangent plane, with $F(0)=0$. In every direction and at every scale at which all three displacements stay in the disk, require equal direct and accumulated readings for the isosceles right triangle and both mirrored $2:1$ right triangles. Put $f(r,\theta)=F(r,\theta)/r^2$. The equal-leg comparison gives

$$
f(r,\theta)=\bigl[f(r/\sqrt2,\theta-\pi/4)+f(r/\sqrt2,\theta+\pi/4)\bigr]/2.
$$

Collect eight directions spaced by $\pi/4$ in a vector. The operator $P$ averaging the two neighbors in this formula preserves their sum. After $m$ inward iterations that sum still equals its initial value. Nonnegativity thus bounds all eight entries uniformly at every smaller radius in this sequence. On discrete Fourier mode $\ell$ the eigenvalue of $P$ is $\cos(\ell\pi/4)$. Applying $P^m$ to the innermost vector recovers the initial readings. As $m\to\infty$ only constant and alternating modes can survive. Hence $f(r,\theta+\pi/2)=f(r,\theta)$, and applying the equal-leg scaling twice gives $f(2r,\theta)=f(r,\theta)$.

For the two mirror orientations take $\delta=\arctan(1/2)$. The normalized readings on the two legs now agree, giving $f(\sqrt5r,\theta\pm\delta)=f(r,\theta)$. Thus the angular reading at each radius has period $2\delta$. The preceding irrational-angle calculation and continuity give isotropy. The radial function now has multiplicative periods $\sqrt2,\sqrt5$. Their logarithms have irrational ratio since otherwise positive integer powers of $2$ and $5$ would agree. Local data suffice. In logarithmic radius first extend the function from the half-line to the whole line by its period $\log\sqrt2$. Translating any pair of arguments back into the original half-line shows that $\log\sqrt5$ remains a period. Dense periods force constancy, so $F(r,\theta)=cr^2$ on the disk, with $c\ge0$. The experiment requires access to arbitrarily small scales. Signed directed readings can retain a linear term, since every real linear functional satisfies all these composition relations exactly.

## Resolving anisotropy at finite precision {#ou-clock-precision-harmonics}

`ARGUED` How sensitive is exact two-shape uniqueness to timing error? Fix $0<\varepsilon<1$, take a positive integer $k$, and set

$$
F_k(r,\theta)=r^2[1+\varepsilon\cos(8k\theta)].
$$

Every clock passes the equal-leg test exactly at every radius and orientation. For the $2:1$ test and its mirror, divide the composition residual by the squared direct displacement $5r^2$. Its maximum absolute value over all orientations is $2\varepsilon|\sin(4k\delta)|$ in both cases, with $\delta=\arctan(1/2)$. Yet on the unit circle the maximum deviation from the best constant is exactly $\varepsilon$. For any integer $Q\ge1$, place the fractional parts of the multiples of $4\delta/\pi$ by $0,1,\ldots,Q$ into $Q$ equal bins. Two share a bin, giving $1\le k\le Q$ for which the normalized residual is at most $2\pi\varepsilon/Q$. Even testing all orientations, small residuals for these two shapes alone give no small uniform bound on clock anisotropy.

An independently calibrated angular bandwidth gives a quantitative bound. Suppose the angular profile $h$ of the normalized reading passes the equal-leg test exactly and contains only modes $e^{i8k\theta}$, $|k|\le b$, for an integer $b\ge1$. Use the normalized root mean square norm on the circle and suppose the $2:1$ residual satisfies $\|h(\cdot+\delta)-h\|_2\le\eta$. Parseval's identity gives

$$
\|h-\bar h\|_2\le\frac{\eta}{\min_{1\le k\le b}2|\sin(4k\delta)|}.
$$

The denominator is positive at each known finite bandwidth. A single weakest harmonic attains the bound.

`ARGUED` Once equal-leg symmetry and an angular bandwidth $b$ have been calibrated independently, how many signed $2:1$ residual readings suffice to test isotropy? Write $x=8\theta$ and express $h(\theta+\delta)-h(\theta)$ as $R(x)$. This is a real trigonometric polynomial of degree at most $b$ with zero constant term. Its values on the nodes $x_j=2\pi j/(2b+1)$ sum to zero. Measure any $2b$ of these signed values. The remaining value is the negative of their sum. Discrete Fourier inversion recovers all of $R$, and the preceding translation operator then recovers $h-\bar h$. Fewer than $2b$ predetermined scalar comparisons cannot test all such clocks. The residual space has real dimension $2b$, and each reading supplies one linear equation. Translation minus the identity is invertible on these modes, and an additive constant makes the corresponding angular clock positive.

If each of the $2b$ measured residuals has absolute value at most $\eta$, the normalized root mean square residual around the entire circle satisfies $\|R\|_2\le\sqrt{2b}\,\eta$. The discrete mean of $|R|^2$ on these nodes equals its circle mean exactly. The omitted residual is at most $2b\eta$ in magnitude, giving the bound. Prescribe $\eta$ at every measured point and $-2b\eta$ at the omitted one. The unique trigonometric interpolant attains the bound. This count is for signed readings and assumes a rotatable preparation frame and a calibrated angular bandwidth.

`ARGUED` Some instruments can calibrate a maximum rate $L$ of change of their angular reading. Retain equal-leg symmetry and degree-two homogeneity, so $h$ is an $L$-Lipschitz function on an angle circle of circumference $P=\pi/4$. Put $\delta=\arctan(1/2)$ and make $N\ge1$ successive $2:1$ comparisons starting at $j\delta$, where $0\le j<N$. If each residual vanishes, all $N+1$ nodes modulo $P$ share a reading. Put the nodes in circular order and let $g_1,g_2$ be the two largest gaps. Over all positive readings consistent with these data, the worst error from the best constant is exactly

$$
\sup_h\inf_c\|h-c\|_\infty=\frac L4(g_1+g_2).
$$

Identify all nodes to a single point. Each gap becomes a circle with its endpoints joined. For points on different circles, their readings differ by at most $L$ times the sum of their shorter arc lengths to the common point. On one circle the difference is at most $L$ times half its circumference. Put a positive triangular profile of slope magnitude $L$ in the largest gap, a negative one in the second largest, and a constant elsewhere. Shifting all readings up to make them positive attains the full oscillation. The best constant lies midway between the extrema. For example, at $N=16$ the worst best-constant error is about $0.03299L$.

If the absolute residual of each comparison is at most $\eta$, the sharp bound still has a geometric description. Give each circular arc cost $L$ times its length and join each compared pair of nodes by a bidirectional edge of cost $\eta$. Write $d$ for shortest-path distance with these costs. Every admissible reading satisfies $|h(u)-h(v)|\le d(u,v)$. Conversely, choose an endpoint $u_*$ of a diameter. The function $h(v)=C+d(u_*,v)$ satisfies every rate and comparison constraint and is positive for $C>0$. Hence half the diameter in this distance is the worst error from the best constant. This conclusion requires an independent calibration of $L$.

## Fitting the logarithmic clock on a finite band {#ou-clock-free-finite-calibration}

`ARGUED` For spherical right triangles, use $x=-\log\cos a$ so that the direct coordinate is the sum of the two leg coordinates. Suppose the nonnegative reading $f$ on $[0,L]$ has $f(0)=0$ and every pair with $x+y\le L$ obeys the composition defect bound $|f(x+y)-f(x)-f(y)|\le\varepsilon$. When the scale $K\ge0$ can be fitted from the whole band, its best uniform fitting error is

$$
E_*=\sup_{0<x,y\le L}\frac{|yf(x)-xf(y)|}{x+y}\le\varepsilon.
$$

The error budget $E$ permits a slope in $[(f(x)-E)/x,(f(x)+E)/x]$ at each $x>0$. All these intervals meet exactly when each lower endpoint is at most every upper endpoint. This gives the displayed formula, with a nonnegative slope because all the upper endpoints are nonnegative.

For any two coordinates $0<x\le y\le L$, let $g$ be their greatest common scale if $y/x$ is rational, and set $g=0$ otherwise. The sharp two-reading bound is $|yf(x)-xf(y)|\le\varepsilon(x+y-2g)$. Write $y=qx+r$. Repeated addition costs at most $q\varepsilon$ for $r>0$, and $(q-1)\varepsilon$ for $r=0$. Replacing the pair by $(r,x)$ gives a weighted cost of $qx\varepsilon=(y-r)\varepsilon$ at each step, with one extra $x\varepsilon$ saved in the terminal step. These costs telescope. In the irrational case the residual tends to zero since the remainders shrink and $0\le f\le f(L)+\varepsilon$.

For $x=mg$, $y=ng$ with coprime $m<n$, take $\alpha g=j/n$ with $mj\equiv-1\bmod n$. The clock $f(z)=\varepsilon(1+2\lfloor\alpha z\rfloor)$ for $z>0$ has the required defect and attains the pair bound. For an irrational ratio, choose $\alpha y$ integral and the fractional part of $\alpha x$ arbitrarily close to one. The resulting pair error approaches its bound. The free-fit constant $\varepsilon$ is also sharp for continuous nondecreasing readings. For $f(z)=\varepsilon\min(z/\delta,1)$ with $0<\delta<L$, the best uniform error is $\varepsilon(L-\delta)/(L+\delta)$, using the readings at $\delta$ and $L$. [Proof and attaining clocks](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7290914353)

## Classifying signed readings {#ou-clock-signed-shapes}

`ARGUED` A directed projection such as $F(x,y)=x$ is exactly additive for both right triangles and their mirror orientations. Fix any $R>0$ and let $F$ be real and continuous on the punctured disk $0<r<R$. Impose the composition tests for the isosceles triangle and both mirrored $2:1$ triangles in every orientation and at every scale for which all three displacements lie in the disk. The possible readings are exactly

$$
F(x,y)=c(x^2+y^2)+u x+v y,\qquad c,u,v\in\mathbb R.
$$

To see which directional components survive, take the angular Fourier coefficient $A_m(r)=(2\pi)^{-1}\int_0^{2\pi}F(r,\theta)e^{-im\theta}\,d\theta$ for each integer $m$. The equal-leg comparison gives $A_m(\sqrt2 r)=2\cos(m\pi/4)A_m(r)$. Applying it twice gives $A_m(2r)=d_m A_m(r)$ with $d_m=4\cos^2(m\pi/4)$. Place the leg of length $2r$ along $\theta$ and the leg of length $r$ along $\theta\pm\pi/2$ in the two mirror orientations. The Fourier coefficients of the two composition identities satisfy

$$
e^{\pm im\delta} A_m(\sqrt5 r)
=(d_m+e^{\pm im\pi/2})A_m(r),\qquad \delta=\arctan(1/2).
$$

For even $m$ the factor in parentheses has the same value for both signs, either $5$ or $-1$. A nonzero coefficient requires $e^{2im\delta}=1$. Since $\delta/\pi$ is irrational, $m=0$. For odd $m$ one has $d_m=2$. Write $s=\sin(m\pi/2)=\pm1$. The ratio of the two factors is $(2+is)/(2-is)=e^{2is\delta}$. A nonzero coefficient therefore requires $(m-s)\delta$ to be an integer multiple of $\pi$, forcing $m=s=\pm1$. For any target radius $0<\rho<R$, apply the comparison at $r=\rho/\sqrt5$ to eliminate all other modes at $\rho$.

For $m=0$ the normalized coefficient $A_0(r)/r^2$ is invariant under scaling by $\sqrt2$ and $\sqrt5$. For $m=\pm1$ the two equations multiply the coefficient by $\sqrt2$ and $\sqrt5$, respectively, so $A_{\pm1}(r)/r$ is invariant under both scalings. The two logarithmic periods have irrational ratio. The extension in logarithmic radius above makes each normalized coefficient constant. A continuous function on each circle is determined by its Fourier coefficients. Combining the two conjugate first harmonics gives the real linear term $ux+vy$. Conversely, a linear functional adds for all displacements, and squared length adds for orthogonal displacements, so every reading in the formula passes the tests.

Each solution extends continuously to zero at the origin. Taking half the difference $[F(x,y)-F(-x,-y)]/2$ extracts $ux+vy$. If all readings in a punctured neighborhood of the origin are nonnegative, a nonzero linear term would dominate the squared length for small displacements in the opposite direction. Thus $u=v=0$ and $c\ge0$.

## How far can a resampled variance hide a signed-clock difference? {#ou-clock-random-variance-moment-bound}

`ARGUED` Let $A=\ell_1+\ell_2>D=|\ell_1-\ell_2|\ge0$ for two positive leg lengths. One signed clock is equally likely to be $\pm A$. The two-read clock is equally signed at each magnitude and assigns probability $1-q$ to magnitude $A$ and $q>0$ to $D$. At scale $\epsilon$, add independent Gaussian noise with variance $1+\delta\epsilon^2$. Each record draws a new independent $\delta$ from an unknown law on $[-c,c]$. The two preparations can use different laws. Compare errors uniformly over each preparation's allowed variance laws.

Put $v=\epsilon^2u^2/2$, $C_A(v)=\cosh(A\sqrt{2v})$ and $C_D(v)=\cosh(D\sqrt{2v})$, interpreted by their entire power series. Removing the standard Gaussian factor from the observed moment generating functions leaves

$$
F_A(v)=C_A(v)M_A(v),\qquad F_B(v)=[(1-q)C_A(v)+qC_D(v)]M_B(v),
$$

where $M_A,M_B$ are the variance-parameter moment generating functions. They are entire for bounded $c$. Equality of the observed laws would extend the equality $F_A=F_B$ to all complex $v$. At $v_0=-\pi^2/(8A^2)$ the factor $C_A$ is zero, while $C_D(v_0)=\cos(D\pi/(2A))>0$ and $M_B(v_0)>0$. The exact signed-clock laws therefore differ at any bounded variance half-width.

For finite moments the width can trade off against the order. A standard Brownian motion started at $D$ has exit time $\tau$ from $(-A,A)$ with Laplace transform $C_D(v)/C_A(v)$ for $v\ge0$. This follows from solving $f''=2vf$ with value one at both boundaries. Let $W$ be zero with probability $1-q$ and have the law of $\tau$ with probability $q$. For any finite $k$, positive Gaussian quadrature gives a finite law $\widetilde W$ on $[0,L]$ with the same first $k$ moments. Take $c=L/2$, $\delta_B=c$, and $\delta_A=c-\widetilde W$. The exit-time identity now makes $F_A,F_B$ agree through $v^k$, giving exact matching through order $2k$ in the noisy clock. For equal legs and $q=1/4$, a two-node rule matches through order six at sufficient $c\simeq4.9698775$.

For a fixed $c$, the first unattainable match gives the trial order. Let $S_A(k),S_B(k)$ be the feasible vectors with entries $\epsilon^{-2j}\mathbb E H_{2j}(Y)$ for $1\le j\le k$, using probabilists' Hermite polynomials. The generating functions make entry $j$ equal to $(2j)!2^{-j}[v^j]F_A(v)$ or its $B$ counterpart. The sets are compact and convex because these coordinates are affine functions of the moments of a probability law on $[-c,c]$. There is a first finite $k$ for which the sets are disjoint. Otherwise compactness of the allowed law pairs would produce a pair matching every coefficient, contradicting the spectral zero.

Among pairs matching the first $k-1$ coordinates, let $\Delta$ be the smallest absolute gap at coordinate $k$. Compactness and disjointness give $\Delta>0$, and convexity fixes the sign of the gap. The first trial count for target error $\Phi(-z)$ is $4(2k)!z^2\epsilon^{-4k}/\Delta^2$. For the upper bound, separate the compact convex difference set from the point a distance $\xi>0$ below its nearest positive intersection with the last coordinate axis. The separating normal has a positive last coefficient and can be normalized to one. Its Hermite score weights coordinate $j$ by $\epsilon^{2(k-j)}$, yielding a mean gap at least $(\Delta-\xi)\epsilon^{2k}$ and limiting variance $(2k)!$. The scalar normal threshold gives the upper bound as $\xi\downarrow0$. A fixed pair attaining $\Delta$ gives the matching lower bound. Its single-reading chi-squared distance has leading term $\epsilon^{4k}\Delta^2/(2k)!$, from the first unmatched Hermite coefficient, and the independent likelihood ratio gives the normal error limit.

## How do native words prepare the two shapes? {#ou-two-shape-native-preparation}

`CERT` Start from a rational homogeneous spinor $q=(1,t,\sigma s,\sigma ts)$, normalize for observation, and choose $\sigma=\pm1$. Apply the $i$ and $j$ half-turns in order using conjugating gate words $(1,33)$ and $(1,65)$. The $k$ half-turn word $(1,14)$ gives the direct endpoint. Prescribe a short round great-circle arc between consecutive half-turn endpoints. The normalized endpoint inner products of the three arcs are

$$
A=\frac{1-s^2}{1+s^2},\qquad B=\frac{1-t^2}{1+t^2},\qquad C=AB .
$$

Thus the middle spherical angle is exactly right, with leg lengths $2\arctan s$ and $2\arctan t$. Take rational $0<t<1/4$. Choosing $s=t$ gives equal legs, while $s=2t/(1-t^2)$ gives the exact angular length ratio $2:1$ since $\arctan s=2\arctan t$. Sending $t$ to zero produces arbitrarily small native preparations of both shapes near the identity spinor. Flipping $\sigma$ reflects the $j,k$ coordinates and reverses the relative orientation of the two legs in the limiting tangent plane. This family alone supplies one set of directions in a calibrated plane. Applying the preceding classification to a direction-sensitive clock further requires rotating the preparation frame relative to the clock and comparing across all orientations. The observed duration here belongs to a prescribed arc between endpoints. Individual instruction durations are a separate observable. [Native half-turn calculation](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-halfturn-spinor-corner).

## Recovering the local metric from native gate circuits {#ou-three-circuit-metric-recovery}

The [three timed circuits](appendix-a-hopf-fiber-clocks.md#ou-fiber-clock-local-metric) start at the same spinor. Their separately timed legs give six directions for probing a symmetric form.

`CERT` Prepare the same spinor $w+ri$ and repeat one native gate three times, recording the duration of each leg. For addresses $1,14,33$ the imaginary axes run through

$$
(i,k,j,i),\qquad(i,-j,-k,i),\qquad(i,-j,k,i).
$$

Direct multiplication of the two rotors verifies these signs. As $r\downarrow0$, the short round segment from axis $e$ to $e'$ has round angle $\alpha=\arccos(1-r^2)$ and its unit tangent tends to $(e'-e)/\sqrt2$. Together the three settings probe the six unoriented lines obtained by taking the sum and difference of each pair of coordinate axes.

`ARGUED` Allow the timing metric at the identity spinor to be any positive definite symmetric matrix $G$. Assume the metric is continuous, paths follow the prescribed short round arcs, and their common metric speed $v$ is calibrated. For distinct unit axes $e_b,e_c$ let $L_{bc}^\pm$ be the limits of $(vT/\alpha)^2$ along $(e_b\pm e_c)/\sqrt2$. Then

$$
S_{bc}=L_{bc}^++L_{bc}^-=G_{bb}+G_{cc},\qquad
G_{bc}=(L_{bc}^+-L_{bc}^-)/2 .
$$

For example, $G_{ii}=(S_{ij}+S_{ik}-S_{jk})/2$, and cycling indices gives the other diagonal entries. The cross terms test whether the proposed horizontal plane is orthogonal to the fiber. With speed known only to be common, the readings determine $G/v^2$. Within the class of settings that repeat one conjugating gate fixing the identity from this same preparation, any two settings cover at most five lines. Each line supplies a linear observation, and at most five equations leave room for a small perturbation of a positive definite matrix. Three settings are minimal in this experiment class for identifying general $G$. Retaining only the total circuit durations also loses information. For example, any diagonal matrix and the matrix obtained by interchanging two of its unequal diagonal entries have the same normalized total-time limits on these circuits.

`ARGUED` Use the reconstructed local metric to test equal time for one direct arc and two orthogonal legs. Start at $w+ri$ and apply addresses $65,910$ in order. The intermediate point is $w+rj$ and the endpoint is $w-ri$. Take the short round arcs between successive vertices and compare with the direct short arc between the two endpoints at the same speed. The direct arc is a separately prescribed experimental path. On shrinking to the identity spinor, the two oriented displacements divided by $r$ tend to $j-i,-i-j$. They are orthogonal in the round frame. Let $K$ be the ratio of the largest to smallest eigenvalue of $G$ on their plane. If $G$ is continuous and positive definite and both routes use a common metric speed, then

$$
\lim_{r\downarrow0}\frac{T_{\rm via}}{T_{\rm direct}}
=\frac{\|i-j\|_G+\|i+j\|_G}{2\|i\|_G}
\ \ge\ \sqrt{1+1/K}.
$$

Decompose $j=t i+h$ with $h$ orthogonal to $i$ in $G$. Apply convexity of $x\mapsto\sqrt{x^2+\|h\|_G^2/\|i\|_G^2}$ at $1\pm t$. Also $\|h\|_G^2\ge\lambda_{\min}$ since the round length of $j-ti$ is at least one. The bound is attained when $i$ and $j$ are eigenvectors of the largest and smallest eigenvalues, respectively.

If the two legs are also orthogonal in the timing metric, their length ratio lies between $1/\sqrt K$ and $\sqrt K$. The Pythagorean identity improves the sharp lower bound to $(1+\sqrt K)/\sqrt{1+K}$, attained with the two legs along the principal axes. For this microarc a bounded condition number in a positive definite local metric thus leaves a relative time gap as the paths shrink. Changing the clock law changes the conclusion. For example, the maximum norm on the tangent plane assigns one unit to each leg and two to the direct displacement $-2i$, giving exact equality of tangent times. Determining the law for realized paths requires an observation.

<a id="ou-fiber-clock-affine-references-calculation"></a>[Calibrating the fixed-lag comparison with two native rays](appendix-a-native-frame-return-tests.md#ou-fixed-lag-two-ray-calibration).

<a id="ou-fiber-reference-errors-calculation"></a>[Errors in the reference rays](appendix-a-native-frame-return-tests.md#ou-fixed-lag-reference-errors).

<a id="ou-fiber-common-reference-rotation-calculation"></a>[Reference rays rotating together](appendix-a-native-frame-return-tests.md#ou-fixed-lag-common-rotation).

<a id="ou-two-shape-three-exposure-affine-phase"></a>[Can three exposures cancel a phase origin that drifts with time?](ch03-s04-s19-three-exposure-clocks-and-spectral-cutoffs.md#ou-exposure-affine-phase-calibration).

<a id="ou-three-exposure-signed-tent"></a>[Signed triangular windows](ch03-s04-s19-three-exposure-clocks-and-spectral-cutoffs.md#ou-exposure-signed-window).

<a id="ou-three-exposure-calibrated-zero"></a>[Calibrating the zero](ch03-s04-s19-three-exposure-clocks-and-spectral-cutoffs.md#ou-exposure-zero-calibration).

<a id="ou-three-exposure-doubled-delay"></a>[Doubling the delay](ch03-s04-s19-three-exposure-clocks-and-spectral-cutoffs.md#ou-exposure-double-delay).

## The sharp quadratic loss for two calibrated transverse probes {#ou-fiber-transverse-quadratic-loss-derivation}

`ARGUED` Let the two candidates be rotation-angle balls of radii $\alpha-t$ and $\pi-\alpha-t$ about the identity and the half-turn about $i$. Choose any two transverse unit probes and a common orthogonal laboratory frame. Denote the largest achievable clean box distance by $D_{\rm free}(\alpha,t)$. Interchange the balls and rotate the laboratory frame if needed to take $0<\alpha<\pi/2$. For $\alpha\ne\pi/4$, put $a=\sin(2\alpha)$ and $r=\cos(2\alpha)$. Then

$$
\lim_{t\downarrow0}\frac{2\sin t-D_{\rm free}(\alpha,t)}{t^2}
=\frac{2\cos\alpha}{a}\,V(a,r).
$$

The optimizing designs align the two contact tangents with either the same laboratory line or two different lines. In the first family the probe separation is $2\alpha$ modulo $\pi$. The laboratory plane orthogonal to the common line may turn through an angle $\theta$ from the axial frame, with $0\le\theta\le\pi/4$ after changes of coordinate signs and labels. In the second family the probe separation is $2\alpha+\pi/2$ modulo $\pi$, and the third laboratory line is axial.

For $r>0$, the normalized coefficient $V$ and the corresponding design are given below. Define $F_{\rm diag}(a,r)=\max_{0\le y\le\sqrt2}y(\sqrt2-a-r y)$.

| Range | $V(a,r)$ | Aligned laboratory lines |
|---|---:|---|
| $a\le(\sqrt2-1)/2$ | $a(1+a)/r$ | Different lines |
| $(\sqrt2-1)/2\le a\le\sqrt2-1$ | $1/(4r)$ | Same line, $\theta=0$ |
| $a\ge\sqrt2-1$ | $F_{\rm diag}(a,r)$ | Same line, $\theta=\pi/4$ |

For $r<0$, let $b=-r$, and let $b_0\in(1/5,1/4)$ be the positive root of $4b_0^4+4b_0-1=0$. In the second row below, $\sin\theta=(1+b-\sqrt{2b(1+b)})/a$.

| Range | $V(a,r)$ | Aligned laboratory lines |
|---|---:|---|
| $0<b\le1/17$ | $2(1+b)-\sqrt2a$ | Same line, $\theta=\pi/4$ |
| $1/17\le b\le b_0$ | $(1+b+\sqrt{2b(1+b)})/2$ | Same line, variable $\theta$ |
| $b\ge b_0$ and $a\ge1/2$ | $1/(4b)$ | Different lines |
| $a\le1/2$ | $a(1-a)/b$ | Different lines |

### The contact problem {#ou-fiber-transverse-quadratic-contact-derivation}

The axial geodesic pairs use angles $\pm(\alpha-t)$ and $\pm(\alpha+t)$ with the same sign in each pair. Their report differences are $2\sin t$ times the corresponding directed contact tangent, which is independent of $t$. A design with leading coefficient one must have a saturated laboratory coordinate at each contact. If one probe supplies both, or if two probes saturate at one contact and either saturates at the other, then $2\alpha$ is a multiple of $\pi/2$. In the given angle range, the two contacts have different saturated probes. Comparing their tangent directions yields the two families above.

In coordinates based on the saturated probe, remove the common axial quaternion phase. Let $X,Y$ be the transverse parts of the two lifts, and let $\lambda=\cot(\alpha/2)$. At the positive contact, the saturated readout above the axial witness has transverse quadratic part

$$
\lambda |X|^2+\lambda^{-1}|Y|^2+\operatorname{Im}(Y^2-X^2).
$$

The two ball boundaries fix the first real part at $\cos((\alpha-t)/2)$ and the second axial part at $\sin((\alpha+t)/2)$. Near the positive contact, the remaining real or axial part is a positive square root. Its expansion gives the limiting coefficients $\lambda,\lambda^{-1}$. The horizontal readout block $z\mapsto w^2z+v^2\bar z$ contributes the last two terms. Deviations $\rho_1,\rho_2\ge0$ in the fixed components towards the interiors enter with strictly positive coefficients. The square roots are smooth in $|X|^2,|Y|^2,\rho_1,\rho_2$ near the contact, so the remainder after the linear and quadratic terms is $o(|X|^2+|Y|^2+\rho_1+\rho_2)$ as $t,X,Y,\rho_1,\rho_2$ tend to zero. For fixed $Y-X$, minimizing over $X$ gives $\cos\alpha\operatorname{Im}((Y-X)^2)$. The two quadratic matrices $\lambda I-J$ and $\lambda^{-1}I+J$ have sum $(\lambda+\lambda^{-1})I$ and product $(\lambda-\lambda^{-1})J$, where $J$ has off-diagonal entries one and diagonal entries zero.

The geodesic witness bounds the minimum report difference by $2\sin t$. Two nonparallel probes recover the rotation continuously with a local Lipschitz bound by taking the cross product of their reports. Thus the rotations in a minimizing pair are $O(t)$ apart and along any convergent subsequence have a common limit at one of the two contacts. Their transverse difference is $O(t)$. Completing the square gives a lower bound with a positive term of order $|X|^2$ plus the inward contributions, up to $O(t|X|+t^2)$ and a remainder that can be absorbed in the positive terms. Comparing with the geodesic bound gives transverse components $O(t)$ and inward deviations $O(t^2)$.

Write $Y-X=t(x+\mathrm{i}y)$ and let $d\in(0,\pi)$ be the probe separation in one family. The axial differences divided by $2t$ are $-y$ at the saturated probe and $u=x\sin d-y\cos d$ at the other. The geodesic displacement of the latter in the complementary transverse direction is $\sin d$ at this scale. For the same-line family with $c=\cos\theta$, $s=\sin\theta$, the non-saturated coordinate constraints are

$$
|y|\le1/c,\qquad |c\sin d+s u|\le1,\qquad |-s\sin d+c u|\le1.
$$

The largest absolute endpoint for $u$ is

$$
U=\max\left\{\frac{1-s\sin d}{c},
\min\left(\frac{1-c\sin d}{s},\frac{1+s\sin d}{c}\right)\right\},
$$

with $U=1$ at $\theta=0$. Because the quadratic term is invariant under simultaneous sign reversal of $x,y$, the worst quadratic loss at this contact is

$$
\frac{2\cos\alpha}{\sin d}\max_{0\le y\le1/c}y(U-y\cos d).
$$

In the different-line family the third line is axial, so $|y|\le1$ and $|u|\le1$. Here $\sin d=|r|$ and $\cos d=-\operatorname{sgn}(r)a$. The coefficient normalized by $2\cos\alpha/a$ is $(a/|r|)\max_{0\le y\le1}y(1+\operatorname{sgn}(r)a y)$.

An interior point of the constraints gives a feasible witness on the ball boundaries for small $t$. Boundary points are limits of interior points, since the geodesic witness has strict slack in each non-saturated entry. Together with the localization of minimizing pairs this gives the coefficient for a fixed design.

For $\alpha$ outside the multiples of $\pi/4$, the largest clean box distance is strictly below $2\sin t$ at every admissible positive gap. Parallel probes give a single spherical cap, where different meridians supply trial displacements that avoid all coordinate axes. For nonparallel probes, both geodesic witnesses need a saturated coordinate to attain the bound. Two saturated coordinates at one contact force orthogonal probes. Saturation at the other contact would then require $2\alpha$ to be a multiple of $\pi/2$. Thus some contact has a unique saturated coordinate. Exchange the balls if needed to take $0<\alpha<\pi/2$. Keep the second rotor’s axial component fixed, replace its real component $a$ by $\sqrt{a^2-u^2}$, and add the transverse components $u(\cos\chi,\sin\chi)$ along the saturated probe and its quarter-turn about $i$. This stays on the same ball boundary. The quadratic coefficient in the saturated difference is $\sin\alpha-\cos\alpha\tan((\alpha+t)/2)+\sin(2\chi-\alpha)$. The last term can equal $-1$, making the coefficient negative. The other coordinates retain their strict margins. Compactness of the design space gives strict inequality at the optimum. [Finite-gap perturbation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7298071457)

For the symmetric allocation $\alpha=\pi/2$, take the probes $j,k$ in the native coordinate frame. The real-component constraint makes the first ball’s diagonal $j$ report at least $\sin t$. The axial-component constraint makes the second ball’s same report at most $-\sin t$. The axial geodesics attain the difference, so the optimum is $2\sin t$ at every admissible gap.

### Gap-dependent frames {#ou-fiber-transverse-quadratic-moving-frame-derivation}

For a sequence of optimizing designs, take a convergent subsequence. The fixed-frame $O(t^2)$ loss forces its limit to have leading coefficient one. At each contact its saturated coordinate is unique, while all other coordinates have first-order slack. The geodesic witnesses force those saturated laboratory lines to be aligned within $O(\sqrt t)$. The axial component of each line is $O(t)$. A larger component would allow a transverse change of size $t$ with the appropriate sign to yield a loss larger than order $t^2$, while the other entries retain their first-order slack.

After dividing by $t^2$, the limiting axial tilt contributes a linear term in $y$. The nonnegative loss $2\sin t$ times one minus the alignment dot product can also survive at this order. In the different-line family the constraint set at either contact is centrally symmetric, so the larger loss over a point and its negative is at least the untilted loss. In the same-line family the negative contact is obtained by conjugating with a half-turn in the probe plane and exchanging the roles of the two probes. Its directed saturated tangent and its normalized axial direction both reverse, so the coefficient of the linear tilt term is the same. Its complementary transverse direction stays fixed, which reflects the permissible axial interval. Therefore pairing $(x,y)$ at the positive contact and $(-x,-y)$ at the negative contact makes the larger linear contribution nonnegative. Taking the worst pair gives the same lower bound on the loss as at zero tilt. Fixed frames attain the resulting coefficient.

### Minimizing over the laboratory complement {#ou-fiber-transverse-quadratic-tilt-derivation}

In the same-line family put $d=2\alpha$, so that the normalized objective is $\max_{0\le y\le1/c}y(U-r y)$. The budget $U$ is $(1+as)/c$ when $c-s\ge a$, $(1-ac)/s$ when $c-s\le a$ and $(c+s)a\le1$, and $(1-as)/c$ when $(c+s)a\ge1$. The first region gives $U\ge1$, so its best value is at $\theta=0$.

For $r>0$, in the second and third regions the unconstrained quadratic maximum $U^2/(4r)$ decreases as $U$ decreases. In the second region $c\ge a$ because reaching $c=a$ for $a>1/\sqrt2$ would already give $a(c+s)\ge1$. In the third region $a\ge1/\sqrt2\ge s$. The derivatives of the two budget formulas then give the stated decrease. For the endpoint value $U/c-r/c^2$, put $z=\tan\theta$. The derivative in the second region has the sign of $z^2-1+a/\sqrt{1+z^2}-2r z^3$. The bounds $a/\sqrt{1+z^2}\le1/(1+z)$ and $r\ge\sqrt{2z}/(1+z)$ make this nonpositive. In the third region the derivative with respect to $s$ has numerator $-a(1+s^2)+2s(1-r)\le-a(1-s)^2$. Hence it suffices to compare $\theta=0,\pi/4$. The frames tie at $a=\sqrt2-1$, where $U(\pi/4)=1$. Comparing with the different-line coefficient gives a tie at $a=(\sqrt2-1)/2$ from $1=4a(1+a)$.

For $r=-b<0$ the optimizing $y$ is $1/c$. Since $U\ge(1-as)/c\ge b$, the same-line value is at least $2b$. The different-line value is already better for $b\ge1/(2\sqrt2)$. For the remaining $b$, the second region ends before $z=1/5$, and its derivative is negative since $z(z+z^2-1)/(1+z)+2b z^3<0$ there. The third region begins at $s<1/5$, where $(1+b-as)/(1-s^2)$ is less than $1+b$ and still decreasing. Its minimum occurs at $s=1/\sqrt2$ up to $b=1/17$. Beyond that value it occurs at the smaller root of $a s^2-2(1+b)s+a=0$. The resulting value meets the different-line value $1/(4b)$ at $b_0$. This yields the listed phases of the optimum.

### What the native gate alphabet preserves {#ou-fiber-transverse-native-mixtures-derivation}

The native bilateral words in Quantum Geometry §38.18 act by $q\mapsto Lq\bar R$ with Hurwitz unit factors. The common left factor can be absorbed into the laboratory frame. Each right factor sends the Hopf axis to a signed coordinate axis, so the available transverse directions are $\pm j,\pm k$. A mean of tags independent of the rotor, with a common left factor and a transverse mean direction, is $v=u j+w k$ with $|u|+|w|\le1$. For every pair of candidate rotations and every fixed laboratory coordinate, the absolute report difference on $v$ is bounded by the larger absolute report difference on $j,k$. The two unmixed axes are themselves admissible, so the optimum over fixed mixtures equals that for the two unmixed axes at every gap. [Native gate addresses](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-4)

The two native axes have best first-order coefficient $\cos(\operatorname{dist}(2\alpha,(\pi/2)\mathbb Z)/2)$ relative to $2\sin t$. At a generic angle this gives a first-order deficit, while freely calibrated transverse probes have the quadratic deficit above. The calibrated same-clock comparison in §38.18 uses classical RH for the unit Cayley radius. The deficit calculation applies to its two rotation-angle candidate sets once their observation geometry is specified. [Native frame calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7297632925)

## A binary reading for octant arcs {#ou-octant-binary-spin-readout}

The [two octant routes](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-octant-orthogonal-routes) can be compared using one bit per trial. With a co-mounted spin reference, a combination of three delay settings cancels the sum phase from the shared origin. Take the direct great-circle arc from $i$ to $k$ and the two arcs through $j$. Their signed Hopf endpoints coincide at $k$, while transport of the initial vector $k$ gives $-i$ and $-j$. These octant routes have different lengths. Take a level-$J$ packet under the compatible weights, strict rank bound $2|n|<|m|$, edge condition and sharp data of [@thm-ou-ch03-rallis-sharp-control]. The lift $L$ is injective there. Suppose this packet carries an irreducible spin-$8$ action and $L$ intertwines it with a Petersson-unitary action on the target, with invariant source inner product. Then $L^*L$ commutes with the spin action, and Schur's lemma and injectivity give $L^*L=\kappa I$ with $\kappa>0$. In the readout model the relative quarter turn acts about the packet's internal $i$ axis. Assume a co-mounted spin-$8$ pilot, calibrated preparation, coherent controlled powers and a binary measurement (`MODEL`).

For the two spins together, the eigenvalues of the rotation generator $J_a$ along an axis $a$ range from $-16$ to $16$. With rotor phase $q=(3+4i)/5$, the register with exponents $-17,\ldots,17$ can accept weight $m$ with probability $m^2/256$ and zero first derivative in the spatial rotation angle. The exponent span is the largest exponent minus the smallest, here $34$ for $35$ exponents. To verify the register, write $D=\operatorname{diag}(p_k)$ for its branch probabilities and $z_k(t)=e^{ikt}$. The certificate constructs $0\le X\le D$ so that the acceptance $z(t)^*Xz(t)$ has the required values and zero slopes at $t=2m\arg q$. For span at most $33$, the overlap with the weight $-16$ pointer bounds a weighted sum at seven lags by $909/4$. The same sum exceeds $909/4$ at each possible exponent, ruling out even the nominal probabilities. [Pointer and overlap certificates](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7307633355) An angular offset $\xi$ at a fixed axis, repeated coherently in each power, changes the local effect by at most $55808\xi^2$ in operator norm (`CERT`).

Each arm draws a uniform axis from its own orthonormal triad, independently of the other draw, the delays and the preparation. Let the two arms share an origin and have matched absolute ordinates. Draw a fresh common sign with conditional probabilities $1/2,1/2$ given the origin, ordinate pair and mounts. Conditional on these variables and the sign, use product preparations and local measurements. In a calibrated basis with $J_i e_j=(8-j)e_j$, put $r=+1$ on the direct route and $r=-1$ on the broken route. For offsets $a,b$ and common origin $\tau$, set $Z=e^{-i\gamma(\tau+a)}$ and $U=e^{-i\eta(\tau+b)}$, with $|\eta|=|\gamma|$. In the signal arm prepare $(e_8+\sigma(r+i)Z e_9/\sqrt2)/\sqrt2$. The reference arm uses $e_8/\sqrt2+\sigma U(e_7+e_9)/2$. Each pilot is fully polarized along its calibrated transverse axis. At a chosen axis $a$ the acceptance effect is $J_a^2/256$ for the collective generator. Averaging over the triad gives $\mathbf J_{\rm tot}^2/768$. The two spin-$8$ Casimirs sum to $144$, so on a product with data spin mean $x$ along the pilot the acceptance probability is $(144+16x)/768$. The transverse spin ladder gives $x=3\sigma(r\Re Z-\Im Z)$ on the signal arm and $x=6\sigma\Re U$ on the reference arm. For the resulting local probabilities $p,q'$, average $pq'+(1-p)(1-q')$ over the fair sign to obtain the equal-bit probability $89/128+(r\Re Z-\Im Z)\Re U/64$. Let $p_B,p_L,p_R$ be the equal-bit probabilities at delays $(s/2,s/2),(s,0),(0,s)$. Draw the delay setting independently of the common origin, ordinate pair, sign and mounts. Use the same conditional preparations at all three settings and the same marginal ordinate law on the two routes. Choose these settings with probabilities $1/2,1/4,1/4$ and flip the equal-bit indicator at $L,R$. The common total delay gives all three settings the same sum-phase term. The opposite delay differences cancel the sine terms, leaving $p_B-(p_L+p_R)/2=\pm(1-\cos(\gamma s))/128$ at each matched ordinate. The score probability is $1/2+[p_B-(p_L+p_R)/2]/2$.

For a worked trial with half-delay phase $(3+4i)/5$, the full-delay cosine is $-7/25$. In the calibrated preparation the raw contrast is $\pm(1+7/25)/128=\pm1/100$, with plus for the direct arc. The scored probabilities are $101/200$ and $99/200$. In the full signed zero law the cosine is averaged with weights proportional to $h\,\operatorname{sinc}^2(h\gamma/2)$, counting multiplicity. With classical RH [@thm-ou-ch03-imported-rh], $h=2^{-24}$ and $s=\log 2$, the prime-$2$ term makes this cosine average negative. Fixed-axis errors of at most $1/5500$ rad per arm still put the score probabilities on opposite sides of $1/2$. An automorphic implementation of the controls remains open. [Register certificate, preparations and error bound](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7307633355)

## Clock calibration with finite frames {#shape-ou-finite-frame-clock}

`ARGUED` Which finite set of orthogonal comparisons can detect every directional error in a quadratic tangent clock? Write $F(x)=x^\mathsf{T}Hx$ with $H$ the symmetric matrix representing the quadratic form, and let $H_0=H-\operatorname{tr}(H)I/3$. The addition defect of two orthogonal unit legs $u,v$ is $2u^\mathsf{T}Hv$. Fix $u=(\cos\theta,\sin\theta,0)$ and $v=(-\sin\theta,\cos\theta,0)$. This choice of an initial analyzer is a calibration assumption. Apply the twelve proper tetrahedral frame rotations $R$ generated by cyclic permutations and even sign flips, as available from the conjugating native rotors. Write $d_R=2(Ru)^\mathsf{T}H(Rv)$. Decompose $H_0=D+O$ into its diagonal and off-diagonal parts in this native frame. Then

$$
\frac1{12}\sum_R d_R^2=\sin^2(2\theta)\|D\|_{\mathrm F}^2+\frac23\cos^2(2\theta)\|O\|_{\mathrm F}^2.
$$

Indeed the unrotated leg tensor $uv^\mathsf{T}+vu^\mathsf{T}$ has diagonal entries $(-\sin2\theta,\sin2\theta,0)$ and off-diagonal entry $\cos2\theta$ on the first coordinate pair. Sign averaging eliminates mixed terms. Cycling the three coordinates averages the squared diagonal differences over the trace-zero plane and samples each off-diagonal pair equally. At $\sin^2(2\theta)=2/5$ the mean squared defect is exactly $(2/5)\|H_0\|_{\mathrm F}^2$. All five anisotropic quadratic components now have the same sensitivity and zero defect on all twelve comparisons forces $H$ to be scalar. This choice maximizes the least squared sensitivity for this orbit because its two coefficients have the fixed weighted mean $2/5$ with multiplicities two and three. At $\theta=0$ the same frame changes miss every diagonal anisotropy. The angular choice of the initial analyzer therefore changes what the finite native orbit can certify.

A finite list of calibrated tangent frames can detect every quadratic anisotropy and still miss a smooth endpoint-clock perturbation on the sphere. Allow every basepoint by left translation and all positive acute leg angles, but choose the ordered orthogonal unit body directions $(u,v)$ from any fixed **finite** list. For an acute relative quaternion $g=\bar p q=w+z$, set

$$
P_{u,v}(g)=w\,z\cdot(u\times v)-(z\cdot u)(z\cdot v).
$$

The two radial legs along $u,v$ and their reverses lie in its zero set. The direct relative endpoint from $e^{au}$ to $e^{bv}$ is $g=e^{-au}e^{bv}$. Its scalar part is $\cos a\cos b$ and its components along $u,v,u\times v$ are $-\sin a\cos b,\cos a\sin b,-\sin a\sin b$. Thus it also satisfies $P_{u,v}(g)=0$ for every such pair of leg lengths.

Let $D(g)$ be the product over the frame list of $[P_{u,v}(g)P_{u,v}(\bar g)]^2$. It is smooth, nonnegative and invariant under inversion. Every tested leg and direct comparison has $D=0$, even after any common left translation. Yet $D>0$ occurs at arbitrarily small nonzero displacements: choose a unit imaginary direction $n$ not perpendicular to any of the finitely many normals $u\times v$. At $g=e^{tn}$ each factor $P_{u,v}(g)$ has nonzero first derivative at $t=0$. Consequently $W(p,q)=-K\log w+\epsilon D(g)$ with $K,\epsilon>0$ is positive off the diagonal, symmetric and exactly passes all the selected right-corner tests, while its value at the same radius depends on direction. This counterexample permits both endpoints to vary over the entire sphere. The restriction is the finite set of body-frame orientations available at each corner.

There is an exact degree threshold for this type of hidden perturbation. Use the imaginary coordinates $Z=z/w$ on the acute relative-spinor hemisphere. Assume an independent calibration has fixed the individual radial-leg readings in the tested directions. For each ordered frame, its direct-endpoint measurements then specify the perturbation to be zero on an open part of the graph

$$
p_{u,v}(Z)=Z\cdot(u\times v)-(Z\cdot u)(Z\cdot v)=0.
$$

Indeed the first two coordinates there are $-\tan a,\tan b$ and vary over an open quadrant. Include the inverted graphs if reversal symmetry is required. Let $M$ be the number of distinct defining polynomials up to nonzero scalar multiples. Any polynomial perturbation invisible to all these measurements must be divisible by every graph polynomial. In the frame's coordinates, division in the normal variable by the monic graph equation leaves a polynomial in the two tangent variables; vanishing on the open quadrant makes that remainder zero.

If the perturbation itself is nonnegative throughout the acute hemisphere, the multiplicity of each distinct graph factor must be even. At a generic point of that graph the other factors are nonzero, and an odd normal multiplicity would change the sign. The minimum total degree for a nonzero invisible nonnegative perturbation is therefore $4M$. The square of the product of the distinct quadratic graph factors attains it and also vanishes on the radial inputs. For the cyclic coordinate analyzers from $(i,j)$ and their reversals the graphs are $Z_k=\pm Z_iZ_j$ in cyclic coordinate order. Here $M=6$, so degree $24$ is both necessary and sufficient. A degree bound below this threshold certifies rigidity in the stated nonnegative polynomial class. The absolute radial-leg calibration is an input to this comparison.

One extra frame control suffices for finite nonnegative directed endpoint clocks that vanish on the diagonal and are jointly continuous on ordered acute pairs. Allow the reference pair $(i,j)$, the native cyclic conjugation carrying $i$ to $j$ and then to $k$, and one additional analyzer rotation by conjugation with $Q=(3+4i)/5$. This last setting is an explicitly added control. Its rotation angle is an irrational multiple of a full turn: otherwise $Q$ would be a root of unity and $Q+\bar Q=6/5$ would be a rational algebraic integer, hence an integer. Powers of this control approximate every rotation about $i$. Native cyclic conjugation gives the corresponding rotations about $j$ and $k$. Composing rotations about coordinate axes gives arbitrary spatial orientations, so the countable set of finite instruction words produces a dense set of ordered frames.

Allow every basepoint and all acute lengths as before. If $W$ is jointly continuous on ordered acute endpoint pairs, the right-corner residual is continuous in the frame. Vanishing on these dense settings forces it to vanish on all orientations, and the nonnegative directed-clock result yields $W(p,q)=-K\log(p\cdot q)$. Joint continuity here closes a gap between physically selectable frames and all frames. Here $K\geq0$, including the identically zero clock. Nonnegativity is essential. If $B$ is the $i$ coordinate, then $B(p)-B(q)$ telescopes on every ordered corner, yet on $1$ and $(3+4i)/5$ its forward and reverse readings are $-4/5$ and $4/5$.

With a countable dense list and no regularity the ambiguity persists even for bounded measurable **perturbations**. Take the union of all the relative-endpoint graph surfaces for those frames and their inverses. It is a countable union of closed measure-zero subsets of the acute chart, and contains every sampled direct and radial leg. Its complement has full measure. Adding a positive constant times the indicator of that complement to the logarithmic clock preserves nonnegativity, reversal symmetry, and every sampled equality. Thus the passage from a dense frame list to all placements has a verifiable dependence on the assumed spatial regularity.

## Timing Correlated Turns {#ou-isotropic-correlated-turns-details}

Use the isotropic frame resets and pairwise direct-arc readings of the shared zero-clock experiment in units $K=1$, now allowing correlations between turns. On the short-arc branch $0<a<\pi/4$, put $s=\cos^2 a>1/2$, $k=(1-s)/s\in(0,1)$, and $f(z)=-\log(1+kz)$. For pair $j$, let $Z_j$ be the turn cosine and $X_j=s+(1-s)Z_j$ the endpoint cosine. The accumulated direct-minus-two-leg reading is $\delta_N=-\sum_{j=1}^N\log X_j+N\log s=\sum_{j=1}^N f(Z_j)$.

`ARGUED` Choose one of the $N$ pairs uniformly, independently of the turns, and call its turn cosine $Z$. Then $\mathbb E\delta_N/N=\mathbb E f(Z)$. If $\mathbb E Z=0$ and $v=\mathbb E Z^2$, the **mean** clock excess per pair satisfies the sharp bounds

$$
\frac{v f(1)+f(-v)}{1+v}\ \le\ \frac{\mathbb E\delta_N}{N}\ \le\ \frac{v f(-1)+f(v)}{1+v}.
$$

The two bounds are attained by turn laws supported on $\{-v,1\}$ and $\{-1,v\}$, respectively, with the probabilities fixed by the zero mean. To obtain the lower bound, match a quadratic to $f$ and its derivative at $-v$ and to $f$ at $1$. The interpolation error has the sign of $f'''(z)(z+v)^2(z-1)$ with the third derivative evaluated at an intermediate point. It is nonnegative. Contact at $v$ and $-1$ gives the upper bound. Strict convexity of $f$ makes zero mean excess possible only if every pair turns exactly at a right angle almost surely. No independence between pairs is required here.

`MODEL` Correlations can change the rate at which the spectral signal decays. Fix $t>0$, take sufficiently large even $N$, and set $s=e^{-t/N}$. In each successive block of two arc pairs, prescribe the turn cosines $+z,-z$ with $0<z\le1$. A fair coin can determine their order in each block. Either order gives $\delta_N=-(N/2)\log(1-k^2z^2)\sim t^2z^2/(2N)$ on every record.

Draw one ordinate $\Gamma$ from the full signed four-center Poisson preparation independently of the turns and retain it across both path records. Write $\Phi_{\mathrm P}(x)=\mathbb E e^{ix\Gamma}$ and $L_N=\mathbb E[1-\cos(\Gamma\delta_N)]$. As $x\to0$, the cusp is $1-\Re\Phi_{\mathrm P}(x)\sim(A_{\mathrm P}/2)|x|\log(1/|x|)$, where $A_{\mathrm P}=\sum_j p_j a_{\mathrm P}/\mathcal Z_j$, $p_j$ are the center probabilities, $a_{\mathrm P}$ is the common Poisson width, and $\mathcal Z_j$ is the normalizer at center $j$ over the full signed spectrum, counting multiplicity. Substituting the deterministic delay gives $L_N\sim(A_{\mathrm P}t^2z^2/4)(\log N)/N$. [Short-delay expansion for the shared clock](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp)

Independent equal-probability choices $Z_j=\pm z$ have the same single-turn law and variance $v=z^2$ as the fair-coin construction. With the same full signed preparation, the independent turns give $L_N\sim(A_{\mathrm P}tz/4)\sqrt{2/\pi}\,(\log N)/\sqrt N$. [Independent-turn experiment on a shared zero clock](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-isotropic-shared-phase)

[Return to the constant-speed clock and parallel transport experiment.](appendix-a-two-shape-tangent-clocks.md#ou-shape-isotropic-speed-transport)

## Directional rates at a fixed angle {#shape-ou-fixed-angle-direction-rate}

`ARGUED` One can test an entire directional rate function with two legs at a fixed **nonzero** angle if a continuously rotating frame is available. Take two short round legs of length $0<a\leq\pi/6$ meeting at a right corner. Express the first direction $u$ and the second direction $v$ in the initial tangent frame by parallel transport back along the first leg. They are orthonormal. Write $s=\cos a$, $x=s/\sqrt{1+s^2}$ and $y=1/\sqrt{1+s^2}$. The initial direction of the direct arc is $w=xu+yv$, by projecting the final spinor onto the initial tangent plane. Assume a positive square-integrable directional rate $f$ in this transported frame multiplies each leg's nominal logarithmic time. In units of one leg time the broken-minus-direct defect is $D(R)=f(Ru)+f(Rv)-2f(Rw)$ for a uniformly random proper rotation $R$.

The signed mean of $D$ vanishes for every $f$. Its mean square detects all nonconstant modes. With normalized area on the direction sphere and the usual harmonic components $f_\ell$,

$$
\mathbb E|D|^2=\sum_{\ell\geq1}\lambda_\ell\|f_\ell\|_2^2,\qquad
\lambda_\ell=6+2P_\ell(0)-4[P_\ell(x)+P_\ell(y)].
$$

This follows by the addition formula for spherical harmonics. The smallest multiplier is $\lambda_1=6-4(x+y)>0$; the bound $\mathbb E|D|^2\geq\lambda_1\|f-\bar f\|_2^2$ is attained by a constant plus a dipole. Thus a fixed-angle root-mean-square measurement controls directional variation in this particular transported-rate model. [NIST spherical harmonic addition formula](https://dlmf.nist.gov/14.30#E9)

For the comparison of all degrees, $x^2\in[3/7,1/2]$ gives $\lambda_1<2/5$, while $\lambda_2=3$ and $\lambda_3>6$. For $\ell\geq4$ the Legendre angular integral bounds $|P_\ell(z)|$ by the mean of $[1-(1-z^2)\sin^2\phi]^2$ over uniform $\phi$. This follows by taking the modulus of $(z+i\sqrt{1-z^2}\cos\phi)^\ell$ inside that integral. Hence $|P_\ell(0)|\leq3/8$ and $|P_\ell(x)|+|P_\ell(y)|\leq1+(3/8)(25/49)$. Substitution gives $\lambda_\ell\geq95/196>2/5$.

A single nonnegative arithmetic reading can detect a hidden directional rate even though the **signed** mean of its geometric defect is zero. Let $f$ be positive, bounded and measurable in the transported-frame experiment above. By [@thm-ou-ch03-imported-rh] the nontrivial zeros have real part $1/2$. Take a signed zeta ordinate $\Gamma$ from the full Poisson preparation, independently of the random frame, and record the mean cosine loss $C(\tau)=\mathbb E[1-\cos(\tau\Gamma D)]$ at a fixed $\tau>0$. For any fixed $z\ne0$, equality $\Re F(z)=1$ would put every positive ordinate of this full-support law on $(2\pi/z)\mathbb Z$. Every phase $e^{iz\gamma}$ would equal one. Counted with multiplicity, their sum up to height $T$ is $O_z(T)$ by Landau’s formula, while their number is asymptotic to $T\log T/(2\pi)$. Thus $1-\Re F(z)>0$. [Phase-sum derivation](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-rational-quarter-turn-parity) Since the loss is nonnegative, $C(\tau)=0$ implies $D=0$ almost surely. The finite-angle harmonic bound then forces $f$ constant almost everywhere on the direction sphere. The converse holds for a constant rate. Exact detection assumes the full distribution and calibrated absence of background loss.

At fixed leg angle, the [short-delay cusp](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp) yields

$$
\lim_{\tau\downarrow0}\frac{C(\tau)}{\tau\log(1/\tau)}=\frac A2\,\mathbb E|D|.
$$

Boundedness of $D$ allows averaging the cusp remainder and the term $|D|\log|D|$, defined by continuity at zero. If $f$ has positive essential oscillation $M$, then $|D|\leq2M$ and $\mathbb E|D|\geq\lambda_1\|f-\bar f\|_2^2/(2M)$. There is no positive uniform lower multiple of $\|f-\bar f\|_2$ for this coefficient even with $1\leq f\leq2$. Let $f$ be one plus the indicator of a cap of normalized area $p$. By the uniform marginals $\mathbb E|D|\leq4p$, while $\|f-\bar f\|_2=\sqrt{p(1-p)}$. Thus a nonnegative spectrum gives an exact blindness test but its strength depends on how broadly the directional perturbation is distributed.

## Which plane sections determine a clock in three dimensions? {#ou-two-shape-meridian-clock}

[Meridian Sections and Orthogonal Path Readings of a Three-Dimensional Clock](appendix-a-meridian-clock-tomography.md).

## Which moment distinguishes the routes when the height label is erased? {#ou-clock-untagged-octave-even-moments}

`MODEL` Sample a positive zero ordinate $\gamma\in[T,2T)$ with analytic multiplicity. Write $x=T/\gamma$ for the normalized scale. Zero counting gives the limiting octave density $x^{-2}$ on $[1/2,1]$. Fix $\kappa>0$ and take the short leg $b=\kappa\gamma/(\gamma^2+1/4)$ and the long leg $3b$. The direct arc has length $\arccos(\cos(3b)\cos b)$. After multiplication by $T/\kappa$, the sum and difference of the legs converge uniformly over the octave to $4x,2x$, and the direct arc converges uniformly to $y=\sqrt{10}\,x$. The moment equations below use these limiting radii. Each of the two orthogonal steps has a fair marginal sign. Their dependence may vary with height, so the broken route selects $4x$ with probability $t(x)$ and $2x$ otherwise. Only $y$ is retained in the report. [Critical-line input](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [Octave model and low moments](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7301964333)

`ARGUED` To match moment $2j$, the selector for the outer radius must satisfy

$$
\int_{1/2}^1 x^{2j-2}t(x)\,dx
=\frac{10^j-2^{2j}}{4^{2j}-2^{2j}}\int_{1/2}^1x^{2j-2}\,dx.
$$

After fixing the second route moment we can describe the whole region for the next two moments. Write $I=[1/2,1]$ and $M_k(t)=\int_I x^kt(x)\,dx$.

::: {.theorem #ou-clock-octave-selector-region title="The exact selector moment region" lean="D5/S3/Estimation/DecisionRisk/OctaveSelectorMoments.octave_selector_moments"}
For every pair of real numbers $q,z$, there is a function $t:\mathbb R\to\mathbb R$, almost everywhere strongly measurable for Lebesgue measure restricted to $I$, with $0\le t\le1$ almost everywhere for that measure and

$$
(M_0(t),M_2(t),M_4(t))=(1/4,7q/24,31z/160),
$$

if and only if $19/56\le q\le37/56$ and $L(q)\le z\le1-L(1-q)$, where $L(q)=(15680q^2+280q-1)/8928$.
:::

For the two routes above the target is $(q,z)=(7/20,13/56)$. The bounds at this abscissa are $1121/4960$ and $1179/4960$, so the target lies strictly between the two curves.

A controller given a single height threshold bit can match moments two, four and six simultaneously. Let $F_k(v)=(v^{k-1}-2^{1-k})/(1-2^{1-k})$, and choose the root of $7(8v^3+12v^2+14v+15)/(31(2v+3))=25/14$ in $(1/2,1)$. Put $J=F_2(v)-F_4(v)$. Take $t=1/2+3(1-F_2(v))/(20J)$ on $x\le v$ and $t=1/2-3F_2(v)/(20J)$ elsewhere. The cutoff is approximately $0.74870921$ and the two probabilities are approximately $0.96935790$ and $0.03546393$. Integration over the two intervals verifies all three moments. The threshold bit reports the realized height bin. The signs of six prime phases give 64 native addresses, whose association with height is constrained by the phase law when an address alone controls the choice. [Height threshold](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7302269847) · [Six-prime addresses](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7302168787)

Now let the encoder send bit $1$ with probability $t(x)$ at height $x$. It may use any admissible measurable function with values in $[0,1]$ almost everywhere. A single threshold is one such choice. The mass of bit $1$ under the normalized second-moment weight is $m=2M_0(t)$. Write $\ell=m/2$ and set
$$
Q_-(m)=\tfrac87[(1/2+\ell)^3-1/8],\qquad Q_+(m)=\tfrac87[1-(1-\ell)^3],
$$
and put $v=7q/(12m)-\ell^2/12$ and $B(m,q)=(160/31)\ell(v^2+\ell^2v/2+\ell^4/80)$. Let $\mathcal R_m$ contain exactly the points $(q,z)$ satisfying $Q_-(m)\le q\le Q_+(m)$ and $B(m,q)\le z\le 1-B(1-m,1-q)$.

::: {.theorem #ou-clock-octave-variable-region title="Moment region at a prescribed selector mass" lean="D5/S3/Estimation/DecisionRisk/OctaveSelectorMoments.octave_selector_variable_moments"}
For $0<m<1$ and any real $q,z$, there exists an admissible selector $t$ satisfying $(M_0(t),M_2(t),M_4(t))=(m/2,7q/24,31z/160)$ if and only if $(q,z)\in\mathcal R_m$.
:::

Suppose the bit flips independently with probability $\eta$. On receiving $0$ or $1$, the decoder chooses the outer radius with probability $p_0$ or $p_1$, respectively. The readout function is then $D(u)=p_0+(p_1-p_0)[\eta+(1-2\eta)u]$. At mass $m$ the maximum slope compatible with a baseline reading of $1/2$ is $w_m=[2(\max(m,1-m)+\eta/(1-2\eta))]^{-1}$.

::: {.theorem #ou-clock-octave-bit-flip-decoder title="Decoder criterion for a flipped height bit" lean="D5/S3/Estimation/DecisionRisk/OctaveSelectorMoments.noisy_octave_decoder"}
Let $0\le\eta<1/2$ and let $X,Y$ be real. There exist an admissible selector $t$ and probabilities $0\le p_0\le p_1\le1$ for which $D$ takes the values $1/2,1/2+X,1/2+Y$ at $2M_0(t),24M_2(t)/7,160M_4(t)/31$, respectively, if and only if some $0<m<1$ satisfies $(m+X/w_m,m+Y/w_m)\in\mathcal R_m$.
:::

The routes can match their second, fourth and sixth moments together. Once the eighth moment is included, the expected values of a single polynomial reading have a strict gap. Take

$$
W(y)=-\frac{25y^2}{1728}+\frac{4921y^4}{1244160}-\frac{35y^6}{82944}+\frac{y^8}{65280}.
$$

In the broken mean minus the direct mean the coefficient of the selector is $P(x)=(x^2-4/9)(x^2-9/16)(x^2-25/36)$. Since $0\le t\le1$, we have $\int Pt\ge\int\min(P,0)=-23815/13934592$, with integrals over $[1/2,1]$. Matching all four even moments would instead require $\int Pt=-157871/84602880$ by substitution in their four equations. The broken mean of $W$ therefore exceeds the direct mean by at least $61973/394813440$. Taking $t=\mathbf 1_{\{P<0\}}$ attains this bound for the chosen reading. This constant applies to the limiting octave. Convergence of the integrals of the positive and negative parts gives a positive gap on every sufficiently high finite octave as well. [Separating polynomial and exact integrals](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7302057968)

### Coherent Hopf returns in an unknown mounting {#ou-untagged-coherent-hopf-returns}

`MODEL` Follow both the direct path and the perpendicular two-leg path by the inverse direct transport. On a two-component spinor the direct return is the identity. At a positive ordinate $\gamma$ from [@thm-ou-ch03-imported-rh], use perpendicular great-circle legs of angular lengths $2\alpha,2\beta$ on the unit Hopf base sphere and calibrate them by $\tan\alpha=\tan\beta=1/\gamma$. In the product of their horizontal quaternion lifts, the scalar and vertical coordinates are $\cos\alpha\cos\beta$ and $\sin\alpha\sin\beta$. The direct lift chooses the positive real phase, so the relative fiber angle satisfies $\tan\theta=\tan\alpha\tan\beta$. The resulting left action $U$ on the spinor has eigenvalues $e^{\pm i\theta}$ with $\theta=\arctan(\gamma^{-2})$. One unknown mounting and one unknown height persist across all calls. The known support consists of $M$ distinct heights $\gamma_j$ in $[T,2T)$. Each call applies the same forward return to a selected spinor, with coherent control of the routing. Between calls the protocol may use parameter-independent unitaries, auxiliary spinors and calibrated real amplitudes. [Calibration of the return operator](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7306410648)

`ARGUED` To succeed with zero error at every promised height and mounting, the minimum number of calls $n_0$ satisfies, for sufficiently large $T$,
$$
\frac{((2M)!)^{1/(2M)}}{(\prod_j\theta_j)^{1/M}}\le n_0\le\sum_j\left\lceil\frac{\pi}{2\theta_j}\right\rceil,\qquad \theta_j=\arctan(\gamma_j^{-2}).
$$
Fix an axis and vary the signed angle $t$. After purifying intermediate measurements, the real part $f(t)$ of the final state's overlap with its zero-angle value is a trigonometric polynomial of degree at most $n$, with $|f|\le1$ and $f(0)=1$. The axis can be reversed, so perfect discrimination imposes $f(\pm\theta_j)=0$. Real interpolation at these $2M$ roots and Bernstein's inequality $\|f^{(2M)}\|_\infty\le n^{2M}$ give the lower bound. For the upper bound, applying $k$ returns to one spinor of a singlet gives overlap $\operatorname{tr}(U^k)/2=\cos(k\theta_j)$ with its preparation. For sufficiently large $T$, $0<\theta_j<\pi/2$, so $d_j=\lceil\pi/(2\theta_j)\rceil\ge2$. Coherently route all $d_j$ calls to this spinor, or route $d_j-2$ to it and the remaining two to opposite arms of an auxiliary singlet. The auxiliary singlet is invariant under $U\otimes U$. The two overlaps bracket zero, so the branch probabilities can give zero overlap. Prepare a fresh block for each listed height and project onto the joint identity-case preparation. The overlap factor for the realized height vanishes. Perfect discrimination therefore costs $\Theta(MT^2)$ calls.

With equal path priors, a success probability of at least $3/4$ at every height and mounting costs $\Theta(T^2)$ calls. Put $a=\arctan((2T)^{-2})$, $b=\arctan(T^{-2})$, and round $\pi/(a+b)$ to the nearest integer $d$. Apply $d$ calls to one spinor of each of two singlets. Accept the direct path if both singlets survive. The broken path is then misclassified with probability $\cos^4(d\theta)$. Minimizing over the entire phase interval $[a,b]$ gives a uniform success guarantee tending to $1-\cos^4(\pi/5)/2>0.7858$. Even at known height, the real part of the single-call overlap is at least $\cos\theta$. Replacing the identity calls one at a time and applying the triangle inequality bounds the projective angle of the final pure states by $n\theta$. Equal-prior success $3/4$ requires trace distance at least $1/2$ and thus projective angle at least $\pi/6$. For example, the octave $[600,1200)$ contains 472 distinct positive ordinates. The perfect-discrimination bounds above give 276,422,871 and 632,140,945 calls, and the two-singlet experiment uses 1,809,558. [Interval replay for all 472 heights](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7319569168) · [Derivation and interval checks on three octaves](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7307493572)

`MODEL` Can coherent routing across several branches reduce the cost of a success guarantee of $3/4$ on the continuous height interval? Consider a protocol in which branch $k$ applies $k$ returns to one arm of a singlet. Spare pairs of calls can be distributed to opposite arms of an auxiliary singlet. Project the routing control and all singlets back onto their joint preparation. When each run uses exactly $n$ calls, the physical branches have $0\le k\le n$ and $k\equiv n\pmod 2$. The unused $n-k$ calls are paired on the auxiliary arms. With branch probabilities $w_k$, the broken-return overlap is $F(\theta)=\sum_{k=0}^n w_k\cos(k\theta)$, giving equal-prior success $1-F(\theta)^2/2$. Require the guarantee at every phase in $[a,b]$, and set $r=1/\sqrt2$, $\alpha=\arccos(4\sqrt2-5)\simeq0.85415717$.

`ARGUED` For the lower bound allow every integer $k$ from $0$ to $n$ with arbitrary nonnegative weights summing to one. This larger class contains every physical branch mixture just described. In that class, $b/a>\pi/\alpha$ implies a cost of at least $\lceil\alpha/a\rceil$ calls. Take $n>0$ with $x=na<\alpha$, and put $\theta'=\min(b,\pi/n)$, $y=n\theta'$. For $0\le u\le1$, the ratio $\sin(ut)/\sin t$ increases on $0<t\le\pi/2$ because $t\cot t$ decreases. Apply this with $u=k/n$, square and average with weights $w_k$. Then $(1-F(a))/(1-F(\theta'))\le\sin^2(x/2)/\sin^2(y/2)$, with a positive denominator under the success requirement. The left side is at least $(1-r)/(1+r)=\sin^2(\alpha/2)$. For $nb\ge\pi$ the right side is the smaller value $\sin^2(x/2)$. For $nb<\pi$ the same monotonicity bounds it by $\sin^2(\pi a/(2b))<\sin^2(\alpha/2)$.

`ARGUED` Two branches suffice for the following construction. For sufficiently large $T$, the first even $n$ with $na\ge\alpha$ satisfies $\pi\le nb\le2\pi-na$. Put $M=\cos(na)$ and give probability $p=(1-M)/(3-M)$ to the branch with zero active calls, and $1-p$ to the branch with $n$ active calls. Since $\cos(n\theta)$ ranges over $[-1,M]$, the overlap has absolute value at most $(1+M)/(3-M)\le r$. The zero branch distributes all calls equally between the auxiliary arms, so each run uses $n$ calls. For an odd $n$, replace the zero branch by one active call and distribute the remaining pairs on the auxiliary arms. The odd-branch overlap then satisfies $|F_{\rm odd}(\theta)|\le(1+M)/(3-M)+p(1-\cos b)$ throughout the interval. `CERT` For the separately evaluated octave at $T=600$, the lower bound is the odd integer $1{,}229{,}987$, and this setting gives success exceeding $0.75000018$ throughout the interval. Thus the lower bound is attained within this coherent cosine-mixture protocol and projection measurement. [Proof and interval calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7319505552)

When does an odd ceiling cost one more call? Write $x=na$, $t=n\theta$ and give probability $p$ to one active call and the rest to $n$ active calls. Their overlap is $H(t,p)=p\cos(t/n)+(1-p)\cos t$. Put $p_0=(1-r)/2$. For sufficiently large odd $n$, locate the trough near $(\pi,p_0)$ by $H(y_n,p_n)=-r$ and $\partial_t H(y_n,p_n)=0$, then solve $H(x_n,p_n)=r$ near $\alpha$. `ARGUED` On a fixed neighborhood of $\alpha$, the $n$ calls guarantee success $3/4$ throughout the phase interval exactly when $x\ge x_n$. At equality the two branches and their weights are unique. The comparison allows every protocol with the specified branch form, fixed call budget and joint preparation projection.

To see why an intermediate odd branch cannot lower the threshold, read each branch at $t=y_n,x$. Its point in the plane is $(\cos(ky_n/n),\cos(kx/n))$. For $0<s=x/y_n<1$ the curve $v\mapsto\cos(s\arccos v)$ is strictly concave. The trough lies $O(n^{-2})$ to the right of $\pi$, so every intermediate odd $k\le n-2$ is on the first monotone half-period. Reflecting the last branch's first coordinate onto that half-period gives a second coordinate above $\cos x$. Hence the intermediate points lie strictly above the line through the one-call and $n$-call points. The uniform guarantee requires the mixture's reading at the trough phase to be at least $-r$. The positive slope of the line then bounds its left-endpoint reading below by $H(x,p_n)$. Conversely the two-branch overlap falls from the left endpoint to the trough and then rises, with value below $r$ at the right endpoint.

Set $C=p_0[(1-\cos\alpha)\pi^2/4-\alpha^2/2]/[(1-p_0)\sin\alpha]>0$. Expanding the three endpoint and tangency equations about $n^{-2}=0$ gives $x_n=\alpha+C/n^2+O(n^{-4})$. For sufficiently large odd $n=\lceil\alpha/a\rceil$, the extra call is necessary precisely on $\alpha n/x_n<\alpha/a\le n$, where the even construction with $n+1$ calls achieves the target. The interval has width $C/(\alpha n)+O(n^{-3})$ in the variable $\alpha/a$. `CERT` For $n=101$, a 220-bit interval calculation gives $0.85416792343517883<x_n<0.85416792343517885$. At $T=1/(2\sqrt{\tan(\alpha/101)})$ the continuous-height model therefore needs exactly $102$ calls. [Two-phase bound, asymptotics and interval verification](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7332274751)

## Separating one signed arc from two with a variance calibration {#ou-signed-orthogonal-noise-boundary}

`ARGUED` Use the shared constant-speed timing convention for the [one-arc and two-step signed readouts](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-four-leg-native-gates). Let the positive normalized leg lengths be $\ell_1,\ell_2$, and write $A=\ell_1+\ell_2$, $D=|\ell_1-\ell_2|$, $S=A^2$, and $\Delta=A^2-D^2=4\ell_1\ell_2$. At a relative short-arc scale $\epsilon$, one arc has a fair signed report $\pm\epsilon A$. The two-step readout is symmetric under common sign reversal. Its absolute report is $\epsilon A$ with probability $1-q$ and $\epsilon D$ with probability $q$, where $q$ is the probability that the two signs disagree. Add independent Gaussian readout noise of variance $1+\delta\epsilon^2$, with unknown $\delta\in[-c,c]$. Require each hypothesis's error to meet a common target uniformly over its own calibrations.

For $q=0$ the entire signed increment law agrees. For $q>0$ the two second-moment coefficients differ by $q\Delta$. The fourth cumulant of the one-arc signal is $-2S^2\epsilon^4$. The two-step signal has second and fourth moment coefficients $S-q\Delta$ and $S^2-2Sq\Delta+q\Delta^2$. Therefore the fourth cumulant gap is $\epsilon^4\Delta_4$, with

$$
\Delta_4=q\Delta\,[4S+(1-3q)\Delta]>0.
$$

Gaussian noise adds to the second cumulant and leaves the fourth cumulant fixed. Put $g=q\Delta-2c$ and $z=\Phi^{-1}(1-\eta)$ for target error $0<\eta<1/2$. If $g>0$, the two variance bands have a gap $g\epsilon^2$. The sample second moment has limiting per-reading variance $2$. The nearest endpoint pair has single-reading chi-squared distance with leading term $g^2\epsilon^4/2$. The normal threshold at the gap midpoint and the endpoint likelihood lower bound give leading count $8z^2\epsilon^{-4}/g^2$.

For $g\le0$ two allowed calibrations give equal variance. The sample fourth cumulant uses $\overline{Y^4}-3(\overline{Y^2})^2$, whose centered influence at the standard normal limit is $H_4(Y)=Y^4-6Y^2+3$ and has variance $24$. Its mean gap is asymptotically $\Delta_4\epsilon^4$, uniformly over the compact calibration band. At exactly matched variance, the two densities' relative Hermite expansions first differ in $H_4$, giving single-reading chi-squared leading term $\Delta_4^2\epsilon^8/24$. The independent likelihood limit meets the same error as the midpoint cumulant test. Thus the leading count is $96z^2\epsilon^{-8}/\Delta_4^2$, including variance bands that touch.

If $c>0$ and $q=q(\epsilon)$ decreases to zero, the matched-variance density difference has a factor $q$, since the two laws coincide at $q=0$. The Hermite remainder after the fourth term can be bounded by $O(q\epsilon^6)$ in Gaussian weighted norms by differentiating the matched densities in $q$. The same threshold and likelihood comparisons give leading count $96z^2\epsilon^{-8}/[q^2\Delta^2(4S+\Delta)^2]$. When actual zero ordinates select the gate labels, use [the critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) to locate the zeros used in the preparation and calibrate the sign-disagreement probability in that protocol. [Zero-window gate preparation](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7293931854)

### A zero-increment reference for the variance calibration {#ou-orthogonal-variance-reference-clock}

`ARGUED` Keep the two leg lengths and sign-disagreement probability $q>0$ fixed. Set $Q=q\Delta$, so the one-arc and two-leg signal variances are $S\epsilon^2$ and $(S-Q)\epsilon^2$. The Gaussian instrument variance is $1+\delta\epsilon^2$ with $|\delta|\le c$. In addition to $n$ signal reports, draw $m$ independent reports at zero increment with the same calibration. Both hypotheses may choose any allowed calibration, and each worst-setting error must satisfy the target.

Suppose $n\epsilon^4\to N_s$, $m\epsilon^4\to N_r$, with $N_s+N_r>0$. With $\Phi$ the standard normal distribution function, the sharp limiting worst-setting error is $\Phi(-D/2)$, where

$$
D^2=\min_{|t|\le 2c}
\left[\frac{N_s}{2}(Q+t)^2+\frac{N_r}{2}t^2\right].
$$

The centered empirical second moments divided by $\epsilon^2$ have mean segments $(S+\delta,\delta)$ and $(S-Q+\delta,\delta)$. Their limiting independent variances are $2/N_s$ and $2/N_r$ for positive allocated coordinates. After scaling to unit variances, a plane through the midpoint of the closest pair and perpendicular to its difference gives the limit uniformly over both segments. For the lower bound take that pair of settings. Each symmetric signal mixture is within squared Hellinger distance $O(\epsilon^8)$ of its variance-matched Gaussian. Taylor expansion of the Gaussian density cancels the odd terms by sign symmetry and matches the second term through the variance. The residual of order $\epsilon^4$ is square integrable with reciprocal Gaussian weight, uniformly over the compact calibration interval. The product approximation holds for $n=O(\epsilon^{-4})$. The closest pair of Gaussian likelihoods therefore has the same limiting error.

The unconstrained minimizer is $-N_sQ/(N_s+N_r)$, clipped at $-2c$. For fixed total count, an optimal allocation uses all signal reports when $c<Q/4$, and half signal reports when $c>Q/4$. When $c=Q/4$, every signal fraction in $[1/2,1]$ is optimal. Indeed, with signal fraction $\beta$, the scaled separation equals $\beta(1-\beta)Q^2$ in the unclipped branch. On the clipped branch its slope in $\beta$ is $Q(Q-4c)$. For target error $\eta<1/2$ and $z=\Phi^{-1}(1-\eta)$ the leading total count is $8z^2/[(Q-2c)^2\epsilon^4]$ in the first regime and $32z^2/(Q^2\epsilon^4)$ in the second. The constants agree at the boundary.

When $Q\le 2c$, take instead $n\epsilon^8\to N_4>0$ and $m\epsilon^4\to M_2\ge0$. The sharp limiting error is

$$
\Phi\!\left(-\frac12\sqrt{\frac{M_2Q^2}{2}+\frac{N_4\Delta_4^2}{24}}\right),
$$

with the fourth-cumulant gap $\Delta_4$ from the preceding section. The signal second moment minus the reference second moment cancels the calibration, and its scaled noise comes from the reference block. The scaled signal fourth cumulant uses the independent signal noise. Under a least favourable pair, the signal variances match exactly. The first likelihood then uses the Gaussian reference variance gap and the second uses the signal's fourth Hermite coefficient. Their information adds. If $M_2=0$, the fourth cumulant gives the same limit on its own. An actual-zero preparation also needs the proposed gate sign law and independent trials.

At variance-band contact, let $(Q-2c_\epsilon)/\epsilon^2\to\lambda$ under the same count scaling. The squared separation acquires the additional term $N_4(\max(\lambda,0))^2/2$. At the least favourable pair the second Hermite coefficient measures the remaining positive variance gap and is orthogonal to the fourth Hermite coefficient. When $\lambda>0$, a signal second moment centered at the boundary contributes the additional independent Gaussian coordinate in the limit. Its correlation with the centered fourth cumulant vanishes, and the reference coordinate still gets its leading noise from the independent reference block.
