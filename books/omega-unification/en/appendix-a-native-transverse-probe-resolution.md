# Resolution of native transverse probes

The calculations use the common preparation and probe reports from the Hopf fiber appendix. [Hopf fiber clocks](appendix-a-hopf-fiber-clocks.md)

## Stability of the native frame and the exact planar projection {#ou-fiber-native-angle-band}

`ARGUED` Use the native probes $j,k$ on two rotation-angle balls with centers the identity and the half-turn about $i$, and radii $\alpha-t,\pi-\alpha-t$. The clean box distance minimizes the largest absolute difference of the probe reports over one rotor from each ball. Write $D_{\rm nat}$ for the best distance over three-dimensional laboratory frames. For laboratory frames with one line along $i$, also consider the distance after retaining the other two coordinates of each report.

Put $\ell=\alpha-t$, $x=\alpha+t$, $h=\sin\ell$, $K=\cos\ell$, $A=\cos(\ell/2)$, $B=\sin(x/2)$, $\beta=B^2$, $C_0=\sqrt{1-\beta}$, $M=2\sin\alpha\sin t$, $N=2\cos\alpha\sin t$, and $\kappa=1+1/\sqrt2$. The positive root of $2Ba_+-h=(1-\beta-a_+^2)/\sqrt2$ is $a_+=\sqrt{1+\beta+\sqrt2 h}-\sqrt{2\beta}$. Set $S_+=1-\beta-a_+^2$ and $W=\min(N,\kappa S_+)$.

### One angle neighborhood for every admissible gap {#ou-fiber-native-all-gap-angle-neighborhood}

For $\alpha$ in an open neighborhood of $\pi/4$, the frame with azimuth $\pi/4$ about $i$ attains the exact maximum for every admissible $t>0$:

$$
D_{\rm nat}(\alpha,t)=\frac{M+W}{\sqrt2}.
$$

To extend the finite transition argument, first fix a central gap $t_0\in(t_*,\pi/4]$. The interval certificate gives the unique maximizing frame up to signs and permutations at $\alpha=\pi/4$. In this frame the balanced value is strictly below the geodesic value. The equality case of the planar reduction forces the first lift to be axial and the second to have $b_2=B$, $a_2=a_+$. The two balanced phases allocate the entire squared transverse amplitude to the smaller planar component. By continuity and compactness, the minimizing pairs for the same frame at nearby parameters approach these witnesses and their conjugates.

In the balanced neighborhoods, the first-lift replacement keeps the second lift feasible because its transverse mass is positive. The ratio $a_+/B$ exceeds $\tan(\ell/2)$ at each central witness. When $\ell=0$ the first lift is already the identity. The replacement weakly decreases the planar objective near all these witnesses. For the second lift the two phase branches descend to and ascend from the balance root at fixed $Y=b_2^2$, since $a_+<B$. At the center this strict inequality follows by testing the balance equation at $a=B$, where its residual is $1-(2+1/\sqrt2)h>0$ because $h<1/4$. The balanced value increases with $Y$, so the minimum stays at $Y=\beta$. The axial entries have strict slack since the central balanced value exceeds one.

The small-frame equalizer retains an invertible derivative in the second lift's real coordinate and transverse phase, even at the singleton endpoint. Its transverse rotation derivative is nonzero. The numerator of the axial coefficient is at least $S_+[(4+3\sqrt2)a_+-\sqrt2 B]>0$ because the central balance value is at least $(1+\sqrt2)S_+$ and $a_+/B\ge\sqrt3-\sqrt2$. Applying the signed conjugation orbit gives an upper change $-c\|\omega\|+O(\|\omega\|^2)$ for every small rotation vector $\omega$, with $c>0$ uniform near the fixed central gap. The perturbations keep the two defining cap components at their boundaries. Compactness confines maximizing frames to these neighborhoods up to signs and permutations. Thus the aligned balanced value is the full optimum near each $t_0>t_*$, including admissible $t>\pi/4$ near the singleton edge.

