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

## From octant clock shares to three-turn interval reconstruction

<a id="mirror-arc-eight-octant-clock-metric"></a>

**Do a rest clock and eight octant rates determine proper time on every piecewise-constant-velocity route?** `MODEL` Fix laboratory coordinates and spatial rulers at one event. Use the signs of the three orthogonal cuts in Quantum Geometry §30.7 to calibrate eight velocities $v=s\epsilon$, with $\epsilon_i=\pm1$ and known $s>0$. Also read a clock at rest. Assume the local squared proper-time rate is given by a Lorentzian metric, $F(v)=(d\tau/dt)^2=A+2b\cdot v-v^\mathsf T C v$, with $A>0$ and $C$ symmetric positive definite. All probed velocities are timelike, so the positive clock rates determine their squares. This assumption gives the clock its physical interpretation. [§30.7 on the octant cuts](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md)

`ARGUED` Average the eight values $F(s\epsilon)$ with equal weights. The constant term is $A-s^2\operatorname{tr}C$. Weighting by $\epsilon_i$ gives $2s b_i$, and weighting by $\epsilon_i\epsilon_j$ ($i\ne j$) gives $-2s^2 C_{ij}$. Weighting by the product of all three signs gives zero, providing a consistency check. The rest clock gives $A$, leaving exactly the two-dimensional space of traceless diagonal perturbations invisible. Additional readings at $v=s e_1,s e_2$ give $C_{ii}=(A+2s b_i-F(s e_i))/s^2$ for $i=1,2$. The trace gives the third entry. Any single extra fixed velocity adds only one linear condition on the two missing degrees of freedom. A sufficiently small nonzero perturbation near a positive definite spatial matrix still preserves all measured values. Two extra velocity settings are therefore necessary and sufficient for recovery of the local metric components.

Constant coefficients turn this distinction into a test on paths with common endpoint events. Take $A=1,b=0,C=\operatorname{diag}(1+\delta,1-\delta,1)$, with $|\delta|<1$ and $0<s<1/\sqrt3$. The rest clock and each of the eight directional rates agree across this family. For routes using only the measured velocities, these constant coefficients give elapsed proper time by summing the measured rates times the known durations. Now choose velocities outside the original eight. Over laboratory duration $T$, one route travels at $s e_1$ for $T/2$ and returns at $-s e_1$ for $T/2$. The other makes the corresponding round trip on the $e_2$ axis. Their proper times are $T\sqrt{1-(1+\delta)s^2}$ and $T\sqrt{1-(1-\delta)s^2}$. These agree at $\delta=0$ and differ at every $\delta\ne0$. The endpoint events and total laboratory time already match. Changing the observation directions detects spatial anisotropy that all eight original rates missed.

<a id="mirror-arc-common-endpoint-clock-reconstruction"></a>

**Can terminal clocks recover when a direction slowed down along the way?** `MODEL` In the fixed laboratory frame of the [octant clock experiment](#mirror-arc-eight-octant-clock-metric), take a spatially uniform time-dependent metric with $A=1,b=0,C(t)=\operatorname{diag}(1+d(t),1-d(t),1)$. Assume $d$ is continuous and $T$-periodic with $|d|<1$, and take $0<s<1/\sqrt3$. In each run of duration $T$, travel at $s e_1$ during a movable half-period window and at $s e_2$ outside it. Start the window at $c$ on the time circle modulo $T$. A window crossing zero splits the first-axis travel between the beginning and end of that same run. All paths start at the origin and reach the same event $(T,sT/2,sT/2,0)$. Denote their elapsed proper time by $R(c)$. The experiment requires a repeatable metric history and calibrated laboratory switching times.

`ARGUED` Let $a=1-s^2$. The axial clock rates are $f_1(t)=\sqrt{a-s^2d(t)}$ and $f_2(t)=\sqrt{a+s^2d(t)}$, and put $r=f_1-f_2$. Then

$$
R(c)=\int_0^T f_2(t)\,dt+\int_c^{c+T/2}r(t)\,dt,\qquad
R'(c)=r(c+T/2)-r(c).
$$

If anisotropy reverses sign every half-period, $d(t+T/2)=-d(t)$, then $r(c)=-R'(c)/2$. The identities $f_1^2+f_2^2=2a$ and $f_1^2-f_2^2=-2s^2d$ give the explicit inverse

$$
d(c)=\frac{R'(c)}{2s^2}\sqrt{a-\frac{R'(c)^2}{16}}.
$$

The complete set of exact terminal readings $R(c)$ therefore recovers this sign-reversing history pointwise. Meanwhile all eight octant directions $s\epsilon$ have instantaneous squared rate $1-3s^2$ throughout, independent of $d$.

The half-period sign reversal matters. For any $0<d_0<1$, the two histories $d(t)=\pm d_0\sin(4\pi t/T)$ have period $T/2$. Every moving window covers a whole period of $r$, and the two histories differ only by a translation within that period. Thus they produce the same constant $R(c)$ for every start. Together the two cases specify which interior rates these common-endpoint clock comparisons can resolve.

<a id="mirror-arc-clifford-common-endpoint-clock-carrier"></a>

**Can two-axis clock routes run on a Clifford torus and return to the same Hopf fibre?** `MODEL` On the unit sphere $S^3\subset\mathbb C^2$, take $q=(e^{i\alpha},e^{i\beta})/\sqrt2$ starting at $q_0=(1,1)/\sqrt2$. Fix $0<s<1/\sqrt3$. On the intervals $S\subset[0,T]$ use $(\dot\alpha,\dot\beta)=(\sqrt2s,0)$, and on the complement use $(0,\sqrt2s)$, each occupying half the run. Each leg is an arc of a coordinate circle of the torus. Take spacetime metric $-dt^2+h_t$, with $h_t$ the restriction of $(1+d(t))|dz_1|^2+(1-d(t))|dz_2|^2$ to the tangent space of the sphere, where $d$ is continuous and $|d|<1$. [Clifford and Hopf geometry in §38.18](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)

