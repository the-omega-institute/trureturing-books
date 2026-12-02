# D.5.18 Equal-clock routes and radial shell measurements

## D.5.18.1 Onboard clocks, first arrivals and route memory {#route-shell-equal-clock-reunions}

<a id="route-shell-quarter-equal-clock-onboard-turn"></a>

**One quadrant and two quadrants can reunite at the same place and laboratory time with equal clock readings. Where does the same next instruction take them?** `MODEL` Use the static product spacetime $dt^2-R^2ds^2_{S^3}$ with $c=1$ and $R=2/\pi$, so each great-circle quadrant has length one. Use the [two-route clock calibration](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-proper-time-spacetime-routes) to travel from $1$ to $i$. On the direct route wait at rest for $9/4$, then traverse one leg at speed $12/13$. On the broken route traverse two legs via $j$ at speed $3/5$, allowing an instantaneous change of direction at the corner. Both arrive at laboratory time $10/3$. The direct clock records $9/4+(13/12)(5/13)=8/3$ and the broken clock records $(10/3)(4/5)=8/3$. This calibration specifies the speeds and the wait.

`ARGUED` First use a directed pointer parallel transported by the spatial Levi-Civita connection. Along a quadrant $x\to y$, the initial tangent $y$ becomes $-x$, and directions perpendicular to both $x,y$ stay fixed. An initial pointer $j$ reaches $i$ as $j$ by the direct route. The first leg of the broken route sends it to $-1$, and the second keeps it there. From the reunion point $i$, direct each traveler along the carried pointer through the same central angle $\theta$. The endpoints are
$$
x_{\rm direct}=i\cos\theta+j\sin\theta,\qquad
x_{\rm via}=i\cos\theta-1\sin\theta .
$$
One further quadrant takes the travelers to $j$ and $-1$, two positions represented by orthogonal unit vectors. An external frame instructing both travelers to reach the same target $j$ takes both there. The reference frame of the command is an experimental choice.

More generally, an initial unit pointer $a i+b j+d k$ reaches $i$ as $-a+bj+dk$ and $-b-aj+dk$ on the two routes. Their dot product is $d^2$. After the common onboard command the terminal dot product is $\cos^2\theta+d^2\sin^2\theta$. For $\sin\theta=0$ every pointer gives the same position. At other angles exactly the two oriented pointers $+k,-k$ do so. The pointer $j$ gives the right angle above. This calculation uses round parallel transport. Whenever the two geometric endpoints differ, a deterministic controller that reproduces both must distinguish the two states at $i$, for example using the carried direction or a route bit. A fixed native gate word on $i$ gives one signed output. For the quadrant with initial pointer $j$, selecting native address $65$ on the direct branch and $10$ on the broken branch reproduces the signed endpoints $j$ and $-1$. From $i$, native words produce endpoints within the 24 signed Hurwitz units. The continuous arcs and their timing belong to the geometric model.

<a id="route-shell-quarter-rest-to-rest-gyro"></a>

