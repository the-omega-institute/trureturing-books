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