`ARGUED` Put $\theta=sT/\sqrt2$. Both phase angles increase by $\theta$ on every route, giving the identical spinor endpoint $e^{i\theta}q_0$. Under $H(q)=(2\Re(z_1\bar z_2),2\Im(z_1\bar z_2),|z_1|^2-|z_2|^2)$ the projection lies on the equator. Its phase $\alpha-\beta$ has zero net increment, so it closes with winding zero. The round Hopf connection $A_0=\Im(\bar z_1dz_1+\bar z_2dz_2)$ restricts to $(d\alpha+d\beta)/2$ on the torus. Thus $A_0(\dot q)=s/\sqrt2$ on every moving segment and its integral is $\theta$. The two circle directions have respective proper-time rates $\sqrt{1-s^2-s^2d(t)}$ and $\sqrt{1-s^2+s^2d(t)}$. Integrating on their assigned intervals gives the [clock records at a common endpoint](#mirror-arc-common-endpoint-clock-reconstruction).

The metric $h_t$ also specifies a different horizontal transport. For the fibre generator $V=(iz_1,iz_2)$ set $A_d=h_t(V,\cdot)/h_t(V,V)$ on spatial directions and prescribe $A_d(\partial_t)=0$ on laboratory time. On the torus $h_t(V,V)=1$, so along each route

$$
\int A_d=\theta+\frac{s}{\sqrt2}\int_0^T(2\mathbf1_S(t)-1)d(t)\,dt .
$$

The horizontal lift starting at $q_0$ over the same projected path ends at $e^{-i\int A_d}q(T)$. The model thus compares the spinor endpoint, projected winding, horizontal phase of the chosen connection and elapsed proper time on one surface. An experimental phase readout also requires a calibrated phase reference and a procedure for comparison with it.

<a id="mirror-arc-joint-clock-hopf-phase-history"></a>

**Can a returning clock and horizontal transport on the same Hopf fibre together identify the full history?** `MODEL` Use the [two-circle routes on the Clifford torus](#mirror-arc-clifford-common-endpoint-clock-carrier). For every finite union $S$ of intervals of total length $T/2$, measure the terminal clock $R_d(S)$ and the horizontal endpoint phase $U_d(S)\in U(1)$ of the metric-defined connection. The phase is read modulo $2\pi$. Each preparation reproduces the laboratory history and the calibrated speed $s$. Put $\sigma_S=2\mathbf1_S-1$, $a=1-s^2$, and $g(x)=\sqrt{a-s^2x}-\sqrt{a+s^2x}$. The continuous history $d$ takes values in $(-1,1)$.

`ARGUED` If two histories give identical records of both types and either history is nonconstant, they coincide pointwise. To see this, exchange small intervals $I,J$ of equal length between two settings that otherwise agree. Compare the ratio of their horizontal phases for each history. The connection formula on the torus implies that equal data for $d,\tilde d$ require

$$
\sqrt2s\left(\int_I(d-\tilde d)\,dt-\int_J(d-\tilde d)\,dt\right)
 \ \in\ 2\pi\mathbb Z .
$$

As the intervals shrink the left side tends to zero, so for sufficiently short intervals it vanishes. Divide by the length and take the limit to get $\tilde d=d+k$ for a constant $k$. Subtracting terminal clock readings for the same two settings and exchanging the intervals likewise gives $g(\tilde d)-g(d)$ constant.

A nonconstant continuous $d$ ranges over an interval with nonempty interior. Consequently $g'(x+k)=g'(x)$ throughout its interior. Here $g'(x)=-s^2[(a-s^2x)^{-1/2}+(a+s^2x)^{-1/2}]/2$ is strictly decreasing as a function of $|x|$. Equality $|x+k|=|x|$ on an interval forces $k=0$. For constant $d$ the anisotropic transport contributions cancel between the two half runs. The clock depends on $\sqrt{a-s^2d}+\sqrt{a+s^2d}$, strictly decreasing with $|d|$. In this case the complete joint data allow $d$ and $-d$ and no other history. Identification requires varying the route and obtaining all the indicated exact readings. The interval-exchange argument includes phase wrapping in the angular readout.

<a id="mirror-arc-three-turn-clock-and-phase-sufficiency"></a>

**How many right-angle turns must a common-endpoint experiment allow to identify every continuous nonconstant metric history?** `MODEL` In the [Clifford-torus clock and phase experiment](#mirror-arc-joint-clock-hopf-phase-history) each route takes laboratory time $T$ and spends $H=T/2$ on each of two orthogonal coordinate circles. Take $0<s<1/\sqrt2$ and continuous $|d(t)|<1$. Write $S$ for the times spent on the first axis. Count turns strictly between departure and arrival. The experimenter can vary their timing across repetitions and read both terminal proper time and horizontal transport with a common phase reference. Three is the smallest turn limit sufficient with exact readings.

`ARGUED` Suppose $d,\tilde d$ give identical readings. For phase use $f=\tilde d-d$, and for clocks use $f=g(\tilde d)-g(d)$ with $g(x)=\sqrt{1-s^2-s^2x}-\sqrt{1-s^2+s^2x}$. Subtracting readings for different settings in any continuously varying family shows that $\int_S f(t)\,dt$ is constant within that family. The phase coefficient has magnitude $\sqrt2s$. Reading modulo $2\pi$ suffices because a continuously varying integer winding is constant. Traveling on the first axis during $[b,b+H]$ takes at most two turns. Differentiating with respect to $0<b<H$ gives $f(b+H)=f(b)$. Thus every invisible difference has an $H$-periodic extension from the observation interval.

For $0<a<H$, consider the three-turn routes

$$
S(a,b)=[0,a]\cup[b,b+H-a],\qquad a<b<a+H .
$$

Differentiating in $b$ gives $f(b+H-a)=f(b)$. Here $b$ runs through an entire half-period. The periodic extension therefore also has period $H-a$ for every $0<a<H$, forcing the continuous function $f$ to be constant. Phase determines $\tilde d=d+k$, and clocks give $g(d+k)-g(d)$ constant. If $d$ is nonconstant its range contains an open interval on which $g'(x+k)=g'(x)$. Since $g'$ decreases strictly with $|x|$, this forces $k=0$. For constant histories the terminal clock determines the absolute value and leaves the sign ambiguity $d,-d$.

To see why two turns can fail, take $d_\pm(t)=\pm\epsilon\sin(4\pi t/T)$ with $0<\epsilon<1$. With at most two turns, either $S$ or its complement is a single interval of length $H$. Both phase corrections vanish, and both clocks agree because the two axial rates integrated over a whole half-period interchange under the sign change. On $S=[0,T/4]\cup[T/2,3T/4]$ the corrections to the metric connection integral are respectively $\pm\sqrt2s\epsilon T/\pi$. Taking $\epsilon$ small enough makes the difference visible in the circle-valued phase. The bound counts turns per route. Recovery of an arbitrary continuous history still uses a family of exact experiments.

<a id="mirror-arc-three-turn-minimum-dwell-invisible-intervals"></a>

**If the probe must dwell on each axis before it can turn, which times still allow reconstruction of metric differences?** `MODEL` In the [common-endpoint experiment with at most three turns](#mirror-arc-three-turn-clock-and-phase-sufficiency), require every constant-direction leg, including the first and last, to last at least $h>0$. The total on each axis is still $H=T/2$, and $h<H/2$. For three turns starting on the first axis the leg durations are $a,c,H-a,H-c$, where $a,c$ vary independently in $[h,H-h]$. Starting on the other axis exchanges the labels.

`ARGUED` Suppose two continuous histories give the same terminal phases on all admissible routes, and let $f$ be their difference. The first-axis time set is $[0,a]\cup[a+c,H+c]$. As the parameters vary continuously across their rectangle, equality of the circle-valued phases makes the following function constant.

$$
F(a,c)=\int_0^a f(t)\,dt+\int_{a+c}^{H+c}f(t)\,dt .
$$

The two vanishing partial derivatives give $f(a)=f(a+c)=f(H+c)$. Independence of $a,c$ makes $f$ equal to one common constant on the entire set of possible turn times

$$
K_h=[h,H-h]\ \cup\ [2h,2H-2h]\ \cup\ [H+h,2H-h] .
$$

Continuity includes the endpoints. The two turns of a sliding half-window and the single midpoint turn already lie in this union. Thus phase determines all differences between metric values on $K_h$. When $h\le T/6$ the three intervals meet or overlap and give the entire interval $[h,T-h]$. When $T/6<h<T/4$ there are two further open gaps, $(H-h,2h)$ and $(2H-2h,H+h)$.

Every admissible route stays on the same axis throughout any one interval outside $K_h$. Place an asymmetric smooth pulse of compact support in such an open gap, reverse its time profile inside that gap and keep the rest of the history fixed. The two histories differ pointwise, yet the integral of $d$ and the separate integrals of both axial proper-time rates over the gap are preserved. Hence all phase readings and terminal clocks agree. Any positive minimum dwell time leaves this ambiguity near departure and arrival.

<a id="mirror-arc-finite-grid-three-turn-reconstruction"></a>

**With finitely many time bins, which terminal phases recover the average metric differences between bins?** `MODEL` In the [common-endpoint torus experiment](#mirror-arc-clifford-common-endpoint-clock-carrier), divide $T$ into $2N$ bins of length $\Delta=T/(2N)$, with $N\ge2$. Number them from zero and write $D_i$ for the average of $d(t)$ in bin $i$. All runs share an unknown phase origin, so the instrument reads differences between terminal phases. Orient the dial so that exchanging first-axis bin $i$ for bin $j$ changes its angle by $\sqrt2s\Delta(D_j-D_i)$. If each phase has angular error at most $\eta$ and $2\sqrt2s\Delta\max_i|D_i|+2\eta<\pi$, the principal value of each exchange selects the correct real branch.

`ARGUED` Use two sets of runs. Travel along the first axis in the specified bins and along the second axis elsewhere. First take sliding half-windows $W_k=\{k,\ldots,k+N-1\}$ for $0\le k\le N$. Passing from $W_i$ to $W_{i+1}$ measures $D_{i+N}-D_i$. For the second set use reference bin $r=N-1$. Take $Q_j=(W_0\setminus\{r\})\cup\{N+j\}$ for $0\le j<N-1$. Passing from $W_0$ to $Q_j$ measures $D_{N+j}-D_r$. Divide each angular difference by $\sqrt2s\Delta$. Together the two sets give $2N$ settings, each with at most three turns, the same spinor endpoint and the same total laboratory time.

Taking the bins as vertices, the $2N-1$ measured differences form a tree. Every second-half vertex is adjacent to $r$, including the last bin via the last sliding exchange. Every other first-half vertex is adjacent to its second-half partner. At most two edges from $r$ therefore recover each $D_i-D_r$, with absolute error at most $4\eta/(\sqrt2s\Delta)$ per bin. For this phase-difference instrument, $K$ settings give at most $K-1$ independent real contrasts. All bin differences have dimension $2N-1$, so at least $2N$ settings are needed on any open set where phases unwrap locally. Taking $N=32$ gives an explicit 64-bin design. The waveform inside each bin enters only through its average.

## Reduced denominators and counting density for rational octant clocks

<a id="mirror-arc-two-rational-isochrones-read-primes"></a>

**Which prime signal can port counts read by switching only between two exactly isochronous rational paths?** `MODEL` Use the [two routes in the first denominator coincidence](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-first-rational-same-duration-pair). Both have angular length $\arccos(-1/9)$. At the same angular speed, traversal via the pivot and return along the direct arc gives the same total duration for both preparations and for each reversed loop. The dark-port probabilities are $p_+=1/50$ and $p_-=961/97682$. Set $\Delta=p_+-p_->0$ and $\bar p=(p_++p_-)/2$.

`ARGUED` Fix an integer $m\ge2$. Supply the positive zero ordinates $\gamma_j$ in increasing order with analytic multiplicity. Start at $A_0=K_0=0$, then set $A_j=A_{j-1}+(1+\cos(\gamma_j\log m))/2$ and $K_j=\lfloor A_j+1/2\rfloor$. The increment $b_j=K_j-K_{j-1}$ is zero or one. Select the $p_+$ route for one and the $p_-$ route for zero. On every prefix, $\sum_{j\le n}(2b_j-1)-\sum_{j\le n}\cos(\gamma_j\log m)=2(K_n-A_n)$ has absolute value at most one. Through $T=284$ there are $128$ rows. For $m=2,4,6$ the positive route is selected $54,56,64$ times respectively.

Use one independent port trial per row, with $Y_j=1$ for a dark-port click and $Y_j=0$ otherwise. From $N=N(T)$ rows form

$$
S_T=\frac{2}{\Delta T}\left(\sum_{j=1}^{N}Y_j-N\bar p\right).
$$

Since $\mathbb E Y_j=p_-+\Delta b_j$, deterministic rounding places $\mathbb E S_T$ within $1/T$ of $T^{-1}\sum\cos(\gamma_j\log m)$. Independence and the Bernoulli variance bound give $\operatorname{Var}S_T\le N/(\Delta^2T^2)$. The [book's classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) and the [fixed-frequency explicit formula in Appendix C.1](appendix-c.md) give the mean limit $-\Lambda(m)/(2\pi\sqrt m)$. Since $N(T)=O(T\log T)$, $S_T$ converges to this limit in mean square. The external zero ordinates and routing program supply the prime-power frequency. The clock reads the same duration on every row.

<a id="mirror-arc-octant-fixed-clock-elliptic-density"></a>

**At the first rational clock coincidence, are there only two fringe probabilities?** `MODEL` Keep the speed, endpoints and recombination rule of the [rational equal-time experiment](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-first-rational-same-duration-pair), fixing $H=-\cos\ell=1/9$. Represent each unordered pivot with $0\le x\le y$ and write $u=x+y,\ v=y-x$.

`ARGUED` The dark-port probabilities of rational pivots are dense in the following closed interval. Its upper endpoint is attained exactly and its lower endpoint can be approached arbitrarily closely:

$$
\left[\frac{9-4\sqrt5}{18},\ \frac1{50}\right].
$$

The unit-sphere constraint and $z^2=H^2+2Hxy$ give $45u^2+36v^2=80$ and $z^2=u^2/8-1/9$. Parameterize the real arc from the median $v=0$ to the boundary $x=0$ by

$$
u=\frac{4(1-5t^2)}{3(1+5t^2)},\quad
v=\frac{20t}{3(1+5t^2)},\quad
Z=3z(1+5t^2),\qquad
Z^2=25t^4-30t^2+1 .
$$

Here $0\le t\le(\sqrt{45}-5)/10$ and $Z>0$. For $t>0$, put $b=2(Z+1)/t^2,\ X=b-10,\ Y=t(b^2-100)/2$. Substitution gives the elliptic curve $Y^2=X^3-400X$. Conversely, $b=X+10,\ t=2Y/(b^2-100),\ Z=bt^2/2-1$. The pivot with denominator $147$ maps to $S=(180,2400)$. The tangent slope is $121/6$, so $2S$ has abscissa $1681/36$. By the Nagell–Lutz theorem every rational torsion point with finite coordinates on this nonsingular integral short Weierstrass equation has integer coordinates. Hence $S$ has infinite order. [Integrality theorem](https://math.mit.edu/classes/18.783/2025/ProblemSet3.pdf)

The real component containing the point at infinity is a circle group and contains the branch $X>20$. The entire octant arc at $t>0$ lies there since $t<1/5$ and $Z>0$. The integer multiples of the infinite-order point $S$ are dense in this component. Near each interior point of the parameter interval, the inverse map is continuous and preserves $0<x<y,\ z>0$, so rational multiples give a dense set of rational pivots along the real arc. [Real elliptic curve groups](https://abel.math.harvard.edu/~elkies/M223.24/index.html)

Finally, $\tan^2(|\Omega|/2)=(u^2/8-1/9)/(1+u)^2$ increases strictly with $u$, as does $P$ with $\tan^2(|\Omega|/2)$. The median pivot $(2,2,1)/3$ attains $1/50$. The other endpoint $(0,4\sqrt5/9,1/9)$ has probability $(9-4\sqrt5)/18$ and an irrational coordinate. Thus rational preparation can approximate every transport reading in the interval at one fixed elapsed time.

<a id="mirror-arc-octant-swap-shutter-time"></a>

**If the total clock and fringe leave the leg order ambiguous, when should a single position snapshot be taken?** `MODEL` In the [octant route-recovery experiment](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-octant-recover-two-leg-lengths), compare $w=(x,y,z)$ and $w'=(y,x,z)$ with $0<x<y$ and $z>0$. Assume these two candidate preparations are known and use a common fixed coordinate frame and constant speed without holds. Set $a=\arccos x>b=\arccos y$, $\ell=a+b$ and $H=-\cos\ell$. Compare positions at the same angular time $t=\omega T$, writing $D(t)$ for their Euclidean chord distance.

`ARGUED` The two optimal observation times are precisely $b$ and $a$, when the respective candidates reach their pivots. With $C=\ell/2$ and $d=(a-b)/2$,

$$
D(C)=\frac{\sqrt2\,H\sin d}{\sin a},\qquad
D(a)=D(b)=D(C)\sqrt{1+\frac{z^2}{H^2}}.
$$

For $0\le t\le b$, both great-circle legs start at $e_1$. The distance is the norm of the difference of their initial unit velocity directions times $\sin t$, so it increases strictly. Reversing time and exchanging the coordinates gives a strict decrease on the final segment. For $b\le t\le a$ the positions are

$$
\left(\cos t,\frac{y\sin t}{\sin a},\frac{z\sin t}{\sin a}\right),\qquad
\left(\frac{y\sin(\ell-t)}{\sin a},\cos(\ell-t),\frac{z\sin(\ell-t)}{\sin a}\right).
$$

The identity $H\cos(a-b)=z^2$ follows by multiplying the sum- and difference-angle cosine formulas with the appropriate sign. Expanding the squared distance gives $D(t)^2=2[H^2\sin^2d+z^2\sin^2(t-C)]/\sin^2a$, strictly increasing with the distance from the center on the middle segment. For a synchronized snapshot with Euclidean position error at most $\eta$, the candidate error balls are disjoint exactly when $D(t)>2\eta$. Fix an off-median interior floor direction with $0<x/\sqrt{1-z^2}<y/\sqrt{1-z^2}$ and let $z\downarrow0$. Then $d$ has a nonzero limit and $H$ is of order $z^2$. The optimal snapshot has chord separation of order $z$, while the halfway snapshot has separation of order $z^2$.

<a id="mirror-arc-octant-clock-inert-height"></a>

**Which rational preparations can the total angular length alone exclude?** `MODEL` In the [constant-speed octant experiment](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-first-rational-same-duration-pair) let $H=-\cos\ell\in\mathbb Q$, with $0<H<1$, and write $w=(x,y,z)$ for the pivot. Let $\nu_p$ denote the valuation at the prime $p$ and $d$ the pivot's least common denominator.

::: {.theorem #thm-ou-octant-inert-clock-denominator title="Denominator exponents of the octant clock at inert primes" lean="D5/S3/PrimeForms/Obstructions/InertOctantClock.clock_denominator_exponent"}
Let $a,b,i,j,k,d$ be natural numbers and let $p$ be a prime with $p\equiv3\pmod4$. Suppose $p\mid b$, $p\nmid a$, and at least one of $i,j,k$ is nonzero modulo $p$. If
$$
i^2+j^2+k^2=d^2,\qquad a^2d^2+2ijab=k^2b^2,
$$
then $p\mid d$, each of $i,j,k$ is nonzero modulo $p$, and $\nu_p(b)=2\nu_p(d)$.
:::

::: proof
Reducing the clock equation modulo $p$ gives $a^2d^2\equiv0$, hence $p\mid d$. The sphere equation then gives $i^2+j^2+k^2\equiv0$. If one numerator vanished modulo $p$, the other two squares would sum to zero modulo $p$. Since $-1$ is a quadratic nonresidue, both remaining numerators would vanish too, contradicting the hypothesis. Rewrite the clock equation as $a^2d^2=b(bk^2-2aij)$. The factor in parentheses is congruent to the unit $-2aij$ modulo $p$. Taking valuations gives the claimed equality.
:::

For the experiment, write $H=a/b$ in lowest terms and $(x,y,z)=(i,j,k)/d$ with least common denominator $d$. Clearing denominators in $H^2+2xyH=z^2$ gives the theorem's clock equation. If $p\mid b$, then $p\nmid a$. The clock equation first gives $p\mid d$, so minimality rules out $p$ dividing all three numerators. It follows that $-\nu_p(H)=2\nu_p(d)$ and each pivot coordinate has valuation $-\nu_p(d)$.

For example, $H=1/3$ occurs in the real octant at $x=y=z=1/\sqrt3$, while this clock reading excludes every rational pivot. At $H=1/9$, every coordinate of every rational pivot has valuation $-1$ at three. Starting from any positive coordinate axis, conjugation by a rational unit spinor gives a component $w_j$ along that input axis for which $(1+w_j)/2$ is the sum of two rational squares. Every nonzero such sum has even valuation at three. All rational pivots at this clock reading therefore require an additional initial-direction preparation. The [dense phase experiment](#mirror-arc-octant-fixed-clock-elliptic-density) allows externally supplied rational pivots, giving an operational distinction between preparation rules.

<a id="mirror-arc-octant-rational-clock-farey-density"></a>

**Rational octant preparation can approximate every clock setting. How frequent are exact hits when denominators are counted?** `MODEL` Take $H=-\cos\ell\in(0,1)$ as the clock readout. At each integer cutoff $Q$, give equal weight to every reduced fraction $H=h/q$ with $0<h<q\le Q$. Count a hit whenever some rational unit pivot gives that exact value in the constant-speed experiment without waiting.

`ARGUED` The attainable rational readings are dense in $(0,1)$. For a median pivot take rational $0<t<1/\sqrt2$ and set $x=y=2t/(1+2t^2)$, $z=(1-2t^2)/(1+2t^2)$. The pivot has unit norm, the legs have equal length and $H=1-2x^2=z^2$. As the real parameter increases across this interval, $z^2$ decreases continuously from one to zero, so rational parameters approximate every target.

The proportion of exact hits under the stated count tends to zero. The [clock valuation constraint](#mirror-arc-octant-clock-inert-height) forces every prime $p\equiv3\pmod4$ in $q$ to have even exponent. For a finite set of such primes the natural density of qualifying integer denominators is $\prod_p p/(p+1)$. Each factor is the geometric series $\sum_{j\ge0}(1-1/p)p^{-2j}$. Truncating the exponents, applying the Chinese remainder theorem and then removing the truncation gives the finite product. The reciprocal sum of primes in this progression diverges. Indeed, as $\sigma\downarrow1$, the logarithms of the Euler products satisfy $\log\zeta(\sigma)-\log L(\sigma,\chi_4)=2\sum_{p\equiv3(4)}p^{-\sigma}+O(1)$, where $\chi_4$ is the nonprincipal character modulo four and $L(1,\chi_4)=\pi/4$. Thus the product can be made arbitrarily small and at most $o(Q)$ integer denominators can contribute hits. Each contributes at most $Q$ fractions, whereas there are $\sum_{2\le q\le Q}\varphi(q)\sim3Q^2/\pi^2$ candidates. The proportion therefore tends to zero. Every open tolerance window contains a hit, while the fraction of exactly attainable rational targets in the denominator-ordered sample vanishes.

## Denominators and zero residues of rational clocks

<a id="mirror-arc-octant-forbidden-clock-approximation"></a>

**At bounded preparation height, how closely can the forbidden clock reading one third be approximated?** `MODEL` In the [rational octant experiment](#mirror-arc-octant-clock-inert-height) compare $H=-\cos\ell$. Write $w=(i,j,k)/d$ for a rational unit pivot in least common denominator form and $a,b$ for its two angular leg lengths.

`ARGUED` Every such preparation satisfies $|H-1/3|\ge1/(12d^2)$. Evaluating $F(h)=h^2+2xyh-z^2$ at $1/3$ gives the integer $d^2+6ij-9k^2$ divided by $9d^2$. The numerator is nonzero because the positive root cannot equal $1/3$ and the other root is nonpositive. Now $F(1/3)=(1/3-H)(1/3+H+2xy)$ with $H+2xy=\cos(a-b)\le1$, giving the bound.

On the median $i=j$ there is a sharper attainable asymptotic result. Among rational median sequences with $d\to\infty$ and $H\to1/3$, the least possible lower limit of $d|H-1/3|$ is $4/(3\sqrt3)$. Indeed $d^2=2i^2+k^2$ and $H=k^2/d^2$, so

$$
d\,|H-1/3|=\frac{2|k-i|(k+i)}{3d}.
$$

Along an approximating sequence $k/d$ and $i/d$ both tend to $1/\sqrt3$ and $|k-i|$ is a positive integer. To realize the bound on both sides, fix $\sigma=i-k=\pm1$ and put $u=2i+k$. Starting with $(u,d,\sigma)=(1,1,-1)$ or $(5,3,1)$, iterate $(u,d)\mapsto(7u+12d,4u+7d)$. This preserves $u^2-3d^2=-2$ and $u+\sigma\equiv0\pmod3$. Setting $i=(u+\sigma)/3,\ k=i-\sigma$ gives a pivot of least denominator $d$, since its two numerators differ by one. The first sequence starts at the boundary and then gives $(i,k,d)=(6,7,11)$ above the target. The second begins at $(2,1,3)$ below the target. In both sequences $d$ tends to infinity and the scaled error attains the stated lower limit.

<a id="mirror-arc-octant-boundary-clock-denominators"></a>

**Which primes can be exact clock denominators when the pivot lies on an octant boundary?** `MODEL` Allow only rational unit pivots. Fix $x=0$ and take $w=(0,y,z)$ with $y,z>0$. Travel along the two short arcs from $e_1$ through $w$ to $e_2$ at constant angular speed without waiting. The first leg has length $\pi/2$ and the second $\arccos y$, so $H=-\cos\ell=z$. For each denominator $q>1$, count each distinct reduced reading $H=h/q$ once.

`ARGUED` The number of readings attained on this rational boundary is

$$
M(q)=
\begin{cases}
2^{\omega(q)},&\text{every prime factor of }q\text{ is }1\bmod4,\\
0,&\text{otherwise},
\end{cases}
$$

where $\omega(q)$ counts distinct prime factors. Indeed, $y=\sqrt{q^2-h^2}/q$ is rational exactly when the radicand is an integer square $k^2$. Then $h,k,q$ form a primitive Pythagorean triple. The hypotenuse $q$ must be odd, and a prime $3\bmod4$ dividing it would divide both legs. Conversely, suppose each prime in $q=\prod p^{a_p}$ splits as $p=\pi_p\bar\pi_p$ in the Gaussian integers. For each $p$, the factorization of $h+ik$ must use one of $\pi_p^{2a_p}$ and $\bar\pi_p^{2a_p}$. Using both would make the two coordinates divisible by $p$. Each product of these choices has exactly one unit multiple in the open first quadrant. Both coordinates are nonzero since a real or purely imaginary product would share a prime factor with its conjugate. Unique factorization gives all $2^{\omega(q)}$ ordered positive pairs, and the real part $h$ determines the positive $k$. For instance, denominator $65$ gives numerators $16,33,56,63$.

With rational unit pivots anywhere in the closed octant, a prime occurs as the reduced denominator of some rational reading $0<H<1$ exactly when it is $1\bmod4$. The boundary count supplies witnesses for these primes. The [clock valuation constraint](#mirror-arc-octant-clock-inert-height) excludes exponent one for primes $3\bmod4$. To handle two, observe that the least common denominator $d$ of a rational unit point is odd, since a sum of three squares divisible by four forces all three numerators to be even. For a pivot $(i,j,k)/d$ and rational $H$, the identity $d^2H=\sqrt{(ij)^2+(kd)^2}-ij$ gives an integer on the right. Hence the reduced clock denominator is odd as well.

<a id="mirror-arc-octant-boundary-clock-zero-poles"></a>

**How can a count of rational boundary clock readings register Riemann zeros in its discrepancy?** `MODEL` Let $C(X)=\sum_{1<q\le X}M(q)$ count the [positive boundary readings](#mirror-arc-octant-boundary-clock-denominators), once per reduced fraction. Preparation and counting use only rational pivots and a denominator cutoff. Set $M(1)=1$ for the constant term of the Euler product and let $F(s)=\sum_{q\ge1}M(q)q^{-s}$.

`ARGUED` For $\Re s>1$ the nontrivial local factors occur at $p\equiv1\pmod4$ and equal $(1+p^{-s})/(1-p^{-s})$. Comparing prime by prime with the nonprincipal character $\chi_4$ modulo four gives

$$
F(s)=\frac{\zeta(s)L(s,\chi_4)}{(1+2^{-s})\zeta(2s)}.
$$

The linear baseline is $C(X)=X/\pi+O(\sqrt X\log(2X))$. Each coprime pair $m>n>0$ of opposite parity with $m^2+n^2\le X$ gives two readings. Dropping coprimality, the two allowed parity classes in the eighth-disk contain $\pi X/16+O(\sqrt X+1)$ points together. Each has density $1/4$, with cell-count error confined to the boundary. Möbius inversion over odd common divisors and the factor of two give main coefficient $(\pi/8)\prod_{p>2}(1-p^{-2})=1/\pi$. The error is controlled by $\sum_{d\le\sqrt X}(\sqrt X/d+1)$ and the tail of the main-term series. Finite checks give $C(1000)=316$ and $C(10000)=3186$. The classical generating function including integer multiples also yields this primitive counting series after removing the scale factor and accounting for signs. [Nowak and Recknagel, equation (3)](https://www.math.okayama-u.ac.jp/mjou/mjou1-46/mjou_pdf/mjou_31/mjou_31_213.pdf)

For a nontrivial Riemann zero $\rho$, the book's classical RH theorem gives $\Re(\rho/2)=1/4$ and $\zeta(\rho/2)\ne0$. The critical-line result for $\chi_4$ gives $L(\rho/2,\chi_4)\ne0$. Since $|2^{-\rho/2}|<1$, the meromorphic continuation of $F$ has a pole at $\rho/2$ of exactly the multiplicity of $\rho$. [Frozen classical RH statement](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [Frozen Dirichlet zero real-part statement](lean:D5/S3/Zeros/GRH.LFunction_eq_zero_re)

Consequently $E(X)=C(X)-X/\pi$ cannot be $o(X^{1/4})$. For $\Re s>1$, partial summation gives $(F(s)-1)/s-1/[\pi(s-1)]=\int_1^\infty E(x)x^{-s-1}\,dx$. The proposed little-oh bound would make this integral holomorphic for $\Re s>1/4$. Along $s=\rho/2+\delta$ with real $\delta\downarrow0$, multiplying it by $\delta$ would then give a limit of zero. Indeed, for any $\epsilon>0$, beyond a fixed cutoff the absolute tail is bounded by $\epsilon\delta\int_1^\infty x^{-1-\delta}\,dx=\epsilon$, and the bounded initial interval contributes a quantity tending to zero. This contradicts the pole on the left. The result constrains the size of the count's deviation from its straight-line baseline. Proper time on a single route still requires its chosen spacetime metric.

<a id="mirror-arc-octant-two-sided-first-zero-bound"></a>

**How far does the first conjugate zero pair force the boundary clock count to fluctuate on each side of its line?** `ARGUED` For the [boundary-count discrepancy](#mirror-arc-octant-boundary-clock-zero-poles), set $\alpha=1/4$, let $\rho_1$ be the first positive-ordinate zeta zero, and put $s_0=\rho_1/2$. Define $G(s)=(F(s)-1)/s-1/[\pi(s-1)]$. Its residue at $s_0$ is

$$
R=\frac{\zeta(s_0)L(s_0,\chi_4)}
 {2s_0(1+2^{-s_0})\zeta'(\rho_1)} .
$$

At 160-bit ball precision, $0.12418987072<|R|<0.12418987074$. For reproduction, enclose the first positive zero with FLINT and expand $\zeta(\rho_1+t)$ there. The real part of the linear coefficient lies in $(0.78329,0.78330)$, certifying a simple zero. Evaluate $L(s,\chi_4)=4^{-s}[\zeta(s,1/4)-\zeta(s,3/4)]$ using the two Hurwitz zeta values. The residue has real part in $(0.09354240,0.09354242)$ and imaginary part in $(-0.08168809,-0.08168806)$. Its conjugate is the residue at the conjugate point.

For $E(x)=C(x)-x/\pi$ one has $\limsup E(x)/x^\alpha\ge |R|$ and $\liminf E(x)/x^\alpha\le-|R|$. If the upper limit were smaller, choose $0<c<|R|$ above that limit. The function $cx^\alpha-E(x)$ is eventually nonnegative. Modify it on a bounded interval to make it everywhere nonnegative, which adds an entire function to its Mellin transform. The resulting transform agrees on $\Re s>1$ with $c/(s-\alpha)-G(s)$ plus an entire function. It extends analytically along the real interval $s>\alpha$, including the point $s=1$ where the main term has canceled. Landau's lemma for nonnegative Mellin integrals says that a finite abscissa of convergence is a real singularity. The integral therefore converges at every real $\sigma>\alpha$. Positivity gives $|M(\sigma+i\Im s_0)|\le M(\sigma)$. Multiply by $\sigma-\alpha$ and let $\sigma\downarrow\alpha$. The left side tends to $|R|$ and the right side to $c$, since $G$ is regular at the real point $\alpha$. This contradiction proves the upper-limit bound. Using $cx^\alpha+E(x)$ gives the lower-limit bound. These estimates concern arbitrarily large denominator cutoffs and do not locate an extremum at a prescribed finite cutoff.

<a id="mirror-arc-octant-window-zero-budget"></a>

**Which zero frequencies of the rational clock inventory survive an observer's finite scale window?** `MODEL` In the [boundary clock count](#mirror-arc-octant-boundary-clock-zero-poles), let $u$ be an offset of the logarithmic denominator cutoff. For a probability measure $\mu$ supported on $[-A,A]$, put $C_\mu(X)=\int C(Xe^u)\,d\mu(u)$, with $C(x)=0$ for $x<1$. The raw inventory $C$ records readings by least denominator. The observer then averages counts at shifted cutoffs. For example, concentrating the window at $\log 2$ moves the raw first jump at $X=5$ to $X=5/2$ in the processed count.

`ARGUED` Set $K(s)=\int e^{su}\,d\mu(u)$. A change of variables shows that $\int_1^\infty C_\mu(X)X^{-s-1}dX$ differs from $K(s)(F(s)-1)/s$ by an entire function. The adjustment of the lower limit involves only a bounded count on $[e^{-A},e^A]$. The linear term becomes $K(1)X/\pi$. A pole at $\rho/2$ can disappear completely only if the zero order of $K$ there is at least the multiplicity of $\rho$.

We have $K(0)=1$ and $|K(s)|\le e^{A|\Re s|}$. If $n_K(R)$ counts disk zeros with multiplicity, Jensen's formula at radius $eR$ gives $n_K(R)\le 2eAR/\pi$, since $\log(eR/R)=1$ and the circular mean of $|\cos\theta|$ is $2/\pi$. Let $N(T)$ count positive nontrivial Riemann zero ordinates through height $T$ with analytic multiplicity. The corresponding half-zeros and their conjugates fit in the disk of radius $R=(T+1)/2$. To cancel every one requires

$$
A\ge \frac{2\pi N(T)}{e(T+1)}.
$$

By the Riemann–von Mangoldt count, the right side is asymptotic to $(\log T)/e$. Every fixed window therefore leaves infinitely many poles, and the discrepancy about its own linear baseline still cannot be $o(X^{1/4})$.

A finite prescribed frequency list does admit an explicit positive filter. For each positive ordinate $\gamma$ take $a=\pi/\gamma$ and give the offsets $u=+a,-a$ probabilities proportional to $e^{-a/4}, e^{a/4}$ respectively. The transform $\cosh((s-1/4)a)/\cosh(a/4)$ has simple zeros at both $s=1/4\pm i\gamma/2$. Convolve the two-point windows once per listed multiplicity. The resulting half-width $\sum_{0<\gamma\le T}\pi/\gamma$ is asymptotic to $(\log T)^2/4$ by partial summation. This finite filter uses an externally selected zero catalogue. The original boundary count uses only rational paths.

<a id="mirror-arc-octant-optimal-one-frequency-window"></a>

**To erase just one specified zero frequency, how far across phase must a positive memory window extend?** `MODEL` Use a probability measure $\mu$ on $[-A,A]$ for the [logarithmic denominator-cutoff window](#mirror-arc-octant-window-zero-budget), with transform $K(s)=\int e^{su}d\mu(u)$. Fix $\gamma>0$, set $\alpha=1/4$ and $\tau=\gamma/2$. To erase a pole of order $m$ at $\alpha+i\tau$ requires a zero of $K$ there of order at least $m$.

`ARGUED` The least possible half-width is exactly $A=m\pi/\gamma$. At this width the optimal probability measure for the centered interval is unique. On the $m+1$ equally spaced nodes $u_k=-A+k\pi/\tau$ for $0\le k\le m$, its masses are proportional to $\binom{m}{k}e^{-\alpha u_k}$.

Tilt the measure by $e^{\alpha u}$ to obtain a positive measure $\nu$. The zero condition is equivalent to $\int P(u)e^{i\tau u}d\nu(u)=0$ for every polynomial $P$ of degree less than $m$. If $2A<m\pi/\tau$, shift the phase of $\cos(\tau u+\theta)$ so that it has at most $m-1$ interior zeros and is nonzero at both endpoints. Put a simple root of a real polynomial $P$ at each interior zero, with no other roots, and choose its sign so that $P(u)\cos(\tau u+\theta)\ge0$. Its integral must vanish, so the measure is supported on the interior zeros. On at most $m-1$ nodes one can interpolate a polynomial of degree less than $m$ isolating each node. The complex moment conditions then force every mass to vanish, contrary to the positive total mass.

At equality, choose the phase so that both endpoints are zeros. There are exactly $m-1$ interior zeros, and the same polynomial test restricts the measure to the full set of $m+1$ nodes. The complex conditions reduce to $\sum_k(-1)^k\nu(\{u_k\})u_k^j=0$ for $0\le j<m$. The Vandermonde matrix has rank $m$, and the $m$th finite difference annihilates every polynomial of degree below $m$. Hence the solutions are exactly the multiples of the binomial weights. Undoing the exponential tilt and normalizing gives the claimed probability measure. Its transform has exactly the required zero order $m$.

## Recovering the observation settings from endpoint clocks

<a id="mirror-arc-octant-two-endpoint-clocks"></a>

**Can a second destination identify the pivot from elapsed time alone?** `MODEL` Label the three orthogonal axis endpoints in the octant of §30.7. Prepare the same pivot $w=(x,y,z)$ twice in the [constant-speed experiment](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-octant-recover-two-leg-lengths). Start both journeys at $e_1$ and stop the clocks at $e_2$ and $e_3$, respectively. Traverse each short arc at the same known angular speed $\omega>0$ without waiting. Subtract the direct angle from the two readings to obtain $p=\omega T_{12}-\pi/2$ and $q=\omega T_{13}-\pi/2$. For example, $(2,2,1)/3$ and $(22,142,31)/147$ both give $\sin p=1/9$. The second reading gives $\sin q=(2\sqrt{10}-2)/9<1/2$ for the first pivot and $\sin q>9/10$ for the second. Both follow from $\sin q=\sqrt{y^2+x^2z^2}-xz$, using $y-xz>9/10$ for the lower bound.

`ARGUED` The possible readings fill the closed triangle $p,q\ge0,\ p+q\le\pi/2$. Each point of this triangle identifies one ordered pivot. Put $t=\arccos x$. The two sums of arc lengths give $y=\sin(t-p)$ and $z=\sin(t-q)$. For $t>0$, dividing $(y,z)$ by $\sin t$ gives a point on the unit quarter circle,

$$
(\cos p-u\sin p,\ \cos q-u\sin q),\qquad u=\cot t.
$$

The triangle inequality gives $p,q\ge0$, and each leg is at most $\pi/2$, so $p,q\le\pi/2$. Both coordinates above are nonnegative and bounded above by $\cos p,\cos q$, respectively. Thus $\cos^2p+\cos^2q\ge1$, or $p+q\le\pi/2$. Conversely, take a nonzero pair in this triangle. Increase $u$ from zero until either coordinate first reaches zero. The initial distance from the origin is at least one. At the end the remaining coordinate is at most one. The distance decreases strictly along every nondegenerate segment of this construction. If a coordinate starts at zero, the starting point itself lies on the unit circle. The unique intersection determines $u$, hence $t$ and the pivot $(\cos t,\sin(t-p),\sin(t-q))$. The reading $(0,0)$ selects $w=e_1$, since $t>0$ would make both circle coordinates equal to one. This reconstruction changes a physical destination in a fixed frame between preparations. Its measured quantities are the angular lengths of the routes.

<a id="mirror-arc-octant-self-calibrating-clock-triad"></a>

**How many journeys determine the pivot when the angular speed also needs calibration?** `MODEL` Prepare the same pivot in the [fixed octant](#mirror-arc-octant-two-endpoint-clocks) on every run. All short arcs share one unknown constant angular speed $\omega>0$. Start the clock at departure, stop it at arrival, and allow no waiting. For two positive durations $T_{12},T_{13}$, the full interval of compatible speeds is

$$
\max\!\left\{\frac{\pi}{2T_{12}},\frac{\pi}{2T_{13}}\right\}
\ \le\ \omega\ \le\ \frac{3\pi}{2(T_{12}+T_{13})}.
$$

Substitute $p=\omega T_{12}-\pi/2$ and $q=\omega T_{13}-\pi/2$ in the triangle of admissible readings. The longer duration can be at most twice the shorter one. A ratio of two leaves a unique speed, while a smaller ratio gives a positive-length interval. For two identical readings $T$, the endpoint preparations of the interval are $e_1$ and $(0,1,1)/\sqrt2$, respectively.

`ARGUED` Measure the remaining duration $T_{23}$ as well. For $\{i,j,k\}=\{1,2,3\}$ put $u_i=(T_{ij}+T_{ik}-T_{jk})/2$. These are the single-leg times from the axis endpoints to the common pivot. The readings can be realized exactly when the $u_i$ are nonnegative, at least one is positive, and their maximum is at most the sum of the other two. Both the speed and the ordered pivot are then unique.

Indeed, put $M=\max_i u_i>0$ and solve $\sum_i\cos^2(\omega u_i)=1$ on $0<\omega\le\pi/(2M)$. The left side decreases strictly from $3$, since at least one summand decreases strictly in the interior. At the right endpoint a maximal leg contributes zero. The remaining two terms have sum at most one exactly when $\pi(u_j+u_k)/(2M)\ge\pi/2$. This is the stated triangle inequality, with equality allowing a root at the endpoint. The root gives a nonnegative unit vector with components $w_i=\cos(\omega u_i)$. Retracing its arcs recovers all three durations. For example, $(u_1,u_2,u_3)=(0,a,a)$ with $a>0$ yields speed $\pi/(2a)$ and pivot $e_1$. This calibration uses the common-speed and no-waiting conditions on the three separate journeys.

<a id="mirror-arc-octant-best-clock-pair"></a>

**If only two of the three journeys can be timed precisely, which pair resolves nearby pivots best?** `MODEL` In the [two-clock experiment](#mirror-arc-octant-two-endpoint-clocks), take an interior pivot $w=(w_1,w_2,w_3)$ and set $a_i=\arccos w_i$. Use area on the unit sphere for the input and Euclidean area in the plane of the two measured angles for the output. For common start $e_i$, compare the local area factors $J_i$ of the maps $w\mapsto(a_i+a_j,a_i+a_k)$. All three angles have the same units and resolution. An initial scan that ranks the durations suffices to select two for precision timing.

`ARGUED` Choose the axis with smallest coordinate $w_i$ as the common start, or equivalently keep the two longest routes. This maximizes $J_i$. The chosen factor satisfies $J_i\ge\sqrt3/2$ throughout the open octant. Its global minimum occurs precisely at $w=(1,1,1)/\sqrt3$.

Put $s_i=\sqrt{1-w_i^2}$, $r_i=w_i s_i$ and $S=s_1s_2s_3$. The spherical gradients $g_i=\nabla a_i=-(e_i-w_i w)/s_i$ have unit length. In cyclic order, $w\cdot(g_j\times g_k)=w_i/(s_j s_k)=r_i/S$. The measured gradients are $g_i+g_j$ and $g_i+g_k$. Expanding their cross product and taking its magnitude gives

$$
J_i=\frac{r_j+r_k-r_i}{S}.
$$

The numerator is positive because $r_j>w_jw_i$ and $r_k>w_kw_i$, while $w_j+w_k\ge s_i$. Also $r_i^2-r_j^2=(w_i^2-w_j^2)w_k^2$. Subtracting twice the smallest $r_i$ therefore maximizes $(\sum_\ell r_\ell-2r_i)/S$.

For the uniform bound, follow the three tangent unit vectors $g_i$ in cyclic order. Each consecutive dot product is $-w_jw_k/(s_js_k)<0$ and each oriented cross product is positive. The three angular gaps thus lie between $\pi/2$ and $\pi$ and sum to $2\pi$. Their supplements are acute, sum to $\pi$, and have sines $r_i/S$. The largest supplement is at least $\pi/3$, so its sine is at least $\sqrt3/2$. The optimal $J_i$ adds the two largest sines and subtracts the smallest, proving the bound. Equality forces all three supplements to equal $\pi/3$, hence all three coordinates are equal. This measures the local ability of the two clock readings to resolve a small area of preparations.

<a id="mirror-arc-octant-clock-handedness"></a>

**Can a gate sweep distinguish a mirror when the starting tick is unknown?** `MODEL` Keep the octant pivot $w=(x,y,z)$ fixed and use the [bilateral gate $30030$](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-cyclic-spin-clock) of §38.18 on the endpoint settings alone. Its action $v\mapsto b v\bar b$, with $b=(1+i+j+k)/2$, cycles the oriented axes $i,j,k$ to $j,k,i$. Starting with endpoints $(i,j)$ produces the readings $T_{12},T_{23},T_{31}$ in that order. Prepare the original pivot on each run. Assume common speed $\omega>0$ and a shared delay $\lambda$, so $T_{ij}=\lambda+(a_i+a_j)/\omega$ with $a_i=\arccos w_i$. Erase the starting tick and retain the forward direction of the scan. Rotating the pivot together with the apparatus preserves all pairwise angles and would define a different experiment.

`ARGUED` Given successive readings $A,B,C$, take the sign of $(A-B)(B-C)(C-A)$. This is exactly the sign of $(x-y)(y-z)(z-x)$. Indeed, at the specified start the differences are $(a_1-a_3)/\omega,(a_2-a_1)/\omega,(a_3-a_2)/\omega$, and arccosine decreases strictly throughout the octant. A cyclic change of starting tick, a common additive delay and a positive rescaling all preserve the sign. Exchanging any two axes reverses it. Distinct coordinates therefore allow mirror discrimination. If two coordinates coincide, the mirror candidates have identical sets of cyclic records. If the scan direction is also erased, the cyclic orders and their reverses include all permutations, and the timing record loses this handedness information.

For a given preparation and a candidate obtained by exchanging two axes, measured with the same calibration, put $\delta=\min_{i<j}|a_i-a_j|/\omega$. The distance between the two sets of cyclic records in the maximum norm is exactly $\delta$. One set consists of the even permutations of the duration triple and the other of the odd permutations. Each comparison across sets is a transposition of two entries, and its maximum component difference is their separation. Exchanging the nearest pair attains the minimum. With per-tick absolute error at most $\epsilon$, discrimination on every trial is therefore guaranteed exactly when $2\epsilon<\delta$. At equality the midpoint of a closest pair is an admissible report for both.

<a id="mirror-arc-octant-unknown-common-offset"></a>

**Can one direct run calibrate a common timing delay as well?** `MODEL` In the [three-pair clock experiment](#mirror-arc-octant-self-calibrating-clock-triad), write $a_i=\arccos w_i$. The three readings are $T_{ij}=\lambda+(a_i+a_j)/\omega$, with unknown speed $\omega>0$ and a common additive delay $\lambda\ge0$ on each run. Even for the known pivot $(1,1,1)/\sqrt3$, three identical positive readings allow a continuum of speed and delay pairs. Make one further run along a direct short arc between axis endpoints to record $T_0=\lambda+\pi/(2\omega)$.

`ARGUED` Put $d_{ij}=T_{ij}-T_0$ and $v_i=(d_{ij}+d_{ik}-d_{jk})/2$. The spherical triangle inequality requires all $d_{ij}\ge0$ with at least one positive value. Every such triple of differences uniquely determines the preparation and speed. The remaining condition on the original readings for a nonnegative delay is exactly $T_0\ge\pi/(2\omega)$, in which case $\lambda=T_0-\pi/(2\omega)$.

To find the speed, put $M=\max_i|v_i|$ and solve on $0<s\le\pi/(4M)$ for

$$
\sum_i\sin(2s v_i)=1 .
$$

Indeed, $v_i=(a_i-\pi/4)/\omega$, and the equation expresses $\sum_i\cos^2(\pi/4+s v_i)=1$. If all differences vanished, all three angles would equal $\pi/4$ and their squared cosines would sum to $3/2$. If all $v_i$ are nonnegative with some positive entry, the left side increases strictly from zero and reaches at least one at the right endpoint. If one entry is negative, the pair sums $v_i+v_j=d_{ij}\ge0$ give the ordered form $(-a,b,c)$ with $0<a\le b\le c=M$. When $b=a$, the sum reduces to $\sin(2sc)$ and reaches one at the endpoint. When $b>a$, the endpoint value exceeds one. Dividing the derivative in the interior by $2\cos(2sa)>0$ gives

$$
-a+b\frac{\cos(2sb)}{\cos(2sa)}+c\frac{\cos(2sc)}{\cos(2sa)} .
$$

Both ratios decrease with $s$, since $h\tan(2sh)>a\tan(2sa)$ for $h>a$. The sum of sines can therefore turn from increasing to decreasing at most once. Starting at zero and ending above one, it crosses one exactly once. This root is $\omega$. Each angle $\pi/4+\omega v_i$ belongs to $[0,\pi/2]$, and its cosine recovers the corresponding coordinate of the pivot. The direct run and all three detours must share the additive delay for this calibration.

<a id="mirror-arc-native-octahedron-clock-field"></a>

**If all twelve orthogonal arcs give the same duration, which local clock fields can the observation exclude?** `MODEL` Use the six signed axis endpoints $\pm e_i$ accessible in §38.18. Traverse the short great-circle arcs between adjacent axes at a known angular speed $\omega>0$. On each arc the device returns $T=\lambda+\omega^{-1}\int L(v)\,d\ell$, with a common instrumental delay $\lambda$ and a positive local clock weight $L$. First take $L(v)=c+b\cdot v+v^{\mathsf T}Qv$ with $Q$ real, symmetric and trace-free. This convention accounts for the constant term once. Interpreting such a device as a proper-time clock requires a spacetime metric and a coupling to the clock.

`ARGUED` For each $i<j$ traverse the four arcs $v=\sigma e_i\cos t+\tau e_j\sin t$ for $0\le t\le\pi/2$ and $\sigma,\tau\in\{-1,1\}$. Integration gives

$$
\omega(T_{ij}^{\sigma\tau}-\lambda)=
\frac{\pi c}{2}+\sigma b_i+\tau b_j+
\frac{\pi}{4}(Q_{ii}+Q_{jj})+\sigma\tau Q_{ij}.
$$

Let $M_{ij}$ be the average of the four durations in a coordinate plane, and let $\bar M$ average the three plane means. Averaging the durations with weights $\sigma,\tau,\sigma\tau$, respectively, and multiplying by $\omega$ yields $b_i,b_j,Q_{ij}$. For the omitted axis $k$ one gets $Q_{kk}=4\omega(\bar M-M_{ij})/\pi$. Finally $\bar M=\lambda+\pi c/(2\omega)$. The twelve arcs therefore identify the linear part and the full trace-free quadratic part. Each $b_i$ is measured in two different planes. Equality of these three pairs gives all linear consistency conditions, since the inversion then reproduces every sign component of the data. Equal durations on all arcs force $L$ to be constant within this model.

A cubic term changes the inference. Take $L(v)=c+\epsilon v_1v_2v_3$, where $c>|\epsilon|/(3\sqrt3)$ ensures positivity everywhere. All twelve arcs lie in coordinate planes and give the same direct reading for every $\epsilon$. Now travel from $e_1$ to $e_2$ through $w_\pm=(1,1,\pm1)/\sqrt3$ on two routes of equal angular length. The cubic monomial on the first upper arc is $\cos t\,\sin^2t/2$ up to $t=\arccos(1/\sqrt3)$. The second arc contributes equally, and reflection below the base plane reverses both signs. The upper duration minus the lower duration is therefore $4\sqrt6\,\epsilon/(27\omega)$. These two detours provide a separate test beyond the twelve reference arcs.

## Clock fields on octants and orthogonal cuts

<a id="mirror-arc-octahedron-cubic-clock-kernel"></a>

**Which cubic clock fields escape all twelve native orthogonal arcs?** `MODEL` In the [twelve-arc experiment](#mirror-arc-native-octahedron-clock-field), let $L$ be the restriction to the sphere of a real polynomial of degree at most three. Keep the angular speed known. Using $\sum_i x_i^2=1$, write the odd part uniquely as a homogeneous cubic

$$
\sum_i A_i x_i^3+\sum_{i\ne j}B_{ij}x_i x_j^2 + Cx_1x_2x_3 .
$$

The values of a homogeneous polynomial on the unit sphere determine it on every ray. Averaging the four signs in plane $ij$ against the odd sign components gives only $(2A_i+B_{ij})/3$ and $(2A_j+B_{ji})/3$ in angular integral units. Indeed, $\int_0^{\pi/2}\cos^3t\,dt=2/3$ and $\int_0^{\pi/2}\cos t\sin^2t\,dt=1/3$. The three planes supply six independent odd readings. The invisible odd part is therefore precisely the span of

$$
f_i(x)=3x_i^3-2x_i\quad(1\le i\le3),\qquad g(x)=x_1x_2x_3 .
$$

`ARGUED` Take the route from $e_1$ through $(1,1,1)/\sqrt3$ to $e_2$ and apply coordinate signs $(h_1,h_2,h_3)$ to the entire route. On the original route the integrals of $(f_1,f_2,f_3,g)$ are $(U,U,V,W)$, where

$$
U=-1/\sqrt2+4/(3\sqrt6),\qquad
V=-\sqrt2+4/(3\sqrt6),\qquad W=2\sqrt6/27 .
$$

The first leg has coordinates $(\cos t,\sin t/\sqrt2,\sin t/\sqrt2)$ for $0\le t\le a=\arccos(1/\sqrt3)$. Interchanging the first two coordinates gives the integral on the other leg. Applying the signs multiplies the four columns by $h_1,h_2,h_3,h_1h_2h_3$. With a calibrated delay, use the four sign choices of positive product. Their three sign columns and their constant column are mutually orthogonal, and all four displayed integrals are nonzero.

With unknown delay, the twelve equal-length reference arcs also allow an increment $d$ in $c$ accompanied by an increment $-\pi d/(2\omega)$ in $\lambda$. Each new route has length $2a$, so a nonzero $d$ contributes the nonzero common term $(2a-\pi/2)d/\omega$ to its reading. Add the sign choice $(-1,-1,-1)$. Taking $(+++),(+--),(-+-),(--+)$ as the first four rows, then the fifth row, the five columns $(1,h_1,h_2,h_3,h_1h_2h_3)$ have determinant of magnitude $32$. This recovers the delay and the entire field. The counts of four and five extra scalar readings are minimal for fixed route designs. The kernel after the twelve observations has dimension four or five, respectively, and each added integral removes at most one dimension. Small perturbations about a strictly positive constant field and positive delay preserve feasibility, so positivity also admits this dimension bound.

<a id="mirror-arc-klein-clock-order-crossings"></a>

**How many pairs of clock readings must meet along a loop with reversed endpoint labels?** `MODEL` Use the [Klein seam of §30.8](https://github.com/the-omega-institute/trureturing-books/blob/a5fbaa9e7fbd7b4efe87347e1d5a3c6f9ade29f1/books/quantum-geometry/en/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md) for a frame experiment. Prepare a continuous octant pivot $w(t)$ on one unfolded traversal $0\le t\le1$. Specify a permutation $\sigma$ of the three axis labels at the seam and require $w(1)=\sigma w(0)$, with distinct initial coordinates. At each location retain the three pairwise journey times in the [cyclic gate order](#mirror-arc-octant-clock-handedness). The three runs at a location share a positive speed and an additive delay. Both may vary with location. The label permutation is a specified gluing rule for this experiment. Recovering a full Euclidean tiling from a cell as discussed in [§30.9](https://github.com/the-omega-institute/trureturing-books/blob/a5fbaa9e7fbd7b4efe87347e1d5a3c6f9ade29f1/books/quantum-geometry/en/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md) requires a further unfolding map.

`ARGUED` Compare the rank orders of the initial and final coordinates. Every label pair that reverses order must have equal coordinates somewhere on the traversal. The two timed journeys sharing the remaining axis then give equal readings, and equality of those readings implies equality of the coordinates. Count a triple coincidence as three pairs. The minimum possible number of pairwise meetings is exactly the number of inversions between the endpoint orders. Continuity of $w_i(t)-w_j(t)$ gives the lower bound. To attain it, normalize the chord $(1-t)w(0)+t\,\sigma w(0)$ to the unit sphere. The common positive denominator preserves all signs. Each numerator difference is affine, so each inverted pair meets exactly once and every other pair stays separated.

For example, start at $w(0)=(2,3,6)/7$ and exchange the first and third axes at the seam. Along the normalized chord three distinct pairs of clocks meet at $t=1/4,1/2,3/4$, respectively. Exchanging adjacent ranks forces only one meeting. Across a reversing seam, the change in sign detects an odd permutation of the endpoint ordering even with unknown starting tick. If pairwise meetings are finite and each pair crosses at its meeting, their count by pair is odd. The endpoint sign test also applies when a pair coincides on an interval. Performing the exchange twice restores the endpoint ordering. Intermediate meetings can still be detected in the record along the traversal.

<a id="mirror-arc-all-orthogonal-clock-triads"></a>

**How much can a local clock vary if one orthogonal step and two orthogonal steps have equal budgets?** `MODEL` Take a continuous positive clock weight $L$ on the unit sphere. Between signed orthogonal endpoints $x,y$, let the short great-circle arc give $I(x,y)=\int_x^y L\,d\ell$. First keep the endpoints at the north and south poles. With $L(v)=1+\eta v_1v_3$ and $0<|\eta|<2$, the perturbation on the meridian of longitude $\phi$ integrates to $\eta\cos\phi\int_0^\pi\sin t\cos t\,dt=0$. Every meridian reads $\pi$, while at $t=\pi/4$ its local clock weight is $1+\eta\cos\phi/2$, which depends on the path.

Now allow every signed orthogonal triad $x,y,z$. Compare the direct reading $A=I(x,y)$ with the two-step reading $(B+C)/2$, where $B=I(y,z)$ and $C=I(z,x)$. The direct route covers one quarter circle and the detour covers two. The normalization divides the detour integral by two to express it on the direct route’s reference angle. A separate motion-only clock can implement this comparison by accumulating $L\,dt$. Traverse the direct arc at constant speed $v$ and the detour at $2v$ with no stops. The laboratory travel durations agree and these clocks accumulate $A/v$ and $(B+C)/(2v)$. Multiplication by the common $v$ gives the stated comparison. Impose the same convention in every frame and ordering.

`ARGUED` Exact equality in every comparison forces $L$ to be constant. Cycling the direct edge around an orthogonal triangle shows that its three edge integrals are equal. The triangle $(-x,y,z)$ shares edge $yz$, giving $I(x,y)=I(y,-x)$. Consequently the four consecutive quarter-circle integrals on any great circle agree. Moving the starting point preserves the equality, so each integral equals one quarter of the full circle integral. Differentiating with respect to the moving start $t$ gives $L(\gamma(t+\pi/2))=L(\gamma(t))$. Any two points have a common orthogonal unit vector, proving constancy over the sphere.

If all comparisons have absolute error at most $\epsilon$ and $L$ is $K$-Lipschitz for spherical distance, then $\sup L-\inf L\le4\sqrt{8K\epsilon/3}$. Each edge integral differs from its triangle mean by at most $2\epsilon/3$. Comparing two triangles across their common edge bounds the difference of adjacent quarter-circle integrals by $b=8\epsilon/3$. Their four cyclic differences from any chosen one are bounded by $0,b,2b,b$. The sliding quarter-circle integral $F(t)$ therefore stays within $b$ of one quarter of the full circle integral. Its derivative $F'(t)=L(\gamma(t+\pi/2))-L(\gamma(t))$ is $2K$-Lipschitz. A centered difference of half-width $h$ gives $|F'(t)|\le b/h+Kh$. Take $h=\sqrt{b/K}$ and compare twice through a common orthogonal point. For zero $K$ or zero $\epsilon$, use constancy or the exact argument above.

The square-root exponent is sharp. At a point $p$ center a cap weight $L=1+K\max(0,r-\operatorname{dist}(v,p))$, with $0<r<\pi/4$. Its oscillation is $Kr$. Any great circle intersects the supporting cap in angular length at most $2r$, since along that circle $p\cdot\gamma(t)=a\cos(t-t_0)$ with $0\le a\le1$. Every arc perturbation is thus in $[0,2Kr^2]$, and all comparison errors are at most $2Kr^2$. This establishes the stability scale accessible to an all-frame experiment. Giving the weight a physical interpretation as a regional clock rate requires a clock model and spacetime metric.

<a id="mirror-arc-polar-clocks-eleven-readings"></a>

**If the clock can travel only between antipodal poles, how many pole settings reveal a nonuniform field?** `MODEL` In the [fixed-pole budget experiment](#mirror-arc-all-orthogonal-clock-triads), take $L(v)=c+b\cdot v+v^{\mathsf T}Qv$ with $Q$ symmetric and trace-free. Allow an independent instrumental offset on each polar axis $n$. A meridian has $\gamma(t)=n\cos t+u\sin t$ for unit $u\perp n$ and $0\le t\le\pi$. In calibrated angular integral units the report is

$$
T_n(u)=a_n+\pi c+2b\cdot u+\frac{\pi}{2}(n^{\mathsf T}Qn+u^{\mathsf T}Qu).
$$

Here $\int_0^\pi\sin t\,dt=2$, the two squared terms both integrate to $\pi/2$, and the mixed term integrates to zero.

`ARGUED` Even with every meridian on each polar axis, one or two axes can miss a nonconstant field. Three pairwise nonparallel axes suffice. If a reading is independent of $u$ at one pole, comparing $u$ and $-u$ forces $b$ to be parallel to $n$. The restriction of the quadratic form to $n^\perp$ is a scalar multiple of the squared norm. Two distinct axes already force $b=0$. Their planes give the same scalar $q$ on their common line. The homogeneous quadratic $v^{\mathsf T}Qv-q\|v\|^2$ vanishes on both planes and is a scalar multiple of $(n_1\cdot v)(n_2\cdot v)$, since each plane's linear equation divides it. The product really is invisible to meridian differences at these two poles. Adding a sufficiently large constant gives a positive field, and removing the trace changes only the constant term. A third distinct linear factor forces the residual quadratic to vanish, so $Q=0$.

With independent unknown offsets at each pole, a fixed design needs exactly **eleven** meridian reports to identify the eight anisotropic components. Take the coordinate axes and the following rational unit midpoints in their respective equatorial planes.

| Polar axis | Meridian midpoints $u$ | New components from within-axis differences |
|---|---|---|
| $e_1$ | $\pm e_2,\ \pm e_3,\ (3e_2+4e_3)/5$ | $b_2,b_3,\ Q_{22}-Q_{33},\ Q_{23}$ |
| $e_2$ | $\pm e_1,\ e_3,\ (3e_1+4e_3)/5$ | $b_1,\ Q_{11}-Q_{33},\ Q_{13}$ |
| $e_3$ | $(3e_1+4e_2)/5,\ (3e_1-4e_2)/5$ | $Q_{12}$ |

Opposite midpoints give the linear terms by subtraction. After the known linear terms are removed, axis differences give diagonal differences and the oblique midpoint retains a nonzero cross coefficient. The last two midpoints differ in a single sign. Subtracting the known linear difference leaves the final cross term. The trace condition then recovers all diagonal entries. If $N$ reports use $r$ axes, eliminating their independent offsets leaves at most $N-r$ linear constraints. At least three axes are necessary, and there are $3+5=8$ anisotropic components, hence $N\ge11$. Small perturbations of a strictly positive constant field remain positive, preserving the dimension lower bound.

## Angular weights and cancellation of the first zero pair

<a id="mirror-arc-octant-angular-clock-hecke"></a>

**When the same rational clocks are weighted by direction, which Riemann frequencies can survive?** `MODEL` In the [boundary inventory at reduced denominator $q$](#mirror-arc-octant-boundary-clock-zero-poles), each reading gives a positive-quadrant point $(a,b)/q=(\cos\alpha,\sin\alpha)$ with $a,b>0$. The inventory includes the exchanged legs. Weighting by $\cos(2\alpha)$ changes sign under the exchange, so the entire channel vanishes at each $q>1$. Instead weight by $\cos(4k\alpha)$ for an integer $k\ge1$. Denote the sum at that denominator by $M_k(q)$ and set $M_k(1)=1$. For instance, $M_1(5)=-1054/625$ and $M_1(13)=-478/28561$.

`ARGUED` On the principal ideals of the Gaussian integers put $\psi((z))=(z/|z|)^{8k}$. A unit multiple of the generator gives the same value. Write $L_{\mathbb Q(i)}(s,\psi)$ for its Hecke series. Then for $\Re s>1$,

$$
\sum_{q\ge1}\frac{M_k(q)}{q^s}
=\frac{L_{\mathbb Q(i)}(s,\psi)}{(1+2^{-s})\zeta(2s)} .
$$

A primitive Pythagorean direction is represented by the Gaussian square $z^2/|z|^2$, rotated into the first quadrant by a Gaussian unit. Its fourth angular harmonic removes the choice of unit. For a split prime $p=\pi_p\bar\pi_p\equiv1\bmod4$, primitivity requires the entire prime power to lie on one side. Writing $h=\psi((\pi_p))$ and $X=p^{-s}$, the local factor counting both choices is

$$
1+\sum_{n\ge1}(h^n+\bar h^n)X^n
=\frac{1-X^2}{(1-hX)(1-\bar hX)}.
$$

At a denominator with several split primes, select a side independently for each and pair conjugate terms. This gives the cosine sum over the ordered boundary points. An inert prime has ideal norm $p^2$, so its factor cancels against $1-p^{-2s}$. At the ramified prime generated by $1+i$, the character equals one, and $(1-2^{-2s})/(1+2^{-s})$ cancels its factor. The angular character here is $\Xi_{2k}$ in the standard notation. [Rudnick and Waxman, §4.1](https://arxiv.org/pdf/1705.07498)

The book's classical RH places the candidate $s_0=\rho/2$ on $\Re s_0=1/4$. If $\rho$ has multiplicity $m$ and the angular numerator vanishes to order $h_0$ at $s_0$, taking $h_0=0$ for a nonzero value, the pole has order $\max(m-h_0,0)$, with zero denoting a regular point. Indeed, $1+2^{-s_0}$ is nonzero. Determining the numerator order requires information about this angular character. It is an additional test introduced by the directional observation.

<a id="mirror-arc-octant-angular-first-zero"></a>

**Does the four-angle channel retain the first pair of Riemann zeros?** `ARGUED` Take $k=1$ in the [directionally weighted boundary inventory](#mirror-arc-octant-angular-clock-hecke). Put $s_0=\rho_1/2$, where $\rho_1$ is the first nontrivial zero with positive ordinate. Direct evaluation gives

$$
1.02233754279<|L_{\mathbb Q(i)}(s_0,\psi)|<1.02233754280 .
$$

The channel therefore retains this simple zero of the denominator as a pole. The Mellin transform $G_1(s)$ of the cumulative four-angle readings has a residue at $s_0$ of magnitude between $0.06414186754$ and $0.06414186756$. The negative ordinate carries the conjugate residue.

For a computation by complete lattice shells, put $a_n=\tfrac14\sum_{x^2+y^2=n}\Re\bigl((x+iy)^8\bigr)$ and $\Theta(t)=\sum_{n\ge1}a_ne^{-\pi nt}$. The Fourier transform of a Gaussian times the degree-eight harmonic polynomial has phase $i^{-8}=1$. Poisson summation on the square lattice gives $\Theta(t)=t^{-9}\Theta(1/t)$. Splitting the Mellin integral at $t=1$ expresses $\pi^{-(s+4)}\Gamma(s+4)L_{\mathbb Q(i)}(s,\psi)$ as

$$
\sum_{n\ge1}a_n\int_1^\infty e^{-\pi nt}\bigl(t^{s+3}+t^{4-s}\bigr)\,dt .
$$

On $\Re s=1/4$, both powers have magnitude at most $t^4$. Each integer horizontal coordinate admits at most two vertical coordinates, so $|a_n|\le2n^5$. Use $t^4\le e^{4(t-1)}$. The ratio of successive shell bounds is less than $1/10$ from $n=21$ onwards, giving a tail of magnitude less than $(40/9)21^5e^{-21\pi}/(21\pi-4)<6.53\cdot10^{-24}$ beyond $n=20$.

Use a 180-bit ball enclosure of the first zero. Evaluate each finite integral as $(\pi n)^{-u}\Gamma(u,\pi n)$ with $u=s+4$ or $5-s$. Add the tail error to both real and imaginary parts before multiplying by $\pi^{s+4}/\Gamma(s+4)$. The real part of the angular numerator is in $(0.29397865248,0.29397865250)$ and its imaginary part in $(-0.97915810945,-0.97915810943)$. Dividing by $2s_0(1+2^{-s_0})\zeta'(\rho_1)$ gives the stated residue, using the [derivative check at the first zero](#mirror-arc-octant-two-sided-first-zero-bound) for simplicity. Noncancellation here follows from an enclosure at the individual point.

<a id="mirror-arc-octant-positive-angular-first-null"></a>

**Can every direction keep at least one percent weight while the first pair of poles disappears?** `MODEL` Keep the [primitive rational boundary points](#mirror-arc-octant-angular-clock-hecke) and change the weight of each direction in the count. Put $\theta=4\alpha$. Use an even real angular weight of mean one, $w(\theta)=1+\sum_{k=1}^d c_k\cos(k\theta)$. Let $R_{j,k}$ be the cumulative-count Mellin residue of the $k$th cosine channel at $s_j=\rho_j/2$. The index $k=0$ denotes the unweighted count, and the $\rho_j$ are ordered by positive ordinate. The new residue is $R_{j,0}+\sum c_k R_{j,k}$.

`ARGUED` A strictly positive weight can cancel the first pair exactly. The least degree is $d=3$. For $d\le2$, the real and imaginary parts at the first zero give two linear equations. Write $[u,v]=\Im(\bar u v)$. The determinant $[R_{1,1},R_{1,2}]$ lies in $(-0.004045,-0.004044)$. The solution has $2.06396<c_1<2.06398$ and $0.51834<c_2<0.51836$. At $\theta=\pi$ the weight is $1-c_1+c_2<-0.5456$, violating nonnegativity. Even if positivity is tested only at feasible rational preparations, rational Pythagorean directions approach this angle, and continuity still excludes the solution.

For a nonzero real coefficient vector $v=(v_0,v_1,v_2,v_3)$ form the nonnegative mean-one kernel

$$
K_v(\theta)=\frac{|\sum_{\ell=0}^3 v_\ell e^{i\ell\theta}|^2}{\sum_\ell v_\ell^2},\qquad
Z_j(v)=\frac{\sum_{\ell,m}v_\ell v_m R_{j,|\ell-m|}}{\sum_\ell v_\ell^2}.
$$

Here $Z_j(v)$ is the residue observed through this kernel. Set $v_A=(1,0,0,1),\ v_B=(1,1,1,1),\ v_C=(2,1,1,2)$. In the complex plane, let $b_A,b_B,b_C$ be the exact barycentric coordinates of $-R_{1,0}/99$ in the triangle with vertices $Z_1(v_A),Z_1(v_B),Z_1(v_C)$. Its oriented edge determinant is in $(0.00067024,0.00067025)$. The three coordinates lie in $(0.04080,0.04081)$, $(0.43616,0.43617)$ and $(0.52303,0.52304)$, respectively. Thus the weight

$$
w(\theta)=\frac1{100}+\frac{99}{100}\sum_{\nu=A,B,C} b_\nu K_{v_\nu}(\theta)
$$

is at least $1/100$ in every direction. Its residue is exactly zero by the barycentric identity. The decimal enclosures certify the signs of the weights. Reality gives cancellation at the conjugate pole as well.

Apply the same weight at the second pair. Its residual magnitude lies in $(0.03261974487,0.03261974489)$, providing a check at a frequency excluded from the design. To reproduce the intervals, use the [four-angle lattice-shell computation](#mirror-arc-octant-angular-first-zero). For $1\le k\le3$ replace its harmonic polynomial by $\Re((x+iy)^{8k})$ and the two upper incomplete gamma orders by $s+4k$ and $1-s+4k$. Use 200-bit ball arithmetic, truncate at $N=30+8k$, and put $n=N+1$. The absolute tail of the completed Mellin integral is below $(40/9)n^{4k+1}e^{-\pi n}/(\pi n-4k)$, since the ratio of consecutive bounds is below $1/10$ from shell $n$ onwards. For $k=0$ use the Riemann and Dirichlet mod-four numerator of the unweighted inventory. The derivative $\zeta'$ excludes zero on both zero enclosures. All original preparations contribute. Which frequency disappears depends on the angular weight.

Install `python3 -m pip install python-flint==0.8.0` and run `python3 books/omega-unification/replay/positive-angular-prime-clock.py` from the repository root. The program sums complete integer norm shells with an explicit geometric remainder bound at 160 and 224 bits. The unique quadratic candidate takes the value $-0.54561810645507$ to the displayed precision at $x=\cos\theta=-1$. The cubic weight stays at least $1/100$ for every angle. Its first-pair cancellation follows exactly from the barycentric identity, and the second-pair residue has magnitude approximately $0.032619744876232$. [Replay source](https://github.com/the-omega-institute/trureturing-books/blob/main/books/omega-unification/replay/positive-angular-prime-clock.py)
