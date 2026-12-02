# Half-Turn Tori and Proper Time from Hopf Readings

[Calibration and clocks for native gate paths](appendix-a-native-gate-calibration-and-clocks.md)

## Orthogonality of two commuting half-turns {#ou-native-half-turn-corner-factorization}

`ARGUED` Let $A=(i+k)/\sqrt2$ and write a signed spinor as $p=Aq$ with unit coordinates $q=(w,x,y,z)$. The native words $(26,1430)$ and $(35,1365)$ give $G(p)=i p\bar k$ and $H(p)=k p\bar i$. In the common frame after removing $A$, $G$ flips $x,y$ and $H$ flips $y,z$. Put $u=p\cdot Gp$, $v=p\cdot Hp$ and $d=Gp\cdot Hp$. Their right-corner defect is

$$
d-uv=4(wy-xz)(wy+xz).
$$

On the chart $w=1$ before normalization, its zero branches are $y=xz$ and $y=-xz$, the respective products $(1+zk)(1+xi)$ and $(1+xi)(1+zk)$. They have the same scalar overlaps. The $i$-axis Hopf input of the first product depends only on $z$. In the left frame its chord from the report of the reverse product is $4|xz|/[\sqrt{1+x^2}(1+z^2)]$. The phase preparation at a positive zero under classical RH uses $z=-1/(2\gamma)$. The factor coordinates on the first torus are orthogonal with unit angular speeds.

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

## Proper time from a timed Hopf projection {#ou-native-timed-projection-proper-time}

`MODEL` In the static product spacetime with metric $-dT^2+ds_{S^3}^2$, use the unit sphere and take a constant speed cap $v\in(0,1)$. Put $p(\alpha,\beta)=A e^{-k\alpha}e^{i\beta}$ with $A=(i+k)/\sqrt2$, and take $a,b\in(0,\arctan(1/28)]$. The two successive right corners join $(a,-b)$, $(a,b)$, $(-a,b)$ and $(-a,-b)$. The direct arc keeps $\beta=-b$. Traverse every moving arc at speed $v$ and give the direct route waits of $2b/v$ at both endpoints. Both routes then have the same signed endpoints and laboratory duration $(2a+4b)/v$. Their $i$-axis Hopf readings agree at every time because the projection depends only on $\alpha$.

`ARGUED` The direct path with waits has more proper time by $(4b/v)(1-\sqrt{1-v^2})$. For any timed absolutely continuous Hopf curve $h(T)$ and known signed start, a horizontal lift solves $\dot q_0=(h\times\dot h)q_0/2$. All lifts are $q_0 e^{i\beta(T)}$, with squared speed $c(T)^2+\dot\beta^2$ for $c=|\dot h|/2$. At a specified signed terminal lift and winding, let $D$ be the net phase. Write $W=(v^2-c^2)^{1/2}$ and $R=(1-c^2)^{1/2}$. The phase is attainable when $c\le v$ almost everywhere and $|D|\le\int W\,dT$.

The minimum proper time is $\sqrt{1-v^2}$ times laboratory duration. It uses $\dot\beta=\pm W$ with signs selected to give $D$. For the maximum use $\dot\beta=\operatorname{sgn}(D)\min(\lambda R,W)$, choosing $\lambda\in[0,v]$ to give the same increment. At the nonsaturated values, the derivatives of $\sqrt{R^2-\dot\beta^2}$ agree. At the saturated values the bound on $\dot\beta$ gives the same supporting-slope inequality, so integrating proves optimality. Interpolating between feasible phase velocities supplies all intermediate values. With unspecified winding, the allowed increment of smallest absolute value gives the largest proper time and all feasible windings have the same minimum.

In the two-turn example the capacity is $4b<2\pi$ and only $D=0$ is feasible with the signed endpoints. The broken route and the direct route with waits attain the two endpoints of the proper-time interval. For a preparation at a positive zero ordinate $\gamma$ under classical RH, take $a=\arctan(1/(2\gamma))$. Selecting the initial right phase keeps the same critical-line Hopf projection. [Derivation and independent verification](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7301280756)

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
