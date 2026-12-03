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

**Two lifts near the seam (MODEL / CERT example).** Fix the unit S-arc above, its travel direction, the right-fiber axis $i$, a common signed starting spinor, and $(b/a)^2=3$. Take $av=1/3$. With $x=s/\pi$, require the signed fiber rate $w=\langle dq/ds,qi\rangle$ to satisfy $|w|\le1$, have Lipschitz constant at most one in $x$, and vanish at both endpoints. Record the instantaneous squared spatial speeds of the lift $q$ and its throat image $\mathcal Jq=\bar q i$, each divided by $(av)^2$. Put $\sigma=1$ before the seam and $-1$ after, $C=(1-\cos^2s)/(1+\cos^2s)$, $B=1-C^2$, and $H=(1+C)^2/4$. The labeled readings are $H+3w^2$ and $H+w^2+2(Cw+\sigma B/2)^2$.

For $0<r\le1/512$, put $u=\tan(\pi|x-1/2|/2)$ and $m=-\sigma CB/[2(2+C^2)]$. Prepare $w_\pm=m\max(0,\min(1,2-u/r))\pm(\sigma/8)\max(0,\min(u,r-u))$. Both rates are odd about the seam, hence have equal integrals, and their right-fiber speeds vanish at departure and arrival. The lifts reach the same signed spinor with identical terminal tangent.

Take $r=1/512$. At $u=r/2$ the rate difference is $|w_+-w_-|=1/4096$. Sorting the two readings at each time gives a maximum reading difference at this station between $(13/5)2^{-36}$ and $(8/3)2^{-36}$. Keeping the labels gives a difference between $(49/100)2^{-27}$ and $(51/100)2^{-27}$. As $r$ decreases, the maximum unordered gap over the full record is at most $129r^4$, the labeled gap is at most $3r^3$, and the supremum of the rate difference is $r/8$. Even with matching terminal spinor and tangent, loss of clock labels thus suppresses the steering signal near the seam in this family of preparations. The example uses the static product metric $-dt^2+g_{a,b}$ and synchronized instantaneous clock readings, with the Cayley radius calibrated by classical RH. [Quaternion derivation and exact rational replay](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7372649972)

## Distinguishing the equal-clock S-arc and semicircle by their base tracks {#s-arc-ordered-base-tracks}

We now move from fiber readings on a fixed S-arc to two different base tracks, letting the instrument report oriented positions throughout the trip on the Hopf base sphere. Use the symmetric S-arc and upper outer semicircle of §38.18.2 of *Geometric Intuition of Quantum Computing*. The two inner semicircles each have radius $1/2$. The outer semicircle has radius $1$, and both routes have planar arclength $s\in[0,\pi]$. The Cayley calibration gives this same radius. For a nontrivial zero $\rho$, [@thm-ou-ch03-imported-rh] gives $\Re\rho=1/2$, so $|\rho-1|^2-|\rho|^2=1-2\Re\rho=0$ and $R=|(\rho-1)/\rho|=1$. The track calculation uses this radius alone and discards the zero ordinate, multiplicity, and spectral weight.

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

## One gate, two gates and the midpoint detector

<a id="mirror-arc-octant-each-gate-ten-two-step-words"></a>

