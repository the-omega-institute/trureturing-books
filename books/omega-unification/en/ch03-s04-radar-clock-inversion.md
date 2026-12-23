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

<a id="mirror-arc-shell-static-clocks-radar"></a>

**If the rational clock law of the minimal arc body is prescribed as a gravitational redshift, how can its spatial geometry be tested?** `MODEL` Set $c=1$ and choose unit scale. Label the spherical shells at $0\le r<1$ by their calibrated areas $4\pi r^2$. Take a static spherically symmetric metric $ds^2=-N(r)^2dt^2+B(r)dr^2+r^2d\Omega^2$, with $t$ read by the central clock. Prescribe $N(r)=\sqrt{1-r^2}$. Under $r=2\nu/(1+\nu^2)$, a clock at rest on its shell has rate $\dot\tau=N=(1-\nu^2)/(1+\nu^2)$ relative to the center, for $0\le\nu<1$.

`ARGUED` Choose $B_0(r)=1$ or $B_1(r)=1/(1-r^2)$. Both give the same stationary rate and shell area at every calibrated radius. Their proper radial distances from the center are $r$ and $\arcsin r$. Setting $r=\sin\chi$ in the second case gives the spatial line element $d\chi^2+\sin^2\chi\,d\Omega^2$. The first case has flat spatial slices. Reflect a radial light pulse promptly at the shell and measure the round-trip duration $E(r)$ on the central clock. The radial null condition gives
$$
E(r)=2\int_0^r\frac{\sqrt{B(u)}}{N(u)}\,du .
$$
At $\nu=1/2$, or $r=4/5$, both shell clocks run at $3/5$ while the echo times are $2\arcsin(4/5)$ and $\log9$. With the entire echo curve and the stationary rate law known, $B(r)=[N(r)E'(r)/2]^2$. The shell clock rate fixes the temporal metric coefficient and radial radar measures the radial spatial coefficient. This model prescribes kinematic metrics. Matter sources and gravitational field equations require additional physical input.

Here the radial coefficient $B$ is the square of the radial ruler $A$ in the three-station experiment below. The two line elements use opposite overall sign conventions.

## Finite radial echoes and shell volume

<a id="mirror-shell-finite-echo-volume-blindness"></a>

**What spatial changes can remain between finitely many stations measuring [stationary shell clocks and radial light echoes](#mirror-arc-shell-static-clocks-radar)?** `MODEL` Hold fixed the areal radius $r$ and stationary rate $N(r)=\sqrt{1-r^2}$. Write $q(r)=\sqrt{B(r)}/N(r)>0$. The central round-trip travel time is $E(r)=2\int_0^r q(u)\,du$. Choose an open interval $I$ inside $0<r<\sqrt{2/3}$ containing no station, and a nonzero, nonnegative smooth function $b$ compactly supported inside $I$.

`ARGUED` Replace $q$ by $q_\eta=q+\eta b'$ for sufficiently small $\eta>0$ and set $B_\eta=(Nq_\eta)^2$. The new density stays positive. The exact change in echo time is $2\eta b(r)$, so all original stations give identical echoes, and stationary clock rates agree at every radius. A zero clock coupled only to these sampled echo times gives identical phases at every individual ordinate of the full spectrum. Yet the proper radial thickness and spatial volume of $I$ change in opposite directions:
$$
\Delta\ell=-\eta\int_I N'b\,dr>0,\qquad
\Delta V=-4\pi\eta\int_I (r^2N)'b\,dr<0 .
$$
Here $N'=-r/N$ and $(r^2N)'=r(2-3r^2)/N$. Both formulas follow by integration by parts with zero boundary terms. With identical shell areas, stationary rates and finite echo records, the intervening shell can become thicker while its total volume decreases.

<a id="mirror-shell-echo-distance-volume-region"></a>

**How tightly do a [fixed echo duration](#mirror-shell-finite-echo-volume-blindness) and a measured radial thickness bound shell volume?** `MODEL` Take two shells with $0\le a<b<1$ and write half their echo-time difference as $M=\int_a^b q(r)\,dr$. Normalize thickness and volume by $u=\ell/M$ and $w=V/(4\pi M)$. Under the probability measure $q(r)\,dr/M$, the identities $\sqrt B=Nq$ and $r^2=1-N^2$ give
$$
u=\mathbb E N,\qquad w=\mathbb E f(N),\qquad f(z)=z-z^3 .
$$

`ARGUED` Let $\alpha=N(b)$ and $\beta=N(a)$, and let $H$ be the line joining $(\alpha,f(\alpha))$ to $(\beta,f(\beta))$. The closure of the attainable readings is exactly $\alpha\le u\le\beta$ and $H(u)\le w\le f(u)$. Strict concavity gives the upper bound. The graph lying above its endpoint chord gives the lower one. A point mass at $N=u$ gives the upper boundary. An endpoint mixture with the same mean gives the lower one. Mixing these two laws fills the whole vertical segment. Smooth positive densities with the prescribed total mass approximate these ideal measures, and everywhere positive densities satisfy strict inequalities.

For $a=0$ and $b=4/5$, a reading of $u=4/5$ gives the limiting range $24/125\le w\le36/125$. To keep this interior mean exact while approaching a boundary, take smooth approximations with nearby means on opposite sides and mix them to attain the target mean. A quantitative volume interval remains even after measuring radial thickness.

## Transport and angular aperture on sector paths

<a id="mirror-shell-radial-angular-sector-holonomy"></a>

**Starting and ending at the same points, does going radially and then around an arc give the same pointer direction as taking the arc first?** `MODEL` In the equatorial plane of a static spherical spatial slice take $0<a<b$. In areal radius $r$ and azimuth $\phi$ the metric is $B(r)dr^2+r^2d\phi^2$. Each itinerary from $(a,0)$ to $(b,\theta)$ makes one right-angle join. Read the pointer in the oriented orthonormal frame $e_r=B^{-1/2}\partial_r,\ e_\phi=r^{-1}\partial_\phi$ at each end, using spatial Levi-Civita parallel transport along the routes.

`ARGUED` Write $C(r)=1/\sqrt{B(r)}$. The frame is parallel along a radius. Along an arc, $\nabla_{\partial_\phi} e_r=C(r)e_\phi$, so a parallel pointer changes angle relative to the frame by $-C(r)\,d\phi$. Subtracting the arc-first reading from the radial-first reading gives the signed angle
$$
\sigma(\theta)=\theta [C(a)-C(b)] \pmod {2\pi}.
$$
For $a=3/5$, $b=4/5$ and $\theta=\pi/2$, the [two metrics with identical stationary clock rates](#mirror-arc-shell-static-clocks-radar) give zero on the flat slice and $\pi/10$ on the slice with $B=(1-r^2)^{-1}$.

If a [metric perturbation](#mirror-shell-finite-echo-volume-blindness) is supported strictly between the original stations, then $C$ agrees at those stations. Every finite itinerary built from radial legs and arcs on the observed shells has the same total pointer angle in both metrics. Each arc probes $C$ only at its own radius and the radial legs contribute zero frame rotation. Radial thickness and volume between observed shells can still differ.

<a id="mirror-shell-quarter-and-rational-oblique-sector"></a>

**Does enlarging the [orthogonal sector](#mirror-shell-radial-angular-sector-holonomy) from a quarter turn to two quarter turns read out the entire transport coefficient?** `MODEL` Let $D=C(a)-C(b)$ be the unknown real coefficient between the two shells. Represent the signed pointer difference at aperture $\theta$ by the unit complex reading $z_\theta=\exp(i\theta D)$. The quarter-turn and half-turn readings are both invariant under $D\mapsto D+4k$ for integer $k$.

`ARGUED` Add the rational unit direction $(\cos\theta,\sin\theta)=(3/5,4/5)$. If $\theta/\pi$ were rational, $e^{i\theta}$ would be a root of unity, so $2\cos\theta=e^{i\theta}+e^{-i\theta}$ would be a rational algebraic integer and hence an integer. Its value is $6/5$. Equal quarter-turn readings force the two parameters to differ by $4k$. Equal oblique readings would then require $4k\theta\in2\pi\mathbb Z$, forcing $k=0$. The two exact apertures together determine the real coefficient $D$ uniquely.

Suppose the quarter-turn reading is exact and prior bounds limit differences between candidates to $4k$ with $|k|\le K$ for some $K\ge1$. Distinct oblique readings then have separation at least $2\min_{1\le k\le K}|\sin(2k\theta)|>0$. Complex measurement error strictly smaller than half that lower bound permits discrimination. As the allowed range grows without bound, integer multiples $2k\theta/\pi$ can approach integers arbitrarily closely, so there is no uniform positive separation. The direction of observation resolves the exact ambiguity. Instrument error and parameter range determine practical resolution.

## From fixed stations to grazing echoes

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

<a id="mirror-free-shell-pell-calibration"></a>

**How closely can two individually uniform drives approach the ideal calibration using rational speed parameters?** `MODEL` In the equal-clock circular protocol take the two-lap parameter in lowest terms, $w=p/q\in(0,1/2)$, and the one-lap parameter $2w$. Set $\gamma(w)=(1+w^2)/(1-w^2)$ and $\Delta=2\gamma(w)-\gamma(2w)$. The exact error relative to $\Delta=-1$ is
$$
s_q=\Delta+1=\frac{2(1-7w^2)}{(1-w^2)(1-4w^2)} .
$$

Use the equator of an ultrastatic spherical shell with radial metric coefficient $A$ and ideal tangential boosts at the start and end of each uniform-speed leg. The laboratory time minus proper time per unit distance is $(1-1/\gamma)/v=w$. The parameters $w$ for two laps and $2w$ for one lap give equal clock losses. A wait at rest aligns the arrivals and therefore the elapsed proper times. In the moving frame, Fermi–Walker transport gives the gyroscope angle derivative $d\alpha/d\phi=-\gamma/A$. The radial frame itself winds once per lap, so the spin half-angle per lap is $\pi(1-\gamma/A)$ with the lift calibrated in the flat slow limit. The two-lap half-angle relative to the one-lap half-angle is then $\pi(1-\Delta/A)$.

The integer $q^2-7p^2$ cannot vanish at a finite denominator. Along any sequence of growing denominators with $s_q\to0$, one must have $w\to1/\sqrt7$. Consequently the lower limit of $q^2|s_q|$ is at least $49/9$. The absolute numerator contains the nonzero integer $|q^2-7p^2|\ge1$, and the denominator tends to $18/49$.

`ARGUED` Expand $(8+3\sqrt7)^j=q_j+p_j\sqrt7$. Each positive pair satisfies $q_j^2-7p_j^2=1$ and is coprime, with $p_j/q_j$ approaching $1/\sqrt7$ from below. Along this sequence $q_j^2s_{q_j}\to49/9$, attaining the lower bound. The first three parameters are $3/8,\ 48/127,\ 765/2024$. On a shell with fixed radial coefficient $A$, the unwrapped spin half-angle error per reunion is $-\pi s_q/A$. Over $N$ repetitions the accumulated error is $-N\pi s_q/A$. This denominator bound uses the single-speed constraint on each moving arm. Changing speed within a circuit changes the available calibrations.

<a id="mirror-free-shell-pell-paired-zero"></a>

**How large is the same rational calibration error in a geometric pointer and in a paired-zero clock?** `MODEL` Use the [Pell calibration](#mirror-free-shell-pell-calibration) with $q^2-7p^2=1$. On the equator with $A=125/128$, repeat the one-lap versus two-lap protocol $125$ times. The ideal value $\Delta=-1$ gives a spin half-angle of $2\pi+3\pi/125$ per reunion, so after $125$ repetitions the full vector frame returns. For $w=p/q$ write $s_q=\Delta+1$. For sufficiently large $q$ the principal angle from the ideal frame is $\theta_q=256\pi s_q$, since each spin half-angle shifts by $-\pi s_q/A$ and the vector angle is twice the half-angle. Thus
$$
q^2\theta_q\longrightarrow C=\frac{12544\pi}{9}.
$$

`ARGUED` Prepare a pure spin perpendicular to the rotation axis and measure its orthogonal output. The geometric dark probability is $P_{\rm geom}=\sin^2(\theta_q/2)\sim C^2/(4q^4)$. A second scheme measures the same principal vector angle and sends it at unit gain to the [shared-ordinate combiner](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes). Use the signed ordinates from the book's [classical critical-line result](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh). Give each entry, counted with multiplicity, probability $(1+\gamma^2)^{-1}/Z$. Write $F(u)=\mathbb E\cos(\Gamma u)$. From the full paired-spectrum cusp $1-F(u)\sim |u|\log(1/|u|)/(2Z)$ the dark probability satisfies
$$
P_{\rm zero}=\frac{1-F(\theta_q)}2\sim\frac{C}{2Z}\,\frac{\log q}{q^2}.
$$
In a background-free model with independent preparations and a record on every trial, the mean trials to the first dark event are $1/P_{\rm geom}$ and $1/P_{\rm zero}$, respectively. With a fixed finite zero table the cosine sum has a finite second derivative at the origin and the probability returns to order $q^{-4}$. The readouts depend on bandwidth and preparation. The underlying geometric error is the same.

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

<a id="mirror-arc-native-unread-two-step-signs"></a>

**How well can an observer recover the signed endpoint when some intermediate readings are missing?** `MODEL` Draw each step independently and uniformly from the [twelve positive representatives](#mirror-native-subdivide-one-law), multiply on the right in travel order and start at $1$. A frame measurement identifies $g$ and $-g$. If every intermediate frame is saved, consecutive readings $a,b$ give the quotient increment $a^{-1}b$. Its prescribed positive representative is unique, so multiplying these representatives recovers the full sign.

`ARGUED` Now omit one frame between two steps, retaining the boundary frames of the pair. Given the quotient product $h$, there are $12$ equally probable increment pairs. Let $c_h$ count the pairs multiplying to the positive representative of $h$. Quaternion multiplication gives the following multiplicities:
$$
\begin{array}{c|rrrr}c_h&5&7&9&11\\\hline
\#\{h\}&1&6&4&1
\end{array}
$$
All $h$ are equally probable. The optimal sign guess therefore succeeds with probability $\sum_h\max(c_h,12-c_h)/144=2/3$. A missing midpoint already leaves the terminal sign ambiguous on individual trials.

Suppose $k$ disjoint two-step blocks each lose their midpoint and every other boundary is recorded. Given the quotient increments $h_j$, the block signs are conditionally independent. Relative to the product of the selected positive representatives, the conditional mean of the final sign is $\prod_{j=1}^{k}\frac{2c_{h_j}-12}{12}$. The table gives a mean absolute conditional bias of $1/3$ for one block, and quotient increments on disjoint blocks are independent. The optimal endpoint sign guess thus succeeds with probability exactly $(1+3^{-k})/2$. The sampling rule is known. The loss quantified here comes solely from the deleted midpoint records.

<a id="mirror-arc-omitted-midpoints-prime-corner"></a>

**Can the first prime-power corner measure the sign bias after intermediate observations are lost?** `MODEL` In the [missing-midpoint experiment](#mirror-arc-native-unread-two-step-signs), fix the boundary increments of $k\ge1$ blocks. Relative to the known ordered product of positive representatives, let $B$ be the mean of the actual endpoint sign. Its negative probability is $(1-B)/2$. On each trial use a retained signed register to select zero delay for a positive result and a calibrated delay $d>0$ for a negative one. Read the delay with an independent zero ordinate shared by the two arms. Use the book's [classical critical-line result](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) and weight each signed ordinate $\gamma$, with multiplicity, by $1/[Z(1+\gamma^2)]$. Put $F(u)=\mathbb E\cos(\Gamma u)$. At gain $t$ the balanced combiner has dark probability
$$
D(t)=\tfrac14(1-B)[1-F(dt)] .
$$

`ARGUED` The [prime-power derivative jump](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) places the first positive corner at $t=\log2/d$. Write $\beta=d\log2/(2Z\sqrt2)$. The right-minus-left slope jump is $J=-\beta(1-B)/2$. The corner position calibrates the delay, and its height gives $B=1+2J/\beta$. This bias is relative to the specified oriented reference. The signed register controls the delay selection.

The conditional mean for one block belongs to $\{-1/6,1/6,3/6,5/6\}$, and $B$ is a product of $k$ such numbers. Distinct biases have distinct odd integer numerators over $6^k$, hence differ by at least $2/6^k$. The biases $\pm1/6^k$ attain the bound. To identify every possible conditional bias uniformly from a single noisy estimate of the jump height, its absolute error bound must be strictly smaller than $\beta/(2\cdot6^k)$. At equality, the error intervals for two adjacent heights contain a common midpoint.

<a id="mirror-arc-equal-clock-spin-two-circuits"></a>

**Can one and two circuits of the same equator give equal clock readings and different interference at reunion?** `MODEL` At $r=3/2$ in the [shell equator experiment](#mirror-arc-shell-return-order-125), let $L$ be the circumference and set $c=1$. The first arm waits at rest for $9L/4$ and then travels one circuit at speed $12/13$. The second travels two circuits at speed $3/5$. Both return at laboratory time $10L/3$ and record proper time $8L/3$. Allow ideal instantaneous speed changes when starting or stopping. Bring both arms to rest in the same laboratory frame and match their terminal momenta. If the actual free spin transport in arm $j$ is $F_j$ and the target continuous lift of spatial parallel transport is $H_j$, a controller referenced to the stationary frames applies $H_j F_j^{-1}$. For each repetition count use a matched reference with known relative spin action to set zero bias. Include in $\phi$ the accumulated relative scalar phases of guides, waits, impulses, compensation and any successful heralds. The accepted arms have equal amplitudes and a common terminal record state. Along the accelerated circular path a freely carried gyroscope would require a separate calibration for motion-induced rotation.

`ARGUED` Write $\beta=3\pi/125$ and use the flat reference to fix the lift sign. Repeat the complete histories $N$ times and recombine equal-amplitude arms with matched spatial modes and calibrated guide phases. Let $s\in[-1,1]$ be the initial polarization along the rotation axis. Choose its orientation to write the relative spin amplitude as $C_N=\cos(N\beta)+i s\sin(N\beta)$. With external phase $\phi$ the output probability is $P_+(\phi)=[1+\operatorname{Re}(e^{i\phi}C_N)]/2$. At zero bias the reading is independent of polarization. At $N=125$ the two vector frames first agree again and the relative spin action is $-1$, making the initially bright port completely dark. At $N=250$ the original port is restored.

The unpolarized fringe visibility is $|\cos(3\pi N/125)|$. The odd denominator prevents an exact zero at integer counts. The minimum is $\sin(\pi/250)$ and first occurs at $N=21$, since $3\cdot21=63$ is one of the nearest integers to $125/2$. The laboratory and proper times agree at every reunion. The central sign is observable using the specified spin transport and coherent reference.

<a id="mirror-quarter-hopf-denominator-two"></a>

**When do two unoriented Hopf axes meet at a right angle?** `ARGUED` Let $\theta\in[0,\pi/2]$ be the smaller angle between the lines through $i$ and $q i\bar q$. For a unit rotor $q=(a+bi+cj+fk)/D$ in lowest terms, the oriented inner product is $(a^2+b^2-c^2-f^2)/D^2$. At $D=2$, the four squares sum to four. Primitivity excludes the all-even case, so each numerator is $\pm1$. All sixteen rotors give a Hopf axis perpendicular to $i$, with $\theta=\pi/2$ and $\sin^2(\theta/2)=1/2$.

## Coherent evolution and independent draws of a signed register {#radar-register-subdivision}

<a id="mirror-native-subdivision-coherent-signed-register"></a>

**When does cutting an evolution in two preserve its path amplitudes?** `MODEL` Use the bilateral rotor gates of §38.18. In execution order the address word $(2,455,429)$ acts on the signed register as $I$, and $(2,286,154)$ acts as $J:g\mapsto-g$. Multiplying the left and right factors of the addresses in each word verifies the two actions. From $+1$ or $-1$ the neighboring unit rotors in both words have dot product $1/2$ at every step, so both cost $3\kappa\log2$ on the clock $-\kappa\log(\text{overlap})$. Represent $|+1\rangle,|-1\rangle$ as distinct register states and separately prepare coherent coefficients for the two words. The registers $+1$ and $-1$ give the same spatial rotation at the initial, midpoint and terminal cuts.

`ARGUED` Set $P_\pm=(I\pm J)/2$ and $U(t)=P_++e^{-i\omega t}P_-$. This gives the exact composition law $U(T/2)^2=U(T)$. With $T=6\kappa\log2$ each half has the three-gate clock cost. Starting at $|+1\rangle$, the probability of finding $|-1\rangle$ at the end is $\sin^2(\omega T/2)$. Now let the two midpoint signs leave normalized records $e_+,e_-$ that are subsequently ignored. Put $c=\langle e_-,e_+\rangle$. The two histories ending in a flip pass through opposite midpoint signs and each has coefficient $(1-e^{-i\omega T})/4$. Adding them with their records gives
$$
P_{\rm flip}=\tfrac12(1+\operatorname{Re}c)\sin^2(\omega T/2).
$$
At $\omega T=\pi$, identical records give a certain flip, while orthogonal records give probability $1/2$. Both settings use the same words, elapsed half times and endpoint projections. The midpoint record controls the interference term.

The preceding experiment keeps coherent amplitudes at the midpoint. The next experiment draws independently and uniformly from the twelve spatial frames and records their spin signs.

<a id="mirror-native-signed-subdivision-recurrence"></a>

**If spatial frames are uniform after every subdivision, how does the central sign evolve?** `MODEL` At each step draw independently and uniformly from the twelve positive representatives $1,i,j,k$ and the eight sign choices $(1\pm i\pm j\pm k)/2$. The quotient frame is uniform from the first step on. Let $B_n$ be the excess of positive over negative endpoints among the $12^n$ ordered words. The probability of a positive representative is $1/2+B_n/(2\cdot12^n)$, with $B_0=1$ for the empty word.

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

<a id="mirror-arc-native-best-sign-section"></a>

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

## Endpoints, transport and prime gains for quadrant routes {#radar-route-subdivision}

<a id="mirror-orthogonal-signed-endpoint-law"></a>

**Can one quadrant and two successive quadrants from the same point have identical signed endpoint distributions?** `MODEL` Start at $1$ on the unit quaternion sphere, with $D=\{\pm i,\pm j,\pm k\}$. The single-step protocol draws $u\in D$ uniformly and follows the shortest great-circle arc to $u$. The two-step protocol first draws $m$ uniformly from $D$, then draws $h$ uniformly from the four directions on axes different from that of $m$. Follow $1\to m\to mh$, using right multiplication. Each leg is a quadrant. At $m$ the incoming tangent is $-1$ and the outgoing tangent is $mh$, so the corner is a right angle.

`ARGUED` Each signed endpoint occurs in four of the $24$ ordered choices. Indeed, once $u$ is fixed, $m$ can be any of the four signed axes perpendicular to $u$ and $h=-mu$ is determined. Both protocols therefore put probability $1/6$ on exactly the same six signed endpoints. With the speeds and stationary wait of the [equal-clock experiment](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-proper-time-spacetime-routes) they can also share the arrival time and elapsed proper time. Their geometric lengths remain one and two quadrants, respectively. If the second step is drawn independently from all of $D$, then $+1,-1$ each have probability $1/6$ and each of the six directions has probability $1/9$. The total variation distance from the single-step law becomes $1/3$.

Uniformity of the axes is necessary under an additional common-marginal requirement. Suppose the first axis, second axis and endpoint axis of the right-angle protocol all have the same unoriented marginal $p$. On every trial the three axes are a permutation of $i,j,k$. Counting each axis and taking expectations gives $3p_i=3p_j=3p_k=1$. This condition concerns the axes. The joint choice of signs remains part of the protocol.

<a id="mirror-orthogonal-spin-unknown-endpoint"></a>

**When [one and two quadrants](#mirror-orthogonal-signed-endpoint-law) have the same signed endpoint distribution, how well can a spin identify the route on a single trial?** `MODEL` Give each protocol prior probability one half. Prepare the spin before departure and disclose the endpoint $u$ after arrival, keeping the waypoint hidden. For each disclosed $u$, calibrate the terminal frame by the inverse direct transport. Use the spin lift of spatial parallel transport. Conditional on $u=i$, the four equally probable waypoints give relative quarter-turns around $\pm j,\pm k$. Averaging their spin actions gives
$$
\mathcal E_i(\rho)=\tfrac12\rho+\tfrac14\sigma_j\rho\sigma_j+\tfrac14\sigma_k\rho\sigma_k .
$$
The direct route gives the identity channel. Coordinate permutations give the channels for the other endpoint axes.

`ARGUED` With a single spin choose a pure input with unit Bloch vector $r$. For $u=i$ the broken route maps it to $(0,r_j/2,r_k/2)$. Optimal binary discrimination succeeds with probability $1/2+\sqrt{1+3r_i^2}/8$. Average over the three endpoint axes. Concavity of the square root and $r_i^2+r_j^2+r_k^2=1$ give the optimal mean success $1/2+\sqrt2/8$, attained on a body diagonal. A mixed input cannot improve the bound.

If a reference qubit can be retained off the route, prepare a maximally entangled pair. After direct transport and its calibration the original Bell state remains. Half of the broken-route channel is identity, while each nonidentity Pauli component takes the pair to an orthogonal Bell state. Projecting onto the original Bell state and its orthogonal complement gives success $3/4$ for equal priors. The shared identity component bounds every preparation by the same success rate, making it optimal. The difference between the two rates comes from retaining a quantum reference when the endpoint is disclosed only after preparation.

<a id="mirror-orthogonal-spin-repeated-clocks"></a>

**How far do $k$ independent trips improve the [single-spin reading](#mirror-orthogonal-spin-unknown-endpoint)?** `MODEL` The same direct or broken protocol is used for the whole experiment, with equal prior probabilities. Each trip draws a fresh uniform signed endpoint and, for the broken route, a fresh waypoint. Prepare the probe before learning the endpoint. On arrival use the disclosed endpoint to undo the direct transport.

`ARGUED` Send one member of a fresh Bell pair on each trip and retain the other. The broken channel preserves the Bell state with weight $1/2$. Its other two Pauli components both produce orthogonal states. Call the route broken at the first mismatch and direct if all pairs match. The success probability is $1-2^{-(k+1)}$. An arbitrary adaptive quantum strategy obeys the same upper bound. On each trip the broken channel includes the entire direct channel, endpoint record included, with weight $1/2$. Drawing that component on all $k$ trips reproduces the full direct record.

Suppose instead that each trip uses a fresh single spin, with only classical memory between trips, and a direct route must never raise a false alarm. The greatest probability of flagging a broken protocol is then $1-(2/3)^k$. For a pure input with Bloch vector $r$ and disclosed endpoint axis $a$, projection onto the state orthogonal to the direct output detects the broken route with probability $(1+r_a^2)/4$. The fresh endpoint average is $1/3$. Every measurement effect with zero probability on the direct output is bounded by this projection. Applying this bound at every history still possible under the direct protocol leaves a miss probability of at least $(2/3)^k$. Repeating the projection attains equality.

<a id="mirror-orthogonal-literal-one-fixed-pointer"></a>

**Can a single spatial pointer set before departure distinguish the [one- and two-quadrant protocols](#mirror-orthogonal-signed-endpoint-law) at every endpoint?** `MODEL` Choose a unit pointer $a=(a_i,a_j,a_k)$ and parallel transport it with the round Levi-Civita connection. On arrival disclose the signed endpoint $u$ and use the pointer from direct transport to $u$ as the reference. After calibration by the inverse direct transport, the broken route through $m$ gives a positive quarter-turn about $n=m\times u$. For example, when $u=i$ and $m=j$, broken transport sends the initial $i$ to $-j$. A positive quarter-turn about $m\times u=-k$ gives this image. The dot product with the reference is $(a\cdot n)^2$. Direct transport always gives one.

`ARGUED` Over the possible $u,m$ the axes $n$ cover all three coordinate lines. The smallest pointer angle between broken and direct transport is therefore $\arccos(\max_\ell a_\ell^2)$. Since the three component squares sum to one, their maximum is at least $1/3$. A body diagonal attains the largest guaranteed angle $\arccos(1/3)$. With absolute dot-product error at most $\eta$, a body-diagonal pointer yields disjoint direct and broken intervals for all endpoints exactly when $\eta<1/3$. At equality the intervals share the midpoint $2/3$. For a coordinate-axis pointer a random broken route has probability $1/3$ of rotating around the pointer itself and reproducing the direct reading.

If the instrument requires a unit vector with rational coordinates, $(1,2,2)/3$ guarantees a broken-route dot product at most $4/9$. Attaining the real-unit optimum requires all three coordinates to have absolute value $1/\sqrt3$, a direction that rational unit vectors can approach. An instrument registering only a line can specify the optimal direction exactly with integer coordinates $[1:1:1]$.

<a id="mirror-arc-literal-pointer-prime-gains"></a>

**Can the [one- and two-quadrant experiment](#mirror-orthogonal-signed-endpoint-law) feed a zero clock and recover the initial pointer direction?** `MODEL` Start with a unit pointer $r$ and compare its terminal reading with the known direct reference. On the broken route the relative rotation axis is uniform on the three coordinate lines. Let $d_a=1-r_a^2$ be the deficit of the terminal dot product from one when the axis is $a$. Send this measured deficit to a detector. Draw a signed ordinate $\Gamma$ from the book's [classical critical-line result](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh), with weight $(1+\gamma^2)^{-1}/Z$ per entry counted with multiplicity. Let $F(t)=\mathbb E\cos(\Gamma t)$ and use the same draw for both coherent channels. At gain $g$ the ideal broken-route dark probability is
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

<a id="mirror-arc-literal-pointer-finite-scan"></a>

**How far must the gain sweep to recover three squared pointer components using just the slope jumps of the [zero clock](#mirror-arc-literal-pointer-prime-gains)?** `MODEL` Use the full signed zero spectrum with multiplicities and ideal measurements of corner locations and signed heights. Order the deficits as $d_1\ge d_2\ge d_3$. Each lies in $[0,1]$ and their sum is two. Consequently $d_1\ge2/3$ and, since $d_1\le1$, also $d_2\ge1/2$.

`ARGUED` The open interval $0<g<2\log2$ suffices. Its first jump gives the largest deficit and its multiplicity. Subtract every jump contributed by those channels, including jumps at higher prime powers. If the largest occurs once and $d_2>1/2$, the first jump from the second deficit lies inside the interval. The sum then determines the third. If neither remaining channel has a jump inside, each deficit is at most $1/2$. The sum forces $(1,1/2,1/2)$. This covers the boundary case without measuring the right endpoint.

For every $0<G<2\log2$, choose $0<\epsilon<1/2$ so that $(1/2+\epsilon)G<\log2$. Both $(1,1/2,1/2)$ and $(1,1/2+\epsilon,1/2-\epsilon)$ come from unit pointers. Throughout $0<g<G$, only their shared unit-deficit channel can contribute jumps. Their jump records therefore agree exactly. This lower bound applies to an instrument recording jump locations and heights. Values of the curve on smooth intervals supply different data.

## Equal-clock controls for reading the sign of a resonant phase {#orthogonal-resonant-clock-controls}

<a id="orthogonal-phase-resonant-clock-inverse-pair-trace"></a>

**Which equal-clock continuations of the zero detector preserve the conjugacy class of the input?** `MODEL` On the four-vertex rational graph let $q=w+\boldsymbol v$ be a registered unit spinor and $C=c+\boldsymbol u$ the continuation control. At the rational tuning near the first ordinate and crossed mesh $N=35$, the raw real root report is $Y_C=\beta\operatorname{Re}(Cq)$ with $0.0798<\beta<0.0799$. This scalar response is calibrated on that graph. [Forward and reversed triangle paths](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/rational-spin-shared-triangles.py) · [Detector calibration and equal-clock transports](https://github.com/the-omega-institute/trureturing-books/blob/d6f073486c8b5579a60c1b9c2db3288576d645b9/books/omega-unification/en/appendix-h-actual-guarded-intrinsic-epoch.md#ou-actual-equal-clock-trace-basis)

`ARGUED` Choose calibrated equal-clock continuations with known probabilities and retain the arithmetic mean of the raw reports. Writing $\mathbb EC=\bar c+\bar{\boldsymbol u}$ gives the population report $\beta(\bar c w-\bar{\boldsymbol u}\cdot\boldsymbol v)$. On the whole unit sphere it is constant on every input conjugacy class exactly when $\bar{\boldsymbol u}=0$. If the mean vector is nonzero, the two pure unit spinors along its opposite directions are conjugate and give different reports. If the mean vector vanishes and $\bar c\ne0$, one population mean determines the class because $2w$ is the $\mathrm{SU}(2)$ trace and $w$ indexes the conjugacy classes. If both means vanish the report is identically zero. The controls are fixed in the instrument frame while the input is conjugated.

Number the root, shared vertex, left tip and right tip $0,1,2,3$. Use the six-edge walk $0120310$ and its reverse $0130210$. Reflection exchanging $2$ and $3$ takes each edge of the first walk to the corresponding edge of the second, preserving physical lengths and normal overlaps. Their leg durations therefore match at a common constant physical speed. For the forward triangle returns $L,R$, these controls give $C=R^{-1}L$ and $C^{-1}=L^{-1}R$. Their scalar part is $L\cdot R=2009/2025$. Retain the half sum of their two reports. The half sum is $\beta(2009/2025)w$. If every raw error has magnitude at most $\epsilon$, the half sum also has error at most $\epsilon$. With an independently measured $\widehat\beta$ such that $|\widehat\beta-\beta|\le\eta<0.0798$, the estimator $\widehat w=(Y_C+Y_{C^{-1}})/(2\widehat\beta\,(2009/2025))$ using the measured reports satisfies
$$
 |\widehat w-w|\le\frac{2025\epsilon/2009+\eta}{0.0798-\eta}.
$$
If a known pair $q,-q$ is tested and $w\ne0$, a positive gain suffices to read the central sign. The half sum has the correct sign when $\epsilon<0.0798(2009/2025)|w|$. For $w=0$ the two spinors are themselves conjugate and any measurement retaining only the input class assigns them the same value.

<a id="orthogonal-phase-resonant-clock-order-k-sign"></a>

**How can equal-clock controls read opposite spinor components of two actual paths with identical trace?** `CERT` On the [four-vertex graph with forward triangles](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/rational-spin-shared-triangles.py), take $L=(403,40,-4,0)/405$ and $R=(403,4,-40,0)/405$ with the right factor acting first. The inputs $a=LR$ and $b=RL$ are conjugate, with respective registered $k$ coordinates $-1584/164025$ and $+1584/164025$. Test two continuations $C=L^n R^n$ and $D=R^n L^n$ for a positive integer $n$. Both consist of $2n$ forward triangles. The triangle types have identical edge lengths and clocks at each leg position. Use the [same tuning and root gain](#orthogonal-phase-resonant-clock-inverse-pair-trace) for both readings, $Y_C=\beta\operatorname{Re}(Cq)$.

Put $\theta=\arccos(403/405)$. The two unit axes have cross product $-(99/101)\boldsymbol k$. Reversing the order of the two blocks changes only the $k$ coordinate of their product, so every input $q$ satisfies
$$
 \frac{Y_C-Y_D}{2}=\beta\,\kappa_n q_k,
 \qquad \kappa_n=\frac{99}{101}\sin^2(n\theta).
$$
For the decision between $a$ and $b$, the inputs interchange the two labeled raw reports. With raw errors of magnitude at most $\epsilon$, the sign of the half difference guarantees identification exactly when $\epsilon<\beta\kappa_n(1584/164025)$. At equality the componentwise midpoint fits both inputs. Discard the two control labels and the inputs give the same unordered pair of reports even at zero error.

Take $n=16$. The rational recurrence $x_0=403/405,\ x_{j+1}=2x_j^2-1$ gives $\kappa_{16}=(99/101)(1-x_4^2)\in(0.97980,0.97982)$. The certified gain $\beta>0.0798$ gives a sufficient raw error bound $\epsilon<0.00075507$. The margin increases by a factor exceeding $101.46$ relative to this pair of controls with each triangle used once, while the cost per continuation rises from two to thirty-two triangles. The reading resolves the $k$ coordinate in the registered frame. Both inputs retain the same intrinsic trace.

<a id="orthogonal-phase-resonant-clock-shortest-positive-control"></a>

**How many forward triangles are necessary for the specified raw-noise margin?** `CERT` Use the [order probe](#orthogonal-phase-resonant-clock-order-k-sign) with candidates $a=LR,b=RL$ and put $d=1584/164025$. Each control $C$ uses only forward $L,R$, and each raw real report has a separately bounded error of at most $\epsilon$. Words of equal length have equal physical clocks leg by leg. The two noiseless reports differ in magnitude by exactly $2\beta d|C_k|$, since $a,b$ differ only in their $k$ coordinates. For any set of labeled controls with known gain the exact discrimination threshold is $\epsilon<\beta d\max_C |C_k|$. At or above that boundary, the componentwise midpoint of the two predictions is a shared record. The same midpoint can be returned at every stage of an adaptive choice of controls.

A finite integer search covered each length $0\le n\le32$. At every such length a two-block word $L^{\lfloor n/2\rfloor}R^{\lceil n/2\rceil}$ attains the maximum of $|C_k|$. To reproduce the certificate, start with the integer quaternion generators $A=(403,40,-4,0),B=(403,4,-40,0)$. Generate $P_0=\{1\},\ P_{j+1}=\{pA,pB:p\in P_j\}$, storing four integers per word. Set $m=\lfloor n/2\rfloor$. For each suffix $q=(w,x,y,z)\in P_{n-m}$ set $t=(z,y,-x,w)$ and maximize $p\cdot t$ over $P_m$. This is the unnormalized product’s $k$ coordinate. Word reversal flips only $k$, since reflection of $k$ is an antiautomorphism fixing $A,B$, so maximizing the positive value suffices. To accelerate the search, repeatedly sort each prefix cluster on the coordinate of widest span and bisect it at its median. For coordinate endpoints $l_j,u_j$, the integer upper bound is $\sum_j\max(t_j l_j,t_j u_j)$. Start with the absolute two-block value as a lower bound, prune only clusters whose upper bound does not exceed it, and compare directly inside surviving clusters of at most eight points. Finally divide by $405^n$. Every prefix–suffix pair is covered and all pruning comparisons use integers.

For $n\le31$ the maximum occurs at $15+16$ triangles and lies in $(0.97690995,0.97690996)$. Even using the upper gain bound $\beta<0.0799$, the raw-error margin is below $0.00075379$. At $n=32$, the $16+16$ word and $\beta>0.0798$ give a margin above $0.00075507$. Thus **32 forward triangles is the minimum worst-case length per continuation** to handle every $\epsilon<0.00075507$ in this two-candidate experiment. The two-block maximum has been checked length by length through 32. Larger budgets and other control alphabets require separate analysis.

## Static rates, cell reconstruction and observational isometries

<a id="mirror-arc-static-lapse-radar-through-clocks"></a>

**If guided clocks at every constant speed agree at the far endpoint, do they determine the rate of a stationary clock inside?** `MODEL` Take a static strip $0\le x\le L$ in $1+1$ dimensions with unit light speed and metric $ds^2=N(x)^2(-dt^2+dx^2)$, normalized by $N(0)=N(L)=1$. A stationary clock at the origin reads $t$. Half the round-trip light time to a stationary mirror gives its radar coordinate $x$. Null rays have $dx/dt=\pm1$, so these readings are insensitive to the interior profile of $N$. A clock guided across the strip at constant radar speed $0<v<1$ accumulates proper time $\sqrt{1-v^2}\int_0^L N(x)\,dx/v$.

`ARGUED` Compare the flat strip $N=1$ with $N_\epsilon=1+\epsilon u(1-u)(2u-1)$, where $u=x/L$ and $0<|\epsilon|<1$. The perturbing polynomial has antiderivative $-u^2(1-u)^2/2$. Every full crossing at every such $v$ and every radar distance therefore agrees between the two strips. At $x=L/2$ the curved strip's accumulated crossing time differs from the flat value by $-\epsilon L\sqrt{1-v^2}/(32v)$. A clock held at $x=L/4$ has rate $d\tau/dt=1-3\epsilon/32$. The geometries differ intrinsically. With the curvature convention $R=-2N^{-2}\partial_x^2\log N$, their scalar curvatures at the midpoint are $0$ and $\epsilon^2/(2L^2)$, respectively.

Recording the accumulated time $\tau_v(x)$ up to every radar coordinate at one fixed speed gives $N(x)=v\,\partial_x\tau_v(x)/\sqrt{1-v^2}$. The endpoint clocks measure a spatial average, while calibrated intermediate readings recover the local rate. This gives an independent observable for interpreting the [minimal-arc clock rate](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-s-arc-rational-equatorial-budget) as the rate of a stationary clock in a region.

<a id="mirror-arc-static-lapse-clock-cell-reconstruction"></a>

**When clocks are read only at the far endpoint, how can the experiment locate the slower regions of the [static strip](#mirror-arc-static-lapse-radar-through-clocks)?** `MODEL` Divide its radar length $L$ into $k\ge1$ equal cells. Write $I_j=\int_{\text{cell }j}N(x)\,dx$ and $J=\sum_j I_j$. During crossing $j$ set the radar speed to $3/5$ in cell $j$ and $4/5$ in every other cell, allowing ideal speed changes at cell boundaries. The guided clocks leave at the same event and meet at the same far-end event. Each takes radar time $5L/4+5L/(12k)$.

`ARGUED` At prescribed radar speed $v$, proper time per unit radar distance is $N(x)\sqrt{1-v^2}/v$. The two speeds give factors $4/3$ and $3/4$, respectively. The final readings therefore satisfy

$$
\tau_j=\tfrac34 J+\tfrac7{12}I_j,\qquad
J=\frac{\sum_j\tau_j}{3k/4+7/12},\qquad
I_j=\tfrac{12}{7}(\tau_j-\tfrac34J).
$$

The cell-average lapse values are $kI_j/L$. With $k=2$ the cubic perturbation of the preceding experiment gives $\tau_1-\tau_2=-7\epsilon L/192$. Its sign determines which assignment of the slower travel speed yields greater proper time.

If $J$ is unknown and every speed profile is prescribed in advance, fewer than $k$ scalar endpoint readings cannot recover these $k$ averages for all smooth positive profiles. Independently add a smooth bump of nonzero integral supported inside each cell. Each final reading supplies one linear functional of the $k$ amplitudes. Fewer than $k$ functionals have a nonzero joint null vector. Scaling it down preserves positivity and endpoint normalization while changing at least one cell average.

<a id="mirror-arc-static-balanced-observer-clock-isometry"></a>

**How does a linear readout change the size of regional clock contrasts?** `MODEL` In the [cell experiment with endpoint clocks](#mirror-arc-static-lapse-clock-cell-reconstruction), use $k=2^p,\ p\ge1$ cells of equal radar length, with integrals $I_j$ and total $J$. Take the $p$-fold tensor power of $\left(\begin{smallmatrix}1&1\\1&-1\end{smallmatrix}\right)$. Each row $h$ apart from the constant row has equally many plus and minus signs. Travel at $3/5$ in the plus cells and at $4/5$ in the minus cells. A second clock uses the opposite assignment. All schedules take radar time $35L/24$ between the same initial and final events.

`ARGUED` The pair gives $\tau_{\pm h}=25J/24\pm(7/24)\,h\cdot I$. The calibrated difference $Y_h=12(\tau_h-\tau_{-h})/(7\sqrt{k})$ equals $h\cdot I/\sqrt{k}$. Orthogonality of the sign rows gives

$$
\sum_{h\ \mathrm{nonconstant}}|Y_h|^2=\sum_{j=1}^k|I_j-J/k|^2 .
$$

For any two regional clock profiles the Euclidean distance between their calibrated contrast readings is exactly the distance between their mean-subtracted cell integrals. A single pair also gives $J=12(\tau_h+\tau_{-h})/25$. For exact recovery one can take one orientation of each nonconstant row and the reverse of one row, for $k$ crossings in total. The isometry concerns the orthogonal linear transform in the specified units. Noise in the original clocks enters through the differencing and calibration factors.

<a id="mirror-arc-rh-first-prime-regional-clock-distances"></a>

**When two final clock readings drive a paired-zero probe, can the first prime corner identify the faster region?** `MODEL` Use the [cell crossings with common endpoint events](#mirror-arc-static-lapse-clock-cell-reconstruction). The cell integrals are $I_i$ with total $J$, and clock $i$ gives $\tau_i=3J/4+7I_i/12$. Use the book's verified [classical RH input](https://github.com/the-omega-institute/trureturing/blob/a19094368d5f93838c5f275a589d5846b7818580/D5/S3/Zeros/GRH.lean#L18) and the full width-one distribution on paired zero ordinates. Prepare equal arms, use $\tau_i-\tau_j$ as their relative delay, and read the dark-port probability $[1-F_1(g(\tau_i-\tau_j))]/2$ at positive gain $g$. [Paired zeros and the explicit formula](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm)

`ARGUED` Cosine pairing makes the response even. Its first derivative jump on the positive delay axis occurs at $\log 2$. Thus whenever $I_i\ne I_j$, the first corner at positive gain $g_{ij}$ gives

$$
d_{ij}=|I_i-I_j|=\frac{12\log 2}{7g_{ij}} .
$$

Equal integrals give a permanently dark port. Given a known distinct pair $a,b$, choose coordinates $y_a=0,\ y_b=d_{ab}$. Comparing each remaining cell with both references gives $y_j=(d_{aj}^2+d_{ab}^2-d_{bj}^2)/(2d_{ab})$. This uses $2k-3$ pairs of curves for $k\ge2$. The labeled positions are determined up to a common translation and a possible reflection. If $J$ is measured independently, center the coordinates at $J/k$. The resulting two candidates are $I_j$ and $2J/k-I_j$, subject to any known lapse bounds. The independently measured sign of one separated clock difference fixes the orientation. If all readings coincide, $J$ determines every integral as $J/k$.

A gain window $0<g<G$ contains this first corner only for $d_{ij}>12\log 2/(7G)$. This threshold applies to detecting the first corner in the window. The exact near-zero shape still carries information about the delay. A finite zero table gives an analytic finite cosine sum. The corner localization uses the full spectrum and exact curves, establishing identifiability for the specified observation protocol.

<a id="mirror-arc-rh-biased-window-signed-clock"></a>

**The [first prime corner](#mirror-arc-rh-first-prime-regional-clock-distances) measures an absolute delay. Can one phase scan also recover the sign of a clock difference?** `MODEL` Let the signed clock difference $D$ satisfy the known bound $|D|\le A$. Impose a calibrated reference delay so that the paired-zero probe sees $B+D$, with $B>A$. The instrument scans only the open window $g_0<g<G$, where $0<g_0<G$. Require that the first positive prime corner of the full response lie inside the window for every allowed $D$.

`ARGUED` Set $\lambda=\log 2$. The first corner lies at $g_*=\lambda/(B+D)$. The entire prior range satisfies the window requirement exactly when

$$
A+\frac{\lambda}{G}<B<\frac{\lambda}{g_0}-A .
$$

Such a bias exists precisely for $2A<\lambda(1/g_0-1/G)$. Taking $B=(\lambda/G+\lambda/g_0)/2$ leaves equal margins on the two sides in delay coordinates. Under this prior the first corner observed in the window is the global first corner, and one scan gives $D=\lambda/g_*-B$. If the estimate $\widehat g$ and true value $g_*$ both lie inside the window and differ by at most $\delta$, then $|\widehat D-D|\le\lambda\delta/g_0^2$. This window condition concerns decoding from the first corner. The delay bias requires calibration independently of the two original clock readings.

## Freely moving clocks and the region visible between barriers

<a id="mirror-arc-free-through-clock-lapse-histogram"></a>

**If a clock crosses freely, can observers at the endpoints locate slower regions by varying its launch energy?** `MODEL` Use the [static strip in radar coordinates](#mirror-arc-static-lapse-radar-through-clocks), with metric $ds^2=N(x)^2(-dt^2+dx^2)$ and $N=1$ at both ends. Launch a free timelike clock to the right. Its conserved energy is $E=N^2\,dt/d\tau$, calibrated by the stationary observer at launch as $E=(1-v_0^2)^{-1/2}$ from the local speed $v_0$. Consider full crossings with $E>\max_x N(x)$. Synchronize the endpoints in the same static time and record both coordinate travel time $T$ and onboard proper time $U$.

`ARGUED` Substituting the energy into the unit four-velocity condition and integrating along the right-moving branch gives

$$
T(E)=\int_0^L\frac{E\,dx}{\sqrt{E^2-N(x)^2}},\qquad
U(E)=\int_0^L\frac{N(x)^2\,dx}{\sqrt{E^2-N(x)^2}} .
$$

Both entire reading curves are therefore determined by the distribution of $N^2$ under uniform radar length. Conversely, exact $T(E)$ on any known sequence $E\to\infty$ uniquely determines the distribution. At $z=E^{-2}$ near zero, $T/L$ is analytic and the coefficient of $z^n$ equals $\binom{2n}{n}4^{-n}$ times the $n$th moment of $N^2$. Analytic uniqueness gives every moment. Polynomial density on a compact interval then determines the distribution.

Different spatial arrangements can realize that distribution. Take $N_j(x)=1+\epsilon\sin(2\pi jx/L)$ for $j=1,2$, with $0<\epsilon<1$. One profile runs through the same distribution once and the other twice, giving identical crossing data. A stationary clock at radar position $L/4$ has respective rates $1+\epsilon$ and $1$. The free crossings determine how much radar length each range of rates occupies. Locating the rates additionally requires position markers or intervention along the route.

<a id="mirror-arc-free-clock-histogram-precision"></a>

**How accurately do two precise [free-clock crossing curves](#mirror-arc-free-through-clock-lapse-histogram) determine the distribution of squared lapse values?** `MODEL` Fix $a>b>0$, $a+b=1$ and $0<\eta<1$. For an integer $m\ge1$ and $0\le\theta\le2\pi$ set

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

<a id="mirror-arc-high-energy-clock-transport-resolution"></a>

**How much of the [high-energy clock resolution limit](#mirror-arc-free-clock-histogram-precision) persists if distribution error measures the cost of moving lapse values?** `MODEL` Use the smooth lapse profiles $N_+,N_-$ and fixed parameters $a,b,\eta,E_0$ from the linked high-energy resolution example. Compare the distributions of $q=N^2$ under uniform radar length using the first Wasserstein distance $W_1$. This is the least possible mean displacement in squared lapse when transporting one distribution to the other. On the real line it equals the integrated absolute difference of their cumulative distribution functions.

`ARGUED` At $u=a+b\cos\theta$ with $0\le\theta\le\pi$, integrating over angles giving values at most $u$ yields $F_+(u)-F_-(u)=-2\eta\sin(m\theta)/(\pi m)$. Thus

$$
W_1=\frac{2\eta b}{\pi m}\int_0^\pi\sin\theta\,|\sin(m\theta)|\,d\theta
\sim\frac{8\eta b}{\pi^2m}.
$$

For the asymptotic, partition the integral into $m$ half waves of length $\pi/m$. On each half wave $|\sin(m\theta)|$ has mean $2/\pi$. Replacing $\sin\theta$ by its value at the left endpoint of each half wave incurs a total error tending to zero.

For $E\ge E_0$, both normalized clock curves $T/L$ and $EU/L$ differ by at most $\delta_m=2z_0^{m-1}/(1-z_0)$, with $z_0=E_0^{-2}<1$. A uniform inverse modulus $\omega$ for these data must satisfy $\omega(\delta_m)\ge W_1$. Thus no fixed positive power $\delta^\alpha$ gives a uniform Hölder stability bound. The spatial profiles themselves have a common slope bound $|N_\pm'|\le\pi b/[L(1-\eta)\sqrt{a-b}]$. The limitation on recoverable differences in squared lapse therefore persists within a class with bounded spatial slopes.

<a id="mirror-arc-return-clock-abel-location"></a>

**The [high-energy crossings](#mirror-arc-free-through-clock-lapse-histogram) measure a lapse distribution. Can free clocks that turn back locate those rates from the endpoints?** `MODEL` On the same static strip write $q=N^2$. Assume $q(0)=q(L)=1$, with a unique peak of height $M>1$ at $x_*$. The derivative is positive on the left slope and negative on the right. For $1<e<M$, launch a clock from the left endpoint at energy $E=\sqrt e$. It reaches the first point $x_L(e)$ with $q(x_L(e))=e$ and returns freely to its starting endpoint. The stationary clock there measures the round-trip time $T_L(e)$.

`ARGUED` Set $H_L(e)=T_L(e)/(2\sqrt e)$. Integrating along the outgoing leg gives $H_L(e)=\int_0^{x_L(e)}[e-q(x)]^{-1/2}\,dx$. For any $1<u<M$ a second integration recovers the position in radar length,

$$
x_L(u)=\frac1\pi\int_1^u\frac{H_L(e)}{\sqrt{u-e}}\,de .
$$

After interchanging the integrals, every position with $q(x)<u$ on this slope contributes $\int_{q(x)}^u[(e-q(x))(u-e)]^{-1/2}\,de=\pi$. Launching from the right similarly recovers the distance $L-x_R(u)$ to the right turning point. Varying $u$ through all subpeak values determines both lapse profiles by strict monotonicity. If the calibrated $H_L$ has absolute error at most $\delta$ throughout $(1,u)$, the error in the recovered position at that level is at most $2\delta\sqrt{u-1}/\pi$, and likewise on the right. This is a position error measured in radar length.

<a id="mirror-arc-two-barrier-free-clock-blind-region"></a>

**The [single-peak return experiment](#mirror-arc-return-clock-abel-location) recovers the entire profile. Can free clocks at two endpoints locate the rates between two equally high peaks?** `MODEL` Write $q=N^2$ along the radar coordinate. On a baseline $q=1$, place two disjoint smooth bumps with nondegenerate single peaks of equal height $M>1$. The slope facing the nearer endpoint has nonzero derivative at heights strictly between one and $M$. Leave a flat region between the bumps. Place a smaller compactly supported bump there, with peak below $M$, and translate it to a disjoint location within that flat region. Keep the endpoints and the two high peaks fixed. From either endpoint launch free clocks and record their destination, boundary travel time and onboard proper time.

`ARGUED` For $1<E^2<M$ the first turning point lies on the nearer fixed peak. Neither leg of the return reaches the smaller bump. For $E^2>M$ the clock crosses the strip, and both travel times depend only on the distribution of $q$ under uniform radar length. Translating the smaller bump inside the flat region preserves this distribution. At $E^2=M$, the deficit $M-q(x)$ vanishes quadratically at the nondegenerate peak, giving a logarithmically divergent time to reach it. Thus both ends give identical records of the specified kind for every nonzero launch speed. Radar light times also agree, while a stationary clock at the original site of the smaller bump measures the change directly.

Now make a [guided crossing with a speed change](#mirror-arc-static-lapse-clock-cell-reconstruction). Select an interval enclosing the smaller bump in only one of the two placements. Slow down there and use a single faster speed elsewhere. The profiles have equal full integrals $\int N\,dx$ but different integrals over the selected interval. The guided clock's final proper time therefore distinguishes the two placements. The added intervention specifies how the equivalence class for endpoint observations becomes smaller.
