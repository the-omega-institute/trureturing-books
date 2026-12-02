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

`ARGUED` Suppose $|f(x)-f(y)|\le M|x-y|^\alpha$, $M>0$ and $0<\alpha\le1$. Estimate $f(x)$ on $[x,x+h]$ by $[Q(x)-Q(x+h)]/(\pi h)$, using a backward interval near the right endpoint. For $0<h\le4$ the total error is at most

$$
\frac{M h^\alpha}{\alpha+1}+\frac{4\epsilon}{\pi\sqrt h}.
$$

Averaging over the interval gives the first term. The positive part of the signed noise kernel integrates to $2\sqrt h$ on the initial interval of length $h$. Its negative part on the remaining interval has absolute integral at most $2\sqrt h$. Division by $\pi h$ gives the noise term. Taking $h=(\epsilon/M)^{1/(\alpha+1/2)}\le4$ gives the uniform error order $M^{1/(2\alpha+1)}\epsilon^{2\alpha/(2\alpha+1)}$.

This small-noise order is optimal over the stated class. Add the interior bump $Mh^\alpha(1-|x-x_0|/h)_+^\alpha$ to the constant ruler $f=1$. Positivity and the Hölder bound hold. Its timing perturbation is bounded by $2\sqrt{2h}\,Mh^\alpha$, by integrating the square-root kernel over an interval of length $2h$. Choose $h$ so that the bound equals $2\epsilon$. The midpoint of the two return curves is an admissible measurement for either ruler, while the rulers differ by $Mh^\alpha$ at $x_0$. Both reconstructions use linear operations. The observable determines their different sensitivities to timing errors. For $M=0$ the ruler is constant, $f=C$, and $Y(x)=2C\sqrt{9-x}$. The estimate $\widetilde Y(1)/(4\sqrt2)$ has worst-case error $\epsilon/(4\sqrt2)$. Two positive constants differing by $\epsilon/(2\sqrt2)$ have return curves at uniform distance $2\epsilon$, so their midpoint reading attains this lower bound for any estimator.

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

## D.5.18.8 Signed endpoints of one- and two-quadrant protocols {#route-shell-signed-quadrants}

<a id="route-shell-orthogonal-signed-endpoint-law"></a>

**Can one quadrant and two successive quadrants from the same point have identical signed endpoint distributions?** `MODEL` Start at $1$ on the unit quaternion sphere, with $D=\{\pm i,\pm j,\pm k\}$. The single-step protocol draws $u\in D$ uniformly and follows the shortest great-circle arc to $u$. The two-step protocol first draws $m$ uniformly from $D$, then draws $h$ uniformly from the four directions on axes different from that of $m$. Follow $1\to m\to mh$, using right multiplication. Each leg is a quadrant. At $m$ the incoming tangent is $-1$ and the outgoing tangent is $mh$, so the corner is a right angle.

`ARGUED` Each signed endpoint occurs in four of the $24$ ordered choices. Indeed, once $u$ is fixed, $m$ can be any of the four signed axes perpendicular to $u$ and $h=-mu$ is determined. Both protocols therefore put probability $1/6$ on exactly the same six signed endpoints. With the speeds and stationary wait of the equal-clock experiment they can also share the arrival time and elapsed proper time. Their geometric lengths remain one and two quadrants, respectively. If the second step is drawn independently from all of $D$, then $+1,-1$ each have probability $1/6$ and each of the six directions has probability $1/9$. The total variation distance from the single-step law becomes $1/3$.

Uniformity of the axes is necessary under an additional common-marginal requirement. Suppose the first axis, second axis and endpoint axis of the right-angle protocol all have the same unoriented marginal $p$. On every trial the three axes are a permutation of $i,j,k$. Counting each axis and taking expectations gives $3p_i=3p_j=3p_k=1$. This condition concerns the axes. The joint choice of signs remains part of the protocol.

<a id="route-shell-native-signed-subdivision-recurrence"></a>

**If spatial frames are uniform after every subdivision, how does the central sign evolve?** `MODEL` At each step draw independently and uniformly from the [twelve positive representatives](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-subdivide-one-law). The quotient frame is uniform from the first step on. Let $B_n$ be the excess of positive over negative endpoints among the $12^n$ ordered words. The probability of a positive representative is $1/2+B_n/(2\cdot12^n)$, with $B_0=1$ for the empty word.

`ARGUED` The recurrence can be checked with integers. Order the representatives as $1,i,j,k$, followed by the eight half-integral units with positive real part in lexicographic order of the remaining signs from $(-,-,-)$ to $(+,+,+)$. For each representative $h$, let $d_n(h)$ count endpoints $h$ minus endpoints $-h$. Initially $d_0$ is one at the identity and zero elsewhere. For every right multiplication $hs=\varepsilon t$, add $\varepsilon d_n(h)$ to $d_{n+1}(t)$. Four updates give
$$
\begin{aligned}
d_1&=(1,1,1,1,1,1,1,1,1,1,1,1),\\
d_2&=(6,2,2,2,-2,2,2,6,2,6,6,10),\\
d_3&=(32,24,24,24,-24,0,0,24,0,24,24,48),\\
d_4&=8d_3-12d_2-16d_1-112d_0 .
\end{aligned}
$$
Applying the same linear update to the last identity propagates the recurrence to all subsequent steps. Summing components gives $B_n$, starting with $1,12,44,200$. At step six $B_6=-3776$, the first time the positive probability falls below one half. The characteristic polynomial is $(x^2-10x+28)(x^2+2x+4)$. The initial values do not obey the recurrence of the second quadratic alone, so the conjugate pair of modulus $\sqrt{28}$ contributes. Thus the upper limit of $|B_n/(2\cdot12^n)|^{1/n}$ is $\sqrt7/6$, the sharp asymptotic exponential rate for this signed readout under independent subdivision.

<a id="route-shell-orthogonal-spin-unknown-endpoint"></a>

