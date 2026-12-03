# G.8.1 Equal-Cost Native Readouts of the S Arc and Semicircle

The [two length scales of the native fiber clock](appendix-a-hopf-fiber-clocks.md#ou-fiber-clock-circuits) specify the horizontal and vertical coefficients of the Berger metric used below.

## A common-clock interval with finite fiber slew {#s-arc-clock-finite-slew}

**MODEL falsifiable claim.** Fix the zero-$\pi$ S arc of §38.18.2 at the $R=1$ calibration. Parameterize both paths by common planar arclength $s\in[0,L]$ with $L=\pi$. The outer path has $|z|=1$, the inner path has $|z|=|\cos s|$, both use the same planar speed $v$, the S path stays horizontal, and the outer path adds right phase $\chi$ relative to its horizontal lift and uses $x(s)=-bv\,\chi'(s)\ge0$ to supply net fiber phase $-\pi/2$. Put $\beta=av\in(0,1)$, $A=\sqrt{1-\beta^2/4}$, $\mu=\beta(b/a)/2$, and
$$
m=\frac1L\int_0^L\sqrt{1-\frac{\beta^2}{(1+\cos^2s)^2}}\,ds .
$$
Require $x$ to vanish at both endpoints and take values in $[0,U]$ with $U<A$. Nonnegativity makes the compensating phase monotone. The speed profile $x$ is $\lambda$-Lipschitz. In the range
$$
0<\mu<\frac{\lambda L}{4},\qquad
p_-:=\sqrt{\lambda L\mu}\le U,\qquad
p_+:=\frac{\lambda L-\sqrt{(\lambda L)^2-4\lambda L\mu}}2\le U,
$$
let $f(x)=\sqrt{A^2-x^2}$ and
$$
F(x)=\frac12\left(xf(x)+A^2\arcsin\frac{x}{A}\right).
$$
Then the dimensionless terminal clock ratio $\tau(T)/T=L^{-1}\int_0^L f(x(s))\,ds$ of all admissible outer paths fills exactly the closed interval $[m_-,m_+]$, where
$$
m_+=\frac{2F(p_+)/\lambda+(L-2p_+/\lambda)f(p_+)}L,\qquad
m_- =\frac{2F(p_-)/\lambda+(L-2p_-/\lambda)A}L .
$$
The two paths can therefore have the same terminal clock reading exactly when $m\in[m_-,m_+]$. If the speed cap $U$ and mean $\mu$ are retained but the slope and endpoint constraints are removed, measurable profiles fill $[A+(\mu/U)(f(U)-A),f(\mu)]$. The chord of $f$ between $0$ and $U$ gives the lower bound, attained by spending a fraction $\mu/U$ at $U$ and the rest at zero. The constant profile attains the upper bound by concavity. Interpolating these two profiles preserves their mean and attains every value in between.

**Proof.** Write $\int_0^Lx=L\mu$. Under the endpoint and slope constraints, the flattest admissible profile is
$x_+(s)=\min(p_+,\lambda s,\lambda(L-s))$, whose area is $p_+L-p_+^2/\lambda=L\mu$. The most concentrated admissible profile is
$x_-(s)=\max(0,p_--\lambda|s-L/2|)$, whose area is $p_-^2/\lambda=L\mu$. Strict concavity of $f$ and layer-cake rearrangement, or successive two-level exchanges, place every admissible profile between these two profiles in convex order. Hence $x_-$ gives the lower integral bound and $x_+$ the upper bound. Direct integration gives $\int f=F/\lambda$ on each ramp and yields the displayed formulas. Convex combinations of the two profiles preserve the endpoints, mean, range, and Lipschitz bound. Their integrals vary continuously, so every intermediate value is attained. The action class here is the fixed monotone $U(1)_i$ compensation class. Allowing reverse fiber motion or changing endpoint speeds requires a new interval calculation.

**Independent replay.** Take $\beta=3/5$ and $b/a=1$, hence $\mu=3/10$, and choose $U=3/4$, $\lambda=1/2$. With $z=\tan(s/2)$ the integrand for $m$ becomes a decreasing rationally weighted integral on $[0,1]$. Four thousand ninety-six equal rational rectangles with outward-rounded square roots give
$$
0.897787532716<m<0.898099287069 .
$$
Here $A=0.953939201417$, $p_+=0.403807575162$, and $p_-=0.686468424648$, while the formula gives
$$
[m_-,m_+]=[0.874977035601,0.895297569688].
$$
Thus finite slew with zero endpoint fiber speed cannot match the clocks. With the same cap $U=3/4$ and measurable compensation, the baseline endpoints are approximately $0.808160043301$ and $0.905538513814$. The bound on $m$ lies strictly inside this interval. The half-sum of the two extremal speed profiles has exact mean $3/10$. Sampling its clock integrand at $s_k=(k+1/2)L/65536$, $0\le k<65536$, gives a midpoint average of approximately $0.887926308955$. RH enters only through the frozen Chapter 3 declaration D5/S3/Zeros/GRH.riemannHypothesis, which supplies $\rho=1/2+i\gamma$ and therefore $|(\rho-1)/\rho|=1$. It retains the Cayley radius and discards height, multiplicity, and spectral weights. No prime count, smoothing, or zero-side error term is used.

### Phase adjustment on both routes with stationary fiber endpoints {#s-arc-clock-rest-cap}

`MODEL` Both the outer arc and the S-arc can use continuous fiber speeds. Require both routes to start at a common signed spinor and end at a common signed spinor, with their travelling clocks agreeing at every instant. Choose the shortest signed relative phase adjustment. If both fiber speeds vanish at departure and arrival, what is the infimum of their shared speed caps? Keep the common planar arclength $s\in[0,\pi]$ and time $t=s/v$. The outer arc is $z_O=-e^{-is}$, and the two halves of the S-arc are $z_S=-(1+e^{-2is})/2$ and $(1+e^{2is})/2$, joined at $s=\pi/2$. The chosen unit chart comes from the radius calibration $R=|(\rho-1)/\rho|$. Since $R^2-1=(1-2\operatorname{Re}\rho)/|\rho|^2$, [classical RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) gives $R=1$.

`ARGUED` For horizontal lifts from the same signed spinor, the horizontal squared speeds divided by $(av)^2$ are $1/4$ and $(1+\cos^2s)^{-2}$. The horizontal S-arc endpoint is the outer endpoint multiplied on the right by $-i$. Lift the two right phases continuously to real values with $\chi_O(0)=\chi_S(0)=0$. Equal signed endpoints require $\chi_O(\pi)-\chi_S(\pi)=-\pi/2+2\pi m$ for some $m\in\mathbb Z$. We use the shortest branch $m=0$. Put $\beta=av\in(0,1)$, $k=b/a$, and $x_R=-k\chi_R'$ for $R=O,S$, with both $x_R$ continuous. Equality of accumulated proper time at every instant requires precisely

$$
x_O^2-x_S^2=D(s),\qquad D(s)=(1+\cos^2s)^{-2}-1/4 .
$$

A common spatial speed cap $w<1$ must satisfy $w\ge\beta$ because the horizontal speed reaches $\beta$ at the seam. Write $K=\sqrt{(w/\beta)^2-1/4}$, $Y=\sqrt{K^2-D}$, and use angle brackets for arclength averages. In the open interval $D>0$, continuity and the shortest branch's net phase condition $\langle x_O-x_S\rangle=k/2>0$ select $x_O>0$. Since $|x_S|\le Y$, the difference $\sqrt{D+x_S^2}-x_S$ lies between $K-Y$ and $K+Y$. With free endpoint speeds, choose $x_S=\lambda Y$ and $x_O=\sqrt{D+x_S^2}$ as $\lambda$ runs through $[-1,1]$. The feasible scale ratios on this branch fill the closed interval

$$
L(K)=2(K-\langle Y\rangle)\le k\le U(K)=2(K+\langle Y\rangle).
$$

Adding $x_O(0)=x_S(0)=x_O(\pi)=x_S(\pi)=0$ excludes both boundaries. Equality would force $x_O=K$ throughout the interior, violating continuity at the endpoints. Conversely, multiply the above $x_S$ by $\min(1,s/\epsilon,(\pi-s)/\epsilon)$ with $0<\epsilon<\pi/2$ and take the positive square root for $x_O$ using the squared-speed difference. Both speeds are continuous and vanish at the endpoints. As $\epsilon\downarrow0$, the net phases of the two extremal profiles approach the original boundaries. Varying $\lambda$ continuously attains every interior value of $k$. Thus on the shortest branch with stationary fiber endpoints, the feasible interval at fixed $w$ is exactly $(L(K),U(K))$.

Put $K_0=\sqrt3/2$ and $K_c=\sqrt{\beta^{-2}-1/4}$. Both functions are continuous, and $L$ strictly decreases while $U$ strictly increases. On the shortest branch the strictly timelike domain is $L(K_c)<k<U(K_c)$ for both free and stationary fiber endpoints. In both cases the infimum of feasible caps is $\beta$ for $k\in[L(K_0),U(K_0)]$. At other feasible ratios, invert $L(K)=k$ or $U(K)=k$ to obtain $\beta\sqrt{K^2+1/4}$. With free endpoints the infimum is attained. With stationary fiber endpoints it is attained only for $L(K_0)<k<U(K_0)$. At the remaining feasible ratios any cap strictly between the infimum and one suffices. At $\beta=3/5$, the closed interval for free endpoints at $w=\beta$ has endpoints approximately $0.45385$ and $3.01025$. With stationary fiber endpoints, $k=1$ still allows matching clocks. Either boundary ratio of the closed interval precludes a match at $w=\beta$. Stationarity here applies to the fiber component, with fiber acceleration unrestricted. The two routes give the same clock curves and signed terminal spinor. Their intermediate base positions still differ.

If other winding branches are allowed, the necessary and sufficient condition at fixed $w$ with stationary endpoints is that some $m\in\mathbb Z$ satisfy $L(K)<|1-4m|k<U(K)$. On branch $m$, $2\langle x_O-x_S\rangle=(1-4m)k$. Reversing both speeds changes the sign of this difference and preserves the squared-speed difference and the speed cap. For example, at $\beta=3/5$ and $k=1/13$ the shortest branch is infeasible with a strictly timelike cap, whereas $m=-3$ gives $13k=1$ in the open interval at $w=\beta$. [Derivation for the shortest relative phase adjustment](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7328003667)

## Distinguishing the equal-clock S-arc and semicircle by their base tracks {#s-arc-ordered-base-tracks}

The preceding section asks when the outer route can match the terminal proper time and fiber phase. Now let the instrument report oriented positions throughout the trip on the Hopf base sphere. Use the symmetric S-arc and upper outer semicircle of §38.18.2 of *Geometric Intuition of Quantum Computing*. The two inner semicircles each have radius $1/2$. The outer semicircle has radius $1$, and both routes have planar arclength $s\in[0,\pi]$. The Cayley calibration gives this same radius. For a nontrivial zero $\rho$, [@thm-ou-ch03-imported-rh] gives $\Re\rho=1/2$, so $|\rho-1|^2-|\rho|^2=1-2\Re\rho=0$ and $R=|(\rho-1)/\rho|=1$. The track calculation uses this radius alone and discards the zero ordinate, multiplicity, and spectral weight.

`MODEL` Use the Berger metric $g_{a,b}$ above, the standard connection $\alpha_q(\dot q)=\langle\dot q,qi\rangle$, and the spacetime metric $-dt^2+g_{a,b}$ with the speed of light set to one. Both routes leave the same signed spinor at the same constant planar speed $v>0$. The endpoint record includes coordinate time $t=s/v$, the proper-time history $\tau(t)$, the oriented base endpoints, and the phase relative to a common terminal fiber reference. The signed phase is read modulo $2\pi$ and the projective phase modulo $\pi$. The full record also includes $H(q(t))=qi\bar q$.

Here $\mathrm{Sp}(1)$ carries the heap $[x,y,z]=xy^{-1}z$ and the comparison $\kappa(x,y)=(1+\langle x,y\rangle)/2$. Unit multiplication on either side preserves the inner product. The Gram quadratic form for real coefficients $c_j$ is $((\sum_j c_j)^2+\|\sum_j c_j q_j\|^2)/2$. The comparison is one on equal spinors and zero at antipodes. Rational unit spinors give rational comparisons, while the continuous metric, connection, and time unit are model inputs. The heap preserves multiplication order, for example $[i,1,j]=k$ and $[j,1,i]=-k$.

A common change of frame $q\mapsto gq\bar u$ with $g\in\mathrm{Sp}(1)$ and $u\in U(1)_i$ preserves the metric and connection and induces one $\mathrm{SO}(3)$ rotation on the base. A bilateral gate $q\mapsto Lq\bar R$ preserves the oriented fiber axis if and only if $\bar R i R=i$. If the probe axis is carried along by the right spinor, the base readings still undergo just the common left rotation. Once the start and finish are aligned at $-e_x$ and $e_x$, the remaining calibration is a single rotation about the $x$ axis. A right fiber phase can vary along the route without affecting the recorded position, since $H(qe^{i\chi})=H(q)$.

**Constructing lifts with matching clocks (derivation within the model).** The section $q=(1+jz)/\sqrt{1+|z|^2}$ gives the connection form $\operatorname{Im}(\bar z\,dz)/(1+|z|^2)$. Its integrals cancel on the two halves of the S-arc. The outer semicircle's polar angle decreases from $\pi$ to $0$, giving integral $-\pi/2$. With horizontal lifts from a common start, the S endpoint is therefore the outer endpoint multiplied on the right by $-i$. The spinors of §38.18.4 satisfy $g_2g_1=i$, so right multiplication by $\bar g_1$ and then $\bar g_2$ realizes this terminal correction.

To match proper time throughout the trip, put $\beta=av\in(0,1)$ and keep the S lift horizontal. The horizontal line element $a|dz|/(1+|z|^2)$ gives it a speed of $\beta/(1+\cos^2s)$, and the outer lift has horizontal speed $\beta/2$. Add a right phase $\chi(0)=0$ to the outer lift with

$$
h(s)=\sqrt{(1+\cos^2s)^{-2}-1/4},\qquad
\chi'(s)=-\frac ab h(s),\qquad
\frac ba=\frac2\pi\int_0^\pi h(s)\,ds .
$$

The magnitude of the outer vertical speed is $bv|\chi'|=\beta h(s)$. The squared spatial speeds agree pointwise and are below one. Integrating $d\tau=\sqrt{1-\|\dot q\|_{g_{a,b}}^2}\,dt$ gives the same proper-time history, while integrating $\chi'$ gives $\chi(\pi)=-\pi/2$, so the signed endpoints also agree. This construction sets the ratio $b/a$ and uses continuous fiber control.

**Sharp gap for order-preserving matching (`ARGUED`).** Measure Euclidean chords on the unit base sphere. For each permitted rotation and matching, take the largest chord between matched positions, then minimize that maximum. Keeping the clock pairs equal values of $s$. Keeping only the order of positions allows any continuous, strictly increasing map $\theta(s)$ fixing the endpoints of the interval. The latter minimum also bounds the equal-clock comparison from below. The lower bound holds for arbitrary pairings of points, so allowing weakly monotone matchings gives the same optimum.

In base coordinates $(-k,-j,i)$, direct quaternion conjugation gives $H(q)=N(z)=(2\Re z,2\Im z,1-|z|^2)/(1+|z|^2)$. The outer chart curve is $z_O(s)=-\cos s+i\sin s$, whose projection is a great semicircle. After alignment it is $C_w(\theta)=-\cos\theta\,e_x+\sin\theta\,w$ with unit $w=(0,w_y,w_z)$ and $\theta\in[0,\pi]$. On the first half of the S-arc take $z_S(s)=-\cos^2s+i\sin s\cos s$. The other half follows from $z_S(\pi-s)=-z_S(s)$. Setting $u=\cos^2s$ gives the base point

$$
P(s)=(X,Y,Z)=\frac{(\mp 2u,\ \pm 2\sqrt{u(1-u)},\ 1-u)}{1+u},
$$

where the upper signs are before the join and the lower signs after it. At the join $u=0$ gives $(0,0,1)$. At the two sites with $u=1/3$ the points are $(\mp1/2,\pm1/\sqrt2,1/2)$.

Write the unit normal to the plane of the outer route as $n=(0,n_y,n_z)$. With $\eta=|n_z|$, the largest absolute normal component among these three points is

$$
\max\left\{\eta,\frac{\sqrt{1-\eta^2}}{\sqrt2}+\frac{\eta}{2}\right\}.
$$

For $\eta>1/\sqrt2$ the first term exceeds $1/\sqrt2$. On $[0,1/\sqrt2]$ the second term is concave and has endpoint values $1/\sqrt2$ and $1/2+1/(2\sqrt2)$, so it reaches the lower bound $1/\sqrt2$ only at $\eta=0$. For a probe point $P$ attaining the largest normal component, every $\theta$ gives $P\cdot C_w(\theta)\le\sqrt{1-(P\cdot n)^2}\le1/\sqrt2$. Even with independent choices of the three outer times, at least one pair has chord distance at least $d_*=\sqrt{2-\sqrt2}$.

Take $w=e_z$. Orthogonally projecting $P(s)$ onto the $xz$ plane and normalizing gives the nearest outer point because $Z\ge0$. The projection has length at least $1/\sqrt2$, since

$$
\frac12-Y^2=\frac{(1-3u)^2}{2(1+u)^2}\ge0 .
$$

On the first half $X/Z=-2u/(1-u)$ increases from $-\infty$ to zero, and on the second half $X/Z=2u/(1-u)$ increases from zero to $+\infty$. The nearest-point parameter $\theta$ therefore increases continuously and strictly from $0$ to $\pi$. The largest chord is $d_*$ at $u=1/3$. Strictness of the normal bound forces the optimal plane to be the $xz$ plane. For $w=-e_z$ the nearest outer point to the join is at distance $\sqrt2$, so the optimal oriented semicircle is unique. This uniqueness concerns the base alignment. Quaternion lifts still have a sign and right fiber freedom. A small order-preserving perturbation of the matching away from the maximum error sites can also be optimal. If the left frame may vary along the route, set $\theta(s)=\arccos(-X(s))$ and then rotate about the endpoint axis separately at each point to align the transverse directions. This makes the positions coincide point by point.

**Keeping the common clock (`ARGUED`).** Set $\theta=s$. Pair the comparisons at $s$ and $\pi-s$ and put $Y_+=2\sqrt{u(1-u)}/(1+u)$. The smaller dot product is $2u^{3/2}/(1+u)+\sqrt{1-u}(w_z Z-|w_y|Y_+)$. Since $Z\ge0$, $w=e_z$ maximizes this expression for every pair at once. The smallest possible maximum chord is thus $d_{\rm clock}=\sqrt{2-2F(u_*)}$, where

$$
F(u)=\frac{2u^{3/2}+(1-u)^{3/2}}{1+u},\qquad
F'(u)=\frac{2\sqrt u(3+u)-\sqrt{1-u}(5+u)}{2(1+u)^2}.
$$

For $0<u<1$ the two terms of the difference in the numerator are positive. Comparing their squares gives the sign of $F'$ as the sign of $5u^3+33u^2+51u-25$. This polynomial is strictly increasing on $[0,1]$ and has opposite signs at the endpoints, so its unique interior root $u_*$ minimizes $F$. At $u_*$ one has $Z>0$, so every $w\ne e_z$ strictly lowers the smaller dot product for that pair. The optimal semicircle is unique here too. Already at $u=1/3$, one finds $F(1/3)=(1+\sqrt2)/(2\sqrt3)<1/\sqrt2$, proving $d_{\rm clock}>d_*$. To reproduce the numbers, bisect from rational endpoints $0,1$ until the sign-changing interval has width $2^{-64}$. This gives $u_*\approx0.387391098136$. Substitution in $F$ gives $d_{\rm clock}\approx0.783348633509$, while $d_*\approx0.765366864730$. For a direct check, set $s=\arccos\sqrt{u_*}$, calculate $qi\bar q$, and measure its chord to $C_{e_z}(s)$.

**Independent replay (`NUM`).** Use standard-library Python component quaternion multiplication to evaluate $qi\bar q$ from $q=(1+jz)/\sqrt{1+|z|^2}$. At the two symmetric sites with $u=1/3$, the three coordinate squares are $1/4,1/2,1/4$. Checking the nearest point on each semicircle for 1441 directions gives the minimum over that direction grid $0.765366864730$. Direct nearest-point checks on $2049+2$ ordered positions give the same value. Sixty-four rational bisection steps for the cubic root give $u_*=0.387391098136$ and the synchronized value $0.783348633509$. Adding any right-fiber phase leaves every base position unchanged and the nearest-point parameter strictly increasing. The numerical grids cross-check the values. The global arguments above establish sharpness.

**Position errors and the join (`ARGUED`).** Keep the oriented endpoint axis and base-sphere unit exactly calibrated. If each position report on either route can differ from its ideal value by at most $\epsilon$ in ambient $\mathbb R^3$, each pairwise chord changes by at most $2\epsilon$. Taking a maximum and then minimizing over alignments preserves this bound. For free matching, the three ordered probes already separate the two report classes when $\epsilon<d_*/2$. The threshold for the full synchronized position record is $d_{\rm clock}/2$. At equality the Euclidean midpoints of matched positions in an optimal alignment give a shared report. These midpoints may lie off the sphere.

The normal component and the orthogonal planar projection have operator norm one. On the optimal plane the projected length is at least $1/\sqrt2$, so the derivative of normalization at these projected points has norm at most $\sqrt2$. For error measured directly between signed unit quaternions, expand $H(q)-H(p)=(q-p)i\bar q+pi(\bar q-\bar p)$ to bound the forward gain by two. With $p=1$ and $q=e^{j\theta}$ the chord ratio tends to two as $\theta\to0$. An entire right fiber shares one reading, so the full quaternion distance has no corresponding inverse bound.

At the join put $\delta=s-\pi/2$. The coordinate formula gives $X=2\operatorname{sgn}(\delta)\delta^2+O(\delta^4)$, $Y=-2\delta+O(\delta^3)$, and $Z=1-2\delta^2+O(\delta^4)$. The common nonzero tangent $(0,-2,0)$ gives a $C^1$ curve. The one-sided accelerations are $(-4,0,-4)$ and $(4,0,-4)$, with difference $8e_x$. Projecting acceleration onto the sphere's tangent plane and dividing by the squared speed $4$ gives one-sided geodesic curvature vectors $-e_x$ and $e_x$. The outer great semicircle has zero geodesic curvature. Regular orientation-preserving reparametrizations and fixed base isometries preserve this distinction.

The same normal projection applies to a [direct arc and two orthogonal geodesic legs](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-right-phase-transport). If the legs meet at a right angle and have lengths $\alpha,\beta\in(0,\pi/2)$ on the unit sphere, resolve the endpoints along the pivot and the two orthogonal tangents there. The absolute scalar triple product is $\sin\alpha\sin\beta$, while the endpoint dot product is $\cos\alpha\cos\beta$. Dividing by the norm of the endpoint cross product gives the pivot's absolute normal component to the plane of the direct arc, $\sin\alpha\sin\beta/\sqrt{1-\cos^2\alpha\cos^2\beta}>0$. The S-arc has a common tangent at its join and is distinguished by its curvature jump.

`MODEL` The comparisons use a specified spacetime metric, connection, and position and phase scales. Implementing the Cayley radius and both clocks as physical measurements, calibrating the endpoint axis and errors, and realizing the allowed frame changes require independent instrument evidence.

### Planar timing, body proper time and native reachability {#s-arc-actual-spindle-metric}

`ARGUED` Transfer the same stereographic report tracks to the selected actual spindle with the perpendicular Hopf chart. A plane point $z=\rho e^{i\phi}$ gives $\theta=\arctan\rho$, up to a common azimuth rotation. The body metric is $d\theta^2/2+r(\theta)^2d\phi^2$, where $r=(\cos\theta+\sin\theta-1)/2$. Let $s$ denote the common planar arclength. On the waist semicircle $\rho=1$ and $|\phi'|=1$, so the body speed per unit $s$ is $r_0=(\sqrt2-1)/2$. On the S-arc halves $\rho=|\cos s|$ and $|\phi'|=1$ almost everywhere. Their common join $\rho=0$ is the registered past tip. In these coordinates the squared body speed per unit $s$ is

$$
U(\rho)^2=\frac{1-\rho^2}{2(1+\rho^2)^2}
+\frac14\left(\frac{1+\rho}{\sqrt{1+\rho^2}}-1\right)^2.
$$

Rationalizing the angular radius deficit gives $r_0-r=(1-\rho)^2/[2(1+\rho^2)(\sqrt2+(1+\rho)/\sqrt{1+\rho^2})]$. Since $r_0+r<1$, the angular squared deficit is strictly below $(1-\rho)^2/[2(1+\rho^2)]$ for $\rho<1$. The radial term is at least this number since $1+\rho\ge(1-\rho)(1+\rho^2)$. Thus $U^2>r_0^2$ off the endpoints. At a common subluminal planar speed the two paths keep the same laboratory duration, but the actual S path has smaller static-product proper time. Both halves extend with bounded metric speed to the tip. Reflecting an entire body path preserves its metric speed and proper time. [Actual-metric proof](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7306047373)

If timing is adjustable, the clock comparison has an exact threshold. Let $\ell_{\mathrm S}>\ell_{\mathrm o}$ be the two body lengths, let $T$ be the common duration, and allow body speed in $[0,c]$ with a fixed cap $0<c<1$. For length $\ell\le cT$, the attainable proper-time interval is $[T-\mu\ell,\sqrt{T^2-\ell^2}]$, with $\mu=c/(1+\sqrt{1-c^2})$. The chord and tangent bounds of the concave lapse give the two endpoints by capped motion with rest and by constant speed. Interpolating the speed controls attains the intervening times. The two clocks can agree exactly when

$$
T\ge\frac{\ell_{\mathrm S}^2+\mu^2\ell_{\mathrm o}^2}
{2\mu\ell_{\mathrm o}}.
$$

This is the condition $T-\mu\ell_{\mathrm o}\le\sqrt{T^2-\ell_{\mathrm S}^2}$. The threshold strictly exceeds $\ell_{\mathrm S}/c$, so both paths are feasible there. [Scheduling proof](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7306156183)

If the scalar body speed also begins and ends at zero and is Lipschitz with constant $A>0$, use the convex deficit rate $F(u)=1-\sqrt{1-u^2}$. For a feasible length $\ell$, the smallest total deficit is

$$
D_{\min}=(T-2a/A)F(a)+\frac2A\int_0^a F(w)\,dw,\qquad
aT-a^2/A=\ell,\quad 0<a\le\min(c,AT/2).
$$

The optimizer is $\min(a,At,A(T-t))$. At clipped times every feasible speed is below this envelope, so the supporting line of slope $F'(a)$ gives the same integrated lower bound as on the central plateau.

For the largest deficit, let $h_*=\min(c,\sqrt{A\ell})$ and set

$$
B_\ell(h)=\frac{F(h)}h(\ell-h^2/A)+\frac2A\int_0^h F(w)\,dw .
$$

The maximum is $D_{\max}=B_\ell(h_*)$, attained by one saturated ramp to $h_*$, a plateau for the remaining distance and a saturated ramp back to zero. For a candidate with maximum $h$, the nonnegative function $F(h)w/h-F(w)$ must contribute at least twice its integral over $[0,h]$ divided by $A$, because the speed traverses the whole range up and down. This gives the bound $B_\ell(h)$, which increases for $h\le h_*$. The two paths have a common clock once $D_{\min}$ for the longer path falls to $D_{\max}$ for the shorter. The threshold is unique since the former decreases strictly with duration and the latter is fixed. This imposes a bound on scalar speed change along the given paths. [Scalar speed-slew proof](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7306473205)

The finite-slew threshold approaches the unrestricted one from above with a positive correction of order $A^{-1}$. At small $A$, the threshold is $(\ell_{\mathrm S}/y+y)/\sqrt A+O(\sqrt A)$, where $y$ is the unique root in $(0,\sqrt{\ell_{\mathrm S}})$ of $3\ell_{\mathrm S}y-y^3=2\ell_{\mathrm o}^{3/2}$. The root follows by expanding $F(w)=w^2/2+O(w^4)$ in the two deficit formulas. [Limits of the speed-slew threshold](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7306571612)

At the past tip the limiting registered ambient derivatives are $(-1,-v_-)/2$ and $(1,-v_-)/2$, where $v_-$ is the incoming azimuth. Their dot product is zero. A continuous ambient velocity on this registered S path therefore requires a zero-speed reset at the tip. With that additional reset and scalar slew, the two S halves have equal body length. The smallest total deficit is $2D_{\min}(\ell_{\mathrm S}/2;T/2)$ by convexity of the minimum deficit in duration. The largest is $2D_{\max}(\ell_{\mathrm S}/2)$. The common-clock threshold is strictly later than the one allowing through motion. At large $A$ the leading ramp correction doubles for the S path. [Tip geometry and reset threshold](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7306682934)

For symmetric S samples near the tip the azimuths differ by $\pi$ and the common body radial distance is $u=\arctan(\sin t)/\sqrt2$. Their shortest report-sphere distances add through the pole. In the actual body, the tip expansion $r(\sqrt2u)=u/\sqrt2+O(u^2)$ gives cone angle separation $\pi/\sqrt2$. The cone chord and local metric comparison give direct distance $2u\sin(\pi/(2\sqrt2))+O(u^2)$, whereas the folded radial legs have length $2u$. The sampled S halves also have folded length $2u+O(u^3)$. At fixed duration $T$, the direct route gains proper time $(2/T)\cos^2(\pi/(2\sqrt2))u^2+O_T(u^3)$ when each route uses its own constant body speed. [Near-tip distance comparison](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7306768517)

Exact rational samples expose a separate feasibility condition for the fixed native gates. The inverse registered ray of the rational stereographic point $z$ is $[1-(\Im z)i+(\Re z)j]$. Both paths start at $1-j$, of squared norm $2$. The S point $z=(-4+2i)/5$ gives ray $5-2i-4j$ of squared norm $45$, a different rational square class. The outer point $z=(-3+4i)/5$ gives ray with norm-$2$ representatives $\pm(1-4i/5-3j/5)$. Every native word preserves the norm and the dyadic coordinate ring of the start. The two stated samples are therefore unreachable by any word in the literal 64-letter alphabet. A rational state-dependent left factor $p\bar q/N(q)$ sends one designated rational representative $q$ to another $p$, with squared norm $N(p)/N(q)$. This makes the arithmetic resources needed for a rational edge explicit. [Exact rational checks](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7306246063)

## One acute address distinguishes the equal-duration S arc and semicircle {#ou-native-address-fifteen-s-arc}

`ARGUED` Take the centered zero–π S arc and the upper semicircle with diameter one, traversed from left to right at the same positive constant planar speed. The two half-diameter pieces of the S arc have the same total length and elapsed time as the outer semicircle. In the Hopf chart $z=2u-1+2iw$, use the section $(1+jz)/\sqrt{1+|z|^2}$ with phases on the right. Start at $(1-j)/\sqrt2$. For the connection $\operatorname{Im}(\bar z\,dz)/(1+|z|^2)$, central inversion preserves the one-form and interchanges the two S pieces with their traversal reversed, so those integrals cancel. On the outer semicircle use $z=e^{i\theta}$ with $\theta$ decreasing from $\pi$ to zero. Its integral is $-\pi/2$. The horizontal lifts therefore end at
$$
q_{\rm S}=(1+j)/\sqrt2,\qquad
q_{\rm O}=q_{\rm S}i=(i-k)/\sqrt2.
$$

On a fresh endpoint copy use address $15$, with $a=(1-i+j+k)/2$ and $b=(1-i-j-k)/2$. Hamilton multiplication gives $a q_{\rm S}\bar b=(j-k)/\sqrt2$ and $a q_{\rm O}\bar b=(1+i)/\sqrt2$. Both signed overlaps are $1/2$, and the integer representatives with norm squared two already pass the addressed denominator-four division. The fixed directed readout $H_i$ has value $-k$ at both inputs and values $-i,+i$, respectively, at the addressed outputs. Thus the same strictly acute address produces a directed chord of length two. Both readout steps carry log-overlap cost $K\log2$ in the instruction clock. Charging them equally after arrival preserves equality of the two durations. The original geometric observation uses the planar trajectory up to arrival.

With the reference direction $j$ and analyzer $k$, the signed reading $k\cdot(j\times H_i(aq\bar b))$ equals $+1$ for the S arc and $-1$ for the semicircle. In a separately calibrated prime-window observation, use this sign to select the fixed lag $s(2)$ or $s(-2)$. The finite-height score at $Q\ge4096$ then has mean gap $R_Q(2)-R_Q(-2)\ge4c$, using the actual critical-line frequencies in that score. [Finite-height prime-two score](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-right-frame-rh-clock)

### Equal cost for a common phase {#ou-native-s-arc-two-step-clock}

Allow a common right phase $h=e^{i\theta}$ at preparation and compare $q=q_{\rm S}h$ with $qi$. Put $\phi=2\theta$. For any literal address with left and right signs $\alpha,\beta$, the overlap is $(1+\alpha\cdot X)/4$, where $X=q(\beta_i i+\beta_j j+\beta_k k)\bar q$. Its coordinates at the S endpoint are
$$
X=(\beta_j\sin\phi+\beta_k\cos\phi,\ \beta_j\cos\phi-\beta_k\sin\phi,\ -\beta_i).
$$
At the outer endpoint the first two coordinates reverse sign. Equality of the overlaps therefore requires
$$
(\alpha_i\beta_j-\alpha_j\beta_k)\sin\phi
+(\alpha_i\beta_k+\alpha_j\beta_j)\cos\phi=0.
$$
One coefficient is zero and the other is $\pm2$. When both $\sin\phi$ and $\cos\phi$ are nonzero, a single common literal address cannot give equal strictly acute costs.

With outer Kun fixed, use the chronological word $(15,6)$ for $|\sin\phi|\le|\cos\phi|$ and $(5,3)$ otherwise. For the first gate $G(q)=a q\bar b$, let $G'(q)=a'q\bar b$, where $a'$ reverses the $i,j$ signs and keeps the positive $k$ sign. Its address is $10$ or $30$, respectively. The second gate $G G' G^{-1}$ has left factor $a a'\bar a$, giving address $6$ or $3$, and still has right factor $b$. Since $G$ is orthogonal, the second overlap at $G(q)$ equals the overlap of $G'$ at $q$. The two overlaps are $(1+t)/2,(1-t)/2$, with $t=\sin\phi$ or $t=\cos\phi$ up to sign. The other endpoint reverses their order. The calibrated selector ensures $|t|\le1/\sqrt{2}$, so both steps are strictly acute. They have the same total logarithmic cost on both endpoints,
$$
K\log\frac{4}{1-t^2}\in[2K\log 2,3K\log 2].
$$

The output word is $q\mapsto a a' q\overline{b^2}$, and $\overline{b^2} i b^2=k$. Its fixed Hopf reports are antipodal because the two inputs differ by right multiplication by $i$, which reverses $H_k$. The projected chirality is calibrated with the common phase. A rational ray can execute the selected two-address word on the integer seed $16X_0$ for an integer representative $X_0$, giving both legal denominator-four divisions. The calculation gives two as the minimum common literal word length for generic phase with equal gate cost and a directed transverse separation. At $\theta=0$, the one-address construction above already achieves both.

## When acute native words distinguish the S-arc samples {#ou-s-arc-confined-acute-words}

`ARGUED` Start on the selected spinor subspace $E=\operatorname{span}(1,i,j)$ at a representative $(a,b,c,0)$ with $a>0$. Use the full-imaginary registration, which collapses every pure-imaginary projective ray to the same future tip, and allow the intermediate states to leave $E$. The two literal addresses with factors $A=(1-i-j-k)/2$, $B=(1-i+j+k)/2$ in opposite orders send the input to $(0,b,\mp a,-c)$. Away from the scalar ray, one has overlap numerator $b^2+a|c|$ strictly between zero and $a^2+b^2+c^2$. At the scalar ray use the two acute addresses $(A,C)$ and $(C,B)$, with $C=(1-i-j+k)/2$, giving $1\to(1+i-j-k)/2\to i$ with overlap $1/2$ twice. Under this full-imaginary registration, every selected point reaches the common future tip. For rational word endpoints the registered relation fails transitivity. The past tip $[1]$ and the outer top $[1-i]$ both reach that tip, but their rational squared-norm classes differ. Taking the equivalence closure gives one class on the selected starts under this registration. [Carrier registration and its collapsed fibers](appendix-a-actual-body-transport.md#ou-revolved-projective-reflection)

The selected $E$ registration instead collapses the rays with both scalar and $k$ coordinates zero. For example the S sample $[5-2i-4j]$ gives the displayed letter outputs $(0,-2,\mp5,4)$ in the full future-tip fiber. None of its 288 signed Hurwitz images has both scalar and $k$ coordinates zero. Thus even allowing intermediate states outside $E$, this sample has no literal word to the selected $E$ future-tip fiber. [Selected S-arc preparation and paths](appendix-a-hopf-fiber-clocks.md#ou-s-arc-actual-spindle-metric)

Now keep every intermediate state in $E$. The scalar ray is isolated because a literal letter returning it to $E$ either fixes it, changes sign or sends it to a pure-imaginary ray. Each case fails strict acuity. For a regular S sample on the first half write $(a,-b,-c,0)$ with $(a,b,c)=(1+p^2,p,1)$ and real $p>0$. The paired sample on the other half has representative $(a,b,c,0)$ and parameter $1/p$. For $p\ne1$ the vanishing $k$-coordinate test leaves only the eight plane-preserving letters. The nonzero rows of $\bar L kR$ restricted to $E$ are signed axial rows or signed half-unit rows. Axial rows cannot vanish on this sample. Half-unit rows vanish only if $1+p^2=p+1$, whose only positive solution is $1$. The eight letters act as signed cyclic permutations. Conjugating by their tetrahedral rotation group permutes these letters, so the same exclusion applies after each allowed step.

Put $P=ab$, $Q=bc$, $R=ca$, $M=\max(P,Q,R)$, $S=P+Q+R-M$ and $N=a^2+b^2+c^2$. The four inverse pairs have unnormalized overlaps $P+Q+R$, $P-Q-R$, $Q-R-P$ and $R-P-Q$. There is always one acute pair and there are two exactly when $M>S$. One pair generates a three-ray orbit. Two different cyclic subgroups of order three generate the twelve-ray tetrahedral orbit. Indeed a subgroup containing both has order divisible by three and larger than three. Order six would give a quotient of order two, whereas the tetrahedral group is generated by elements of order three.

The paired S sample is the only other regular S sample in this orbit because the scalar coordinate has strictly largest magnitude. A cyclic coordinate permutation cannot place it back in the scalar position unless the permutation is the identity. The required even sign flip of both imaginary coordinates has order two. It is reachable precisely when two inverse pairs are acute. For $0<p<1$ this is $p^3-p^2+2p-1<0$, and for $p>1$ it is $p^3-p^2-1>0$. Each branch has a simple threshold. Equality disallows the second acute pair.

On either reachable branch, a shortest accumulated $-\log$ clock uses one letter of each pair. To verify reachability in two steps, write the first cycle as $T$ and write the second as $D T D$ with $D$ the sign flip fixing the coordinate omitted from the dominant pair product. If $D$ fixes the $i$ coordinate, the cross products $T(DTD)^{-1}$ and $T^{-1}(DTD)$ give the sign flips fixing the scalar and $j$ coordinates. If $D$ fixes the $j$ coordinate, the cross products give those fixing the scalar and $i$ coordinates. Both types must occur in any word reaching the paired sample, since either order-three subgroup alone lacks the required flip. Thus the minimal log clock is
$$
-\log\left(\frac{M^2-S^2}{N^2}\right).
$$
It diverges logarithmically on approach to either threshold from the reachable side. At the special midpoint $p=1$, two steps have best overlap product $4/9$. Three steps reach the opposite endpoint ray with product $(5/6)(2/3)(5/6)=25/54$. Exact finite search over its 24 signed plane endpoints gives this larger product as the optimum. [Native word orbit evidence](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7308552755)

The exact finite clock search can be reproduced with the book replay script `books/omega-unification/replay/s-arc-confined-acute.py`.

The direct spinor overlap is $d=(a^2-b^2-c^2)/N$. On the lower real branch, equality with the best word product requires $p^8+5p^6+8p^4+4p^2-1=0$. The polynomial increases from $-1$ and is positive at the threshold. Its unique positive root is $p_*\approx0.4227578221$. The rational root theorem leaves only $\pm1$ as rational candidates, and neither is a root, so exact rational samples omit the intersection. On the upper branch the equivalent polynomial is $p^8+3p^6+4p^4+2p^3+4p^2+2p+1$, which is positive. The midpoint direct overlap is $1/3$. Hence the minimum clock agrees with the direct spinor clock exactly at the real parameter $p_*$.

The two optimal intermediate representatives at $p_*$ are $(c,-a,-b,0)$ and $(c,a,b,0)$. Either short great-circle join is orthogonal in the round spinor sphere by the overlap-product equality. The angular projections of its outgoing tangents have opposite signs because the planar determinants with the two endpoint imaginary coordinates are opposite with magnitude $ac-b^2=1$. The registered arc metric scales the meridian term by $1/2$ and the angular term by $r(\theta)^2/\sin^2\theta<1/4$. The same join therefore becomes strictly acute on the actual body. The two outward endpoint normals have overlap $-\sin(2\theta)<0$ because their imaginary unit directions are opposite and the polar angles coincide. The direct acute normal log clock is outside its domain there. [Actual body normal convention](appendix-a-actual-body-transport.md#ou-normal-clock-selection)

## The confined gate spectrum and its geometric ambiguity {#ou-s-arc-confined-acute-spectrum}

`ARGUED` On the two generic reachable branches with $p\ne1$, use a positive address weight $w$ depending only on the spinor overlap. Let $u=(M+S)/N$, $v=(M-S)/N$, $\alpha=w(u)/(w(u)+w(v))$ and $\beta=1-\alpha$. Conjugation transports the starting inverse pairs to the available pairs at each orbit point, with the same overlaps. The resulting twelve-ray Markov kernel is right convolution on the tetrahedral rotation group with equal weight within each inverse pair. Its invariant measure is uniform.

The two nontrivial one-dimensional characters factor through the order-three quotient. Both inverse-pair averages act on each by $-1/2$. In the three-dimensional rotation representation an inverse pair around a unit axis $n$ averages to $-I/2+3nn^{\mathsf T}/2$. The two axes have squared inner product $1/9$, so the sum of the two weighted rank-one projections has trace one and product of nonzero eigenvalues $8\alpha\beta/9$. The regular representation therefore has eigenvalues
$$
1\quad(1),\qquad -\tfrac12\quad(5),\qquad
\tfrac14\pm\tfrac34\sqrt{1-\tfrac{32}{9}\alpha\beta}\quad(3\text{ each}),
$$
where parentheses give multiplicities. A reachable three-ray class has eigenvalues $1,-1/2,-1/2$. The exact midpoint $p=1$ admits extra letters in $E$ and has 24 reachable signed states, or twelve projective rays. The two-pair convolution and the displayed twelve-ray spectrum apply to the generic branches. The midpoint finite clock has the separate value above.

For the power-weight model $w_s(x)=x^s$, $s>0$, the generic twelve-ray spectral gap is asymptotic to $(4/3)(v/u)^s$ at either threshold. The ratio $v/u$ has a simple zero in distance to the threshold on the reachable side. To mark this model with zeros, take as inputs a fixed finite list of positive zero ordinates $\gamma$, a known $\kappa>0$, and the weights $w_{\kappa\gamma}(x)=x^{\kappa\gamma}$. The frozen critical-line theorem [@thm-ou-ch03-imported-rh] identifies the zeros on this list as $1/2+i\gamma$. The instruction clock $-\log x$ gives the stated power weights. The small-scale inverse for a known branch then has a sharp Hölder exponent $1/s$ when $s\ge1$. Indeed, writing $g$ for the gap gives $\alpha\beta=3g/4-g^2/2$. Since $\beta<\alpha$, recovering $\beta$ and taking the $s$-th root of $\beta/(1-\beta)$ recovers $v/u$. Two gaps of order $\eta$ near the threshold give order $\eta^{1/s}$ inward distance separation and cannot be resolved at additive gap error $\eta$.

For each overlap ratio $r=v/u\in(0,1)$, the lower and upper branches of the real parameter $p>0$ each give one point with that ratio. This follows because $(1-r)/(1+r)=S/M$ is $p+p/(1+p^2)$ on the lower branch, increasing from zero to one, and $1/p+1/(1+p^2)$ on the upper branch, decreasing from one to zero. The two points have equal normalized spectra at all exponents, whereas their actual stereographic radii $1/\sqrt{1+p^2}$ differ. The unnormalized mean $(u+v)/2=M/N$ distinguishes them. It exceeds $9/22$ on the lower branch because the threshold is below $2/3$, and is at most $1/(2\sqrt2)$ on the upper branch by $M/N=p/(2+p^2)$. [Spectrum and branch calculation](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7308518705)

The script `books/omega-unification/replay/s-arc-acute-kernel-spectrum.py` verifies the first twelve exact traces at several pair weights.

### What changes when the S midpoint keeps the spinor sign? {#ou-s-arc-midpoint-signed-spectrum}

`ARGUED / CERT` At $p=1$, keep all 24 signed states on $E$. A state has one coordinate of magnitude two and two of magnitude one, up to the shared normalization. Label it by the large coordinate $j$ and its three signs. From $(2,-1,-1)$, one address at overlap $5/6$ moves the large coordinate to each of the other two positions while retaining all signs. Two addresses at overlap $2/3$ each flip one of the two small coordinate signs. Conjugation by the plane-preserving subgroup and simultaneous overall negation give the same rules at each signed state.

Let $h=w(2/3)>0$, $l=w(5/6)>0$ and $Z=4h+2l$. The Fourier character that assigns sign $\epsilon_i\in\{-1,1\}$ to flipping the $i$-th coordinate sees a three-dimensional block with diagonal $2h\sum_{i\ne j}\epsilon_i$ and off-diagonal entries $l$, all divided by $Z$. For a character with zero negative signs its unnormalized eigenvalues are $Z$ and $4h-l$ twice. For three negatives they are $2l-4h$ and $-4h-l$ twice. For one or two negatives the diagonal has one nonzero entry $B=4h$ or $B=-4h$, respectively. Each case occurs three times and gives the unnormalized eigenvalues

$$
-l,\qquad \frac{B+l\pm\sqrt{(B-l)^2+8l^2}}{2}.
$$

The even characters describe the projective quotient. The odd characters resolve the retained spinor sign. The largest nonconstant eigenvalue is the positive branch with $B=4h$. The smallest is $(-4h-l)/Z$. For the competing negative branch with $B=-4h$, use $\sqrt{(4h+l)^2+8l^2}<4h+3l$. For positive branches, increasing the distinguished diagonal increases the largest eigenvalue. In particular the branch with $B=4h$ lies above both $4h/Z$ and $2l/Z$.

Writing $x=h/l$, the signed nonconstant spectral radius is

$$
\max\left\{\frac{1+4x+\sqrt{(4x-1)^2+8}}{4+8x},\ \frac{1+4x}{2+4x}\right\}.
$$

The first term dominates for $x\le1/2$ and is strictly decreasing there. The second dominates and increases for $x\ge1/2$. The optimum is $3/4$ at $x=1/2$. For the power weights $w(t)=t^s$, the optimal exponent is $\log2/\log(5/4)$. The signed absolute spectral gap is $(4/3)(4/5)^s+O((4/5)^{2s})$ at large $s$. The even sector alone gives leading gap $(8/3)(4/5)^s$. The exact replay verifies the literal signed graph and the first 24 traces at five weights.

## A rational common-address readout of equal-duration orthogonal returns {#ou-actual-rational-common-address}

`ARGUED` Take the actual one- and two-right-join routes with the same endpoints, duration, and principal return angle. Close them with the same return path. Tangent transport on their Gauss-normal paths gives the actual Levi–Civita returns. In a common oriented frame let $k$ be the endpoint axis. The positive-real spin lifts are $q_j=w+v_j$. Their imaginary parts have the same norm $r$, with $v_2\cdot k=0$ and $|v_3\cdot k|=a$, where $a^2=1/95626$. [Actual equal-duration routes and signed returns](appendix-a-arc-body-transport.md#ou-equal-clock-route-frame-details)

Put $\alpha=i+j+k$. Address $30030$ acts by $Gq=gq\bar g$ for $g=(1+\alpha)/2$. It cycles $i\to j\to k\to i$, giving an integral coordinate permutation and exact denominator-four division on integer spinors. Its overlap is $1-(3r^2-(\alpha\cdot v)^2)/2$. A single common roll about $k$ can arrange $\alpha\cdot v_3=\epsilon\alpha\cdot v_2$ for a sign $\epsilon=\pm1$. Write $u_2,u_3$ for the transverse projections. Choose the sign with larger $|u_3-\epsilon u_2|$ so its square is at least $2r^2-a^2>a^2$. Under the common roll, $(i+j)\cdot(u_3-\epsilon u_2)$ has amplitude greater than $a$ and can cancel $v_3\cdot k$. Both gate overlaps are then equal and lie in $[1-3r^2/2,1-r^2/2]\subset(0,1)$. Charging the same logarithmic cost at both arrivals preserves equality of the durations.

The axial reading after the gate is $i\cdot H_i(Gq)=k\cdot H_k(q)=w^2-r^2+2(v\cdot k)^2$. With common threshold $w^2-r^2+a^2$ the signed scores are $-a^2,+a^2$. In terms of probe energy, a unit probe $e$ has $|qe\bar q-e|^2=4(r^2-(v\cdot e)^2)$. The summed displacement energy of $i,j$ has gap $4a^2=2/47813$. Each sum over three orthonormal probes gives $8r^2$, independent of the return axis.

### Rational preparations with exactly equal address costs {#ou-actual-rational-common-address-cayley}

Let $P(v)=\alpha(\alpha\cdot v)/3$ and $E=\alpha^\perp$. The imaginary projections on $E$ have the same length. An oriented plane rotation $R$ sends the first projection to the second. For rational $\tau$ put $Jv=\alpha\times v$ and approximate $R$ on $E$ by $R_\tau=[(1-3\tau^2)I+2\tau J]/(1+3\tau^2)$. This rational Cayley family is dense in the rotation circle. Approximate $q_2$ by a unit rational spinor $w'+u$ using stereographic coordinates. Set the second spinor to $w'+R_\tau(I-P)u+\epsilon Pu$. They have the same real part, norm, and squared inner product with $\alpha$, so their address overlap is exactly equal. The Hopf reading on unit spinors is $2$-Lipschitz. Approximating each preparation to within $a^2/4$ preserves at least $a^2/2$ margin on either side of the original threshold.

Clear denominators in the rational preparations to execute the integer address. The actual routes supply the target return spinors, and the rational preparations reproduce their signed classification. Use that sign to select one of two fixed lags in an independently prepared prime window. The finite-height mean gap is at least $4c$ for $Q\ge4096$, where $c$ is the window's slope lower bound. [Finite-height prime window on the critical line](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-right-frame-rh-clock)

## Two loop orderings with identical step-by-step clocks {#ou-actual-rational-loop-order-address}

`ARGUED / CERT` Use the two normal triangles $L,R$ with common base $n_0=(1,7,0,0)/5$ and vertices $n_1=(-1,7,0,0)/5$, $n_2=(1,0,7,0)/5$, $n_3=(1,0,0,7)/5$. For the loops $0,1,2,0$ and $0,1,3,0$, use the inverse Gauss paths of the minor normal arcs. Interchanging the last two coordinates is an isometry of the body and exchanges the two loops. On a normal edge $n\to p$, put $c=n\cdot p/2$, $u=p-cn$, and $b=|u|^2/2$. Subdivide by

$$
n(t)=\frac{(1-bt^2)n+2t u}{1+bt^2},\qquad t_j=\frac{j}{4(1+c)},\quad j=0,\dots,4.
$$

Corresponding subedges of the two loops have equal normal overlap and actual length. Exact rational arithmetic gives minimal successive overlap $733/835$. The subedge rotations use the same normal plane as their original edge and compose to its rotation. Thus the two loop orderings have identical step-by-step clocks. Their return traces also agree. [Rational normal triangles and return matrices](appendix-a-arc-body-transport.md#ou-body-normal-bilateral-rotor-transport)

At each vertex identify the tangent plane with the imaginary quaternions by left multiplication by $n/\sqrt2$. For the rational relative tangent rotation matrix $M$ of a short subedge, its positive-scale spin coordinates are $(1+\operatorname{tr}M,M_{32}-M_{23},M_{13}-M_{31},M_{21}-M_{12})$. At subedge normal angle $\beta$, the operator distance of the relative tangent rotation from the identity is at most $4\sin(\beta/2)<2$. The continuous lift therefore takes the positive-real branch throughout the subedge. Multiplying these spin numerators in path order and reducing by positive factors gives $(50,0,7,1)$ and $(50,0,-1,7)$ for the loops. With $LR$ denoting first $R$, then $L$, the two normalized return spinors are $(50,1,6,8)/51$ and $(50,-1,6,8)/51$.

Prepare the two return spinors as primitive integer inputs. Address $55$ uses half-units $(1-i-j+k)/2$ and $(1-i+j-k)/2$ on the left and right. Its denominator-four Hamilton product gives $(6,1,8,50)$ and $(6,-1,8,50)$. Both signed overlaps are $749/2601$, strictly acute, so the appended logarithmic costs agree. The $k$-coordinate of $H_i$ on the normalized outputs is $4/2601$ and $-196/2601$. Centering at $-96/2601$ gives $+100/2601$ and $-100/2601$. The paths through the graph use the edge-dependent normal rotations. The literal address acts on the prepared return spinors.

### Keeping inverse pairs at a two-event reflection cut {#ou-actual-rational-loop-crossing-filter}

ARGUED. At the common root, let a marked event have probability $p>0$, and let it choose one return $U$ above or its inverse with equal probabilities. In the signed two-copy representation it applies $U\otimes U$ to both copies with one draw. This gives a reversible marked kernel and the ordinary unconditioned two-step positive form. For a two-event root crossing, keep each equal-orientation history with probability $a$ and each opposite-orientation history with probability $b$, where $0\le a,b\le1$. This filter is invariant under reversal and all four histories have the same elapsed duration.

The unnormalized crossing operator on the root fiber is
$$
\frac{p^2}{4}\Bigl(a[(U^2)^{\otimes2}+(U^{-2})^{\otimes2}]+2bI\Bigr).
$$
If $\varphi$ is the return rotation angle, $\cos\varphi=2399/2601$. The eigenvalues of $U\otimes U$ have phases $j\varphi$ for $j=0,\pm1,\pm2$. The two-step filter therefore has eigenvalues $p^2[b+a\cos(2j\varphi)]/2$. In this example $\cos(2\varphi)>0$ and
$$
\cos(4\varphi)=-\frac{734079509599}{45767944570401}<0.
$$
Thus the root crossing form is positive semidefinite exactly when $b\ge -a\cos(4\varphi)$. With $a=1,b=0$ the test $(e_1\otimes e_1-e_2\otimes e_2)/\sqrt2$, for two orthonormal directions perpendicular to the rotation axis, gives a negative value. Normalizing by a positive probability of accepting the crossing preserves its sign. The unconditioned choice $a=b=1$ retains the positive pairing.

For the same filter on $r$ signed tangent copies, every integer phase $j\varphi$ with $|j|\le r$ occurs. Thus positivity at depth $r$ requires $b\ge a\max_{|j|\le r}[-\cos(2j\varphi)]$. Positivity at every depth holds exactly when $b\ge a$. Indeed $2\cos\varphi=4798/2601$ is rational and is not an integer. A rational algebraic integer would have to be an integer, so $e^{i\varphi}$ has infinite order and the phases $2j\varphi$ are dense modulo $2\pi$. The maximum converges to one.

<a id="mirror-arc-octant-three-view-angular-posterior"></a>

**When long executable paths pass the same angular aperture, can the final register identify the observer orientation?** Choose $k=0,1,2$ with equal probabilities and hold this orientation throughout the history. Draw the root direction independently from uniform spherical area once. Put $g(x,y,z)=(z,x,y)$ and read a local ray $v$ in orientation $k$ as the global ray $g^kv$. Start at integer seed $1$ and retain observations that still execute at frame $r$. Rotation symmetry makes the three survival probabilities equal. Center the aperture at $x=(3,2,3)/\sqrt{22}$ and give a direction $v$ click probability $\max(0,1-\|v-x\|/\epsilon)$, retaining only the binary click. [Conditional angular and signed-register limit](#mirror-arc-surviving-angle-spin-three-residues)

End the local prefix at the last frame other than $000$. Every subsequent frame is $000$. Conditional on survival, the limiting mass of a prefix is proportional to $|\det B|/\|Be_1\|^3$, and its direction concentrates on the first-column ray. Enumerate the 32 admitted one-frame words and retain those for which $g^kBe_1$ lies on the target ray. The register values below are the integer quaternions immediately after this frame in local wiring coordinates.

| Orientation $k$ | Local entrance word | Absolute determinant of the entrance matrix | One-frame register |
|---|---|---|---|
| $0$ | $312$ | $2$ | $-j$ |
| $1$ | $303,\ 333$ | $4,\ 8$ | $1,\ 1$ |
| $2$ | $321$ | $2$ | $+j$ |

The local first-column rays are $(3,2,3),(2,3,3),(3,3,2)$ in the three orientations. Each is a first-frame mesh vertex. The last frame of any later entrance differs from $000$, so its relative first column contains at least two positive entries and cannot give a parent vertex. Conforming subdivision retains each old vertex in every incident child. Thus deeper entrances contribute no further atom at the target. The empty prefix gives a coordinate axis.

First send $r$ to infinity in any one fixed residue class modulo three, then let $\epsilon$ tend to zero. Given survival and a click, the orientation probabilities are $2/16,12/16,2/16$. With just the single binary aperture hit, always choosing orientation $1$ attains the optimal limiting success probability $3/4$. If the signed local register is also retained, each subsequent $000$ conjugation cycles the imaginary units, preserves their signs, and fixes scalar $1$. The three readings of a negative imaginary unit, scalar $1$, and a positive imaginary unit therefore distinguish orientations $0,1,2$, respectively, with conditional success tending to one. This experiment specifies both what the angular aperture discards and which extra integer channel is read.

<a id="mirror-arc-octant-unique-surviving-orientation"></a>

**If the root direction is sampled only once, how many fixed observer orientations can still execute a long address?** Use the [three cyclic orientation tests](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-octant-cyclic-gate-acceptance) in each frame. A successful gate preserves integer squared norm and hence coordinate-sum parity, so the odd-mismatch rejection rule applies at every frame from seed $1$. Let $S_r$ be the probability that one prescribed orientation executes all $r$ frames, $U_r$ the probability that all three fixed orientations do so, and $M_r$ the probability that at least one fixed orientation does so. Each frame passes in all three orientations or in only one. Thus the full-history intersection of any two orientation events is the triple intersection. Rotational symmetry and inclusion-exclusion give $M_r=3S_r-2U_r$. If an orientation may be chosen afresh in each frame, an executing choice always exists.

With the original root-sphere area measure one has the uniform estimate

$$
 U_r\le\left(1-\frac1{48\sqrt3}\right)^r .
$$

In any parent triangle choose a column $a$ of smallest coordinate sum and call the others $b,d$. Three successive corners retaining $a$ give one of the words $000,111,222$. It passes in just one orientation, so this whole child is excluded from $U$. Its boundary rays are $a,b+3a,d+3a$. No primitive reduction is needed in the edge sums. All parent determinants are powers of two. The root columns are independent modulo two. A corner step on independent columns preserves independence, while a central step gives three distinct nonzero vectors summing to zero. In that latter case each pair sums to the third, and every step again gives three distinct nonzero vectors. Any common prime divisor of a new column must divide the relevant determinant, while every new column has an odd coordinate. This induction also verifies that the actual primitive edge sums agree with the displayed column operations.

Intersect the rays with the plane $x+y+z=1$ and let $L_v$ be the coordinate sum of column $v$. The retained side fractions along the edges from $a$ toward $b,d$ are $L_b/(L_b+3L_a)$ and $L_d/(L_d+3L_a)$, each at least $1/4$. The planar area fraction is thus at least $1/16$. Radial projection of this plane to the unit sphere has area density proportional to $\|y\|^{-3}$. Throughout the positive simplex $1/\sqrt3\le\|y\|\le1$, giving an excluded spherical fraction of at least $1/(48\sqrt3)$ in the parent. Applying the bound inside every retained parent at each frame proves the estimate. Direct cell sums give $U_r$ about $0.25745433,0.05562076,0.01186731$ for the first three frames.

The [root-sphere survival law](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-conditioned-direction-atoms) $S_r\sim C_\Omega/r^2$ now gives $M_r\sim3C_\Omega/r^2$. Given that at least one fixed orientation executes the full address, the probability of a unique orientation is exactly $1-U_r/M_r$ and tends to one. An orientation here means a single axis choice retained over the full history.

<a id="mirror-arc-octant-orientation-tangent-cuts"></a>

**Can two binary cuts recover the three orientations using only angle?** In the [single-aperture three-view experiment](#mirror-arc-octant-three-view-angular-posterior), put $a=(3,2,3)$. In a common global frame let $u=(1,0,-1),\ v=(1,-3,1)$. These are perpendicular to one another and to $a$. For the actual spherical direction $z$ read $X=u\cdot z,\ Y=v\cdot z$. Converting local entrances to global words assigns $312$ to orientation $0$, $313,333$ to orientation $1$, and $310$ to orientation $2$.

At the target vertex the other two columns of each global cell have the following $(X,Y)$ values. The integer representatives are unnormalized, and normalization multiplies each pair by a positive number.

| Global cell | Edge pairs $(X,Y)$ | Signs of $Y-2X,Y+2X$ |
|---|---|---|
| $312$ | $(1,2),(1,0)$ | $-,+$ |
| $313$ | $(1,2),(-1,2)$ | $+,+$ |
| $333$ | $(-1,-4),(1,-4)$ | $-,-$ |
| $310$ | $(-1,0),(-1,2)$ | $+,-$ |

The signs apply to the cell interiors. Boundaries have zero area. Equal signs identify orientation $1$, and opposite signs give $0$ or $2$ according to the table. In the same experiment, taking the survival limit first and then narrowing the clicking aperture gives conditional success tending to one using angles alone. Pure corner steps after a fixed entrance stay inside their cell, while the remaining entrances contribute vanishing weight to this limiting click. All three orientations have positive conditional weight, so a single binary outcome cannot identify them all.

The two comparisons take signs along $v-2u$ and $v+2u$. Their Euclidean scalar product is $11-4\cdot2=3$ and each squared length is $19$, giving acute angle cosine $3/19$. Suppose the instrument retains only the signs from two fixed lines through the target. To separate $312$ from $313$ it must include their shared edge $Y=2X$. To separate $310$ from $313$ it must also include $Y=-2X$. Omitting either edge puts portions of the two adjacent open sectors into the same sign region. Both sides carry positive limiting weight. After a fixed entrance, the columns for $h$ successive $000$ frames are $a',b'+3h a',d'+3h a'$, where $a'$ represents the target vertex in the local orientation. Magnify the central projection on its tangent plane by $h$. The two edge endpoints converge to noncollinear vectors along the tangential projections of $b',d'$, and the spherical area density tends to a constant. Every interior open subsector therefore retains a positive fraction. Two perpendicular sign lines cannot realize both required boundaries. Reading the two orthogonal real values $X,Y$ allows both comparison signs to be computed and recovers the full table.

<a id="mirror-arc-octant-sharp-perpendicular-cut-error"></a>

**If two binary readouts must be perpendicular, what orientation error remains at the best alignment?** Use the [same tangent-plane aperture experiment](#mirror-arc-octant-orientation-tangent-cuts) and keep only the signs of two fixed lines through the target. In the conditional limit obtained by taking survival depth to infinity before shrinking the clicking aperture, the smallest error over all perpendicular placements and all decoders of their two signs is $3/88$. The corresponding success probability is $85/88$.

Magnify tangential displacements by the same scalar in the $(X,Y)$ coordinates. For entrance columns $a,b,d$, after $h$ pure corner frames the two boundary rays are $b+3h a,d+3h a$. Multiplying $X,Y$ of the unit direction by $3h\|a\|$ sends the two endpoints to the projections of $b,d$ in the limit. The global target column is $(3,2,3)$ for every entrance here, and the spherical area density becomes constant within each shrinking cell. The four tangent triangles for $312,313,333,310$ in the preceding table have areas $1,2,4,1$, respectively, proportional to their entrance masses $2,4,8,2$. Hence the four pieces together carry uniform planar density $1/8$ in this limit. Both triangles of areas $2,4$ represent orientation $1$.

Write the slopes of the cut lines in $(X,Y)$ as $p,-q$ with $p,q>0$. Physical orthonormal coordinates are $X/\sqrt2,Y/\sqrt{11}$, so perpendicularity requires $pq=11/2$. First suppose $p,q\ge2$, forcing both to be at most $11/4$. The right-hand sign region contains all of $312$ of area one, along with part of $313$ of area $\int_0^2(y/2-y/p)\,dy=1-2/p$. The left region similarly includes area $1-2/q$ from $313$. The upper and lower regions contain only orientation $1$. Choosing the largest class in each region therefore gives error area $2-2/p-2/q$. On $pq=11/2$, $2\le p\le11/4$, the sum $p+q$ is largest at the endpoints, so the minimum of that error area is $3/11$.

If $p<2$, then $q>11/4$. The left region alone contains all of $310$ of area one and a portion of $313$ of area $1-2/q>3/11$, forcing a larger error. Reflection covers $q<2$. For the horizontal and vertical axes, each upper quadrant contains two equal class areas of one, giving total error area two. The global minima occur at $(p,q)=(2,11/4)$ and $(11/4,2)$. Dividing $3/11$ by total area eight gives $3/88$. This error quantifies the joint restrictions of perpendicular cuts and threshold-only recording.

A single sign cut through the origin cannot even improve the optimal success probability $3/4$. The intersection of the upper central triangle with the reflection of the lower central triangle through the origin is $0\le Y\le2,\ |X|\le Y/4$, of area one. This triangle and its reflection belong to orientation $1$ and together form a centrally symmetric set of area two. Every half-plane through the origin consequently contains at least one unit of orientation-$1$ area. Each of the other two orientations has total area one. For either single-sign outcome, choosing orientation $1$ remains an optimal rule.

## Geometric prerequisites

<a id="mirror-arc-surviving-angle-spin-three-residues"></a>

**If only the spherical direction and the current integer quaternion are recorded, can these identify the frame modulo three?** In the [conditional direction law](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-conditioned-direction-atoms), sample the root direction once and condition on $T>r$. Write $Q_r$ for the signed quaternion after frame $r$. The address $312$ has columns $(3,2,3),(3,1,2),(2,1,1)$ and determinant two. Its first output is $Q_1=-j$. Every $000$ frame applies $R(Q)=uQ\bar u$ with $u=(1-i-j-k)/2$, $u^3=-1$ and $R^3$ the identity. Appending $000$ frames to this prefix cycles the outputs through $-j,-i,-k$. The mirror address $321$ gives $+j,+i,+k$. [Bilateral gate and bit conventions](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)

**Reading the final state without the address.** End the prefix $p$ at the most recent frame other than $000$, taking the empty prefix if every frame has been $000$. Write $m=|p|$, let $q_p$ be the quaternion at that point, and set $x_p=B_pe_1/\|B_pe_1\|$. For $T>r$ the possibilities for $p$ are disjoint and exhaustive. With $p$ fixed the remaining $r-m$ frames are all $000$ and $Q_r=R^{r-m}(q_p)$. Multiplying that cell's unconditional probability by $r^2$ gives limit $c_p=|\det B_p|/(9\pi\|B_pe_1\|^3)$. All $c_p$ sum to $C_\Omega$. After normalization each discrete prefix probability converges pointwise to $c_p/C_\Omega$. The limits sum to one, yielding convergence of the prefix probabilities in total variation. For any fixed $p$ the cell shrinks to $x_p$. Thus along $r\equiv\ell\pmod3$ the conditional joint law of direction and final state converges weakly to

$$
\frac1{C_\Omega}\sum_p c_p\,\delta_{(x_p,\,R^{\ell-m}q_p)}.
$$

To distinguish the three limits by angle, one must account for every prefix leading to the target ray. The lab array lists the three corners in parent-vertex order $a,b,c$, followed by the center with ordered columns $(b+c,c+a,a+b)$. Use that array order for labels. Section 30.7 supplies the primitive edge sums and conforming subdivision. [Four ordered matrices in the lab](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/viz/octant-taiji-sphere-nesting-sandbox/main.js#L548-L561) Enumerate the 32 accepted three-digit addresses in this convention. Only $312$ has first column $(3,2,3)$. Any deeper entrance ends in one of the 31 accepted frames other than $000$. Each such relative matrix has at least two positive entries in its first column. The new first ray is therefore a strictly positive combination of at least two parent vertices and cannot equal a parent vertex. The target is already a vertex of the depth-three mesh. Subsequent conforming subdivisions retain it, and every cell containing it has it as a vertex. Thus no deeper entrance contributes the target. The same check singles out $321$ for $(3,3,2)$. This exclusion uses matching primitive edge sums on shared edges and the finite three-digit enumeration.

Let $x=(3,2,3)/\sqrt{22}$. Use a continuous angular response centered on $x$, for example $f_\epsilon(v)=\max(0,1-\|v-x\|/\epsilon)$, and record the gated indicators $\mathbf1_{Q_r=-j},\mathbf1_{Q_r=-i},\mathbf1_{Q_r=-k}$. First send $r$ to infinity through one residue class and then send $\epsilon$ to zero. At residues $1,2,0$ the respective channels $-j,-i,-k$ alone retain the positive reading $2/(9\pi\,22^{3/2}C_\Omega)$. This experiment uses conditional sampling, one angular aperture and the final quaternion. Its period comes from an integer conjugation gate. Converting the frame count to proper time requires a separate clock calibration.

<a id="mirror-arc-octant-chair-orbit-clock-offsets"></a>

**How many clock offsets can a single total calibrate when the 64 gates are compared along the axis cycle?** `MODEL / ARGUED` Assign a real clock reading $t_w$ to each address at depth $r\ge1$. Record every oriented difference $t_{gw}-t_w$, the absolute readings at all fixed addresses and the unweighted total $\sum_w t_w$. Use the same axis cycle $g$ in every frame. On each quaternary digit of a spherical address it cycles the three corners and fixes the center. In the Chair44 comparison each frame is a triple of residues modulo four and $g$ cycles its coordinates. There are $64^r$ addresses in either experiment, with $F=1$ fixed address on the sphere and $F=4^r$ fixed addresses for Chair44. Each address counts once. [Multiframe address comparison](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7374401840)

The remaining addresses form $T=(64^r-F)/3$ triples. Any two clock assignments with equal edge readings differ by a constant on each orbit. At each fixed address this difference vanishes. Write $c_1,\ldots,c_T$ for the constants on the triples. The total supplies the single relation $3\sum_j c_j=0$. An absolute reading on each of $T-1$ distinct triples suffices to calibrate all the clocks. With two triples still uncalibrated one may add a constant on one and subtract it on the other. At depth one the sphere therefore needs 20 additional readings and Chair44 needs 19. At depth two the counts are 1364 and 1359. For a register storing clocks modulo three, shifting a whole triple leaves the total unchanged. Each triple now needs an absolute reference, giving 21 and 20 readings at depth one and 1365 and 1360 at depth two. The upstream graph calculation gives the general component-constant formula. [Fibers of graph observations](https://github.com/the-omega-institute/trureturing/blob/624b4fc9057975fc8ec7b665122ac4b61979111d/D5/S3/Combinatorics/Graph/Incidence/GraphObservationFiber.lean)

For real readings the error within one triple also has an exact norm. Write $e_i$ for its three clock errors, with mean $\bar e$ and indices modulo three. Expanding squares gives $\sum_i(e_{i+1}-e_i)^2=3\sum_i(e_i-\bar e)^2$. Thus the Euclidean norm of the edge-difference error is $\sqrt3$ times the norm of the mean-centered clock error. One implementation uses the book's paired zeros. Retain the complex phase $e^{i\gamma(t_{gw}-t_w)}$ at a positive ordinate $\gamma$. If every true edge difference has magnitude below $\pi/\gamma$, its signed value is the principal argument divided by $\gamma$. Pooling the pair into its real part gives the same reading on opposite clock differences. This clock experiment specifies which relative readings the observer can recover. [RH declaration used in this book](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

<a id="mirror-arc-octant-three-clock-spectral-signs"></a>

**Once the paired zeros give the cosines of the clock differences, how many sine readings recover their order?** `MODEL / ARGUED` Take one triple from the [axis-cycle clock comparison](#mirror-arc-octant-chair-orbit-clock-offsets) and independently calibrate its mean $m$. Fix a positive zero ordinate $\gamma$ and assume $|\Delta t|<\pi/\gamma$ on each edge. The three labeled cosines $\cos(\gamma(t_j-t_i))$ give the distances $d_{ij}=|t_j-t_i|$ by taking the principal arccosine and dividing by $\gamma$. Write $D_{ij}=d_{ij}^2$, $H=I-\mathbf1\mathbf1^\mathsf T/3$ and $x=t-m\mathbf1$. Expanding $D_{ij}=x_i^2+x_j^2-2x_ix_j$ gives $-HDH/2=xx^\mathsf T$. A nonconstant triple therefore leaves exactly two possible assignments, $m\mathbf1+x$ and $m\mathbf1-x$. Even recording the cosines at every positive zero leaves their readings identical.

Choose an edge with largest $d_{ij}$, orient its endpoints by label, and read the sign of $\sin(\gamma(t_j-t_i))$. On the stated interval it has the sign of the clock difference, so the two candidates give opposite nonzero signs. If all three distances vanish, the mean already gives all three clocks. For $K$ nonconstant triples with all orbit means known, an instrument that can use the cosines to select its edges needs exactly $K$ single-edge signs in the worst case. Each unqueried triple can still be reflected independently.

If the addresses for the sine readings must be set in advance, two distinct edges per triple are necessary and sufficient over all clock assignments. For a triple with only one designated edge, put $m-a$ at both endpoints and $m+2a$ at the remaining point, with $0<3\gamma a<\pi$. Reflecting around $m$ preserves every cosine and gives zero sine on the designated edge in either assignment. Any two distinct edges connect the three points. Their cosines and sine signs recover two directed differences, and their mean calibration then fixes all three clocks. On one spherical frame and one Chair44 frame, respectively, the worst-case adaptive counts are 21 and 20, and the fixed-address counts are 42 and 40. These figures count oriented phase readings with the orbital means already supplied.

<a id="mirror-arc-octant-orbit-calibration-area-gain"></a>

**When the total clock reading is weighted by solid angle, which triple should be inferred from it?** `MODEL / COMPUTED` In the [one-frame real-clock experiment](#mirror-arc-octant-chair-orbit-clock-offsets), suppose the oriented differences, the clock at fixed address $333$ and the weighted total are exact. Use its mean $c_j$ to calibrate each triple. The axis cycle preserves spherical area, so the three addresses in any triple have equal areas. Write $m_j$ for the triple's fraction of the root octant's solid angle, and $M$ for the total mass of all triples. Measure each mean except $c_k$ directly, with arbitrary errors of absolute value at most $\epsilon$. Reading a single clock and converting it to the mean using the known differences has the same error.

Subtracting the fixed address's contribution and the other weighted readings from the total, then dividing by $m_k$, yields worst-case absolute error $\epsilon(M-m_k)/m_k$ on $c_k$. Direct-reading errors of the same sign attain this bound. At fixed observed data, take all other true means to one end of their error intervals, then to the other end, adjusting $c_k$ to keep the total in each case. These two feasible assignments give the corresponding lower bound for every estimator. The triple of largest mass should therefore be inferred from the total. With equal weights per address, omitting any of the 21 triples gives error gain 20.

With root solid-angle weights the unique optimal triple is $300,311,322$. Its total mass is approximately $0.1010267391$, the mass of fixed address $333$ is approximately $0.02554533258$, and the error gain is approximately $8.64551242$. To reproduce the ranking, take the lexicographically first word from each triple and compute its three columns $a,b,c$ using the [ordered cell subdivision](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-octant-cyclic-gate-acceptance). The tangent of half its solid angle is $s=\det(a,b,c)/(\|a\|\|b\|\|c\|+(a\cdot b)\|c\|+(b\cdot c)\|a\|+(c\cdot a)\|b\|)$. Bound each integer square root $\sqrt n$ in the denominator between $10^{-12}\lfloor\sqrt{10^{24}n}\rfloor$ and that value plus $10^{-12}$, treating the product of three norms as the square root of one integer. Among the 21 representatives, $300$ gives $s>0.02645490$, and all other 20 give $s<0.02633405$. The mass of a triple is $12\arctan(s)/\pi$, strictly increasing in $s$. The error gain here depends on the weighting and on which total the observer retains.

<a id="mirror-arc-octant-triplet-clock-wrap-gap"></a>

**Can three cosines detect a full turn when a direct edge is compared with two successive edges?** `MODEL / ARGUED` In the [three-clock zero-phase experiment](#mirror-arc-octant-three-clock-spectral-signs), allow the clock phases initially to be given on a circle. Take the principal arguments along the three oriented short edges around the triangle. Let $d_1,d_2,d_3$ be their magnitudes, all strictly below $\pi$. The principal arccosines of the three edge readings give these magnitudes. Since the phases close on the circle, the signed principal arguments add to $2\pi n$ for $n\in\{-1,0,1\}$. Write $L=\max_i d_i$ and let $T$ be the sum of the other two. For $n=0$ the positive and negative arguments cancel, forcing $T=L$, including the all-zero case. For $|n|=1$ all three arguments must have the same sign, so $T=2\pi-L$. Thus $T<\pi$ identifies additive real short-edge clock differences, and $T>\pi$ identifies one full turn along the three short edges. Reversing every sign preserves every cosine and reverses $n$. For example, when all three lengths are $2\pi/3$, every cosine is $-1/2$ and the signed short-edge arguments make one turn back to the original phase.

Suppose the instrument has a known margin $d_i\le\pi-\delta$, where $0<\delta\le\pi/3$. Then $T\le\pi-\delta$ at zero winding and $T\ge\pi+\delta$ at unit absolute winding. Perturb each angle magnitude by an error of absolute value at most $\epsilon$, and add the two smallest measured values. Their sum is the minimum of the three pair sums. It changes by at most $2\epsilon$ even when the order of the angles changes. A threshold of $\pi$ therefore identifies the winding class for $\epsilon<\delta/2$.

The error radius $\delta/2$ is sharp. Take $(\pi-\delta,(\pi-\delta)/2,(\pi-\delta)/2)$ and $(\pi-\delta,(\pi+\delta)/2,(\pi+\delta)/2)$. Each triple is realized on the circle by concatenating signed edges. The first has signs giving sum zero and the second has all positive signs with sum $2\pi$. Both satisfy the margin. Their coordinatewise midpoint is a single possible record with maximum error $\delta/2$ in either case. Every rule using only the three angle magnitudes can therefore be confused at that radius. The error here is measured in radians after taking the arccosine.

<a id="mirror-arc-octant-three-clock-raw-cosine-gap"></a>

**How much error in the detector's raw cosines can hide a full turn?** `MODEL / ARGUED` Use the [three-short-edge winding experiment](#mirror-arc-octant-triplet-clock-wrap-gap) with each phase length at most $\pi-\delta$, where $0<\delta\le\pi/3$. Perturb each of the three labeled cosines by a real error of magnitude at most $\eta$. In the maximum-coordinate norm, the least distance between an exact zero-winding record and an exact unit-winding record is $D=\cos\delta-\cos(2\delta)$. Errors strictly below $D/2$ per edge allow guaranteed discrimination. At $D/2$ two different winding classes can produce the same record.

Sort the zero-winding lengths as $a\le b\le c$ and the unit-winding lengths as $A\le B\le C$. Sorting the two cosine triples cannot increase their maximum-coordinate distance, so a lower bound after sorting also applies to every original label pairing. The two classes satisfy $a+b=c\le\pi-\delta$ and $A+B=2\pi-C\ge\pi+\delta$, respectively. Thus at least one of $A-a$ and $B-b$ is at least $\delta$. Every length $x$ in the unit-winding triple lies in $[2\delta,\pi-\delta]$, since the other two sum to at most $2(\pi-\delta)$. On the corresponding coordinate the cosine gap is at least
$$
\cos(x-\delta)-\cos x
=2\sin(\delta/2)\sin(x-\delta/2)
\ \ge\ 2\sin(\delta/2)\sin(3\delta/2)=D.
$$
Take the zero-winding lengths $(\delta,\pi-2\delta,\pi-\delta)$ and the unit-winding lengths $(2\delta,\pi-\delta,\pi-\delta)$. Both can be realized by composing short edges on the circle. The first two corresponding cosines differ by exactly $D$, and the third ones coincide. The coordinatewise midpoint of the two cosine records attains ambiguity at half the distance.

A decoder can use the detector error bound directly. Add $\eta$ to each measured cosine, clamp to $[-1,1]$ and take the arccosine to obtain a lower bound on each true angle. Classify the record as unit winding if the two smallest lower bounds sum to more than $\pi-\delta$. For a zero-winding sample their sum is at most $\pi-\delta$. If $2\eta<D$, each lower bound in a unit-winding sample exceeds its true length minus $\delta$, making the sum exceed $\pi-\delta$. For example, $\delta=\pi/6$ gives the critical raw-cosine error $(\sqrt3-1)/4$. At small margin $D/2=3\delta^2/4+O(\delta^4)$, while the critical error measured in radians is $\delta/2$. The choice of the measured quantity changes the scale of distinguishable errors.

<a id="mirror-arc-octant-lift-error-checkpoints"></a>

**After the spatial rotation closes, how accurately must each lifted edge be recorded to read one full turn?** `MODEL / ARGUED` Interpret the [three principal phase edges](#mirror-arc-octant-triplet-clock-wrap-gap) as rotations about a common axis $I$, with $I^2=-1$. Continuous lifting from the identity along a short edge gives the unit quaternion $q(\alpha)=\cos(\alpha/2)+I\sin(\alpha/2)$ for angle $\alpha$. When the signed principal angles sum to $2\pi n$, their product is the central sign $(-1)^n$. This sign is the discrepancy between the product of the two lifted edges and the lift of the direct short edge. Quaternion conjugation on spatial vectors gives the same rotation for both signs. A sign-sensitive spin reading distinguishes them. The model uses a common continuous lift convention and interprets the spectral phase as a spatial rotation angle about the specified axis. [Spinor closure in §30.8](https://github.com/the-omega-institute/trureturing-books/blob/971209d083bfbacec979abf4887688076eaea8d2/books/quantum-geometry/en/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md) · [Bilateral rotors in §38.18](https://github.com/the-omega-institute/trureturing-books/blob/971209d083bfbacec979abf4887688076eaea8d2/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)

Now allow different rotation axes. Suppose the ordered product of $k\ge3$ true lifted edges is known to be $+1$ or $-1$. Record a unit quaternion on each edge, measuring its error by arc distance $d(p,q)=\arccos\operatorname{Re}(\bar p q)$ on the unit three-sphere. Left and right multiplication by a unit quaternion both preserve this distance. Replacing one factor at a time and applying the triangle inequality bounds the product error by the sum of the edge errors, including for noncommuting factors. If every edge error is strictly below $\pi/(2k)$, the measured product lies in the open hemisphere of the true central sign. The sign of its real part recovers that sign.

The boundary is attained in the common-axis subgroup. In the first assignment every true edge is $1$. In the second every edge is $\exp(I\pi/k)$. Their products are $+1,-1$, respectively, and the individual spatial angles in the second assignment are $2\pi/k<\pi$. The common record $\exp(I\pi/(2k))$ on every edge satisfies an error bound of $\pi/(2k)$ in both cases. At this radius every decoder can be confused. For three edges the sharp radius in spinor arc distance is therefore $\pi/6$. If each triple of edges in $r$ frames closes separately as a spatial rotation, one may recover each frame's central sign and multiply them. Per-edge error strictly below $\pi/6$ then suffices for every frame count. If only the final spatial rotation of all $3r$ edges is known to close, the sharp uniform guarantee over that larger model class requires per-edge error below $\pi/(6r)$.
