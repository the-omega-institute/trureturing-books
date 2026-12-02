# D.5.20 Clock schedules and path records on a common arc

## D.5.20.1 Equal endpoint time, dispersion and signed area

<a id="schedule-rational-clock-dispersion"></a>

**The [rational minimal-arc allocation](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-s-arc-rational-equatorial-budget) has squared norm one at every instant. When do the two readings averaged over a whole route satisfy the same identity?** `MODEL` Use the book's moving-clock calibration and set light speed to one. Take spatial speed along the guide to be $r=2\nu/(1+\nu^2)$ and clock rate to be $q=(1-\nu^2)/(1+\nu^2)$, with $0\le\nu\le1$. Sample uniformly in laboratory time $T$. The accumulated proper time and arclength give $M=(Q,R)=(\tau/T,\ell/T)=\mathbb E(q,r)$.

`ARGUED` Read parameters $u,v$ at two independent uniform times. Substitution of the rational coordinates gives
$$
\Delta=1-Q^2-R^2
=2\,\mathbb E\frac{(u-v)^2}{(1+u^2)(1+v^2)}.
$$
This is half the mean squared chord length between the two unit-circle readings. The mean lies on the circle precisely for an almost everywhere constant allocation. Also $\operatorname{Var}(\nu)\le\Delta\le4\operatorname{Var}(\nu)$ since the denominator lies between one and four and the mean squared difference of independent draws is twice the variance. Two distinct rational levels localized near one or zero approach the respective limiting factors.

Concatenate two segments of duration fractions $p,1-p$, with means $M_j$ and deficits $\Delta_j$. The result has
$$
\Delta=p\Delta_1+(1-p)\Delta_2+p(1-p)\|M_1-M_2\|^2 .
$$
The last term is accessible from the two segment clocks and arclengths. It quantifies the effect of replacing the two segment means by a single allocation.

<a id="schedule-four-rates-endpoint-clock-match"></a>

**Can two schedules with completely different [rational speeds](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-s-arc-rational-equatorial-budget) share a guide, laboratory duration and final proper time?** `MODEL` In a flat inertial laboratory, set duration and light speed to one. Fix the two endpoint events and let each schedule determine its intermediate arrival times. Both clocks travel forward from the same point on the guide. Each instantaneous pair $(r,q)$ consists of spatial speed and proper-time rate with $r^2+q^2=1$. The duration fractions below use laboratory time.

| Route | First $(r,q)$ and time fraction | Second $(r,q)$ and time fraction |
| --- | --- | --- |
| A | $(5/13,12/13)$, $13/48$ | $(4/5,3/5)$, $35/48$ |
| B | $(3/5,4/5)$, $35/48$ | $(12/13,5/13)$, $13/48$ |

`ARGUED` Taking the two weighted sums in either row gives arclength and proper time both equal to $11/16$. The clocks reach the same point on the guide simultaneously. Coupling the same zero frequency solely to total proper time gives identical endpoint phase at every frequency. The time average of squared speed, however, is larger on A by $7/520$, separating the speed distributions.

Why do four available speeds suffice? If at most three speeds are specified in advance, three distinct points on a circle are noncollinear. Duration, arclength and proper time uniquely determine their time fractions. For four distinct circle points these give three independent linear constraints and one direction of ambiguity. The two rows exhibit normalized nonnegative solutions with disjoint supports along this direction. Time fractions themselves allow arbitrary reordering of the segments.

<a id="schedule-clock-spatial-signed-order-area"></a>

