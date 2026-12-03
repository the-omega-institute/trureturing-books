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

## Octant clocks and native suffix experiments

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

<a id="measurement-arc-eight-suffixes-distinguish-native-operators"></a>

**If the unknown operator is generated by native gates, how many fixed scalar suffix-trace readings are necessary?** `MODEL` In the [suffix-trace experiment](appendix-g-native-population-clock-calibration.md#four-turn-gates-native-suffix-traces-compose) the candidates are $U=T(l,r)$ for signed Hurwitz units $l,r$, with simultaneous negation giving the same operator. Select the representative whose first nonzero coordinate of $l$ is positive. This gives $12\cdot24=288$ candidates. Starting from identity, left multiplication by each native gate followed by this normalization gives $1,64,222,1$ operators at minimum word lengths $0,1,2,3$ respectively. Each setting reads the four-dimensional real trace, and all suffixes are fixed in advance.

`ARGUED` Encode a negative sign as zero and a positive sign as one. Read the six bits from most to least significant in the order of the left $i,j,k$ followed by the right $i,j,k$ coordinates. The integer reading for candidate $U$ and suffix $(\sigma,\tau)$ is

$$
v_U(\sigma,\tau)=(l_0-\sigma\cdot\operatorname{Im}l)(r_0-\tau\cdot\operatorname{Im}r).
$$

Using the indices $5,12,19,30,32,42,49,63$ in this order gives $7,27,73,111,161,240,270,288$ distinct reading vectors at the successive prefixes. Eight settings therefore suffice. The closest two vectors have maximum coordinate difference one, so per-reading absolute error strictly below $1/2$ permits recovery by rounding.

`ARGUED` The lower bound is reproducible by the following finite integer check. For each pair of distinct rows $(U,U')$, form the 64-bit mask whose bit $j$ is set when $v_U(j)\ne v_{U'}(j)$. Deduplication leaves 7649 masks. Discard any mask that properly contains another, leaving 5800. A suffix set distinguishes all candidates precisely when its bit mask has nonzero bitwise intersection with every retained mask. Any nonempty set can be translated by bitwise exclusive-or to move one index to zero. Flipping the corresponding imaginary coordinates on each side permutes the candidate rows, and simultaneous negation when renormalizing $l$ preserves the products. It thus suffices to check seven-element sets containing index zero. Removing masks already hit by that index leaves 2389. Enumerate the six-element subsets of $\{1,\ldots,63\}$ and augment each by zero. Of the $\binom{63}{6}=67945521$ sets tested, zero hit all remaining masks. Eight is therefore minimal for nonadaptive exact identification of the native operators with this instrument.

<a id="measurement-arc-seven-observer-selected-native-suffixes"></a>

**How many trials can an observer save in the worst case by choosing the next gate after reading the previous result?** `MODEL` Use the [native suffix-trace table](#measurement-arc-eight-suffixes-distinguish-native-operators). The unknown operator is fixed across repeated preparations and belongs to the same set of 288. Prepare anew on each trial, append one chosen suffix and read one exact integer. The observer may choose the next setting from the readings already obtained. Costs count complete trace settings, each with its required basis preparations.

`ARGUED` Seven settings suffice. Start at index zero. Subsequently, for each suffix partition the remaining candidates by their predicted readings and sort the nonempty group sizes in descending order. Consider suffixes with at least two groups. Select the lexicographically smallest size list, breaking ties by the smallest suffix index. Keep the group matching the actual reading and repeat until one candidate remains. Direct application to the integer table yields $2,0,30,64,116,60,16$ leaves at depths $1,2,3,4,5,6,7$ respectively, covering all 288 operators. Under a uniform prior this strategy uses $1400/288=175/36$ trials on average.

For the lower bound let $F(S,d)$ record whether the set $S$ can be distinguished within $d$ additional trials. A singleton gives true. At $d=0$ a set of size at least two gives false. Otherwise test each column for a split into at least two nonempty groups for which every group has $F(\cdot,d-1)$ true. Each column has at most seven integer outcomes, so $|S|>7^d$ gives false immediately. Memoizing by the candidate bit set and remaining depth reproduces the check. Sign-flip symmetry permits first index zero. The first readings $-4,-2,-1,0,1,2,4$ have group sizes $1,16,64,126,64,16,1$. With five further trials their feasibility values are respectively true, true, true, false, true, true, true. The zero-reading branch rules out total depth six. Seven is therefore the adaptive worst-case optimum, saving one setting relative to fixing all suffixes in advance.

## Reduced denominators and counting density for rational octant clocks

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

<a id="mirror-arc-octant-clock-inert-height"></a>

**Which rational preparations can the total angular length alone exclude?** `MODEL` In the [constant-speed octant experiment](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-first-rational-same-duration-pair) let $H=-\cos\ell\in\mathbb Q$, with $0<H<1$, and write $w=(x,y,z)$ for the pivot. Let $\nu_p$ denote the valuation at the prime $p$ and $d$ the pivot's least common denominator.

`ARGUED` Suppose $p\equiv3\pmod4$ occurs in the reduced denominator of $H$. The existence of a rational pivot then forces

$$
-\nu_p(H)=2\nu_p(d).
$$

Write $k=-\nu_p(H)>0$. If $p\nmid d$, the leading term in $H^2+2xyH-z^2=0$ has strictly lower valuation than every other nonzero term and cannot cancel. Thus $m=\nu_p(d)>0$. Clear the least denominator in the sphere equation to obtain $i^2+j^2+l^2=d^2$. All three numerators must be units modulo $p$. If one vanished, the remaining two squares would sum to zero modulo $p$. Since $-1$ is a quadratic nonresidue, both would vanish, contradicting primitivity. Each coordinate therefore has valuation $-m$. The three clock-equation terms have valuations $-2k,-k-2m,-2m$ respectively. The middle valuation is below the last. The minimum must occur twice, forcing $k=2m$.

For example, $H=1/3$ occurs in the real octant at $x=y=z=1/\sqrt3$, while this clock reading excludes every rational pivot. At $H=1/9$, every coordinate of every rational pivot has valuation $-1$ at three. Starting from any positive coordinate axis, conjugation by a rational unit spinor gives a component $w_j$ along that input axis for which $(1+w_j)/2$ is the sum of two rational squares. Every nonzero such sum has even valuation at three. All rational pivots at this clock reading therefore require an additional initial-direction preparation. The [dense phase experiment](#mirror-arc-octant-fixed-clock-elliptic-density) allows externally supplied rational pivots, giving an operational distinction between preparation rules.

<a id="mirror-arc-octant-rational-clock-farey-density"></a>

**Rational octant preparation can approximate every clock setting. How frequent are exact hits when denominators are counted?** `MODEL` Take $H=-\cos\ell\in(0,1)$ as the clock readout. At each integer cutoff $Q$, give equal weight to every reduced fraction $H=h/q$ with $0<h<q\le Q$. Count a hit whenever some rational unit pivot gives that exact value in the constant-speed experiment without waiting.

`ARGUED` The attainable rational readings are dense in $(0,1)$. For a median pivot take rational $0<t<1/\sqrt2$ and set $x=y=2t/(1+2t^2)$, $z=(1-2t^2)/(1+2t^2)$. The pivot has unit norm, the legs have equal length and $H=1-2x^2=z^2$. As the real parameter increases across this interval, $z^2$ decreases continuously from one to zero, so rational parameters approximate every target.

The proportion of exact hits under the stated count tends to zero. The [clock valuation constraint](#mirror-arc-octant-clock-inert-height) forces every prime $p\equiv3\pmod4$ in $q$ to have even exponent. For a finite set of such primes the natural density of qualifying integer denominators is $\prod_p p/(p+1)$. Each factor is the geometric series $\sum_{j\ge0}(1-1/p)p^{-2j}$. Truncating the exponents, applying the Chinese remainder theorem and then removing the truncation gives the finite product. The reciprocal sum of primes in this progression diverges. Indeed, as $\sigma\downarrow1$, the logarithms of the Euler products satisfy $\log\zeta(\sigma)-\log L(\sigma,\chi_4)=2\sum_{p\equiv3(4)}p^{-\sigma}+O(1)$, where $\chi_4$ is the nonprincipal character modulo four and $L(1,\chi_4)=\pi/4$. Thus the product can be made arbitrarily small and at most $o(Q)$ integer denominators can contribute hits. Each contributes at most $Q$ fractions, whereas there are $\sum_{2\le q\le Q}\varphi(q)\sim3Q^2/\pi^2$ candidates. The proportion therefore tends to zero. Every open tolerance window contains a hit, while the fraction of exactly attainable rational targets in the denominator-ordered sample vanishes.
