# Recovering a stationary clock rate from radar and travel times

<a id="ou-c7-stationary-light-reciprocity"></a>

**If stationary clocks tick at the same rate, must two pulses sent in opposite directions around one loop return together?** `MODEL` A stationary clock launches two pulses simultaneously around a fixed guide made from the broken path and the direct path of a triangle. Use the stationary metric
$$
ds^2=-c^2N(q)^2\bigl(dt-\beta_q(dq)\bigr)^2+h_q(dq,dq)
$$
with $N>0$, spatial metric $h$ and a one-form $\beta$ integrating to a time. Assume $cN\|\beta\|_h<1$ over the experimental region. A stationary clock obeys $d\tau=N\,dt$. A future-directed light pulse on the guide obeys $dt=\beta_q(dq)+ds_h/(cN)$. Let $p$ be the launch site. Reversing the guide negates the integral of $\beta$ and preserves the length term, so the launch clock measures return-time difference $2N(p)\oint\beta$ and mean duration $N(p)\oint ds_h/(cN)$. Changing the time coordinate to $t'=t+f(q)$ replaces $\beta$ by $\beta+df$ and preserves both loop readings. [Sagnac effect in stationary spacetime](https://arxiv.org/abs/1808.07914)

`ARGUED` In a local plane put $N=1$, give $h$ its Euclidean metric, and take $\beta=\kappa(x\,dy-y\,dx)/2$. Visit $(0,0),(a,0),(a,a)$ in order and return along the reverse of the direct route. All dwell clocks run at the same rate, yet the positive-minus-negative return difference is exactly $\kappa a^2$. The mean optical time is $(2+\sqrt2)a/c$. Repeating the same oriented comparison over $n$ laps multiplies both times by $n$. Under a total mean optical time budget $T$, the absolute cumulative difference is at most $|\kappa|caT/(2+\sqrt2)$ and vanishes as the triangle shrinks. Maintaining a fixed nonzero difference in this model requires total mean optical time growing at least as $1/a$.

<a id="ou-c7-regional-clock-experiments"></a>

`ARGUED` When readings are confined to the endpoints, spatial resolution depends on how the experiment samples the path. On a static guide, a [constant-speed crossing](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-static-lapse-radar-through-clocks) measures the spatial mean of the clock rate. By [changing the prescribed speed in one cell at a time](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-static-lapse-clock-cell-reconstruction), the observer can measure a mean rate for each cell. For freely moving clocks, [high-energy crossings](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-free-through-clock-lapse-histogram) measure the radar length occupied by each range of rates. For a single peak with strictly monotone flanks, [returns from both ends](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-return-clock-abel-location) also locate the rates along the guide. With [a second barrier](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-two-barrier-free-clock-blind-region), part of the interior can be hidden.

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

<a id="mirror-quarter-hopf-denominator-two"></a>

**When do two unoriented Hopf axes meet at a right angle?** `ARGUED` Let $\theta\in[0,\pi/2]$ be the smaller angle between the lines through $i$ and $q i\bar q$. For a unit rotor $q=(a+bi+cj+fk)/D$ in lowest terms, the oriented inner product is $(a^2+b^2-c^2-f^2)/D^2$. At $D=2$, the four squares sum to four. Primitivity excludes the all-even case, so each numerator is $\pm1$. All sixteen rotors give a Hopf axis perpendicular to $i$, with $\theta=\pi/2$ and $\sin^2(\theta/2)=1/2$.

<a id="mirror-native-subdivision-coherent-signed-register"></a>

**When does cutting an evolution in two preserve its path amplitudes?** `MODEL` Use the bilateral rotor gates of §38.18. In execution order the address word $(2,455,429)$ acts on the signed register as $I$, and $(2,286,154)$ acts as $J:g\mapsto-g$. Multiplying the left and right factors of the addresses in each word verifies the two actions. From $+1$ or $-1$ the neighboring unit rotors in both words have dot product $1/2$ at every step, so both cost $3\kappa\log2$ on the clock $-\kappa\log(\text{overlap})$. Represent $|+1\rangle,|-1\rangle$ as distinct register states and separately prepare coherent coefficients for the two words. The registers $+1$ and $-1$ give the same spatial rotation at the initial, midpoint and terminal cuts.

`ARGUED` Set $P_\pm=(I\pm J)/2$ and $U(t)=P_++e^{-i\omega t}P_-$. This gives the exact composition law $U(T/2)^2=U(T)$. With $T=6\kappa\log2$ each half has the three-gate clock cost. Starting at $|+1\rangle$, the probability of finding $|-1\rangle$ at the end is $\sin^2(\omega T/2)$. Now let the two midpoint signs leave normalized records $e_+,e_-$ that are subsequently ignored. Put $c=\langle e_-,e_+\rangle$. The two histories ending in a flip pass through opposite midpoint signs and each has coefficient $(1-e^{-i\omega T})/4$. Adding them with their records gives
$$
P_{\rm flip}=\tfrac12(1+\operatorname{Re}c)\sin^2(\omega T/2).
$$
At $\omega T=\pi$, identical records give a certain flip, while orthogonal records give probability $1/2$. Both settings use the same words, elapsed half times and endpoint projections. The midpoint record controls the interference term.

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