**When [endpoint time and distance](#schedule-four-rates-endpoint-clock-match) agree, which recorded quantity can reveal the order of two segments?** `MODEL` Log cumulative arclength $X$ and proper time $\Theta$ along the same guide, both starting at zero. In the $(X,\Theta)$ readout plane record the signed area $A=\tfrac12\int(X\,d\Theta-\Theta\,dX)$. Closing by the chord back to the origin adds zero to this integral. The experiment needs time-resolved records of both readings.

`ARGUED` If $P$ ends with record vector $D_P$, appending $Q$ translates its record by $D_P$. Hence
$$
A(PQ)=A(P)+A(Q)+\tfrac12\det(D_P,D_Q).
$$
Each constant segment has zero area by itself. Exchanging two such segments preserves total distance and proper time and reverses the signed area. For half a beat each at $(r,q)=(3/5,4/5),(4/5,3/5)$, both orders end at $(7/10,7/10)$. Slow then fast gives $-7/200$ and fast then slow gives $7/200$. Replacing path concatenation by addition of the endpoints discards this signed determinant term.

## D.5.20.2 Shared zeros and finite measurements of the order of travel

<a id="schedule-two-segment-shared-zero-covariance"></a>

**The [two speed orders](#schedule-clock-spatial-signed-order-area) agree in total proper time at every frequency. What survives when the observer cuts the record at half a beat and shares one zero between segments?** `MODEL` The clock rates on the two half beats are $4/5$ and $3/5$ in opposite orders on the two routes. Subtracting route B from A gives segment delays $D_1=1/10$ and $D_2=-1/10$. Use the same signed ordinate $\gamma$ in separate referenced phase measurements of the two delays. The quadrature result $Y_j$ is $\pm1$, with conditional mean $\sin(g\gamma D_j)$. Prepare the two probes independently given $\gamma$. The whole-route relative phase is always one because total proper time agrees.

`ARGUED` Zero pairing makes each individual mean vanish. Sharing the ordinate gives the product mean
$$
\mathbb E(Y_1Y_2)=-\mathbb E\sin^2(g\gamma/10)
=-\frac{1-F_\eta(g/5)}2 .
$$
Independent zero draws on the two segments give zero mean product. By the [full-spectrum explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes), the shared-clock covariance meets its first positive prime corner at $g=5\log2$, with right-minus-left derivative jump $\eta\log2/(10Z\sqrt2)$. This test uses paired records from each trial. Averaging the two segments separately discards their correlation.

<a id="schedule-palindrome-clock-order-moment"></a>

**If even the [signed area in the time–distance plane](#schedule-clock-spatial-signed-order-area) agrees, what can a clock record during the trip?** `MODEL` Take a unit laboratory beat and two settings $a=(r,q)=(3/5,4/5)$ and $b=(4/5,3/5)$. Schedule A uses $a$ for a quarter beat, $b$ for half a beat and $a$ for the last quarter. Schedule B interchanges $a$ and $b$. Both spend half a beat at each setting and end at $(X,\Theta)=(7/10,7/10)$. Both schedules are symmetric about half time. Each term in the signed-area composition sum has a partner of opposite order, giving zero area for both.

`ARGUED` Set $U(t)=5[X(t)-\Theta(t)]$. The readings also recover laboratory time as $t=5[X(t)+\Theta(t)]/7$. On A the three values of $U'$ are $-1,+1,-1$, and on B their signs reverse. Accumulate the time-weighted reading $C=\int_0^1t\,U(t)\,dt$. Since $U(0)=U(1)=0$, integration by parts gives
$$
C=-\tfrac12\int_0^1t^2 U'(t)\,dt.
$$
This gives $C=1/32$ on A and $-1/32$ on B. A time-resolved weighted reading thus separates two schedules that agree in total arclength, total proper time, time spent at each speed and signed area.

<a id="schedule-hurwitz-finite-path-clock-condition"></a>

**To make every equal-depth route with common endpoints in the [64-gate family](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-hexagram-uniform-two-step-source) take equal time, must the observer inspect arbitrarily long histories?** `MODEL` The twenty-four signed Hurwitz rotors are vertices. A step from $x$ can reach every vertex except $-x$, including a wait at $x$. Give each step an additive clock increment $W(x,y)$ depending only on its endpoint labels. Require equal total readings for any two admissible two-step paths with common endpoints.

`ARGUED` Comparing $x,x,y$ with $x,y,y$ gives a common wait cost $c$. Subtract this from every increment to obtain $d$. A wait pair compared with a backtrack gives $d(x,y)=-d(y,x)$. When $x\to z$ is available, compare a route through $y$ with a wait and the direct edge to get $d(x,y)+d(y,z)=d(x,z)$. Fix a north pole $p$ and put $\phi(x)=d(p,x)$ for $x\ne-p$. Set $\phi(-p)=d(p,t)+d(t,-p)$ for any $t\ne\pm p$. The two-step test makes this independent of $t$. The triangle identity fixes edges away from the south pole, and the definition and antisymmetry cover its incident edges. Thus every admissible edge has
$$
W(x,y)=c+\phi(y)-\phi(x).
$$
Conversely any $m$-step route then takes time $mc+\phi(\mathrm{end})-\phi(\mathrm{start})$. This proves both directions of the two-step criterion. Requiring reciprocal edge times in addition makes the vertex potential constant and all steps equally long. If inserting one wait must also preserve the duration, then $c=0$. With nonnegative costs in both directions every step would then have zero cost. Applying this test to one versus two orthogonal turns requires specifying the duration of a turn and its relation to a gate step.

<a id="schedule-arbitrary-finite-clock-signature"></a>

**Can the [signed area and higher records](#schedule-palindrome-clock-order-moment) determine every schedule up to some fixed order?** `MODEL` Use a beat of duration one and the constant settings $a=(3/5,4/5)$ and $b=(4/5,3/5)$ for $(r,q)$. Start with $P_0,Q_0$ using $a,b$ respectively. To make the next pair, fit each old schedule into half a beat at the original speeds and concatenate in the orders $P_m Q_m$ and $Q_m P_m$. Record the time-ordered iterated integrals of $dX,d\Theta$, with degree-zero component one.

`ARGUED` Splitting the ordered integration domain shows that the integral series multiply under concatenation. Half-beat compression scales each degree-$j$ component by $2^{-j}$. If two series $S,T$ agree through degree $m$, their commutator $ST-TS=(S-T)(T-1)-(T-1)(S-T)$ vanishes through degree $m+1$. Induction gives equality of all readings of order at most $m$ for $P_m,Q_m$.

For a separating reading put $u=5(r-q)$. On cell $j$ of $P_m$ its value is $-(-1)^{b(j)}$, where $b(j)$ counts the ones in the binary expansion. The identity $\sum_{j<2^m}(-1)^{b(j)}z^j=\prod_{k=0}^{m-1}(1-z^{2^k})$ has a zero of order $m$ at one. Integrating cell by cell gives
$$
\int_0^1 t^m u_{P_m}(t)\,dt=(-1)^{m+1}m!\,2^{-m(m+3)/2}.
$$
For $Q_m$ the sign reverses. Since $dt=5(dX+d\Theta)/7$ and $u\,dt=5(dX-d\Theta)$, this is a linear combination of readings of degree $m+1$. For every prescribed finite order one can therefore construct two different schedules agreeing through that order with rational speeds and dyadic switching times.

<a id="schedule-hurwitz-finite-clock-stability"></a>

**If [two-step timing tests](#schedule-hurwitz-finite-path-clock-condition) resolve a discrepancy only to $\epsilon$, how does it propagate to a longer route?** `MODEL` Assume the true time totals on any two two-step paths with common endpoints differ by at most $\epsilon$. Fix $p$ and a vertex $t\ne\pm p$. Set $c=W(p,p)$, $\phi(x)=W(p,x)-c$ for $x\ne-p$, and $\phi(-p)=W(p,t)+W(t,-p)-2c$.

`ARGUED` On an edge away from the south pole, compare $p,x,y$ with $p,p,y$ to obtain $|W(x,y)-c-\phi(y)+\phi(x)|\le\epsilon$. For a non-wait edge into the south pole compare $p,x,-p$ with $p,t,-p$, again giving $\epsilon$. For a non-wait edge out of the south pole compare $t,-p,y$ with $t,p,y$ and use $|W(p,t)+W(t,p)-2c|\le\epsilon$, giving $2\epsilon$. Compare the waits at $p,t$ and then at $t,-p$ along their common edges to bound the south-pole wait error by $2\epsilon$. Every edge therefore satisfies
$$
|W(x,y)-c-\phi(y)+\phi(x)|\le2\epsilon .
$$
Summing along a path cancels the intermediate potential values. An $m$-step clock differs from $mc+\phi(\mathrm{end})-\phi(\mathrm{start})$ by at most $2m\epsilon$. Two routes of the same depth and endpoints then differ by at most $4m\epsilon$. These bounds use the measured two-step tolerance directly.

## D.5.20.3 Calibrating native transport with clock measurements

<a id="schedule-native-unitary-flat-transport"></a>

**Replace the [two-step clock comparison](#schedule-hurwitz-finite-path-clock-condition) by a comparison of full pointer or spin transport. Can short routes certify all equal-depth routes?** `MODEL` Use probe spaces of the same dimension at every vertex and give each native edge a unitary $U_{xy}$. Compare complete products with calibrated reference phases. The route from $x$ through $y$ to $z$ gives $U_{yz}U_{xy}$. Include waits.

`ARGUED` At a reference vertex $p$ put $C=U_{pp}$ and take $G_x=U_{px}C^\dagger$ for $x\ne-p$, so $G_p=I$. For the south pole use $G_{-p}=U_{t,-p}U_{pt}(C^\dagger)^2$ with $t\ne\pm p$. Two-step equality makes this independent of $t$. Comparing $p,x,y$ with $p,p,y$ gives $U_{xy}=G_y C G_x^\dagger$ on edges away from the south pole. Edges into the south pole follow from its definition. For an edge leaving it, compare $t,-p,y$ with $t,p,y$ and use $U_{tp}U_{pt}=C^2$. The south-pole wait follows by comparing $-p,-p,t$ with $-p,t,t$.

Multiplication along a route cancels every intermediate $G_x^\dagger G_x$. The transport from $x$ to $y$ in $m$ steps is consequently $G_y C^m G_x^\dagger$ for every such route. Conversely this form passes all two-step tests. The criterion concerns the full operator being compared. A spin sign invisible to an ordinary pointer requires a coherent reference to be read.

<a id="schedule-finite-gain-flat-clock-alias"></a>

**Can near-dark readings at finitely many gains bound the magnitude of a [two-step clock discrepancy](#schedule-hurwitz-finite-path-clock-condition) $D$?** `MODEL` Use the paired Poisson zero clock with port probability $p_g(D)=[1-F_\eta(gD)]/2$. Every zero has positive mass. Exact darkness at one nonzero gain requires every $\gamma gD$ to be a whole cycle. For nonzero $gD$ the zero phases counted by height are equidistributed on the circle, so exact darkness forces $D=0$.

`ARGUED` Now prescribe finitely many gains $g_1,\ldots,g_k$ and any positive tolerance. Keep finitely many zeros whose remaining probability mass is less than half the tolerance. Simultaneous integer approximation to the retained $g_j\gamma/(2\pi)$ gives arbitrarily large integers $D$ returning all phases close to whole cycles. A common exact period can be multiplied arbitrarily. Otherwise simultaneous approximation gives an unbounded recurrence sequence. Each retained contribution can be made arbitrarily small and every omitted contribution to each port is bounded by the omitted mass.

This also occurs in a gate graph with positive clocks. Increase one native edge time by $D$ above a common positive beat. Two-step differences have values among $0,\pm D,\pm2D$. Include the original gains and their doubles in the simultaneous approximation. Every tested dark port can then be below tolerance while a true two-step discrepancy reaches $D$. An inference from finite-precision fixed-gain data therefore needs a delay bound or additional gain sampling.

<a id="schedule-minimum-native-clock-comparison-bank"></a>

**How many two-step clock differences certify the [equal-depth timing law](#schedule-hurwitz-finite-path-clock-condition) on all native routes?** `MODEL` Assign one unknown real time to each directed edge, including waits. A comparison returns one scalar difference between two two-step paths with common endpoints. Each of twenty-four rotors has twenty-three outgoing edges, for $552$ unknowns.

`ARGUED` The equal-time model has one beat duration and twenty-four vertex potentials modulo a common additive constant, hence dimension $24$. Specifying this subspace by linear comparisons requires at least $552-24=528$ independent differences. Nonnegative edge times give the same lower bound since a strictly positive constant clock admits small perturbations in any undetected direction.

Exactly $528$ suffice. Fix poles $p,S=-p$ and a third point $t$. The twenty-three edges out of $p$ and the edge $t\to S$ are free. Use one common-endpoint comparison for each remaining edge:

| Edge being determined | First two-step route | Second two-step route |
| --- | --- | --- |
| $x\to y$ away from $S$, $x\ne p$ | $p,x,y$ | $p,p,y$ |
| $x\to S$, $x\notin\{p,t,S\}$ | $p,x,S$ | $p,t,S$ |
| $S\to y$, $y\notin\{p,S\}$ | $t,S,y$ | $t,p,y$ |
| $S\to S$ | $S,S,t$ | $S,t,t$ |

In table order each equality fixes a new edge. Passing all comparisons forces the vertex-potential formula and attains the lower bound. With tolerance $\epsilon$ per comparison, the [edgewise estimates](#schedule-hurwitz-finite-clock-stability) give a discrepancy at most $4m\epsilon$ between two $m$-step paths with common endpoints.