**When the travelers stop before changing direction, can torque-free gyroscopes still disagree at an equal-clock reunion?** `MODEL` In the [one-leg and two-leg experiment](#route-shell-quarter-equal-clock-onboard-turn), apply longitudinal acceleration along each guided route, reaching rest at every change of direction. In the static spacetime let $e_0$ denote the unit time direction of the stationary observers and $e$ the great-circle tangent for unit spatial arclength. At rapidity $\eta$ the four-velocity and longitudinal comoving axis are
$$
U=\cosh\eta\,e_0+\sinh\eta\,e,\qquad
E=\sinh\eta\,e_0+\cosh\eta\,e.
$$
Since $e$ is parallel along the great circle, $\nabla_U U=\dot\eta E$ and $\nabla_U E=\dot\eta U$, with dots denoting proper-time derivatives. Transverse spatial axes parallel along the arc also undergo Fermi–Walker transport. When the leg begins and ends at rest, $E$ agrees with the local spatial tangent at each end. The torque-free gyroscope thus realizes spatial parallel transport between the two rest frames. Changing guides at zero velocity without an angular impulse on the gyroscope lets these rest-to-rest transfers compose.

`ARGUED` An equal-clock schedule exists with finite thrust. On each unit leg accelerate at constant proper acceleration $a$ up to rapidity $\eta>0$, then decelerate with the same magnitude to rest. Taking $a=2(\cosh\eta-1)$ gives length one. The laboratory duration is $\coth(\eta/2)$ and the proper duration is $2\eta/a$. Their difference is
$$
d(\eta)=\frac{\sinh\eta-\eta}{\cosh\eta-1}.
$$
It increases strictly since the sign of its derivative is that of $\eta-2\tanh(\eta/2)>0$. On each of the two broken-route legs use $\eta=\log2$. Each takes three units of laboratory time with $a=1/2$. On the direct route use the unique rapidity satisfying $d(\eta_*)=2d(\log2)$. It lies between $\log4$ and $\log5$, so the moving time is below $5/3$. Spend the remainder at rest. At $T=6$ both clocks read $8\log2$. All proper acceleration magnitudes stay below $16/5$, velocities are continuous, and accelerations can change discontinuously at switches. The initial axis $j$ arrives at $i$ as $j$ and $-1$ respectively, now comparable in the same rest frame.

<a id="route-shell-quarter-equal-clock-thrust-threshold"></a>

**How early can equal proper times be achieved if both routes obey the same thrust cap?** `MODEL` In the [rest-to-rest great-circle experiment](#route-shell-quarter-rest-to-rest-gyro), bound the proper acceleration magnitude by $A>0$, travel forward a unit distance on each leg and allow waiting. Put $b=1+4/A$ and $w_A=1/\sqrt b$. For $0<w\le w_A$, let $w$ be the hyperbolic tangent of half the cruise rapidity. A unit leg accelerating at $A$, cruising, and braking at $A$ has laboratory duration and clock loss
$$
t(w)=\tfrac12(w^{-1}+bw),\qquad L(w)=bw-(b-1)\operatorname{atanh}w.
$$
Write $D=L(w_A)$ and let $w_*$ be the unique solution of $L(w_*)=D/2$ in $(0,w_A)$. The earliest equal-clock reunion is $T_*=w_*^{-1}+bw_*$. For example, at $A=1/2$ the fastest two-leg trip takes $6$ laboratory units. Matching the clock on the single leg requires at least approximately $9.52780$.

`ARGUED` Parametrize a unit leg by arclength $x$. The rapidity obeys $|d\cosh\eta/dx|\le A$ and rest at both ends gives $\cosh\eta(x)\le1+A\min(x,1-x)$. Driving at this envelope minimizes moving time and maximizes clock loss, giving $\sqrt b$ and $D$. To minimize loss at prescribed duration set $g=1/v$. Moving time is $\int g\,dx$, and the loss is $\int h(g)\,dx$ with $h(g)=g-\sqrt{g^2-1}$ strictly convex and decreasing. For a positive multiplier $\lambda$, the pointwise minimum of $h(g)+\lambda g$ occurs at the larger of the reciprocal envelope speed and the constant reciprocal cruise speed. Choose the same multiplier for every leg so that motion uses all the allotted time. This achieves the global minimum. At cruise rapidity $\eta$ the ramps cover total length $2(\cosh\eta-1)/A$, taking laboratory time $2\sinh\eta/A$ and proper time $2\eta/A$. Adding the remaining cruise distance gives the displayed formulas.

At total time $T\ge n\sqrt b$, the minimum clock loss for $n$ legs is $nL(w)$ with $t(w)=T/n$. The maximum is $nD$. Increasing $w$ continuously to $w_A$ and spending the saved time at rest realizes all intermediate losses. The two-leg minimum decreases strictly from $2D$ to zero and first meets the single-leg interval at $D$. At the threshold the single leg takes maximum loss with waiting, and the two legs use identical minimum-loss cruises. At later times both routes may add the same wait.

<a id="route-shell-quarter-signed-midpoint-and-two-probes"></a>

**Can the continuation locate an unknown waypoint on the two equal-clock routes?** `MODEL` In the [two-route clock calibration](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-proper-time-spacetime-routes), replace the waypoint $j$ by $m=bj+ck$, with $b^2+c^2=1$. Set the departure pointer to $+i$. From the reunion at $i$ follow each carried pointer through a quadrant. The direct path ends at $-1$ and the broken path at $-m$. Indeed $i$ stays fixed on $1\to m$ and turns from the starting tangent $i$ into $-m$ on $m\to i$. An oriented endpoint reading on the broken route recovers both signed coordinates.

`ARGUED` For an instrument reading only the dot product of the two terminal positions, let $n=i\times m=bk-cj$ and let $a$ be the initial unit pointer. The relative transport is a quarter-turn around $n$, so a continuation through angle $\theta$ gives
$$
D_a=\cos^2\theta+\sin^2\theta\,(a\cdot n)^2 .
$$
Every such reading agrees for $m$ and $-m$. In a registered $j,k$ plane, two planar probes suffice to recover the unoriented line. Write $n=j\cos\phi+k\sin\phi$. For $\sin\theta\ne0$ set $u_a=2(D_a-\cos^2\theta)/\sin^2\theta-1$. The probes $a=j$ and $q=(3j+4k)/5$ give
$$
\cos(2\phi)=u_j,\qquad \sin(2\phi)=(25u_q+7u_j)/24 .
$$
A single probe has a reflection ambiguity. A second perpendicular probe only changes the sign of the same doubled-angle cosine. The rational oblique probe measures the missing independent component.

- <a id="mirror-reunion-study-station-spectrum"></a> [Three-station clock calibration and spectral drift](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-field-three-station-rate-inversion)
- <a id="mirror-reunion-study-tidal-shear"></a> [Static clock rates and tidal shear along a route](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-field-clock-rate-and-curvature)
- <a id="mirror-reunion-study-orthogonal-readouts"></a> [Orthogonal apertures, returns and transported directions](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-field-accelerometers-and-aperture)
- <a id="mirror-reunion-study-coherent-winding"></a> [Coherent midpoint amplitudes and winding](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-midpoint-direction-and-winding)
- <a id="mirror-reunion-study-parity-loss"></a> [Spectral parity, lost modes and finite-trial evidence](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-midpoint-zero-clock-spectrum)
- <a id="mirror-reunion-study-prime-responses"></a> [Prime-power signals on the circle and four directions](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-midpoint-window-and-sampling)

<a id="route-shell-quarter-midpoint-three-first-arrivals"></a>

**Can receivers locate the side of the equator visited by the broken route using a single flash?** `MODEL` Use the static round product spacetime of radius $R$, with $c=1$. Let the waypoint be $m=bj+ck$. Start with pointer $+i$, continue from the reunion at $i$ through a known angle $0<\theta\le\pi/2$, and emit a flash at $x=i\cos\theta-m\sin\theta$. Receivers at $j,-j,k$ share a clock origin. The emission time is unknown. The earliest light signal follows a shortest great-circle arc. Write $s=\sin\theta$ and let $t_0$ be the emission time plus $R\pi/2$. The three first arrivals are
$$
t_j=t_0+R\arcsin(bs),\quad t_{-j}=t_0-R\arcsin(bs),\quad t_k=t_0+R\arcsin(cs).
$$
The first pair averages to $t_0$, giving $b=\sin((t_j-t_0)/R)/s$ and $c=\sin((t_k-t_0)/R)/s$. The single flash determines the oriented waypoint.

`ARGUED` On the full real equatorial circle, an unknown common time shift leaves any two fixed receivers with one continuous time difference $D(m)$. The difference $D(m)-D(-m)$ changes sign after half a turn, so at least one antipodal pair gives the same data. The three receivers above attain the minimum. If each timestamp has absolute error at most $\eta$, the errors $u,v$ in the two baseline-corrected times satisfy $|u|\le\eta,\ |u|+|v|\le2\eta$. Indeed the sum of the absolute half-difference and absolute half-sum of the first two timestamp errors is at most $\eta$. Since sine is $1$-Lipschitz, the raw reconstruction has Euclidean error at most $2\eta/(R\sin\theta)$ in the $(b,c)$ plane. For a fixed timing resolution the directional uncertainty grows at small continuation angles.

<a id="route-shell-quarter-receiver-first-prime"></a>

**How can a measurable route difference after equal-clock reunion be coupled to the prime spectrum?** `MODEL` Keep $R=2/\pi$. Follow the carried pointers $j,-1$ from $i$ through the same angle $\theta\in[0,\pi/2]$ and flash from both endpoints at the same laboratory time. A stationary receiver at $j$ lies at central angles $\pi/2-\theta$ and $\pi/2$ from the sources. Its first-arrival lag is $\delta=R\theta$. Store both timestamps, then use a shared phase reference to prepare two equal-amplitude coherent channels arriving together at a combiner. Convert the timestamp difference to a phase difference $\Gamma\delta$ with calibrated unit gain. The readout apparatus supplies this coupling.

`ARGUED` Use the signed ordinates $\gamma$ in the book's [classical critical-line result](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh). Draw $\Gamma$ independently in each trial and use the same draw in both channels. Give each entry, counted with multiplicity, probability $1/[Z(1+\gamma^2)]$, where $Z=\sum_\gamma(1+\gamma^2)^{-1}$. With $F(u)=\mathbb E\cos(\Gamma u)$, the balanced combiner gives dark-port probability $P(\theta)=(1-F(R\theta))/2$. The [slope jump in the explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) gives $F'(\log m+)-F'(\log m-)=\Lambda(m)/(Z\sqrt m)$. The scan covers $0\le R\theta\le1$ and $\log2<1<\log3$. Its unique interior prime-power corner satisfies
$$
\theta_0=\tfrac{\pi}{2}\log2,\qquad P'(\theta_0+)-P'(\theta_0-)=-\frac{R\log 2}{2Z\sqrt2}.
$$
Every finite zero table gives a smooth cosine sum. Inferring the corner from finite differences requires bounds on the omitted spectrum and the measurement errors.

<a id="route-shell-arc-same-path-memory-different-clocks"></a>

**Do the same equatorial displacement, path records and fringes fix the elapsed time on a moving clock?** `MODEL` In a flat laboratory send two clocks from the same event along mirror-image routes. They must reach coordinates $\pm d$ at laboratory time $T/2$, with $d=(3/5)cT/2$, and return to the origin at $T$. Compare two speed schedules. In the first, travel out at $3c/5$ throughout the first half, then retrace the path. In the second, travel out at $4c/5$ for $7/8$ of the first half and back inward at that speed for the remaining $1/8$. Retrace this schedule in reverse order during the second half. Both reach the prescribed midpoints since $(7/8-1/8)(4/5)=3/5$. Allow ideal instantaneous turns. Within either schedule the two clocks agree. Compared with a stationary laboratory clock, their proper time is $4T/5$ in the first schedule and $3T/5$ in the second.

`ARGUED` Use a separate coherent preparation to read the path memory. In both settings assign equal path amplitudes and the pure record states $d_0=(1,0)$ and $d_1=(3/5,4/5)$. Match all other degrees of freedom and scan a calibrated relative phase $\phi$. The balanced bright-port probability is $(1+(3/5)\cos\phi)/2$ in both settings. With equal path priors, optimal discrimination using only the record has success probability $(1+\sqrt{1-|\langle d_0,d_1\rangle|^2})/2=9/10$. Within each setting any common phase proportional to elapsed proper time cancels from the arm difference. The laboratory clock comparison resolves the change of $T/5$ between settings. The fringe and the two record states give identical statistics. Clock comparison, path marking and final recombination are independently specified parts of this experiment.

## D.5.18.2 Radar echoes, shell volume and rotation {#route-shell-radial-echoes}

<a id="route-shell-arc-regional-clocks-radar-and-volume"></a>

**If stationary clocks and radar echoes agree at three spherical stations, do the enclosed shells have equal proper volumes?** `MODEL` On $1\le r\le3$ use the static metric $N(r)^2dt^2-A(r)^2dr^2-r^2d\Omega^2$, with $c=N(1)=1$. The sphere area $4\pi r^2$ calibrates the stations' positions. On slices orthogonal to the stationary observers the shell volume is $V=4\pi\int_1^3 A r^2\,dr$. The source clock at $r=1$ records the round-trip time $T(r)=2\int_1^r A/N\,dr$ for radial reflection. This kinematic comparison leaves the stress tensor and gravitational field equations unspecified.

`ARGUED` Set $p=(r-1)(r-2)(r-3)$, $P=p^2$ and $W=1+P'/8$. With $u=r-2$ we have $p=u^3-u$. On this shell $|p|\le1$, $|p'|\le2$ and $W\ge1/2$. Compare $(N,A)=(1,1)$ with $(1,W)$. All stationary clocks tick at unit rate. Their radar times differ by $P(r)/4$, which vanishes at all three stations $r=1,2,3$. At $r=3/2$ the two radar times are $1$ and $265/256$. Integration by parts gives the volume of the second shell minus the first as
$$
\tfrac{\pi}{2}\int_1^3 r^2P'(r)\,dr=-\pi\int_1^3 rP(r)\,dr=-32\pi/105 .
$$
A third choice, $(N,A)=(1+P,1+P)$, gives the original radar time $2(r-1)$ at every radius and a stationary clock rate of $73/64$ at $r=3/2$. A physical law relating the arc body's unit budget to regional clock rates and volume would require further conditions fixing $N,A$.

<a id="route-shell-arc-shell-volume-from-grazing-returns"></a>

**Can stations confined to the outer sphere measure the difference in shell volumes?** `MODEL` Take the ultrastatic metric $dt^2-A(r)^2dr^2-r^2d\Omega^2$ with continuous $A>0$ and $a\le r\le B$, where $a>0$. Synchronize clocks on the outer sphere. Label an inward ray by the angle $\alpha$ to the inward radial direction at launch, giving impact parameter $b=B\sin\alpha$. Record its first return to the entire outer sphere, allowing a different station to receive it. Use $a\le b<B$. The turning radius is $r=b$. Conservation of angular momentum and the null condition give the time for both legs,
$$
T(b)=2\int_b^B\frac{A(r)r}{\sqrt{r^2-b^2}}\,dr .
$$
With $x=b^2$ and $y=r^2$ this is an Abel transform. Integrating once more with the same kernel gives
$$
Q(x)=\int_x^{B^2}\frac{T(\sqrt z)}{\sqrt{z-x}}\,dz
=\pi\int_x^{B^2} A(\sqrt y)\,dy ,
$$
since the product of the two square-root kernels integrates to $\pi$ over $x<z<y$.

`ARGUED` To measure shell volume, keep the reconstruction in integral form. Integrate $V=2\pi\int_{a^2}^{B^2}\sqrt{x}\,A(\sqrt x)\,dx$ by parts and interchange the integrations to obtain
$$
V=\int_a^B 4b\left[\frac{a}{\sqrt{b^2-a^2}}+\arccos(a/b)\right]T(b)\,db .
$$
The weight is positive and its inner-endpoint singularity is integrable. If the timing error is at most $\epsilon$ over the entire scan, the volume error is at most $[2B^2\arccos(a/B)+2a\sqrt{B^2-a^2}]\,\epsilon$. The coefficient is the integral of the weight. This experiment specifies the ultrastatic metric ansatz and launch angles. Finite radial echo measurements at selected stations give less information. [Abel transforms in spherical geometry](https://arxiv.org/abs/1702.07625)

<a id="route-shell-arc-shell-volume-and-local-noise"></a>

**How does the same timing error affect shell volume and the local radial ruler?** `MODEL` In the [grazing return experiment](#route-shell-arc-shell-volume-from-grazing-returns) take $1\le r\le3$, write $x=b^2$, $f(x)=A(\sqrt x)$ and denote the return curve by $Y(x)=T(\sqrt x)$. Assume absolute timing error at most $\epsilon$ at every $x\in[1,9]$. The shell volume applies an integrable positive weight to $Y$, giving error linear in $\epsilon$. The local ruler comes from differentiating $Q(x)=\int_x^9 Y(z)/\sqrt{z-x}\,dz$, with $f=-Q'/\pi$.

`ARGUED` Suppose $|f(x)-f(y)|\le M|x-y|^\alpha$, $0<\alpha\le1$. Estimate $f(x)$ on $[x,x+h]$ by $[Q(x)-Q(x+h)]/(\pi h)$, using a backward interval near the right endpoint. For $0<h\le4$ the total error is at most
$$
\frac{M h^\alpha}{\alpha+1}+\frac{4\epsilon}{\pi\sqrt h}.
$$
Averaging over the interval gives the first term. The positive part of the signed noise kernel integrates to $2\sqrt h$ on the initial interval of length $h$. Its negative part on the remaining interval has absolute integral at most $2\sqrt h$. Division by $\pi h$ gives the noise term. Taking $h=(\epsilon/M)^{1/(\alpha+1/2)}\le4$ gives the uniform error order $M^{1/(2\alpha+1)}\epsilon^{2\alpha/(2\alpha+1)}$.

This small-noise order is optimal over the stated class. Add the interior bump $Mh^\alpha(1-|x-x_0|/h)_+^\alpha$ to the constant ruler $f=1$. Positivity and the Hölder bound hold. Its timing perturbation is bounded by $2\sqrt{2h}\,Mh^\alpha$, by integrating the square-root kernel over an interval of length $2h$. Choose $h$ so that the bound equals $2\epsilon$. The midpoint of the two return curves is an admissible measurement for either ruler, while the rulers differ by $Mh^\alpha$ at $x_0$. Both reconstructions use linear operations. The observable determines their different sensitivities to timing errors.

<a id="route-shell-arc-shell-finite-ray-volume"></a>

**Do any finitely many grazing rays added to the radial stations determine shell volume exactly?** `MODEL` Use the ultrastatic shell $1\le r\le3$. Measure return times at finitely many launch parameters $1\le b\le3$ and allow any finite set of radial reflector stations. Label each station by areal radius. All stationary clock rates are known to be one. The target is the volume for an arbitrary smooth positive ruler $A(r)$.

`ARGUED` Choose an open interval $I$ whose closure lies between $1$ and the smallest specified launch parameter or reflector radius strictly greater than $1$. Use $3$ as the upper limit if the list is empty. Perturb $A$ only on $I$. Every sampled grazing ray with $b>1$ turns before reaching $I$. The sampled radial returns see only the integral of the perturbation. Even if $b=1$ is included, its weight contributes just $w(r)=r/\sqrt{r^2-1}$ up to a known factor. Let $\chi$ be a smooth nonnegative function compactly supported inside $I$ and positive on an open subinterval. In the weight $\chi\,dr$ project $r^2$ orthogonally onto $\mathrm{span}(1,w)$ and call the residual $g$. The functions $1,w,r^2$ are linearly independent on each such interval. An identity would extend analytically to $r>1$, and the divergence as $r\downarrow1$ first forces the coefficient of $w$ to vanish. Hence
$$
\int \chi g\,dr=\int w\chi g\,dr=0,\qquad
\int r^2\chi g\,dr=\int \chi g^2\,dr>0 .
$$
Change $A=1$ to $1+\lambda\chi g$ for sufficiently small $\lambda>0$ to preserve positivity. Every measured travel time is identical, and the volume increases by $4\pi\lambda\int\chi g^2\,dr$. The finite measurements here give only the return times labelled by launch angle. Continuous angular scanning gives the [volume integral](#route-shell-arc-shell-volume-from-grazing-returns).

<a id="route-shell-arc-shell-positive-energy"></a>

**Which boundary data determine the interior of the [equal-clock shell](#route-shell-arc-regional-clocks-radar-and-volume) when gravitational field equations are imposed?** `MODEL` Use a smooth static spherically symmetric metric with $G=c=1$ and zero cosmological constant. Let $\rho$ and $p_r$ denote energy density and radial pressure in the static orthonormal frame. With $m(r)=r(1-A^{-2})/2$, the Einstein equations give
$$
m'=4\pi r^2\rho,\qquad (\log(NA))'=4\pi r A^2(\rho+p_r).
$$
The second equation follows by differentiating $m$ to find $A'/A$ and adding $N'/N=A^2(m/r^2+4\pi r p_r)$. [Static spherical field equations](https://arxiv.org/abs/0905.3546)

`ARGUED` Let $a,B$ be the two boundary areal radii. Suppose local boundary measurements give $A(a)=A(B)=1$ and $\rho\ge0$ throughout the shell. Then $m$ is nondecreasing and vanishes at both endpoints. It follows that $m=0$ and $A=1$ throughout. If stationary clocks also give $N(a)=N(B)$ and the radial null energy condition $\rho+p_r\ge0$ holds, the second equation makes $\log(NA)$ nondecreasing with equal endpoint values. It is constant. Using the source clock to set units gives $N=1$. The static region is flat under these hypotheses.

The endpoint calibration of $A$ has independent observational content. Normalize $N(a)=1$. Neighboring reflectors with known areal radii measure the return-time derivative $T'(r)=2A(r)/N(r)$, and stationary clock ratios give $N(r)$. Return times at separated stations give interval integrals of $A/N$. The earlier polynomial examples have $A=1$ at both boundaries and $A\ne1$ inside. Interpreted through these field equations they must have $m'<0$ somewhere, even though the sampled station readings agree.

<a id="route-shell-arc-shell-return-order-125"></a>

**If stationary clocks and radial echoes agree at three stations, can one circuit of an interior equator distinguish the two geometries?** `MODEL` Use the two $N=1$ metrics of the [three-station shell](#route-shell-arc-regional-clocks-radar-and-volume). Parallel transport a spatial pointer along increasing $\phi$ on the equator at areal radius $r=3/2$. In the rotating unit frame $(e_r,e_\phi)$,
$$
\nabla_{\partial_\phi}e_r=A^{-1}e_\phi,\qquad
\nabla_{\partial_\phi}e_\phi=-A^{-1}e_r .
$$
The pointer angle in this frame changes by $-2\pi/A$ per circuit. The starting frame closes. In the flat model the pointer returns to its original direction. The second model has $p=3/8,\ p'=-1/4$ here, giving $A=1+pp'/4=125/128$. The signed principal turn relative to flat transport is $-6\pi/125$.

`ARGUED` For a readout of the whole tangent frame, $k$ and $\ell$ circuits are equivalent exactly when $125\mid(k-\ell)$, since $3$ and $125$ are coprime. Reading only the rotation axis gives the same direction after any number of circuits. For the spin lift, vary $A$ continuously from $1$ to $125/128$, using identity transport in the flat model to fix the sign. The lifted half-angle is $-3\pi/125$, giving $-1$ after $125$ circuits and $+1$ after $250$. Comparing the central sign requires a coherent reference. At the signed native endpoint $q=1$, the words generated by the 64 gates of §38.18 induce the tetrahedral tangent rotation group, whose elements have orders $1,2,3$. Every nonidentity full-circuit transport above therefore lies outside the exact tangent action of such a stabilizing gate word. This order test reads a frame. Reproducing a single position with a gate word specifies a different experiment.

<a id="route-shell-arc-shell-positive-density-equal-echoes"></a>

**Can the shell volume still differ when three stationary clocks and radial echo times match flat space and the density must be positive?** `MODEL` Use the [static spherical Einstein equations](#route-shell-arc-shell-positive-energy), requiring $\rho>0$ and the radial null energy condition. Set $A$ at $r=1,2,3$ to $17/16,5/4,2$ in that order. On each unit interval let $a,b$ denote consecutive values. Choose two smooth nondecreasing functions from $a$ to $b$. Let $A$ rise in the last $\delta=1/16$ of the interval and $H$ rise in the first $\delta$, with the corresponding constant values elsewhere. Match all derivatives of the rise to the constant portions at its ends. Then $H\ge A>1$.

`ARGUED` Put $K_\lambda=(1-\lambda)A+\lambda H$ and $N=K_\lambda/A$. Since $NA=K_\lambda$ is nondecreasing, the field equations give $\rho+p_r\ge0$. Also $2m'=1-A^{-2}+2rA'/A^3>0$, so $\rho>0$. The one-way radial travel time on each interval is $\int A^2/K_\lambda\,dr$. It exceeds one at $\lambda=0$. For $\lambda=1$, split the integral into the early ramp, central plateau and late ramp to bound it by
$$
\delta(a+b)+(1-2\delta)a^2/b .
$$
The two interval bounds are $2393/2560$ and $227/256$, respectively, both below one. By continuity choose a separate $0<\lambda<1$ on each interval to make its travel time exactly one. The joined $N,A$ are smooth. All three stations have $N=1$ and the source radar records round trips of $2,4$ to $r=2,3$. Somewhere between stations $N>1$, and $A>1$ makes the shell volume larger than the flat value. The boundary radial rulers differ from their flat values. The energy inequalities established here concern the density and radial pressure.

<a id="route-shell-arc-shell-rh-rotation-period"></a>

**Can the paired-zero clock give an exact return signal for a nonzero equatorial turn?** `MODEL` For the [shell equator pointer](#route-shell-arc-shell-return-order-125), let $m_k$ be the least nonnegative residue of $3k$ modulo $125$. After $k$ circuits the unsigned principal turn is $\theta_k=(2\pi/125)\min(m_k,125-m_k)$. Use the signed ordinates in the book’s [classical critical-line result](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh). The two arms share the same draw $\Gamma$ within each preparation. Give each entry, counted with multiplicity, probability $(1+\gamma^2)^{-1}/Z$, where $Z=\sum_\gamma(1+\gamma^2)^{-1}$. The instrument encodes the measured turn as a relative phase with gain $g$. Its dark-port probability is $D_k(g)=[1-F(g\theta_k)]/2$, where $F(x)=\mathbb E\cos(\Gamma x)$.

`ARGUED` If $F(u)=1$, every $\gamma u$ must be a multiple of $2\pi$, since all weights are strictly positive. Then $F(x+u)=F(x)$. At the origin, however, $1-F(x)\sim |x|\log(1/|x|)/(2Z)$. Near every positive $x$, the [explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) gives a smooth background and at most finitely many prime-power jumps of the derivative. Thus $F$ is locally Lipschitz there, and evenness gives the same property on the negative half-line. A nonzero period would transfer the unbounded difference quotient at the origin to such a point. Consequently, at any $g\ne0$ the exact dark-port probability vanishes if and only if $125\mid k$. The argument uses the full zero spectrum and the explicit formula.

For $\theta_k>0$, scan positive gain. The first prime-power corner occurs at $g=\log 2/\theta_k$, with right-minus-left slope jump $-\theta_k\log 2/(2Z\sqrt2)$. Its position recovers the unsigned principal turn. Counts $k$ and $-k$ have identical readouts. A finite run with no dark detections still admits a small positive probability, and a finite cosine table is smooth at the predicted corner.

<a id="route-shell-arc-shell-native-best-turn"></a>

**How closely can native gates approximate the [order-125 shell rotation](#route-shell-arc-shell-return-order-125) if the controller can read the lap count?** `MODEL` Fix the signed native endpoint $q=1$ and use words $q\mapsto aqb^{-1}$ in the native bilateral gates of §38.18. Closure requires $a=b$. The tangent actions $y\mapsto byb^{-1}$ form the tetrahedral rotation group. Measure error by the principal angle of the relative rotation. The external laboratory may calibrate the shell axis once relative to the tetrahedron. For each lap count $k$ the target is a rotation around the known axis, with signed angle running over $2\pi m/125$.

`ARGUED` Allow a gate word selected separately for each $k$. The smallest worst error is $124\pi/375$. Align the target with a threefold axis and round to the nearest of $0,\pm2\pi/3$. Since $3m$ runs over all residues modulo $125$, the worst rounding distance is $(2\pi/3)(62/125)$. Conversely, take a target with principal angle $42\pi/125$. Every tetrahedral element has distance from the identity in $\{0,2\pi/3,\pi\}$. The reverse triangle inequality puts its distance to the target at least $2\pi/3-42\pi/125=124\pi/375$ in every axis calibration.

If the controller must repeat one fixed gate word on every circuit, the smallest worst error rises to $124\pi/125$. The tangent order $d$ of the word is $1,2$ or $3$. At multiples of $d$ the gate action has returned to identity, and the target still visits all $125$ rotations because $\gcd(d,125)=1$. Repeating identity attains this bound over all counts. The two error levels measure the effect of access to lap count when selecting an instruction.

## D.5.18.3 Spin transport on equatorial circuits {#route-shell-spin-gyroscopes}

<a id="route-shell-arc-free-gyro-two-equatorial-laps"></a>

**What turn does a torque-free gyroscope register on one and two circuits of the same equator?** `MODEL` Use the ultrastatic shell metric $dt^2-A(r)^2dr^2-r^2d\Omega^2$. Fix an equator of circumference $L=2\pi r$, and write $A$ for its local radial coefficient. A guide supplies centripetal force without torque. Depart and reunite at rest. Allow ideal longitudinal speed impulses at fixed positions with no additional axial rotation. The azimuth $\phi$ increases along the motion.

`ARGUED` Let $e_0,e_r,e_\phi$ be the stationary basis. Write $v$ for the laboratory speed and $\gamma=(1-v^2)^{-1/2}$. The four-velocity and comoving longitudinal axis are $U=\gamma(e_0+v e_\phi)$ and $E=\gamma(ve_0+e_\phi)$. Along the path $\nabla_U e_r=(\gamma v/rA)e_\phi$, with $e_\phi=\gamma(E-vU)$. The spatial rotation rate of $e_r$ is therefore $\gamma^2v/(rA)$, while $d\phi/d\tau=\gamma v/r$. The Fermi–Walker equation gives the torque-free pointer angle in $(e_r,E)$ as $d\alpha/d\phi=-\gamma/A$. Comparing frames after a complete circuit also accounts for one winding of the radial frame. With the spin lift fixed to identity in the flat slow limit, a circuit has signed half-angle $\pi(1-\overline{\gamma}/A)$, where the average is over azimuth. [Clock and Fermi–Walker effects on circular orbits](https://arxiv.org/abs/gr-qc/0202085)

Have the one-lap arm wait $9L/4$ before moving at $12/13$. The two-lap arm moves at $3/5$. Both use laboratory time $10L/3$ and proper time $8L/3$. Their Lorentz factors are $13/5$ and $5/4$, respectively. The relative vector turn of the two-lap arm against the one-lap arm is $\pi/(5A)$ modulo $2\pi$. Flat space already gives a kinematic turn of $\pi/5$. On the shell with $A=125/128$ the principal turn is $128\pi/625$, so the entire vector frame first returns after $625$ repetitions. This comparison uses the gyroscope's equation of motion. Uniform circular motion has centripetal acceleration.

<a id="route-shell-arc-free-spin-flat-calibration"></a>

**How can a one-lap and a two-lap free gyroscope be calibrated to spin identity on a flat reference?** `MODEL` Use the [torque-free equatorial transport](#route-shell-arc-free-gyro-two-equatorial-laps). Denote the two-lap half-rapidity parameter by $w=\tanh(\eta/2)$. The clock loss per unit length equals $w$, so at common laboratory duration the proper times match if the one-lap arm has parameter $2w$. Pad the earlier arrival with a wait at rest. Take $0<w<1/2$.

`ARGUED` Write $\gamma(w)=(1+w^2)/(1-w^2)$ and $\Delta=2\gamma(w)-\gamma(2w)$. If $A$ is the equatorial radial coefficient, the relative spin half-angle is $\pi(1-\Delta/A)$. Requiring $\Delta=-1$ makes the flat spin action identity and leaves the opposite orientation of the spatial turn on the curved shell. With $z=w^2$,
$$
\Delta+1=\frac{2(1-7z)}{(1-z)(1-4z)} .
$$
Thus the unique speed pair meeting this requirement has $w=1/\sqrt7$. The two-lap speed is $v_B=\sqrt7/4$, the one-lap speed $v_A=4\sqrt7/11$, and their Lorentz factors are $\gamma_B=4/3,\ \gamma_A=11/3$. Let the one-lap arm wait $21L/(4\sqrt7)$. Both laboratory times are $8L/\sqrt7$, and both proper times are $6L/\sqrt7$.

On the shell with $A=125/128$ the relative half-angle modulo $2\pi$ is $3\pi/125$. The vector frames return to the same orientation after $125$ repetitions, when the relative spin action is $-I$. If spin-independent path phases are calibrated and the paths recombine coherently, the central sign takes the initially bright port to darkness. Torque-free transport, ideal tangent speed impulses and coherent recombination are separate assumptions of this experiment.

<a id="route-shell-arc-free-spin-rational-two-speeds"></a>

**Can two rational cruising speeds fix both the clock and spin readings for one versus two circuits?** `MODEL` Use an ultrastatic shell with equatorial circumference $L$. Write $w\in(0,1)$ for the hyperbolic tangent of half the rapidity, with $c=1$. Then $v=2w/(1+w^2)$ and $\gamma=(1+w^2)/(1-w^2)$. The difference of laboratory and proper time per unit distance is $(1-1/\gamma)/v=w$. Torque-free rotation depends on the distance average of $\gamma$. Both arms start and finish in the same stationary frame. Use ideal tangent impulses at speed changes.

On the two-lap arm set $w_B=3/11$ throughout, giving $v_B=33/65$ and $\gamma_B=65/56$. On the one-lap arm use $w_1=5/11$ for the first $4/5$ of the circuit and $w_2=10/11$ for the last $1/5$. The speeds are $55/73,\ 220/221$ and the Lorentz factors are $73/48,\ 221/21$. Distance weighting gives
$$
\overline w_A=6/11=2w_B,\qquad
\overline\gamma_A=93/28=2\gamma_B+1 .
$$
Let the one-lap arm wait $803L/300$ at departure. Both return at laboratory time $130L/33$ with proper time $112L/33$.

`ARGUED` Let $A$ be the radial coefficient at the equator. The signed spin half-angle per circuit is $\pi(1-\overline\gamma/A)$, with sign fixed by identity transport in the flat slow limit. The relative half-angle of two laps against one is $\pi[1-(2\gamma_B-\overline\gamma_A)/A]=\pi(1+1/A)$. It is $2\pi$ on a flat shell and $2\pi+3\pi/125$ for $A=125/128$. The travel fractions and both clocks admit exact rational calibration. After $125$ repetitions the spin lifts differ by the central sign $-1$. A coherent combiner with matched path modes and calibrated guide phases can read the sign.

<a id="route-shell-arc-free-gyro-bounded-refocus"></a>

**Can equal-clock arms finish with coincident vector frames and opposite spin signs using finite acceleration?** `MODEL` In the [torque-free equator experiment](#route-shell-arc-free-gyro-two-equatorial-laps) let $x\in[0,1]$ denote distance as a fraction of one circuit and set $h(x)=[4x(1-x)]^{2/3}$. The two-lap arm uses half-rapidity parameter $w_B=s h(x)$ on each lap. The one-lap arm uses $w_A=2s h(x)$, with $0<s<1/2$. Both clock losses equal $2Ls\int_0^1h(x)\,dx$. The integral of $1/h$ is finite, so each circuit has finite laboratory time. Add a stationary wait to the one-lap arm for simultaneous reunion. Their proper times then agree exactly.

`ARGUED` Write $\gamma(w)=(1+w^2)/(1-w^2)$ and set
$$
D(s)=\int_0^1[2\gamma(sh)-\gamma(2sh)]\,dx .
$$
It is continuous and strictly decreasing from $D(0)=1$, since $\gamma'$ is strictly increasing on the positive axis. The maximum of $h$ at its midpoint is quadratic. As $s\uparrow1/2$, the limiting integrand $\gamma(2sh)$ has a nonintegrable second-order pole there, while $\gamma(sh)$ remains uniformly bounded. Thus $D(s)\to-\infty$. The values $D=0,-1$ are each reached exactly once, at approximately $0.383749,\ 0.432756$, respectively. On a shell with radial ruler $A>0$ the relative spin half-angle is $\pi(1-D/A)$. For $D=0$ this equals $\pi$ for every such $A$. The relative vector transport is identity and the relative spin action is $-I$. The choice $D=-1$ restores sensitivity to $A$.

Both arms are at rest at the ends of each lap. In arclength $\ell=Lx$ the tangential proper acceleration is $d\gamma/d\ell$ and the normal component has magnitude $(\gamma^2-1)/(rA)$. Since $h h'$ tends to zero at both ends and all speeds stay strictly subluminal, both components are bounded and tend to zero at the stops. Motion and waiting can be joined at zero acceleration. Reading the spin sign also requires a coherent reference and calibrated path phases.

## D.5.18.4 Clock readings and interference on a fixed arc {#route-shell-attainable-readings}

<a id="route-shell-arc-rational-travelling-clock-range"></a>

**Which clock readings occur in the [two-clock experiment on a single spatial arc](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-minimal-arc-time-profile)?** `MODEL` Keep the length $L=1$, coordinate duration $T=5/3$ and first midpoint crossing time $5/6$ fixed. Travel forward with speed at most $4/5$ and set $c=1$. Write $\nu=v/(1+\sqrt{1-v^2})$. Then $v=2\nu/(1+\nu^2)$ and $\dot\tau=(1-\nu^2)/(1+\nu^2)$. Integrating $1-\dot\tau=\nu v$ in coordinate time gives
$$
T-\tau=\int_{\rm arc}\nu\,d\ell .
$$
Here the local travel speed fixes $\nu$, and waiting adds no arclength. A single clock deficit thus measures an arclength integral of the speed parameter.

`ARGUED` The full attainable proper-time interval is $[7/6,4/3]$. The speed cap gives $\nu\le1/2$, bounding the clock deficit by $1/2$. Constant speed maximizes proper time at the other end. To realize any target $\tau_*$ inside, take the moving parameter $q=T-\tau_*\in[1/3,1/2]$ and travel at $v_q=2q/(1+q^2)$. Split the remaining time $T-1/v_q$ equally between pauses at the quarter and three-quarter marks. Each half takes exactly $T/2$. The transported spatial trace stays fixed and the clock deficit is exactly $q$. Every rational reading in the interval can be realized with rational speed and rational waits. Predicting a particular reading from the equatorial width of the minimal arc body requires a rule that fixes the local speed from that width.

<a id="route-shell-arc-clock-delay-and-memory-fringes"></a>

**How can interference measure the clock difference for the [two trips along the same arc](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-minimal-arc-time-profile)?** `MODEL` Prepare the two histories coherently with equal weights. Let $\theta$ be a controlled phase, and couple the clock phase as $\omega\tau$. The apparatus leaves normalized memory states $m_A,m_B$. Write $q=\langle m_A|m_B\rangle$ and take $\delta=\tau_B-\tau_A=-1/6$ from the clock example. Balanced recombination gives the plus port probability
$$
p_+(\theta,\omega)=\tfrac12[1+\mathrm{Re}(q e^{i(\theta+\omega\delta)})].
$$
Orthogonal memory records give probability one half at each unconditioned port. Reading memory in the $(m_A\pm m_B)/\sqrt2$ basis instead gives conditional plus-port probabilities $(1\pm\cos(\theta-\omega/6))/2$. The two subsets have fringes half a period apart that cancel when pooled.

`ARGUED` At each frequency take two phase settings and form
$$
z(\omega)=2p_+(0,\omega)-1+i[1-2p_+(\pi/2,\omega)]=q e^{i\omega\delta}.
$$
If the memory overlap stays constant and nonzero, then $z(\omega_2)/z(\omega_1)=e^{i(\omega_2-\omega_1)\delta}$. Two distinct frequencies determine the unknown delay modulo $2\pi/|\omega_2-\omega_1|$. A prior interval narrower than that period identifies it uniquely. A frequency-dependent memory phase enters the same ratio as a clock delay. This two-history model specifies a measurable record, a basis for reading the memory and the port probabilities associated with each observation.

<a id="route-shell-clock-stations-invisible-speed-orders"></a>

**Can an observer recover travel order by cutting the same arc repeatedly and recording coordinate and proper time at each station?** `MODEL` Use the [arclength integral for the clock deficit](#route-shell-arc-rational-travelling-clock-range). Divide a fixed oriented arc into $N$ intervals. Independently choose the speeds of their first and second halves to be $3/5$ followed by $4/5$, or the reverse order. Stations read both clocks upon first arrival. Spatial transport follows the same oriented arc throughout.

`ARGUED` In either order, an interval of length $L$ takes coordinate time $(5/3+5/4)L/2=35L/24$ and proper time $(4/3+3/4)L/2=25L/24$. All $2^N$ orders therefore give identical readings at the original stations. Coupling the same zero ordinate $\gamma$ to the phase $\gamma\tau$ at those stations also gives identical readings at each frequency. Insert a new station at arclength $x$ from the interval entrance. Between the two orders, the first-arrival coordinate time and the accumulated proper time now differ by
$$
\frac5{12}\min(x,L-x),\qquad \frac7{12}\min(x,L-x),
$$
respectively. Both separations peak at the midpoint. One interior station in each interval recovers every speed order. In this family of independent binary choices, flipping the order in any interval with no added station preserves every other reading. Even with adaptive station placement and exact observations, recovery in the worst case requires sampling every interval.

## D.5.18.5 Station resolution and records of speed order {#route-shell-resolving-order}

<a id="route-shell-arc-clock-reconstruct-speed-resolution"></a>

**What limits local speed recovery from [finitely many clock stations](#route-shell-clock-stations-invisible-speed-orders)?** `MODEL` Let $x$ denote arclength on an arc traversed without backtracking. At first arrival define $D(x)=t(x)-\tau(x)$, allowing finitely many waits. On the moving portions put $\nu(x)=v/(1+\sqrt{1-v^2})$. Any two stations satisfy $D(b)-D(a)=\int_a^b\nu(x)\,dx$. Waiting increments both clocks equally, so changing the wait schedule can preserve the entire $D$ curve. Dense exact clock deficits determine $D$ by continuity. Differentiation recovers the moving parameter $\nu$ almost everywhere, hence $v=2\nu/(1+\nu^2)$.

`ARGUED` Assume $|\nu(x)-\nu(y)|\le K|x-y|$. Use two stations a distance $h$ apart to estimate $\nu$ at their midpoint. The mean distance from a point of the interval to its midpoint is $h/4$, so replacing the midpoint value by the interval average incurs bias at most $Kh/4$. With only this interval average $m$ available, take $\nu(x)=m\pm K(|x-h/2|-h/4)$ for $0\le x\le h$, choosing $m,h$ so both profiles remain in the admissible speed range. They have the same average and midpoint values $m\mp Kh/4$. Thus the bound can be attained.

If each station's clock deficit has absolute error at most $\epsilon$, the difference estimate has midpoint error at most $Kh/4+2\epsilon/h$. For $K,\epsilon>0$ the spacing $h=\sqrt{8\epsilon/K}$ minimizes this bound at $\sqrt{2K\epsilon}$ when that spacing is available. Forward averaging preserves a uniform input error bound. Recovering speed differences the two clock readings and divides by $h$, so a smaller spacing increases that part of the error.

<a id="route-shell-arc-clock-schedule-hexagram-parity"></a>

**If [both clocks agree at every station](#route-shell-clock-stations-invisible-speed-orders), how can the apparatus record the order of the two speeds?** `MODEL` Trigger one bilateral gate on each slow half and another on each fast half, once per half. Take the trigrams $a=(1+i+j+k)/2$ and $b=(1+i+j-k)/2$. Couple a slow half to $p\mapsto apa^{-1}$ and a fast half to $p\mapsto bpb^{-1}$. Each gate uses an identical left and right trigram. Triggering these gates by speed is an extra apparatus coupling. [The 64 gates in *Quantum Geometry*, §38.18](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)

`ARGUED` Multiplication gives $ab=j$ and $ba=i$. Slow then fast acts by conjugation with $i$. Fast then slow acts by conjugation with $j$. An initial oriented pointer $i$ stays at $i$ in the first case and ends at $-i$ in the second. Its unoriented axis agrees in both. Among $N\ge1$ successive blocks, let $r$ count the fast-then-slow order. The terminal pointer is $(-1)^r i$. The two half-turn conjugations around $i,j$ commute and each squares to the identity. For fixed $N$ the whole terminal transformation therefore depends only on the parity of $r$. Each terminal reading represents $2^{N-1}$ histories. Recording the oriented pointer after each block and comparing successive signs recovers the speed order in every block.

<a id="route-shell-arc-clock-schedule-spin-lift"></a>

**When the [bilateral pointer](#route-shell-arc-clock-schedule-hexagram-parity) reports the parity of the speed order, how well can one infer the sign of a spin lift?** `MODEL` Each block independently chooses slow then fast or fast then slow with equal probabilities. Calibrate a signed spin lift for each gate and supply a coherent reference defining its sign. Each block multiplies by $i$ or $j$, giving the signed product $Q_N$. Disclose only its projective class $\{Q_N,-Q_N\}$ and ask for the best guess of $Q_N$.

`ARGUED` The two possible projective classes each have mass one half. Independence gives $\mathbb E Q_N=((i+j)/2)^N$, as the ordered expansion lists all $2^N$ words. For $N=2m\ge2$ the classes are $\{\pm1\},\{\pm k\}$. For $N=2m+1$ they are $\{\pm i\},\{\pm j\}$. Since $(i+j)^2=-2$, with an even block count the difference between the probabilities of $+1$ and $-1$ is $(-1)^m2^{-m}$, and the two signs of $k$ occur equally often. With an odd block count the positive-minus-negative probability difference is $(-1)^m2^{-m-1}$ in each class. Choosing the more likely sign in each class gives optimal mean success
$$
\frac12+2^{-\lfloor N/2\rfloor-1},\qquad N\ge1 .
$$
It is one for a single block and $3/4$ for two or three blocks. Ordinary bilateral conjugation gives the same pointer map for $q$ and $-q$. The separate lift calibration and reference define the signed quantity being guessed.

## D.5.18.6 Static clocks and radial radar calibration {#route-shell-static-calibration}

<a id="route-shell-arc-shell-static-clocks-radar"></a>

**If the rational clock law of the minimal arc body is prescribed as a gravitational redshift, how can its spatial geometry be tested?** `MODEL` Set $c=1$ and choose unit scale. Label the spherical shells at $0\le r<1$ by their calibrated areas $4\pi r^2$. Take a static spherically symmetric metric $ds^2=-N(r)^2dt^2+A(r)dr^2+r^2d\Omega^2$, with $t$ read by the central clock. Prescribe $N(r)=\sqrt{1-r^2}$. Under $r=2\nu/(1+\nu^2)$, a clock at rest on its shell has rate $\dot\tau=N=(1-\nu^2)/(1+\nu^2)$ relative to the center, for $0\le\nu<1$.

`ARGUED` Choose $A_0(r)=1$ or $A_1(r)=1/(1-r^2)$. Both give the same stationary rate and shell area at every calibrated radius. Their proper radial distances from the center are $r$ and $\arcsin r$. Setting $r=\sin\chi$ in the second case gives the spatial line element $d\chi^2+\sin^2\chi\,d\Omega^2$. The first case has flat spatial slices. Reflect a radial light pulse promptly at the shell and measure the round-trip duration $E(r)$ on the central clock. The radial null condition gives
$$
E(r)=2\int_0^r\frac{\sqrt{A(u)}}{N(u)}\,du .
$$
At $\nu=1/2$, or $r=4/5$, both shell clocks run at $3/5$ while the echo times are $2\arcsin(4/5)$ and $\log9$. With the entire echo curve and the stationary rate law known, $A(r)=[N(r)E'(r)/2]^2$. The shell clock rate fixes the temporal metric coefficient and radial radar measures the radial spatial coefficient. This model prescribes kinematic metrics. Matter sources and gravitational field equations require additional physical input.

## D.5.18.7 Shell volumes and transport from radial and angular data {#route-shell-echo-volume-transport}

<a id="route-shell-shell-finite-echo-volume-blindness"></a>

**What spatial changes can remain between finitely many stations measuring [stationary shell clocks and radial light echoes](#route-shell-arc-shell-static-clocks-radar)?** `MODEL` Hold fixed the areal radius $r$ and stationary rate $N(r)=\sqrt{1-r^2}$. Write $q(r)=\sqrt{A(r)}/N(r)>0$. The central round-trip travel time is $E(r)=2\int_0^r q(u)\,du$. Choose an open interval $I$ inside $0<r<\sqrt{2/3}$ containing no station, and a nonzero, nonnegative smooth function $b$ compactly supported inside $I$.

`ARGUED` Replace $q$ by $q_\eta=q+\eta b'$ for sufficiently small $\eta>0$ and set $A_\eta=(Nq_\eta)^2$. The new density stays positive. The exact change in echo time is $2\eta b(r)$, so all original stations give identical echoes, and stationary clock rates agree at every radius. A zero clock coupled only to these sampled echo times gives identical phases at every individual ordinate of the full spectrum. Yet the proper radial thickness and spatial volume of $I$ change in opposite directions:
$$
\Delta\ell=-\eta\int_I N'b\,dr>0,\qquad
\Delta V=-4\pi\eta\int_I (r^2N)'b\,dr<0 .
$$
Here $N'=-r/N$ and $(r^2N)'=r(2-3r^2)/N$. Both formulas follow by integration by parts with zero boundary terms. With identical shell areas, stationary rates and finite echo records, the intervening shell can become thicker while its total volume decreases.

<a id="route-shell-shell-radial-angular-sector-holonomy"></a>

**Starting and ending at the same points, does going radially and then around an arc give the same pointer direction as taking the arc first?** `MODEL` In the equatorial plane of a static spherical spatial slice take $0<a<b$. In areal radius $r$ and azimuth $\phi$ the metric is $A(r)dr^2+r^2d\phi^2$. Each itinerary from $(a,0)$ to $(b,\theta)$ makes one right-angle join. Read the pointer in the oriented orthonormal frame $e_r=A^{-1/2}\partial_r,\ e_\phi=r^{-1}\partial_\phi$ at each end, using spatial Levi-Civita parallel transport along the routes.

`ARGUED` Write $C(r)=1/\sqrt{A(r)}$. The frame is parallel along a radius. Along an arc, $\nabla_{\partial_\phi} e_r=C(r)e_\phi$, so a parallel pointer changes angle relative to the frame by $-C(r)\,d\phi$. Subtracting the arc-first reading from the radial-first reading gives the signed angle
$$
\sigma(\theta)=\theta [C(a)-C(b)] \pmod {2\pi}.
$$
For $a=3/5$, $b=4/5$ and $\theta=\pi/2$, the [two metrics with identical stationary clock rates](#route-shell-arc-shell-static-clocks-radar) give zero on the flat slice and $\pi/10$ on the slice with $A=(1-r^2)^{-1}$.

If a [metric perturbation](#route-shell-shell-finite-echo-volume-blindness) is supported strictly between the original stations, then $C$ agrees at those stations. Every finite itinerary built from radial legs and arcs on the observed shells has the same total pointer angle in both metrics. Each arc probes $C$ only at its own radius and the radial legs contribute zero frame rotation. Radial thickness and volume between observed shells can still differ.

<a id="route-shell-shell-echo-distance-volume-region"></a>

**How tightly do a [fixed echo duration](#route-shell-shell-finite-echo-volume-blindness) and a measured radial thickness bound shell volume?** `MODEL` Take two shells with $0\le a<b<1$ and write half their echo-time difference as $M=\int_a^b q(r)\,dr$. Normalize thickness and volume by $u=\ell/M$ and $w=V/(4\pi M)$. Under the probability measure $q(r)\,dr/M$, the identities $\sqrt A=Nq$ and $r^2=1-N^2$ give
$$
u=\mathbb E N,\qquad w=\mathbb E f(N),\qquad f(z)=z-z^3 .
$$

`ARGUED` Let $\alpha=N(b)$ and $\beta=N(a)$, and let $H$ be the line joining $(\alpha,f(\alpha))$ to $(\beta,f(\beta))$. The closure of the attainable readings is exactly $\alpha\le u\le\beta$ and $H(u)\le w\le f(u)$. Strict concavity gives the upper bound. The graph lying above its endpoint chord gives the lower one. A point mass at $N=u$ gives the upper boundary. An endpoint mixture with the same mean gives the lower one. Mixing these two laws fills the whole vertical segment. Smooth positive densities with the prescribed total mass approximate these ideal measures, and everywhere positive densities satisfy strict inequalities.

For $a=0$ and $b=4/5$, a reading of $u=4/5$ gives the limiting range $24/125\le w\le36/125$. To keep this interior mean exact while approaching a boundary, take smooth approximations with nearby means on opposite sides and mix them to attain the target mean. A quantitative volume interval remains even after measuring radial thickness.

<a id="route-shell-shell-quarter-and-rational-oblique-sector"></a>

**Does enlarging the [orthogonal sector](#route-shell-shell-radial-angular-sector-holonomy) from a quarter turn to two quarter turns read out the entire transport coefficient?** `MODEL` Let $D=C(a)-C(b)$ be the unknown real coefficient between the two shells. Represent the signed pointer difference at aperture $\theta$ by the unit complex reading $z_\theta=\exp(i\theta D)$. The quarter-turn and half-turn readings are both invariant under $D\mapsto D+4k$ for integer $k$.

`ARGUED` Add the rational unit direction $(\cos\theta,\sin\theta)=(3/5,4/5)$. If $\theta/\pi$ were rational, $e^{i\theta}$ would be a root of unity, so $2\cos\theta=e^{i\theta}+e^{-i\theta}$ would be a rational algebraic integer and hence an integer. Its value is $6/5$. Equal quarter-turn readings force the two parameters to differ by $4k$. Equal oblique readings would then require $4k\theta\in2\pi\mathbb Z$, forcing $k=0$. The two exact apertures together determine the real coefficient $D$ uniquely.

Suppose the quarter-turn reading is exact and prior bounds limit differences between candidates to $4k$ with $|k|\le K$ for some $K\ge1$. Distinct oblique readings then have separation at least $2\min_{1\le k\le K}|\sin(2k\theta)|>0$. Complex measurement error strictly smaller than half that lower bound permits discrimination. As the allowed range grows without bound, integer multiples $2k\theta/\pi$ can approach integers arbitrarily closely, so there is no uniform positive separation. The direction of observation resolves the exact ambiguity. Instrument error and parameter range determine practical resolution.