<a id="mirror-orthogonal-signed-endpoint-law"></a>

**Can one quadrant and two successive quadrants from the same point have identical signed endpoint distributions?** `MODEL` Start at $1$ on the unit quaternion sphere, with $D=\{\pm i,\pm j,\pm k\}$. The single-step protocol draws $u\in D$ uniformly and follows the shortest great-circle arc to $u$. The two-step protocol first draws $m$ uniformly from $D$, then draws $h$ uniformly from the four directions on axes different from that of $m$. Follow $1\to m\to mh$, using right multiplication. Each leg is a quadrant. At $m$ the incoming tangent is $-1$ and the outgoing tangent is $mh$, so the corner is a right angle.

`ARGUED` Each signed endpoint occurs in four of the $24$ ordered choices. Indeed, once $u$ is fixed, $m$ can be any of the four signed axes perpendicular to $u$ and $h=-mu$ is determined. Both protocols therefore put probability $1/6$ on exactly the same six signed endpoints. With the speeds and stationary wait of the [equal-clock experiment](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-proper-time-spacetime-routes) they can also share the arrival time and elapsed proper time. Their geometric lengths remain one and two quadrants, respectively. If the second step is drawn independently from all of $D$, then $+1,-1$ each have probability $1/6$ and each of the six directions has probability $1/9$. The total variation distance from the single-step law becomes $1/3$.

Uniformity of the axes is necessary under an additional common-marginal requirement. Suppose the first axis, second axis and endpoint axis of the right-angle protocol all have the same unoriented marginal $p$. On every trial the three axes are a permutation of $i,j,k$. Counting each axis and taking expectations gives $3p_i=3p_j=3p_k=1$. This condition concerns the axes. The joint choice of signs remains part of the protocol.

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

<a id="mirror-orthogonal-spin-unknown-endpoint"></a>