**When [one and two quadrants](#route-shell-orthogonal-signed-endpoint-law) have the same signed endpoint distribution, how well can a spin identify the route on a single trial?** `MODEL` Give each protocol prior probability one half. Prepare the spin before departure and disclose the endpoint $u$ after arrival, keeping the waypoint hidden. For each disclosed $u$, calibrate the terminal frame by the inverse direct transport. Use the spin lift of spatial parallel transport. Conditional on $u=i$, the four equally probable waypoints give relative quarter-turns around $\pm j,\pm k$. Averaging their spin actions gives
$$
\mathcal E_i(\rho)=\tfrac12\rho+\tfrac14\sigma_j\rho\sigma_j+\tfrac14\sigma_k\rho\sigma_k .
$$
The direct route gives the identity channel. Coordinate permutations give the channels for the other endpoint axes.

`ARGUED` With a single spin choose a pure input with unit Bloch vector $r$. For $u=i$ the broken route maps it to $(0,r_j/2,r_k/2)$. Optimal binary discrimination succeeds with probability $1/2+\sqrt{1+3r_i^2}/8$. Average over the three endpoint axes. Concavity of the square root and $r_i^2+r_j^2+r_k^2=1$ give the optimal mean success $1/2+\sqrt2/8$, attained on a body diagonal. A mixed input cannot improve the bound.

If a reference qubit can be retained off the route, prepare a maximally entangled pair. After direct transport and its calibration the original Bell state remains. Half of the broken-route channel is identity, while each nonidentity Pauli component takes the pair to an orthogonal Bell state. Projecting onto the original Bell state and its orthogonal complement gives success $3/4$ for equal priors. The shared identity component bounds every preparation by the same success rate, making it optimal. The difference between the two rates comes from retaining a quantum reference when the endpoint is disclosed only after preparation.

<a id="route-shell-orthogonal-literal-one-fixed-pointer"></a>

**Can a single spatial pointer set before departure distinguish the [one- and two-quadrant protocols](#route-shell-orthogonal-signed-endpoint-law) at every endpoint?** `MODEL` Choose a unit pointer $a=(a_i,a_j,a_k)$ and parallel transport it with the round Levi-Civita connection. On arrival disclose the signed endpoint $u$ and use the pointer from direct transport to $u$ as the reference. For a route through the hidden waypoint $m$, the relative transport is a quarter-turn around $n=u\times m$. The dot product with the reference is $(a\cdot n)^2$. Direct transport always gives one.

`ARGUED` Over the possible $u,m$ the axes $n$ cover all three coordinate lines. The smallest pointer angle between broken and direct transport is therefore $\arccos(\max_\ell a_\ell^2)$. Since the three component squares sum to one, their maximum is at least $1/3$. A body diagonal attains the largest guaranteed angle $\arccos(1/3)$. With absolute dot-product error at most $\eta$, a body-diagonal pointer yields disjoint direct and broken intervals for all endpoints exactly when $\eta<1/3$. At equality the intervals share the midpoint $2/3$. For a coordinate-axis pointer a random broken route has probability $1/3$ of rotating around the pointer itself and reproducing the direct reading.

If the instrument requires a unit vector with rational coordinates, $(1,2,2)/3$ guarantees a broken-route dot product at most $4/9$. Attaining the real-unit optimum requires all three coordinates to have absolute value $1/\sqrt3$, a direction that rational unit vectors can approach. An instrument registering only a line can specify the optimal direction exactly with integer coordinates $[1:1:1]$.

## D.5.18.9 Pointer readings and zero clocks after subdivision {#route-shell-pointer-and-zero-contrast}

<a id="route-shell-arc-native-best-sign-section"></a>

**Can a different sign convention for each tetrahedral rotation make one draw and two draws equivalent at the signed endpoint?** `MODEL` In the double cover $G=2T$ of $A_4$, select one signed lift for each of the twelve spatial rotations and require the identity representative to be $+1$. Draw independently and uniformly from the selected lifts at each step. The two-step spatial endpoint is uniform. Let $D$ count the ordered products outside the section among the $144$ pairs. At most twelve pairs have any specified signed output, so the total variation distance between one and two signed draws equals $D/144$.

`ARGUED` Use $1,i,j,k$ followed by the eight half-integral units with positive real part as initial representatives $q_0,\dots,q_{11}$, ordering the remaining coordinates lexicographically by sign. Record $q_iq_j=(-1)^{c_{ij}}q_{t_{ij}}$ by quaternion multiplication. Any normalized choice is $(-1)^{e_i}q_i$ with $e_0=0$. Thus
$$
D(e)=\sum_{i,j}\big[(e_i+e_j+e_{t_{ij}}+c_{ij})\bmod 2\big].
$$
For each integer from $0$ to $2047$, set $e_1,\ldots,e_{11}$ to its eleven binary digits. The full count is
$$
\begin{array}{c|rrrrrrr}
D&50&54&58&62&66&70&74\\\hline
\text{number of sections}&40&168&312&848&600&72&8
\end{array}
$$
The minimum total variation distance is $25/72$ and the maximum is $37/72$. Setting every $e_i=0$ attains the minimum. Even with independent sign choices for the spatial directions, this normalized independent-draw experiment retains a positive signed discrepancy.

<a id="route-shell-arc-literal-pointer-prime-gains"></a>

**Can the [one- and two-quadrant experiment](#route-shell-orthogonal-signed-endpoint-law) feed a zero clock and recover the initial pointer direction?** `MODEL` Start with a unit pointer $r$ and compare its terminal reading with the known direct reference. On the broken route the relative rotation axis is uniform on the three coordinate lines. Let $d_a=1-r_a^2$ be the deficit of the terminal dot product from one when the axis is $a$. Send this measured deficit to a detector. Draw a signed ordinate $\Gamma$ from the book's [classical critical-line result](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh), with weight $(1+\gamma^2)^{-1}/Z$ per entry counted with multiplicity. Let $F(t)=\mathbb E\cos(\Gamma t)$ and use the same draw for both coherent channels. At gain $g$ the ideal broken-route dark probability is
$$
P(g)=\tfrac16\sum_{a=i,j,k}[1-F(gd_a)] .
$$
The direct route has $d=0$ and therefore zero dark probability. The apparatus supplies the phase coupling.

`ARGUED` Let $d_{\max}$ be the largest nonzero deficit and $s$ its multiplicity. The first positive-gain corner is at $g_*=\log2/d_{\max}$. Each nonzero channel has its [first prime-power corner](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) at prime two, and the slope jumps have the same sign. Hence
$$
P'(g_*+)-P'(g_*-)
=-\frac{s\,d_{\max}\log2}{6Z\sqrt2}.
$$
Its position gives $d_{\max}$ and its height gives $s$. Subtract the entire known contribution of those channels, including all later prime-power corners, then repeat on the residual. Fill in zero deficits using the known total of three channels. This recovers the unlabeled multiset of squared components $r_a^2$.

When endpoint axis labels are retained, the broken route conditioned on $u=i$ turns relative to the direct route about either of the other two axes with equal probability. The same applies to the other two conditional curves. Adding two labelled curves and subtracting the third isolates an individual axis channel. This retains the axis labels. Squaring removes each component's sign. A finite zero table smooths the corners, so an experimental inversion also requires control of spectral truncation and slope errors.

<a id="route-shell-orthogonal-spin-repeated-clocks"></a>

**How far do $k$ independent trips improve the [single-spin reading](#route-shell-orthogonal-spin-unknown-endpoint)?** `MODEL` The same direct or broken protocol is used for the whole experiment, with equal prior probabilities. Each trip draws a fresh uniform signed endpoint and, for the broken route, a fresh waypoint. Prepare the probe before learning the endpoint. On arrival use the disclosed endpoint to undo the direct transport.

`ARGUED` Send one member of a fresh Bell pair on each trip and retain the other. The broken channel preserves the Bell state with weight $1/2$. Its other two Pauli components both produce orthogonal states. Call the route broken at the first mismatch and direct if all pairs match. The success probability is $1-2^{-(k+1)}$. An arbitrary adaptive quantum strategy obeys the same upper bound. On each trip the broken channel includes the entire direct channel, endpoint record included, with weight $1/2$. Drawing that component on all $k$ trips reproduces the full direct record.

Suppose instead that each trip uses a fresh single spin, with only classical memory between trips, and a direct route must never raise a false alarm. The greatest probability of flagging a broken protocol is then $1-(2/3)^k$. For a pure input with Bloch vector $r$ and disclosed endpoint axis $a$, projection onto the state orthogonal to the direct output detects the broken route with probability $(1+r_a^2)/4$. The fresh endpoint average is $1/3$. Every measurement effect with zero probability on the direct output is bounded by this projection. Applying this bound at every history still possible under the direct protocol leaves a miss probability of at least $(2/3)^k$. Repeating the projection attains equality.

<a id="route-shell-arc-native-unread-two-step-signs"></a>

**How well can an observer recover the signed endpoint when some intermediate readings are missing?** `MODEL` Draw each step independently and uniformly from the [twelve positive representatives](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-subdivide-one-law), multiply on the right in travel order and start at $1$. A frame measurement identifies $g$ and $-g$. If every intermediate frame is saved, consecutive readings $a,b$ give the quotient increment $a^{-1}b$. Its prescribed positive representative is unique, so multiplying these representatives recovers the full sign.

`ARGUED` Now omit one frame between two steps, retaining the boundary frames of the pair. Given the quotient product $h$, there are $12$ equally probable increment pairs. Let $c_h$ count the pairs multiplying to the positive representative of $h$. Quaternion multiplication gives the following multiplicities:
$$
\begin{array}{c|rrrr}c_h&5&7&9&11\\\hline
\#\{h\}&1&6&4&1
\end{array}
$$
All $h$ are equally probable. The optimal sign guess therefore succeeds with probability $\sum_h\max(c_h,12-c_h)/144=2/3$. A missing midpoint already leaves the terminal sign ambiguous on individual trials.

Suppose $k$ disjoint two-step blocks each lose their midpoint and every other boundary is recorded. Given the quotient increments $h_j$, the block signs are conditionally independent. Relative to the product of the selected positive representatives, the conditional mean of the final sign is $\prod_{j=1}^{k}\frac{2c_{h_j}-12}{12}$. The table gives a mean absolute conditional bias of $1/3$ for one block, and quotient increments on disjoint blocks are independent. The optimal endpoint sign guess thus succeeds with probability exactly $(1+3^{-k})/2$. The sampling rule is known. The loss quantified here comes solely from the deleted midpoint records.

## D.5.18.10 Clock profiles and prime-power cuts {#route-shell-clock-profiles-and-prime-cuts}

<a id="route-shell-minimal-arc-time-profile"></a>

**How far apart can two clocks read if they start together, pass the midpoint of the same spatial arc together, and reunite at its endpoint?** `MODEL` Set $c=1$ in a static product spacetime and choose an oriented arc of length one on a compact round sphere. Both clocks have coordinate duration $T=5/3$. Clock A travels throughout at speed $3/5$. Clock B moves at speed $4/5$ and pauses for $5/24$ at each of the quarter and three-quarter marks along the arc. Both cross its midpoint at $t=5/6$ and first reach the endpoint at $t=5/3$, where they compare readings.

`ARGUED` Integrating $d\tau=dt\sqrt{1-v^2}$ gives $(5/3)(4/5)=4/3$ for A and $5/12+(5/4)(3/5)=7/6$ for B. The difference is $1/6$ although the spatial trace, its maximum transverse radius and the three common events were fixed. More generally fix a duration $T$ and a length $L<T$ traversed without backtracking. Strict concavity of $v\mapsto\sqrt{1-v^2}$ gives
$$
\int_0^T\sqrt{1-v(t)^2}\,dt\ \le\ \sqrt{T^2-L^2}.
$$
Equality requires almost everywhere constant speed. Using a transverse radius $R(\nu)$ in a unit-circle identity for the clock rate requires a physical law relating that radius to speed relative to the chosen observer. Coupling phase to proper time further requires a coupling constant and an interference readout.

<a id="route-shell-arc-omitted-midpoints-prime-corner"></a>

**Can the first prime-power corner measure the sign bias after intermediate observations are lost?** `MODEL` In the [missing-midpoint experiment](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-native-unread-two-step-signs), fix the boundary increments of $k\ge1$ blocks. Relative to the known ordered product of positive representatives, let $B$ be the mean of the actual endpoint sign. Its negative probability is $(1-B)/2$. On each trial use a retained signed register to select zero delay for a positive result and a calibrated delay $d>0$ for a negative one. Read the delay with an independent zero ordinate shared by the two arms. Use the book's [classical critical-line result](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) and weight each signed ordinate $\gamma$, with multiplicity, by $1/[Z(1+\gamma^2)]$. Put $F(u)=\mathbb E\cos(\Gamma u)$. At gain $t$ the balanced combiner has dark probability
$$
D(t)=\tfrac14(1-B)[1-F(dt)] .
$$

`ARGUED` The [prime-power derivative jump](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) places the first positive corner at $t=\log2/d$. Write $\beta=d\log2/(2Z\sqrt2)$. The right-minus-left slope jump is $J=-\beta(1-B)/2$. The corner position calibrates the delay, and its height gives $B=1+2J/\beta$. This bias is relative to the specified oriented reference. The signed register controls the delay selection.

The conditional mean for one block belongs to $\{-1/6,1/6,3/6,5/6\}$, and $B$ is a product of $k$ such numbers. Distinct biases have distinct odd integer numerators over $6^k$, hence differ by at least $2/6^k$. The biases $\pm1/6^k$ attain the bound. To identify every possible conditional bias uniformly from a single noisy estimate of the jump height, its absolute error bound must be strictly smaller than $\beta/(2\cdot6^k)$. At equality, the error intervals for two adjacent heights contain a common midpoint.

## D.5.18.11 Equal-clock pole routes and spin transport on the round three-sphere {#route-shell-antipodal-clock-and-spin}

<a id="route-shell-round-shell-one-two-orthogonal-same-clocks"></a>

**Can one and two right-angle joins on the same compact three-sphere give equal lengths, equal clock readings and identical terminal vector transport?** `MODEL` Use a totally geodesic unit $S^2$ in the unit $S^3$, with colatitude $\chi$ and longitude $\phi$. Allow meridians and latitude-circle arcs, with continuous spatial parallel transport at each join. Take
$$
c=\arcsin(3/5),\qquad b=\pi-\arcsin(4/5),\qquad a=c+\pi/7,\qquad \theta=10\pi/7 .
$$
Then $0<c<a<b<\pi$. Both routes start at $(a,0)$ and end at $(b,\theta)$. Route A follows the meridian to $b$, then sweeps $\theta$ along that latitude, making one right-angle join. Route B first travels the other way along the meridian to $c$, sweeps $\theta$ there, then follows a meridian to $b$, making two right-angle joins. Their initial velocity directions distinguish them.

`ARGUED` Route A has length $b-a+(4/5)\theta$ and B has length $a-c+(3/5)\theta+b-c$. Both equal $L=b-c+\pi$. In the ultrastatic product of time with the round spatial sphere, at common speed $3/5$ and light speed one, both clocks arrive at $T=5L/3$ and accumulate proper time $4L/3$. Any identical zero phase coupled only to this proper time also agrees.

Relative to the polar orthonormal frame, a parallel pointer accumulates zero angle on a meridian and $-\cos\chi\,d\phi$ along a latitude. The accumulated difference A minus B is $\theta(\cos c-\cos b)=2\pi$, so the entire terminal vector transport agrees. The unit normal to this $S^2$ inside $S^3$ is parallel along both routes as well. Lifting the transport continuously in a common polar patch gives the relative spin sign $-1$ for the extra full turn. A coherent path reference can measure it. The admissible arcs, common speed, absence of additional pointer rotation at corners and spin readout specify the extent of this observational equivalence.

<a id="route-shell-round-shell-equal-route-aperture-cut"></a>

**Can the latitude sweep in the [equal-clock, one- and two-join example](#route-shell-round-shell-one-two-orthogonal-same-clocks) be reduced to half a turn?** `MODEL` Keep the same itineraries and take the two colatitudes $c,b$ with $0<c<b<\pi$ and $c+b<\pi$, so $\sin b>\sin c$. Start at $a\in(c,b)$ and use a positive latitude sweep $\theta$. `ARGUED` Equality of lengths and equality of terminal oriented vector transport respectively require
$$
2(a-c)=\theta(\sin b-\sin c),\qquad
\theta(\cos c-\cos b)=2\pi k .
$$
Since $\theta>0$ and $\cos c>\cos b$, the integer $k$ is positive. The equations fix $\theta_k=2\pi k/(\cos c-\cos b)$ and $a_k=c+\pi k\cot((b+c)/2)$. Hence nondegenerate routes exist exactly for $k<(b-c)\tan((b+c)/2)/\pi$. A common speed also matches the clocks, and the relative sign of the continuous spin lifts is $(-1)^k$.

A sweep shorter than one full turn additionally requires $k<\cos c-\cos b<2$. Only $k=1$ is possible, and the two latitudes must lie on opposite sides of the equator. With the stronger restriction $\theta\le\pi$ every admissible pair of colatitudes has $\theta(\cos c-\cos b)<2\pi$, so equal lengths and identical vector transport cannot coexist in this family. Allowing arbitrarily many turns and moving $b+c$ up to $\pi$ from below at fixed $b-c$ makes the number of attainable integers $k$ unbounded.

<a id="route-shell-antipodes-great-arc-right-join-classification"></a>

**If the past and future poles are antipodes on $S^3$, how does the choice of admissible arcs affect the [one- versus two-turn comparison](#route-shell-round-shell-one-two-orthogonal-same-clocks)?** `MODEL` Take poles $p,-p$ and require each leg to be a minor great-circle arc with length strictly between zero and $\pi$. An orthogonal join means perpendicular tangent lines at the joining point. A smooth great semicircle serves separately as a reference route.

`ARGUED` There is no pole-to-pole route $p\to u\to-p$ with one right-angle join. Its two legs lie on the same great circle in the plane spanned by $p,u$, so their tangent lines coincide at $u$. For two right-angle joins write the route as $p\to u\to v\to-p$ and set $x=p\cdot u,\ y=u\cdot v,\ z=p\cdot v$. At $u$, projecting $p,v$ onto the tangent space and imposing perpendicularity gives $z=xy$. At $v$ the other join gives $x=yz$. The nondegenerate middle leg has $|y|<1$, forcing $x=z=0$. Conversely, any two distinct, nonantipodal waypoints $u,v$ on the equator $p^\perp\cap S^3$ give two right angles. The outer legs both have length $\pi/2$, and the full length is $\pi+\arccos(u\cdot v)$. A pole-to-pole comparison therefore depends on the allowed arcs and on whether an orthogonal operation denotes travelling a quadrant or turning at a join.

<a id="route-shell-antipodes-right-joins-bisector-spin"></a>

**Which direct semicircle reproduces the terminal pointer transport for [two orthogonal equatorial joins](#route-shell-antipodes-great-arc-right-join-classification)?** `MODEL` On the route $p\to u\to v\to-p$, put $w=(u+v)/\|u+v\|$. In ambient four-dimensional coordinates both endpoint tangent spaces are $p^\perp$. The direct semicircle through $w$ sends $w$ to $-w$ and fixes the tangent vectors perpendicular to it, giving the transport $H_w x=x-2(w\cdot x)w$.

`ARGUED` The broken route sends the initial tangent $u$ first to $-p$, keeps $-p$ fixed on the middle equatorial arc, and finally sends it to $-v$. Put $y=u\cdot v$. The tangent $(v-yu)/\sqrt{1-y^2}$ follows the middle arc to $(yv-u)/\sqrt{1-y^2}$ and stays fixed on the outer legs. A vector normal to $\operatorname{span}(p,u,v)$ also stays parallel throughout. In the common ambient coordinates, each route's transport has determinant $-1$ because the poles have opposite outward normals and intrinsic transport preserves orientation. On $\operatorname{span}(u,v)$ the broken route thus gives the reflection sending $u$ to $-v$, which is precisely $H_w$. The terminal vector frame identifies the direct semicircle up to the two choices $w,-w$.

For a coherent signed spin reference, continuously shrink the middle arc to $v=u$. The broken route then coincides with the direct route through $w=u$. The vector transports agree throughout the deformation, so the relative spin sign stays $+1$. The direct reference through $-w$ gives relative sign $-1$. To check this in the unit-quaternion left translation frame, take $p=1$. Along $\exp(tw)$ the relative tangent rotation about $w$ has angle $-t$. The semicircle's spin factor is $\exp(-\pi w/2)$, whose sign reverses on replacing $w$ by $-w$. For example $u=i$ and $v=(7i+24j)/25$ have rational positive bisector $w=(4i+3j)/5$. These pointer comparisons coexist with a broken path exceeding the direct semicircle in length by the middle equatorial arc.

<a id="route-shell-pole-clock-spin-circle-of-routes"></a>

**Do the [terminal pole-to-pole transport](#route-shell-antipodes-right-joins-bisector-spin) and a zero clock recover both equatorial waypoints?** `MODEL` First read the terminal vector frame to determine the bisector axis $\{\pm w\}$. Choose one end $w_0$ for the direct reference semicircle. Let $\sigma=+1$ if the true oriented bisector is $w_0$, and $\sigma=-1$ for the other end. At common speed $3/5$ in the ultrastatic product, the broken route adds the middle arc length $\beta\in(0,\pi)$, giving a proper-time difference $D=4\beta/3$ at first arrival. Coherently store the two readings, compensate the arrival lag and recombine the signed spin and phase branches. Each trial uses one shared ordinate $\gamma$, drawn from the signed zeros with multiplicity and weights $1/[Z(1+\gamma^2)]$. Put $F(t)=\mathbb E\cos(\gamma t)$. [Upstream frozen classical RH declaration](https://github.com/the-omega-institute/trureturing/blob/074c85a26518083daac921bba2e56bbcc98d66e4/Golden/Frozen/state/D5/S3/Zeros/GRH.lean.json)

`ARGUED` The dark port gives $P(g)=[1-\sigma F(gD)]/2$. Its zero-gain reading determines $\sigma$ and thus the oriented $w$. The [first prime corner of the explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) puts the first positive-gain corner of the full spectrum at $g_*=3\log2/(4\beta)$, with slope jump $-\sigma\,2\beta\log2/(3Z\sqrt2)$. This location determines $\beta$. The ordered waypoint pairs giving all these terminal readings are precisely
$$
u=\cos(\beta/2)w+\sin(\beta/2)h,\qquad
v=\cos(\beta/2)w-\sin(\beta/2)h,\qquad h\in p^\perp\cap w^\perp,\quad \|h\|=1 .
$$
The unit circle in this plane is the remaining freedom. Measuring the components of $u$ along two calibrated orthogonal directions in the plane recovers $h$. Measuring one component generally leaves two reflected routes. A finite zero table smooths the corner used by this inversion.

<a id="route-shell-pole-circle-four-coherent-memory-copies"></a>

**How many directional memories distinguish preparations on the [unresolved circle of pole-to-pole paths](#route-shell-pole-clock-spin-circle-of-routes)?** `MODEL` Take $p=1,\ w=i$ and set $u=(4i+3h)/5,\ v=(4i-3h)/5$, with $h=(\cos\phi)j+(\sin\phi)k$. The first preparation chooses uniformly from $\phi=0,\pi/2,\pi,3\pi/2$. The second rotates all four choices through $\theta$ with $(\cos\theta,\sin\theta)=(3/5,4/5)$. All eight directions are distinct and rational. Terminal transport, proper time and any zero clock coupled only to proper time agree. From one selected classical direction prepare $n$ fresh memories, each in $|\phi\rangle=(|0\rangle+e^{i\phi}|1\rangle)/\sqrt2$. Give the two preparations equal prior probabilities.

`ARGUED` A computational-basis matrix element of the $n$-memory state carries the factor $e^{i(k-\ell)\phi}$, where $k,\ell$ are the excitation counts of its basis vectors. The four directions leave only terms with $4\mid k-\ell$. With $n\le3$ this requires $k=\ell$, so the two density matrices agree. With $n=4$ their difference contains only $|0000\rangle\langle1111|$ and its adjoint, with single coefficient of modulus $|1-e^{4i\theta}|/16$. The Hermitian two-state block has opposite eigenvalues. Its optimal equal-prior binary measurement gives success
$$
\frac12+\frac{|1-e^{4i\theta}|}{32}=\frac{14}{25}.
$$
If each new memory instead uses an independent fresh direction draw, both models produce $(I/2)^{\otimes n}$ and the best success is one half for every $n$. The four-memory difference comes from retaining the same route choice across the four preparations.

<a id="route-shell-pole-circle-memory-error-exponent"></a>

**How does the error change when the [four records of one waypoint direction](#route-shell-pole-circle-four-coherent-memory-copies) are extended to any number $n$?** `MODEL` Compare the same two four-direction preparations at relative angle $\theta$. Share one direction draw across all records and permit a joint measurement. Group excitation counts $k$ by their residue modulo four and write
$$
p_r=2^{-n}\sum_{k\equiv r(4)}\binom nk,\qquad
b_r=2^{-n}\sum_{k\equiv r(4)}\binom nk e^{ik\theta},\qquad 0\le r<4,
$$
with $0\le k\le n$ in each sum. `ARGUED` Each preparation has a positive operator of rank at most one in each block. Its vector has squared norm $p_r$, and the two vectors have inner product $b_r$ up to conjugation. Their difference of outer products has trace norm $2\sqrt{p_r^2-|b_r|^2}$. Thus optimal equal-prior success is $P_n=1/2+(1/2)\sum_r\sqrt{p_r^2-|b_r|^2}$.

The fourth-root filter gives $b_r=(1/4)\sum_{\ell=0}^3 i^{-r\ell}[(1+i^\ell e^{i\theta})/2]^n$. The four squared moduli in brackets are $4/5,1/10,1/5,9/10$, respectively. The unique largest term gives $|b_r|\sim(1/4)(9/10)^{n/2}$, and $p_r\to1/4$. Rationalizing $p_r-\sqrt{p_r^2-|b_r|^2}$ as $|b_r|^2/(p_r+\sqrt{p_r^2-|b_r|^2})$ before summing yields
$$
1-P_n\sim\tfrac14(9/10)^n .
$$
Here the growing resource is the number of memories prepared from one chosen itinerary. The terminal position and both travel clock readings agree under the two direction preparations.

<a id="route-shell-round-one-two-join-detuning-first-prime"></a>

**How sensitively can a zero phase clock detect a departure from the [equal-clock one- and two-turn itineraries](#route-shell-round-shell-one-two-orthogonal-same-clocks)?** `MODEL` Fix the latitudes $c=\arcsin(3/5)$ and $b=\pi-\arcsin(4/5)$ and the sweep $10\pi/7$. The inverse sines are complementary, giving $b-c=\pi/2$. At initial colatitude $a_0=c+\pi/7$ both path lengths are $3\pi/2$. At common speed $3/5$ they arrive at $5\pi/2$ with proper time $2\pi$. Move the shared starting point to $a=a_0+\xi$, keeping $c<a<b$. The two routes still have the same start and end in each run.

`ARGUED` The length difference A minus B is $-2\xi$, so the proper-time difference is $-8\xi/3$. The latitudes and their sweep stay fixed, leaving equal vector transport and relative spin sign $-1$. Coherently store the first-arrival readings and compensate their arrival lag. With one shared weighted signed zero draw in each trial and other phases calibrated, put $F(t)=\mathbb E\cos(\gamma t)$ and $D=8|\xi|/3$. The port dark for the positive reference now gives $P(g)=[1+F(gD)]/2$. At exact tuning this port is bright at every gain. For $\xi\ne0$ the [first prime corner in the explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) gives
$$
g_*=\frac{3\log2}{8|\xi|},\qquad P'(g_*+)-P'(g_*-)=\frac{4|\xi|\log2}{3Z\sqrt2}.
$$
A corner search on the open interval $0<g<G$ thus misses the first prime jump whenever $|\xi|\le3\log2/(8G)$. This bound describes full-spectrum corner observations. Evaluating a finite-precision experiment also requires spectral truncation and gain-resolution errors.

## D.5.18.12 Midpoint records on equal-clock pole routes {#route-shell-midpoint-transport-and-memory}

<a id="route-shell-poles-equal-clock-midpoint-transport"></a>

**If two paths leave the same pole, meet at the equator and meet again at the antipode with equal proper-time phases at both events, what can still be measured in transit?** `MODEL` In the ultrastatic time product with the unit $S^3$, take $p=1,\ u=i,\ v=j,\ w=(i+j)/\sqrt2$. The broken route $p\to u\to v\to-p$ travels three great-circle quadrants at constant speed $3/5$, making two right-angle joins. The direct route follows the smooth great semicircle through $w$, moving at $4/5$ and waiting $5\pi/8$ at each of the arclengths $\pi/4$ and $3\pi/4$. Light speed is one. Pointers undergo spatial parallel transport with no extra rotation during waits or at corners.

`ARGUED` The central equatorial arc of the broken route has midpoint $w$. Both clocks first reach $w$ at $t=5\pi/4$ with proper time $\pi$. The broken clock runs at $4/5$, while the direct clock accumulates $3\pi/8+5\pi/8$ on its first half. Both first reach $-p$ at $t=5\pi/2$ with proper time $2\pi$. Any zero clock coupled only to proper time therefore agrees entry by entry at both common events. Every terminal oriented pointer and coherently referenced spin also agrees because $w$ is the [positive bisector](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-antipodes-right-joins-bisector-spin).

At the common equatorial event $w$, however, the two first halves enclose the spherical triangle $p,u,w$. Its angles are $\pi/4,\pi/2,\pi/2$, so parallel transport on the unit sphere differs by $\pi/4$. A pointer in the triangle's tangent plane distinguishes the routes at the exact event where the clocks agree. The second halves cancel this angular difference at the antipode.

<a id="route-shell-pole-midpoint-clock-speed-threshold"></a>

**With a speed cap, how large a detour can still [match both clocks at the equator and the antipode](#route-shell-poles-equal-clock-midpoint-transport)?** `MODEL` Let the broken route have length $L=\pi+\beta$ with $0<\beta<\pi$ and constant speed $3/5$. The direct semicircle has length $\pi$ and permits forward travel and waits with maximum speed $V<1$. On the broken route, coordinate duration minus proper time equals $L/3$. With $q(v)=v/(1+\sqrt{1-v^2})$, the direct-route deficit is $\int q(v)\,d\ell$, bounded above by $\pi q(V)$.

`ARGUED` The necessary condition $q(V)\ge L/(3\pi)$ also suffices for the clocks to first reach $w$ and the antipode together and to show equal proper time at both events. Put $x=L/\pi$ and $q=x/3$. Move the direct clock at constant speed $v_q=2q/(1+q^2)$ whenever it is travelling. The broken route takes coordinate time $5L/3$. Divide the following waiting time equally between the quarter and three-quarter marks on the direct route:
$$
W=\frac{5L}{3}-\frac{\pi}{v_q}=\frac{3\pi}{2}(x-x^{-1}) .
$$
Symmetry gives the same first-arrival time for each half and a clock deficit of $L/6$ on each half. Proper times therefore match at both events. The minimum cap is exactly $v_q$. A cap of $4/5$ admits precisely $\beta\le\pi/2$, including equality. Admitting every $0<\beta<\pi$ requires $V\ge12/13$. These bounds use the prescribed broken-route speed and the permission for the direct clock to wait.

<a id="route-shell-pole-midpoint-pointer-reconstructs-waypoints"></a>

**How much of the route can a single intermediate reading recover in the [experiment with equal clocks at the equator and antipode](#route-shell-poles-equal-clock-midpoint-transport)?** `MODEL` On the unit three-sphere let $\alpha=\beta/2\in(0,\pi/2)$ and take orthonormal $w,h\in p^\perp$. The two equatorial waypoints are $u=\cos\alpha\,w+\sin\alpha\,h$ and $v=\cos\alpha\,w-\sin\alpha\,h$. The broken route runs from $p$ through $u$ to the midpoint $w$ of its equatorial segment, then goes through $v$ to $-p$. Write $B$ for spatial parallel transport on $p\to u\to w$ and $D$ for transport on the direct arc $p\to w$. Use the known direct reference to express the midpoint output in the starting frame, measuring $R=D^{-1}B$.

`ARGUED` An initial vector pointing along $u$ reaches $-p$ after the first quadrant and stays at $-p$ on the equator, so $Bu=-p=Dw$. The map $R$ fixes the normal to $w,h$ and preserves orientation. It therefore rotates exactly by $-\alpha$ in the ordered plane $(w,h)$. Prepare a single directed pointer along $w$. Its calibrated reading is precisely the second waypoint:
$$
y=Rw=\cos\alpha\,w-\sin\alpha\,h=v,\qquad
u=2(w\cdot y)w-y,\qquad \beta=2\arccos(w\cdot y).
$$
The arc angle $\beta$ may be unknown. This three-component midpoint observation determines the full ordered pair of waypoints. Waiting until the antipode to compare frames loses the intervening equatorial direction. The derivation uses a readable classical pointer and a calibrated oriented bisector $w$.

<a id="route-shell-pole-midpoint-pointer-angular-resolution"></a>

**How does finite precision of the [midpoint pointer](#route-shell-pole-midpoint-pointer-reconstructs-waypoints) affect the recovered waypoints?** `MODEL` Calibrate $w$ and first fix $\alpha=\beta/2\in(0,\pi/2)$. Prepare a unit pointer along $w$. Allow ambient Euclidean error at most $\epsilon$ in its calibrated reading $y$, so the reported three components may lie off the unit sphere. Estimate the second waypoint by the reported vector and the first by $2(w\cdot y)w-y$. The latter is an orthogonal linear map, so each waypoint estimate has error at most $\epsilon$.

`ARGUED` For the unit transverse direction $h$, routes separated by azimuth $\delta\in[0,\pi]$ have pointer chord distance $2\sin\alpha\sin(\delta/2)$. Two closed error balls of radius $\epsilon$ intersect exactly when this distance is at most $2\epsilon$. The greatest angular separation compatible with a common report is therefore $2\arcsin(\min\{1,\epsilon/\sin\alpha\})$. As the detour angle shrinks, the waypoint estimates keep their absolute precision while the unit transverse direction becomes harder to resolve.

One can also optimize the preparation before the direction is known. For opposite orders $h,-h$, any initial unit pointer $r$ yields midpoint outputs separated by $2\sin\alpha\sqrt{(r\cdot w)^2+(r\cdot h)^2}$. In the transverse plane one may choose $h$ perpendicular to the transverse projection of $r$, giving worst-case separation $2\sin\alpha|r\cdot w|$. Only $r=\pm w$ achieves the guarantee $2\sin\alpha$.

<a id="route-shell-pole-midpoint-spin-two-passes"></a>

**If a spin replaces the [oriented midpoint pointer](#route-shell-pole-midpoint-pointer-reconstructs-waypoints), how well can one measurement identify opposite waypoint orders?** `MODEL` The two equally likely preparations choose $h$ and $-h$, with the labelled direction $h$ defining the possible answers. This label is available to the measurement. Preparation only needs $w$. The two midpoint transports calibrated against the direct reference are inverses, rotating by $\mp\alpha$ in the plane $(w,h)$, where $\alpha=\beta/2$.

`ARGUED` Prepare a pure spin with Bloch vector $w$. The two output Bloch vectors are separated by $2\alpha$, so the pure-state overlap has modulus $\cos\alpha$ and optimal equal-prior success is $(1+\sin\alpha)/2$. The relative unitary has eigenvalues $e^{\pm i\alpha}$. For any input and retained quantum reference, purify the input. The overlap of the outputs is a convex combination of the two eigenvalues and has modulus at least $\cos\alpha$. This bounds single-use performance even with an ancilla.

For $\beta=\pi/2$ one has $\alpha=\pi/4$, giving single-use success $(2+\sqrt2)/4$. Keep the selected itinerary fixed over two calls. Coherently return the calibrated spin to its input frame and apply the same midpoint transport a second time. The successive rotations now turn by $\mp2\alpha$. The output Bloch vectors are the antipodal $h$ and $-h$, which a single final measurement distinguishes perfectly. The two calls share the route label and a reusable frame calibration.

<a id="route-shell-pole-tilted-spin-four-way-record"></a>

**How does a [four-direction memory](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-pole-circle-four-coherent-memory-copies) perform when spatial transport itself prepares the spin records?** `MODEL` Take $w=i$ and $h=(\cos\phi)j+(\sin\phi)k$. Compare four equally spaced, equiprobable azimuths with a second square rotated by $\theta$, where $(\cos\theta,\sin\theta)=(3/5,4/5)$. Each route preparation draws $\phi$ once. Prepare each spin with Bloch vector $w$, apply the same midpoint transport and calibrate against the direct frame. For $\alpha=\beta/2$, each output Bloch vector is $\cos\alpha\,w-\sin\alpha\,h$. In the $w$ eigenbasis the state can be written as $\cos(\alpha/2)|0\rangle-e^{i\phi}\sin(\alpha/2)|1\rangle$.

`ARGUED` The four azimuths leave only matrix elements whose excitation counts differ by a multiple of four. Up to three spins give the same averaged state. With four spins only $|0000\rangle\langle1111|$ and its adjoint differ. Each coefficient difference has modulus $(\sin\alpha)^4|1-e^{4i\theta}|/16$. The optimal joint measurement of these four spins has equal-prior success
$$
P_4=\tfrac12+\frac{(\sin\alpha)^4|1-e^{4i\theta}|}{32}
=\tfrac12+\tfrac3{50}\sin^4\alpha .
$$
For instance $\beta=\pi/2$ gives $103/200$. Changing the detour angle changes the transverse radius of the spin's Bloch circle and thus the contrast in this fourth-order reading. The rate applies to the specified $w$ inputs and shared direction draw.

<a id="route-shell-pole-midpoint-whichway-visibility"></a>

**If an observer marks the spin at the [shared equatorial clock event](#route-shell-poles-equal-clock-midpoint-transport) and both arms continue coherently to the antipode, what appears at the terminal port?** `MODEL` Calibrate the midpoint frame against the direct route. The direct and broken midpoint spin transports are $I,R$, with relative rotation $-\alpha$ in the Bloch plane $(w,h)$. The two routes originally have equal signed total transport. Prepare a pure spin along $w$ and apply the same marker to both arms at the midpoint, with $M|\pm w\rangle=|\pm w\rangle|m_\pm\rangle$. The normalized records have calibrated real overlap $\kappa\in[0,1]$. Balance the path weights, compensate other phases and align the final modes.

`ARGUED` After undoing the common total transport, the two joint states are obtained by applying $M$ and $(R^\dagger\otimes I)MR$ to $|+w\rangle$. Write $p=(1-\cos\alpha)/2$. The direct arm leaves record $m_+$. The reduced broken-arm marker is a mixture of $m_+,m_-$ with weights $1-p,p$. Their marker-only trace distance is $D_{\rm mem}=p\sqrt{1-\kappa^2}$. The joint branch overlap is $V=1-p(1-\kappa)$: on projecting onto the original spin and $m_+$, the two broken-arm projections contribute $1-p$ and $p\kappa$. The calibrated dark-port probability is $P_{\rm dark}=(1-V)/2$, giving
$$
\left(1-\frac{2P_{\rm dark}}{p}\right)^2+\left(\frac{D_{\rm mem}}{p}\right)^2=1 .
$$
At $\alpha=\pi/4$ with orthogonal records, $P_{\rm dark}=(1-1/\sqrt2)/4$. Marking the spin changes the terminal reading even though the clock times and the unmarked terminal transports were separately matched.

<a id="route-shell-pole-midpoint-detector-axis-knowledge"></a>

**Can changing the direction of the memory measurement reveal more route information at the same [terminal fringe visibility](#route-shell-pole-midpoint-whichway-visibility)?** `MODEL` Prepare a pure spin along $w$. At the midpoint the direct and broken Bloch vectors are $w$ and $v=\cos\alpha\,w-\sin\alpha\,h$. Record the two spin eigenstates along a unit axis $n$ in two marker states with fixed overlap $\kappa\in[0,1)$. The reduced marker mixtures differ only in their weights, so their trace distance is
$$
D_n=\tfrac12 |n\cdot(w-v)|\sqrt{1-\kappa^2}.
$$

`ARGUED` If $h$ is calibrated, choose $n$ parallel to $w-v$ to attain the maximum $\sin(\alpha/2)\sqrt{1-\kappa^2}$. If one deterministic axis must be chosen before $h$ is known, write $n_\parallel=n\cdot w$ and $n_\perp=n-n_\parallel w$. Over the transverse circle the minimum of $|n\cdot(w-v)|$ is $\max\{0,(1-\cos\alpha)|n_\parallel|-\sin\alpha\|n_\perp\|\}$. Only $n=\pm w$ maximizes the worst-case distance, at $\sin^2(\alpha/2)\sqrt{1-\kappa^2}$.

In the same experiment at a given $h$, both specified axes lie in the plane $(w,h)$. Write the marker as a sum-record component multiplying $I$ and a difference-record component multiplying the Pauli operator $\sigma_n$. The two record components are orthogonal because $\kappa$ is real. The branch overlap is $\big[(1+\kappa)+(1-\kappa)\cos\alpha\big]/2$. The axis and its inverse-rotated image differ by $\alpha$, and their cross product is perpendicular to the initial Bloch vector $w$. The two axis choices therefore give the same terminal fringe while leaving different amounts of route information in the marker. For example, with $\cos\alpha=3/5$, $\sin\alpha=4/5$ and $\kappa=3/5$, the calibrated-direction and fixed longitudinal markers give distances $4/(5\sqrt5)$ and $4/25$, respectively, at the same visibility $23/25$.

<a id="route-shell-pole-marked-clock-two-calibrations"></a>

**When both the [midpoint marker](#route-shell-pole-midpoint-whichway-visibility) and a clock delay affect port brightness, how can they be measured separately?** `MODEL` Fix a known detour angle $\alpha$ and mark spin only along $w$. Write $p=(1-\cos\alpha)/2$, giving branch visibility $V=1-p(1-\kappa)>0$. Introduce a scalar phase delay $d$ independent of the spin and record. Recombine at one event with storage states matched and other phases calibrated. For example, for equatorial detour $\beta=\pi/2$ retain the first half and its marker. Move the direct clock at speed $v$ along its remaining $\pi/2$ and wait $5\pi/4-\pi/(2v)$ inside this half. First arrivals still agree. The direct-minus-broken proper-time difference is $d=\pi/4-(\pi/2)q(v)$, where $q(v)=v/(1+\sqrt{1-v^2})$. The speeds $3/5,4/5,12/13$ give $+\pi/12,0,-\pi/12$, respectively. The two arms share one critical-line zero draw. Use the full signed spectrum with multiplicity and weights $1/[Z(1+\gamma^2)]$, and set $F(t)=\mathbb E\cos(\gamma t)$. At controlled gain $g$ the dark-port reading is $P(g)=[1-VF(gd)]/2$. [Upstream frozen classical RH declaration](https://github.com/the-omega-institute/trureturing/blob/074c85a26518083daac921bba2e56bbcc98d66e4/Golden/Frozen/state/D5/S3/Zeros/GRH.lean.json)

`ARGUED` Measuring zero gain gives $V=1-2P(0)$ and $\kappa=1-2P(0)/p$. For $d\ne0$, the [first prime corner in the explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) gives $g_*=\log2/|d|$ with slope jump $J=-V|d|\log2/(2Z\sqrt2)$. The two measurements must satisfy
$$
\frac{g_*J}{1-2P(0)}=-\frac{(\log2)^2}{2Z\sqrt2}.
$$
The readings recover the marker overlap and the magnitude of the delay separately. The symmetric zero spectrum gives identical curves for $d$ and $-d$. A scan restricted to $0<g<G$ contains the first corner only when $|d|>\log2/G$. At $d=0$ the curve is constant. Absolute error $\epsilon$ in zero-gain brightness gives at most $2\epsilon/p$ absolute error in $\kappa$, reducing overlap resolution for a small detour angle. With an exact continuous trace at arbitrarily small gains, the short-delay law $ZF(t)=Z+(|t|/2)\log|t|+O(|t|)$ gives $\lim_{g\downarrow0}[P(g)-P(0)]/[g\log(1/g)]=V|d|/(4Z)$. This distinguishes what can be resolved from the whole trace and from its prime corners alone. A finite zero table has a smooth response and requires a separate calibration. [Short-delay derivation](https://github.com/the-omega-institute/trureturing-books/blob/eb0754d540818334186b8b7bf522c16d4735b32f/books/omega-unification/en/ch03-s04-s09-prime-power-local-recovery.md#prime-local-clock-law-local-logarithm)

<a id="route-shell-pole-marker-random-axis-disclosure"></a>

**When a [midpoint analyzer axis](#route-shell-pole-midpoint-detector-axis-knowledge) can be randomized and logged, when should it lie in the transverse plane?** `MODEL` Fix the unknown route direction $h$ first. Independently draw an axis $n$ and retain its label. After marking, disclose $h$ to the decoder for equal-prior discrimination of the direct and broken routes. Write $A=1-\cos\alpha$ and $B=\sin\alpha$. For a given $h$, marker trace distance with the axis log available is $\sqrt{1-\kappa^2}\,\mathbb E_n|n\cdot(Aw+Bh)|/2$.

`ARGUED` Randomly rotating the choice of axis about $w$ equalizes performance across $h$ at the original strategy's azimuthal average. It suffices to use a fixed polar angle $\delta\in[0,\pi/2]$ and uniform azimuth, then optimize that angle. Put $a=A\cos\delta,\ b=B\sin\delta$. The quantity to maximize is the uniform azimuthal mean of $|a+b\cos\phi|$. For $a\ge b$ it equals $a$. For $0\le t=a/b\le1$ the integral gives
$$
\frac{2AB}{\pi}\frac{\sqrt{1-t^2}+t\arcsin t}{\sqrt{A^2+B^2t^2}} .
$$
The derivative has the sign of $A^2\arcsin t-B^2t\sqrt{1-t^2}$. With $x=\arcsin t$, the ratio $t\sqrt{1-t^2}/\arcsin t=\sin(2x)/(2x)$ decreases strictly, so any interior critical point is a minimum. Comparing the longitudinal and transverse endpoints gives optimal worst-case trace distance $\sqrt{1-\kappa^2}\max\{A/2,B/\pi\}$. The crossover is $\tan(\alpha/2)=2/\pi$. Small detours favor uniform transverse axes.

If the decoder never receives $h$, a uniform direction prior bounds worst-case discrimination from above. The transverse component averages to zero. Every logged axis law then yields trace distance at most $\sqrt{1-\kappa^2}\,A/2$, attained for every $h$ by $n=w$. The disclosure time of the path label determines whether axis randomization improves the result.

<a id="route-shell-pole-complex-marker-phase-disk"></a>

**Can a terminal fringe change when the midpoint marker states differ only by phase and their record alone cannot identify the route?** `MODEL` In the [midpoint spin marker on matched-clock routes](#route-shell-pole-midpoint-whichway-visibility), now allow a complex overlap $\kappa=\langle m_+|m_-\rangle$, with $|\kappa|\le1$, in the marking isometry. The relative controlled phase is an apparatus calibration. Specifying the two marker rays alone leaves that phase undetermined. Put $p=(1-\cos\alpha)/2$ for $0<\alpha<\pi/2$.

`ARGUED` The joint branch overlap is $\zeta=1-p+p\kappa$, and the marker-only trace distance is $D_{\rm mem}=p\sqrt{1-|\kappa|^2}$. They satisfy
$$
D_{\rm mem}^2+|\zeta-(1-p)|^2=p^2 .
$$
A two-dimensional marker can realize every allowed $\kappa$. Thus $\zeta$ fills the disk of center $1-p$ and radius $p$, with $|\zeta|\ge\cos\alpha>0$. For example, $\kappa=-1$ gives the same marker ray and $D_{\rm mem}=0$, yet $\zeta=\cos\alpha$ and the dark-port probability at zero reference phase is $p$. The relative phase induced between the spin sectors is measurable at the terminal port.

With an [independent zero-clock delay](#route-shell-pole-marked-clock-two-calibrations), vary the reference phase $\vartheta$ to obtain $P_\vartheta(g)=[1-\mathrm{Re}(e^{i\vartheta}\zeta)F(gd)]/2$. Then $(1-2P_0(g))+i(2P_{\pi/2}(g)-1)=\zeta F(gd)$. Its two components at zero gain measure $\zeta$. Dividing the complex reading at any gain by the zero-gain reading recovers $F(gd)$ independently of the marker phase.

<a id="route-shell-pole-marker-optimal-finite-axis-catalogue"></a>

**If a [random transverse axis](#route-shell-pole-marker-random-axis-disclosure) must come from $K$ settings, how much worst-case resolution remains?** `MODEL` Disclose $h$ after marking. Draw an unoriented transverse unit axis $n_j$ with probability $p_j$ and log its label. Choose both directions and weights freely, with at most $K\ge2$ settings. Worst-case trace distance with the log available is $\sin\alpha\sqrt{1-\kappa^2}/2$ times $\min_{\|h\|=1}\sum_j p_j|n_j\cdot h|$, with $h$ in the transverse plane.

`ARGUED` The last factor is the centered inradius of the planar segment sum $Z=\sum_j p_j[-n_j,n_j]$. Collinear axes give zero. Otherwise $Z$ has perimeter $4\sum_jp_j=4$ and at most $m\le2K$ sides, since each generating segment is traversed in each direction along the boundary. If $Z$ contains a disk of radius $r$, move all support lines inward until they touch the disk. Their polygon lies inside the original one. The angles $\delta_j$ between successive outward normals sum to $2\pi$, so its perimeter is $2r\sum_j\tan(\delta_j/2)\ge2mr\tan(\pi/m)$. The factor $m\tan(\pi/m)$ decreases for $m\ge3$, yielding
$$
r\le \frac1K\cot\!\left(\frac{\pi}{2K}\right).
$$
Equally spaced unoriented axes with equal probabilities give the regular $2K$-gon and attain the bound. For two orthogonal axes the worst-case distance is $\sin\alpha\sqrt{1-\kappa^2}/4$. As the number of settings grows, it tends to $\sin\alpha\sqrt{1-\kappa^2}/\pi$.

<a id="route-shell-pole-marking-hexagram-hours"></a>

**When the 64 hexagram gates choose the midpoint spin analyzer, do one and two updates supply the same route information?** `MODEL` Set $w=i,\ q_0=1$. At each step independently draw left and right trigrams $l,r$ uniformly from $\{(1\pm i\pm j\pm k)/2\}$. Update $q\mapsto l q r^{-1}$ and use $n=q i q^{-1}$ as the signed marking axis. The decoder retains the axis label and learns $h=h_jj+h_kk$ after marking. [Bilateral gates in *Quantum Geometry*, §38.18](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)

`ARGUED` Of the 64 first-step choices, 16 give each of $+i,-i$ and eight give each of $+j,-j,+k,-k$. On unoriented coordinate lines every trigram shifts cyclically by one, with four choices for each direction. The difference of left and right exponents has expectation $1/4$ under either nontrivial character of the cyclic group of order three. After $m$ independent updates the line probabilities are $P_i=(1+2\cdot4^{-m})/3$ and $P_j=P_k=(1-4^{-m})/3$. For $m\ge1$ both signs on each line are equiprobable. Within either cyclic class the four rotations cover all four orientation-preserving diagonal sign changes, and multiplication by independent rotations preserves uniformity within the resulting class.

Put $A=1-\cos\alpha,\ B=\sin\alpha$. The [marker with logged axes](#route-shell-pole-marker-random-axis-disclosure) gives trace distance $\sqrt{1-\kappa^2}[A P_i+B P_j(|h_j|+|h_k|)]/2$ at fixed $h$. The worst azimuth makes the sum of absolute components one. An extra step improves worst-case distance for $B>2A$ and lowers it for $B<2A$. At $\tan(\alpha/2)=1/2$ the pair $(\cos\alpha,\sin\alpha)$ equals $(3/5,4/5)$, and every step count has worst-case distance $\sqrt{1-\kappa^2}/5$. If the signed axis labels are discarded with the apparatus's original positive and negative marker labels left in place, sign symmetry gives identical memory mixtures on both routes for every $m\ge1$.

<a id="route-shell-pole-hexagram-minimum-axis-labels"></a>

**Can the six signed outcomes of the [hexagram-generated analyzer](#route-shell-pole-marking-hexagram-hours) be compressed into fewer log labels?** `MODEL` After at least one update, every $n\in\{\pm i,\pm j,\pm k\}$ has positive probability $\mu_n$. Allow deterministic processing of the classical axis label alone while preserving the already prepared marker state. Take $0\le\kappa<1$, $0<\alpha<\pi/2$, $A=1-\cos\alpha$ and $B=\sin\alpha$. Grouping axes into log classes $b$ gives the following marker trace distance at a disclosed $h$:
$$
\frac{\sqrt{1-\kappa^2}}2\sum_b\left|\sum_{n\in b}\mu_n\,n\cdot(Ai+Bh)\right|.
$$

`ARGUED` Preserving all six-label information for every previously unknown $h$ requires equality in the absolute-value triangle inequality within each class. The six signed terms are proportional to $\pm A,\ \pm B h_j,\ \pm B h_k$. For any two distinct labels one can choose a unit azimuth $h$ making their contributions strictly opposite in sign. Merging any two therefore loses distinction for some azimuth. The smallest log preserving the full distance in every direction has six labels.

If the particular $h$ is disclosed before compression, one bit suffices. Group the axes by the sign of $n\cdot(Ai+Bh)$, assigning zero terms arbitrarily. The triangle inequality is now an equality for this $h$. With no axis label retained the two marker mixtures agree by sign symmetry. The six-label and one-bit requirements correspond to different disclosure times.

## D.5.18.13 Coherent one- and two-step programs on the 64 gates {#route-shell-hexagram-coherent-programs}

<a id="route-shell-hexagram-coherent-path-sum"></a>

**What endpoints do one and two rounds of the [64 gates](#route-shell-pole-marking-hexagram-hours) give when the gate labels remain coherent and are then erased?** `MODEL` Use the 12 projective Hurwitz rotor classes, forming the tetrahedral group $A_4$, as an orthonormal program basis. Start at its identity. At each step prepare a fresh control in the uniform superposition of the 64 left and right trigram labels, apply the controlled update $q\mapsto lqr^{-1}$ and project that control back onto its initial superposition. Read the program conditioned on success at every projection. The unnormalized one-step operator is $K=(1/64)\sum_{l,r}U_{l,r}$.

`ARGUED` Let $H$ be the Klein four subgroup of $A_4$. The eight projective trigram rotors uniformly fill the two nonidentity cosets of $A_4/H$. For $m\ge1$ put $t=4^{-m}$. The sums of amplitudes in the three cosets are $\pi_0=(1+2t)/3$ and $\pi_1=\pi_2=(1-t)/3$. Amplitudes add over ordered gate histories. The one-step quotient increment has mean $1/4$ under either nontrivial character, and the four program labels within each coset have equal weight. Each actual label has amplitude $\pi_j/4$. The probability of successful erasure at every step is therefore
$$
S_m=\frac14\sum_j\pi_j^2=\frac{1+2\cdot16^{-m}}{12}.
$$
In the retained subensemble, the three Hopf coordinate-line probabilities are $\pi_j^2/\sum_k\pi_k^2$. One step gives $S_1=3/32$ and line probabilities $(2/3,1/6,1/6)$. Two steps give $S_2=43/512$ and probabilities $(18/43,25/86,25/86)$. Tracing out the gate labels without coherent projection gives a probability mixture of label histories with line probabilities $\pi_j$. The specified gate weights and control readout define this finite path sum.

<a id="route-shell-hexagram-one-two-same-program-ray"></a>

**Can one and two updates in the [finite 64-gate path sum](#route-shell-hexagram-coherent-path-sum) give exactly the same program ray?** `MODEL` Apply a calibrated phase to the controlled gate label. Use a minus sign when the left and right trigrams have the same image in $A_4/H$ and a plus sign otherwise. Keep the uniform control preparation and projection at every step. Starting from the identity program, the signed one-step amplitude sums in the three cosets are $(-1/2,1/4,1/4)$.

`ARGUED` This convolution kernel has eigenvalue zero on constants and $-3/4$ on each nontrivial character. For $m\ge1$ the coset amplitude sums therefore form the vector
$$
\frac{(-3/4)^m}{3}(2,-1,-1).
$$
Its amplitude in each coset is shared equally among four program labels. The probability of obtaining the uniform control output at every step is $S_m=(9/16)^m/6$. Conditional on those outcomes, the full normalized program changes only by a global sign, and its three line probabilities stay at $(2/3,1/6,1/6)$. Reading only the retained program therefore gives exact equivalence of one and two steps. Recording all success flags instead gives $S_2/S_1=9/16$. A coherent comparison of step counts with aligned reference arms, clocks and other phases can also read the relative minus sign supplied by the extra step.

<a id="route-shell-hexagram-signed-lift-parity"></a>

**What remains of the [coincident one- and two-step rays](#route-shell-hexagram-one-two-same-program-ray) if the observer can compare separate labels for $q$ and $-q$ coherently?** `MODEL` Use the twenty-four Hurwitz unit rotors as orthogonal program labels and start at $|+1\rangle$. Each of the 64 bilateral gates still receives a minus sign for quotient increment zero and a plus sign otherwise. Project every control back onto its uniform state. Measure the parity of central inversion $J|q\rangle=|-q\rangle$.

`ARGUED` The calculation uses quaternion multiplication. Write $T$ for the eight trigrams and $\epsilon_{lr}$ for the sign on a gate address. A step sends an amplitude array $f$ to $(Kf)(q)=\sum_{l,r\in T}\epsilon_{lr} f(l^{-1}qr)/64$. Take $f=K|+1\rangle$, $e=(f+Jf)/2$ and $o=(f-Jf)/2$. In order of $\operatorname{Re}q=-1,-1/2,0,1/2,1$, the values of $64e$ per label are $(-4,2,-4,2,-4)$, and those of $64o$ are $(4,-1,0,1,-4)$. Substitution in the same sum gives $Ke=-3e/4$ and $Ko=-3o/16$. At step $m\ge1$, the success probability and the conditional probability of odd parity are therefore
$$
S_m=\frac{(9/16)^m}{12}(1+4\,16^{-m}),\qquad
P_m(J=-1\mid\text{success})=\frac{4\,16^{-m}}{1+4\,16^{-m}}.
$$
Odd parity occurs in one fifth of accepted one-step trials and one in 65 accepted two-step trials. Preparing $(|+1\rangle+|-1\rangle)/\sqrt2$ instead keeps the evolution in the even subspace and recovers the twelve-label program. The step-count distinction depends on the signed information in the preparation.

<a id="route-shell-hexagram-one-two-rh-swap-prime"></a>

**How can a zeta-zero clock reveal a phase error when the [one- and two-step program rays coincide](#route-shell-hexagram-one-two-same-program-ray)?** `MODEL` Start two programs at the identity label. Apply one step to the first and two to the second. Each step gives quotient increment zero a phase $-e^{i\delta}$ and gives the other two increments a positive sign. Each program has fresh independent controls. The same $\delta$ applies to the whole pair. When all control erasures succeed, measure the swap of the two programs. Let $Q$ be the probability per attempted pair of both successful erasure and an antisymmetric outcome.

`ARGUED` The three Fourier coefficients are $x=(1-e^{i\delta})/2$ and $y=-(1+2e^{i\delta})/4$ with multiplicity two. Set $a=|x|^2=\sin^2(\delta/2)$ and $b=|y|^2=(9-8a)/16$. Including the normalization of the inverse Fourier transform and the four equal-amplitude labels per coset gives success probabilities $(a+2b)/12$ and $(a^2+2b^2)/12$ at one and two steps. The Gram determinant of the two unnormalized outputs is $2ab|x-y|^2/12^2$. The antisymmetric projection takes half this value. Since $x-y=3/4$,
$$
Q(\delta)=\frac{ab}{256}=\frac{3-\cos\delta-2\cos(2\delta)}{8192}.
$$
At the calibrated sign $\delta=0$, the accepted programs give zero antisymmetric outcomes. Now draw one signed ordinate $\gamma$ with the book's normalized Poisson weights and set $\delta=g\gamma$. The mean per attempt is $[3-F_\eta(g)-2F_\eta(2g)]/8192$. By the [classical RH zero clock and explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes), the first positive prime corner occurs at $g=(\log2)/2$. Only the doubled frequency reaches the prime two there. The right derivative minus the left is $-\eta\log2/(2048Z\sqrt2)$. This corner belongs to the full spectrum. A finite table gives a smooth cosine sum.

<a id="route-shell-hexagram-all-equal-one-two-phase-masks"></a>

**Which phase choices for the [uniformly controlled 64 gates](#route-shell-hexagram-one-two-same-program-ray) give the same program ray after one and two steps?** `MODEL` Start at the identity label and read the program when every control erasure has succeeded. The phase depends only on the gate's increment $r=0,1,2$ in the cyclic quotient of order three and is the same at every step. Write $a_r$ for the three complex amplitudes. Their magnitudes are $1/2,1/4,1/4$, in that order. The comparison uses the whole ray on the twelve projective program labels.

`ARGUED` Put $\omega=e^{2\pi i/3}$ and $\lambda_k=\sum_{r=0}^2 a_r\omega^{-kr}$. Amplitudes are uniform within each coset. The one- and two-step outputs thus define the same ray exactly when $\lambda_k^2=c\lambda_k$ for every $k$ and a common nonzero $c$. Every nonzero Fourier coefficient must equal $c$. A single nonzero coefficient gives three amplitudes of equal magnitude by Fourier inversion. Three nonzero coefficients give $a_1=a_2=0$. Both possibilities contradict the gate weights. Exactly one coefficient therefore vanishes. Calling its index $j$, inversion gives
$$
a_0=2c/3,\qquad a_r=-c\omega^{jr}/3\quad(r=1,2),\qquad |c|=3/4.
$$
Conversely every $j=0,1,2$ gives the required ray. Up to a common phase these are the three possible settings. In each one an additional step multiplies the success-branch amplitude by $c$, giving a two-to-one-step success probability ratio of $9/16$. Recording successes and failures distinguishes the step counts statistically.

<a id="route-shell-hexagram-signed-phase-fidelity-bound"></a>

**Can retuning the three gate phases erase the step-count difference in the [twenty-four-label program](#route-shell-hexagram-signed-lift-parity)?** `MODEL` Start at $|+1\rangle$. Allow arbitrary phases depending only on the increment in the quotient of order three and reuse the setting at each step. Let $F_{\rm s}$ and $F_{\rm p}$ denote the fidelities between the accepted one- and two-step states in the signed and projective programs, respectively. Fidelity is the squared modulus of the normalized inner product.

`ARGUED` The eight trigrams occupy two conjugacy classes of size four. Their class averages act as $\omega^{\pm j}$ in the quotient characters $\chi_j$ and as $\omega^{\pm j}/2$ in the defining two-dimensional rotor representation twisted by $\chi_j$. Each trigram has real part $1/2$, so its two-dimensional trace is one. Its trace in the three-dimensional rotation representation is zero. The three characters, three doublets and one triplet exhaust the irreducible representations of the binary tetrahedral group, with squared dimensions summing to twenty-four. Each step uses one left class average and one inverse right class average. Consequently a one-dimensional step coefficient $\lambda_j$ is paired with $\lambda_j/4$ in the corresponding doublet. The triplet coefficient vanishes.

Starting from the identity label gives each representation a norm weight equal to its squared dimension divided by the group order. Relative to the projective program, the squared unnormalized norm at step $m\ge1$ gains a factor $(1+4/16^m)/2$. The unnormalized overlap at steps one and two gains a factor $(1+4/64)/2$. Normalization gives
$$
F_{\rm s}=\frac{289}{325}\,F_{\rm p}\ \le\ \frac{289}{325}.
$$
Each of the [three projective phase settings](#route-shell-hexagram-all-equal-one-two-phase-masks) attains the bound. Even at the optimum the trace distance between the two pure signed programs is $6/\sqrt{325}$. The bound is sharp over all three phases with the specified gate weights, input and success readout.

<a id="route-shell-hexagram-discrete-haar-endpoint-test"></a>

**How can an endpoint measurement test whether the [64-gate path sum](#route-shell-hexagram-coherent-path-sum) reproduces a continuous rotor average?** `MODEL` Start at $+1$ and write a unit quaternion as $q=(q_0,q_1,q_2,q_3)$. Take normalized round Haar measure on $S^3$ as the continuous benchmark. Read the program's endpoint label and evaluate
$$
A(q)=q_2^2(q_0^2-q_1^2)^2.
$$
The bilateral gates preserve the group of Hurwitz units. Its twenty-four points consist of eight signed coordinate vectors and sixteen points with all coordinates $\pm1/2$. In the first set either $q_2=0$ or $q_0=q_1=0$. In the second $q_0^2=q_1^2$. Every endpoint thus reads zero for any number of steps, gate weights or postselection on gate labels. The observable is invariant under $q\mapsto-q$, so it also works on projective labels.

`ARGUED` Under the round measure, distinct-coordinate moments give $\mathbb E(q_0^4q_2^2)=3/192$ and $\mathbb E(q_0^2q_1^2q_2^2)=1/192$. Expanding gives $\mathbb E A=1/48$. Six is the least degree of any polynomial vanishing at all gate endpoints with nonzero continuous mean. Indeed, coordinate sign symmetry makes every monomial with an odd exponent average to zero under the uniform gate distribution. At degrees two and four the remaining moments are $\mathbb E q_i^2=1/4$, $\mathbb E q_i^4=1/8$ and $\mathbb E q_i^2q_j^2=1/24$ for $i\ne j$, all equal to their round values. The test distinguishes the specified endpoint measures. An integral on whole paths also needs path weights and a readout.

<a id="route-shell-hexagram-input-odd-weight-optimum"></a>

**Which preparation of the two signs at the starting rotor best distinguishes [one successful step from two](#route-shell-hexagram-signed-lift-parity)?** `MODEL` Use the minus sign for quotient increment zero. Prepare a coherent superposition of the even state $(|+1\rangle+|-1\rangle)/\sqrt2$ and the odd state $(|+1\rangle-|-1\rangle)/\sqrt2$ with even probability $E$. Use the same relative preparation phase in the two runs. Compare each program conditional on its success.

`ARGUED` The surviving eigenvalues of the filter in the even and odd sectors are $-3/4$ and $-3/16$. The [two rational amplitude arrays](#route-shell-hexagram-signed-lift-parity) give squared projections $1/6$ and $2/3$ from the pure even and odd inputs onto their respective surviving eigenspaces. Set $\rho=4(1-E)/E$. After $m$ successful steps the odd-to-even odds are $\rho/16^m$. The ray within either sector is fixed, so the pure-state trace distance between one and two steps is
$$
D=\frac{12\sqrt{\rho}}{\sqrt{(\rho+16)(\rho+256)}}.
$$
Differentiating $D^2$ gives the maximum at $\rho=64$, or $E=1/17$. The conditional odd probabilities are then $4/5$ and $1/5$. A parity measurement alone attains the maximum distance $D=3/5$. A pure parity input gives coincident accepted rays at the two depths. This comparison is per accepted preparation. The number of trials needed also depends on the erasure success rates.

## D.5.18.14 Endpoint moments, heat evolution and zero-clock readings {#route-shell-endpoint-heat-and-zero-cuts}

<a id="route-shell-hexagram-two-rotor-cuts-seventh-moments"></a>

**Can two readings of the same endpoints at different orientations remove the [sixth-degree discrepancy](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-hexagram-discrete-haar-endpoint-test) from the continuous average?** `MODEL` Prepare $q$ uniformly on the twenty-four Hurwitz endpoints $G$. Add a calibrated reference rotation $h=(1+i)/\sqrt2$. With equal probability read $q$ or $hq$ and average in a common coordinate system. The uniform preparation and the extra reference rotation are experimental settings. Left multiplication by $h$ sends $G$ onto the twenty-four points with exactly two nonzero coordinates, each $\pm1/\sqrt2$.

`ARGUED` Each set is invariant under coordinate permutations and sign changes. Its second and fourth moments agree with the round measure. For distinct $i,j,k$, summing over the points gives the sixth moments below.

| Endpoint reading | $G$ | $hG$ | Equal mixture | Round Haar mean |
| --- | ---: | ---: | ---: | ---: |
| $q_i^6$ | $3/32$ | $1/16$ | $5/64$ | $5/64$ |
| $q_i^4q_j^2$ | $1/96$ | $1/48$ | $1/64$ | $1/64$ |
| $q_i^2q_j^2q_k^2$ | $1/96$ | $0$ | $1/192$ | $1/192$ |

Every polynomial endpoint average through degree seven is therefore exact. The first row also forces equal weights on the two settings to reproduce the round sixth moment. At degree eight the combined mean of $q_i^8$ is $15/256$ and the round mean is $7/128$, a difference of $1/256$. Two orientations of one endpoint set cancel a discrepancy of known degree, and the same coordinate reveals its next failure.

<a id="route-shell-hexagram-uniform-two-step-source"></a>

**The [two-orientation endpoint average](#route-shell-hexagram-two-rotor-cuts-seventh-moments) needs a uniform rotor input. How many native gate steps suffice?** `MODEL` Start at $+1$. At each step draw an independent uniform left and right trigram pair, update $q\mapsto lqr^{-1}$ and record the ordered address. Accept or discard a trial on the basis of its address history. The target is to make all twenty-four signed endpoint labels equiprobable among accepted trials.

`ARGUED` Set $N_0(+1)=1$ and all other initial counts to zero. Count recursively by $N_{m+1}(q)=\sum_{l,r}N_m(l^{-1}qr)$. The gate-word counts below are **per individual endpoint**.

| $\operatorname{Re}q$ | $-1$ | $-1/2$ | $0$ | $1/2$ | $1$ |
| --- | ---: | ---: | ---: | ---: | ---: |
| Number of endpoints | 1 | 8 | 6 | 8 | 1 |
| One step $N_1(q)$ | 0 | 1 | 4 | 3 | 8 |
| Two steps $N_2(q)$ | 144 | 140 | 192 | 180 | 240 |

One step cannot reach $-1$. Among the $4096$ equally likely two-step words, at least $140$ lead to each endpoint. Fix an address ordering and retain the first $140$ words at each endpoint. Acceptance is $24\cdot140/4096=105/128$. Independent retries yield uniform samples. Any two-step filter that keeps the endpoint and accepts equal mass there is limited by the mass of $140$ words at the least frequent endpoint. This proves optimality for the specified filter. If only projective labels are read, a single step suffices. Pooling $q$ and $-q$ supplies at least four addresses per label. Keeping four at each gives acceptance $3/4$.

<a id="route-shell-hexagram-rational-cut-signed-error"></a>

**If a rational unit rotor approximates the [second reading orientation](#route-shell-hexagram-two-rotor-cuts-seventh-moments), how large does the angular error look to an observer?** `MODEL` Mix the two settings equally and take the second left rotor to be $h=(c,s,0,0)$ with $c=\cos\theta$, $s=\sin\theta$. Write $x,y$ for the first two observed coordinates. Use the round average as reference and measure the axial bias $B=\mathbb E x^6-5/64$ and the signed mixed moment $M=\mathbb E(x^5y)$. Both readings are invariant under a global rotor sign change.

`ARGUED` In the rotated half the first two coordinates become $cx-sy,sx+cy$. Expanding with the original moments $\mathbb E x^6=3/32$ and $\mathbb E(x^4y^2)=1/96$ gives $B=(c^2-s^2)^2/64$. Differentiation in $\theta$ gives $B'=-6M$ because the unrotated mixed moment vanishes. Hence
$$
M=\frac{cs(c^2-s^2)}{48},\qquad 144M^2=B(1-64B).
$$
Put $\theta=\pi/4+\epsilon$. The leading axial bias is $\epsilon^2/16$, while the mixed moment starts at $-\epsilon/48$ and resolves the direction of a small misalignment. For a rational $r\in[0,1]$, take $c=(1-r^2)/(1+r^2)$ and $s=2r/(1+r^2)$. Both readings then use exact fractions and their errors can be made arbitrarily small by taking $r$ close to $\sqrt2-1$. The two orders of error come from reading the same endpoints in different ways. The calibrated homogeneous direction $[1:1:0:0]$ itself has an exact rational description.

<a id="route-shell-hexagram-rotor-readout-paired-zero-corners"></a>

**If a zeta-zero clock turns the observer's cut, how do the [axial and mixed moments](#route-shell-hexagram-rational-cut-signed-error) locate the reference orientation?** `MODEL` Draw a signed zero ordinate $\gamma$ with the [Poisson weights of the explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes). Set the second reading orientation to $\theta=\pi/4+e+g\gamma$, where $e$ is a fixed offset and $g$ is the gain. Conditional on $\gamma$, read a uniform endpoint or its left-rotated image with equal probability. Let $\overline B,\overline M$ include averaging over the clock.

`ARGUED` Using $B=\cos^2(2\theta)/64$, $M=\sin(4\theta)/192$ and the pairing of positive and negative ordinates gives
$$
1-128\overline B-i\,192\overline M=e^{4ie}F_\eta(4g).
$$
At $g=0$ the two real readings together determine the fixed offset modulo $\pi/2$. Set the calibrated offset $e=0$. The mean mixed moment vanishes at every gain. To read its fluctuations, prepare two independent endpoints and two independent choices of orientation conditional on a single common $\gamma$, then multiply the two observed values of $x^5y$. Conditional independence gives the expectation $\mathbb E_\gamma[M(\gamma)^2]$. Hence
$$
\overline B=\frac{1-F_\eta(4g)}{128},\qquad
\mathbb E_\gamma[M(\gamma)^2]=\frac{1-F_\eta(8g)}{73728}.
$$
In the full-spectrum explicit formula the first positive prime corners of these readings occur at $(\log2)/4$ and $(\log2)/8$, respectively. Drawing the two zeros independently would give mean product $\overline M^2=0$. Seeing the second corner thus depends on sharing a clock across the two observations.

<a id="route-shell-hexagram-heat-endpoint-positive-time"></a>

**Starting at the same unit rotor, how soon can an endpoint distinguish the [finite gate paths](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-hexagram-discrete-haar-endpoint-test) from continuous diffusion?** `MODEL` In the continuous experiment use Brownian paths on the unit $S^3$ starting at $q=(1,0,0,0)$, with generator $\Delta_{S^3}/2$, and read the unrestricted endpoint at heat time $t$. This specifies a Euclidean-time path measure. In the discrete experiment read the same endpoint observable $A(q)=q_2^2(q_0^2-q_1^2)^2$. Every allowed gate path gives zero.

`ARGUED` Let $L$ be the Euclidean Laplacian in the four ambient coordinates. For a homogeneous polynomial $P$ of degree $d$, restriction to the unit sphere gives $\Delta_{S^3}P=LP-d(d+2)P$. Direct differentiation gives $LA=2(q_0^2-q_1^2)^2+8q_2^2(q_0^2+q_1^2)$, $L^2A=32(q_0^2+q_1^2+q_2^2)$ and $L^3A=192$. Set $b_j(t)=\mathbb E[(L^j A)(q_t)]$, with initial values $(0,2,32,192)$. Solving the heat equation in ascending degree gives $b_1=1+\tfrac12e^{-4t}+\tfrac12e^{-12t}$ and
$$
b_0(t)=\frac1{48}+\frac{e^{-4t}}{80}+\frac{e^{-12t}}{48}-\frac{13e^{-24t}}{240}.
$$
Since $b_0'+24b_0=b_1/2>0$ and $b_0(0)=0$, the integrating factor gives $b_0(t)>0$ for every $t>0$. Its initial slope is one and its long-time limit is the uniform endpoint value $1/48$. In these fixed endpoint coordinates, arbitrarily long gate words, reweighting and selection by gate history therefore cannot give weak convergence to the heat-kernel law at any fixed positive time. The bounded continuous observable $A$ separates the distributions.

## D.5.18.15 Equator crossings and pointer readings for antipodal bridges {#route-shell-antipodal-bridge-readings}

<a id="route-shell-hexagram-first-equator-26"></a>

**With both poles fixed, can a first equator crossing identify the [64-gate paths](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-hexagram-coherent-path-sum)?** `MODEL` Travel from $+1$ to $-1$ on the unit $S^3$. Join successive gate labels by their shorter great-circle arc, keeping a repeated label stationary. For comparison take a probability law on continuous paths between the same poles that is invariant under all spatial rotations fixing them. In both experiments record the unit direction $n=(n_1,n_2,n_3)$ at the first hit of $q_0=0$.

`ARGUED` From any Hurwitz point $q$ a gate can reach every Hurwitz point except $-q$. Conjugation by $q$ preserves the trigram set, and the [one-step counts from the identity](#route-shell-hexagram-uniform-two-step-source) vanish only at $-1$. Thus each moving step has a unique short arc. A first hit at a gate endpoint lies on one of the six directed coordinate axes. A step crossing from one half-coordinate point to another has opposite first coordinates, so its equator direction is the normalized sum of the two spatial sign triples. A crossing edge incident to a pole gives a body diagonal. The possible first hits comprise six axis directions, twelve face diagonals and eight body diagonals. Conversely, choose spatial sign triples agreeing on the desired nonzero coordinates and opposing on the remaining ones. A path through the corresponding northern and southern half-coordinate points to the south pole realizes the specified first hit.

Every continuous bridge meets the equator. Rotating a path rotates its first hit, so the comparison gives uniform direction on $S^2$. Read
$$
C(n)=n_1^2n_2^2(n_1^2-n_2^2)^2.
$$
It vanishes at each of the twenty-six gate directions. On the uniform equator the two moments with exponents six and two are each $15/945$, while the moment with exponents four and four is $9/945$. Hence $\mathbb E C=4/315$. The distinction is measured between identical endpoints at first passage. It uses the short-arc interpolation and rotational invariance of the continuous comparison.

<a id="route-shell-hexagram-first-equator-least-degree"></a>

**Does the [first equator crossing](#route-shell-hexagram-first-equator-26) really need an eighth-degree measurement?** `MODEL` Seek a polynomial that vanishes on all twenty-six attainable directions and has nonzero mean on the uniform equator. To test the lower degrees, allow arbitrary probabilities on the gate directions.

`ARGUED` Give each axis direction weight $1/21$, each face diagonal $4/105$ and each body diagonal $9/280$. The three sets have six, twelve and eight directions respectively, and the weights sum to one. The result is invariant under coordinate sign changes and permutations. For distinct coordinates $x,y,z$, direct summation gives
$$
\mathbb E x^2=\tfrac13,\quad \mathbb E x^4=\tfrac15,\quad
\mathbb E x^2 y^2=\tfrac1{15},\quad
\mathbb E x^6=\tfrac17,\quad \mathbb E x^4 y^2=\tfrac1{35},\quad
\mathbb E x^2 y^2 z^2=\tfrac1{105}.
$$
Every entry agrees with the uniform equator. A monomial containing any odd coordinate exponent averages to zero on both sides. A polynomial through degree seven vanishing on every gate direction must therefore have zero uniform equator mean. The preceding observable $C$ attains $4/315$ at degree eight, which proves minimality. The assigned weights establish the lower bound. Predictions for uniformly sampled gate addresses require the actual path probabilities of hitting each direction.

<a id="route-shell-hexagram-antipodal-bridge-first-hit-counts"></a>

**How does the actual first-hit distribution for uniform addresses compare with the [weights matching seven degrees of moments](#route-shell-hexagram-first-equator-least-degree)?** `MODEL` Start at $+1$, draw each gate address independently and uniformly, and condition on arrival at $-1$ at the prescribed depth. Use short great-circle arcs to read the first equator hit.

`ARGUED` Write $N_1$ for the [one-step address counts](#route-shell-hexagram-uniform-two-step-source). A transition from $q$ to $b$ has multiplicity $N_1(bq^{-1})$. Keep a count for each current point and first-hit class. On first crossing into the southern hemisphere, count the nonzero coordinates of $q_0 b_{\rm sp}-b_0 q_{\rm sp}$ to assign the axis, face or body class. A first hit at an equatorial gate endpoint takes the axis class. Carry each assigned class through later transitions. Multiplying by the transition counts and summing gives the following gate-word counts at the south pole.

| Bridge depth | Axis words | Face-diagonal words | Body-diagonal words |
| --- | ---: | ---: | ---: |
| Two steps | 96 | 0 | 48 |
| Three steps | 6744 | 864 | 2952 |

The two-step bridge has axis and body probabilities $2/3$ and $1/3$. Thus $\mathbb E n_1^4=7/27$, compared with $1/5$ on the uniform equator. Sign and permutation symmetries already match every moment through degree three. Degree four distinguishes this actual distribution. The three-step bridge has $1124,72,369$ words per individual axis, face and body direction respectively. The specified seventh-degree rule requires counts per direction in the ratio $40:32:27$. A deterministic history filter can retain at most two whole multiples, accepting $1680$ of the $10560$ bridges, a fraction $7/44$. With auxiliary randomized acceptance one can use all $72$ words per face direction, with accepted masses equivalent to $90,72,243/4$ words per axis, face and body direction. The conditional acceptance then reaches $63/352$.

<a id="route-shell-hexagram-antipodal-two-right-count"></a>

**How many [three-step antipodal bridges](#route-shell-hexagram-antipodal-bridge-first-hit-counts) actually make two right turns?** `MODEL` Travel from $p=1$ to $-p$ using independent uniform choices among the 64 gate addresses and short great-circle arcs between labels. A right turn requires defined, orthogonal incoming and outgoing unit tangents. Call the intermediate points $u,v$ in order.

`ARGUED` The [tangent conditions between the poles](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-antipodes-great-arc-right-join-classification) put both joins on the equator. The available equatorial gate labels are $\{\pm i,\pm j,\pm k\}$. Once $u$ is chosen, four points on the other two axes are available for $v$, giving $24$ ordered waypoint pairs. All three legs are quarter circles. Four addresses for each leg give $4^3=64$ words per pair. Exactly $1536$ of the $10560$ three-step antipodal words make both right turns, a conditional probability of $8/55$.

These paths first hit the equator at $u$, travel $\pi/2$ along it and leave at $v$. The middle of the equatorial leg, $w=(u+v)/\sqrt2$, is uniform on the twelve oriented face diagonals. Each direction admits both waypoint orders. An ordinary endpoint pointer sees the [transport](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-antipodes-right-joins-bisector-spin) $H_w=I-2ww^\mathsf T$ and thus retains only six unoriented bisector lines.

<a id="route-shell-hexagram-native-semicircle-pointer-gap"></a>

**A smooth semicircle can reproduce the endpoint pointer of a [twice-orthogonal gate path](#route-shell-hexagram-antipodal-two-right-count). Can native gates trace that semicircle?** `MODEL` Set $u=i,v=j$, giving $w=(i+j)/\sqrt2$. The comparison route must consist of native short great-circle arcs and follow one smooth semicircle to its first arrival at the south pole. Use common ambient coordinates at the two poles.

`ARGUED` A gate cannot go directly from north to south, so the semicircle must contain an interior Hurwitz label. An equatorial label is a directed coordinate axis. A label with all four coordinates $\pm1/2$ fixes a unit body diagonal as equator direction. Each such direction is realizable in two steps through a corresponding intermediate point. The semicircle through the face diagonal $w$ contains no interior gate label. Write $n$ for an admissible smooth direction, with endpoint transport $H_n=I-2nn^\mathsf T$. The largest absolute dot product of $n$ with $w$ is $\sqrt{2/3}$, attained at $n_\pm=(i+j\pm k)/\sqrt3$. Hence
$$
\min_n\|H_n-H_w\|_{\rm op}
=\min_n 2\sqrt{1-(w\cdot n)^2}=\frac{2}{\sqrt3}.
$$
A pointer initially aimed along $w$ attains the displayed operator norm as its final vector distance. Synchronizing endpoint clocks also preserves this discrepancy. The bound depends on the intermediate points the gate family supplies.

<a id="route-shell-hexagram-native-semicircle-mixture-gap"></a>

**Can an observer reproduce the two right turns by randomly choosing an [available smooth semicircle](#route-shell-hexagram-native-semicircle-pointer-gap) and reading the mean pointer?** `MODEL` Fix the target bisector $w=(i+j)/\sqrt2$. Choose the smooth direction $n$ with probability $p_n$ and read the mean three-component endpoint pointer in a common frame. Its mean transport is $\overline H=\sum_n p_n H_n$.

`ARGUED` Preparing and reading along $w$ gives
$$
w^\mathsf T(\overline H-H_w)w=2\bigl(1-\mathbb E(n\cdot w)^2\bigr)\ \ge\ 2/3.
$$
Choose the lines $n_\pm=(i+j\pm k)/\sqrt3$ with equal probability. Their second moment is $(2/3)ww^\mathsf T+(1/3)kk^\mathsf T$. Thus $\overline H-H_w=(2/3)(ww^\mathsf T-kk^\mathsf T)$ has operator norm exactly $2/3$. Equality requires all the mass on those two lines. Unequal weights leave a transverse component, giving a larger vector discrepancy already on input $w$. The optimal mixture therefore fixes the total probability on each line.
