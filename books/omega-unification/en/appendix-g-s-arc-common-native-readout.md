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

<a id="mirror-arc-pure-gate-one-sided-prime-rh"></a>

**Can a one-sided calibration of a prime-power window still identify the critical line?** Use the [quantitative geometric tail](#mirror-arc-gate-tail-prime-power-window-error) $S_n=\Pr(T>n)$, the chance that one uniformly sampled root-sphere direction passes the first $n$ integer gates. Write $C=C_\Omega>0$. Set $W(x)=\sum_{x<n\le2x}\Lambda(n)S_n$. The inputs are spherical area, divisibility and the prime-power weights. The survival law itself requires no spectral bright-port calibration.

The book's [classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) gives $W(x)=C/(2x)+O(x^{-3/2}\log^2x)$ through the preceding Chebyshev estimate. Conversely, either one-sided bound rules out zeros strictly to the right of the critical line. Precisely, take fixed $A>0$ and $X_0\ge2$ such that one of the following holds for every real $x\ge X_0$: $W(x)-C/(2x)\le Ax^{-3/2}\log^2 x$ or $W(x)-C/(2x)\ge-Ax^{-3/2}\log^2 x$. Keep the same side for every window. Finite measurements test this bound over their observed range.

Let $G(s)=\sum_{n\ge1}\Lambda(n)S_n n^{-s}$. The geometric error $S_n=Cn^{-2}+O(n^{-8/3}\log^4 n)$ as $n\to\infty$ gives $G(s)=-C\zeta'(s+2)/\zeta(s+2)+E(s)$, with $E$ holomorphic on $\Re s>-5/3$. Since $n$ enters the window exactly for $n/2\le x<n$, on $0<\Re w<1$ one has

$$
\int_0^\infty W(x)x^{w-1}\,dx=M(w)G(-w),\qquad M(w)=\frac{1-2^{-w}}w .
$$

The factor $M$ has no zeros on $\Re w>0$. At $w=1$ the principal term of $G(-w)$ is $C/(1-w)$. Since $M(1)=1/2$, the pole cancels against the tail transform of $C/(2x)$. Integrating $W$ over a finite initial interval gives an entire function because $W$ vanishes near zero. For real $1<w<3/2$, $\zeta(2-w)$ is nonzero, as follows from positivity of the alternating eta series for $0<u<1$ and $\zeta(u)=\eta(u)/(1-2^{1-u})$.

Choose the sign so that $F(x)=Ax^{-3/2}\log^2 x\pm(W(x)-C/(2x))$ is nonnegative for $x\ge X_0$. The preceding formula gives the tail Mellin transform a local holomorphic continuation at every real $0<w<3/2$. The envelope integral has its only possible pole at $w=3/2$. Positivity extends actual convergence throughout $\Re w<3/2$. Indeed, if its upper real abscissa is $\alpha<3/2$, at a real point just below $\alpha$ the Taylor coefficients are the nonnegative integrals $\int F(x)x^{w-1}(\log x)^j dx/j!$ over the tail. Holomorphy near $\alpha$ lets that Taylor series reach a point beyond $\alpha$, where monotone convergence now gives convergence of the original integral as well. This is the one-sided Landau argument for the stated observable.

Any nontrivial zero $\rho$ with $\Re\rho>1/2$ would give $w=2-\rho$ in $1<\Re w<3/2$. The logarithmic derivative has a nonremovable pole there, $E(-w)$ is holomorphic there, and $M(w)$ is nonzero. This contradicts holomorphy of the nonnegative tail transform in that region. Symmetry of the completed zeta function about $1/2$ places all nontrivial zeros on the line. The converse describes an observable characterization of the registered theorem.

<a id="mirror-arc-surviving-angle-spin-three-residues"></a>

**If only the spherical direction and the current integer quaternion are recorded, can these identify the frame modulo three?** In the [conditional direction law](#mirror-arc-conditioned-direction-atoms), sample the root direction once and condition on $T>r$. Write $Q_r$ for the signed quaternion after frame $r$. The address $312$ has columns $(3,2,3),(3,1,2),(2,1,1)$ and determinant two. Its first output is $Q_1=-j$. Every $000$ frame applies $R(Q)=uQ\bar u$ with $u=(1-i-j-k)/2$, $u^3=-1$ and $R^3$ the identity. Appending $000$ frames to this prefix cycles the outputs through $-j,-i,-k$. The mirror address $321$ gives $+j,+i,+k$. [Bilateral gate and bit conventions](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)

**Reading the final state without the address.** End the prefix $p$ at the most recent frame other than $000$, taking the empty prefix if every frame has been $000$. Write $m=|p|$, let $q_p$ be the quaternion at that point, and set $x_p=B_pe_1/\|B_pe_1\|$. For $T>r$ the possibilities for $p$ are disjoint and exhaustive. With $p$ fixed the remaining $r-m$ frames are all $000$ and $Q_r=R^{r-m}(q_p)$. Multiplying that cell's unconditional probability by $r^2$ gives limit $c_p=|\det B_p|/(9\pi\|B_pe_1\|^3)$. All $c_p$ sum to $C_\Omega$. After normalization each discrete prefix probability converges pointwise to $c_p/C_\Omega$. The limits sum to one, yielding convergence of the prefix probabilities in total variation. For any fixed $p$ the cell shrinks to $x_p$. Thus along $r\equiv\ell\pmod3$ the conditional joint law of direction and final state converges weakly to

$$
\frac1{C_\Omega}\sum_p c_p\,\delta_{(x_p,\,R^{\ell-m}q_p)}.
$$

To distinguish the three limits by angle, one must account for every prefix leading to the target ray. The lab array lists the three corners in parent-vertex order $a,b,c$, followed by the center with ordered columns $(b+c,c+a,a+b)$. Use that array order for labels. Section 30.7 supplies the primitive edge sums and conforming subdivision. [Four ordered matrices in the lab](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/viz/octant-taiji-sphere-nesting-sandbox/main.js#L548-L561) Enumerate the 32 accepted three-digit addresses in this convention. Only $312$ has first column $(3,2,3)$. Any deeper entrance ends in one of the 31 accepted frames other than $000$. Each such relative matrix has at least two positive entries in its first column. The new first ray is therefore a strictly positive combination of at least two parent vertices and cannot equal a parent vertex. The target is already a vertex of the depth-three mesh. Subsequent conforming subdivisions retain it, and every cell containing it has it as a vertex. Thus no deeper entrance contributes the target. The same check singles out $321$ for $(3,3,2)$. This exclusion uses matching primitive edge sums on shared edges and the finite three-digit enumeration.

Let $x=(3,2,3)/\sqrt{22}$. Use a continuous angular response centered on $x$, for example $f_\epsilon(v)=\max(0,1-\|v-x\|/\epsilon)$, and record the gated indicators $\mathbf1_{Q_r=-j},\mathbf1_{Q_r=-i},\mathbf1_{Q_r=-k}$. First send $r$ to infinity through one residue class and then send $\epsilon$ to zero. At residues $1,2,0$ the respective channels $-j,-i,-k$ alone retain the positive reading $2/(9\pi\,22^{3/2}C_\Omega)$. This experiment uses conditional sampling, one angular aperture and the final quaternion. Its period comes from an integer conjugation gate. Converting the frame count to proper time requires a separate clock calibration.

<a id="mirror-arc-octant-spin-prime-three-character"></a>

**Which prime powers reach the three final quaternion states of one gate history?** Start at integer seed $1$, request $312$ first, then request $000$ every frame. The first frame gives $-j$. Subsequent gates conjugate by $u=(1-i-j-k)/2$, cycling the outputs through $-j,-i,-k$ at frame indices $n\equiv1,2,0\pmod3$, respectively. Weight the specified cell by its original spherical area fraction $w_n$. The first columns are $a=(3,2,3),b=(3,1,2),d=(2,1,1)$. Frame $n$ has columns $a,b+3(n-1)a,d+3(n-1)a$, with determinant two. [Gate encoding and reflection](#mirror-arc-interleaved-octant-gate-domain)

The solid angle is $2\arctan(\det B/D)$, where $D$ sums the product of the three norms and each pairwise inner product times the remaining norm. Thus $D=36n^2\|a\|^3+O(n)$. Normalizing by the root area $\pi/2$ gives $w_n=cn^{-2}+O(n^{-3})$ with $c=2/(9\pi\,22^{3/2})$. Define $H_\ell(s)=\sum_{n\ge1,\ n\equiv\ell\pmod3}\Lambda(n)w_n n^{-s}$. The von Mangoldt weight is $\log p$ for $n=p^j,\ j\ge1$, and zero elsewhere. Write $z=s+2$ and let $\chi$ be the nonprincipal real character modulo three. Logarithmic differentiation of the Euler products on $\Re s>-1$ gives

$$
H_1+H_2=c\left(-\frac{\zeta'(z)}{\zeta(z)}-\frac{\log 3}{3^z-1}\right)+E_+(s),\qquad
H_1-H_2=-c\frac{L'(z,\chi)}{L(z,\chi)}+E_-(s).
$$

The errors $E_\pm$ are holomorphic on $\Re s>-2$ by the coefficient bound $O(n^{-3}\log n)$, giving meromorphic continuation there. At $s=-1$ the sum has residue $c$ and the difference is holomorphic since $L(1,\chi)=\sum_{j\ge0}(1/(3j+1)-1/(3j+2))>0$. Each positive port has residue $c/2$. A nontrivial zero of multiplicity $m$ gives the corresponding sum or difference residue $-cm$ at the translated point. The book's [classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) places the translated zeta zeros of the sum at $\Re s=-3/2$. For the difference the [separate frozen primitive Dirichlet zero result](lean:D5/S3/Zeros/GRH.LFunction_eq_zero_re_of_isPrimitive) places the translated $L$ zeros on the same line, since the nonprincipal character modulo three has conductor three.

The third port receives only frame indices $3^j$. Thus $H_0=c\log3/(3^{s+2}-1)+E_0(s)$, initially on $\Re s>-2$. The error is $\sum_{j\ge1}O(3^{-3j})3^{-js}$ and is holomorphic on $\Re s>-3$. On this domain the third port has poles at $-2+2\pi i k/\log3$ for $k\in\mathbb Z$, each with residue $c$. Enumerating actual prime powers on $10000<n\le20000$ and multiplying the port sums by $10000$ gives $0.00016878934,\ 0.00017258210,\ 0.00000001944$. The third port sees only $19683=3^9$. Prime-power weights were assigned to integer frame indices. The geometric weights come directly from the original vertex rays.

<a id="mirror-arc-octant-frame-origin-area-residual"></a>

**Can a change of frame origin turn the spherical area of a fixed gate history into an exact inverse square?** Use the history $312$ followed by $000$ frames from the [three prime-power readings](#mirror-arc-octant-spin-prime-three-character). Let $w_n$ be the area of its frame-$n$ cell as a fraction of the root octant, and put $c=2/(9\pi\,22^{3/2})$. Among constant translations, only $t=n-26/33$ eliminates the cubic term. In that coordinate the area still has the expansion

$$
w_n/c=t^{-2}-\frac{5}{17424}t^{-4}+O(t^{-5}).
$$

Project from the sphere center to the tangent plane at the unit direction of $a=(3,2,3)$, using the point of tangency as origin. Write $A=a\cdot a=22$, $b=(3,1,2)$, $d=(2,1,1)$, and let $P$ project orthogonally onto $a^\perp$. Each ray through the sphere center cuts the plane in one point for this cell. Its three vertices map to $0,\ v_b/(n-\alpha),\ v_d/(n-\beta)$ with $v_x=Px/(3\sqrt A)$, $\alpha=1-a\cdot b/(3A)=49/66$, and $\beta=1-a\cdot d/(3A)=55/66$. These follow from the frame-$n$ columns $a,b+3(n-1)a,d+3(n-1)a$. The planar triangle area is proportional to $1/[(n-\alpha)(n-\beta)]$. Its cubic term determines the shift $\delta=(\alpha+\beta)/2$ uniquely. Setting $h=(\beta-\alpha)/2=1/22$ gives the translated denominator $t^2-h^2$.

To recover spherical area, multiply the planar area element by $(1+\|y\|^2)^{-3/2}$. The uniform area average of $\|y\|^2$ over the triangle with vertices $0,v_b,v_d$ is $(\|v_b\|^2+v_b\cdot v_d+\|v_d\|^2)/6$. The three inner products are $19/4356,11/4356,11/4356$, respectively. Since the two edges of the shrinking cell are $t^{-1}v_x+O(t^{-2})$, the spherical area element contributes $-41/17424$ to the relative second-order coefficient. The planar denominator contributes $h^2=36/17424$. Their sum gives the fourth-order coefficient displayed above. Direct evaluation of the solid-angle formula gives $t^4(w_n/c-t^{-2})$ about $-0.00028654044$ and $-0.00028695634$ at $n=100$ and $10000$, respectively. This test uses integer gates and spherical area. Reading the discrete frames as an observer's proper time requires a clock model.

## Geometric prerequisites

<a id="mirror-arc-gate-tail-prime-power-window-error"></a>

**When the stopping tail is sampled at prime-power depths, is the geometric approximation precise enough for the prime-counting error bound?** In the [single-parent-direction protocol](#mirror-arc-spherical-gate-tail-coefficient) put $S_n=\Pr(T>n)$ and $C_\Omega=\lim n^2 S_n$. The von Mangoldt weight $\Lambda(n)$ equals $\log p$ at a prime power $p^k$ and zero elsewhere. To use $C_\Omega/n^2$ in a window $X<n\le2X$, first bound the cost of that substitution.

At the start of each run of corner frames $000$ the ratio of any two of the heights $h_0,h_1,h_2$ is at most $16$. Let $x_i$ be the three vertices normalized to the planar simplex. After $k$ corner frames the second and third vertices are $(3kh_0x_0+h_jx_j)/(3kh_0+h_j)$ for $j=1,2$. Both lie within $O(1/k)$ of $x_0$ uniformly. The normalized spherical density $J(x)=1/(\pi\|x\|^3)$ is positive, bounded and Lipschitz on the compact simplex. Replacing it by $J(x_0)$ throughout this corner cylinder incurs relative error $O(1/k)$. The exact planar conditional area $h_1h_2/((h_1+3kh_0)(h_2+3kh_0))$ also equals $h_1h_2/(9h_0^2k^2)$ times $1+O(1/k)$. Both estimates are uniform over starting cells.

Let $L_i$ be the length of run $i$, including its terminating frame, and set it to zero for an unreached run. Let $c_i$ be the contribution to $C_\Omega$ from all starts of run $i$. Taking $k=\lfloor x\rfloor$ for real $x\ge2$ gives $\Pr(L_i>x)=c_i x^{-2}(1+O(1/x))$ with $\sum_i c_i=C_\Omega$. Both the probability of reaching run $i$ and $c_i$ decay geometrically in $i$, by the planar lower bound on immediate failure at each start and bounded spherical density. Conditional on a full starting history the spherical tail is also uniformly $O(x^{-2})$. Thus the probability that distinct runs exceed thresholds $a,b\ge2$ is $O(a^{-2}b^{-2})$. Condition at the start of the later run, where the earlier length is already known.

`ARGUED` Take $N=\lceil A\log n\rceil$ with $A$ large enough that the probability of reaching run $N+1$ and $\sum_{i>N}c_i$ are both $O(n^{-4})$. Set $h=n^{1/3}$. If the sum of at most $N$ runs exceeds $n$ but the longest run is at most $n-Nh$, the longest is at least $n/N$ and some other run exceeds $h$. Summing over at most $N^2$ ordered pairs bounds the probability of this event by $O(N^4n^{-2}h^{-2})$. Conversely a run exceeding $n$ suffices for survival to $n$. Subtracting pairwise overlaps among the first $N$ such events costs $O(N^2n^{-4})$. Bound the total tail from below and above by the one-run sums at $n$ and $n-Nh$ with these errors. The leading terms at the two thresholds differ by $O(Nh/n^3)$. It follows that
$$
S_n=\frac{C_\Omega}{n^2}+O\!\left(n^{-8/3}\log^4 n\right).
$$

With the book's [classical Riemann hypothesis](lean:D5/S3/Zeros/GRH.riemannHypothesis) as spectral input, the von Koch estimate gives $\psi(x)=\sum_{n\le x}\Lambda(n)=x+O(\sqrt x\log^2 x)$. Apply partial summation with weight $n^{-2}$. The main integral is $\int_X^{2X}t^{-2}\,dt=1/(2X)$, and the endpoint and integrated errors are $O(X^{-3/2}\log^2 X)$. Substituting the geometric tail costs a further $O(X^{-5/3}\log^4 X)$ because the total prime-power weight in the window is $O(X)$. Consequently
$$
\sum_{X<n\le2X}\Lambda(n)S_n=\frac{C_\Omega}{2X}+O\!\left(X^{-3/2}\log^2 X\right).
$$
Depth here is an ordinary integer, and the weight applies to the spherical probability of surviving the entire address. The error comparison applies to this window and observation protocol.


The quantitative remainder also locates arithmetic poles for the actual survival sequence. Put $G(s)=\sum_{n\ge1}\Lambda(n)S_n n^{-s}$. On $\Re s>-1$ the logarithmic derivative of the Euler product gives
$$
G(s)=-C_\Omega\frac{\zeta'(s+2)}{\zeta(s+2)}+E(s).
$$
Since $\Lambda(n)\le\log n$, the geometric error makes the series for $E$ absolutely and locally uniformly convergent in $\Re s>-5/3$. Thus $G$ extends meromorphically there. The residue at $s=-1$ is $C_\Omega$, and each nontrivial zero $\rho$ gives residue $-C_\Omega\operatorname{ord}_\rho\zeta$ at $s=\rho-2$. Classical RH places all these shifted zeros at $\Re s=-3/2$, inside the region of analyticity of the remainder.

<a id="mirror-arc-spherical-gate-tail-coefficient"></a>

**Which spherical vertices contribute the leading probability of a long accepted history?** Use the [first-rejection experiment](#mirror-arc-admissible-octant-area-stopping-moments). Sample one uniform direction on the original octant. Let $T$ be the first rejected frame and $S_r=\Pr(T>r)$. Group consecutive $000$ frames with the following frame that ends their run. An entrance prefix $p$ is the empty root or any accepted history ending in a successful frame other than $000$. Let $B_p$ denote its integer column matrix in root coordinates and $a_p$ its first column. The tail has leading coefficient

$$
\lim_{r\to\infty}r^2 S_r
=C_\Omega=\sum_p\frac{|\det B_p|}{9\pi\|a_p\|^3}.
$$

**One fixed entrance.** Normalize each ray by its coordinate sum onto the root plane $x+y+z=1$. If the column heights are $\alpha,\beta,\gamma$, a further $k$ frames of $000$ increase the last two heights by $3k\alpha$. The resulting cell occupies fraction $|\det B_p|/(\alpha(\beta+3k\alpha)(\gamma+3k\alpha))$ of the root simplex. It shrinks to $x=a_p/\alpha$ as $k\to\infty$. The density of uniform spherical measure relative to normalized planar measure is $1/(\pi\|x\|^3)$, continuous and bounded above and below by positive constants on the simplex. Multiply by $k^2$ the unconditional probability of reaching entrance $p$ and then seeing at least $k$ consecutive $000$ frames. Its limit is the displayed summand. Frame $k+1$ after this entrance may also equal $000$. The closing frame increases the run length by one.

**Why can the entrance contributions be added?** In order of appearance let $Z_i$ be the run lengths, using zero for an unreached run. Then $T=\sum_i Z_i$ almost surely. For each of the 31 accepted frames other than $000$, every output column has at least two positive entries, giving the uniform bound on the ratio of entrance heights proved above. The conditional area formula and the bounded density ratio give a constant $M$ such that $\Pr(Z_i>x\mid\text{given entrance})\le M/(1+x)^2$ uniformly over the history. At each entrance immediate rejection has probability uniformly bounded below. Consequently the probability of reaching run $i$ is at most $q^{i-1}$ for some $q<1$. The possible entrances of run $i$ are disjoint and the conditional tail bound permits passage of the limit through their sum. Its coefficient is bounded by $Mq^{i-1}$.

First keep $N$ runs. At entrance $j$ each earlier $Z_i$ is known, so for $i<j$ the probability that both exceed $x$ is $O((1+x)^{-4})$. Fix $0<\eta<1$. If their sum exceeds $r$, one length exceeds $(1-\eta)r$ or at least two exceed $\eta r/N$. A single length exceeding $r$ suffices for the converse bound. Apply the two-run estimate and let $\eta\downarrow0$ to obtain the sum of the individual coefficients for fixed $N$. If the remaining lengths total more than $\eta r$, some $Z_{N+j}$ exceeds $\eta r/[j(j+1)]$. A union bound shows that $r^2$ times this probability is at most $M\eta^{-2}q^N\sum_{j\ge1}q^{j-1}j^2(j+1)^2$. Taking $N\to\infty$ to remove the remainder and then $\eta\downarrow0$ gives the formula.

The entrances ending at depths zero through three frames contribute approximately $0.035368,0.077469,0.037167,0.016589$, with partial sum approximately $0.166592$. For the area-weighted bright readout $V_r$, the largest cell solid angle at depth $3r$ tends to zero, so $r^2V_r\to P_\infty C_\Omega$. Writing $H(s)=\sum V_r64^{-rs}$ gives $H(0)-H(\sigma)\sim P_\infty C_\Omega(\log64)\sigma\log(1/\sigma)$ as $\sigma\downarrow0$. Put $t=\sigma\log64$. For $r\le1/t$ expand $1-e^{-tr}=tr+O((tr)^2)$. Above $1/t$ the $r^{-2}$ tail contributes $O(t)$. This yields the leading term, with positivity and limit comparison allowing $V_r$ in place of a constant times $r^{-2}$.

<a id="mirror-arc-admissible-octant-area-stopping-moments"></a>

**With parent-sphere area sampling, how many frames elapse before the first integer gate fails?** `MODEL` Draw one uniform direction in the first spherical octant and descend into the successive cells containing it. Each frame has three quaternary digits. Send their high and low bits to the inner and outer trigram, respectively, starting from the integer quaternion seed $1$. After any successful frame the state is still a signed coordinate unit. The $32$ admissible addresses have an even total number of digits $1,2$. Shared edges have zero area. Let $T$ be the index of the first failure, starting at one, and put $S_r=\Pr(T>r)$. [Ordered quadtree subdivision](https://github.com/the-omega-institute/trureturing-books/blob/75dadc00d8419d744a9886fa3eb49778157bf5f2/books/quantum-geometry/viz/octant-taiji-sphere-nesting-sandbox/main.js#L549-L565) · [Parity criterion for the integer register](ch03-s04-s11-composable-smoothing-windows.md)

First draw a point uniformly on the planar simplex $\sum x_i=1,\ x_i\ge0$. Write the three integer vertex rays of a parent as matrix columns and take their respective coordinate sums as the heights $h=(h_0,h_1,h_2)$. For a child matrix $D$ with columns $v_i$, normalizing each vertex by its height gives the ratio of child to parent triangle areas
$$
\frac{\det D\,h_0h_1h_2}{(h\cdot v_0)(h\cdot v_1)(h\cdot v_2)}.
$$
At the root all heights are equal. A corner choice gives $(a,a+b,a+c)$ up to permutation, and a central choice gives the three pairwise sums. These rules preserve the triangle inequalities between heights. If $M$ is the largest height, the second largest is at least $M/2$.

Every successful frame other than $000$ brings the ratio of largest to smallest height to at most $16$. In each of these other $31$ frames every column of the child matrix has at least two positive components. To retain an original coordinate-axis ray one must follow its unique corner child at every subdivision. This gives only $000,111,222$, of which $111,222$ fail. Starting from unit columns, addition at most doubles the maximum coordinate sum at each subdivision, so the sum in any frame column is at most eight. Each new height therefore lies in $[M/2,8M]$. The root and the end of every such successful frame both give starting points with height ratio at most $16$.

`ARGUED` From each starting point count consecutive $000$ frames and include the first subsequent frame of a different address in this run. If that last frame fails, stop. If it succeeds, start a new run. At each starting point the planar conditional probability of an immediate $111$ is $h_0h_2/((h_0+3h_1)(h_2+3h_1))\ge\delta=49^{-2}$. The probability of reaching run $i$ is thus at most $(1-\delta)^{i-1}$. The conditional probability that the first $k$ frames of a run are all $000$ is
$$
\frac{h_1h_2}{(h_1+3kh_0)(h_2+3kh_0)}\le\frac{16^2}{9k^2},\quad k\ge1 .
$$
The corner shear adds three times the same height at each frame. An infinite run has conditional probability zero. The run length $L_i$, including its last frame, satisfies $\Pr(L_i>x\mid\text{start and previous history})\le114/x^2$. For $x\ge2$ take $k=\lfloor x\rfloor\ge x/2$. For $0<x<2$ use the probability bound one.

Take $a_i=1/(i(i+1))$, whose sum is one. If $T>r$, some run actually reached must satisfy $L_i>ra_i$. Hence for $r\ge1$ the planar probabilities obey
$$
(1+3r)^{-2}\le\Pr(T>r)\le
\frac{114}{r^2}\sum_{i\ge1}(1-\delta)^{i-1}i^2(i+1)^2 .
$$
The lower bound comes from $r$ consecutive $000$ frames at the root. The density under radial projection to the sphere is proportional to $\|x\|^{-3}$, with $1/\sqrt3\le\|x\|\le1$. The two areas differ by bounded positive factors, so on the sphere $S_r$ has matching upper and lower bounds of order $r^{-2}$. The identity $\mathbb E[T^q]=\sum_{r\ge0}((r+1)^q-r^q)S_r$ gives finite positive moments precisely for $0<q<2$. Following a single sampled parent direction throughout retains the conditioning imposed by all previous addresses.

<a id="mirror-arc-conditioned-direction-atoms"></a>

**What does a detector see when it records only directions that still pass the gates?** Sample a single uniform direction $U$ on the original octant, use seed $1$ and keep following its address. Condition on all integer gates passing through frame $r$, written $T>r$. For any continuous angular response $f$,

$$
\lim_{r\to\infty}\mathbb E[f(U)\mid T>r]
=\frac{1}{C_\Omega}\sum_p
\frac{|\det B_p|}{9\pi\|a_p\|^3}\,
f\!\left(\frac{a_p}{\|a_p\|}\right).
$$

Here $p$ ranges over the empty prefix and accepted prefixes ending in a successful frame other than $000$, with $a_p=B_pe_1$. Contributions on the same ray add. Apply the [survival-tail coefficient argument](#mirror-arc-spherical-gate-tail-coefficient) to the nonnegative measure $f(U)d\Pr$ for $f\ge0$. At a fixed entrance the cell with at least $k$ more consecutive $000$ frames shrinks to $a_p/\|a_p\|$, multiplying that entrance's coefficient by the value of $f$ at this direction. The estimates for two long runs and for the remaining runs increase by at most the factor $\|f\|_\infty$. Apply this to the positive and negative parts of a general continuous $f$ and divide by $r^2\Pr(T>r)\to C_\Omega$.

At each finite $r$ the conditional law has a density with respect to spherical area. Its limiting law is concentrated on countably many integer rays, with convergence understood through continuous detector readings. The empty prefix contributes mass $1/(9\pi C_\Omega)$ at $e_1$. For a nonempty entrance the first column of its last frame uses a positive combination of at least two distinct parent columns. Those columns are nonnegative and linearly independent, so their combination cannot lie on a root coordinate axis. Thus the empty prefix gives the full mass at $e_1$, and the other two axes $e_2,e_3$ have zero singleton mass. At every finite frame the probability of sampling exactly $U=e_1$ is still zero. Point tests and finite-resolution observations can therefore be distinguished experimentally in the model.

Shrink the aperture with frame depth. Write $y=u_2/u_1,\ z=u_3/u_1$, taking $y+z=+\infty$ on $u_1=0$. Measure $y+z\le\lambda/r$ at fixed $\lambda\ge0$. The entire cell of $r$ consecutive $000$ frames in this chart is the triangle $y+z\le1/(3r)$, $y,z\ge0$. The spherical area density is $(1+y^2+z^2)^{-3/2}$, normalized by root solid angle $\pi/2$. For $0\le\lambda\le1/3$ every direction in the aperture passes. Rescaling area gives unconditional mass asymptotic to $\lambda^2/(\pi r^2)$ for $\lambda>0$ and zero for $\lambda=0$. A larger aperture contains the repeated-corner cell and eventually fits within any fixed closed cap around $e_1$. Apply the closed-set bound for weak convergence and then shrink the fixed cap to the point. This gives

$$
\lim_{r\to\infty}\Pr\!\left(y+z\le\lambda/r\mid T>r\right)
=\frac{\min(\lambda,1/3)^2}{\pi C_\Omega}.
$$

For instance, increasing the resolution parameter $\lambda$ from $1/6$ to $1/3$ quadruples the limiting count rate. Increasing it again to $1/2$ already yields the full limiting mass at $e_1$ under this scaling. This directional statistic depends jointly on gate selection and angular resolution.

<a id="mirror-arc-interleaved-octant-gate-domain"></a>

**What does an integer gate read on two mirror cells?** Number the three corner children in §30.7 by $0,1,2$ and the central child by $3$. `MODEL` connects the two chapters by an explicit convention. Write each successive quaternary digit as $c_t=2a_t+b_t$ and assemble the three bits of $a$ into the inner trigram and those of $b$ into the outer one, in descent order. The lines of each trigram run from bottom to top with $1$ for a solid line. The six-prime register of §38.18 assigns $2,3,5,7,11,13$ to these six bits in order. The address $312$ gives inner Li $101$ and outer Dui $110$, with register $770$. The address $321$ swaps the trigrams and gives register $546$. [Four children](https://github.com/the-omega-institute/trureturing-books/blob/cd059a16cf576bd205c9a848e7ba6281abb4e9e9/books/quantum-geometry/viz/octant-taiji-sphere-nesting-sandbox/main.js#L548-L561) · [Trigrams and register](https://github.com/the-omega-institute/trureturing-books/blob/cd059a16cf576bd205c9a848e7ba6281abb4e9e9/books/quantum-geometry/viz/taiji-clifford-hopf-hexagram-fractran-sandbox/main.js#L315-L428)

Let the columns of $B_w$ be the integer vertex rays of the cell with address $w$. A parent $(p,q,r)$ gives the ordered central child $(q+r,r+p,p+q)$. Write $P$ for the matrix swapping coordinates two and three, and $\sigma$ for the digit permutation interchanging $1,2$. Each of the four child matrices obeys the mirror identity, hence $B_{\sigma w}=P B_w P^\top$ by cancellation of adjacent factors $P^\top P$. The two cells are reflections on the parent sphere and subtend the same unsigned solid angle. Form the quaternion $u_a=(1+(2a_1-1)i+(2a_2-1)j+(2a_3-1)k)/2$ and similarly $u_b$. The bilateral gate acts by $H_{ab}(q)=u_a q\bar u_b$. At $q=1$ the output for $312$ is $-j$, and the output for $321$ is $+j$. In general swapping the trigrams conjugates the quaternion $H_{ab}(1)$. These two outputs give the same projective unit quaternion. A readout retaining the spin sign can distinguish them. Relating the sign to interference requires a reference arm and a transport prescription.

Suppose the observer requests one gate per frame and accepts its output whenever all four coordinates are integers. Let $m$ count central choices and $d$ be the Hamming distance between the trigrams. Digit $0$ contributes weight $1$, digits $1,2$ contribute $y$ each, and digit $3$ contributes $x$. Thus $(1+2y+x)^3$ counts the addresses by $x^m y^d$. The integer determinant of the geometric cell is $2^m$. In the gate calculation $H_{ab}(1)$ is a Hurwitz unit with real part $1-d/2$. Its coordinates are integral precisely when $d$ is even, since a Hurwitz unit has either integral coordinates or four strictly half-integral coordinates. Keep the even powers of $y$ and set $y=1$. For $m=0,1,2,3$ the admissible address counts are $13,15,3,1$.

Starting at $1$, each admissible output belongs to the eight signed coordinate units. Conjugation by $u_a$ cycles signed imaginary axes, and right multiplication by a coordinate unit permutes the coordinates with signs. From $H_{ab}(q)=(u_a q\bar u_a)H_{ab}(1)$, exactly $32$ choices are again admissible from each signed coordinate unit. Hence $32^r$ ordered gate sequences satisfy the integer test at every step of $r$ frames. Starting at $2$, each output remains twice a Hurwitz unit, so all $64^r$ sequences pass. The two seeds represent the same direction. The scale kept in the quaternion coordinate register affects the set of possible descendants. These counts range over externally requested sequences. For a fixed priority-ordered program the first executable rule determines each step.


Refine the counts by the total number $K$ of central choices and the sum $D$ of Hamming distances in $r$ frames. From seed $1$, every signed coordinate state admits the same even-distance gates. The number of ordered histories in this class is
$$
[x^K y^D]\big((1+x)^3+12(1+x)y^2\big)^r .
$$
The factor in parentheses retains the even powers of $y$ in $(1+x+2y)^3$ separately for each frame. Seed $2$ admits all gates at each frame, giving $[x^K y^D]\,(1+x+2y)^{3r}$. For example, two frames of distance one have total distance two, yet seed $1$ halts at the first frame. Filtering before multiplication excludes these paths.

<a id="mirror-arc-octant-berry-dark-port-poles"></a>

**Do two phase readings of the same Berry loop produce the same real pole under prime-power sampling?** Close the [frame-$n$ spherical triangle of the fixed address](#mirror-arc-octant-frame-origin-area-residual) along its three short great-circle arcs. Choose the orientation for which the spin-$1/2$ Bargmann phase is the positive half solid angle $\phi_n=\pi w_n/4$. Here $w_n$ is the triangle area divided by the root octant area $\pi/2$. Model the readout with two equally weighted arms and a tunable reference phase. At quadrature read the normalized port difference $X_n=\sin\phi_n$. With zero reference phase read the dark-port probability $Y_n=(1-\cos\phi_n)/2$. Both readings use the same triangle and the same geometric phase. [Three-point Bargmann loop in Quantum Geometry §30.10](https://github.com/the-omega-institute/trureturing-books/blob/8b0b5f905ab602b1dfdc3934afa2cc6abe9530e5/books/quantum-geometry/en/ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md)

The previous area law $w_n=c n^{-2}+O(n^{-3})$ and the Taylor expansions at zero phase give
$$
 X_n=K_2 n^{-2}+O(n^{-3}),\quad Y_n=K_4 n^{-4}+O(n^{-5}),\qquad
 K_2=\frac{\pi c}{4}=\frac{1}{18\,22^{3/2}},\quad K_4=\frac{K_2^2}{4}.
$$
Set $Z_{2,n}=X_n,\ Z_{4,n}=Y_n$ and define $H_k(s)=\sum_{n\ge1}\Lambda(n) Z_{k,n}n^{-s}$ for $k=2,4$. On $\Re s>1-k$ the Euler product gives
$$
 H_k(s)=-K_k\frac{\zeta'(s+k)}{\zeta(s+k)}+E_k(s).
$$
The error series has terms bounded by a constant times $n^{-(\Re s+k+1)}\log n$, so $E_k$ is holomorphic on $\Re s>-k$. Both coefficient sequences are nonnegative in the chosen orientation. The Landau singularities on the real boundaries of convergence are $-1$ and $-3$, each a simple pole with residue $K_k$ in its respective series. Every nontrivial zero $\rho$ of multiplicity $m$ gives a pole at $s=\rho-k$ of residue $-m K_k$. The book's [frozen classical RH declaration](lean:D5/S3/Zeros/GRH.riemannHypothesis) places these poles on $\Re s=-3/2$ and $-7/2$, respectively. The two displacements differ by two on the same loop because one instrument responds to first order and the other to second order in the small phase. Using frame number as the integer argument of $\Lambda$ specifies the arithmetic sampling.

<a id="mirror-arc-octant-linear-readout-exit"></a>

**Can the same linear reading correspond to two gate histories that leave a cell one frame apart?** On the [tangent plane for the fixed gate history](#mirror-arc-octant-frame-origin-area-residual), write the central projection of a spherical direction as $y=\xi v_b+\eta v_d$. Consider directions inside the $312$ cell with $\xi,\eta>0$, away from frame boundaries. A direction remains inside the cell specified by $312$ followed by $n-1$ copies of $000$ at frame $n$ exactly when

$$
(n-\alpha)\xi+(n-\beta)\eta<1,\qquad
\alpha=49/66,\quad\beta=55/66.
$$

This is the intercept equation for the planar triangle in its two positive coordinates. Set $S=\xi+\eta$ and $q=\eta/S$. The last integer frame retaining that address is $\lfloor F\rfloor$, where $F=1/S+\alpha+(\beta-\alpha)q$. The boundary convention excludes integral $F$. After leaving this address a direction can enter another gate. The reading tests the first departure from the specified gate history.

For any integer $M\ge2$, fix $S=1/(M-26/33)$. Taking $q=1/4$ and $3/4$ gives $F=M-1/44$ and $M+1/44$, respectively. Both directions still occupy the specified cell at frame $M-1$. Only the second occupies it at frame $M$. Each spherical ray admits rational coordinates since multiplication by $\sqrt{22}$ gives the representative $a+(\xi Pb+\eta Pd)/3$. For example, at $M=8$ the common scalar reading is $33/238$, and the last frames retaining the address are $7$ and $8$. The example fixes the linear functional being read. It shows how the second angular coordinate can change an integer frame decision. To convert that difference into a clock difference one must specify how the paths are timed.

At a boundary, the last frame satisfying $n<F$ in the open triangle is $\lceil F\rceil-1$, and the last satisfying $n\le F$ in the closed cone is $\lfloor F\rfloor$. For integral $F$ these differ by one frame. Assignment of the ray to a particular address on a shared edge also depends on the tie rule.

The two directions admit a direct integer test. Set $D=33M-26$ and take representatives $r_-=2Da+(14,-9,-8)$ and $r_+=2Da+(12,-3,-10)$. In $B_n=[a,b+3(n-1)a,d+3(n-1)a]$, replace columns one, two and three in turn by $r_\pm$. The respective determinant triples are $(132(M-n)-3,33,11)$ and $(132(M-n)+3,11,33)$, with common denominator $\det B_n=2$. All six are positive at $M-1$. The first entries at $M$ are $-3,+3$, respectively, and both first entries are negative at $M+1$. A boundary control with $q=1/2$ gives the ray $2Da+(13,-6,-9)$ and the triple $(0,22,22)$ at frame $M$.

The first frame requesting a different three-digit address is one after the last retained frame. The [integer stopping frame $T$](#mirror-arc-octant-sphere-gate-lifetime) records the first divisibility rejection. In their last retained parent cells the rays have replacement determinants $(129,33,11)$ and $(3,11,33)$, respectively. Three edge-sum subdivisions in the lab's vertex order send the first to $003$ and the second to $221$. Under the seed-$1$ protocol the former has zero mismatched bit pairs and passes at $M$. The latter has three mismatches and is first rejected at $M+1$.

<a id="mirror-arc-octant-angular-readout-conditioning"></a>

**How many frame boundaries can one fixed linear reading decide?** Work in the interior of the [same $312$ cell](#mirror-arc-octant-linear-readout-exit) with coordinates $(\xi,\eta)$. Write $\ell_n=(n-\alpha)\xi+(n-\beta)\eta$, with $\alpha=49/66,\ \beta=55/66$. For one prescribed frame $n\ge2$, a single linear reading $\ell_n$ and threshold $1$ suffice. Deciding membership at two distinct frames $m>n\ge2$ throughout the cell interior is impossible with any one fixed scalar linear reading, even with arbitrary subsequent decoding. Each boundary contains a segment inside the cell. If the reading's coefficient vector is not parallel to the boundary normal, a level line through an interior point of the segment gives the same reading on both sides. The two frame normals have determinant $(m-n)(\beta-\alpha)>0$, so a fixed reading can align with at most one of them.

Retaining two real values $x=\ell_n,\ y=\ell_m$ before thresholding recovers both angular coordinates. In particular,

$$
\eta=\frac{(n-\alpha)y-(m-\alpha)x}{(m-n)(\beta-\alpha)}.
$$

If each raw reading carries additive error of absolute size at most $\varepsilon$, the worst absolute error in $\eta$ is $G_{n,m}\varepsilon$, where $G_{n,m}=(m+n-2\alpha)/[(m-n)(\beta-\alpha)]$. Equal errors with opposite signs attain the bound. Adjacent readings $m=n+1$ have gain growing linearly with $n$. Spacing them at $m=2n$ gives gain $33-22\alpha/n$, always below $33$. For $(n,m)=(8,9)$ and $(8,16)$ the gains are $512/3$ and $743/24$, respectively. Both comparisons assume the same absolute precision in the raw readings. Here the readout and the frame spacing determine error amplification. Physical clock comparisons along equal-budget paths require independent timing data.

Two perpendicular directions also read these angular coordinates. Since $v_d\cdot(v_b-v_d)=0$, the expansion $y=S v_d+\xi(v_b-v_d)$ is an orthogonal decomposition in the tangent plane. The projections along $(1,0,-1)/\sqrt2$ and $(1,-3,1)/\sqrt{11}$ are $(\sqrt{11}/66)S$ and $(\sqrt{8}/66)\xi$, respectively. Thus the common $S$ in the preceding experiment gives the same first orthogonal projection. Adding the second recovers $\ell_n=(n-\beta)S+(\beta-\alpha)\xi$ for any prescribed frame.

<a id="mirror-arc-octant-berry-divisor-overlap"></a>

**Can a Berry readout identify coprimality from a finite product deficit?** Fix either of the [two readings](#mirror-arc-octant-berry-dark-port-poles) and denote it by $Z_n$. Along $312$ followed by repeated $000$, each corner cell is a proper subtriangle of the preceding cell with strictly smaller area. The phase satisfies $0<\phi_n<\pi/2$, so both $X_n=\sin\phi_n$ and $Y_n=(1-\cos\phi_n)/2$ are positive and strictly decreasing. For a positive integer $N$ form the finite divisor product

$$
 P_Z(N)=\prod_{p^j\mid N,\ j\ge1}p^{Z_{p^j}},\qquad W_Z(N)=\log P_Z(N).
$$

The product ranges over primes $p$ and their positive powers dividing $N$, and $P_Z(1)=1$. It satisfies $P_Z(MN)\le P_Z(M)P_Z(N)$ with equality exactly when $M$ and $N$ are coprime.

Set $\Delta_Z=W_Z(M)+W_Z(N)-W_Z(MN)$. For each shared prime $p$ write $a=v_p(M),\ b=v_p(N)$. Then

$$
\begin{aligned}
 \Delta_Z&=\sum_{p\mid\gcd(M,N)}\log p\sum_{j=1}^{b}\bigl(Z_{p^j}-Z_{p^{a+j}}\bigr)\\
 &\ge\sum_{p\mid\gcd(M,N)}(\log p)(Z_p-Z_{p^2}).
\end{aligned}
$$

Separating prime factors gives the identity. Every term of the inner sum is positive. For $a,b\ge1$ that sum has its unique minimum at $a=b=1$, giving the equality condition for the lower bound as well. For $M=12,N=18$ the deficit equals $(\log2)(Z_2-Z_8)+(\log3)(Z_3-Z_{27})$. The quadrature reading gives about $0.00036678001$, and the dark port gives $2.65658\cdot10^{-8}$. When exactly one large prime $p$ is shared and its exponent on each side is one, the deficit for $Z_{k,n}$ is asymptotic to $K_k(\log p)/p^k$. Both instruments decide coprimality in exact arithmetic. The absolute resolution needed as $p$ grows depends on $k=2$ or $4$, respectively. The finite product criterion uses only monotonicity of the readings.

## Geometric prerequisites

<a id="mirror-arc-octant-sphere-gate-lifetime"></a>

**Sample one uniform direction on the root octant and follow its address. How long does the integer gate take to reject for the first time?** Keep the seed $1$ and the six-bit frame convention from the [preceding experiment](#mirror-arc-gate-round-address-Landau). Ties on cell edges may be resolved arbitrarily. Read every frame from the same sampled direction and carry the integer quaternion into the next frame after success. Let $T$ be the first rejected frame, numbered from one, and $S_r=\Pr(T>r)$. For this sampling rule $\mathbb E T<\infty$ and $\mathbb E T^2=\infty$. Both statements concern frame counts.

First sample uniformly on the planar simplex $x+y+z=1$, with tail probability $S_r^{\rm pl}$. Let $h=(a,b,c)$ give the coordinate sums of the three integer columns of a parent cell. Digits $0,1,2,3$ update the heights to $(a,a+b,a+c),(a+b,b,b+c),(a+c,b+c,c),(b+c,c+a,a+b)$, respectively. Write $hD_w$ for the height row after a three-digit word $w$. Its planar area fraction relative to the parent is $2^kabc/\prod_i(hD_w)_i$, where $k$ counts central digits $3$. Starting from the root, the four updates preserve the triangle inequalities among the heights. At depth $n$ the largest-to-smallest height ratio is at most $n+1$. Each corner increases the ratio by at most one, and the central pair sums have ratio at most the preceding one. Edge sums in the integer recursion stay primitive. [Induction in §30.7](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/en/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md#L330-L338)

At every surviving parent the rejected set $\mathcal F$ consists of the 32 frame words with an odd total number of digits $1,2$. When the least column is at corner $0$, normalize by its height and interchange corners $1,2$ if needed. The heights are then $(1,t,t+\delta)$ with $t\ge1,\ 0\le\delta\le1$. For each $w\in\mathcal F$ put $\ell=(0,1,1)D_w$. Three applications of the displayed updates give $\ell_i\ge1$ for each rejected word. Grouped by $k=0,1,2$, the sums of $2^k/\prod_i\ell_i$ are $793/450,10/9,62/225$, totaling $L=1417/450$. To reproduce them, start with $(0,1,1)$, visit the four children at each of three steps, retain the odd-mismatch leaves and sum the reciprocals of their height products weighted by $2^k$.

Each entry of $(1,0,\delta)D_w$ is at most $8$, since each update at most doubles the previous maximum. Hence $(hD_w)_i\le(t+8)\ell_i$ and $abc\ge t^2$. Planar rejection probability in the next frame is at least $Lt^2/(t+8)^3\ge L/(t+728)$ by $t\ge1$. When a smallest column is at corner $i=1$ or $2$, the word $iii$ itself rejects. Retaining the minimum $a$ three times increases the other heights $b,c$ to $b+3a,c+3a$. That word has probability $bc/((b+3a)(c+3a))\ge1/16$. After $r$ successful frames the digit depth is $3r$. Both cases give conditional rejection probability at least $L/(3r+729)$. It follows that

$$
S_r^{\rm pl}\le\prod_{j=0}^{r-1}\left(1-\frac L{3j+729}\right)
=O\!\left((r+1)^{-1417/1350}\right).
$$

The estimate uses $\log(1-u)\le-u$ and the harmonic sum. The area Jacobian of radial projection, $1/(\sqrt3\|x\|^3)$, is bounded above and below by positive constants on the original simplex. The round tail probability $S_r$ inherits the upper bound. The cell that continually selects $000$ always passes and has planar area fraction $(3r+1)^{-2}$. The lower Jacobian bound thus gives $S_r\ge c(3r+1)^{-2}$ for some $c>0$. The tail-sum formula yields finite $\mathbb E T^q$ for every $0<q<1417/1350$. The second moment $\mathbb E T^2=\sum_{r\ge0}(2r+1)S_r$ dominates a divergent harmonic sum. Since the preceding bright-and-accepted probability satisfies $S_r/2\le V_r\le S_r$, the series $\sum_r V_r64^{-rs}$ has a finite value at $s=0$ and its derivative tends to minus infinity along the positive real axis.

<a id="mirror-arc-gate-round-address-Landau"></a>

**How much of the original sphere do the executable gate histories occupy?** Start from integer seed $1$. Use the [interleaved digit assignment](#mirror-arc-interleaved-octant-gate-domain), requesting a gate externally each frame and carrying its integral quaternion output forward upon acceptance. At $r$ frames there are $32^r$ accepted histories. After sampling a recorded cell, measure the bright port $P(A)=(1+K\cos(\theta_*-A/2))/2$, where $A$ is the cell solid angle on the original unit sphere. The positively oriented shortest-edge loop carries one extra zero tick and the relative offset $\theta_*=\cos\theta_*$ against identity transport. In the [calibrated two-arm readout](#mirror-arc-octant-attention-li-positive-readout), the kernel $0<K<1$ uses the registered [classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) and Li weights. Since $0<A\le\pi/2$ and $0<\theta_*<1$, the port satisfies $1/2\le P(A)\le1$. Distinct addresses are recorded separately.

For the same accepted set $\mathcal H_r$ define $U_r=64^{-r}\sum_{h\in\mathcal H_r}P(A_h)$, the joint probability of acceptance and a bright reading under uniform address sampling. Choosing a direction uniformly on the root octant gives the corresponding $V_r=\sum_{h\in\mathcal H_r}(2A_h/\pi)P(A_h)$. Ambiguity on shared edges has zero area. The first experiment gives $2^{-r-1}\le U_r\le2^{-r}$. In the second experiment the single history consisting of $r$ copies of $000$ contributes positive mass. Its two rotors agree, so this gate returns the unit seed after each frame. With $n=3r$, its original rays are $e_1,ne_1+e_2,ne_1+e_3$ with determinant one. The solid-angle formula for a shortest-edge triangle gives
$$
A_n=2\arctan\!\left((\sqrt{n^2+1}+n)^{-2}\right)\sim\frac{1}{2n^2}.
$$
Hence $1\ge V_r\ge A_{3r}/\pi$. At three frames there are $32768$ admissible histories. Enumeration gives $U_3\simeq0.1086558443,\ V_3\simeq0.1079523434$. The two experiments give close numerical results over the first three frames. [Spherical recursion in §30.7](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/en/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md)

Use the same Dirichlet scale $64^r$ for both instruments. Comparison with two geometric series puts the real abscissa of convergence of $\sum_r U_r64^{-rs}$ at $-1/6$. For $\sum_r V_r64^{-rs}$ the upper bound $V_r\le1$ gives absolute convergence on $\Re s>0$. The single corner supplies a polynomial lower bound, so the terms fail to approach zero at every real $s<0$. The real abscissa is exactly zero. For $\sigma>0$ the negative derivative is $(\log64)\sum_r rV_r64^{-r\sigma}$. It tends to positive infinity as $\sigma\downarrow0$ because the repeated corner alone supplies a harmonic lower bound. This argument leaves convergence of $\sum V_r$ at the boundary open. The two experiments share the same divisibility rules, input state and phase calibration. They assign different probability masses to a recorded address.

<a id="mirror-arc-octant-attention-li-positive-readout"></a>

**Which arm carries the self-referential phase offset when two orthogonal routes meet?** Take a unit input spinor on the positive $e_1$ ray. Let $F$ transport it along $e_1\to e_2$ and $D$ along $e_1\to m\to e_2$, using shortest gates on every edge. The loop going out along the floor and back along the detour bounds the oriented triangle $e_1,e_2,m$ of solid angle $A\ge0$. On the input ray $D^\dagger F=e^{-iA/2}$ and its conjugate $F^\dagger D=e^{+iA/2}$. Coincident floor paths, the pivot $m=[1:1:1]$ and the pole $m=e_3$ give $A/2=0,\pi/12,\pi/4$, respectively. [Rotors, local budgets and the root angle in §30.10](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/en/ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md)

By the book’s [frozen classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis), the Cayley value $z_\rho=1-1/\rho=e^{i\varphi_\rho}$ has unit modulus for every nontrivial zero. Count zeros with analytic multiplicity and set $\lambda_j=\sum_\rho(1-\cos(j\varphi_\rho))$, with $\lambda_{-j}=\lambda_j$. Zero counting gives $\sum_\rho|\rho|^{-2}<\infty$. Since $2(1-\cos\varphi_\rho)=|\rho|^{-2}$ and $1-\cos(j\varphi)\le j^2(1-\cos\varphi)$, the sums converge absolutely for fixed $j$ and $\lambda_1>0$. Normalize by $w_\rho=(1-\cos\varphi_\rho)/\lambda_1$. Conjugate pairing and cosine addition give $K(k)=\sum w_\rho z_\rho^k=(\lambda_{k+1}-2\lambda_k+\lambda_{k-1})/(2\lambda_1)$. The two-arm form averages squared norms with positive weights and its matrix has eigenvalues $1\pm |K(k)|$. [The Li zero sum](https://websites.umich.edu/lagarias/doc/bombieri.pdf)

Use the same zero on both arms. Apply the relative offset $\delta$ and $k$ extra spectral ticks to the floor arm. The bright port reads $P_F=\frac14\mathbb E\|D\psi+e^{i\delta}z_\rho^k F\psi\|^2=(1+K(k)\cos(\delta-A/2))/2$. Applying both to the detour gives $P_D=(1+K(k)\cos(\delta+A/2))/2$. Choose the detector calibration $\delta=\theta_*=\cos\theta_*$. From $\lambda_1\simeq0.023095709,\lambda_2\simeq0.092345735$ one obtains $K(0)=1,\ K(1)\simeq0.999196807$. For the three pivots in order, at $k=0$ the floor readings are $0.869543,0.944123,0.999464$ and the detour readings $0.869543,0.769779,0.523148$. At $k=1$ they are $0.869246,0.943766,0.999063$ and $0.869246,0.769562,0.523130$. The instrument assigns the spectral ticks. Reversing the sign of $k$ preserves $K(k)$.

The local attention model in §30.10 starts with an in-plane allocation $1/5$. Clearing a well of depth $3/5$ requires borrowing $b>2/5$, and the selected pivot's curvature cost must fit within $b$. With $b=1/2$ the experiment can pay the central pivot's $1/3$. The pole costs one. The root has zero exterior borrowing capacity. The model separately assigns the self-dual budget $\kappa^*=1/2$. The detector offset is an experimental choice. A physical time direction or gravitational effect would require dynamics and clock measurements.
