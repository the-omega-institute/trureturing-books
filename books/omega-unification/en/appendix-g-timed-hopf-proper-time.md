# Half-Turn Tori and Proper Time from Hopf Readings

[Calibration and clocks for native gate paths](appendix-a-native-gate-calibration-and-clocks.md)

## Orthogonality of two commuting half-turns {#ou-native-half-turn-corner-factorization}

`ARGUED` Let $A=(i+k)/\sqrt2$ and write a signed spinor as $p=Aq$ with unit coordinates $q=(w,x,y,z)$. The native words $(26,1430)$ and $(35,1365)$ give $G(p)=i p\bar k$ and $H(p)=k p\bar i$. In the common frame after removing $A$, $G$ flips $x,y$ and $H$ flips $y,z$. Put $u=p\cdot Gp$, $v=p\cdot Hp$ and $d=Gp\cdot Hp$. Their right-corner defect is

$$
d-uv=4(wy-xz)(wy+xz).
$$

On the chart $w=1$ before normalization, its zero branches are $y=xz$ and $y=-xz$, the respective products $(1+zk)(1+xi)$ and $(1+xi)(1+zk)$. They have the same scalar overlaps. The $i$-axis Hopf input of the first product depends only on $z$. In the left frame its chord from the report of the reverse product is $4|xz|/[\sqrt{1+x^2}(1+z^2)]$. By [the frozen classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis), the phase preparation at a positive zero ordinate uses $z=-1/(2\gamma)$. The factor coordinates on the first torus are orthogonal with unit angular speeds.

`ARGUED` The homogeneous zero branches are Clifford tori. Their two determinants are those of the unit Frobenius matrices with rows $(w,x),(z,y)$ and $(w,x),(-z,y)$. The nearest unit rank-one matrix has inner product equal to the top singular value. If $d_\pm$ are the angular distances to the two tori, then $|d-uv|=\sin(2d_+)\sin(2d_-)$. The distance to the union is at most $\frac12\arcsin\sqrt{|d-uv|}$, with equality at $wxyz=0$. For acute input legs the dominant singular vectors keep the nearer rank-one rectangle acute. A stationary projected leg is approached by nondegenerate acute rectangles on the same torus.

`ARGUED` Dropping the mixed coordinate $y$ in the normalized $w=1$ chart gives a defect $-4x^2z^2/(1+x^2+z^2)^2$. For nonzero $xz$, the cosine of the two normalized outgoing tangents at the corner is $-|xz|/\sqrt{(1+x^2)(1+z^2)}$. This normalization changes a fourth-order overlap defect to a second-order angular defect when both coordinates shrink together. The direct log time exceeds the sum of the two leg times by $K\log[1+4x^2z^2/(1-(x^2+z^2)^2)]$ if $x^2+z^2<1$ and $K>0$.

`ARGUED` The three ordered overlaps recover the four squared unit coordinates, since $(1-u)/2=x^2+y^2$, $(1-v)/2=y^2+z^2$ and $(1-d)/2=x^2+z^2$. With all coordinates nonzero, the projective orbit under $G,H$ is further determined by the sign of $wxyz$. When one coordinate vanishes the squared coordinates already determine the orbit. At fixed squares let $a=|xz|$ and $b=|wy|$. The absolute $k$-component of the $i$-axis Hopf report in the left frame is $2|a-b|$ or $2(a+b)$ according to the sign. Therefore exact scalar overlaps and an error below $2\min(a,b)$ in this one component recover the projective orbit when $ab>0$. The midpoint report attains the ambiguity threshold. [Algebra, distance calculation and independent review](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7301169749)

## Changing the clock at a fixed route length

Return to the [shared-axis comparison of octant routes](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-right-route-variance). On a static round sphere of radius $R$, give the broken octant route coordinate duration $T$ and constant speed $v_0=\pi R/T<c_{\rm light}$. Change its fractional clock to $t+\epsilon\eta(t)$, where the smooth function $\eta$ vanishes at the endpoints and the turn. For $\beta=v_0/c_{\rm light}$ the total proper-time loss is