The finite transition gives the two branches at $t_0=t_*$. For $0<t_0<t_*$, the axial witnesses and the antisymmetric projection estimate give persistence of the geodesic branch. As $(\alpha,t)\to(\pi/4,0)$, the two native probes reconstruct the rotations with bounded inverse. A minimum report difference of $O(t)$ forces a common axial contact in the limit. The same antisymmetric estimate applies jointly there. The identity $N=S_+[1/\sqrt2+2B/(C_0+a_+)]$ shows that near zero the factor tends to $1/\sqrt2+\tan(\pi/8)<\kappa$, so $N<\kappa S_+$ for small positive gaps. A sequence of counterexamples at angles tending to $\pi/4$ would have a subsequence approaching a gap in the compact central segment $[0,\pi/4]$. The corresponding local argument excludes it, giving one angle neighborhood for all gaps. [Central frame certificate](https://github.com/the-omega-institute/trureturing-books/pull/4921) · [Finite transition and local derivatives](https://github.com/the-omega-institute/trureturing-books/pull/4906)

### The diagonal planar distance across a wider band {#ou-fiber-native-upper-diagonal-projection}

For every $\pi/4\le\alpha\le3\pi/8$ and $0<t\le\alpha$, the exact planar distance in the diagonal frame is $(M+W)/\sqrt2$. The axial and balance pairs attain the two trial values. For the lower bound, use the following definitions for lifts. Write $P_j=\operatorname{Re}w_j^2$, $Q_j=\operatorname{Im}w_j^2$, and $S_j=1-|w_j|^2$ for the real-axial complex part $w_j$ of lift $j$. Set $p=P_1-P_2$, $q=|Q_2-Q_1|$, $s=|S_2-S_1|$, $Y=b_2^2$. The planar norm times $\sqrt2$ is at least $p+q$, and

$$
p=M+S_1+S_2+2(a_1^2-A^2+Y-\beta).
$$

A strict undercut has $q<W-2(Y-\beta)\le N\le M\le p$. In this regime optimizing the transverse phase gives $p+g(s,q)$ with $g=q$ for $s\le\sqrt2q$ and $g=\sqrt{s^2-q^2}$ otherwise. This function of $s$ is nondecreasing and $\sqrt2$-Lipschitz.

The bound $W\le2\cos\alpha\cos t$ is immediate when $t\le\pi/4$. For $t>\pi/4$ use $W\le\kappa(1-\beta)$ and $K+\cos x\ge\kappa(1+\cos x)/2$. The last inequality follows on $[\pi/2,5\pi/8]$ from $\ell\le\pi/8$ and $\cos(\pi/8)>\kappa/2+(1-\kappa/2)\sin(\pi/8)$. On $[5\pi/8,3\pi/4]$, use $K\ge\cos(3\pi/4-x)$. After subtracting $\kappa/2-(1-\kappa/2)\cos x$, this is a concave function with positive endpoint values. Thus $Y_{\max}=\beta+W/2\le A^2$.

Choose the common conjugation making $a_2\ge0$ and replace the first lift by its positive axial endpoint, holding $Y$ and $Q_2-Q_1$ fixed. The required new $Q_2$ is at most $h+W-2(Y-\beta)$. The function $2\sqrt{Y(1-Y)}+2Y$ is concave, is at least $h+W+2\beta$ at $\beta$, and has the same lower bound at $Y_{\max}$ because $Y_{\max}\le A^2$. This ensures feasibility along the interval. The planar averaging bound gives $a_2^2\ge a_+^2+(3-2\sqrt2)(Y-\beta)$, and $a_+/B\ge h/(2\beta)\ge\tan(\ell/2)$. The increase $\Delta$ of $a_2^2$ on replacement is therefore at least $(\sqrt2-1)S_1$, using the lower increase $S_1\cot(\ell/2)$ of $Q_1$ when $\ell>0$. Now $p$ drops by at least $S_1+\Delta$, while $s$ can rise by at most $S_1-\Delta$ when that is positive. The drop in $p$ dominates the $\sqrt2$-Lipschitz increase of $g$. The strict undercut persists with the first lift axial.

With the first lift fixed, write $S=1-Y-a^2$, $q=|2\sqrt Y\,a-h|$. The objective $K+2Y-1+S+g(S,q)$ is concave on each of its balanced and unbalanced components in $a$. At $a=0$ it is at least $K+2Y-1+\kappa(1-Y)$, increasing in $Y$ and higher than $M+W$ at $\beta$. At $a=\sqrt{1-Y}$ it is $K+2Y-1+2\sqrt{Y(1-Y)}-h$. This concave function has endpoint values $M+N$ and $2K$ on $[\beta,A^2]$, both at least $M+W$. The largest balance root has the least $S$, and along it $dS/dY\ge-1$ as the root decreases with $Y$. Its value increases in $Y$ and gives $M+\kappa S_+$ at $\beta$. These comparisons exclude a strict undercut.

### The best planar azimuth and the additional axial readout {#ou-fiber-native-planar-azimuth-choice}

On the same band the best planar distance over azimuth is

$$
\max\left\{M,\frac{M+W}{\sqrt2}\right\}.
$$

The native azimuth zero has exact full distance $M$ because the oriented average of the two planar diagonal entries is $p\ge M$, and the geodesic witness gives the reverse bound. For $\phi\in[0,\alpha-\pi/4]$ the positive geodesic witness bounds the planar distance by $M$. For $\phi\in[\alpha-\pi/4,\pi/4]$ it gives at most $(M+N)/\sqrt2$. In the latter interval construct the balance witness at the positive first axial lift and $b_2=B$. Write $c=\cos\phi$, $s=\sin\phi$, $U=c+s$, $C=c-s$, $p=M+S$, and $q=2Ba-h$. Orient the transverse squared amplitude along the real planar component. The balance equation is $qU=(1+C)S+MC$ and the resulting value is $F_\phi=(M+(1+c)S)/U$. The positive root exists because $NU\ge MC$ there.

Implicit differentiation gives $a'=-(Up+Cq)/(2[BU+a(1+C)])$ and $F_\phi'=((1+c)S'-q)/U$. This derivative is positive exactly when $a[(1+c)p-sq]>Bq$. The left bracket equals $M(1+1/U)+S(1+c)/U>M$. Also $Bq/a\le2\beta N/(h+N)=N\tan((\alpha+t)/2)\le M$. Therefore the balance witness is bounded by its terminal diagonal value. Combining the geodesic and balance bounds proves the displayed optimum.

The factor $1/\sqrt2+2B/(C_0+a_+)=N/S_+$ increases strictly with $t$ since $B$ increases and $C_0,a_+$ decrease. Its second term starts at $\tan(\alpha/2)<1$ and ends above $\tan\alpha\ge1$, so it crosses $\kappa$ once, giving the diagonal branch switch. The native azimuth wins strictly once the factor exceeds $\kappa\cot\alpha/(\sqrt2-1)$. Such a gap exists exactly when $\cot^2\alpha<9-6\sqrt2$. At $t=\alpha$, $u=S_+/B^2$ satisfies $u+u^2/8=\cot^2\alpha$. Comparing $u$ with $2(\sqrt2-1)/\kappa$ gives this threshold. Equality in the angle test gives a tie at the singleton endpoint. At $\alpha=3\pi/8$, both azimuths tie through the diagonal geodesic branch and the native one wins once the balanced branch is smaller.

On the strictly balanced side $\kappa S_+<N$, consider an equality pair. The first-lift reduction is strict for $S_1>0$, since $\sqrt2-1>3-2\sqrt2$. When $S_1=0$ and the first lift is away from the positive axial endpoint, either $a_1>A$ or $Q_1<h$. The first condition strictly decreases $a_1^2$ on replacement, and the second strictly increases $a_2^2$. Both give a strict decrease of the phase optimum. The strict endpoint comparisons and $Y$-monotonicity then force the balance root at $\beta$. Its larger planar component already has magnitude $(M+\kappa S_+)/\sqrt2$. The transverse square must therefore lie entirely along the smaller component, in either sign, and $v$ has phase $\pi/8$ modulo $\pi/2$. Their axial maximum is

$$
Z=2\sqrt{S_+}\max\bigl\{|B\cos(\pi/8)-a_+\sin(\pi/8)|,\,
B\sin(\pi/8)+a_+\cos(\pi/8)\bigr\}.
$$

The full diagonal distance equals the planar one exactly when $Z\le(M+\kappa S_+)/\sqrt2$. If the inequality fails, compactness gives a strict excess for the full distance. At $\alpha=3\pi/8$ and $t=\arctan(7/20)$, the planar, geodesic, and axial witness values lie respectively in $(0.6081,0.6082)$, $(0.6104,0.6105)$, and $(0.6376,0.6377)$. These intervals follow by enclosing the radicals with $\sin t=7/\sqrt{449}$ and $\cos t=20/\sqrt{449}$. When the best planar value over azimuth is at least one, the full optimum for frames containing $i$ equals it, because each fixed-first-rotor witness used above has axial coordinates of absolute value at most one. This includes all singleton endpoints $t=\alpha$, where $M\ge1$.

### Cayley radius calibration for the two same-clock routes {#ou-fiber-native-cayley-angle-calibration}

In the same-clock S-arc and outer semicircle comparison, the selected Hopf connection gives relative endpoint phase $e^{-\mathrm{i}\pi R^2/(1+R^2)}$. For the Cayley calibration $R=|(\rho-1)/\rho|$, the classical RH input gives $R=1$, so the transverse reports see a half-turn. Allow the calibrated radius to range over the entire interval $|\log R|\le\eta$. The center then takes all signed axial shifts in $[-\varepsilon,\varepsilon]$, with $\varepsilon=\pi\tanh\eta$. The report rotation doubles the spinor phase and $(R^2-1)/(1+R^2)=\tanh(\log R)$, so reciprocal radii give opposite shifts of equal magnitude. [Same-clock paths and endpoint phase](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-2)

With rotation-angle budgets $r_1,r_2$ and $r_1+r_2+\varepsilon<\pi$, the union of the second balls about the shifted centers lies inside the nominal half-turn ball of radius $r_2+\varepsilon$. Use $t'=(\pi-r_1-r_2-\varepsilon)/2$ and $\alpha'=r_1+t'$ in the preceding two-branch formula when $\alpha'$ lies in its angle neighborhood. This gives a lower bound on the true union's optimal clean separation. Error boxes of radius less than half that bound are disjoint.

When $\varepsilon=0$, the union coincides with the enlarged ball.

On the geodesic branch, including the branch tie, both second axial endpoints are at offsets $\pm(r_2+\varepsilon)$ from the half-turn. They lie at distance $r_2$ from the corresponding shifted centers at offsets $\pm\varepsilon$. They therefore give the same upper bound for all frames, and the enlarged-ball optimal frame gives the matching lower bound. When $\varepsilon>0$ and the enlarged balanced branch is strictly smaller, its second minimizing lifts are nonaxial and lie on the enlarged sphere. A point of the true union on that sphere would force equality in the rotation-angle triangle inequality through an extremal shifted center. The minimizing rotation geodesic is unique at distance $r_2+\varepsilon<\pi$ and then stays axial. Thus the union excludes the enlarged balancing minimizers, and compactness makes its clean distance in that frame strictly larger.

## The octant clock kernel and suffix readings

<a id="measurement-arc-eight-octant-clock-metric"></a>

**Do a rest clock and eight octant rates determine proper time on every piecewise-constant-velocity route?** `MODEL` Fix laboratory coordinates and spatial rulers at one event. Use the signs of the three orthogonal cuts in Quantum Geometry §30.7 to calibrate eight velocities $v=s\epsilon$, with $\epsilon_i=\pm1$ and known $s>0$. Also read a clock at rest. Assume the local squared proper-time rate is given by a Lorentzian metric, $F(v)=(d\tau/dt)^2=A+2b\cdot v-v^\mathsf T C v$, with $A>0$ and $C$ symmetric positive definite. All probed velocities are timelike, so the positive clock rates determine their squares. This assumption gives the clock its physical interpretation. [§30.7 on the octant cuts](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md)

::: {.theorem #thm-ou-octant-clock-kernel title="Invisible perturbations of the eight squared clock rates" lean="D5/S3/Observer/Tomography/OctantClockKernel.octant_clock_kernel_and_two_axis_recovery"}
In fixed coordinates, let $\Delta F(v)=a+2b\cdot v-v^{\mathsf T}Cv$ be the difference of two squared clock rates, where $a\in\mathbb R$, $b\in\mathbb R^3$, and $C$ is a real symmetric $3\times3$ matrix. Fix $s\ne0$. The readings at rest and at all eight velocities $v=s(\pm1,\pm1,\pm1)$ vanish if and only if $a=0$, $b=0$, and $C$ is diagonal with trace zero. Those nine readings together with $\Delta F(se_1)$ and $\Delta F(se_2)$ vanish if and only if all ten coefficients vanish.
:::

::: proof
The rest reading gives $a$. Summing the eight corner readings against each single sign and each product of two signs isolates the three drift components and the three mixed entries of $C$. The unweighted sum determines the trace. Conversely, each squared coordinate at a corner equals $s^2$, so every traceless diagonal perturbation vanishes there. Its two axis readings are $-s^2 C_{11}$ and $-s^2 C_{22}$. Since $s\ne0$ and the trace vanishes, these readings both vanish precisely when every diagonal entry does. The full proof is checked by the Lean kernel.
:::

`ARGUED` Average the eight values $F(s\epsilon)$ with equal weights. The constant term is $A-s^2\operatorname{tr}C$. Weighting by $\epsilon_i$ gives $2s b_i$, and weighting by $\epsilon_i\epsilon_j$ ($i\ne j$) gives $-2s^2 C_{ij}$. Weighting by the product of all three signs gives zero, providing a consistency check. The rest clock gives $A$, leaving exactly the two-dimensional space of traceless diagonal perturbations invisible. Additional readings at $v=s e_1,s e_2$ give $C_{ii}=(A+2s b_i-F(s e_i))/s^2$ for $i=1,2$. The trace gives the third entry. Any single extra fixed velocity adds only one linear condition on the two missing degrees of freedom. A sufficiently small nonzero perturbation near a positive definite spatial matrix still preserves all measured values. Two extra velocity settings are therefore necessary and sufficient for recovery of the local metric components.

Constant coefficients turn this distinction into a test on paths with common endpoint events. Take $A=1,b=0,C=\operatorname{diag}(1+\delta,1-\delta,1)$, with $|\delta|<1$ and $0<s<1/\sqrt3$. The rest clock and each of the eight directional rates agree across this family. For routes using only the measured velocities, these constant coefficients give elapsed proper time by summing the measured rates times the known durations. Now choose velocities outside the original eight. Over laboratory duration $T$, one route travels at $s e_1$ for $T/2$ and returns at $-s e_1$ for $T/2$. The other makes the corresponding round trip on the $e_2$ axis. Their proper times are $T\sqrt{1-(1+\delta)s^2}$ and $T\sqrt{1-(1-\delta)s^2}$. These agree at $\delta=0$ and differ at every $\delta\ne0$. The endpoint events and total laboratory time already match. Changing the observation directions detects spatial anisotropy that all eight original rates missed.

- <a id="mirror-arc-common-endpoint-clock-reconstruction"></a> [Can terminal clocks recover when a direction slowed down along the way?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-common-endpoint-clock-reconstruction)

- <a id="mirror-arc-octant-clock-optimal-diagonal-recovery"></a> [Which two extra clock directions minimize the error in the diagonal metric components?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-octant-clock-optimal-diagonal-recovery)
- <a id="mirror-arc-prime-clock-octant-design-frequency"></a> [Do conjugate zeros and orthogonal directions supply the same information in a two-clock metric calibration?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-prime-clock-octant-design-frequency)
- <a id="mirror-arc-all-half-route-clock-equivalence"></a> [If the first-axis half of the run may be split into many pieces, what can all common-endpoint routes still miss?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-all-half-route-clock-equivalence)
- <a id="mirror-arc-clifford-common-endpoint-clock-carrier"></a> [Can two-axis clock routes run on a Clifford torus and return to the same Hopf fibre?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-clifford-common-endpoint-clock-carrier)

- <a id="mirror-arc-clifford-one-two-turns-clock-and-transport"></a> [Can equal clock readings and equal transport each occur separately for routes with one and two right-angle turns?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-clifford-one-two-turns-clock-and-transport)

- <a id="mirror-arc-common-endpoint-phase-noise"></a> [With finite phase precision, how accurately can exchanging two short arcs recover a local metric history?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-common-endpoint-phase-noise)

- <a id="mirror-arc-joint-clock-hopf-phase-history"></a> [Can a returning clock and horizontal transport on the same Hopf fibre together identify the full history?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-joint-clock-hopf-phase-history)

- <a id="mirror-arc-clifford-two-turn-algebraic-witness"></a> [What are the calibrated clock and phase gaps for one and two right-angle turns?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-clifford-two-turn-algebraic-witness)

- <a id="mirror-arc-finite-grid-three-turn-reconstruction"></a> [With finitely many time bins, which terminal phases recover the average metric differences between bins?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-finite-grid-three-turn-reconstruction)

- <a id="mirror-arc-clifford-clock-quadratic-invisibility"></a> [Does exact identification from common-endpoint clocks and phases guarantee uniform accuracy with finite precision?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-clifford-clock-quadratic-invisibility)

- <a id="mirror-arc-three-turn-clock-and-phase-sufficiency"></a> [How many right-angle turns must a common-endpoint experiment allow to identify every continuous nonconstant metric history?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-three-turn-clock-and-phase-sufficiency)

- <a id="mirror-arc-prime-square-one-two-turn-holonomy"></a> [Can the horizontal phase difference between one and two right-angle turns identify prime-power frequencies in the height limit for each fixed integer frequency?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-prime-square-one-two-turn-holonomy)

- <a id="mirror-arc-three-turn-minimum-dwell-invisible-intervals"></a> [If the probe must dwell on each axis before it can turn, which times still allow reconstruction of metric differences?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-three-turn-minimum-dwell-invisible-intervals)

- <a id="mirror-arc-three-turn-rational-band-calibration"></a> [Which even harmonics can three right-angle turns reveal when their timings are rational?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-three-turn-rational-band-calibration)

- <a id="mirror-arc-complement-recovers-missing-phase-bin"></a> [When can a missing route record be recovered with its full terminal phase?](ch03-s04-s08-s01-spectral-loops-and-gate-order.md#spectral-complement-recovers-missing-phase-bin)

- <a id="mirror-arc-complementary-visibility-prime-frequency"></a> [How can a prime-power signal survive after complementary routes erase the sign of each individual transport phase?](ch03-s04-s08-s01-spectral-loops-and-gate-order.md#spectral-complementary-visibility-prime-frequency)

- <a id="mirror-arc-four-route-fourth-order-prime-harmonic"></a> [Can a change in route weights move the first angle-dependent prime-power signal from second to fourth order?](ch03-s04-s08-s01-spectral-loops-and-gate-order.md#spectral-four-route-fourth-order-prime-harmonic)

- <a id="mirror-arc-native-gate-right-turn-clock-reunion"></a> [Can native bilateral gates make one and two right-angle turns reunite with equal clocks after four ticks?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-native-gate-right-turn-clock-reunion)

- <a id="mirror-arc-four-native-ticks-horizontal-hopf-phase"></a> [What round Hopf-transport difference remains when the two four-tick native routes reunite?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-four-native-ticks-horizontal-hopf-phase)

- <a id="mirror-arc-clifford-path-sum-depends-on-route-measure"></a> [Do equal-budget arcs on the same compact torus with the same endpoint determine a unique normalized path sum?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-clifford-path-sum-depends-on-route-measure)

- <a id="mirror-arc-all-diagonal-trigram-right-turn-reunions"></a> [Which trigrams allow four-tick right-angle reunion anywhere on the continuous sphere of starting states?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-all-diagonal-trigram-right-turn-reunions)

- <a id="mirror-arc-same-clock-one-two-turn-spin-readout"></a> [Under which spin observations do two right-angle routes with equal clocks remain equivalent?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-same-clock-one-two-turn-spin-readout)

- <a id="mirror-arc-native-four-tick-fractran-address-trace"></a> [Can one integer FRACTRAN program actually emit both four-tick reunion routes?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-native-four-tick-fractran-address-trace)

- <a id="mirror-arc-analytic-history-quarter-dwell-threshold"></a> [Do minimum-dwell blind intervals still destroy exact identification if the history has finite Fourier bandwidth?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-analytic-history-quarter-dwell-threshold)

- <a id="mirror-arc-phase-grid-sharp-minimax-error"></a> [What is the exact worst-case error for each bin average relative to a reference?](ch03-s04-s08-s01-spectral-loops-and-gate-order.md#spectral-phase-grid-sharp-minimax-error)

- <a id="mirror-arc-native-reunion-sign-tag-visibility"></a> [Why can two coherent native arcs show no fringe after their detection records are pooled?](ch03-s04-s08-s01-spectral-loops-and-gate-order.md#spectral-native-reunion-sign-tag-visibility)

- <a id="mirror-arc-four-tick-single-shot-prime-tag"></a> [Can one random detection per zero ordinate retain the prime-power limit of a four-tick interferometer?](ch03-s04-s08-s01-spectral-loops-and-gate-order.md#spectral-four-tick-single-shot-prime-tag)

- <a id="mirror-arc-all-bilateral-native-right-turn-reunions"></a> [Which of the 64 bilateral addresses can form a right-angle reunion on $S^3$ when the two trigrams may differ?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-all-bilateral-native-right-turn-reunions)

<a id="measurement-arc-eight-suffixes-distinguish-native-operators"></a>

**If the unknown operator is generated by native gates, how many fixed scalar suffix-trace readings are necessary?** `MODEL` In the [suffix-trace experiment](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-native-suffix-traces-compose) the candidates are $U=T(l,r)$ for signed Hurwitz units $l,r$, with simultaneous negation giving the same operator. Select the representative whose first nonzero coordinate of $l$ is positive. This gives $12\cdot24=288$ candidates. Starting from identity, left multiplication by each native gate followed by this normalization gives $1,64,222,1$ operators at minimum word lengths $0,1,2,3$ respectively. Each setting reads the four-dimensional real trace, and all suffixes are fixed in advance.

`ARGUED` Encode a negative sign as zero and a positive sign as one. Read the six bits from most to least significant in the order of the left $i,j,k$ followed by the right $i,j,k$ coordinates. The integer reading for candidate $U$ and suffix $(\sigma,\tau)$ is

$$
v_U(\sigma,\tau)=(l_0-\sigma\cdot\operatorname{Im}l)(r_0-\tau\cdot\operatorname{Im}r).
$$

Using the indices $5,12,19,30,32,42,49,63$ in this order gives $7,27,73,111,161,240,270,288$ distinct reading vectors at the successive prefixes. Eight settings therefore suffice. The closest two vectors have maximum coordinate difference one, so per-reading absolute error strictly below $1/2$ permits recovery by rounding.

`ARGUED` The lower bound is reproducible by the following finite integer check. For each pair of distinct rows $(U,U')$, form the 64-bit mask whose bit $j$ is set when $v_U(j)\ne v_{U'}(j)$. Deduplication leaves 7649 masks. Discard any mask that properly contains another, leaving 5800. A suffix set distinguishes all candidates precisely when its bit mask has nonzero bitwise intersection with every retained mask. Any nonempty set can be translated by bitwise exclusive-or to move one index to zero. Flipping the corresponding imaginary coordinates on each side permutes the candidate rows, and simultaneous negation when renormalizing $l$ preserves the products. It thus suffices to check seven-element sets containing index zero. Removing masks already hit by that index leaves 2389. Enumerate the six-element subsets of $\{1,\ldots,63\}$ and augment each by zero. Of the $\binom{63}{6}=67945521$ sets tested, zero hit all remaining masks. Eight is therefore minimal for nonadaptive exact identification of the native operators with this instrument.

<a id="measurement-arc-seven-observer-selected-native-suffixes"></a>

**How many trials can an observer save in the worst case by choosing the next gate after reading the previous result?** `MODEL` Use the [native suffix-trace table](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-eight-suffixes-distinguish-native-operators). The unknown operator is fixed across repeated preparations and belongs to the same set of 288. Prepare anew on each trial, append one chosen suffix and read one exact integer. The observer may choose the next setting from the readings already obtained. Costs count complete trace settings, each with its required basis preparations.

`ARGUED` Seven settings suffice. Start at index zero. Subsequently, for each suffix partition the remaining candidates by their predicted readings and sort the nonempty group sizes in descending order. Consider suffixes with at least two groups. Select the lexicographically smallest size list, breaking ties by the smallest suffix index. Keep the group matching the actual reading and repeat until one candidate remains. Direct application to the integer table yields $2,0,30,64,116,60,16$ leaves at depths $1,2,3,4,5,6,7$ respectively, covering all 288 operators. Under a uniform prior this strategy uses $1400/288=175/36$ trials on average.

For the lower bound let $F(S,d)$ record whether the set $S$ can be distinguished within $d$ additional trials. A singleton gives true. At $d=0$ a set of size at least two gives false. Otherwise test each column for a split into at least two nonempty groups for which every group has $F(\cdot,d-1)$ true. Each column has at most seven integer outcomes, so $|S|>7^d$ gives false immediately. Memoizing by the candidate bit set and remaining depth reproduces the check. Sign-flip symmetry permits first index zero. The first readings $-4,-2,-1,0,1,2,4$ have group sizes $1,16,64,126,64,16,1$. With five further trials their feasibility values are respectively true, true, true, false, true, true, true. The zero-reading branch rules out total depth six. Seven is therefore the adaptive worst-case optimum, saving one setting relative to fixing all suffixes in advance.
