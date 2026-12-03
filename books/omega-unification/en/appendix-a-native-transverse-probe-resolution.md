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

## Distinguishing quarter-turn components with class and fiber probes {#resolution-native-component-probes}

<a id="resolution-probe-quarter-class-coherent-query-count"></a>

**How many spin-gate calls distinguish two calibrated candidate stations?** `MODEL` Represent the noiseless unit quaternions $p,q$ by the standard two-dimensional unitaries. The two candidates are known, and the oracle implements one of them. A global sign leaves a channel invariant, so put $\delta=\arccos|\langle p,q\rangle|\in(0,\pi/2]$. The relative eigenphases can be chosen as $\pm\delta$. Allow coherent probes, noiseless controls and a joint final measurement.

`ARGUED` The least number of calls for perfect discrimination is $N_*=\lceil\pi/(2\delta)\rceil$. Below this threshold the optimal equal-prior error is $(1-\sin(N\delta))/2$. For a single input, even with an auxiliary system, the angle between the two pure outputs is at most $\delta$. Indeed, the relative-gate expectation lies on the segment from $e^{-i\delta}$ to $e^{i\delta}$ and has modulus at least $\cos\delta$. Replace the oracle calls one at a time in any adaptive circuit, purify its measurements, and use the triangle inequality for the projective angle. The output angle is at most $N\delta$. For parallel calls, equal weights on the all-positive and all-negative eigenvectors attain overlap $\cos(N\delta)$. At the threshold $\pi/2\le N_*\delta<\pi$, with a single call when $\delta=\pi/2$. Averaging the two extreme eigenphases now gives a nonpositive real value. The middle phase for even $N_*$ is zero, and the middle pair for odd $N_*$ is $\pm\delta$, giving a nonnegative real average. Mixing the eigenvector weights can therefore make the overlap zero.

For [cross-component candidates of height at most $B$](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-quarter-class-two-station-distance), let $O$ be the greatest odd integer under the cap and $T$ the greatest integer under the cap equal to two modulo four. Replacing a station by its antipode preserves its class and height. Thus the least projective angle is $\delta_B=\arccos(1-1/(OT))$. The worst calibrated binary problem requires $\lceil\pi/(2\delta_B)\rceil\sim\pi B/(2\sqrt2)$ calls for perfect discrimination. At $B=14$ one has $\cos\delta_B=181/182$, and 15 coherent calls suffice. If each probe is prepared independently in an optimal single-use pure state, the overlap of the $N$ outputs is $(181/182)^N$. Even with a joint terminal measurement this requires 151 calls to reach an equal-prior error of $5\%$. These budgets apply to a specified pair of candidates.

<a id="resolution-probe-quarter-hopf-axis-parity"></a>

**If the fiber phase is discarded and only the image of $i$ is read, does the quadrant component survive?** `ARGUED` For a signed rational unit quaternion $q$, observe $v=q i\bar q$. Reduce the common positive denominator of the pure unit $v=(A i+B j+C k)/D$. Then $D$ is odd and exactly one of $A,B,C$ is odd. Indeed, three squares including an odd square cannot sum to zero modulo four. With odd denominator, the unit norm then forces exactly one odd numerator. Its position on $i,j,k$ identifies the [three quadrant components](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-rational-quarter-components) of $q$ as $K,HK,H^2K$ respectively. For $q\in K$ the quaternion reduces to a coordinate unit modulo two and conjugation fixes $i\bmod2$. Left multiplication by $H=(1+i+j+k)/2$ cycles the output coordinates $i\to j\to k\to i$. Reversing the direction leaves the test invariant. This reading uses exact rational coordinates.

Which directions can the apparatus reach? Write $v=x i+y j+z k$. For $v\ne-i$, set $g=(1-v i)/2$. Then $g i=v g$ and $N(g)=(1+x)/2$. All nonzero rational solutions of $q i=vq$ are $g c$, where $c$ is a nonzero rational complex number commuting with $i$. A norm-one solution exists precisely when $(1+x)/2$ is a sum of two rational squares, since the group of nonzero Gaussian rational norms is closed under inversion. A positive rational satisfies this test exactly when its valuation at every prime congruent to three modulo four is even, by clearing denominators and applying the integer two-square classification. For $v=-i$ take $q=j$. For example, $v=(i+2j+2k)/3$ is a rational unit direction, but $(1+x)/2=2/3$ has odd valuation at three, excluding a rational unit lift from $i$. [Frozen classification of sums of two squares](lean:D5/S3/PrimeForms/SumTwoSquaresClassification.eq_sq_add_sq_iff_even_factorization)

<a id="resolution-probe-quarter-hopf-dark-zero-budget"></a>