**Can initial and final states reveal whether one native gate was traversed in one step or two?** `MODEL / ARGUED` A single traversal is one §38.18.3 bilateral operator $H_{a,b}(q)=aq\bar b$, with $a,b$ among the eight trigram rotors of scalar part $1/2$. **Each** of the 64 single gates has exactly ten ordered two-gate words giving its full signed endpoint on every input quaternion. Even complete coherent endpoint measurements on arbitrarily many inputs cannot recover the number of gates from this map. The schedule and intermediate records provide additional observables. [Bilateral gates in §38.18.3](https://github.com/the-omega-institute/trureturing-books/blob/e0fa824cf815d4315a0159c20b2ba1c3524b0fe2/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#L247)

Using $(a_1,b_1)$ followed by $(a_2,b_2)$ gives the pair $(a_2a_1,b_2b_1)$. Two unit pairs define the same signed operator precisely when equal up to simultaneous negation, since the only real units commuting with all quaternions are $\pm1$. For a specified positive-scalar trigram $u$, among the 64 ordered one-sided products three equal $u$ and one equals $-u$. This follows from the four Hamming shells in §38.18.3, since conjugating the right factor permutes the eight choices. The target $(a,b)$ therefore has $3^2+1^2=10$ two-step representations. The one-sided products cover all 24 Hurwitz units except $-1$. The only class for which neither of its two representatives avoids $-1$ is $(1,-1)$. Thus the $64^2$ ordered pairs of gates give 287 distinct signed operators, with $q\mapsto-q$ missing.

The ten realizations also obey the [integer-register prefix test](appendix-g-octant-gate-area.md#mirror-arc-octant-native-parity-priority). Let $\sigma=\pm1$ be the product of a trigram's three signs. Its conjugation action cycles the three unsigned imaginary axes forward or backward according to $\sigma$. If two trigrams multiply to a signed trigram, both nonzero permutation exponents must add to a nonzero target modulo three, forcing each exponent to be the negative of the target exponent. Apply this to both sides of the bilateral product. Each factor gate then has the same Hamming-distance parity as the target. Whenever the target gate is divisible on a given input, all ten realizations can therefore execute every intermediate prefix.

<a id="mirror-arc-octant-midpoint-rational-marker"></a>

**How can one intermediate reading distinguish a single gate from a two-gate route with the same endpoint?** `MODEL / ARGUED` Give both routes the same external schedule. The short route is still idle at the intermediate sample, and the long route has applied its first gate. Register the full projective direction of a separately reset probe at this sample, preserving the primary input. A single probe $v=(0,1,1,4)$ distinguishes idle from all §38.18 first gates and identifies which of the 65 possibilities occurred. Its squared norm is 18 and its coordinate sum is even, so every gate passes the [integer prefix test](appendix-g-octant-gate-area.md#mirror-arc-octant-native-parity-priority). Given the final operator $G$, the first gate $H$ also determines the second as $GH^{-1}$, resolving the [ten equal-endpoint two-step histories](#mirror-arc-octant-each-gate-ten-two-step-words).

An integer replay gives a noise bound. Set $Q_\sigma=(1,\sigma_1,\sigma_2,\sigma_3)$ and use Hamilton multiplication to list $4v$ and all $Q_\alpha v\overline{Q_\beta}$. Replace each row by the lexicographic maximum of itself and its negative. All 65 rows are distinct and have squared norm 288. The maximum absolute inner product between distinct rows is 272. Taking projective angular distance as the arccosine of the absolute normalized inner product, the minimum separation is $\Delta=\arccos(17/18)$. If the angular error $\eta$ of the observed ray satisfies $\sin^2\eta<1/36$ with $0\le\eta\le\pi/2$, nearest-neighbor decoding identifies the first gate or idle uniquely. At equality the midpoint of a closest pair is consistent with both records since $\sin^2(\Delta/2)=1/36$.

Squared norm 18 is the smallest possible when **all** 64 gates must execute on the integer payload and all 65 intermediate states must be identifiable. The coordinate sum has the parity of the squared norm, so enumerate $N=2,4,\dots,18$. In $[-\lfloor\sqrt N\rfloor,\lfloor\sqrt N\rfloor]^4$, take integer vectors of squared norm $N$, identifying opposites. The candidate counts are $12,12,48,12,72,48,96,12,156$. The 65-row test accepts zero in each of the first eight shells and 144 in the last. This minimality is for a single probe that identifies every gate.

<a id="mirror-arc-octant-one-scalar-midpoint-detector"></a>

**Can a single scalar midpoint intensity still distinguish idle from each of the 64 gates?** `MODEL / ARGUED` Use the [separately reset integer probe](#mirror-arc-octant-midpoint-rational-marker) $v=(0,1,1,4)$. Each of its 65 midpoint outputs $h$ has $\|h\|^2=18$. Supply one fixed analyzer axis $w=(50,-54,87,26)$ and record the normalized squared projection $I_w(h)=\langle w,h\rangle^2/(18\cdot13661)$. All 65 possible real readings of this scalar are distinct.

To replay the calculation, list idle and all 64 bilateral outputs, sort the integers $|\langle w,h\rangle|$, and take differences of the squares of consecutive entries. The smallest difference is $155^2-154^2=309$. For example $h=(1,2,-2,3)$ and $h'=(0,-4,-1,1)$ attain these two absolute inner products respectively. The closest intensities at this axis differ by $\Delta=103/81966$. Absolute intensity error below $\Delta/2$ allows unique nearest-neighbor recovery, and at $\Delta/2$ two candidates share a midpoint reading. This is one attainable scalar analyzer.

An instrument returning one binary bright-or-dark event needs an intensity estimation rule. For example model independently reset outcomes as independent Bernoulli trials of success probability $I_w(h)$. With the same unknown midpoint state on every repetition, nearest-neighbor decoding of the mean of $N$ outcomes has error probability at most $2e^{-N\Delta^2/2}$ by Hoeffding's inequality. Taking $N=6710595$ makes this bound less than one percent. This is a conservative sampling budget for the mean estimator. An analog intensity report uses the absolute error margin above.

<a id="ou-midpoint-signed-coordinate-cuts"></a>

**Can the observer identify the path with two coordinates missing?** `MODEL / ARGUED` In one laboratory frame, apply each of the 64 bilateral gates, or idle, to the integer quaternion $v=(1,2,4,17)$. Its even coordinate sum permits every gate to execute. Retain a specified subset of signed output coordinates on the original scale. A single coordinate separates 23 classes. Any fixed pair separates 49 classes, including idle alone and 16 doubletons. Any three separate all 65 possibilities. For example, two gates send $(w,x,y,z)$ to $(w,y,z,x)$ and $(w,y,-z,-x)$. Their first two coordinates agree for every input. The squared norm $310$ of $v$ is minimal among integer payloads on which every gate executes and that **attain the maximum number of distinguishable classes for every coordinate subset**. [Matrix rows and minimum-norm enumeration](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7380839682)

Use these coordinates as an exact auxiliary record in the [repeated-corner experiment](ch11-04-gravity-balance-sheet.md#ou-berry-attention-positivity). After $h$ known `000` frames, illuminate an unknown three-digit suffix separately with the local ray $(1,1,1)$. Write $n=3h$. Among address pairs sharing the auxiliary record on coordinates $S$, let $R_S$ be half the smallest maximum-coordinate distance between their normalized rays. Errors strictly below $R_S$ permit unique decoding. Each two-coordinate record leaves 16 unresolved pairs, but the geometric information needed to separate them depends on the chosen coordinates. With $(w,x)$, four pairs have equal transverse proportion $Y/(Y+Z)$, including `030` and `333`. The radius is $R_{wx}=3/(8n^2)+O(n^{-3})$. With $(y,z)$ the proportions differ within every pair. Their smallest difference is $1/4$, giving $R_{yz}=1/(8n)+O(n^{-2})$. At every $h\ge1$ the exact radii are $R_{wx}=3/[(2n+3)(4n+9)]$ and $R_{yz}=1/(8n+9)$. At ten frames they are $1/2709$ and $1/249$, respectively. The same path family therefore requires different address precision depending on which geometric information the observation retains.

In the three-port experiment, $\lambda$ is the calibrated probability of sampling the marker. Frozen classical RH puts the phase $(\rho-1)/\rho$ on the unit circle for actual nontrivial zeta zeros, supplying the conjugate-paired probe calibration. When the branch bit is retained, keeping every address error probability at most $5\%$ costs $\Theta(n^3/\lambda)$ independent preparations with $(w,x)$ and $\Theta(n/\lambda)$ with $(y,z)$. Both counts include all branches. Obtaining the exact auxiliary quaternion coordinates has a separate cost. [All six cuts, one-sided series boundaries and sampling bounds](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7380839682)

<a id="ou-midpoint-auxiliary-error"></a>

**How accurate must the auxiliary coordinates be?** `MODEL / ARGUED` Use $v=(1,2,4,17)$ to read the final gate’s signed $(y,z)$ coordinates. Each reported component may differ from its true value by up to $\eta$ on the raw integer scale, and the discrepancy can persist. Two gate outputs admit a common report when their maximum coordinate difference is at most $2\eta$. Addresses `301` and `332` give $(-7,-6)$ and $(-6,-7)$. At $\eta=1/2$ both can first report $(-6.5,-6.5)$. Their transverse proportions are both $3/7$, so distinguishing them then requires resolving the smaller axial difference.

Write $n=3h$ for $h\ge1$ known `000` prefix frames. The table gives the critical geometric coordinate-error radius. Errors strictly below the radius allow unique decoding. At equality a common midpoint reading is possible.

| Auxiliary error | Critical geometric error radius |
| --- | --- |
| $0\le\eta<1/2$ | $1/(8n+9)$ |
| $1/2\le\eta<15/2$ | $2/649$ at the first frame and $7/[2(7n+9)(7n+10)]$ from the second frame onward |
| $\eta\ge15/2$ | $1/[(6n+7)(4n+5)]$ |

Permuting the probe coordinates can move the threshold. Among the $2304$ oriented integer probes of squared norm $310$ that execute every gate and realize every cut’s maximal partition, $v=(1,16,7,2)$ retains first-order resolution for $\eta<2$. At equality, `000` and `303` can already report the same coordinate pair. With the three-port branch bit retained, the worst-case number of independent preparations changes from $\Theta(n/\lambda)$ to $\Theta(n^3/\lambda)$, with the conjugate-zero calibration of $\lambda$ defined above. These counts include every three-port preparation. The instrument must separately guarantee the stated accuracy of the auxiliary coordinates. [All-depth certificate and equal-norm enumeration](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7381543765)

<a id="ou-octant-bracket-reference"></a>

**Can reference shots before and after the final gate resolve deeper cells?** `MODEL / ARGUED` Keep the integer probe $(1,2,4,17)$ and the laboratory axes fixed. Suppose the same scalar offset $b(t)$ is added to both auxiliary coordinates at each exposure. Addresses `301` and `332` have contrasts $y-z$ of $-1$ and $+1$, so any common offset preserves their distinction. Addresses `310` and `313` give $(-12,9)$ and $(-10,11)$. Both have contrast $-21$ and transverse proportion $1/3$. For this pair, the reference timing determines how precisely the observer must read the geometric marker.

Use known reference states to read the offset exactly at times $-a$ and $c$, with $a,c>0$. Read the unknown gate at time $0$. If the instrument satisfies $|b''|\le M$, subtracting the linearly interpolated reference leaves the same residual $e\in[-K,K]$ in each coordinate, where $K=Mac/2$. Varying the coefficient of $(t+a)(t-c)$ attains every residual while preserving both endpoint readings. The references remove constant and linear drift exactly. All other auxiliary readings here are exact. [Three-exposure interpolation bound](ch03-s04-s19-three-exposure-clocks-and-spectral-cutoffs.md)

Write $n=3h$ for $h\ge1$ known `000` prefix frames. The table uses the largest absolute error among the three normalized geometric coordinates. Error strictly below the radius guarantees unique decoding. At equality the listed suffixes admit identical auxiliary and geometric readings.

| Common residual half-width | Critical geometric error radius | Attaining suffixes |
| --- | --- | --- |
| $0\le K<1/2$ | $1/(8n+9)$ | `123 / 213` |
| $1/2\le K<1$ | $(n+5)/[2(4n+13)(3n+8)]$ | `001 / 032` |
| $K\ge1$ | $1/[2(2n+3)(3n+5)]$ | `310 / 313` |

At $K=1$ the last pair can report $(-11,10)$ in both cases. The geometric separation that must be resolved drops from order $1/n$ to order $1/n^2$. If the instrument separately certifies $0\le b''\le M$, the residual is confined to $[-K,0]$. Center this interval and use the table with half-width $K/2$. Frozen classical RH supplies the arithmetic phase calibration used in this chapter. The sign of the curvature requires evidence about the instrument itself. [Common-record construction and all-depth certificate](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7383211200)

<a id="ou-octant-spectral-bracket"></a>

**Can a zero located by prime-power sums determine the precision of a gate reading?** `MODEL / ARGUED` Set $t=\log x$. Frozen classical RH gives $e^{(\rho-1/2)t}=e^{i\gamma t}$. Use the first positive ordinate $\gamma_1$ located by the book’s prime-power window and remainder certificate. Couple $\operatorname{Re}(c e^{i\gamma_1t})$ and an unknown affine drift to both auxiliary channels. Read known references exactly at $t=\pm\log 2$ and the final gate’s $(y,z)$ at $t=0$. Subtract the mean of the references. The affine drift cancels, leaving $(\operatorname{Re}c)H$ with $H=1-\cos(\gamma_1\log 2)$. The certified ordinate interval gives $1.9313<H<1.9314$. [Prime-power certificate for the first two positive ordinates](ch03-s04-s04-prime-frequency-clock-filters.md)

For the probe $(1,2,4,17)$ let $K$ be the half-width of the common residual interval. Allow an additional absolute error of at most $\eta$ independently in each coordinate of the middle reading. Across all 64 suffixes the geometric radius for guaranteed decoding has order $1/n$ exactly when **$\eta<1/2$ and $K+\eta<1$**, with $n=3h$ for $h\ge1$ known `000` prefix frames. At either boundary the radius drops to order $1/n^2$. Two pairs show how the instrument loses precision. Addresses `301 / 332` have the same transverse proportion and differ by $(-1,1)$ in the integer channels, so they test differential error. Addresses `310 / 313` differ by $(-2,-2)$ and test the sum of common and coordinate errors.

For example, take $|c|\le3/5$ and $\eta=1/8$. Free phase gives common half-width $K=3H/5$. If the instrument aligns the signal phase at the middle exposure and restricts its unknown real amplitude to $0\le c\le3/5$, the residual interval is $[0,3H/5]$ and has half-width $3H/10$ after centering. At the first prefix frame the two calibrations give critical geometric radii $1/252$ and $4/425$, respectively. Both bounds remain attainable with the two reference readings fixed, since each candidate signal can fit those same readings with its affine term. The arithmetic certificate supplies the ordinate. Phase alignment and the amplitude range are instrument specifications. [All-depth proof and finite spectral windows](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7384889019)

<a id="ou-octant-full-poisson-bracket"></a>

**How deeply can the observer resolve a child cell using the entire zero spectrum?** `MODEL / ARGUED` Keep the [two-channel experiment](#ou-octant-spectral-bracket) at reference times $\pm\log 2$, with amplitude budget $A=3/5$ and coordinate error $\eta=1/8$. Give each positive ordinate weight $p_\gamma=1/[Z(1/4+\gamma^2)]$, counting multiplicity, where $2Z=2+\gamma_{\rm E}-\log(4\pi)$. The instrument allows arbitrary phase and amplitude up to $A p_\gamma$ at each ordinate. After subtracting the mean reference reading, the common residual has half-width $K=A D$, where $D=\sum p_\gamma(1-\cos(\gamma\log2))$. Each factor in parentheses is nonnegative, so $c_\gamma=t A p_\gamma$ for $-1\le t\le1$ attains the entire interval. Requiring aligned nonnegative amplitudes gives a centered half-width of $AD/2$.

The [full-spectrum formula at the first prime-power delay](ch03-s04-s06-periodic-probes-and-rotation-axes.md) gives $1.3752242883<D<1.3752242884$. Free phases give $K+\eta\approx0.95013$ and aligned nonnegative amplitudes give $0.53757$. At the first prefix frame both allow geometric errors strictly below $4/425$. Now mix a fraction $u$ of first-zero-only preparations into the full Poisson law, giving weights $(1-u)p+u\delta_{\gamma_1}$. With free phases, the fraction at which resolution first drops from order $1/n$ to order $1/n^2$ satisfies $0.14944032<u_*<0.14944033$. At $u=u_*$ the auxiliary readings for `310` and `313` can coincide. The critical geometric error at the first prefix frame is then $1/252$. Aligned nonnegative amplitudes retain first-order resolution throughout the mixture.

The same comparison can be checked at finite height. Retain $0<\gamma\le10000$ and renormalize. The [inverse-square tail bound over positive ordinates](ch03-s04-s09-prime-power-local-recovery.md#prime-local-native-lap-finite-zero-certificate) bounds the omitted Poisson mass by $0.005772$. With no first-zero-only preparations added, the truncated free-phase value of $K+\eta$ lies between $0.9479$ and $0.9550$. Frozen RH supplies the phases. The modal amplitude caps and mixing fraction specify the instrument. [Derivation and truncation bounds](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7385646810)

<a id="mirror-arc-octant-endpoint-bayes-length-error"></a>

**With only the full endpoint available, what is the smallest average error in judging one traversal versus two?** `MODEL / ARGUED` Give each length probability $1/2$ and, conditional on length, sample gates independently and uniformly. The observer is given the complete endpoint operator, with a choice of retaining its global sign. The [ten two-step realizations of each gate](#mirror-arc-octant-each-gate-ten-two-step-words) give the following optimal error probabilities.

| Gate choices | Signed endpoint operator | Projective endpoint operator |
|---|---:|---:|
| All 64 gates | $5/64$ | $1/8$ |
| 32 legal gates on an odd-sum register | $5/32$ | $1/4$ |

Write $K=64$ or $32$ for the number of gates. Each single-gate operator has probability $1/K$ in the one-step experiment. In the two-step experiment its ten exact signed realizations give probability $10/K^2$. If the overall negative is also identified, the opposite-sign combinations of the two one-sided products contribute $3\cdot1$ more words in each of two orders, making the projective endpoint probability $16/K^2$. For $K=32$ these six words still have the target gate's Hamming parity at each step, since a central sign acts trivially on the unsigned coordinate axes. Every legal step is sampled from the same $K$ choices.

When the endpoint lies in the single-gate set the optimal decision is one step under either observation. Every other reading comes from two steps. With equal priors the only errors come from two-step words hitting the single-gate set, giving $10/(2K)$ and $16/(2K)$ respectively. For other stochastic selection laws, compare the actual prior probability of each length times its conditional endpoint probability.

## Which clock or phase distinguishes equal-endpoint gate words?

<a id="mirror-arc-octant-native-additive-clock-classification"></a>

**Can every native gate have a fixed positive duration if every equal-endpoint one-step and two-step route must take equal time?** `MODEL / ARGUED` Assign each gate $G$ an input-independent value $t(G)$ in an abelian group. Require $t(G)=t(H)+t(K)$ whenever $G=HK$ in the [complete one-gate versus two-gate operator comparison](#mirror-arc-octant-each-gate-ten-two-step-words). Every trigram rotor satisfies $u^2=-\bar u$, so the two minus signs cancel bilaterally and $G^2=G^{-1}$, itself a native gate. Applying the duration equation twice gives $t(G^{-1})=2t(G)$ and $t(G)=2t(G^{-1})$. Hence $3t(G)=0$. The only real-valued assignment is identically zero. A positive global budget compatible with all these replacements therefore requires additional scheduling, input- or history-dependent durations, or a change to the gatewise additivity requirement.

Two independent modulo-three counters do survive. Write $\sigma_L,\sigma_R\in\{1,-1\}\pmod3$ for the left and right trigrams' cyclic permutation exponents on the three unsigned imaginary axes. All fixed additive readings have the form $t(G)=a\sigma_L+b\sigma_R$ with $3a=3b=0$. Here is a finite calculation. Order the 64 columns lexicographically by the two sign triples with minus before plus, starting at column zero. Enumerate all ordered gate pairs whose product is a single gate $G$ and insert the row $e_H+e_K-e_G$ modulo three, adding coefficients at repeated columns. Eliminate the 640 rows with leftmost normalized pivots. The rank is 62, with free columns 62 and 63. The elimination replays directly from the eight quaternions' products. Subtract a stored pivot row multiplied by the current column coefficient until encountering a new nonzero pivot, then multiply by its inverse modulo three and store the row. The two exponent vectors take values $(1,1)$ and $(-1,1)$ on the free columns and are independent. They satisfy every equation by composition of three-cycles. Since all permissible values are annihilated by three, the same elimination applies in the three-torsion subgroup of any abelian value group.

<a id="mirror-arc-octant-state-clock-stability"></a>

**Can state-dependent positive durations preserve equal one-step and two-step time around a three-step loop?** `MODEL / ARGUED` Fix a [native gate and its inverse](#mirror-arc-octant-native-additive-clock-classification). Write $x_i=G^ix_0$ with indices modulo three. Let $a_i$ be the nonnegative duration of applying $G$ at $x_i$, and $b_i$ that of applying $G^{-1}$ there. Assume both one-for-two substitutions at every state have timing error at most $\epsilon$, so
$$
|b_i-a_i-a_{i+1}|\le\epsilon,\qquad |a_i-b_i-b_{i-1}|\le\epsilon .
$$
Every $a_i,b_i$ is then at most $2\epsilon$. The first inequality gives $b_i\ge a_i+a_{i+1}-\epsilon$. Using the second at $i+1$ gives $b_i\le a_{i+1}+\epsilon-b_{i+1}$. Hence $a_i+b_{i+1}\le2\epsilon$, which bounds each term by nonnegativity. The constant is sharp for this three-state comparison. On three distinct states choose $a=(2,0,0)\epsilon,\ b=(1,0,1)\epsilon$ to satisfy all six inequalities. If one observed step takes time $\tau>0$, at least one substitution on this loop has timing discrepancy at least $\tau/2$.

Under exact equality, signed time differences satisfy $b_i=a_i+a_{i+1}$ and $a_0+a_1+a_2=0$. On a three-state orbit set $V(x_0)=0,\ V(x_1)=a_0,\ V(x_2)=a_0+a_1$. Every forward reading is $V(Gx)-V(x)$, and each reverse reading is the difference on the reversed edge. Requiring all durations to be nonnegative forces them all to vanish. An external clock can assign a shared positive budget by scheduling the two parts of each substitution separately. For additive costs depending only on the current state, the bound gives a direct timing test.

<a id="mirror-arc-octant-coherent-equal-budget-path-sum"></a>

**Do equivalent endpoints and an equal total time budget determine the bright intensity of a path sum?** `MODEL / ARGUED` Use the [two-step histories of a fixed single gate](#mirror-arc-octant-each-gate-ten-two-step-words). Store each history in an orthogonal address label. Prepare the selected labels coherently with equal amplitudes, then project the address onto their normalized equal superposition at the end. This specifies a reproducible recombination port. Each path may be given the same total external time.

Each label represents an ordered two-gate word. Extend the real matrices complex-linearly to $\mathbb C^4$ and take a unit signal $|\psi\rangle$. For $N$ labels with operators $U_j$, apply phases diagonally to the history register and return any auxiliaries to a common state. The joint output is $N^{-1/2}\sum_j e^{i\phi_j}|j\rangle\otimes U_j|\psi\rangle$. Projection onto $N^{-1/2}\sum_j|j\rangle$ yields the unnormalized signal $N^{-1}\sum_j e^{i\phi_j}U_j|\psi\rangle$. Its squared norm gives the equal-port probability. An external clock chooses the common duration.

First retain the signed endpoint $G$. Nine of the ten paths have one-sided rotor products $(a,b)$ and one has $(-a,-b)$. If a reference adds phase $\phi$ to the latter history, the principal state transported by every path is still the same $G\psi$. The recombined bright probability is
$$
P_{10}(\phi)=\left|\frac{9+e^{i\phi}}{10}\right|^2
=\frac{82+18\cos\phi}{100}.
$$
At the same operator and time budget, $\phi=0$ gives one and $\phi=\pi$ gives $16/25$. The bright-probability contrast between these two settings of the same ten-history port is $9/25$. The phase gate acts only on the unique double-negative label.

Now fix only the projective class of full operators $[G]=\{G,-G\}$. Three one-sided products realize each positive target and one realizes its negative. There are sixteen histories with sign classes $++,+-,-+,--$ of sizes $9,3,3,1$. Set equal input phases for all labels and use the same signed $G\psi$ as output reference. Both mixed-sign classes transport $-G\psi$. Even without an extra phase gate the bright probability is $|(9-3-3+1)/16|^2=1/16$. Simply discarding the address gives the pure density matrix $|G\psi\rangle\langle G\psi|$ in either history ensemble. Summing over a complete set of orthogonal output ports gives unit probability. An equal total budget identifies the histories being compared. Interference additionally depends on the coherent preparation, lift and final analyzer.

<a id="mirror-arc-octant-spin-sign-conditioned-return"></a>

**Given projective closure of a native word, how often does its signed endpoint also close?** `MODEL / ARGUED` Fix a length $n\ge2$ and prescribe the increments of the [two modulo-three counters](#mirror-arc-octant-native-additive-clock-classification) with zero total on each side. At each step on each side independently sample a uniform trigram from the four having the prescribed increment, with the two sides conditionally independent. Projective closure of the full four-dimensional operator means that it acts as $+I$ or $-I$ on all inputs. Given closure, the probability of the signed endpoint $+I$ is exactly
$$
\Pr(+I\mid\{+I,-I\})=\frac{1+4^{2-n}}2 .
$$
The first four feasible lengths $n=2,3,4,5$ give $1,5/8,17/32,65/128$.

On one side the twelve projective Hurwitz lines induce three cyclic permutations on the unsigned imaginary axes. The fiber over each permutation is a coset of the subgroup formed by the four projective coordinate axes. The four trigrams of a prescribed sign run once over the corresponding coset. Independent uniform coset factors have uniform product in the product coset. With zero total increment the one-sided product is a signed coordinate unit in $\{\pm1,\pm\mathbf i,\pm\mathbf j,\pm\mathbf k\}$, with probability $1/4$ of landing on the scalar line. The mean quaternion of the four trigrams at each step is $1/2$. Independence and bilinearity give mean $2^{-n}$ for their product. Its real part is $\Pr(+1)-\Pr(-1)=2^{-n}$. Conditional on the scalar line, the mean sign is therefore $4\cdot2^{-n}$. Projective closure of the bilateral operator requires both sides to be scalar, an event of probability $1/16$. The bilateral sign is the product of the two signs, giving the formula.

On a reduced register of odd coordinate sum, prescribing the same sequence of increments on both sides makes each selected gate have even Hamming distance. Every prefix is then integral and the same conditional probability applies. This probability concerns the specified uniform experiment. Repeated execution of a deterministic gate list uses its actual selection history.

<a id="mirror-arc-octant-noncommuting-history-invariant"></a>

**Do all paths with a common endpoint become identical under repeated one-for-two replacements?** `MODEL / ARGUED` Allow every [local one-for-two identity among the 64 native §38.18 gates](#mirror-arc-octant-each-gate-ten-two-step-words), together with insertion or deletion of adjacent inverse pairs. Construct an observer's record. For a gate of even Hamming distance write $a^{\sigma_L}$, and for odd distance write $b^{\sigma_L}$, where $\sigma_L=\pm1$ is the left trigram's cycle exponent on the unsigned imaginary axes. Multiply in path order in $C_3*C_3=\langle a,b\mid a^3=b^3=1\rangle$. Combine adjacent syllables of the same type modulo three, deleting zero exponents. The alternating nonzero syllables form the free-product normal form.

Both factors of a two-gate realization have the target gate's Hamming parity and each left exponent is the negative of the target exponent. The two negative exponents add to the target modulo three inside the same factor. An inverse gate also maps to the inverse record. Thus the normal form survives every specified local replacement and backtrack.

Take $u=(1+\mathbf i+\mathbf j+\mathbf k)/2$, $A=H_{u,u}$ and $B=H_{u,\bar u}$. These commuting operators have order three and records $a,b$. The pair for $A^iB^j$ is $(u^{i+j},u^{i-j})$. Identity requires $i+j\equiv i-j\equiv0\pmod3$, and conversely both $i,j$ divisible by three suffice. Consider $2n$-step words $A^{e_1}B^{f_1}\cdots A^{e_n}B^{f_n}$ with signs $\pm1$. Closure is equivalent to $\sum e_i\equiv\sum f_i\equiv0\pmod3$. Every sign string is a distinct free-product normal form. A cube-root-of-unity filter gives exactly
$$
\left(\frac{2^n+2(-1)^n}{3}\right)^2
$$
such mutually inequivalent paths with the same signed identity endpoint and the same gate count. For example there are four at $n=3$ and 36 at $n=4$. An integer input of even coordinate sum makes every prefix executable. Distinguishing this entire family requires at least the base-two logarithm of its size in worst-case address information.

<a id="mirror-arc-octant-five-leaf-budget-order"></a>

**Do the same ordered word and the same positive total budget determine each local duration under hierarchical concatenation?** `MODEL / ARGUED` Use a single native gate $G$ and $K=G^{-1}$, with the [one-for-two replacements](#mirror-arc-octant-native-additive-clock-classification) $G=KK,\ K=GG$. Starting at $G$, two ordered binary trees produce the very same chronologically ordered leaf word $(K,G,G,G,K)$. Label the five leaves $a,b,c,d,e$. The trees are $(a\,(b\,((c\,d)\,e)))$ and $(((a\,(b\,c))\,d)\,e)$. Every internal node uses one of the two permitted replacements. The leaf gates, root operator and signed endpoint all agree.

Give the root one external tick and divide each internal budget equally. The first tree assigns durations $(1/2,1/4,1/16,1/16,1/8)$, the second $(1/8,1/16,1/16,1/4,1/2)$. Both totals are one. Recording the completion time of the first leaf already distinguishes the two concatenations. This example has the smallest possible leaf count for this binary replacement. Each leaf's gate is determined by its depth parity. Enumerate ordered full binary trees by concatenating the two child depth lists after adding one to every entry. At leaf counts $1,2,3,4,5$ there are $1,1,2,5,14$ trees and $1,1,2,5,10$ distinct depth-parity vectors.

Even giving the left child a fixed fraction $p$ at a $G$ node and $q$ at a $K$ node cannot make the leaf durations agree in the two trees. Their first leaves get $p$ and $pqp$, unequal for $0<p,q<1$. The obstruction extends to a deterministic rule using only the parent's own data and assigning a positive share to each child. The root sees the same gate $G$ and budget $B$ in the two trees. Let $L$ be its left allocation. In the first tree the first leaf gets $L$ directly. In the second tree it undergoes two further left splits, each strictly reducing its share because the right child receives a positive amount. If each subtree additionally carries its final leaf count $N(v)$, a parent $v$ allocates fraction $N(c)/N(v)$ to each child $c$. Multiplying along a branch gives $B(v)=B\,N(v)/N(\mathrm{root})$. The ordered completion time of leaf $j$ is $jB/N(\mathrm{root})$, independent of the tree. Here $B=1$ gives $1/5$ to each leaf in either tree. A conserved total time budget is compatible with differing local speeds. The choice of speeds depends on what information the hierarchy carries.

## Loop curvature and prime clocks

<a id="mirror-arc-octant-four-signed-clock-curvatures"></a>

**Which signed closed-loop clock readings survive if the observer keeps just two ternary registers?** `MODEL / ARGUED` Accumulate the [left and right native cycle exponents](#mirror-arc-octant-native-additive-clock-classification) as $L,R\in\mathbb Z/3$, and put $r=(L+R)/2,\ s=(L-R)/2$ with division modulo three. An even-Hamming gate moves only $r$, an odd one only $s$, by its left exponent $\pm1$. Let a real signed increment depend only on the starting state $(r,s)$, the coordinate moved, and its direction. Require all native one-for-two substitutions and backtracks to preserve the accumulated reading.

Along each row, two successive positive steps equal one negative step. Thus the three horizontal forward increments $H(r,s)$ sum to zero in every row, with reverse increments given by signed edge reversal. The vertical forward increments $V(r,s)$ have zero sum in every column. These conditions suffice because each native replacement stays on a single row or column with both child steps opposite to the target direction. The six three-point lines each admit two independent numbers, giving twelve degrees of freedom. Differences of one global state potential account for eight, since adding a constant on the nine vertices preserves every edge difference.

The remaining four degrees of freedom are measured by the oriented elementary-square readings
$$
F(r,s)=H(r,s)+V(r+1,s)-H(r,s+1)-V(r,s).
$$
Every row and column of $F$ sums to zero, so the upper left two-by-two entries suffice. When all $F$ vanish, lattice integration is independent of exchanges of horizontal and vertical steps. The two coordinate periods vanish as well. Integration from a basepoint therefore defines a global potential. The kernel is exactly the eight-dimensional space of potential differences, giving rank four and realizing every curvature table with vanishing row and column sums.

For instance set $H(r,s)=f(r+1,s)-f(r,s)$ for $f(r,s)=\mathbf1_{\{(r,s)=(1,0)\}}$, and take zero vertical increments. Starting at $(0,0)$ apply the [two commuting physical gates](#mirror-arc-octant-noncommuting-history-invariant) in the order $A,B,A^{-1},B^{-1}$. The full quaternion transport returns to identity while the measured clock difference is one, and traversal in reverse gives minus one. Matching endpoints and every specified local replacement thus coexist with a nonzero closed-loop reading. These increments represent signed differences. Positive elapsed time requires its own clock.

<a id="mirror-arc-octant-free-four-spinor-loop"></a>

**Can two histories differ by a spinor sign when every additive clock on the two ternary registers reads zero?** `MODEL / ARGUED` Use words in the [commuting physical gates $A,B$](#mirror-arc-octant-noncommuting-history-invariant) and their inverses, allowing all native replacements when comparing them. Two such words are equivalent exactly when their $C_3*C_3$ normal forms agree. A common normal form is reached with $A^2=A^{-1}, B^2=B^{-1}$ and backtracks alone, and all other native replacements preserve it. Closure of the full signed operator means both exponent sums vanish modulo three.

Realize these loops on the bipartite graph $K_{3,3}$. Three row vertices join three column vertices, and the midpoint of edge $(r,s)$ represents the register state. A horizontal move goes between midpoints through their common row vertex, and a vertical move through the column vertex. Successive moves on the same line have a retraced half-edge, whose cancellation implements the order-three relations and inverse cancellations. Alternating nonzero syllables give paths with no backtracking. Conversely every reduced path between state midpoints gives a unique such normal form. Based loop classes therefore form a free group of rank four. The connected graph has nine edges and six vertices, leaving four edges outside a spanning tree. The [four additive curvatures](#mirror-arc-octant-four-signed-clock-curvatures) retain the corresponding signed circulation counts.

Define $[x,y]=xyx^{-1}y^{-1}$ and set $X=[A,B],\,Y=[A,B^{-1}],\,Z=[X,Y]$. Both $X,Y$ return to the same register state. Every reversible real clock adding increments along the edges reads exactly zero on $Z$. Add a rational Hurwitz memory register representing the free-product generators by $\tilde a=(-1+\mathbf i+\mathbf j+\mathbf k)/2,\ \tilde b=(-1+\mathbf i+\mathbf j-\mathbf k)/2$, multiplying on the right in word order. Both cube to one, so this record respects every local replacement and backtrack. Direct multiplication gives $\widetilde X=-\mathbf k,\ \widetilde Y=-\mathbf j,\ \widetilde Z=-1$. The empty history gives $+1$. A phase-locked identity reference applied to this additional register reads $\|(1+\widetilde Z)/2\|^2=0$, and reads one on the empty history. This is an explicit instrument for path order at the same physical endpoint.

<a id="mirror-arc-octant-rh-rational-curvature-inverse"></a>

**Can positive intensities on the zeta zeros recover a rational loop clock difference including its sign?** `MODEL / ARGUED` Take an [oriented square of the two ternary registers](#mirror-arc-octant-four-signed-clock-curvatures). The forward and reverse paths have identity quaternion transport and register readings $F,-F$. Give two equal-amplitude signal arms the phases $e^{\pm ik\gamma F\log P}$, with fixed prime $P$, positive integer $k$, and positive zeta-zero ordinate $\gamma$. Both scans and the count $N(Y)$ include each ordinate with its zero multiplicity. The bright port has intensity $I_k(\gamma)=\cos^2(k\gamma F\log P)$. For nonzero $F=a/b$ in lowest terms with $b>0$, one has
$$
M_k(F)=\lim_{Y\to\infty}\frac1Y\sum_{0<\gamma\le Y}\bigl(I_k(\gamma)-\tfrac12\bigr)
=
\begin{cases}
-\dfrac{\log P}{4\pi P^{k|F|}},& b\mid 2k,\\
0,&b\nmid 2k .
\end{cases}
$$
Since $I_k-1/2$ is half of $\cos(2k\gamma F\log P)$, the book's [frozen classical RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) allows Landau's formula at the fixed frequency $X=P^{2k|F|}>1$. Unique factorization makes this rational power of $P$ an integer precisely when $b\mid2k$, giving von Mangoldt weight $\log P$ there and zero otherwise. The first nonzero limit occurs at $k=b/\gcd(b,2)$, and its magnitude gives $|F|=k^{-1}\log_P[\log P/(4\pi|M_k|)]$. At $F=0$ the bright-port intensity is identically one, and its centered height-normalized sum is exactly $N(Y)/(2Y)\to+\infty$. When $F=-1$, the shifted scan has $F+1=0$ and uses this same zero branch.

Apply a known antisymmetric unit offset to the phase paths and measure $F+1$ as well. From the original $A=|F|$ and shifted $B=|F+1|$ one recovers $F=(B^2-A^2-1)/2$. This is identification from asymptotic readings. At $P=2,\ F=-1/3$, the first 100,000 positive ordinates give about $-0.027566$ for $k=3$ after normalization by the last ordinate, and about $-0.013775$ after the offset. The limits are $-\log2/(8\pi)$ and $-\log2/(16\pi)$. A finite noisy estimate of the denominator requires a separate error bound. [Ordinate data](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

<a id="mirror-arc-octant-identical-endpoint-prime-clock"></a>

**Can identical signed endpoints carry different prime-clock phases?** `MODEL / ARGUED` Take [one-gate and two-gate representations of the same operator](#mirror-arc-octant-each-gate-ten-two-step-words) and a unit input with common output $h$. Use the same known $h$ in the reference arm. An external clock applying one phase for the shared total budget gives identical intensities. Alternatively, let each executed gate multiply the signal by $e^{i\gamma\log P}$, for a fixed prime $P$ and positive zeta-zero ordinate $\gamma$. The bright-intensity difference is then $D(\gamma)=(\cos\theta-\cos2\theta)/2$, where $\theta=\gamma\log P$. Sampling the ordinates up to height $Y$ uniformly with multiplicity gives
$$
\Pr_Y(D>0)\longrightarrow \tfrac23,\qquad
\overline{D^2}(Y)\longrightarrow \tfrac14,\qquad
\sum_{0<\gamma\le Y}D(\gamma)
=-\frac{Y\log P}{4\pi}\left(P^{-1/2}-P^{-1}\right)+o_P(Y).
$$
Using the book's [frozen classical RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh), Landau's explicit formula gives $\sum_{0<\gamma\le Y}\cos(k\theta)=-Y\log(P)/(2\pi P^{k/2})+o_{P,k}(Y)$ at every fixed positive integral frequency $k$, with imaginary part $o_{P,k}(Y)$ for the complex exponential sum. Division by $N(Y)\asymp Y\log Y$ kills every nonzero Fourier mode. Thus $\theta$ is equidistributed modulo $2\pi$ and the first two cosines are orthogonal around the circle. The factorization $2D=(1-\cos\theta)(1+2\cos\theta)$ gives a positive difference on two thirds of the circle. Squaring and integrating, and taking the unnormalized first moment, give the remaining formulas.

For the first 100,000 positive ordinates, extend each tabulated number by the published error $3\cdot10^{-9}$ on either side. Test $\cos\theta>-1/2$ and exclude integers in $\theta/(2\pi)$ using 100-bit interval arithmetic. There are exactly 64,391 positive differences at $P=2$ and 62,899 at $P=5$, with no undecided intervals. This observation tests the placement of the incremental clock. A spacetime model must specify its physical clock coupling. [Ordinate table and precision](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

## Ihara phases of the gate-history graph

<a id="mirror-arc-octant-history-ihara-zeta"></a>

**What explicit formula results when primitive closed histories are counted as prime paths?** `MODEL / ARGUED` In the [register graph $K_{3,3}$](#mirror-arc-octant-free-four-spinor-loop), count oriented primitive closed walks without backtracking, including at the closing seam. Identify cyclic shifts, count reversal separately, and call a walk primitive when it is not a proper power of a shorter one. Let $\pi_m$ count these prime paths of length $m$ and define $Z(u)=\prod_{m\ge1}(1-u^m)^{-\pi_m}$. Then
$$
Z(u)^{-1}=(1-u^2)^4(1-4u^2)(1+2u^2)^4 .
$$
The graph has six vertices, nine edges and degree three. Its adjacency matrix has two all-ones three-by-three off-diagonal blocks, hence spectrum $3,-3,0,0,0,0$. The Ihara–Bass formula $Z(u)^{-1}=(1-u^2)^3\det(I-uA+2u^2I)$ gives the expression. With $u=2^{-s}$ the poles arising from the four zero adjacency eigenvalues have $\Re s=1/2$ and correspond to $u=\pm i/\sqrt2$. This critical line comes from the spectrum of the finite history graph. The classical zeta zeros in the prime-clock experiment have a separate arithmetic source. [Stark and Terras on finite graph zeta functions](https://www.sciencedirect.com/science/article/pii/S000187089690050X)

Let $B$ be the nonbacktracking transition matrix on 18 directed edges. Logarithmic differentiation gives $T_n=\operatorname{tr}B^n=\sum_{d\mid n}d\,\pi_d$. For odd $n$ this trace vanishes, and for $n=2m$ it satisfies
$$
T_{2m}=2\cdot4^m+8(-2)^m+8.
$$
The positive count minus its leading term $2\cdot4^m$ thus has an explicit alternating error on the square-root scale. Subtracting shorter periods by divisibility gives $18,12,72,180,714$ primitive closed paths at lengths $4,6,8,10,12$, respectively. This measure records the intrinsic cyclic path length. A based or externally timed count requires its own weighting.

<a id="mirror-arc-octant-ihara-phase-threshold"></a>

**Which spectral roots stay on the critical circle when one edge of the history graph carries a phase?** `MODEL / ARGUED` On the [six-vertex history graph](#mirror-arc-octant-history-ihara-zeta) give one row-to-column edge a transport phase $z$, $|z|=1$, its reverse phase $\bar z$, and all other edges phase one. Leaf gate counts are unchanged. Let $M$ be the three-by-three all-ones matrix with just its top left entry replaced by $z$. The phased vertex adjacency has blocks $M,M^*$ and hence eigenvalues given by the three singular values of $M$ and their negatives. One squared singular value is zero and the other two are
$$
x_\pm=\frac{9\pm\sqrt{81-32(1-\Re z)}}2 .
$$
The last two rows agree, giving rank at most two. The sum of squared entry moduli is nine and the four potentially nonzero two-by-two minors have modulus $|z-1|$. Thus $x_++x_-=9,\ x_+x_-=4|z-1|^2$, including the degenerate case $z=1$.

With $w_e$ denoting directed edge weights, set $T_{ev}=\mathbf1_{v=t(e)},\ S_{vf}=w_f\mathbf1_{v=o(f)},\ J_{e,\bar e}=w_{\bar e}$ with the other entries of $J$ zero. The nonbacktracking matrix is $TS-J$, and $J^2=I,\ ST=A_z,\ SJT=3I$. Eliminating the edge variables via $\det(I-UV)=\det(I-VU)$ gives
$$
\det(I-u(TS-J))=(1-u^2)^3\prod_{j=1}^3\big[(1+2u^2)^2-x_j u^2\big].
$$
Indeed $\det(I+uJ)=(1-u^2)^9$ and $(I+uJ)^{-1}=(I-uJ)/(1-u^2)$ leave a six-dimensional vertex determinant. [Weighted determinant methods for finite graphs](https://www.sciencedirect.com/science/article/pii/S0001870800919170)

For a vertex eigenvalue $\lambda$, both roots of $1-\lambda u+2u^2$ lie on $|u|=1/\sqrt2$ precisely when $|\lambda|\le2\sqrt2$. Thus **all vertex factors** simultaneously meet this circle precisely when $\Re z\le0$, with a repeated root at equality. The separate factor $(1-u^2)^3$ is explicit. For the rational turns $z=(3+4i)/5$ and $z=(-3+4i)/5$ one gets $x_+\simeq8.6292$ and $x_+\simeq7.2295$, on opposite sides of the threshold. The phase rule weights histories of a finite graph. An optical or spacetime interpretation requires an instrument implementing this edge phase.

<a id="mirror-arc-octant-ihara-four-flux-test"></a>

**With all four independent phases present, how long a loop trace decides the full vertex spectral condition?** `MODEL / ARGUED` In the [phased history graph](#mirror-arc-octant-ihara-phase-threshold), choose vertex phase references that make the five edges of a spanning tree have unit weight one. Write the remaining four phases as
$$
M=\begin{pmatrix}1&1&1\\1&a&b\\1&c&d\end{pmatrix},\qquad |a|=|b|=|c|=|d|=1 .
$$
Let $S$ be the sum of squared moduli of the nine two-by-two minors of $M$ and $P=|\det M|^2$. Let $T_j$ sum phase products of length-$j$ nonbacktracking oriented closed walks with a marked initial edge and no backtracking across the seam. All vertex-factor roots lie on $|u|=1/\sqrt2$ precisely when the following quantity is nonnegative.
$$
\det(8I-MM^*)=8S-P-64
=\frac{888-21T_4-2T_6}{12}.
$$
The three nonnegative eigenvalues of $MM^*$ have sum nine, pairwise-product sum $S$ and product $P$. At most one can reach eight, so the determinant sign decides whether the largest exceeds eight. The incidence elimination gives, for each of the six vertex eigenvalues $\lambda$, a pair $\mu_\pm$ of sum $\lambda$ and product two, and additionally three pairs $\pm1$. Summing fourth and sixth powers by $\mu^k=\lambda\mu^{k-1}-2\mu^{k-2}$ gives $T_4=72-4S,\ T_6=72-6S+6P$ and the criterion above.

The settings $(a,b,c,d)=(1,i,1,i)$ and $(1,i,(4-3i)/5,1)$ both have $S=8$ and $T_4=40$, while $P$ is zero and $4/5$ respectively. The first setting lies at the threshold and the second has vertex roots off the circle. All odd traces and the two-step trace vanish. Thus even all total traces through length five cannot decide the criterion throughout the model, whereas length six suffices. These measurements use oriented, interferometric loop-phase sums.

## Reconstructing four phases from loop exposures

<a id="mirror-arc-octant-isospectral-observer-circle"></a>

**Do the total loop traces at all lengths determine the phase on a specified path?** `MODEL / ARGUED` Fix vertex labels and the five tree-edge phase references of the [four-phase history graph](#mirror-arc-octant-ihara-four-flux-test). For any $|z|=1$, set $(a,b,c,d)=(z,z,-z,-z)$. The columns of $M$ are $h=(1,1,1)^t$ and two copies of $v=(1,z,-z)^t$. Their inner product is $h^*v=1$ and each has squared norm three. The two nonzero eigenvalues of $MM^*=hh^*+2vv^*$ therefore have sum nine and product $2(3\cdot3-1)=16$. The full eigenvalue list is
$$
0,\qquad \frac{9-\sqrt{17}}2,\qquad\frac{9+\sqrt{17}}2 .
$$
The graph determinant gives identical total nonbacktracking loop traces at every length throughout this circle. A vertex gauge preserving all five unit tree weights takes one common value at every vertex. Distinct values of $z$ thus give distinct labeled gauge classes. The oriented fundamental square through chord $a$ has holonomy $z$. Recombining it with a unit-phase reference yields the normalized intensity $|1+z|^2/4$, which is $1$ at $z=1$ and $1/2$ at $z=i$. Summing over all paths of each length loses a continuous measurable degree of freedom, even with access to arbitrarily long loops. A path-resolved interference measurement detects it.

<a id="mirror-arc-octant-twelve-exposure-phase-readout"></a>

**How can an observer recover the four chord phases using only total four-step loop traces?** `MODEL / ARGUED` The [isospectral circle at a fixed reference](#mirror-arc-octant-isospectral-observer-circle) motivates changing the measurement setting. Let $z=(a,b,c,d)$ denote the unknown chord phases with all five tree weights set to one. Orient the nine squares so that their transports are
$$
a,\ b,\ c,\ d,\ b/a,\ d/c,\ c/a,\ d/b,\ ad/(bc).
$$
The four initial edges and two directions of each square contribute eight times the real part of its transport to $T_4$. Take $\omega=e^{2\pi i/12}$ and $h=(1,4,7,10)$. For reading $j$, multiply each chord $z_\ell$ by the known factor $\omega^{jh_\ell}$ and record the total trace $t_j$, for $0\le j<12$. Then
$$
z_\ell=\frac1{48}\sum_{j=0}^{11}t_j\,\omega^{-jh_\ell}.
$$
The frequencies of the four chords and their reverses are $1,4,7,10$ and $11,8,5,2$ modulo twelve. The five other squares have frequencies $3,3,6,6,0$. Both signs of these frequencies avoid all eight chord bins. Discrete character orthogonality leaves the selected complex coefficient $4z_\ell$. If every total trace has absolute error at most $\varepsilon$, each recovered complex phase differs from its true value by at most $\varepsilon/4$. Every reading uses the same four-step window. The observer changes only the reference phases applied to the chords.

<a id="mirror-arc-octant-eleven-rational-phase-settings"></a>

**How many total traces recover all four chord phases with rational quarter-turn controls?** `MODEL / ARGUED` On the [isospectral history graph](#mirror-arc-octant-isospectral-observer-circle) use four sign rows $h=(1,x,y,xy)$ with $x,y=\pm1$. For unknown chord phases $z=(a,b,c,d)$, multiply chord $\ell$ by $\lambda h_\ell$ and read the total four-step trace $t_h(\lambda)$. Set $S_h=\sum_\ell h_\ell z_\ell$. Expanding the nine squares gives
$$
t_h(\lambda)=8\mathrm{Re}(\lambda S_h)+B_h,\qquad
B_h=8\mathrm{Re}\big[x(b/a+d/c)+y(c/a+d/b)+ad/(bc)\big].
$$
Read $\lambda=1,i$ on all four rows and $\lambda=-1$ on any three, for eleven readings in total. The three additional readings give $B_h=(t_h(1)+t_h(-1))/2$ on those rows. The identity $\sum_{x,y}xyB_h=0$ supplies the fourth background. Now $8S_h=t_h(1)-B_h+i(B_h-t_h(i))$, and sign-row orthogonality gives $z_\ell=\sum_h h_\ell S_h/4$. Every applied phase belongs to $\{1,-1,i,-i\}$.

Specify the complete observation list, including the chosen sign row and common unit phase $\lambda$ of every reading, before taking any readings and independently of the unknown chord phases. Require one fixed real-linear decoder to recover all four chords on the full labeled phase torus. With the four sign rows above, this requires at least eleven readings. The real and imaginary parts of the four single-chord characters are eight linearly independent real functions on the unknown phase torus. With only $r$ distinct sign rows their measurement columns have rank at most $2r$, so all four rows must occur. The five mixed characters are orthogonal to the single-chord characters on the torus. Their backgrounds span the three independent measurement columns $1,x,y$. The decoder must annihilate these three directions and still recover eight coefficients, requiring at least eleven real readings.

<a id="mirror-arc-octant-unrestricted-linear-phase-lower-bound"></a>

**Can independently chosen reference phases on every chord save the eleventh reading in a linear reconstruction?** `MODEL / ARGUED` Suppose each observation gives one total four-step trace, all interventions are specified in advance, and a fixed real-linear decoder recovers the real and imaginary parts of all chords for every unknown phase assignment. The [eleven rational readings](#mirror-arc-octant-eleven-rational-phase-settings) attain the minimum even in this larger class.

Collect the four applied unit weights over the $n$ readings in columns $A,B,C,D\in\mathbb C^n$, with products and quotients taken coordinatewise. The eight real coefficient columns of the single-chord characters must be independent, since the decoder recovers eight independent real functions on the phase torus. In particular $A,B,C,D$ must be complex-linearly independent. Put $X=B/A,\ Y=C/A,\ Z=AD/(BC)$. The five mixed squares have control columns $X,Y,Z,XZ,YZ$. Their real and imaginary parts span a real background space annihilated by the decoder, by orthogonality of the mixed and single-chord characters on the torus.

If the background had dimension at most two, its complexification $W$ would have complex dimension at most two and contain all five columns. The independence of $B,C$ gives independence of $X,Y$, so $W=\mathrm{span}_{\mathbb C}(X,Y)$. Coordinatewise multiplication by $Z$ sends this basis into $W$ and is invertible on $W$ because every coordinate of $Z$ is nonzero. As $Z\in W$, its preimage, the constant column $1$, also belongs to $W$. Thus $1,X,Y$ are dependent. Multiplication by $A$ contradicts independence of $A,B,C$. The background therefore takes at least three real dimensions, in addition to the eight needed for recovery, giving $n\ge11$. The argument assumes preset controls and real-linear decoding. Adaptive and nonlinear reconstruction remain separate questions.

## Prime clocks on the critical circle and their phase margins

<a id="mirror-arc-octant-graph-threshold-prime-clock"></a>

**How often does the phased history graph pass the critical-circle test on a clock sampled at the classical zeta zeros?** `MODEL / ARGUED` In the [one-edge phased history graph](#mirror-arc-octant-ihara-phase-threshold) take $z=P^{i\gamma}$, with $P$ a fixed prime and $\gamma$ a positive ordinate of the classical zeta zeros. All vertex spectral roots lie on the graph critical circle precisely when $\cos(\gamma\log P)\le0$. Each classical zero thus supplies one graph phase setting. With the book's [frozen classical RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh), Landau's formula at $P^k$ makes every fixed nonzero integral frequency average tend to zero. The fraction passing the test consequently tends to $1/2$ for ordinates sampled with multiplicity.

First-order Fejér smoothing of the half-circle indicator gives the nonnegative reading $W(\theta)=1/2-\cos\theta/\pi$. Indeed the first complex Fourier coefficient of the interval $\pi/2\le\theta\le3\pi/2$ is $-1/\pi$, and the first Fejér kernel multiplies each of the two unit-frequency coefficients by $1/2$. This instrument retains the fixed-prime bias
$$
\lim_{Y\to\infty}\frac1Y\sum_{0<\gamma\le Y}\left(W(\gamma\log P)-\tfrac12\right)
=\frac{\log P}{2\pi^2\sqrt P}.
$$
This follows from $\sum\cos(\gamma\log P)=-Y\log(P)/(2\pi\sqrt P)+o_P(Y)$. Height normalization retains the leading term.

Enlarge each of the first 100,000 tabulated ordinates by the stated error $3\cdot10^{-9}$ on either side and test the cosine sign with 100-bit ball arithmetic. There are 53,258 passes at $P=2$ and 55,123 at $P=5$, with no undecided intervals. The smoothed biases normalized by the last ordinate are approximately $0.02481945$ and $0.03645605$, against limits $0.02483023$ and $0.03646360$. The graph supplies the critical-circle test and the classical zeros supply its sample points, each of which can be checked independently. [Ordinate data](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

<a id="mirror-arc-octant-four-prime-loop-trace-bias"></a>

**How do four independent prime clocks enter the four- and six-step loop traces?** `MODEL / ARGUED` In the [four-phase criterion](#mirror-arc-octant-ihara-four-flux-test) assign phases $P_j^{i\gamma}$ to the four nontree edges, for four distinct primes $P_j$ and a positive classical zeta-zero ordinate $\gamma$. Write $C=\sum_{j=1}^4\log(P_j)/\sqrt{P_j}$. Using the book's [frozen classical RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh), one has
$$
\lim_{Y\to\infty}\frac1Y\sum_{0<\gamma\le Y}T_4(\gamma)=-\frac4\pi C,\qquad
\lim_{Y\to\infty}\frac1Y\sum_{0<\gamma\le Y}T_6(\gamma)=0 .
$$
The cyclic nonbacktracking walks of lengths four and six on $K_{3,3}$ are simple cycles. Repetition of a vertex would split the closed walk into two subloops each of length at least four. A simple unoriented cycle of length $n$, with all initial edges and both directions, contributes $2n\cos(\gamma\log X)$, where $X$ is the direction-weighted product of primes on the traversed nontree edges. Inversion may be used to put $X>1$. Exactly four of the nine squares use a single nontree edge, contributing $8\sum_j\cos(\gamma\log P_j)$. The other squares contain at least two distinct primes. The six hexagons also contain at least two nontree edges, since each single nontree edge and its unique tree path form a square. Each edge occurs at most once. These mixed frequencies and their reciprocals therefore have zero von Mangoldt term. Landau's formula for this finite frequency set gives the two limits.

The criterion value $D=(888-21T_4-2T_6)/12$ thus has zero-count-normalized mean tending to 74, and the centered height-normalized sum $\sum(D-74)/Y$ tends to $7C/\pi$. Mean criterion value and fraction passing measure different quantities. For $(a,b,c,d)=(2^{i\gamma},3^{i\gamma},5^{i\gamma},7^{i\gamma})$, summing over the first 100,000 positive ordinates and dividing by the last height gives four- and six-step traces about $-3.28592$ and $0.00204$, against limits about $-3.28453$ and $0$. The centered criterion reading is about $5.75001$, against a limit about $5.74792$. [Ordinate data](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

<a id="mirror-arc-octant-four-prime-circle-fraction"></a>

**Does the graph critical-circle test have a limiting pass fraction under four distinct prime clocks?** `MODEL / ARGUED` Substitute $P_j^{i\gamma}$ for the phases in the [four-clock loop criterion](#mirror-arc-octant-four-prime-loop-trace-bias), with four distinct primes and positive ordinates counted with multiplicity. For each nonzero integer vector $k$, the frequency $\prod_jP_j^{k_j}$ is a positive rational distinct from one. Invert it if needed and use the book's Landau formula. The corresponding Fourier mode tends to zero after normalization by $N(Y)$. The four angles are therefore jointly equidistributed on their torus. The criterion $D=\det(8I-MM^*)$ is a nonzero real trigonometric polynomial, whose zero set has measure zero. This follows by taking one variable at a time, using finiteness of the roots of each nonzero univariate polynomial and applying induction to slices with all coefficients zero. The pass fraction thus tends to the normalized volume $V$ of $D\ge0$ on the torus.

This volume also has a three-dimensional integral. Fix the first three phases and write the fourth as $e^{it}$. Each two-by-two minor and the determinant has degree at most one in the fourth entry. Consequently $D=C+U\cos t+V_1\sin t$. Put $R=\sqrt{U^2+V_1^2}$. For $R=0$ the slice fraction is $\mathbf1_{C\ge0}$. Otherwise it is $1,0,\arccos(-C/R)/\pi$ for $C\ge R$, $C\le-R$, and $|C|<R$ respectively. Integration over the first three angles gives $V$. Isolated equality points do not change a slice fraction.

The bounds $74/125\le V\le1-7^{-4}$ require no numerical quadrature. The lower bound uses $\mathbb E D=74$ and $D\le125$ on the pass region: the three nonnegative eigenvalues of $8I-MM^*$ sum to fifteen, so their product is at most five cubed. Off that region $D<0$. For the upper bound put every phase angle in $[-\pi/7,\pi/7]$. Testing the normalized all-ones direction gives $\|M\|\ge(5+4\cos(\pi/7))/3>2\sqrt2$, so the entire box fails. For primes $2,3,5,7$ and the first 100,000 actual ordinates, 105-bit interval evaluation of the fourth- and sixth-trace criterion, enlarging each ordinate by $\pm3\cdot10^{-9}$, gives 98,235 strict passes and 1,765 strict failures with no unresolved cases. This fraction concerns the finite prefix. The integral gives the asymptotic fraction. [Ordinate data](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

<a id="mirror-arc-octant-loop-phase-error-margin"></a>

**How much phase error can the four clocks tolerate across the finite critical-circle experiment?** `MODEL / ARGUED` In the [four-prime phase experiment](#mirror-arc-octant-four-prime-circle-fraction), let $\delta_j$ be the angular errors actually applied to the four nontree edges, in radians. The criterion $D=(888-21T_4-2T_6)/12$ satisfies the global bound
$$
|\Delta D|\le64\sum_{j=1}^4|\delta_j|\le256\max_j|\delta_j|.
$$
Each edge occurs in four of the nine squares and four of the six hexagons. Their oriented, initial-edge-marked multiplicities are eight and twelve, and $|\cos x-\cos y|\le|x-y|$. Hence $|\Delta T_4|\le32\sum|\delta_j|$ and $|\Delta T_6|\le48\sum|\delta_j|$. Substitution gives the claim. If an instrument measures the two traces directly with absolute errors bounded by $e_4,e_6$, the criterion error is at most $(21e_4+2e_6)/12$. Each estimate states the corresponding input measurement.

For the first 100,000 positive zeta ordinates and primes $2,3,5,7$, the smallest $|D|$ occurs at ordinate number 79,577 in one-based table order. Interval arithmetic gives $0.0063734<|D|<0.0063746$ there, with the next smallest above $0.009849$. Enlarge every tabulated number by $\pm3\cdot10^{-9}$ and evaluate its fifteen elementary loop cosines at 105-bit ball precision. Pairwise comparison with the minimizing interval separates it from all others. Consequently additional errors of at most $0.00002489$ radians per nontree edge preserve all 100,000 classifications. This is a sufficient precision for the stated sample. A claim for unbounded depth or for all zeros would require a new minimum-margin estimate. [Ordinate table and precision](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

## Phase inversion from finite observations at Riemann zeros

<a id="mirror-arc-octant-rh-phase-recovery"></a>

**Can one real trace record recover the complex phases of four specified paths?** `MODEL / ARGUED` On the [four-chord history graph](#mirror-arc-octant-ihara-four-flux-test) fix unknown phases $z=(a,b,c,d)$. Apply a known clock to each chord using four distinct primes $P_\ell$. At a positive classical zero ordinate $\gamma$, the chord weights become $z_\ell P_\ell^{i\gamma}$. Record a single real number $t(\gamma)=T_4$ together with the ordinate. Let $N(Y)$ count $0<\gamma\le Y$ with multiplicity. Each labeled chord then satisfies
$$
z_\ell=\lim_{Y\to\infty}\frac{1}{4N(Y)}
\sum_{0<\gamma\le Y}t(\gamma)P_\ell^{-i\gamma}.
$$
Let $E$ contain the nine exponent vectors of $a,b,c,d,b/a,d/c,c/a,d/b,ad/(bc)$ and their negatives. Write $P^m=\prod_jP_j^{m_j}$ and similarly for $z^m$. Each square and its reverse have four initial edges, so $t(\gamma)=4\sum_{m\in E}z^m(P^m)^{i\gamma}$. Multiplying by the conjugate reference clock gives a single constant term at $m=e_\ell$, by unique factorization. For each remaining fixed rational frequency $X=P^{m-e_\ell}\ne1$, the [book's frozen classical RH and Landau formula](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) give $\sum_{0<\gamma\le Y}X^{i\gamma}=O_X(Y)$. For $0<X<1$, use the conjugate sum at the reciprocal. Since $N(Y)\sim Y\log Y/(2\pi)$, the other terms vanish after division by the zero count. Retaining the ordinate of each reading allows the observer to correlate the aggregate trace with each labeled reference clock and recover its orientation.

<a id="mirror-arc-octant-eighteen-zero-inversion"></a>

**How many classical zero-clock readings suffice for a finite inversion with an error bound?** `MODEL / ARGUED` In the [four-clock observation](#mirror-arc-octant-rh-phase-recovery), take $P=(2,3,5,7)$. Order its eighteen oriented square exponents $m\in E$ by $a,b,c,d$, the five mixed monomials, and then the reverses of these nine. For the first $n$ tabulated positive zero ordinates $g_k$, let $V_{km}=\exp(i g_k\log P^m)$. Ideal data at these ordinates satisfy $t/4=Vw$, where $w_m=z^m$. The four desired chord readings are the first four entries of $w$.

The first eighteen rows already form an invertible square matrix. To reproduce the certificate, enclose each tabulated $g_k$ by a real ball of radius $3\cdot10^{-9}$. Evaluate the entries in 128-bit complex ball arithmetic and compute $B=V^{-1}$ for $n=18$ and $B=(V^*V)^{-1}V^*$ for $n=32$. Both interval inversions succeed. The largest of the first four absolute row sums $\sum_k|B_{\ell k}|$ is below $7.70$ and $1.13$, respectively. Use the listed primes in order and count rows starting with the first positive zero. [Ordinate data and precision](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

When the instrument samples at the actual ordinates and the inversion uses the tabulated centers, the timestamp contribution to the error in each $t$ is at most $4(3\cdot10^{-9})\sum_{m\in E}|\log P^m|<1.91\cdot10^{-7}$, by $|e^{ix}-e^{iy}|\le|x-y|$. If the additional trace measurement error is at most $\varepsilon$, the complex error on each recovered chord is bounded by $(7.70/4)(\varepsilon+1.91\cdot10^{-7})$ with eighteen readings. With thirty-two readings the coefficient improves to $1.13/4$. The finite certificate uses the tabulated ordinates directly. The asymptotic Landau formula explains the corresponding correlations over a growing zero sample.

<a id="mirror-arc-octant-four-zero-quadrature"></a>

**Can a common reference reduce both zero-clock drift and the required sampling height?** `MODEL / ARGUED` In the [four-chord inversion](#mirror-arc-octant-rh-phase-recovery), multiply all four chords at each selected $\gamma$ by a common phase $\lambda=1,-1,i$ and read the three total traces $t_+,t_-,t_i$. The five mixed squares have degree zero in the common phase and the four single-chord squares have degree one. Thus $B=(t_++t_-)/2$ gives
$$
S(\gamma)=\frac{t_+-B+i(B-t_i)}8
=\sum_{j=1}^4z_jP_j^{i\gamma}.
$$
Multiply by $P_\ell^{-i\gamma}$ and subtract $z_\ell$. The three remaining frequencies are ratios of distinct primes. Under the imported RH, Landau's formula makes their sum over zeros tend to zero after division by height $Y$. Every reading uses the same four-step total trace with an adjusted common reference.

Take $(P_1,P_2,P_3,P_4)=(2,3,5,7)$ and the first four tabulated positive ordinates $g_k$. For $U_{kj}=\exp(i g_k\log P_j)$, enclosing each ordinate in a ball of radius $3\cdot10^{-9}$ and evaluating in 128-bit complex balls gives $9.6380<|\det U|<9.6382$ and $\max_j\sum_k |(U^{-1})_{jk}|<1.583$. Four heights with three real readings per height therefore suffice to recover the four complex phases. If the error in each total trace is at most $\varepsilon$, the real and imaginary errors in $S$ are at most $\varepsilon/8$ and $2\varepsilon/8$, respectively. Sampling at the actual ordinates and inverting at the tabulated centers gives each reconstructed chord complex error at most $1.583(\sqrt5\,\varepsilon/8+1.61\cdot10^{-8})$, with the timestamp term coming from $(3\cdot10^{-9})\sum_j\log P_j$. [Ordinate data](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

<a id="mirror-arc-octant-rh-neighbor-phase-drift"></a>

**Which paths contribute to the leading error in recovering a chord phase at the zeta zeros?** `MODEL / ARGUED` In the [single-trace zero-clock inversion](#mirror-arc-octant-rh-phase-recovery), arrange chords $a,b$ in one row and $c,d$ in the next. Write $k\sim\ell$ if the distinct chords share a row or column. Each chord has two neighbors. For four distinct primes $P_\ell$, subtract the constant signal and normalize by height to obtain the complex drift
$$
\lim_{Y\to\infty}\frac1Y\sum_{0<\gamma\le Y}
\left(\frac{t(\gamma)}4P_\ell^{-i\gamma}-z_\ell\right)=
-\frac1{2\pi}\left(\bar z_\ell\frac{\log P_\ell}{P_\ell}
+z_\ell\sum_{k\sim\ell}\bar z_k\frac{\log P_k}{\sqrt{P_k}}\right).
$$
The conjugate reference shifts the oriented exponent $m$ to $m-e_\ell$. For $\ell=a$, the terms $a^{-1},a/b,a/c$ give $P_a^{-2},P_b^{-1},P_c^{-1}$ respectively. Every other nonconstant term involves at least two distinct primes. Exchanging the two rows or columns gives the same relation for each other chord. Under the imported RH, Landau's formula and complex conjugation give the height coefficient $-\log P/(2\pi P^{j/2})$ at $P^{-j}$ and zero at each mixed frequency. The opposite corner contributes no leading drift. The numerator of the square-frequency term is $\log P_\ell$.

## Bilateral gate substitutions and reversed histories

<a id="mirror-arc-octant-native-bilateral-swap-count"></a>

**How many pairs of the 64 native bilateral gate labels can one change of observation frame actually exchange?** `MODEL / ARGUED` In the [native gate table](#mirror-arc-octant-each-gate-ten-two-step-words), write $u_a=(1+a_1i+a_2j+a_3k)/2$ for $a\in\{\pm1\}^3$. The gate is $H_{a,b}(q)=u_aq\bar u_b$. Require one frame change $q\mapsto JqJ^{-1}$ to exchange two distinct gates $H_{a,b}$ and $H_{c,d}$ in both directions. All factors have scalar part $1/2$, which rules out the simultaneous negative representative of a bilateral operator. The resulting proper three-dimensional rotation must exchange $a,c$ and $b,d$ simultaneously.

Among $64\cdot63=4032$ ordered pairs of distinct gates, **544** admit such a frame and **192** admit a rational unit quaternion $J$. The enumeration uses integers. Exchanging either pair of distinct vectors negates their difference, so the rotation is a half-turn. Its axis $n$ must be perpendicular to $a-c,b-d$ and parallel to every nonzero sum among $a+c,b+d$. Enumerate $a,b,c,d\in\{\pm1\}^3$, omitting identical gates. When a sum is nonzero, divide it by its coordinate gcd to get a primitive axis and check these conditions. If both sums vanish, use the primitive cross product of $a,b$ when they are nonparallel. For parallel vectors their entire perpendicular plane remains. The counts are $192$ unique axes of squared primitive norm one, $336$ of squared norm two, $16$ plane cases, and $3488$ inadmissible pairs, counting ordered gate pairs throughout.

A norm-one axis supplies a rational unit lift. A primitive axis of squared norm two requires division by $\sqrt2$. In any of the sixteen planes, a rational unit axis would clear denominators to a primitive integer quadruple $(x,y,z,t)$ satisfying $\pm x\pm y\pm z=0$ and $x^2+y^2+z^2=t^2$. The plane equation forces $t$ even, and the norm equation modulo four then forces $x,y,z$ all even. This is impossible. These exchanges admit real spin lifts, and conjugation by an unnormalized nonzero rational direction in the plane realizes a rational frame matrix.

<a id="mirror-arc-octant-ten-replacements-read-backwards"></a>

**If the two half-tick gates exchange places, does the transport equivalent to one full gate persist?** `MODEL / ARGUED` For each [native gate with ten two-step representations](#mirror-arc-octant-each-gate-ten-two-step-words), fix the forward gates $G_1,G_2$ and their total scheduled duration. Here the two forward operations exchange places. Retracing a path would also invert each gate. Of the $640$ two-step representations across all $64$ single gates, precisely **64** retain their signed endpoint operator after the exchange. Each of the other **576** reaches a different native single gate.

Write the two target sign triples as $a,b\in\{\pm1\}^3$. In the three factorizations with positive scalar output on one side, the signs of the factors $u_x,u_y$ differ in exactly two positions. Their product has imaginary part proportional to $x+y+x\times y$, changing to $x+y-x\times y$ after the exchange. The one coordinate where the signs coincide supplies their nonzero sum. The other two carry the cross product, so the exchanged output flips those two target signs. For a fixed target the three factorizations retain different coordinates. Prescribing the unchanged axis determines both the sum and the cross product and hence the ordered factors on the other two coordinates. This can also be checked on all 64 ordered pairs of sign triples. For a negative scalar output the unique factorization giving $-u_a$ is the repeated factor $u_{-a}^2=-u_a$.

Thus exactly one of the ten words repeats a gate and still gives its own target after exchange. The remaining nine go once each to the nine labels $(a',b')$ at Hamming distance two from $a$ and from $b$ respectively. With equal endpoints and duration in the prescribed order, exchanging the half ticks supplies an additional test of transport.

## Parity memory and Landau returns under path reversal

<a id="mirror-arc-octant-parity-hidden-in-one-query"></a>

**Can one use of the unknown native gate reveal its two sign products, even with a coherent reference?** `MODEL / ARGUED` For a [native bilateral gate](#mirror-arc-octant-each-gate-ten-two-step-words) $H_{a,b}$ use the products of the left and right sign triples as two bits. Given these bits, select one of their sixteen gates uniformly. Apply the gate to a four-dimensional payload, with an arbitrary finite coherent reference allowed. All four bit pairs give the same averaged channel. One observation therefore leaves the prior distribution of those two bits unchanged.

Use the unit input $\Omega=\frac12\sum_{j=0}^3 e_j\otimes e_j$ and call the output $v_{ab}$. The inner product of two outputs is $\mathrm{tr}(H_{a,b}^tH_{c,d})/4=\langle u_a,u_c\rangle\langle u_b,u_d\rangle$. At fixed sign product the four one-sided rotors form an orthonormal basis. Between the two one-sided bases every overlap has magnitude $1/2$. Thus the $v_{ab}$ of each sixteen-gate block form an orthonormal basis of dimension sixteen. Their uniform mean density matrix is $I_{16}/16$ for every block. This normalized channel matrix uniquely specifies the map on all inputs, namely $X\mapsto\mathrm{tr}(X)I_4/4$, including its action in the presence of a reference.

For identifying the specific gate among all $64$ equally likely labels, the best one-use success probability is exactly $1/4$. For any fixed pure input the outputs lie in a subspace of dimension at most sixteen, the maximum dimension of the span of the four-by-four gate matrices. Compressing a discrimination measurement to that subspace, the sum of the correct probabilities is bounded by the sum of the measurement operator traces, at most sixteen. Mixed inputs can first be purified. Conversely, on the outputs for $\Omega$, the operators $|v_{ab}\rangle\langle v_{ab}|/4$ form a measurement since the four bases each resolve the identity. Every label has correct probability $1/4$, attaining the worst-label optimum as well.

<a id="mirror-arc-octant-reversed-history-parity-memory"></a>

**Which parts of the initial label persist if each frame reset chooses a uniform two-step representation and exchanges its order?** `MODEL / ARGUED` Add an explicit sampling protocol to the [ten representations of a native gate](#mirror-arc-octant-ten-replacements-read-backwards). At each reset choose uniformly among those of the current gate, independently of past choices given that gate. Exchange the two forward half ticks and use the resulting gate as the new input. The sign products $\prod_i a_i,\prod_i b_i$ are conserved. Each product allows four sign triples, so the two split the $64$ gates into four disjoint blocks of $16$. A step can stay at the current pair or change both labels independently to one of their three other values. Each of these ten outcomes has probability $1/10$. All states in a block communicate within two steps, and its unique stationary law is uniform.

Let $K$ be the adjacency matrix of the complete graph on four vertices. The transition matrix on each block is $P=(I+K\otimes K)/10$. The constant and orthogonal subspaces of $K$ have eigenvalues $3,-1$, giving eigenvalues $1,-1/5,1/5$ of $P$ with multiplicities $1,6,9$. Starting at one specified state, let $d_r$ be the total variation distance to the uniform law of its block after $r$ steps. Then
$$
d_{2k}=\frac{15}{16}\,5^{-2k},\qquad
d_{2k+1}=\frac38\,5^{-2k},\qquad k\ge0 .
$$
Writing $\Pi$ for uniform projection gives $P^{2k}=\Pi+5^{-2k}(I-\Pi)$ and $P^{2k+1}=\Pi+5^{-2k}(P-\Pi)$. After one step the uniform ten-state support has distance $3/8$ from the uniform sixteen-state law. Among one hundred equiprobable two-step histories, ten return to the starting state and six reach each other state. Both sign products persist at every reset, while the distinguishability of the initial label within the block decays at the rate above.

<a id="mirror-arc-octant-two-use-hidden-parity"></a>

**Can a second use of the same unknown gate expose the sign products hidden in one use?** `MODEL / ARGUED` In the [single-use parity experiment](#mirror-arc-octant-parity-hidden-in-one-query), choose one of the $64$ gates uniformly. Apply that same gate to two independent coherent label probes $\Omega$ and measure their outputs jointly. The identification of $v_{ab}$ with $u_a\otimes u_b$ is a fixed isometry since all pairwise inner products agree. Reordering tensor factors separates the two parity bits into identical one-sided problems.

On one side, each sign product specifies four orthonormal units $u_j$. With a repeated label the two-copy mixture is $\rho_\pm=P_\pm/4$, where $P_\pm$ projects onto the span of the four $u_j^{\otimes2}$. Opposite sign products give one-copy inner products $\pm1/2$, so the cross Gram matrix of the two-copy bases has every entry $1/4$. It has singular value one in the constant direction and zero on its three-dimensional complement. The two four-dimensional spaces thus share one line and have mutually orthogonal remaining three-dimensional subspaces. Measurement of these three subspaces identifies the bit without ambiguity with probability $3/4$. With probability $1/4$ the common line leaves both bit values equally likely. The optimal success rate with mandatory guessing is $7/8$.

The two sides have product priors and product conditional states, and the projections above commute. For these two prescribed probes the probability of learning both bits without ambiguity is $9/16$. When both guesses are mandatory, the optimal joint success probability is $(7/8)^2=49/64$, by maximizing the posterior separately on each coordinate in the common diagonal basis. Fresh independent gate draws in the same block instead give two copies of the same fully mixed average output, leaving the parity hidden.

<a id="mirror-arc-octant-parity-exposure-law"></a>

**After $r$ exposures of the same native gate, what is the optimal error for one hidden sign bit?** `MODEL / ARGUED` Extend the [two-exposure experiment](#mirror-arc-octant-two-use-hidden-parity). Hold the sampled gate fixed, use the same coherent label input each time, and measure the $r$ outputs jointly. On either side the two priors are equal and the other side is independent. Let $p_r$ be the best success probability for a mandatory bit decision on these prescribed outputs. For $r\ge1$,
$$
p_r=\begin{cases}
(1+\sqrt{1-2^{2-2r}})/2,&r\text{ odd},\\
(7+\sqrt{1-2^{4-2r}})/8,&r\text{ even}.
\end{cases}
$$
The one-sided conditional states are $P_\pm/4$, where $P_\pm$ project onto the spans of the four $u_j^{\otimes r}$. At odd $r$ the cross Gram matrix is a sign Hadamard matrix times $2^{-r}$, with four singular values $2^{1-r}$. At even $r$ it is the all-ones matrix times $2^{-r}$, with singular values $2^{2-r},0,0,0$. For singular values $\sigma_j$, the difference of the projections has eigenvalues $\pm\sqrt{1-\sigma_j^2}$ in each nontrivial principal-angle plane, with zero contribution from shared directions. The optimal equal-prior binary measurement assigns the positive and negative spectral spaces of the difference of the conditional states to opposite guesses. This gives $p_r=1/2+\sum_j\sqrt{1-\sigma_j^2}/8$, including $p_1=1/2$ and $p_2=7/8$. Both branches satisfy $1-p_r\sim4^{-r}$, so an extra exposure asymptotically divides the bit error by four in this experiment.

<a id="mirror-arc-octant-reversal-return-landau-law"></a>

**Which positive spectral reading at the Riemann zeros comes from returns after exchanging native two-step histories?** `MODEL / ARGUED` For the [within-block transition matrix](#mirror-arc-octant-reversed-history-parity-memory) $P$ and a fixed gate $x$, normalize the excess return probability as $m_r=(P^r_{xx}-1/16)/(15/16)=(3/5)(1/5)^r+(2/5)(-1/5)^r$. Taking these as symmetric Fourier coefficients gives the strictly positive observable
$$
W(\theta)=1+2\sum_{r\ge1}m_r\cos(r\theta)=\tfrac35K_{1/5}(\theta)+\tfrac25K_{-1/5}(\theta),\qquad
K_t(\theta)=\frac{1-t^2}{1-2t\cos\theta+t^2}.
$$
Under the [book's frozen classical RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh), fix a prime $p$ and sample the positive zero ordinates with multiplicity. For $u=1/(5\sqrt p)$,
$$
\lim_{Y\to\infty}\frac1Y\sum_{0<\gamma\le Y}[W(\gamma\log p)-1]
=-\frac{\log p}{\pi}\frac{u(1+5u)}{5(1-u^2)} .
$$
The height-normalized Landau main term at frequency $p^r$ is $-\log(p)/(2\pi p^{r/2})$. For the full Fourier series set $L=\lceil2\log\log Y/\log5\rceil$. After division by $Y$, the Fourier tail contributes $O(5^{-L}\log Y)=o(1)$ since $N(Y)=O(Y\log Y)$. The retained frequencies are bounded by $p^L$, at most a fixed power of $\log Y$ up to a constant. Each integer frequency is at distance at least one from a distinct prime power. [Gonek's uniform formula, Theorem 1](https://www.sas.rochester.edu/mth/people/faculty/gonek-steve/assets/pdf/8-landau-form.pdf) bounds the total error for the $L$ terms by a fixed power of $\log Y$, which vanishes after division by $Y$. Summing the two geometric series in the main term gives the displayed expression.

Using the first 100,000 positive ordinates with the last as the denominator, enlarge each tabulated ordinate by $3\cdot10^{-9}$ on either side and evaluate in 96-bit ball arithmetic. For $p=2,5$, the centered readings are approximately $-0.01086562,-0.01336353$, against respective limits of $-0.01087064,-0.01336966$. [Ordinate data](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

## Inversion and conditioning at classical zeros

<a id="mirror-arc-octant-ninety-classical-zero-memory-certificate"></a>

**With the same ninety single-port readings, how much does changing the zero-sampling window affect inversion error?** `MODEL / ARGUED` For the [ten-path prime clocks](appendix-g-native-phase-readouts.md#mirror-arc-octant-ten-path-rh-memory-readout), take the first ten primes in increasing order, $2,3,5,7,11,13,17,19,23,29$. List $j<k$ lexicographically and put $w_{jk}=\log(p_k/p_j)>0$. Order the unknowns as the forty-five real parts followed by the forty-five imaginary parts. For $y=(100V-10)/2$, the matrix row at height $g$ contains the forty-five $\cos(g w_{jk})$ followed by the forty-five $-\sin(g w_{jk})$.

Index positive zeros starting at one and select indices $1+h t$, $0\le t<90$. Compare strides $h=1$ and $h=500$. Enclose each tabulated ordinate in a ball of radius $3\cdot10^{-9}$ and evaluate logarithms, trigonometric functions, and the matrix inverse in 128-bit real ball arithmetic. Both matrices are invertible. Sum the lower endpoints of the absolute inverse entries in each row and take the maximum to bound the induced infinity norm below. Repeating with upper endpoints bounds it above. The results are
$$
61187<\|A_1^{-1}\|_\infty<62621,\qquad
17.940<\|A_{500}^{-1}\|_\infty<17.942 .
$$
Both designs use the same instrument, paths, and number of observations. For componentwise bounded perturbations of $y$, the worst-case amplification at the first ninety consecutive zeros exceeds that for the spaced sample by a factor of $3400$. [Ordinate data and precision](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

Inverting at the tabulated centers while sampling at the actual ordinates adds at most $3\cdot10^{-9}\sum_{j<k}w_{jk}<1.435\cdot10^{-7}$ to each $y$ error, since $|G_{jk}|\le1$. At stride $500$, if each intensity $V$ has absolute error at most $\epsilon$, each recovered real or imaginary part has error at most $17.942(50\epsilon+1.435\cdot10^{-7})$. This is a finite calculation for the specified ordinates and linear measurement design.

<a id="mirror-arc-octant-rational-setting-stability"></a>

**How stable can the ninety-reading inversion be when every reference phase must have rational coordinates?** `MODEL / ARGUED` Retain the ten integer carriers of the [ten-path cyclic design](appendix-g-native-phase-readouts.md#mirror-arc-octant-ninety-path-memory-readings) and the readings $r=1,\ldots,90$. Use the rational unit rotor
$$
\lambda=\frac{(b+ia)^2}{b^2+a^2},\qquad
\delta=\left|2\arctan(a/b)-2\pi/91\right|.
$$
The matrix coefficient in row $r$ at frequency $k=d_j-d_i\ne0$ is $\lambda^{rk}$. By $|e^{ix}-e^{iy}|\le|x-y|$, the operator two-norm difference from the ideal cyclic matrix is bounded by the Frobenius norm and hence by
$$
E=\delta\sqrt{\sum_{r=1}^{90}r^2\sum_{i\ne j}(d_j-d_i)^2}.
$$
The extremal singular values of the cyclic matrix are $\sqrt{91}$ and one. For $E<1$ the rational design therefore has two-norm condition number at most $(\sqrt{91}+E)/(1-E)$. For $(a,b)=(22,637)$, evaluating the arctangent in 96-bit real balls gives $\delta<3.470\cdot10^{-7}$ and $E<0.06759$, yielding condition number below $10.31$. With $(309,8947)$ one has $\delta<3.560\cdot10^{-9}$ and $E<0.000694$, giving a bound below $9.547$. The actual controls require only integer powers of one rational rotor. The real angle is used to certify stability against the ideal condition number $\sqrt{91}\approx9.5394$.

## Landau drift against a stationary reference arm

<a id="mirror-arc-octant-stationary-reference-landau-drift"></a>

**What complex phase can a stationary reference arm recover after individual zero timestamps are discarded?** `MODEL / ARGUED` Give each of the [ten two-step histories](appendix-g-native-phase-readouts.md#mirror-arc-octant-ten-path-rh-memory-readout) a distinct prime $p_j$ and a unit memory tag $m_j$. Add a stationary unit reference $r$. Use the inner product linear in its second argument and set $g_j=\langle r,m_j\rangle$. Only the known phase $\alpha$ is applied to the reference. Equal weighting gives the bright-port intensity
$$
W_\alpha(\gamma)=\frac1{121}\Big\|e^{i\alpha}r+\sum_{j=1}^{10}p_j^{i\gamma}m_j\Big\|^2.
$$
Let $W_{\alpha,k}^{-}$ negate path $k$. Sample the same positive zero ordinates with multiplicity at each setting, retaining only the total intensity and cutoff height $Y$. The book's [frozen classical RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) and the fixed-frequency Landau formula give
$$
\lim_{Y\to\infty}\frac1Y\sum_{0<\gamma\le Y}(W_\alpha-W_{\alpha,k}^{-})(\gamma)
=-\frac{2\log p_k}{121\pi\sqrt{p_k}}\operatorname{Re}(e^{-i\alpha}g_k).
$$
Expansion leaves just the cross terms incident to path $k$, each with factor $4/121$. A ratio of two distinct primes, taken in the direction greater than one, is a noninteger and has zero Landau main term. The stationary arm instead leaves frequency $p_k$, whose exponential sum divided by $Y$ tends to $-\log p_k/(2\pi\sqrt{p_k})$. Choosing $\alpha=0,\pi/2$ reads the real and imaginary parts of $g_k$. Dividing by the count $N(Y)$ suppresses each height drift through $Y/N(Y)\to0$. Giving the reference its own eleventh distinct prime clock also makes the first-order height drift vanish. These alternatives specify which reference converts a prime frequency into a measurable mean. [Fixed-frequency formula](https://arxiv.org/abs/2601.18025)

For $p_k=2$, take $m_k=e^{i\pi/4}r$ and the other nine unit tags orthogonal to $r$. Both readings tend to $-\log2/(121\pi)$. Use the first $100000$ positive ordinates in Odlyzko's table and divide by the last ordinate. With input intervals of radius $3\cdot10^{-9}$, sum $\cos(\gamma\log2)$ and $\sin(\gamma\log2)$ separately. Multiply their difference and sum respectively by $4/(121\sqrt2\,\gamma_{100000})$. The resulting enclosures are $[-0.001822190,-0.001822188]$ and $[-0.001823097,-0.001823095]$ for this finite sample. The two exposures require the same height window and zero set. Individual readings within each exposure may be freely reordered. [Zero table and stated accuracy](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

<a id="mirror-arc-octant-observer-rms-universal-timing"></a>

**How does a shared clock based on the observer's root-mean-square input speed change the ratio of the two universal route times?** `MODEL / ARGUED` Use the [common device implementing every gate checkpoint on all inputs](#mirror-arc-octant-universal-gate-clock). The observer's preparations have second-moment matrix $G=\mathbb E[xx^\mathsf{t}]\ge0$, $\operatorname{tr}G=1$. One operator path moves all these inputs. Impose $\operatorname{tr}(G\dot U^\mathsf{t}\dot U)\le\omega^2$ and suppose $G$ commutes with $B$. Keep the input labels fixed for the whole run. Passing to relative coordinates on each of the four $B$ segments preserves $G$ by commutation. On each of the two $S$ segments every input traverses a right angle. Write $P_-$ for the negative spectral projector of $H=(B+B^\mathsf{t})/2$ and $t=\operatorname{tr}(GP_-)$. The minimum time for four $B$ gates divided by that for two $S$ gates is exactly $\sqrt{1+8t}$.

For the lower bound choose unit eigenvectors $v_i$ of $G$ with weights $g_i$. Since $G$ commutes with $H$, choose a simultaneous eigenbasis. The checkpoint angles $\theta_i$ on a $B$ segment are $\pi/4$ and $3\pi/4$ on the two subspaces. Let $s_i(t')$ be the instantaneous speeds of the corresponding inputs. Individual arc-length bounds and the integral triangle inequality for the weighted Euclidean norm give
$$
\left(\sum_i g_i\theta_i^2\right)^{1/2}
\le\left(\sum_i g_i\left[\int s_i(t')dt'\right]^2\right)^{1/2}
\le\int\left(\sum_i g_i s_i(t')^2\right)^{1/2}dt'\le\omega T .
$$
The constant-speed logarithm of $B$ on the two subspaces attains every inequality and takes $\pi\sqrt{1+8t}/(4\omega)$ per segment. The same argument gives $\pi/(2\omega)$ per $S$ segment, attained by its constant-speed complex-structure path without requiring $G$ to commute with $S$. Summing the segment times gives the claimed ratio.

The equal-weight rational 120-line table has $G=I/8$ and $t=1/2$, giving time ratio $\sqrt5$. A rationally parameterized covariance $G_\lambda=(I+\lambda(B+B^\mathsf{t}))/8$ with $|\lambda|<1/\sqrt2$ is positive definite of trace one and gives ratio $\sqrt{5-4\sqrt2\,\lambda}$. This example specifies the second-moment matrix. A preparation device must realize that matrix. The input distribution over which the budget is averaged changes the timing of the same signed transport.

<a id="mirror-arc-octant-selector-calibration-all-depths"></a>

**Can one observer phase calibration remove the Landau deficit at every throat depth?** `MODEL / ARGUED` Use the [reading that sends zero height to infinity before Fejér bandwidth](#mirror-arc-octant-fejer-selector-landau-deficit). Write $r=2^{-1/2}$ and $P_r(t)=(1-r^2)/(1-2r\cos(2\pi t)+r^2)$. Move the right endpoint of a tail window of length $h$ from zero to phase $t$. Its height drift integrates the density $g=-(\log2)(P_r-1)/(2\pi)$ over the circular interval $[t-h,t]$. For $0<h<1$ the integral vanishes exactly when

$$
\cos(2\pi t-\pi h)=r\cos(\pi h).
$$

Integrating the Fourier series shows that the phase angle comes from $(1-r e^{2\pi i(t-h)})(1-r e^{-2\pi it})$. Its imaginary part is $2r\sin(\pi h)[\cos(2\pi t-\pi h)-r\cos(\pi h)]$, and when it vanishes the real part is $1-r^2>0$. One shift can calibrate any one nontrivial depth. If the same $t$ cancels two different widths in $0<h<1/2$, expanding and dividing by $\cos(\pi h)$ gives $\cos(2\pi t)+\sin(2\pi t)\tan(\pi h)=r$. This forces both $\sin(2\pi t)=0$ and $\cos(2\pi t)=r$, incompatible with $0<r<1$.

More generally draw a calibration endpoint $t$ from a fixed depth-independent probability measure $\mu$. To cancel the height drifts **exactly** at all six-bit tail widths $h_n=(64^n\bmod120)/64^n$, the law $\mu$ must be uniform on the circle. Indeed $\int\int_{t-h}^t g(x)\,dx\,d\mu(t)$ is real analytic in $h$ by geometric Fourier decay. The distinct positive widths $h_n$ accumulate at zero, so vanishing on them forces identically zero drift. Differentiation gives $\int g(t-h)d\mu(t)=0$. Every nonzero Fourier coefficient of $g$ is nonzero, so every nonconstant coefficient of $\mu$ vanishes. Density of trigonometric polynomials identifies the uniform law. Uniform shifting also gives a sharp-window acceptance probability of exactly $h$ at each fixed zero.

Finite calibrations give a quantitative approximation. With equal weights on $L$ equally spaced phases only multiples of $L$ survive. Thus any tail of length $h$ has $|\text{drift}|\le(\log2/\pi)\,h\,r^L/(1-r^L)$, giving $(\log2/\pi)h/(2^{32}-1)$ at $L=64$. These 64 settings calibrate an external clock. Synthesis by a particular gate inventory would require a specified clock interface.

<a id="mirror-arc-octant-hopf-phase-pell-clock"></a>

**When two routes reach the same signed endpoint and their arc-clock readings approach one another, must their Berry phases also approach one another?** `MODEL / ARGUED` Give the [continuous two-channel gate implementations](#mirror-arc-octant-universal-gate-clock) a specified phase readout. Use $C=(B-B^\mathsf{t})/\sqrt2$ as the complex structure and the Hopf fibration $S^7\to\mathbb{CP}^3$ for the circle action $y\mapsto e^{C\alpha}y$. The connection on the unit sphere is $\mathcal A_y(v)=\langle Cy,v\rangle_{\mathbb R}$. For unit input $x$ implement the four $B$ gates by $y(s)=e^{sA}x$, $0\le s\le4$, with $A=C(\pi P_+/4+3\pi P_-/4)$ as above. Implement the two $S$ gates by $z(u)=e^{uS}x$, $0\le u\le\pi$, visiting the first gate at $u=\pi/2$. Both spherical curves run from $x$ to $-x$ and project to closed loops.

Write $t=\|P_-x\|^2$. The connection integral along the first path is $\pi(1-t)+3\pi t=\pi+2\pi t$, since both spectral components have constant norm. Multiplying by the negative accumulated connection phase gives the horizontal lift. Its endpoint relative to its start is therefore $e^{-2\pi Ct}$. On the second path $SBS^{-1}=B^{-1}$ implies $SC=-CS$, so $CS$ is skew-symmetric and $\langle Cz,Sz\rangle_{\mathbb R}=0$. This path is horizontal and its holonomy is $-1$. The two Berry transports agree exactly at $t=1/2$. Specifying the continuous interpolation matters here. The complex rays of $x$ and $Sx$ are orthogonal, so their endpoint inner product has no phase angle.

For a [Pell address](#mirror-arc-octant-pell-arc-clock-resolution) $x=w/\sqrt N$, the spectral mass satisfies $2t=1-\sqrt2 K/N$. Along the sequence $D=N^2-2K^2=1$, $K\ge0$, the first horizontal phase has angle $-\pi(1-\sqrt{1-N^{-2}})$, whose product with $N^2$ tends to $-\pi/2$. The second path always has half-turn holonomy. Thus on the same inputs and gate checkpoints the input-adapted shortest-arc duration ratio tends to one, while the circular separation between the Hopf phases of the specified continuous gate implementations tends to $\pi$. The duration experiment uses shortest arcs for each input. The phase experiment transports along the stated control paths. A physical interference measurement would require a coherent reference calibrated to this complex structure and connection.

<a id="mirror-arc-octant-four-rational-directions-clock"></a>

**How closely can an observer using the fewest rational preparation directions bring the two route times together?** `MODEL / ARGUED` Use the [shared device with a root-mean-square speed budget](#mirror-arc-octant-observer-rms-universal-timing). Choose a primitive address $w\in\mathbb Z^8$, with $N=w^\mathsf{t}w$ and $K=w^\mathsf{t}Bw$. Prepare unit representatives of the four lines $w,Bw,B^2w,B^3w$ with equal probabilities. Each line projector has rational entries. Since $B^4=-I$, conjugation by $B$ cycles the four projectors and their average $G$ commutes with $B$. The four integer representatives are independent. A rational dependence would give a nonzero polynomial $p$ of degree at most three with $p(B)w=0$. The relation $B^4+I=0$ and irreducibility of $X^4+1$ over the rationals would then give $w=0$ by Bézout's identity. This also proves minimality. The image of any nonzero rational second-moment matrix commuting with $B$ is a rational $B$-invariant space. A nonzero rational vector in that space supplies four independent orbit vectors by the same argument. A finite mixture of pure directions realizing such a moment matrix therefore needs at least four directions.

On each of the four lines the expectation of $H=(B+B^\mathsf{t})/2$ in the normalized input is $K/N$. Its negative spectral weight is $t=(1-\sqrt2 K/N)/2$. The ratio of the minimum RMS-clock duration of the four $B$ steps to that of the two $S$ steps is $R=\sqrt{5-4\sqrt2 K/N}$. The [integer address defect](#mirror-arc-octant-pell-arc-clock-resolution) $D=N^2-2K^2\ge1$ gives

$$
R\ge\sqrt{5-4\sqrt{1-N^{-2}}}.
$$

Iterating $I+B+B^\mathsf{t}$ from $w=e_0$ attains the bound at $N=1,3,17,99,\ldots$ since $D=1$ and $K\ge0$ along this sequence. Consequently the global lower limit of $N^2(R-1)$ over these four-direction orbit preparations as $N\to\infty$ is $1$. On the same address sequence the input-adapted shortest-arc clock gives the limiting coefficient $2/\pi$. The coefficients distinguish two specified timing operations on the same signed endpoint and gate checkpoints. The cost $N$ is the squared norm of the integer orbit seed.

<a id="mirror-arc-octant-same-arcs-phase-clock"></a>

**Can two routes approach equal duration while retaining a half-turn of phase separation when time and phase are read on exactly the same arcs?** `MODEL / ARGUED` Transport phase on each actual segment of the [input-adapted shortest-arc clock](#mirror-arc-octant-signed-arc-duration-invariant). Use the complex structure $C=(B-B^\mathsf{t})/\sqrt2$ and the spherical connection $\mathcal A_y(v)=\langle Cy,v\rangle_{\mathbb R}$. For unit input $x$, each $B$ step spans angle $\theta=\arccos\langle x,Bx\rangle\in[\pi/4,3\pi/4]$. Starting one segment at $u=B^jx$, its unit tangent is $v=(Bu-u\cos\theta)/\sin\theta$. Its shortest arc is $y(s)=u\cos s+v\sin s$, $0\le s\le\theta$. The connection value along it is constant at $\langle Cu,v\rangle$. Write $B=H+C/\sqrt2$, with symmetric $H=(B+B^\mathsf{t})/2$ commuting with $C$. Then $\langle Cu,Hu\rangle=0$, so this value is exactly $1/(\sqrt2\sin\theta)$. Both $S$ segments trace arcs $u\cos s+Su\sin s$ with zero connection value because $SC=-CS$.

Each route ends at $-x$. Subtracting the integrated connection phase from this common endpoint phase gives the two holonomies and the duration ratio on these arcs.

$$
\Phi_B=\exp\!\left[C\left(\pi-\frac{2\sqrt2\,\theta}{\sin\theta}\right)\right],\qquad \Phi_S=-1,\qquad \frac{T_B}{T_S}=\frac{4\theta}{\pi}.
$$

Along the [Pell addresses](#mirror-arc-octant-pell-arc-clock-resolution) with $N^2-2K^2=1$, $K\ge0$, the angle is $\theta=\pi/4+\tfrac12\arcsin(N^{-2})$. The real phase representative $\beta_B=\pi-2\sqrt2\,\theta/\sin\theta$ vanishes at $\theta=\pi/4$. The derivative of $2\sqrt2\,\theta/\sin\theta$ there is $4-\pi$. Consequently $N^2\beta_B\to-(4-\pi)/2$ while $N^2(T_B/T_S-1)\to2/\pi$. On the very trajectories used to measure time, the duration ratio tends to one and the circular separation of the two Berry phases tends to $\pi$. At $N=17$, for example, substituting $\theta=\pi/4+\arcsin(1/289)/2$ gives both readings from a single choice of paths. The experiment specifies the Hopf connection and a common angular speed.

<a id="mirror-arc-octant-clock-phase-resolution-readout"></a>

**Does the observer's measured deviation decay as $N^{-2}$ or $N^{-4}$?** `MODEL / ARGUED` In the [phase experiment on the timed paths](#mirror-arc-octant-same-arcs-phase-clock), put $c=(4-\pi)/2$. On Pell inputs the four-arc phase is $\beta_N=-c/N^2+o(N^{-2})$ and the two-arc holonomy is a half-turn. Suppose the two arms arrive in the same spatiotemporal mode with equal coherent amplitudes and balanced recombination. Add a calibrated phase $\delta$ at readout. The one-pass sum-port probability is $p_\delta=(1-\cos(\beta_N+\delta))/2$. At $\delta=0$ the zero-deviation reference is dark, and $N^4p_0\to c^2/4$. At $\delta=\pi/2$, $N^2(p_{\pi/2}-1/2)\to-c/2$. The phase setting changes the order of the intensity deviation on the very same paths. The quadrature reading also preserves its sign.

For ideal independent preparations, use the dark reference as the null and report detection if at least one click occurs. This has zero false positives. At address $N$ the probability of detection after $n$ trials is $1-(1-p_0)^n$. For fixed detection probability $s\in(0,1)$, the minimum trial count is $\lceil\log(1-s)/\log(1-p_0)\rceil$. Dividing by $N^4$ gives the limit $4\log(1/(1-s))/c^2$. If the interface supports [coherent repetition within the same mode](#mirror-arc-octant-phase-reset-depth-pell), choose an odd $m$ nearest to $\pi/|\beta_N|$. Then $m\sim\pi N^2/c$ and $m\beta_N\to-\pi$. The zero-deviation reference still produces a dark port at odd depth, while the alternative input has sum-port probability tending to one. The two resource counts are fresh independent preparations and route repetitions within one coherent preparation. Detector dark counts, loss of coherence and uncompensated wave-packet delays would each require a specified model.

<a id="mirror-arc-octant-shortest-arc-transcendental-phase-match"></a>

**At which shortest-arc input do the two Berry transports agree exactly, and can algebraic coordinates prepare it?** `MODEL / ARGUED` For the [joint time and transport readouts on the actual arcs](#mirror-arc-octant-same-arcs-phase-clock), the phases agree precisely when $2\sqrt2\,\theta/\sin\theta$ is an integer multiple of $2\pi$. Its endpoint values on $[\pi/4,3\pi/4]$ are $\pi$ and $3\pi$. It increases strictly because $\sin\theta-\theta\cos\theta$ starts at zero and has derivative $\theta\sin\theta>0$ throughout the relevant positive angles. Thus there is one phase-matching angle $\theta_0$, satisfying $\sin\theta_0=\sqrt2\,\theta_0/\pi$. Real inputs realize the full Rayleigh quotient interval of $H=(B+B^\mathsf{t})/2$, hence realize this angle. Bisection gives $\theta_0\approx2.01031143$ and $\cos\theta_0\approx-0.42550071$, with duration ratio approximately $2.55960801$.

Write $a=\theta_0/\pi$. If $a$ were algebraic, $\sin(\pi a)=\sqrt2 a$ and $\cos(\pi a)$ would both be algebraic, making $e^{i\pi a}$ algebraic. The Gelfond–Schneider theorem for $(-1)^a$, using the logarithm $i\pi$, would force $a$ to be rational. Then $e^{2\pi i a}$ would be a root of unity and $2\cos(2\pi a)=2-8a^2$ would be a rational algebraic integer, hence one of $-2,-1,0,1,2$. This would give $a^2$ in $\{1/2,3/8,1/4,1/8,0\}$. The only rational candidate in $1/4\le a\le3/4$ is $a=1/2$, which fails $\sin(\pi a)=\sqrt2 a$. Thus $a$ is transcendental. If $\cos\theta_0$ were algebraic, so would be $\sin\theta_0$ and hence $a=\sin\theta_0/\sqrt2$, again impossible. [Independent formalization of the Gelfond–Schneider theorem](https://arxiv.org/abs/2603.24823)

For every nonzero vector $w$ with real algebraic coordinates the quotient $w^\mathsf{t}Bw/(w^\mathsf{t}w)$ is algebraic, so such a preparation cannot hit the exact phase-matching slice. Dense rational addresses can approach it. The gates, shortest-arc rule and Hopf connection define this angle. Identifying it with any self-referential attention parameter in the book would require a further equation.

<a id="mirror-arc-octant-phase-reset-depth-pell"></a>

**How do small timing differences and parallel transport accumulate when the output at level three becomes the next level-zero input?** `MODEL / ARGUED` Consider a throat interface that preserves the input ray, phase reference and angular speed $\omega$ at each normalization. Use the [paired time and phase readouts on the same arcs](#mirror-arc-octant-same-arcs-phase-clock). One arm repeats the four-step route $m$ times and the other repeats the two-step route $m$ times. The endpoint $-x$ starts the next pass on the same ray, and the common sign change preserves the connection. Durations therefore add within each arm and the holonomy factors multiply. For Pell address cost $N$, put $\beta_N=\pi-2\sqrt2\,\theta_N/\sin\theta_N$, where $\theta_N=\pi/4+\arcsin(N^{-2})/2$. The absolute time difference and the relative phase factor of the two arms are exactly

$$
\Delta T_m=\frac{2m}{\omega}\arcsin(N^{-2}),\qquad Z_m=(-1)^m e^{Cm\beta_N}.
$$

If $N\to\infty$ with $m/N^2\to\lambda<\infty$, then $\Delta T_m\to2\lambda/\omega$. On a subsequence of fixed parity, $Z_m$ tends to $(-1)^m\exp[-C(4-\pi)\lambda/2]$. In particular when $m=o(N^2)$ the absolute clock difference vanishes, yet odd concatenations retain a half-turn while even concatenations approach zero relative phase. For depths of order $N^2$, vanishing single-pass clock errors accumulate to a finite time difference.

The time difference $\Delta T_m$ measures traversal of the arcs before any additional compensation. Reading a coherent port also requires a clock-aligned balanced recombiner that matches the spatiotemporal arrival modes. For example, coherently buffer the faster arm and calibrate out the phase introduced by that compensation so the relative factor at the coupler is $Z_m$. With equal amplitudes and calibrated input and output phases, the sum-port probability is $(1+\operatorname{Re}Z_m)/2$. Under the same balanced readout, if a reset leaves persistent orthogonal records distinguishing the arms, ignoring those records removes the cross term and gives sum-port probability $1/2$. These predictions require explicit interface conventions for phase preservation or distinguishable records. The identification of the level-three output address with the next level-zero input leaves that convention to be specified.

## Geometric prerequisites

<a id="mirror-arc-octant-universal-gate-clock"></a>

**What minimum time is required for four steps and two steps if one continuous device must implement the designated gate for every input?** `MODEL / ARGUED` Use the same [signed checkpoints as in the input-adapted experiment](#mirror-arc-octant-signed-arc-duration-invariant) and change the control model to a common operator path. Between adjacent checkpoints, each input may follow any piecewise smooth spherical trajectory traced by this path. Shortest spherical distance supplies an individual lower bound on duration. At each step one real orthogonal operator path $U(t)\in SO(8)$ starts from the identity in relative coordinates and reaches the specified signed checkpoint on every input. Allow piecewise smooth controls with $\|\dot U(t)U(t)^\mathsf{t}\|_{\rm op}\le\omega$ almost everywhere. Each individual unit input then has spherical speed at most $\omega$. Some real inputs for $B$ have endpoint angle $3\pi/4$, giving universal gate time at least $3\pi/(4\omega)$. The corresponding bound for $S$ is $\pi/(2\omega)$.

Both bounds can be achieved on all inputs at once. Put $H=(B+B^\mathsf{t})/2$, $C=(B-B^\mathsf{t})/\sqrt2$, and $P_\pm=(I\pm\sqrt2H)/2$. Since $B^2+B^{-2}=0$, one has $C^\mathsf{t}=-C$, $C^2=-I$, and $C$ commutes with the two complementary orthogonal projectors. Take
$$
A=C\left(\frac{\pi}{4}P_++\frac{3\pi}{4}P_-\right).
$$
Taking sine and cosine at the respective angles in the two eigenspaces gives $\exp A=B$ with $\|A\|_{\rm op}=3\pi/4$. A generator for $S$ is $\pi S/2$. Run each generator at constant allowed speed and concatenate at the actual gate checkpoints. The minimum universal durations for four $B$ steps and two $S$ steps are exactly $3\pi/\omega$ and $\pi/\omega$. The segment lower bounds add because translation between absolute and relative orthogonal operators preserves the speed norm.

If only the common signed endpoint $-I$ is prescribed, following any real orthogonal complex structure $C_0^2=-I$ along $t\mapsto\exp(tC_0)$ through angle $\pi$ attains the optimum $\pi/\omega$, with the lower bound supplied by any antipodal input-output pair. Thus one speed calibration and one signed endpoint yield different verifiable timing statements once checkpoint obligations and input-dependent control are specified. The allowed continuous controls here are in $SO(8)$. The checkpoints $I,B,B^2,B^3,-I$ and $I,S,-I$ belong to the augmented two-channel model with the phase-preserving swap and branch addressing. The 64-gate inventory supplies the words within a block. This clock times whole $B$ and $S$ steps.

<a id="mirror-arc-octant-signed-arc-duration-invariant"></a>

**Do four transverse steps and two throat crossings take equal arc time when they reach exactly the same signed endpoint?** `MODEL / ARGUED` Use the [rational two-channel spin transport](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-native-two-channel-spin-clock) with $B(z,w)=(iw,z)$ and $S(z,w)=(jz,-kw)$, so $B^4=S^2=-I$. Add a timing model. Retain signed states on the real unit sphere $S^7$, visit each gate checkpoint in sequence, connect adjacent checkpoints by shortest great-circle arcs, and impose angular speed at most $\omega>0$. The arcs may be selected for the given input. For a unit input $x$ both $S$ arcs subtend $\pi/2$ since $S^\mathsf{t}=-S$. The four $B$ arcs all subtend $\theta=\arccos(x^\mathsf{t}Bx)$ by orthogonality of $B$. The minimum checkpoint durations are therefore $T_S=\pi/\omega$ and $T_B=4\theta/\omega$.

Put $H=(B+B^\mathsf{t})/2$. Since $B^{-2}=-B^2$, one has $H^2=I/2$ and $\operatorname{tr}H=0$. The Rayleigh quotient of $H$ ranges over $[-1/\sqrt2,1/\sqrt2]$ on real unit vectors, so $T_B/T_S$ ranges over $[1,3]$. Equal durations occur exactly for $Hx=x/\sqrt2$. The matrix $H$ is rational, so no nonzero rational input lies in this eigenspace. Rational unit points are dense on the sphere and approach equality arbitrarily closely. Both routes can use a preset common clock by waiting for the longer route, in which case waiting counts toward the clock duration.

Restrict now to the eight axes and the 112 rational sign lines on the fourteen affine four-point supports. Enumerate $x^\mathsf{t}Bx$ with $0,1,2,3$ indexing $1,i,j,k$, the first four coordinates forming the left block, and all eight projective sign choices on each support. The values $1/2,0,-1/2$ have multiplicities $24,72,24$, respectively. The catalogue duration ratios are therefore $4/3,2,8/3$. The two endpoint transports coincide and every catalogue input registers a time difference under this continuous arc-speed calibration. These are minimum experimental durations for the specified state-space trajectories. Physical proper time requires an independent metric.

<a id="mirror-arc-octant-fejer-selector-landau-deficit"></a>

**Why are fewer zeros waiting for another throat after the second frame, and how can the sign be tested?** `MODEL / ARGUED` For the [six-bit selector on the zero clock](#mirror-arc-octant-zero-clock-rational-frame-selector), survival beyond tick $n$ corresponds to the phase interval $I_h=[1-h,1)$, where $h=(64^n\bmod120)/64^n$ and $h=1/256$ at tick two. Give the instrument response $F_{K,h}$ by convolving the interval indicator with the periodic Fejér kernel of unit integral, retaining frequencies $|m|\le K$ with weights $1-|m|/(K+1)$. It takes values in $[0,1]$ and has mean $h$. With $u_\gamma=\{\gamma\log2/(2\pi)\}$ form $D_K(Y)=Y^{-1}\sum_{0<\gamma\le Y}(F_{K,h}(u_\gamma)-h)$, counting multiplicity.

Fix $K$ first. The real cosine coefficient for $m>0$ is $(1-m/(K+1))\sin(2\pi mh)/(\pi m)$, and the height main term of the sine vanishes. The book's [frozen classical RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) and Landau's formula at $2^m$ give $\lim_{Y\to\infty}Y^{-1}\sum\cos(m\gamma\log2)=-(\log2)2^{-m/2}/(2\pi)$. Now send $K$ to infinity. The geometric factor gives absolute convergence of the limiting frequency sum. Put $r=2^{-1/2}$ and take the imaginary part of $-\log(1-r e^{2\pi ih})$ to obtain

$$
\lim_{K\to\infty}\lim_{Y\to\infty}D_K(Y)
=-\frac{\log2}{2\pi^2}\arctan\!\frac{r\sin(2\pi h)}{1-r\cos(2\pi h)} .
$$

For $0<h<1/2$ this iterated smoothed drift is strictly negative. Its sign tests the combined contribution of the powers of two. Taking a height main term directly for the sharp indicator would involve a different limiting assertion. [Distribution of zero phases](https://www.ford126.web.illinois.edu/wwwpapers/fz.pdf)

For $h=1/256$ the formula gives approximately $-0.00207656$. With fixed bandwidth $K=16$ the limit is approximately $-0.00166188$. On Odlyzko's first $100000$ positive ordinates, dividing by the last ordinate, the same smoothed reading lies between $-0.00165517$ and $-0.00165515$. To reproduce it put $w_m=1-m/17$ and use cosine coefficients $w_m\sin(2\pi mh)/(\pi m)$ and sine coefficients $-w_m(1-\cos(2\pi mh))/(\pi m)$. Enclose each tabulated ordinate with radius $3\cdot10^{-9}$ or propagate that input uncertainty using an absolute derivative bound.

<a id="mirror-arc-octant-zero-clock-rational-frame-selector"></a>

**Can the classical zeros drive the six-bit address selector, with the actual stopping ticks checked from the table?** `MODEL / ARGUED` For each positive zero ordinate $\gamma$ take $u_\gamma=\{\gamma\log2/(2\pi)\}\in[0,1)$ and read its standard base-64 digits using half-open intervals. Address the [equal-weight 120-probe table](#mirror-arc-octant-120-equal-window-code). Start with residual state $v=0,r=1$. For each digit $b$ set $v\leftarrow64v+b$, $K=64r$ and $A=120\lfloor K/120\rfloor$. If $v<A$, return $v\bmod120$ and stop. Otherwise set $v\leftarrow v-A,\ r\leftarrow K-A$ and continue. With this ordering all inputs surviving tick $n$ lie in the top interval $[1-r_n/64^n,1)$ with $r_n=64^n\bmod120$. Its length tends to zero, so every $u<1$ eventually stops.

By the book's [frozen classical RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh), the fixed-frequency Landau formula makes the count average of $e^{ik\gamma\log2}$ tend to zero for each nonzero integer $k$, sampling positive ordinates with multiplicity. Hence the $u_\gamma$ are equidistributed, and each finite prefix or finite-horizon stopping event has limiting frequency given by its interval length. At tick $n$ each label has been assigned exactly $\lfloor64^n/120\rfloor$ of the base-64 addresses. Bounding the remainder by the surviving interval and sending $n$ to infinity gives each eventual output frequency $1/120$. The mean cost truncated at a fixed cap converges as well. Removing the cap after that limit gives the uniform model's $8207/4095$. Direct convergence of the empirical **uncapped** mean would also require controlling its contribution on very short tail intervals. Equidistribution alone gives the corresponding lower limit bound.

Enclose the first $100000$ positive ordinates of Odlyzko's table with input radii $3\cdot10^{-9}$. On each tick use interval arithmetic to multiply by 64, take the integer part and pass the fraction forward. The stopping counts at ticks $2,3,4$ are $99783,204,13$, giving exact sample mean $2.00230$ ticks. Two second-tick labels remain ambiguous at the stated input precision. With one-based table indices, entry $25961$ gives two-digit integer $551$ or $552$, and entry $80110$ gives $854$ or $855$. All four integers are below $4080$, so the stopping ticks are determined. The respective possible zero-based outputs are $\{71,72\}$ and $\{14,15\}$. The finite-precision data thus certify the cost while preserving the ambiguity of those two addresses. [Zero table and stated accuracy](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

<a id="mirror-arc-octant-120-equal-window-code"></a>

**How can equal-weight six-bit cell addresses sample rational windows with no directional bias?** `MODEL / ARGUED` Use the coordinate alphabet of the [fourth-moment probes](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-isotropic-rational-random-windows). A probe is a coordinate axis or a line supported on four coordinates with entries $\pm1/2$. An equal-weight table has exactly 120 entries in the following construction. Label the eight coordinates by $\mathbb F_2^3$ and include all eight coordinate axes. For every nonzero $n\in\mathbb F_2^3$ and $b=0,1$, take the four-point plane $n\cdot x=b$. On each plane include all eight projective sign choices, identifying opposite overall signs. This gives $8+14\cdot8=120$ lines. Each point lies on seven planes and any two points lie together on three, since $n$ must be nonzero and orthogonal to their difference. Thus $\mathbb E v_i^4=(1+7\cdot8/16)/120=3/80$ and $\mathbb E v_i^2v_j^2=(3\cdot8/16)/120=1/80$ for $i\ne j$. The second and fourth moments with an odd coordinate exponent vanish by sign averaging, and each coordinate second moment is $1/8$.

Any equal-weight table in this alphabet that reproduces the uniform sphere's second and fourth moments has length $M$ divisible by 120. Let $a_i$ count appearances of axis $i$ and $b_i$ count the remaining probes containing coordinate $i$. The two moment equations $a_i+b_i/4=M/8$ and $a_i+b_i/16=3M/80$ force $a_i=M/120$. The table above is therefore shortest. A single uniform selection among 64 gates cannot match these moments using this probe alphabet.

Suppose each throat supplies an independent uniform base-64 digit and the next frame can continue an unfinished address. No fixed cap $n$ gives an exact uniform selection among 120 labels, since $120\nmid64^n$. Allowing variable length, the least mean number of frames is $8207/4095$. For any exact sampling tree, extend stopped prefixes to depth $n$. Each output then occupies at most $\lfloor64^n/120\rfloor$ addresses, giving survival probability at least $(64^n\bmod120)/64^n$. All depth bounds can be attained at once. Start with one unassigned state, read a digit, allocate each complete group of 120 equal-weight children bijectively to the outputs, and carry the remainder forward. The numbers of unassigned states after depths $1,2,3,4,\ldots$ alternate as $64,16,64,16,\ldots$. Summing survival probabilities from depth zero gives $1+(4096+16)/4095=8207/4095$, and this sampler stops almost surely. The mean counts frames used to choose a direction. Payload preparation and detection have separate costs.

<a id="mirror-arc-octant-pell-arc-clock-resolution"></a>

**How closely do the four-arc and two-arc clocks agree at a given squared-norm cost for a rational projective address?** `MODEL / ARGUED` Use the [arc-speed clock that visits every gate checkpoint](#mirror-arc-octant-signed-arc-duration-invariant). Let a nonzero primitive integer vector $w\in\mathbb Z^8$ specify the input line. Take address cost $N=w^\mathsf{t}w$ and evaluate spherical angles on $x=w/\sqrt N$. The line projector $ww^\mathsf{t}/N$ is rational. Put $K=w^\mathsf{t}Bw$ and $D=N^2-2K^2$ for $B(z,u)=(iu,z)$. The rational matrix $J=B+B^\mathsf{t}$ satisfies $J^2=2I$, and a nonzero rational vector cannot attain either irrational extreme eigenvalue. Thus $D$ is a positive integer. For $K\ge0$ the angle $\theta=\arccos(K/N)$ lies in $[\pi/4,\pi/2]$ and $\cos(2\theta)=-D/N^2$. The exact timing error is therefore

$$
\frac{T_B}{T_S}-1=\frac2\pi\arcsin\frac{D}{N^2}\ \ge\ \frac2\pi\arcsin\frac1{N^2}.
$$

For $K<0$ the ratio exceeds two, so the stated lower bound still holds. The integer update $w\mapsto(I+J)w$ attains equality at infinitely many actual address costs. Since $(I+J)(J-I)=I$, primitivity is preserved. From $J^2=2I$ the pair updates by $(N,K)\mapsto(3N+4K,2N+3K)$, preserving the Pell difference $N^2-2K^2$. Starting at coordinate vector $e_0$ gives $(1,0),(3,2),(17,12),(99,70)$ in succession, always with $D=1$. Along this family $N^2(T_B/T_S-1)\to2/\pi$. The bound on all primitive addresses gives the same lower limit over $N\to\infty$. Here $N$ measures the integer description of an input line. The recurrence selects experimental inputs, while each run uses the prescribed gate word and common arc-speed limit.
