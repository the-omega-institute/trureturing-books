# Meridian Sections and Orthogonal Path Readings of a Three-Dimensional Clock

Angles and leg lengths specify the orthogonal paths whose clock readings probe directional dependence. The [two-triangle timing experiment](appendix-a-two-shape-tangent-clocks.md#ou-clock-homogeneous-shapes) gives the composition test.

## Deterministic readings on meridian planes {#meridian-clock-plane-readouts}

`ARGUED` Fix an axis $e$ in a small ball of the three-dimensional tangent space. Suppose that every plane through this axis passes the exact two-shape composition test with both mirrors. The continuous nonnegative reading on each section must be $c_P|v|^2$. All sections contain a common segment of the axis. At any allowed $r>0$, the reading $F(re)/r^2$ gives the common value of all $c_P$. These meridian sections therefore force one quadratic clock throughout the ball. This experiment requires rotations of the tested shapes within each probe plane.

For signed readings, meridian testing leaves additional freedom. Use Cartesian coordinates with common axis $z$. Put $F(x,y,z)=x^3/(x^2+y^2)$ where $x^2+y^2>0$, and set it to zero on the axis. This continuous function is linear on each meridian plane because at azimuth $\phi$ it equals the signed transverse coordinate times $\cos^3\phi$. On the equatorial plane the composition residual for displacements $2e_x,e_y$ is $-2/5$ and remains nonzero when both legs are scaled down together. If the full equatorial plane also passes the test, the common quadratic coefficient and the axial linear term on each meridian are fixed along the axis. The equatorial readings fix the remaining transverse linear term. Thus the complete signed reading has the form $c|v|^2+\ell(v)$ with $\ell$ a real linear functional in three dimensions.

Suppose only $M\ge1$ equally spaced meridian planes can be measured. At a fixed radius assume the normalized reading $H(u)=F(ru)/r^2$ has Lipschitz constant at most $L$ in unit-sphere distance and equals $c$ on these planes. Every direction lies within spherical distance $\pi/(2M)$ of the closest measured great circle, with equality halfway between two planes on the equator. Hence $\|H-c\|_\infty\le L\pi/(2M)$. Taking $H(u)=c+L\,\mathrm{dist}(u,S)$ for the union $S$ of the measured great circles attains the bound.

## Directional averaging and quadratic clocks {#meridian-clock-averaged-quadratics}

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

## Gain scans and finite samples {#meridian-clock-finite-samples}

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

## Which directions need supplemental tests when slopes are bounded? {#ou-forward-clock-bounded-slopes}

`MODEL / ARGUED` Use the [right-join routes on the regular section](appendix-a-actual-body-transport.md#ou-conformal-right-join-clock) and let $h(z,m)$ be the local rate per unit $dx$. Assume $h$ is $C^1$ in position $z$ and slope $m$, and the instrument allows slopes in $[-M,M]$ for $M\ge1$. The slopes at a right join have product $-1$, so every leg on a one-join or two-join route satisfies $1/M\le |m|\le M$. A smooth rate perturbation supported in $|m|<1/M$ leaves these comparisons unchanged.

For a missing slope $q$, compare its straight leg with the two-join route of slopes $1,-1,1$. The respective $x$-widths are $D(1+q)/4,D(1-q)/2,D(1+q)/4$, all positive, and both routes have endpoint displacement $(D,Dq)$. Continuity makes a dense set of supplemental slopes sufficient throughout the missing interval. Any open interval left untested still admits an invisible smooth perturbation supported there.

Suppose every tested reading differs by at most $\varepsilon D$, where $D$ is the common horizontal width. Shrink each pair of routes to the start $z$. Let $\ell_p(q)$ interpolate the rates at slopes $p,-1/p$ at mean slope $q$. The right-join comparisons give $|\ell_p(q)-\ell_1(q)|\le\varepsilon$ wherever both slope pairs admit $q$. For $p\ge1$, continuity extends this bound to $[-1/p,1]$. The errors at both ends are at most $\varepsilon$. Extrapolating to $p$ gives

$$
\left|h(z,p)-\ell_1(p)\right|
\le \varepsilon\left(1+\frac{2(p-1)}{1+1/p}\right)
\le (2M-1)\varepsilon .
$$

Reversing azimuth handles extrapolation at the other end. The supplemental slopes have error at most $\varepsilon$, giving a uniform fit to $(2M-1)\varepsilon$ throughout $[-M,M]$. When $\varepsilon=0$, the rate is $A(z)+B(z)m$. Compare both orders of the one-join route with slopes $1,-1$ against a common two-join route to test zero circulation around arbitrarily small diamonds. This gives $B_x=A_\varphi$, so the increment on the rectangle is $dF$. Positivity throughout the permitted interval is equivalent to $A>M|B|$.

The linear growth in $M$ is attainable in order. Take a smooth even function $g$ with $g(m)=|m|$ for $|m|\ge1/M$ and $0\le g(m)\le1/M$ elsewhere. For example, convolve absolute value with a smooth even probability density supported in $(-1/M,1/M)$. Use $h(z,m)=2+\varepsilon g(m)$. For any allowed pair $p,-1/p$, its interpolated $g$ reading at mean slope $q$ lies in $[|q|,|q|+1]$. The excess over $|q|$ is largest at $q=0$, where it is $2p/(1+p^2)\le1$. The discrepancy between any tested right-join pair is therefore at most $\varepsilon D$. The supplemental $g(q)$ differs from the $1,-1$ reference value $1$ by at most $1$. At $-M,0,M$, any affine fit has uniform error at least $\varepsilon(M-g(0))/2$.

### How accurately can finitely many tests measure the residual on the missing slopes? {#ou-forward-clock-blind-slope-sampling}

Suppose the right-join comparisons are exact, so $h(z,m)=\ell_1(m)$ on visible slopes. Fix $z$. The blind interval has width $W=2/M$, and the residual $r(m)=h(z,m)-\ell_1(m)$ has known zero values at both endpoints. Adding a common endpoint increment leaves all route comparisons invariant. Absolute rates require independent calibration. Assume $r$ is $C^2$ with $|r''|\le\Lambda$. Each supplemental test gives a local residual at a chosen slope to absolute error at most $\varepsilon$. Take $N$ equally spaced interior samples and interpolate linearly using the two exact endpoints. The error is at most $\varepsilon+\Lambda W^2/(8(N+1)^2)$. Estimating zero gives the independent bound $\Lambda W^2/8$.

Any deterministic scheme following an all-zero transcript leaves a gap of length at least $W/(N+1)$. Scale a fixed smooth bump to a subinterval of length $W/(N+1)$ in this gap, with second derivative bound $\Lambda$. Its height is of order $\Lambda W^2/(N+1)^2$. Both signs of the bump give the zero transcript. For a randomized scheme, put a randomly signed bump uniformly in one of $2(N+1)$ equal subintervals. With the random seed fixed, the all-zero transcript visits at most $N$ subintervals. The two signs therefore give a common output in at least half the cases, giving the same order of expected uniform loss. A separate smooth bump of height $\min\{\varepsilon,c\Lambda W^2\}$ for a fixed $c>0$ can be hidden by the error at every slope. Together these lower bounds give a minimax uniform error of the following order, with worst-case expected uniform loss for randomized schemes.

$$
\min\left\{\Lambda W^2,\ \varepsilon+\frac{\Lambda W^2}{(N+1)^2}\right\}.
$$

## What do a direct segment and two orthogonal legs measure? {#ou-forward-clock-direct-broken-local}

`MODEL / ARGUED` On the regular meridian section let $s=(x+\varphi)/2$ and $t=(x-\varphi)/2$. The positive coordinate axes are orthogonal and both point forward. Let the local clock integrate a continuous positively homogeneous rate $F(q,v)$. Write $A=F(q,e_s)$ and $B=F(q,e_t)$ and suppose both axis rates are $C^1$. Compare the direct segment in direction $v=ae_s+be_t$ with the route that takes the $s$ leg first and the $t$ leg second. Both routes have displacement $hv$, with $a,b>0$.

If the difference is $o(h)$, dividing by $h$ and taking $h$ to zero gives $F(q,v)=aA(q)+bB(q)$. When this holds at every point and in every forward direction, the clock integrates the one-form $A\,ds+B\,dt$ throughout the forward cone. The second-order term of direct minus broken time is then $-ab h^2 K(q)/2$, where $K=\partial_s B-\partial_t A$. If the difference is also $o(h^2)$, the rectangle has an endpoint potential $T$ with $dT=A\,ds+B\,dt$. The local rates can vary from place to place. Every route between the same endpoints reads $T(q_{\rm end})-T(q_{\rm start})$.

Flat-spacetime proper time distinguishes the direct segment from the broken route. Put $\tau=s+t$ and $\xi=\nu(s-t)$ with $0<\nu<1$, in units where light speed is one. Both coordinate legs are future timelike, and the two orders have proper time $h\sqrt{1-\nu^2}(a+b)$. The direct segment has proper time $h\sqrt{(a+b)^2-\nu^2(a-b)^2}$, which is strictly larger for $a,b>0$.

### Can two scales separate directional error from clock curvature? {#ou-forward-clock-direct-broken-two-scales}

`MODEL / ARGUED` Fix a direction $v=ae_s+be_t$ and put $G(q,v)=F(q,v)-aA(q)-bB(q)$. Suppose the spatial first derivatives of $A$, $B$ and $F(\,\cdot\,,v)$ are Hölder with exponent $\alpha\in(0,1]$ and seminorm bounded by $L$. Center the common endpoints at $q\pm hv/2$ and let $D_h$ be the direct time minus the same ordered broken time. The direct segment is centered at $q$, while the centers of the $s$ and $t$ legs are displaced by $-hb e_t/2$ and $ha e_s/2$. Integrating their Taylor expansions yields
$$
D_h=hG(q,v)-\frac{ab}{2}h^2K(q)+O(Lh^{2+\alpha}).
$$

With absolute error at most $\eta$ per comparison, use the two reports $\widetilde D_h$ and $\widetilde D_{h/2}$ to form
$$
\begin{aligned}
\widehat G&=\frac{4\widetilde D_{h/2}-\widetilde D_h}{h},\\
\widehat K&=\frac{4(2\widetilde D_{h/2}-\widetilde D_h)}{ab h^2}.
\end{aligned}
$$
Their errors are $O(Lh^{1+\alpha}+\eta/h)$ and $O(Lh^\alpha+\eta/h^2)$, with constants allowed to depend on the fixed direction. Where the regular chart admits routes with $h=(\eta/L)^{1/(2+\alpha)}$, the errors are $O(L^{1/(2+\alpha)}\eta^{(1+\alpha)/(2+\alpha)})$ and $O(L^{2/(2+\alpha)}\eta^{\alpha/(2+\alpha)})$ simultaneously.

Both rates have matching lower bounds even with the same seminorm bound on every normalized direction and randomized adaptive comparisons of arbitrary forward routes. Choose a baseline rate $C(a+b)$ large enough to keep both perturbed rates positive, and perturb it by a smooth bump of either sign and amplitude $cLr^{1+\alpha}$ in the disk of radius $r$ around $q$. For $G$, multiply the bump by a smooth directional factor that vanishes on both axes and equals one at the tested direction. For $K$, use the linear factor $a$ and a spatial bump with $t$ derivative $1/r$ at its center. Because $s+t$ is monotone along a forward route, its total increase within the support is at most $2\sqrt{2}r$. Taking $r$ to be a small fixed multiple of $(\eta/L)^{1/(2+\alpha)}$ allows every comparison to return the baseline reading within the error tolerance. The two signs produce the same reports and give target values separated by the stated error orders.

### Can three directional clock differences recover the meridian Lorentzian form? {#ou-forward-clock-lorentz-defect-inversion}

`MODEL / ARGUED` Suppose the rate at a point comes from a Lorentzian form of signature $(+,-)$ and both known coordinate axes are independent future timelike vectors. Let the axis rates be $A,B>0$ and write the mixed entry as $AB+D$. Reverse Cauchy–Schwarz gives $D>0$. At direction $(t,1-t)$ put $L(t)=At+B(1-t)$ and $x(t)=t(1-t)$. The direct proper-time rate is $F(t)=\sqrt{L(t)^2+2Dx(t)}$, and the directional defect measured in the preceding section is $G(t)=F(t)-L(t)$.

Read $G(t)>0$ at any three distinct interior nodes and form $H(t)=x(t)/G(t)$. Squaring gives $L=DH-G/2$. For a three-node second difference $\ell$ that annihilates affine functions, $D=(\ell G)/(2\ell H)$. The denominator is nonzero because $G''=-D(2AB+D)/F^3<0$. Then any two nodes recover the affine function $L$ and hence the entries $A^2,B^2,AB+D$. Given two exact readings, varying $D$ and solving the two linear equations for nearby positive $A,B$ preserves both reports. These same reports also replay the choices of a deterministic adaptive two-query design.

Fix nodes $1/4,1/2,3/4$ and restrict $A,B\in[1/2,2]$ and $d\le D\le1$, with $0<d\le1/2$. For absolute error $\eta$ in the directional defect reports, the worst-case error in the metric coefficients has order $\min(1,\eta/d^2)$. At the three nodes, $G$ and $\lvert\ell G\rvert$ are comparable to $D$, so $\lvert\ell H\rvert$ is bounded below. For $\eta\le cd^2$ the error in $H$ is $O(\eta/D^2)$, and the quotient for $D$ has error $O(\eta/D)$. The formula $L=DH-G/2$ gives $O(\eta/D^2)$ error in $A,B$. At larger noise a fixed matrix attains the constant-order bound.

For the lower bound, start from $A=B=1,D=d$ and multiply all three parameters by $z\in[1,5/4]$. Then $G_z(t)=2dx(t)/(\sqrt{1+2dx(t)/z}+1)$ has $z$ derivative $O(d^2)$ uniformly in direction. Take $\lvert z-1\rvert$ to be a small fixed multiple of $\min(1,\eta/d^2)$. Both metrics can give identical directional reports, with diagonal entries separated by this order. The construction also gives the lower bound with extra readings and randomized adaptive directions.

### How many directions recover a higher-dimensional proper-time quadratic? {#ou-forward-clock-lorentz-minimal-directions}

`MODEL / ARGUED` Let the $n\ge2$ known coordinate vectors all be future timelike. Write $A_i=\sqrt{g_{ii}}$ and $D_{ij}=g_{ij}-A_iA_j$. For a direction $v=\sum_i a_i e_i$ with nonnegative weights, the defect $G(v)=\sqrt{g(v,v)}-\sum_i a_i A_i$ satisfies
$$
G(v)\sum_i a_i A_i-\sum_{i<j} a_i a_j D_{ij}=-G(v)^2/2.
$$
Exactly $n(n+1)/2$ directional readings suffice for recovery. Start with three ratios in the $(1,2)$ face to recover its two axis rates and mixed entry. For each remaining axis $j$, use two ratios in the $(1,j)$ face to recover $A_j,D_{1j}$. The two linear equations are independent because $H(t)/(1-t)$ is strictly increasing in $t$. With $y=t/(1-t)$, it equals $\bigl(\sqrt{(A_1y+A_j)^2+2D_{1j}y}+A_1y+A_j\bigr)/(2D_{1j})$. In every other coordinate face both axis rates are now known, so one reading recovers the mixed entry.

For a deterministic adaptive design, fix its actual reports and selected directions. Each report gives one linear constraint above. Fewer than $n(n+1)/2$ readings leave a nonzero kernel direction. A small perturbation in that direction stays in the open domain of Lorentzian forms with future timelike coordinate vectors. Each original report remains the unique nonnegative root of its quadratic equation. The same reports therefore replay the same sequence of directions.

The same minimum-size design attains the two-dimensional noise rate. Suppose all $A_i\in[1/2,2]$, $D_{ij}\in[d,1]$, and the direction weights sum to one. The three anchor nodes estimate $A_1$ to error $O(\eta/d^2)$. For the two nodes on face $(1,j)$ set $P_i=G_i/t_i$ and $E_i=(G_i^2+2A_1t_iG_i)/(2t_i(1-t_i))$. Then $D_{1j}=E_i+A_jP_i$. At $t_1=1/4,t_2=3/4$, the difference $P_1-P_2$ is comparable to $D_{1j}$. Noise changes each $P_i$ by $O(\eta)$, and using the estimated $A_1$ gives an error of $O(\eta+D_{1j}|\widehat A_1-A_1|)$ in $E_i$. Subtract the two equations to estimate $A_j$ with error $O(\eta/d^2)$. Each remaining mixed entry uses the two estimated axis rates and one reading. The coefficient error has the same order with constants independent of dimension.

For the lower bound take $A_i=z$ and $D_{ij}=zd$ for $1\le z\le5/4$. The matrix $(z^2+zd)J-zdI$, where every entry of $J$ is one, has one positive and $n-1$ negative eigenvalues. For normalized weights put $Q=\sum_{i<j}a_i a_j\le1/2$. The defect is $2dQ/(\sqrt{1+2dQ/z}+1)$, with $z$ derivative uniformly $O(d^2)$, and the diagonal entries are $z^2$. This gives the same worst-case error $\min(1,\eta/d^2)$, including the constant-order regime.

### How accurately can finite routes separate the common rate from the mixed term? {#ou-forward-clock-lorentz-slab-inversion}

`MODEL / ARGUED` Put $\tau=s+t$. Suppose both axis rates are $z(\tau)\in[1,5/4]$ and the mixed parameter is $D=dzw$, with known $0<d\le1/4$ and $w(\tau)\in[1,2]$. Assume that $z,w$ each have first derivative supremum and $\alpha$-Hölder seminorm at most $0<L\le1$, with $0<\alpha\le1$. A same-endpoint comparison has absolute error at most $\eta$. When $\eta/(d^2L)$ is sufficiently small and the required routes fit in the regular chart, the optimal errors for the point values $z,w$ have orders
$$
\begin{aligned}
R_z&=L^{1/(2+\alpha)}(\eta/d^2)^{(1+\alpha)/(2+\alpha)},\\
R_w&=L^{1/(2+\alpha)}(\eta/d)^{(1+\alpha)/(2+\alpha)}.
\end{aligned}
$$
The lower bounds allow randomized adaptive comparisons of arbitrary forward routes.

For direction $(t,1-t)$ write $x=t(1-t)$. The endpoint increment $z(\tau)\,d\tau$ cancels between same-endpoint routes. The remaining directional term vanishes on the coordinate axes. The difference between the centered direct segment and its broken route with $\tau$ width $h$ is the integral of $G_x=2dwx/(\sqrt{1+2dwx/z}+1)$ over that interval. Fix $0<x_1<x_2\le1/4$, and set $U_x=G_x/(dx)$, $u=U_{x_1}$ and $V=(U_{x_1}-U_{x_2})/d$. The integral formula below bounds $V$ away from zero. The derivatives of $u$ and $V$ in $z,w$ stay bounded as $d$ tends to zero.
$$
V=\int_{x_1}^{x_2}
\frac{2w^2\,dx}{z\sqrt{1+2dwx/z}\,(1+\sqrt{1+2dwx/z})^2}.
$$
Squaring gives $w=U_x+dxU_x^2/(2z)$ at either node. Subtract the equations to solve for $z$ and substitute back to obtain $w$.
$$
z=\frac{x_2(u-dV)^2-x_1u^2}{2V},
\qquad w=u+\frac{dx_1u^2}{2z}.
$$

First compare both directions at width $h_z=(\eta/(d^2L))^{1/(2+\alpha)}$. Divide each report by $h_zdx_i$ to estimate its averaged $U_{x_i}$, then divide their difference by $d$ to estimate averaged $V$. Symmetric averaging has bias $O(Lh_z^{1+\alpha})$ and the normalized noise is at most $O(\eta/(d^2h_z))$, giving error $O(R_z)$ in $z$. Measure $x_1$ once more at the shorter width $h_w=(\eta/(dL))^{1/(2+\alpha)}$ for an estimate of $u$ with error $O(R_w)$. The substitution for $w$ weights the error from $z$ by $O(d)$, leaving total error $O(R_w)$.

For the lower bounds, add a smooth bump of width $r$ and amplitude $cLr^{1+\alpha}$ to either $z$ or $w$, fixing the other. The derivatives of $G_x$ in the two parameters are uniformly bounded by $O(d^2)$ and $O(d)$ respectively. A forward route accumulates at most $2r$ of $\tau$ inside the support. Choose $r$ to be a small fixed multiple of $h_z$ or $h_w$. All same-endpoint comparisons can then return the baseline reports, and the perturbed point value changes by order $R_z$ or $R_w$.

### Do two comparisons suffice when the paths may turn repeatedly? {#ou-forward-clock-lorentz-two-comparisons}

`MODEL / ARGUED` With arbitrary forward same-endpoint routes in the same model, two comparisons attain $R_z,R_w$. Keep the ordinary direct-versus-broken comparison at direction $x_1$ and short width $h_w$. For the long width $h_z$ take total displacement $(h_z/2,h_z/2)$ and divide the $\tau$ interval into $m$ equal cells of length $\Delta=h_z/m$. In each cell the first path spends equal spans in the two complementary directions with $x=x_1$. The second spends only a central fraction $\theta=x_1/x_2$ in the two complementary directions with $x=x_2$. Use one coordinate axis in each outer span to complete the displacement. Both paths advance by $(\Delta/2,\Delta/2)$ in every cell.

With $\chi$ the indicator of each central span, the long comparison reads $d^2x_1\int V\,d\tau+dx_2\int(\theta-\chi)U_{x_2}\,d\tau$. On each cell the weight $\theta-\chi$ has zero mean and zero first moment. The Hölder derivative bound limits the second term to $O(L\Delta^{1+\alpha}/d)$ after normalization. Take $m=\lceil d^{-1/(1+\alpha)}\rceil$ to make this $O(Lh_z^{1+\alpha})$, the order of the averaging bias. Together with the observation error, the long comparison gives $V$ to error $O(R_z)$. Substituting the short comparison estimate of $u$ into the inverse gives the two optimal rates above.

A single deterministic exact comparison cannot distinguish all constant profiles. Restrict $z,w$ to a small circle in the parameter rectangle. The response of any fixed route pair is a continuous scalar function of the parameters. An injection would make the circle homeomorphic to a nondegenerate real interval. Removing an interior point disconnects the interval, while removing one point from the circle leaves it connected.

### How many switches does the binary route design need? {#ou-forward-clock-lorentz-gated-switching}

`MODEL / ARGUED` In the long comparison above keep the first route at $x_1$ and let the second alternate between $x_2$ and the coordinate axes. Let its indicator $\chi$ have total active time $\theta h$ and be constant on at most $M$ intervals. For $M\ge3$ and $h\le1$, the least worst-case extra error after normalization is of order $(L/d)(h/M)^{1+\alpha}$. Centering the active span of each cell gives the upper bound.

For the lower bound fix $z=1$ and start with the constant $U_{x_2}$ corresponding to $w=3/2$. Add a smooth bump in each constant interval, with the sign of $\theta-\chi$ and amplitude $cL\ell^{1+\alpha}$ for interval length $\ell$. Each bump is supported in the interior of its interval, so the sum retains the derivative Hölder bound up to a constant. Set $w=U_{x_2}+dx_2 U_{x_2}^2/2$. Small $c$ keeps $w$ within the original bounds. The constant cancels and the bump integrals contribute at least $c'L\sum\ell^{2+\alpha}$, which is at least $c'Lh^{2+\alpha}/M^{1+\alpha}$ by convexity. Thus this binary design needs order $d^{-1/(1+\alpha)}$ constant spans to keep the extra error within the $O(Lh^{1+\alpha})$ averaging budget.

### How many same-endpoint comparisons recover several mixed rates? {#ou-forward-clock-lorentz-mixed-profile-count}

`MODEL / ARGUED` Suppose $n$ axes share the rate $z(\tau)$, with $\tau$ the sum of the coordinates, and each coordinate face has a relative mixed profile $w_{ij}(\tau)$ so that $D_{ij}=dzw_{ij}$. Keep the same profile bounds and require pointwise Lorentzian matrices with axes in a common time cone. One long comparison and one short comparison per coordinate face suffice. Use the long comparison in a reference face and combine it with that face's short report to estimate $z$ to error $O(R_z)$. Every short report estimates its own $U_{x_1}$. Substitution gives error $O(R_w)$ for each $w_{ij}$. The total is $1+n(n-1)/2$ comparisons, with entrywise error constants independent of dimension.

For the lower bounds use the baseline $z=1$ and all $w_{ij}=3/2$. Perturbing $z$ preserves one positive and $n-1$ negative eigenvalues. Perturbing a single $w_{ij}$ gives a symmetric perturbation of operator norm at most $d/4$, below the baseline negative eigenvalues' magnitude $3d/2$. In any normalized direction $Q=\sum_{i<j}w_{ij}a_i a_j\le1$, so the residual sensitivity to $z$ is at most $O(d^2)$ and to one $w_{ij}$ at most $O(d)$. Using the corresponding widths for hidden local bumps gives the same pointwise error lower bounds.

The comparison count is also necessary for deterministic exact recovery. For constant profiles the parameters vary in an open region of dimension $1+n(n-1)/2$. The output of each fixed route pair is $C^1$ in these parameters. Fix the reports already observed and consider the next output on a feasible parameter submanifold. If its derivative is nonzero somewhere, retain a local level set through that point, reducing dimension by one. If its derivative vanishes throughout a connected neighborhood, its report is constant there and the full neighborhood survives. With fewer than $1+n(n-1)/2$ comparisons, a positive-dimensional family of distinct metrics can therefore return the same adaptive transcript.

Randomized route selection obeys the same exact count. A fixed route response is real analytic in the constant parameters because the root argument is uniformly positive on normalized directions and the integration interval is finite. Give the parameters a density and fix the algorithm's seed. A query constant on a connected feasible chart preserves its dimension. For a nonconstant query the critical set has measure zero. Using the query value as a local coordinate shows that almost every conditional distribution has a density on the level set of one lower dimension. Iterating leaves a nonatomic conditional distribution whenever fewer than the stated number of queries have been made. An estimate determined by that transcript has zero probability of an exact match. Integrating over the seed gives zero exact success probability for almost every constant profile.

### How do smoother clock rates reduce the number of route turns? {#ou-forward-clock-lorentz-higher-moments}

`MODEL / ARGUED` Keep the common-rate and relative mixed-rate model. Suppose the derivatives of both profiles through order $k$ and the $\alpha$-Hölder seminorm of the last derivative are bounded by $0<L\le1$, with $k\ge1$ and $0<\alpha\le1$. Put $\beta=k+\alpha$. At sufficiently small noise, two comparisons attain the optimal errors $L^{1/(\beta+1)}(\eta/d^2)^{\beta/(\beta+1)}$ and $L^{1/(\beta+1)}(\eta/d)^{\beta/(\beta+1)}$. The long comparison uses $O_k(d^{-1/\beta})$ straight segments.

On $[-1/2,1/2]$ seek a sign weight $S$ whose integral against a polynomial through degree $k$ retains only its center value. Also seek a binary function $\chi$ for each long-route cell such that the first $k+1$ moments of $\theta-\chi$ vanish. The same finite-dimensional moment construction yields both. The moments through order $k+1$ of functions $0\le f\le1$ form a compact convex set. A target in the first $k+1$ coordinates lies in the interior of the projection if it comes from a function uniformly separated from $0,1$. Small polynomial perturbations through degree $k$ vary those moments independently. Fix those coordinates and maximize the next moment. A supporting hyperplane at the endpoint has positive coefficient on the last coordinate. The maximizer is the indicator of the positive set of a monic polynomial of degree $k+1$, so it has at most $k+2$ constant spans.

For the local function $\chi$ the target comes from the constant $\theta=x_1/x_2$. For $S$, use the positive definite polynomial moment matrix to find a polynomial $P$ of degree at most $k$ with $\int P(t)t^j\,dt$ equal to one at $j=0$ and zero for the remaining $j\le k$. Take small $c_k>0$, realize the moments of $(1+c_kP)/2$ by a binary function, and double that function and subtract one. This gives $S$ with mass $c_k$ and the required vanishing moments.

Swap the two subpaths on negative spans of $S$ so the short comparison reads $dx_1\int S U_{x_1}$. For the long comparison, divide each sign span into $m=\lceil d^{-1/\beta}\rceil$ cells, use the moment-matched function $\chi$ on each cell, and swap the subpaths according to $S$. Complementary directions and axis legs give common endpoints in every cell. The long reading is $d^2x_1\int S V+dx_2\int S(\theta-\chi)U_{x_2}$. Taylor remainders give normalized bias $O_k(Lh^\beta)$, including an extra $O_k((L/d)(h/m)^\beta)$ term from switching. Taking widths $(\eta/(dL))^{1/(\beta+1)}$ and $(\eta/(d^2L))^{1/(\beta+1)}$ balances these errors with the respective normalized noise. Apply the same pointwise inverse.

The lower bounds for arbitrary routes use a local perturbation of width $r$ and height $cLr^\beta$. A forward route spends at most $2r$ of $\tau$ in its support. The comparison changes by at most $O(dLr^{\beta+1})$ or $O(d^2Lr^{\beta+1})$ for the respective parameter. For the normalized extra error of this binary design, put a perturbation of height $cL\ell^\beta$ within each constant span of length $\ell$. Convexity gives a leakage lower bound of order $(L/d)(h/M)^\beta$. Thus this design needs order $d^{-1/\beta}$ constant spans to keep the extra error within $O(Lh^\beta)$.

### How do the target moments determine the minimum set of switches? {#ou-forward-clock-lorentz-moment-switches}

`MODEL / ARGUED` If the target function stays strictly between $0$ and $1$, matching its moments through order $k$ needs at least $k+1$ switches. With fewer switches, choose a polynomial of degree at most $k$ whose roots are those switches and whose sign matches the difference between the gate and the target. Their product is positive almost everywhere, contrary to moment matching. With exactly $k+1$ switches and terminal value one, the gate uniquely maximizes the next moment, since the monic polynomial with those switch roots is positive on its active set. Terminal value zero gives the unique minimizer. The derivatives of the moments with respect to the ordered switches have signed columns $(1,r_i,\ldots,r_i^k)$. The Vandermonde determinant is nonzero, so the switch locations are locally real analytic functions of the target moments.

Rescale the interval to $[-1,1]$. Put $n=k+1$, choose terminal value one, and let the initial value be $e$. Write $\sigma_i=\pm1$ for the jump at $r_i$. Given moments $\mu_j$, integration by parts gives $s_m=\sum_i\sigma_i r_i^m=1-e(-1)^m-m\mu_{m-1}$ for $1\le m\le n$. Then
$$
\frac{\prod_{\sigma_i=1}(1-r_i z)}{\prod_{\sigma_i=-1}(1-r_i z)}
=\exp\left(-\sum_{m=1}^n\frac{s_m}{m}z^m\right)+O(z^{n+1}).
$$
Compute the numerator and denominator by Padé matching of order $[\lceil n/2\rceil/\lfloor n/2\rfloor]$, then take reciprocal roots. A missing leading coefficient supplies a switch at zero. Two candidates matching the same expansion have a cross-product difference of degree at most $n$ with a zero of order $n+1$, so their ratios coincide. The true numerator and denominator are coprime and one attains its degree bound, which fixes their normalized coefficients. For constant target $\theta$, the series on the right is the truncation of $(1-z)^{1-\theta}(1+z)^{\theta-e}$.

### Which orthogonal polynomials give the constant-duty switches? {#ou-forward-clock-lorentz-jacobi-gates}

`MODEL / ARGUED` On $[-1,1]$ fix duty $\theta\in(0,1)$ and terminal value one, and write $u=1-\theta$. Let $P,Q$ be the monic root polynomials of the positive and negative jumps. For $n=2m$, the Jacobi weight of $Q$ is $(1-x)^u(1+x)^{-u}$ and the weight of $P$ is its reciprocal. For $n=2m+1$ the weight of $Q$ is $(1-x)^u(1+x)^\theta$, and $P$ again uses its reciprocal. Their respective degrees are $\lceil n/2\rceil$ and $\lfloor n/2\rfloor$.

For even $n$, the ratio $P/Q$ approximates $((t-1)/(t+1))^u$ at infinity to error $O(t^{-2m-1})$. For odd $n$ it approximates $(t-1)^u(t+1)^\theta$ to the same order. With the cut along $[-1,1]$, the upper boundary imaginary parts are $\sin(\pi u)$ times the stated $Q$ weights. The reciprocal functions have imaginary parts $-\sin(\pi u)$ times the reciprocal weights. Cauchy's formula after subtraction of the polynomial part at infinity gives the corresponding Cauchy integrals. Multiplying by $Q$ and comparing negative powers yields $m$ zero moments for $Q$. Applying the same argument to the reciprocal gives the orthogonality for $P$. At half duty the switches are also the second-kind Chebyshev nodes $\cos(j\pi/(n+1))$, $1\le j\le n$. Under $x=\cos\phi$ the sign of this polynomial has no sine frequencies below $n+1$. This gives half of each lower moment. The gate can take its right-hand value at a switch.

### How sensitive are switch locations near the duty endpoints? {#ou-forward-clock-lorentz-gate-duty-conditioning}

`MODEL / ARGUED` Let $\varepsilon$ be the duty fraction or its complement, whichever tends to zero. The rare-span measure divided by $\varepsilon$ matches Lebesgue moments through order $n-1$, and every rare span shrinks. For $n=2m$, vanishing active duty gives Lobatto quadrature with both endpoints, while vanishing inactive duty gives the $m$-node Gauss rule. For $n=2m+1$ the limits are right and left Radau respectively, with $m+1$ nodes.

For any subsequential limit, form a nonnegative polynomial vanishing on the support. Use squared factors at interior nodes and nonnegative linear factors at the endpoints. If a span is lost or two nodes merge, its degree is at most $n-1$. Exactness would give zero for its positive integral. Thus every span contributes a distinct positive-weight node. Multiplying the interior node polynomial by the endpoint factors and testing lower moments gives the Jacobi orthogonality of the interior nodes. The lower moment equations then give unique weights by the Vandermonde matrix. Each rare-span length is asymptotic to $\varepsilon$ times its positive quadrature weight.

An interior rare span has two switches separated by $\Theta(\varepsilon)$. When there is such a pair the local derivative of the inverse from moments to switches has norm $\Theta(1/\varepsilon)$. Replace each pair of columns by one column and their difference divided by the spacing. The limit is a nonsingular confluent Vandermonde matrix, giving the upper bound. A unit difference vector for one colliding pair gives the lower bound. With all switches separated, the ordinary Vandermonde limit is nonsingular and the inverse derivative stays bounded.

### Can equal time slots match the higher moments exactly? {#ou-forward-clock-digital-moments}

`MODEL / ARGUED` For rational duty $\theta=a/b$, divide each normalized cell into $b^{k+1}$ equal slots. Index them in base $b$, group the indices by digit sum modulo $b$, and activate any $a$ groups. For a nontrivial $b$th root of unity $\omega$, the weighted exponential sum factors as
$$
\sum_j\omega^{s_b(j)}e^{jt}
  =\prod_{\ell=0}^k\left(\sum_{d=0}^{b-1}\omega^d e^{d b^\ell t}\right).
$$
Each factor vanishes at $t=0$. Derivatives through order $k$ therefore vanish, and the residue classes have equal index power sums. Integrating a polynomial over one slot gives a polynomial of the same degree in its index, so the slot construction preserves the required moments exactly. At $b=2,k=5$, it uses $64$ equal slots, activates half by binary digit parity, and matches moments through degree five.

The sign weight used for estimating at the center can also be built with rational slots. Divide $[-1/2,1/2]$ into $k+1$ equal consecutive intervals. Let column $i$ of the moment matrix contain the integrals of $1,t,\ldots,t^k$ over interval $i$. Its determinant is an integral of the Vandermonde determinant over ordered intervals, so it is positive. Rational interval weights therefore realize a nonzero mass and zero higher moments through degree $k$. Scale the weights to absolute value less than one, convert each weight $v$ to duty $(1+v)/2$, and use its digit-sum construction inside the interval. Doubling the resulting binary function and subtracting one gives the required sign weight.

For example, use $t_1=1/4,t_2=1/2$, giving $x_1/x_2=3/4$. Implement each slot with the common-endpoint subpaths above. The long and short comparisons retain their separately chosen widths, and all switch positions divided by their respective widths are rational. At fixed $k$ the long comparison still uses $O_k(d^{-1/(k+\alpha)})$ straight segments and attains the same point-estimation orders.

### How many equal slots does half duty need through degree five? {#ou-forward-clock-minimum-half-duty-slots}

`MODEL / ARGUED` For reduced duty $a/b$ on $N$ equal slots, matching moments through degree $k$ requires $b\mid\binom Nr$ for $1\le r\le k+1$. The slot integral of a monomial is a monic polynomial of the same degree in the index. Thus the moment condition is equivalent to matching index-polynomial sums in the same proportion. Testing $\binom{j}{r-1}$ and summing over consecutive indices yields the divisibility. If $p^e$ exactly divides $b$, then $v_p(N)\ge e+\lfloor\log_p(k+1)\rfloor$. Write $s=v_p(N)$. For $1\le r\le p^s$, the factor $\binom{N-1}{r-1}$ is a $p$-adic unit, so $v_p\binom Nr=s-v_p(r)$. First exclude $p^s\le k+1$ using $r=p^s$. Then take the largest power of $p$ in the range.

At half duty and $k=5$, the minimum is $48$ slots. The divisibility condition leaves $8,16,24,32,40$ below $48$. For each candidate the exact computation splits the indices into halves and represents a subset by its six integer power sums. Enumerate and sort all right-half sums, then check each left-half subset for the required complement. There are no matches at any of the five lengths. For $48$ slots use positive centered indices $1,3,\ldots,47$ and activate $\{1,3,9,11,13,19,31,33,37,39,41,43\}$ and their negative reflections. Symmetry cancels the odd moments. The selected positive-side sums of degrees zero, two, and four are $12,9212,12721772$, exactly half the full positive-side sums.

Replay the integer exclusions and witness from the repository root.

```sh
c++ -std=c++20 -O2 books/omega-unification/replay/half-duty-five-moment-certificate.cpp -o /tmp/half-duty-five-moment
/tmp/half-duty-five-moment
```

### Can smooth turns preserve the same-endpoint measurement rates? {#ou-forward-clock-lorentz-smooth-routes}

`MODEL / ARGUED` Parameterize by $\tau=s+t$ and put $a=ds/d\tau$, so the other velocity component is $1-a$. On a span of radius $r$ around a turn, join $a_-$ to $a_+$ using the integral $H$ of a smooth even kernel. Since $H(-x)=1-H(x)$, the $s$ displacement is still $r(a_-+a_+)$, and the $t$ displacement is preserved as well. The transition joins smoothly to the constant velocities. Both coordinates remain monotone within the rectangle defined by the span endpoints.

The endpoint increment $z(\tau)\,d\tau$ is unaffected. For $x=a(1-a)$ the directional residual is $G_x=z(\sqrt{1+2dwx/z}-1)$. Its derivative $dw/\sqrt{1+2dwx/z}$ is at most $2d$. A route with $J$ turns therefore changes its reading by at most $CdJr$. Choose disjoint smoothing spans so the total change for either pair is of the same order as the observation tolerance $\eta$. The two comparisons then attain the original error orders. The normalized velocity derivative of the smoothed path is $O(1/r)$ in each turn span.

The scalar binary gate also admits a smooth selector with the same linear moments. Let the gate have $k+1$ distinct switches $a_i$, with jump signs $\sigma_i$. Smooth with an even kernel of half-width $\delta$ and allow the centers to move to $r_i$. The contribution of switch $i$ to moment $j$ becomes $\sigma_i(1-\mathbb E(r_i+\delta Z)^{j+1})/(j+1)$, where $Z$ has the even kernel density. This formula is polynomial in the centers and even in the width. At $\delta=0$ its derivative in the centers is a signed Vandermonde matrix. The implicit function theorem moves each center of a fixed gate by $O(\delta^2)$ to keep moments through degree $k$ exact. These are the linear moments of the scalar selector.

### Can direction moments allow wider smooth turns? {#ou-forward-clock-lorentz-smooth-direction-moments}

`MODEL / ARGUED` For the long comparison, write the directional residual as $G_x=dwx+d^2H_x$, with $H_x$ uniformly bounded on the parameter range. To keep the smoothing effect at the second-order scale, match the moments of $x=a(1-a)$ through degree $k$ exactly between the two routes in each cell.

First choose an even binary gate. On the positive half, match only the even moments. The substitution $y=t^2$ gives the ordinary moment problem with positive measure $dy/(2\sqrt y)$ and $\lfloor k/2\rfloor+1$ interior switches. Use controls satisfying $a(-t)=1-a(t)$. Each coordinate advances by half the cell width and $x$ is even. Smooth the interior turns and bring both controls to $(1/2,1/2)$ at the cell ends with all higher derivatives zero there. The cells join smoothly, including when the sign weight swaps their two paths.

Let $\delta$ be the normalized turn half-width. The even moments of the direction contrast have a polynomial extension in the positive switch centers and $\delta$. At $\delta=0$ the center derivative columns are $2x_2\sigma_i(1,r_i^2,\ldots,r_i^{2\lfloor k/2\rfloor})$, where $\sigma_i$ is the right-minus-left jump. The implicit function theorem moves the centers by $O(\delta)$ to preserve the exact moments. The modified control differs from the original only on $O_k(\delta)$ times the cell length.

To compare the smooth and original designs, subtract the degree-$k$ Taylor polynomial of $w$ within each cell. Both direction contrasts kill its moments, so $dwx$ contributes only the local remainder. Integrate $d^2H_x$ over the modified part. For total width $h$ and maximum cell length $h/m$, the normalized change is $O_k\bigl(\delta[1+(L/d)(h/m)^\beta]\bigr)$. Taking $m=\lceil d^{-1/\beta}\rceil$ allows a relative turn width of order $Lh^\beta$ at the original accuracy.

### Do finite comparisons keep their accuracy with an unknown fixed axis ratio? {#ou-forward-clock-lorentz-fixed-axis-ratio}

`MODEL / ARGUED` Put $\tau=s+t$, $A=z(\tau)(1+\lambda)$, $B=z(\tau)(1-\lambda)$, and $D=dzw$, with unknown constant $|\lambda|\le\lambda_0<1$. Keep the previous range and smoothness assumptions on $z,w$. Use widths $h_z=(\eta/(d^2L))^{1/(\beta+1)}$ and $h_w=(\eta/(dL))^{1/(\beta+1)}$. Three long and two short comparisons attain the same optimal errors $R_z,R_w$ and estimate $\lambda$ to error $O(R_w)$.

At direction ratio $t$ write $q_t=1+\lambda(2t-1)$, $x_t=t(1-t)$ and $U_t=G_t/(dx_t)$. Within each cell compare a straight segment with a gated axis route whose gate $\chi$ has target duty $t$ and matches moments through degree $k$. Both reach the same cell endpoint. Applying the sign weight gives the integral of $G_t$ plus the integral of $(t-\chi)(A-B)$. At total width $h$ and maximum cell width $h/m$, the latter has order at most $Lh(h/m)^\beta$. Use $m=\lceil d^{-2/\beta}\rceil$ in long comparisons and $m=\lceil d^{-1/\beta}\rceil$ in short ones.

Take all three long readings at $t=1/4,1/2,3/4$ with the same width. Let $\ell$ be the second difference and $Q_i=1/U_i$. The identity $wQ_i=q_i+dx_iU_i/(2z)$ gives
$$
zw=\frac{\ell(xU)}{2\ell(Q)/d},\qquad
z=(zw)Q_2-\frac{d\,x_2U_2}{2}.
$$
Strict concavity of the direct-minus-broken defect bounds $\ell(Q)/d$ away from zero on the parameter range. The common sign weight preserves the leading cancellation. Write $U_i=w/q_i+dV_i$, with uniformly smooth $V_i$ even as $d$ tends to zero. For signed averages indicated by bars,
$$
\frac{1}{\overline U_i}
=\frac{q_i}{\overline w}
-d\frac{q_i^2\overline V_i}{\overline w(\overline w+dq_i\overline V_i)} .
$$
The second difference kills the first term exactly. Bias from the other averages is $O(Lh_z^\beta)$ after the difference is divided by $d$. Including gate error and observation noise gives $O(Lh_z^\beta+\eta/(d^2h_z))$ error in $z$.

The two short readings at the outer directions give $U_1,U_3$ to error $O(R_w)$. Solve $w-\lambda(2t_i-1)U_i=U_i+dx_iU_i^2/(2z)$ for $w,\lambda$. The coefficients of $\lambda$ have opposite signs and magnitudes bounded below. Error in $z$ enters with an $O(d)$ factor, leaving error $O(R_w+dR_z)=O(R_w)$ in both. The subclass $\lambda=0$ gives the same lower bounds for $z,w$.

### Which rates survive a changing axis ratio? {#ou-forward-clock-lorentz-variable-axis-ratio}

`MODEL / ARGUED` Let $\lambda=\lambda(\tau)$ with derivative and Hölder bounds $M\le L$. The same five comparisons attain the sharp mixed-rate error $R_w$. The common rate also retains its sharp error $R_z$ when $M^2h_z\lesssim dL$. Use a common centered weight matching moments through degree $k+1$ in the long comparisons.

Freeze $q_i^0=1+(2t_i-1)\lambda(\tau_0)$ at the target point, and put $f_i=2t_i-1$ and $y=\lambda-\lambda(\tau_0)$. Write $U_i=w/(q_i^0+f_i y)+dV_i$ with uniformly smooth $V_i$. Freezing $y$ at zero changes the first term's centered average by $O(Mh^\beta)$. Taking the reciprocal second difference therefore gives a common-rate error of order at most $(L+M/d)h^\beta+\eta/(d^2h)$. At its balancing width, this error times $d$ is $O(R_w)$, so the two short comparisons retain the original accuracy for $w$.

To improve the common-rate estimate, expand $w/(q_i^0+f_i y)$ as $w/q_i^0-f_iwy/(q_i^0)^2$ plus a remainder with two factors of $y$. Replacing $w,y$ by their degree-$k$ centered Taylor polynomials costs $O(M^2h^{\beta+1})$, since $|y|\lesssim Mh$. The substituted expression vanishes at the center and its derivative of order $k+2$ is $O(M^2)$. The weight matching through degree $k+1$ leaves an average remainder $O(M^2h^{\beta+1})$. With $a=\overline w$ and $b=\overline{wy}$, reciprocating the average gives $q_i^0/a+f_i b/a^2$ to the same order, because $b=O(Mh^\beta)$. Both terms are affine in $t_i$, so the second difference cancels them exactly.

After division by $d$, the reciprocal correction from $dV_i$ has the ordinary centered bias $O(Lh^\beta)$. The quadratic drift, gate error, and observation noise give total error $O(Lh^\beta+(M^2/d)h^{\beta+1}+\eta/(d^2h))$ in $z$. At $h_z$ the drift term is controlled by $M^2h_z\lesssim dL$. The fixed-axis subclass gives matching lower bounds for both rates in their respective regimes.

### Can the two axial orders directly measure the curl of the rates? {#ou-forward-clock-lorentz-axis-curl-budget}

`MODEL / ARGUED` In the variable-axis-ratio model the one-form curl is $K=B_s-A_t=-2(z\lambda)'(\tau)$. Center an axial square of side $h/2$ at the target. The report for the $s$-first route minus the $t$-first route is the integral of $K$ over the square. Division by its area gives a symmetric triangular average of width $h$, with observation error $O(\eta/h^2)$.

Use $1+\lfloor(k-1)/2\rfloor$ fixed width fractions $t_i h$ and weights $c_i$ with $\sum_i c_i=1$ and $\sum_i c_i t_i^{2j}=0$ for $1\le j\le\lfloor(k-1)/2\rfloor$. Symmetry cancels the odd moments. The curl has smoothness $\beta-1$, so at $h=(\eta/L)^{1/(\beta+1)}$ the error is $O(L^{2/(\beta+1)}\eta^{(\beta-1)/(\beta+1)})$ with constants independent of $d$.

For the lower bound fix $z,w$ and perturb $\lambda$ by a bump of width $r$, height $cLr^\beta$, and nonzero center derivative. The full proper-time rate has uniformly bounded sensitivity to $\lambda$. Each forward route spends at most $2r$ of $\tau$ in the support, so every same-endpoint comparison changes by at most $O(Lr^{\beta+1})$. Taking $r$ to be a small fixed multiple of the balancing width permits identical noisy reports under both models while their center curls differ by order $Lr^{\beta-1}$.

## How can noisy right-join comparisons measure local circulation? {#ou-forward-clock-curl-noise}

`MODEL / ARGUED` Use the [right-join routes on the regular section of the minimal arc body](appendix-a-actual-body-transport.md#ou-conformal-right-join-clock). Let the forward clock integrate the one-form $\omega=A\,dx+B\,d\varphi$, and let $K=B_x-A_\varphi$ have Lipschitz constant at most $L>0$ in coordinate distance. Each trial returns the reading on a one-join route minus the reading on a two-join route with the same endpoints, to absolute error at most $\delta>0$. The error may take any value within this bound on each trial.

To measure at an interior point $z$, take $s>0$, start at $p=z-(2s,s)$, and use displacements $a=(s,s)$ and $b=(s,-s)$. Follow $(2a,b)$ on one route and $(a,b,a)$ on the other. Both routes move forward, make right joins, and share an endpoint. Their signed difference after the shared first segment cancels bounds a square centered at $z$, with area $2s^2$ and circumradius $s$. Both routes stay in the coordinate disk of radius $\sqrt5s$ about $z$. Divide the observed difference by the signed area. By Green's theorem this gives the average of $K$ over the square with measurement error at most $\delta/(2s^2)$. The average differs from $K(z)$ by at most $Ls$. When the disk fits in the chart, choose $s=(\delta/L)^{1/3}$. One comparison then gives error at most $\tfrac32 L^{2/3}\delta^{1/3}$.

The error order persists even with arbitrarily many adaptive comparisons. Take a smooth function $\rho$ compactly supported in the unit disk with $\partial_2\rho(0)=1$, and set $M=\|\rho\|_\infty$ and $C=\|\nabla\partial_2\rho\|_\infty$. Center two positive clocks at $z$ with $A_\pm(q)=2\pm \eta r\rho((q-z)/r)$ and $B_\pm=0$, where $\eta>0$ now denotes the amplitude and $r=C\eta/L$. Their values of $K(z)$ are $\mp\eta$ and both Lipschitz constants are at most $L$. Since each leg has increasing $x$, each route uses at most $2r$ of horizontal width inside the support. Relative to the constant clock $2\,dx$, a route reading therefore changes by at most $2\eta r^2M$, and a comparison by at most $4\eta r^2M$. Take $\eta=(\delta L^2/(4MC^2))^{1/3}$ and let $\delta$ be small enough for the support to fit and the clocks to be positive. Both clocks can then return the constant clock's zero difference on every trial, so an adaptive choice also sees the same data. Any deterministic estimate has absolute error at least $\eta$ on one of the models. For randomized trials, use the same random seed for both models, so the zero data give a common output $X$. Since $\mathbb E|X-\eta|+\mathbb E|X+\eta|\ge2\eta$, at least one model has expected absolute error at least $\eta$. For fixed $L>0$ and a fixed interior point, the minimax error is thus of order $L^{2/3}\delta^{1/3}$ as the noise decreases.

The signed circulation is the integral of $d\omega$ over the oriented region. Its density relative to the actual induced area $f(u)^2\,dx\wedge d\varphi$ is $K/f(u)^2$. At the fixed measurement point this density rescales the error bounds by $1/f(u(z))^2$.

### How close are local rates to an endpoint potential when route readings nearly agree? {#ou-forward-clock-approximate-endpoint}

`MODEL / ARGUED`. In the same regular meridian section use $s=(x+\varphi)/2$ and $t=(x-\varphi)/2$. The positive coordinate directions are orthogonal, and both increase $x=s+t$. Fix a coordinate rectangle $V$ with a collar available to the routes, and a smaller rectangle $W$ strictly inside $V$. Let $\omega=A\,ds+B\,dt$ be the clock form, with $d\omega=K\,ds\wedge dt$ and coordinate Lipschitz constant of $K$ at most $L$. If every comparison of one and two right joins with common endpoints has magnitude at most $\delta$, there is an endpoint potential $F$ on $W$ with
$$
\|\omega-dF\|_{\infty,W}\le C\bigl(L^{1/3}\delta^{2/3}+\delta\bigr).
$$
The constant depends on the rectangles. For fixed $L>0$, the first term has the sharp small-error exponent. The local derivative of the potential can itself vary.

For any axis-aligned rectangle in $V$ with widths $a,b$, leave a short initial $s$-leg of length $\eta$ ending at its lower left corner. From the earlier point compare the one-join route with lengths $(a+\eta,b)$ to the two-join route with lengths $(\eta,b,a)$, both starting in the positive $s$ direction. Canceling the common initial leg leaves the boundary integral. Thus the absolute flux of $K$ through every rectangle is at most $\delta$. Let $U(s,t)$ be the flux through the rectangle from the lower left corner of $V$ to $(s,t)$. Then $\|U\|_\infty\le\delta$ and $\partial_s\partial_t U=K$.

Smooth $U$ and $K$ with an even, smooth unit-mass kernel $\rho_h$ supported in the radius-$h$ disk, with $h$ below the distance from $W$ to the boundary of $V$. The form $(\partial_t U_h)\,dt$ has norm at most $C\delta/h$ by moving the derivative onto the kernel. Its exterior derivative is $K_h\,ds\wedge dt$. Use the translation correction
$$
R_h(z)=\int \rho_h(v)\int_0^1
  \bigl(K(z+\theta v)-K(z)\bigr)(v_s\,dt-v_t\,ds)\,d\theta\,dv .
$$
The kernel has zero first moment, so dropping $K(z)$ leaves the average unchanged. The exterior derivative of the remaining integrand contains $\partial_\theta K(z+\theta v)$, giving $dR_h=(K_h-K)\,ds\wedge dt$. The Lipschitz bound gives $\|R_h\|_\infty\le CLh^2$. Thus $(\partial_t U_h)\,dt-R_h$ has exterior derivative $d\omega$. Subtract it from $\omega$ to obtain a closed form with a potential on $W$. Choose $h$ of order $(\delta/L)^{1/3}$, capped by a fixed fraction of the distance to the boundary. At $L=0$ use a fixed radius. At $\delta=0$ all small rectangle fluxes vanish.

For the lower bound choose an interior point $z_0$ of $W$. Perturb the constant clock $2\,dx$ by $cLr^2\phi((z-z_0)/r)\,dx$, with $\phi$ smooth, supported in the unit disk, and $\partial_s\phi-\partial_t\phi$ bounded below by a positive constant on a small interior square. Small fixed $c$ makes the new curvature Lipschitz with constant at most $L$. Any forward route accumulates at most $Cr$ of $x$ displacement inside the support, so each comparison changes by $O(Lr^3)$. The rescaled interior square has flux at least $c' Lr^3$. An endpoint potential has zero integral around a closed loop. Dividing the flux by the square's perimeter shows that the perturbed clock is at distance at least $c''Lr^2$ from every endpoint form. Taking $r$ of order $(\delta/L)^{1/3}$ gives the matching lower bound. For comparison error $\epsilon$, the two clocks can share midpoint reports on every query, giving the same lower order even for adaptive or randomized routes, with expected uniform loss in the randomized case.

### Is endpoint-potential distance exactly the normalized circulation of closed routes? {#ou-forward-clock-loop-duality}

`ARGUED`. On a fixed coordinate rectangle $W$, let
$$
Q(\omega)=\inf_F\|\omega-dF\|_{\infty,W},
$$
with the dual norm from the same positive definite metric and $F$ smooth on a neighborhood of $W$. Then
$$
Q(\omega)=\sup_{\gamma}
 \frac{\left|\oint_\gamma\omega\right|}{\operatorname{length}(\gamma)},
$$
where the supremum runs over all nonconstant piecewise smooth closed curves. Normalized circulation therefore exactly measures the local-rate distance from endpoint potentials.

Every gradient integrates to zero around a closed curve. Integrating the pointwise dual-norm bound for the residual gives the right side at most $Q(\omega)$. For the reverse inequality, fix an interior base point $z_0$ and let $F(z)$ be the infimum of the path cost $\int\omega+\lambda\,ds$ from $z_0$ to $z$, where $\lambda$ is the displayed supremum. Closed-loop control prevents negative cycles. Appending a short segment from $x$ to $y$ to nearly optimal paths and using the reverse segment gives
$$
|F(y)-F(x)-\int_{[x,y]}\omega|\le\lambda\,\operatorname{length}([x,y]).
$$
Thus $F$ is Lipschitz, and the short-segment limit at almost every differentiability point gives $\|dF-\omega\|_*\le\lambda$. Interior contraction and convolution approximate this Lipschitz potential by smooth potentials with residual tending to the same bound. The same metric supplies the local dual norm and length, with metric continuity making the approximation error vanish.

For a $C^1$ form, loops reduce to simple polygons. Inscribed polygons converge in length and circulation. A small general-position perturbation and splitting at crossings decomposes a directed loop into simple cycles without increasing the largest normalized circulation. Green's theorem gives
$$
\sup_P\frac{\left|\int_P K\,ds\,dt\right|}
                 {\operatorname{perimeter}(\partial P)},
\qquad d\omega=K\,ds\wedge dt,
$$
with $P$ ranging over simple polygonal regions inside $W$. Exact equality of all route readings makes every closed circulation zero, so route time depends only on endpoints. The local rate can still vary with position and direction because $dF$ acts on the route velocity. For example, $F_a(s,t)=s+a t$ gives reading $1$ on every route from $(0,0)$ to $(1,0)$ while $dF_a=ds+a\,dt$ varies with $a$.

### How well can finitely many route comparisons recover the local rate? {#ou-forward-clock-finite-endpoint}

`MODEL / ARGUED`. Keep $V$ and its interior rectangle $W$. Let the Lipschitz constant of $K$ be at most a fixed $L>0$. Each comparison has absolute error at most $\epsilon$. Measure recovery by $\inf_F\|\widehat\omega-\omega-dF\|_{\infty,W}$. For large $T$ and small $\epsilon$, the optimal worst error with $T$ deterministic queries is of order
$$
\Theta\!\left(L/T+L^{1/3}\epsilon^{2/3}\right).
$$
The upper bound uses a fixed set of rectangles. The lower bound allows adaptive comparisons.

Mesh $V$ with rectangles of side lengths comparable to $h$. At each node read the flux $U$ from the lower left corner of $V$ to that node. Values on the bottom and left edges are known to be zero, leaving $O(h^{-2})$ queries. Let $U^I$ be the bilinear interpolant of exact node values and $\widehat U^I$ the interpolant of their reports. The interpolants differ by at most $\epsilon$. Within each cell, $\partial_s\partial_t U^I$ equals the cell average $\overline K$ of $K$. Along each vertical edge the tangential derivatives $\partial_t U^I$ agree, so the distributional derivative has no additional edge contribution.

On a cell $[a,a+w]\times[b,b+v]$ let $f=K-\overline K$ and let $m(t)$ be the average of $f(\cdot,t)$ in the horizontal direction. Use the cell form $\xi=A_c\,ds+B_c\,dt$ with
$$
 A_c(s,t)=-\int_b^t m(t')\,dt',\qquad
 B_c(s,t)=\int_a^s (f(u,t)-m(t))\,du .
$$
Then $d\xi=f\,ds\wedge dt$. The coefficient $B_c$ vanishes on both vertical edges. The coefficient $A_c$ vanishes on both horizontal edges because the cell mean of $f$ is zero. These tangential traces give no interface circulation when the cell forms are joined. Also $\|\xi\|_\infty\le CLh^2$.

Smooth with the preceding even kernel of radius $h$ and take $\widehat\omega=(\partial_t\widehat U^I_h)\,dt$. Its exact-data version has exterior derivative $\overline K_h\,ds\wedge dt$. Adding $\xi_h$ supplies $(K_h-\overline K_h)\,ds\wedge dt$. Subtracting the preceding correction $R_h$ gives a form with exterior derivative $d\omega$. The error after allowing an endpoint potential is therefore at most $C(Lh^2+\epsilon/h)$. Choose $h$ comparable to $\max(T^{-1/2},(\epsilon/L)^{1/3})$ with a fixed factor to fit the query budget.

For the lower bound, pack $T+1$ disjoint disks of radius $r$ comparable to $T^{-1/2}$ in the interior of $W$. On each disk place one of the preceding local clock perturbations, scaled by a coefficient $a_j$ with $|a_j|\le1$, and add them to $2\,dx$. Disjoint supports preserve the Lipschitz bound $L$ for curvature. Run the deterministic strategy on exact baseline reports. The transcript yields at most $T$ linear conditions on the coefficients. Take a nonzero kernel vector with maximum absolute coordinate one. The resulting clock gives the same complete adaptive transcript. In a disk with unit coefficient, the flux divided by the interior square's perimeter is at least $cLr^2$, giving a distance of order $L/T$ modulo endpoint potentials. The preceding common-report construction with a single fixed disk gives the noise term, including for randomized strategies under expected uniform loss.

### Can randomized routes reduce the worst error at a finite budget? {#ou-forward-clock-randomized-finite-endpoint}

`ARGUED`. With expected uniform quotient loss over the strategy's random choices, the optimal order for randomized adaptive comparisons remains $\Theta(L/T+L^{1/3}\epsilon^{2/3})$. It remains to prove the budget term with exact readings.

Use $n=2(T+1)$ disjoint disks of radius $r$ comparable to $n^{-1/2}$ with the same perturbations $g_j$. On a fixed small square inside each disk, let $b_j$ be the boundary integral of $g_j$, comparable to $Lr^3$. Divide the estimate's integral around that loop by $b_j$ and clip to $[-1,1]$ to obtain $\widehat a_j$. The loop length is $O(r)$ and endpoint potentials have zero circulation. Thus the quotient loss is at least $c Lr^2\|\widehat a-a\|_\infty$.

As an auxiliary prior take $a=\sigma Z$ with independent standard Gaussian coordinates and $\sigma=c_0/\sqrt{\log(n+1)}$. Analyze this prior before conditioning and extend the strategy by any fixed rule on infeasible transcripts. Fix its random seed. Given earlier reports, each comparison is a known linear measurement. Successive Gaussian conditioning leaves an orthogonal projection $P$ as the residual covariance, with rank at least $n-T$. A measurement that vanishes on the residual subspace leaves it intact. Any other one removes a dimension. Symmetry of the centered residual Gaussian gives conditional expected coefficient error at least $\sigma\mathbb E\|PZ'\|_\infty$, with $Z'$ independent and standard Gaussian.

Since $\operatorname{tr}P\ge n/2$, at least $n/3$ coordinates have $P_{jj}\ge1/4$. The identity $\sum_i P_{ji}^2=P_{jj}\le1$ lets a greedy selection keep at least $n/195$ of those coordinates with $|P_{ij}|\le1/8$ for distinct indices. Their Gaussian increments have variance at least $1/4$. The Sudakov–Fernique comparison bounds the expected maximum below by that of as many independent centered Gaussians of variance $1/8$, of order $\sqrt{\log(n+1)}$. For bounded $n$, one coordinate of variance at least $1/2$ suffices. Multiplying by $\sigma$ gives a positive constant lower bound independent of the seed.

Now condition on the admissible event $\|a\|_\infty\le1$. The clipped coefficient error is at most $1+\|a\|_\infty$. The Gaussian union bound gives tail probability at most $2n\exp(-u^2/(2\sigma^2))$. Integrating this tail bounds the contribution from outside the cube by $(4+2\sigma^2)n\exp(-1/(2\sigma^2))$. Small fixed $c_0$ makes this less than half the unconditioned lower bound. The admissible prior therefore retains a constant average coefficient error. It is independent of the seed, so some fixed admissible clock has expected quotient error of order at least $Lr^2$.

### Can one set of route readings recover both clock curvature and local rates? {#ou-forward-clock-holder-curvature-and-rate}

`MODEL / ARGUED`. In the same section, take a $C^2$ clock form whose curvature $K$ has $\alpha$-Hölder seminorm at most $L>0$, for $0<\alpha\le1$. With $T$ comparisons and absolute error at most $\epsilon$ per report, the optimal orders for fixed $L$, large $T$ and small $\epsilon$ are
$$
\begin{aligned}
\|\widehat K-K\|_{\infty,W}
&\colon \Theta\!\left(L T^{-\alpha/2}
                +L^{2/(2+\alpha)}\epsilon^{\alpha/(2+\alpha)}\right),\\
\inf_F\|\widehat\omega-\omega-dF\|_{\infty,W}
&\colon \Theta\!\left(L T^{-(1+\alpha)/2}
                +L^{1/(2+\alpha)}\epsilon^{(1+\alpha)/(2+\alpha)}\right).
\end{aligned}
$$
The same fixed set of rectangle readings attains both upper bounds. Both lower bounds allow adaptive randomized comparisons and expected uniform loss over the strategy's random choices.

Use the preceding grid readings from the lower left corner of $V$, with cell sides comparable to $h$. The mixed difference of four corner reports divided by the cell area gives the cell mean of $K$ to accuracy $C\epsilon/h^2$. Every point in the cell has curvature within $CLh^\alpha$ of that mean. Smoothing the cell estimates with a radius-$h$ kernel gives a continuous estimate with uniform error $O(Lh^\alpha+\epsilon/h^2)$.

For the form, use the same reports to construct $(\partial_t\widehat U^I_h)\,dt$. The residual curvature after subtracting cell means is at most $CLh^\alpha$, so the cell primitives have norm at most $CLh^{1+\alpha}$. The translation correction $R_h$ has the same bound since the curvature changes by at most $L|\theta v|^\alpha$ in its integrand, with another factor $|v|$. Differentiating the smoothed report error once costs $O(\epsilon/h)$. After allowing an endpoint potential, the error is at most $C(Lh^{1+\alpha}+\epsilon/h)$. Both estimates use $h$ comparable to $\max(T^{-1/2},(\epsilon/L)^{1/(2+\alpha)})$.

For the lower bounds, use disk perturbations $cLr^{1+\alpha}\phi((z-z_j)/r)\,dx$ of radius $r$, with a fixed smooth profile whose $\partial_s\phi-\partial_t\phi$ is positive at the center. The curvature perturbation has size $Lr^\alpha$ and Hölder seminorm at most $CcL$. For two points in different supports, compare each curvature value with the zero value of its own bump at the other point. Thus combinations in disjoint disks with coefficients $|a_j|\le1$ still have seminorm at most $2CcL$. Choose a fixed small $c$ to meet the prior. One bump changes a forward route reading by at most $CLr^{2+\alpha}$. Taking $r$ a sufficiently small fixed multiple of $(\epsilon/L)^{1/(2+\alpha)}$ allows common midpoint reports between the perturbed and constant clocks, giving both noise lower bounds.

For the budget terms use $2(T+1)$ disjoint disks with $r$ comparable to $T^{-1/2}$ and apply the [coefficient lower bound for randomized routes](#ou-forward-clock-randomized-finite-endpoint). One can estimate the same coefficients by dividing the curvature estimates at the centers by the known bump curvatures, or by dividing estimates of the inner square circulations by the known fluxes. The constant coefficient error lower bound yields curvature error of order $Lr^\alpha$ and form error of order $Lr^{1+\alpha}$ modulo endpoint potentials.

## Which circulations can meridian sections detect? {#ou-forward-clock-global-winding}

`MODEL / ARGUED` Keep azimuth modulo $2\pi$ in the bounded-slope model on the regular section of the minimal arc body. Suppose the one-form $\omega=A\,dx+B\,d\varphi$ is closed and the allowed slopes satisfy $|d\varphi/dx|\le M$ with $M\ge1$. The angular period

$$
P=\int_0^{2\pi}B(x,\varphi)\,d\varphi
$$

is independent of $x$ since $B_x=A_\varphi$. Integration gives a potential on the universal cover. For the same physical endpoints, increasing the winding by one adds $P$ to the reading. A single-valued endpoint clock on the whole section exists exactly when $P=0$. [Bounded-slope model](#ou-forward-clock-bounded-slopes)

Let the principal angular separation be $\theta\in[0,\pi]$ and the horizontal span be $D$. A route with genuine right joins and positive widths has mean slope strictly in $(-M,M)$. The two closest distinct angular lifts can be chosen as $\theta$ and $\theta-2\pi$. Both are attainable exactly for

$$
D>(2\pi-\theta)/M.
$$

The threshold is an unattained infimum, because an extremal mean slope requires a zero leg width of the opposite sign. For a nonnegative target mean use slopes $M,-1/M$, and for a negative target mean use $1/M,-M$. Allocate the positive widths by linear interpolation. Splitting one leg around the other produces a two-join route with the same displacement. A one-join route and a two-join route on the two lifts then read one signed period $P$ by a single comparison. If the endpoints are freely chosen, the shortest span has infimum $\pi/M$ at $\theta=\pi$.

### Can one winding comparison determine the endpoint potential on the whole cylindrical belt? {#ou-forward-clock-noisy-global-winding}

`MODEL / ARGUED`. On the regular meridian cylinder take a closed belt $W=[a,b]\times(\mathbb R/2\pi\mathbb Z)$ with a collar at both ends for local route comparisons. Bound forward angular slopes by $M\ge1$ and suppose $b-a>\pi/M$. If the clock curvature has $\alpha$-Hölder seminorm at most $L>0$ and each comparison has absolute error at most $\epsilon$, the optimal uniform recovery error on the whole belt modulo endpoint potentials, with $T$ comparisons, still has order
$$
\Theta\!\left(LT^{-(1+\alpha)/2}
       +L^{1/(2+\alpha)}\epsilon^{(1+\alpha)/(2+\alpha)}\right).
$$
Here $L$ is fixed, $T$ is large and $\epsilon$ is small. The upper bound uses one comparison whose paths differ by one winding. In every other comparison the endpoints agree even in the lifted angular coordinate. The lower bound allows adaptive randomized comparisons and worst-case expected loss.

Choose endpoints at opposite radial ends of the belt and separated by $\pi$ in angle. Two angular lifts have mean slopes $\pi/(b-a)$ and $-\pi/(b-a)$, both strictly inside $(-M,M)$. Use slopes $M,-1/M$ for the positive lift and $1/M,-M$ for the negative lift, choosing the two positive widths to attain the respective means. Split the first leg of the negative lift around its other leg to give two right joins. The routes stay in the belt, differ by one winding, and have bounded lengths.

Cover the belt with finitely many angular charts and take a fixed smooth subordinate partition of unity $\chi_j$. Divide the remaining $T-1$ comparisons among the [local rectangle grids](#ou-forward-clock-holder-curvature-and-rate). For two clocks compatible with all reports, let $\sigma$ be their difference and let $R$ denote the displayed error order. In each chart the local responses of $\sigma$ differ from zero by at most $2\epsilon$. The local recovery bound gives a form $\beta_j$ with exterior derivative $d\sigma$ and norm $O(R)$ on a neighborhood of the support of $\chi_j$ in the belt. Set $\beta=\sum_j\chi_j\beta_j$. Its exterior derivative is $d\sigma+E\,dx\wedge d\varphi$, with $E$ contributed by $\sum_j d\chi_j\wedge\beta_j$, so $\|E\|_\infty=O(R)$. Subtract
$$
\left(\int_a^x E(u,\varphi)\,du\right)d\varphi
$$
to obtain a small global form $\beta_0$ with $d\beta_0=d\sigma$. The closed form $\sigma-\beta_0$ has a constant angular period $P$. The winding comparison gives $|P|\le2\epsilon+O(R)$ since the two fixed route lengths bound the contribution from $\beta_0$. After subtracting $(P/2\pi)d\varphi$, a potential on the lifted strip is periodic and descends to the full belt. Since $\epsilon=O(R)$, selecting any compatible clock attains the upper rate.

The local bump family fits inside one chart in the belt. Each global comparison still makes one linear measurement of the coefficients, so the query budget lower bound applies. Even for a winding route, forward motion limits the accumulated $x$ displacement within a bump to its projection width. The common midpoint construction therefore gives the same noise lower bound.

If every comparison has zero winding difference, the clocks $A\,dx$ and $A\,dx+p\,d\varphi$ give identical data. Taking $A>M|p|+1$ keeps the forward rates positive. The circulation gap around an angular circle is $2\pi p$, so the worst recovery error modulo endpoint potentials grows without bound as $|p|$ grows. A span cap of $\pi/M$ on each forward route forces this zero-winding case.

### Which angular curvature do the meridian great circles miss? {#ou-forward-clock-hemisphere-kernel}

On the three-dimensional regular boundary of the four-dimensional body of revolution, the angular fibre is the unit sphere $S^2$. Each fixed great circle gives a section of the preceding kind. [Induced metric on the actual boundary](appendix-a-arc-body-transport.md#ou-body-radial-clock-curvature)

Write $(X,Y,Z)$ for sphere coordinates and take

$$
\beta=Z(X\,dY-Y\,dX),\qquad \omega=A(x)\,dx+\kappa\beta .
$$

Then $\beta=Z(1-Z^2)\,d\varphi$ and $d\beta=(3Z^2-1)\,d\mathrm{area}$. This density is antipodally even and has zero total integral. Its integral over each hemisphere is zero, so Stokes' theorem gives zero period on every great circle. On each meridian great-circle section, $\omega$ is exact. A winding at latitude $Z=Z_0$, compared with a fixed angular path, gives a difference of $2\pi\kappa Z_0(1-Z_0^2)$. This is nonzero when $0<|Z_0|<1$ and $\kappa\ne0$. Bound angular speed by $|dn/dx|\le M$ in the unit sphere norm. A span of at least $2\pi\sqrt{1-Z_0^2}/M$ keeps the winding within the angular speed bound. As $\|\beta\|=|Z|\sqrt{1-Z^2}\le1/2$, a choice $A(x)>|\kappa|M/2$ makes the readings positive in all permitted directions.

More generally, for a smooth angular one-form $\beta$ independent of $x$, let $d\beta=k\,d\mathrm{area}$. All great-circle periods give the hemisphere integrals of $k$. In spherical harmonic degree $\ell$, the multiplier is $2\pi\int_0^1P_\ell(t)\,dt$, obtained by averaging about the pole to retain the zonal harmonic. The constant multiplier is $2\pi$. For $\ell\ge1$, integrating the Legendre equation gives $2\pi P_\ell'(0)/[\ell(\ell+1)]$. The derivative vanishes at zero in positive even degrees. In odd degrees $P_\ell(0)=0$ and a zero derivative there would force the polynomial to vanish identically by uniqueness for the differential equation. The great-circle periods therefore lose exactly the positive even degrees of angular curvature. The example uses degree two.

For small circles at a fixed cap height $t\in(0,1)$, take each oriented axis $v$ and wind forward along the positive boundary of the cap $n\cdot v\ge t$. Subtract the reading of a fixed-angle forward path. By Stokes' theorem the difference is the integral of $k$ over the cap. The constant multiplier is $2\pi(1-t)$, and the other multipliers are $2\pi(1-t^2)P_\ell'(t)/[\ell(\ell+1)]$. The union of the derivative zero sets over all degrees is countable. At any other cap height, the comparisons over all axes determine $k$ uniquely. The circle has circumference $2\pi\sqrt{1-t^2}$, so for any positive horizontal span an allowed cap height sufficiently close to $1$ meets the angular speed bound.

### What angular speed cap lets right joins detect circulation on the sphere? {#ou-forward-clock-angular-right-join}

`MODEL / ARGUED` On the full regular band $I\times S^2$, use the metric $f(u(x))^2(dx^2+g_{S^2})$ and cap angular speed at $|dn/dx|\le M$. Each test leg advances in $x$ and projects at constant angular speed onto an arc of a great circle. Assume a smooth local clock rate with no extra reading at a turn. If the right-join comparisons and supplemental low-slope comparisons agree on every meridian great-circle section, the section criterion gives $h(x,n,me)=A(x,n)+mB_e(x,n)$ for each angular unit tangent $e$. Differentiating at zero angular velocity gives $B_e=\alpha_x(e)$, so all section slopes come from a single angular one-form $\alpha_x$. Zero circulation on the sections gives $\partial_x\alpha_x=d_{S^2}A$. Fix $x_*$ and set $F(x,n)=\int_{x_*}^x A(t,n)\,dt$. The clock increment is $dF+\beta$, where $\beta=\alpha_{x_*}$. Only the angular integrals contribute to differences between routes with the same endpoints.

For $M>1$, choose an arbitrarily small isosceles spherical triangle $PQR$ with vertex at any prescribed $P$. Fix its vertex angle just below $\pi$ and shorten the two equal sides until the base angle $\theta$ satisfies $\cos\theta>M^{-2}$. Traverse $P\to Q\to R\to P$ with angular speed $s=(\cos\theta)^{-1/2}$ on each leg. At $Q$ and $R$ the actual inner product of the two forward tangents is $f^2(1-s^2\cos\theta)=0$. Over the same span in $x$, go out and back at unit angular speed along one great circle. This gives a one-join route with the same endpoints, and its angular integrals cancel. Subtracting its reading from the two-join reading gives $\int_{\triangle PQR}d\beta$. Divide by the signed area and shrink the triangle to recover the circulation density at $P$. If all these comparisons agree, then $d\beta=0$. A closed one-form on the sphere has a global potential, so readings throughout the regular band depend only on their endpoints. Conversely, an endpoint potential makes all the readings agree.

At $M=1$, the right-angle condition $1+\langle v_-,v_+\rangle=0$ forces adjacent angular velocities to be opposite unit vectors. Each route alternates directions along a single great circle. Let $D$ be the common horizontal span. Orient the circle and lift its angular coordinate to the real line. Every leg has positive width, and the route travels in both directions, so its net displacement $\Delta$ satisfies $|\Delta|<D$. If $D\le\pi$, the angular endpoints cannot be antipodal. Distinct endpoints determine a unique great circle, and exactly one displacement in $(-\pi,\pi)$ connects them on that circle. Coincident endpoints give zero displacement on either route. The restriction of $\beta$ to each circle has a primitive on the real line, so retraced arcs cancel. The one-join and two-join readings therefore agree even when $d\beta\ne0$. The strict threshold for recovering angular curvature from arbitrarily short comparisons is $M>1$. [Spherical-triangle derivation and rational checks](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7348816989)

Suppose $[x_0,x_0+D]\subset I$ with $D>\pi$, and allow a leg to traverse more than half a circle. We can now compare routes from $(x_0,P)$ to $(x_0+D,-P)$. For each route independently, choose an oriented semicircle from $P$ to $-P$ and travel at unit angular speed on its great circle. Give the one-join and two-join routes the respective signed leg lengths

$$
\left(\frac{D+\pi}{2},-\frac{D-\pi}{2}\right),\qquad
\left(\frac{D+\pi}{4},-\frac{D-\pi}{2},\frac{D+\pi}{4}\right).
$$

In both lists the absolute lengths sum to $D$ and the signed lengths sum to $\pi$. Each reversal gives a genuine right angle. After retraced arcs cancel, the angular reading is exactly the integral of $\beta$ along the chosen semicircle. If all comparisons agree, then for every $P$ this integral is independent of the initial direction. For opposite initial directions the difference of the two integrals is a full great-circle period, so every period vanishes. Write $d\beta=k\,d\mathrm{area}$. The hemisphere multipliers then imply that $k$ is antipodally even. [Great-circle periods and hemisphere multipliers](#ou-forward-clock-hemisphere-kernel)

Fix $P$ and rotate the initial direction of a unit-speed semicircle $\gamma(t)$ about $P$. At distance $t$ from $P$, the transverse arc length swept per radian of rotation is $\sin t$. The difference of the semicircle integrals is the curvature integral over the spherical lune between them. Differentiating in the rotation angle gives $\int_0^\pi k(\gamma(t))\sin t\,dt=0$. Extend $\gamma$ to the full great circle and move the starting point to $\gamma(a)$. Then $G(a)=\int_0^\pi k(\gamma(a+t))\sin t\,dt=0$. Two integrations by parts and antipodal evenness give

$$
0=G''(a)+G(a)=k(\gamma(a))+k(\gamma(a+\pi))=2k(\gamma(a)).
$$

Thus $d\beta=0$. In this case $\beta$ has a global potential on $S^2$, so all same-endpoint readings agree. Applying the criterion to the difference of two angular one-forms shows that all antipodal comparisons at any one available span $D>\pi$ uniquely determine the angular curvature.

For example, take $P=(1,0,0)$ and the preceding $\beta=Z(X\,dY-Y\,dX)$. Its equatorial semicircle integral is zero. On the tilted semicircle $\gamma(t)=(\cos t,\sin t/\sqrt2,\sin t/\sqrt2)$, the pullback is $\gamma^*\beta=\tfrac12\sin t\,dt$, with integral $1$ from $0$ to $\pi$. At $D=2\pi$, take the one-join route on the equator and the two-join route on the tilted great circle. The second reading minus the first is exactly $1$. [Proof of the short-span threshold and antipodal comparison](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7349008077)

### How sensitive is the short circulation reading near the unit angular speed cap? {#ou-forward-clock-angular-join-noise}

`ARGUED` Return to constant-angular-speed great-circle legs. For $1<M\le2$, put $\theta_M=\arccos(M^{-2})$ and $\alpha=\theta_M/4$. Place the target point $P$ at the north pole and use base vertices $(\sin r\sin\alpha,\pm\sin r\cos\alpha,\cos r)$, where $0<r\le\pi/6$. The equal base angles $\theta$ satisfy $\tan\theta=\tan\alpha/\cos r$. Since $\cos r>1/2$ and $\tan(2\alpha)\ge2\tan\alpha$, we have $\theta<2\alpha<\theta_M$. The angular speed $s=(\cos\theta)^{-1/2}$ gives right joins at both base vertices and satisfies the cap. The horizontal span is comparable to $r$. Over the same span, the unit-speed out-and-back route along one great circle still gives a one-join comparison with zero angular circulation.

Central projection onto the tangent plane at $P$ sends the great-circle edges to straight lines. The projected equal sides have length $\tan r$ and enclose angle $\pi-2\alpha$, so the planar area is $(\tan r)^2\sin(2\alpha)/2$. The spherical area density relative to the plane is $(1+|z|^2)^{-3/2}$, bounded above and away from zero on the projected triangle. Since $\theta_M$ is comparable to $\sqrt{M-1}$, the spherical area is comparable to $r^2\sqrt{M-1}$ with constants independent of $M$ and $r$.

Suppose the spherical Lipschitz constant of the density $k=d\beta/d\mathrm{area}$ is at most $L>0$ and the reading difference has absolute error at most $\delta>0$. Divide the observed difference by the oriented area to estimate $k(P)$. The entire triangle lies within angular distance $r$ of $P$, so the error is bounded by
$$
Lr+\frac{C\delta}{r^2\sqrt{M-1}}.
$$
When the balancing scale $r\asymp(\delta/[L\sqrt{M-1}])^{1/3}$ is small enough for the regular band, this single comparison gives an error bound of order $L^{2/3}(\delta/\sqrt{M-1})^{1/3}$. [Triangle area and measurement error](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7350118952)

### How accurate can one reading on a fixed triangle be? {#ou-forward-clock-angular-join-noise-lower}

`ARGUED` Fix a radius $r$ in the isosceles triangle family above and write $A_r$ for its spherical area. Its planar projection has vertices $0,U,V$, with $|U|=|V|=\tan r$ and $U\cdot V=-(\tan r)^2\cos(2\alpha)$. Integrating in barycentric coordinates gives the planar mean of $|z|^2$ as $(\tan r)^2(1/3-\cos(2\alpha)/6)$. The upper and lower bounds on spherical area density give a spherical mean $a_r\asymp r^2$ with constants independent of $M$.

Multiply $a_r-|z|^2$ by a smooth cutoff equal to one on the triangle, supported within angular distance $2r$ of $P$, with gradient bounded by a constant times $1/r$. Scale the product by a sufficiently small constant times $L/r$, then use a fixed distant smooth bump to make its full sphere mean zero. The local term has size $O(Lr)$ and support area $O(r^2)$, so the distant correction has size $O(Lr^3)$. The resulting smooth density $k$ can have Lipschitz constant at most $L$ and magnitude comparable to $Lr$ at $P$, while its triangle integral vanishes. Its sphere mean is zero, so the two-form $k\,d\mathrm{area}$ is the exterior derivative of an angular one-form. Both signs give the same exact reading, yielding worst-case pointwise error at least a constant times $Lr$ for any estimator.

Next choose a fixed smooth density equal to one at $P$ and on the triangle, with a distant compensation that makes its mean zero. Scale it by a sufficiently small constant times $\min(L,\delta/A_r)$. Both signs can return a zero reading within the allowed error, giving a noise lower bound of that order. With $A_r\asymp r^2\sqrt{M-1}$, when the balancing radius is available, the best single-reading worst-case error over this triangle family is of order $L^{2/3}(\delta/\sqrt{M-1})^{1/3}$. [Single-reading lower bound on a fixed triangle](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7350699073)

### How can route comparisons recover all clock curvature on the three-dimensional band? {#ou-forward-clock-full-band-curvature}

`MODEL / ARGUED`. On the regular band $I\times S^2$, fix an angular speed cap $M>1$ and allow the clock form $\omega$ to vary with both radial and angular position. Take a compact sub-band $W$ with a collar. Measure $K=d\omega$ in the product metric $dx^2+g_{S^2}$. Assume its $\alpha$-Hölder seminorm is at most $L>0$ for $0<\alpha\le1$, comparing nearby forms by parallel transport along the shortest product geodesic. With absolute error at most $\epsilon$ per comparison, the optimal uniform error for all three curvature components is
$$
\Theta\!\left(LT^{-\alpha/3}
 +L^{2/(2+\alpha)}\epsilon^{\alpha/(2+\alpha)}\right)
$$
for large $T$ and small $\epsilon$. Constants may depend on the fixed $M,L$ and the geometry of the sub-band. The lower bound allows adaptive randomized comparisons and worst-case expected loss.

At a target $z_0=(x_0,n_0)$ use product normal coordinates. Each loop below is the difference of two routes with the same endpoints. It stays within distance $Cr$ of $z_0$ and has length at most $Cr$. Contract it radially to $z_0$ in these coordinates to obtain a cone of area $O(r^2)$. Stokes' theorem expresses the comparison as the integral of $K$ over this cone. Replacing $K$ by the form $K_*$ obtained by radial parallel transport from $z_0$ incurs error at most $CLr^{2+\alpha}$ in the integral.

Take two meridian sections through orthogonal tangent directions at $n_0$. In each, the rectangle comparison with slopes $+1,-1$ measures one mixed radial and angular component. The signed great-circle unit tangent is parallel along the circle, so the flux of $K_*$ is exactly that component times the known signed area of order $r^2$.

For the purely angular component, use the isosceles spherical triangle above, beginning at $n_0$ and returning to the same angular point after two right joins. Compare with a unit-speed out-and-back great-circle route over the same radial span. Rotate both routes by half a turn about $n_0$ and compare again. The rotation fixes the radial direction and reverses both sphere tangents at $n_0$. It reverses the mixed terms of $K_*$ by equivariance of parallel transport and preserves the angular area form. Averaging the two signed reports cancels the mixed contribution. The angular projection of the reference retraces, leaving the spherical triangle area times the angular component. For fixed $M>1$ that area is comparable to $r^2$. The four comparisons estimate the three components with error $O(Lr^\alpha+\epsilon/r^2)$ each.

Cover $W$ with $O(h^{-3})$ fixed centers, using $r$ comparable to $h$. Parallel transport from a nearest center adds error $O(Lh^\alpha)$. Choose $h$ comparable to $\max(T^{-1/3},(\epsilon/L)^{1/(2+\alpha)})$ with a fixed factor to meet the budget.

For the budget lower bound, place $2(T+1)$ disjoint balls of radius $r$ comparable to $T^{-1/3}$ in one fixed chart. On each ball use a smooth form perturbation of amplitude $cLr^{1+\alpha}$ whose center curvature has magnitude of order $Lr^\alpha$. A small fixed $c$ keeps the Hölder seminorm within the prior when these perturbations are combined with coefficients in $[-1,1]$. Each route comparison supplies one linear measurement of the coefficients, which can be decoded from the estimated center curvatures. The [coefficient lower bound](#ou-forward-clock-randomized-finite-endpoint) applies. One ball changes any forward route reading by at most $CLr^{2+\alpha}$ because its support bounds the accumulated $x$ displacement and the angular speed is capped. Taking $r$ a small fixed multiple of $(\epsilon/L)^{1/(2+\alpha)}$ yields common midpoint reports and the noise lower bound. Multiplying an angular coordinate covector by a bump with a nonzero transverse derivative gives the same lower bounds for the angular component alone.

### What is the minimum number of comparisons at one point? {#ou-forward-clock-minimal-curvature-queries}

`ARGUED`. Fix a target and $M>1$. Under the preceding Hölder prior, three comparisons recover all curvature components there with optimal worst error $\Theta(L^{2/(2+\alpha)}\epsilon^{\alpha/(2+\alpha)})$. With exact readings, shrinking the comparison scale gives any prescribed positive accuracy. With only two comparisons the worst error is at least $cL$ even for exact readings, including worst-case expected error under adaptive randomized choices.

Use two meridian rectangle comparisons for the mixed components $m_1,m_2$. Take just one triangle comparison and call its signed angular area $A_3$. For each mixed unit basis two-form, integrate its radial parallel extension over the cone for this comparison. This gives geometric coefficients $B_1,B_2$. The report equals $B_1 m_1+B_2 m_2+A_3k$ up to $O(Lr^{2+\alpha}+\epsilon)$, with $k$ the target angular curvature. Subtract the two estimated mixed contributions and divide by $A_3$. Since $|B_i|\le Cr^2$ and $|A_3|\ge c_Mr^2$, the error is still $O(Lr^\alpha+\epsilon/r^2)$ for each component. Balancing $r$ matches the preceding single-ball noise lower bound.

For the two-comparison lower bound, take a fixed small chart ball. Multiply each of $(x-x_0)\,du$, $(x-x_0)\,dv$ and $u\,dv$ by a smooth cutoff equal to one near the target. Their exterior derivatives at the target give the three independent components. Combine them with coefficients $a\in[-1,1]^3$, scale by a suitably small $c_0L$ and add a common positive forward clock. The curvature at the target is $c_0 L a$, and each exact report is one affine measurement of $a$.

Use a uniform prior on the three-dimensional unit ball and fix the strategy's random seed. Successively orthogonalize the measurement rows and, if needed, supplement them to two independent unit rows. The first reading leaves a uniform disk. Its rotation symmetry makes the adaptive second projection have the same law as a fixed one. The conditional residual after two measurements is uniform on a segment of half-length $R=\sqrt{1-y_1^2-y_2^2}$, giving conditional expected error at least $R/2$. Its average is $3/8$, the mean absolute value of one coordinate of the uniform three-ball. Averaging over the seeds shows that some fixed admissible clock has expected target error at least $3c_0L/8$.

### How can wrapped critical-line phases recover curvature in successive rounds? {#ou-forward-clock-wrapped-phase-curvature}

`MODEL / ARGUED`. Fix a target with curvature vector $k$ known to lie within distance $E_0$ of an initial estimate. A query selects a positive zero ordinate $\gamma$ and an orthogonal route comparison of signed difference $D$. It reports $\gamma D\bmod 2\pi$ with circular error at most $\delta$. In this model the classical Riemann hypothesis is an input that registers the selected zeros on the critical line. For sufficiently small $\delta>0$, three comparisons reduce a certified radius $E$ to $C\delta E$ if arbitrarily large ordinates are available. With an ordinate cap $\gamma\le\Gamma$, the attainable error floor has order
$$
F_\Gamma=L^{2/(2+\alpha)}(\delta/\Gamma)^{\alpha/(2+\alpha)} .
$$

Use the [three local comparisons](#ou-forward-clock-minimal-curvature-queries) at scale $r$. Their exact real reports are $Ak+e$, where each row of the geometric matrix $A$ has norm at most $Cr^2$, $\|A^{-1}\|\le Cr^{-2}$, and $\|e\|\le CLr^{2+\alpha}$. With current estimate $\widehat k$, take $r=c_1(\delta E/L)^{1/\alpha}$ and $Q=c_2/(Er^2)$ for small fixed $c_1,c_2>0$. The Riemann–von Mangoldt formula gives
$$
N(2Q)-N(Q)=\frac{Q\log Q}{2\pi}+O(Q),
$$
so there is an ordinate $\gamma\in(Q,2Q]$ for large $Q$. Subtract the predicted phase $\gamma A_i\widehat k$ from each report. The true unwrapped residual lies in $[-1,1]$. Even after adding the allowed circular error, the principal representative recovers the correct branch. This gives real reports with error at most $\delta/\gamma$. Inverting $A$ gives curvature error $O(Lr^\alpha+\delta/(\gamma r^2))=O(\delta E)$.

If $2Q>\Gamma$, the current radius is below a fixed multiple of $F_\Gamma/\delta$. In that case use $r_*=c_3(\delta/(\Gamma L))^{1/(2+\alpha)}$ and an ordinate in $[\Gamma/2,\Gamma]$. Assume $\Gamma/2$ is in the zero-counting range above and the small scales fit in the collar. A sufficiently small $c_3$ makes $\Gamma r_*^2 E$ small enough for the same unwrapping. The resulting error is $O(F_\Gamma)$. Thus $T$ comparisons attain a constant multiple of the greater of $E_0(C\delta)^{\lfloor T/3\rfloor}$ and $F_\Gamma$.

For the lower bounds, take a centered prior admitting a three-dimensional curvature ball of radius comparable to $E_0$. An adversarial reporter can round each phase to one of $N=\lceil\pi/\delta\rceil$ equally spaced circle points. With the strategy's seed fixed, $T$ queries have at most $N^T$ transcripts. For a uniform prior on the ball, the fraction of estimates within distance $s$ of the true curvature is at most $N^T(s/(cE_0))^3$. Taking $s$ a small fixed multiple of $E_0N^{-T/3}$ makes this fraction at most one half. Averaging over the seeds gives a worst-case expected lower bound of order at least $E_0(c'\delta)^{T/3}$. For the cap bound, a single ball perturbation of radius comparable to $(\delta/(\Gamma L))^{1/(2+\alpha)}$ changes any real comparison by at most $CLr^{2+\alpha}$. Multiplication by any available $\gamma$ still permits common circular midpoint reports if the fixed radius factor is small enough. The curvature separation is of order $F_\Gamma$.

### How many binary observations are needed with an ordinate cap? {#ou-forward-clock-binary-phase-curvature}

`MODEL / ARGUED`. A shot chooses a route difference $D$, a positive ordinate $0<\gamma\le\Gamma$ and a reference phase $\phi$. Conditional on the setting, it returns one with probability $1/2+\kappa\sin(\gamma D-\phi)$, independently across repeated shots. The contrast $0<\kappa\le\kappa_{\max}<1/2$ and the initial curvature radius $E_0$ are known. Let $\eta$ be the target accuracy and $0<\rho\le1/4$ the allowed failure probability. When $\Gamma E_0(\eta/L)^{2/\alpha}\le c_0$ for a small fixed $c_0$ and $\eta$ is sufficiently small, the optimal fixed number of shots is
$$
\Theta\!\left(\kappa^{-2}\Gamma^{-2}
       L^{4/\alpha}\eta^{-2-4/\alpha}\log(1/\rho)\right).
$$
Assume $\Gamma/2$ is in the positive ordinate range above. At fixed $\Gamma$ the scale condition holds as $\eta$ decreases. The lower bound uses a centered prior admitting smooth perturbations near the target and allows adaptive choices of routes, ordinates and references.

Take $r$ to be a small fixed multiple of $(\eta/L)^{1/\alpha}$ and use the three local comparison settings with matrix $A$. Pick $\gamma\in[\Gamma/2,\Gamma]$ and set the reference in setting $i$ to $\gamma A_i k_0$, where $k_0$ is the initial estimate. The scale condition keeps the real residual phase in $[-1,1]$. After $n$ shots at each setting, subtract $1/2$ from the sample mean, divide by $\kappa$, clip to $[-\sin 1,\sin 1]$, and apply the arcsine. With probability at least $1-\rho$, the three residual phase errors are simultaneously $O(\kappa^{-1}\sqrt{\log(6/\rho)/n})$ by concentration of the sample means. Dividing by $\gamma$ and applying $A^{-1}$ gives a sampling error of $O((\kappa\Gamma r^2)^{-1}\sqrt{\log(6/\rho)/n})$. The geometric bias is $O(Lr^\alpha)$. Choosing each error at most $\eta/2$ gives the stated budget.

For the lower bound, use a smooth ball perturbation of radius comparable to $(\eta/L)^{1/\alpha}$ giving target curvatures more than $2\eta$ apart. Each real comparison changes by at most $CLr^{2+\alpha}$, so at any allowed setting the two success probabilities differ by at most $C\kappa\Gamma Lr^{2+\alpha}$. Both probabilities stay uniformly away from zero and one, giving a one-shot relative entropy at most a constant times the squared difference. For any common observed history an adaptive strategy uses the same setting under both clocks. The chain rule thus bounds the relative entropy of $N$ shots by $CN\kappa^2\Gamma^2L^2r^{4+2\alpha}$. An estimator accurate on both clocks provides a test with both errors at most $\rho$. Data processing gives relative entropy at least $(1-2\rho)\log((1-\rho)/\rho)$, yielding the matching lower bound.

### How do binary readings use a higher ordinate cap? {#ou-forward-clock-binary-phase-all-caps}

`ARGUED`. In the same binary phase model, fix a sufficiently large $\Gamma_0$. For every $\Gamma\ge\Gamma_0$ and sufficiently small target error $\eta$, the optimal fixed shot budget is
$$
\Theta\!\left(\kappa^{-2}\left[
\log(1+E_0/\eta)
+\max\!\left\{1,\frac{L^{4/\alpha}}{\Gamma^2\eta^{2+4/\alpha}}\right\}
\log(1/\rho)\right]\right).
$$
The upper bound uses one batch of randomized settings to locate each real comparison, followed by a batch with recentered references. The lower bound allows arbitrary adaptive settings.

Fix the three comparison settings at scale $r\asymp(\eta/L)^{1/\alpha}$ with a small fixed prefactor so that the geometric bias after inversion is at most $\eta/2$. Each real difference $D$ is enclosed in an interval of radius $S=Cr^2 E_0$ about its initial prediction. The required real accuracy is $d_*=c r^2\eta$. Set $G=\min(\Gamma,1/d_*)$. The $O(\log u)$ remainder in the Riemann–von Mangoldt count implies that a sufficiently large fixed $H$ makes every $[u,u+H]$ at sufficiently large $u$ contain a positive ordinate. The leading count increment is $H\log u/(2\pi)+O_H(1)$, with coefficient exceeding the two endpoint remainders.

Draw $u$ uniformly from $[G/2,3G/4]$ and take an ordinate $\gamma\in[u,u+H]$, so $\gamma\le G$. For the difference $d$ of any two candidates in the enclosure,
$$
\mathbb E_\gamma |e^{i\gamma d}-1|^2\ge c\min\{(Gd)^2,1\}.
$$
For $|Gd|\le1$ this follows directly from $\gamma\in[G/2,G]$. Otherwise the modulus of the continuous characteristic function is $|\sin(Gd/8)/(Gd/8)|$, uniformly bounded below one. Replacing $u$ by $\gamma$ changes the $L^2$ norm by at most $H|d|\le2HS$, which is small at the chosen scale.

Draw the reference phase uniformly as well. The mean squared difference between the two success probabilities is $\kappa^2\mathbb E_\gamma[1-\cos(\gamma d)]$. Minimize empirical squared error on a grid with spacing at most $a_0/G$. A candidate farther than $c_b/G$ from the truth has expected loss exceeding that of the nearest grid point by at least $c\kappa^2$. Here $c_b$ is small and fixed and $a_0$ is smaller. The single-shot loss differences have range $O(\kappa)$. Hoeffding's inequality and a union bound over the grid localize the difference to $c_b/G$ with $O(\kappa^{-2}[\log(1+GS)+\log(1/\rho)])$ shots. When the enclosure is already that narrow, use its center. Recenter the reference at the resulting estimate, choose $\gamma\in[G/2,G]$, and apply the preceding arcsine method to reach $d_*$. This costs $O(\kappa^{-2}(Gd_*)^{-2}\log(1/\rho))$ shots. The two batches suffice for all three settings, and $GS\le S/d_*$ gives the claimed order.

For the lower bound, pack the feasible curvature ball in the centered prior with targets separated by more than $2\eta$. There are at least $c(E_0/\eta)^3$ targets. Fano's inequality requires $\Omega(\log(1+E_0/\eta))$ mutual information. The relative entropy to a fair coin is at most $4\kappa^2$, which bounds the conditional mutual information per shot for every adaptive setting. Separately, the preceding single-ball perturbation gives relative entropy per shot at most $C\kappa^2\min\{1,\Gamma^2 L^2 r^{4+2\alpha}\}$. Testing the two clocks requires total relative entropy $\Omega(\log(1/\rho))$. Substituting $r\asymp(\eta/L)^{1/\alpha}$ gives the second term.

### How many critical-line binary shots recover both rates? {#ou-forward-clock-lorentz-critical-line-budget}

`MODEL / ARGUED` Use the critical-line binary model above with known contrast $\kappa$, ordinate cap $\Gamma$, and failure probability $\rho\le1/4$. Take the classical Riemann hypothesis as input for registering positive critical-line ordinates. Require accuracies $\epsilon_z,\epsilon_w$ for the common rate $z$ and the relative mixed rate $w$. Write $\beta=k+\alpha$, $h(e)=(e/L)^{1/\beta}$, $t_z=d^2\epsilon_z h(\epsilon_z)$ and $t_w=d\epsilon_w h(\epsilon_w)$. In the small-error regime where the required widths fit in the regular chart, the optimal fixed shot count is
$$
\Theta\!\left(\kappa^{-2}\left[
\log\!\left(2+\frac{1}{\min(\epsilon_z,\epsilon_w)}\right)
+\max\!\left\{1,\frac{1}{\Gamma^2\min(t_z,t_w)^2}\right\}\log(1/\rho)
\right]\right).
$$
For $w$ alone the formula uses $t_w$ and $\epsilon_w$.

Use normalized tolerance $e_V=\min(\epsilon_z,\epsilon_w/d)$ for the long comparison and $e_u=\min(e_V,\epsilon_w)$ for the short one. Take their widths to be small fixed multiples of $h(e_V)$ and $h(e_u)$. The two real reports have prior radii $O(d^2h(e_V))$ and $O(dh(e_u))$. Their required real precisions have orders $d^2 e_Vh(e_V)$ and $d e_u h(e_u)$. Both are at least a fixed multiple of $\min(t_z,t_w)$. For example, $e_V=\epsilon_w/d$ gives long-report precision $d\epsilon_w h(\epsilon_w/d)$, at least $t_w$. Apply the scalar readout above at each required precision and invert for $z,w$, using the $O(d)$ sensitivity of $w$ to $z$. For $w$ alone the short comparison suffices when $d$ makes the correction smaller than the target tolerance. Otherwise an auxiliary long comparison to estimate $z$ at accuracy $O(\epsilon_w/d)$ can use the same aperture as the short one.

For the cap lower bound put a smooth bump in either $z$ or $w$ with amplitude a fixed multiple of its target accuracy and the corresponding width. Every same-endpoint real comparison changes by at most $O(t_z)$ or $O(t_w)$. The per-shot relative entropy between the two binary laws is at most $C\kappa^2\min\{1,(\Gamma t_i)^2\}$. The relative entropy chain rule along an adaptive transcript gives the confidence term. For the localization term, pack constant profiles at separated values of the more accurately measured coordinate. Each shot contributes at most $C\kappa^2$ in conditional mutual information, so Fano's inequality gives the logarithmic lower bound.

### Do unknown offsets and contrasts change the shot order? {#ou-forward-clock-binary-phase-unknown-contrast}

`ARGUED`. Let setting $i$ have success probability $a_i(\gamma)+\kappa_i\sin(\gamma D_i-\phi)$. The offset $a_i(\gamma)\in[a_-,a_+]$ may depend on the ordinate. Each setting's contrast $\kappa_i$ is fixed across ordinates and reference phases. Both are unknown, with $0<\kappa_*\le\kappa_i\le\kappa_{\max}<\min(a_-,1-a_+)$ and $1/2\in[a_-,a_+]$. The preceding optimal shot order holds with the known lower bound $\kappa_*$ in place of $\kappa$.

Draw the same random ordinates and reference phases in the first batch. For a candidate $t$, use score $Y\sin(\gamma t-\phi)$, where $Y$ is the binary reading. Conditional on $\gamma$, averaging over uniform reference phase gives $(\kappa_i/2)\cos(\gamma(D_i-t))$ and cancels the offset. The preceding frequency separation and grid give an expected score gap of at least $c\kappa_*$ between the nearest grid point and any candidate farther than $c_b/G$ from the truth. Hoeffding's inequality gives the same order of acquisition cost.

In the second batch fix one ordinate $\gamma\in[G/2,G]$ and take references at offsets $0,\pi/2,\pi,3\pi/2$ from the coarse reference $\phi_0$. Half the difference of opposite sample means estimates each component of $\kappa_i(\cos\theta,\sin\theta)$, where $\theta=\gamma D_i-\phi_0$. The difference cancels the unknown common offset. Euclidean error at most $c\kappa_*Gd_*$ in this vector suffices to estimate its argument divided by $\gamma$ to order $d_*$. The sample counts for the four means give the preceding shot order. The submodel $a_i=1/2$ and $\kappa_i=\kappa_*$ gives the matching lower bound.

### What if the contrast varies with the ordinate as well? {#ou-forward-clock-binary-phase-variable-contrast}

`ARGUED`. Allow $\kappa_i(\gamma)$ to vary arbitrarily with the setting and ordinate while remaining fixed across references and repetitions at each setting and ordinate. Keep the known lower bound $\kappa_*>0$. Maximize the first batch's empirical correlation over the entire real candidate interval $I$. The population score $C(t)$ has deficit from the true difference $D$ given by
$$
C(D)-C(t)=\tfrac14\mathbb E_\gamma\!
    \left[\kappa_i(\gamma)\left|e^{i\gamma(D-t)}-1\right|^2\right].
$$
The frequency separation bound makes this at least $c\kappa_*$ for candidates farther than $c_b/G$ from $D$.

Partition $I$ into $O(1+GS)$ intervals of length at most $1/G$, then bisect them successively. At level $j$, each single-shot score increment from a parent node to a child is bounded by $2^{-j}$. Apply Hoeffding's inequality to the $O((1+GS)2^j)$ edges at that level, allocating failure probabilities proportional to $2^{-j}$. With probability at least $1-q$, summing the fluctuations along parent chains from the coarse nodes bounds the uniform difference between empirical and population scores by
$$
C\sqrt{\log((2+GS)/q)/n},
$$
where $n$ is the number of shots in the same batch. The sum uses $\sum_{j\ge1}2^{-j}\sqrt{A+j}=O(\sqrt A)$, and continuity extends the bound to $I$. The empirical maximizer's population deficit is at most twice that uniform bound. Thus $n$ of order $\kappa_*^{-2}\log((2+GS)/q)$ localizes $D$ within $c_b/G$. For the second batch, opposite references at one fixed ordinate still cancel the local offset and recover the angle without its unknown contrast. The same shot order and calibrated lower bound apply.

### Can reversing the comparison remove a shared phase bias? {#ou-forward-clock-binary-phase-order-reversal}

`MODEL / ARGUED`. Suppose the instrument can reverse the order of the same route comparison. With order $j=\pm1$, its binary success probability is $a_j(\gamma)+\kappa_j(\gamma)\sin(j\gamma D+b(\gamma)-\phi)$. The bias $b(\gamma)$ may depend on the route pair and positive ordinate and is shared by its two orders. The offset and contrast may differ by order, with $\kappa_j(\gamma)\ge\kappa_*>0$. The preceding optimal shot order still holds in this model.

Use four equally spaced references in each order. Opposite-reference differences estimate a complex vector with true value $\kappa_j e^{i(j\gamma D+b)}$. Normalize each estimate to a unit complex number $w_j$, choosing any unit value at zero. Then $w_+\overline{w_-}$ estimates $e^{2i\gamma D}$ with the shared bias canceled. With $m$ shots per reference, its expected chordal error is at most $C/(\kappa_*\sqrt m)$. The bound with failure probability $q$ gains a factor of $\sqrt{\log(16/q)}$. Normalization amplifies the vector error by at most $2/\kappa_*$.

For coarse localization, sample the same random ordinates. Use a fixed multiple of $\kappa_*^{-2}$ shots per reference to make the expected normalized error a small fraction of the separation gap. Score candidate $t$ by the real part of $(w_+\overline{w_-})e^{-2i\gamma t}$. The ideal mean is $\mathbb E_\gamma\cos(2\gamma(D-t))$, so the bounded-gap ordinate sampler still separates candidates. The grid, Hoeffding's inequality and a union bound localize $D$ to $c_b/G$. For refinement, fix one ordinate and unwrap the normalized report around twice the coarse phase. A budget of $O(\kappa_*^{-2}(Gd_*)^{-2}\log(1/\rho))$ shots reduces the real error to $d_*$. The calibrated submodel still supplies the lower bound.

If the biases of the two orders can vary independently, any two clocks with real differences $D,D'$ can share every success probability by adding $j\gamma(D-D')$ to each ordered bias. Distinct curvatures can then give the same law for all adaptive records.

### What if the phase biases differ slightly between comparison orders? {#ou-forward-clock-binary-phase-differential-bias}

`MODEL / ARGUED`. Allow separate phase biases $b_+,b_-$ and bound their circular distance by a small constant $B$ for every route pair and ordinate. With $0<\gamma\le\Gamma$, the resulting curvature error floor is of order
$$
F_B=L^{2/(2+\alpha)}(B/\Gamma)^{\alpha/(2+\alpha)} .
$$
For target error $\eta$ at least a sufficiently large fixed multiple of $F_B$, the preceding optimal shot order still holds.

The normalized conjugate product has true value $e^{i(2\gamma D+b_+-b_-)}$, within chordal distance $B$ of the ideal phase. A small fixed $B$ preserves the coarse separation. For refinement take $r\asymp(\eta/L)^{1/\alpha}$, $d_*\asymp r^2\eta$ and $G=\min(\Gamma,1/d_*)$. The inequality $\eta\ge CF_B$ makes $B$ a small fixed multiple of $Gd_*$ when $C$ is large enough. After unwrapping around the coarse phase, the deterministic bias and shot error each use only part of the allowed angle error. Dividing by $2\gamma$ gives real error of order $d_*$.

For the lower bound, take a local perturbation of radius comparable to $(B/(\Gamma L))^{1/(2+\alpha)}$. A small radius factor ensures $2\gamma|D-D'|\le B$ for all permitted comparisons. Use zero bias in the baseline and bias $j\gamma(D-D')$ in order $j$ for the perturbed clock. The pair of ordered biases meets the mismatch bound. The clocks give identical probabilities at every reference while their target curvatures differ by order $F_B$. The zero-bias submodel supplies the shot lower bound at attainable accuracies.

### What error does residual order bias leave in the two rates? {#ou-forward-clock-lorentz-differential-phase}

`MODEL / ARGUED` Suppose the two order biases for each route pair and ordinate have circular distance at most a sufficiently small $B$. Use $t_z,t_w$ from the preceding rate estimates. If $B$ is at most a small fixed multiple of $\min(1,\Gamma\min(t_z,t_w))$, the same optimal shot order holds with the known contrast floor $\kappa_*$ in place of $\kappa$. Apply the scalar two-order readout to each report, whose real tolerance is at least of order $\min(t_z,t_w)$. The unbiased constant-contrast subclass gives the matching shot lower bound.

When the widths below are sufficiently small and the routes fit in the regular chart, the respective bias floors for estimating $z,w$ have orders
$$
L^{1/(\beta+1)}(B/(\Gamma d^2))^{\beta/(\beta+1)},
\qquad
L^{1/(\beta+1)}(B/(\Gamma d))^{\beta/(\beta+1)}.
$$
For a lower bound put a local perturbation at the target with width $r\asymp (B/(\Gamma d^p L))^{1/(\beta+1)}$, with $p=2$ for $z$ and $p=1$ for $w$. Choose its prefactor so every route pair satisfies $2\Gamma|D-D'|\le B$. Give the baseline zero bias and the alternative bias $j\gamma(D-D')$ in order $j=\pm1$. Both models have identical binary probabilities at every reference, so adaptive choices also have the same observation law. The two point values are separated by the corresponding error order. A sufficiently large fixed multiple of each floor meets the bias condition for the upper bound.

### Can every reference phase be fixed before sampling? {#ou-forward-clock-binary-phase-fixed-references}

`ARGUED`. In the same two-order model, the three fixed references $0,\pi/2,\pi$ attain the preceding shot order. The settings, ordinates, and counts for both batches can be chosen before any shots. At one order and ordinate, write $p_\phi=a+\kappa\sin(\theta-\phi)$. Then
$$
C=\frac{p_0+p_\pi}{2}-p_{\pi/2},\qquad
S=\frac{p_0-p_\pi}{2},\qquad C+iS=\kappa e^{i\theta}.
$$
Use sample means for the probabilities and normalize each complex estimate to the unit circle, mapping zero to $1$. The conjugate product across the two orders still estimates the doubled phase. With $m$ shots per group its expected chordal error is $O(1/(\kappa_*\sqrt m))+B$. With failure probability $q$, the corresponding bound multiplies the sampling term by $\sqrt{\log(12/q)}$.

Use the preceding random-ordinate design and fixed grid for coarse localization. Each ordinate uses three references in each order. The expected score approximates $\mathbb E_\gamma\cos(2\gamma(D-t))$, and independent blocks localize the error to $c_b/G$. Break grid ties by choosing the smallest candidate. The fine ordinate and its six groups are fixed in advance as well. After observing the readings, subtract twice the coarse phase in postprocessing and unwrap the small residual using the principal argument. Its error satisfies the preceding bound, so the two preplanned batches attain the optimal order.

For one isolated setting with nonempty interior ranges of offsets and contrasts, exact probabilities at two distinct references generically leave local phase ambiguity. The two readings provide two independent linear equations in $(a,\kappa\cos\theta,\kappa\sin\theta)$. Their kernel projects nontrivially to the last two coordinates. For a generic phase, a small change along that kernel changes the argument. Three distinct references provide independent equations because three distinct points on the unit circle cannot be collinear.

### How many fixed zero ordinates suffice for coarse phase localization? {#ou-forward-clock-fixed-ordinate-library}

`ARGUED`. Let $S$ be the enclosure half-width for a real comparison and $G$ the acquisition scale. Under the same short-enclosure and zero-counting assumptions, choose $m=O(\log(2+GS))$ fixed ordinates $\gamma_j\in[G/2,G]$, with repetitions allowed, such that
$$
\frac1m\sum_{j=1}^m [1-\cos(2\gamma_j d)]\ge c
\qquad (c_b/G\le |d|\le 2S)
$$
for a fixed $c>0$. A uniform constant separation over this range also requires logarithmic size as $GS$ grows.

Take a grid of positive displacements with spacing at most $c_0/(16G)$ and $N=O(1+GS)$ nodes, where $c_0$ is the expected separation bound for the bounded-gap sampler. Put $X_\ell(\gamma)=1-\cos(2\gamma d_\ell)$ at grid point $d_\ell$ and set $a=\lambda=c_0/2$. Hoeffding's lemma gives $e^{\lambda a}\mathbb E e^{-\lambda X_\ell}\le e^{-c_0^2/8}$. Take $m=\lceil8\log(4N)/c_0^2\rceil$. After choosing $i$ ordinates use the potential
$$
P_i=\sum_{\ell=1}^{N}
 e^{\lambda(ma-\sum_{j\le i}X_\ell(\gamma_j))}
 \left(\mathbb E e^{-\lambda X_\ell}\right)^{m-i}.
$$
Initially $P_0\le1/4$. Averaging the next choice gives $\mathbb E[P_{i+1}]=P_i$, so some candidate avoids an increase. Even if every candidate score is accurate only to $1/(16m)$, choosing the smallest estimated score gives $P_m\le3/8$. Every grid average then exceeds $a$. The displacement Lipschitz bound $2G$ retains a uniform margin between nodes. With cached exponential terms and powers, a list of $Z$ candidate ordinates and their sampler weights requires $O(mNZ)$ scalar operations and elementary-function evaluations.

For the lower bound, place points in $[0,S]$ at spacing $c_b/G$ and put their phase vectors on the $m$-dimensional torus. Split each circle into a fixed number $Q$ of arcs narrow enough that two phases in the same arc have cosine deficit below the certificate's separation constant. At most one point occupies each product box. Hence $Q^m\ge\lfloor SG/c_b\rfloor+1$.

For acquisition, take independent shots over complete cycles of the fixed list and use the normalized two-order products. Hoeffding's inequality applies to the independent block scores at different fixed ordinates. Rounding the block count up to complete cycles adds at most $m$ blocks, preserving the additive confidence term. With the preplanned refinement batch, the whole setting schedule is deterministic and retains the optimal shot order.

### How much differential phase bias makes every pair of clocks confusable? {#ou-forward-clock-order-bias-threshold}

`MODEL / ARGUED`. Let the ordered phase biases vary across routes and ordinates, with circular distance at most $B$. The threshold is exactly $B=\pi/2$. For $B\ge\pi/2$, admissible biases can give any pair of clocks identical complete observation laws. For fixed $B<\pi/2$, sufficiently high ordinates permit any prescribed small curvature error. At fixed $0<B<\pi/2$, the error floor at cap $\Gamma$ is of order $L^{2/(2+\alpha)}\Gamma^{-\alpha/(2+\alpha)}$, with constants that can depend on $B$.

The normalized conjugate product has phase in a closed arc of radius $B$ centered at $2\gamma D$. If the arcs for $D,D'$ intersect, use any common phase $w$ and give the two orders shared phases $w,0$. Their required bias differences are $w-2\gamma D$ and $w-2\gamma D'$, so identical offsets and contrasts give identical binary probabilities. Any two centers have circular distance at most $\pi$. At $B=\pi/2$ the closed arcs already always intersect. Choose the overlap independently for each setting to match all adaptive records.

For $B<\pi/2$, put $\tau=(\pi-2B)/8$. Use three comparisons at scale $r\asymp(\eta/L)^{1/\alpha}$, with required real accuracy $d_*\asymp r^2\eta$. Set $G=C_1/d_*$ for a large fixed $C_1$ and require $\Gamma\ge G$. Draw $u$ uniformly from $[G/2,3G/4]$ and round upward to an available ordinate. For every displacement $d_*\le|d|\le2S$, the angle $2ud$ covers a real interval of length at least $C_1/2$. A fixed positive fraction of this interval lies within $\tau$ of an odd multiple of $\pi$. Rounding to the ordinate changes the angle by at most $4HS$, which is at most $\tau$ at sufficiently small scales. Thus with fixed positive probability the two candidate phases are separated by at least $\pi-2\tau=2B+6\tau$.

At each ordinate use both orders and the three fixed references to read the conjugate product. With $O_B(\kappa_*^{-2})$ shots per reference, the probability of angular sampling error above $\tau/2$ is a small fraction of the separation probability. Use a real grid of spacing at most $\tau/(4G)$. A candidate's score is the fraction of products within circular distance $B+\tau$ of its ideal phase. The nearest candidate scores on every block with small sampling error. A candidate at distance at least $d_*$ fails to score when separation and small sampling error occur together. Its expected score is lower by a fixed positive constant. Hoeffding's inequality and the union bound over grid points and the three settings give the optimal shot order
$$
\Theta_B\!\left(\kappa_*^{-2}
  [\log(1+E_0/\eta)+\log(1/\rho)]\right).
$$
The error $\eta$ is at least a sufficiently large fixed multiple of the displayed floor, ensuring $\Gamma\ge G$. The shot lower bound uses the calibrated submodel. The preceding local perturbation gives the cap-dependent floor for fixed positive $B$.

### How does confidence cost grow near the phase-bias threshold? {#ou-forward-clock-near-order-bias-threshold}

`ARGUED`. Put $u=\pi-2B$ and take $0<u\le1/4$. In the three-comparison model let $d_*$ be the required real error, $S$ the enclosure half-width and $G=C_1/d_*$. Assume $\Gamma\ge G$ and $HS\le c u$ for the ordinate rounding. A preplanned design achieves error $\eta$ with
$$
O\!\left(\kappa_*^{-2}u^{-3}
   [\log(2+E_0/(u\eta))+\log(1/\rho)]\right)
$$
shots. Any preplanned design, including randomized schedules, requires $\Omega(\kappa_*^{-2}u^{-3}\log(1/\rho))$ shots. Adaptive settings have a lower bound of $\Omega(\kappa_*^{-2}u^{-2}\log(1/\rho))$.

Use a real grid with spacing at most $cu/G$ in each enclosure. Pair candidates at distance at least $d_*/2$. For each such pair the preceding angular interval estimate gives probability at least $cu$ that their ideal doubled phases have circular distance at least $\pi-u/4=2B+3u/4$. Draw $n$ ordinate blocks in advance. Multiplicative Chernoff bounds and a union bound over the candidate pairs give at least $c'un$ separating blocks for each pair with high probability, for $n$ a large fixed multiple of $u^{-1}[\log(2+GS/u)+\log(1/\rho)]$.

At both orders in each block, take $O(\kappa_*^{-2}u^{-2})$ shots per fixed reference. The normalized product has angular sampling error at most $u/16$ with probability at least $0.9$. Compare each candidate pair using only its separating blocks, scoring a point when the observed phase lies within $B+u/8$ of its prediction. For the nearest grid point to the truth, small sampling error gives a point to it and none to its opponent. Independence gives exponentially small probability in the number of separating blocks that this outcome fails to hold on a majority. The union bound makes the nearest point beat every eligible opponent. Any candidate that loses to no eligible opponent is consequently within $d_*/2$ of the nearest point. Adding the mesh error gives $d_*$ at all three settings.

For the lower bounds, use a fixed local perturbation with amplitude $a$ in a fixed admissible interval $[A,2A]$. Its target curvature is more than $2\eta$ from the baseline. At each route pair and ordinate the product phase centers differ by $za$ for a real coefficient $z$ fixed by the setting. Choose identical ordered phases when the two admissible arcs intersect. Otherwise choose the closest arc endpoints, at distance at most $u$. Use midpoint $1/2$ and contrast $\kappa_*\le\kappa_{\max}<1/2$. A separating shot then has relative entropy at most $C\kappa_*^2u^2$, and overlapping arcs have zero relative entropy. For uniform $a$ the separation probability is at most $Cu$ for every fixed $z$. The relevant phase window has length $2u$ per period, and if it is reached at all the real image interval has length at least $(\pi-u)/2$.

For any preplanned design, averaging over $a$ and the schedule's independent seed gives a fixed amplitude with expected separating-shot count at most $Cu$ times the budget. Its $N$-shot relative entropy is at most $CN\kappa_*^2u^3$. For adaptive settings the per-shot bound gives the total bound $CN\kappa_*^2u^2$. An estimate with the stated confidence under both clocks provides a test requiring relative entropy $\Omega(\log(1/\rho))$. These inequalities give the two lower bounds.

### Which setting best separates two known clocks? {#ou-forward-clock-optimal-two-clock-phase-test}

`ARGUED`. Let the candidate clocks give real differences $D_0(R),D_1(R)$ at route pair $R$. Define the largest available margin by
$$
A=\sup_{R,\gamma}
  \left(\operatorname{dist}_{\mathbb R/2\pi\mathbb Z}
    (2\gamma(D_0(R)-D_1(R)),0)-2B\right)_+ .
$$
If $A=0$, the clocks can give identical observation laws. If $A>0$, the optimal fixed count for error probability at most $\rho$ on each clock is $\Theta(\kappa_*^{-2}A^{-2}\log(1/\rho))$. One route pair and one ordinate suffice for the upper bound. The lower bound allows adaptive randomized settings.

The gap between the product-phase arcs is the positive part of their center distance minus $2B$. Choose a setting with gap at least $A/2$. Use both orders and three fixed references to estimate the product phase to angular error $A/8$. Hoeffding's inequality gives the stated shot order. On success the estimate is at most $A/8$ from the true arc and at least $3A/8$ from the other. Choose the closer arc.

For the lower bound, choose the closest products at each setting, use those phases in the positive order, and set both negative-order phases to zero. These choices respect the allowed bias distances. In the calibrated offset and contrast submodel with contrast $\kappa_*$, the per-shot relative entropy is at most $C\kappa_*^2 A^2$. The chain rule and the binary testing bound give the matching rate. If $A=0$, the overlapping arcs allow identical phases at every setting.

For a known nonzero real gap $d$, suppose $\pi/(2|d|)$ is in the counting range and the cap covers the interval of width $H$ immediately above it. An ordinate in that interval gives center distance at least $\pi-2H|d|$. If $2H|d|$ is a small fixed fraction of $\pi-2B$, this one setting attains $A\asymp\pi-2B$.

### Can the route scale give two known clocks the largest possible phase gap? {#ou-forward-clock-tuned-route-scale}

`ARGUED`. Let two known clocks have target curvature difference of norm $E>0$, with Hölder seminorm at most $L$ for each clock's curvature. Take $R$ to be the smaller of a fixed permitted radius and $a(E/L)^{1/\alpha}$ for a sufficiently small fixed $a$. If $\Gamma\ge C/(ER^2)$ and is in the counting range, continuous route control attains the full phase margin $\pi-2B$ for every $B<\pi/2$.

At scale $R$ the three comparison differences form $A(R)z+e$, where $\|z\|=E$, $\|A(R)^{-1}\|\le CR^{-2}$ and $\|e\|\le CLR^{2+\alpha}$. Small $a$ bounds the remainder by half the leading signal. Some comparison therefore has magnitude at least $cER^2$. Follow that comparison family as its radius shrinks to zero. The legs and their integrals vary continuously, and the difference tends to zero. Choose a registered $\gamma\in[\Gamma/2,\Gamma]$. The intermediate value theorem gives a scale whose absolute real gap is exactly $\pi/(2\gamma)$. The centers of the doubled-phase arcs are antipodal, giving the largest possible gap. When $R\asymp(E/L)^{1/\alpha}$, the sufficient cap has order $L^{2/\alpha}E^{-1-2/\alpha}$. A local perturbation can keep every real gap below $C E^{1+2/\alpha}L^{-2/\alpha}$. For $B$ bounded below by a positive constant, this makes the same cap order necessary in the worst known pair.

For a registered grid of radii, choose $\gamma$ of order $(ER^2)^{-1}$. The comparison loop is a finite set of legs parametrized smoothly by radius. At radius $r$, traversal speed is $O(r)$ and the scale derivative is bounded. The strip swept from $r$ to $r'$ has area at most $CR|r-r'|$. On the strip the curvature difference has norm at most $CE$. Stokes' theorem therefore bounds the change of the real gap by $CER|r-r'|$. With grid spacing at most $cR(\pi-2B)$, the nearest available radius retains at least half the ideal margin.

For a single-ordinate scalar prototype with $2\gamma D(r)=(16\pi/9)(r/R)^2$, the antipodal radius is $3R/4$. With $4k+2$ equal subintervals of $[0,R]$, this radius is halfway between two nodes. Every node misses the antipodal phase by at least $(2\pi/3)h/R$, where $h$ is the mesh spacing. The best arc margin in this prototype is at most $\max\{0,\pi-2B-(2\pi/3)h/R\}$.

### How should the scale be chosen when only point curvatures are specified? {#ou-forward-clock-point-certified-test}

`ARGUED`. Two hypotheses specify target curvatures $k_0,k_1$ separated by $E>0$. Each hypothesis allows curvature fields of Hölder seminorm at most $L$. Write $u=\pi-2B\in(0,1/4]$. When the collar permits the local scale, a sufficient ordinate cap for a uniform single-setting test is $C L^{2/\alpha}E^{-1-2/\alpha}u^{-2/\alpha}$, together with the fixed counting threshold. At that setting, $O(\kappa_*^{-2}u^{-2}\log(1/\rho))$ shots give error probability at most $\rho$. The cap exponents are necessary in the worst case for one preselected meridian square and one ordinate.

Take $R$ to be the smaller of the permitted radius and $a(uE/L)^{1/\alpha}$ for small fixed $a$. Let $Q$ be the larger of the counting threshold and $c_1/(ER^2)$, and require $\Gamma\ge2Q$. Select $\gamma\in[Q,2Q]$. At $r_0=(c_1/(\gamma E))^{1/2}\le R$, the inverse bound gives a comparison with ideal absolute gap at least $cEr_0^2$. With $c_1$ large enough, continuously shrinking its radius gives an ideal gap of $\pi/(2\gamma)$. For either hypothesis, the actual doubled phase differs from its ideal center by at most $C\gamma Lr_0^{2+\alpha}\le u/8$. The arcs of radius $B+u/8$ about the antipodal centers retain a gap of at least $3u/4$. Estimate the normalized product using three fixed references in both orders and choose the nearer arc.

For the single-square lower bound, use local backgrounds whose constant meridian curvatures differ by $E$, giving real gap $cEr^2$. Place a form perturbation at the midpoint of one square edge, with support missing the target and the other edges. Amplitude $c'Lr^{1+\alpha}$ preserves the point curvature and makes an interval $[-c''Lr^{2+\alpha},c''Lr^{2+\alpha}]$ of changes to the comparison attainable. If $\gamma Lr^{2+\alpha}$ is a sufficiently large multiple of $u$, both feasible phase arcs reach radius $\pi/2$ and intersect. Otherwise
$$
\gamma Er^2 \le C E\Gamma^{\alpha/(2+\alpha)}(u/L)^{2/(2+\alpha)} .
$$
When $\Gamma$ is below a sufficiently small fixed multiple of the stated cap order, the ideal phase centers are close enough that the original arcs of radius $B$ intersect. In both cases there are admissible clocks and biases with identical binary probabilities at every reference of the single preselected setting.

### How many comparison radii suffice at one fixed ordinate? {#ou-forward-clock-point-certified-scale-library}

`ARGUED`. For target-centered meridian squares, let two hypotheses differ by $E$ in point curvature and let the constant-curvature comparison gap be $c_0Er^2$. Fix a positive ordinate $\gamma$ and set $2\gamma c_0ER^2=\pi$. Suppose $4R$ fits in the regular collar and $\lambda=LR^\alpha/E$ is sufficiently small. Put $u=\pi-2B\in(0,1/4]$. A fixed list of $O(1+\lambda/u)$ radii in $[R/2,2R]$ suffices to distinguish the full prior classes. In the worst case a deterministic list that distinguishes them needs the same order of size.

For every pair from opposite hypotheses, the actual doubled phase gap on the real lift is $\pi(r/R)^2+O(\lambda)$. It crosses $\pi$ between $R(1-C\lambda)$ and $R(1+C\lambda)$. The square annulus between radii $r,r'$ has area at most $CR|r-r'|$, and the curvature gap there is at most $CE$. The doubled phase is therefore Lipschitz in radius with constant at most $C/R$. A grid of spacing $cuR$ in the crossing interval gives each opposite pair a radius whose feasible phase arcs are separated by at least $3u/4$. Estimate the two-order product at every grid radius with simultaneous angle error at most $u/8$, and choose the closer feasible set of reading vectors in maximum circular distance. For $0<\rho\le1/4$ the shot count is at most
$$
O\!\left(\kappa_*^{-2}u^{-2}(1+\lambda/u)
          [\log(2+\lambda/u)+\log(1/\rho)]\right).
$$

For the lower bound, put a curvature bump in the inner square away from the target, with flux $cLR^{2+\alpha}$. Take a meridian primitive, extend it to the full chart and place its outer cutoff beyond all tested squares. Its curvature seminorm uses a small fraction of $L$, and its curvature vanishes near the target. Multiplying by $p\in[-1,1]$ translates the doubled gap by the same $c'\lambda p$ at every tested radius. For uniform $p$, the arcs at any fixed radius are disjoint on at most a $C\min(1,u/\lambda)$ fraction of the parameters. A list below the claimed size admits a common parameter with overlap at every radius and therefore identical observation laws.

Averaging over preselected randomized settings also yields a fixed $p$ with at most a $C\min(1,u/\lambda)$ expected fraction of separating shots. Those shots contribute at most $C\kappa_*^2u^2$ relative entropy each. The others contribute zero. Testing the two clocks needs total relative entropy $\Omega(\log(1/\rho))$. Thus any preplanned schedule needs $\Omega(\kappa_*^{-2}u^{-2}(1+\lambda/u)\log(1/\rho))$ shots, including schedules that repeat a radius.

### Can the observed phase sign guide the next radius? {#ou-forward-clock-point-certified-adaptive-radius}

`ARGUED`. With the same fixed ordinate and meridian squares, the optimal adaptive shot budget is $\Theta(\kappa_*^{-2}u^{-2}\log(1/\rho))$ for $0<\rho\le1/4$. Each run uses $O(1+\log(1+\lambda/u))$ radii. The phase accuracy in the early rounds depends on the width of the current radius interval.

Write $\Theta_j(r)$ for the real doubled phase of an admissible clock in hypothesis $j$. For every opposite pair, the slope of $\Phi(r)=\Theta_1(r)-\Theta_0(r)$ lies between $c/R$ and $C/R$ on $[R/2,2R]$. The curvature gap on each added square annulus is bounded between positive multiples of $E$. Every pair reaches the antipodal phase in the same initial interval $[R(1-C_1\lambda),R(1+C_1\lambda)]$.

At the midpoint $r$ of an interval of width $W$, estimate the product phase to angular error $e=aW/R$ for small fixed $a$. Let $w$ be its principal value relative to the ideal phase of hypothesis zero. For any compatible opposite pair, the relative centers are near $0$ and $\pi$, and a shared report must lie near $\pi/2$ or $-\pi/2$. If $w>0$, the two distances on the positive lift sum to $\Phi(r)$, giving $\Phi(r)\le2(B+e)\le\pi+2e$. If $w<0$, they sum to $2\pi-\Phi(r)$ on the other lift, giving $\Phi(r)\ge\pi-2e$. The lower slope bound therefore lets the positive branch keep $[r-W/4,r_{\rm right}]$ and the negative branch keep $[r_{\rm left},r+W/4]$. Each has width $3W/4$ and retains the crossing of every compatible opposite pair.

When the width reaches $cuR$, measure the final midpoint with angular accuracy $u/32$. The center distance for any still-compatible opposite pair is at least $\pi-u/4$, leaving its expanded arcs disjoint. Run the sign choices first and compare the closures of the feasible reading sets at the end. Approximating a closure witness by feasible readings and doubling the angular tolerances preserves the strict interval and separation bounds.

For $J$ phase estimates give step $i$ failure probability $\rho\,2^{-(J-i+1)}$. Its shot cost is $O(\kappa_*^{-2}e_i^{-2}\log(2^{J-i+1}/\rho))$. The geometric decrease in interval widths makes the sum $O(\kappa_*^{-2}u^{-2}\log(1/\rho))$. For the lower bound, choose the closest feasible ordered phases of two opposite clocks at each setting. Their gap is at most $u$. At contrast $\kappa_*$ each conditional shot has relative entropy at most $C\kappa_*^2u^2$. A test with both errors at most $\rho$ requires total relative entropy $\Omega(\log(1/\rho))$.

### How many radii are needed when each round measures a batch? {#ou-forward-clock-point-certified-batched-radius}

`ARGUED`. Keep the ordinate fixed and choose the new radii for each round before seeing any reports from that round. Write $K=2+\lambda/u$. With at most $s\ge1$ rounds and error probability at most $1/4$ under each hypothesis, the minimum number of distinct radii is $\Theta(s(K^{1/s}-1))$, with constants uniform in $s$. One round needs $\Theta(K)$ radii. With enough feedback rounds, $\Theta(\log K)$ suffice.

For the upper bound, start in the interval of width $O(\lambda R)$ containing all antipodal crossings. At current width $W$, take $m$ equally spaced interior radii at spacing $d=W/(m+1)$. Estimate each phase to angular error $ad/R$ for sufficiently small $a$. By the sign criterion above, every opposite pair compatible with the reports crosses at or to the right of each positive radius shifted left by $d/4$, and at or to the left of each negative radius shifted right by $d/4$. The original endpoints give additional bounds. The rightmost positive and leftmost negative positions differ by at most one grid spacing in that order. The remaining interval has width at most $3d/2$. An empty interval already separates the feasible reports.

Use $s'=\min(s,\lceil\log_2K\rceil)$ rounds with $m=\lceil A K^{1/s'}\rceil$ radii per round for a sufficiently large constant $A$. The final grid comes within $cuR$ of every remaining crossing. Measure the final phases to error $u/32$ and compare the closures of the feasible reading sets as above. The upper phase slope bound gives disjoint expanded phase arcs at that grid point. Estimate each phase from finitely many binary observations with failure probability at most $1/(4s'm)$. A reused radius can be measured on first use at the smallest tolerance required on any possible later round. If the interval collapses to a point, measure there. The total budget satisfies $s'm=O(s(K^{1/s}-1))$.

For the lower bound use the curvature perturbation inside the inner square. The relative doubled phase is $d_0(r)+\delta p$, with $d_0(r)=\pi(r/R)^2$, $\delta=c\lambda$ and $p$ uniform on $[-1,1]$. Where the base phase is within $\pi/2$ of an odd multiple of $\pi$, use the real lift $d$ near $\pi$. Under the null report $+B$ when $d\le\pi$ and $-B$ when $d>\pi$. The other hypothesis can give the same report whenever $\lvert d-\pi\rvert\ge u$. At the remaining radii, both hypotheses can report half the principal base phase because its distance from either arc center is at most $\pi/4+\delta<B$. Thus each null report has at most one transition in $p$, and the reports can differ only on a parameter interval of probability at most $u/\delta$.

Fix the algorithm's random seed and the independent randomness used to simulate binary shots from exact phase reports. A batch of $m$ radii at a node of the decision tree has at most $m+1$ successors and adds at most $m$ parameter intervals on which the two records can diverge. Induction over the rounds bounds the total number of these intervals by $\max_{\sum_i m_i\le J}\prod_{i=1}^s(m_i+1)-1$ for a worst-case budget $J$. The arithmetic–geometric mean inequality bounds this number by $(1+J/s)^s-1$. Error at most $1/4$ under both hypotheses requires the coupled records to diverge with probability at least $1/2$. Combining the bounds gives $J\ge s((1+\delta/(2u))^{1/s}-1)$. At least one query is necessary, which gives the required bound for bounded $\lambda/u$.

### How many binary observations does a fixed schedule need? {#ou-forward-clock-point-certified-optimal-fixed-shots}

`ARGUED` In the same fixed-ordinate meridian-square model, the optimal preplanned shot count for error at most $\rho\le1/4$ under each hypothesis is $\Theta(\kappa_*^{-2}u^{-2}(1+\lambda/u)\log(1/\rho))$. The design uses $O(1+\lambda/u)$ distinct radii.

Let $W_0$ be the initial crossing interval width, put $W_i=(3/4)^iW_0$, and let $t$ be the first index with $W_t\le cuR$. Before collecting data, lay out a grid of spacing at most $W_i/8$ on the original interval for every layer. Collect independent binary observations at every grid point, using separate data for repeated radii at different layers. Set the angular tolerances to $aW_i/R$ for $i<t$ and $u/32$ in layer $t$. Give each estimate failure probability at most $q_i=\rho\,2^{-(t-i+1)}$. If the initial interval already fits within $cuR$, only one phase estimate is needed.

After collecting the data, read one block per layer at a grid point near the midpoint of the current interval. The grid displacement is at most $W_i/16$, and the sign criterion permits a crossing displacement of at most $W_i/8$. Keep the rightmost $3W_i/4$ for a positive sign and the leftmost $3W_i/4$ for a negative sign. The final block is within $9W_t/16$ of every still-compatible opposite pair's crossing. For small $c$ their expanded phase arcs are disjoint there. Compare the closures of the feasible reading sets. The choice of block depends only on earlier layers, so the failure probability of the selected estimate is at most $q_i$ in each layer and at most $\rho$ in total.

When $t>0$, $W_t$ is comparable to $uR$. At $j$ layers before the end, there are at most $C(1+\lambda/u)(3/4)^j$ grid points and each point's inverse squared tolerance is at most $Cu^{-2}(3/4)^{2j}$. Counting shots at every grid point gives geometric weights $(3/4)^{3j}$ times confidence factors $\log(1/\rho)+O(j+1)$. Summing yields the upper bound, and the inner-square perturbation gives the matching lower bound.

### How many feedback rounds attain the adaptive shot order? {#ou-forward-clock-point-certified-batched-shots}

`ARGUED` Write $K=2+\lambda/u$. With at most $s\ge1$ acquisition rounds, the following number of binary shots suffices for both error probabilities to be at most $\rho\le1/4$, with a constant uniform in $s$.

$$
O\!\left(\kappa_*^{-2}u^{-2}K^{2/(3^s-1)}\log(1/\rho)\right).
$$

Thus $O(1+\log\log K)$ rounds attain the fully adaptive shot order. For intermediate round counts the formula gives an achievable budget.

One acquisition round can shrink a crossing bracket of width $W$ to a prescribed width $w<W$. Prearrange the geometric grids from the preceding section before the round starts. Set each layer's phase accuracy by its current virtual width, and stop the virtual refinement at the first width at most $w$. The finest grid uses $O(W/w)$ data blocks and each needs $O(\kappa_*^{-2}(R/w)^2\log(1/q))$ shots for the desired round confidence. Give earlier layers geometrically smaller failure budgets, leaving the total cost at $O(\kappa_*^{-2}R^2Ww^{-3}\log(1/q))$. Enlarge the resulting bracket within the input bracket to width $w$ to fix the next round's budget in advance. For the final round take $w=cuR$, include the terminal phase estimates in the same acquisition, and decide by phase-arc separation.

Divide all widths by $cuR$. Let the initial width be $x_0$ and the terminal width be $1$. A single fixed acquisition suffices if $x_0<e$. Otherwise take the largest $t\le s$ with $N_t=(3^t-1)/2\le\log x_0$. Set $a_i=x_{i-1}/x_i^3=C3^{i-t}$ and work backward from $x_t=1$. The equality $\prod_{i=1}^t a_i^{3^{i-1}}=x_0$ determines $C$ and gives $\log C=\log x_0/N_t+O(1)$. The last width ratio is $C\ge e$. Each earlier ratio is the cube of the next one divided by $3$, so the widths decrease through the rounds. With round failure budgets $q_i=\rho\,2^{-(t-i+1)}$, the geometric sum of shot costs is $O(\kappa_*^{-2}u^{-2}C\log(1/\rho))$. Use $x_0=O(K)$ when $t=s$ and $\log x_0<N_{t+1}\le4N_t$ when $t<s$ to obtain the claimed upper bound.

### Which fixed cap preserves every angular degree with a stable bound? {#ou-forward-clock-stable-cap}

`ARGUED` Use the cap integrals obtained from forward small-circle windings. Set the cap height to $t=\cos\theta$, with either $\theta=\pi/3$ or $\theta=\pi/2^{j+1}$ for $j\ge1$. At these heights each spherical harmonic multiplier is nonzero and has magnitude comparable to $(1+\ell)^{-3/2}$, with constants depending on the chosen angle. The second family admits arbitrarily short winding spans.

For $\ell\ge1$, let $s_2(a)$ be the binary digit sum of a nonnegative integer. Remove the common factor $2^{-\ell}$ and alternating signs from the coefficients of $P_\ell'$. The coefficient at $x^{\ell-2k-1}$ is

$$
C_k=\frac{(2\ell-2k)!}{k!(\ell-k)!(\ell-2k-1)!},\qquad
0\le k\le\left\lfloor\frac{\ell-1}{2}\right\rfloor .
$$

The factorial valuation formula gives

$$
v_2(C_k)=1+s_2(k)+s_2(\ell-2k-1)\ge 1+s_2(\ell-1)=v_2(C_0).
$$

The inequality uses binary carries in $\ell-1=2k+(\ell-2k-1)$. If a valuation above $2$ has $v_2(t)<0$, the highest-degree term has uniquely smallest valuation in $P_\ell'(t)$, so the sum is nonzero. This applies directly to $t=1/2$. For the second family, let $\zeta=e^{i\pi/2^{j+1}}$, so $2t=\zeta^{-1}(1+\zeta^2)$. The extension over $\mathbb Q(\zeta^2)$ has degree two, and the norm of $1+\zeta^2$ in the smaller field is $\Phi_{2^{j+1}}(-1)=2$. Hence the norm of $t$ in $\mathbb Q(\zeta)$ is $2^{2-2^{j+1}}$, whose negative valuation implies a negative valuation at some extension above $2$.

At fixed $\theta$, Darboux asymptotics and $(1-t^2)P_\ell'(t)=\ell(P_{\ell-1}(t)-tP_\ell(t))$ give

$$
\lambda_\ell(t)=
2\pi\sqrt{\frac{2\sin\theta}{\pi}}\ \ell^{-3/2}
\sin\left((\ell+\tfrac12)\theta-\tfrac\pi4\right)+O_\theta(\ell^{-5/2}).
$$

The two phases are $\pi(4\ell-1)/12$ and $\pi(2\ell+1-2^j)/2^{j+2}$. Since both numerators are odd, each fixed angle gives a positive lower bound on the absolute sine. The valuation argument handles the finitely many low degrees. [Darboux asymptotic formula](https://dlmf.nist.gov/18.15#E4_5)

For angular curvature in an $H^s$ ball of radius $R$, $s>0$, suppose all-axis cap data have $L^2$ error at most $\delta$. Inverting the multipliers through degree $N$ bounds the $L^2$ error by a constant times $RN^{-s}+\delta N^{3/2}$. At $N\asymp(R/\delta)^{1/(s+3/2)}$, the worst-case error has order $R^{3/(2s+3)}\delta^{2s/(2s+3)}$ for $0<\delta\le R$. Opposite signs of one unit harmonic at a comparable degree with amplitude of order $RN^{-s}$ can both give zero observed data, yielding the matching lower bound. For $\delta\ge R$, the error has order $R$.

### How many axes suffice to recover bandlimited angular curvature? {#ou-forward-clock-finite-axes}

`ARGUED` Fix a cap height with nonzero multipliers of magnitude $|\lambda_\ell|\asymp(1+\ell)^{-3/2}$. A real mean-zero angular curvature with spherical harmonic degrees at most $L$, where $L\ge1$, has dimension $d=(L+1)^2-1$. Let $t_i,w_i$ be the $L+1$ Gauss–Legendre nodes and weights. At each latitude choose $2L+1$ equally spaced azimuths $\varphi_j$, giving sphere weights $2\pi w_i/(2L+1)$. The azimuth sum in a product of spherical harmonics kills every nonzero difference of their orders because its absolute value is at most $2L$. When the orders agree at $m$, the latitude factor is $(1-t^2)^{|m|}$ times a polynomial of degree at most $2L-2|m|$, so Gauss–Legendre integrates it exactly. Sampling therefore preserves the sphere $L^2$ inner product and norm through degree $L$.

For weighted discrete $L^2$ data error at most $\delta$, project the observations onto the sampled mean-zero bandlimited space and divide by the multipliers. The worst-case $L^2$ error equals $\delta/\min_{1\le\ell\le L}|\lambda_\ell|$, of order $\delta L^{3/2}$. For the lower bound take a unit harmonic in a degree whose multiplier has minimal absolute value, with amplitude $\delta/|\lambda_\ell|$. Both signs can return all-zero observations. For any fixed sampling scheme with positive weights summing to $4\pi$, the spherical harmonic addition formula gives mean eigenvalue $1$ for the sampled Gram matrix on each degree. Some unit direction has sampled norm at most $1$. The same signed pair yields the noise lower bound for every such scheme.

Exact recovery also has a sample-count lower bound. If a deterministic adaptive procedure stops after fewer than $d$ axes on its all-zero transcript, the selected real linear functionals have a nonzero common kernel. A nonzero curvature in that kernel reproduces the queries, replies and stopping decision. At least $d$ readings are necessary. The Gauss–Legendre grid has full column rank, so choosing $d$ independent rows from it attains the exact count. Retaining the full grid supplies the noise bound above.

### How accurately do random axes recover angular curvature without a degree cutoff? {#ou-forward-clock-random-axes}

`ARGUED` Use the stable cap transform $T$ at a fixed height and normalize sphere area to a probability measure. Let the unknown mean-zero angular curvature $k$ have $H^s$ norm at most $R$ for $s>0$. Measure $Tk$ on $N$ independent uniform axes. The complete error vector has empirical root mean square at most $\delta$. Since $T$ gains $3/2$ Sobolev orders, $Tk$ is continuous and the point readings are defined.

Fit the real mean-zero spherical harmonics through degree $L$ by least squares. Their dimension is $d=(L+1)^2-1$. The addition formula gives squared row norm $d$ and expected Gram matrix $I$. Matrix Chernoff gives $\Pr(\lambda_{\min}(G)<1/2)\le d\exp(-N/(8d))$. Return zero on that event. Otherwise fit the cap data and invert the multipliers. On acceptance the least-squares map amplifies empirical error by at most $\sqrt2$ in the sphere $L^2$ norm. The discarded cap-data tail $r=T(I-\Pi_L)k$ satisfies $\mathbb E\|r\|_N^2=\|r\|_2^2\lesssim R^2L^{-2s-3}$, with $\|\cdot\|_N$ the empirical root mean square. Combine the $L^{3/2}$ multiplier amplification with the curvature truncation error. For $N\ge C_s L^2\log(L+1)$ the contribution of returning zero is also bounded by a constant times $RL^{-s}$. The expected $L^2$ error is at most a constant times $RL^{-s}+\delta L^{3/2}$. [Matrix Chernoff bound](https://arxiv.org/abs/1004.4389)

For $0<\delta\le R$, choose $L$ as the smaller of the degree supported by the sample count and the degree at the Sobolev balance. For sufficiently large $N$, the expected error is at most a constant times

$$
R\left(\frac{\log(N+1)}{N}\right)^{s/2}
+R^{3/(2s+3)}\delta^{2s/(2s+3)} .
$$

Even exact adaptive readings have a lower bound of order $RN^{-s/2}$. A deterministic method on the zero transcript imposes at most $N$ real linear conditions. There is an unseen direction in a band through degree $K\asymp\sqrt N$ of dimension $d'\ge2N$. For random methods take the uniform prior on the Euclidean sphere of radius $r\asymp RK^{-s}$ in this band. With the seed and previous readings fixed, the unknown residual is uniform on a sphere in the common kernel. A reading linearly independent of the previous ones removes in expectation one remaining dimension's share of the squared residual. Thus the final radius $\rho$ satisfies $\mathbb E\rho^2\ge r^2(d'-N)/d'$. Since $\rho\le r$, this gives $\mathbb E\rho\ge r/2$. Conditional reflection symmetry bounds every estimator's expected distance below by $\mathbb E\rho$. Averaging over the seed gives the same worst-case lower bound.

For the iid design the empirical noise has the same order of obstruction as continuum data. Use both signs of one harmonic at the Sobolev balance, with true $L^2$ cap-data norm at most $\delta/2$. By Markov's inequality, on at least three quarters of the sample grids the empirical norm is at most $\delta$. Both signed inputs can then yield the same zero measurements with admissible errors. This bounds worst-case expected error below by a constant times $R^{3/(2s+3)}\delta^{2s/(2s+3)}$ for $\delta\le R$, with the bound capped at $R$ for $\delta\ge R$.

### How do noiseless random axes attain the optimal sample rate? {#ou-forward-clock-multilevel}

`ARGUED` Let $g=Tk$ denote exact observations at a stable cap height, with $\|k\|_{H^s}\le R$ for $s>0$. Normalize the sphere measure to probability. For $j\ge0$, put $L_j=2^j$ and let $V_j$ be the mean-zero spherical harmonics through degree $L_j$, with dimension $d_j=(L_j+1)^2-1$ and orthogonal projection $\Pi_j$. Start with $\widehat g_{-1}=0$. At level $j$ draw $m_j=\lceil c_s d_j\rceil$ fresh independent uniform axes. Use a real orthonormal basis of $V_j$ to estimate the coefficients of the residual $r_j=g-\widehat g_{j-1}$ empirically. Add the resulting function to the previous approximation to obtain $\widehat g_j$.

Write $X_{ji}$ for the axes at level $j$, and $Y_\nu$ for that level's basis functions. The update is

$$
\widehat g_j(y)=\widehat g_{j-1}(y)+\frac{1}{m_j}\sum_{i=1}^{m_j}r_j(X_{ji})\sum_{\nu=1}^{d_j}Y_\nu(X_{ji})Y_\nu(y).
$$

Conditionally on the earlier levels, the empirical coefficient vector has mean $\Pi_jr_j$. The spherical harmonic addition formula gives a squared feature norm $d_j$ at every point. The total variance of the empirical coefficients is

$$
\frac{d_j\|r_j\|_2^2-\|\Pi_jr_j\|_2^2}{m_j}.
$$

The in-band estimation error and the omitted tail are orthogonal. Writing $a_j=\mathbb E\|g-\widehat g_j\|_2^2$, we obtain

$$
a_j\le\|(I-\Pi_j)g\|_2^2+\frac{d_j}{m_j}a_{j-1}
\lesssim R^2 L_j^{-2s-3}+\frac{d_j}{m_j}a_{j-1}.
$$

Choose $c_s\ge 2^{2s+4}$. Multiplying each level's error by $L_j^{2s+3}$ makes the coefficient of the previous level at most $1/2$, so $a_J\lesssim_s R^2 L_J^{-2s-3}$. The initial bound $a_{-1}\lesssim R^2$ suffices.

Divide the coefficients of $\widehat g_J$ by the cap multipliers to estimate curvature. This amplifies the squared in-band error by at most a constant times $L_J^3$. The squared curvature tail is $O(R^2L_J^{-2s})$. Use the largest level affordable with budget $N$. Its cumulative count is comparable to $L_J^2$, and successive cumulative budgets have a bounded ratio. Thus the root-mean-square $L^2$ curvature error is $O_s(RN^{-s/2})$. Returning zero below the first-level budget fits the same bound after changing the constant. This noiseless random-axis rate matches the lower bound for arbitrary exact adaptive axes.

## How much angular curvature do the native-gate Hopf axes measure? {#ou-forward-clock-native-cap-axes}

`MODEL / ARGUED` Start at $q=1$ and use the 64 native bilateral letters $q\mapsto u q\bar v$ to select cap axes $n=qi\bar q$. Each factor $u$ or $v$ is one of the eight trigram units $(1\pm i\pm j\pm k)/2$. Every native word stays among the 24 Hurwitz units, so the only oriented axes are $\pm i,\pm j,\pm k$. For literal one-step addresses, examples in that order are $(+++,+++),(+++,+--),(++-,+--),(++-,+++),(+++,++-),(+++,+-+)$. With the strict clock guard $0<\langle q,q'\rangle<1$, the first step gives only $\pm j,\pm k$. Starting at $1$, take $(+++,++-)$ and then either $(++-,+--)$ or $(++-,-+-)$ to reach the $+i$ or $-i$ Hopf axis. Each traversed leg has overlap $1/2$. The spinor identification $q\sim-q$ preserves all six oriented axes.

At a stable cap height the nonzero harmonic multipliers preserve the sampling rank. For mean-zero real angular curvature through degree $L$, the rank on the six axes is $0,3,5,5,6$ for $L=0,1,2,3,\ge4$. The three linear coordinates fill the odd readings. Trace-free diagonal quadratics contribute two even readings, and mixed quadratic terms vanish on the axes. Cubics remain in the odd space. The harmonic quartic $x^4+y^4+z^4-(3/5)(x^2+y^2+z^2)^2$ is $2/5$ on all six axes, filling the last even dimension. If the instrument averages the two readings on each antipodal pair, the ranks become $0,0,2,2,3$.

At the level of normalized gate actions, the existing extra rational letter with dense closure can approximate any finite axis grid. Let the ideal Gauss–Legendre grid have total weight $4\pi$. Suppose each implemented axis is within angular distance $\epsilon$ of its target. The addition formula and Laplace eigenvalues give

$$
\|\nabla g\|_\infty\le
\sqrt{\frac{L(L+1)^2(L+2)}{8\pi}}\|g\|_2
$$

for bandlimited cap data $g$ through degree $L$. Integrating along the short angular arcs bounds the perturbation of the weighted sampling operator by $\epsilon\sqrt{L(L+1)^2(L+2)/2}$. If this is at most $1/2$, the singular values of the actual sample map remain in $[1/2,3/2]$. Weighted least squares on the known realized axes, followed by inversion of the stable multipliers, then retain curvature error $O(\delta L^{3/2})$ for weighted data noise of norm at most $\delta$. The density of the normalized gate actions supplies finite words at these angular tolerances. [Density from a rational gate](appendix-a-arc-body-transport.md#ou-body-single-dense-bilateral-gate)

### Changing the known starting spinor {#ou-forward-clock-rotated-native-axes}

Allow a known unit starting spinor $q$. The existing single-sided constructions generate all Hurwitz pairs from the native letters. Let $R$ denote conjugation by $q$ and $G$ the order-12 tetrahedral rotation group. The Hopf axes are $\{g(\pm R e_a):g\in G,\ 1\le a\le3\}$. For almost every $R$ there are 72 oriented axes. The generic ranks for mean-zero angular curvature of maximum permitted degree $1$ through $9$ are $3,8,15,24,35,48,60,69,72$, and remain 72 thereafter. This uses the full native word actions.

The antipodally odd and even readings each carry three regular representations of $G$. For the real irreducibles of dimensions $1,2,3$, the sampling multiplicities are $(3,3,9)$. Summing $\chi_\ell(\vartheta)=1+2\sum_{m=1}^\ell\cos(m\vartheta)$, odd harmonics through degree $7$ have character $(36,-4,0)$ on the identity, half-turns and one-third-turns, giving multiplicities $(2,2,10)$. The odd rank is at most $33$. The even space through degree $7$ has dimension $27$, and the even sample space caps the degree-$8$ rank at $36$. The resulting total upper bounds are $60,69$ in degrees $7,8$. The row and column counts give the other upper bounds.

At $q=(1,2,3,4)/\sqrt{30}$ the 72 axes have rational coordinates. Homogeneous harmonic polynomials of degree $\ell$ are determined by their value and normal derivative at $z=0$. For each $\epsilon$, take all monomials $F(x,y)$ of degree $\ell-\epsilon$. The recursion $\partial_z^2=-\partial_x^2-\partial_y^2$ gives the columns

$$
H_{\ell,\epsilon,F}(x,y,z)=
\sum_{k\ge0}\frac{(-1)^k z^{2k+\epsilon}}{(2k+\epsilon)!}
(\partial_x^2+\partial_y^2)^k F(x,y),
\qquad \epsilon\in\{0,1\}.
$$

All denominators are units modulo the prime $1\,000\,003$. The modular ranks give the matching real lower bounds at this anchor. A selected nonzero minor is polynomial in the entries of $R$ and remains nonzero away from its proper zero set. The finitely many collision tests are also polynomial. Thus the bounds are attained on an open dense set of full measure.

### Does the acute clock guard change the native endpoints? {#ou-forward-clock-native-guard-orbit}

Let $q$ be the unit starting spinor and set $R=\operatorname{Ad}_q$. Write $H$ for the 24 Hurwitz units and $Q_8$ for the eight coordinate units. Label a state $Aq\bar B$ by $(A,B)$. To multiply the labels on the right by trigram factors $(s,t)$, apply the native factors $(As\bar A,Bt\bar B)$. Hurwitz conjugation preserves the trigram set. For the sign triples $a,b\in\{\pm1\}^3$ of $s,t$, the overlap of consecutive states is always $(1+a^{\mathsf T}Rb)/4$, independent of the current labels. Negating both sign triples inverts both factors and preserves the overlap. The reachable labels are therefore the subgroup generated by factor pairs satisfying the strict guard.

If $R$ maps two distinct cube body-diagonal lines to body-diagonal lines, orient their representatives to have dot product $1$. The proper signed-permutation group acts freely and transitively on the 24 ordered cube-corner pairs with dot product $1$. A proper rotation is determined by the images of two noncollinear vectors, so $R$ belongs to that group.

For a rotation outside the signed-permutation group, at most one antipodal pair of left triples aligns perfectly with right triples. Discard that pair on the left and keep all eight right candidates. For a remaining $a$, let $w=R^{\mathsf T}a$. A dot product of $3$ is excluded by nonalignment, and each antipodal pair contributes at least one legal $b$. If there are exactly four legal candidates, every $|w\cdot b|$ is at least $1$. Write the sorted absolute coordinate magnitudes of $w$ as $U,V,W$. Then $|U-V-W|\ge1$. Nonalignment gives $W<1$, so $U\ge1+V+W$. Since $U^2+V^2+W^2=3$, we have $U\ge(1+\sqrt5)/2$. The four legal signs form the coordinate half-cube with the same sign as the dominant coordinate.

Two distinct nonantipodal remaining triples share a legal candidate. Disjoint sets would each have size four and be opposite half-cubes along the same coordinate. The dot product of their two vectors $w$ would be at most $-\sqrt5$, while the sign triples have dot product $\pm1$. Taking quotients through a common partner produces pure left factors. Among the at least six remaining triples there are pairs differing in one sign and pairs differing in two. Their quotients give a real-part-$1/2$ Hurwitz unit and a pure imaginary coordinate unit, respectively. Conjugation by the trigram unit cycles the coordinate axes, so these two quotients generate $H$. The same reasoning on the right gives every label in $H\times H$.

For a proper signed permutation $R$, the guard requires $a$ and $Rb$ to differ in exactly one sign. Write $[A]$ for the class in $H/Q_8\cong\mathbb Z_3$, and let $\eta\in\{1,-1\}$ describe the change in the sign product under $R$. Legal labels satisfy $[A]+\eta[B]=0$. Pairs of triples differing in two signs have a common partner, and their quotients generate $Q_8$ on each side. One legal pair generates the remaining order-three quotient. This gives the full reachable label subgroup of size 192. The physical endpoint is $A\operatorname{Ad}_q(B)^{-1}q$, with prefactor class $[A]-\eta[B]=-2\eta[B]$, ranging over all three classes. The available $Q_8$ then gives every endpoint in $Hq$. Thus the strict acute guard preserves the full native endpoint set for every starting spinor.

### How many guarded steps suffice to reach an endpoint? {#ou-forward-clock-native-guard-depth}

For $R$ outside the proper signed-permutation group, at most two aligned trigrams are discarded on each side. Any two distinct, nonantipodal remaining trigrams share a legal partner. For each coordinate imaginary unit $e\in\{i,j,k\}$, take the four trigrams $s$ with positive $e$ coefficient. Each $-es$ is a trigram with negative $e$ coefficient. These four pairs $(s,-es)$ are disjoint, so at least one pair survives the deletions. The quotient $s(-es)^{-1}=e$ through a common partner gives a pure single-sided coordinate factor in two steps. Reversing the path gives $-e$.

For each trigram $r$, exactly three trigrams $t$ have sign-triple dot product $-1$ with it. Each $rt$ is again a trigram. Since $r^2=r-1$, the real part of $r^2t$ is zero whenever both $t$ and $rt$ have real part $1/2$. The three pairs $(rt,t)$ are therefore disjoint, and at least one survives the deletions. Quotients through common partners give every real-part-$1/2$ factor in two steps on either side. The real-part-$-1/2$ Hurwitz units are squares of trigrams, and $-1$ is a square of a coordinate imaginary unit. Each single-sided factor therefore takes at most four guarded steps, and each bilateral label takes at most eight.

Now let $R$ be a proper signed permutation. At every endpoint $p\in Hq$, the relative output $p'\bar p$ is a Hurwitz unit. The strict acute guard requires its real part to be $1/2$. For each trigram $r$, choose $v$ with $rv$ also a trigram. Conjugation by $p$ preserves the trigram set, so the native pair $(rv,\operatorname{Ad}_p^{-1}(v))$ sends $p$ to $rp$ in one guarded step. The shortest endpoint paths can therefore be read from products of trigrams. Products of at most two trigrams attain every Hurwitz unit except $-1$. The identity $-r^{-1}$ has negative real part, so no pair of trigrams can multiply to $-1$, and $r^3=-1$ gives it in three steps. The signed endpoint diameter is three. For spinor rays and oriented Hopf axes, two steps suffice.

For the labels at a proper signed-permutation rotation, conjugating the right factor reduces the legal generators to $R=I$. Breadth-first enumeration with the 24 ordered factor pairs whose sign triples differ in one place gives layer counts $1,24,138,29$ at distances $0,1,2,3$ among the 192 labels. The label diameter is therefore three.

[Return to tangent-plane clocks from two right triangles.](appendix-a-two-shape-tangent-clocks.md#ou-two-shape-meridian-clock)