**How many dark-port trials resolve a small change in the Hopf axis?** `MODEL` Take the reference spinor $1$ and an alternative $q=(D-1+b i+j+k)/D$ with $D=(b^2+3)/2$ and odd positive $b$. Its norm is one. Measuring the qubit with Bloch direction $v=q i\bar q$ along $i$ gives dark probability $u=(1-v\cdot i)/2=2/D^2$. A second apparatus uses a separately calibrated delay input, zero for the reference and $u$ for the alternative. On each independent trial it redraws a signed ordinate from its specified width-one Poisson spectrum. Its dark probability is $P=(1-F(u))/2$, with cosine mean $F$. In either experiment the ideal reference always gives a bright outcome. With equal prior probabilities the optimal decision selects the alternative as soon as a dark outcome occurs. For dark probability $p>0$ the mean error after $m$ fixed trials is $(1-p)^m/2$. [Single-axis observation](#resolution-probe-quarter-hopf-axis-parity)

`CERT` The table gives the minimum number of trials for mean error at most $5\%$, or an inclusive enclosure for that minimum. The catalogue normalizes the first 10,142 zero pairs on their own.

| Preparation | Direct axis | Catalogue delay | Full-spectrum delay |
|---|---:|---:|---:|
| $b=5$, $D=14$, $u=1/98$ | 225 | 13 | 12 |
| $b=49$, $D=1202$, $u=1/722402$ | 1,663,391 | 10,869,425 | 25,263–25,451 |

Enclose each listed positive ordinate to radius $3\cdot10^{-9}$, sum $w_\gamma\sin^2(\gamma u/2)$ with $w_\gamma=2/(1+\gamma^2)$ and divide by the prefix mass. For the full spectrum use the endpoint calibration at $S=1/8$ and the existing positive Green kernel. Writing $C=\cosh S$, the same elementary bounds on its regular source $f$ give
$$
-1.84<-2\cosh(S/2)+\frac1{4C}-\frac{7SC}{12}
\le f(x)\le-2+\frac{e^{S/2}}4+\frac{SC}{12}<-1.72 .
$$
The kernel integral therefore lies between $-1.84J$ and $-1.72J$, where $J$ is its integral against one. Substitution bounds the full dark probability in $(0.1755479,0.1775390)$ and $(0.00009047057,0.00009114311)$ respectively. Apply $\lceil\log10/[-\log(1-p)]\rceil$ before rounding probability endpoints for display. [Green kernel and endpoint calibration](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-hurwitz-pell-full-spectrum-sample-bracket)

`ARGUED` Could a fixed detector produce this gain from a single unknown output qubit alone? Let $E$ be its dark-outcome effect and $\lvert+i\rangle$ the bright reference. Zero dark probability on the reference implies $E\lvert+i\rangle=0$ by positivity. Since $0\le E\le I$, it follows that $E\le I-\lvert+i\rangle\langle+i\rvert$. Thus the maximum dark probability on this qubit is exactly $u$, attained by the direct axis measurement. At $D=14$ the full-spectrum probability exceeds $0.175$ for the same loss $1/98$. Its trial count assumes the extra delay input from the preparation.

## Angular resolution, rational orbits and repeated Hopf measurements {#resolution-native-station-resolution}

<a id="resolution-probe-quarter-hopf-two-station-resolution"></a>

**With both stations free to move, how close can different components come in a single-axis reading?** `ARGUED` In the [single-axis angle formula](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-quarter-hopf-fixed-resolution) use the relative rotor $r=\bar p q=(a+bi+cj+fk)/m$. If $d,e$ are the odd parts of the two heights, then $m\mid M=2de$. All four numerators are odd, so the shorter chord between the two unoriented axes is at least $\sqrt8/M$. With both heights at most $B$, the least axis angle from $C_0$ to either nontrivial class is $(\sqrt8+o(1))/B^2$. Between the two nontrivial classes it is $(2\sqrt8+o(1))/B^2$.

For attainment of the leading terms, choose $b^2+3=4de$. Then $r=(M-1+bi+j+k)/M$ has norm one and angle $2\arcsin(\sqrt2/M)$. Its scalar part has full denominator $M$. The [Hurwitz factor construction](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-quarter-class-two-station-distance) therefore splits it between the prescribed station heights, with conjugation interchanging the nontrivial relative classes. For the pair of nontrivial classes take $d=n^2+n+1,\ e=n^2-n+1,\ b=2n^2+1$. Use the largest $n$ with $2d\le B$. Both heights are $B-O(\sqrt B)$, giving $M\sim B^2/2$.

For an odd-height and an even-height station, take positive odd solutions of $u^2-2v^2=-1$ with $v$ of order $B^{1/6}$. Starting at $(1,1)$, the recurrence $(u,v)\mapsto(3u+4v,2u+3v)$ supplies these at bounded ratios. Since $u,v$ are coprime, $xv-yu=2$ has odd solutions recurring at step $(2u,2v)$. Put
$$
d=(x^2+3u^2)/4,\qquad e=(y^2+3v^2)/4,\qquad b=(xy+3uv)/2.
$$
Then $4de-b^2=3$ and $d,e$ are odd. Along the progression take the largest positive $x$ keeping both $d,2e$ at most $B$. From $y=(vx-2)/u$ and $u^2=2v^2-1$ the two heights differ by $O(B/v^2+\sqrt B/v+1)$. One step increases each height by $O(v\sqrt B)$, so both are $B-O(B^{2/3})$. This gives $M\sim B^2$. The chord divided by its small angle tends to one, yielding the claimed constants. For example, $p=(6-2j+3k)/7$ and $q=(5+i-j+3k)/6$ give $r=(41+9i+j+k)/42$ with oriented axis dot product $440/441$.

<a id="resolution-probe-quarter-three-label-universal-probe"></a>

**How can a spin oracle report its quadrant component when only its height cap is known and no binary candidate list is supplied?** `MODEL` The oracle implements the same noiseless $SU(2)$ gate on every call. Its quaternion has denominator at most $B\ge2$. A known $B$ permits a finite catalogue, and antipodes share a class. Write $\delta_B$ for the [least projective angle between different components](#resolution-probe-quarter-class-coherent-query-count). Estimate the gate direction and return the class of a nearest catalogue station. An angular error below $r=\delta_B/2$ guarantees a correct class.

`ARGUED` Use $2m$ parallel calls per trial, supplying each integer spin $j=0,\ldots,m$. Choose one copy of each irreducible representation and an auxiliary space of the same dimension $d_j=2j+1$. Let $\Phi_j$ be their normalized maximally entangled state and prepare the equal-amplitude coherent sum over these states. Use a covariant readout with Haar probability measure on $SU(2)$ and seed vector $\sum_j d_j\Phi_j$. Group averaging removes cross terms between distinct spins and gives the identity on each selected representation times its auxiliary space, so this is a normalized measurement on the chosen subspace. The density of the estimated gate relative to the true one is $|\sum_{j=0}^m\chi_j(\theta)|^2/(m+1)$, with character $\chi_j(\theta)=\sin((2j+1)\theta)/\sin\theta$. The radial Haar density is $2\sin^2\theta/\pi$. Folding to projective angle $\delta=\min(\theta,\pi-\theta)$ and summing the odd-frequency sines gives the exact density
$$
\frac{4\sin^4((m+1)\delta)}{\pi(m+1)\sin^2\delta},\qquad 0<\delta<\pi/2 .
$$
Thus $\Pr(\delta\ge r)\le4\cot r/[\pi(m+1)]$ for every input. Choosing $m+1\ge16\cot r/\pi$ bounds the one-trial error by $1/4$. Taking a majority over $K$ independent trials gives failure probability at most $e^{-K/8}$. For fixed target error $0<\varepsilon<1/2$ the upper query bound grows linearly in $B$. Allowing the error to vary gives $O(B\log(1/\varepsilon))$. Conversely, a three-class test must distinguish the closest known cross-class pair in the catalogue. The adaptive binary angle bound gives an $\Omega(B)$ lower bound at fixed error. These bounds count oracle calls. Enumerating the catalogue and implementing the covariant detector use additional resources.

<a id="resolution-probe-quarter-hopf-rational-orbits"></a>

**When the initial direction of the apparatus changes, which rational slices can one rotor connect?** `ARGUED` For a rational pure unit $w\ne-i$ set $g_w=(1-wi)/2$ and $\sigma(w)=N(g_w)=(1+w_i)/2$. Use $g_{-i}=j$ and $\sigma(-i)=1$. Here $N$ is the sum of the four squared coordinates. Let $L(w)$ be the set of primes congruent to three modulo four at which $\sigma(w)$ has odd valuation. A rational unit $q$ sends input $n$ to $v=q n\bar q$ precisely when $L(n)=L(v)$. Indeed, $g_w i=w g_w$, so all nonzero rational transporters are $g_v z g_n^{-1}$ with $z\in\mathbb Q(i)^\times$. Unit norm requires $\sigma(n)/\sigma(v)$ to be a Gaussian rational norm, which is the [two-square test](#resolution-probe-quarter-hopf-axis-parity). For an existing transporter, the difference of the odd-coordinate positions modulo three gives its component. Each prime-labeled orbit contains all three odd-coordinate positions because $H$ cycles the coordinates.

Every finite subset of the primes congruent to three modulo four occurs. Let $M$ be their product and choose a rational quaternion $a$ with $N(a)=M$ using the four-rational-squares representation. Then $w=a i a^{-1}$ is a rational pure unit, and $g_w^{-1}a$ commutes with $i$. Hence $\sigma(w)$ differs from $M$ by a Gaussian rational norm factor. For example, both $(i+2j+2k)/3$ and $(-i+2j+2k)/3$ have label $\{3\}$. The rational unit $(2+j+2k)/3$ carries the former to the latter. [Frozen four-rational-squares representation](lean:D5/S3/Quantum/Entanglement/Marginals/RationalQubitMixedEndpoint.four_rational_squares)

Matching two nonparallel input-output pairs $(n_1,v_1),(n_2,v_2)$ imposes one more square test. Require equality of their Gram matrices and solve $a n_r=v_r a$ for $r=1,2$ over the rationals. The Gram condition gives a proper real rotation, hence a nonzero real solution. Only real scalars commute with both nonparallel imaginary quaternions, so the solution space is one-dimensional. Rational row reduction gives a nonzero rational generator $a$. A common rational unit lift exists precisely when $N(a)$ is a rational square, giving the two solutions $\pm a/\sqrt{N(a)}$. For instance, $i\mapsto i$ and $j\mapsto(-3j+4k)/5$ are individually attainable and agree on both their Gram matrix and parity shift. Their common generator is $1+2i$ of norm five, excluding a common rational unit rotor.

<a id="resolution-probe-quarter-hopf-two-input-risk"></a>

**With independently prepared spin outputs, how many repetitions can a second perpendicular input save?** `MODEL` Take two known cross-component candidates $p,q$ with equal priors. Each use sends a prescribed positive spin state into the unknown gate. The outputs can be stored for a joint measurement. Write the reduced relative rotor as $r=(a+bi+cj+fk)/m$. For input $+i$ the two pure outputs have squared overlap $F_i=1-(c^2+f^2)/m^2$. For input $+j$ it is $F_j=1-(b^2+f^2)/m^2$. For $N$ independent identical probe units of squared overlap $F$, the optimal equal-prior error is $(1-\sqrt{1-F^N})/2$.

`ARGUED` With only $+i$ inputs the hardest height-capped pair requires $\Theta(B^4)$ output copies at any fixed target error $0<\varepsilon<1/2$. The [two-station single-axis construction](#resolution-probe-quarter-hopf-two-station-resolution) realizes $1-F_i$ of order $B^{-4}$, and every cross-component pair satisfies $c^2+f^2\ge2$ and $m\le B^2$. Now use one independently prepared $+i$ and one $+j$ in each round. The pair has squared overlap $F_iF_j$. Since $|a|\le m-1$,
$$
1-F_iF_j\ \ge\ \tfrac12[(1-F_i)+(1-F_j)]
\ \ge\ \frac{b^2+c^2+f^2}{2m^2}
\ \ge\ \frac{2m-1}{2m^2}.
$$
Thus $O(B^2)$ rounds suffice. Conversely take an [extremizing full-rotor pair](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-quarter-class-two-station-distance) with $a=m-1$ and $m$ of order $B^2$. It satisfies $1-F_iF_j\le(1-F_i)+(1-F_j)\le2(2m-1)/m^2$. The number of two-input rounds is therefore $\Theta(B^2)$, with two gate uses per round. Both scalings use the specified fixed input preparations.

<a id="resolution-probe-quarter-hopf-spectrum-band"></a>

**How much zero-clock bandwidth resolves a small Hopf-axis discrepancy encoded as a delay?** `MODEL` Compare two known preparations against a zero-false-positive baseline. For the [two-station one-axis construction](#resolution-probe-quarter-hopf-two-station-resolution), let $u$ be the loss at the positive-spin reference port. Direct axis measurement gives dark probability $u$. In a second experiment the source independently calibrates this loss as a delay $u$ and sends the [central paired-zero clock](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-quarter-zero-clock-frequent-observation) through a balanced interferometer. The dark probability against zero delay is $p(u)=[1-F(u)]/2$. Redraw the ordinate independently on each trial and assume ideal extinction at zero delay. The optimal equal-prior error in $N$ trials is $(1-p)^N/2$.

`ARGUED` For the full spectrum $p(u)\sim u\log(1/u)/(4Z)$, where $Z=\sum_{\gamma>0}2/(1+\gamma^2)$ counts multiplicities. At a fixed nonempty cutoff, normalized within the catalogue, $p_H(u)\sim u^2\mathbb E_H\gamma^2/4$. With both endpoints movable, realizable losses $u$ have order $B^{-4}$. On this family the trials required at fixed error have orders $\Theta(B^4/\log B)$ for the complete spectral instrument, $\Theta(B^8)$ for a fixed catalogue, and $\Theta(B^4)$ for direct axis measurement.

Now increase the height cutoff as $u\downarrow0$. If $Hu\to0$, the cosine expansion holds uniformly over the catalogue. The moment $\mathbb E_H\gamma^2\sim H\log H/(\pi Z)$ gives $p_H(u)/u\sim uH\log H/(4\pi Z)$. Thus if $uH\log H\to v$, the ratio tends to $v/(4\pi Z)$ in this regime. If instead $Hu$ tends to a positive number or infinity, choose $0<\alpha<\min(1,\liminf Hu)$ and keep only $\alpha/(2u)<\gamma<\alpha/u$. The number of these zeros has order $\log(1/u)/u$, each weight has order $u^2$, and $1-\cos(u\gamma)$ is bounded below by a positive constant. Hence $p_H(u)/u$ tends to infinity. The clock experiment uses a delay supplied by the source, whereas the direct axis instrument receives the spin output.

## How accurately do four readings recover height? {#resolution-four-exposure-box-height}

`ARGUED` Use the critical-line coordinates $W(h)=((h^2-p)/(h^2+p),2h\sqrt p/(h^2+p))$ with $p=(\lambda/2)^2>0$. The four single-gate readings at addresses $1,30,1001,30030$ share one unknown right phase. After correcting the known signs, the record is $uW(h)^{\mathsf T}$ with a unit phase vector $u$. Each reported entry has absolute error at most $\epsilon$. For preparations at actual zeros, the frozen theorem [@thm-ou-ch03-imported-rh] gives $\rho=1/2+ih$. Substitution into the calibrated Hopf readout gives $W(h)$. [Critical-line height readouts](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-right-frame-rh-clock)

For candidate heights $x,y$, write $D=W(y)-W(x)$, $S=W(y)+W(x)$, $A=\|D\|_2$ and $B=\|S\|_2$. The candidate phase vectors $u$ at $y$ and $v$ at $x$ can differ. Write $u=ce+sf$, $v=ce-sf$ with $e,f$ orthonormal and $c,s\ge0$ satisfying $c^2+s^2=1$. The difference of the records can be written $ceD^{\mathsf T}+sfS^{\mathsf T}$. Each column contributes at least its Euclidean norm divided by $\sqrt2$ to the maximum entrywise difference. The maximum squared column norm is the maximum of the two affine functions $tD_i^2+(1-t)S_i^2$, where $t=c^2$. Its minimum is at an endpoint or at the balance point $t=B^2/4$. In fact $D$ and $S$ are orthogonal and $A^2+B^2=4$, so the balanced columns are orthogonal with length $AB/2$. At an endpoint the nonzero columns share a direction. In both cases a rotation of $e,f$ places the column directions along diagonals and attains the entrywise bound. If $A$ or $B$ vanishes, equal or opposite phases already give identical records. The resulting minimum box distance is

$$
\frac{1}{\sqrt2}\min\{\|D\|_\infty,\ \|S\|_\infty,\ AB/2\}.
$$

For reciprocal heights $xy=p$, take $W(x)=(-k,j)$ and $W(y)=(k,j)$ with $k,j>0$. The distance is $\sqrt2\,kj$. Closed error boxes intersect when the distance is at most $2\epsilon$, and the midpoint of a nearest record pair attains equality. [General box distance](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7289645403) · [Reciprocal-height derivation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7288512255)

On the band $[H,2H]$ fix a target separation $Hd$ with $0<d\le1$, and put $t=d/(4-d)$. Any pair has chord length $A\le2(y-x)/(y+x)\le2/3$. The first bound follows from $(p+x^2)(p+y^2)-p(x+y)^2=(p-xy)^2$, with equality for distinct heights exactly at $p=xy$. The general distance is bounded above by $A\sqrt{1-A^2/4}/\sqrt2$, which is strictly increasing for $A\le2/3$. The top pair $H(2-d),2H$ therefore bounds the guarantee by $\sqrt2\,t\sqrt{1-t^2}$, with equality possible only at $p=H^2(4-2d)$.

At that scale, the critical-line $k$-coordinate secant bound gives $\|D\|_\infty\ge2t$ for every qualifying pair. It also gives $A\ge2t$. The sum has $\|S\|_\infty\ge B/\sqrt2\ge4/3$ by $A\le2/3$. All three terms of the distance formula reach the needed lower bound, and the top pair attains it. For a gap larger than $Hd$, the $k$-secant bound is strict by monotonicity. Thus the box distance is strictly larger as well. [Secant bound](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7285122865)

For $0<\epsilon\le2/9$, let $t_\epsilon=\sqrt{(1-\sqrt{1-8\epsilon^2})/2}$ and $d_\epsilon=4t_\epsilon/(1+t_\epsilon)$. The top pair at separation $Hd_\epsilon$ can share a report at any scale because its best distance equals $2\epsilon$. Choosing the optimal scale for $d_\epsilon$ excludes any larger separation within the compact set of heights compatible with each report. Its extreme midpoint attains worst-case error $Hd_\epsilon/2$. At zero noise the height is identified exactly. When $\epsilon\ge2/9$, the two band endpoints can share a report at every scale, and returning the band center attains error $H/2$. [Continuous-height derivation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7289894566)

See also [four exposures over arbitrary height bands](appendix-g-native-phase-readouts.md#ou-four-exposure-wide-band) and [right-phase resets between preparations](appendix-g-native-phase-readouts.md#ou-fiber-clock-exposure-resets).

[Actual arc-body registration and tangent transport](appendix-a-actual-body-transport.md#ou-revolved-projective-reflection) continues the geometric construction and its exact normal clock.

## The fiber clock gradient from two circuits {#resolution-fiber-clock-gradient}

`ARGUED` Prepare two spinors $w\pm ri$ on the same Hopf fiber. Both project to $i$, but their circuits sample opposite sides of that point. To measure the direction in which the fiber clock speeds up, repeat gate $30030$ three times in one experiment and gate $910$ three times in another. Their cycles on imaginary axes are $i,j,k,i$ and $i,k,-j,i$, respectively. Keep the prescribed short round arcs, common metric speed $v$, and horizontal scale $a$. Write $\kappa=f/a$ for the positive fiber ratio on the base and $\kappa_0$ for its value at the pole. Set $B_m^\pm=vT_m^\pm/(a\alpha)$ and $D_m=(B_m^+-B_m^-)/(2r)$. For $\kappa$ of class $C^3$ near the pole,

$$
(D_{30030},D_{910})=
\frac{\kappa_0}{\sqrt{2(1+\kappa_0^2)}}
\bigl(\partial_j\kappa-\partial_k\kappa,\,\partial_j\kappa+\partial_k\kappa\bigr)_i+O(r^2).
$$

The mean of the two normalized readings for either gate is $1+\sqrt{2(1+\kappa_0^2)}+O(r^2)$. Calibrate the scale from the mean, then add and subtract the two differences to obtain independent directional derivatives.

On the first and last legs the squared vertical weight tends to $1/2$. On the middle leg it is $O(r^2)$. Write $q=1+rV+O(r^2)$ along the shrinking positive preparation. Then $H(q)=i+2r(V\times i)+O(r^2)$. The mean displacement coefficients of the first and last legs sum to $j-k$ for the first circuit and $j+k$ for the second. Switching preparation reverses all odd powers, and normalized arc interpolation is smooth in the signed radius. The centered difference therefore has remainder $O(r^2)$. If each duration has absolute error at most $\eta$, the difference incurs a further error $O(\eta/r^2)$ for fixed $a/v$. This sets a cost for shrinking the circuit at finite precision.

## The six exact arithmetic states of the native and half-beat words {#resolution-fiber-six-state-native-continuation}

`ARGUED` Extend the 64 bilateral native letters by the rational left and right half-beat multipliers $1+i$ and $1+j$, and their rational inverses. The two sheets are indexed by $s=v_2(N(q))\bmod2$ for a nonzero rational quaternion $q$, where $N(q)=q\cdot q$. Scale the representative by a power of two to make its norm valuation exactly $s$. The remaining odd clearing denominator $D$ is irrelevant to the residue and can be any positive odd integer for which the following coordinates are integral. On sheet zero write $2Dq=B(X)$, and on sheet one write $2Dq=(1+i)B(X)$, with

$$
B(a,b,c,d)=(2a+d,2b+d,2c+d,d),\qquad X=(a,b,c,d)\in\mathbb Z^4.
$$

To justify this chart, express the normalized quaternion with a primitive integral numerator over a denominator $2^j D$. According as one, two, three or four numerator coordinates are odd, its norm valuation is $0,1,0,2$ respectively by squares modulo eight. Thus on sheet zero it has either an odd-norm integral numerator over an odd denominator, or four odd half-integral coordinates over an odd denominator. On sheet one it has two odd integral coordinates over an odd denominator. In the second case multiplication by the conjugate of $1+i$ gives four coordinates of common parity in the doubled chart. The displayed $B$ is the exact common-parity coordinate chart in both cases. Its inverse uses $d=B_z$ and the three even differences $(B_l-d)/2$.

The norm of $B(X)/2$ is $a^2+b^2+c^2+d(a+b+c)+d^2$. Modulo two this is $r+rd+d$ with $r=a+b+c\pmod2$. It is odd exactly when $(r,d\bmod2)\ne(0,0)$. Label the three possibilities $(1,0),(0,1),(1,1)$ by $k=0,1,2$ respectively. Odd rescaling acts trivially on these residues, so $(s,k)$ is intrinsic to the rational ray. Equivalently it records the integral or two strict half-integral Hurwitz residue classes after removing the sheet-one factor $1+i$.

For a native letter $q\mapsto a q\bar b$, let $A,B\in\{1,-1\}\subset\mathbb Z/3$ be the products of the three signs of the respective doubled trigrams $(1,\pm1,\pm1,\pm1)$. The exact continuation rule is

| Letter | Output from $(s,k)$ |
|:--|:--|
| native $(a,b)$ | $(s,k+(-1)^s A-B)$ |
| left multiplication by $1+i$ | $(1-s,k)$ |
| left multiplication by $1+j$ | $(1-s,k+(-1)^s)$ |
| right multiplication by $1+i$ | $(1-s,-k)$ |
| right multiplication by $1+j$ | $(1-s,1-k)$ |

All second coordinates are modulo three; inverse letters use inverse permutations. The normalized connector factor divides by two exactly when the source sheet is one. An inverse literal connector also has its original denominator two, which must be tracked separately in literal execution.

`CERT` The arbitrary-input rule has a finite integer certificate. Define $Q_0(X)=B(X),Q_1(X)=(1+i)B(X)$. The numerator matrix $M$ of a native letter is $Y\mapsto(2a)Y\overline{2b}$ with cleared denominator $E=4$, and for a connector it is the specified left or right integer multiplication with $E=2^s$. For each letter and source sheet, on each coordinate basis vector $e_l$ divide the integer output into the target chart and verify $M Q_s(e_l)=E Q_{s'}(v_l)$. The four decoded column vectors define the integer-linear map $C$ and hence the equality for every integer $X$. The kernel of the residue $(a+b+c,d)\bmod2$ is generated by $e_0+e_1,e_0+e_2$ and twice all integer vectors. Testing the two generators and the three residue representatives $(1,0,0,0),(0,0,0,1),(-1,0,0,1)$ proves the stated output rule for arbitrary $X$. Exact replay with all 64 native addresses and the eight forward/inverse connectors on both sheets gives 576 column identities, 288 kernel checks and 432 representative checks. These are finite cleared integer equalities and residue comparisons. The arbitrary word theorem then follows by induction on letters.

More explicitly, write $P$ for the unreduced integer output numerator on a prefix containing $n$ native letters and $m$ connectors of either direction, starting from $Q_s(X)$. Let $s'=(s+m)\bmod2$, $e=\lfloor(s+m)/2\rfloor$. The repeated chart identity gives $P=4^n2^e Q_{s'}(X')$. Set $T=P$ on sheet zero and $T=\overline{(1+i)}P$ on sheet one, and $L=4^n2^{e+s'}$. Then $T=L B(X')$. All its coordinates are zero modulo $2L$ for $k'=0$ and all are $L$ modulo $2L$ for $k'=1,2$. In the latter two cases their sum is respectively zero or $2L$ modulo $4L$. This recovers the exact residue of every prefix without a real normalization.

The six states are minimal for predicting the normalized residue test $k=0$ under all native continuations. Integer inputs $Q_s(R_k)$ for the six representatives in order $(0,0),(0,1),(0,2),(1,0),(1,1),(1,2)$ give the actual vectors $(2,0,0,0),(1,1,1,1),(-1,1,1,1),(2,2,0,0),(0,2,0,2),(-2,0,0,2)$. Test after each single address in order $(2,1,14,7)$. Their four-bit signatures are $0110,1000,0001,1001,0100,0010$, all distinct. Hence no smaller deterministic quotient can predict all of those tests. In particular addresses 1 and 30030 have identical shift on sheet zero but different shifts on sheet one. The same two native operations after a left $1+i$ connector on input $1$ produce respectively $1+k$ and $1+j$, which a subsequent native residue test distinguishes.

The four native shift pairs on the two sheets are $(0,\pm1),(\pm1,0)$, each from sixteen addresses. Thus the native words generate independent $C_3$ translations on the two sheets. The left $1+i$ connector swaps sheets, so the left-extended permutation group has order 18, isomorphic to $S_3\times C_3$. The right $1+i$ connector swaps sheets and negates the residue. The two commuting involutions act on the independent translation coordinates $(A,B)$ by separate signs, giving the group $S_3\times S_3$ of order 36. This is the exact arithmetic quotient of the corresponding $S_4\times S_4$ projective connector action (kernel the two Klein-four subgroups). Adding the half-beat diamond Householder yields the group of order 72 preserving or exchanging the two triples. These actions refer to specified normalized projective residues.

**Literal integer prefixes also read scale.** On a nonzero fixed rational lift keep $h=v_2(N(q))$ itself. Each forward connector increments $h$ and each inverse decrements it, while native letters preserve it. Membership of all coordinates in the dyadic rationals is invariant under these invertible dyadic matrices. If some coordinate has an odd denominator in lowest terms, every literal integer guard fails. For a dyadic input the endpoint is integral exactly when $h>0$, or $h=0$ and $k=0$, by the primitive norm chart above. Apply this to every prefix, including the initial state, to decide literal all-prefix execution. With forward and inverse connectors this height together with $k$ is necessary for arbitrary endpoint continuation: adjust two equal-height states to height zero by copies of the $1+i$ connector or its inverse (preserving $k$), then use a native shift to send just one residue to zero. For unequal heights adjust the larger to zero and the smaller becomes negative. Thus the finite projective quotient and raw integrality are linked by an exact computable scale counter. The word of four left $1+i$ connectors is $-4I$ and has identity ray action. Appending the inverse connector to input $1$ then gives $-2+2i$, whereas appending it to the empty word gives $(1-i)/2$. Only the former passes the integer guard. The 64-gate word algebra therefore retains additional arithmetic data when actual integer prefixes are part of the physical execution.

## Shrinking a three-gate circuit {#resolution-fiber-clock-shrinking}

`ARGUED` Can a shrinking closed route resolve the fiber timing scale? Start at $q_0=w+ri$ with $w=\sqrt{1-r^2}$, $0<r<1$, and apply address $30030$ three times. Its vertices are $w+ri,w+rj,w+rk$ and back to the start. Join them by the prescribed short round great-circle arcs. The body angle of each leg is $\alpha=\arccos(1-r^2)$. Its body axis is the normalized imaginary part of $\bar q_{\rm start}q_{\rm end}$. The squared vertical components of these axes in order are $u,h,u$, where $u=(1-r^2)/(2-r^2)$ and $h=r^2/(2-r^2)$.

With the homogeneous Berger clock, divide the total duration $T_3$ by the nominal duration $a\alpha/v$ of one horizontal arc to obtain

$$
\frac{vT_3}{a\alpha}
=2\sqrt{1+((b/a)^2-1)u}+\sqrt{1+((b/a)^2-1)h}
\ \longrightarrow\ 1+\sqrt{2(1+(b/a)^2)} .
$$

The limit as $r\downarrow0$ is strictly increasing for $b/a>0$, so it determines that ratio. With a continuous variable fiber scale all three arcs shrink to $q=1$, and the same limit uses $b=f(i)$ at the chosen point. Since normalization divides by $\alpha$, recovering this exact limit with an absolute timer requires error $o(\alpha)$ in fixed time units. The prescribed round arcs give experimental paths even when the timing metric is anisotropic.

At $r^2=1/2$ all three weights equal $1/3$ and $\alpha=\pi/3$. Using the preceding horizontal half-circle duration $T_H=\pi a/v$ gives the exact single-loop inversion $b/a=\sqrt{3(T_3/T_H)^2-2}$ in the homogeneous model. This supplies an independent calibration at finite radius.

## Readout suffixes and observation windows {#suffix-observers-four-tick-measurements}

<a id="suffix-observers-eight-suffixes-distinguish-native-operators"></a>

**If the unknown operator is generated by native gates, how many fixed scalar suffix-trace readings are necessary?** `MODEL` In the [suffix-trace experiment](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-native-suffix-traces-compose) the candidates are $U=T(l,r)$ for signed Hurwitz units $l,r$, with simultaneous negation giving the same operator. Select the representative whose first nonzero coordinate of $l$ is positive. This gives $12\cdot24=288$ candidates. Starting from identity, left multiplication by each native gate followed by this normalization gives $1,64,222,1$ operators at minimum word lengths $0,1,2,3$ respectively. Each setting reads the four-dimensional real trace, and all suffixes are fixed in advance.

`ARGUED` Encode a negative sign as zero and a positive sign as one. Read the six bits from most to least significant in the order of the left $i,j,k$ followed by the right $i,j,k$ coordinates. The integer reading for candidate $U$ and suffix $(\sigma,\tau)$ is

$$
v_U(\sigma,\tau)=(l_0-\sigma\cdot\operatorname{Im}l)(r_0-\tau\cdot\operatorname{Im}r).
$$

Using the indices $5,12,19,30,32,42,49,63$ in this order gives $7,27,73,111,161,240,270,288$ distinct reading vectors at the successive prefixes. Eight settings therefore suffice. The closest two vectors have maximum coordinate difference one, so per-reading absolute error strictly below $1/2$ permits recovery by rounding.

`ARGUED` The lower bound is reproducible by the following finite integer check. For each pair of distinct rows $(U,U')$, form the 64-bit mask whose bit $j$ is set when $v_U(j)\ne v_{U'}(j)$. Deduplication leaves 7649 masks. Discard any mask that properly contains another, leaving 5800. A suffix set distinguishes all candidates precisely when its bit mask has nonzero bitwise intersection with every retained mask. Any nonempty set can be translated by bitwise exclusive-or to move one index to zero. Flipping the corresponding imaginary coordinates on each side permutes the candidate rows, and simultaneous negation when renormalizing $l$ preserves the products. It thus suffices to check seven-element sets containing index zero. Removing masks already hit by that index leaves 2389. Enumerate the six-element subsets of $\{1,\ldots,63\}$ and augment each by zero. Of the $\binom{63}{6}=67945521$ sets tested, zero hit all remaining masks. Eight is therefore minimal for nonadaptive exact identification of the native operators with this instrument.

With Python 3.10 or later, run the following command from the repository root. Use `python3 books/omega-unification/replay/native-fixed-suffix-traces.py` to reconstruct the 288 integer trace rows. The program splits the six settings in addition to index zero into two triples and checks all 39,711 first triples for a partner that distinguishes every operator.

- <a id="mirror-arc-two-labelled-native-chords-determine-zero-phase"></a> [Can two labeled gate-pair chords recover the direction of a zero phase lost in the unlabeled statistics?](appendix-g-native-population-clock-calibration.md#population-clock-two-labelled-native-chords-determine-zero-phase)

<a id="suffix-observers-seven-observer-selected-native-suffixes"></a>

**How many trials can an observer save in the worst case by choosing the next gate after reading the previous result?** `MODEL` Use the [native suffix-trace table](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-eight-suffixes-distinguish-native-operators). The unknown operator is fixed across repeated preparations and belongs to the same set of 288. Prepare anew on each trial, append one chosen suffix and read one exact integer. The observer may choose the next setting from the readings already obtained. Costs count complete trace settings, each with its required basis preparations.

`ARGUED` Seven settings suffice. Start at index zero. Subsequently, for each suffix partition the remaining candidates by their predicted readings and sort the nonempty group sizes in descending order. Consider suffixes with at least two groups. Select the lexicographically smallest size list, breaking ties by the smallest suffix index. Keep the group matching the actual reading and repeat until one candidate remains. Direct application to the integer table yields $2,0,30,64,116,60,16$ leaves at depths $1,2,3,4,5,6,7$ respectively, covering all 288 operators. Under a uniform prior this strategy uses $1400/288=175/36$ trials on average.

For the lower bound let $F(S,d)$ record whether the set $S$ can be distinguished within $d$ additional trials. A singleton gives true. At $d=0$ a set of size at least two gives false. Otherwise test each column for a split into at least two nonempty groups for which every group has $F(\cdot,d-1)$ true. Each column has at most seven integer outcomes, so $|S|>7^d$ gives false immediately. Memoizing by the candidate bit set and remaining depth reproduces the check. Sign-flip symmetry permits first index zero. The first readings $-4,-2,-1,0,1,2,4$ have group sizes $1,16,64,126,64,16,1$. With five further trials their feasibility values are respectively true, true, true, false, true, true, true. The zero-reading branch rules out total depth six. Seven is therefore the adaptive worst-case optimum, saving one setting relative to fixing all suffixes in advance.

<a id="suffix-observers-native-suffix-trace-error-distance"></a>

**How many wrong or missing readings can the observer tolerate and still recover the transport?** `ARGUED` In the [fixed-suffix experiment](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-eight-suffixes-distinguish-native-operators), prepare the same unknown operator independently and read all 64 suffixes. Treat its 288 possible integer rows as codewords. The Hamming distance between two rows counts settings with distinct readings. Generate the rows by the preceding formula and, for each unordered pair $(a,b)$, sum $\sum_{j=0}^{63}\mathbf1_{a_j\ne b_j}$. Among $41\,328$ pairs the minimum distance is $20$, attained by $1\,152$ pairs. An explicit nearest pair is $T(1,-t),T(i,-t)$, where $t=(1+i+j+k)/2$. The left factors differ on four left trigrams and the common right factor is nonzero on five right trigrams, giving $4\cdot5=20$ differing positions.

Allow up to $s$ erasures in known positions and up to $e$ arbitrary errors among the other readings, where the two budgets are nonnegative integers. Every operator is uniquely recoverable precisely when $2e+s<20$. Deleting coordinates reduces distance by at most $s$, and the remaining errors move the received row by at most $e$ steps from its true row. Conversely, erase up to $s$ positions of disagreement in a nearest pair. If at most $2e$ remain, splitting them between the pair yields a single record compatible with both rows. The full instrument can therefore correct nine arbitrary substitutions or nineteen marked erasures.

For the particular eight settings listed in the fixed design, the minimum Hamming distance falls to one, with $160$ pairs differing in a single position. For example, $T(i,-t)$ and $T(1,t)$ differ only at suffix index $12$. Eight exact readings identify all operators. Losing one reading from this particular design can make two operators indistinguishable.

<a id="suffix-observers-three-windows-test-hidden-prime-axis"></a>

**If the common axis of the two latitudes is unknown, how many preset directions will always distinguish them from a uniform sphere?** `MODEL` Apply an unknown fixed spatial rotation to the [two-latitude norm-five ensemble](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-octant-prime-fourth-clock-measure). Each unit direction $a$ measures one scalar, the ensemble mean of $(a\cdot X)^4$. For the uniform sphere of radius $\sqrt3$ this equals $9/5$ in every direction.

`ARGUED` Let $n$ be the unit latitude axis and write $w=(a\cdot n)^2$. On the latitudes the transverse angle is uniform and the height is an independent fair sign. In the chosen window the transverse term has amplitude $\sqrt{2(1-w)}$ and the axial term has magnitude $\sqrt w$. Expanding the fourth power and averaging gives the deviation from the uniform sphere,

$$
p(w)=\frac{-3+30w-35w^2}{10},\qquad
\alpha,\beta=\frac{15\mp2\sqrt{30}}{35}.
$$

Here $\alpha,\beta$ are its only two zeros. For any two nonparallel windows choose their signs so that $a\cdot b\ge0$, which preserves fourth moments. The vector $n_0=\sqrt\alpha(a+b)/(1+a\cdot b)$ has projection $\sqrt\alpha$ on each and squared length at most $2\alpha<1$. Adding a component perpendicular to both gives a unit axis. Thus two windows can both miss the difference. Parallel windows give the same reading.

Three orthogonal windows suffice. Their $w_1+w_2+w_3=1$. Among sums of three choices from $\{\alpha,\beta\}$ the smallest distance to one is $g=(2\sqrt{30}-10)/35>0$, by checking zero through three choices of $\beta$. At least one $w_i$ is at distance at least $g/3$ from its nearest root, and its distance to the other root is at least $(\beta-\alpha)/2$. Since $|p(w)|=(7/2)|w-\alpha||w-\beta|$, some window has an absolute fourth-moment gap of at least $(12-2\sqrt{30})/105$. This guarantee compares ensemble moments in preset windows.

## Clocks, azimuths and precision for octant observations {#octant-inversion-four-tick-measurements}

<a id="octant-inversion-octant-equal-clock-phase-interval"></a>

**How much geometric phase can vary at fixed clock share in the spherical octant?** `MODEL` Fix endpoints $e_1,e_2$ in the closed spherical octant of *Quantum Geometry* §30.7. Extend the median pivot of §30.10 to any unit vector $w=(x,y,z)$ with nonnegative components. Follow the short great-circle arcs $e_1\to w\to e_2$ and return along the direct arc. The comparator records $\det G(e_1,w,e_2)=z^2$ and the model's floor clock share $1-z^2$. Converting that share to seconds on a carried clock requires a spacetime metric and a traversal schedule. [Octant definition](https://github.com/the-omega-institute/trureturing-books/blob/2c1bff7593f8085ff5ac9667624e4c8f0c0c2b7d/books/quantum-geometry/en/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md) · [Median-pivot experiment](https://github.com/the-omega-institute/trureturing-books/blob/2c1bff7593f8085ff5ac9667624e4c8f0c0c2b7d/books/quantum-geometry/en/ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md)

`ARGUED` Let $\Omega$ be the oriented solid angle of the loop, $t=\tan(|\Omega|/2)$ and $r=\sqrt{1-z^2}$. The spherical triangle formula gives $t=z/(1+x+y)$. The numerator is the absolute determinant of the three vertices, and the denominator is one plus the sum of their pairwise dot products. At fixed $0<z<1$ the attainable interval is

$$
\frac{z}{1+\sqrt2\,r}\ \le\ t\ \le\ \frac{z}{1+r}.
$$

Since $x^2+y^2=r^2$, the sum $x+y$ runs continuously through $[r,\sqrt2\,r]$ on the quarter-circle. The median $x=y$ minimizes the phase magnitude and the boundary $xy=0$ maximizes it. Conversely, $z,t$ determine the sum $s=x+y=z/t-1$ and the product $xy=(s^2-r^2)/2$. Thus these two readings recover the pivot up to exchanging $x$ and $y$.

::: {.theorem #thm-ou-octant-ordered-trace title="Bloch formula for the ordered three-projector trace" lean="D5/S3/Quantum/Information/GroupInvariantPsi/C129QubitBargmann.triple_bargmann_bloch"}
For any $u,v,w\in\mathbb R^3$, put $P_u=(I+u\cdot\sigma)/2$, where $\sigma$ denotes the three Pauli matrices. Then
$$
\operatorname{tr}(P_uP_vP_w)=\frac{1+u\cdot v+v\cdot w+w\cdot u+i\,u\cdot(v\times w)}{4}.
$$
For unit vectors these matrices are pure qubit projectors.
:::

::: proof
Expand the three matrices in the ordered product and take its trace. The real part contains the three pairwise dot products, and the imaginary part contains their oriented scalar triple product, all with the common factor $1/4$. The full proof is checked by the Lean kernel.
:::

`MODEL` Recombine the forward and reverse loop amplitudes coherently at $e_1$, with equal amplitude gains and matched dynamical phases. Let $a=c\operatorname{tr}(P_{e_1}P_wP_{e_2})$ and $b=c\operatorname{tr}(P_{e_1}P_{e_2}P_w)$, with the same nonzero complex gain $c$ in both arms. The balanced difference port records the power fraction $D=|a-b|^2/[2(|a|^2+|b|^2)]$. In the spin-half model with geometric phases $\pm\Omega/2$, this is $\sin^2(\Omega/2)=t^2/(1+t^2)$.

`ARGUED` Write $w=(x,y,z)$. The ordered trace formula gives forward and reverse values $(1+x+y-iz)/4$ and $(1+x+y+iz)/4$. Cancelling the common factor $|c|^2$ gives $D=z^2/[(1+x+y)^2+z^2]$. Take $w_0=(4/5,0,3/5)$ and $w_1=(12/25,16/25,3/5)$. Both give $1-\det G=1-z^2=16/25$. Their phase slopes $t$ are $1/3$ and $15/53$, and their dark-port probabilities are $1/10$ and $225/3034$. This coherent preparation therefore gives two distinct transport readings at the same clock share.

<a id="octant-inversion-octant-recover-two-leg-lengths"></a>

**Which route can a clock and an interferometer identify together?** `MODEL` In the [octant pivot experiment](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-octant-equal-clock-phase-interval), travel from $e_1$ via $w=(x,y,z)$ to $e_2$. The two angular leg lengths are $a=\arccos x$ and $b=\arccos y$. Prescribe a known constant angular speed $\omega>0$ on both legs, with no holds en route or at either endpoint. The laboratory clock yields the total angle $\ell=\omega T=a+b$. A separate calibrated experiment with the loop and its reverse gives dark-port probability $P=\sin^2(\Omega/2)$.

`ARGUED` For a pivot off the floor, $z>0$, these two numbers recover the unordered pair $\{a,b\}$. Set

$$
A=\cos(\ell/2),\qquad B=\cos((a-b)/2),\qquad K=\sqrt{2(1-P)}.
$$

Since $z^2=1-x^2-y^2$ and $\tan(|\Omega|/2)=z/(1+x+y)$, we have $K=(1+x+y)/\sqrt{(1+x)(1+y)}=(1+2AB)/(A+B)$. For $z>0$ we have $\sin a\sin b>\cos a\cos b$, so $\ell>\pi/2$ and $K-2A=(1-2A^2)/(A+B)>0$. Thus $B=(1-KA)/(K-2A)$ and the lengths are $\ell/2\pm\arccos B$. Exchanging $x$ and $y$ gives the same clock and fringe readings. Recording the waypoint time $a/\omega$ also fixes the order. When $z=0$, every floor pivot gives $\ell=\pi/2$ and $P=0$. These two endpoint readings cannot locate a mark along the same direct arc traversed at constant speed.

<a id="octant-inversion-quarter-turn-detector-resolution"></a>

**When the one- and two-arc means nearly agree, how much directional structure can the observer's slice retain?** `MODEL` The [all-start equatorial experiment](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-all-starts-even-readout) gives two means at each starting point $p\in S^3$. Let $g$ be the even part of the common endpoint readout minus its spherical mean, and let $Dg=(P-P^2)g$ be the difference of the two means. Errors below are root mean squares over all starts with normalized spherical measure. For the degree-$d$ spherical harmonic component $g_d$, write $\|g\|_{H^{-1}}^2=\sum_{d\ge2}\|g_d\|_2^2/(d+1)^2$. This is the standard norm defined by $1-\Delta$ on the unit three-sphere.

`ARGUED` The mean discrepancy measures one negative derivative, with optimal bounds

$$
\frac45\|g\|_{H^{-1}}\ \le\ \|Dg\|_2\ \le\ \frac43\|g\|_{H^{-1}}.
$$

Indeed, for $d=2r$ and $n=d+1$, one-step sampling has multiplier $\lambda=(-1)^r/n$, so the magnitude of the multiplier of $D$ is $(1-\lambda)/n$. On positive even degrees the minimum and maximum of $1-\lambda$ are $4/5$ and $4/3$, attained at degrees four and two respectively. Summing the squared norms of orthogonal components gives the bounds. With only $\|g\|_2=1$ prescribed, single even harmonics of increasing degree make $\|Dg\|_2$ tend to zero.

For an instrument with a specified highest even degree, the [finite-band inverse bound](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-one-two-orthogonal-inverse-gain) gives the optimal factor for recovering the centered even readout from the mean discrepancy.

<a id="octant-inversion-octant-small-excess-fringe"></a>

**At exactly matched elapsed times, how much fringe precision is needed near the direct arc?** `MODEL` Use the [octant clock and interferometer](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-octant-recover-two-leg-lengths) with constant angular speed and no holds. Parameterize the pivot as $w=(\sqrt{1-z^2}\cos h,\sqrt{1-z^2}\sin h,z)$ for $0<h<\pi/2$. Let $\varepsilon=\omega T-\pi/2$ be the total angular length in excess of the direct arc, and let $P$ be the dark-port probability for interference between the loop and its reverse.

`ARGUED` Fix the floor direction $h$ and put $s=\cos h+\sin h$. As $z$ tends to zero,

$$
\varepsilon=\frac{z^2}{\sin(2h)}+O_h(z^4),\qquad
P=\frac{z^2}{(1+s)^2}+O_h(z^4).
$$

For the first expansion, differentiate the two leg lengths in $\arccos w_x+\arccos w_y$ with respect to $z^2$ at zero. Their derivatives are $(\cot h)/2$ and $(\tan h)/2$. The second follows from $P=z^2/[(1+w_x+w_y)^2+z^2]$. The derivative of the excess with respect to $z^2$ is positive at zero. Hence every sufficiently small positive $\varepsilon$ is realized at a unique nearby height for this floor direction, with total length exactly $\pi/2+\varepsilon$. Substituting $\sin(2h)=s^2-1$ eliminates the height and gives

$$
P=\frac{s-1}{s+1}\,\varepsilon+O_h(\varepsilon^2).
$$

Use the two floor directions $(\cos h,\sin h)=(3,4)/5$ and $(5,12)/13$, adjusting their heights to match the elapsed time. The dark-port probabilities are $\varepsilon/6+O(\varepsilon^2)$ and $2\varepsilon/15+O(\varepsilon^2)$ respectively. Their difference is $\varepsilon/30+O(\varepsilon^2)$. If time is known and the absolute error of a probability reading is at most $\eta$, the two prediction intervals are disjoint exactly when $2\eta<|P_1-P_2|$. The floor directions stay a fixed angle apart while the admissible readout error tends to zero with the excess length.

<a id="octant-inversion-octant-clock-error-one-ninth"></a>

**Can an interferometer identify the floor direction if the clock reports an interval?** `MODEL` In the [two-direction experiment](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-octant-small-excess-fringe), the indicated excess angle is $e>0$, while the true excess $\varepsilon$ can lie in $[(1-\delta)e,(1+\delta)e]$ with $0\le\delta<1$. The relative timing tolerance refers to the excess above the direct arc. Each candidate may fit any true elapsed time in the reported interval. First suppose the dark-port probability can be read exactly.

`ARGUED` Write $H=\sin\varepsilon$, $v=\sin(2h)$ and $s=\cos h+\sin h$. Given the true duration and floor direction, the required height satisfies the exact formula

$$
z^2=\frac{H(H+v)}{1+Hv}.
$$

Indeed, $-\cos(a+b)=\sqrt{(1-x^2)(1-y^2)}-xy=H$. Rearranging and squaring gives $z^2=H^2+2Hxy$, while $2xy=(1-z^2)v$. Hence $z^2=v\varepsilon+(1-v^2)\varepsilon^2+O_h(\varepsilon^3)$. Substituting into the exact probability $P=z^2/[(1+s\sqrt{1-z^2})^2+z^2]$ gives

$$
P_h(\varepsilon)=\frac{s-1}{s+1}\varepsilon+
\frac{-s^3+3s-1}{(s+1)^2}\varepsilon^2+O_h(\varepsilon^3).
$$

The two directions $(3,4)/5$ and $(5,12)/13$ have first coefficients $1/6,2/15$ and second coefficients $19/240,503/3900$ respectively. Both probability curves are strictly increasing near zero. For sufficiently small $e$, the signed gap between prediction intervals is $P_1((1-\delta)e)-P_2((1+\delta)e)=(1-9\delta)e/30+O(e^2)$. Positive values give separation and negative values give overlap. At $\delta=1/9$ the first-order term vanishes and the second-order term is $-509e^2/5265$, giving overlap. Thus for fixed $\delta$, an exact probability measurement guarantees identification for all sufficiently small positive $e$ precisely when $\delta<1/9$. If the probability measurement has absolute error at most $\eta$, subtract a further $2\eta$ from the signed gap to obtain the gap between measured intervals.
