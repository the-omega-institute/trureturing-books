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

## D.5.20.4 Clock schedules, regional measurements and endpoint phase calibration {#schedule-regional-rate-and-phase-calibration}

<a id="schedule-native-address-clock-ranks"></a>

**The [528 endpoint-clock comparisons](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-minimum-native-clock-comparison-bank) pool gate addresses that follow the same edge. What if each address carries its own clock?** `MODEL` Record the signed initial rotor $x$ and the gate address $g=(l,r)$, with destination $T_gx=l x r^{-1}$. There are $64$ addresses at each of $24$ registers, giving $1536$ local durations. Require equality of all address histories with the same depth and endpoints.

`ARGUED` Select a representative address on each directed edge and compare it with every other address reaching the same endpoint from that source. If the comparison must use two steps, append the same wait address to both alternatives. Pooling clocks on each edge takes $1536-552=984$ independent differences. The additional $528$ endpoint comparisons give $1512$ in total. The flat clock model still has dimension $24$, so this count is minimal for scalar linear comparisons.

A different instrument assigns a time $w_g$ to each address independently of the register. Passing all the route comparisons requires $w_g=c+\phi(T_gx)-\phi(x)$. Each $T_g$ permutes a finite set. Summing around one full cycle of that permutation gives $w_g=c$. The converse follows immediately, so all sixty-four addresses must take equal time for this instrument. Restricted to its $64$-dimensional parameter space the comparisons have a one-dimensional nullspace. A basis of $63$ independent comparisons can therefore be selected. The counts depend on which variables the clock actually registers.

<a id="schedule-bounded-switch-clock-moments"></a>

**If a beat has at most $s$ speed changes, do [finitely many clock moments](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-arbitrary-finite-clock-signature) identify the complete switching schedule?** `MODEL` Use the two known speeds with $u(t)=5(r-q)\in\{-1,1\}$. Allow real switching times and ignore values at individual switching instants. Keep consecutive readings $L_j=\int_0^1 t^j u(t)\,dt$.

`ARGUED` The difference between two schedules has at most $s$ alternations of sign on its nonzero intervals. Between sample points of opposite difference sign both schedules must switch at least once. Choose a real polynomial of degree at most $s$ with a root at each change of sign, including changes separated by a zero interval. Its overall sign can be chosen so its product with the difference is nonnegative almost everywhere and positive on an interval. Equality of $L_0,\ldots,L_s$ would force this integral to vanish. These moments thus determine the schedule up to equality almost everywhere.

For $s\ge1$, retaining only $L_0,\ldots,L_{s-1}$ permits a pair with identical readings. Use switch times $t_j=[1-\cos(j\pi/(s+1))]/2$ and alternate signs between them. Under $t=(1-\cos\theta)/2$ the signal becomes $\operatorname{sgn}\sin((s+1)\theta)$. For $k<s$ the function $(1-\cos\theta)^k\sin\theta$ contains only sine frequencies at most $s$, orthogonal to this sign function on $[0,\pi]$. Thus the schedule and its sign reversal give zero for the first $s$ moments. The instantaneous speed settings may be rational while this sharpness construction allows irrational switch times.

<a id="schedule-static-lapse-radar-through-clocks"></a>

**If guided clocks at every constant speed agree at the far endpoint, do they determine the rate of a stationary clock inside?** `MODEL` Take a static strip $0\le x\le L$ in $1+1$ dimensions with unit light speed and metric $ds^2=N(x)^2(-dt^2+dx^2)$, normalized by $N(0)=N(L)=1$. A stationary clock at the origin reads $t$. Half the round-trip light time to a stationary mirror gives its radar coordinate $x$. Null rays have $dx/dt=\pm1$, so these readings are insensitive to the interior profile of $N$. A clock guided across the strip at constant radar speed $0<v<1$ accumulates proper time $\sqrt{1-v^2}\int_0^L N(x)\,dx/v$.

`ARGUED` Compare the flat strip $N=1$ with $N_\epsilon=1+\epsilon u(1-u)(2u-1)$, where $u=x/L$ and $0<|\epsilon|<1$. The perturbing polynomial has antiderivative $-u^2(1-u)^2/2$. Every full crossing at every such $v$ and every radar distance therefore agrees between the two strips. At $x=L/2$ the curved strip's accumulated crossing time differs from the flat value by $-\epsilon L\sqrt{1-v^2}/(32v)$. A clock held at $x=L/4$ has rate $d\tau/dt=1-3\epsilon/32$. The geometries differ intrinsically. With the curvature convention $R=-2N^{-2}\partial_x^2\log N$, their scalar curvatures at the midpoint are $0$ and $\epsilon^2/(2L^2)$, respectively.

Recording the accumulated time $\tau_v(x)$ up to every radar coordinate at one fixed speed gives $N(x)=v\,\partial_x\tau_v(x)/\sqrt{1-v^2}$. The endpoint clocks measure a spatial average, while calibrated intermediate readings recover the local rate. This gives an independent observable for interpreting the [minimal-arc clock rate](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-s-arc-rational-equatorial-budget) as the rate of a stationary clock in a region.

<a id="schedule-native-address-flat-phase-characters"></a>

**If each of the sixty-four addresses supplies a register-independent unit phase, does equality along common-endpoint routes of equal depth force a common phase on every address?** `MODEL` On the signed Hurwitz group $G$ use the same $z_{lr}$ at all inputs $x$ for the address taking $x$ to $l x r^{-1}$. Compare phases with a calibrated reference. Apply the [two-step transport criterion](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-native-unitary-flat-transport) in one dimension after comparing parallel gate addresses. It gives $z_{lr}=C f(l x r^{-1})/f(x)$ for a unit constant $C$ and a circle-valued function normalized by $f(1)=1$.

