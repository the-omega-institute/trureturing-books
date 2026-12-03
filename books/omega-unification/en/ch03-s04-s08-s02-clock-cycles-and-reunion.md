# Three-Clock Cycles, Prime Diagonals, and Equal-Clock Reunions

The readings are grouped by the population, prime window or transported frame that each measurement identifies.

## Reunion readouts for three-state populations

- <a id="mirror-three-clock-intensity-inverse"></a> [Which populations survive a return-intensity measurement?](ch03-three-state-population-reunion.md#reunion-readout-three-clock-intensity-inverse)
- <a id="mirror-three-clock-mean-and-fringe"></a> [Does the reunion fringe reveal the mean elapsed time?](ch03-three-state-population-reunion.md#reunion-readout-three-clock-mean-and-fringe)
- <a id="mirror-three-clock-cycle-inverse"></a> [Can the observer recover the three weights from evolved states at the endpoint?](ch03-three-state-population-reunion.md#reunion-readout-three-clock-cycle-inverse)
- <a id="mirror-three-clock-two-cycle-settings"></a> [How many age configurations suffice when the observer can only swap two states and cycle three?](ch03-three-state-population-reunion.md#reunion-readout-three-clock-two-cycle-settings)
- <a id="mirror-three-clock-spectral-cycle"></a> [What can three arc states reveal at reunion when they share one zero clock?](ch03-three-state-population-reunion.md#reunion-readout-three-clock-spectral-cycle)

## Mixed prime-power windows and their resolution

- <a id="mirror-two-delay-prime-noncancellation"></a> [Can the unshifted response cancel exactly at an interior prime-power crossing?](ch03-mixed-prime-power-windows.md#reunion-readout-two-delay-prime-noncancellation)
- <a id="mirror-two-delay-neighbor-prime-resolution"></a> [How close can two known prime-power locations be when only a finite zero catalogue is measured?](ch03-mixed-prime-power-windows.md#reunion-readout-two-delay-neighbor-prime-resolution)
- <a id="mirror-two-delay-primes-thirty-one-thirty-two"></a> [Can the finite catalogue distinguish the adjacent signals from $31$ and $32=2^5$?](ch03-mixed-prime-power-windows.md#reunion-readout-two-delay-primes-thirty-one-thirty-two)
- <a id="mirror-two-delay-common-reference-height"></a> [Can a shared reference lower the required cutoff?](ch03-mixed-prime-power-windows.md#reunion-readout-two-delay-common-reference-height)

<a id="mirror-two-delay-unknown-prime-brackets"></a>

**Where should two additional windows be centered when the prime-power locations are uncertain?** `MODEL` Use the empty reference band of the [two-delay measurement](#mirror-two-delay-neighbor-prime-resolution) and subtract other calibrated terms. For two unknown positive responses, the net reading at center $c$ is $g(c)=\sum_{j=1}^2 a_jW_h(x_j-c)/\sinh h$, with $x_1<x_2$ and measured strengths $a_j>0$. The full explicit formula prescribes $x_j=\log n_j$ and $a_j=\Lambda(n_j)/\sqrt{n_j}$. Unknown transmission or position calibration makes their separate estimation an inverse problem.

Let every window cover both locations. For centers to the left of both, the reading $g_L(c)$ satisfies
$$
 2\sinh h\,g_L(c)=e^{h+c}B-e^{-h-c}A,\qquad
 A=\sum_j a_je^{x_j},\quad B=\sum_j a_je^{-x_j}.
$$
Centers to the right also measure only $A,B$. Even a continuous exterior scan admits exact ambiguity. Consider the prime-power candidates $(m,n)=(29,37),(31,32)$, at the logarithms of these integers. For each pair put $b_m=(n^2-1000)/(n^2-m^2)$, $b_n=1-b_m$, and take strengths $(m b_m,n b_n)$. Both give $(A,B)=(1000,1)$ with positive strengths. This example compares two active responses. A common rescaling can bring every strength into the attenuation regime.

Two distinct left centers first determine $A,B$. If calibrated position ranges leave an open gap between the two sources, take two further readings at distinct centers inside the gap. Continuing the formula for $g_L$ into the gap gives
$$
 D(c)=\frac{g_L(c)-g(c)}{2\coth h}=a_1\sinh(c-x_1).
$$
Thus $2D(c)=e^c b-e^{-c}d$, where $b=a_1e^{-x_1},\ d=a_1e^{x_1}$. The two-row coefficient matrix has absolute determinant $2\sinh|c_2-c_1|$. This gives $x_1=\tfrac12\log(d/b)$ and $a_1=\sqrt{bd}$, and the remaining pair $(B-b,A-d)$ recovers the second response. With only one interior center, suppose both true positions lie strictly inside their continuous calibration ranges and the windows have positive margins to all side and support boundaries. A small variation of $x_1$ is then allowed. Set $a_1=D(c)/\sinh(c-x_1)$ and recover $x_2,a_2$ from the two remaining positive moments. Strict ordering and positivity persist under small perturbations, so these three readings admit a family of solutions.

For bounded error write the four net readings as $g=Mq$, with $q=(b_1,d_1,b_2,d_2)$, $b_j=a_je^{-x_j}$ and $d_j=a_je^{x_j}$. In each row of $2\sinh h\,M$, the coefficient pair is $(e^{h+c},-e^{-h-c})$ for a source to the right of the center and $(-e^{c-h},e^{h-c})$ for one to its left. If the absolute reading errors are bounded by $\eta_i$, the componentwise error of $\widehat q=M^{-1}\widehat g$ is at most $|M^{-1}|\eta$, taking entrywise absolute values. Include [truncation and probability errors](#mirror-two-delay-neighbor-prime-resolution) and background subtraction in $\eta_i$. A center error of $J_i$ adds at most $J_i\coth h\sum_j a_j$, using a calibrated upper bound on total strength. If the resulting intervals $b\in[b_-,b_+]$, $d\in[d_-,d_+]$ have positive lower endpoints, the position lies between $\tfrac12\log(d_-/b_+)$ and $\tfrac12\log(d_+/b_-)$, and the strength between $\sqrt{b_-d_-}$ and $\sqrt{b_+d_+}$. If the position interval intersected with its prior range covers exactly one candidate prime-power logarithm, the discrete position is identified.

<a id="mirror-two-delay-single-arithmetic-window"></a>

**Can one window identify the active subset when the arithmetic strengths are calibrated?** `ARGUED` Take a finite dictionary with at most one copy of each $n=p^k$. When present, its strength is $\log p/\sqrt n$. Subtract other known terms from the net signal. For this dictionary, assume the available scan range admits a center $c<\min\log n$, a half-width $h>0$, and an integer $L>\max n^2$ with $e^{2(c+h)}=L+\sqrt[3]{2}=:D$. The full signal window and every required empty reference band must be accessible and satisfy the [timing conditions](#mirror-two-delay-neighbor-prime-resolution). Then $c<\log n<c+h$ for every candidate. Multiplying one corrected reading by the known factor $2e^{c+h}\sinh h$ gives
$$
 \sum_{n=p^k\ {\rm on}} \log p\, (D n^{-3/2}-n^{1/2}).
$$
The real logarithms of distinct primes are rationally independent. Baker's theorem gives their linear independence over the algebraic numbers. If two active sets give the same reading, each prime therefore satisfies $D\sum_k s_k p^{-3k/2}=\sum_k s_k p^{k/2}$ with difference coefficients $s_k\in\{-1,0,1\}$. Both sums before multiplication by $D$ belong to $\mathbb Q(\sqrt p)$. The cubic number $D$ lies outside that field, forcing both sums to vanish. Separate even and odd indices on the right using the rational independence of $1,\sqrt p$. In each group the largest power of $p$ with a nonzero coefficient exceeds the sum of all lower powers, so every $s_k$ vanishes. This gives exact identification for the finite dictionary with one window setting. The setting requires all raw probabilities used in its corrected reading. [Baker, *Linear forms in the logarithms of algebraic numbers II*](https://www.cambridge.org/core/journals/mathematika/article/abs/linear-forms-in-the-logarithms-of-algebraic-numbers-ii/123780AC339E1DAD5460D936F2C863CE)

`CERT` Take $c=\log28$, $D=1400+\sqrt[3]2$, $h=\tfrac12\log D-c$ and reference $v=0.36$. Suppose exactly two of $29,31,32,37$ are active. Sort the six predicted net readings, using the individual contributions $\log p\,(D/n-n)/(\sqrt n\,(D/28-28))$. The minimum spacing lies in $(0.04205024,0.04205026)$. An absolute error below $0.02102512$ in the corrected reading suffices for nearest-value decoding. This margin applies to this dictionary and setting. Unknown individual gains introduce the [exterior-scan ambiguity](#mirror-two-delay-unknown-prime-brackets).

<a id="mirror-two-delay-unknown-prime-grid"></a>

**How can a row of windows locate both responses without knowing where the gap is?** `ARGUED` Sample the [two-response signal](#mirror-two-delay-unknown-prime-brackets) on an equally spaced grid $c_j=c_0+j\delta$. Cover the nodes adjacent to both candidate locations and take one extra sample at each end. Require that the intervals $[c_j-\delta,c_j+\delta]$ used for differencing contain no outer kernel edge $x_i\pm h$. Form
$$
 L_j=\frac{2\cosh\delta\,g(c_j)-g(c_j-\delta)-g(c_j+\delta)}{2\coth h}.
$$
On each smooth branch the hyperbolic sine obeys a three-point recurrence. Across the kernel center the two branches differ by $2\coth h\,\sinh|c-x_i|$, so each source contributes exactly $a_i\sinh((\delta-|x_i-c_j|)_+)$ to $L_j$. If the locations are more than $3\delta$ apart, at least one zero node separates the two nonzero clusters. A single nonzero node marks a source on that node. For a source lying inside a cell at $x=c_j+r$, the adjacent positive readings satisfy $(L,R)=(L_j,L_{j+1})=a(\sinh(\delta-r),\sinh r)$. Thus
$$
 V_\pm=\frac{L+e^{\pm\delta}R}{\sinh\delta}=a e^{\pm r},\qquad
 r=\tfrac12\log(V_+/V_-),\quad a=\sqrt{V_+V_-}.
$$

If every net reading has absolute error at most $e$, each $L_j$ has error at most $b=(1+\cosh\delta)\tanh h\,e$. If every positive node has true value greater than $2b$, a threshold of $b$ finds the clusters. Given the correct cell and $a\ge a_{\min}>0$, put $q=e^\delta(1+e^\delta)b/(a_{\min}\sinh\delta)<1$. Both $V_\pm$ have relative error at most $q$, giving a location error at most $-\log(1-q)$ and relative strength error at most $q$. Include the [finite-spectrum and probability errors](#mirror-two-delay-neighbor-prime-resolution) in $e$. A center error of $J$ contributes at most a further $J\coth h\sum_i a_i$ to the calibrated two-source signal, since the translated normalized kernel is $\coth h$-Lipschitz.

`CERT` Take $h=0.06$ and read from $3.41$ to $3.49$ with spacing $\delta=0.01$, subtracting other known terms. With the arithmetic strengths at $31,32$, the positive nodes are $3.43,3.44$ and $3.46,3.47$. The smallest exceeds $0.000522$. If calibration achieves $e\le10^{-6}$ for every net reading, then $b<1.20\cdot10^{-7}$ and the location error above is below $0.000199$ in log coordinates. This precision is a measurement requirement. A common unknown shift of the centers and both locations leaves the net readings identical. Absolute locations require an external delay calibration.

<a id="mirror-three-station-first-prime-inverse"></a>

**Which unknown clock rate does the first prime corner identify at three stations?** `MODEL` Let the two outer clocks and the central one have constant rates $N_-,N_+,N_c>0$ in a common calibrated delay unit. At each station separately measure the same centered width-one Poisson zero mean $M(sN)$, retaining the signed combination $C(s)=M(sN_-)+M(sN_+)-2M(sN_c)$. Here $M(t)=Z^{-1}\sum_{\gamma>0}2\cos(\gamma t)/(1+\gamma^2)$ counts zeros with multiplicity. The phase coupling to the dwell time and the absolute channel gains require calibration. The book’s frozen classical RH declaration places the zeros on the critical line. The spectral ordinates are their actual imaginary parts. [@thm-ou-ch03-imported-rh] · [Positive-delay jumps in the full explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

`ARGUED` Combine the weights at each distinct rate $r$, giving $w_r=\mathbf1_{N_-=r}+\mathbf1_{N_+=r}-2\mathbf1_{N_c=r}$. If any nonzero weight remains, let $R$ be its largest rate. The first positive slope jump occurs at $u=\log 2/R$ because every slower term still has argument below $\log2$. The right derivative minus the left derivative is $J=w_R R\log 2/(\sqrt2 Z)$. Its location gives $R$ and its signed height gives the integer $w_R$. Subtract the whole function $w_R M(sR)$ and read the first positive corner of the residual. One such record per nonzero weight recovers all visible rates. If the data consist only of the location and height of each successive first corner, three distinct rates need three records in the worst case. Fix the larger two rates and their weights. The third rate can vary continuously below them while the first two records stay fixed. A corner record requires a population delay scan resolving one-sided slopes. Every finite catalogue gives a smooth cosine sum.

For three distinct rates, weight $-2$ identifies the center and the two outer rates form an unordered pair. Equal outer rates distinct from the center give $+2,-2$. A center equal to one outer rate gives $-1,+1$, with $-1$ marking their common rate. If all three are equal, $C$ vanishes identically and every common positive rate fits. Other prime corners can cancel completely in the original curve. Take $N_-=N_+=2,\ N_c=4$. At $s=\log2$ the arguments reach $\log4$ and $\log16$. Since $2\Lambda(4)/\sqrt4=4\Lambda(16)/\sqrt{16}=\log2$, the total slope jump there vanishes. Successive subtraction still identifies the two rates at $\log2/4,\log2/2$.

<a id="mirror-three-station-origin-and-anchor"></a>

**Can an origin reading replace a corner scan, and which station needs a label?** `ARGUED` For the [three-station contrast](#mirror-three-station-first-prime-inverse), the full-spectrum expansion $M(t)=1+t\log t/(2Z)+O(t)$ at the origin gives a rate reading
$$
 S=2Z\lim_{s\downarrow0}\frac{C(s)}{s\log s}=N_-+N_+-2N_c=\sum_r w_r r .
$$
For three distinct rates, the first two residual corners give $(r_1,w_1),(r_2,w_2)$. The third weight is $w_3=-w_1-w_2$ and its rate is $(S-w_1r_1-w_2r_2)/w_3$. If the first two weights sum to zero, the three clocks have exhausted their weight pattern and no third rate is needed. If exactly two distinct rates are known to be present, the first corner and $S$ suffice. With three distinct rates, one corner and $S$ can still be ambiguous. With central rate $4$, take outer rates $1,3$ or $3/2,5/2$. Both configurations have the same first corner and $S=-4$. The counts here refer to features of a population curve, each requiring a set of delays. [Logarithmic expansion at the origin](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm)

The full $C$ is invariant under interchanging the outer stations. Retain a first corner $u_-$ of the labeled negative-side channel $M(sN_-)$ as well. It gives $N_-=\log2/u_-$ and assigns the two outer rates. When $C$ vanishes identically, this also supplies the three clocks’ common rate. Given a prior upper bound $N_-\le B$, even a single labeled population mean suffices. The analytic remainder in the local explicit formula gives $M'(t)=\log t/(2Z)+O(1)$, so $M$ decreases strictly on some $(0,t_0)$. Choose $0<s<t_0/B$ and invert $M(sN_-)$ on that known monotone interval. For two candidate outer rates $a,b$, an absolute error below $|M(sa)-M(sb)|/2$ in this reading suffices to distinguish them. If only $C$ is retained, no precision resolves the ordering of unequal outer rates.

Even absolute, labeled rates at all three stations leave freedom in the field between them. In static spatial arclength coordinates $x=-h,0,h$, the positive lapse functions $1+z/4$ and $1+z/4+z^2(1-z^2)/8$ with $z=x/h$ agree at the three stations. For the metric $-N^2dt^2+dx^2$, their central scalar curvatures are respectively zero and $-1/(2h^2)$, yet every spectral dwell mean and every corner here agrees. These data test the rates at the stations. Proper time along a route also depends on the intervening metric and the worldline. [Three stationary clocks and curvature](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-static-three-clock-curvature)

## Frame transport and smooth steering at reunion

- <a id="mirror-orthogonal-boost-clock-and-frame"></a> [Do two perpendicular transformations agree with one direct transformation at a common final velocity?](ch03-lorentz-reunion-and-smooth-steering.md#reunion-readout-orthogonal-boost-clock-and-frame)
- <a id="mirror-reunion-ordered-velocity-triangle"></a> [Can order leave a trace when both clocks actually reunite and their entire elapsed proper times are counted?](ch03-lorentz-reunion-and-smooth-steering.md#reunion-readout-reunion-ordered-velocity-triangle)
- <a id="mirror-orthogonal-boost-inverse"></a> [Can the endpoint clock and a marked axis recover the rates of the two perpendicular boosts?](ch03-lorentz-reunion-and-smooth-steering.md#reunion-readout-orthogonal-boost-inverse)
- <a id="mirror-two-boost-angle-from-reversal"></a> [If the axes may be oblique, can the observer separate their angle from the two elementary clock rates?](ch03-lorentz-reunion-and-smooth-steering.md#reunion-readout-two-boost-angle-from-reversal)
- <a id="mirror-smooth-reunion-velocity-triangle"></a> [Can two clocks still reunite with equal readings and different gyroscope directions under bounded acceleration?](ch03-lorentz-reunion-and-smooth-steering.md#reunion-readout-smooth-reunion-velocity-triangle)
- <a id="mirror-reunion-steering-time-infimum"></a> [With a thrust bound on every turn, how much proper time does the equal-clock reunion require?](ch03-lorentz-reunion-and-smooth-steering.md#reunion-readout-reunion-steering-time-infimum)

<a id="mirror-octant-route-accelerometers"></a>

**What agrees between one quarter-circle and a pair of perpendicular quarter-circles when the stations carry clocks and accelerometers?** `MODEL` Use the round sphere of radius $R$ in the [octant triangle](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-octahedral-phase-readout) for spatial rulers, with spacetime metric $N^2dt^2-R^2d\Omega^2$ and light speed one. Let $N=1+\lambda X$, where $X$ is the first coordinate of a point divided by $R$, and take $0<|\lambda|<1$. Label three stations by their unit radial vectors $p=e_z,\ q=e_x,\ u=e_y$. The direct route $p\to u$ follows a single great-circle quadrant. The route through $q$ follows two quadrants meeting at a right angle. Both give the same stationary endpoint clock-rate ratio $r=N(u)/N(p)=1$.

`ARGUED` An accelerometer records a tangent vector. Set $\mathbf g=\operatorname{grad}\log N$. Transport the final reading back along the specified route using spatial Levi-Civita parallel transport and compare $\mathbf T_\Gamma=rP_\Gamma^{-1}\mathbf g(u)-\mathbf g(p)$. In ambient coordinates $\mathbf g=\lambda e_x/R$ at both endpoints. Along the direct great circle in the $yz$ plane the constant vector $e_x$ stays tangent and returns as $e_x$. Transport by way of $q$ takes $e_x$ at $u$ to $-e_y$ at $q$, then preserves $-e_y$ along the great circle in the $xz$ plane. Hence

$$
\mathbf T_{\rm direct}=0,\qquad
\mathbf T_{\rm via}=-\frac{\lambda}{R}(e_x+e_y),\qquad
\|\mathbf T_{\rm via}-\mathbf T_{\rm direct}\|=\frac{\sqrt2\,|\lambda|}{R}.
$$

The routes specify the order of the rotations. Comparing only stationary endpoint rates makes the itineraries equivalent. Calibrating a direction along each route gives a measurable difference at the same stations. This calculation uses a static metric and the specified spatial parallel transport. Timing a traveler also requires the speed history.

## Path-field probes and station clock-rate comparisons

<a id="mirror-reunion-path-field-gradient"></a>

**If two clocks reunite with matching clock faces and gyroscopes, which local reading can still distinguish their routes?** `MODEL` Prescribe two moves $X,Y$ in a flat laboratory. They advance distances $a>0$ along the positive $x$ axis and $b>0$ along the positive $y$ axis, respectively. Each begins and ends at rest, with smooth acceleration and deceleration. Translate the same speed history to the next starting point. Each move uses only collinear velocities, so its Fermi–Walker frame returns to its original orientation at rest. Two words with the same counts of $X,Y$ reunite at the same spacetime event with equal accumulated proper time and aligned gyroscopes. [Reunion and frame transport](#mirror-smooth-reunion-velocity-triangle)

Add a passive phase probe for a prescribed static Abelian connection $\alpha$ with curvature $d\alpha=f(x)\,dx\wedge dy$. Assume the guide maintains the prescribed motion and the probe retains coherence. Start with $A_0=XY,\ B_0=YX$ and concatenate $A_{m+1}=A_m B_m,\ B_{m+1}=B_m A_m$, reading words from left to right. Write $L_m(f)$ for the difference of the integrals of $\alpha$ along $A_m,B_m$. Stokes' formula gives $L_0(f)=b\int_0^a f(x)\,dx$. At level $m$ the common spatial displacement is $(2^m a,2^m b)$. With $T_d f(x)=f(x+d)$, concatenation therefore gives $L_{m+1}(f)=L_m(f)-L_m(T_{2^m a}f)$.

`ARGUED` The four-leg routes $XYYX$ and $YXXY$ have equal readings for every constant $f$. With the linear gradient $f(x)=B_0+gx$, their integral difference is exactly $-g a^2b$. In general each finite difference lowers polynomial degree by one. Thus $L_m$ vanishes on every polynomial of degree below $m$, and the first visible power gives

$$
L_m(x^m)=(-1)^m m!\,2^{m(m-1)/2} a^{m+1}b .
$$

The instrument measures the phase modulo $2\pi$ after multiplication by the coupling. A calibrated gain in the small-phase range or continuous phase unwrapping during a gain scan can recover the signed integral difference. This specified probe tests which classes of fields give equal responses on two equal-clock routes.

<a id="mirror-four-leg-linear-lapse-clock"></a>

**If the laboratory's stationary clocks run at different rates, do the four exchanged legs still give equal proper times?** `MODEL` Use the [four-leg reunion](#mirror-reunion-path-field-gradient) in the static metric $d\tau^2=N(x)^2dt^2-dx^2-dy^2$ with $c=1$ and $N(x)=1+gx>0$ across the apparatus. Fix the coordinate speed profile and duration of each type of move, keeping all legs timelike. The routes $XYYX$ and $YXXY$ still reunite at a single event, each crossing the same two horizontal column intervals once. Their horizontal contributions agree column by column since the metric is independent of $y,t$. The first route makes both vertical moves at $x=a$. The second makes them at $x=0,2a$.

`ARGUED` For a vertical move of coordinate duration $h$ and speed $v(t)$ write $W(N)=\int_0^h\sqrt{N^2-v(t)^2}\,dt$. The first clock minus the second reads $\Delta\tau=2W(1+ga)-W(1)-W(1+2ga)$. If the vertical move has nonzero displacement and $ga\ne0$, then $W''(N)=-\int_0^h v(t)^2/(N^2-v(t)^2)^{3/2}\,dt<0$, giving $\Delta\tau>0$. Expanding near zero gradient gives

$$
\Delta\tau=(ga)^2\int_0^h\frac{v(t)^2}{(1-v(t)^2)^{3/2}}\,dt+O((ga)^3).
$$

For an ideal move with instantaneous start and stop and speed $v=3/5$ in between, the quadratic coefficient is $45h/64$. The first-order terms cancel because the average position of the vertical legs is the same on both routes. Flat spacetime already realizes the clock experiment. For $g\ne0$ the inertial coordinates $T=(x+1/g)\sinh(gt),\ \xi=(x+1/g)\cosh(gt)-1/g$ put the metric in the form $dT^2-d\xi^2-dy^2$. The stationary observers and the worldlines they control change with the prescription. This single reunion clock difference leaves the spacetime curvature undetermined.

<a id="mirror-reunion-redshift-acceleration-curvature"></a>

**A four-leg reunion can show a clock difference in a flat accelerated laboratory. Which additional reading tests tidal curvature?** `MODEL` In the [static four-leg experiment](#mirror-four-leg-linear-lapse-clock) let $x$ measure radial proper distance and use the metric $N(x)^2dt^2-dx^2-dy^2$ with positive twice continuously differentiable $N$. Take two clocks from $x_0$ to $x_1>x_0$ with the same horizontal speed history. One waits for coordinate duration $h$ before departure and the other waits for the same duration after arrival. They reunite at one event. The latter clock minus the former reads $h(N_1-N_0)$. Calibrating with the home station's stationary clock reading $hN_0$ gives the rate ratio $r=N_1/N_0$. Also measure the signed proper accelerations $g_i$ of the two stationary stations along the common positive $x$ axis.

`ARGUED` A stationary worldline has unit tangent $N^{-1}\partial_t$ and signed proper acceleration $g=N'/N$. In this metric define the radial tidal quantity $E=N''/N$. Two freely falling clocks with an infinitesimal radial separation and momentarily at rest relative to their local stationary observers have radial relative acceleration $-E$ times that separation. The fundamental theorem of calculus gives

$$
r g_1-g_0=\frac{N'(x_1)-N'(x_0)}{N_0}
=\int_{x_0}^{x_1}\frac{N(x)}{N_0}\,E(x)\,dx .
$$

A nonzero reading implies nonzero tidal curvature somewhere in the interval. Vanishing on every subinterval is equivalent to affine $N$, which gives flat spacetime here. If $E$ has a known constant sign on the interval, a single zero reading implies that it vanishes throughout. A single pair of endpoints can miss sign-changing curvature. For instance, replace $N=1+gx$ on $[0,L]$ by $1+gx+\varepsilon x^2(x-L)^2$, with nonzero $\varepsilon$ small enough to keep $N>0$. The endpoint rates and accelerations agree exactly with the affine case, while $E$ is nonzero at interior points.

<a id="mirror-static-hidden-rate-bound"></a>

**If both endpoint clocks and accelerometers agree with an accelerated flat laboratory, how far can an interior clock depart from the prediction?** `MODEL` Fix the rate normalization in the [endpoint clock experiment](#mirror-reunion-redshift-acceleration-curvature) and use radial proper distance $x\in[0,L]$. Let $b(x)$ be a positive affine reference rate. Suppose $N$ and $N'/N$ agree with the reference at both ends. An independent bound $|N''|\le K$ then gives

$$
\max_{0\le x\le L}|N(x)-b(x)|\le \frac{KL^2}{16}.
$$

`ARGUED` Put $u=N-b$. Both $u$ and $u'$ vanish at either end. At an interior maximum $z$ of $|u|$, the derivative vanishes too. On $[0,z]$ its magnitude is at most $K\min(x,z-x)$. Integrating gives $|u(z)|\le Kz^2/4$. Integrating back from the right gives $K(L-z)^2/4$. Taking the smaller bound proves the estimate. To attain it, take $u''=K$ on the first and last quarters and $u''=-K$ on the middle half. Integrating from $u(0)=u'(0)=0$ gives $u(L)=u'(L)=0$ and $u(L/2)=KL^2/16$. This profile has Lipschitz first derivative. Compress it into a slightly shorter interior interval, scale its height by the square of the length factor, extend by zero and smooth. The smooth profiles approach the bound while preserving the derivative bound and all four endpoint readings.

With clocks alone the parabolic envelopes give the sharp bound $KL^2/8$, attained by $u=Kx(L-x)/2$. Adding the two accelerometer readings halves the largest discrepancy that can be hidden. For a grid of stations matching the same affine reference, replace $L$ by the largest station spacing. If the prior is a tidal bound $|N''/N|\le\kappa$, a calibrated upper limit $N\le U$ supplies $K=U\kappa$.

<a id="mirror-three-column-finite-clock-inverse"></a>

**What can two reunion readings tell us about the clocks at the outer stations?** `MODEL` Use the routes of the [four-leg permutation experiment](#mirror-four-leg-linear-lapse-clock) with a general positive static lapse $N(x)$. Both routes reunite within each run. Their reunion events can differ between runs. Calibrate the central stationary rate $N_c$ against coordinate time. In one run each transverse leg lasts $T$ at constant coordinate speed $v>0$. In a second run replace both transverse legs with waits of the same duration. In each run subtract the clock reading with one leg at each outer station from the reading with both legs at the center. The radial contributions cancel within each run. Assume all three rates exceed $v$ and put $f(N)=\sqrt{N^2-v^2}$. The moving and waiting contrasts $\Delta_v,\Delta_0$ give two means directly,

$$
A=N_c-\frac{\Delta_0}{2T}=\frac{N_-+N_+}{2},\qquad
B=f(N_c)-\frac{\Delta_v}{2T}=\frac{f(N_-)+f(N_+)}{2}.
$$

`ARGUED` Write the larger outer rate as $A+d$ and the smaller as $A-d$. Set $B\pm e=f(A\pm d)$. Taking the sum and difference of the two squares gives $Be=Ad$ and $B^2+e^2=A^2+d^2-v^2$. Eliminating $e$ yields

$$
d^2=\frac{B^2(A^2-B^2-v^2)}{A^2-B^2}.
$$

Strict concavity gives $B\le f(A)$, so the denominator is at least $v^2$. For example, take $v=3/5,\ N_c=1$. Readings $\Delta_0/T=1/4,\ \Delta_v/T=7/20$ give $A=7/8,\ B=5/8,\ d=1/8$. The outer rates are $3/4$ and $1$. This example requires a nonaffine lapse on the equally spaced stations, since $N_c$ differs from the endpoint mean. Exchanging the outer stations preserves both readings. One labeled endpoint comparison fixes their order. Infinitely many rate profiles between stations still give these data.

<a id="mirror-reunion-gradient-finite-resolution"></a>

**With the endpoints fixed, how much contrast survives when the two routes are cut into finer legs?** In the [orthogonal concatenation](#mirror-reunion-path-field-gradient) fix the common spatial endpoint $(X,Y)$ and set $N=2^m,\ a=X/N,\ b=Y/N$. Each route makes $N$ horizontal and $N$ vertical moves. To specify the spatial resolution of the field, suppose $|f^{(m)}|\le M$ on $[0,X]$. In units of the full bounding rectangle's area the sharp bound is

$$
\frac{|L_m(f)|}{XY}\le M X^m\,2^{-m(m+5)/2}.
$$

`ARGUED` Write each difference $f(x)-f(x+d)$ as $-\int_0^d f'(x+y)\,dy$. Iteration gives an $m$-fold integral with shifts $a,2a,\ldots,2^{m-1}a$, in addition to the original integral over a cell of width $a$ and height $b$. Multiplying the lengths and substituting $a,b$ gives the bound, with equality for $f(x)=Mx^m/m!$. If one has only an amplitude bound $|f|\le C$, the signed sum over $N$ cells in distinct columns gives $|L_m|/(XY)\le C/N$. Smoothly approximate the appropriate sign times $C$ on each column interval, narrowing the transitions, to approach this amplitude bound.

A cosine field and a sine field can be applied separately to measure the complex response. For $f(x)=e^{i\kappa x}$ put $\operatorname{sinc}u=\sin(u)/u$ and $\operatorname{sinc}0=1$. Then

$$
\frac{|L_m(f)|}{XY}=\frac{1}{N^2}
\left|\operatorname{sinc}\frac{\kappa X}{2N}\right|
\prod_{\ell=0}^{m-1}2\left|\sin\frac{2^\ell\kappa X}{2N}\right|.
$$

The sinc factor integrates over one cell. Each exchange adds one sine factor. For example, for $m\ge1$ every integer multiple of $4\pi$ in $\kappa X$ makes the factor at the longest shift $X/2$ vanish. Both distinct routes then agree on this whole family of fields. Varying the spatial frequency tests whether a difference becomes visible again.

<a id="mirror-monotone-path-moment-completeness"></a>

**Given the endpoint and the move count in each direction, which fields identify the whole route?** `MODEL` Allow all monotone words in the [orthogonal moves](#mirror-reunion-path-field-gradient), each with $n$ horizontal steps of width $a$ and $m$ vertical steps of height $b$, where $n\ge2$. Counting columns from zero, the path crosses column $j$ at height $b h_j$, with integers $0\le h_0\le\cdots\le h_{n-1}\le m$. These heights determine every turn. Choose the connection $\alpha=-yf(x)\,dx$ and take the path with all horizontal moves first as reference. The relative integral is

$$
-b\sum_{j=0}^{n-1} h_j\int_{ja}^{(j+1)a}f(x)\,dx .
$$

`ARGUED` Apply the fields $f(x)=1,x,\ldots,x^{n-1}$. For the power $x^k$ the column integral is a degree-$k$ polynomial in $j$ with leading coefficient $a^{k+1}$. These polynomials form a basis, and evaluation on the $n$ distinct columns gives an invertible matrix. The unwrapped phase readings therefore recover every height.

If the highest measured degree is $n-2$, the vertical move budget determines whether all the readings can coincide on distinct paths. Their height difference must have the form $d_j=\lambda(-1)^j\binom{n-1}{j}$. This finite difference vector kills every lower degree, and the measurement matrix has a one-dimensional nullspace. A nonzero $\lambda=d_0$ is an integer. Append $d_{-1}=d_n=0$. The sum of positive increments cannot exceed the $m$ upward moves of a single path. Alternation gives this sum exactly as $\sum_j|d_j|=2^{n-1}|\lambda|$. Conversely assign the positive increments to the first path and the magnitudes of the negative increments to the second, adding any remaining common vertical moves after the final column. Thus an indistinguishable pair exists precisely when $m\ge2^{n-1}$. The next power $x^{n-1}$ gives an absolute integral difference $b|\lambda|a^n(n-1)!$. For example at $n=3,m=4$ the heights $(1,1,4)$ and $(0,3,3)$ have identical constant and linear field readings, while the quadratic field separates them by $2ba^3$.

## Path populations and executable prefixes

<a id="mirror-hexagram-path-concatenation-census"></a>

**Do repeated exchanges of two perpendicular legs eventually give identical transport for the 64 hexagram gates?** `MODEL` Attach a fixed [§38.18 bilateral gate](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-halfturn-spinor-corner) to each move $X,Y$ of the [field-probe experiment](#mirror-reunion-path-field-gradient). Each gate acts by $q\mapsto u_s q u_t^{-1}$, where $u_s=(1+s_1i+s_2j+s_3k)/2$ and the two sign triples are chosen independently from eight possibilities. This compares the rotor actions of selected gates. A priority-ordered divisibility program additionally requires input registers and eligibility rules. In operator product order set $P_0=XY,\ Q_0=YX$ and iterate $P_{m+1}=P_mQ_m,\ Q_{m+1}=Q_mP_m$. Equality in the table means equality on every input.

| Exchange level | Single-side equal, opposite, other (64 pairs) | Bilateral equality on signed rotors (4096 pairs) | Bilateral equality on rays (4096 pairs) |
| --- | --- | --- | --- |
| $0$ | $16,0,48$ | $256$ | $256$ |
| $1$ | $16,24,24$ | $832$ | $1600$ |
| $m\ge2$ | $40,0,24$ | $1600$ | $1600$ |

`ARGUED` The table admits an integer calculation. Enumerate the eight choices for each single-side factor. Store doubled coordinates $(r,v)=2u$ with a three-vector $v$, and use $((r w-v\cdot z),\,r z+w v+v\times z)/2$ for every multiplication. The output is again a doubled coordinate vector. For each pair start the iteration at $(u_su_t,u_tu_s)$. If the sign triples differ in zero or three positions the factors commute, giving $16$ pairs. For the $24$ pairs differing in one position the products are opposite at level $1$ and equal from level $2$. For the $24$ pairs differing in two positions the ordered products return to their initial values after four iterations, and neither sign gives equality at any of those four levels. Checking these four iterations verifies the counts for all levels. Bilateral equality on signed rotors requires the two sides to agree individually up to the same sign. On rays the signs are independent. These conditions give the last two columns.

For example choose $(1+i+j+k)/2$ and $(1+i-j-k)/2$ as the left factors of $X,Y$ and use the same right factor for both. At level $1$ the two left products are precisely the original second and first rotors, respectively. The identical right transport preserves their difference. As the level increases, every fixed low-degree static Abelian field reading can agree while the same pair of hexagram gates continues to distinguish the order.

<a id="mirror-hexagram-executable-prefixes"></a>

**When every step must pass an integer divisibility check, can the halt time reveal the order?** `MODEL` Read each [paired hexagram word](#mirror-hexagram-path-concatenation-census) in execution order, trying only its scheduled gate and recording the number of steps before the first failure. The words have the same counts of $X,Y$, and one begins with $XY$ while the other begins with $YX$ up to interchange of names. By the [coset criterion for integer gates](ch03-s04-s11-composable-smoothing-windows.md), inputs of even coordinate sum pass every step. On an odd-sum register a gate is executable precisely when its two trigrams are in the same coset modulo $Q_8$, and an accepted output still has odd coordinate sum. Exactly $32$ of the $64$ gates meet this condition.

`ARGUED` On odd-sum inputs, $1024$ of the $4096$ ordered gate pairs let both routes finish, and $1024$ halt both immediately. For the other $2048$, one route halts after one move and the other after zero. Among the $1024$ pairs that finish, compare endpoint transport. The two columns require equality on every odd-sum input, respectively as signed values and as real projective quaternion rays $[q]=\{q,-q\}$ at fixed norm.

| Exchange level | Equal signed outputs | Equal real projective outputs |
| --- | --- | --- |
| $0$ | $64$ | $64$ |
| $1$ | $352$ | $544$ |
| $m\ge2$ | $544$ | $544$ |

To reproduce the count, separate the two one-side trigrams by the parity of their Hamming distance. Of the $32$ even-distance pairs, $8$ give equal products and $24$ a noncentral difference at every level. The odd-distance counts start the same, become $8$ equal and $24$ opposite at level $1$, and are all equal from level $2$. Executability of both gates requires the same distance parity on the two sides and the same coset for their initial trigrams. Within a distance class the latter condition retains exactly half the pairs: flipping every sign in both triples on one side interchanges the two cosets and preserves the indicated counts. At level $1$ this gives $(8^2+8^2+24^2)/2=352$ signed equalities. Testing integer basis vectors and $e_i+2e_j$ forces a consistent projective sign across odd-sum inputs. These results use specified gate schedules. Running a list that instead selects the first divisible instruction requires the actual priority list.

## Sign gaps and reading radii for column probes

<a id="mirror-reunion-zero-spectrum-field"></a>

**Can equal-clock routes distinguish a full zero spectrum from a finite cutoff when the probe's spatial profile is calibrated by the zero clock?** `MODEL` In the [fixed-endpoint field probe](#mirror-reunion-gradient-finite-resolution) make two concatenation exchanges. The four columns carry signs $+,-,-,+$. At calibrated $s>0$ prescribe the static curvature density $f(x)=M(sx/X)$, where $M(t)=\mathbb E\cos(\gamma t)$ is the normalized cosine reading of one centered zero preparation. Put $C(s)=L_2(f)/(XY)$ and $J(t)=\int_0^t M(v)\,dv$. Integration over the four columns gives

$$
4sC(s)=J(s)-2J(3s/4)+2J(s/4).
$$

`ARGUED` Write $r=x/X$ and use $\mathcal L(g)=\tfrac14\int_0^1 e(r)g(r)\,dr$ for the four column signs $e(r)$. This kills $1,r$ and gives $\mathcal L(r^2)=1/64$. For any fixed, nonempty finite zero cutoff, $C(s)=-\mathbb E(\gamma^2)s^2/128+O(s^4)$. For the width-one full spectrum with the book's classical RH input, the [local explicit formula](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm) has nonanalytic term $\sinh(t)\log t/(2Z)$, where $Z$ is the normalizing mass. At $t=sr$ the term $sr\log s$ also cancels, leaving

$$
C(s)=\frac{s}{128Z}\left(16\log2-9\log3\right)+O(s^2).
$$

The bracket is positive since $2^{16}>3^9$. For sufficiently small positive $s$ the full spectrum and each fixed finite cutoff therefore have opposite signs. The available range of $s$ depends on the cutoff. The full spectrum has a further identifiable feature at $s=\log2$. Only $J(s)$ reaches the first prime power there. Both $C$ and $C'$ are continuous, and the right limit minus the left limit of $C''$ is $1/(4Z\sqrt2)$. This signal uses the prescribed field profile and phase readout.

<a id="mirror-reunion-four-strip-zero-sign-test"></a>

**Is the sign difference resolvable at a specific delay and finite reading precision?** Set $s=3/20$ in the [four-column exchange probe](#mirror-reunion-zero-spectrum-field). With area normalization the signal for a single signed ordinate pair is

$$
K(t)=\frac{\sin t-2\sin(3t/4)+2\sin(t/4)}{4t},\qquad t=s|\gamma|.
$$

`CERT` At $\gamma_1=14.134725142\pm3\cdot10^{-9}$ the reading satisfies $-0.015994<K(s\gamma_1)<-0.015993$. At the same delay the full centered spectrum gives a reading in $(0.02240,0.02549)$. For a source promised to be one of these two preparations the intervals remain disjoint even with absolute measurement error at most $0.018$. A threshold of $0.003$ classifies the reading.

For replication, enclose each of the first $10142$ positive ordinates within $3\cdot10^{-9}$ of its tabulated value and accumulate $Z_n=\sum 2/(1+\gamma^2)$ and $N_n=\sum 2K(s\gamma)/(1+\gamma^2)$ with outward rounding. This gives $0.04586940495<Z_n<0.04586940499$ and $0.00110121561<N_n<0.00110121563$. The signed four-column integral of a cosine gives $|K|\le1/4$. Bound the absolute omitted numerator by $(0.04614-\inf Z_n)/4$, then divide the whole numerator interval by $Z\in[\inf Z_n,0.04614]$. [Full centered spectral mass bound](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-paired-heights-at-log-four)

<a id="mirror-reunion-column-fourier-noise"></a>

**With measurement error, when is the recovered path still unique?** In the [column reconstruction experiment](#mirror-monotone-path-moment-completeness) take an odd number $n\ge3$ of horizontal steps and at least one vertical step. Apply the real and imaginary parts of $e^{2\pi i kx/(na)}$ as fields, with $|k|\le(n-1)/2$. Divide the signed phase integral by $-abn$ and combine the two readings into $Z_k$. Integration within each cell of width $a$ gives exactly

$$
Z_k=e^{\pi ik/n}\operatorname{sinc}(\pi k/n)H_k,\qquad
H_k=\frac{1}{n}\sum_{j=0}^{n-1}h_j e^{2\pi ikj/n}.
$$

`ARGUED` Divide out the known complex factor. For conjugate-symmetric frequency errors, Parseval's identity gives $\|\Delta h\|_2/\sqrt n=\|\Delta H\|_2$. Raw frequency error $\|\Delta Z\|_2$ is thus amplified in root mean square height error by at most $1/\operatorname{sinc}(\pi(n-1)/(2n))<\pi/2$. For unrestricted real height perturbations, an error supported on the highest frequency pair attains the bound.

The path heights are integers. In the calibrated frequency readings the Euclidean distance between distinct paths is therefore at least $1/\sqrt n$. This is attained by the all-zero height vector and the vector with a single unit in its last column. If the total reading error satisfies $\|\Delta H\|_2<1/(2\sqrt n)$, the nearest feasible path uniquely recovers the true order. At equality the midpoint of the displayed pair is consistent with both routes. The norm includes all $n$ frequencies, with negative frequencies supplied by conjugation. The phase integrals use calibrated unwrapped readings.

<a id="mirror-reunion-raw-frequency-radius"></a>

**How far apart are the closest routes when the noise bound is on the raw instrument readings?** Keep the unit probe amplitudes and normalization of the [frequency experiment](#mirror-reunion-column-fourier-noise). Set $n=2K+1\ge3,\ s_k=\operatorname{sinc}(\pi k/n)$ and include both conjugate frequencies in the error norm. In the readings $Z_k$ before correcting for the column width, the distance between the two closest distinct routes is

$$
d_1=\frac1n\sqrt{\sum_{k=-K}^K s_k^2}.
$$

`ARGUED` If just one column differs by one, each normalized Fourier coefficient difference has magnitude $1/n$, giving exactly $d_1$. Such a pair is feasible whenever at least one vertical move is available. Any other integer height difference with squared norm at least two has squared raw reading distance at least $2q/n$ by Parseval, with $q=s_K^2$.

To compare the bounds write $g(y)=\operatorname{sinc}^2(\sqrt y)=2\int_0^1(1-v)\cos(2v\sqrt y)\,dv$. For $0\le y\le(\pi K/n)^2$, the interior second derivative of the cosine term in $y$ has the sign of $\sin z-z\cos z$, with $z=2v\sqrt y\in[0,\pi]$. This expression starts at zero and has derivative $z\sin z\ge0$. Thus $g$ is convex and lies below its endpoint chord. Evaluate at $y=(\pi k/n)^2$ and average over the frequencies. This gives $\sum s_k^2/n\le1-(1-q)(K+1)/(3K)\le(2+q)/3<2q$, using $q>4/\pi^2>2/5$ at the last step. Every integer difference of squared norm at least two therefore gives a greater distance. A raw reading error below $d_1/2$ uniquely determines the path, and at equality the midpoint between two closest readings is ambiguous.

## Equal-clock latitudes and spatial parallel transport

Transport here is spatial parallel transport along a prescribed curve. The [free-spin calibration](ch03-s04-radar-clock-inversion.md#mirror-arc-free-spin-flat-calibration) treats a torque-free gyroscope along its spacetime worldline.

<a id="mirror-round-shell-one-two-orthogonal-same-clocks"></a>

**Can one and two right-angle joins on the same compact three-sphere give equal lengths, equal clock readings and identical terminal vector transport?** `MODEL` Use a totally geodesic unit $S^2$ in the unit $S^3$, with colatitude $\chi$ and longitude $\phi$. Allow meridians and latitude-circle arcs, with continuous spatial parallel transport at each join. Take
$$
c=\arcsin(3/5),\qquad b=\pi-\arcsin(4/5),\qquad a=c+\pi/7,\qquad \theta=10\pi/7 .
$$
Then $0<c<a<b<\pi$. Both routes start at $(a,0)$ and end at $(b,\theta)$. Route A follows the meridian to $b$, then sweeps $\theta$ along that latitude, making one right-angle join. Route B first travels the other way along the meridian to $c$, sweeps $\theta$ there, then follows a meridian to $b$, making two right-angle joins. Their initial velocity directions distinguish them.

`ARGUED` Route A has length $b-a+(4/5)\theta$ and B has length $a-c+(3/5)\theta+b-c$. Both equal $L=b-c+\pi$. In the ultrastatic product of time with the round spatial sphere, at common speed $3/5$ and light speed one, both clocks arrive at $T=5L/3$ and accumulate proper time $4L/3$. Any identical zero phase coupled only to this proper time also agrees.

Relative to the polar orthonormal frame, a parallel pointer accumulates zero angle on a meridian and $-\cos\chi\,d\phi$ along a latitude. The accumulated difference A minus B is $\theta(\cos c-\cos b)=2\pi$, so the entire terminal vector transport agrees. The unit normal to this $S^2$ inside $S^3$ is parallel along both routes as well. Lifting the transport continuously in a common polar patch gives the relative spin sign $-1$ for the extra full turn. A coherent path reference can measure it. The admissible arcs, common speed, absence of additional pointer rotation at corners and spin readout specify the extent of this observational equivalence.

<a id="mirror-round-one-two-join-detuning-first-prime"></a>

**How sensitively can a zero phase clock detect a departure from the [equal-clock one- and two-turn itineraries](#mirror-round-shell-one-two-orthogonal-same-clocks)?** `MODEL` Fix the latitudes $c=\arcsin(3/5)$ and $b=\pi-\arcsin(4/5)$ and the sweep $10\pi/7$. The inverse sines are complementary, giving $b-c=\pi/2$. At initial colatitude $a_0=c+\pi/7$ both path lengths are $3\pi/2$. At common speed $3/5$ they arrive at $5\pi/2$ with proper time $2\pi$. Move the shared starting point to $a=a_0+\xi$, keeping $c<a<b$. The two routes still have the same start and end in each run.

`ARGUED` The length difference A minus B is $-2\xi$, so the proper-time difference is $-8\xi/3$. The latitudes and their sweep stay fixed, leaving equal vector transport and relative spin sign $-1$. Coherently store the first-arrival readings and compensate their arrival lag. Erase distinguishable path records and recombine the two branches with equal amplitudes and unit visibility throughout the gain scan. Use a common calibrated phase reference for which the positive-sign branch comparison gives a dark port at zero gain. In each trial, share one draw from all signed zero ordinates counted with multiplicity, with weight $1/[Z(1+\gamma^2)]$ per entry and $Z=\sum_\gamma(1+\gamma^2)^{-1}$. With the other phases calibrated, set $F(t)=\mathbb E\cos(\gamma t)$ and $D=8|\xi|/3$. The port dark for the positive reference now gives $P(g)=[1+F(gD)]/2$. At exact tuning this port is bright at every gain. For $\xi\ne0$ the [first prime corner in the explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) gives
$$
g_*=\frac{3\log2}{8|\xi|},\qquad P'(g_*+)-P'(g_*-)=\frac{4|\xi|\log2}{3Z\sqrt2}.
$$
A corner search on the open interval $0<g<G$ thus misses the first prime jump whenever $|\xi|\le3\log2/(8G)$. This bound describes full-spectrum corner observations. Evaluating a finite-precision experiment also requires spectral truncation and gain-resolution errors.

<a id="mirror-round-shell-equal-route-aperture-cut"></a>

**Can the latitude sweep in the [equal-clock, one- and two-join example](#mirror-round-shell-one-two-orthogonal-same-clocks) be reduced to half a turn?** `MODEL` Keep the same itineraries and take the two colatitudes $c,b$ with $0<c<b<\pi$ and $c+b<\pi$, so $\sin b>\sin c$. Start at $a\in(c,b)$ and use a positive latitude sweep $\theta$. `ARGUED` Equality of lengths and equality of terminal oriented vector transport respectively require
$$
2(a-c)=\theta(\sin b-\sin c),\qquad
\theta(\cos c-\cos b)=2\pi k .
$$
Since $\theta>0$ and $\cos c>\cos b$, the integer $k$ is positive. The equations fix $\theta_k=2\pi k/(\cos c-\cos b)$ and $a_k=c+\pi k\cot((b+c)/2)$. Hence nondegenerate routes exist exactly for $k<(b-c)\tan((b+c)/2)/\pi$. A common speed also matches the clocks, and the relative sign of the continuous spin lifts is $(-1)^k$.

A sweep shorter than one full turn additionally requires $k<\cos c-\cos b<2$. Only $k=1$ is possible, and the two latitudes must lie on opposite sides of the equator. With the stronger restriction $\theta\le\pi$ every admissible pair of colatitudes has $\theta(\cos c-\cos b)<2\pi$, so equal lengths and identical vector transport cannot coexist in this family. Allowing arbitrarily many turns and moving $b+c$ up to $\pi$ from below at fixed $b-c$ makes the number of attainable integers $k$ unbounded.

## Antipodal joins, spin lifts and zero clocks

<a id="mirror-antipodes-great-arc-right-join-classification"></a>

**If the past and future poles are antipodes on $S^3$, how does the choice of admissible arcs affect the [one- versus two-turn comparison](#mirror-round-shell-one-two-orthogonal-same-clocks)?** `MODEL` Take poles $p,-p$ and require each leg to be a minor great-circle arc with length strictly between zero and $\pi$. An orthogonal join means perpendicular tangent lines at the joining point. A smooth great semicircle serves separately as a reference route.

`ARGUED` There is no pole-to-pole route $p\to u\to-p$ with one right-angle join. Its two legs lie on the same great circle in the plane spanned by $p,u$, so their tangent lines coincide at $u$. For two right-angle joins write the route as $p\to u\to v\to-p$ and set $x=p\cdot u,\ y=u\cdot v,\ z=p\cdot v$. At $u$, projecting $p,v$ onto the tangent space and imposing perpendicularity gives $z=xy$. At $v$ the other join gives $x=yz$. The nondegenerate middle leg has $|y|<1$, forcing $x=z=0$. Conversely, any two distinct, nonantipodal waypoints $u,v$ on the equator $p^\perp\cap S^3$ give two right angles. The outer legs both have length $\pi/2$, and the full length is $\pi+\arccos(u\cdot v)$. A pole-to-pole comparison therefore depends on the allowed arcs and on whether an orthogonal operation denotes travelling a quadrant or turning at a join.

<a id="mirror-antipodes-right-joins-bisector-spin"></a>

**Which direct semicircle reproduces the terminal pointer transport for [two orthogonal equatorial joins](#mirror-antipodes-great-arc-right-join-classification)?** `MODEL` On the route $p\to u\to v\to-p$, put $w=(u+v)/\|u+v\|$. In ambient four-dimensional coordinates both endpoint tangent spaces are $p^\perp$. The direct semicircle through $w$ sends $w$ to $-w$ and fixes the tangent vectors perpendicular to it, giving the transport $H_w x=x-2(w\cdot x)w$.

`ARGUED` The broken route sends the initial tangent $u$ first to $-p$, keeps $-p$ fixed on the middle equatorial arc, and finally sends it to $-v$. Put $y=u\cdot v$. The tangent $(v-yu)/\sqrt{1-y^2}$ follows the middle arc to $(yv-u)/\sqrt{1-y^2}$ and stays fixed on the outer legs. A vector normal to $\operatorname{span}(p,u,v)$ also stays parallel throughout. In the common ambient coordinates, each route's transport has determinant $-1$ because the poles have opposite outward normals and intrinsic transport preserves orientation. On $\operatorname{span}(u,v)$ the broken route thus gives the reflection sending $u$ to $-v$, which is precisely $H_w$. The terminal vector frame identifies the direct semicircle up to the two choices $w,-w$.

For a coherent signed spin reference, continuously shrink the middle arc to $v=u$. The broken route then coincides with the direct route through $w=u$. The vector transports agree throughout the deformation, so the relative spin sign stays $+1$. The direct reference through $-w$ gives relative sign $-1$. To check this in the unit-quaternion left translation frame, take $p=1$. Along $\exp(tw)$ the relative tangent rotation about $w$ has angle $-t$. The semicircle's spin factor is $\exp(-\pi w/2)$, whose sign reverses on replacing $w$ by $-w$. For example $u=i$ and $v=(7i+24j)/25$ have rational positive bisector $w=(4i+3j)/5$. These pointer comparisons coexist with a broken path exceeding the direct semicircle in length by the middle equatorial arc.

<a id="mirror-poles-equal-clock-midpoint-transport"></a>

**If two paths leave the same pole, meet at the equator and meet again at the antipode with equal proper-time phases at both events, what can still be measured in transit?** `MODEL` In the ultrastatic time product with the unit $S^3$, take $p=1,\ u=i,\ v=j,\ w=(i+j)/\sqrt2$. The broken route $p\to u\to v\to-p$ travels three great-circle quadrants at constant speed $3/5$, making two right-angle joins. The direct route follows the smooth great semicircle through $w$, moving at $4/5$ and waiting $5\pi/8$ at each of the arclengths $\pi/4$ and $3\pi/4$. Light speed is one. Pointers undergo spatial parallel transport with no extra rotation during waits or at corners.

`ARGUED` The central equatorial arc of the broken route has midpoint $w$. Both clocks first reach $w$ at $t=5\pi/4$ with proper time $\pi$. The broken clock runs at $4/5$, while the direct clock accumulates $3\pi/8+5\pi/8$ on its first half. Both first reach $-p$ at $t=5\pi/2$ with proper time $2\pi$. Any zero clock coupled only to proper time therefore agrees entry by entry at both common events. Every terminal oriented pointer and coherently referenced spin also agrees because $w$ is the [positive bisector](#mirror-antipodes-right-joins-bisector-spin).

At the common equatorial event $w$, however, the two first halves enclose the spherical triangle $p,u,w$. Its angles are $\pi/4,\pi/2,\pi/2$, so parallel transport on the unit sphere differs by $\pi/4$. A pointer in the triangle's tangent plane distinguishes the routes at the exact event where the clocks agree. The second halves cancel this angular difference at the antipode.

<a id="mirror-pole-clock-spin-circle-of-routes"></a>

**Do the [terminal pole-to-pole transport](#mirror-antipodes-right-joins-bisector-spin) and a zero clock recover both equatorial waypoints?** `MODEL` First read the terminal vector frame to determine the bisector axis $\{\pm w\}$. Choose one end $w_0$ for the direct reference semicircle. Let $\sigma=+1$ if the true oriented bisector is $w_0$, and $\sigma=-1$ for the other end. At common speed $3/5$ in the ultrastatic product, the broken route adds the middle arc length $\beta\in(0,\pi)$, giving a proper-time difference $D=4\beta/3$ at first arrival. Coherently store the first-arrival readings, compensate the arrival lag, erase distinguishable path records and recombine equal-amplitude branches with unit visibility and a common calibrated phase reference, dark at zero gain for $\sigma=+1$. By [@thm-ou-ch03-imported-rh], write each nontrivial zero as $1/2+i\gamma$. Each trial uses one shared ordinate $\gamma$, drawn from the signed zeros with multiplicity and weights $1/[Z(1+\gamma^2)]$. Put $F(t)=\mathbb E\cos(\gamma t)$. [Upstream frozen classical RH declaration](https://github.com/the-omega-institute/trureturing/blob/074c85a26518083daac921bba2e56bbcc98d66e4/Golden/Frozen/state/D5/S3/Zeros/GRH.lean.json)

`ARGUED` The dark port gives $P(g)=[1-\sigma F(gD)]/2$. Its zero-gain reading determines $\sigma$ and thus the oriented $w$. The [first prime corner of the explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) puts the first positive-gain corner of the full spectrum at $g_*=3\log2/(4\beta)$, with slope jump $-\sigma\,2\beta\log2/(3Z\sqrt2)$. This location determines $\beta$. The ordered waypoint pairs giving all these terminal readings are precisely
$$
u=\cos(\beta/2)w+\sin(\beta/2)h,\qquad
v=\cos(\beta/2)w-\sin(\beta/2)h,\qquad h\in p^\perp\cap w^\perp,\quad \|h\|=1 .
$$
The unit circle in this plane is the remaining freedom. Measuring the components of $u$ along two calibrated orthogonal directions in the plane recovers $h$. Measuring one component generally leaves two reflected routes. A finite zero table smooths the corner used by this inversion.

<a id="mirror-pole-circle-four-coherent-memory-copies"></a>

**How many directional memories distinguish preparations on the [unresolved circle of pole-to-pole paths](#mirror-pole-clock-spin-circle-of-routes)?** `MODEL` Take $p=1,\ w=i$ and set $u=(4i+3h)/5,\ v=(4i-3h)/5$, with $h=(\cos\phi)j+(\sin\phi)k$. The first preparation chooses uniformly from $\phi=0,\pi/2,\pi,3\pi/2$. The second rotates all four choices through $\theta$ with $(\cos\theta,\sin\theta)=(3/5,4/5)$. All eight directions are distinct and rational. Terminal transport, proper time and any zero clock coupled only to proper time agree. From one selected classical direction prepare $n$ fresh memories, each in $|\phi\rangle=(|0\rangle+e^{i\phi}|1\rangle)/\sqrt2$. Give the two preparations equal prior probabilities.

`ARGUED` A computational-basis matrix element of the $n$-memory state carries the factor $e^{i(k-\ell)\phi}$, where $k,\ell$ are the excitation counts of its basis vectors. The four directions leave only terms with $4\mid k-\ell$. With $n\le3$ this requires $k=\ell$, so the two density matrices agree. With $n=4$ their difference contains only $|0000\rangle\langle1111|$ and its adjoint, with single coefficient of modulus $|1-e^{4i\theta}|/16$. The Hermitian two-state block has opposite eigenvalues. Its optimal equal-prior binary measurement gives success
$$
\frac12+\frac{|1-e^{4i\theta}|}{32}=\frac{14}{25}.
$$
If each new memory instead uses an independent fresh direction draw, both models produce $(I/2)^{\otimes n}$ and the best success is one half for every $n$. The four-memory difference comes from retaining the same route choice across the four preparations.

<a id="mirror-pole-circle-memory-error-exponent"></a>

**How does the error change when the [four records of one waypoint direction](#mirror-pole-circle-four-coherent-memory-copies) are extended to any number $n$?** `MODEL` Compare the same two four-direction preparations at relative angle $\theta$. Share one direction draw across all records and permit a joint measurement. Group excitation counts $k$ by their residue modulo four and write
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

## Equatorial crossing times and pointers on pole routes

<a id="mirror-pole-midpoint-clock-speed-threshold"></a>

**With a speed cap, how large a detour can still [match both clocks at the equator and the antipode](#mirror-poles-equal-clock-midpoint-transport)?** `MODEL` Let the broken route have length $L=\pi+\beta$ with $0<\beta<\pi$ and constant speed $3/5$. The direct semicircle has length $\pi$ and permits forward travel and waits with maximum speed $V<1$. On the broken route, coordinate duration minus proper time equals $L/3$. With $q(v)=v/(1+\sqrt{1-v^2})$, the direct-route deficit is $\int q(v)\,d\ell$, bounded above by $\pi q(V)$.

`ARGUED` The necessary condition $q(V)\ge L/(3\pi)$ also suffices for the clocks to first reach $w$ and the antipode together and to show equal proper time at both events. Put $x=L/\pi$ and $q=x/3$. Move the direct clock at constant speed $v_q=2q/(1+q^2)$ whenever it is travelling. The broken route takes coordinate time $5L/3$. Divide the following waiting time equally between the quarter and three-quarter marks on the direct route:
$$
W=\frac{5L}{3}-\frac{\pi}{v_q}=\frac{3\pi}{2}(x-x^{-1}) .
$$
Symmetry gives the same first-arrival time for each half and a clock deficit of $L/6$ on each half. Proper times therefore match at both events. The minimum cap is exactly $v_q$. A cap of $4/5$ admits precisely $\beta\le\pi/2$, including equality. Admitting every $0<\beta<\pi$ requires $V\ge12/13$. These bounds use the prescribed broken-route speed and the permission for the direct clock to wait.

<a id="mirror-pole-midpoint-pointer-reconstructs-waypoints"></a>

**How much of the route can a single intermediate reading recover in the [experiment with equal clocks at the equator and antipode](#mirror-poles-equal-clock-midpoint-transport)?** `MODEL` On the unit three-sphere let $\alpha=\beta/2\in(0,\pi/2)$ and take orthonormal $w,h\in p^\perp$. The two equatorial waypoints are $u=\cos\alpha\,w+\sin\alpha\,h$ and $v=\cos\alpha\,w-\sin\alpha\,h$. The broken route runs from $p$ through $u$ to the midpoint $w$ of its equatorial segment, then goes through $v$ to $-p$. Write $B$ for spatial parallel transport on $p\to u\to w$ and $D$ for transport on the direct arc $p\to w$. Use the known direct reference to express the midpoint output in the starting frame, measuring $R=D^{-1}B$.

`ARGUED` An initial vector pointing along $u$ reaches $-p$ after the first quadrant and stays at $-p$ on the equator, so $Bu=-p=Dw$. The map $R$ fixes the normal to $w,h$ and preserves orientation. It therefore rotates exactly by $-\alpha$ in the ordered plane $(w,h)$. Prepare a single directed pointer along $w$. Its calibrated reading is precisely the second waypoint:
$$
y=Rw=\cos\alpha\,w-\sin\alpha\,h=v,\qquad
u=2(w\cdot y)w-y,\qquad \beta=2\arccos(w\cdot y).
$$
The arc angle $\beta$ may be unknown. This three-component midpoint observation determines the full ordered pair of waypoints. Waiting until the antipode to compare frames loses the intervening equatorial direction. The derivation uses a readable classical pointer and a calibrated oriented bisector $w$.

<a id="mirror-pole-midpoint-pointer-angular-resolution"></a>

**How does finite precision of the [midpoint pointer](#mirror-pole-midpoint-pointer-reconstructs-waypoints) affect the recovered waypoints?** `MODEL` Calibrate $w$ and first fix $\alpha=\beta/2\in(0,\pi/2)$. Prepare a unit pointer along $w$. Allow ambient Euclidean error at most $\epsilon$ in its calibrated reading $y$, so the reported three components may lie off the unit sphere. Estimate the second waypoint by the reported vector and the first by $2(w\cdot y)w-y$. The latter is an orthogonal linear map, so each waypoint estimate has error at most $\epsilon$.

`ARGUED` For the unit transverse direction $h$, routes separated by azimuth $\delta\in[0,\pi]$ have pointer chord distance $2\sin\alpha\sin(\delta/2)$. Two closed error balls of radius $\epsilon$ intersect exactly when this distance is at most $2\epsilon$. The greatest angular separation compatible with a common report is therefore $2\arcsin(\min\{1,\epsilon/\sin\alpha\})$. As the detour angle shrinks, the waypoint estimates keep their absolute precision while the unit transverse direction becomes harder to resolve.

One can also optimize the preparation before the direction is known. For opposite orders $h,-h$, any initial unit pointer $r$ yields midpoint outputs separated by $2\sin\alpha\sqrt{(r\cdot w)^2+(r\cdot h)^2}$. In the transverse plane one may choose $h$ perpendicular to the transverse projection of $r$, giving worst-case separation $2\sin\alpha|r\cdot w|$. Only $r=\pm w$ achieves the guarantee $2\sin\alpha$.

<a id="mirror-pole-midpoint-spin-two-passes"></a>

**If a spin replaces the [oriented midpoint pointer](#mirror-pole-midpoint-pointer-reconstructs-waypoints), how well can one measurement identify opposite waypoint orders?** `MODEL` The two equally likely preparations choose $h$ and $-h$, with the labelled direction $h$ defining the possible answers. This label is available to the measurement. Preparation only needs $w$. The two midpoint transports calibrated against the direct reference are inverses, rotating by $\mp\alpha$ in the plane $(w,h)$, where $\alpha=\beta/2$.

`ARGUED` Prepare a pure spin with Bloch vector $w$. The two output Bloch vectors are separated by $2\alpha$, so the pure-state overlap has modulus $\cos\alpha$ and optimal equal-prior success is $(1+\sin\alpha)/2$. The relative unitary has eigenvalues $e^{\pm i\alpha}$. For any input and retained quantum reference, purify the input. The overlap of the outputs is a convex combination of the two eigenvalues and has modulus at least $\cos\alpha$. This bounds single-use performance even with an ancilla.

For $\beta=\pi/2$ one has $\alpha=\pi/4$, giving single-use success $(2+\sqrt2)/4$. Keep the selected itinerary fixed over two calls. Coherently return the calibrated spin to its input frame and apply the same midpoint transport a second time. The successive rotations now turn by $\mp2\alpha$. The output Bloch vectors are the antipodal $h$ and $-h$, which a single final measurement distinguishes perfectly. The two calls share the route label and a reusable frame calibration.

<a id="mirror-pole-tilted-spin-four-way-record"></a>

**How does a [four-direction memory](#mirror-pole-circle-four-coherent-memory-copies) perform when spatial transport itself prepares the spin records?** `MODEL` Take $w=i$ and $h=(\cos\phi)j+(\sin\phi)k$. Compare four equally spaced, equiprobable azimuths with a second square rotated by $\theta$, where $(\cos\theta,\sin\theta)=(3/5,4/5)$. Each route preparation draws $\phi$ once. Prepare each spin with Bloch vector $w$, apply the same midpoint transport and calibrate against the direct frame. For $\alpha=\beta/2$, each output Bloch vector is $\cos\alpha\,w-\sin\alpha\,h$. In the $w$ eigenbasis the state can be written as $\cos(\alpha/2)|0\rangle-e^{i\phi}\sin(\alpha/2)|1\rangle$.

`ARGUED` The four azimuths leave only matrix elements whose excitation counts differ by a multiple of four. Up to three spins give the same averaged state. With four spins only $|0000\rangle\langle1111|$ and its adjoint differ. Each coefficient difference has modulus $(\sin\alpha)^4|1-e^{4i\theta}|/16$. The optimal joint measurement of these four spins has equal-prior success
$$
P_4=\tfrac12+\frac{(\sin\alpha)^4|1-e^{4i\theta}|}{32}
=\tfrac12+\tfrac3{50}\sin^4\alpha .
$$
For instance $\beta=\pi/2$ gives $103/200$. Changing the detour angle changes the transverse radius of the spin's Bloch circle and thus the contrast in this fourth-order reading. The rate applies to the specified $w$ inputs and shared direction draw.

<a id="mirror-pole-midpoint-whichway-visibility"></a>

**If an observer marks the spin at the [shared equatorial clock event](#mirror-poles-equal-clock-midpoint-transport) and both arms continue coherently to the antipode, what appears at the terminal port?** `MODEL` Calibrate the midpoint frame against the direct route. The direct and broken midpoint spin transports are $I,R$, with relative rotation $-\alpha$ in the Bloch plane $(w,h)$. The two routes originally have equal signed total transport. Prepare a pure spin along $w$ and apply the same marker to both arms at the midpoint, with $M|\pm w\rangle=|\pm w\rangle|m_\pm\rangle$. The normalized records have calibrated real overlap $\kappa\in[0,1]$. Balance the path weights, compensate other phases and align the final modes.

`ARGUED` After undoing the common total transport, the two joint states are obtained by applying $M$ and $(R^\dagger\otimes I)MR$ to $|+w\rangle$. Write $p=(1-\cos\alpha)/2$. The direct arm leaves record $m_+$. The reduced broken-arm marker is a mixture of $m_+,m_-$ with weights $1-p,p$. Their marker-only trace distance is $D_{\rm mem}=p\sqrt{1-\kappa^2}$. The joint branch overlap is $V=1-p(1-\kappa)$: on projecting onto the original spin and $m_+$, the two broken-arm projections contribute $1-p$ and $p\kappa$. The calibrated dark-port probability is $P_{\rm dark}=(1-V)/2$, giving
$$
\left(1-\frac{2P_{\rm dark}}{p}\right)^2+\left(\frac{D_{\rm mem}}{p}\right)^2=1 .
$$
At $\alpha=\pi/4$ with orthogonal records, $P_{\rm dark}=(1-1/\sqrt2)/4$. Marking the spin changes the terminal reading even though the clock times and the unmarked terminal transports were separately matched.

## First equator crossings of discrete gate paths

<a id="mirror-hexagram-first-equator-26"></a>

**With both poles fixed, can a first equator crossing identify the [64-gate paths](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-coherent-path-sum)?** `MODEL` Travel from $+1$ to $-1$ on the unit $S^3$. Join successive gate labels by their shorter great-circle arc, keeping a repeated label stationary. For comparison take a probability law on continuous paths between the same poles that is invariant under all spatial rotations fixing them. In both experiments record the unit direction $n=(n_1,n_2,n_3)$ at the first hit of $q_0=0$.

`ARGUED` From any Hurwitz point $q$ a gate can reach every Hurwitz point except $-q$. Conjugation by $q$ preserves the trigram set, and the [one-step counts from the identity](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-uniform-two-step-source) vanish only at $-1$. Thus each moving step has a unique short arc. A first hit at a gate endpoint lies on one of the six directed coordinate axes. A step crossing from one half-coordinate point to another has opposite first coordinates, so its equator direction is the normalized sum of the two spatial sign triples. A crossing edge incident to a pole gives a body diagonal. The possible first hits comprise six axis directions, twelve face diagonals and eight body diagonals. Conversely, choose spatial sign triples agreeing on the desired nonzero coordinates and opposing on the remaining ones. A path through the corresponding northern and southern half-coordinate points to the south pole realizes the specified first hit.

Every continuous bridge meets the equator. Rotating a path rotates its first hit, so the comparison gives uniform direction on $S^2$. Read
$$
C(n)=n_1^2n_2^2(n_1^2-n_2^2)^2.
$$
It vanishes at each of the twenty-six gate directions. On the uniform equator the two moments with exponents six and two are each $15/945$, while the moment with exponents four and four is $9/945$. Hence $\mathbb E C=4/315$. The distinction is measured between identical endpoints at first passage. It uses the short-arc interpolation and rotational invariance of the continuous comparison.

<a id="mirror-hexagram-first-equator-least-degree"></a>

**Does the [first equator crossing](#mirror-hexagram-first-equator-26) really need an eighth-degree measurement?** `MODEL` Seek a polynomial that vanishes on all twenty-six attainable directions and has nonzero mean on the uniform equator. To test the lower degrees, allow arbitrary probabilities on the gate directions.

`ARGUED` Give each axis direction weight $1/21$, each face diagonal $4/105$ and each body diagonal $9/280$. The three sets have six, twelve and eight directions respectively, and the weights sum to one. The result is invariant under coordinate sign changes and permutations. For distinct coordinates $x,y,z$, direct summation gives
$$
\mathbb E x^2=\tfrac13,\quad \mathbb E x^4=\tfrac15,\quad
\mathbb E x^2 y^2=\tfrac1{15},\quad
\mathbb E x^6=\tfrac17,\quad \mathbb E x^4 y^2=\tfrac1{35},\quad
\mathbb E x^2 y^2 z^2=\tfrac1{105}.
$$
Every entry agrees with the uniform equator. A monomial containing any odd coordinate exponent averages to zero on both sides. A polynomial through degree seven vanishing on every gate direction must therefore have zero uniform equator mean. The preceding observable $C$ attains $4/315$ at degree eight, which proves minimality. The assigned weights establish the lower bound. Predictions for uniformly sampled gate addresses require the actual path probabilities of hitting each direction.

<a id="mirror-hexagram-antipodal-bridge-first-hit-counts"></a>

**How does the actual first-hit distribution for uniform addresses compare with the [weights matching seven degrees of moments](#mirror-hexagram-first-equator-least-degree)?** `MODEL` Start at $+1$, draw each gate address independently and uniformly, and condition on arrival at $-1$ at the prescribed depth. Use short great-circle arcs to read the first equator hit.

`ARGUED` Write $N_1$ for the [one-step address counts](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-uniform-two-step-source). A transition from $q$ to $b$ has multiplicity $N_1(bq^{-1})$. Keep a count for each current point and first-hit class. On first crossing into the southern hemisphere, count the nonzero coordinates of $q_0 b_{\rm sp}-b_0 q_{\rm sp}$ to assign the axis, face or body class. A first hit at an equatorial gate endpoint takes the axis class. Carry each assigned class through later transitions. Multiplying by the transition counts and summing gives the following gate-word counts at the south pole.

| Bridge depth | Axis words | Face-diagonal words | Body-diagonal words |
| --- | ---: | ---: | ---: |
| Two steps | 96 | 0 | 48 |
| Three steps | 6744 | 864 | 2952 |

The two-step bridge has axis and body probabilities $2/3$ and $1/3$. Thus $\mathbb E n_1^4=7/27$, compared with $1/5$ on the uniform equator. Sign and permutation symmetries already match every moment through degree three. Degree four distinguishes this actual distribution. The three-step bridge has $1124,72,369$ words per individual axis, face and body direction respectively. The specified seventh-degree rule requires counts per direction in the ratio $40:32:27$. A deterministic history filter can retain at most two whole multiples, accepting $1680$ of the $10560$ bridges, a fraction $7/44$. With auxiliary randomized acceptance one can use all $72$ words per face direction, with accepted masses equivalent to $90,72,243/4$ words per axis, face and body direction. The conditional acceptance then reaches $63/352$.

<a id="mirror-hexagram-antipodal-two-right-count"></a>

**How many [three-step antipodal bridges](#mirror-hexagram-antipodal-bridge-first-hit-counts) actually make two right turns?** `MODEL` Travel from $p=1$ to $-p$ using independent uniform choices among the 64 gate addresses and short great-circle arcs between labels. A right turn requires defined, orthogonal incoming and outgoing unit tangents. Call the intermediate points $u,v$ in order.

`ARGUED` The [tangent conditions between the poles](#mirror-antipodes-great-arc-right-join-classification) put both joins on the equator. The available equatorial gate labels are $\{\pm i,\pm j,\pm k\}$. Once $u$ is chosen, four points on the other two axes are available for $v$, giving $24$ ordered waypoint pairs. All three legs are quarter circles. Four addresses for each leg give $4^3=64$ words per pair. Exactly $1536$ of the $10560$ three-step antipodal words make both right turns, a conditional probability of $8/55$.

These paths first hit the equator at $u$, travel $\pi/2$ along it and leave at $v$. The middle of the equatorial leg, $w=(u+v)/\sqrt2$, is uniform on the twelve oriented face diagonals. Each direction admits both waypoint orders. An ordinary endpoint pointer sees the [transport](#mirror-antipodes-right-joins-bisector-spin) $H_w=I-2ww^\mathsf T$ and thus retains only six unoriented bisector lines.

## Calibration, direction and phase in reunion experiments

<a id="mirror-three-station-common-drift-resolution"></a>

**How can two or three dwell clocks remove instrument drift at three finite delays?** `MODEL` Sample every labeled channel $i$ synchronously at $s_j=u+jh$ for $j=-1,0,1$ and $u>h>0$. The raw record is $y_{ij}=M(N_i s_j)+d(s_j)+a_i+b_i s_j+e_{ij}$. The additive drift $d$ is common to all channels. Each channel has its own unknown offset and linear trend $a_i,b_i$, with raw errors $|e_{ij}|\le\epsilon$. Use the common gain calibration of the [three-station spectral means](#mirror-three-station-first-prime-inverse). Let $K_i=y_{i,-1}-2y_{i,0}+y_{i,1}$. Then $K_i-K_l$ cancels both the common drift and the channel-specific affine terms, with error at most $8\epsilon$. A smooth common drift can take arbitrary values at the three exposures by quadratic interpolation. If channel $i$ also has a remainder with second derivative bounded in magnitude by $L_i$, adding $(L_i+L_l)h^2$ to the difference error gives a sufficient bound.

`ARGUED` For two specified rate assignments let $F_{ij}$ be the difference of their theoretical net readings, $k_i=F_{i,-1}-2F_{i,0}+F_{i,1}$ and $W=\max_i k_i-\min_i k_i$. After allowing the common drift and channel-specific affine terms, the minimum distance between the two noiseless assignments in the raw maximum norm is exactly $W/8$. A difference of two rows followed by the three-point difference has absolute coefficient sum eight, giving the lower bound. Set $m=(\min k_i+\max k_i)/2$ and choose a common drift with second difference $m$. The remaining row $i$ has second difference $k_i-m$. Subtracting an affine function can leave precisely $(1,-1,1)(k_i-m)/4$, attaining the bound. Thus with separately bounded arbitrary raw errors, guaranteed discrimination holds exactly when $W>16\epsilon$. At equality the midpoint of two nearest noiseless records fits both assignments. One channel allows the drift to absorb any three sampled values. With just two delay settings, each channel’s affine adjustment absorbs any difference. This model therefore requires at least two channels and three synchronous settings for discrimination to be possible.

<a id="mirror-three-station-prime-drift-margin"></a>

**Can three finite delays reliably label a fast and a slow clock channel?** `CERT` Restrict the decision to the two candidate rates $1,2$. Set $u=\log2/2$, $h=1/8$ and use [three synchronous exposures](#mirror-three-station-common-drift-resolution) with the full width-one Poisson zero law. Write $Q_r=M(r(u-h))-2M(ru)+M(r(u+h))$ and $D=Q_2-Q_1$. The fast channel crosses $\log 2$ within its scan, with the next corner at $\log3$ outside. The slow channel stays below the first prime. The finite difference also contains the smooth contribution. It tests these two rate templates.

For the [first 10142 tabulated positive ordinates](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/), enclose each height within $3\cdot10^{-9}$ of its entry. Accumulate $Z_n=\sum w_\gamma$ and $P_n=\sum w_\gamma f(\gamma)$ with outward rounding, where $w_\gamma=2/(1+\gamma^2)$ and
$$
 f(\gamma)=-4\cos(2u\gamma)\sin^2(h\gamma)+4\cos(u\gamma)\sin^2(h\gamma/2).
$$
This gives $0.04586940495<Z_n<0.04586940499$ and $0.05441077<P_n<0.05441079$. Since $|f|\le8$, the omitted numerator has absolute value at most $8(0.04614-\inf Z_n)$. Dividing the full numerator interval by $Z\in[\inf Z_n,0.04614]$ gives $1.13233<D<1.23341$. The same prefix normalized on its own gives $1.18620<P_n/Z_n<1.18622$. [Complete spectral mass bound](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-paired-heights-at-log-four)

If the two labeled rates are $(2,1)$ or $(1,2)$, the sign of $K_1-K_2$ identifies their order. Discrimination is guaranteed when every raw error satisfies $\epsilon<D/8$. This is the exact threshold under arbitrary common drift and separate affine channel drifts. With exactly one fast clock among three, choose the channel with largest $K_i$. The same $\epsilon<D/8$ guarantees the correct choice, and any two candidate positions admit a common record at the boundary. If the decision must also distinguish three slow clocks from a fast clock at a specified station, the exact threshold becomes $D/16$. Thus raw errors below $0.14154$ and $0.07077$, respectively, suffice for the full spectrum. These bounds apply to the two specified rates with synchronous readings and calibrated channel gains.

<a id="mirror-three-station-drift-channel-bounds"></a>

**How can a candidate rate assignment be tested when exposure errors and drift curvature vary by channel?** `ARGUED` Use the [synchronous differences](#mirror-three-station-common-drift-resolution). Each raw error ranges separately over $[-\epsilon_{ij},\epsilon_{ij}]$. Each channel has a smooth drift with $|d_i''|\le L_i$ and unrestricted offset and slope, together with an arbitrary common drift. For a candidate rate assignment $A$, compute its theoretical second differences $Q_i^A$. The full allowance for independent perturbations on channel $i$ is
$$
 t_i=\epsilon_{i,-1}+2\epsilon_{i,0}+\epsilon_{i,1}+L_i h^2 .
$$
The observed $K_i$ are compatible with $A$ exactly when the closed intervals $[K_i-Q_i^A-t_i,\ K_i-Q_i^A+t_i]$ have a common point. That point is the common drift’s second difference. The second difference integrates $d_i''$ against a triangle of area $h^2$. Constant second derivatives realize the whole interval $[-L_i h^2,L_i h^2]$, and the separate exposure errors likewise span their allowance. An affine term fits whatever remains in each row with zero second difference. This gives a compatibility test for all three original readings.

Put $k_i=Q_i^A-Q_i^B$. Two assignments admit a common record exactly when the intervals $[k_i-2t_i,k_i+2t_i]$ intersect jointly. A finite family of closed intervals on the real line has a common point precisely when every pair intersects. Guaranteed discrimination therefore requires and suffices that some pair $i,l$ satisfy $|k_i-k_l|>2(t_i+t_l)$. For example, use the [prime-two window](#mirror-three-station-prime-drift-margin) to test whether one specified channel has changed from slow to fast, keeping the other clocks as references. Take $t_i=0.30$ on that channel and $0.20,0.60$ on the two references. The first reference gives a threshold of $1.00$, below the certified $D>1.13233$. The other reference alone gives a threshold of $1.80$, above $D<1.23341$, and admits a shared record. The independent error calibration thus determines what an extra reference clock contributes.

<a id="mirror-two-orthogonal-clock-tidal-vector"></a>

**Which readings agree for a direct comparison and for two comparisons along perpendicular legs?** `MODEL` Extend the [radial station experiment](#mirror-reunion-redshift-acceleration-curvature) to a static metric with Euclidean spatial rulers, $ds^2=N(x,y)^2dt^2-dx^2-dy^2$, where $N$ is positive and twice continuously differentiable. Use units with light speed one. Each station records its stationary acceleration $\mathbf g=\nabla\log N$ in the same parallel spatial frame. From $p$ to $q$ measure the stationary clock-rate ratio $r_{pq}=N(q)/N(p)$. For light emitted at the starting station, the ratio of received to emitted frequency is $1/r_{pq}$. Multiply the final accelerometer reading by the stationary clock-rate ratio $r_{pq}$ and subtract the initial one, calling the difference $\mathbf T_{pq}$. For every piecewise smooth route $\Gamma$,

$$
\mathbf T_{pq}=r_{pq}\mathbf g(q)-\mathbf g(p)
=\frac{\nabla N(q)-\nabla N(p)}{N(p)}
=\frac{1}{N(p)}\int_{\Gamma}(\operatorname{Hess}N)\,d\mathbf x .
$$

`ARGUED` The two readings compose as $r_{pu}=r_{pq}r_{qu}$ and $\mathbf T_{pu}=\mathbf T_{pq}+r_{pq}\mathbf T_{qu}$. The weight converts the second comparison to the starting clock's scale. A direct route and two perpendicular legs give the same endpoint readings. In a square of side $h$ take $p=(0,0),\ q=(h,0),\ u=(h,h)$ and choose $N=1+\lambda xy$ positive throughout the square. The first acceleration difference is $(0,\lambda h)$ and the second is $(\lambda h,0)$, with $r_{pq}=1$. Their sum is exactly the direct reading $(\lambda h,\lambda h)$. Moving the station in the $x$ direction changes its $y$ component, revealing the mixed second derivative. With the convention $\operatorname{Hess}N/N$ for the tidal tensor, both diagonal entries vanish and the off-diagonal entry is $\lambda/N$. For freely falling particles initially at rest in the local stationary frame, an infinitesimal separation $\xi^x$ along $x$ gives the geodesic-deviation component $(D^2\xi/d\tau^2)^y=-(\lambda/N)\xi^x$. Any nonzero $\lambda$ gives agreement of endpoint comparisons in the presence of local tidal shear. The composition rule concerns calibrated stationary readings. The proper time accumulated by a traveling clock requires integrating along its worldline.

<a id="mirror-quarter-hop-finite-aperture"></a>

**What fraction of two orthogonal hops enters a finite window about the one-hop equator?** `MODEL` Fix a start $p$ on the unit quaternion sphere $S^3$. Choose a midpoint $v$ uniformly on the unit two-sphere in $p^\perp$, then choose the endpoint $w$ uniformly on the unit two-sphere in $v^\perp$. Each leg is a great-circle quadrant. The rule makes adjacent stations orthogonal. Requiring the tangents of the arcs to meet at a right angle additionally gives the book's [right-turn preparation](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-isotropic-continuations).

Put $t=p\cdot w$ and normalize the projection onto the starting equator as $n=(w-tp)/\sqrt{1-t^2}$. Since $p\perp v$, conditional on $v$ the value $t$ is the coordinate along a unit axis of a point uniform on a two-sphere. It is uniform on $[-1,1]$. At fixed $t$ the rotations fixing $p$ still act transitively on its equator, so $n$ is uniform there and independent of $t$. The exceptional values $t=\pm1$ have probability zero.

`ARGUED` A window $|t|\le\varepsilon$, with $0<\varepsilon\le1$, accepts exactly a fraction $\varepsilon$ of trials. Recording just the projected direction $n$ among accepted trials reproduces the one-hop endpoint distribution at every positive aperture. Recording the original longitudinal component as well gives a conditional mean square of $\varepsilon^2/3$, compared with zero after one hop. At a generic fixed endpoint $w$, the midpoint $v$ remains uniform on the unit circle in $p^\perp\cap w^\perp$. Rotations fixing $p,w$ preserve the preparation and act transitively on that circle. Its conditional measure also gives a geometric interpretation of the zero-width slice. These paths carry positive probabilities. A coherent quantum path sum requires amplitudes and phases for the individual paths.

<a id="mirror-three-clock-affine-spectral-sign"></a>

**Three equally spaced stationary clocks have rates in arithmetic progression. Do their readings from a probe tuned to zeta-zero ordinates also form an arithmetic progression?** `MODEL` Take positive rates $A-d,A,A+d$ with $0<d<A$. At each station use the local stationary clock to set the delay for a calibrated cosine mean $M$ over the same coordinate duration $s$. Compare $C(s)=M(s(A-d))+M(s(A+d))-2M(sA)$. The zero ordinates specify the detector preparation. The three means can be measured in separate trials. For each nonempty fixed finite table of paired zeros with positive weights, the cosine expansion gives $C(s)=-\mathbb E(\gamma^2)d^2s^2+O(s^4)$.

`ARGUED` By the [frozen critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis), every nontrivial zero has real part $1/2$. The width-one full paired spectrum has a [local explicit formula](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm). At positive delays, $ZM(t)=H(t)+\tfrac12\sinh(t)\log t$, where $H$ is analytic at zero and $Z$ is total spectral mass. The three-station contrast cancels the constant, linear and $s\log s$ terms, giving

$$
\lim_{s\downarrow0}\frac{2Z C(s)}{s}
=(A-d)\log(A-d)+(A+d)\log(A+d)-2A\log A>0 .
$$

The strict sign follows from strict convexity of $x\log x$. At sufficiently short positive delays each fixed finite table gives a negative reading, while the full spectrum gives a positive one. The first positive corner occurs at $s=(\log2)/(A+d)$. Only the fastest clock reaches the prime two there. Its right-minus-left derivative jump is $(A+d)\log2/(Z\sqrt2)$.

`CERT` A fixed delay also allows a numerical comparison. Take $A=1,\ d=1/2,\ s=2/25$. Each ordinate $\gamma$ contributes $2\cos(s\gamma)(\cos(s\gamma/2)-1)$. The first pair gives $-0.1326<C<-0.1325$. Use the [first 10142 positive ordinates and total mass bound](#mirror-reunion-four-strip-zero-sign-test), enclosing each ordinate within $3\cdot10^{-9}$ of its tabulated value. Sum with weights $2/(1+\gamma^2)$ and outward rounding. The prefix mass exceeds $0.04586940$. Since the total mass is below $0.04614$, the omitted mass is less than $0.00027060$. The omitted numerator has magnitude at most four times that mass. The full spectrum gives $0.1423<C<0.1906$. Absolute errors up to $0.03$ in each measured mean change the contrast by at most $0.12$, so its sign still distinguishes the first pair from the full spectrum.

<a id="mirror-four-ray-random-hop-test"></a>

**Can a return measurement against the starting ray distinguish four native rays from the full quaternion sphere?** `MODEL` Start at $p=1$. In the continuous preparation, draw each new station uniformly on the two-sphere perpendicular to the current one. In the discrete preparation, use the [four orthogonal rays accessible in §38.18](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-ou-ray-native-joint-subgroup), $1,i,j,k$, and move uniformly to one of the other three rays. Let $w_n$ be the endpoint after $n$ hops and $Q_n=|p\cdot w_n|^2$ its projection success probability. Given the current point, the projection of $p$ onto its orthogonal space has squared length $1-Q_n$. Isotropy divides this equally among three orthogonal coordinates in expectation. In the discrete walk, leaving the start gives zero return probability for that step, and from any other ray one of the three choices returns to the start. Both preparations therefore give

$$
\mathbb E(Q_{n+1}\mid Q_n)=\frac{1-Q_n}{3},\qquad
\mathbb E Q_n=\frac14+\frac34(-1/3)^n .
$$

`ARGUED` After two hops a single preparation returns with probability $1/3$ in both models. Prepare two product copies of the same sampled endpoint and project each onto $p$. Both succeed with probability $\mathbb E Q_2^2$. On the continuous sphere $p\cdot w_2$ is uniform on $[-1,1]$, giving fourth moment $1/5$. On the discrete rays $Q_2$ is zero or one and its second moment is $1/3$. Sharing one endpoint gives a gap of $2/15$ in the double-success probability. Redrawing the endpoint independently gives $1/9$ in both cases. The instruments can stay fixed throughout this comparison. The joint preparation determines what they can distinguish.

<a id="mirror-right-turn-midpoint-vector"></a>

**Can one direction marker reveal which midpoint a path visited?** `MODEL` On the round unit quaternion sphere use signed endpoints $p=1$ and $u=i$. The direct arc is a great-circle quadrant. A route through $m$ consisting of two quadrants has $m\perp p,u$. Its midpoints range over the circle $m=j\cos\theta+k\sin\theta$, and the legs meet orthogonally. Parallel transport the same initial unit tangent vector $u$ along each route using the round Levi-Civita connection.

`ARGUED` The direct arc is $p\cos t+u\sin t$. Its unit tangent starts at $u$ and ends at $-p$. The first leg through $m$ lies in $\operatorname{span}(p,m)$, so the constant vector $u$ is perpendicular to its plane and reaches $m$ unchanged. The second leg is $m\cos t+u\sin t$. Its initial tangent $u$ ends at $-m$. Calling the final transported vector $V$, the direct arc gives $|\langle V,p\rangle|^2=1$ and every path through a midpoint gives zero. The vector gap is always $\sqrt2$. Recording the full oriented vector recovers the midpoint as $m=-V$. An instrument that records only the unoriented line recovers the midpoint ray. The endpoint position agrees across the entire family. The directional comparison requires carrying a reference along the route.

<a id="mirror-coherent-midpoint-fourier-modes"></a>

**Which phases can be read when paths through different midpoints recombine coherently?** `MODEL` Fix the [endpoints and transported marker of the right-turn paths](#mirror-right-turn-midpoint-vector). Give the midpoint circle the normalized measure $d\theta/(2\pi)$. Add a coherently controlled midpoint label. Its joint wave function with the direction marker is $\Psi_d(\theta)=-e^{\mathrm i d\theta}(j\cos\theta+k\sin\theta)$, where $d$ is a prescribed integer. Here $\mathrm i$ is the complex phase unit and $j,k$ are orthogonal unit vectors in the marker space. The joint state has norm one. Fix a common oriented $j,k$ frame and use integer $\ell$. Reading the label in the orthonormal modes $e^{\mathrm i\ell\theta}$ gives the unnormalized marker amplitude

$$
V_\ell=\int_0^{2\pi}e^{-\mathrm i\ell\theta}\Psi_d(\theta)\frac{d\theta}{2\pi}.
$$

`ARGUED` Expanding each sine and cosine into two exponentials gives $V_{d+1}=-(j-\mathrm i k)/2$ and $V_{d-1}=-(j+\mathrm i k)/2$, with all other amplitudes zero. The unconditional probability is $\|V_\ell\|^2$, giving one half for each mode. Reading the marker alone gives a reduced state with equal weight on $j$ and $k$, independent of $d$. The joint readout therefore detects a winding number hidden from the marker. If the midpoints are restricted to the four calibrated signed directions at $\theta=0,\pi/2,\pi,3\pi/2$, replacing the normalized integral by the four-sample mean $\tfrac14\sum$ gives a discrete Fourier readout retaining just the residue classes $d\pm1$ modulo four, each with probability one half. Adding four to $d$ preserves every amplitude in the four-point preparation and moves each mode of the continuous preparation by four. Four-point mode probabilities alone also coincide for $d$ and $d+2$. Each broken path has spatial length $\pi$. A comparison of proper times further requires a spacetime metric and specified motion. This path sum depends on the specified measure, phase and readout.

<a id="mirror-midpoint-winding-one-shot"></a>

**How many trials does it take to read the winding of a coherent midpoint preparation?** `MODEL` In the [coherent midpoint circle](#mirror-coherent-midpoint-fourier-modes) measure both the label's Fourier mode $\ell$ and the marker in its two circular polarizations $h_\pm=(j\mp\mathrm i k)/\sqrt2$. The two marker states are orthogonal in the complex inner product. Let the prepared winding be an integer $d$.

`ARGUED` The only joint outcomes are $(d+1,h_+)$ and $(d-1,h_-)$, each with probability one half. Subtracting one from $\ell$ for the positive polarization and adding one for the negative polarization recovers $d$ in one trial. On four equally spaced midpoints, the same rule gives $d\bmod4$. The preparation and polarization measurement supply the phase reference.

After discarding the direction marker, the continuous label is an equal mixture of the two modes adjacent to $d$. If $d$ and $d+2$ are equally likely alternatives, the common mode $d+1$ occurs with probability one half and only the other half of trials identifies the candidate. The optimal single-trial success probability is $3/4$. Both reduced states are diagonal in the mode basis, so the bound applies to every measurement on the label alone. On four midpoints the two candidates have identical pairs of modes and the label reveals only the parity of the winding. The four-point joint readout still distinguishes these two candidates exactly.

<a id="mirror-midpoint-rh-parity-clock"></a>

**How can a binary measurement couple a zero clock to the coherent right-turn experiment?** `MODEL` Fix an integer winding $d$ in the [joint midpoint preparation](#mirror-coherent-midpoint-fourier-modes). In each trial draw one signed zero ordinate $\gamma$ and use it for all coherent midpoint components. Program a delay $T+a\cos\theta$ at angle $\theta$, with $T\ge a>0$. The common phase $e^{\mathrm i\gamma T}$ drops out of the probabilities. If the observed mode is $\ell$ and the circular polarization sign is $\sigma=\pm1$, put $n=\ell-d-\sigma$. Removing the known shift leaves the squared Fourier coefficients of the unit phase function $e^{\mathrm i a\gamma\cos\theta}$ as the conditional law of $n$. These are the weights $J_n(a\gamma)^2$ from the [circular autocorrelation](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-four-leg-hopf-observer), where $J_n$ is the Bessel function of the first kind.

`ARGUED` A half-turn translation multiplies mode $n$ by $(-1)^n$. Taking the inner product of the translated phase function with itself at the original angle gives an odd-mode probability that can be counted directly. Writing $M(t)=\mathbb E\cos(\gamma t)$ gives

$$
P_{\rm odd}(a)=\frac12\left(1-\frac1{2\pi}\int_0^{2\pi}M(2a\cos\theta)\,d\theta\right).
$$

Each fixed nonempty finite zero table gives $P_{\rm odd}(a)=a^2\mathbb E(\gamma^2)/2+O(a^4)$. For the width-one full spectrum using the book's classical RH input, let $Z$ be the total normalizing mass. The [expansion at zero](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm) gives $M(t)=1+|t|\log|t|/(2Z)+O(|t|)$. Averaging $|\cos\theta|$, whose mean is $2/\pi$, gives $P_{\rm odd}(a)=a\log(1/a)/(\pi Z)+O(a)$. At a single frequency, Parseval's identity for the angular derivative gives $\mathbb E(n^2\mid\gamma)=a^2\gamma^2/2$. With pair weights proportional to $2/(1+\gamma^2)$ the full spectrum has $\mathbb E(n^2)=\infty$ at every $a>0$, while the parity probability remains defined.

<a id="mirror-midpoint-aperture-winding-overlap"></a>

**How much winding information survives if the observer accepts a fixed fraction of midpoint paths?** `MODEL` On the [coherent midpoint circle](#mirror-coherent-midpoint-fourier-modes) compare integer windings $d$ and $d+k$, with $k\ne0$. Let a window transmit each path coherently with real amplitude $\sqrt{w(\theta)}$, $0\le w\le1$. Record that the path passed and leave its position unresolved. Both preparations pass with probability $\alpha=\int w(\theta)\,d\theta/(2\pi)>0$. Since the direction marker has unit norm at every midpoint, the transmitted joint states have overlap

$$
F_k=\frac{1}{2\pi\alpha}\int_0^{2\pi}w(\theta)e^{\mathrm i k\theta}\,d\theta,\qquad
0\le |F_k|\le\frac{\sin(\pi\alpha)}{\pi\alpha}.
$$

`ARGUED` Rotate the complex plane to the direction of $F_k$. The objective is then the integral of $\cos(k\theta-\beta)$ at fixed total weight. Moving weight from a lower cosine value to a higher one increases the integral. Set $w=1$ where $\cos(k\theta-\beta)\ge\cos(\pi\alpha)$ and zero elsewhere. For any nonzero integer $k$ the phase covers the circle uniformly, giving the stated sine factor. The constant window $w=\alpha$ gives zero overlap. Convex combinations of these two windows realize every intermediate magnitude. For equal prior probabilities the optimal success probability conditional on passage is $(1+\sqrt{1-|F_k|^2})/2$.

Four equally spaced midpoints give an extreme example. Set $k=2$ and transmit two of the four midpoints. Adjacent points have opposite values of $e^{2\mathrm i\theta}$, so the normalized overlap is zero and discrimination is perfect. Opposite points have the same phase factor, giving unit overlap and optimal success probability $1/2$. Both windows transmit half the paths. The choice of directions accounts for the difference.

<a id="mirror-rh-midpoint-mode-tail"></a>

**What fraction of a full-spectrum zero-clock preparation escapes a finite window of angular modes?** `MODEL` Fix $0<2a<\log2$ in the [midpoint phase readout](#mirror-midpoint-rh-parity-clock). Write $p_n=\mathbb E J_n(a\gamma)^2$ for the mode probabilities of the width-one full paired spectrum. By [circular autocorrelation](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-four-leg-hopf-observer), $p_n$ is the $n$th Fourier coefficient of $H(\phi)=\mathbb E_\theta M(a x\cos\theta)$, where $x=2|\sin(\phi/2)|$ and $\theta$ is uniform.

`ARGUED` Let $Z$ be total spectral mass. The [analytic decomposition of the explicit formula at zero](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm) gives the first logarithmic term $[a/(\pi Z)]x\log x$ in $H$. Its coefficient uses $\mathbb E|\cos\theta|=2/\pi$. After this term is subtracted the first derivative has bounded variation. Indeed, near zero one can expand the analytic part in $x$ and average $\sinh(a x|\cos\theta|)\log(a x|\cos\theta|)$. The next logarithmic term is $O(x^3\log x)$ and a linear term contributes only a finite corner at zero. At the other angles all delays are below the first prime and the profile is smooth. The remainder therefore has Fourier coefficients $O(n^{-2})$. For $n\ge1$ the coefficient of $x^\alpha$ near $\alpha=1$ is

$$
-\frac{\Gamma(\alpha+1)\sin(\pi\alpha/2)}{\pi}\,
\frac{\Gamma(n-\alpha/2)}{\Gamma(n+1+\alpha/2)} .
$$

This follows from the beta integral for the cosine coefficient. Differentiating in $\alpha$ and using the gamma-ratio asymptotic gives $(\log n+O(1))/(\pi n^2)$ for the coefficient of $x\log x$. Thus, at fixed $a$ as the integer window size $B$ grows,

$$
p_n=\frac{a}{\pi^2Z}\frac{\log|n|}{n^2}+O(n^{-2}),\qquad
\Pr(|n|>B)\sim\frac{2a}{\pi^2Z}\frac{\log B}{B}.
$$

Summing over the two sides also gives $\mathbb E[|n|\mathbf1_{|n|\le B}]\sim a(\log B)^2/(\pi^2 Z)$. The positive absolute moment $\mathbb E|n|^r$ is finite precisely for $0<r<1$. These are full-spectrum asymptotics in the stated amplitude range.

<a id="mirror-midpoint-parity-prime-abel"></a>

**What becomes of a prime-power signal after averaging over the midpoint circle, and what does a scan recover?** `MODEL` Set $R=2a$ and use the [odd-mode population probability](#mirror-midpoint-rh-parity-clock) to define $G(R)=1-2P_{\rm odd}(R/2)$. Since $M$ is even, changing the angular cosine variable to the delay $t$ gives

$$
G(R)=\frac{2}{\pi}\int_0^R\frac{M(t)}{\sqrt{R^2-t^2}}\,dt,\qquad
\int_0^s\frac{R\,G(R)}{\sqrt{s^2-R^2}}\,dR=\int_0^s M(t)\,dt .
$$

`ARGUED` After exchanging the integrals, the inner integral is $\int_t^s R\,dR/\sqrt{(s^2-R^2)(R^2-t^2)}=\pi/2$, by substituting $R^2=t^2+(s^2-t^2)y$. Absolute integrability follows from $|M|\le1$. An exact continuous scan therefore recovers $M(s)$ after one differentiation. If the uniform error in $G$ is at most $\delta$, the recovered **integrated reading** $\int_0^s M$ has error at most $s\delta$. This bound applies before differentiation.

At $b=\log(p^k)>0$ the [full-spectrum explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) gives a derivative jump $J=\log(p)/(Z\sqrt{p^k})$ in $M$. After subtracting a smooth background, its new right-hand term begins with $J(t-b)$. Put $R=b+h$ and substitute $t=b+hy$. Since $\int_0^1 y/\sqrt{1-y}\,dy=4/3$, the new term in $G$ is

$$
\frac{8J}{3\pi\sqrt{2b}}\,h_+^{3/2}+O(h_+^{5/2}),\qquad h_+=\max(h,0).
$$

The contribution of delays bounded away below $b$ is smooth at $b$, including the integrable origin logarithm. The first derivative of $G$ stays continuous at the prime-power location. Its centered second difference divided by $h^{3/2}$ converges to the displayed coefficient. The first prime occurs at instrumental amplitude $a=(\log2)/2$.

<a id="mirror-finite-aperture-right-turn-continuation"></a>

**Can one more turn distinguish paths that display the same projected direction inside the observer's window?** `MODEL` Use the [finite-aperture midpoint experiment](#mirror-quarter-hop-finite-aperture). The two-hop path goes from $p$ through $v$ to $w$ and passes when $|t|\le\varepsilon$, where $t=p\cdot w$ and $0<\varepsilon\le1$. The instrument displays the normalized projection of $w$ into $p^\perp$ while the traveler remains at $w$. Continue from the actual endpoint by a great-circle quadrant whose initial tangent is perpendicular to the incoming tangent. Draw its endpoint $z$ uniformly on the unit circle in $v^\perp\cap w^\perp$. The direct path has predecessor $p$, so the same continuation rule gives $p\cdot z=0$.

`ARGUED` On the two-hop path $p\perp v$. Its projection into the continuation plane has length $\sqrt{1-t^2}$. With $\phi$ uniform on the circle, the conditional law of $p\cdot z$ at fixed $t$ is therefore $\sqrt{1-t^2}\cos\phi$. In the accepted population $t$ is uniform on $[-\varepsilon,\varepsilon]$, giving

$$
\mathbb E\!\left[(p\cdot z)^2\,\middle|\,|t|\le\varepsilon\right]
=\frac12\left(1-\frac{\varepsilon^2}{3}\right).
$$

The fully open window gives $1/3$. As the aperture shrinks to zero the acceptance probability tends to zero and the conditional reading tends to $1/2$. Thus the same projected direction law at every aperture can coexist with a detectable memory of the route after one common continuation. The actual endpoint and incoming path specify the plane for that continuation.

<a id="mirror-rh-midpoint-fifty-two-trials"></a>

**How many independent trials suffice to distinguish the first zero pair from the full spectrum by mode parity?** `MODEL` Set $a=1/40$ in the [midpoint zero-clock measurement](#mirror-midpoint-rh-parity-clock). In each independently prepared trial read one mode parity. Assume calibrated measurements and the two promised preparations, the first zero pair and the width-one full paired spectrum. For an ordinate $\gamma$ the odd-mode probability is $[1-J_0(\gamma/20)]/2$.

`CERT` The first pair has odd-mode probability below $0.06052$. The full-spectrum probability exceeds $0.21792$. For verification use the first 32 pairs from the [tabulated ordinates and total mass bound](#mirror-reunion-four-strip-zero-sign-test). Enclose each positive ordinate within $3\cdot10^{-9}$ of its tabulated value. Put $y=\gamma/20$ and sum $J_0(y)=\sum_{k\ge0}(-1)^k(y/2)^{2k}/(k!)^2$ through $k=40$ using interval arithmetic. These ordinates have $0<y<7$, so the absolute remainder is bounded by the magnitude of the term at $k=41$. Weight each odd probability by $2/(1+\gamma^2)$, sum and divide by the upper total mass bound $0.04614$. The resulting lower endpoint exceeds $0.2179254$. The first 32 pairs have mass above $0.03470583$, so the omitted mass is below $0.01143417$. Each omitted odd probability lies in $[0,1]$, so its weighted contribution can be dropped for this lower bound.

`ARGUED` Run 52 trials. Classify the preparation as the full spectrum if at least seven outcomes are odd, and as the first pair otherwise. Under the first pair, the error probability is bounded by the upper tail $\Pr(X\ge7)<0.03639$ of $\operatorname{Bin}(52,0.06052)$. Under the full spectrum it is bounded by the lower tail $\Pr(X\le6)<0.04535$ of $\operatorname{Bin}(52,0.21792)$. Both bounds use finite binomial sums and their monotonicity in the success probability. They quantify sampling error under the specified independent preparation.

<a id="mirror-midpoint-prime-three-sample-noise"></a>

**Can three measurements at finite precision detect a prescribed prime-power response?** `MODEL` Use the [angular average](#mirror-midpoint-parity-prime-abel) $G=1-2P_{\rm odd}$ and measure at $b-h,b,b+h$, where $b=\log(p^k)$, $0<h<b$ and the window contains no other prime-power location. Compare two calibrated instrument models, one retaining the response of amplitude $J=\log(p)/(Z\sqrt{p^k})$ and one subtracting that known response. The local differential operator in the explicit formula is $\partial_t^2-1$, so a unit derivative jump contributes $\sinh(t-b)$ starting at $b$. Only the last of the three readings acquires the increment $JL_b(h)$, where

$$
L_b(h)=\frac2\pi\int_b^{b+h}\frac{\sinh(t-b)}{\sqrt{(b+h)^2-t^2}}\,dt
\ \ge\ \frac{8h^{3/2}}{3\pi\sqrt{2(b+h)}}.
$$

The lower bound uses $\sinh(t-b)\ge t-b$ and $b+h+t\le2(b+h)$. Each model can fit its own background $B$ with unknown offset and slope and an independently calibrated bound $|B''|\le K$. If each $G$ reading has absolute error at most $\epsilon$, uniform discrimination over this additive background and error model is possible exactly when

$$
J L_b(h)>2Kh^2+8\epsilon .
$$

`ARGUED` The second difference removes offset and slope. The background difference ranges over $[-Kh^2,Kh^2]$, all attained by quadratics. The errors contribute every value in $[-4\epsilon,4\epsilon]$. The sets of possible second differences are thus two such intervals displaced by the signal increment. If they overlap, take a common second difference. The two triples then differ by an affine function, which the backgrounds can absorb. Equality also permits a common record. For $p^k=2$ and $h=(\log3-\log2)/4$, the bound $Z<0.04614$ gives $JL_b(h)>0.230848$. With a calibrated $K\le10$ and absolute error at most $0.00316$ per $G$ reading, the three samples distinguish the models. For the raw odd-mode probabilities the corresponding sufficient error bound is $0.00158$ per reading.

<a id="mirror-four-midpoint-prime-corners"></a>

**How do prime corners appear when the midpoint circle is replaced by four directions?** `MODEL` In the [zero-clock parity measurement](#mirror-midpoint-rh-parity-clock), prepare four signed angles $\theta_j=\delta+j\pi/2$, $j=0,1,2,3$, in a uniform coherent superposition. Calibrate their delays $T+a\cos\theta_j$. Measure the four-point Fourier mode and circular polarization, then remove the known winding and polarization shifts. A residue modulo four determines the remaining mode's parity. Put $R=2a$, $c=\cos\delta,\ s=\sin\delta$ with $0\le\delta\le\pi/4$. A half-turn exchanges the two pairs of opposite labels, so

$$
G_{4,\delta}(R)=1-2P_{\rm odd}(R/2)=\tfrac12\bigl(M(cR)+M(sR)\bigr).
$$

`ARGUED` At orientation $\delta=0$ one has $M(R)=2G_{4,0}(R)-1$. At $\delta=\pi/4$ the reading is directly $M(R/\sqrt2)$. For the full centered width-one paired spectrum, the explicit formula gives the following corners. If $c>s>0$, the first corner is at $R=(\log2)/c$, with right-minus-left derivative jump $cJ_2/2$, where $J_2=\log2/(Z\sqrt2)$. The second location is the earlier of $(\log2)/s$ and $(\log3)/c$, with jumps added if they coincide. For instance, $c=4/5,\ s=3/5$ give the first two locations $5\log2/4$ and $5\log2/3$, both due to the prime two. The second jump is three quarters of the first. For equal rates the entire first jump is $cJ_2$. With the same zero input, the continuous circle gives a [three-halves power onset](#mirror-midpoint-parity-prime-abel) and the four directions retain a first-derivative jump. Changing the midpoint preparation tests the difference. A finite zero table gives an analytic four-point mean with zero derivative jump.

<a id="mirror-resonant-clock-one-calibrated-control"></a>

**Can 32 triangles still attain the target margin when the two continuations are charged in total?** `CERT` Keep the decision between $a=LR$ and $b=RL$. With calibrated detector offset and gain, one raw real report using $C=L^{16}R^{16}$ suffices. Exact quaternion products give $\operatorname{Re}(Ca)\in(-0.199953115,-0.199953114)$ and $\operatorname{Re}(Cb)\in(-0.181028980,-0.181028978)$. To obtain a fixed decision threshold, use the certified normalized crossed response on meshes $35,70$, $B\in(0.13284409178549,0.13284409178551)$. The raw gain is $\beta=B\log(35)/\sqrt{35}$. Multiplying by this gain interval places the raw reports in $(-0.015963148,-0.015963146)$ and $(-0.014452351,-0.014452348)$, respectively. For absolute raw error below $0.00075539$, the fixed threshold $-0.015207748$ separates the two inputs. [Mesh and normalization certificate](https://github.com/the-omega-institute/trureturing-books/blob/d6f073486c8b5579a60c1b9c2db3288576d645b9/books/omega-unification/en/appendix-h-actual-guarded-intrinsic-epoch.md#ou-actual-rh-resonance-crossed)

Thus 32 is also the minimum **total number of continuation triangles** for the $0.00075507$ margin under these calibrations. With any smaller total, every continuation lies within the [bound for at most 31 triangles](ch03-s04-radar-clock-inversion.md#orthogonal-phase-resonant-clock-shortest-positive-control). This cost counts continuation triangles per setting and assumes that a calibrated raw report is available at the stated precision. Input preparation, statistical repetitions and gain calibration are separate resources. With an arbitrary unknown common additive offset in the real report, a single reading fits either input by adjusting that offset. The earlier pair of opposite-order readings cancels it by subtraction and uses 64 continuation triangles in total.

If the same unknown constant is added to every report and only these continuation reports are available, 64 is also the minimum total cost for the target. Let $k_i$ denote control $i$’s $k$ coordinate. The two templates differ by $\pm2\beta d k_i$ with one consistent sign. After fitting a common offset, their maximum-norm distance is $\beta d(\max k_i-\min k_i)$, half the range of the template difference. The two error vectors can share that distance, giving raw margin $\beta d(\max k_i-\min k_i)/2$. For adaptively chosen controls, return the midpoint of the two unshifted predictions at each query. Once the sequence is known, opposite constant offsets can center the extreme errors and realize that transcript under both candidates whenever their error boxes overlap.

With total length at most 63, two distinct controls attaining the extreme $k_i$ values have combined length at most 63. Extend the preceding exact integer search through length 34. If one word has length at least 35, the other has length at most 28 and the range is bounded by $1+0.94917$. If both lengths are at most 34, comparing all pairs of lengths with sum at most 63 gives a maximum attainable range in $(1.95671784,1.95671785)$. Lengths $31,32$ with opposite $k$ signs attain it. Multiplication by $\beta d/2$ and $\beta<0.0799$ give a margin below $0.00075491$ in both cases. The pair of reflected orderings with total length 64 attains the target. This lower bound allows empty controls, shorter references and unequal route lengths, so it applies also to pairs with matching leg clocks.

<a id="mirror-four-angle-clock-inverse"></a>

**Can a continuous scan at one fixed four-direction orientation untangle the two delays?** `MODEL` In the [four-midpoint preparation](#mirror-four-midpoint-prime-corners) take $0<s<c$, set $q=s/c$ and rescale the axis to $D(t)=G_{4,\delta}(t/c)=[M(t)+M(qt)]/2$. For $M$ continuous at zero with $M(0)=1$, repeated substitution gives

$$
M(t)-1=2\sum_{j=0}^{m-1}(-1)^j[D(q^jt)-1]+(-1)^m[M(q^mt)-1].
$$

`ARGUED` The remainder vanishes as $m\to\infty$, proving uniqueness from exact data. If $D$ has absolute error at most $\epsilon$ and a calibrated bound $|M(u)-1|\le\omega(u)$ is available, truncation at $m$ gives error at most $2m\epsilon+\omega(q^mt)$.

General positive spectra exhibit a concrete instability. Take $q=1/3$. In one preparation use the frequencies $3^j$ with even indices among $j=0,\ldots,2m-1$, and in the other use the odd indices. Give the $m$ frequencies equal weights in each preparation and sample either sign equally. The difference of means is $\Delta M(t)=m^{-1}\sum_j(-1)^j\cos(3^jt)$. At $t=\pi/4$ the cosines alternate between $\sqrt2/2$ and $-\sqrt2/2$, giving $\Delta M(\pi/4)=\sqrt2$. In the mixed reading the interior frequencies cancel, leaving $\Delta D(t)=[\cos(t/3)-\cos(3^{2m-1}t)]/(2m)$, bounded by $1/m$ on the entire axis. Thus over unrestricted finite even spectra, positivity alone supplies no frequency-independent stability modulus for this inverse. For the book's specified RH spectrum its origin expansion supplies additional information about $\omega$.

<a id="mirror-midpoint-rotated-grid-mode-error"></a>

**How closely does a finite grid with a fresh random orientation reproduce the continuous midpoint circle?** `MODEL` For the [midpoint zero clock](#mirror-midpoint-rh-parity-clock), use $N\ge3$ angles $\delta+2\pi j/N$, $0\le j<N$, in each trial. Draw the offset $\delta$ uniformly on $[0,2\pi/N)$ and independently of the trial frequency $\gamma$. Prepare and measure coherently on the selected grid with the discrete Fourier readout. Use the polarization reading to remove the shifts from winding and the direction marker. Let $b_k(\gamma)$ be the Fourier coefficients of the continuous phase $e^{\mathrm i a\gamma\cos\theta}$.

`ARGUED` At fixed $\gamma,\delta$ the probability of residue $r$ is $\big|\sum_j b_{r+jN}(\gamma)e^{\mathrm i(r+jN)\delta}\big|^2$, summed over integer $j$. This follows from orthogonality of exponentials on the finite grid. At fixed $\gamma$ the series converges absolutely. Averaging over $\delta$ removes every cross term between distinct $j$. Averaging the resulting nonnegative terms over frequency gives

$$
Q_r=\sum_{j\in\mathbb Z}p_{r+jN},\qquad p_k=\mathbb E|b_k(\gamma)|^2.
$$

For $N=2B+1$ report each residue as its representative in $[-B,B]$. Inside the window the reported mass at each point is at least $p_r$, and outside the window it is zero. Its total variation distance from the full mode law is therefore exactly $\sum_{|k|>B}p_k$. By the [full paired-spectrum window tail](#mirror-rh-midpoint-mode-tail), at fixed $0<2a<\log2$ this is asymptotic to $2a\log B/(\pi^2 ZB)$. This distance compares the distributions of the two measurements. Keeping the same grid orientation across trials retains coherent cross terms.

<a id="mirror-native-fixed-endpoint-midpoint-circle"></a>

**Which orientations of the midpoint window can the 64 addresses of §38.18 reach while keeping both endpoints fixed?** `MODEL` Take signed endpoints $1,i$ and the [midpoint circle](#mirror-right-turn-midpoint-vector) $m=j\cos\theta+k\sin\theta$. Compare [native bilateral rotor](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-ou-ray-native-joint-subgroup) addresses in a fixed external frame. Each step is $x\mapsto u_s x\bar u_t$, where $u_s=(1+s_1i+s_2j+s_3k)/2$ with each sign equal to $\pm1$. A word therefore acts as $x\mapsto Lx\bar R$ with both factors in the group of 24 Hurwitz units.

`ARGUED` Fixing $1$ requires $L=R$. Fixing $i$ further requires $Ri=iR$. The only units in $\operatorname{span}(1,i)$ are $\pm1,\pm i$. A signed midpoint consequently stays at $m$ or goes to $-m$. If both endpoints are preserved as labeled rays, $L=\pm R$ and $Ri\bar R=\pm i$. The anticommuting units lie in $\operatorname{span}(j,k)$ and are just $\pm j,\pm k$. The allowed $R$ thus belong to the quaternion group of order eight. On the $j,k$ plane the actions change the two coordinate signs separately. On midpoint rays, where $\theta$ is taken modulo $\pi$, only $\theta$ and $-\theta$ remain.

Legal addresses realize all these actions. Left multiplication by $u_{+++}$ sends $u_{+-+},u_{++-},u_{-++}$ to $i,j,k$, respectively. Choosing the same two factors on both sides implements each conjugation. A factor and its inverse implement the identity in two steps. A single address fixing $[1]$ must have equal factors because both real parts are positive. Conjugation by any such factor takes the $i$ axis to a different coordinate axis. Thus no single address preserves both labeled endpoint rays. Even with arbitrarily many steps, a word fixing the endpoints cannot move the midpoint $j$ onto $[k]$. An additional rotation of the observation window requires a calibrated operation that implements it.

<a id="mirror-hurwitz-hub-midpoint-rationality"></a>

**If both stations are rational unit spinors, can two great-circle quadrants always meet at a rational unit midpoint?** `MODEL` Take $p=1$ and the [native hub](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-ou-ray-native-joint-subgroup) $H=(1+i+j+k)/2$. Requiring both legs to be quadrants forces the unit midpoint $m$ to be perpendicular to both $p$ and $H$. On the real sphere the solutions form a circle, including $(i-j)/\sqrt2$. The constraint here specifies the central angle of each leg. Since $p\cdot H=1/2$, the incoming and outgoing tangents have inner product $-1/2$ at the midpoint.

`ARGUED` Write a putative rational unit solution as $(Xi+Yj+Zk)/D$, with $D>0$ and no common integer factor. Its conditions give $X+Y+Z=0$ and $X^2+Y^2+Z^2=D^2$, hence $D^2=2(X^2+XY+Y^2)$. Thus $D$ is even and $X^2+XY+Y^2$ is even. Checking the two residues of each variable shows that $X,Y$ must both be even, and $Z=-X-Y$ is then even too, a contradiction. The rational ray $[i-j]$ requires a factor of $\sqrt2$ for unit normalization. An instrument that reads projective directions and one that requires rational unit preparations therefore have different feasibility conditions.

A native word preserving both signed endpoints acts by conjugation with a Hurwitz unit commuting with $H$. There are six such units, $\pm1,\pm H,\pm H^2$, since their imaginary parts must be parallel to $i+j+k$. Their action gives three rotations of the midpoint circle. Either nonidentity rotation is realized by a single legal address using equal left and right factors $H$ or $\bar H$.

<a id="mirror-midpoint-exchanging-endpoints"></a>

**If the instrument permits the endpoints to exchange places, can native gates carry the midpoint $j$ to $k$?** `MODEL` Use the [fixed-endpoint midpoint experiment](#mirror-native-fixed-endpoint-midpoint-circle) with $p=1,\ u=i$ and midpoints on the unit circle in the $j,k$ plane. First retain the endpoint signs and allow either pointwise preservation or interchange. Write the word as $T(x)=Lx\bar R$. If $T(1)=i$ and $T(i)=1$, then $L=iR$ and $Ri\bar R=-i$, so $R=\pm j,\pm k$. Taking $(L,R)=(k,j)$ gives $j\mapsto k,\ k\mapsto j$ by direct multiplication. Taking $R=k$ gives the negatives of both outputs. Together with pointwise preservation this gives exactly $I,-I,S,-S$ on the signed midpoint circle, where $S$ exchanges $j,k$.

`ARGUED` If only the unordered pair of endpoint rays is retained, their pointwise stabilizer allows independent coordinate signs. Adding the exchange $S$ gives all eight signed coordinate permutations in the plane. Reading the midpoint itself as a ray removes the common minus sign and leaves four actions. Each action takes at most two native addresses. Two octant factors can produce each of $1,i,j,k$ independently on the left and right. A negative axial unit can also be produced by inverting a two-factor decomposition of the positive unit. No single address preserves even the unordered endpoint rays. Whether the rays are fixed or exchanged, one needs $Ri\bar R=\pm i$, while each single-step right factor sends the $i$ axis to another coordinate axis. Thus two steps can take $j$ to $k$ when the ordered endpoint record is allowed to change.

<a id="mirror-hurwitz-hub-midpoint-height"></a>

**How large a denominator is needed to approach a second quadrant with a rational unit midpoint?** `MODEL` For the [native hub](#mirror-hurwitz-hub-midpoint-rationality) $H=(1+i+j+k)/2$, take the first leg from $1$ to $m=(Xi+Yj+Zk)/D$, exactly a great-circle quadrant. Assume $D>0$ with no common factor among the four integers. Unit norm gives $X^2+Y^2+Z^2=D^2$. If $D$ were even, reduction modulo four would force all three numerators to be even. Hence $D$ is odd and $X+Y+Z$ is odd. The overlap with the hub and the angular error of the second leg satisfy

$$
|\langle m,H\rangle|=\frac{|X+Y+Z|}{2D}\ge\frac1{2D},\qquad
\left|\arccos\langle m,H\rangle-\frac{\pi}{2}\right|\ge\arcsin\frac1{2D}.
$$

`ARGUED` Let $D_r+X_r\sqrt2=(3+2\sqrt2)^r$ for $r\ge1$. The Pell identity $D_r^2-2X_r^2=1$ makes $m_r=(X_ri-X_rj+k)/D_r$ a unit spinor. Its $k$ numerator is one, so the representation is reduced. Every term has $\langle m_r,H\rangle=1/(2D_r)$, with denominators beginning $3,17,99$ and increasing without bound. The midpoints converge to $(i-j)/\sqrt2$. The order $1/D$ is therefore optimal, with constant $1/2$ attained at infinitely many denominators. An instrument reading squared overlap instead has lower bound $1/(4D^2)$.

<a id="mirror-native-register-axis-ambiguity"></a>

**Does adding the exponents of each of the six address primes determine whether its axis returns after three steps?** `MODEL` Use the §38.18 squarefree address $N\mid30030$ for each selected bilateral rotor. Read the three unoriented axes of $i,j,k$. The right factor induces one of two opposite three-cycles on these axes. Write $\chi(N)=(N\mid71)$ for the Legendre symbol modulo 71. Its values on the address primes $2,3,5,7,11,13$ are $+,+,+,-,-,-$, respectively. For right-trigram signs $\beta_l$ this gives $\chi(N)=-\beta_1\beta_2\beta_3$. Direct conjugation of $i$ takes it to the $j$ axis precisely when $\beta_1\beta_2\beta_3=1$. After choosing which three-cycle to call positive, the steps are thus $\chi(N)$ up to a common sign. The final axis returns exactly when their sum vanishes modulo three.

`ARGUED` Compare the addresses in chronological order $(1,462,1)$ and $(14,33,1)$. Each address has the same left and right trigram, so the signed starting station $1$ stays fixed throughout. Both address products are $462$, giving identical aggregate exponents in all six prime registers. The first word has characters $(+,+,+)$ and conjugation takes $i$ to $-i$. The second has characters $(-,-,+)$ and takes $i$ to $j$. Only the first returns to $[i]$. There is no return at depth one. At depth two the axis returns precisely for opposite characters, which the character of the address product determines. Therefore three is the smallest fixed depth at which equal aggregate ledgers can mask different returns. This comparison uses the rotor actions of selected addresses. Running a first-divisible-fraction priority program additionally depends on the input registers.

<a id="mirror-hurwitz-pell-zero-dark-samples"></a>

**How does denominator growth change the number of zero-clock records needed for a Pell midpoint?** `MODEL` For the [rational midpoint](#mirror-hurwitz-hub-midpoint-height) $m_r=(X_ri-X_rj+k)/D_r$, add a calibrated detector coupling that assigns phase delay $s=|\langle m_r,H\rangle|^j=(2D_r)^{-j}$ with $j=1$ or $2$. Independently draw an ordinate $\gamma$ from the width-one Poisson spectrum on each trial and retain only a balanced interferometer’s dark-port click, of conditional probability $\sin^2(\gamma s/2)$. Take unit gain and zero dark counts. Prepare the reference by setting its delay to zero. Both preparations can thus be performed, with zero delay supplied by the instrument. The conversion from overlap to phase delay is an additional experimental assumption.

For equal priors and a target risk $0<\alpha<1/2$, put $A=\log(1/(2\alpha))$. Substitution in the [optimal dark-port test](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-stopped-dark-port) gives the minimum independent record counts
$$
 N_{\rm full}\sim\frac{4ZA(2D_r)^j}{j\log(2D_r)},\qquad
 N_{\rm prefix}\sim\frac{4A(2D_r)^{2j}}{\mathbb E_n\gamma^2}.
$$
The first expression uses the full Poisson mass $Z$ and the logarithmic expansion before the first prime. The second holds for a fixed nonempty prefix normalized on that prefix. Changing from overlap to squared overlap multiplies the sample requirement by a factor asymptotic to $D_r$ for the complete spectrum and $4D_r^2$ for a fixed finite spectrum.

`CERT` Take $\alpha=0.05$ and the [first 10142 positive heights](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/) with their negative partners, enclosing each height within $3\cdot10^{-9}$ of its entry. The table gives the **exact minimum record counts** for this normalized finite spectrum. Sum $P_n=\sum_{\gamma>0}2\sin^2(s\gamma/2)/(1+\gamma^2)$ and $Z_n=\sum_{\gamma>0}2/(1+\gamma^2)$ by interval arithmetic. With $p=P_n/Z_n$ use $\lceil A/[-\log(1-p)]\rceil$ to check both sides of each integer threshold.

| Pell denominator $D_r$ | Overlap delay | Squared delay |
|---|---:|---:|
| 3 | 3 | 6 |
| 17 | 6 | 98 |
| 99 | 21 | 32,075 |

<a id="mirror-hurwitz-pell-neighbor-counts"></a>

**How many dark-port records distinguish two preparable rational midpoints?** `ARGUED` Compare adjacent Pell midpoints $m_r,m_{r+1}$ using the [calibrated phase delay](#mirror-hurwitz-pell-zero-dark-samples) $s_r=(2D_r)^{-j}$. Give the preparations equal prior probabilities and let $p_r$ be the dark probability of $m_r$. Since $D_{r+1}/D_r\to3+2\sqrt2$, write $v=3-2\sqrt2$. Then $p_{r+1}/p_r\to c$, with $c=v^j$ for the full spectrum and $c=v^{2j}$ for a fixed nonempty catalogue. These ratios follow from the leading terms $s\log(1/s)$ and $s^2$. Both preparations use the positive delay supplied by their geometrical residuals.

The total click count in $n$ independent one-bit records is sufficient for this binary decision. As $r\to\infty$ with $np_r\to\lambda>0$, the two binomial count distributions converge in total variation to Poisson laws of means $\lambda,c\lambda$. Individual count probabilities converge and bounded means control the tails. Put $k=\lceil\lambda(1-c)/\log(1/c)\rceil$. The Poisson likelihood ratio crosses one at this count. Hence the optimal risk tends to
$$
 R_c(\lambda)=\tfrac12\{\Pr_{\lambda}(K<k)+\Pr_{c\lambda}(K\ge k)\}.
$$
This function decreases continuously from $1/2$ to zero. At fixed $k$ its derivative is $(-\Pr_{\lambda}(K=k-1)+c\Pr_{c\lambda}(K=k-1))/2$, strictly negative within each threshold interval. Likelihood ties give continuity at integer thresholds. Concentration around the two distinct means gives the limit zero. Let $R_c(\lambda_c)=0.05$. Bracketing by fixed points on either side of $\lambda_c$ and using monotonicity of optimal risk with sample size gives $n_{\min}p_r\to\lambda_c$.

| Limiting ratio $c$ | Interval for $\lambda_c$ | Clicks $k$ needed to choose $m_r$ |
|---|---|---:|
| $v$ | $(7.5435,7.5436)$ | 4 |
| $v^2$ | $(3.9716,3.9717)$ | 2 |
| $v^4$ | $(2.3228,2.3230)$ | 1 |

Check each endpoint with $\Pr_\lambda(K<k)=e^{-\lambda}\sum_{a=0}^{k-1}\lambda^a/a!$. These are asymptotic constants scaled by $p_r$. For instance the full spectrum with overlap delay takes about $7.5435/p_r$ records at risk $5\%$, compared with $\log10/p_r$ for the zero-delay reference.

<a id="mirror-hurwitz-pell-full-spectrum-sample-bracket"></a>

**How can the full-spectrum sample requirement be certified at a small squared delay?** `ARGUED` For the [Pell midpoint dark-port experiment](#mirror-hurwitz-pell-zero-dark-samples), write $Y=ZM$ for the complete spectrum and $p=(1-M)/2$. Take $S=1/8$ and use the [explicit equation before the first prime](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm) on $0<s<S$. Write $V(x)=Y(x)-\tfrac12\sinh x\log x$. Then $V(0)=Z$ and $V''-V=f$ with
$$
 f(x)=-2\cosh(x/2)+\frac{e^{x/2}}{2\sinh x}
             -\frac{\cosh x}{x}+\frac{\sinh x}{2x^2}.
$$
On $(0,S]$ one has $-2<f<-3/2$. To bound the regular terms, first cancel $1/(2x)$, then use $x\le\sinh x\le x\cosh S$, $0\le\sinh x-x\le x^3\cosh S/6$, $0\le\cosh x-1\le x^2\cosh S/2$, and $x/2\le e^{x/2}-1\le x e^{S/2}/2$.

Put $r=\sinh s/\sinh S$ and $J=1-\cosh s+r(\cosh S-1)$. The zero-boundary Green kernel $G(s,x)$ of $-\partial_x^2+1$ on this interval is nonnegative and integrates in $x$ to $J$, since $J$ vanishes at both ends and $-J''+J=1$. Expressing the solution as the homogeneous interpolation of its boundary values minus $\int Gf$ yields
$$
 p(s)=\frac J2+rp(S)+
 \frac{\tfrac12\sinh s\log(S/s)+E}{2Z},
 \qquad -2J\le E=\int_0^S G(s,x)f(x)\,dx\le-3J/2 .
$$
One spectral calibration suffices at $S$. Use $Z_n,P_n(S)$ from the first 10142 positive ordinates and $Z<0.04614$. The omitted dark numerator lies in $[0,Z-Z_n]$, so $P_n(S)/0.04614\le p(S)\le1-(Z_n-P_n(S))/0.04614$. Outward rounding gives $0.59428546<p(S)<0.60015014$. [Complete mass bound](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-paired-heights-at-log-four)

`CERT` With squared delay $s=1/(4D_r^2)$ and equal-prior risk $5\%$, insert $\inf Z_n\le Z\le0.04614$ into the displayed bounds. Convert probabilities to sample budgets using $\lceil\log10/[-\log(1-p)]\rceil$. For $D_r=17,99,577$ the full-spectrum minimum record counts belong respectively to the closed intervals $[85,87]$, $[1801,1824]$ and $[44231,44724]$. At $D_r=99$ the dark probability lies in $(0.00126161,0.00127822)$. The same finite catalogue normalized on its own requires 32,075 trials at that denominator. The interval calculation uses both the spectral mass and the explicit equation. It applies to a detector independently sampling the stated zero law.

<a id="mirror-rational-quarter-midpoint-criterion"></a>

**For two arbitrary rational unit endpoints, when is an exact rational two-quadrant path possible?** `ARGUED` Given $p,q\in S^3(\mathbb Q)$, write $c=\langle p,q\rangle=A/B$ in lowest terms with $B>0$. For $|c|<1$, a rational unit midpoint of two great-circle quadrants exists exactly when every prime congruent to three modulo four occurs with even exponent in the positive integer $B^2-A^2$.

Left multiplication by $\bar p$ preserves rational coordinates, norms and inner products. It takes the endpoints to $1$ and $(c,v)$ with $v\in\mathbb Q^3$ satisfying $|v|^2=1-c^2$. A midpoint is now a rational unit vector perpendicular to $v$. If such a vector $m$ exists, a rational orthogonal reflection can take $m$ to $e_3$. The image of $v$ lies in the coordinate plane, so $1-c^2$ is a sum of two rational squares. Conversely, given $a^2+b^2=1-c^2$, reflect $(a,b,0)$ to $v$. The same reflection takes $e_3$ to the required midpoint. For equal-length rational vectors $u,v$ the reflection is $z\mapsto z-2\langle z,u-v\rangle(u-v)/|u-v|^2$, with the identity used when they coincide.

Finally $1-c^2=(B^2-A^2)/B^2$. If this is a sum of two rational squares, clearing denominators expresses a square multiple of $B^2-A^2$ as a sum of integer squares. A square multiple preserves the parity of every prime exponent. The [frozen classification of natural sums of two squares](lean:D5/S3/PrimeForms/SumTwoSquaresClassification.eq_sq_add_sq_iff_even_factorization) now gives the criterion and supplies the two-square representation in the converse direction. When $q=\pm p$, the quaternion product $p\,i$ is an immediate choice of midpoint. For $c=1/2$ the odd exponent of three gives the [native hub obstruction](#mirror-hurwitz-hub-midpoint-rationality). For $p=1,\ q=(2+i+2j)/3$ one has $B^2-A^2=5$ and $k$ is a rational unit midpoint.

<a id="mirror-native-quarter-midpoint-census"></a>

**Which native endpoints of §38.18 can be joined by two rational great-circle quadrants?** `ARGUED` Let $p,q$ belong to the 24 signed Hurwitz units. Left multiplication by $\bar p$ reduces the problem to endpoints $1,\bar p q$. For relative endpoint $\pm1$ there are six native midpoints, both signs of each imaginary coordinate axis. For a signed imaginary coordinate axis, there are four, both signs of the other two axes. The remaining 16 half-integral units are excluded by the [parity proof for the hub](#mirror-hurwitz-hub-midpoint-rationality), which is preserved by coordinate sign changes. Thus $24\cdot8=192$ of the $24^2=576$ ordered endpoint pairs allow a rational unit midpoint. On endpoint rays the count is $48$ of $12^2=144$.

`CERT` The 64 single addresses weight their endpoints differently. At $p=1$, eight output $1$, four output each signed imaginary axis, three output each unit with real part $+1/2$, and one outputs each unit with real part $-1/2$. Thus 32 single addresses have endpoints that can be connected by two rational quadrants. To reproduce the count, set $u_s=(1+s_1i+s_2j+s_3k)/2$ and tally the four doubled coordinates of $u_s p\bar u_t$ over the eight choices for each sign triple. The relative one-step distribution is the same for every native start because conjugation by a native unit permutes the eight one-sided factors.

Among two independently uniform addresses, 24 first steps trace a quadrant and 24 second steps do likewise, for $576$ of the $4096$ ordered words, a fraction $9/64$. Each allowed geometric midpoint and endpoint combination has $4\cdot4=16$ words. There are 96 words returning to $p$, 96 ending at $-p$, and 64 for each of the six orthogonal native endpoints. In these last $384$ words the incoming and outgoing tangents are also perpendicular at the midpoint, since their inner product is $-\langle p,q\rangle$.

<a id="mirror-rational-quarter-path-denominator"></a>

**If two rational endpoints have no exact rational two-quadrant path, can more quadrants always connect them?** `ARGUED` Require every station to be a rational unit spinor and every adjacent pair to have zero real inner product. For a step $x\to y$ the relative spinor $\bar x y$ is a rational pure imaginary unit. In reduced form its three squared numerators sum to the squared denominator. An even denominator would force all three numerators to be even modulo four, so the reduced denominator is odd. Along any finite path from $p$ to $q$, the relative spinors multiply in order to $\bar p q$. Quaternion multiplication has integer coefficients, and a product of odd denominators remains odd after reduction.

Starting at $1$, no finite path of this kind reaches $H=(1+i+j+k)/2$. This obstruction coexists with the [real circle of midpoints](#mirror-hurwitz-hub-midpoint-rationality) and rational approximations. Other pairs become exactly reachable with one extra step. Set $u=(3+4i)/5,\ w=(1+2j+2k)/3$. Their inner product is $1/5$, ruling out one quadrant. By the [two-square criterion](#mirror-rational-quarter-midpoint-criterion), two quadrants are also impossible because three has odd exponent in $5^2-1=24$. All three legs of $u\to j\to i\to w$ have exactly orthogonal adjacent endpoints. Thus the minimum number of rational quadrants for this pair is three.

<a id="mirror-hurwitz-hub-station-error"></a>

**How accurately must the endpoint direction be calibrated to detect the rational quadrant obstruction?** `MODEL` Fix the start at $1$ and nominal endpoint at $H=(1+i+j+k)/2$. Restrict midpoints to [rational pure units of denominator at most $B$](#mirror-hurwitz-hub-midpoint-height). For fixed $m$, the least angle through which the endpoint must move to a unit $H'$ perpendicular to $m$ is $\arcsin|\langle m,H\rangle|$. This is the spherical distance from $H$ to the unit section in $m^\perp$. Normalizing $H-\langle m,H\rangle m$ gives the closest real unit endpoint.

`ARGUED` Since $|\langle m,H\rangle|\ge1/(2B)$, an angular error smaller than $\delta_B=\arcsin(1/(2B))$ excludes every allowed midpoint. For a Pell denominator $B=3,17,99,\ldots$ the constructed midpoint has overlap exactly $1/(2B)$. With real unit endpoints, a shift of exactly $\delta_B$ therefore suffices to give two exact quadrants.

Requiring the actual endpoint to be a rational unit changes the boundary case. At these Pell denominators, attainment at the critical angle requires a projection normalization factor $2B/\sqrt{4B^2-1}$. The integer $4B^2-1$ lies strictly between consecutive squares $(2B-1)^2$ and $(2B)^2$, so normalizing the nonzero rational projection gives an irrational coordinate. The section $S^3\cap m^\perp$ contains the rational point $1$. A rational line through that point in the hyperplane has a rational second intersection with the sphere, and approximating real lines by rational ones shows density of rational points in the section. Thus at a Pell denominator an angular tolerance strictly larger than $\delta_B$ admits a rational endpoint within calibration.

<a id="mirror-two-leg-joint-denominator-bound"></a>

**Can sharing the orthogonality error between the two legs improve the bound at a fixed denominator height?** `MODEL` Keep endpoints $1,H=(1+i+j+k)/2$ and take a reduced rational unit midpoint $m=(W+Xi+Yj+Zk)/D$. Measure the larger absolute endpoint overlap of the two legs,

$$
E(m)=\max\left\{\frac{|W|}{D},\frac{|W+X+Y+Z|}{2D}\right\}.
$$

`ARGUED` The four squares sum to $D^2$. For odd $D$ the numerator sum is odd, forcing $E(m)\ge1/(2D)$. For even $D$, reduction modulo four and primitivity force all four numerators to be odd. Reduction modulo eight then shows $D$ is twice an odd number. Since $|W|\ge1$, this gives $E(m)\ge1/D$.

Both bounds are attained infinitely often. Let $D_0^2-2X^2=1$ come from the [pure midpoint family](#mirror-hurwitz-hub-midpoint-height), with $D_0$ odd. At denominator $D_0$ choose $m=(Xi-Xj+k)/D_0$. The first leg is exactly orthogonal and the second overlap is $1/(2D_0)$. The Euclidean reflection with normal $1-H$ interchanges the endpoints and takes this example to

$$
m'=\frac{1+(2X-1)i-(2X+1)j+k}{2D_0}.
$$

The second leg is now exactly orthogonal and the first overlap is $1/(2D_0)$. A numerator of one ensures the new denominator $2D_0$ is reduced. This reflection has determinant $-1$, while native bilateral gates have determinant $+1$. To carry the particular pure midpoint $m$ to $m'$, a single legal address $x\mapsto\bar H x\bar H$ suffices. Direct expansion on pure imaginary $x$ gives the same image as the reflection. The address takes $1$ to $-H$ and $H$ to $\bar H$.

<a id="mirror-rational-quarter-path-three-classes"></a>

**Is there a label at every starting station that must survive every rational quadrant?** `ARGUED` Let $\mathbb Z_{(2)}$ be the rationals writable with odd denominators. The unit quaternions with all coordinates in $\mathbb Z_{(2)}$ form a subgroup $K$ of $S^3(\mathbb Q)$. Multiplication and inversion by conjugation preserve this property. The [relative spinor of every rational quadrant](#mirror-rational-quarter-path-denominator) belongs to $K$.

Set $H=(1+i+j+k)/2$. Conjugation by $H$ cycles the three imaginary coordinates and preserves $K$. If a rational unit $x$ has even reduced denominator, the square residues modulo four and eight show that the denominator is twice an odd number and all four numerators are odd. Thus $2x=(a,b,c,d)$ has four odd coordinates in $\mathbb Z_{(2)}$. Compute residues modulo four using the inverse of each odd denominator. The scalar parts of $\bar H x$ and $H x$ are respectively

$$
\frac{a+b+c+d}{4},\qquad \frac{a-b-c-d}{4}.
$$

Both numerators are even and their sum is $2a\equiv2\bmod4$, so exactly one is divisible by four. Within each product the other coordinate numerators agree with its scalar numerator up to sign modulo four. The corresponding sign sums either differ in an even number of positions or do so after an overall sign change. Consequently exactly one of $\bar Hx,Hx$ lies in $K$. Since $H^3=-1\in K$ and $H,H^2\notin K$, there are three distinct cosets $K,HK,H^2K$. The element $H$ normalizes $K$, and the three cosets exhaust the group, so $K$ is normal with cyclic quotient of order three.

The relative spinor of each step belongs to $K$, so its coset label stays fixed along any path of rational quadrants. Among the 24 native units each class has eight elements. The relative spinor of a pair in one class then lies in the quaternion group of order eight, and at most two native quadrants connect them. For general rational units the argument gives equality of labels as a necessary condition.

<a id="mirror-hub-two-paths-same-transport"></a>

**Can a traveling clock distinguish two routes when the endpoints and the entire directional transport already agree?** `MODEL` On the unit round $S^3$ fix $p=1,\ q=H=(1+i+j+k)/2$. Use either $m=i$ or $m'=-(i+2j+2k)/3$ as midpoint and follow the shorter great-circle arc on each leg. Both first legs are quadrants. The second-leg endpoint overlaps are $1/2$ and $-5/6$, giving respective total lengths $L=\pi/2+\pi/3$ and $L'=\pi/2+\arccos(-5/6)$.

`ARGUED` For nonantipodal $x,y$, round parallel transport is $P_{xy}(v)=v-\langle v,y\rangle(x+y)/(1+\langle x,y\rangle)$ for $v\perp x$. Applying this formula first to the incoming and then to the outgoing leg gives the same matrix for both midpoints on the initial tangent basis $i,j,k$. In ambient coordinates ordered as $1,i,j,k$ its three columns are

$$
\frac16
\begin{pmatrix}
-5 &-1 &-1\\
3 &-3 &-3\\
1 &5 &-1\\
1 &-1 &5
\end{pmatrix}.
$$

Thus even a full frame carried from start to finish has the same transport on both routes. For a timing experiment choose the static product spacetime $dt^2-ds_{S^3}^2$. Prescribe common departure and reunion times with total laboratory duration $T>L'$, and traverse each route at its own constant spatial speed, allowing an instantaneous change of direction at the corner. The clocks accumulate $\sqrt{T^2-L^2}$ and $\sqrt{T^2-(L')^2}$ respectively, with the smaller reading on the longer route. This clock difference uses the specified metric, itinerary and speed protocol.

<a id="mirror-rational-quarter-components"></a>

**Does a common label guarantee a finite path of rational quadrants between two stations?** `ARGUED` Yes. The [three labels](#mirror-rational-quarter-path-three-classes) give the connected components when stations range over all signed rational unit quaternions. Write $G=S^3(\mathbb Q)$ and let $N$ be the subgroup generated by rational pure units. Starting at $1$, right multiplication by these generators gives exactly the stations reachable in finitely many quadrants, since $\langle p,q\rangle=\operatorname{Re}(p^{-1}q)$. Conjugation preserves real part and norm, so $N$ is normal. It contains $i$ and $j$ and is noncentral.

Let $G_2$ be the norm-one Hamilton group over $\mathbb Q_2$. Apply Margulis's normal subgroup theorem with the full group $G$ as its finite-index subgroup. The sole finite ramified prime is $2$. An isotropic four-square vector over $\mathbb Q_2$ could be scaled to integral coordinates including an odd one. Reduction modulo four would force all four odd, giving a sum of four modulo eight. At an odd prime $\ell$, the squares and the residues $-1-y^2$ each occupy $(\ell+1)/2$ classes and must intersect. A solution of $x^2+y^2=-1$ modulo $\ell$ has a nonzero partial derivative, so Hensel lifting supplies an isotropic vector and the algebra splits. Margulis's theorem therefore gives $N=G\cap W$ for an open subgroup $W$ of $G_2$. An open subgroup is closed, hence $N=G\cap\overline N$, with closure in $G_2$. [Margulis, Theorem 1](https://www.mathnet.ru/eng/dan43603) · [Segev’s corollary for division algebras over number fields](https://arxiv.org/abs/math/9901151)

To compute the closure, let $K_2$ be the norm-one subgroup with all four coordinates in $\mathbb Z_2$. Rational pure units have odd denominators, so $\overline N\subset K_2$. Any $x\in K_2$ has exactly one odd coordinate modulo four. Left multiplication by an element of $\{\pm1,\pm i,\pm j,\pm k\}\subset N$ can move it to the scalar position and make it $1\bmod4$. Reduction of the norm modulo eight leaves either zero or two imaginary coordinates equal to $2\bmod4$. The identity, $((i+2j+2k)/3)i$, and the conjugates of the latter by $H,H^2$ realize all four patterns. Thus $N$ reaches every residue of $K_2$ modulo four.

Given an approximation modulo $2^r$ for $r\ge2$, put $t=2^{r-1}$. For $e=i,j,k$ take

$$
C_e=\frac{1-t^2+2te}{1+t^2}\equiv 1+2^r e\pmod{2^{r+1}}.
$$

For a coordinate unit $f$ perpendicular to $e$, the element $f^{-1}C_e$ is pure of norm one, so $C_e\in N$. A residual factor $1+2^rz$ of norm one satisfies $\operatorname{Re}z=-2^{r-1}\lVert z\rVert^2$. Its next scalar bit is fixed, and products of the three $C_e$ correct any choice of the next imaginary bits. Induction gives $\overline N=K_2$. Intersecting with $G$ gives $N=G\cap K_2=K$. Thus equal labels imply a finite rational quadrant path. The successive approximations determine the closure, while the passage to a finite path also uses the normal subgroup theorem. This proof gives no upper bound on path length.

<a id="mirror-hub-full-transport-mates"></a>

**How many intermediate stations are compatible with the transport of the entire frame?** `ARGUED` In the [equal-transport experiment](#mirror-hub-two-paths-same-transport), fix $p=1$ and $q=H=1/2+h$, with $h=(i+j+k)/2$, and take the shorter great-circle arc on each leg. Write a pure rational unit station as $m=(4t/3)h+v$, where $t=m\cdot h$ and $v\perp h$. Append the common direct return from $q$ to $p$ to get a rotation $U$ on $T_pS^3$. In the ordered basis $i,j,k$, applying the preceding arc transport formula along the three edges gives the Cayley vector

$$
w=\frac{m\times h}{3/2+t},\qquad
U=(I+[w]_\times)(I-[w]_\times)^{-1},\qquad [w]_\times a=w\times a.
$$

Thus the full oriented transport determines $w$. Put $u=1+t>0$. Then $\lVert w\rVert^2=-1+3u/(u+1/2)^2$. Equal vectors have equal squared lengths, giving $u'=u$ or $uu'=1/4$. Once $u$ is known, $v=(4/3)(u+1/2)(h\times w)$ is unique. The other candidate station is therefore

$$
u'=\frac1{4u},\qquad v'=\frac v{2u},\qquad
m'=\frac{4(u'-1)}3 h+v'.
$$

The map preserves rationality. The identity $3/4-(u'-1)^2=(3/4-(u-1)^2)/(4u^2)$ gives unit norm for $m'$, and $u'+1/2=(u+1/2)/(2u)$ gives the same vector $w$. Applying the map twice restores $m$. Every attainable transport therefore has exactly two rational stations except on the fixed latitude $t=-1/2$, where it has one. The two real unit stations parallel to $h$ have coordinates involving $1/\sqrt3$ and lie outside the rational model.

The [Pell paths](#mirror-hurwitz-hub-midpoint-height) give a timing distinction. A route with $t=1/(2D)$ has a partner with $t'=-(3D+2)/(2(2D+1))$. As $D$ grows, the second leg of the first route approaches a quadrant, while its partner's second leg approaches $\arccos(-3/4)$, about $138.6^\circ$. Each pair transports the whole frame identically. A signed endpoint-overlap reading on the second leg or a calibrated arc-length reading distinguishes the routes.
