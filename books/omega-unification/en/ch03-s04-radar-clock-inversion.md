# Recovering a stationary clock rate from radar and travel times

<a id="ou-c7-stationary-light-reciprocity"></a>

**If stationary clocks tick at the same rate, must two pulses sent in opposite directions around one loop return together?** `MODEL` A stationary clock launches two pulses simultaneously around a fixed guide made from the broken path and the direct path of a triangle. Use the stationary metric
$$
ds^2=-c^2N(q)^2\bigl(dt-\beta_q(dq)\bigr)^2+h_q(dq,dq)
$$
with $N>0$, spatial metric $h$ and a one-form $\beta$ integrating to a time. Assume $cN\|\beta\|_h<1$ over the experimental region. A stationary clock obeys $d\tau=N\,dt$. A future-directed light pulse on the guide obeys $dt=\beta_q(dq)+ds_h/(cN)$. Let $p$ be the launch site. Reversing the guide negates the integral of $\beta$ and preserves the length term, so the launch clock measures return-time difference $2N(p)\oint\beta$ and mean duration $N(p)\oint ds_h/(cN)$. Changing the time coordinate to $t'=t+f(q)$ replaces $\beta$ by $\beta+df$ and preserves both loop readings. [Sagnac effect in stationary spacetime](https://arxiv.org/abs/1808.07914)

`ARGUED` In a local plane put $N=1$, give $h$ its Euclidean metric, and take $\beta=\kappa(x\,dy-y\,dx)/2$. Visit $(0,0),(a,0),(a,a)$ in order and return along the reverse of the direct route. All dwell clocks run at the same rate, yet the positive-minus-negative return difference is exactly $\kappa a^2$. The mean optical time is $(2+\sqrt2)a/c$. Repeating the same oriented comparison over $n$ laps multiplies both times by $n$. Under a total mean optical time budget $T$, the absolute cumulative difference is at most $|\kappa|caT/(2+\sqrt2)$ and vanishes as the triangle shrinks. Maintaining a fixed nonzero difference in this model requires total mean optical time growing at least as $1/a$.

<a id="ou-c7-radar-moving-clock-inverse"></a>

**Can a clock that travels out and returns recover the clock rates along a light guide?** `MODEL` Place instant reflectors at a family of endpoints along one prescribed, non-self-intersecting stationary guide from $p$. Each experiment uses the segment from $p$ to its endpoint $q$. For a reflection event let $\tau_e$ and $\tau_r$ be emission and reception times on the source clock. Define radar distance $r=c(\tau_r-\tau_e)/2$ and radar time $s=(\tau_r+\tau_e)/2$. Integrate the future light-segment formula in both directions, choosing a common zero for the source clock, to obtain
$$
r=N(p)\int_p^q\frac{ds_h}{N},\qquad
s=N(p)\left(t-\int_p^q\beta\right).
$$
The shift reverses sign on the return leg. On the two-dimensional spacetime swept out by this guide the metric is $f(r)^2(-c^2ds^2+dr^2)$, with $f(r)=N(q)/N(p)$.

`ARGUED` Transport an ideal clock to radar distance $r$ and back along the same guide at fixed radar speed $|dr/ds|=v$, with $0<v<c$ and negligible turnaround time. Write $C(r)$ for the elapsed time it records. Integrating proper time along its worldline gives
$$
C(r)=A\int_0^r f(x)\,dx,\qquad A=\frac{2}{v}\sqrt{1-v^2/c^2},\qquad f(r)=C'(r)/A .
$$
For example, at $v=3c/5$ with $f(r)=1+kr>0$ the reading is $C(r)=8(r+kr^2/2)/(3c)$. Every radar echo gives the same round-trip light time $2r/c$ at that distance. The quadratic term of the travelling clock's reading measures $k$.

Suppose each reading of $C$ has absolute error at most $\epsilon$, and $f$ is $H$-Lipschitz in radar distance. When both $r\pm h$ are accessible, differencing the two recorded trips gives
$$
\left|\frac{C_{\rm obs}(r+h)-C_{\rm obs}(r-h)}{2hA}-f(r)\right|
\le \frac{\epsilon}{Ah}+\frac{Hh}{2}.
$$
The second term is the average of $H|x-r|$ over the interval. For $H,\epsilon>0$ and an accessible spacing, choosing $h=\sqrt{2\epsilon/(AH)}$ gives the bound $\sqrt{2\epsilon H/A}$. This recovers the stationary clock rate relative to the source along the specified guide. The extra data are the elapsed times on the travelling clock for trips to different turning points.

<a id="ou-c7-radar-optimal-clock-error"></a>