$$
 \tau_0-\tau_\epsilon
 =\frac{T\beta^2}{2(1-\beta^2)^{3/2}}\,
   \epsilon^2\int_0^1|\eta'(t)|^2\,dt+O_\eta(|\epsilon|^3).
$$

The speed is $v_0(1+\epsilon\eta')$. In the proper-time integral the first variation vanishes because $\int_0^1\eta'=0$. With the direct route's fractional clock fixed, the two reflected minimizers of the full position record can respond at first order. A bump equal to one near $t=0.2834364\ldots$ and supported away from the other contact times lowers one minimum by $0.6414260\ldots\,\epsilon+O(\epsilon^2)$ and leaves the other minimum at its original value. For a fixed perturbation shape with a nonzero first variation, the resulting difference between the minima therefore scales as the square root of the proper-time loss. [Clock perturbation, contact derivatives, and the sharp energy bound](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7295828284)

## Closed right squares with the same clock and different frame transport {#ou-closed-right-square-frame-holonomy}

Take perpendicular imaginary quaternion axes $I,J$, an acute angle $\alpha$, and the round total-space arcs through $1,A,AB,B,1$, where $A=\cos\alpha+I\sin\alpha$ and $B=\cos\alpha+J\sin\alpha$. The neighboring overlaps are $c=\cos\alpha$ and the diagonal overlaps are $c^2$. Thus every join is right. The loop returns to its starting spinor and its selected log-overlap clock, the sum of the negative logarithms of the four positive leg overlaps, is $-4\log c$.

Write tangent vectors in the left-translated body frame. Along a round leg of relative quaternion $r$, a tangent with initial body value $v$ reaches the body value $r^{-1/2}vr^{1/2}$. Along the geodesic the component parallel to the initial direction follows its tangent and the ambient perpendicular component stays constant. These two facts give the conjugation formula. For $P=A^{1/2}$ and $Q=B^{1/2}$, the product of the four principal leg roots in route order is

$$
P Q B^{-1} P^{-1} B Q^{-1}=P Q^{-1}P^{-1}Q .
$$

The returned frame is conjugated by the inverse of this commutator. Its scalar part is $1-2\sin^4(\alpha/2)$, so its action on the tangent frame is a rotation through $4\arcsin(\sin^2(\alpha/2))$. For the continuous spin lift $H$ of the transported frame, AXIOM-Ω's signed comparison with identity is $(1+\operatorname{Re}H)/2$, here $1-\sin^4(\alpha/2)$. Its deficit is of order $\alpha^4$, while the frame angle is of order $\alpha^2$.

Compare $m$ copies of the same square with $m$ squares alternating between $J$ and $-J$. The incoming tangent of each square at the root is $\pm J$, and the outgoing tangent of the next is $I$, so the joins between squares are also right. Both routes have the same endpoint and clock. Changing $J$ to $-J$ negates the second-order generator of frame rotation, so every alternate pair has operator error $O(\alpha^3)$ from the identity. In the limit $\alpha\to0$ with $m\alpha^2\to\tau>0$, the identical squares give a rotation of angle $\tau$ modulo $2\pi$ around $IJ$, and the alternating squares give the identity. The limiting frames differ exactly when $\tau\notin2\pi\mathbb Z$. The common clock tends to $2\tau$.

## An axial frame reading separates one and two right corners {#ou-axial-frame-right-join-separation}

Use the round unit spinor sphere and two routes with the same signed start and endpoint. Translate the start to $1$, and write the endpoint as $P=\cos d+n\sin d$ with $0<d<\pi/2$. Every leg is a shortest arc of positive angle less than $\pi/2$. Compare a two-leg route with one right corner and a three-leg route with two right corners. Each has total log-overlap clock equal to the direct endpoint clock $-\log\cos d$. For the two-leg route this follows from its right angle. Both routes can share the signed endpoint and clock. Their round Levi-Civita transports differ.

For leg increments $g_1,\ldots,g_m$, put $F=g_1^{1/2}\cdots g_m^{1/2}$ with principal roots. The frame operation is conjugation by $\bar F$. Register it by the direct frame, so the comparison lift is $R=P^{1/2}\bar F$. Writing the endpoint root as $\cos(d/2)+n\sin(d/2)$ gives
$$
n\cdot\operatorname{Im}R
=\frac{\operatorname{Re}F-\operatorname{Re}(\bar F P)}{2\sin(d/2)}.
$$
For two legs, $P=gh$ and $F=g^{1/2}h^{1/2}$. Cyclic invariance of the real part gives $\operatorname{Re}(\bar F P)=\operatorname{Re}(g^{1/2}h^{1/2})$. The axial component therefore vanishes.

For three legs $g=e^{aU}$, $h=e^{bV}$ with $U\perp V$. The last axis is perpendicular to $V$ by the second right angle, and to $\operatorname{Im}(gh)$ by clock closure. With $K=UV$ the last increment of angle $c$ is $l=h^{-1/2}e^{\pm cK}h^{1/2}$. Let $A,B,C$ be the half-angle cosines, $X,Y$ the first two half-angle sines, and $Z=\pm\sin(c/2)$. Now $F=g^{1/2}e^{\pm cK/2}h^{1/2}$ and $P=ghl$, so $\operatorname{Re}F=ABC+XYZ$ and $\operatorname{Re}(\bar F P)=ABC-XYZ$. The axial component is $XYZ/\sin(d/2)\ne0$, and vanishing is invariant under reversing the sign of a lift.

Take two directed orthogonal unit inputs $u,v$ with $u\times v=n$. Their transported vectors supply the scalar $k=v\cdot\operatorname{Ad}_R u-u\cdot\operatorname{Ad}_R v=4\operatorname{Re}R\,n\cdot\operatorname{Im}R$. The two-leg value is zero. For the three-leg lift, $\operatorname{Re}R>0$ by the two scalar identities, so $k\ne0$. Under ambient error $\varepsilon$ on each vector, the scalar error is at most $2\varepsilon$ and both error extremes are attainable. The two scalar error intervals first meet at $\varepsilon=|k|/4$. [Directed Hopf report and lift sign](https://github.com/the-omega-institute/trureturing-books/blob/4979205b804e097d5a65311f8bf96ae3fc5cbb2c/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md?plain=1#L13)

In the equal Cayley calibration $a=b=c=2\arctan(1/(2\gamma))$, set $t=1/(2\gamma)$. Since $\cos d=\cos^3a$, the axial magnitude is $t^2/\sqrt{3+t^4}$, and the real part is $1/\sqrt{1+3t^4}$. Hence $|k|=4t^2/\sqrt{(3+t^4)(1+3t^4)}\sim1/(\sqrt3\,\gamma^2)$. Classical RH [@thm-ou-ch03-imported-rh] supplies the critical-line ordinates for this calibration. Exact symbolic and rational cases are replayed by `experiments/ch39-omega-research/replay/right-join-axial-frame-certificate.py`.

## When does a spectral cutoff equalize survival under one check and two? {#ou-tapered-survival-crossing}

For the [two check schedules in G.7](appendix-a-native-gate-calibration-and-clocks.md#ou-hopf-clock-equivalence-details), take the positive-ordinate reference weights from the [unit-scale quadratic resolvent clock](ch12-shared-arithmetic-clock.md#def-ou-ch12-shared-clock) and apply the cutoff below. For this survival experiment, calibrate an additional coherent evolution in which the two signs of each ordinate acquire the phases $e^{\pm it\gamma}$. Both routes record the same endpoint. Calibrate both elapsed times to $2h$, with $h$ on each leg of the detour. Both routes share a coherent preparation and an ideal rank-one detector that projects onto the preparation line. A successful intermediate check resets the state to that line, and a failure terminates the run. Count survival over all trials. Write $C(t)$ for the real overlap at lag $t$. The direct route survives with probability $C(2h)^2$, and the detour survives with probability $C(h)^4$. The comparison concerns the joint observation of endpoint position and the survival bit. A detector that also retains the terminal tangent can distinguish the routes even at equal survival rates.

`ARGUED` Use real ordinates from the critical-line theorem [@thm-ou-ch03-imported-rh]. At each positive ordinate $\gamma$ of analytic multiplicity $m_\gamma$, split the weight $m_\gamma\Pr(X\ge h(\gamma-H))/\gamma^2$ equally between $\pm\gamma$ and normalize. The cutoff center is $H\ge0$, and $C(t)$ is the resulting mean of $\cos(t\gamma)$. For the density of $X$, take an equal mixture of two translates of an even smooth probability bump of radius $\pi/12$, centered at $\pm\pi/2$. The taper spans $7\pi/(6h)$ in height. Its first Fourier moment vanishes and its second is $-r$, where $r$ is the original bump's mean of $\cos(2x)$ and $0<r<1$.

Let $Z_{H,h}$ be the mass before normalization, $D=1-C(h)$, and $S$ the unnormalized weighted sum of $k(h\gamma)$ for $k(u)=1-2\cos u+\cos 2u$. For sufficiently small $h$ the survival gap has the same sign as $S/Z_{H,h}-D^2$. Differentiation in the cutoff and [Riemann–von Mangoldt counting with multiplicity](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-2), with its $O(\log(2+H))$ remainder, give

$$
\partial_H S=\frac{\log(H/(2\pi))}{2\pi H^2}\left[1-r\cos(2hH)+O((hH)^{-1}+h+(\log H)^{-1})\right].
$$

For $H\ge M/h$ with $M$ sufficiently large and fixed, the support of the differentiated cutoff has $t=H+O_f(1/h)$. There $\log(t/(2\pi))/t^2$ has relative variation $O_f(1/(hH))$. Writing $f$ for the taper density, the kernel $hf(h(t-H))k(ht)/t^2$ has total variation $O_f(h/H^2)$, so integration by parts against the $O(\log H)$ counting remainder costs $O_f(h\log H/H^2)$. The leading factor is at least $1-r$. Differentiating the normalization and $D^2$ gives relative corrections of order $O(h\log(1/h))$, so $S/Z_{H,h}-D^2$ increases strictly there. For $0\le H\le M/h$, average the kernel integrals for the sharp cutoffs across the taper. Their leading contribution is negative because $\int_0^v k(u)\,du/u^2=-2\int_v^{2v}(1-\cos u)\,du/u^2<0$ for every $v>0$. In the full-spectrum limit, the survival gap has leading term $h\log 2/Z>0$, where $Z=\sum_{\gamma>0}m_\gamma/\gamma^2$. The direct survival rate therefore starts below the detour rate and overtakes it exactly once as the cutoff rises. The remaining second harmonic shifts the crossing.

Among centered even tapers, the infimum height width for a strictly positive leading derivative factor at every phase is $\pi/h$. The factor for a general taper is $G(\phi)=\mathbb E[k(\phi+X)]$. If the phase window has half-width at most $\pi/2$, then $G(0)=2\mathbb E[\cos X(\cos X-1)]\le0$. Conversely, keeping the centers at $\pm\pi/2$ and narrowing both bumps to an arbitrarily small common radius preserves a strictly positive margin. This infimum concerns positivity at every phase. Simultaneous cancellation of the first and second harmonics requires an infimum width of $4\pi/(3h)$. [Sign control across all heights and the width bound](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7292792405)

## Proper time from a timed Hopf projection {#ou-native-timed-projection-proper-time}

`MODEL` In the static product spacetime with metric $-dT^2+ds_{S^3}^2$, use the unit sphere and take a constant speed cap $v\in(0,1)$. Put $p(\alpha,\beta)=A e^{-k\alpha}e^{i\beta}$ with $A=(i+k)/\sqrt2$, and take $a,b\in(0,\arctan(1/28)]$. The two successive right corners join $(a,-b)$, $(a,b)$, $(-a,b)$ and $(-a,-b)$. The direct arc keeps $\beta=-b$. Traverse every moving arc at speed $v$ and give the direct route waits of $2b/v$ at both endpoints. Both routes then have the same signed endpoints and laboratory duration $(2a+4b)/v$. Their $i$-axis Hopf readings agree at every time because the projection depends only on $\alpha$.

`ARGUED` The direct path with waits has more proper time by $(4b/v)(1-\sqrt{1-v^2})$. For any timed absolutely continuous Hopf curve $h(T)$ and known signed start, a horizontal lift solves $\dot q_0=(h\times\dot h)q_0/2$. All lifts are $q_0 e^{i\beta(T)}$, with squared speed $c(T)^2+\dot\beta^2$ for $c=|\dot h|/2$. At a specified signed terminal lift and winding, let $D$ be the net phase. Write $W=(v^2-c^2)^{1/2}$ and $R=(1-c^2)^{1/2}$. The phase is attainable when $c\le v$ almost everywhere and $|D|\le\int W\,dT$.

The minimum proper time is $\sqrt{1-v^2}$ times laboratory duration. It uses $\dot\beta=\pm W$ with signs selected to give $D$. For the maximum use $\dot\beta=\operatorname{sgn}(D)\min(\lambda R,W)$, choosing $\lambda\in[0,v]$ to give the same increment. At the nonsaturated values, the derivatives of $\sqrt{R^2-\dot\beta^2}$ agree. At the saturated values the bound on $\dot\beta$ gives the same supporting-slope inequality, so integrating proves optimality. Interpolating between feasible phase velocities supplies all intermediate values. With unspecified winding, the allowed increment of smallest absolute value gives the largest proper time and all feasible windings have the same minimum.

In the two-turn example the capacity is $4b<2\pi$ and only $D=0$ is feasible with the signed endpoints. The broken route and the direct route with waits attain the two endpoints of the proper-time interval. For a preparation at a positive critical-line zero ordinate $\gamma$, take $a=\arctan(1/(2\gamma))$. Selecting the initial right phase keeps the same critical-line Hopf projection. [Derivation and independent verification](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7301280756)

### Stability of the largest compatible proper time {#ou-native-timed-projection-stability}

`ARGUED` Start at $A e^{-ka}$ with $a=\arctan(1/(2\gamma))$ and replay the native word $(35,1365)$, moving back and forth on the short arc between $A e^{-ka}$ and $A e^{ka}$. At common speed $v$, each round trip takes $4a/v$. Fit $\lfloor Lv/(4a)\rfloor$ complete trips in laboratory duration $L$ and wait during the remainder. The signed endpoints agree with a route that waits throughout. The maximal difference of their timed Hopf reports is $2\sin(2a)$. As the zero height grows, the reports and signed endpoints converge to those of a stationary path at $A$. The largest compatible proper time of the moving trace tends to $L\sqrt{1-v^2}$, while the limiting trace allows proper time $L$. During the moving portions the horizontal speed already reaches the cap.

`ARGUED` Let two absolutely continuous timed Hopf curves $h_1,h_2$ have matching projected endpoints and $|\dot h_i|\le2v$. Require net phase zero for each curve relative to its own horizontal lift. Suppose the uniform chord discrepancy is at most $\epsilon$ and the two derivatives have finite total variation. The largest proper times satisfy

$$
|\tau_{\max}(h_1)-\tau_{\max}(h_2)|
\le\frac{\epsilon\,[\operatorname{TV}(\dot h_1)+\operatorname{TV}(\dot h_2)]}{8(1-v^2)^{3/2}}.
$$

For $F(z)=\sqrt{1-|z|^2/4}$, the Hessian norm on $|z|\le2v$ is at most $1/[4(1-v^2)^{3/2}]$. Interpolate between the derivatives inside that ball and integrate the gradient pairing by parts. The endpoint terms vanish. The average variation along the interpolation is bounded by half the sum of the two variation bounds, giving the displayed estimate. [Repeated-word example, analytic bound and independent verification](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7301423906)

### Stability with an endpoint phase {#ou-native-timed-projection-endpoint-phase}

`ARGUED` Give two timed Hopf curves the same signed endpoints and laboratory duration $L$. Assume their lifts satisfy a common speed cap $v<1$. If the base curves have uniform chord difference $\epsilon<2$ and their derivative variations sum to at most $B$, the largest compatible proper times differ by at most

$$
\frac{vJ}{2\sqrt{1-v^2}}
+\frac{v}{\sqrt{1-v^2}}
\left(\frac{\epsilon vL}{1-\epsilon^2/4}+2\sqrt{LvJ}\right),
\qquad J=\sqrt{L\epsilon B}.
$$

The first term bounds the change in horizontal speed. The unit Hopf connection has curvature of magnitude one half of the area form. Normalized straight interpolation between the two sphere curves gives a spanning area whose curvature integral bounds the change of required phase by $\epsilon vL/(1-\epsilon^2/4)$. To compare feasible phase velocities, clip an optimizer to the second curve's capacity and adjust its integral to the second required phase. The remaining cost is bounded by twice the integral of the absolute capacity change. Integration by parts gives $\int|\dot h_1-\dot h_2|^2\le\epsilon B$, and the square-root capacity law bounds that capacity change by $\sqrt{LvJ}$.

The rate $\epsilon^{1/4}$ is sharp for a fixed variation bound. In one unit of laboratory time, use the same great circle. Alternate the first horizontal speed between $v$ and $v-2\delta$ in $n$ equal periods, with $\delta=v/(4n)$, and use constant speed $v-\delta$ for the second route. Then hold both projections fixed for one further unit. Their horizontal endpoints coincide and the maximum projected difference is of order $\delta^2$. A common signed terminal phase can require the first route's full capacity. The second has extra phase capacity of order $\sqrt{\delta}$ during motion and can use less phase speed during the last unit, increasing its proper time by that order. [Endpoint phase estimate, sharp example and independent review](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7301536721)

## Clock-rate separation under throat inversion with fiber rest {#ou-s-arc-throat-rest-lapse-gap}

**MODEL / ARGUED.** Take the [unit S-arc and outer semicircle](appendix-g-s-arc-common-native-readout.md#s-arc-ordered-base-tracks) with a common signed initial spinor and synchronized arclength stations $s\in[0,\pi]$, with $t=s/v$. Fix $av=1/13$ and $(b/a)^2=3$ in the static Berger product metric $-dt^2+g_{a,b}$, with light speed one. Use that same metric before and after actively applying $J(q)=\bar q i$. The right-fiber rates per unit $s$ are $w$ on the S-arc and $o$ on the outer route. They satisfy $|w|\le1$ and $0\le o\le1$, are $1$-Lipschitz in $s$, and vanish at both ends. Rest applies to the fiber motion alone, and the terminal phases are free. The minimax comparison ranges over control pairs with pointwise matching proper-time histories before inversion. Classical RH supplies the unit radius, the only spectral calibration used in the clock-rate calculation.

Set $u=\cos^2s$, $C=(1-u)/(1+u)$, $B=1-C^2$, $H=(1+u)^{-2}$, and $D=H-1/4$. Let $\sigma=1$ on the first half of the S-arc and $-1$ on the second. In the lift $q=(1+jz)e^{i\psi}/\sqrt{1+|z|^2}$, the horizontal speed squared is $|z'|^2/(1+|z|^2)^2$. Projecting $q'$ onto $iq$ gives left-axis rates $A=Cw+\sigma B/2$ and $1/2$ on the two tracks. Since $J(iq)=-J(q)i$, the squared left-axis rate enters the vertical term of the fixed metric after applying $J$. In units of $(av)^2$ the squared speeds before inversion are $H+3w^2$ and $1/4+3o^2$. After inversion they are

$$
Y_S=H+w^2+2A^2,\qquad Y_O=3/4+o^2.
$$

The proper-time rate per unit coordinate time for squared speed $Y$ in these units is $\lambda(Y)=\sqrt{1-Y/169}$. The proper-time histories agree before inversion exactly when $o^2=w^2+D/3$. For example, $w=0$ and $o=\sqrt{D/3}$ match the histories and satisfy the endpoint constraints. At $s=\pi/4$ they both give squared speed $4/9$ before inversion. After inversion they give $68/81$ and $22/27$, an exact example of a mismatch despite the original agreement.

A match after inversion as well requires $A^2=1/4-D/3$. On the first half take $A=a_*=\sqrt{1/4-D/3}$. With $x=\cos s$, $U=1+x^2$, and $g=\sqrt{(2+x^2)/3}$, this gives

$$
w_0=\frac{x(2-5x^2-x^4)}{3U(Ug+2x)},\qquad o_0=\sqrt{w_0^2+D/3}.
$$

Reflect $w_0$ oddly and $o_0$ evenly about the join to match the clocks throughout when the endpoint rates are free. This pair meets the speed and Lipschitz bounds, with $w_0(0)=-1/6$. Fiber rest imposes $o\le s$ near departure, hence $|w|\le W=\sqrt{s^2-D/3}$. On $0\le s\le1/5$, use $w=\max(w_0,-W)$ and $o=\min(o_0,s)$. Use the same odd and even reflections near arrival and the free solution in between. The edge bound satisfies $0\le W'\le1$, and $o_0(1/5)<1/5$. The controls join continuously, remain $1$-Lipschitz, and preserve the pre-inversion equality pointwise.

At a positive departure station where clipping is necessary, $W<-w_0$. For fixed $r=|w|\le W$, taking $w=-r$ minimizes $Y_S$ and keeps $Y_O$ fixed. Then $A=B/2-Cr>a_*$, giving $\lambda(Y_O)-\lambda(Y_S)>0$. The derivative of this gap with respect to $r$ has the sign of $r(1-\lambda(Y_S)/\lambda(Y_O))-2CA$. It is negative in the clipped interior, so $r=W$ minimizes the gap at that station. Reflection gives the same bound near arrival. The chosen pair matches exactly at the other stations. One pair thus attains all the pointwise bounds, and its largest rate gap is the minimax value $2\eta_*$. [Rate bounds, derivative sign and attainment](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7390187460)

**NUM.** At each synchronized station, allow an additive offset shared by the two routes and a separate deterministic error of absolute size at most $\eta$ on each route. The offset cancels in the difference, and the two errors can cancel at most $2\eta$. Among the admissible pairs with pointwise matching pre-inversion histories, a pair can produce a common full post-inversion report exactly when $\eta\ge\eta_*$. The pointwise midpoint of the attaining traces works at equality. The departure station at $\sin s=281/2500$ gives a lower bound, and rational intervals covering the full departure segment give an upper bound. Together they give $1.060890\times10^{-6}<\eta_*<1.060901\times10^{-6}$. This threshold uses instantaneous rates with station and inversion labels retained. Integrating the rates to read arrival proper time gives a different observable. [Interval enclosure and witness](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7390187460)

### Memory readings and prime-rotor orbits {#ou-throat-memory-gram-rotor-orbits}

**ARGUED.** A fixed memory axis $i$ gives a different endpoint measurement. For a unit pointer $v$, record $(v_i^2,1-v_i^2)$ together with the real Gram rank of $(i,j,v)$. Define the arithmetic orbits by conjugating with the letters $1\pm2i,1\pm2j,1\pm2k$. Each conjugation divides by the squared quaternion norm $5$. Take $j$, $u=(-3j+4k)/5$, and $w=(32039j-6840k)/32761$. All three have memory readings $(0,1)$ and their Gram ranks are $2,3,3$. The determinants are the squared $k$ components of the pointers, namely $0,16/25,46785600/1073283121$.

The letter $1+2i$ sends $j$ to $u$ in one step, so Gram rank can change within an orbit. Conversely, $u,w$ have identical memory readings and rank. Every finite word from $j$ gives coordinates whose reduced denominators are powers of $5$. Both nonzero coordinates of $w$ have reduced denominator $181^2$, placing it outside the orbit of $u$. Neither equivalence relation implies the other. Interpreting labeled squared components as time and space readings on the arc body requires an inner-product-preserving identification of the planes and a fixed memory line. [Two rational counterexamples](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7391634320)

## Stability of proper time under a speed margin {#ou-native-proper-time-speed-margin}

For compatible signed endpoints, use the [proper-time maximization problem](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7301280756) and the [general variation estimate](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7301536721). The two absolutely continuous timed Hopf curves have duration $L$, uniform chord difference at most $\epsilon<2$ and derivative variation sum at most $B$.

`ARGUED` Keep the same signed endpoints and the variation bound $B$. In addition, assume both horizontal speeds stay below $v_*<v$. Write $s_v=\sqrt{1-v^2}$. Then the largest proper times satisfy

$$
|V_1-V_2|
\le \frac{v^3\epsilon B}{8s_v(v^2-v_*^2)^{3/2}}
+\frac{\epsilon v^2L}{s_v(1-\epsilon^2/4)}.
$$

For $z=\dot h$, put $R=\sqrt{1-|z|^2/4}$ and $W=\sqrt{v^2-|z|^2/4}$. The value is the infimum of $\int\Phi_\mu(z)\,dT-\mu D$ over $0\le\mu\le v/s_v$, with $\Phi_\mu=\max_{0\le u\le W}[\sqrt{R^2-u^2}+\mu u]$ and $D$ the least absolute net phase. The integral constraint is attained by assigning the multiplier to the prescribed phase. The two branches of $\Phi_\mu$ are $R\sqrt{1+\mu^2}$ and $s_v+\mu W$. Their gradients match at $\mu=W/s_v$, and their Hessian norms are bounded by $v^3/[4s_v(v^2-v_*^2)^{3/2}]$ on $|z|\le2v_*$. The same variation integration by parts and curvature estimate now give the linear bound. [Dual formula and independent review](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7301642579)

The exponent $3/2$ of the inverse margin is necessary for a uniform linear bound. In the alternating-speed construction use $v_*$, $v_*-2\delta$ and their mean $v_*-\delta$ while moving, with $\delta=v_*/(4n)$. The two signed terminal phases are prescribed identically and the variation budget is at most $8v^2+6v$. At fixed $v_*$ the midpoint capacity gain is asymptotic to $v^2\delta^2/[2(v^2-v_*^2)^{3/2}]$. Dividing the resulting proper-time gain by the maximum projected chord gives a limit $v_*v^3/[8s_v(v^2-v_*^2)^{3/2}]$. This determines the order of divergence as $v_*$ approaches $v$. [Saturation and sharp order](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7301871846)

The sharp quarter-power example at the cap can also use fixed signed endpoint data across all period counts. Choose $0<a<b<v<1/2$ and $W(c)=\sqrt{v^2-c^2}$. Follow the first moving unit of the alternating-speed example by two common units of horizontal speeds $a+\xi,b+\delta-\xi$ and a stationary unit. Choose $\xi$ to solve $W(a+\xi)+W(b+\delta-\xi)+\sqrt{v\delta-\delta^2}=W(a)+W(b)$. The implicit function theorem applies in $\sqrt\delta$ because $W'(a)-W'(b)>0$. Thus the total travel stays $v+a+b$ and the required phase stays $v+W(a)+W(b)$. The first route saturates the phase budget, while the second saves phase speed of order $\sqrt\delta$ in the final unit. The maximum projected chord remains of order $\delta^2$, giving the same quarter-power lower bound with both signed endpoints fixed. [Fixed-endpoint construction and review](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7301987204)

With laboratory duration two and a fixed derivative variation budget at least $8v^2+6v$, both regimes have a common sharp order. For a horizontal speed bound $b\in[v/2,v]$, set $\eta=v^2-b^2$. Uniformly in $b$ and sufficiently small chord tolerance $\epsilon$, the largest possible difference between the two maximal proper times is of order

$$
\frac{\epsilon}{(\eta+\sqrt{\epsilon})^{3/2}}.
$$

The two preceding upper bounds give the smaller of the linear and quarter-power estimates. For the lower bound in the alternating-speed construction use $b,b-2\delta$ and their mean $b-\delta$, with $\delta=b/(4n)$. The capacity gain is at least $v^2\delta^2/[2(\eta+4v\delta)^{3/2}]$ by the symmetric second difference of $W$. The chord difference is $2\sin(\delta/(2n))$, of order $\delta^2$. Consecutive choices of $n$ change the tolerance by a bounded ratio, so the lower bound applies to every sufficiently small tolerance. [Uniform sharp order and independent review](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7302153812)
