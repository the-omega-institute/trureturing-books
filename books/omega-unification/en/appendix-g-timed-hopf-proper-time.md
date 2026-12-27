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

At a positive departure station where clipping is necessary, $W<-w_0$. For fixed $r=|w|\le W$, taking $w=-r$ minimizes $Y_S$ and keeps $Y_O$ fixed. Then $A=B/2-Cr>a_*$, giving $\lambda(Y_O)-\lambda(Y_S)>0$. The derivative of this gap with respect to $r$ has the sign of $r(1-\lambda(Y_S)/\lambda(Y_O))-2CA$. It is negative in the clipped interior, so $r=W$ minimizes the gap at that station. Reflection gives the same bound near arrival. The chosen pair matches exactly at the other stations. One pair thus attains all the pointwise bounds, and its largest rate gap is the minimax value $2\eta_*$. [Rate bounds, derivative sign and attainment](https://github.com/the-omega-institute/trureturing-experiments/blob/0d4848d3cedda9779069d365d304e065bc9a6233/experiments/omega-unification/endpoint-rest-clock/README.md#pointwise-minimizing-controls)

**NUM.** At each synchronized station, allow an additive offset shared by the two routes and a separate deterministic error of absolute size at most $\eta$ on each route. The offset cancels in the difference, and the two errors can cancel at most $2\eta$. Among the admissible pairs with pointwise matching pre-inversion histories, a pair can produce a common full post-inversion report exactly when $\eta\ge\eta_*$. The pointwise midpoint of the attaining traces works at equality. The departure station at $\sin s=281/2500$ gives a lower bound, and rational intervals covering the full departure segment give an upper bound. Together they give $1.060890\times10^{-6}<\eta_*<1.060901\times10^{-6}$. This threshold uses instantaneous rates with station and inversion labels retained. Integrating the rates to read arrival proper time gives a different observable. [Interval enclosure and witness](https://github.com/the-omega-institute/trureturing-experiments/blob/0d4848d3cedda9779069d365d304e065bc9a6233/experiments/omega-unification/endpoint-rest-clock/README.md#continuous-bound-and-replay)

### Memory readings and prime-rotor orbits {#ou-throat-memory-gram-rotor-orbits}

**ARGUED.** A fixed memory axis $i$ gives a different endpoint measurement. For a unit pointer $v$, record $(v_i^2,1-v_i^2)$ together with the real Gram rank of $(i,j,v)$. Define the arithmetic orbits by conjugating with the letters $1\pm2i,1\pm2j,1\pm2k$. Each conjugation divides by the squared quaternion norm $5$. Take $j$, $u=(-3j+4k)/5$, and $w=(32039j-6840k)/32761$. All three have memory readings $(0,1)$ and their Gram ranks are $2,3,3$. The determinants are the squared $k$ components of the pointers, namely $0,16/25,46785600/1073283121$.

The letter $1+2i$ sends $j$ to $u$ in one step, so Gram rank can change within an orbit. Conversely, $u,w$ have identical memory readings and rank. Every finite word from $j$ gives coordinates whose reduced denominators are powers of $5$. Both nonzero coordinates of $w$ have reduced denominator $181^2$, placing it outside the orbit of $u$. Neither equivalence relation implies the other. Interpreting labeled squared components as time and space readings on the arc body requires an inner-product-preserving identification of the planes and a fixed memory line. [Two rational counterexamples](appendix-g-waist-spin-calibration.md#ou-waist-gram-rank-rotor-orbits)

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

## Sharp recovery of the signed fiber rate from two S-arc clocks {#ou-s-arc-clock-label-inverse}

Use the unit S-arc, the marked travel direction, a common signed initial spinor, the Berger calibration $(b/a)^2=3$ and $av=1/3$, and the normalized arclength $x=s/\pi$. Let the signed fiber rate $w=\langle dq/ds,qi\rangle$ have magnitude at most one, Lipschitz constant at most one in $x$, and zero endpoint rates. The clock pair reports synchronized squared spatial speeds of $q$ and its throat image $\bar q i$, divided by $(av)^2$. With the labels retained, the sharp worst-case errors from clock-pair discrepancy $\varepsilon$ are of order $\varepsilon^{1/3}$ for the rate and $\varepsilon^{2/3}$ for the accumulated phase, both in uniform norm. If each station reports the two speeds sorted by magnitude, the sharp orders become $\varepsilon^{1/4}$ and $\varepsilon^{1/2}$. Both cases determine the rate exactly from exact data. The lower examples share both signed endpoints and have zero endpoint fiber rates. [Clock formulas and earlier seam examples](appendix-g-s-arc-common-native-readout.md#s-arc-clock-rest-cap)

Write $C=\sin^2(\pi x)/(1+\cos^2(\pi x))$, $B=1-C^2$, $H=(1+C)^2/4$, and let $\sigma$ be $1$ before the seam and $-1$ after it. The two labeled reports at rate $w$ are $U=H+3w^2$ and $V=H+w^2+2(Cw+\sigma B/2)^2$. Both lie in $[0,4]$ because $C+B/2\le1$. The proper-time rates $\sqrt{1-U/9}$ and $\sqrt{1-V/9}$ therefore give equivalent discrepancies up to fixed multiplicative constants. Compare two candidate rates $w_1,w_2$ and put $\delta=|w_1-w_2|$. The labeled discrepancies satisfy
$$
(V_1-V_2)-\frac{1+2C^2}{3}(U_1-U_2)=2\sigma CB(w_1-w_2).
$$
Thus $CB\delta\le\varepsilon$. For $d(x)=\operatorname{dist}(x,\{0,1/2,1\})$ one has $C\ge 2d^2$, $B\ge 4d^2$ and $CB\ge d^2$, by the chord bound for sine and $B=1-C^2$. On the set $J_r=\{x:d(x)\ge r\}$, taking $r=\varepsilon^{1/3}$ gives $\delta\le r$. The Lipschitz bound on the difference extends this to $\delta\le3r$ everywhere. Integrating $\varepsilon/d(x)^2$ on $J_r$ and $3r$ on its complement gives $\int_0^1\delta\,dx\le4\varepsilon/r+12r^2$. The unwrapped phase difference up to any station is bounded by $\pi\int_0^1\delta\,dx$.

For sorted reports, at each station either the labels match to tolerance $\varepsilon$ or the two reports exchange to that tolerance. The direct match gives the preceding bound. Put
$$
m=-\frac{\sigma CB}{2(2+C^2)},\qquad
D^2=\frac{B(4-C^2)}{4(2+C^2)^2},\qquad
h=(w_1+w_2)/2-m .
$$
The sum discrepancy is at most $2\varepsilon$. Its factorization gives $|h|\le\varepsilon/(4\delta)$ when $\delta>0$. Under an exchanged match the sum of the labeled gaps has magnitude at most $2\varepsilon$, and its exact expression is
$$
(U_1-V_1)+(U_2-V_2)=4B\left[h^2+(2m-\sigma C)h+\delta^2/4-D^2\right].
$$
Here $|h|\le5/4$, $|2m-\sigma C|\le3/2$ and $D^2\ge B/12$. If $0<\delta\le D$, the exchanged match therefore requires
$$
\frac{B}{16}\le \frac{3\varepsilon}{4\delta}+\frac{\varepsilon}{2B}.
$$

Take $\varepsilon=r^4/4$ for $r\le1/32$. On $J_r$ one has $B\ge4r^2$, $CB\ge r^2$ and $D\ge r/\sqrt3$. The preceding necessary conditions rule out $\delta=D$ at every such station. Indeed the direct match would require $\varepsilon\ge r^3/\sqrt3$, and the exchanged inequality would bound $r^2/4$ by $3\sqrt3 r^3/16+r^2/32$. At $r$ and $1-r$, one has $C\le\pi^2r^2<1/100$ and hence $D^2\ge B/12>4r^2$. Endpoint rest then gives $\delta\le2r<D$. Continuity then gives $\delta<D$ on both components of $J_r$. The same two inequalities rule out $r\le\delta<D$ there. This gives $\delta\le3r$ globally by the Lipschitz estimate. For integration, $B^2\ge64\varepsilon$ on $J_r$, so the exchanged inequality also gives $\delta\le14\varepsilon/B$. In either matching, $\delta\le14\varepsilon/d(x)^2$ on $J_r$. Consequently $\int_0^1\delta\,dx\le56\varepsilon/r+12r^2$, of order $\varepsilon^{1/2}$.

For sharpness let $t=x-1/2$ and use $w_\pm=m\chi\pm p$, where $\chi=\max(0,\min(1,2-|t|/\ell))$ and $p=\operatorname{sgn}(t)\max(0,\min(|t|,\ell-|t|))/4$. Near the seam $m=O(t^2)$ and its derivative is $O(|t|)$ on each side, so these profiles meet both the magnitude and slew bounds for small $\ell$. They are odd about the seam and integrate to zero. The rate separation is $\ell/4$ and the unwrapped phase separation at the seam is $\pi\ell^2/8$. Wherever $p$ is nonzero, the midpoint is $m$ exactly. There the report sums coincide, the labeled discrepancy is $12|mp|=O(\ell^3)$ and the exchanged discrepancy is $2B|p^2-D^2|=O(\ell^4)$. Elsewhere the two rates agree. These lower examples give all four sharp exponents within the stated clock model. Frozen RH enters through the unit Cayley radius used for this geometry.

### Synchronized sampling at finitely many stations

Suppose the stations include $0,1$ and have maximum arclength spacing $h_0$ in the normalized coordinate. The labeled bounds become $O(\varepsilon^{1/3}+h_0)$ for the rate and $O(\varepsilon^{2/3}+h_0)$ for phase. The sorted bounds become $O(\varepsilon^{1/4}+h_0)$ and $O(\varepsilon^{1/2}+h_0)$. The mesh terms are sharp on uniform meshes even with exact readings.

For the sorted case choose $r=\max((4\varepsilon)^{1/4},32h_0)\le1/32$. At a station in $J_r$, the same two observed discrepancies exclude the entire interval $D/2\le\delta\le D$. This uses $\delta\ge r/(2\sqrt3)$, so the right hand side of the exchanged inequality is at most $3\sqrt3 r^3/8+r^2/32$, below $r^2/4$. The first station after $r$ and the last before $1-r$ satisfy $\delta<D/2$ by endpoint rest for small $r$. The function $D$ is $10$-Lipschitz. To see this, factor it as $|\cos(\pi x)|/(1+\cos^2(\pi x))$ times $\sqrt{4-C^2}/(2+C^2)$. The first factor lies in $[0,1/2]$ and has Lipschitz constant $\pi$. The second lies in $[0,1]$, its derivative in $C$ is bounded by two, and $|C'|\le2\pi$. Across consecutive stations the increase of $\delta-D/2$ is at most $7h_0$. This is smaller than the width $D/2\ge r/(2\sqrt3)$ of the forbidden interval at the destination station. Induction from the two ends therefore keeps the station differences below $D/2$ throughout $J_r$.

At these stations the direct or exchanged inequality gives both $\delta<r$ and $\delta\le14\varepsilon/d(x)^2$. For labeled data the same argument starts directly with $CB\delta\le\varepsilon$ and $r=\max(\varepsilon^{1/3},32h_0)$. Lipschitz interpolation then gives $\delta=O(r)$ globally and $\delta=O(\varepsilon/d(x)^2+h_0)$ on $J_{2r}$, since a station within $h_0$ has distance at least $d(x)/2$ from the ends and seam. Integration gives $O(\varepsilon/r+r^2+h_0)$ for the unwrapped phase difference and yields the stated bounds.

For the mesh lower bound use a uniform mesh with an even number of intervals. On each interval place a tent of slopes $1,-1$, starting and ending at zero. Use positive tents on the first half and negative tents on the second for one rate, and reverse all signs for the other. The rates share every sampled reading and have equal signed endpoints. Their maximum separation is $h_0$, and their integrated phase difference at the seam is $\pi h_0/4$. The preceding near-seam examples give the separate noise terms on the same meshes.

### Using accumulated labeled proper times

Suppose the data are the two accumulated proper-time curves with labels, after normalizing each by the coordinate duration. Their derivatives are $p_U=\sqrt{1-U/9}$ and $p_V=\sqrt{1-V/9}$. A uniform discrepancy $\eta$ between accumulated reports gives sharp inverse orders $\eta^{1/4}$ for the signed rate and $\eta^{1/2}$ for the accumulated fiber phase.

For two candidates let $\nu=w_1-w_2$ and $F=2\sigma CB\nu$. The identity above expresses $F$ as a sum of Lipschitz multiples of the two lapse differences, using $U_1-U_2=-9(p_{U,1}+p_{U,2})(p_{U,1}-p_{U,2})$ and the corresponding equation for $V$. All multipliers have uniform Lipschitz bounds because the lapses are at least $\sqrt5/3$ and the geometry and rates are Lipschitz. Integration by parts on any interval gives $|\int F|=O(\eta)$.

Let $M=\|\nu\|_\infty$. Around a station attaining $M$, take an interval of radius $M/8$. On it the difference has constant sign and magnitude at least $3M/4$. Endpoint rest puts it at distance at least $3M/8$ from the ends. Removing the seam interval of radius $M/32$ leaves a subinterval of length at least $M/16$. On that subinterval $CB\ge M^2/1024$ and $\sigma$ is constant. Its integral of $F$ has magnitude at least $3M^4/32768$, giving the rate bound.

For phase, trim radius $r$ from each degenerate station. On either trimmed side, $1/(2\sigma CB)$ has supremum and total variation $O(r^{-2})$. The variation bound follows since $C$ is monotone there and $C(1-C^2)$ has a single interior critical point. Integrating this weight against $F$ bounds each trimmed partial integral by $O(\eta/r^2)$. The excluded intervals contribute $O(rM)$. Take $r=\eta^{1/4}$. For sharpness, the same centered seam tents have labeled lapse discrepancy $O(\ell^3)$ on support of length $2\ell$, so their accumulated proper-time curves differ by $O(\ell^4)$. Their exact rate gap $\ell/4$ and seam phase gap $\pi\ell^2/8$ give the lower orders with the same signed terminal lift.

### Transfer to a signed zero-frequency sum

Assume a coherent port whose scalar phase at the seam is exactly $n\phi_\gamma$, where $n\ne0$ is a fixed integer and $\phi_\gamma=\pi\int_0^{1/2}w_\gamma(x)\,dx$ is the accumulated right-fiber phase at each zero ordinate. The model permits an independent admissible control at each mark. A known horizontal phase may be included in the registered calibration. For a fixed $D>0$, use
$$
L_T=\frac1T\sum_{0<\gamma\le T}e^{-i\gamma D+i n\phi_\gamma}.
$$
Among histories compatible with one noisy clock record, the sharp worst-case ambiguity of $L_T$ has order $(N(T)/T)(\varepsilon^\alpha+h_0)$ on the uniform meshes above, with $\alpha=2/3$ for labeled and $1/2$ for sorted data. The phase bound and $|e^{iu}-e^{iv}|\le|u-v|$ give the upper bound.

For the lower bound, take either of the two phase examples with seam phases $\phi_0\pm A$. The midpoint of their clock records is a common observation at the stated tolerance. Assign the two alternatives to the two competing histories at each mark in the order of the sign of $\sin(\gamma D-n\phi_0)$. The resulting real-part difference has magnitude $2|\sin(nA)|T^{-1}\sum_{0<\gamma\le T}|\sin(\gamma D-n\phi_0)|$. For every nonzero integer $j$, the fixed-base Landau estimate under the supplied RH input gives $\sum_{0<\gamma\le T}e^{ij\gamma D}=O_{j,D}(T)$. Weyl's criterion and $N(T)/T\sim\log T/(2\pi)$ give mean absolute sine $2/\pi+o(1)$ uniformly in the phase shift. Uniformity follows by a finite uniform approximation of absolute sine by a trigonometric polynomial and translating that polynomial. The near-seam pair gives $A$ of order $\varepsilon^\alpha$ and the mesh pair gives $A$ of order $h_0$. Thus the ambiguity tends uniformly to zero precisely when $\varepsilon^\alpha+h_0=o(1/\log T)$ in this model. The phase coupling $n\phi_\gamma$ is a coherent port assumption in addition to the geometric clock equations.

[Exact clock identity and mesh replay](https://github.com/the-omega-institute/trureturing-experiments/blob/09b61b9d8d96d20a8357ac3a90c4c57689784375/experiments/ch39-omega-research/replay/s-arc-clock-label-inverse-replay.py)

### The orientation required for a nonzero scalar charge

The guarded program $(231,715,2)$ implements $D=Z\otimes Z$ on the four-mode carrier. It fixes the registered lift. The right-fiber rotation $R(t)$ acts by $q\mapsto qe^{it}$ and satisfies $DR(t)D^\dagger=R(-t)$ because $D$ conjugates the quaternion axis $i$ to $-i$. Suppose the same signed operator must give the same implemented operator under composition and the fiber lift differs from the native carrier only by the scalar $e^{int}$. A scalar on $D$ cancels with its actual adjoint. The two prescriptions for $R(-t)$ are then $e^{int}R(-t)$ and $e^{-int}R(-t)$, separated in operator norm by $2|\sin(nt)|$. Equality over an interval forces $n=0$.

In a factored orientation register, let $C(t)$ be the circle action and $J$ the involution carried by $D$. Covariance requires $JC(t)J^\dagger=C(-t)$. If the initial orientation has charge $n$, its image under $J$ has charge $-n$. For nonzero $n$ these two states are orthogonal. A single use of $D$ therefore cannot return the initial orientation state. Two sectors suffice for the marked circle and its reversal. Take $C(t)=\operatorname{diag}(e^{int},e^{-int})$ and let $J$ exchange the sectors. The two appearances of $D$ in the full conjugation route return the orientation, as does a squared residual. The factorized construction supplies a coherent charge convention once the continuous fiber drive and orientation register are available on the actual port.

[Guarded charge replay](https://github.com/the-omega-institute/trureturing-experiments/blob/c356053a65e6d0c35743ed2dcbb83855d5cf2116/experiments/ch39-omega-research/replay/native-hopf-oriented-charge-replay.py)

### Minimum charge dimension for the extended bilateral group

Enlarge the signed native algebra by the entire right circle $R(t)$. Address $231$ has left factor $(1-i+j-k)/2$ and right factor $(1+i+j-k)/2$. The right factor conjugates $i$ to $-k$, so two perpendicular circles generate all of $SU(2)_R$. Removing the right factors leaves the left half-unit and $k$. Its conjugations send $k$ to $i$ and then $i$ to $-j$, so they generate the quaternion group $Q_8$ and its three cyclic cosets in the 24-unit Hurwitz group $H$. The signed operator group of the extension is $(H\times SU(2)_R)/\{(1,1),(-1,-1)\}$.

On a factored ancillary representation, a right circle charge $n$ needs an irreducible right highest weight $d\ge|n|$ of the same parity as $n$. Its dimension is $d+1$. The commuting left $H$ acts on its multiplicity space. The simultaneous central signs represent identity in the quotient, so the left central $-1$ must act as $(-1)^d$. When $d$ is odd, a scalar left action is impossible since the commutator $[i,j]$ equals $-1$. This gives minimum ancillary dimension $|n|+1$ for even $n$ and $2(|n|+1)$ for odd $n$. Take the right symmetric power of degree $|n|$, with the trivial left action for even $n$ or the fundamental two-dimensional action of $H$ for odd $n$. The extremal right weight realizes the charge and the diagonal central sign acts trivially.

The continuous right drives in this extension are physical inputs. The guarded integer words supply the finite group factors and the center compatibility.

[Hurwitz generator replay](https://github.com/the-omega-institute/trureturing-experiments/blob/acc779e49d182ec41296ea812d2b772f62cdafcc/experiments/ch39-omega-research/replay/native-hopf-full-charge-dimension-replay.py)

## Sharp bounds for sampled labeled cumulative clocks {#ou-s-arc-sampled-cumulative-clock-inverse}

Use the signed fiber rate and the two labeled S-arc and throat clocks of the [clock inverse](#ou-s-arc-clock-label-inverse). The stations include both ends, and their maximum spacing in normalized arclength is $h$. At each station record the two cumulative proper times divided by the coordinate duration. For two admissible histories whose records differ by at most $\eta$ at the stations, the uniform rate and unwrapped phase differences are at most
$$
O(\eta^{1/4}+h),\qquad O(\eta^{1/2}+h^2\log(1/h)),
$$
respectively. These orders are sharp on even uniform meshes, including with common signed endpoints.

Let $p_U=\sqrt{1-U/9}$ and $p_V=\sqrt{1-V/9}$ be the lapse functions. Put $W_j=p_{j,1}+p_{j,2}$ and $\Delta p_j=p_{j,1}-p_{j,2}$ for $j=U,V$. The rate difference $\nu=w_1-w_2$ satisfies
$$
b\nu=K\Delta p_U-\Delta p_V,\qquad b=\frac{2\sigma CB}{9W_V},\qquad K=\frac{(1+2C^2)W_U}{3W_V}.
$$
On each half let $d$ be the distance to the ends or the seam. Then $|b|\asymp d^2$, $|b'|+|K'|=O(d)$ and $|\Delta p_U|+|\Delta p_V|=O(|\nu|)$. Near the ends, the endpoint rest condition gives $w_j=O(d)$, so both squared-speed derivatives are $O(d)$. Near the seam, $V-U=B(-2w^2+2\sigma Cw+B/2)$ and $B=O(d^2)$. Dividing by the sum of two positive lapses shows that $W_U-W_V$ is $B$ times a bounded Lipschitz function on each half. These facts give the derivative bounds.

On a block of complete mesh cells at distance at least $2h$ from the degenerate stations, approximate $K$ by its left-node values. Discrete Abel summation bounds its sum against cumulative-clock differences by $O(\eta)$. The cell remainders give
$$
\left|\int b\nu\right|\le C\eta+Ch\int d|\nu|.
$$
If $\nu$ has one sign and $d$ exceeds a sufficiently large multiple of $h$, the last term absorbs into the left. A peak of height $M=\|\nu\|_\infty$ has a same-sign neighborhood of length comparable to $M$, at distance comparable to or greater than $M$ from the degenerate stations after trimming. If $M$ exceeds a sufficiently large multiple of $h$, complete cells there give $M^4=O(\eta)$. At a station of distance $d\ge r=K_0(\eta^{1/4}+h)$ with $K_0$ sufficiently large, a local peak of height $m$ similarly supplies a block of length comparable to $\min(m,d)$. Either $m=O(h)$ or $d^2m\min(m,d)=O(\eta)$. The latter condition excludes $m\ge d$ at this trim and gives $|\nu|=O(h+\sqrt\eta/d)$.

On complete trimmed cells apply a second Abel sum with the weights $A=1/b$ and $AK$. Both weights have supremum and total variation $O(r^{-2})$, since $|A'|=O(d^{-3})$. The per-cell remainders from freezing the weights are bounded by $O(h\int |\nu|/d)$, using $|A' b|+|AK'|=O(d^{-1})$. Integration of the local rate bound gives $O(h^2\log(1/r)+h\sqrt\eta/r)$. Abbreviated end cells and removed intervals cost $O(rM)$. Adding the $O(\eta/r^2)$ Abel term proves the phase bound.

For the exact mesh lower bound, use cells before the seam at distances $K_1h\le d\le d_0$, with $K_1$ large and $d_0$ small. In each cell place a positive triangular lobe $p$ of slope magnitude $1/4$ on the first half and its translated negative copy $-\lambda p$ on the second. Compare $w$ and $-w$. Their $U$ lapses are equal. The signed $V$ lapse difference is $-4CBw/[9(p_V(w)+p_V(-w))]$. The weight $CB/[2p_V(0)]$ equals $(3\pi^2/\sqrt2)d^2+O(d^4)$ and has derivative in $d$ of order $d$. The even change of the actual weight at $|w|=O(h)$ is $O(d^2h^2)$. At $\lambda=1$ the earlier lobe has larger weighted mass by at least $c h^3d$. At $\lambda=2$ the later lobe has larger mass, because the paired weights differ relatively by $O(h/d)$. The mass is $O(d^2h^2)$-Lipschitz in $\lambda$, so a cancelling $\lambda$ exists and satisfies $\lambda-1\ge c h/d$. The cell's unweighted integral consequently has magnitude at least $c h^3/d$ and one fixed sign. Reflect the construction oddly across the seam. The symmetry $V(1-x,-w)=V(x,w)$ preserves exact cumulative equality at every node, and the odd rates give the same signed terminal lift. The rate separation is of order $h$. The accumulated difference at the seam is at least $c h^2\log(1/h)$ by summing over the cells. The continuous cumulative-clock examples supply the noise lower bounds on the same meshes.

[Lapse symmetry and mesh-weight replay](https://github.com/the-omega-institute/trureturing-experiments/blob/d12db360857de642a973b05eca7222d25d466d48/experiments/ch39-omega-research/replay/s-arc-sampled-cumulative-clock-inverse-replay.py)

## Sorting retains the labels of the two cumulative clocks {#ou-s-arc-cumulative-clock-order}

In the unit-slew Berger calibration, the raw S-arc cumulative clock is strictly greater than the cumulative clock of its throat image at every positive station. Thus sorting the accumulated values at each station is exactly a fixed relabeling. The continuous and finite-mesh cumulative inverses have the same sharp rates for sorted and labeled data.

To prove the ordering, let $a=\min(x,1-x)$, so endpoint rest and the slew bound imply $|w|\le a$. On either half the squared-speed difference satisfies
$$
V-U=B(B/2-2w^2+2\sigma Cw)\ge g=B(B/2-2a^2-2Ca).
$$
The lapse difference equals $(V-U)/(9(p_U+p_V))$, whose denominator is between $6\sqrt5$ and $18$. A lower envelope $L$ is $g/18$ where $g\ge0$ and $5g/67$ where $g<0$. It is even about the seam. On the first half the factor $B/2-2a^2-2Ca$ strictly decreases and changes sign once at $\xi$. Thus $L$ is positive before $\xi$, negative between $\xi$ and $1-\xi$ except at the seam, and positive after $1-\xi$.

Let $P$ and $N$ be the integrals of the positive and negative parts of $L$ on the first half. The rational enclosure gives
$$
P-2N\ge\frac{336191397913}{1326011023097856}>\frac1{5000}.
$$
The replay partitions the first half into 128 equal cells and bounds each cell's $g$ using the monotonicity of $C$ and $B$, the Machin series for $\pi$, and the Taylor remainder for cosine. The primitive of $L$ is positive through $\xi$. On $[\xi,1]$ it has minimum $P-2N$ at $1-\xi$. Integrating the lapse difference proves strict order. The two clocks tie at departure.

### How sharing the phase control changes the RH-input error

At a fixed $D>0$, partition the ordinates up to height $T$ into blocks $B_j$. Each block uses one shared rate history and different blocks can select independently. With a calibrated scalar charge $n\ne0$, the block phase $\phi_j$ contributes $S_j e^{in\phi_j}/T$ to the complex sum, where $S_j=\sum_{\gamma\in B_j}e^{-i\gamma D}$. Put $\Delta=\sqrt\eta+h^2\log(1/h)$ for the sampled cumulative phase discrepancy. On the even uniform meshes above, the sharp worst-case diameter of the complex sum compatible with one set of clock records is
$$
\Theta\!\left(\frac{\Delta}{T}\sum_j|S_j|\right).
$$
The upper bound follows from the clock inverse and the Lipschitz bound for the phase exponential. For the lower bound, choose one of the same-data examples with seam phases $\phi_0\pm A$, taking the stronger of its noise or mesh scales. At each block assign the two alternatives to the two competing histories in either order. Their sum difference is $2i e^{in\phi_0}\sin(nA)T^{-1}\sum_j s_jS_j$, where $s_j=\pm1$. Averaging $\sum_j|\operatorname{Re}(e^{-i\theta}S_j)|$ over $\theta$ gives $(2/\pi)\sum_j|S_j|$. The signs at a maximizing angle align those projections. This proves the lower bound at small $\eta,h$ for fixed nonzero $n$. For sorted cumulative data the same fixed permutation preserves the common record.

For consecutive blocks $B_j=(t_{j-1},t_j]$ with $t_0=0$ and $t_M=T$, the fixed-base Landau estimate with RH as input gives $\sum_{0<\gamma\le t}e^{-i\gamma D}=c_Dt+O_D(\log^2(2+t))$, where $c_D=-\Lambda(e^D)/(2\pi e^{D/2})$. Subtract at the block ends and use the reverse triangle inequality to bound
$$
\left|\frac1T\sum_j|S_j|-|c_D|\right|
\le O_D\!\left(\frac{M\log^2(2+T)}{T}\right).
$$
For one shared phase at a prime-power base the factor tends to $|c_D|$. For separate blocks at each distinct ordinate, all repeated occurrences of a height contribute the same unit phase, so the factor is $N(T)/T\sim\log T/(2\pi)$. The coherent phase coupling and the choice of shared controls are port assumptions.

[Exact cumulative ordering replay](https://github.com/the-omega-institute/trureturing-experiments/blob/1a979735631d0361dcbdcc942dc0a402dbb124a2/experiments/ch39-omega-research/replay/s-arc-cumulative-clock-order-replay.py)

## Clean charge return at the marked S-arc stations {#ou-s-arc-clean-charge-return}

Use the exact signed extended bilateral group $G=(H\times SU(2)_R)/\{(1,1),(-1,-1)\}$ above. Let $f$ be a normalized state of the charge register with nonzero charge $n$ for the right $i$ circle. Compare two programs with the same signed initial and final carrier and with charge outputs on the same ray. Their relative element $(L,R)$ fixes the input carrier $q$, so $L=qR\bar q$, and acts by a scalar on $f$.

The right $i$ circle and its conjugate by $(L,R)$ preserve the ray of $f$ and induce the same character. Nonparallel axes would generate all of right $SU(2)$, which has only the trivial scalar character. An antiparallel axis would reverse the nonzero circle character. Hence $R$ must commute with $i$, and the left $L$ lies in the circle on the oriented axis $qi\bar q$. Its intersection with the Hurwitz units contains four elements on a coordinate axis, six on a body diagonal, and just the scalar signs elsewhere. After the simultaneous-sign quotient, the relative element has order dividing two, three or one, respectively. Thus the corresponding clean phases are restricted to the signs, the cube roots of unity, or the identity.

On the unit S-arc, with $u=\cos^2s$, the absolute Hopf coordinates are $(2u,2\sqrt{u(1-u)},1-u)/(1+u)$. Equal first and third components require $u=1/3$, where the middle component has a different magnitude. There are no body diagonal stations, and the coordinate axes occur at the seam and the endpoints. The outer semicircle is in the equator, with coordinate axes at the endpoints and midpoint. At all other stations the only clean relative phase is one. An intended phase $e^{in\phi}$ at those stations has discrepancy $2|\sin(n\phi/2)|$ under exact return in this representation.

At the seam registered at $q=1$, the two optimal reference preparations used above also obey a stronger bound for native comparisons with crossed actual adjoints. Pulling back the registered overlap guard gives the 24 one-mismatch trigrams. They generate 96 signed actions with stabilizer $\{I,D_i,D_j,D_k\}$, where $D_s$ is the simultaneous half-turn with factors $(s,s)$. The auxiliary guard admits six common first moves $\mathcal C$. If the relative action is $D_s$, reversing the admitted adjoint segment after the other program requires the first move of the forward word to belong to $\mathcal C\cap D_s\mathcal C D_s^\dagger$. Exact enumeration gives intersection sizes $0,0,4$, respectively. The surviving $D_k$ reverses the right $i$ charge and cannot return its ray. Thus the strict crossed-adjoint comparison with a nonzero charge and these two references has only the identity clean relative action at the marked seam. The statement uses signed return and the coherent representation of the full end operators.

[Strict seam and oriented stabilizer replay](https://github.com/the-omega-institute/trureturing-experiments/blob/b777c5a06ff9ba1b39245cf6a40c602f91d61b91/experiments/ch39-omega-research/replay/s-arc-clean-charge-return-replay.py)

### Returning the charge-one orientation for labelled matched words

Use the four-dimensional charge-one representation with its two fundamental factors. At registered lift $1$, a matched native word has equal Hurwitz factors up to simultaneous sign. It therefore acts on the ancillary representation by $U\otimes U$.

Let $s$ be the normalized singlet and let $t_j=-(\sigma_j\otimes I)s$ for the three Pauli axes. These four states are orthonormal. The state $f=(s+t_1)/\sqrt2$ has right charge one in the marked convention and opposite left weight. The singlet is fixed. The three $t_j$ transform by the adjoint action on the Pauli axes. Diagonal Hurwitz words therefore take $f$ to $(s+\epsilon t_j)/\sqrt2$, with exactly six possible signed axes.

Keep $s$ as an analyzer vector and use the three-point Fourier analyzer on the triplet span, with $\xi=e^{2\pi i/3}$. Its three overlaps are $\epsilon\xi^{-k(j-1)}/\sqrt6$ for $k=0,1,2$. The singlet overlap is $1/\sqrt2$. Thus every word has the same four-outcome law $(1/2,1/6,1/6,1/6)$, and the overlap ratios to the initial reference lie in the six-phase grid.

Measuring this analyzer and compensating the known phase on each retained word label gives the same corrected map for every outcome, up to its common scalar amplitude. This preserves arbitrary coherent superpositions of the labels. The same correction can act coherently by diagonal phases on the analyzer basis controlled by the word label. It sends every orientation to $f$ and returns the ancillary reference without measuring it. Access to that basis and the coherent word control is a realization condition for the actual S-arc port.

Under the strict double guards, the 48 projective classes consist of 16 coordinate pairs and 32 half-unit pairs with opposite trigram sign products. At signed return to $1$ the factors are equal, so only the four diagonal coordinate classes occur. Their ancillary images are $(s\pm t_1)/\sqrt2$. A diagonal coordinate reversal perpendicular to the marked axis has eigenvalues $+1$ on $s$ and $-1$ on $t_1$. Its two ancillary eigenspace observations give equal probabilities $1/2$ for both orientations. The sign correction on the odd outcome returns the reference. Coherent control of the same odd-sector sign can perform the return directly. The strict construction needs access to the reversal observable on the orientation factor.

Every optimal native reference has one local Bloch vector with coordinate magnitudes $a,3a,a$ in some order, where $a=2m_*/\sqrt3$. A shared bilateral recovery that preserves the signed registered lift has equal Hurwitz factors. Every noncentral factor moves the unequal local vector by at least $2\sqrt2\,a$. A nonidentity cyclic permutation moves the coordinate of magnitude $3a$, and a nontrivial even sign reversal changes two coordinates by at least $2a$ each. Partial trace gives a trace-distance loss of at least $\sqrt2\,a$ on the native reference. For a mixture of shared words with noncentral weight $p$, the bound is $2ap/\sqrt{11}$ by projecting the local displacement onto the original vector. Central factors fix the orientation. Exact orientation recovery with exact native reference return therefore requires access beyond another shared bilateral word.

[Charge-one orientation replay](https://github.com/the-omega-institute/trureturing-experiments/blob/f6f1458a719b63248621c594a87a2e95a491829d/experiments/ch39-omega-research/replay/native-hopf-charge-one-orientation-return.py)

### Equal-clock charts for the signed right circle

Suppose the port provides fixed-angle pure right rotations about continuously adjustable axes. Let $v$ be the signed right Bloch vector in the overlap convention. On a relative quaternion $h=\tfrac12+\tfrac{\sqrt3}{2}n$, the registered overlap is $1/2$ and the imaginary auxiliary quadrature is proportional to $n\cdot v$. Both guards therefore hold for unit axes $n$ in $v^\perp$, including inverse legs. If $P$ is the current prefix, the literal leg $PhP^{-1}$ pulls both overlaps back to these relative guards. It has the same angle $\pi/3$, and the legs have equal elapsed time at fixed speed.

In an oriented guard plane write $n(\theta)=e_1\cos\theta+e_2\sin\theta$ and $k=e_1\times e_2$. The pair $g(\theta,s)=h(\theta+s)h(\theta)^{-1}$ has tangent $\sqrt3\,n'(\theta)/4+3k/4$ at $s=0$. Three pair bases spaced by $2\pi/3$ give an imaginary endpoint Jacobian $J$ with $JJ^\mathsf T=\operatorname{diag}(9/32,9/32,27/16)$. In particular $\|J^{-1}\|<2$. The second derivative of the three-pair map has norm below $3$, using the unit-norm factors and first and second pair derivative norms $\sqrt3/2$. On the parameter ball of radius $1/16$, the fixed-Jacobian Newton map has Lipschitz constant at most $3/8$. For targets of imaginary norm at most $1/64$ its displacement at the origin is at most $1/32$. It is a contraction on the ball. The real endpoint part stays positive, which fixes the signed quaternion. Every marked angle in $[-\pi,\pi]$ can then be divided into 256 subangles using 1536 guarded legs in all. Setting the perturbations to zero implements identity with the same duration.

Locally, four legs suffice for any fixed signed axis $u$. Choose two pair bases with opposite planar tangents along the projection of $u$, and take their two tangent weights $x_0,x_1$ so their sum equals $u$. At least one weight is nonzero. In the equation for the imaginary part of the two-pair product divided by the target angle $t$, let the two deviations be $t x,t y$ and also vary the base of a pair with nonzero weight. At zero the derivatives in $x,y$ span the plane generated by the two pair tangents. The base-angle derivative is the nonzero weight times $\sqrt3 n''/4$, transverse to that plane. The rescaled equation has an analytic implicit solution for the target $(\sin t/t)u$. Thus the endpoint is exactly $e^{tu}$ for small signed $t$, compared to two inverse pairs at the same elapsed time.

For the marked coordinate axis at each strict optimum, four is minimal near signed identity. A single leg has scalar part $1/2$. If two axes have dot product $c$, their product has scalar $1/4-3c/4$. As it approaches identity, the squared fraction of its imaginary part along $k$ tends to $3/4$. At the optimum the marked squared fraction is $1/3$, $1/11$ or $9/11$. Three legs cannot multiply to identity because the first two would need $c=-1/3$ and a nonzero out-of-plane component, whereas the third inverse lies in the guard plane. Compactness excludes a neighbourhood for three legs. The continuous tilted-axis control is a physical input. Availability of only the marked axis gives no strictly admitted pure right step on these optima because its Bloch component is nonzero.

### Matching both Berger clocks at fixed round speed

Use the tilted-axis right chart on the quaternion carrier and its throat image $p=\bar q i$. On a pure right leg $q(s)=q_0e^{sn}$, $p(s)=e^{-sn}p_0$. The squared vertical projections for the two spatial metrics are $(n\cdot i)^2$ and $(n\cdot p_0 i p_0^{-1})^2$, constant along the leg. At fixed round speed $v_{\rm round}$ and common slot duration $S=(\pi/3)/v_{\rm round}$, the proper-time loss for vertical fraction $z$ is

$$
D(z)=S\left(1-\sqrt{1-(a v_{\rm round})^2(1+\lambda z)}\right),
\qquad \lambda=(b/a)^2-1>0.
$$

Use a subluminal speed with $(a v_{\rm round})^2(1+\lambda)<1$. Then $D'(z)>0$.

Append a closed four-leg detour with relative axes $a(\theta),b(\varphi)$ and the two inverse legs in reverse order. Write $i=\alpha k+\beta d$ with $k$ the guard-plane normal and $\beta>0$, and let $e=k\times d$. Both $\alpha$ and $\beta$ are nonzero at the strict optima. Set $a(\theta)=d\cos\theta+e\sin\theta$ and $b(\varphi)=e\cos\varphi+d\sin\varphi$. Every leg passes both endpoint guards. At signed identity of the preceding chart, the two outer legs have projected rate $\beta\cos\theta$ in both clocks. The middle throat projection is $\beta\sin\varphi$. At $\theta=\varphi=0$, its physical counterpart is $\sqrt3\,\alpha/2$ with $\varphi$ derivative $\beta$, in the appropriate leg sign convention. Its squared projection therefore has nonzero $\varphi$ derivative.

Fix $\theta_0>0$ sufficiently small and $\varphi_0=0$. The second-clock loss derivative in $\theta$ equals $-2D'(\beta^2\cos^2\theta_0)\beta^2\sin(2\theta_0)$ and is nonzero, while the derivative in $\varphi$ is zero. The first-clock derivative in $\varphi$ remains nonzero. The two total proper-time losses have an invertible Jacobian in the detour angles. Append the detour to the four-leg right chart. Vary the detour angles by the implicit function theorem so that the two proper times equal those of the fixed identity comparator at $t=0$. Both schedules have eight legs at the same round speed and fixed coordinate durations. Their signed endpoints are $e^{ti}$ and $1$. The detour preserves the right endpoint while providing the two timing adjustments. The actual S-arc port must supply these continuously tilted right drives for this construction.

[Right-drive chart replay](https://github.com/the-omega-institute/trureturing-experiments/blob/465c84d6b046931a0867c8b31a764f290e91a275/experiments/ch39-omega-research/replay/native-continuous-right-guard-chart-replay.py) · [Two-clock detour replay](https://github.com/the-omega-institute/trureturing-experiments/blob/465c84d6b046931a0867c8b31a764f290e91a275/experiments/ch39-omega-research/replay/native-right-dual-clock-trim-replay.py)

### Returning to the literal native frame for purified phase control

At the canonical initial lift $1$, a continuous left transporter $q(s)$ moves a native left trigram $n$ to $\operatorname{Ad}_{q(s)}n$. For this to be a literal trigram $m$, it must satisfy $N(s)\cdot m=i\cdot n\in\{1,-1\}$, with $N(s)=q(s)i\bar q(s)$. On the actual S arc put $u=\cos^2 s$. In the fixed coordinate convention the signed Hopf components have magnitudes $(2u,2\sqrt{u(1-u)},1-u)/(1+u)$. Absorbing the signs into the trigram, the necessary equation is

$$
(2e_1-e_3-c)u+(e_3-c)+2e_2\sqrt{u(1-u)}=0,
\qquad e_1,e_2,e_3,c\in\{1,-1\}.
$$

Squaring and testing the original signs leaves only $u\in\{0,1/5,1/2,1\}$. These are candidate stations for a fixed fibre history. At any of them with the dot-product equality, an appropriate marked fibre phase rotates the original trigram to the chosen target. If two nonparallel left trigrams must both remain literal, a stronger constraint applies. The 24 proper signed coordinate permutations act transitively on ordered cube pairs of either dot product $1$ or $-1$, and a rotation fixing a nonparallel pair is identity. Thus the left transporter must send the marked axis to a coordinate axis. On this S arc that limits the two-trigram construction to the seam and endpoints.

For a same-register splice use a forward S and outer comparison with identical signed endpoints. Suppose both paths use the left-transport convention on the native carrier and leave the purification idle. Their final operators on the original auxiliary agree. Apply the actual reverse of the same fixed S path to both arms. This restores the registered lift and the exact purified auxiliary at the beginning of the comparison, with the same added clock history on both arms.

Append the fixed-length purified phase control with repeated literal $g=2$ and its inverse. Use the same carrier word on the two arms, with coherent purifier controls compiling the desired scalar on one arm and identity updates on the other. Both literal half guards hold on every step in these slots, the registered clocks agree, and the final states share a ray with the prescribed phase. The phase can be programmed from the marked geometric integral and the retained spectral label. With the stated compensated forward paths the geometric charge contributes $-n\pi/2$. The native part starts in the actual returned frame, and reversing the comparison uses the actual inverses. The continuous left transport, retained coherent controls, and independently addressed purification are the physical premises of the splice.

### The forward two-clock obstruction and terminal matching

Use the unit S arc and outer semicircle at the same fixed planar speed. In the normalized Berger readings let $C=\sin^2s/(1+\cos^2s)$, $B=1-C^2$ and $H=(1+C)^2/4$, and write $\sigma$ for the side sign. The S-arm readings are $H+k^2w_S^2$ and $H+w_S^2+(k^2-1)(Cw_S+\sigma B/2)^2$, where $k=b/a$. The outer Hopf axis runs along the equator with unit base speed. Its spatial quaternion angular velocity is $N\times N'/2+w_O N$, so its throat vertical rate has magnitude $1/2$. Its readings are $1/4+k^2w_O^2$ and $1/4+w_O^2+(k^2-1)/4$.

For $k\ne1$, matching both clock histories pointwise gives

$$
(Cw_S+\sigma B/2)^2=\tfrac14-(H-\tfrac14)/k^2.
$$

When $k^2<3$ the right side is negative at the seam. When $k^2>3$ it is positive everywhere. The bounded endpoint rates fix opposite square-root signs on the two sides and force incompatible limits at the seam. Thus $k^2=3$ is the only nonisotropic ratio with bounded continuous matching. At that ratio the forced endpoint limits of $w_S$ are $-\sigma/6$. The rate is antisymmetric and integrates to zero.

Put $A=\sqrt{(1-H)/3}$. For $0<C<1$, the inequalities $(1-C)A<B/2<(1+C)A$ give $|w_S|<A$ and $|w_O|<1/2$. On the end intervals of length $\pi/6$ each, $C\le1/7$ and $(1/2-C/4)^2\le A^2\le (B/2)^2$. There $|w_S|\le1/4$ and $|w_O|\le3/10$. Thus $|\int w_O|\le13\pi/30$. The signed horizontal endpoint difference is $\pi/2$, so even without endpoint rest the forward signed endpoints differ by at least $\pi/15$ in angle.

Terminal matching is attainable under the adjustable-axis controls. Start with the known one-clock forward pair that has common signed endpoints. Apply the same actual retrace on both arms. At the returned frame the fixed-speed closed detour has a two-clock loss image containing an open neighbourhood of its baseline value. Divide the remaining finite clock difference by a sufficiently large integer and realize that small loss adjustment per copy of the detour on one arm, using the baseline detour on the other. The detours return the same registered and auxiliary states after each copy. Coordinate times and both total Berger proper times agree, and the literal purified phase loop can then run at the returned frame.

### Pointwise dual-clock matching with independent planar timing

For $k^2=3$, allow the S and outer arcs to have independent instantaneous planar speeds and the same total coordinate time. Let $w$ be the S fibre rate, $Q=Cw+\sigma B/2$, $r=H+3Q^2$, and $K=w^2+H/4-Q^2/4$. Set the outer arclength derivative relative to S arclength to $\sqrt r$, and set the outer fibre rate to $-\sqrt{K/r}$. Then the outer squared speeds multiplied by $r$ are exactly the two S squared speeds. The minimum of $K$ over $w$ is nonnegative because $H(4-C^2)-B^2=(1+C)^2 C(2-5C/4)$. At the endpoints $K=w^2$ and $r=1$, so $w=0$ also gives outer fibre rest. Finishing both actual arcs and cancelling the signed horizontal endpoint difference requires

$$
\int_0^\pi\sqrt r\,ds=\pi,\qquad
\int_0^\pi(w+\sqrt K)\,ds=\pi/2.
$$

Start with the bounded common-speed profile from the preceding obstruction. It has $r=1$ and the second integral at most $13\pi/30$. Cut it off on sufficiently short end intervals to impose rest. A small interior correction with nonnegative bump $b$ restores the first integral, since its derivative is $\int 3 C Q b/\sqrt r>0$ when the support lies on the first half with $Q>0$. Add a second nonnegative bump of variable area $A\in[0,\pi]$ supported on a first end interval of length $\ell$, disjoint from $b$. Because $C=O(\ell^2)$ there, it changes the first integral by $O(\ell^2)$ uniformly, and changes $r$ pointwise by $O(\ell)$ when its peak height is $O(\ell^{-1})$. The interior correction can therefore restore the first integral continuously for every $A$. At $A=0$ the second integral stays below $\pi/2$. At $A=\pi$ the term $\int w$ increases by $\pi$ and the possible loss of $\int\sqrt K$ on the bump interval is small. Thus some $A$ matches the second integral exactly.

For this profile both planar arclengths finish at the same coordinate time. The two proper-time histories agree pointwise and both signed lifts have the same end. The speed ratio $\sqrt r$ can be chosen uniformly close to one by shortening the end intervals. A sufficiently slow overall time scale keeps the bounded profile subluminal. This construction uses independent planar timing and allows the required peak fibre rate to increase when the speed ratio approaches one.

### A bounded schedule at the standard S-arc speed

At the standard planar scale $av_S=1/3$, the independent-timing equations have a solution with $w(s)=A\sin s+B\sin s\cos s$. The solution in the coefficient box of radius $0.005$ about $(0.2785,-0.2431)$ is unique for this form. Use the half-angle coordinate $x=\tan(s/2)$ on the first half and $x=\tan((\pi-s)/2)$ on the second. On both halves $C=2x^2/(1+x^4)$. Writing $w=xW$ gives $K=x^2\widetilde K$ with a positive rational $\widetilde K$ throughout the box, which makes the phase integral regular at the endpoints.

Enclose the two integrals and their coefficient derivatives by 8192 equal cells in $x$ on each half with outward integer rounding. For the two residuals $F$ of the arclength and phase equations, use the rational Newton matrix with rows $(0.2987,0.2836)$ and $(2.8810,-0.6089)$. The map $p\mapsto p-MF(p)$ has infinity-norm Lipschitz constant less than $0.111$ and centre displacement less than $0.002030$, so it contracts into the box. The interval replay also gives $|w_S|<0.36$, $|w_O|<0.68$ and $0.80<\sqrt r<1.14$. The two spatial squared speeds are below $1.30/9$ in the physical time convention. These bounds give both forward clock histories, fibre rest and the same signed endpoint at the stated S speed, with the outer instantaneous speed $v_S\sqrt r$.

[Moving trigram replay](https://github.com/the-omega-institute/trureturing-experiments/blob/a3456b4f59dbd95c89923e15e98421577470249e/experiments/ch39-omega-research/replay/s-arc-literal-purifier-splice-replay.py) · [Common-speed obstruction replay](https://github.com/the-omega-institute/trureturing-experiments/blob/a3456b4f59dbd95c89923e15e98421577470249e/experiments/ch39-omega-research/replay/s-arc-outer-dual-clock-obstruction-replay.py) · [Independent-timing replay](https://github.com/the-omega-institute/trureturing-experiments/blob/a3456b4f59dbd95c89923e15e98421577470249e/experiments/ch39-omega-research/replay/s-arc-independent-speed-dual-clock-replay.py)

### Sharp speed-ratio cost at a large fibre cap

Let $e(M)$ be the infimum of $\|r-1\|_\infty$ for the two forward clock equalities, signed endpoint match and fibre rest, with $|w_S|,|w_O|\le M$ and an adjustable overall time scale. Put $A=\sqrt{(1-H)/3}$ and $w_{\rm eq}=\sigma(A-B/2)/C$, the bounded common-speed baseline. Let $J_{\rm eq}=\int_0^\pi \sqrt{K(s,w_{\rm eq})}\,ds$ and $\Delta=\pi/2-J_{\rm eq}>0$. Then

$$
\lim_{M\to\infty} M e(M)=\frac{3\Delta^2}{128}.
$$

To see the lower bound, suppose $M\|r-1\|_\infty\to\lambda$. At either endpoint use distance $y/M$ to that end. Since $C\sim y^2/(2M^2)$ and $Q+\sigma A\to\sigma$, the identity $r-1=3C(w-w_{\rm eq})(Q+\sigma A)$ and the cap bound $|w|/M$ by $\min(1,2\lambda/(3y^2))$ in the limit. In these scaled intervals $K/M^2-(w/M)^2$ tends uniformly to zero. The two ends can therefore add at most $8\sqrt{2\lambda/3}$ to the magnitude of the fibre integral. The error outside the scaled end intervals tends to zero as their scaled lengths grow. On the ends this follows from the $O(\|r-1\|_\infty/s^2)$ rate bound and on a fixed interior interval from continuity of the chosen square-root branch. Signed endpoint equality requires the addition to be at least $\Delta$.

For sufficiency, when $\lambda>3\Delta^2/128$ choose a smooth compactly supported positive profile strictly below the endpoint envelope with integral greater than $\Delta/4$. Use it as $w/M$ at both ends with a common amplitude varying from zero to one. A small interior correction restores the outer arclength because its derivative against a supported bump is positive. The correction is $O(M^{-2})$ since the speed-ratio perturbation is $O(M^{-1})$ on length $O(M^{-1})$. The fibre integral varies continuously across $\pi/2$, and the strict margin of the profile gives both fibre caps. The interval replay encloses the constant between $0.0094158$ and $0.0094287$.

[Standard-speed interval replay](https://github.com/the-omega-institute/trureturing-experiments/blob/85479a491f54de25b9f67a4e56f9b0f2e44aa00b/experiments/ch39-omega-research/replay/s-arc-bounded-independent-clock-replay.py) · [Sharp-constant proof](https://github.com/the-omega-institute/trureturing-experiments/blob/7bc45b81ebe2dcd79028ad2292a24bd2f8df20b5/experiments/ch39-omega-research/replay/s-arc-sharp-speed-ratio-cap-proof.txt) · [Rational enclosure replay](https://github.com/the-omega-institute/trureturing-experiments/blob/7bc45b81ebe2dcd79028ad2292a24bd2f8df20b5/experiments/ch39-omega-research/replay/s-arc-sharp-speed-ratio-cap-replay.py)

## Required spectral action for a coherent marked return

Keep the returned two-arm comparison. Suppose the signed height $x$ enters arm $j$ through a Hamiltonian term $xA_j(t)$ with bounded Hermitian $A_j(t)$. The rest of the program and its reference are fixed across heights. Put $E=\sum_j\int\|A_j(t)\|\,dt$. The complete reference overlap $f(x)$ extends to an entire function. The interaction-picture series and norm evolution give $|f(x+iy)|\le e^{E|y|}$, and Duhamel differentiation gives $|f'(x)|\le E$ on the real axis.

If the two complete outputs agree up to phase at every positive Riemann ordinate, write $f^\#(z)=\overline{f(\bar z)}$. The entire defect $1-ff^\#$ vanishes at each distinct ordinate. A nonzero entire function with this exponential bound has $O(T)$ zeros in the disk of radius $T$ by Jensen's formula. The critical-line input and Littlewood's bound give multiplicity $O(\log T/\log\log T)$ on $[T/2,T]$, while Riemann–von Mangoldt counts order $T\log T$ occurrences there. Hence the defect vanishes identically. The entire logarithm of $f$ has real part bounded in magnitude by $E|\operatorname{Im}z|$ since $f^{-1}=f^\#$. This real part is harmonic and affine by the disk estimates for its second derivatives. It vanishes on the real axis. Thus $f(x)=e^{i(b+dx)}$ with real $b,d$ and $|d|\le E$.

For cutoff-dependent programs, fix a uniform budget $E<|D|$ for the desired tone $e^{iDx}$. The real interval integral of $f(x)e^{-iDx}$ has magnitude at most $2/(|D|-E)$ by shifting a rectangular contour into the decaying half-plane. Partial summation with the smooth zero density and Littlewood's counting remainder yields

$$
\left|\frac1{N(T)}\sum_{0<\gamma\le T} f(\gamma)e^{-iD\gamma}\right|
=O\!\left(\frac{1+E+|D|}{\log\log T}+\frac1{T(|D|-E)}\right).
$$

Thus the limiting inferior mean squared error on the individual ordinates is at least one. When both outputs return exactly to the same ray at every sampled mark, the worst complex error tends to two. Each point of $[T/2,T]$ is within $O(1/\log\log T)$ of a sampled ordinate. The derivative bound then keeps $|f|$ uniformly close to one on that interval. The continuous relative phase $\arg f(x)-Dx$ winds through an odd multiple of $\pi$ because $|\partial_x\arg f|\le E/|f|$. A nearby exact-return sample gives the stated error.

The exposure threshold $|D|$ is attained in the interaction model by opposing scalar phases of slopes $\pm D/2$. With arm duration $\tau$ and interaction norm bounded by $\Lambda$ this requires $2\Lambda\tau\ge|D|$. For $D=\log(p^r)$ this gives the action required for the individual prime-power phase in the marked unitary. The result assumes the same controls across heights. Its error criterion compares individual marked amplitudes. The height-normalized Landau aggregate allows arithmetic cancellation.

### A finite-band coherent controller from Cayley copies

Suppose the only height-dependent input on the positive band $[T/2,T]$ consists of $n$ identical Cayley copies $|\psi_\gamma\rangle=(|0\rangle+(2\gamma)^{-1}|1\rangle)/\sqrt{1+(2\gamma)^{-2}}$. This resource permits coherent approximation to the phase $e^{iD\gamma}$ and joint copy return at a fixed uniform tolerance. The sharp order of $n$ for fixed $D\ne0$ and fixed trace-distance tolerance below $1/2$ is $T^4$.

For necessity, take actual positive ordinates near $3T/4$ and $3T/4+\pi/|D|$. Littlewood's bound under the critical-line input ensures the offsets from these two heights tend to zero. The ideal output of path input $|+\rangle$ is nearly orthogonal for the two marks. The Cayley angles are $\alpha(\gamma)=\arctan(1/(2\gamma))$ and $\alpha'=-2/(4\gamma^2+1)$. Thus the single-copy squared overlap $s^2$ has $1-s^2=O_D(T^{-4})$. A fixed operation cannot increase the input trace distance $\sqrt{1-s^{2n}}$. Triangle inequality against the two ideal control outputs therefore forces $n=\Omega_{D,\epsilon}(T^4)$.

For sufficiency, use each copy's $X$ basis, whose sign mean is $m(\gamma)=4\gamma/(4\gamma^2+1)$. Clip the sample mean to the band range of $m$ and invert it to estimate $\gamma$. Since $|m'|\ge 1/(2T^2)$ on the band for $T\ge2$, the root mean square estimate error is at most $2T^2/\sqrt n$. Implement the resulting phase on the path-one component by a diagonal unitary in the copy $X$ basis, with its phase determined by the sign sum. A reversible sign-count register can be uncomputed after the rotation. The joint vector error from the ideal phase and untouched copies is at most $2|D|T^2/\sqrt n$, uniformly also for entangled path inputs. The estimator uses fixed controls across heights. It requires supply of the copies and the count-controlled phase operation.

### The exact-return transition near the action threshold

Let $E_T\le |D|$ and suppose the two outputs agree up to phase at each sampled ordinate through $T$. If $T(|D|-E_T)\to c\in[0,\infty)$, the optimal worst complex error tends to $2\sin(\min(c,2\pi)/4)$.

For the defect $g_T=1-f_T f_T^\#$, every disk of radius $T$ centered on $[0,T]$ contains all $K_T$ distinct positive ordinates through $T$. Jensen's formula on the concentric disk of radius $2T$ gives $|g_T|\le 2e^{4E_T T}2^{-K_T}$ on the real interval. The lower bound $K_T\gg T\log\log T$ makes this uniformly exponentially small. Hence the continuous relative phase on $[\eta T,T]$, for any fixed $\eta>0$, traverses an angle interval of length at least $c(1-\eta)-o(1)$ by the phase derivative bound. The actual ordinates have a vanishing covering radius there, so the sampled worst error approaches at least the best centered-circle error for that angle interval. Let $\eta$ tend to zero. For the upper bound take the scalar tone of slope $E_T$ in the target sign convention, with its relative angle centered at $T/2$. This realizes the limiting error in the supplied interaction model.

### Precision and the two addressed guarded arms

For a joint vector-error tolerance $\epsilon$, apply inner-product preservation to two Cayley programs in each control branch. If the ideal returned environmental vector at a given mark is common to the two branches, then

$$
|\langle p_\gamma,p_{\gamma'}\rangle|\,|1-e^{iD(\gamma'-\gamma)}|\le4\epsilon .
$$

The inequality holds even if the common environmental vector may depend on the mark. When the actual-ordinate covering radius in the band is at most $\epsilon/|D|$ and $\epsilon\le1/64$, choose two marks with phase gap between $14\epsilon$ and $18\epsilon$. Their program overlap must be below $1/2$. Since the one-copy angle gap is $O_D(\epsilon T^{-2})$, this needs $\Omega_D(T^4/\epsilon^2)$ copies and matches the coherent upper bound. The covering condition follows from Littlewood's estimate when $\epsilon$ is at least a suitable constant times $1/\log\log T$.

Use the exact sign-count diagonal unitary on the copies as the spectral operator in the two-address comparison. On each copy-basis string the original scalar guard calculation holds with the eigenphase of that string. The two literal guards, common clock schedule and crossed adjoints then hold on arbitrary superpositions of those strings. On the actual Cayley input its discrepancy from the target phase has the preceding joint vector bound. This requires coherent control of the fixed sign-count phases on the purifier.

[Spectral-action proof](https://github.com/the-omega-institute/trureturing-experiments/blob/85479a491f54de25b9f67a4e56f9b0f2e44aa00b/experiments/ch39-omega-research/replay/s-arc-spectral-exposure-rigidity-proof.txt) · [Cayley-program proof](https://github.com/the-omega-institute/trureturing-experiments/blob/85479a491f54de25b9f67a4e56f9b0f2e44aa00b/experiments/ch39-omega-research/replay/s-arc-cayley-coherent-copy-budget-proof.txt) · [Critical-window proof](https://github.com/the-omega-institute/trureturing-experiments/blob/7bc45b81ebe2dcd79028ad2292a24bd2f8df20b5/experiments/ch39-omega-research/replay/s-arc-spectral-action-critical-window-proof.txt) · [Coherent precision proof](https://github.com/the-omega-institute/trureturing-experiments/blob/7bc45b81ebe2dcd79028ad2292a24bd2f8df20b5/experiments/ch39-omega-research/replay/s-arc-cayley-copy-precision-proof.txt)

### Height selection from finitely many subthreshold schedules

Fix $E<|D|$ and supply $K$ schedules of action at most $E$. The reader may select a schedule by height. The selected schedule must give exact joint ray return at that mark. Even if the menu is rebuilt at every cutoff, the optimal worst complex error tends to $2\sin(\pi/(2K))$.

For each schedule put $z=f(\gamma)e^{-iD\gamma}$, a value in the closed unit disk. The contour and zero-counting argument applied to $f^m$ shows that every fixed positive moment of $z$ has vanishing count-normalized mean, uniformly in the schedule. A schedule is successful at error $\epsilon$ only on the arc $|z-1|\le\epsilon$, $|z|=1$, whose normalized length is $(2/\pi)\arcsin(\epsilon/2)$. Take a nonnegative trigonometric majorant of this arc with mean arbitrarily close to its length, and extend it harmonically into the disk. Its mean on the data approaches its constant Fourier coefficient. Thus each schedule covers at most the length fraction of the marks in the limit. Summing over $K$ schedules gives the lower bound. Scalar tones of slope $E$ in the target sign convention, with $K$ equally spaced calibration offsets, attain it by nearest-angle selection.

[Finite-menu proof](https://github.com/the-omega-institute/trureturing-experiments/blob/503e87d8e6c791337d41c29386950d211db3c1c5/experiments/ch39-omega-research/replay/s-arc-spectral-menu-exact-return-proof.txt)

### Gain calibration at growing ordinate heights

**MODEL / ARGUED.** Suppose the drive sees only $x=(1+d)\gamma$ with unknown $|d|\le\eta_T<1$. The target is $e^{ih\gamma}$ and the program must return up to phase at every admissible mark and gain. If $T\eta_T\to c$, the sharp limiting worst error is $2\sin(\min(|h|c,\pi)/2)$. The nominal pulse gives the upper bound. For the lower bound the same effective drive height $(1-\eta_T)T$ is compatible with true ordinates between $(1-\eta_T)T/(1+\eta_T)$ and $T$. RH gives a vanishing mesh on fixed intervals near $T$. The corresponding target phases fill an arc approaching angular length $2|h|c$, or the whole circle. One returned phase must cover that set.

For a drift $d_T$ common to the catalogue, put $\lambda_T=h d_T T$. The fixed-frequency Landau sum is $A_h u+O_h(\log^2(2+u))$, where $A_h=-\log(p)/(2\pi p^{r/2})$ for $h=\log(p^r)$. Partial summation against $e^{i\lambda_T u/T}$ gives the main term $A_h\int_0^1e^{i\lambda_T v}\,dv$, with error $O_h((1+|\lambda_T|)\log^2(2+T)/T)$. If $\lambda_T\to\lambda$, the complex signed coefficient has the multiplier $e^{i\lambda/2}\sin(\lambda/2)/(\lambda/2)$. Its real part has multiplier $\sin(\lambda)/\lambda$. Both values are continuous at zero.

[Gain calibration proof](https://github.com/the-omega-institute/trureturing-experiments/blob/bad49a0592c00684ae6fe302e95b830d51ae6690/experiments/ch39-omega-research/replay/s-arc-marked-gain-critical-window-proof.txt)