**Can additional turning points improve the worst-case clock-rate estimate at one position?** Use the [travelling clock](#ou-c7-radar-moving-clock-inverse) with reading $C(r)=A\int_0^r f(x)\,dx$. On the guide $f(0)=1$, $f>0$, and the rate ratio $f$ has Lipschitz constant at most $H>0$. Each reading has an unknown error of absolute value at most $\epsilon>0$, and errors may be correlated. Set $\delta=\epsilon/A$, $h=\sqrt{2\delta/H}$ and $b=Hh<1$. At the interior point $r_0$, suppose the accessible guide extends more than $(1+\sqrt2)h$ to the left and more than $h$ to the right. The two trips turning at $r_0-h$ and $r_0+h$ already estimate $f(r_0)$ to within $b$.

`ARGUED` Even a reading at every turning point allows this worst-case error. Centre a triangular pulse of height $b$ at $r_0$, with slopes of magnitude $H$. Immediately to its left place a negative triangular pulse of depth $b/\sqrt2$ with the same slope magnitude. Write $w$ for this function, extended by zero elsewhere. In order from left to right, the signed areas are $-\delta$ and $2\delta$. Thus $\left|\int_0^r w(x)\,dx\right|\le\delta$ at every $r$. The two candidate rates $f_\pm=1\pm w$ are positive and satisfy both the source calibration and the slope bound. The entire record $Y(r)=Ar$ is consistent with either candidate, while their values at $r_0$ differ by $2b$. Every estimate incurs an error of at least $b$ for one candidate. The two-trip worst-case error $\sqrt{2\epsilon H/A}$ is therefore optimal. If smooth rates are required, convolving $w$ with a nonnegative smooth unit-mass kernel of sufficiently small support preserves the primitive and slope bounds and yields separations arbitrarily close to $2b$.

At $\epsilon=0$, exact cumulative readings at every radius recover $f$ by differentiation. Finitely many exact readings can still miss the rate at a specified point. Take $B(x)=(x-r_0)\psi(x)$, where $\psi$ is smooth, equals one near $r_0$, and has support missing the source and every other sampled radius. Even a measurement at $r_0$ has $B(r_0)=0$. Replacing the constant rate by $1+\lambda B'$ with sufficiently small nonzero $|\lambda|$ preserves the calibration, gives identical cumulative readings at every sampled radius, and changes the rate at $r_0$ by $\lambda$.

<a id="ou-c7-einstein-directional-radar"></a>

**With the vacuum field equation fixed, how many directions must a travelling clock probe?** In the [stationary conformal Einstein model](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-native-optical-einstein-clock), take $F(\mathbf x)=1+\mathbf b\cdot\mathbf x$, $\Omega=1/F$, and source $\mathbf0$. Fix $\Lambda=-3k^2<0$, so $|\mathbf b|=k$. In a marked optical ball of radius $R$ with $kR<1$, send the [travelling clock](#ou-c7-radar-moving-clock-inverse) to radius $R$ along unit direction $e$ and back on the same guide at fixed radar speed $v$. Each trip gives one elapsed proper time at the return. The §38.18 bilateral gate $q\mapsto u q\bar u$ with $u=(1+i+j+k)/2$ cyclically permutes the orthogonal axes $i,j,k$. Aligning these axes with three laboratory guides is part of the preparation.

`ARGUED` In these coordinates radar distance is Euclidean radial distance. Write $A=2\sqrt{1-v^2/c^2}/v$ and $z=R\,\mathbf b\cdot e$. The clock reads

$$
C_e=AR\,G(z),\qquad G(z)=\int_0^1\frac{du}{1+uz}
=\frac{\log(1+z)}{z},\qquad G(0)=1 .
$$

For $z>-1$, $G'(z)=-\int_0^1 u(1+uz)^{-2}du<0$. One exact trip therefore recovers the component of $\mathbf b$ along its guide. Three linearly independent directions determine $\mathbf b$. Two directions cannot guarantee identification for every field, even if the first result determines the second direction. Supply the first reading $AR$, choose the second direction by that rule, and take a unit vector $n$ perpendicular to both directions. The two admissible fields $\mathbf b=\pm k n$ both give $AR$ on both trips and have different rates at the marked point $Rn$. Each counted trial permits one directed guide, one turning point and one accumulated reading.

For orthonormal guides with an absolute timing error at most $\epsilon$ per trip, clip each normalized reading to $G([-kR,kR])$ before inversion. Since $-G'(z)\ge1/[2(1+kR)^2]$, the Euclidean error over all three recovered components is at most $2\sqrt3(1+kR)^2\epsilon/(AR^2)$. The bound increases as the guides shrink. It depends on the timing precision of the travelling clock and on the distance travelled along each guide.

## Shell inversion from three clock stations to a grazing scan {#radar-shell-grazing-inversion}

Start with finite measurements at three stations, then let the outer sphere receive echoes over a continuous range of impact parameters. This scan determines both the shell volume and the local radial ruler, with different sensitivities to timing errors.

<a id="mirror-arc-regional-clocks-radar-and-volume"></a>

**If stationary clocks and radar echoes agree at three spherical stations, do the enclosed shells have equal proper volumes?** `MODEL` On $1\le r\le3$ use the static metric $N(r)^2dt^2-A(r)^2dr^2-r^2d\Omega^2$, with $c=N(1)=1$. The sphere area $4\pi r^2$ calibrates the stations' positions. On slices orthogonal to the stationary observers the shell volume is $V=4\pi\int_1^3 A r^2\,dr$. The source clock at $r=1$ records the round-trip time $T(r)=2\int_1^r A/N\,dr$ for radial reflection. This kinematic comparison leaves the stress tensor and gravitational field equations unspecified.

`ARGUED` Set $p=(r-1)(r-2)(r-3)$, $P=p^2$ and $W=1+P'/8$. With $u=r-2$ we have $p=u^3-u$. On this shell $|p|\le1$, $|p'|\le2$ and $W\ge1/2$. Compare $(N,A)=(1,1)$ with $(1,W)$. All stationary clocks tick at unit rate. Their radar times differ by $P(r)/4$, which vanishes at all three stations $r=1,2,3$. At $r=3/2$ the two radar times are $1$ and $265/256$. Integration by parts gives the volume of the second shell minus the first as

$$
\tfrac{\pi}{2}\int_1^3 r^2P'(r)\,dr=-\pi\int_1^3 rP(r)\,dr=-32\pi/105 .
$$

A third choice, $(N,A)=(1+P,1+P)$, gives the original radar time $2(r-1)$ at every radius and a stationary clock rate of $73/64$ at $r=3/2$. A physical law relating the arc body's unit budget to regional clock rates and volume would require further conditions fixing $N,A$.

<a id="mirror-arc-shell-volume-from-grazing-returns"></a>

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

<a id="mirror-arc-shell-volume-and-local-noise"></a>

**How does the same timing error affect shell volume and the local radial ruler?** `MODEL` In the [grazing return experiment](#mirror-arc-shell-volume-from-grazing-returns) take $1\le r\le3$, write $x=b^2$, $f(x)=A(\sqrt x)$ and denote the return curve by $Y(x)=T(\sqrt x)$. Assume absolute timing error at most $\epsilon$ at every $x\in[1,9]$. The shell volume applies an integrable positive weight to $Y$, giving error linear in $\epsilon$. The local ruler comes from differentiating $Q(x)=\int_x^9 Y(z)/\sqrt{z-x}\,dz$, with $f=-Q'/\pi$.

`ARGUED` Suppose $|f(x)-f(y)|\le M|x-y|^\alpha$, $M>0$ and $0<\alpha\le1$. Estimate $f(x)$ on $[x,x+h]$ by $[Q(x)-Q(x+h)]/(\pi h)$, using a backward interval near the right endpoint. For $0<h\le4$ the total error is at most

$$
\frac{M h^\alpha}{\alpha+1}+\frac{4\epsilon}{\pi\sqrt h}.
$$

Averaging over the interval gives the first term. The positive part of the signed noise kernel integrates to $2\sqrt h$ on the initial interval of length $h$. Its negative part on the remaining interval has absolute integral at most $2\sqrt h$. Division by $\pi h$ gives the noise term. Taking $h=(\epsilon/M)^{1/(\alpha+1/2)}\le4$ gives the uniform error order $M^{1/(2\alpha+1)}\epsilon^{2\alpha/(2\alpha+1)}$.

This small-noise order is optimal over the stated class. Add the interior bump $Mh^\alpha(1-|x-x_0|/h)_+^\alpha$ to the constant ruler $f=1$. Positivity and the Hölder bound hold. Its timing perturbation is bounded by $2\sqrt{2h}\,Mh^\alpha$, by integrating the square-root kernel over an interval of length $2h$. Choose $h$ so that the bound equals $2\epsilon$. The midpoint of the two return curves is an admissible measurement for either ruler, while the rulers differ by $Mh^\alpha$ at $x_0$. Both reconstructions use linear operations. The observable determines their different sensitivities to timing errors. For $M=0$ the ruler is constant, $f=C$, and $Y(x)=2C\sqrt{9-x}$. The estimate $\widetilde Y(1)/(4\sqrt2)$ has worst-case error $\epsilon/(4\sqrt2)$. Two positive constants differing by $\epsilon/(2\sqrt2)$ have return curves at uniform distance $2\epsilon$, so their midpoint reading attains this lower bound for any estimator.

<a id="mirror-arc-shell-finite-ray-volume"></a>

**Do any finitely many grazing rays added to the radial stations determine shell volume exactly?** `MODEL` Use the ultrastatic shell $1\le r\le3$. Measure return times at finitely many launch parameters $1\le b\le3$ and allow any finite set of radial reflector stations. Label each station by areal radius. All stationary clock rates are known to be one. The target is the volume for an arbitrary smooth positive ruler $A(r)$.

`ARGUED` Choose an open interval $I$ whose closure lies between $1$ and the smallest specified launch parameter or reflector radius strictly greater than $1$. Use $3$ as the upper limit if the list is empty. Perturb $A$ only on $I$. Every sampled grazing ray with $b>1$ turns before reaching $I$. The sampled radial returns see only the integral of the perturbation. Even if $b=1$ is included, its weight contributes just $w(r)=r/\sqrt{r^2-1}$ up to a known factor. Let $\chi$ be a smooth nonnegative function compactly supported inside $I$ and positive on an open subinterval. In the weight $\chi\,dr$ project $r^2$ orthogonally onto $\mathrm{span}(1,w)$ and call the residual $g$. The functions $1,w,r^2$ are linearly independent on each such interval. An identity would extend analytically to $r>1$, and the divergence as $r\downarrow1$ first forces the coefficient of $w$ to vanish. Hence
$$
\int \chi g\,dr=\int w\chi g\,dr=0,\qquad
\int r^2\chi g\,dr=\int \chi g^2\,dr>0 .
$$
Change $A=1$ to $1+\lambda\chi g$ for sufficiently small $\lambda>0$ to preserve positivity. Every measured travel time is identical, and the volume increases by $4\pi\lambda\int\chi g^2\,dr$. The finite measurements here give only the return times labelled by launch angle. Continuous angular scanning gives the [volume integral](#mirror-arc-shell-volume-from-grazing-returns).

<a id="mirror-arc-shell-positive-energy"></a>

**Which boundary data determine the interior of the [equal-clock shell](#mirror-arc-regional-clocks-radar-and-volume) when gravitational field equations are imposed?** `MODEL` Use a smooth static spherically symmetric metric with $G=c=1$ and zero cosmological constant. Let $\rho$ and $p_r$ denote energy density and radial pressure in the static orthonormal frame. With $m(r)=r(1-A^{-2})/2$, the Einstein equations give
$$
m'=4\pi r^2\rho,\qquad (\log(NA))'=4\pi r A^2(\rho+p_r).
$$
The second equation follows by differentiating $m$ to find $A'/A$ and adding $N'/N=A^2(m/r^2+4\pi r p_r)$. [Static spherical field equations](https://arxiv.org/abs/0905.3546)

`ARGUED` Let $a,B$ be the two boundary areal radii. Suppose local boundary measurements give $A(a)=A(B)=1$ and $\rho\ge0$ throughout the shell. Then $m$ is nondecreasing and vanishes at both endpoints. It follows that $m=0$ and $A=1$ throughout. If stationary clocks also give $N(a)=N(B)$ and the radial null energy condition $\rho+p_r\ge0$ holds, the second equation makes $\log(NA)$ nondecreasing with equal endpoint values. It is constant. Using the source clock to set units gives $N=1$. The static region is flat under these hypotheses.

The endpoint calibration of $A$ has independent observational content. Normalize $N(a)=1$. Neighboring reflectors with known areal radii measure the return-time derivative $T'(r)=2A(r)/N(r)$, and stationary clock ratios give $N(r)$. Return times at separated stations give interval integrals of $A/N$. The earlier polynomial examples have $A=1$ at both boundaries and $A\ne1$ inside. Interpreted through these field equations they must have $m'<0$ somewhere, even though the sampled station readings agree.

<a id="mirror-arc-shell-return-order-125"></a>

**If stationary clocks and radial echoes agree at three stations, can one circuit of an interior equator distinguish the two geometries?** `MODEL` Use the two $N=1$ metrics of the [three-station shell](#mirror-arc-regional-clocks-radar-and-volume). Parallel transport a spatial pointer along increasing $\phi$ on the equator at areal radius $r=3/2$. In the rotating unit frame $(e_r,e_\phi)$,
$$
\nabla_{\partial_\phi}e_r=A^{-1}e_\phi,\qquad
\nabla_{\partial_\phi}e_\phi=-A^{-1}e_r .
$$
The pointer angle in this frame changes by $-2\pi/A$ per circuit. The starting frame closes. In the flat model the pointer returns to its original direction. The second model has $p=3/8,\ p'=-1/4$ here, giving $A=1+pp'/4=125/128$. The signed principal turn relative to flat transport is $-6\pi/125$.

`ARGUED` For a readout of the whole tangent frame, $k$ and $\ell$ circuits are equivalent exactly when $125\mid(k-\ell)$, since $3$ and $125$ are coprime. Reading only the rotation axis gives the same direction after any number of circuits. For the spin lift, vary $A$ continuously from $1$ to $125/128$, using identity transport in the flat model to fix the sign. The lifted half-angle is $-3\pi/125$, giving $-1$ after $125$ circuits and $+1$ after $250$. Comparing the central sign requires a coherent reference. At the signed native endpoint $q=1$, the words generated by the 64 gates of §38.18 induce the tetrahedral tangent rotation group, whose elements have orders $1,2,3$. Every nonidentity full-circuit transport above therefore lies outside the exact tangent action of such a stabilizing gate word. This order test reads a frame. Reproducing a single position with a gate word specifies a different experiment.

<a id="mirror-arc-shell-positive-density-equal-echoes"></a>

**Can the shell volume still differ when three stationary clocks and radial echo times match flat space and the density must be positive?** `MODEL` Use the [static spherical Einstein equations](#mirror-arc-shell-positive-energy), requiring $\rho>0$ and the radial null energy condition. Set $A$ at $r=1,2,3$ to $17/16,5/4,2$ in that order. On each unit interval let $a,b$ denote consecutive values. Choose two smooth nondecreasing functions from $a$ to $b$. Let $A$ rise in the last $\delta=1/16$ of the interval and $H$ rise in the first $\delta$, with the corresponding constant values elsewhere. Match all derivatives of the rise to the constant portions at its ends. Then $H\ge A>1$.

`ARGUED` Put $K_\lambda=(1-\lambda)A+\lambda H$ and $N=K_\lambda/A$. Since $NA=K_\lambda$ is nondecreasing, the field equations give $\rho+p_r\ge0$. Also $2m'=1-A^{-2}+2rA'/A^3>0$, so $\rho>0$. The one-way radial travel time on each interval is $\int A^2/K_\lambda\,dr$. It exceeds one at $\lambda=0$. For $\lambda=1$, split the integral into the early ramp, central plateau and late ramp to bound it by
$$
\delta(a+b)+(1-2\delta)a^2/b .
$$
The two interval bounds are $2393/2560$ and $227/256$, respectively, both below one. By continuity choose a separate $0<\lambda<1$ on each interval to make its travel time exactly one. The joined $N,A$ are smooth. All three stations have $N=1$ and the source radar records round trips of $2,4$ to $r=2,3$. Somewhere between stations $N>1$, and $A>1$ makes the shell volume larger than the flat value. The boundary radial rulers differ from their flat values. The energy inequalities established here concern the density and radial pressure.

<a id="mirror-arc-shell-rh-rotation-period"></a>

**Can the paired-zero clock give an exact return signal for a nonzero equatorial turn?** `MODEL` For the [shell equator pointer](#mirror-arc-shell-return-order-125), let $m_k$ be the least nonnegative residue of $3k$ modulo $125$. After $k$ circuits the unsigned principal turn is $\theta_k=(2\pi/125)\min(m_k,125-m_k)$. Use the signed ordinates in the book’s [classical critical-line result](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh). The two arms share the same draw $\Gamma$ within each preparation. Give each entry, counted with multiplicity, probability $(1+\gamma^2)^{-1}/Z$, where $Z=\sum_\gamma(1+\gamma^2)^{-1}$. The instrument encodes the measured turn as a relative phase with gain $g$. Its dark-port probability is $D_k(g)=[1-F(g\theta_k)]/2$, where $F(x)=\mathbb E\cos(\Gamma x)$.

`ARGUED` If $F(u)=1$, every $\gamma u$ must be a multiple of $2\pi$, since all weights are strictly positive. Then $F(x+u)=F(x)$. At the origin, however, $1-F(x)\sim |x|\log(1/|x|)/(2Z)$. Near every positive $x$, the [explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) gives a smooth background and at most finitely many prime-power jumps of the derivative. Thus $F$ is locally Lipschitz there, and evenness gives the same property on the negative half-line. A nonzero period would transfer the unbounded difference quotient at the origin to such a point. Consequently, at any $g\ne0$ the exact dark-port probability vanishes if and only if $125\mid k$. The argument uses the full zero spectrum and the explicit formula.

For $\theta_k>0$, scan positive gain. The first prime-power corner occurs at $g=\log 2/\theta_k$, with right-minus-left slope jump $-\theta_k\log 2/(2Z\sqrt2)$. Its position recovers the unsigned principal turn. Counts $k$ and $-k$ have identical readouts. A finite run with no dark detections still admits a small positive probability, and a finite cosine table is smooth at the predicted corner.

<a id="mirror-arc-shell-native-best-turn"></a>

**How closely can native gates approximate the [order-125 shell rotation](#mirror-arc-shell-return-order-125) if the controller can read the lap count?** `MODEL` Fix the signed native endpoint $q=1$ and use words $q\mapsto aqb^{-1}$ in the native bilateral gates of §38.18. Closure requires $a=b$. The tangent actions $y\mapsto byb^{-1}$ form the tetrahedral rotation group. Measure error by the principal angle of the relative rotation. The external laboratory may calibrate the shell axis once relative to the tetrahedron. For each lap count $k$ the target is a rotation around the known axis, with signed angle running over $2\pi m/125$.

`ARGUED` Allow a gate word selected separately for each $k$. The smallest worst error is $124\pi/375$. Align the target with a threefold axis and round to the nearest of $0,\pm2\pi/3$. Since $3m$ runs over all residues modulo $125$, the worst rounding distance is $(2\pi/3)(62/125)$. Conversely, take a target with principal angle $42\pi/125$. Every tetrahedral element has distance from the identity in $\{0,2\pi/3,\pi\}$. The reverse triangle inequality puts its distance to the target at least $2\pi/3-42\pi/125=124\pi/375$ in every axis calibration.

If the controller must repeat one fixed gate word on every circuit, the smallest worst error rises to $124\pi/125$. The tangent order $d$ of the word is $1,2$ or $3$. At multiples of $d$ the gate action has returned to identity, and the target still visits all $125$ rotations because $\gcd(d,125)=1$. Repeating identity attains this bound over all counts. The two error levels measure the effect of access to lap count when selecting an instruction.

<a id="mirror-arc-free-gyro-two-equatorial-laps"></a>

**What turn does a torque-free gyroscope register on one and two circuits of the same equator?** `MODEL` Use the ultrastatic shell metric $dt^2-A(r)^2dr^2-r^2d\Omega^2$. Fix an equator of circumference $L=2\pi r$, and write $A$ for its local radial coefficient. A guide supplies centripetal force without torque. Depart and reunite at rest. Allow ideal longitudinal speed impulses at fixed positions with no additional axial rotation. The azimuth $\phi$ increases along the motion.

`ARGUED` Let $e_0,e_r,e_\phi$ be the stationary basis. Write $v$ for the laboratory speed and $\gamma=(1-v^2)^{-1/2}$. The four-velocity and comoving longitudinal axis are $U=\gamma(e_0+v e_\phi)$ and $E=\gamma(ve_0+e_\phi)$. Along the path $\nabla_U e_r=(\gamma v/rA)e_\phi$, with $e_\phi=\gamma(E-vU)$. The spatial rotation rate of $e_r$ is therefore $\gamma^2v/(rA)$, while $d\phi/d\tau=\gamma v/r$. The Fermi–Walker equation gives the torque-free pointer angle in $(e_r,E)$ as $d\alpha/d\phi=-\gamma/A$. Comparing frames after a complete circuit also accounts for one winding of the radial frame. With the spin lift fixed to identity in the flat slow limit, a circuit has signed half-angle $\pi(1-\overline{\gamma}/A)$, where the average is over azimuth. [Clock and Fermi–Walker effects on circular orbits](https://arxiv.org/abs/gr-qc/0202085)

Have the one-lap arm wait $9L/4$ before moving at $12/13$. The two-lap arm moves at $3/5$. Both use laboratory time $10L/3$ and proper time $8L/3$. Their Lorentz factors are $13/5$ and $5/4$, respectively. The relative vector turn of the two-lap arm against the one-lap arm is $\pi/(5A)$ modulo $2\pi$. Flat space already gives a kinematic turn of $\pi/5$. On the shell with $A=125/128$ the principal turn is $128\pi/625$, so the entire vector frame first returns after $625$ repetitions. This comparison uses the gyroscope's equation of motion. Uniform circular motion has centripetal acceleration.

<a id="mirror-arc-free-spin-flat-calibration"></a>

**How can a one-lap and a two-lap free gyroscope be calibrated to spin identity on a flat reference?** `MODEL` Use the [torque-free equatorial transport](#mirror-arc-free-gyro-two-equatorial-laps). Denote the two-lap half-rapidity parameter by $w=\tanh(\eta/2)$. The clock loss per unit length equals $w$, so at common laboratory duration the proper times match if the one-lap arm has parameter $2w$. Pad the earlier arrival with a wait at rest. Take $0<w<1/2$.

`ARGUED` Write $\gamma(w)=(1+w^2)/(1-w^2)$ and $\Delta=2\gamma(w)-\gamma(2w)$. If $A$ is the equatorial radial coefficient, the relative spin half-angle is $\pi(1-\Delta/A)$. Requiring $\Delta=-1$ makes the flat spin action identity and leaves the opposite orientation of the spatial turn on the curved shell. With $z=w^2$,
$$
\Delta+1=\frac{2(1-7z)}{(1-z)(1-4z)} .
$$
Thus the unique speed pair meeting this requirement has $w=1/\sqrt7$. The two-lap speed is $v_B=\sqrt7/4$, the one-lap speed $v_A=4\sqrt7/11$, and their Lorentz factors are $\gamma_B=4/3,\ \gamma_A=11/3$. Let the one-lap arm wait $21L/(4\sqrt7)$. Both laboratory times are $8L/\sqrt7$, and both proper times are $6L/\sqrt7$.

On the shell with $A=125/128$ the relative half-angle modulo $2\pi$ is $3\pi/125$. The vector frames return to the same orientation after $125$ repetitions, when the relative spin action is $-I$. If spin-independent path phases are calibrated and the paths recombine coherently, the central sign takes the initially bright port to darkness. Torque-free transport, ideal tangent speed impulses and coherent recombination are separate assumptions of this experiment.

<a id="mirror-arc-free-spin-rational-two-speeds"></a>

**Can two rational cruising speeds fix both the clock and spin readings for one versus two circuits?** `MODEL` Use an ultrastatic shell with equatorial circumference $L$. Write $w\in(0,1)$ for the hyperbolic tangent of half the rapidity, with $c=1$. Then $v=2w/(1+w^2)$ and $\gamma=(1+w^2)/(1-w^2)$. The difference of laboratory and proper time per unit distance is $(1-1/\gamma)/v=w$. Torque-free rotation depends on the distance average of $\gamma$. Both arms start and finish in the same stationary frame. Use ideal tangent impulses at speed changes.

On the two-lap arm set $w_B=3/11$ throughout, giving $v_B=33/65$ and $\gamma_B=65/56$. On the one-lap arm use $w_1=5/11$ for the first $4/5$ of the circuit and $w_2=10/11$ for the last $1/5$. The speeds are $55/73,\ 220/221$ and the Lorentz factors are $73/48,\ 221/21$. Distance weighting gives
$$
\overline w_A=6/11=2w_B,\qquad
\overline\gamma_A=93/28=2\gamma_B+1 .
$$
Let the one-lap arm wait $803L/300$ at departure. Both return at laboratory time $130L/33$ with proper time $112L/33$.

`ARGUED` Let $A$ be the radial coefficient at the equator. The signed spin half-angle per circuit is $\pi(1-\overline\gamma/A)$, with sign fixed by identity transport in the flat slow limit. The relative half-angle of two laps against one is $\pi[1-(2\gamma_B-\overline\gamma_A)/A]=\pi(1+1/A)$. It is $2\pi$ on a flat shell and $2\pi+3\pi/125$ for $A=125/128$. The travel fractions and both clocks admit exact rational calibration. After $125$ repetitions the spin lifts differ by the central sign $-1$. A coherent combiner with matched path modes and calibrated guide phases can read the sign.

<a id="mirror-arc-free-gyro-bounded-refocus"></a>

**Can equal-clock arms finish with coincident vector frames and opposite spin signs using finite acceleration?** `MODEL` In the [torque-free equator experiment](#mirror-arc-free-gyro-two-equatorial-laps) let $x\in[0,1]$ denote distance as a fraction of one circuit and set $h(x)=[4x(1-x)]^{2/3}$. The two-lap arm uses half-rapidity parameter $w_B=s h(x)$ on each lap. The one-lap arm uses $w_A=2s h(x)$, with $0<s<1/2$. Both clock losses equal $2Ls\int_0^1h(x)\,dx$. The integral of $1/h$ is finite, so each circuit has finite laboratory time. Add a stationary wait to the one-lap arm for simultaneous reunion. Their proper times then agree exactly.

`ARGUED` Write $\gamma(w)=(1+w^2)/(1-w^2)$ and set
$$
D(s)=\int_0^1[2\gamma(sh)-\gamma(2sh)]\,dx .
$$
It is continuous and strictly decreasing from $D(0)=1$, since $\gamma'$ is strictly increasing on the positive axis. The maximum of $h$ at its midpoint is quadratic. As $s\uparrow1/2$, the limiting integrand $\gamma(2sh)$ has a nonintegrable second-order pole there, while $\gamma(sh)$ remains uniformly bounded. Thus $D(s)\to-\infty$. The values $D=0,-1$ are each reached exactly once, at approximately $0.383749,\ 0.432756$, respectively. On a shell with radial ruler $A>0$ the relative spin half-angle is $\pi(1-D/A)$. For $D=0$ this equals $\pi$ for every such $A$. The relative vector transport is identity and the relative spin action is $-I$. The choice $D=-1$ restores sensitivity to $A$.

Both arms are at rest at the ends of each lap. In arclength $\ell=Lx$ the tangential proper acceleration is $d\gamma/d\ell$ and the normal component has magnitude $(\gamma^2-1)/(rA)$. Since $h h'$ tends to zero at both ends and all speeds stay strictly subluminal, both components are bounded and tend to zero at the stops. Motion and waiting can be joined at zero acceleration. Reading the spin sign also requires a coherent reference and calibrated path phases.

<a id="mirror-native-subdivide-one-law"></a>

**If a turn and a pair of turns use the same sampling rule, which observed distributions agree?** `MODEL` Use the group $G$ of 24 signed Hurwitz units from the native rotors of §38.18. A single operation draws $g\sim\mu$. Two independent operations give $g_2g_1$ with law $\mu*\mu$. These are classical independent draws. A coherent path sum requires its own amplitudes.

`ARGUED` With the entire group element recorded, the one-step and two-step laws agree exactly when $\mu$ is uniform on a subgroup. Indeed its positive support $H$ must obey $HH=H$, so finiteness makes it a subgroup. At a point $x$ of maximum probability, $\mu(x)=\sum_{h\in H}\mu(h)\mu(h^{-1}x)$ is an average attaining the maximum. Every $h^{-1}x$ must attain it as well. These points exhaust $H$, proving uniformity. Conversely, group multiplication permutes a uniform subgroup.

For an explicit test, select from each pair $g,-g$ the element with first nonzero coordinate positive in the ordered basis $1,i,j,k$. This gives a set $S$ of 12 representatives. Draw uniformly from $S$. The spatial frame, which drops the central sign, is uniform on the 12 tetrahedral rotations after either one or two steps. A signed record can check membership in $-S$. Its probability is zero after one draw and $50/144=25/72$ after two. To reproduce the count, use doubled coordinates. The four positive axes with nonzero entry $2$ and the eight tuples $(1,\pm1,\pm1,\pm1)$ form $S$. Multiply each ordered pair as quaternions and divide by $2$ to obtain doubled coordinates for the product. The counts of opposite outputs sum to $12$ for each pair, so the probability of $-S$ also equals the total variation distance between the laws. Reading the sign requires a signed rotor record or a coherent reference.

<a id="mirror-arc-equal-clock-spin-two-circuits"></a>

**Can one and two circuits of the same equator give equal clock readings and different interference at reunion?** `MODEL` At $r=3/2$ in the [shell equator experiment](#mirror-arc-shell-return-order-125), let $L$ be the circumference and set $c=1$. The first arm waits at rest for $9L/4$ and then travels one circuit at speed $12/13$. The second travels two circuits at speed $3/5$. Both return at laboratory time $10L/3$ and record proper time $8L/3$. Allow ideal instantaneous speed changes when starting or stopping. Bring both arms to rest in the same laboratory frame and match their terminal momenta. If the actual free spin transport in arm $j$ is $F_j$ and the target continuous lift of spatial parallel transport is $H_j$, a controller referenced to the stationary frames applies $H_j F_j^{-1}$. For each repetition count use a matched reference with known relative spin action to set zero bias. Include in $\phi$ the accumulated relative scalar phases of guides, waits, impulses, compensation and any successful heralds. The accepted arms have equal amplitudes and a common terminal record state. Along the accelerated circular path a freely carried gyroscope would require a separate calibration for motion-induced rotation.

`ARGUED` Write $\beta=3\pi/125$ and use the flat reference to fix the lift sign. Repeat the complete histories $N$ times and recombine equal-amplitude arms with matched spatial modes and calibrated guide phases. Let $s\in[-1,1]$ be the initial polarization along the rotation axis. Choose its orientation to write the relative spin amplitude as $C_N=\cos(N\beta)+i s\sin(N\beta)$. With external phase $\phi$ the output probability is $P_+(\phi)=[1+\operatorname{Re}(e^{i\phi}C_N)]/2$. At zero bias the reading is independent of polarization. At $N=125$ the two vector frames first agree again and the relative spin action is $-1$, making the initially bright port completely dark. At $N=250$ the original port is restored.

The unpolarized fringe visibility is $|\cos(3\pi N/125)|$. The odd denominator prevents an exact zero at integer counts. The minimum is $\sin(\pi/250)$ and first occurs at $N=21$, since $3\cdot21=63$ is one of the nearest integers to $125/2$. The laboratory and proper times agree at every reunion. The central sign is observable using the specified spin transport and coherent reference.