`ARGUED` Fix the right trigram and compose the permutation for one left trigram with the inverse for another. This produces pure left multiplication by $l_1 l_2^{-1}$. Since every address has a register-independent multiplier, the ratio of the two $f$ readings under each such left translation is independent of $x$. Trigram quotients cover every group element except $-1$, and hence generate $G$. Thus $f(hx)=f(h)f(x)$ for all $h,x$, so $f$ is a character $\chi$. Conversely, every character gives the same phase to routes with the same start, end and depth, with
$$
z_{lr}=C\,\chi(lr^{-1}).
$$
The commutator subgroup of the binary tetrahedral group is $Q_8$, with cyclic abelianization of order three. Up to a common phase there are exactly three settings. They differ by endpoint phases. If the phases come from one set of real address times and common-endpoint equality holds at two nonzero gains of irrational ratio, every real clock difference must vanish: a nonzero difference cannot be a whole cycle at both gains. The corresponding [real address clocks](#schedule-native-address-clock-ranks) must then take equal time.

<a id="schedule-random-gain-flat-clock-certificate"></a>

**How can [fixed-gain recurrence](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-finite-gain-flat-clock-alias) be removed so that dark-port counts bound a true time difference?** `MODEL` On every trial draw a gain uniformly on $[0,G]$, independently of the Poisson-weighted zero ordinate. Let $\gamma_1$ be the smallest positive ordinate. Set $\operatorname{sinc}(x)=\sin(x)/x$ with value one at zero. Averaging the gain gives dark-port probability $\bar p=[1-\mathbb E_\gamma\operatorname{sinc}(G\gamma D)]/2$.

`ARGUED` For $0\le x\le1$ the sine Taylor bound gives $1-\operatorname{sinc}(x)\ge19x^2/120$. The sinc function decreases from one to $\pi$ in its argument, and for $x>\pi$ it is at most $1/\pi$. Together with $|\gamma|\ge\gamma_1$ this gives
$$
\bar p\ \ge\ \frac{19}{240}\min\{(G\gamma_1D)^2,1\}.
$$
An upper bound $b<19/240$ for this average therefore implies $|D|\le\sqrt{240b/19}/(G\gamma_1)$ without a prior bound on the delay.

Run $n$ independent trials on each of the [528 two-step comparisons](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-minimum-native-clock-comparison-bank). If at least one true port probability exceeds $b$, the probability that every port stays dark is at most $(1-b)^n$, already bounded by the $n$ observations on that one comparison. The prespecified all-dark certification rule thus controls the probability of a false certificate. When it passes, use the displayed delay bound as the per-comparison tolerance $\epsilon$. If all addresses realizing a directed edge share one duration, the per-comparison tolerance $\epsilon$ gives a bound of $4m\epsilon$ for two $m$-step routes with common endpoints.

<a id="schedule-static-lapse-clock-cell-reconstruction"></a>

**When clocks are read only at the far endpoint, how can the experiment locate the slower regions of the [static strip](#schedule-static-lapse-radar-through-clocks)?** `MODEL` Divide its radar length $L$ into $k\ge1$ equal cells. Write $I_j=\int_{\text{cell }j}N(x)\,dx$ and $J=\sum_j I_j$. During crossing $j$ set the radar speed to $3/5$ in cell $j$ and $4/5$ in every other cell, allowing ideal speed changes at cell boundaries. The guided clocks leave at the same event and meet at the same far-end event. Each takes radar time $5L/4+5L/(12k)$.

`ARGUED` At prescribed radar speed $v$, proper time per unit radar distance is $N(x)\sqrt{1-v^2}/v$. The two speeds give factors $4/3$ and $3/4$, respectively. The final readings therefore satisfy
$$
\tau_j=\tfrac34 J+\tfrac7{12}I_j,\qquad
J=\frac{\sum_j\tau_j}{3k/4+7/12},\qquad
I_j=\tfrac{12}{7}(\tau_j-\tfrac34J).
$$
The cell-average lapse values are $kI_j/L$. With $k=2$ the cubic perturbation of the preceding experiment gives $\tau_1-\tau_2=-7\epsilon L/192$. Its sign determines which assignment of the slower travel speed yields greater proper time.

If $J$ is unknown and every speed profile is prescribed in advance, fewer than $k$ scalar endpoint readings cannot recover these $k$ averages for all smooth positive profiles. Independently add a smooth bump of nonzero integral supported inside each cell. Each final reading supplies one linear functional of the $k$ amplitudes. Fewer than $k$ functionals have a nonzero joint null vector. Scaling it down preserves positivity and endpoint normalization while changing at least one cell average.

## D.5.20.5 Native return measurements and the observer’s clock metric {#schedule-native-return-and-observer-isometry}

<a id="schedule-native-character-optimal-erased-endpoint"></a>

**When all equal-depth paths to a given endpoint agree in phase, which measurement can still identify the address phase setting?** `MODEL` Start the [coherent sixty-four-gate sum](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-hexagram-coherent-path-sum) at the identity program and fix the depth $m\ge1$. Select one of the three [address characters](#schedule-native-address-flat-phase-characters) with equal priors, indexed by $k=0,1,2$. Write $\omega=e^{2\pi i/3}$. Project each fresh control back onto the uniform superposition and retain the final program when every projection succeeds. Let $|j\rangle$ be the normalized uniform superposition of the four programs in coset $j$. Set $t=4^{-m}$ and $a=(1+2t,1-t,1-t)/3$. The accumulated character depends only on the endpoint coset. The retained state is $\sum_{j=0}^2 b_j\omega^{kj}|j\rangle$, where $b=a/\|a\|_2$. Counting the programs in the original basis gives the same distribution for all three settings.

`ARGUED` Allow any measurement on a single retained state. Equal priors allow simultaneous cyclic averaging of the measurement and its guess labels without changing mean performance. In this covariant measurement the effect $E_0$ for guessing zero has every diagonal entry equal to $1/3$ on the three-dimensional coset span. Positivity bounds the magnitude of every off-diagonal entry by $1/3$. The success probability is at most $(\sum_j b_j)^2/3$, attained by measurement in the discrete Fourier basis. Thus
$$
P(\text{correct}\mid\text{all erasures succeed})=\frac1{1+2\cdot16^{-m}},\qquad
P(\text{all erasures succeed and guess is correct})=\frac1{12}.
$$
One and two steps give conditional success probabilities $8/9$ and $128/129$. Counting every preparation multiplies this probability by the erasure success rate $(1+2\cdot16^{-m})/12$. A rejected trial gives no identification result under this scoring rule.

<a id="schedule-antipodal-winding-dark-readout"></a>

**When do opposite windings from a point on a circle to its antipode give a perfectly dark output?** `MODEL` On the unit circle let the integer $k$ label the lift from $0$ to $(2k+1)\pi$. Choose heat time $s>0$ and assign the orthogonal winding labels weights $h_k=(4\pi s)^{-1/2}\exp[-\pi^2(2k+1)^2/(4s)]$. Prepare the normalized superposition with amplitudes $\sqrt{h_k/\sum_l h_l}$, imprint the phase $e^{i\alpha(k+1/2)}$, and project back onto the prepared state. Adjacent windings acquire a relative phase $e^{i\alpha}$. The heat weights specify the preparation. [Path weights and action phases on a compact circle](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-native-compact-rational-path-integral)

`ARGUED` Put $q=e^{-\pi^2/s}$. The return amplitude and probability are
$$
A_s(\alpha)=\frac{\sum_{k\in\mathbb Z}q^{(k+1/2)^2}e^{i\alpha(k+1/2)}}{\sum_{k\in\mathbb Z}q^{(k+1/2)^2}}
=\frac{\vartheta_2(\alpha/2,q)}{\vartheta_2(0,q)},\qquad P_s=|A_s|^2 .
$$
At $\alpha=\pi$, the labels $k$ and $-k-1$ have equal weights and opposite phases, so each pair cancels. This step holds for any normalizable nonnegative weights with that symmetry. For the specified heat weights, every factor in the Jacobi product apart from $\cos(\alpha/2)$ is strictly positive on the real axis and their product converges to a nonzero value. Thus the dark settings are exactly $\alpha=\pi\bmod 2\pi$, all simple zeros of the amplitude. Increasing $\alpha$ by $2\pi$ reverses the amplitude's sign and preserves the return probability. Even with common endpoints, the measurement depends on the winding preparation, the relative phases and the state used for the final projection. [NIST, Jacobi product for the second theta function](https://dlmf.nist.gov/20.5.E2)

<a id="schedule-static-balanced-observer-clock-isometry"></a>

**How does a linear readout change the size of regional clock contrasts?** `MODEL` In the [cell experiment with endpoint clocks](#schedule-static-lapse-clock-cell-reconstruction), use $k=2^p,\ p\ge1$ cells of equal radar length, with integrals $I_j$ and total $J$. Take the $p$-fold tensor power of $\left(\begin{smallmatrix}1&1\\1&-1\end{smallmatrix}\right)$. Each row $h$ apart from the constant row has equally many plus and minus signs. Travel at $3/5$ in the plus cells and at $4/5$ in the minus cells. A second clock uses the opposite assignment. All schedules take radar time $35L/24$ between the same initial and final events.

`ARGUED` The pair gives $\tau_{\pm h}=25J/24\pm(7/24)\,h\cdot I$. The calibrated difference $Y_h=12(\tau_h-\tau_{-h})/(7\sqrt{k})$ equals $h\cdot I/\sqrt{k}$. Orthogonality of the sign rows gives
$$
\sum_{h\ \mathrm{nonconstant}}|Y_h|^2=\sum_{j=1}^k|I_j-J/k|^2 .
$$
For any two regional clock profiles the Euclidean distance between their calibrated contrast readings is exactly the distance between their mean-subtracted cell integrals. A single pair also gives $J=12(\tau_h+\tau_{-h})/25$. For exact recovery one can take one orientation of each nonconstant row and the reverse of one row, for $k$ crossings in total. The isometry concerns the orthogonal linear transform in the specified units. Noise in the original clocks enters through the differencing and calibration factors.

## D.5.20.6 Regional clock rates from free crossings and returns {#schedule-passive-clock-reconstruction}

<a id="schedule-free-through-clock-lapse-histogram"></a>

**If a clock crosses freely, can observers at the endpoints locate slower regions by varying its launch energy?** `MODEL` Use the [static strip in radar coordinates](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-static-lapse-radar-through-clocks), with metric $ds^2=N(x)^2(-dt^2+dx^2)$ and $N=1$ at both ends. Launch a free timelike clock to the right. Its conserved energy is $E=N^2\,dt/d\tau$, calibrated by the stationary observer at launch as $E=(1-v_0^2)^{-1/2}$ from the local speed $v_0$. Consider full crossings with $E>\max_x N(x)$. Synchronize the endpoints in the same static time and record both coordinate travel time $T$ and onboard proper time $U$.

`ARGUED` Substituting the energy into the unit four-velocity condition and integrating along the right-moving branch gives
$$
T(E)=\int_0^L\frac{E\,dx}{\sqrt{E^2-N(x)^2}},\qquad
U(E)=\int_0^L\frac{N(x)^2\,dx}{\sqrt{E^2-N(x)^2}} .
$$
Both entire reading curves are therefore determined by the distribution of $N^2$ under uniform radar length. Conversely, exact $T(E)$ on any known sequence $E\to\infty$ uniquely determines the distribution. At $z=E^{-2}$ near zero, $T/L$ is analytic and the coefficient of $z^n$ equals $\binom{2n}{n}4^{-n}$ times the $n$th moment of $N^2$. Analytic uniqueness gives every moment. Polynomial density on a compact interval then determines the distribution.

Different spatial arrangements can realize that distribution. Take $N_j(x)=1+\epsilon\sin(2\pi jx/L)$ for $j=1,2$, with $0<\epsilon<1$. One profile runs through the same distribution once and the other twice, giving identical crossing data. A stationary clock at radar position $L/4$ has respective rates $1+\epsilon$ and $1$. The free crossings determine how much radar length each range of rates occupies. Locating the rates additionally requires position markers or intervention along the route.

<a id="schedule-free-clock-histogram-precision"></a>

**How accurately do two precise [free-clock crossing curves](#schedule-free-through-clock-lapse-histogram) determine the distribution of squared lapse values?** `MODEL` Fix $a>b>0$, $a+b=1$ and $0<\eta<1$. For an integer $m\ge1$ and $0\le\theta\le2\pi$ set
$$
x_\pm(\theta)=\frac{L}{2\pi}\left(\theta\pm\frac{\eta}{m}\sin(m\theta)\right),
\qquad N_\pm(x_\pm(\theta))^2=a+b\cos\theta .
$$
Both radar coordinates increase strictly, giving smooth positive lapse profiles normalized to one at both ends. Let $\rho_\pm$ denote the distributions of $N_\pm^2$ under uniform radar sampling.

`ARGUED` In the $\theta$ coordinate the sampling densities are $(1\pm\eta\cos m\theta)/(2\pi)$. Since $\cos m\theta$ is a polynomial in $\cos\theta$, the density differences at the two preimages of a squared lapse value have the same sign. Their total variation distance, half the integrated absolute density difference, is consequently $2\eta/\pi$ for every $m$. Cosine orthogonality matches all moments of degree less than $m$. The difference at degree $m$ is $\eta\,2^{1-m}b^m$.

Fix a minimum launch energy $E_0>1$ and write $z_0=E_0^{-2}$. Take differences between profiles for all $E\ge E_0$. The series for $(1-N^2/E^2)^{-1/2}$ has coefficients at most one, and $0<N^2\le1$. Summing from the first unmatched moment gives
$$
|\Delta(T/L)|\le\frac{2z_0^m}{1-z_0},\qquad
|\Delta(EU/L)|\le\frac{2z_0^{m-1}}{1-z_0}.
$$
For any positive measurement tolerance, choosing $m$ large puts both curves within that tolerance throughout the high-energy range, while the squared-lapse distributions remain $2\eta/\pi$ apart. The resolution statement uses total variation distance and crossings above a fixed energy threshold.

<a id="schedule-return-clock-abel-location"></a>

**The [high-energy crossings](#schedule-free-through-clock-lapse-histogram) measure a lapse distribution. Can free clocks that turn back locate those rates from the endpoints?** `MODEL` On the same static strip write $q=N^2$. Assume $q(0)=q(L)=1$, with a unique peak of height $M>1$ at $x_*$. The derivative is positive on the left slope and negative on the right. For $1<e<M$, launch a clock from the left endpoint at energy $E=\sqrt e$. It reaches the first point $x_L(e)$ with $q(x_L(e))=e$ and returns freely to its starting endpoint. The stationary clock there measures the round-trip time $T_L(e)$.

`ARGUED` Set $H_L(e)=T_L(e)/(2\sqrt e)$. Integrating along the outgoing leg gives $H_L(e)=\int_0^{x_L(e)}[e-q(x)]^{-1/2}\,dx$. For any $1<u<M$ a second integration recovers the position in radar length,
$$
x_L(u)=\frac1\pi\int_1^u\frac{H_L(e)}{\sqrt{u-e}}\,de .
$$
After interchanging the integrals, every position with $q(x)<u$ on this slope contributes $\int_{q(x)}^u[(e-q(x))(u-e)]^{-1/2}\,de=\pi$. Launching from the right similarly recovers the distance $L-x_R(u)$ to the right turning point. Varying $u$ through all subpeak values determines both lapse profiles by strict monotonicity. If the calibrated $H_L$ has absolute error at most $\delta$ throughout $(1,u)$, the error in the recovered position at that level is at most $2\delta\sqrt{u-1}/\pi$, and likewise on the right. This is a position error measured in radar length.

<a id="schedule-two-barrier-free-clock-blind-region"></a>

**The [single-peak return experiment](#schedule-return-clock-abel-location) recovers the entire profile. Can free clocks at two endpoints locate the rates between two equally high peaks?** `MODEL` Write $q=N^2$ along the radar coordinate. On a baseline $q=1$, place two disjoint smooth bumps with nondegenerate single peaks of equal height $M>1$. The slope facing the nearer endpoint has nonzero derivative at heights strictly between one and $M$. Leave a flat region between the bumps. Place a smaller compactly supported bump there, with peak below $M$, and translate it to a disjoint location within that flat region. Keep the endpoints and the two high peaks fixed. From either endpoint launch free clocks and record their destination, boundary travel time and onboard proper time.

`ARGUED` For $1<E^2<M$ the first turning point lies on the nearer fixed peak. Neither leg of the return reaches the smaller bump. For $E^2>M$ the clock crosses the strip, and both travel times depend only on the distribution of $q$ under uniform radar length. Translating the smaller bump inside the flat region preserves this distribution. At $E^2=M$, the deficit $M-q(x)$ vanishes quadratically at the nondegenerate peak, giving a logarithmically divergent time to reach it. Thus both ends give identical records of the specified kind for every nonzero launch speed. Radar light times also agree, while a stationary clock at the original site of the smaller bump measures the change directly.

Now make a [guided crossing with a speed change](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-static-lapse-clock-cell-reconstruction). Select an interval enclosing the smaller bump in only one of the two placements. Slow down there and use a single faster speed elsewhere. The profiles have equal full integrals $\int N\,dx$ but different integrals over the selected interval. The guided clock's final proper time therefore distinguishes the two placements. The added intervention specifies how the equivalence class for endpoint observations becomes smaller.

<a id="schedule-high-energy-clock-transport-resolution"></a>

**How much of the [high-energy clock resolution limit](#schedule-free-clock-histogram-precision) persists if distribution error measures the cost of moving lapse values?** `MODEL` Use the smooth lapse profiles $N_+,N_-$ and fixed parameters $a,b,\eta,E_0$ from the linked high-energy resolution example. Compare the distributions of $q=N^2$ under uniform radar length using the first Wasserstein distance $W_1$. This is the least possible mean displacement in squared lapse when transporting one distribution to the other. On the real line it equals the integrated absolute difference of their cumulative distribution functions.

`ARGUED` At $u=a+b\cos\theta$ with $0\le\theta\le\pi$, integrating over angles giving values at most $u$ yields $F_+(u)-F_-(u)=-2\eta\sin(m\theta)/(\pi m)$. Thus
$$
W_1=\frac{2\eta b}{\pi m}\int_0^\pi\sin\theta\,|\sin(m\theta)|\,d\theta
\sim\frac{8\eta b}{\pi^2m}.
$$
For the asymptotic, partition the integral into $m$ half waves of length $\pi/m$. On each half wave $|\sin(m\theta)|$ has mean $2/\pi$. Replacing $\sin\theta$ by its value at the left endpoint of each half wave incurs a total error tending to zero.

For $E\ge E_0$, both normalized clock curves $T/L$ and $EU/L$ differ by at most $\delta_m=2z_0^{m-1}/(1-z_0)$, with $z_0=E_0^{-2}<1$. A uniform inverse modulus $\omega$ for these data must satisfy $\omega(\delta_m)\ge W_1$. Thus no fixed positive power $\delta^\alpha$ gives a uniform Hölder stability bound. The spatial profiles themselves have a common slope bound $|N_\pm'|\le\pi b/[L(1-\eta)\sqrt{a-b}]$. The limitation on recoverable differences in squared lapse therefore persists within a class with bounded spatial slopes.

## D.5.20.7 Regional clock differences from paired zeros {#schedule-paired-zero-regional-clock-readouts}

<a id="schedule-rh-first-prime-regional-clock-distances"></a>

**When two final clock readings drive a paired-zero probe, can the first prime corner identify the faster region?** `MODEL` Use the [cell crossings with common endpoint events](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-static-lapse-clock-cell-reconstruction). The cell integrals are $I_i$ with total $J$, and clock $i$ gives $\tau_i=3J/4+7I_i/12$. Use the book's verified [classical RH input](https://github.com/the-omega-institute/trureturing/blob/a19094368d5f93838c5f275a589d5846b7818580/D5/S3/Zeros/GRH.lean#L18) and the full width-one distribution on paired zero ordinates. Prepare equal arms, use $\tau_i-\tau_j$ as their relative delay, and read the dark-port probability $[1-F_1(g(\tau_i-\tau_j))]/2$ at positive gain $g$. [Paired zeros and the explicit formula](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm)

`ARGUED` Cosine pairing makes the response even. Its first derivative jump on the positive delay axis occurs at $\log 2$. Thus whenever $I_i\ne I_j$, the first corner at positive gain $g_{ij}$ gives
$$
d_{ij}=|I_i-I_j|=\frac{12\log 2}{7g_{ij}} .
$$
Equal integrals give a permanently dark port. Given a known distinct pair $a,b$, choose coordinates $y_a=0,\ y_b=d_{ab}$. Comparing each remaining cell with both references gives $y_j=(d_{aj}^2+d_{ab}^2-d_{bj}^2)/(2d_{ab})$. This uses $2k-3$ pairs of curves for $k\ge2$. The labeled positions are determined up to a common translation and a possible reflection. If $J$ is measured independently, center the coordinates at $J/k$. The resulting two candidates are $I_j$ and $2J/k-I_j$, subject to any known lapse bounds. The independently measured sign of one separated clock difference fixes the orientation. If all readings coincide, $J$ determines every integral as $J/k$.

A gain window $0<g<G$ contains this first corner only for $d_{ij}>12\log 2/(7G)$. This threshold applies to detecting the first corner in the window. The exact near-zero shape still carries information about the delay. A finite zero table gives an analytic finite cosine sum. The corner localization uses the full spectrum and exact curves, establishing identifiability for the specified observation protocol.

<a id="schedule-rh-biased-window-signed-clock"></a>

**The [first prime corner](#schedule-rh-first-prime-regional-clock-distances) measures an absolute delay. Can one phase scan also recover the sign of a clock difference?** `MODEL` Let the signed clock difference $D$ satisfy the known bound $|D|\le A$. Impose a calibrated reference delay so that the paired-zero probe sees $B+D$, with $B>A$. The instrument scans only the open window $g_0<g<G$, where $0<g_0<G$. Require that the first positive prime corner of the full response lie inside the window for every allowed $D$.

`ARGUED` Set $\lambda=\log 2$. The first corner lies at $g_*=\lambda/(B+D)$. The entire prior range satisfies the window requirement exactly when
$$
A+\frac{\lambda}{G}<B<\frac{\lambda}{g_0}-A .
$$
Such a bias exists precisely for $2A<\lambda(1/g_0-1/G)$. Taking $B=(\lambda/G+\lambda/g_0)/2$ leaves equal margins on the two sides in delay coordinates. Under this prior the first corner observed in the window is the global first corner, and one scan gives $D=\lambda/g_*-B$. If the estimate $\widehat g$ and true value $g_*$ both lie inside the window and differ by at most $\delta$, then $|\widehat D-D|\le\lambda\delta/g_0^2$. This window condition concerns decoding from the first corner. The delay bias requires calibration independently of the two original clock readings.

## D.5.20.8 Half-tick gate couplings and observations at the midpoint {#schedule-half-tick-gate-couplings}

<a id="schedule-native-fractional-clock-gate-law"></a>

**Can one uniform update of the sixty-four gates be divided into two half ticks with exactly the same endpoint readings?** `MODEL` Use the twelve [projective rotor programs](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-hexagram-coherent-path-sum), writing the input as $x\in A_4$ with Klein four subgroup $H$. This experiment samples the address classically. The eight trigram rotors uniformly fill the two nonidentity cosets of $A_4/H$. For tick length $t>0$, assign total probability $s_t=(1+2\cdot4^{-t})/3$ uniformly among the thirty-two addresses with matching left and right cosets, and distribute the rest uniformly among the other thirty-two.

`ARGUED` At any input the output $l x r^{-1}$ is uniform within a given endpoint coset. Fix the left and right cosets and one right rotor. Varying the left rotor over its four labels sweeps out that endpoint coset. The quotient increments have probabilities $s_t,(1-s_t)/2,(1-s_t)/2$. Thus the three quotient Fourier multipliers of the transition matrix $K_t$ are $1,4^{-t},4^{-t}$, and all within-coset zero-sum components are erased. For positive tick lengths this gives $K_tK_u=K_{t+u}$ exactly. At a full tick $s_1=1/2$ recovers the uniform gate, while two half ticks with $s_{1/2}=2/3$ give exactly its endpoint transition matrix.

On the three observable cosets the transitions tend to the identity as $t\downarrow0$. Their continuous-time generator has off-diagonal entries $(\log4)/3$ and diagonal entries $-2(\log4)/3$. On the twelve labels any positive subdivision immediately averages within the starting coset in the zero-time limit. The right limit is the coset-averaging projection. A continuous homogeneous finite-state Markov semigroup starting from the twelve-dimensional identity gives an invertible matrix exponential at every finite time, whereas the full-tick matrix has rank three. The half tick here is specified by its address probabilities. Relating it to a spatial right turn requires a turn protocol.

<a id="schedule-half-tick-native-address-information"></a>

**In the [native half-tick refinement](#schedule-native-fractional-clock-gate-law), how much dependence between the left and right trigram draws is required if both stay uniformly distributed?** `MODEL` Let each address $L,R$ be marginally uniform on its eight trigrams. Its label in the two nonidentity cosets is then a fair bit. To realize the tick-$t$ endpoint transition, the probability that the two bits agree must be $s_t=(1+2\cdot4^{-t})/3$.

`ARGUED` The two fair marginals force the matching cells of the joint table to have probabilities $s_t/2$ each and the nonmatching cells $(1-s_t)/2$ each. Data processing bounds the full address mutual information below by
$$
I(L;R)\ \ge\ \log 2-h(s_t),\qquad h(s)=-s\log s-(1-s)\log(1-s).
$$
Choosing the four internal labels independently and uniformly given the two coset bits attains this bound and realizes the full transition. At a full tick the draws can be independent. At a half tick the minimum is $(5/3)\log2-\log3$, approximately $0.0566$ nats.

Divide a full tick into $n$ equal steps with independent fresh address pairs. The minimum mutual information between the complete left and right address sequences is $n[\log2-h(s_{1/n})]$. The minimum per step tends to $\log2$, while the number of nonmatching coset draws in a full tick is binomial with parameters $n$ and $2(1-4^{-1/n})/3$. It converges to a Poisson law of mean $(2/3)\log4$. These counts measure the dependence needed to choose gates and the number of actual moves between the three cosets, respectively.

<a id="schedule-coherent-half-gates-memory-cut"></a>

**When the [two half ticks](#schedule-native-fractional-clock-gate-law) are implemented coherently, can a record made at their midpoint change the endpoint reading?** `MODEL` At each step prepare the address control with amplitudes $\sqrt{p_{lr}}$, apply the controlled rotor gate, and project the control back onto the same preparation. On success, the unnormalized program operator is $K_t=\sum p_{lr}U_{lr}$. Thus the operator for success at both half ticks is $K_{1/2}^2=K_1$, exactly the operator for success at one full tick. The retention probability and unnormalized final state agree for every input, including one entangled with an external reference.

`ARGUED` Start at the identity program and let $|j\rangle$ denote the normalized uniform state in each coset. After the first successful half tick the unnormalized vector is $(2/3,1/6,1/6)/2$, with squared norm $1/8$. On this three-dimensional span the second half tick has diagonal entries $2/3$ and off-diagonal entries $1/6$, giving each column squared norm $1/2$. If the intermediate coset $j$ is copied to orthogonal memory states and that record is ignored, the three branch probabilities add. Both projections succeed with probability $(1/8)(1/2)=1/16$. Without the record the probability is $3/32$.

More generally associate $|j\rangle$ with a unit memory state $|m_j\rangle$ and give all distinct memory states the same real overlap $\lambda$. The diagonal contribution is still $1/16$, and every interference term is multiplied by $\lambda$. The probability of success at both steps becomes $(2+\lambda)/32$. The three-state Gram matrix has eigenvalues $1+2\lambda,1-\lambda,1-\lambda$, so the full range $-1/2\le\lambda\le1$ is achievable. How the intermediate record distinguishes paths thus selects a final count that tests equivalence between one tick and two half ticks.

<a id="schedule-coherent-half-gate-clock-input-sign"></a>

**Does distinguishing the intermediate cosets of the [two coherent half ticks](#schedule-coherent-half-gates-memory-cut) always lower the final success count?** `MODEL` Put $A=K_{1/2}$. Split the program space into the uniform state on all twelve labels, the two-dimensional zero-sum space among uniform coset states, and the nine within-coset zero-sum directions. Write $\Pi_0,\Pi_1,\Pi_2$ for their orthogonal projections. The eigenvalues of $A$ on them are $1,1/2,0$, respectively. Count trials on which both control projections succeed.

`ARGUED` Without an intermediate record the success effect is $A^4$. With an orthogonal coset record, let $P_j$ project onto coset $j$. The effect is $A(\sum_j P_j A^2 P_j)A=A^2/2$, since the diagonal expectation of $A^2$ in each normalized uniform coset state is $1/2$. The difference in probabilities, unrecorded minus recorded, therefore has effect
$$
A^4-\tfrac12 A^2=\tfrac12\Pi_0-\tfrac1{16}\Pi_1.
$$
Preparing the uniform twelve-label state lowers success from $1$ to $1/2$ upon recording. Preparing any normalized zero-sum superposition of the uniform coset states raises it from $1/16$ to $1/8$. All mixed preparations give a difference in $[-1/16,1/2]$, with both endpoints attainable. Including a reference system leaves this interval valid. With a common real overlap $\lambda$ between distinct memory states, the difference is multiplied by $1-\lambda$. The bound concerns the response of this particular final count to the intermediate record.

## D.5.20.9 Frequent observations with shared and independent zero clocks {#schedule-frequent-clock-observations}

<a id="schedule-frequent-marked-native-clock-paths"></a>

**If one [coherent tick](#schedule-coherent-half-gates-memory-cut) is subdivided ever more finely and the coset is recorded after every part, how often do the retained paths move?** `MODEL` Start in the normalized uniform state of one coset. Divide a full tick into $n$ equal coherent segments. At each step project the address control back onto its preparation and copy the resulting coset into a fresh orthogonal memory. Retain trials on which all control projections succeed. On the three cosets the amplitude matrix of each segment has diagonal $s=(1+2a)/3$ and off-diagonal $u=(1-a)/3$, where $a=4^{-1/n}$.

`ARGUED` From every coset the next step succeeds with probability $d=s^2+2u^2=(1+2a^2)/3$. The probability for a recorded path multiplies the squared matrix elements along its steps. The full-tick retention probability is
$$
d^n=\left(\frac{1+2\cdot16^{-1/n}}{3}\right)^n\longrightarrow 16^{-2/3}.
$$
Within the retained sample the probability of changing coset at each step is $p_n=2u^2/d$ regardless of the previous records. The number of changes therefore has distribution $\mathrm{Binomial}(n,p_n)$. Write $\ell=\log4$. Expanding $u=\ell/(3n)+O(n^{-2})$ gives
$$
\Pr(\text{at least one change}\mid\text{all retained})
=1-(1-p_n)^n\sim\frac{2\ell^2}{9n}.
$$
Frequent orthogonal records thus leave a retained path in its starting coset with probability tending to one, while the full sample retains only the fraction above. The two observed ratios test the recorded trajectory and the control projections with their respective denominators.

<a id="schedule-native-clock-continuous-monitor-strength"></a>

**If every [recording step](#schedule-frequent-marked-native-clock-paths) leaves only a weak mark, how does record strength enter the total count?** `MODEL` Work on the span of the three uniform coset states. Let $P$ project onto their completely uniform superposition and put $\ell=\log4$. A coherent gate of duration $h$ has success operator $K_h=\exp[-h\ell(I-P)]$. At each step prepare fresh unit memory states with a common overlap $e^{-\kappa h}$ between distinct cosets, where $\kappa\ge0$. Ignoring the memory applies $e^{-\kappa h}\mathrm{Id}+(1-e^{-\kappa h})\mathcal D$, with $\mathcal D$ keeping the diagonal in the coset basis.

`ARGUED` At fixed total duration, expanding each finite-dimensional step to first order gives the limiting equation for the unnormalized successful state $X$,
$$
X'=-\ell\{I-P,X\}+\kappa(\mathcal D X-X).
$$
Here $\{A,X\}=AX+XA$. Let $T=\operatorname{tr}X$ be the retention probability and $b=\operatorname{tr}(PX)$ the unnormalized weight in the uniform state. Each coset has squared overlap $1/3$ with that state. Thus $T'=-2\ell(T-b)$ and $b'=\kappa(T/3-b)$. Starting with one uniform coset state yields
$$
T''+(2\ell+\kappa)T'+\tfrac43\ell\kappa T=0,\qquad T(0)=1,\quad T'(0)=-4\ell/3 .
$$
At $\kappa=0$ this gives $T(t)=(1+2e^{-2\ell t})/3$. As $\kappa\to\infty$ one characteristic root tends to $-4\ell/3$ and the other to minus infinity. The initial conditions make the coefficient of the fast term tend to zero, so $T(t)\to e^{-4\ell t/3}$ at fixed $t$. At $t=1$ this recovers the retention probability for fully distinguishing marks after every step.

<a id="schedule-zero-clock-scale-for-weak-marks"></a>

**How should a paired-zero clock triggering [weak observations](#schedule-native-clock-continuous-monitor-strength) be calibrated as the tick is subdivided?** `MODEL` At each segment independently draw a signed zero ordinate $\gamma$ from the full paired spectrum with fixed-width Poisson weights, using the book's [frozen classical RH input](https://github.com/the-omega-institute/trureturing/blob/a19094368d5f93838c5f275a589d5846b7818580/D5/S3/Zeros/GRH.lean#L18), or from a normalized finite paired table. Trigger an orthogonal coset record with probability $\sin^2(g\gamma/2)$ and ignore the record. The trigger is independent of the program. The mean operation on the program is $(1-p)\mathrm{Id}+p\mathcal D$, where $p=[1-F(g)]/2$ and $F(g)=\mathbb E\cos(g\gamma)$.

`ARGUED` Divide the tick into $n$ pieces. When $np_n\to\kappa<\infty$, the successful gate and marking operation have the first-order expansion yielding continuous monitoring at rate $\kappa$. The full spectrum has $1-F(g)\sim c|g|\log(1/|g|)$ with $c>0$. For a fixed finite table, $1-F(g)=Vg^2/2+O(g^4)$ with $V=\mathbb E\gamma^2>0$. [Full-spectrum cusp and finite-table error fractions](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-hexagram-rejected-fraction-small-gain)

Fix $b>0$. At $g_n=b/(n\log n)$ the full spectrum gives $np_n\to cb/2$ and the finite table gives $np_n\to0$. At $g_n=b/\sqrt n$ the finite table instead gives $np_n\to Vb^2/4$, while the full spectrum gives a diverging mean number of triggers $np_n$. These are counts of independently prepared trigger signals. Counting records within the successful gate subensemble additionally involves its retention probability.

<a id="schedule-shared-zero-clock-clustered-cuts"></a>

**If one zero ordinate is shared across a whole tick, do records occur on the same fraction of runs?** `MODEL` Use the [full-spectrum segment gain](#schedule-zero-clock-scale-for-weak-marks) $g_n=b/(n\log n)$. Draw $\gamma$ once for the run. Conditional on it, the triggers are independent, each with probability $\sin^2(g_n\gamma/2)$. Prepare all $n$ trigger signals in advance and let $N_n$ count them, including runs later rejected by a control projection. As with fresh zero draws, $\mathbb E N_n=n[1-F(g_n)]/2\to cb/2$.

`ARGUED` Let $S_n$ be the sum of $2n$ independent fair steps of size $\pm1/2$. Since $\mathbb E e^{ixS_n}=\cos^{2n}(x/2)$,
$$
\Pr(N_n>0)=\mathbb E[1-F(g_n S_n)]\sim\frac{cb}{2\sqrt{\pi n}},\qquad
\mathbb E[N_n\mid N_n>0]\sim\sqrt{\pi n}.
$$
Every nonzero argument satisfies $0<g_n|S_n|\le b/\log n$, so the cusp $1-F(x)\sim c|x|\log(1/|x|)$ applies uniformly. The central limit theorem and bounded second moments give $\mathbb E|S_n|/\sqrt n\to1/\sqrt\pi$. Split the logarithm as $\log[1/(g_n\sqrt n)]+\log(\sqrt n/|S_n|)$. The second term, multiplied by $|S_n|/\sqrt n$, has bounded absolute expectation. The first is asymptotic to $(\log n)/2$. This proves the probability asymptotic, and division of the mean count gives the conditional mean.

With independent fresh zero draws at every segment, $N_n$ instead converges to a Poisson law of mean $cb/2$. A shared ordinate concentrates the same limiting mean count into increasingly rare runs with increasingly dense marks. A final score between zero and one can change from the completely unmarked experiment only on the event $N_n>0$, so the absolute difference in its unconditional mean is bounded by that vanishing probability.

## D.5.20.10 Matched octant clocks, projected phase and curvature {#schedule-octant-clock-and-transport}

<a id="schedule-orthogonal-octant-clock-matching"></a>

**When can one orthogonal great-circle step and a detour of two orthogonal steps on $S^3$ finish with matching clocks?** `MODEL` Take the ultrastatic metric $ds^2=-dt^2+R^2d\Omega_3^2$ with unit light speed. In unit rotor coordinates put $p=1$, $q=i$ and $m=j$. Compare $p\to q$ with $p\to m\to q$ along minor great-circle arcs. Each leg joins orthogonal endpoints and has length $L=\pi R/2$. The two detour tangents at $m$ are also perpendicular. The common endpoints here are orthogonal to one another. The clocks leave the same event and arrive at $q$ at coordinate time $T$. Allow waiting and ideal speed changes, with forward travel along the guides and speed cap $0<w\le1$.

`ARGUED` Set $f(v)=v/(1+\sqrt{1-v^2})$, with $f(0)=0$. For a route of length $\ell$ and $T\ge\ell/w$, concavity gives the largest proper time $T\sqrt{1-(\ell/T)^2}$, attained at constant speed. The clock loss is $\int f(v)\,ds$, so the smallest proper time is $T-\ell f(w)$, attained at the cap with a wait for the remaining time. Varying the cruising speed continuously from the mean speed to the cap and filling the remaining time with a wait realizes every intermediate reading. Thus, provided the detour is feasible, $T\ge2L/w$, the clocks can match exactly when
$$
2 f(2L/T)\le f(w).
$$
The greatest possible direct-route loss must cover the least detour loss. With lightlike segments allowed and $w=1$, the threshold is $T\ge5L/2$. At equality the direct route requires a lightlike segment with zero proper time.

For a strictly timelike example take $T=10L/3$ and $w=12/13$. The detour cruises at $3/5$, while the direct route waits $9L/4$ and then travels at $12/13$. Both clocks read $8L/3$. Separately parallel transport a spatial unit vector for the round metric. Starting along $i$, it finishes along $-1$ on the direct leg and along $-j$ after traveling via $j$. These final pointers have Euclidean separation $\sqrt2$. A pointer starting along $k$ stays along $k$ on both paths. Thus a choice of measured direction decides whether the routes are distinguishable even with the same endpoint events and proper time.

<a id="schedule-orthogonal-projected-maurer-cartan-phase"></a>

**On the [clock-matched orthogonal arcs](#schedule-orthogonal-octant-clock-matching), can one transport agree perfectly while a phase readout distinguishes the azimuth?** `MODEL` Fix a left-invariant frame on $S^3=SU(2)$ and put $\omega=x^{-1}dx$. Transport a matrix pointer by $dU=-\omega U$. A separately calibrated scalar phase probe integrates the real one-form $\alpha_a=\langle a,\omega\rangle$ along a chosen frame direction $a$. Every route from $p=1$ to $q=i$ gives the same first transport $q^{-1}p=-i$, by direct differentiation of $x^{-1}p$.

`ARGUED` On a great circle $x=x_0\exp(un)$ one has $\omega=n\,du$. The direct leg has generator $i$, while the two legs via $m=j\cos\phi+k\sin\phi$ have generators $m$ and $-mi$. Each leg has parameter length $\pi/2$. Going forward along the detour and back along the direct leg gives the vector of component integrals
$$
V=\oint\omega=\frac{\pi}{2}\bigl[-i+(\cos\phi-\sin\phi)j+(\sin\phi+\cos\phi)k\bigr].
$$
The $i$ component is always $-\pi/2$. Read the scalar phases $e^{i\lambda V_j}$ and $e^{i\lambda V_k}$ in the $j,k$ directions. For $0<\lambda<\sqrt2$ both can be unwrapped using the principal arguments. The midpoint follows from $\cos\phi=(V_j+V_k)/\pi$ and $\sin\phi=(V_k-V_j)/\pi$.

The full connection satisfies $d\omega+\omega\wedge\omega=0$. For left-invariant vector fields $X,Y$ its scalar component has $d\alpha_a(X,Y)=-\langle a,[X,Y]\rangle$, using the bracket in the chosen frame. Selecting this frame and measuring the scalar connection is an independently specified operation. Its predicted phase and the final matrix transport are separately testable.

<a id="schedule-octant-spin-connection-strength"></a>

**On the same [orthogonal arcs](#schedule-orthogonal-projected-maurer-cartan-phase), how does a closed pointer reading change with the connection it follows?** `MODEL` Put $\omega=x^{-1}dx$ in a fixed left-invariant frame and take spin connection $A_t=t\omega$ for a calibrated real parameter $t$. Its curvature is $t(t-1)\omega\wedge\omega$. In the adjoint representation on tangent vectors, left-invariant fields obey $\nabla_XY=t[X,Y]$. Thus $t=1/2$ gives the Levi–Civita connection of the bi-invariant round metric.

`ARGUED` Compare $1\to i$ with $1\to j\to i$, calibrating the latter by the inverse direct transport. The three forward leg generators are $i,j,k$, each with arc parameter length $\pi/2$. Write $c=\cos(\pi t/2)$ and $s=\sin(\pi t/2)$. The spin loop and its half-trace are
$$
W_t=(c+si)(c-sk)(c-sj),\qquad \tfrac12\operatorname{tr}W_t=c^3+s^3.
$$
Rotating the intermediate direction about the $i$ axis conjugates the loop and preserves this trace. On $0\le t\le1$ the values at $t$ and $1-t$ agree. The unique minimum $1/\sqrt2$ occurs at $t=1/2$, giving a $\pi/2$ turn of the vector pointer.

A vector return requires $|c^3+s^3|=1$. Since $|c|^3+|s|^3\le1$ with equality only for $cs=0$, this occurs exactly at integer $t$. The spin loop is $W_t=+1$ for $t\equiv0,1\pmod4$ and $W_t=-1$ for $t\equiv2,3\pmod4$. At $t=4$, for example, the spin loop returns to $+1$ for every rotated octant, yet the curvature is nonzero. The shapes of the loops available to the measurement matter when inferring the geometry.

## D.5.20.11 Fixed and entangled probes of discrete detour directions {#schedule-octant-waypoint-probes}

<a id="schedule-orthogonal-four-native-detour-azimuths"></a>

**When all [two-step orthogonal detours](#schedule-orthogonal-octant-clock-matching) have matched clocks, can endpoint pointers tell how many intermediate directions were available?** `MODEL` Fix $p=1,q=i$ and take $m(\phi)=j\cos\phi+k\sin\phi$ on their common orthogonal circle. Among the twenty-four signed Hurwitz labels this circle contains exactly $\pm j,\pm k$. Compare a uniform choice of these four midpoints with a uniform choice on the circle. Choose the midpoint once per run and transport several spin pointers along that same detour, each initially polarized along $i$. Calibrate the endpoint by the inverse direct transport. The resulting Bloch vector is $-m(\phi)$, an equatorial pure state of azimuth $\phi+\pi$ in a basis with polar axis $i$.

`ARGUED` For $h$ such pointers the density matrix element indexed by bit strings $a,b$ contains a phase $e^{i(|a|-|b|)(\phi+\pi)}$, where $|a|$ counts the ones. Both preparations have vanishing Fourier harmonics of orders one through three. Every joint endpoint measurement therefore has identical outcome laws for $h\le3$. For $h=4$ the difference of the averaged states is
$$
\rho_{\rm native}-\rho_{\rm circle}
=\frac{|0000\rangle\langle1111|+|1111\rangle\langle0000|}{16}.
$$
Their trace distance is $1/16$. The optimal success probability for a single equal-prior decision is $17/32$, attained by resolving the symmetric and antisymmetric superpositions of these two strings. If the directions are redrawn independently for the pointers, both preparations yield tensor powers of the same one-pointer average at any copy count. The four-pointer threshold refers to the shared direction and fixed initial polarization specified here.

<a id="schedule-orthogonal-two-entangled-detour-probes"></a>

**How strongly can a joint spin preparation distinguish the four native detours from the continuous circle, given the same intermediate direction on both probes?** `MODEL` Keep the inverse direct transport for calibration as in the [fixed-polarization experiment](#schedule-orthogonal-four-native-detour-azimuths). Relative transport makes a quarter turn of the Bloch sphere about an equatorial axis. Its azimuth $\theta$ differs by a fixed quarter turn from that of the midpoint. Choose the basis so $e^{4i\theta}=1$ at the four native axes. A spin lift is
$$
U_\theta=\frac{I-i(e^{-i\theta}|0\rangle\langle1|+e^{i\theta}|1\rangle\langle0|)}{\sqrt2}.
$$
Both probes undergo this transport in parallel with the same unknown midpoint. An external reference is allowed. An overall sign on the lift leaves each unitary conjugation unchanged.

`ARGUED` A single use on any input has conjugation harmonics of order at most two, so the two averages agree. With two uses only the positive and negative fourth harmonics contribute to their difference. Write $A=|00\rangle\langle11|$. Native minus circular averaging gives the channel difference $\Delta(X)=(AXA+A^\dagger X A^\dagger)/4$, with identities on the reference if present. In input blocks labeled by the two spins, the trace norm of the output difference is $\|X_{11,00}\|_1/2$. Input positivity bounds $\|X_{11,00}\|_1\le\sqrt{p_{11}p_{00}}\le1/2$, where $p_{aa}=\operatorname{tr}X_{aa,aa}$. Thus the greatest trace distance is $1/8$, giving optimal equal-prior success $9/16$. The probe input $(|00\rangle+|11\rangle)/\sqrt2$ attains it. This threshold concerns two parallel transports with a freely chosen input and a joint endpoint measurement.

<a id="schedule-orthogonal-repeated-turn-query-limit"></a>

**With controls between repeated transports of one pointer, how soon can discrete detour azimuths be distinguished?** `MODEL` Use the [spin operator of the orthogonal detours](#schedule-orthogonal-two-entangled-detour-probes) with the same $\theta$ throughout a run. Compare a reference-aligned uniform grid of $2r$ azimuths with a uniform circle, for $r\ge1$. The four native directions have $r=2$. Each use applies the ordinary forward transport. Ancillas, intermediate measurements and controls conditioned on recorded outcomes are allowed, with no independent access to the unknown angle.

`ARGUED` Preserve intermediate measurements coherently in auxiliary registers until the end. After $k$ uses the amplitude has Fourier degree at most $k$ in the azimuth, and the output density matrix has degree at most $2k$. For $k<r$ the two averages agree on every accessible harmonic. At $k=r$ only orders $\pm2r$ distinguish the laws. They pair the two extreme amplitude histories that select the raising term at every use or the lowering term at every use. Factor their common amplitude $(-i)^r2^{-r/2}$ out of the resulting vectors and call the remaining vectors $u_+,u_-$. Their squared norms are bounded by the opposite initial polarization probabilities at the first use, since later operations are contractions. The difference of the averaged outputs is $2^{-r}(|u_+\rangle\langle u_-|+|u_-\rangle\langle u_+|)$, giving trace distance at most $2^{-r-1}$.

Start with $|+\rangle=(|0\rangle+|1\rangle)/\sqrt2$ and flip the bit between successive uses. The extreme histories each have norm $1/\sqrt2$ after factoring and end in orthogonal states. This attains the bound, giving optimal equal-prior success $1/2+2^{-r-2}$. With the four Hurwitz midpoints, two transports and one intervening flip attain $9/16$, matching the parallel two-pointer experiment.

## D.5.20.12 Rational waypoints, flatness tests and an unknown reference direction {#schedule-rational-octant-control}

<a id="schedule-all-hurwitz-holonomy-alias-classes"></a>

**Can all native spin loops certify continuum flatness for the [same connection family](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-octant-spin-connection-strength)?** `MODEL` Use the group $G$ of twenty-four signed Hurwitz rotors. Each step follows a minor great-circle arc from $x$ to any $y\ne-x$. With $h=x^{-1}y$ the edge transport is $h^{-t}$, taking the power along that arc. Use a calibrated reference distinguishing the spin returns $+1$ and $-1$.

`ARGUED` Every native loop returns to $+1$ exactly when
$$
t\equiv0\quad\text{or}\quad t\equiv1\pmod{12}.
$$
The octant loop first forces integer $t$ congruent to zero or one modulo four. Invert the transports and multiply them in path order, giving ordinary integer powers $h^t$ of the successive increments. If every loop is trivial, products along paths from the identity define a homomorphism. Left translation preserves the increments, so concatenation of translated paths gives the group law. For the excluded single increment $-1$, a path using $i^2$ gives the image $(-1)^t$ as well.

For $t\equiv0\pmod4$ the quaternion subgroup $Q_8$ maps to the identity. Then $h$ and $uhu^{-1}$ have the same image for each $u\in Q_8$, while $(uhu^{-1})^t=uh^tu^{-1}$. Thus $h^t$ commutes with $Q_8$ and lies in $\{\pm1\}$. Taking the order-six element $h=(1+i+j+k)/2$ gives $3\mid t$. For $t\equiv1\pmod4$ the homomorphism fixes $Q_8$. Now $h^t$ and $h$ induce the same conjugation on $Q_8$, so $h^{t-1}\in\{\pm1\}$ and $3\mid(t-1)$. Conversely every element order in $G$ divides twelve. The two displayed classes reproduce the transports at $t=0$ or $t=1$ on every native edge. Thus at $t=12$ all native spin loops close trivially even though the continuum connection has nonzero curvature.

<a id="schedule-shared-unknown-reference-two-detours"></a>

**If the four native azimuths are misaligned with the laboratory, can [repeated spin transport](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-orthogonal-repeated-turn-query-limit) still reveal the grid?** `MODEL` In each run the entire grid has a uniform offset $\theta_0$. Two routes independently select one of the four points but share this offset. The alternative assigns independent uniform continuous azimuths to the two routes. Repeated uses of one route apply its fixed transport. The sequence of routes to be queried is specified in advance. Either individual route has a uniform circular marginal under both preparations.

`ARGUED` For a harmonic $e^{i(k\theta_1+l\theta_2)}$, grid averaging requires each of $k,l$ to be a multiple of four, while averaging the common offset requires $k+l=0$. The first distinguishing modes are $(4,-4)$ and $(-4,4)$. With initially aligned pointers polarized along $i$, at least four copies on each route are needed. At exactly four each, the difference of the joint states is $(|1111,0000\rangle\langle0000,1111|+\text{its Hermitian conjugate})/256$, with trace distance $1/256$.

With freely chosen inputs and intermediate controls, each forward use adds at most two to the density-matrix degree for that route. At least two uses per route are necessary. With exactly two each, the distinguishing harmonic comes only from pairing the two amplitude histories that raise on every use of one route and lower on every use of the other. The common coefficient on the cross terms is $1/16$. The two vectors remaining after extracting the amplitude factors have norm product at most $1/2$, bounded by the polarization probabilities at the first use. The final trace distance is therefore at most $1/32$. Start one spin in $|+\rangle$ and use the first route twice, then the second twice. Flip the spin between the two uses within each route and carry it straight across the change of route. The extreme histories have equal norm and orthogonal outputs, attaining optimal equal-prior success $33/64$. The two routes supply a common angular frame without having to calibrate its origin.

<a id="schedule-two-rational-triangles-exact-flatness"></a>

**Can one extra rational waypoint remove the [flatness aliases of the native loops](#schedule-all-hurwitz-holonomy-alias-classes)?** `MODEL` Keep the specified family $A_t=t\omega$. First compare the spin transport along $1\to j\to i$ with the direct arc $1\to i$. Add the rational midpoint $m=(3+4j)/5=\exp(j\alpha)$ outside the native catalog, and compare $1\to m\to i$ to the same reference. Here $\cos\alpha=3/5$ and $\alpha/\pi$ is irrational. Otherwise $e^{i\alpha}$ would be a root of unity and its sum with its inverse, $2\cos\alpha=6/5$, would be a rational algebraic integer.

`ARGUED` An exact $+1$ on the first loop forces integer $t$ congruent to zero or one modulo four. The last leg of the second detour has length $\pi/2$ and generator $m^{-1}i=i\cos\alpha+k\sin\alpha$. For $t\equiv0\pmod4$ both the direct and last-leg transports are the identity, giving loop $\exp(-jt\alpha)$. For $t\equiv1\pmod4$ the inverse direct transport times the last-leg transport equals $m$, giving $\exp[-j(t-1)\alpha]$. Irrationality of $\alpha/\pi$ makes simultaneous exact $+1$ returns equivalent to $t=0$ or $t=1$. These are precisely the zero-curvature members of this family.

Finite precision gives a different inference. For convergent denominators $q$ of $6\alpha/\pi$ take $t=12q$. Every native path reading agrees with $t=0$, and the quaternion distance from the second loop to the identity can be at most $2\pi/q$, since $12q\alpha$ lies within $2\pi/q$ of a multiple of $2\pi$. The curvature coefficient $t(t-1)$ grows without bound along these denominators. The two rational triangles give exact identification. Turning instrumental tolerance into a curvature bound requires control of the parameter range or further measurements.

<a id="schedule-rational-waypoint-random-spin-test"></a>

**If the observer draws a [test waypoint](#schedule-two-rational-triangles-exact-flatness) at random, can finite precision detect every native-flat alias uniformly?** `MODEL` Assume all native spin returns are exactly trivial, so $t=12k$ or $t=1+12k$ with integer $k$. Relative to the direct route, the detour via $m=\exp(j\alpha)$ has loop $\exp(-12kj\alpha)$ in either class. Coherent comparison against its calibrated reference gives dark-port probability $p(\alpha)=[1-\cos(12k\alpha)]/2$.

`ARGUED` Uniform continuous sampling on $(0,\pi/6)$ gives a permanently dark port for $k=0$ and mean dark probability $1/2$ for every nonzero $k$, since the integral covers an integer number of cosine periods. For any fixed countably supported law, including one supported on rational-coordinate waypoints, arbitrarily large $k$ make the mean dark probability arbitrarily small. Retain finitely many waypoints with omitted mass less than $\delta$. Simultaneous approximation on their finite-dimensional torus makes all retained phases $12k\alpha$ approach multiples of $2\pi$ for arbitrarily large $k$. If they have an exact common period, its multiples suffice. The omitted points add at most $\delta$ to the mean.

With a known bound $|k|\le K$ for an integer $K\ge1$, finite rational calibration is possible. Take $M=K+1$ target angles $\alpha_r=(r+1/2)\pi/(6M)$ for $0\le r<M$, with equal weights. Summing roots of unity gives mean dark probability $1/2$ for every $1\le|k|\le K$. Replace each target by a rational-coordinate waypoint on the same arc within angular error $\varepsilon$. The mean probability changes by at most $6K\varepsilon$. Thus $\varepsilon\le1/(24K)$ guarantees dark probability at least $1/4$ for all these nonzero parameters.

<a id="schedule-logarithmic-rational-waypoint-bank"></a>

**With $1\le|k|\le K$ known in the [random waypoint test](#schedule-rational-waypoint-random-spin-test), how many fixed waypoints guarantee a mean dark probability of at least $1/4$?** `MODEL` Choose fixed angles $\alpha_l$ and nonnegative normalized weights. The readings are $p_k(\alpha_l)=[1-\cos(12k\alpha_l)]/2$ for an integer bound $K\ge1$.

`ARGUED` For $m$ waypoints divide each phase circle into six equal half-open intervals. The $K+1$ vectors $(12j\alpha_l\bmod 2\pi)_l$, $j=0,\ldots,K$, then occupy $6^m$ boxes. If $K+1>6^m$, two share a box. Their index difference gives some $1\le k\le K$ for which every phase has distance less than $\pi/3$ from zero. Every port probability for this $k$ is below $1/4$. Thus at least $\log_6(K+1)$ settings are needed.

Conversely take $m=\lceil32\log(2K)\rceil$ independent uniform angles in $(0,\pi/6)$ with equal weights. For each positive $k\le K$ the mean is $1/2$. Hoeffding's inequality bounds the probability of an empirical mean below $3/8$ by $e^{-m/32}$. The union bound for all $K$ positive indices gives failure probability at most $1/2$. Choose a successful sample and approximate each angle by a rational circle point within $1/(48K)$, changing the mean readings by at most $1/8$. The optimal order of the number of fixed rational settings is therefore $\log(K+1)$. Each certificate for rational circle points can be checked from the real parts of rational complex powers.

<a id="schedule-three-rational-waypoints-thirty-six"></a>

**Can the [minimum number of fixed waypoints](#schedule-logarithmic-rational-waypoint-bank) be determined exactly for $1\le |k|\le36$?** `ARGUED` Use the arguments of the three equally weighted rational circle points
$$
z_1=(35+12i)/37,\qquad z_2=(40+9i)/41,\qquad z_3=(285+68i)/293 .
$$
The mean dark-port probability is $p_k=(3-\sum_l\operatorname{Re}z_l^{12k})/6$. The certificate can be reproduced entirely in rational arithmetic. For each $z_l$ initialize $C_0=1$, $C_1=\operatorname{Re}z_l^{12}$ and iterate $C_{j+1}=2C_1C_j-C_{j-1}$ through index $36$. Combine the three entries at each index to obtain $p_j$. The unique minimum among positive indices occurs at $j=16$ and satisfies $255/1000<p_{16}<256/1000$, putting every tested index above $1/4$. For two waypoints, $37>6^2$ guarantees some positive index at which both readings fall below $1/4$. Thus this weighted-port experiment requires exactly three settings.

## D.5.20.13 Prime throats, octant gate words and Klein unfolding {#schedule-prime-throat-octant-words}

<a id="schedule-prime-throat-signed-octant-word"></a>

**If the same generators are each used once, which observation can reveal their order?** `MODEL` Take the norm-five prime rotor $1+2i$ from the information-generability lab. Here it acts by left multiplication $A(q)=(1+2i)q$ on a quaternion register. The source lab acts on spatial directions by rotor conjugation. Use the signs from three orthogonal cuts to label the spatial octant and also record the four normalized coordinate squares. Choose the output representative with $w>0$ to fix its overall sign. [§30.6](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s06-information-generability-and-missing-arc-gaps.md) · [lab source](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/arc-completeness-missing-gap-sandbox/main.js) · [§30.7](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md) · [lab source](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/octant-taiji-sphere-nesting-sandbox/main.js)

Use the throat operation $J(q)=\bar q i$, namely $J(w,x,y,z)=(x,w,-z,y)$. Starting at $q=(0,1,1,1)$, integer arithmetic gives
$$
A(Jq)=(1,2,-3,-1),\qquad J(Aq)=(1,-2,-3,-1).
$$
`ARGUED` Both outputs have squared norm $15$ and all four squared coordinate shares agree at $(1,4,9,1)/15$. Their spatial octants are $(+,-,-)$ and $(-,-,-)$. The squared projection $(w+x)^2/(2\|q\|^2)$ onto the common waist ray $(1,1,0,0)$ gives $3/10$ and $1/30$. Adding this one rational reading reveals an order contrast of $4/15$. [§30.8](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md) · [lab source](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/taiji-klein-mobius-reflux-sandbox/main.js)

Append six identical $A$ steps to each instruction sequence. Both now use seven $A$ operations and one $J$. Inverting their known common rotation for calibration recovers the same contrast. This borrows the seven-to-one counts of the first Spectre/Mystic substitution column as a controlled word inventory. The seven outer chairs and central chair of Chair44 specify a spatial assembly. Its legality and the aperiodicity question require the respective tile matching rules. The experiment here measures how much order information survives in counts. [§30.9](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md) · [lab source](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/spectre-chair44-taiji-klein-sandbox/main.js)

<a id="schedule-klein-prime-eight-meridian-words"></a>

**Can every placement of a single throat operation among seven prime rotations be identified in the [prime-rotor order experiment](#schedule-prime-throat-signed-octant-word)?** `MODEL` Restrict the register to the meridian $z=w+ix$. Normalize the rotation to $A(z)=e^{i\theta}z$ with $\tan\theta=2$ and $0<\theta<\pi/2$. The throat is $J(z)=i\bar z$. Start at $1$, apply $h$ rotations, one throat, and the remaining $7-h$ rotations, allowing all $0\le h\le7$ as abstract gate schedules. [§30.8](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md) · [lab source](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/taiji-klein-mobius-reflux-sandbox/main.js) · [§30.9](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md) · [lab source](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/spectre-chair44-taiji-klein-sandbox/main.js)

`ARGUED` On the meridian $J^2=1$ and $JAJ=A^{-1}$, giving endpoint $z_h=i e^{i(7-2h)\theta}$. Since $\cos(2\theta)=-3/5$, the ratio $\theta/\pi$ is irrational. Otherwise the sum of a root of unity and its inverse, $2\cos(2\theta)=-6/5$, would be a rational algebraic integer. Even as projective rays the eight endpoints are distinct. Reading only the two coordinate squares pairs precisely $h$ with $7-h$, leaving four outcomes, since $\sin^2(u\theta)=\sin^2(v\theta)$ for integer exponents requires $u=\pm v$. The common waist projection is $[1-\sin(2(7-2h)\theta)]/2$, strictly different on the two members of each pair. A sign record relative to the axes or a waist reading can therefore recover the handedness lost by squared coordinates.

<a id="schedule-klein-word-growth-and-octree"></a>

**Do two unfoldings that both count eight at the first level still count the same objects at the second?** `MODEL` Take the [substitution counts of §30.9](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md), $(S_d,M_d)^\mathsf T=\left(\begin{smallmatrix}7&6\\1&1\end{smallmatrix}\right)^d(1,0)^\mathsf T$. Use them as inventories of rotations and throat operations in the [meridian experiment](#schedule-klein-prime-eight-meridian-words), allowing all orders with the same counts. Start each word on the coordinate-axis ray $[1:0:0:0]$. On the meridian, read $(w^2,x^2)/(w^2+x^2)$ and use the diagonal window $[1:1:0:0]$ for the additional reading $(w+x)^2/[2(w^2+x^2)]$. For the growth comparison, extend the branching rule of [§30.7](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md) formally to every depth. This gives $8^d$ spatial octree addresses at depth $d$. The source lab stops at its finite cutoff $L_{\max}$.

`ARGUED` Since $J^2=1$ and $JA=A^{-1}J$, each word reduces to $A^eJ^{M_d\bmod2}$ with $e$ among $-S_d,-S_d+2,\ldots,S_d$. At depth $d\ge1$ there is at least one throat. Placing one between two groups of rotations and the rest at a common end realizes every exponent. The irrational rotation angle in units of $\pi$ gives $S_d+1$ distinct projective rays. The coordinate squares determine only $|e|$, giving $\lfloor S_d/2\rfloor+1$ outcomes. For each nonzero pair of opposite exponents, $wx$ changes sign and the diagonal window distinguishes the pair. At the first level $(7,1)$ gives eight rays and four square readings. At the second $(55,8)$ gives fifty-six rays and twenty-eight square readings, while the octree has sixty-four addresses. The substitution matrix has dominant eigenvalue $4+\sqrt{15}<8$, so $(S_d+1)/8^d\to0$.

These counts refer to instruction endpoints and spatial addresses, respectively. The meridian throat returns after two operations. Off the meridian, $J^2(w,x,y,z)=(w,x,-y,-z)$. Testing a $720^\circ$ spinor return additionally tracks a continuous spin lift and its central sign. Substitution counts alone do not determine the translational periods of Spectre or Chair44 assemblies.

<a id="schedule-klein-throat-prime-denominator-gap"></a>

**Can arbitrary [throat reversals](#schedule-prime-throat-signed-octant-word) replace a missing prime arc in the generability lab?** `MODEL` Start at the integer quaternion $q=1$. Each prime step left-multiplies by one of the six norm-five rotors of §30.6. Other steps may apply $J(q)=\bar q i$ or an integer signed coordinate permutation. Read the endpoint by its Hopf direction $H(q)=qi\bar q/\|q\|^2$. The target is the lab's $T=(3,4,12)/13$. [Section 30.6](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s06-information-generability-and-missing-arc-gaps.md) · [Lab source for the prime rotors and target](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/arc-completeness-missing-gap-sandbox/main.js)

`ARGUED` After $d$ prime steps, $q=(w,x,y,z)$ still has integer coordinates and squared norm $n=5^d$ regardless of the intervening reversals and their order. Thus $H(q)=(A,B,C)/n$, where
$$
A=w^2+x^2-y^2-z^2,\qquad B=2(xy+wz),\qquad C=2(xz-wy).
$$
Since $13\nmid n$, the target cannot be attained exactly. For a quantitative test, $A$ is odd and $B,C$ are even. The positive integer $13n-3A-4B-12C$ is therefore at least two. Both directions are unit vectors, so
$$
\|H(q)-T\|\ge\frac{2}{\sqrt{13\cdot5^d}} .
$$
This fixed-depth chord-distance bound tends to zero as the number of prime steps grows. If both candidate readings have Euclidean error at most $\varepsilon<1/\sqrt{13\cdot5^d}$, their error balls are disjoint. Adding the norm-thirteen rotor $(2,2,-1,2)$ gives $H=T$ in a single step from the start. The chosen target thus distinguishes changing the intermediate signs from extending the prime generator set.

<a id="schedule-klein-spin-periodic-unfolding-control"></a>

**Do a Klein seam and a $720^\circ$ spin return by themselves force a planar unfolding to lose its translational periods?** `MODEL` On a unit-square tiling put $a(x,y)=(x+1,y)$ and $b(x,y)=(-x,y+1)$. Identifying under $a,b$ gives a compact flat Klein bottle, with $bab^{-1}=a^{-1}$ and $b^2$ a vertical translation by two. Attach two independent marks to the cells in row $r$. The first is the throat label $J^r(1,2,3,4)$ from [§30.8](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md). The second is an internal spin reference $i^r$, the continuous lift of successive half turns about one axis. A horizontal step preserves both labels. The row glide advances both by one step.

`ARGUED` After two steps the transverse throat coordinates reverse and the spin label changes sign. After four steps both return. The fully decorated planar covering still has two independent translation periods $(1,0),(0,4)$. Attaching the same local octant labels to each square and transporting them under the row reversal also preserves the four-row period. The spin reference is an internal mark carried by the cell with its transformation specified independently.

The Spectre and Chair44 examples in [§30.9](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md) therefore raise a further testable question in their respective dimensions: which global translations do their boundary or contact rules exclude? The periodic example above uses the square matching rule. It supplies a control for those unfoldings even when both orientation reversal and spin return are recorded.

## D.5.20.14 Native gate axes, finite probe resolution and subdivisions {#schedule-native-axes-and-subdivisions}

<a id="schedule-native-register-axis-ambiguity"></a>

**Does adding the exponents of each of the six address primes determine whether its axis returns after three steps?** `MODEL` Use the §38.18 squarefree address $N\mid30030$ for each selected bilateral rotor. Read the three unoriented axes of $i,j,k$. The right factor induces one of two opposite three-cycles on these axes. Write $\chi(N)=(N\mid71)$ for the Legendre symbol modulo 71. Its values on the address primes $2,3,5,7,11,13$ are $+,+,+,-,-,-$, respectively. For right-trigram signs $\beta_l$ this gives $\chi(N)=-\beta_1\beta_2\beta_3$. Direct conjugation of $i$ takes it to the $j$ axis precisely when $\beta_1\beta_2\beta_3=1$. After choosing which three-cycle to call positive, the steps are thus $\chi(N)$ up to a common sign. The final axis returns exactly when their sum vanishes modulo three.

`ARGUED` Compare the addresses in chronological order $(1,462,1)$ and $(14,33,1)$. Each address has the same left and right trigram, so the signed starting station $1$ stays fixed throughout. Both address products are $462$, giving identical aggregate exponents in all six prime registers. The first word has characters $(+,+,+)$ and conjugation takes $i$ to $-i$. The second has characters $(-,-,+)$ and takes $i$ to $j$. Only the first returns to $[i]$. There is no return at depth one. At depth two the axis returns precisely for opposite characters, which the character of the address product determines. Therefore three is the smallest fixed depth at which equal aggregate ledgers can mask different returns. This comparison uses the rotor actions of selected addresses. Running a first-divisible-fraction priority program additionally depends on the input registers.

<a id="schedule-quarter-hopf-fixed-resolution"></a>

**With the reference rotor fixed at $1$, what angular resolution does a single Hopf axis require?** `ARGUED` Compare the lines through $i$ and $q i\bar q$ for $q=(a+bi+cj+fk)/D$ in either other quadrant component, with reduced denominator $D\le B$ and $B\ge2$. All four numerators are odd. The smaller angle between the unoriented lines, $\theta\in[0,\pi/2]$, satisfies
$$
\sin^2(\theta/2)=\frac{\min(a^2+b^2,c^2+f^2)}{D^2}.
$$
Indeed, the oriented output has dot product $(a^2+b^2-c^2-f^2)/D^2$ with $i$. The numerator of the minimum can equal two, and its next possible value is at least ten.

Let $D_*$ be the largest $D$ under the cap with $D\equiv2\bmod4$ and $D^2-2$ a sum of two integer squares. The least angle is exactly $2\arcsin(\sqrt2/D_*)$. A representation $D^2-2=a^2+b^2$ with $c=f=1$ gives a primitive solution, and conjugation supplies the other component. To check that all numerators of at least ten give a larger angle, use $F_t=2(t^2+t+1)$ for integers $t\ge0$. Then $(F_t-1)^2+(2t+1)^2+2=F_t^2$. If $T$ is the greatest allowed denominator equal to two modulo four and $F_t\le T<F_{t+1}$, then $T\le F_t+4t\le5F_t/3$. Consequently $10/T^2>2/F_t^2$. Every minimizing numerator equals two, and the largest admissible denominator $D_*$ attains the minimum. [Component and two-square tests](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-quarter-hopf-axis-parity)

Since $F_{t+1}-F_t=O(\sqrt{F_t})$, the minimum angle is $\sqrt8/B+O(B^{-3/2})$. At the same fixed reference the [full rotor angle](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-quarter-class-finite-resolution) has scale $B^{-1/2}$. Both readings encode the exact class, while the single-axis projection places different components closer in real angular distance.

<a id="schedule-quarter-hopf-fixed-copy-instrument"></a>

**Can spin outputs alone simulate the [zero-clock dark port](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-quarter-hopf-dark-zero-budget) without an additional delay input?** `MODEL` Give the instrument $m$ copies of the same pure spin state. Let $u$ be its squared-overlap loss against the bright reference. Require zero false positives on the reference and an azimuth-independent response. For a single calibrated alternative $u>0$, the maximum dark probability is $1-(1-u)^m$. The dark effect annihilates the all-bright tensor and is bounded by its orthogonal complement projector, which attains the bound. For $0<u<1$, the minimum number of copies for target probability $0<p(u)<1$ is $\lceil\log(1-p(u))/\log(1-u)\rceil$. Randomly retaining a calibrated fraction of the clicks gives the desired probability. The full zero-clock cusp gives $m\sim\log(1/u)/(4Z)$.

`ARGUED` For one instrument operating at unknown $u$, average its effect over the reference-axis azimuth. On the symmetric subspace the measurement becomes diagonal in excitation number. The attainable responses are exactly
$$
h(u)=\sum_{k=0}^m e_k{m\choose k}u^k(1-u)^{m-k},\quad
0\le e_k\le1,\quad e_0=0.
$$
Conversely, measure the number $k$ and issue a dark click with probability $e_k$. At fixed $m$, the ratio $h(u)/u$ stays bounded near zero, whereas the complete zero clock has $p(u)/u$ growing as $\log(1/u)$. Thus no fixed copy count reproduces its response exactly along a sequence of positive losses tending to zero.

For a known finite list of distinct $u_1,\dots,u_r\in(0,1)$ with targets $p_j\in(0,1)$, a common instrument can match all entries exactly. Let $\Delta$ be the smallest separation in $\{0,1,u_1,\dots,u_r\}$ and $s=\min_j\min(p_j,1-p_j)$. It suffices that $m\ge(2/\Delta^2)\log(4/s)$. Use disjoint count bins $|k/m-u_j|<\Delta/2$ and let $A_{ij}$ be the probability of bin $j$ under the binomial law at $u_i$. Hoeffding gives $1-A_{ii}\le\eta=2e^{-m\Delta^2/2}\le s/2$, hence $\|I-A\|_\infty\le2\eta$. Assign dark probability zero outside the bins and $c_j$ inside bin $j$. Solving $Ac=p$ gives $\|c-p\|_\infty\le\eta/(1-2\eta)\le s$, so every $c_j$ lies in $[0,1]$. The same instrument matches the full catalogue with zero false positives at the reference.

<a id="schedule-native-subdivide-one-law"></a>

**If a turn and a pair of turns use the same sampling rule, which observed distributions agree?** `MODEL` Use the group $G$ of 24 signed Hurwitz units from the native rotors of §38.18. A single operation draws $g\sim\mu$. Two independent operations give $g_2g_1$ with law $\mu*\mu$. These are classical independent draws. A coherent path sum requires its own amplitudes.

`ARGUED` With the entire group element recorded, the one-step and two-step laws agree exactly when $\mu$ is uniform on a subgroup. Indeed its positive support $H$ must obey $HH=H$, so finiteness makes it a subgroup. At a point $x$ of maximum probability, $\mu(x)=\sum_{h\in H}\mu(h)\mu(h^{-1}x)$ is an average attaining the maximum. Every $h^{-1}x$ must attain it as well. These points exhaust $H$, proving uniformity. Conversely, group multiplication permutes a uniform subgroup.

For an explicit test, select from each pair $g,-g$ the element with first nonzero coordinate positive in the ordered basis $1,i,j,k$. This gives a set $S$ of 12 representatives. Draw uniformly from $S$. The spatial frame, which drops the central sign, is uniform on the 12 tetrahedral rotations after either one or two steps. A signed record can check membership in $-S$. Its probability is zero after one draw and $50/144=25/72$ after two. To reproduce the count, use doubled coordinates. The four positive axes with nonzero entry $2$ and the eight tuples $(1,\pm1,\pm1,\pm1)$ form $S$. Multiply each ordered pair as quaternions and divide by $2$ to obtain doubled coordinates for the product. The counts of opposite outputs sum to $12$ for each pair, so the probability of $-S$ also equals the total variation distance between the laws. Reading the sign requires a signed rotor record or a coherent reference.

<a id="schedule-native-subdivision-coherent-signed-register"></a>

**When does cutting an evolution in two preserve its path amplitudes?** `MODEL` Use the bilateral rotor gates of §38.18. In execution order the address word $(2,455,429)$ acts on the signed register as $I$, and $(2,286,154)$ acts as $J:g\mapsto-g$. Multiplying the left and right factors of the addresses in each word verifies the two actions. From $+1$ or $-1$ the neighboring unit rotors in both words have dot product $1/2$ at every step, so both cost $3\kappa\log2$ on the clock $-\kappa\log(\text{overlap})$. Represent $|+1\rangle,|-1\rangle$ as distinct register states and separately prepare coherent coefficients for the two words. A spatial rotation readout at the initial, midpoint and terminal cuts identifies $+1$ and $-1$.

`ARGUED` Set $P_\pm=(I\pm J)/2$ and $U(t)=P_++e^{-i\omega t}P_-$. This gives the exact composition law $U(T/2)^2=U(T)$. With $T=6\kappa\log2$ each half has the three-gate clock cost. Starting at $|+1\rangle$, the probability of finding $|-1\rangle$ at the end is $\sin^2(\omega T/2)$. Now let the two midpoint signs leave normalized records $e_+,e_-$ that are subsequently ignored. Put $c=\langle e_-,e_+\rangle$. The two histories ending in a flip pass through opposite midpoint signs and each has coefficient $(1-e^{-i\omega T})/4$. Adding them with their records gives
$$
P_{\rm flip}=\tfrac12(1+\operatorname{Re}c)\sin^2(\omega T/2).
$$
At $\omega T=\pi$, identical records give a certain flip, while orthogonal records give probability $1/2$. Both settings use the same words, elapsed half times and endpoint projections. The midpoint record controls the interference term.

## D.5.20.15 Gate-word length, endpoint approximation and observation windows {#schedule-prime-endpoint-approximation-and-windows}

<a id="schedule-arc-hurwitz-minimum-interior-relabels"></a>

**What is the fewest local changes needed to connect two $m$-step paths with the same endpoints on the [twenty-four signed rotors](#schedule-hurwitz-finite-path-clock-condition)?** `MODEL` Each change replaces one interior vertex, keeping both adjacent steps executable. Put $c_i=(-1)^i x_i$. The native rule $x_{i+1}\ne-x_i$ becomes the requirement that neighboring colors differ. Let $a,b$ be the two color sequences and $D$ their set of differing interior sites. Insert a swap edge between adjacent sites if their colors exchange places, so $a_i=b_{i+1}$ and $a_{i+1}=b_i$. Write $\nu$ for the smallest number of sites meeting every swap edge.

`ARGUED` The minimum number of changes is $|D|+\nu$. Every differing site must change. In an initially swapped pair the first site to move cannot go straight to its target, so at least one endpoint needs a temporary color. The sites making extra moves cover all swap edges. To attain the bound, give each site of a minimum cover a temporary color, avoiding its own initial and target colors and the initial, target and current colors of both neighbors. Twenty-four colors suffice. Next require any neighbor whose current color blocks a site's target to move before that site. On a line a directed cycle of such dependencies could only join two adjacent sites waiting on each other. The temporary colors broke each original mutual dependency and introduced none. Recolor in the remaining precedence order to reach the target.

For $m-1$ interior sites the worst case takes $(m-1)+\lfloor(m-1)/2\rfloor$ changes. Even-indexed interior sites cover every swap edge. Alternating two colors absent at the endpoints, and swapping them throughout the interior, attains the count. If each legal two-step replacement changes the total clock reading by at most $\epsilon$, the discrepancy between the two specified paths is at most $(|D|+\nu)\epsilon$. The move count is exact. Attaining the time bound from the triangle inequality additionally requires compatible local errors.

<a id="schedule-arc-norm-five-dense-two-axis-approximation"></a>

**How small a gap can a detector resolve when the norm-thirteen arc is missing?** `MODEL` Keep the [denominator-thirteen target](#schedule-klein-throat-prime-denominator-gap) $T=(3,4,12)/13$. On Hopf directions the norm-five rotors $1+2i$ and $1+2k$ of §30.6 give axial rotations $R_x(\alpha),R_z(\alpha)$ with $\cos\alpha=-3/5,\ \sin\alpha=4/5$. The lab includes their inverses. Start at $e_x$. [The six rotors in the §30.6 lab](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/arc-completeness-missing-gap-sandbox/main.js#L188)

`ARGUED` If $\alpha/(2\pi)$ were rational, $2\cos\alpha=-6/5$ would be a rational algebraic integer. Hence the integer multiples of $\alpha$ are dense on the circle. Using just the two blocks $R_x(m\alpha)R_z(n\alpha)e_x$ allows the two angles to approximate any prescribed pair independently. The continuous map $(a,b)\mapsto(\cos b,\sin b\cos a,\sin b\sin a)$ covers the unit sphere, so these two-block endpoints are dense on the sphere. For this target take $\cos b=3/13,\ \sin b>0$ and $\tan a=3,\ 0<a<\pi/2$.

The exact denominator obstruction persists at every finite depth. For example, successive left multiplications by $1+2j,1+2j,1-2k$ give $q=(-3,8,4,6)$ and Hopf direction $(21,28,120)/125$ with squared chord distance $4/325$ from the target. For every positive tolerance some finite norm-five word lands closer than that tolerance. Every such word still has strictly positive distance. Introducing the norm-thirteen rotor reaches distance zero in one step. Density establishes existence. Finding the shortest word for each tolerance is a separate quantitative problem.

<a id="schedule-arc-identical-endpoint-midpoint-window"></a>

**If two routes agree in every endpoint window, can the same equatorial window still reveal their order?** `MODEL` Use the [meridian instructions](#schedule-klein-prime-eight-meridian-words) with initial state $z=1$, $A(z)=(1+2i)z/\sqrt5$, and $J(z)=i\bar z$. Give each of four instructions one quarter of the global comparison budget. Compare the chronological schedules $J,J,A,A$ and $A,A,J,J$. At budget $1/2$ take a single additional reading $I(z)=(\operatorname{Re}z)^2/|z|^2$. This model calibrates its budget by instruction count.

`ARGUED` On this meridian $J^2=1$. Both routes end at the very same signed unit rotor $A^2(1)=(-3+4i)/5$ with total budget $1$. Every instrument depending only on this endpoint therefore gives identical readings. Halfway through, the first route has returned to $1$ and the second has reached $(-3+4i)/5$. The common window reads $1$ and $9/25$, with gap $16/25$. If each reading has absolute error strictly below $8/25$, the two possible midpoint intervals remain disjoint. This experiment gives independent tests of equal global budgets, identical signed endpoints, and distinguishable records when the observer retains a midway cut. Relating the budget to physical proper time requires a further clock law along each path.

<a id="schedule-arc-seven-rational-endpoint-windows"></a>

**With all four coordinate squares retained, how many additional fixed directions distinguish every real quaternion endpoint ray?** `MODEL` For the [prime-rotor and throat experiment](#schedule-prime-throat-signed-octant-word), let a nonzero window $v$ read $I_v(q)=(v\cdot q)^2/(\|v\|^2\|q\|^2)$ on a nonzero quaternion $q$. Keep the four coordinate windows and add the three integer windows $v_t=(1,t,t^2,t^3)$ for $t=1,2,3$. These extra directions are calibrated endpoint projections on the register. The aim is to cover the entire space of real quaternion endpoint rays, $\mathbb{RP}^3$, including endpoint rays with zero coordinates. One diagonal projection suffices for the particular pair in the order experiment.

`ARGUED` Any four of the seven windows span $\mathbb R^4$. If the selection includes $k$ diagonal windows, a vector orthogonal to its $4-k$ coordinate windows has at most $k$ nonzero entries. Use its four entries as the coefficients of a polynomial of degree at most three. Orthogonality to the selected diagonal windows gives $k$ distinct positive roots. For $k>0$, a nonzero polynomial with at most $k$ terms has at most $k-1$ sign changes. Descartes' rule of signs therefore excludes $k$ distinct positive roots. For $k=0$ the coordinate windows already span. If two unit representatives give identical readings, each window is orthogonal to their difference or their sum. At least four windows annihilate the same vector, so the representatives agree up to their overall sign.

Any two additional fixed windows still miss a pair of rays. Partition the six windows into two triples and take nonzero vectors $u,v$ orthogonal to the respective triples. Every coordinate window belongs to one triple, so $u$ and $v$ have disjoint coordinate supports. Thus $u+v$ and $u-v$ have equal norms and define distinct rays, yet all six windows give equal readings. This bound applies to fixed squared projections that retain the four axes. The three extra windows distinguish all endpoint rays. Distinguishing histories ending on the same ray requires additional path-sensitive information. For example, the [half-budget window](#schedule-arc-identical-endpoint-midpoint-window) distinguishes routes that give different readings there. Every terminal projection satisfies $I_v(q)=I_v(-q)$. A sign-sensitive endpoint comparison can use coherent interference with a calibrated reference arm. A known initial spinor and a continuously tracked projective path also determine the final sign by uniqueness of the path lift. [Balan, Casazza and Edidin, Proposition 2.5 and Corollary 2.6](https://math.umd.edu/~rvbalan/PAPERS/MyPapers/AbsValFrame_ACHAarticle.pdf#page=7)

## D.5.20.16 Timed samples of reflected route orders {#schedule-reflected-clock-orders}

<a id="schedule-arc-reflected-block-sampling"></a>

**If both the midpoint and the endpoint agree, which samples recover the order of a four-step route?** `MODEL` Use the [meridian four-step experiment](#schedule-arc-identical-endpoint-midpoint-window) with $A(z)=(1+2i)z/\sqrt5$, $J(z)=i\bar z$ and $I(z)=(\operatorname{Re}z)^2/|z|^2$. Start at $1$. Each block consists of four equally budgeted instructions. Allow two chronological blocks $P=(J,J,A,A^{-1})$ and $Q=(A,A^{-1},J,J)$. Sample after each instruction and also record the starting value.

`ARGUED` Both blocks have signed state $1$ at the start, midpoint and end. The five successive intensities are
$$
P:(1,0,1,1/5,1),\qquad Q:(1,1/5,1,0,1).
$$
The records are time reflections of each other. Every weighted sum symmetric about the midpoint agrees. A single quarter-step reading has gap $1/5$ and distinguishes the block at absolute error strictly below $1/10$.

Concatenate $n$ independent blocks. Each starts and ends in the same state. All $2^n$ histories share the recorded boundary and midpoint states in every block, the total number of gates, and the inventory of each gate. Consider an observer limited to individual samples of $I$ at the listed times. To identify the entire history in the worst case, at least one odd step in each block must be sampled. If a block is missed, switching its choice leaves every acquired reading unchanged. This also holds when each new sampling time is chosen from the preceding readings. One quarter-step sample per block attains the lower bound of $n$ samples. This bound concerns the specified point-sampling protocol with the budget calibrated by gate count.

<a id="schedule-arc-native-hexagram-reflected-orders"></a>

**Can the sixty-four native gates of §38.18 realize a time reflection with identical midpoint and endpoint on integer registers?** `MODEL` Write $G_{l,r}(q)=lq\bar r$. Take the native trigram rotors $a=(1+i+j+k)/2,\ b=(1-i+j+k)/2,\ c=(1-i-j+k)/2$ and put $U=G_{a,b},\ V=G_{a,c}$. The inverse is $G_{\bar l,\bar r}$, another gate in the same table. Supply the gate order, assign each gate equal comparison budget, and check every step for integrality. Generating the order autonomously from a single fixed priority list would require a controller. [§38.18 bilateral gates](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md) · [Lab gate table](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/taiji-clifford-hopf-hexagram-fractran-sandbox/main.js)

`ARGUED` From the positive scalar register $q=2$, the outgoing states are $U(2)=(1,1,1,-1)$ and $V(2)=(0,0,2,0)$. Each inverse gate returns its outgoing state to $2$. The two chronological schedules $V,V^{-1},U,U^{-1}$ and $U,U^{-1},V,V^{-1}$ therefore have identical signed integer state $2$ at the midpoint and end. Reading $I(q)=(\Re q)^2/\|q\|^2$ at one quarter and three quarters of the budget gives $(0,1/4)$ and $(1/4,0)$ respectively. On seed $1$, gate $U$ gives half-integer coordinates. Thus $2$ is the least positive integer scalar seed allowing both complete schedules.

This seed also admits every one of the sixty-four possible first gates. Each coordinate of $2l\bar r$ is half a sum of four signed units and hence integral. If the three trigram signs differ in $k$ places, then $\Re(l\bar r)=1-k/2$. For each left trigram there are $\binom 3k$ right trigrams at that distance. Over the entire table the intensities $0,1/4,1$ occur $24,32,8$ times respectively, an exhaustive count with the same initial register and the same observation window.

## D.5.20.17 Shifted zero clocks, calibration error and prime windows {#schedule-shifted-prime-clock-windows}

<a id="schedule-arc-paired-zero-quarter-shift"></a>

**Can shifting the observation center forward by one sample interval distinguish a time reflection using the same Riemann zeros?** `MODEL` Take the four-step intensity records $(1,0,1,1/5,1)$ and $(1,1/5,1,0,1)$. Their sample times relative to the midpoint are $u=-1/2,-1/4,0,1/4,1/2$. Subtracting the second record from the first gives the signed measure $D=(\delta_{1/4}-\delta_{-1/4})/5$. The book's [frozen classical RH declaration](lean:D5/S3/Zeros/GRH.riemannHypothesis) places the nontrivial zeros on the line with real part $1/2$. Using conjugation symmetry, select a nonempty finite collection of positive ordinates $0<\gamma\le H$. Give each conjugate pair a positive total weight $w_\gamma$, split equally between the signs, with all pair weights summing to one. For calibrated gain $g>0$ the real detector kernel is $C(u)=\sum_\gamma w_\gamma\cos(g\gamma u)$.

`ARGUED` At the midpoint symmetry gives $\int C(u)\,dD(u)=0$. Move the same detector's reference from $u=0$ to $u=+1/4$, one full sample interval later. Its difference reading becomes
$$
\int C(u-1/4)\,dD(u)=\frac15\sum_\gamma w_\gamma[1-\cos(g\gamma/2)]
=\frac25\sum_\gamma w_\gamma\sin^2(g\gamma/4).
$$
If $0<g\le4/H$, every sine argument lies in $(0,1]$. Concavity gives $\sin x\ge x\sin 1$ there, so the difference is at least $g^2\sin^2(1)\sum_\gamma w_\gamma\gamma^2/40>0$. These two histories are equivalent under the centered reading and distinguishable under the displaced reading. RH identifies the spectral line. The path samples and the calibrated gain are additional model data.

<a id="schedule-arc-calibrated-prime-window-smoothing"></a>

**At fixed bandwidth, can smoothing remove the first-order calibration error in the prime contribution to the route reading?** `MODEL` For the reflected midpoint records use the displacement factor $(1-\cos(at))/5$ with $a=\log2+\delta$. Put $K_W(x)=(1-|x|/W)_+$ and compare the frequency windows $F_1=K_{2L}$ and $F_2=(K_L*K_L)/(2L/3)$ in the explicit formula, where the star denotes convolution. Both peak at one and have support $[-2L,2L]$. Take $L>0$ and $|\delta|+2L<\log(3/2)$. Only the prime power $2$ can contribute after modulation. For $|\delta|\le L$ its contribution is $[\log2/(10\pi\sqrt2)]F_j(\delta)$. The comparison concerns the prime term in the [explicit formula](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-native-bridge-weil-prime-trace).

`ARGUED` Write $r=|\delta|/L\le1$. The triangular window has relative loss $1-F_1(\delta)=r/2$. Rescaling the convolution variable by $L$ and integrating between the breakpoints of the two piecewise linear factors gives $(K_L*K_L)(\delta)=L(2/3-r^2+r^3/2)$. Hence
$$
1-F_2(\delta)=\frac32r^2-\frac34r^3 .
$$
Both windows give nonnegative inverse Fourier weights. The triangle transforms back to a squared sinc and its convolution square to a positive multiple of the squared weight. At $r=1/10$ the first window loses $1/20$ of the aligned prime contribution and the smoothed window loses $57/4000$ at the same support width. The smoothed loss is strictly smaller throughout $0<r<1-1/\sqrt3$. An error estimate for the complete spectral reading must also include the calibration response of the pole and gamma terms.

<a id="schedule-arc-quarter-shift-one-prime-weil"></a>

**Can the quarter-shifted contrast select a single prime from the prime-power term in the explicit formula?** `MODEL` In the [displaced-window experiment](#schedule-arc-paired-zero-quarter-shift), subtract $(1,1/5,1,0,1)$ from $(1,0,1,1/5,1)$. The displaced difference at ordinate $t$ is $(1-\cos(at))/5$, where $a$ is half the gain. Take $a=\log 2$ and choose $0<L<\log(3/2)$. Set $K_L(x)=(1-|x|/L)_+$ and weight each frequency by its inverse Fourier transform $b_L(t)=L\,\operatorname{sinc}^2(Lt/2)/(2\pi)$, where $\operatorname{sinc}(y)=\sin(y)/y$ is continued at zero. Let $h(t)=b_L(t)(1-\cos(at))/5$. Use the [book's explicit formula and Fourier convention](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-native-bridge-weil-prime-trace), $\widehat h(x)=\int h(t)e^{-ixt}\,dt$.

`ARGUED` Modulation gives $\widehat h(x)=[K_L(x)-(K_L(x-a)+K_L(x+a))/2]/5$. Of the positive prime-power logarithms, only $\log 2$ belongs to the support, with $\widehat h(\log 2)=-1/10$. The central band ends before $\log 2$ and the positive shifted band ends before $\log 3$. Using the [book's frozen classical RH declaration](lean:D5/S3/Zeros/GRH.riemannHypothesis), sum over both signs of the real ordinates of the nontrivial zeros with multiplicity to obtain
$$
\sum_\gamma h(\gamma)=h(i/2)+h(-i/2)+\frac1{2\pi}\int_{\mathbb R}h(t)\bigl[\Re\psi(1/4+it/2)-\log\pi\bigr]\,dt+\frac{\log2}{10\pi\sqrt2},
$$
where $\psi=\Gamma'/\Gamma$. The test $h$ is entire and decays as $O((1+|t|)^{-2})$ in every fixed horizontal strip, giving absolute convergence of the zero sum and the integral. The left side is the unnormalized nonnegative spectral reading. The last term is the entire prime-power contribution at this bandwidth. The full reading also contains the pole and gamma terms.

## D.5.20.18 Winding records, zero-clock memory and hidden control {#schedule-winding-and-clock-memory}

<a id="schedule-arc-antipodal-winding-observer-memory"></a>

**If the observer remembers only the winding number modulo $d$, how much of the [antipodal half-flux dark port](#schedule-antipodal-winding-dark-readout) survives?** `MODEL` Write $p_k=h_k/\sum_l h_l$. Reversibly copy $k\bmod d$ to $d$ orthogonal memory states, imprint the phase at $\alpha=\pi$, project the winding register back onto its prepared state, and ignore the memory. Amplitudes add within a residue class, and probabilities add across classes.

`ARGUED` Summing within each class and applying finite Fourier orthogonality gives the return probability
$$
P_d=\sum_{r=0}^{d-1}\left|\sum_{k\equiv r\bmod d}p_k e^{i\pi(k+1/2)}\right|^2
=\frac1d\sum_{j=0}^{d-1}|A_s(\pi+2\pi j/d)|^2 .
$$
Thus $P_1=0$, while recording parity gives $P_2=1/2$ at every heat time $s$. For any even $d$ the sum contains one angle equal to zero modulo $2\pi$, with squared amplitude one, so $P_d\ge1/d$. As $s\downarrow0$ the two shortest lifts $k=0,-1$ have limiting weights one half each. For every $d\ge2$ the return probability then tends to $1/2$.

As $s\to\infty$, even $d$ gives the limit $1/d$, while for fixed odd $d\ge3$, $P_d\sim(2/d)e^{-s/(2d^2)}$. Indeed, Gaussian Poisson summation gives
$$
A_s(\alpha)=
\frac{\sum_{n\in\mathbb Z}(-1)^n e^{-s(\alpha-2\pi n)^2/(4\pi^2)}}
{\sum_{n\in\mathbb Z}(-1)^n e^{-sn^2}} .
$$
For odd $d\ge3$ exactly two sampled angles lie at distance $\pi/d$ from the nearest multiple of $2\pi$, and the others are farther away. The specified observer memory is an orthogonal register entangled with the winding label. Each probability refers to the same final projection.

<a id="schedule-arc-zero-clock-finite-memory-blocks"></a>

**Between a fresh zero at each cut and [one zero shared for the entire run](#schedule-shared-zero-clock-clustered-cuts), can the effective observation strength be calibrated from the memory length?** `MODEL` Group the $n$ segments into blocks of a fixed size $m$ dividing $n$. Draw an independent full-spectrum zero ordinate for each block. Conditional on its ordinate, the triggers within a block are independent. Use $g_n=b/(n\log n)$ and make the same orthogonal coset mark on every trigger, ignoring its record. Observe the accepted address-projection branch on the three-coset space.

`ARGUED` For $S_m$ a sum of $2m$ fair steps of size $\pm1/2$, the probability of at least one trigger in a block is $p_m=\mathbb E[1-F(g_n S_m)]$. At fixed $m$, the full-spectrum cusp and binomial law give
$$
n p_m\longrightarrow cb\,\mathbb E|S_m|,\qquad
\mathbb E|S_m|=m\binom{2m}{m}4^{-m}.
$$
For the second identity use symmetry of the binomial sum, express $j\binom{2m}{m+j}$ as a scaled difference of neighboring binomial coefficients, and telescope. The number of activated blocks in a full tick tends to a Poisson law of mean $\kappa_m=cb\binom{2m}{m}4^{-m}$, even as the mean number of all trigger signals tends to $cb/2$.

Within an activated block, dropping the $O(m/n)$ gate evolution leaves just one dephasing operation $\mathcal D$, since $\mathcal D^2=\mathcal D$. Activation has probability $O(1/n)$, making the resulting error in the mean block operation $O(n^{-2})$ with constants depending on fixed $m$. Unmarked blocks apply the coherent gate for time $m/n$, so the continuous monitoring equation has strength precisely $\kappa_m$. Taking the subdivision limit for each fixed $m$ first, then increasing $m$, gives $\kappa_m\sim cb/\sqrt{\pi m}$. Longer persistence of the clock ordinate makes independently effective marks less frequent.

<a id="schedule-arc-native-prime-tag-controller"></a>

**How can one deterministic integer machine display the same rotor at the midpoint and still follow two different gate orders?** `MODEL` Use $G_{l,r}(q)=lq\bar r$ with $a=(1+i+j+k)/2,\ b=(1-i+j+k)/2,\ c=(1-i-j+k)/2$, and write $U=G_{a,b}, V=G_{a,c}$. From payload $q=2$ the outgoing states are $U(2)=(1,1,1,-1)$ and $V(2)=(0,0,2,0)$. Add a prime control tag $p$ and encode the single integer quaternion $\Psi=pq$. An instruction with tag transition $p\to r$ and payload gate $G$ proposes $(r/p)G(\Psi)$ and fires when all four output coordinates are integral. Place the eight instructions of both rows in one fixed priority list.

| Initial and subsequent tags | Payload gates in chronological order |
| --- | --- |
| $3\to5\to7\to11\to29$ | $V,V^{-1},U,U^{-1}$ |
| $13\to17\to19\to23\to29$ | $U,U^{-1},V,V^{-1}$ |

`ARGUED` Every reachable payload has squared norm $4$, and each designated gate or inverse yields an integer payload. For any wrong instruction let $s$ be its denominator tag. The current tag and $s$ are distinct odd primes, so $\Psi$ is nonzero modulo $s$. The bilateral matrix $G$ has common denominator four and is invertible modulo $s$ because its inverse also has a power-of-two denominator. The wrong instruction's numerator tag is coprime to $s$. Hence at least one coordinate fails divisibility by $s$. Each nonterminal stage has exactly one enabled instruction, and tag $29$ enables none.

Both inputs display payload $2$ at the midpoint. Their full registers there are $14$ and $38$, respectively. Both halt at $58$. If the complete midpoint states agreed, deterministic updates would give identical later payloads, yet the third-step readings differ for the two orders. At that stage the controller therefore needs at least two distinguishable states, or one binary choice. The table uses exactly two tags at that stage. The comparison budget assigns one unit per successful instruction. Prime ratios implement control and the payload uses the native bilateral gates.

## D.5.20.19 Matching proper time and speed budgets with finite clock readings {#schedule-matching-clock-rates-and-speeds}

<a id="schedule-smooth-reunion-velocity-triangle"></a>

**Can two clocks still reunite with equal readings and different gyroscope directions under bounded acceleration?** `MODEL` Use the three future unit four-velocities $T,U,V$ of the [velocity triangle](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-reunion-ordered-velocity-triangle). Fix a proper-acceleration cap $A>0$. Replace each change from $u$ to $v$ by a smooth interval of proper duration $d$. On the unit velocity hyperboloid put $\eta=\operatorname{arcosh}\langle u,v\rangle$. Choose a smooth increasing $f:[0,1]\to[0,1]$ with $f(0)=0,\ f(1)=1$ and all positive-order derivatives zero at the endpoints. Integrating $\exp[-1/(z(1-z))]$ on $(0,1)$ and normalizing gives one example. Set $\sigma=f(\tau/d)$ and prescribe the four-velocity

$$
w(\tau)=\frac{\sinh((1-\sigma)\eta)\,u+\sinh(\sigma\eta)\,v}{\sinh\eta}.
$$

`ARGUED` Along this velocity geodesic the proper acceleration magnitude is $\eta|f'(\tau/d)|/d$. Taking $d\ge\|f'\|_\infty\max\eta/A$ enforces the cap on all three ramps. The first clock visits $T,U,V,T$ with inertial dwells of proper durations $3h/5,4h/5$ at $U,V$. Its total proper time is $P=3d+7h/5$. Prescribe $w_2(\tau)=w_1(P-\tau)$ for the second clock. All velocities remain future directed, and both clocks start and finish at rest. Substitution gives $\int_0^P w_2\,d\tau=\int_0^P w_1\,d\tau$. The clocks reunite at one spacetime event and both read $P$. The common endpoint includes the displacement during the ramps.

Along each velocity geodesic Fermi–Walker transport is exactly the [boost in the plane of the two velocities](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-reunion-ordered-velocity-triangle). A rest mark $E$ orthogonal to $w$ satisfies $\dot E=-\langle\dot w,E\rangle w$ in signature $(+,-,-)$. The unit tangent mark in the boost plane satisfies this equation by differentiation in rapidity. A mark normal to the entire plane stays fixed and also satisfies it. Thus changing the ramp duration or speed profile preserves the endpoint action on the marks. The velocity triangles have opposite orientations. At reunion the gyroscopes still have angle cosine $1081/1369$ and oriented sine $840/1369$. Reversing the velocity schedule gives equal elapsed times and the common endpoint. Composing the segment transports gives the direction reading.

<a id="schedule-reunion-steering-time-infimum"></a>

**With a thrust bound on every turn, how much proper time does the equal-clock reunion require?** `MODEL` In the [bounded-acceleration reunion](#schedule-smooth-reunion-velocity-triangle), the two clocks must visit $U,V$ in opposite orders, starting and ending at rest. At $U,V$ impose inertial dwells of proper durations $3h/5,4h/5$, with $h>0$. Fix a proper-acceleration cap $A>0$ and allow the location and laboratory time of reunion to depend on the schedule. The sharp lower bound for the common clock reading is

$$
P_{\inf}=\frac{7h}{5}+\frac1A\log\frac{25+\sqrt{481}}2 .
$$

[Sharp proper-time bound at bounded thrust](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md).

<a id="schedule-arc-rational-clock-and-speed-square-match"></a>

**Can a route twice as long match both the proper time and the first clock response at weak gain?** `MODEL` Use the [spherical guides with common endpoint events](#schedule-orthogonal-octant-clock-matching) with light speed one. Choose length units so that each orthogonal short arc has length $60$. Both schedules have laboratory duration $T=559$. The entries below give the laboratory time spent at each nonnegative speed. At the intermediate orthogonal vertex the detour continues along its second leg, allowing an ideal turn.

| Laboratory speed $v$ | $0$ | $13/85$ | $4/5$ | $15/17$ |
| --- | ---: | ---: | ---: | ---: |
| Direct, one arc | $484$ | $0$ | $75$ | $0$ |
| Detour, two arcs | $0$ | $510$ | $15$ | $34$ |

`ARGUED` The proper-time rates $\sqrt{1-v^2}$ in these columns are $1,84/85,3/5,8/17$. Weighting by laboratory duration gives proper time $529$ on both routes, while their travel distances $\int v\,dt$ are $60$ and $120$. They also share $\int v^2dt=48$. For the auxiliary reading $C(\lambda)=\int\sqrt{1-\lambda v^2}\,dt$ this gives the exact matches $C(0)=559,\ C'(0)=-24,\ C(1)=529$. The fourth speed moments $\int v^4dt$ for the direct and detour routes are $768/25$ and $664032/24565$, respectively. Since $C''(0)=-\int v^4dt/4$, their difference has a nonzero second-order term near zero. A common sufficiently small positive gain therefore separates these particular routes. All segments are strictly timelike and the table is verified by finite rational arithmetic.

<a id="schedule-arc-length-double-evades-finite-clock-gains"></a>

**Can a predetermined finite collection of rate readings always distinguish the lengths of one and two orthogonal arcs?** `MODEL` Use the [spherical orthogonal-arc experiment](#schedule-orthogonal-octant-clock-matching) with common laboratory start and end times. The direct route has length $L$ and the detour has two legs of length $L$ each. Allow waits and piecewise constant forward speeds under the cap $0<w<1$. Choose finitely many distinct settings $0<\lambda_1,\ldots,\lambda_m\le1$, $m\ge1$. Each instrument integrates $C_\lambda=\int_0^T\sqrt{1-\lambda v(t)^2}\,dt$ over the route. The setting $\lambda=1$ measures proper time in this metric. The other settings define auxiliary speed-sensitive readings.

`ARGUED` For any such settings there exist a common duration $T$ and two speed schedules that match all the readings. Put $F_i(v)=1-\sqrt{1-\lambda_i v^2}$. These functions are linearly independent on $(0,w)$. Comparing the Taylor coefficients of $v^2,\ldots,v^{2m}$ gives a Vandermonde system with nonzero diagonal factors. Thus there are $m$ fixed speeds $r_j$ in $(0,w)$ making $M_{ij}=F_i(r_j)$ invertible. Take a small $\varepsilon>0$ below all the $r_j$ and solve $Mc=-F(\varepsilon)$. Every $c_j=O(\varepsilon^2)$. Form the signed distribution of laboratory time
$$
\sigma=\delta_\varepsilon-\delta_0+\sum_{j=1}^m c_j(\delta_{r_j}-\delta_0).
$$
It has total mass zero and $\int F_i\,d\sigma=0$ for every setting. Its positive and negative parts have the same mass $s$. Denote their unnormalized first speed moments by $P,N$, respectively. The full unit atom at $\varepsilon$ gives $P\ge\varepsilon$. All negative-part masses away from zero are $O(\varepsilon^2)$, so $N=O(\varepsilon^2)$. Take $\varepsilon$ small enough that $P>2N$.

Add the same atom $z\delta_{r_1}$ to each part with $z=(P-2N)/r_1$ and divide each by $s+z$. The two probability distributions still agree on every rate reading, and their mean speeds satisfy $\bar v_+=2\bar v_->0$. Set $T=L/\bar v_-$ and spend the indicated fraction of $T$ at each speed. This realizes the direct and detour schedules. A constant-speed segment can be split where the detour passes its intermediate vertex. The construction allows the laboratory duration to depend on the chosen instruments.

<a id="schedule-arc-fixed-duration-finite-separator"></a>

**If the duration is fixed before the instruments are chosen, can finitely many readings distinguish one arc from two?** `MODEL` Fix the [orthogonal-arc experiment](#schedule-orthogonal-octant-clock-matching) with $L>0$, common laboratory duration $T$ and cap $0<w<1$, assuming $2L/T\le w$. Put $m=L/T$. Let $\mu$ be the probability distribution of laboratory time over nonnegative speeds, with waiting represented by speed zero. At $0<\lambda\le1$ the instrument returns the normalized reading $A_\mu(\lambda)=\int_0^w\sqrt{1-\lambda v^2}\,d\mu(v)$. The direct route requires mean speed $m$, while the two-leg detour requires $2m$.

`ARGUED` If two curves agree on a sequence of positive settings accumulating at zero, analyticity makes them identical near zero. Successive derivatives give all even speed moments because every positive-order Taylor coefficient of $\sqrt{1-x}$ is nonzero. The law of $v^2$ is supported on the compact interval $[0,w^2]$, where polynomials approximate continuous functions uniformly. Thus the two laws give the same integral of $\sqrt{x}$ and the same mean speed.

The classes of probability measures with means $m$ and $2m$ are each compact for weak convergence. For every pair from the two classes the preceding argument gives a rational setting $\lambda\in(0,1]$ with different readings. Each integrand is bounded and continuous, so the same setting distinguishes the pair throughout an open neighborhood. A finite subcover of the product supplies finitely many rational settings $\lambda_j$ that can be chosen in advance. The continuous function $\max_j|A_\mu(\lambda_j)-A_\nu(\lambda_j)|$ has a positive minimum $\delta$ on that compact product. Absolute errors strictly below $\delta/2$ per reading leave the two possible sets of readings disjoint.

Here $L/T$ is specified before the instruments. In the [experiment prescribing the instruments first](#schedule-arc-length-double-evades-finite-clock-gains), the duration may grow with that choice and the length difference per unit laboratory time may shrink. Compactness gives existence at fixed duration. The settings and noise margin depend on the experimental parameters.

## D.5.20.20 Relative transport for equal-clock circuits and detours {#schedule-equal-time-relative-turns}

<a id="schedule-arc-equal-clock-spin-two-circuits"></a>

**Can one and two circuits of the same equator give equal clock readings and different interference at reunion?** `MODEL` At $r=3/2$ in the [shell equator experiment](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-shell-return-order-125), let $L$ be the circumference and set $c=1$. The first arm waits at rest for $9L/4$ and then travels one circuit at speed $12/13$. The second travels two circuits at speed $3/5$. Both return at laboratory time $10L/3$ and record proper time $8L/3$. Allow ideal instantaneous speed changes when starting or stopping. Bring both arms to rest in the same laboratory frame and match their terminal momenta. If the actual free spin transport in arm $j$ is $F_j$ and the target continuous lift of spatial parallel transport is $H_j$, a controller referenced to the stationary frames applies $H_j F_j^{-1}$. For each repetition count use a matched reference with known relative spin action to set zero bias. Include in $\phi$ the accumulated relative scalar phases of guides, waits, impulses, compensation and any successful heralds. The accepted arms have equal amplitudes and a common terminal record state. Along the accelerated circular path a freely carried gyroscope would require a separate calibration for motion-induced rotation.

`ARGUED` Write $\beta=3\pi/125$ and use the flat reference to fix the lift sign. Repeat the complete histories $N$ times and recombine equal-amplitude arms with matched spatial modes and calibrated guide phases. Let $s\in[-1,1]$ be the initial polarization along the rotation axis. Choose its orientation to write the relative spin amplitude as $C_N=\cos(N\beta)+i s\sin(N\beta)$. With external phase $\phi$ the output probability is $P_+(\phi)=[1+\operatorname{Re}(e^{i\phi}C_N)]/2$. At zero bias the reading is independent of polarization. At $N=125$ the two vector frames first agree again and the relative spin action is $-1$, making the initially bright port completely dark. At $N=250$ the original port is restored.

The unpolarized fringe visibility is $|\cos(3\pi N/125)|$. The odd denominator prevents an exact zero at integer counts. The minimum is $\sin(\pi/250)$ and first occurs at $N=21$, since $3\cdot21=63$ is one of the nearest integers to $125/2$. The laboratory and proper times agree at every reunion. The central sign is observable using the specified spin transport and coherent reference.

<a id="schedule-arc-relative-detour-finite-order-trigram"></a>

**If two detours have identical speed histories, which rational midpoint alignments make their relative parallel transport return after finitely many repeats?** `MODEL` In the [round orthogonal-arc experiment](#schedule-orthogonal-octant-clock-matching), fix $p=1,q=i$ and choose unit intermediate points $m,n$ in $\operatorname{span}(j,k)$. Traverse each two-leg detour along its short great-circle arcs with the same speed schedule. Distance, laboratory time, proper time and every integrated speed-only reading agree. Denote spatial Levi–Civita transport via $m$ by $P_m$ and transport on the direct short arc by $D$, both from $T_pS^3$ to $T_qS^3$. Compare $P_n^{-1}P_m$ in the oriented basis $(i,j,k)$.

`ARGUED` The tangent to a great circle is transported along the arc, while constant vectors orthogonal to its plane stay fixed. Thus $D^{-1}P_m$ sends $i$ to $-m$, sends $m$ to $i$, and fixes their common perpendicular. This is a positive quarter turn about $a_m=m\times i$. Choose its spin lift $h_m=(1+a_m)/\sqrt2$. The scalar part of the relative lift $\bar h_n h_m$ is $(1+m\cdot n)/2$. If $m\cdot n$ is rational and the relative transport has finite order, $1+m\cdot n$ is the sum of a root of unity and its inverse. It is then a rational algebraic integer in $[0,2]$, hence one of $0,1,2$. Conversely, all three possibilities occur. For $m\cdot n=-1,0,1$ the vector transport has order $2,3,1$ respectively, and the chosen lift has order $4,6,1$. Every other rational dot product gives infinite order.

For $m=j,n=k$ the lift is $\bar h_k h_j=(1-j)(1-k)/2=(1+i-j-k)/2$, a trigram rotor of §38.18. Its conjugation action is the native bilateral gate with identical left and right factors. The vector frame returns after three repeats. The cube of this signed lift is $-1$ and its sixth power is $1$. The calculation uses the round spatial connection. Repeats use the same reference frame and loop orientation. [Native gates of §38.18](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)

## D.5.20.21 Single-clock separation and reconstruction from finite readings {#schedule-clock-rate-range-and-reconstruction}

<a id="schedule-arc-one-clock-complete-range-threshold"></a>

**When does a single adjustable rate detector suffice to identify the detour at fixed duration and speed cap?** `MODEL` Keep the [orthogonal-arc routes](#schedule-orthogonal-octant-clock-matching) of lengths $L,2L$ and their common laboratory duration $T$. Let $0<w<1$ be the speed cap and $r=L/(Tw)\in(0,1/2]$. Fix one gain $0<\lambda\le1$ and measure the time average $A=\langle\sqrt{1-\lambda v^2}\rangle$. At $\lambda=1$ this gives the ratio of proper time to laboratory duration.

`ARGUED` Write $F(v)=1-\sqrt{1-\lambda v^2}$. This function is strictly convex on $[0,w]$ with $F(0)=0$. For a route with mean speed $b$, the full range of the loss $1-A$ is $[F(b),(b/w)F(w)]$. Constant speed attains the lower endpoint, while waiting and traveling at the cap attain the upper one. Mixing the two speed distributions preserves mean speed $b$. Hence the two sets of readings are disjoint exactly when $F(2rw)>rF(w)$. Put $u=1-\sqrt{1-\lambda w^2}$. Squaring with $1-ru>0$ and simplifying gives
$$
r>\frac{2}{5+3\sqrt{1-\lambda w^2}}.
$$
The strict inequality gives a positive gap $F(2rw)-rF(w)$ between the nearest readings. At equality the two closed intervals touch.

The threshold increases strictly with $\lambda$ and tends to $1/4$ as $\lambda\downarrow0$. Thus a single preselected gain can distinguish all admissible schedules exactly when $L/(Tw)>1/4$. For example, at $w=12/13,\ T=10L/3$ we have $r=13/40$, and the proper-time intervals meet at one endpoint. Every $0<\lambda<1$ gives disjoint intervals. This conclusion covers the entire class of speed schedules on the guides with the specified common spatial endpoints.

<a id="schedule-arc-finite-gain-speed-reconstruction-bound"></a>

**At fixed duration, how can one choose finitely many gains and convert their reading errors into an arc-length error?** `MODEL` Let $\mu$ be the laboratory speed distribution with $0\le v\le w<1$ and $w>0$. At rational settings $\lambda=jh,\ j=1,\ldots,N$, read the normalized loss $D(\lambda)=1-\int\sqrt{1-\lambda v^2}\,d\mu(v)$. The value $D(0)=0$ is known. Take $h>0$ and $Nh\le1$. Write $1-\sqrt{1-x}=\sum_{k\ge1}b_kx^k$, where $b_k>0$ and $\sum b_k=1$. Estimate $\int v^{2i}d\mu$ by the forward difference $\Delta_h^iD(0)/(i!\,b_i h^i)$ for $1\le i\le N$.

`ARGUED` Define $T_k(\cos\theta)=\cos(k\theta)$ and truncate the Chebyshev expansion of $|y|$ at
$$
P_N(y)=\frac2\pi+\frac4\pi\sum_{k=1}^N\frac{(-1)^{k+1}T_{2k}(y)}{4k^2-1}=\sum_{i=0}^N a_i y^{2i}.
$$
The coefficients are the cosine series of $|\cos\theta|$. Using $|T_{2k}|\le1$ and summing the telescoping tail gives $||y|-P_N(y)|\le 2/[\pi(2N+1)]$ for $|y|\le1$. Substitute the estimated moments into $w\int P_N(v/w)d\mu(v)$ to obtain a mean speed estimate $\widehat m$. If each measured loss has absolute error at most $\epsilon$, then
$$
|\widehat m-\textstyle\int v\,d\mu|\le
\frac{2w}{\pi(2N+1)}+
\sum_{i=1}^N \frac{|a_i|\,w^{1-2i}2^i}{i!b_i h^i}
\left[(ihw^2)^{i+1}+\epsilon\right].
$$
At nodes $jh$ with $j\le i$ the tail of the degree-$i$ Taylor polynomial for the loss is bounded by $(ihw^2)^{i+1}$. The difference coefficients have absolute sum $2^i$, annihilate powers below $i$, and send $\lambda^i$ to $i!h^i$.

At known duration $T$, the arc-length estimate $T\widehat m$ has absolute error bounded by $T$ times the displayed right-hand side. For lengths $L$ and $2L$, choose $N$, a sufficiently small rational $h$, and a readout tolerance $\epsilon$ in that order so the mean-speed error bound is below $L/(2T)$, equivalently the arc-length error bound is below $L/2$. The mean speed threshold $3L/(2T)$ then classifies the routes. Increasing $N$ reduces the first term. At fixed $N$, the difference truncation error tends to zero linearly in $h$, while high-order noise factors grow as $h^{-i}$. These parameters determine the required measurement precision.

## D.5.20.22 Choosing detector gains for a zero clock {#schedule-zero-clock-gain-calibration}

<a id="schedule-zero-literal-pointer-finite-scan"></a>

**How far must the gain sweep to recover three squared pointer components using just the slope jumps of the [zero clock](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-literal-pointer-prime-gains)?** `MODEL` Use the full signed zero spectrum with multiplicities and ideal measurements of corner locations and signed heights. Order the deficits as $d_1\ge d_2\ge d_3$. Each lies in $[0,1]$ and their sum is two. Consequently $d_1\ge2/3$ and, since $d_1\le1$, also $d_2\ge1/2$.

`ARGUED` The open interval $0<g<2\log2$ suffices. Its first jump gives the largest deficit and its multiplicity. Subtract every jump contributed by those channels, including jumps at higher prime powers. If the largest occurs once and $d_2>1/2$, the first jump from the second deficit lies inside the interval. The sum then determines the third. If neither remaining channel has a jump inside, each deficit is at most $1/2$. The sum forces $(1,1/2,1/2)$. This covers the boundary case without measuring the right endpoint.

For every $0<G<2\log2$, choose $0<\epsilon<1/2$ so that $(1/2+\epsilon)G<\log2$. Both $(1,1/2,1/2)$ and $(1,1/2+\epsilon,1/2-\epsilon)$ come from unit pointers. Throughout $0<g<G$, only their shared unit-deficit channel can contribute jumps. Their jump records therefore agree exactly. This lower bound applies to an instrument recording jump locations and heights. Values of the curve on smooth intervals supply different data.

<a id="schedule-zero-clock-cuts-first-prime-ratio"></a>

**Can the book's verified RH zero clock locate an observer cut between [two trips with reversed speed orders](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-clock-stations-invisible-speed-orders)?** `MODEL` For a block of length $L$ and an interior station at arclength $0<x<L$, write $m=\min(x,L-x)$. The first-arrival differences are $d_t=5m/12$ for coordinate time and $d_\tau=7m/12$ for proper time. Feed either difference to a balanced coherent dark port with a shared zero draw and indistinguishable path records. The apparatus stores the first-arrival readings coherently, compensates the arrival lag and recombines at one event. Both channels use the same gain units and are calibrated dark at zero gain. Use the full signed zero spectrum counted with multiplicity, with weights $1/[Z(1+\gamma^2)]$, and let $F(s)=\mathbb E\cos(\gamma s)$. Each clock gives $P_X(g)=[1-F(gd_X)]/2$. The coupling uses the critical-line spectrum from the [frozen classical RH result](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh). [Upstream frozen entry for GRH.riemannHypothesis](https://github.com/the-omega-institute/trureturing/blob/074c85a26518083daac921bba2e56bbcc98d66e4/Golden/Frozen/state/D5/S3/Zeros/GRH.lean.json)

`ARGUED` The [prime-power corners in the explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) give the location and signed slope jump at the first positive gain:
$$
g_X=\frac{\log2}{d_X},\qquad J_X=-\frac{d_X\log2}{2Z\sqrt2}.
$$
Thus $g_t/g_\tau=J_\tau/J_t=7/5$ and both channels satisfy $g_XJ_X=-(\log2)^2/(2Z\sqrt2)$. The proper-time channel gives $m=12\log2/(7g_\tau)$, leaving the reflected station locations $x,L-x$ indistinguishable. An instrument recording corners only in the open interval $0<g<G$ sees this prime precisely when $m>12\log2/(7G)$. The midpoint permits the earliest detection, which requires $G>24\log2/(7L)$. A finite zero cutoff gives a smooth curve and calls for a separate finite-precision detection rule.

<a id="schedule-zero-full-zero-trace-symmetric-error"></a>

**Can a two-sided gain scan bound the error in the whole zero reading?** `MODEL` Subtract the record $(1,1/5,1,0,1)$ from $(1,0,1,1/5,1)$, using the midpoint as time zero. The result is $D=(\delta_{1/4}-\delta_{-1/4})/5$. Shifting the real cosine detector to $+1/4$ gives the single-frequency difference $(1-\cos(a\gamma))/5$, where $a$ is half the gain. For $L>0$ let $B(t)=\operatorname{sinc}^4(Lt/2)$, with $\operatorname{sinc}(y)=\sin(y)/y$ continued by $1$ at zero. Using the [book's frozen classical RH declaration](lean:D5/S3/Zeros/GRH.riemannHypothesis), sum over all signed zero ordinates with multiplicity and put $S(a)=\sum_\gamma B(\gamma)(1-\cos(a\gamma))/5$ and $M_2=\sum_\gamma B(\gamma)\gamma^2$. Summing over dyadic intervals using $N(T)=O(T\log T)$ and $B(t)=O((1+|t|)^{-4})$ gives $M_2<\infty$.

`ARGUED` Make one reading at $a+\eta$ and one at $a-\eta$ and average them equally. Their deviation from $S(a)$ is
$$
\frac{S(a+\eta)+S(a-\eta)}2-S(a)=\frac15\sum_\gamma B(\gamma)\cos(a\gamma)[1-\cos(\eta\gamma)].
$$
Thus the absolute error is at most $M_2\eta^2/10$ for all real $a,\eta$. At $a=0$, dominated convergence gives limit $M_2/10$ for the deviation divided by $\eta^2$, so the uniform constant is sharp. A single setting $S(a+\eta)$ generally retains the term $S'(a)\eta$. The symmetric scan can also be centered at $a=\log2$. The bound covers the entire spectral reading. The two-setting protocol uses equal and opposite half-gain offsets to cancel the linear terms. At $a=0$, evenness gives $S(-\eta)=S(\eta)$, so either setting alone suffices there.

<a id="schedule-zero-clock-optimal-single-gain-gap"></a>

**Which gain gives a single rate detector the largest margin against readout error?** `MODEL` In the [one-detector experiment](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-one-clock-complete-range-threshold), put $r=L/(Tw)$ for single-arc length $L$, common duration $T$, and speed cap $0<w<1$. Assume $1/4<r\le1/2$ so some setting separates the complete classes of schedules. Read $T^{-1}\int_0^T\sqrt{1-\lambda v^2}\,dt$ and put $x=\lambda w^2$. The signed gap between the two loss intervals is
$$
G(x)=1-\sqrt{1-4r^2x}-r(1-\sqrt{1-x}).
$$

`ARGUED` The derivative has the sign of $4r\sqrt{1-x}-\sqrt{1-4r^2x}$. Both quantities being compared are nonnegative. Squaring leaves one possible turning point $x_0=(16r^2-1)/(12r^2)$, with $G$ increasing to its left and decreasing to its right in the admissible range. The gain maximizing the worst-case gap is therefore $\lambda_*=\min(1,x_0/w^2)$. For $x_0\le w^2$ the maximum simplifies to $1-r-(\sqrt3/2)\sqrt{1-4r^2}$. For $x_0>w^2$ the proper-time setting $\lambda_*=1$ gives the maximum $G(w^2)$.

At $w=12/13,\ T=10L/3$ the proper-time intervals touch. The optimum auxiliary setting is $\lambda_*=23/36$, giving the exact gap $(27-3\sqrt{77})/40$. Admissible routes attain both nearest readings. Absolute error strictly below half the gap allows reliable classification, while errors equal to half the gap permit identical observations for the two classes.

## Clocks, phases and addresses along four-tick routes {#schedule-four-tick-measurements}

<a id="schedule-four-native-ticks-horizontal-hopf-phase"></a>

**What round Hopf-transport difference remains when the two four-tick native routes reunite?** `MODEL` In the [one-turn and two-turn native-gate experiment](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-native-gate-right-turn-clock-reunion), the spherical state moves from $q_0=-k$ to $k$. Use the Hopf projection $\pi(P)=Pq_0P^{-1}$ with right fibre group $\exp(q_0 u)$ over the round sphere. Orient the fibre by increasing $u$ and use the round connection $\mathcal A=\langle\operatorname{Im}(P^{-1}dP),q_0\rangle$. Both lifts begin at $P(0)=1$. The comparison concerns horizontal lifts of the spherical state routes in this principal bundle.

`ARGUED` Each tick has duration $D$. The two moving-frame generators are $(i+j+k)\pi/(3\sqrt3D)$ and $(-i+j+k)\pi/(3\sqrt3D)$. Their components along $q_0$ both equal $-\pi/(3\sqrt3D)$, so both four-tick connection integrals equal $-4\pi/(3\sqrt3)$. Right multiplication of $P(t)$ by $\exp(-q_0\int_0^t\mathcal A)$ gives the horizontal lift $\widehat P(t)$ with the same starting point. The original lifts end at $P_1=-j$ and $P_2=-i$. The common horizontal correction belongs to the same abelian fibre group, and $P_2^{-1}P_1=-k=q_0$, giving

$$
\widehat P_2(4D)^{-1}\widehat P_1(4D)=q_0=\exp(q_0\pi/2).
$$

With this orientation the first horizontal endpoint is a quarter-turn ahead of the second. Subtraction of the two raw connection integrals alone would omit the fibre displacement between the final frames.

One can also carry tangent arrows on the unit sphere. If $\widehat P^{-1}\dot{\widehat P}$ is perpendicular to $q_0$, the spatial angular velocity $2\widehat P(\widehat P^{-1}\dot{\widehat P})\widehat P^{-1}$ is perpendicular to the current point $q$. Its cross product with a carried tangent arrow is normal to the sphere, so the arrow has zero spherical covariant derivative. The horizontal lift therefore gives round-sphere parallel transport. Conjugation by the fibre element $\exp(q_0\pi/2)$ rotates every initial tangent through $\pi$. The same oriented arrow transported on the two routes points in opposite directions at reunion. This gives exact clock, spherical direction and phase-referenced fibre readings on one pair of routes.

<a id="schedule-clifford-path-sum-depends-on-route-measure"></a>

**Do equal-budget arcs on the same compact torus with the same endpoint determine a unique normalized path sum?** `MODEL` Use the [Clifford-torus carrier and its connection](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-clifford-common-endpoint-clock-carrier). This experiment allows turns at any of the subdivision boundaries. Divide laboratory time $T$ into $M=2N$ equal bins of duration $\Delta=T/M$. Each route takes the first axis in exactly $N$ bins and the second axis in the rest. Every route reaches the same spinor at the same laboratory time. Let $D_j$ be the bin average of the metric history $d$. Assign $\sigma_j=1$ on the first axis and $\sigma_j=-1$ on the second. Relative to the round transport, take the route phase to be $\Phi=(s\Delta/\sqrt2)\sum_j\sigma_jD_j$ and form the normalized weighted sum of $e^{i\Phi}$. This specifies the connection, weights and phase reference.

`ARGUED` First, give equal weight to all $\binom{M}{N}$ balanced routes. Complementary routes reverse $\Phi$, making the path sum $V_M=\mathbb E e^{i\Phi}=\mathbb E\cos\Phi$ real. Symmetry gives $\mathbb E\sigma_i=0$. Squaring $\sum_i\sigma_i=0$ and averaging gives $\mathbb E(\sigma_i\sigma_j)=-1/(M-1)$ for $i\ne j$. With $\bar D=M^{-1}\sum_jD_j$ this gives

$$
\begin{aligned}
\operatorname{Var}\Phi
&=\frac{s^2\Delta^2}{2}\frac{M}{M-1}\sum_{j=1}^{M}(D_j-\bar D)^2,\\
0\le 1-V_M&\le\tfrac12\operatorname{Var}\Phi .
\end{aligned}
$$

The last bound uses $1-\cos x\le x^2/2$. If $|d|\le d_{\max}$, then $1-V_M\le s^2 T^2 d_{\max}^2/[4(M-1)]$. Refinement with these weights therefore gives $V_M\to1$, even though most routes make many turns.

Now fix $d(t)=\epsilon\sin(4\pi t/T)$ in the same experiment. Take $M$ divisible by four and give half the weight to the first-axis set $[0,T/4]\cup[T/2,3T/4]$ and half to its complement. Their phases are $\pm\sqrt2s\epsilon T/\pi$. At every refinement the coherent sum is $\cos(\sqrt2s\epsilon T/\pi)$. Taking $0<\sqrt2s\epsilon T/\pi<\pi/2$ makes this strictly different from the first limit. Both comparisons use the same compact space, spinor endpoint, total laboratory time and input history. Predicting an interference amplitude from a path integral requires a choice of path preparation or weight and the action or phase accumulated along each path.

<a id="schedule-native-four-tick-fractran-address-trace"></a>

**Can one integer FRACTRAN program actually emit both four-tick reunion routes?** `MODEL` For the [native four-tick routes](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-native-gate-right-turn-clock-reunion), encode equal left and right trigrams with the six §38.18 primes $2,3,5,7,11,13$. A positive sign sets the corresponding bit, and the product of all six primes is $M=30030$. The four laboratory trigrams $(+++),(++-),(+-+),(+--)$ have bilateral addresses $30030,462,910,14$ respectively. Run an ordinary ordered FRACTRAN program using the first fraction from the left whose product with the current integer is integral. At each successful transition, decode $\gcd(n,M)$ from the pre-transition integer $n$ and apply the corresponding bilateral gate to the spherical register.

$$
\left(\frac{19}{17},\ \frac{23}{1235},\ \frac{29}{23},\ \frac{47}{13398},\
\frac{37}{1023},\ \frac{41}{37},\ \frac{43}{2665},\ \frac{47}{602}\right).
$$

`ARGUED` Multiplication gives the two integer traces.

| Route tag | Integer trace including the halted value | Four emitted addresses |
| --- | --- | --- |
| $17$ | $510510,\ 570570,\ 10626,\ 13398,\ 47$ | $30030,\ 30030,\ 462,\ 462$ |
| $31$ | $930930,\ 33670,\ 37310,\ 602,\ 47$ | $30030,\ 910,\ 910,\ 14$ |

For uniqueness, write each active integer as $p_j a_j$, where $a_j\mid M$ is its address. The stage primes are $(17,19,23,29)$ and $(31,37,41,43)$ respectively, all distinct and coprime to $M$. Before reduction each fraction is the next integer divided by the current integer, with final numerator 47. After reduction the stage prime still divides its outgoing denominator and divides no other denominator. Exactly one fraction is enabled at each active state, and none is enabled at 47. Both runs therefore start from spherical state $-k$ with the same first address and reach spherical state $k$ and integer 47 after four ticks. The different initial integers store the route tag. The arc interpolation supplies the within-tick proper times and frame transport.

<a id="schedule-analytic-history-quarter-dwell-threshold"></a>

**Do minimum-dwell blind intervals still destroy exact identification if the history has finite Fourier bandwidth?** `MODEL` In the [three-turn experiment with minimum dwell time](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-three-turn-minimum-dwell-invisible-intervals), keep the total on each axis at $H=T/2$ and require each leg to last at least $h$. Use $0<s<1/\sqrt2$ and histories valued in $(-1,1)$. Impose the additional model restriction that the history is real analytic on a connected open interval containing the observation interval. Finite Fourier polynomials satisfy this restriction.

`ARGUED` When $0<h<T/4$, the three-turn timings still vary over an open set. By the interval-integral argument, identical phases force $f=\tilde d-d$ to be constant on a nonempty open interval. Identical terminal clocks also make $g(\tilde d)-g(d)$ constant there, with $g(x)=\sqrt{1-s^2-s^2x}-\sqrt{1-s^2+s^2x}$. Both differences are real analytic and hence constant across the entire observation interval. Thus $\tilde d=d+k$. If $d$ is nonconstant then $g'(x+k)=g'(x)$ in the interior of its range. Strict decrease of $g'$ with $|x|$ gives $k=0$. This argument uses exact data on the allowed routes and the analytic prior.

The threshold $T/4$ is attained by a degree-one Fourier example. Take $0<b<c$ and $b+c<1$, and set $d_\pm(t)=\pm c+b\cos(2\pi t/T)$. For $T/4\le h\le H$, every allowed setting with at most three turns uses a union of complete quarters. Equal axis durations remove the constant difference $2c$ from the phase. Put $u=b\cos(2\pi t/T)$. The sum of the axial clock rates is even in $d$, so its full-run integral agrees between preparations by a half-period shift. The preparation contrast in the difference of axial rates is $g(c+u)+g(c-u)$, even in $u$, with the same integral on each quarter. Every allowed setting assigns two quarters to the first axis, so this contribution to the clock difference cancels as well. The analytic histories differ by $2c$ throughout yet give identical terminal clocks and phases.