**When [one and two quadrants](#mirror-orthogonal-signed-endpoint-law) have the same signed endpoint distribution, how well can a spin identify the route on a single trial?** `MODEL` Give each protocol prior probability one half. Prepare the spin before departure and disclose the endpoint $u$ after arrival, keeping the waypoint hidden. For each disclosed $u$, calibrate the terminal frame by the inverse direct transport. Use the spin lift of spatial parallel transport. Conditional on $u=i$, the four equally probable waypoints give relative quarter-turns around $\pm j,\pm k$. Averaging their spin actions gives
$$
\mathcal E_i(\rho)=\tfrac12\rho+\tfrac14\sigma_j\rho\sigma_j+\tfrac14\sigma_k\rho\sigma_k .
$$
The direct route gives the identity channel. Coordinate permutations give the channels for the other endpoint axes.

`ARGUED` With a single spin choose a pure input with unit Bloch vector $r$. For $u=i$ the broken route maps it to $(0,r_j/2,r_k/2)$. Optimal binary discrimination succeeds with probability $1/2+\sqrt{1+3r_i^2}/8$. Average over the three endpoint axes. Concavity of the square root and $r_i^2+r_j^2+r_k^2=1$ give the optimal mean success $1/2+\sqrt2/8$, attained on a body diagonal. A mixed input cannot improve the bound.

If a reference qubit can be retained off the route, prepare a maximally entangled pair. After direct transport and its calibration the original Bell state remains. Half of the broken-route channel is identity, while each nonidentity Pauli component takes the pair to an orthogonal Bell state. Projecting onto the original Bell state and its orthogonal complement gives success $3/4$ for equal priors. The shared identity component bounds every preparation by the same success rate, making it optimal. The difference between the two rates comes from retaining a quantum reference when the endpoint is disclosed only after preparation.

<a id="mirror-orthogonal-literal-one-fixed-pointer"></a>

**Can a single spatial pointer set before departure distinguish the [one- and two-quadrant protocols](#mirror-orthogonal-signed-endpoint-law) at every endpoint?** `MODEL` Choose a unit pointer $a=(a_i,a_j,a_k)$ and parallel transport it with the round Levi-Civita connection. On arrival disclose the signed endpoint $u$ and use the pointer from direct transport to $u$ as the reference. For a route through the hidden waypoint $m$, the relative transport is a quarter-turn around $n=u\times m$. The dot product with the reference is $(a\cdot n)^2$. Direct transport always gives one.

`ARGUED` Over the possible $u,m$ the axes $n$ cover all three coordinate lines. The smallest pointer angle between broken and direct transport is therefore $\arccos(\max_\ell a_\ell^2)$. Since the three component squares sum to one, their maximum is at least $1/3$. A body diagonal attains the largest guaranteed angle $\arccos(1/3)$. With absolute dot-product error at most $\eta$, a body-diagonal pointer yields disjoint direct and broken intervals for all endpoints exactly when $\eta<1/3$. At equality the intervals share the midpoint $2/3$. For a coordinate-axis pointer a random broken route has probability $1/3$ of rotating around the pointer itself and reproducing the direct reading.

If the instrument requires a unit vector with rational coordinates, $(1,2,2)/3$ guarantees a broken-route dot product at most $4/9$. Attaining the real-unit optimum requires all three coordinates to have absolute value $1/\sqrt3$, a direction that rational unit vectors can approach. An instrument registering only a line can specify the optimal direction exactly with integer coordinates $[1:1:1]$.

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

## Equal-clock controls for reading the sign of a resonant phase {#orthogonal-resonant-clock-controls}

<a id="orthogonal-phase-resonant-clock-inverse-pair-trace"></a>

**Which equal-clock continuations of the zero detector preserve the conjugacy class of the input?** `MODEL` On the four-vertex rational graph let $q=w+\boldsymbol v$ be a registered unit spinor and $C=c+\boldsymbol u$ the continuation control. At the rational tuning near the first ordinate and crossed mesh $N=35$, the raw real root report is $Y_C=\beta\operatorname{Re}(Cq)$ with $0.0798<\beta<0.0799$. This scalar response is calibrated on that graph. [Forward and reversed triangle paths](https://github.com/the-omega-institute/trureturing-books/blob/d6f073486c8b5579a60c1b9c2db3288576d645b9/books/omega-unification/replay/rational-spin-shared-triangles.py) · [Detector calibration and equal-clock transports](https://github.com/the-omega-institute/trureturing-books/blob/d6f073486c8b5579a60c1b9c2db3288576d645b9/books/omega-unification/en/appendix-h-actual-guarded-intrinsic-epoch.md#ou-actual-equal-clock-trace-basis)

`ARGUED` Choose calibrated equal-clock continuations with known probabilities and retain the arithmetic mean of the raw reports. Writing $\mathbb EC=\bar c+\bar{\boldsymbol u}$ gives the population report $\beta(\bar c w-\bar{\boldsymbol u}\cdot\boldsymbol v)$. On the whole unit sphere it is constant on every input conjugacy class exactly when $\bar{\boldsymbol u}=0$. If the mean vector is nonzero, the two pure unit spinors along its opposite directions are conjugate and give different reports. If the mean vector vanishes and $\bar c\ne0$, one population mean determines the class because $2w$ is the $\mathrm{SU}(2)$ trace and $w$ indexes the conjugacy classes. If both means vanish the report is identically zero. The controls are fixed in the instrument frame while the input is conjugated.

Number the root, shared vertex, left tip and right tip $0,1,2,3$. Use the six-edge walk $0120310$ and its reverse $0130210$. Reflection exchanging $2$ and $3$ takes each edge of the first walk to the corresponding edge of the second, preserving physical lengths and normal overlaps. Their leg durations therefore match at a common constant physical speed. For the forward triangle returns $L,R$, these controls give $C=R^{-1}L$ and $C^{-1}=L^{-1}R$. Their scalar part is $L\cdot R=2009/2025$. Retain the half sum of their two reports. The half sum is $\beta(2009/2025)w$. If every raw error has magnitude at most $\epsilon$, the half sum also has error at most $\epsilon$. With an independently measured $\widehat\beta$ such that $|\widehat\beta-\beta|\le\eta<0.0798$, the estimator $\widehat w=(Y_C+Y_{C^{-1}})/(2\widehat\beta\,(2009/2025))$ using the measured reports satisfies
$$
 |\widehat w-w|\le\frac{2025\epsilon/2009+\eta}{0.0798-\eta}.
$$
If a known pair $q,-q$ is tested and $w\ne0$, a positive gain suffices to read the central sign. The half sum has the correct sign when $\epsilon<0.0798(2009/2025)|w|$. For $w=0$ the two spinors are themselves conjugate and any measurement retaining only the input class assigns them the same value.

<a id="orthogonal-phase-resonant-clock-order-k-sign"></a>

**How can equal-clock controls read opposite spinor components of two actual paths with identical trace?** `CERT` On the [four-vertex graph with forward triangles](https://github.com/the-omega-institute/trureturing-books/blob/d6f073486c8b5579a60c1b9c2db3288576d645b9/books/omega-unification/replay/rational-spin-shared-triangles.py), take $L=(403,40,-4,0)/405$ and $R=(403,4,-40,0)/405$ with the right factor acting first. The inputs $a=LR$ and $b=RL$ are conjugate, with respective registered $k$ coordinates $-1584/164025$ and $+1584/164025$. Test two continuations $C=L^n R^n$ and $D=R^n L^n$ for a positive integer $n$. Both consist of $2n$ forward triangles. The triangle types have identical edge lengths and clocks at each leg position. Use the [same tuning and root gain](#orthogonal-phase-resonant-clock-inverse-pair-trace) for both readings, $Y_C=\beta\operatorname{Re}(Cq)$.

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
