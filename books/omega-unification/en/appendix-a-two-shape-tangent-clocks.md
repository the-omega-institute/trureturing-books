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

There is an exact endpoint test for a `MODEL` with random directions. At each point on the sphere, choose the next tangent direction with zero conditional mean and take a fixed angle $a$ for every step. The conditional mean of the next position is $\cos a$ times the present position. After $N$ steps the mean projection onto the initial position is $(\cos a)^N$. Hence setting $\cos a=\exp[-t/(KN)]$ for $K>0$ gives an accumulated clock reading exactly $t$ and a mean endpoint projection exactly $\exp(-t/K)$ for every $N$. The zero conditional mean of the tangent direction is a physical hypothesis that can be tested separately.

How much freedom remains when orthogonal composition is accurate only to a fixed tolerance? Put $x=-\log\cos a$ and write the reading as $f(x)$, with $f(0)=0$ and $f\ge0$. Suppose $|f(x+y)-f(x)-f(y)|\le\varepsilon$ for every $x,y\ge0$. Then a unique $K\ge0$ satisfies $|f(x)-Kx|\le\varepsilon$ everywhere. The successive differences of $2^{-n}f(2^nx)$ are bounded by $\varepsilon/2^{n+1}$. The limit is additive and nonnegative, so it is linear. The example $f(x)=Kx+\varepsilon(1-e^{-x})$ attains the error bound in the limit. [Hyers's stability argument](https://doi.org/10.1073/pnas.27.4.222)

A bounded calibration range has a different sharp constant. If the same defect bound is known only for $x+y\le L$, with $L>0$, then $|f(x)-xf(L)/L|\le2\varepsilon$ on $[0,L]$. Extend by assigning $nf(L)+f(r)$ to $nL+r$ for $0\le r<L$. Addition across a multiple of $L$ uses the original estimate twice, by splitting one remainder at the distance to $L$. The extended nonnegative function therefore has defect at most $2\varepsilon$ and its limiting slope is $f(L)/L$. For $L=\varepsilon=1$ take $f(x)=2\lceil Mx\rceil-1$ for $x>0$, with $f(0)=0$ and positive integer $M$. Its defect is at most one. Just above $1-1/M$, its deviation from the endpoint calibration approaches two as $M$ increases. If the slope can be fitted from the whole band, the sharp uniform error is $\varepsilon$. All these results assume a uniform defect bound over the indicated continuum of leg pairs. [Finite-band fitting](#ou-clock-free-finite-calibration)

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

## Calibrating the fixed-lag comparison with two native rays {#ou-fiber-clock-affine-references-calculation}

The fixed-lag receiver estimates a positive fold's height from its calibrated click probability. When the comparator has a shared unknown offset and gain, two reference rays can be prepared from the same spinor. [The fixed-lag observation model](ch03-s04-s09-zero-readouts-and-prime-smoothing.md)

Set $u=(1+i+j+k)/2$, $r=(1+i-j-k)/2$, and $v=(1-i+j-k)/2$, and use $[q_Du]$ as the comparison ray. Starting at the direct reference $q_D$, apply $7,330$ in that order to obtain $q_Du$, or $7,210$ to obtain $-q_Dr$. Under the address rule of §38.18, both words have successive left factors $\bar u$ and $u$. The right factors give $\bar r\bar v=u$ and $\bar r^2=-r$, respectively. Since $\langle u,r\rangle=0$, the outputs have squared fidelities $1$ and $0$ against the same ray. [Native gate addresses](https://github.com/the-omega-institute/trureturing-books/blob/feef524bbca69206c1bdea00e1eb50fc9ca76eef/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-4)

`MODEL` Let the actual click probability at nominal fidelity $t$ be $a+bt$ with $b>0$, sharing $a,b$ across all three groups. Given the click bit, the full records have two common fixed conditional laws. The retained score lies in $[-1,1]$ and its conditional means differ by $D>0$, so the mean at nominal fidelity $t$ is $A+Bt$ with $B=Db$. The population ratio $(\mu_f-\mu_0)/(\mu_1-\mu_0)$ gives the positive fold's nominal probability $p(h)$. With just one endpoint reference, different heights can give the same pair of full-record laws. For the zero-fidelity reference, fix $a=1/4$ and change $b_1=1/4$ to $b_2=b_1p(h_1)/p(h_2)$. For the unit-fidelity reference, keep $a+b=3/4$ and take $b_2=b_1(1-p(h_1))/(1-p(h_2))$. Both constructions have feasible click probabilities throughout the chosen band.

`ARGUED` Take counts $n_f,n_0,n_1>0$ with independent records within and across all three groups. Then estimate $p(h)$ by the ratio of sample mean differences, clip to the band of admitted probabilities, and invert. Return any admitted height if the sample denominator is nonpositive. Write

$$
V_{01}=\frac1{n_0}+\frac1{n_1},\qquad
V(t)=\frac1{n_f}+\frac{(1-t)^2}{n_0}+\frac{t^2}{n_1}.
$$

For $h\in[U/2,U]$ with $U\ge2$, put $\rho=(60/289)\delta/U^3$. The probability of a height error greater than $\delta$ is at most $2\exp(-B^2/[8V_{01}])+2\exp(-B^2\rho^2/[8V(p(h))])$. The first term bounds the probability that the sample denominator misses $B$ by more than $B/2$. The sample numerator minus the true probability times the sample denominator equals $E_f-(1-p)E_0-pE_1$, where the $E_j$ are the three mean errors. The second term bounds the probability that this quantity exceeds $B\rho/2$ in magnitude. Both terms follow from weighted Hoeffding bounds on independent bounded scores. Outside the two events, the probability error is at most $\rho$, giving height error at most $\delta$.

For $0<\delta\le U/8$, take the heights $U$ and $U-3\delta$. Their $\delta$-success intervals are disjoint. Put $p'=p(U-3\delta)$ and $g=p'-p(U)$. In the first preparation, assign the references click probabilities $1/4,3/4$, giving $b=1/2$. In the second, move those probabilities by $d_0,d_1$. The folded click probability changes by $bg+(1-p')d_0+p'd_1$. By weighted Cauchy–Schwarz, the sum of squared probability changes weighted by their record counts has minimum $(bg)^2/V(p')$. Equality is attained at $d_0=-(1-p')bg/[n_0V(p')]$ and $d_1=-p'bg/[n_1V(p')]$ with the corresponding folded change. Because $g\le1/8$ and $p'\in[1/4,1/2]$, these choices satisfy $-g\le d_0\le0$ and $-2g\le d_1\le0$. All probabilities stay in $[1/8,7/8]$, and the second gain is at least $1/4$.

The common-mixture chi-square bound gives relative entropy per record at most $64/7$ times the squared click-probability difference. Adding over independent records and using the two-point testing bound gives worst failure probability at least $\exp(-64(bg)^2/[7V(p')])/4$. Suppose the model admits both lower-bound preparations, the group counts are equal, and the cutoff and conditional laws are fixed, with positive lower bounds on the score contrast $D$ and the admitted gain $b$. Then for any fixed target failure probability $0<\alpha<1/4$, the bounds give sample size of order $U^6/\delta^2$. Application at actual zero heights also uses the classical RH critical-line calibration and the fixed prime-smoothed receiver.

### Height intervals with imperfect reference rays {#ou-fiber-reference-errors-calculation}

Keep the shared affine comparator and allow the actual reference fidelities to vary independently in $r_0\in[0,e_0]$ and $r_1\in[1-e_1,1]$, with $0\le e_i\le1/8$. Take $U\ge2$ and put $J=[p(U),p(U/2)]$ for the height band $[U/2,U]$. The reference scores bracket the fold score, so the population ratio $t=(\mu_f-\mu_0)/(\mu_1-\mu_0)$ lies in $(0,1)$. Since $p=(1-t)r_0+tr_1$, the nominal probabilities compatible with $t$ form exactly the interval

$$
I_t=J\cap[t(1-e_1),\,t+(1-t)e_0].
$$

The interval has a witness using the full record. Fix the actual reference click probabilities at $1/4,3/4$ and the actual fold click probability at $1/4+t/2$. Each $p\in I_t$ admits reference fidelities giving that ratio. Choose $b=1/[2(r_1-r_0)]$ and $a=1/4-br_0$. Since $a\ge1/6$ and $a+b\le5/6$, the resulting probabilities are valid throughout the fidelity interval. With the same click probabilities and conditional record laws in all three groups, these heights give identical full-record laws. An independent constraint on $a,b$ further restricts the feasible interval.

Let $l_t,u_t$ be the endpoints of a nonempty $I_t$. The midpoint of the height interval $[p^{-1}(u_t),p^{-1}(l_t)]$ guarantees worst absolute error of half its width for the given $t$. This is also attainable as a lower bound in the worst case with full records, since the common-law construction realizes both extremes. Write $E=e_0+e_1$ and $c=60/289$. The minimax population error $R$ is the supremum of these radii over nonempty $I_t$ on the continuous band. It obeys

$$
\min(U^3E/16,cU/16)\ \le\ R\ \le\ \min(U/4,U^3E/(2c)).
$$

The upper bound uses $|I_t|\le E$ and the height-band width $U/2$. For the lower bound take $t$ at the midpoint of $J$ and write $w=|J|$. Then $|I_t|=\min(te_1,w/2)+\min((1-t)e_0,w/2)\ge\min(E/4,w/2)$. Combine $w\ge c/(2U^2)$ with the earlier secant bounds for the same probability gap.

For unit spinors measure preparation error by the projective chord distance $d([x],[y])=\min(\|x-y\|,\|x+y\|)$. Chord budgets $s_i\le\sqrt2$ at the ideal endpoint rays allow sharp fidelity deviations $e_i=1-(1-s_i^2/2)^2$. At the coincident endpoint, the chord gives a lower bound on the squared inner product. At the orthogonal endpoint, the Pythagorean decomposition gives an upper bound. Rotating in the real plane spanned by the two ideal references attains both bounds. When $e_i\le1/8$, the height error floor is of order $\min(U,U^3(s_0^2+s_1^2))$. Common left multiplication by a unit spinor preserves both chord distance and squared fidelity, so the interval applies in a jointly rotated observation frame. Its application at actual zero heights uses the classical RH calibration above. For a specified discrete zero catalogue, intersect the height interval with the catalogue.

### When the two reference rays rotate together {#ou-fiber-common-reference-rotation-calculation}

`ARGUED` Keep the same fixed-lag comparison in the real unit-quaternion model. Let $u,r$ be the ideal unit-fidelity and zero-fidelity reference spinors, so $\langle u,r\rangle=0$. Hold the comparison ray $[u]$ and the fold preparation fixed while both references are left-multiplied by one unit quaternion $\lambda$. Let its projective chord from the identity be at most $s\le\sqrt2$, with $e=1-(1-s^2/2)^2\le1/8$. Put $v=\bar\lambda u$, $y=1-\langle u,v\rangle^2$, and $x=\langle r,v\rangle^2$. The actual reference fidelities are $x,1-y$. The identity $\langle u,v\rangle=\operatorname{Re}\lambda$ and the squared orthogonal projection bound give $0\le x\le y\le e$. Every point of this triangle is attainable. For a unit spinor $w$ orthogonal to $u,r$, choose $v=\sqrt{1-y}\,u+\sqrt{x}\,r+\sqrt{y-x}\,w$ and take $\lambda=u\bar v$.

Keep the shared affine comparator and common conditional record laws. Then $p=t+(1-t)x-ty$ and $0<t\le p/(1-e)\le50/119<1/2$. Evaluating the linear expression at the triangle's vertices gives the exact interval

$$
I_t^{\mathrm{rot}}=J\cap[t(1-e),\,t+(1-2t)e].
$$

With the common motion confined to the plane spanned by $u,r$, we have $x=y$ and the interval is $J\cap[t,\,t+(1-2t)e]$. Each feasible point can use the preceding affine calibration with actual reference click probabilities $1/4,3/4$ and fold probability $1/4+t/2$. Thus all three full-record laws can coincide across compatible heights. The minimax population error is the supremum of the inverse-height interval's half-width. At the midpoint $t$ of $J$, both $t$ and $1-2t$ are at least $1/4$. The compatible probability interval then has width at least $\min(e/2,|J|)$. With $c=60/289$, the same height-to-probability secant bounds give $\min(U^3e/8,cU/8)\le R\le\min(U/4,U^3e/(2c))$ on the continuous height band. If the comparison ray and target also move by the same left multiplication, all corresponding squared fidelities retain their original values.

**Inversion from finitely many records.** Take confidence intervals $[\ell_j,u_j]$ for the three groups $j=0,1,f$. For example, with fixed counts $n_j$ and independent observations within each group, use the bounded score sample means and radii $\sqrt{2\log(6/\alpha)/n_j}$ clipped to $[-1,1]$. The union bound gives simultaneous coverage with probability at least $1-\alpha$. When $u_0<\ell_1$, compatible ratios form the interval $T$ of points in $[0,50/119]$ satisfying

$$
\ell_f\le(1-t)u_0+t u_1,\qquad (1-t)\ell_0+t\ell_1\le u_f.
$$

The interpolated reference means attain every value between the two corresponding endpoint combinations. If $T=[t_-,t_+]$ is nonempty, monotonicity of both endpoints gives the probability confidence interval $J\cap[(1-e)t_-,\,e+(1-2e)t_+]$. Invert it to obtain a height interval. Return the entire height band when the reference intervals touch, reverse order or overlap, or when either intersection is empty. This fallback preserves coverage.

**Common rotation implemented by a finite gate word.** `ARGUED` Keep the comparison ray and fold preparation fixed, and allow the same word from §38.18 to act selectively on the two reference preparations. For $u=q_D(1+i+j+k)/2$ and $r=q_D(1+i-j-k)/2$, write $n=\bar u r=-j$. The word acts as $q\mapsto Lq\bar R$ with factors in the binary tetrahedral group of order 24. If both output rays are produced by one left multiplier $\lambda$, the first fixes $[\lambda]=[Lu\bar R\bar u]$ and the second requires $Rn\bar R=\pm n$. The admissible right factors are the eight axial units $\pm1,\pm i,\pm j,\pm k$. Requiring the signed outputs to agree restricts the right factor to $\pm1,\pm j$. This criterion tests the two prepared rays.

With $e\le1/8$, a scalar right factor gives only the projective identity. For a pure coordinate right factor, set $A=uR\bar u$. A half-coordinate left factor has imaginary norm $\sqrt3/2$, which falls below the required $|\operatorname{Re}\lambda|\ge\sqrt{7/8}$. Only the three coordinate axes $\ell$ on the left need to be tested. Then
$$
y=1-(\ell\cdot A)^2,\qquad
x=\big((\ell\times A)\cdot(u n\bar u)\big)^2.
$$
At most one squared component per row and column reaches $7/8$. The attainable set is finite for the fixed $q_D$.

Take $q_D=(143+24j)/145$ and $e=1/8$. The attainable pairs are exactly $(0,0)$ and $(0,d)$ with $d=(6864/21025)^2$. The second is reached by $L=k,R=j$, with fitted common left multiplier $q_D^{-2}$. Under the convention of §38.18, use $g_2,g_1,g_1,g_2$ in that order on the left, then $g_2,g_1$ on the right. The common scale $64\cdot290$ clears the initial denominators of the two homogeneous integer preparations and makes all six divisions by $2$ admissible.

At the population ratio $t$, the two preparations give $p=t$ and $p=(1-d)t$. When $p(U)/(1-d)>p(U/2)$, each admitted ratio gives a unique height. In the other cases the largest height gap occurs at $t=p(U)/(1-d)$. The population minimax radius for continuous heights is therefore
$$
\frac{U-p^{-1}(p(U)/(1-d))}{2}.
$$
In fact $|p'(h)|/p(h)$ decreases strictly for $h\ge1$, so the height gap decreases with $t$. Two admissible affine calibrations give equal click probabilities in the three groups at the maximizing pair, and the common conditional laws make their full records identical. When the ratio intervals touch at a single endpoint, the two heights still differ by $U/2$. For fixed $d>0$, sufficiently high bands give unique inversion because $p(U)$ and $p(U/2)$ both tend to $1/4$.

`ARGUED` To distinguish the two preparations with finitely many records, put $k=1-d$, $a=p(U)$ and $b=p(U/2)$. The separation between the ratio intervals is $\Delta=a/k-b$. If $\Delta>0$, set the threshold $\tau=(b+a/k)/2$. Take mutually independent records in the three groups, with counts $n_0,n_1,n_f>0$, scores in $[-1,1]$ and a population reference-mean difference of at least $G_0>0$. Classify by the sign of $\bar S_f-(1-\tau)\bar S_0-\tau\bar S_1$. Its expectation is $(\mu_1-\mu_0)(t-\tau)$, so weighted Hoeffding bounds the error probability by $\exp[-G_0^2\Delta^2/(8V(\tau))]$, with $V(t)=1/n_f+(1-t)^2/n_0+t^2/n_1$. If $\Delta\le0$ and the model admits the preceding pair of affine calibrations, a common ratio in the overlap gives identical full record laws and worst-case classification error at least $1/2$. With the click bit as score, both calibrations give reference-mean difference $1/2$.

For $\Delta>0$, the same $V$ controls the lower bound. Compare the original preparation at height $U/2$ with the rotated preparation at height $U$, whose ratio is $t_B=a/k$. Start with reference click probabilities $1/4,3/4$ in the first world and shift them by $r_0,r_1$ in the second. The fold click probability changes by $r_f=\Delta/2+(1-t_B)r_0+t_Br_1$. Cauchy–Schwarz under the constraint $r_f-(1-t_B)r_0-t_Br_1=\Delta/2$ gives a minimum weighted squared difference $\sum_{j=0,1,f}n_jr_j^2=\Delta^2/(4V(t_B))$. Equality uses $r_0=-\Delta(1-t_B)/(2n_0V(t_B))$ and $r_1=-\Delta t_B/(2n_1V(t_B))$. Since $t_B\in[1/4,1/2]$ and $0<\Delta<1/16$, the reference click gap in either world is at least $3/8$, all click probabilities lie in $[1/8,7/8]$, and the second world's gain $(1/2+r_1-r_0)/k$ and intercept $1/4+r_0$ sum to less than one.

If the model admits these calibrations and $G_0\le3/8$, use the click bit as the score. Two-point testing gives a worst-case classification error of at least $\tfrac14\exp[-16\Delta^2/(7V(t_B))]$, since the relative entropy of the full records is at most $64/7$ times the weighted squared difference. The upper and lower exponents have the same order because $V(t_B)\ge4V(\tau)/9$. For total count $N$, $V(\tau)\ge4/N$, with equality for real allocations $(n_f,n_0,n_1)=N(1,1-\tau,\tau)/2$. After classifying the preparation, the earlier reference-ratio inversion applies. On the continuous height band the slope bounds give an inverse amplification of order $U^3$. For fixed $d>0$, $\Delta$ tends to $d/(4k)$, so the classification count stays bounded at fixed confidence. The count for fixed height precision still grows on the order of $U^6$, with the lower bound already supplied by the [two-point comparison within the original preparation](#ou-fiber-clock-affine-references-calculation). Applying the bounds to an actual zero catalogue requires admissible preparations with the corresponding height separations and the stated record laws.

**Two separations in a finite zero catalogue.** `ARGUED` If the apparatus admits only a finite catalogue of heights, the ratio for candidate $(h,j)$ is $t(h,j)=p(h)/k_j$, with $k_0=1$ and $k_1=k$. Classifying the preparation uses the minimum ratio distance over pairs with different $j$. To recover height to within $\delta$, use instead the minimum ratio distance $g_\delta$ over pairs with $|h-h'|>2\delta$. If there are no such pairs, the midpoint of the full catalogue's height range already achieves the tolerance. For $g_\delta>0$, keep the candidates whose ratios lie strictly within $g_\delta/2$ of the estimated ratio. If the ratio error is smaller than $g_\delta/2$, the true candidate is retained and the remaining heights have diameter at most $2\delta$. Their range midpoint achieves the tolerance. For the lower bound, choose a pair attaining the minimum separation. When its ratio gap is below $1/16$ and each candidate admits the affine calibration constructed above for its respective case, the same weighted squared-difference witness applies.

`CERT` Take only the second, third, and fourth positive zeros, whose heights lie in $[31/2,31]$. Evaluate $p(h)/k_j$ on published ordinate enclosures using exact rational arithmetic. The cross-class ratio gap lies between $0.02969$ and $0.02970$, attained by the original preparation at zero 2 and the rotated preparation at zero 4. At $\delta=5/2$, the height gap $g_\delta$ lies between $0.00006478$ and $0.00006480$, attained by the original preparations at zeros 3 and 4. The critical-line theorem supplies the Cayley calibration for these candidates. The ordinate enclosures come from a separate numerical catalogue, and the preparations and comparator must satisfy the stated readout conditions. [Critical-line theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [Catalogue provenance and precision](https://www.lmfdb.org/zeros/zeta/Source) · [Three ordinates](https://www.lmfdb.org/zeros/zeta/list?N=2&limit=3).

The same catalogue gap criterion applies to [attitudes observed at departure and halfway across a spherical right triangle](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#sec-ou-ch15-5-2). `ARGUED` For positive zero ordinate $h_j$, set the leg length to $e_j=2\arctan(1/(2h_j))$. The angle between the two attitudes is $a_j=\arcsin(\sin e_j/\sqrt2)$ on the direct route and $e_j$ on the wall route. The gate, initial fiber phase and laboratory frame are fixed within a trial. Given a preparation label $f(j)$, the threshold for identifying the route, measured in principal rotation angle per attitude, is
$$
r(f)=\tfrac14\min_{f(j)=f(k)}|a_j-e_k|.
$$
When each error is strictly smaller, the angle between the reports separates the candidates. The native right gates constrain the possible horizontal axes to two planes through the origin. A line in both planes supplies a common axis. The initial phases can align the two rotations about that axis, and fixed laboratory frames can split the angular gap evenly between the two readings, giving the same pair of reports at the threshold.

`CERT` Hide the index among the first 4,096 positive zeros. The closest pair uses zero 2,373 on the direct route and zero 3,582 on the wall route, giving $r\approx2.1424\times10^{-11}$ radians. Reporting the signs of $\cos(h_j\log p)$ at the six primes $2,3,5,7,11,13$ gives address 54 for both zeros, with the same sharp threshold. If the preparation device can look up one bit by index, the best table for this catalogue raises the threshold to about $4.5738\times10^{-8}$ radians. Giving different labels to all cross-route pairs less than $4r$ apart in angle requires coloring adjacent indices in the resulting graph differently. A two-color assignment attains the stated resolution, and an odd cycle of 1,825 edges gives the upper bound. [Zero ordinates and two interval calculations](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7296501635) · [Six-prime addresses](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7296566176) · [Optimal one-bit table and odd-cycle certificate](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7296639586)

**Guarantees under calibration bias.** `MODEL` Allow the fold's nominal probability to become $p(h)+e$ before the shared affine comparator, with $|e|\le\varepsilon\le1/16$. The offset is fixed across repeated trials, the full offset interval is allowed for each candidate, and the reference preparations follow the original model. The possible ratio for $(h,j)$ thus lies in the closed interval centered at $t(h,j)$ with half-width $\varepsilon/k_j$. An additional absolute error bound $r$ on the reported ratio increases every half-width by $r$.

`ARGUED` A uniform guarantee for the preparation label requires disjoint report intervals for every pair with different labels. A uniform height guarantee at tolerance $\delta$ requires disjoint report intervals for every pair with heights more than $2\delta$ apart. In either case each relevant pair must satisfy

$$
|t(h,j)-t(h',j')|>\varepsilon(1/k_j+1/k_{j'})+2r.
$$

The condition is also sufficient. Retain candidates whose report intervals contain the observation. They agree on the label, or the midpoint of their height range achieves tolerance $\delta$, according to the target. If the condition fails at $r=0$ and the model admits the earlier affine calibrations with reference clicks $1/4,3/4$ and common conditional record laws, the common ratio gives identical full record laws. If the incompatible candidates' ratio intervals have separation at least $g>0$, a statistical ratio error smaller than $g/2$ still gives the corresponding recovery guarantee.

`CERT` For the three zeros above, set $r=0$. The first $\varepsilon$ that prevents guaranteed classification lies in $(0.014,0.0141)$, attained by the original preparation at zero 2 and the rotated preparation at zero 4. For height tolerance $5/2$, the first such $\varepsilon$ lies in $(0.00003239,0.00003240)$, attained by zeros 3 and 4 within either fixed label. Both thresholds use rational interval arithmetic on the same ordinate enclosures.

**Canceling a shared bias with opposite folds.** `MODEL` Use the [two opposite folds of the same spherical right-angle cell](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-right-frame-rh-clock), retaining their orientation labels and sharing an affine comparator. Their nominal probabilities are $1/4\pm c(h)$, with $c(h)=p(h)-1/4$. Allow fixed offsets $e_+,e_-$ before the comparator, each of absolute value at most $\varepsilon\le1/16$, with an absolute half-difference at most $\eta\le\varepsilon$. In terms of their midpoint $e$ and half-difference $d$, the constraints are $|e|+|d|\le\varepsilon$ and $|d|\le\eta$. The midpoint and half-difference of the ratios $t_+,t_-$ are $m=(1/4+e)/k_j$ and $w=(c(h)+d)/k_j$. Taking the half-difference cancels the common bias $e$ and leaves a residual controlled by $\eta$.

`ARGUED` For two candidates, let $a=|1/(4k_j)-1/(4k_{j'})|$ and $b=|c(h)/k_j-c(h')/k_{j'}|$ be the absolute gaps of their unbiased midpoints and half-differences. Put $S=1/k_j+1/k_{j'}$. The distance between their permitted ratio sets in the original maximum norm is

$$
D=\max\{0,\ a+b-S\varepsilon,\ b-S\eta\}.
$$

The two candidates have perturbation sets of the same convex, centrally symmetric shape, scaled by $1/k_j$ and $1/k_{j'}$. Their difference set therefore has that shape scaled by $S$. The identity $\max(|\Delta m+\Delta w|,|\Delta m-\Delta w|)=|\Delta m|+|\Delta w|$ gives the lower bound from the total correction budget $S\varepsilon$ and the half-difference budget $S\eta$. To attain it, remove $y=\min(b,S\eta)$ from the half-difference gap and then remove $\min(a,S\varepsilon-y)$ from the midpoint gap. Setting $\eta=0$ recovers the distance $b+\max(0,a-S\varepsilon)$ for a fully shared offset.

If each reported ratio has absolute error at most $r$, a uniform label or height-tolerance guarantee holds exactly when every incompatible pair satisfies $D>2r$. If $D\le2r$, the midpoint of two ratio vectors attaining the minimum distance is a common report. With strict separation, retain compatible candidates and use their common label or the midpoint of their height range, as above.

For a known preparation label $j$ on the continuous height band $[H,U]$, take $H\ge1$ and $0<2\delta<U-H$. Here $a=0$, and $c$ is strictly decreasing and strictly convex on the band. The hardest incompatible height pairs approach $U-2\delta,U$. The uniform guarantee of height error at most $\delta$ holds exactly when $2\eta+2k_jr\le c(U-2\delta)-c(U)$. Equality still guarantees the tolerance because only heights strictly more than $2\delta$ apart are incompatible. For fixed $\delta$, the right-hand side is asymptotic to $\delta/(2U^3)$ as $U$ increases.

`CERT` For the same three zeros, set $\varepsilon=1/16$. All candidate pairs satisfy $a+b<S\varepsilon$. At $\eta=0$, the minimum $D$ for classifying the preparation lies in $(0.00001610,0.00001612)$, and for height tolerance $5/2$ it lies in $(0.00004867,0.00004870)$. At $r=0$, the same rational ordinate enclosures give the first colliding $\eta$ in $(0.00000760130,0.00000760132)$ and $(0.00002296991,0.00002296993)$, respectively. The critical pairs are the two preparations at zero 4 and the original preparation at zero 3 paired with the rotated preparation at zero 4. At each threshold, an incompatible pair already yields identical ratios in both orientations.

**Ratios and clicks with orientation labels removed.** `ARGUED` If the apparatus returns the two computed ratios as an unordered pair, sort both pairs and take the maximum coordinate difference. Matching in sorted order gives a distance no larger than cross matching. Swapping the two coordinates negates the half-difference and preserves the allowed offsets and report-error bounds. Thus for unordered reports the same formula for $D$ applies with $b$ replaced by $\big||w_0|-|w'_0|\big|$, where $w_0,w'_0$ are the nominal signed half-differences. Here $w_0=c(h)/k_j$ is positive, so the sharp preparation and height tolerances still apply. If the physical target includes the sign of the half-difference, $w_0$ and $-w_0$ give the same unordered report set.

`MODEL` Suppose the apparatus removes labels before aggregation and records only the total number $N$ of clicks in each pair. Each pair consists of independent Bernoulli trials in the two orientations, and the pairs are independent. The click probabilities are $u+v,u-v$, with a fixed common baseline $u$ bounded away from $0$ and $1$, and $v=g\,c(h)$ for a known gain $g>0$. This model sets the antisymmetric calibration offset to zero. The probabilities of $N=0,1,2$ in order are

$$
\big((1-u)^2-v^2,\ 2u(1-u)+2v^2,\ u^2-v^2\big).
$$

`ARGUED` On the continuous height band $[H,2H]$, for sufficiently large $H$, estimating height to a fixed absolute tolerance $\delta>0$ at fixed confidence greater than $1/2$ requires $\Theta(H^{10}/\delta^2)$ pairs when observing only $N$. Sample means estimate $u=\mathbb E N/2$ and $\Pr(N=2)$. Use them to estimate $v^2=u^2-\Pr(N=2)$, project onto its admissible interval, and invert. At fixed confidence both estimation errors are of order the reciprocal square root of the pair count, and $|(v^2)'|$ is of order $H^{-5}$ on the band. When the two labels are retained on every pair, half the signed click difference estimates $v$ directly, and $|v'|$ of order $H^{-3}$ gives $\Theta(H^6/\delta^2)$ pairs. For lower bounds, use two heights in the band separated by $3\delta$ with the same $u=1/2$. Bounds on the squared differences of the finite probability tables give per-pair relative entropies of at most $O(\delta^2 H^{-10})$ for the total and $O(\delta^2 H^{-6})$ for labeled clicks. Two-point testing gives the stated lower bounds.

**Sample lower bounds for actual zero catalogues.** `ARGUED` If the apparatus can prepare all positive zeros in $[H,2H]$, the [critical-line theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) and the bound on the argument term supply actual ordinates for the lower bound. Let $N_+(T)$ count with analytic multiplicity and include the upper endpoint. In the Riemann–von Mangoldt formula the derivative of the main term is $(2\pi)^{-1}\log(T/(2\pi))$ and the remainder is $S(T+0)+O(T^{-1})$. Applying the critical-line theorem to the estimate of Carneiro, Chandee and Milinovich gives $|S(T+0)|\le(1/4+o(1))\log T/\log\log T$ uniformly at endpoints in the band. Fix $\sigma>0$ and put $\ell=(\pi+\sigma)/\log\log H$. Across any window of length $\ell$ in the band, the main term increases by $((\pi+\sigma)/(2\pi)+o(1))\log H/\log\log H$. The change in the remainder has absolute value at most $(1/2+o(1))\log H/\log\log H$, so every $(t,t+\ell]\subset[H,2H]$ contains a zero. [Argument bound, Section 1 and Theorem 1](https://arxiv.org/pdf/1503.00955)

For $0<\delta\le H/10$, set $\tau=\max(\delta,\ell)$ and take one zero from each of the two windows starting at $3H/2$ and $3H/2+4\tau$. Their ordinates differ by between $3\tau$ and $5\tau$, hence by more than $2\delta$. Using these two points in place of the continuous height pair replaces $\delta^2$ by $\tau^2$ in the per-pair relative entropy bounds. This gives $\Omega(H^{10}/\tau^2)$ pairs with only totals and $\Omega(H^6/\tau^2)$ with labels retained. The previous estimators and derivative bounds give the corresponding upper bounds $O(H^{10}/\delta^2)$ and $O(H^6/\delta^2)$ uniformly over this range of $\delta$. If $\liminf_{H\to\infty}\delta\log\log H>0$, including fixed $\delta>0$, then $\tau=O(\delta)$ and the orders match. An apparatus restricted to a selected subcatalogue still needs a pair with comparable separation in that subcatalogue.

**Finite catalogues and the mean spacing scale.** `ARGUED` For a nonempty finite catalogue in $[H,2H]$, let $d_\delta$ be the smallest height difference strictly greater than $2\delta$. If no such pair exists, return the midpoint of the full height range. Otherwise, in the same click model at fixed confidence greater than $1/2$, estimating height to tolerance $\delta$ requires $\Theta(H^{10}/d_\delta^2)$ pairs with only totals and $\Theta(H^6/d_\delta^2)$ with labels retained. Let $G$ be the smallest gap on $v^2$ or $v$, respectively, among incompatible pairs. Estimate that scalar to error $G/3$, and retain the candidates within $G/3$ of the estimate. Their height range has width at most $2\delta$. The pair attaining $G$ gives the matching lower order by taking $u=1/2$ for both candidates. The derivative bounds give $G$ of order $H^{-5}d_\delta$ and $H^{-3}d_\delta$, respectively, with constants allowed to depend on the fixed gain.

To find a pair of actual zeros, it suffices to find two nonempty windows. Set $\ell_0=2\pi m/\log H$ for a sufficiently large fixed $m$. Riemann–von Mangoldt gives $N_+(t+\ell_0)-N_+(t)=m+S(t+\ell_0)-S(t)+O(\ell_0+H^{-1})$ in the band, omitting endpoints that coincide with zeros in the integral. Fujii's second-moment bound thus limits the measure of empty-window starts to $O(H\log(2+m)/m^2)$. Choose $m$ so this is less than $H/16$. Put $\tau_0=\max(\delta,\ell_0)$ and let the windows start at $t\in[H,5H/4]$ and $t+4\tau_0$. For $0\le\delta\le H/10$ both windows lie in the band for sufficiently large $H$. The two empty-window conditions exclude a total measure of at most $H/8$, so some pair of actual ordinates is separated by between $3\tau_0$ and $5\tau_0$. [Fujii's second moment, Proposition 2](https://arxiv.org/pdf/2503.15449v4#page=4)

Consequently, in the complete zero catalogue $d_\delta$ is at most a constant multiple of $\max(\delta,1/\log H)$. If $\liminf_{H\to\infty}\delta\log H>0$ and $\delta\le H/10$, this bound and $d_\delta>2\delta$ give matching sample orders. Finer accuracy can be quantified using the actual $d_\delta$ of the catalogue. The unconditional second moment gives the two-window witness. The frozen critical-line theorem supplies the Cayley coordinates for the corresponding actual-zero preparations.

## Can three exposures cancel a phase origin that drifts with time? {#ou-two-shape-three-exposure-affine-phase}

`MODEL` Prepare the same two-leg orthogonal route three times, taking the first-leg directions $+i,-i,+i$ with the same angle $h$ and keeping the second-leg angle fixed. Write $\theta=(1-2\lambda)h$. At exposure times $0,rT,T$, where $0<r<1$, the ideal unit phasors $z_0,z_1,z_2$ have geometric phases $\theta,-\theta,\theta$, each shifted by the instrument origin $\chi(t)$. First take $\chi(t)=\alpha+vt$ with unknown intercept and slope, both fitted for each candidate connection.

`ARGUED` If $r=p/q$ in lowest terms, the complete invariant of the three readings under affine drift is
$$
z_0^{\,q-p}z_1^{-q}z_2^{\,p}=e^{2q\mathrm i\theta}.
$$
The three integer coefficients sum to zero, as does their time-weighted sum. Conversely, if the products of two records agree, choose an affine phase to match the first and last readings. Adding $k$ full turns to the lifted last phase adds $2\pi kp/q$ to the middle correction. Coprimality makes these corrections run through all $q$ residue classes, and equality of the products ensures that one matches the middle reading.

Write the measured readings as $\widetilde z_j=z_j e^{i\epsilon_j}$ with $|\epsilon_j|\le\delta$. If the drift-free invariant phases of two candidates have angular separation $L\in[0,\pi]$ and each raw phase has independent angular error up to $\delta$, the first ambiguity radius is exactly $L/(4q)$. The coefficients have absolute sum $2q$, so each candidate’s errors can move its invariant by at most $2q\delta$. Target the midpoint of the shorter arc and distribute equal raw errors with the signs of the coefficients in each candidate to attain the bound. For example, equal timing $r=1/2$ and $h=\pi/6$ give equally spaced invariant phases for the two flat transports and Levi-Civita transport, with raw radius $\pi/12$.

If the origin has bounded curvature $|\chi''|\le A$, the linear interpolation remainder bounds the additional invariant phase by $K=qAT^2r(1-r)/2$. Quadratic origins attain every value from $-K$ to $K$ and still allow an arbitrary affine term. Allowing each candidate its own admissible drift, the critical radius is $(L-2K)_+/(4q)$. A common curvature residual translates both invariant phases by the same angle and preserves their separation $L$. Exact timing ratios matter. For irrational $r$ and an unbounded slope, adding $k$ turns at the last exposure after aligning the endpoints rotates the middle phase by $2\pi kr$. These angles are dense on the circle. Every positive raw error radius then allows a common measured record for any prescribed pair of transports. Exact coincidence at zero error depends on the two geometric phases.

`ARGUED` With an instrumental slope bound $|v|\le V$, an irrational exposure ratio also has a computable discrimination radius. Let $D$ be the difference of the two geometric angles and put $B=2VT$. The relative slope accumulates any phase $x\in[-B,B]$ between the endpoint exposures. Up to an adjustable common offset, the three phase differences are $0,rx-2D,x$. Write $W(x)$ for the length of the shortest arc containing these three points. With raw angular error at most $\delta$ in each measurement, a common report exists precisely when $W(x)\le4\delta$ for some admissible $x$. The relative intercept centers the enclosing arc at zero, and the two candidates can split each remaining discrepancy equally.

The minimum of $W$ can be found by checking $x=\pm B$ and the full turns $x=2\pi k$ within the interval. To see this, lift the two angles to the real line and put $y=x-2\pi k$, $a=2\pi(kr-m)-2D$. The range of the three lifts is
$$
\max\{|y|,\ |a+ry|,\ |a-(1-r)y|\}.
$$
It is convex in $y$ and takes its minimum $|a|$ at zero, since the signed expressions inside the last two absolute values average to $a$ with weights $1-r,r$. For each lift take the admissible $y$ nearest to zero and then minimize over lifts. When $B=2\pi N$ for an integer $N\ge0$, the endpoints are full turns too. The first raw angular error radius admitting an ambiguity is exactly
$$
\delta_N=\frac{\pi}{2}\min_{\substack{|k|\le N\\m\in\mathbb Z}}|kr-m-D/\pi|.
$$

For example, take $r=(\sqrt5-1)/2$ and $h=\pi/6$. The candidate transports give pairwise differences $D/\pi=j/6$ with $j=1,2$, up to sign. For the nearest integer $m$, write $b=6kr-6m-j$, so $|b|\le3$. Its product with its quadratic conjugate $b'$ is a nonzero integer, and $|b'|\le3+6\sqrt5N$. Thus every pair satisfies $\delta_N\ge\pi/[12(3+6\sqrt5N)]$. For an upper bound, take the Fibonacci convergent $p/q$ to $r$ with largest denominator $q\le N+1$. The points $kp/q$ for $0\le k<q$ cover a grid of spacing $1/q$ modulo one, and $|r-p/q|<1/q^2$. Hence $\delta_N\le3\pi/(4q)$. `CERT` Enumerating the full turns at $N=20$ gives radii of $0.021478$ and $0.011145$ radians for $j=1,2$, respectively, to six decimal places. For these observation times a finite slope keeps the ideal transport records a positive distance apart. The separation tends to zero as the permitted number of relative turns grows.

<a id="ou-three-exposure-signed-tent"></a>

`MODEL` Three exposures can also test whether two draws retain the same zero record. In the rational timing experiment above, fix $p/q$ and the geometric angle $\theta$. Add spectral phases $rT\Gamma_1$ and $T\Gamma_2$ at the two nonzero exposure times. For each draw use the same marginal law, with weights obtained from the [triangular window](ch03-s04-s04-prime-frequency-clock-filters.md#ou-prime-frequency-triangular-window). By [@thm-ou-ch03-imported-rh], write each nontrivial zero as $1/2+\mathrm i\gamma$. Give the signed ordinate $\gamma$ probability $\pi_\gamma=m_\gamma H(\gamma)/Z$, with multiplicity $m_\gamma$, $H(y)=\frac1{20}\operatorname{sinc}^2(y/40)$ and $Z=\sum_\gamma m_\gamma H(\gamma)$ summed over distinct ordinates. Use affine instrumental drift and divide the three-exposure invariant by its calibrated factor $e^{2q\mathrm i\theta}$. What remains is exactly $e^{\mathrm is(\Gamma_2-\Gamma_1)}$ with $s=pT$.

`ARGUED` Keep the joint law fixed as $s$ varies and call the mean of that normalized factor $G(s)$. Average $\operatorname{Re}G(s)$ over $0\le s\le R$. At each nonzero difference $d$ the average is $\sin(Rd)/(Rd)$, and at $d=0$ it is one. Bounded convergence gives the limit $\Pr(\Gamma_1=\Gamma_2)$. If the second exposure reuses the draw with probability $\rho$ and otherwise redraws independently, put $F(s)=\sum_\gamma\pi_\gamma e^{\mathrm is\gamma}$. Then $G(s)=\rho+(1-\rho)|F(s)|^2$, and the averaged limit is $\rho+(1-\rho)Q$, where $Q=\sum_\gamma\pi_\gamma^2$ is the probability that independent draws coincide by chance.

`CERT` For this tent, $0.01385<Q<0.01392$. To reproduce the enclosure, truncate at $T_0=74000$. [Odlyzko’s indexed table](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/) gives intervals of radius $3\times10^{-9}$. Entries $98625$ and $98626$ straddle the cutoff. [Platt’s Theorem 5.1 and Turing count](https://research-information.bris.ac.uk/ws/files/78836669/platt_zeta_submitted.pdf#page=9) certify simplicity and completeness throughout this finite range. Accumulate $Z_0=2\sum_{0<\gamma\le T_0}H(\gamma)$ and $B_0=2\sum_{0<\gamma\le T_0}H(\gamma)^2$. With $96$-bit ball arithmetic the enclosures give $1.66637813<Z_0<1.66637816$ and $0.03863275<B_0<0.03863276$. The [tail bound for the tent](ch03-s04-s04-prime-frequency-clock-filters.md) gives omitted mass $D\le U(T_0)<0.003571$. Conjugation puts mass $D/2$ on each side, so the omitted sum of squared masses after grouping equal ordinates is at most $D^2/2$, even with multiple high zeros. Hence
$$
\frac{B_0}{(Z_0+U(T_0))^2}\le Q\le
\frac{B_0+U(T_0)^2/2}{Z_0^2}.
$$
This chance-coincidence rate enters the interpretation of a long scan in the reuse-or-redraw model. [Zero table and precision](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/) · [Zero-sum tail bound](https://doi.org/10.1090/mcom/3652)

`ARGUED` A finite scan also bounds the probability of equal ordinates. Put $D_0=\Pr(\Gamma_1=\Gamma_2)$ and take the triangularly weighted average of the ideal mean curve,
$$
J_R=\frac{2}{R}\int_0^R(1-s/R)\operatorname{Re}G(s)\,ds .
$$
For a difference $d$ the integral gives $\operatorname{sinc}^2(Rd/2)$. Equal ordinates contribute one, and every other contribution lies between zero and $\min(1,4/(R^2d^2))$. For each of the first $98625$ positive ordinates, let $g_j$ bound its distance to any other distinct signed ordinate from below. [Finite simplicity and completeness](https://research-information.bris.ac.uk/ws/files/78836669/platt_zeta_submitted.pdf#page=9) allow consecutive index entries to be used for the neighboring zeros. Subtract the [tabulation errors](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/) at both endpoints of each gap. At the first positive ordinate use its negative partner on the left. At the last one use one extra table row on the right. The negative ordinates have the same gap bounds.

Condition on the first ordinate. If it lies in the tabulated range and the second draw differs, the kernel is at most $4/(R^2g_j^2)$. Above the cutoff in absolute height the kernel is at most one, and the first draw has marginal probability at most $U(T_0)/(Z_0+U(T_0))$ there. Thus every fixed joint law with the stated marginals satisfies
$$
0\le J_R-D_0
\le\frac{U(T_0)}{Z_0+U(T_0)}
+\frac{4}{R^2Z_0}\sum_{j=1}^{98625}\frac{2H(\gamma_j)}{g_j^2}
<0.002138+\frac{1.969}{R^2}.
$$
`CERT` To enclose the right side, assign each tabulated ordinate an interval of radius $3\times10^{-9}$ and take the smaller lower bound for its two neighboring gaps. The least tabulated gap exceeds $0.01470146$, and the sum uses the individual $g_j$ for each row. For example, a scan to $R=100$ places the coincidence probability in $[J_R-0.002335,J_R]$. This bounds the bias from finite scan length. Sampling error in estimating $G$ depends on the experimental preparation. [Odlyzko’s zero table](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

<a id="ou-three-exposure-calibrated-zero"></a>

`ARGUED` A single delay measures the reuse probability $\rho$ in the reuse-or-independent-redraw preparation. Keep the geometric angle $\theta$ fixed across trials and allow each trial its own affine clock drift. Let $I$ be the unit complex number from the three exposures. The preceding calculation gives $|\mathbb E I|=\rho+(1-\rho)|F(s)|^2$. The signed zero weights are symmetric, so $F(s)=S(s)/Z$. Set $s_*=pT=\log 8+d_*$, where $0.02089<d_*<0.02090$ is the first positive offset that gives a zero of the window centered at $\log 8$. Then $S(s_*)=0$ and $|\mathbb E I|=\rho$. Average the complex readings before taking their modulus. This eliminates the unknown fixed geometric phase. Independent draws can land on the same ordinate, yet their total complex mean vanishes at this delay. [Sign change of the prime-power window](ch03-s04-s04-prime-frequency-clock-filters.md)

At the nominal setting $s_0=\log 8+0.020895$ the error $|s_0-s_*|$ is less than $5\times10^{-6}$. For $|s-s_0|\le10^{-4}$ the only contributing prime power is $8$, whose term has slope $20\log 2/\sqrt 8$. For the [background $B$ and its kernel $A(x)=e^{-x/2}/(1-e^{-2x})$](ch03-s04-s04-prime-frequency-clock-filters.md#ou-prime-frequency-background-kernel), $s<2.101$, $s-\eta>2$ and $-A'(x)=A(x)(1/2+2/(e^{2x}-1))$ give $0<B'(s)<0.08$. Consequently $|S'(s)|<5$. With $Z>1.6663$ this gives
$$
0\le|\mathbb E I|-\rho\le (1-\rho)\left(\frac{5|s-s_*|}{1.6663}\right)^2 .
$$
`CERT` The bias is below $2.26\times10^{-10}$ at $s_0$ and below $10^{-7}$ with an additional delay error of up to $10^{-4}$. The latter bound also covers timing jitter independent of the draws and the reuse decision if every trial has $|pT-s_0|\le10^{-4}$, the exposures retain the proportions $0,pT/q,T$, and $\theta$ stays fixed across trials. The corresponding bound on total-duration error is $|T-s_0/p|\le10^{-4}/p$.

`ARGUED` Repeat the experiment independently $n\ge2$ times at the exact delay $s_*$, and write $\bar I=n^{-1}\sum_{j=1}^n I_j$. Even under pure redraw, $|\bar I|^2$ has expectation $1/n$. Pairing each reading with the others gives an unbiased estimator of $\rho^2$ at any fixed geometric phase,
$$
U_n=\frac{n|\bar I|^2-1}{n-1}
=\binom n2^{-1}\sum_{j<k}\operatorname{Re}(I_j\overline{I_k}).
$$
Independence across trials gives each summand mean $|\mathbb E I|^2=\rho^2$. When $\rho=0$, the mean reading is zero. Even two distinct pairs sharing one index have zero covariance, by conditioning on their shared reading. One summand has second moment $(1+|\mathbb E I^2|^2)/2$, and independent redraw gives $|\mathbb E I^2|=|F(2s_*)|^2$. Thus
$$
\operatorname{Var}_{\rho=0}(U_n)=\frac{1+|F(2s_*)|^4}{n(n-1)} .
$$

<a id="ou-three-exposure-doubled-delay"></a>

`CERT` The prime side determines the variance factor. Put $t=2s_*=\log 64+v$, where $0.04178<v<0.04180$. The only prime powers in the window are $64$ and $67$. With the [tent $g(x)=(1-|x|/\eta)_+$](ch03-s04-s04-prime-frequency-clock-filters.md#ou-prime-frequency-triangular-window), $S(t)=B(t)-(\log 2)g(v)/8-(\log67)g(\log67-t)/\sqrt{67}$. Use $\eta=1/20$ and $H(i/2)=8(\cosh(\eta/2)-1)/\eta$. Enclose the integral in the background between $\eta A(t+\eta)$ and $\eta A(t-\eta)$, and bound $Z$ by its retained mass and tail bound above. This gives $-0.0471<F(t)<-0.0466$, so the variance numerator is below $1.000005$. For example, with $100$ independent trials, declaring reuse when $U_{100}\ge0.04382$ has a false-positive probability of at most $5\%$ under pure redraw by the one-sided Chebyshev inequality. This test uses the exact window zero and ideal complex readings from the three exposures.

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

`ARGUED` Fix an axis $e$ in a small ball of the three-dimensional tangent space. Suppose that every plane through this axis passes the exact two-shape composition test with both mirrors. The continuous nonnegative reading on each section must be $c_P|v|^2$. All sections contain a common segment of the axis. At any allowed $r>0$, the reading $F(re)/r^2$ gives the common value of all $c_P$. These meridian sections therefore force one quadratic clock throughout the ball. This experiment requires rotations of the tested shapes within each probe plane.

For signed readings, meridian testing leaves additional freedom. Use Cartesian coordinates with common axis $z$. Put $F(x,y,z)=x^3/(x^2+y^2)$ where $x^2+y^2>0$, and set it to zero on the axis. This continuous function is linear on each meridian plane because at azimuth $\phi$ it equals the signed transverse coordinate times $\cos^3\phi$. On the equatorial plane the composition residual for displacements $2e_x,e_y$ is $-2/5$ and remains nonzero when both legs are scaled down together. If the full equatorial plane also passes the test, the common quadratic coefficient and the axial linear term on each meridian are fixed along the axis. The equatorial readings fix the remaining transverse linear term. Thus the complete signed reading has the form $c|v|^2+\ell(v)$ with $\ell$ a real linear functional in three dimensions.

Suppose only $M\ge1$ equally spaced meridian planes can be measured. At a fixed radius assume the normalized reading $H(u)=F(ru)/r^2$ has Lipschitz constant at most $L$ in unit-sphere distance and equals $c$ on these planes. Every direction lies within spherical distance $\pi/(2M)$ of the closest measured great circle, with equality halfway between two planes on the equator. Hence $\|H-c\|_\infty\le L\pi/(2M)$. Taking $H(u)=c+L\,\mathrm{dist}(u,S)$ for the union $S$ of the measured great circles attains the bound.

`ARGUED` If every starting direction gives equal times on average, must individual orthogonal concatenations also agree? In a three-dimensional tangent space take the first leg to be a unit vector $u$ and the second to be $tv$, with $v$ uniform on the unit circle perpendicular to $u$. Choose the positive reversible timing function

$$
T(x)=|x|^2\bigl[1+P_6(x_3/|x|)/32\bigr],\qquad P_6(s)=(231s^6-315s^4+105s^2-5)/16,\qquad T(0)=0 .
$$

The direct time minus the sum of the leg times is $D_t=T(u+tv)-T(u)-T(tv)$. Expanding the polynomial around the sampling circle and using $\langle\cos^{2k}\theta\rangle=\binom{2k}{k}/4^k$ and vanishing odd moments gives

$$
\mathbb E[D_t\mid u]=\frac{P_6(u_3)}{32}\frac{21t^2(4t^2-7)}{16(1+t^2)^2}.
$$

At $t=\sqrt7/2$ the conditional mean vanishes for every starting direction. For $u=e_1,\ v=e_2\cos\theta+e_3\sin\theta$ put $z=\sin^2\theta$. The individual difference is $441z^2(5-6z)/5632$, with root mean square $3087/90112$. Just $16$ equally spaced directions integrate both moments exactly because the square has trigonometric degree at most $12$. Scaling both legs by $r$ shrinks their timing difference by $r^2$, preserving the difference divided by $r^2$.

The clock is strongly convex away from the origin. Along unit-speed great circles, $P_6(n_3)$ and its first and second derivatives have magnitudes at most $1,6,36$, respectively. Write it as the angular mean over $\phi$ of $(n_3+i(n_1\cos\phi+n_2\sin\phi))^6$. The complex linear projection and its derivative along a great circle each have modulus at most $1$. The Hessian of the degree-two radial extension consists of a scalar term, a radial-tangent cross term and the spherical Hessian. The smallest eigenvalue of the clock Hessian is therefore at least $2-(2+6+36)/32=5/8$. For $e_3,e_1$ the left side of the parallelogram identity minus its right side is $-63/1024$, excluding a quadratic form. The model passes the mean test at every starting direction while an individual orthogonal path reveals a discrepancy.

`ARGUED` Which angular components can an averaged timing test miss when the two legs have equal lengths? Write $T(x)=|x|^2 f(x/|x|)$ with $f$ an even square-integrable function on the unit sphere. Fix the first leg $u$, sample the second leg $v$ uniformly on the perpendicular unit circle, and let $g(u)$ be the conditional mean of $T(u+v)-T(u)-T(v)$. Use the $L^2$ norm and distance for uniform spherical measure. Write $\mathcal Q$ for the restrictions of real symmetric quadratic forms to the unit sphere. Then

$$
\operatorname{dist}(f,\mathcal Q)\le\frac{4096}{2145}\,\|g\|_2 .
$$

The constant is attained. In particular, equality of mean times in almost every starting direction characterizes quadratic forms up to equality almost everywhere. A large positive constant angular term makes an attaining clock positive in every direction.

On spherical harmonics of degree $\ell$, averaging over the circle of directions with dot product $c$ against $u$ has multiplier $P_\ell(c)$. This follows by rotational symmetry and evaluation of a zonal harmonic at its pole. The direct direction for equal legs has dot product $1/\sqrt2$ against $u$, and the squared displacement before normalization is $2$. Hence the multiplier for $g$ is $m_\ell=2P_\ell(1/\sqrt2)-1-P_\ell(0)$. It vanishes at degrees $0,2$, which together span $\mathcal Q$. Over even degrees $4\le\ell\le126$, rational evaluation of the Legendre coefficients gives minimum $|m_\ell|=2145/4096$ at $\ell=10$.

For the infinite tail, average $(\cos\theta+i\sin\theta\cos\phi)^\ell$ over $\phi$ to obtain $P_\ell(\cos\theta)$ for $0<\theta<\pi$. Taking absolute values, applying $1-y\le e^{-y}$ and using $\sin\phi\ge2\phi/\pi$ on $0\le\phi\le\pi/2$ bounds $|P_\ell(\cos\theta)|$ by $\sqrt{\pi/2}/(\sqrt{\ell}\sin\theta)$. Thus for $\ell\ge128$ one has $|m_\ell|\ge1-(2\sqrt\pi+\sqrt{\pi/2})/\sqrt{\ell}>2145/4096$. Orthogonality across degrees gives the stability bound, with equality for any nonzero harmonic of degree ten. The mean test identifies the quadratic class. Distinguishing directional clock rates within that class requires directional readings.

`ARGUED` Keeping the timing difference on each equal-leg orthogonal path also tests anisotropy within the quadratic class. Sample the ordered orthonormal frame $(u,v)$ uniformly and put $D=2f((u+v)/\sqrt2)-f(u)-f(v)$. Let $\bar f$ be the angular mean. In the even-function model above the following bound is attained:

$$
\|f-\bar f\|_2\le\sqrt{\mathbb E D^2/3}.
$$

Vanishing mean square of the individual residuals forces the rate to be uniform in almost every direction. A nonconstant quadratic form passes the preceding conditional-mean test and has a strictly positive mean square here. For example, $f(n)=1+c(n_3^2-1/3)$ with sufficiently small nonzero $c$ stays positive and attains equality.

Put $w=(u+v)/\sqrt2$. All three unit vectors have uniform marginal distributions, with $u\cdot v=0$ and $u\cdot w=v\cdot w=1/\sqrt2$. Expand $D^2$ and average over frames. The coefficient on the squared norm in spherical harmonic degree $\ell$ is

$$
h_\ell=6+2P_\ell(0)-8P_\ell(1/\sqrt2).
$$

The constant term has $h_0=0$. Rational evaluation over even degrees $2\le\ell\le126$ gives the minimum $h_2=3$. For $\ell\ge128$ the preceding circle-integral estimate yields $h_\ell\ge6-(2\sqrt{\pi/2}+8\sqrt\pi)/\sqrt{\ell}>3$. Summation over degrees proves the inequality, and the degree-two harmonic attains the constant. If the root mean square error in the reported timing residuals is at most $\delta$, their reported root mean square plus $\delta$ bounds the true root mean square.

`MODEL` How much directional timing error can a single bit per preparation reveal? Keep the uniform orthogonal frames and the even function $f$ above. Assume a known bound $\operatorname{ess\,sup}f-\operatorname{ess\,inf}f\le W$ with $W>0$. Draw one signed zero ordinate $\Gamma$ from the full centered Poisson preparation and use it on both the direct and the broken route of that trial. Draw an exponential gain $Y$ of mean $1$, with frame, ordinate and gain mutually independent. At effective phase scale $\tau>0$ the ideal detector clicks with conditional probability $[1-\cos(Y\tau\Gamma D)]/2$. If the equal legs have radius $r$, the timing scale $r^2$ is included in $\tau$.

Let $M(x)=\mathbb E[(1+\Gamma^2x^2)^{-1}]$ be the [full-spectrum response to randomized gain](ch03-s04-s02-four-leg-orthogonal-routes.md), and put $\sigma^2=\|f-\bar f\|_2^2$. The overall click probability $q$ per preparation satisfies

$$
q\ge \frac{3\sigma^2}{8W^2}\,[1-M(2W\tau)] .
$$

`ARGUED` Integrating over the gain gives conditional click probability $\tau^2\Gamma^2D^2/[2(1+\tau^2\Gamma^2D^2)]$. Since $|D|\le2W$, replacing $D^2$ by $4W^2$ in the denominator gives a lower bound. The frame and the ordinate are independent, and the preceding pathwise estimate gives $\mathbb E D^2\ge3\sigma^2$. The full spectrum has nonzero ordinates, so at every $\tau>0$ the click probability vanishes exactly for clocks that are isotropic almost everywhere.

For example, take a known positive lower bound $\gamma_*\le|\Gamma|$ and set $\tau=(2W\gamma_*)^{-1}$. Then $M(2W\tau)\le1/2$. For clocks with $\sigma\ge W/10$, the click probability is at least $3/1600$. In this ideal detector model the probability of observing no clicks in $2454$ independent preparations is at most $(1-3/1600)^{2454}<1/100$. An isotropic clock has zero click probability. This threshold bounds the miss rate of the proposed experiment. An application requires calibration of gain, dark counts and detection efficiency.

`ARGUED` What else does scanning the effective scale $\tau$ reveal in this ideal one-bit experiment? Put $X=|D|$ and write $q(\tau)$ for the overall click probability above. For $0<s<1$,

$$
\mathbb E X^s=
\frac{4\sin(\pi s/2)}{\pi\,\mathbb E|\Gamma|^s}
\int_0^\infty q(\tau)\,\tau^{-1-s}\,d\tau .
$$

In the full centered Poisson preparation each ordinate carries weight of order its inverse height squared, and the count of positive ordinates is $O(T\log T)$. Thus the spectral moment is finite and strictly positive in this strip. Substitute the nonnegative conditional click probability, interchange integration and expectation, and change variable to $y=\tau|\Gamma|X$. The constant comes from $\int_0^\infty y^{1-s}/(1+y^2)\,dy=\pi/[2\sin(\pi s/2)]$. The case $X=0$ contributes zero. Independent sampling factors the moment of the product. Since $0\le X\le2W$, its moment is holomorphic in the complex variable $s$ for $\Re s>0$. Exact values on a real open interval determine all positive integer moments. Together with the total mass these determine the distribution of $X$ on its bounded interval. This conclusion uses the entire exact gain curve. Analytic continuation alone gives no stable inversion for noisy data.

The fraction of paths with exactly equal times can also be read at high gain as $\Pr(D=0)=1-2\lim_{\tau\to\infty}q(\tau)$. Each nonzero residual contributes vanishing mean cosine in this limit. Suppose in addition that every nonzero $X$ is at least $h>0$, and $|\Gamma|\ge\gamma_*>0$. At a finite gain put $b=(1+\tau^2\gamma_*^2h^2)^{-1}$ and $m=1-2q(\tau)$. Then $\max\{0,(m-b)/(1-b)\}\le\Pr(D=0)\le m$. This interval follows by bounding the remaining cosine from each nonzero residual in $[0,b]$.

`ARGUED` How accurately can a finite record identify the fraction of paths with exactly equal times? Consider two tangent clocks in the stated model, $T_0(x)=|x|^2$ and $T_\epsilon(x)=|x|^2+\epsilon x_3^2$, with $\epsilon>0$. Both are positive definite, smooth and reversible. On a uniform orthogonal frame $(u,v)$ the first clock has zero residual, and the second has $D=2\epsilon u_3v_3$. This residual is nonzero almost surely, and $|D|\le\epsilon$ since $u_3^2+v_3^2\le1$. The exact-equality fraction changes from $1$ to $0$ under an arbitrarily small perturbation of the clock rate.

Give the ideal one-bit detector at most $N$ independent preparations. Each scale may depend on earlier records, subject to $\tau\le\tau_{\max}$. For $0<s<1$ the total variation distance between the full record laws of these clocks is at most

$$
\min\!\left\{1,\ \frac{N}{2}(\tau_{\max}\epsilon)^s\mathbb E|\Gamma|^s\right\}.
$$

Indeed, after averaging the exponential gain, the conditional click probability at $z=\tau|\Gamma D|$ obeys $z^2/[2(1+z^2)]\le z^s/2$. Couple the random choices of both experiments until the first click. The flat clock always gives a blank record. Even with adaptive changes of scale the chance that the records diverge is bounded by the sum of at most $N$ such bounds. Here the record includes the chosen scale, the click and optionally the frame label. Each preparation uses a fresh independent gain and ordinate. Taking $\epsilon$ small makes the record laws arbitrarily close. With equal priors, every test then has mean error at least arbitrarily close to $1/2$. Uniform inference of the exact-equality fraction at fixed sample count and maximum gain requires further control on nonzero residuals, or a timing tolerance can be specified instead.

`ARGUED` For the quadratic clock above, the full zero spectrum gives a sample scale for detection. Fix the effective scale $\tau>0$, write $t=\tau\epsilon$, and use dimensionless phase units. Put $F(z)=\mathbb E\cos(z\Gamma)$ and let $c=\lim_{z\to0}(1-F(z))/(|z|\log(1/|z|))>0$ be the [cusp coefficient of the centered Poisson preparation](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp). The click probability per preparation satisfies

$$
q_\epsilon\sim\frac{2c}{3\pi}\,t\log(1/t)\qquad(t\downarrow0).
$$

Put $B=2|u_3v_3|$, so $q_\epsilon=\mathbb E[1-F(tYB)]/2$. The third row of a uniform frame is uniform on the sphere, and we can write $u_3=\sin\theta\cos\phi,\ v_3=\sin\theta\sin\phi$. Thus $\mathbb E B=\mathbb E\sin^2\theta\,\mathbb E|\sin(2\phi)|=4/(3\pi)$, while $\mathbb E Y=1$. On $Y\le t^{-1/2}$ the relative error in the cusp expansion tends uniformly to zero. The moment $\mathbb E[YB|\log(YB)|]$ is finite, with the integrand defined by continuity at zero. The remaining exponential tail contributes at most $e^{-t^{-1/2}}$ to the click probability. Averaging the cusp gives the displayed coefficient.

For $0<\alpha<1$, distinguish the two specified simple hypotheses by declaring anisotropy at the first click. The minimum number of independent preparations for this rule to attain a miss rate at most $\alpha$ satisfies

$$
N_\alpha=\left\lceil\frac{\log\alpha}{\log(1-q_\epsilon)}\right\rceil
\sim\frac{3\pi\log(1/\alpha)}{2c\,t\log(1/t)}.
$$

This calculation assumes a fixed scale on every trial and zero dark counts for the flat clock. The logarithmic factor comes from the full zero spectrum, and the spherical constant comes from sampling the orthogonal frame.

## Which moment distinguishes the routes when the height label is erased? {#ou-clock-untagged-octave-even-moments}

`MODEL` Sample a positive zero ordinate $\gamma\in[T,2T)$ with analytic multiplicity. Under the critical-line input, write $x=T/\gamma$ for the normalized scale. Zero counting gives the limiting octave density $x^{-2}$ on $[1/2,1]$. Fix $\kappa>0$ and take the short leg $b=\kappa\gamma/(\gamma^2+1/4)$ and the long leg $3b$. The direct arc has length $\arccos(\cos(3b)\cos b)$. After multiplication by $T/\kappa$, the sum and difference of the legs converge uniformly over the octave to $4x,2x$, and the direct arc converges uniformly to $y=\sqrt{10}\,x$. The moment equations below use these limiting radii. Each of the two orthogonal steps has a fair marginal sign. Their dependence may vary with height, so the broken route selects $4x$ with probability $t(x)$ and $2x$ otherwise. Only $y$ is retained in the report. [Critical-line input](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [Octave model and low moments](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7301964333)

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

## Separating one signed arc from two with a variance calibration {#ou-signed-orthogonal-noise-boundary}

`ARGUED` Use the shared constant-speed timing convention for the [one-arc and two-step signed readouts](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-four-leg-native-gates). Let the positive normalized leg lengths be $\ell_1,\ell_2$, and write $A=\ell_1+\ell_2$, $D=|\ell_1-\ell_2|$, $S=A^2$, and $\Delta=A^2-D^2=4\ell_1\ell_2$. At a relative short-arc scale $\epsilon$, one arc has a fair signed report $\pm\epsilon A$. The two-step readout is symmetric under common sign reversal. Its absolute report is $\epsilon A$ with probability $1-q$ and $\epsilon D$ with probability $q$, where $q$ is the probability that the two signs disagree. Add independent Gaussian readout noise of variance $1+\delta\epsilon^2$, with unknown $\delta\in[-c,c]$. Require each hypothesis's error to meet a common target uniformly over its own calibrations.

For $q=0$ the entire signed increment law agrees. For $q>0$ the two second-moment coefficients differ by $q\Delta$. The fourth cumulant of the one-arc signal is $-2S^2\epsilon^4$. The two-step signal has second and fourth moment coefficients $S-q\Delta$ and $S^2-2Sq\Delta+q\Delta^2$. Therefore the fourth cumulant gap is $\epsilon^4\Delta_4$, with

$$
\Delta_4=q\Delta\,[4S+(1-3q)\Delta]>0.
$$

Gaussian noise adds to the second cumulant and leaves the fourth cumulant fixed. Put $g=q\Delta-2c$ and $z=\Phi^{-1}(1-\eta)$ for target error $0<\eta<1/2$. If $g>0$, the two variance bands have a gap $g\epsilon^2$. The sample second moment has limiting per-reading variance $2$. The nearest endpoint pair has single-reading chi-squared distance with leading term $g^2\epsilon^4/2$. The normal threshold at the gap midpoint and the endpoint likelihood lower bound give leading count $8z^2\epsilon^{-4}/g^2$.

For $g\le0$ two allowed calibrations give equal variance. The sample fourth cumulant uses $\overline{Y^4}-3(\overline{Y^2})^2$, whose centered influence at the standard normal limit is $H_4(Y)=Y^4-6Y^2+3$ and has variance $24$. Its mean gap is asymptotically $\Delta_4\epsilon^4$, uniformly over the compact calibration band. At exactly matched variance, the two densities' relative Hermite expansions first differ in $H_4$, giving single-reading chi-squared leading term $\Delta_4^2\epsilon^8/24$. The independent likelihood limit meets the same error as the midpoint cumulant test. Thus the leading count is $96z^2\epsilon^{-8}/\Delta_4^2$, including variance bands that touch.

If $c>0$ and $q=q(\epsilon)$ decreases to zero, the matched-variance density difference has a factor $q$, since the two laws coincide at $q=0$. The Hermite remainder after the fourth term can be bounded by $O(q\epsilon^6)$ in Gaussian weighted norms by differentiating the matched densities in $q$. The same threshold and likelihood comparisons give leading count $96z^2\epsilon^{-8}/[q^2\Delta^2(4S+\Delta)^2]$. When actual zero ordinates select the gate labels, use classical RH for the zero preparation and calibrate the sign-disagreement probability in that protocol. [Zero-window gate preparation](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7293931854)
