# G.8 Timing the Hopf Fiber with Native Gates

Spinors on a single Hopf fiber share a reading on the base sphere. The spherical clock in Chapter 3 assigns length density $c/(1+|z|^2)$ in a stereographic chart. We fix the standard horizontal distribution and measure time along prescribed spinor arcs. [Return to the clock experiments in Chapter 3](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-fiber-clock-readouts).

## Two length scales from four-gate circuits {#ou-fiber-clock-circuits}

`ARGUED` Does the common base metric fix all timing on the three-dimensional spinor space? On the unit quaternion group choose a left-invariant Berger metric invariant under the right $U(1)$ action. In body coordinates let the tangent vector $q(xi+yj+zk)$ have squared norm $b^2x^2+a^2(y^2+z^2)$ with $a,b>0$. The differential of the Hopf map $q\mapsto qi\bar q$ doubles the $j,k$ directions in the unit base sphere and kills the $i$ direction. Rescaling for a Riemannian submersion thus gives base radius $a/2$, with horizontal plane always $q\,\mathrm{span}(j,k)$. Varying $b$ preserves base lengths, horizontal lifts and geometric loop phases while the fiber circumference is $2\pi b$. The preceding base density has scale $c=a$. This comparison assumes the specified homogeneous metric family.

`CERT` Native words calibrate the two scales separately. Start at $1$. Between consecutive gate outputs prescribe the short round great-circle arc and traverse it at common Berger speed $v>0$. This is an additional path and speed calibration. Three address sequences give the following complete signed vertex lists:

$$
\begin{aligned}
(15,6,15,6)&:\quad 1\to j\to-1\to-j\to1,\\
(6,10,6,10)&:\quad 1\to i\to-1\to-i\to1,\\
(15,6,6,10)&:\quad 1\to j\to-1\to-i\to1 .
\end{aligned}
$$

The body angle per leg is $\pi/2$. The first circuit has body axis $j$ throughout, the second $i$ throughout, and the third $j$ on the first two legs and $i$ on the last two. Direct quaternion products verify all entries. The durations are $2\pi a/v,\,2\pi b/v,\,\pi(a+b)/v$, respectively. The vertical-to-horizontal ratio gives $b/a$, and the mixed duration should equal the arithmetic mean of the first two. The horizontal half of the mixed circuit projects to a whole great circle on the base and lifts to $-1$. The remaining vertical half-circle closes the lift over the same base point. If address $30030$ is additionally required to preserve elapsed time on every path, it sends the fiber tangent $i$ at $1$ to the horizontal tangent $j$, forcing $b=a$. The endpoint matrix alone leaves this metric condition open.

<a id="ou-fiber-quarter-turn-crossover"></a>[The small-gap limit near a quarter-turn allocation](appendix-a-native-frame-return-tests.md#ou-frame-quarter-turn-crossover).

<a id="ou-fiber-quarter-turn-crossover-contact"></a>[Two contact coordinates at quadratic order](appendix-a-native-frame-return-tests.md#ou-frame-quarter-turn-crossover-contact).

<a id="ou-fiber-quarter-turn-crossover-optimum"></a>[Passage to the two-contact optimum](appendix-a-native-frame-return-tests.md#ou-frame-quarter-turn-crossover-optimum).

<a id="ou-fiber-quarter-turn-native-persistence"></a>[Persistence for the two native axes at finite gaps](appendix-a-native-frame-return-tests.md#ou-frame-quarter-turn-native-persistence).

<a id="ou-fiber-quarter-turn-native-transition"></a>[The native transition curve near the branch tie](appendix-a-native-frame-return-tests.md#ou-frame-quarter-turn-native-transition).

<a id="ou-fiber-quarter-turn-native-frame-optimum"></a>[Optimality of the planar frame on the balance branch](appendix-a-native-frame-return-tests.md#ou-frame-quarter-turn-native-frame-optimum).

## How much can a single gate stretch a path? {#ou-fiber-clock-distortion}

`ARGUED` Even when fiber length varies over the base, one native gate can test whether the three-dimensional timing metric is round. Fix the preceding base scale $a$ and the standard Hopf horizontal distribution. Replace the vertical scale $b$ by $f(H(q))>0$ for a smooth function on the base, where $H(q)=qi\bar q$. For a native gate $F(q)=Lq\bar R$, its differential acts in body coordinates by $u\mapsto Ru\bar R$. On each of the $64$ native gates, $Ri\bar R$ is one of $\pm j,\pm k$. The rotation thus takes the source vertical axis to a target horizontal axis and one source horizontal axis to the target vertical axis.

At $q$ the source fiber direction is stretched by $a/f(H(q))$, the horizontal direction sent to the target fiber by $f(H(F(q)))/a$, and the remaining horizontal direction by $1$. Let $C_F$ be the least constant such that $C_F^{-1}\ell(\sigma)\le\ell(F\sigma)\le C_F\ell(\sigma)$ for every piecewise smooth curve $\sigma$. Integrating along the curve gives the upper bound. Both $H$ and $H\circ F$ are onto, so shrinking probe arcs approach the stretch factors at the largest and smallest fiber scales. Thus $C_F=\max\{(\max f)/a,\,a/(\min f)\}$.

A single gate preserves timing within a factor $C$ at every starting point, for arbitrarily short probe arcs in every tangent direction, exactly when $a/C\le f\le Ca$ on the entire base. Under this condition all native gates satisfy the same length bound. In particular, one gate preserving length everywhere forces $f\equiv a$. The vertical half of the mixed circuit above can resolve the fiber scale at its starting base point. The global test also requires varying the starting point and probe direction.

<a id="ou-fiber-native-all-frame-quarter-turn"></a>[Quarter-turn laboratory frames](appendix-a-native-frame-return-tests.md#ou-fiber-native-all-frame-quarter-turn) · <a id="ou-fiber-native-frame-cover-chart"></a>[reduction of frame space](appendix-a-native-frame-return-tests.md#ou-fiber-native-frame-cover-chart) · <a id="ou-fiber-native-frame-cover-outer"></a>[outer interval witnesses](appendix-a-native-frame-return-tests.md#ou-fiber-native-frame-cover-outer) · <a id="ou-fiber-native-frame-cover-local"></a>[local derivative bound](appendix-a-native-frame-return-tests.md#ou-fiber-native-frame-cover-local)

## When does antipodal cap separation obey an exact sine law? {#ou-fiber-antipodal-exact-box}

[See the full derivation](appendix-g-spherical-cap-box-distance.md#ou-fiber-antipodal-exact-box)

- <a id="ou-fiber-antipodal-sine-sharp"></a>[Sharp uniform threshold](appendix-g-spherical-cap-box-distance.md#ou-fiber-antipodal-sine-sharp)
- <a id="ou-fiber-antipodal-midpoint-box"></a>[Midpoint test for a finite angular gap](appendix-g-spherical-cap-box-distance.md#ou-fiber-antipodal-midpoint-box)
- <a id="ou-fiber-antipodal-frame-comparison"></a>[Axis and body-diagonal frames](appendix-g-spherical-cap-box-distance.md#ou-fiber-antipodal-frame-comparison)

## Shrinking a three-gate circuit {#ou-fiber-clock-shrinking}

`ARGUED` Can a shrinking closed route resolve the fiber timing scale? Start at $q_0=w+ri$ with $w=\sqrt{1-r^2}$, $0<r<1$, and apply address $30030$ three times. Its vertices are $w+ri,w+rj,w+rk$ and back to the start. Join them by the prescribed short round great-circle arcs. The body angle of each leg is $\alpha=\arccos(1-r^2)$. Its body axis is the normalized imaginary part of $\bar q_{\rm start}q_{\rm end}$. The squared vertical components of these axes in order are $u,h,u$, where $u=(1-r^2)/(2-r^2)$ and $h=r^2/(2-r^2)$.

With the homogeneous Berger clock, divide the total duration $T_3$ by the nominal duration $a\alpha/v$ of one horizontal arc to obtain

$$
\frac{vT_3}{a\alpha}
=2\sqrt{1+((b/a)^2-1)u}+\sqrt{1+((b/a)^2-1)h}
\ \longrightarrow\ 1+\sqrt{2(1+(b/a)^2)} .
$$

The limit as $r\downarrow0$ is strictly increasing for $b/a>0$, so it determines that ratio. With a continuous variable fiber scale all three arcs shrink to $q=1$, and the same limit uses $b=f(i)$ at the chosen point. Since normalization divides by $\alpha$, recovering this exact limit with an absolute timer requires error $o(\alpha)$ in fixed time units. The prescribed round arcs give experimental paths even when the timing metric is anisotropic.

At $r^2=1/2$ all three weights equal $1/3$ and $\alpha=\pi/3$. Using the preceding horizontal half-circle duration $T_H=\pi a/v$ gives the exact single-loop inversion $b/a=\sqrt{3(T_3/T_H)^2-2}$ in the homogeneous model. This supplies an independent calibration at finite radius.

## The fiber clock gradient from two circuits {#ou-fiber-clock-gradient}

`ARGUED` Prepare two spinors $w\pm ri$ on the same Hopf fiber. Both project to $i$, but their circuits sample opposite sides of that point. To measure the direction in which the fiber clock speeds up, repeat gate $30030$ three times in one experiment and gate $910$ three times in another. Their cycles on imaginary axes are $i,j,k,i$ and $i,k,-j,i$, respectively. Keep the prescribed short round arcs, common metric speed $v$, and horizontal scale $a$. Write $\kappa=f/a$ for the positive fiber ratio on the base and $\kappa_0$ for its value at the pole. Set $B_m^\pm=vT_m^\pm/(a\alpha)$ and $D_m=(B_m^+-B_m^-)/(2r)$. For $\kappa$ of class $C^3$ near the pole,

$$
(D_{30030},D_{910})=
\frac{\kappa_0}{\sqrt{2(1+\kappa_0^2)}}
\bigl(\partial_j\kappa-\partial_k\kappa,\,\partial_j\kappa+\partial_k\kappa\bigr)_i+O(r^2).
$$

The mean of the two normalized readings for either gate is $1+\sqrt{2(1+\kappa_0^2)}+O(r^2)$. Calibrate the scale from the mean, then add and subtract the two differences to obtain independent directional derivatives.

On the first and last legs the squared vertical weight tends to $1/2$. On the middle leg it is $O(r^2)$. Write $q=1+rV+O(r^2)$ along the shrinking positive preparation. Then $H(q)=i+2r(V\times i)+O(r^2)$. The mean displacement coefficients of the first and last legs sum to $j-k$ for the first circuit and $j+k$ for the second. Switching preparation reverses all odd powers, and normalized arc interpolation is smooth in the signed radius. The centered difference therefore has remainder $O(r^2)$. If each duration has absolute error at most $\eta$, the difference incurs a further error $O(\eta/r^2)$ for fixed $a/v$. This sets a cost for shrinking the circuit at finite precision.

## The sharp quadratic loss for two calibrated transverse probes {#ou-fiber-transverse-quadratic-loss}

At a generic allocation angle the loss in resolution is quadratic when both transverse probes may be chosen freely. Native probes can lose resolution at first order. The contact calculation and the estimates for frames that vary with the gap appear in [the transverse-probe derivation](appendix-a-two-shape-tangent-clocks.md#ou-fiber-transverse-quadratic-loss-derivation).

- <a id="ou-fiber-transverse-quadratic-contact"></a>[The contact problem](appendix-a-two-shape-tangent-clocks.md#ou-fiber-transverse-quadratic-contact-derivation)
- <a id="ou-fiber-transverse-quadratic-moving-frame"></a>[Gap-dependent frames](appendix-a-two-shape-tangent-clocks.md#ou-fiber-transverse-quadratic-moving-frame-derivation)
- <a id="ou-fiber-transverse-quadratic-tilt"></a>[Minimizing over the laboratory complement](appendix-a-two-shape-tangent-clocks.md#ou-fiber-transverse-quadratic-tilt-derivation)
- <a id="ou-fiber-transverse-native-mixtures"></a>[What the native gate alphabet preserves](appendix-a-two-shape-tangent-clocks.md#ou-fiber-transverse-native-mixtures-derivation)

## What do three circuits with separate leg timings recover? {#ou-fiber-clock-local-metric}

Three circuits with separate leg timings supply the six directional readings needed to recover the local timing metric. [Calculation and conditioning](appendix-a-two-shape-tangent-clocks.md#ou-three-circuit-metric-recovery)

## What does phase error between two gates leave in the report? {#ou-fiber-intergate-phase-drift}

See [intermediate native phases and finite-catalogue readouts](appendix-g-native-phase-readouts.md#ou-fiber-intergate-phase-drift-details).

### Do the full direction and the full spinor distinguish the same heights? {#ou-fiber-intergate-full-reports}

See [intermediate native phases and finite-catalogue readouts](appendix-g-native-phase-readouts.md#ou-fiber-intergate-full-reports-details).

### At which gate boundaries can the phase be reset? {#ou-fiber-intergate-checkpoints}

See [intermediate native phases and finite-catalogue readouts](appendix-g-native-phase-readouts.md#ou-fiber-intergate-checkpoints-details).

- <a id="ou-fiber-quarter-turn-threshold"></a> [The exact finite-gap threshold at the two quarter-turn allocations](appendix-a-native-frame-return-tests.md#frame-test-quarter-turn-threshold)
- <a id="ou-fiber-quarter-turn-reduction"></a> [Reducing the planar box distance](appendix-a-native-frame-return-tests.md#frame-test-quarter-turn-reduction)
- <a id="ou-fiber-quarter-turn-loss"></a> [The first loss of the geodesic bound](appendix-a-native-frame-return-tests.md#frame-test-quarter-turn-loss)

At $\alpha=t=\pi/4$ the first ball is the identity, $\beta=1/2$, $h=0$, and $m=1$. The balance root satisfies $2a_+=1/2-a_+^2$. Substituting it gives the exact aligned-frame box distance $(2+\sqrt2)(\sqrt3-1)/2$. As $t$ decreases from $\pi/4$, the second ball still contains the minimizing witness from this gap and the first ball still contains the identity. This gives the same upper bound for that frame. [An alternative singleton calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7298479126)

## Calibrating the fixed-lag comparison with two native rays {#ou-fiber-clock-affine-references}

For the derivation and calibration bounds, see [Calibrating the fixed-lag comparison with two native rays](appendix-a-native-frame-return-tests.md#ou-fixed-lag-two-ray-calibration).

### Height intervals with imperfect reference rays {#ou-fiber-reference-errors}

For the derivation and calibration bounds, see [Height intervals with imperfect reference rays](appendix-a-native-frame-return-tests.md#ou-fixed-lag-reference-errors).

### When the two reference rays rotate together {#ou-fiber-common-reference-rotation}

For the derivation and calibration bounds, see [When the two reference rays rotate together](appendix-a-native-frame-return-tests.md#ou-fixed-lag-common-rotation).

[Resolution with two coordinates](appendix-g-spherical-cap-box-distance.md#ou-fiber-cap-tangency-box)

## Which fiber timings survive a change of horizontal connection? {#ou-fiber-clock-connection-alias}

`CERT` Start at $x=(-109,25,63,-13)/\sqrt{16644}$, apply gates $30030,14$ to obtain $y,z$, and use gate $910$ to reach $z$ directly from $x$. The short round great-circle arcs form an exact right triangle. Also prepare the three conjugate vertices for a mirror experiment. [Integer calculation of the right angle](appendix-a-rational-orthogonal-gates.md). At $H(x)$ the unnormalized horizontal body coordinates of the first and direct tangents are $(5548,-9728)$ and $(5256,-8436)$, with determinant $4327440$. The other four projected arcs miss $H(x)$ because each real plane spanned by its endpoints intersects $\operatorname{span}_{\mathbb R}(x,xi)$ only at zero. Local base coordinates $(s,t)$ can thus put the two projected arcs on the coordinate axes, parametrized by their original round arc lengths.

`ARGUED` Fix the base metric $g_B$ and standard connection $\alpha_0=\langle dq,qi\rangle$, with initial fiber radius one. Allow total-space metrics $H^*g_B+\ell^2(\alpha_0+H^*d\chi)^2$. Take a smooth cutoff $\eta$ equal to one on $[-1/4,1/4]$ and zero outside $[-1/2,1/2]$. Choose $R>0$ small enough that the coordinate square misses the other four edges. Put $f(s)=s^2\eta(s/R)/R$, $\ell^{-1}=1+c f'(s)\eta(t/R)$, and $\chi=c p f(s)\eta(t/R)$. Here $c>0$ is small enough to keep $\ell>0$ and $p$ is the constant reading of $\alpha_0$ on the first leg's round unit tangent. Extend by the original metric outside the square. Along the first leg the lifted tangent gives exactly $p$ under $\ell(\alpha_0+d\chi)$. On the direct leg both perturbations have zero tangential contribution. All six prescribed arcs therefore retain their pointwise speeds. The connections differ by an exact form and give the same Hopf phase on every closed loop. Also $\chi$ vanishes at all prepared endpoints.

At the initial base point the original $d\ell=0$ changes to $d\ell=-2c\,ds/R$. There is an independent reading for this difference. At $(R/8,0)$ a complete fiber orbit has circumference relative to the initial fiber circumference $1/(1+c/4)$ in place of one. Thus these finitely many right and mirrored routes allow different fiber-length gradients even with full speed traces and closed-loop phases. Measuring a fiber circumference at another base point distinguishes the models.

## The six exact arithmetic states of the native and half-beat words {#ou-fiber-six-state-native-continuation}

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

## Approximating a continuous fiber phase with native words {#ou-fiber-phase-native-word-readouts}

How much can one fixed fiber phase bring two entire lifted paths together? `MODEL / ARGUED` Horizontally lift the direct minor arc $PQ$ and the route $POQ$ through a right corner $O$ on the unit base sphere, starting from the same spinor. Set $a=|PO|$, $b=|OQ|$ with $0<a,b<\pi/2$, and $d=\arccos(\cos a\cos b)$. The base altitude from the corner to the direct arc is $h=\arctan((\cot^2a+\cot^2b)^{-1/2})$. In the standard metric of the unit quaternion sphere, the Fréchet distance under order-preserving retiming and the Hausdorff distance between the images both equal $h_3=\arcsin(\sin(a/2)\sin b/\sin d)$. Pair the corner with its perpendicular foot on the great circle of the direct lift. The nearest feet along the two lifted legs occur in order and their distances are greatest at the corner. The order of the two legs matters when the initial spinor is shared.

If the entire direct lift may be right-multiplied by one constant phase $e^{i\psi}$, the least distance falls to $h/2$. The Hopf projection to the unit base sphere expands distances by at most a factor of two. Adjusting the lift at the base foot to its nearest fiber point to the corner attains that lower bound. [The two horizontal lifts and their phase calibration](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7299845774)

A native word that must preserve the Hopf reading pointwise for all inputs has central left factor and right factor commuting with $i$. In the binary tetrahedral group the possible right factors are exactly $1,-1,i,-i$. The available relative phases are therefore multiples of $\pi/2$. For the acute legs above, each nonidentity phase already costs at least $\pi/2>h_3$ at the common start, so the best native adjustment is the identity. With a tunable phase, taking $a=p\epsilon,b=q\epsilon$ gives a saving over the common-start calibration of $p^5q\,\epsilon^3/[16(p^2+q^2)^{3/2}]+O(\epsilon^5)$. [The all-input constraint on native gates and the resolution of a tunable phase](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7299950315)

`MODEL` How accurately can the $64$ native gates reproduce a continuous fiber phase $T_a(q)=q(\cos a+i\sin a)$ for $0\le a\le\pi/2$? Allow arbitrary word lengths and use the real operator norm on signed spinors. The closest single word has error $2\sin(\min(a,\pi/2-a)/2)$. On input $1$ every word outputs a Hurwitz unit. These are the $8$ signed coordinate units $\{\pm1,\pm i,\pm j,\pm k\}$ and the $16$ half-integral units $(\pm1\pm i\pm j\pm k)/2$, with four independent signs in the latter expression. The inner product of any of the $24$ possibilities with $\cos a+i\sin a$ is at most $\max(\cos a,\sin a)$. The identity minimizes the error for $0\le a\le\pi/4$, and right multiplication by $i$ minimizes it for $\pi/4\le a\le\pi/2$. At $a=\pi/4$ both give the same error $2\sin(\pi/8)$ on every unit spinor. Gates $1$ then $330$ implement right multiplication by $i$.

If the detector instead averages the signed output vectors over a random choice of words, the smallest operator error is $(\cos a+\sin a-1)/\sqrt2$. Every Hurwitz output $(w,x,y,z)$ of input $1$ satisfies $w+x\le1$. The perpendicular projection of the target onto $w+x=1$ lies on the edge from $1$ to $i$. Mixing the two corresponding right multiplications realizes that projection with the same error for every unit input. A detector that divides the averaged vector by its norm can even reproduce the target direction exactly on every input. Choose the two words with probabilities proportional to $\cos a$ and $\sin a$. The retained norm is then $1/(\cos a+\sin a)$, the greatest possible when the mean must point in the exact target direction for input $1$. Recording this norm distinguishes directional agreement from exact action on each spinor.

### Approximating a fiber phase with native words under Hopf observation {#ou-fiber-phase-hopf-direction-errors}

The single-word and randomized simulations above read signed spinors. Here the target is still right multiplication $T_a$, and each record yields a Hopf direction. The input is uniform over the $24$ Hurwitz spinors, and the word is sampled independently.

The numerical example below uses the [four-center preparation in Chapter 14](ch14-624-channels-and-memory-rank.md). The short-time error uses its [real-part cusp](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp) and [signed slope](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-paired-ordinate-sine-derivative).

`MODEL` Averaging the Hopf directions on individual records gives another test of an attempted continuous fiber phase. Use all $24$ Hurwitz input spinors $q$ equally often, with a random native word $W$ chosen independently of the input. Write $h_n(q)=qn\bar q$. Record two correlations,

$$
I=\mathbb E[h_i(Wq)\cdot h_i(q)],\qquad C=\mathbb E[h_j(Wq)\cdot h_k(q)] .
$$

The first reads the preservation of the original fiber axis. The second reads a signed transverse rotation. The attainable pairs for arbitrary mixtures of arbitrary-length native words are exactly $|I|+|C|\le1$.

`ARGUED` For a fixed $Wq=u q\bar v$, averaging over the Hurwitz inputs replaces the left rotation $R_u$ by $(\operatorname{tr}R_u)I_3/3$ in the input frame. On the right the three axes are permuted cyclically up to sign. If $R_{\bar v}$ sends $j$ to $\pm k$, it carries $i$ away from the $i$ axis, so at most one correlation is nonzero for any word. Pure right actions attain $(1,0),(-1,0),(0,1),(0,-1)$, proving the claim by mixing. An exact fiber phase $q\mapsto qe^{ia}$ instead gives $(1,\sin(2a))$. The smallest possible maximum absolute error in these two correlations for a native mixture is $|\sin(2a)|/2$. For $0<a<\pi/2$ it is strictly positive even though the normalized signed-spinor mean in the preceding experiment reproduces the target direction exactly.

`MODEL` A clock using the shared signed ordinate sends $q$ to $qe^{i\gamma t/2}$ on each record. Consider its mean Hopf direction separately for every unit input $q$ and every unit analyzer axis $n$. In the frame of the input rotation $R_q$, the mean action on $n$ fixes $i$ and multiplies the transverse plane as a complex line by $F(t)=A+iB$. A simulator may sample any native word independently of $q,n$. Measure its error by the largest Euclidean difference of the two mean vectors over all $q,n$. If $|A|\le1-2|B|/3$, the smallest possible error is exactly $2|B|/3$.

`ARGUED` To bound the error from below, average the response in the input frame over the $24$ Hurwitz inputs. Let $I$ be the axial entry and $S$ half the difference of the two opposite off-diagonal transverse entries, signed so that the target gives $S=B$. A fixed word gives a tetrahedral rotation times the normalized trace of its left rotation. A right action carrying $j$ to $\pm k$ or $k$ to $\pm j$ has zero axial entry and at most one of those off-diagonal entries is nonzero. Hence $|S|\le(1-I)/2$ for every mixture. An error at most $\epsilon$ requires $I\ge1-\epsilon$ and $|S-B|\le\epsilon$. Conversely put weight $2|B|/3$ on the uniform mixture of the four pure right actions whose transverse skew has sign $B$ and magnitude $1/2$. Their mean has zero axial and diagonal entries and transverse skew of that same signed magnitude. With the remaining weight, mix the identity and right multiplication by $i$ to set the transverse real part to $A$. This attains the bound on the full sphere. For $B=0$ only the last two words are needed.

`CERT` At $t=1/7000$ the full four-center Poisson preparation of width $10^{-5}$ satisfies the real-part condition, and the optimal uniform error lies between $0.6664115762$ and $0.6664115771$. The interval retains each component's central atom and bounds all other signed ordinates by their total mass. The finite-word obstruction and the condition on $A,B$ apply to any phase distribution with that mean.

`ARGUED` The same simulator has an exact optimization for *every* complex mean phase $A+iB$. Put $u=1-|A|$, $b=|B|$ and write $x_+=\max(x,0)$. Its best uniform error is

$$
\min_{0\le f\le\min(1,2b)}\max\left\{ f,\ \sqrt{(f-u)_+^2+(b-f/2)^2}\right\}.
$$

To obtain the lower bound, average in the Hurwitz input frame and average the resulting matrix under conjugation by quarter turns around $i$. These averages preserve the target and cannot increase the operator error. Write $I$ for the resulting axial entry and $C+iS$ for the transverse block. Every native word satisfies $I+2|S|\le1$ and $|C|+2|S|\le1$. Taking $f=2|S|$ gives the displayed lower bound. A value above $2b$ is dominated by reducing it to $2b$. The mixtures just constructed attain every trial value with $I=1-f$, transverse skew of the target sign and the nearest allowed real part.

For a fixed nonzero ordinate $\gamma$, $F(t)=e^{i\gamma t}$ has $u/b\to0$. The optimum error is asymptotic to $2|\gamma t|/\sqrt5$. Indeed the transverse distance is minimized at $f=(4u+2b)/5$ in this regime and exceeds the axial error there. The full signed four-center clock instead has $u$ of order $|t|\log(1/|t|)$ and $b\sim|I'(0)t|$, where $I(t)=\Im F(t)$. Thus for all sufficiently small nonzero $t$ its optimal error is exactly $2|\Im F(t)|/3$. The positive and negative zero weights differ by $O(|\gamma|^{-3})$ in each remote pair, giving the finite signed slope. The change in the native simulation error depends on how the spectral law approaches the real point $1$.

`ARGUED` For the input-frame average used above, how many different native preparations are necessary? Overall spinor sign does not change its rotation, so combine antipodal inputs from the $24$ Hurwitz units into $12$ rays. Suppose the average of $R_q^T M R_q$ is required to equal $(\operatorname{tr} M)I_3/3$ for every real matrix $M$. Then **every one of the twelve rays must have weight $1/12$**. Each ray acts on coordinates by one of three cyclic permutations with one of four sign patterns of product $1$. The tests on diagonal matrix units require total weight $1/3$ in each permutation. For an off-diagonal matrix unit each permutation contributes to its own entry. Its sign is a product of two signs, equal to the third sign. The tests therefore require three vanishing weighted sign sums in each permutation. Inverting these sums together with the total weight gives four equal probabilities within that permutation.

This calibration has a sharp finite tolerance. If every matrix-unit test is accurate to $\eta$ in each entry, every ray probability differs from $1/12$ by at most $\eta$. Indeed each probability is one quarter of the permutation weight plus its three appropriately signed sums, all four terms enclosed to accuracy $\eta$. Omitting one ray therefore costs at least $1/12$ in some tested entry. The bound is attained by leaving the other three weights in its permutation unchanged and distributing the missing mass equally among the eight rays of the other two permutations. This minimum concerns a single distribution that calibrates the entire conjugation average.

<a id="ou-native-hurwitz-triple-distance"></a>

**When a rotor is reused three times, how much detection probability does its distance from the nearest native ray guarantee?** `MODEL` Let $\mathcal H$ be the twelve Hurwitz rays, represented by the four coordinate units and the eight vectors $(1,\pm1,\pm1,\pm1)/2$. In a calibrated frame use the same unknown unit rotor $q$ to prepare three independent normalized Choi states. Projecting $q^{\otimes3}$ onto the orthogonal complement of the span of $\{h^{\otimes3}:h\in\mathcal H\}$ flags with probability $F(q)=5\sum_i q_i^4-4\sum_i q_i^6-1$. Write $d(q)=1-\max_{h\in\mathcal H}|q\cdot h|^2$ for the squared-overlap deficit from the nearest native ray.

`ARGUED / CERT` Every unit rotor satisfies **$F(q)\ge(5/6)d(q)$**. The constant is sharp. At $(2,1,1,0)/\sqrt6$ the flag probability is $5/18$ and the deficit is $1/3$. Independent coordinate sign changes and permutations of this vector give all nonnative equality cases. In particular, if $d(q)\ge\delta$, the probability of missing the rotor in all $N$ independent three-use tests is at most $(1-5\delta/6)^N$.

The following integer calculation verifies the bound globally. Sort the absolute coordinates and write $q=x/\sqrt S$ with $x_0\ge x_1\ge x_2\ge x_3\ge0$ and $S=\sum_i x_i^2$. The largest absolute overlap is $M/(2\sqrt S)$, where $M=\max(2x_0,\sum_i x_i)$. Regard the expression below as a polynomial in four nonnegative variables $\lambda_j$.
$$
24S^3(F-5d/6)=120S\sum_i x_i^4-96\sum_i x_i^6-44S^3+5M^2S^2,\qquad x=\sum_{j=1}^4\lambda_j v_j.
$$
Set $A=(1,0,0,0)$, $B=(1,1,0,0)$, $C=(2,1,1,0)$, $D=(3,1,1,1)$, $E=(1,1,1,0)$ and $G=(1,1,1,1)$. In the section $x_0=1$ the sorted region is the tetrahedron $ABEG$. The plane $\sum_{i>0}x_i=1$ passes through $B$ and meets $AE,AG$ on the rays $C,D$, respectively. On the far side the pyramid with apex $B$ has base $CEGD$. Splitting its base along $CG$ gives the last two rows.

| Ordered generators and $M$ | Positive coefficients out of 84 | Least positive coefficient | Four pure sixth-power coefficients | Least of the six $\lambda_i^3\lambda_j^3$ coefficients, $i<j$ |
|---|---:|---:|---|---:|
| $A,B,C,D$, $2x_0$ | 78 | 16 | $0,16,0,576$ | 112 |
| $B,C,E,G$, $\sum_i x_i$ | 78 | 9 | $16,0,9,0$ | 448 |
| $B,C,D,G$, $\sum_i x_i$ | 78 | 16 | $16,0,576,0$ | 896 |

To reproduce a row, form the four linear polynomials $x_i=\sum_j(v_j)_i\lambda_j$ from its ordered generators. Substitute them above and collect the coefficients of $\lambda_1^{k_1}\cdots\lambda_4^{k_4}$ for $\sum k_j=6$. The remaining six coefficients in each row are zero. When any two $\lambda_j$ are positive, their mixed cubic product is strictly positive. On a single generator the pure sixth-power coefficient vanishes only at $A,C,G$. The rays $A,G$ are native, and $C$ gives the stated nonnative equality direction.

### Calibration on real spinor rays {#ou-fiber-real-spinor-ray-calibration}

[Calibration on real spinor rays](appendix-a-native-frame-return-tests.md#ou-return-real-spinor-ray-calibration).

### Covering the fiber with an added rational right rotor {#ou-fiber-rational-right-rotor}

`MODEL` For native words, the four phases above exhaust the actions that preserve the Hopf reading pointwise. Suppose the preparation can also right-multiply by $c=(3+4i)/5$ and $c^{-1}=(3-4i)/5$. The step count includes only the added operations. The native word rules still govern the 64 addresses.

`ARGUED` Write $h_i(q)=qi\bar q$. Since $c\bar c=1$ and $ci=ic$, we have $h_i(qc)=qci\bar c\bar q=h_i(q)$. The same holds for the inverse, so every prefix of a word in the two added operations preserves the reading. In coordinates $q=z_1+jz_2$ with $z_1,z_2\in\mathbb{C}_i$, right multiplication by $c$ multiplies both complex components by $c$. Let $\theta=\arctan(4/3)$ be the angle in radians and $\xi=\theta/(2\pi)$ the angle in turns. If $\xi$ were rational, $c$ would be a root of unity. Then $c+c^{-1}=6/5$ would be a rational algebraic integer and hence an integer, a contradiction.

Take consecutive continued-fraction convergents $p/n$ and $p'/m$ of $\xi$ with $n>m>0$. The errors $e=n\xi-p$ and $e'=m\xi-p'$ have opposite signs, and the determinant identity gives $n|e'|+m|e|=1$. Step through the indices $0,\ldots,n-1$ by $j\mapsto j+\operatorname{sgn}(e')m\bmod n$. Since $n,m$ are coprime, this visits all $n$ indices. The phase $j\xi\bmod 1$ advances by $|e'|$ each time, with an extra $|e|$ when the index wraps around. There are $m$ wraps and the steps sum to one turn. This gives the circular order and a largest gap of $|e'|+|e|$ turns.

Set $F_N=\{c^j:|j|\le N\}$. For $N=\lfloor n/2\rfloor$, shifting the indices fits the $n$ points inside $F_N$. The midpoint of each gap is farthest from its two neighboring phases. Converted to radians, the covering radius satisfies

$$
\delta_N\le\pi(|e'|+|e|)<2\pi/n.
$$

The last inequality uses $|e'|<1/n$ and $|e|<1/n$. The convergent denominators grow without bound, so for any unit spinor $q$ the integer-power orbit $\{qc^j:j\in\mathbb{Z}\}$ is dense in $qU(1)_i$. To compute a finite cover, write $\theta$ as one eighth of a turn plus $\arctan(1/7)$. Alternating arctangent bounds and Machin's identity give $0.14758361765043327417<\xi<0.14758361765043327418$. This interval gives adjacent convergents $2043/13843$ and $6526/44219$. The half-gap formula then gives $\delta_N<9.504\times10^{-5}$ radians at $N=22109$.

### Error and odd-mode signs for the paired Gaussian kernel {#ou-fiber-rational-rotor-paired-gaussian}

`MODEL` In the nineteen-site zero-shift endpoint Gaussian with a common frame, take a complex gain $K$ supplied externally to the preparation. Write $s=|K|$, $D>s$, $x,y\in\mathbb{C}^2$ and $v=x^*y$. Rotating the left and right endpoints through $\alpha,\beta$ multiplies $v$ by $e^{i(\beta-\alpha)}$. The rotated kernel is

$$
\exp[-D(\|x\|^2+\|y\|^2)+2\Re(Kve^{i(\beta-\alpha)})].
$$

Relative to uniform angular probability, use the Poisson density $P_z(\gamma)=(1-|z|^2)/|e^{i\gamma}-z|^2$. Set $M=32>s$, $a=\bar K/M$ and $b=\sqrt{s/M}(1+\bar K/s)/2$, with $b=0$ when $s=0$. The right density is $(P_a(2\gamma)+P_b(\gamma))/2$. The left density uses the same formula at $\bar K$. Draw the two angles independently conditional on $K$. Average the original kernel and its endpoint exchange in the common frame with equal weights. With $x,y$ held fixed, the exchange term replaces $(K,\alpha,\beta)$ by $(\bar K,\beta,\alpha)$. Call the continuous paired kernel $G$ and the one with each angle rounded to a nearest phase of $F_N$ before rotation $G_N$. Break ties independently and uniformly so that the rounding law commutes with angle reversal.

`ARGUED` Couple the kernels using the same two original draws. Rounding changes their relative angle by at most $2\delta_N$ in circular distance. The exponent is nonpositive because $D>s$ and $2|v|\le\|x\|^2+\|y\|^2$. The derivative of the rotated kernel with respect to the relative angle therefore has magnitude at most $2s|v|$. Averaging over the draws and the two orientations gives

$$
\sup_{\|x\|,\|y\|\le L}|G_N(x,y)-G(x,y)|\le 4sL^2\delta_N .
$$

The nineteen-site bound $s<26.286$ gives kernel error below $0.01$ at $L=1$, $N=22109$. The uniform bound also holds after integrating over a positive background measure of unit mass. For a reflection test $f$ supported on the unit ball and integrated against Lebesgue measure, multiply the kernel bound by $\|f\|_1^2$ to bound the quadratic-form error. The real four-dimensional unit ball has volume less than $5$, so this error is less than $0.05\|f\|_2^2$ for $f\ne0$.

`MODEL` Another preparation rounds to the two adjacent orbit phases with probabilities proportional to the arc length to the opposite endpoint. For an input angle $\gamma$ in a gap, choose consecutive real lifts $\ell<\gamma<r$, shifting an endpoint by a full turn across the cut. Set $a_\gamma=\gamma-\ell$ and $b_\gamma=r-\gamma$. Choose $\ell$ with probability $b_\gamma/(a_\gamma+b_\gamma)$ and $r$ with probability $a_\gamma/(a_\gamma+b_\gamma)$, then reduce the output modulo a full turn. A grid point maps to itself. Conditional on the original angles, round the endpoints independently and call the resulting paired kernel $G_N^{\mathrm{cen}}$. For the numerical bound, the nineteen-site precision certificate supplies $D-s>0.6723$. Minimizing the full precision quadratic form over the eliminated variables passes its eigenvalue lower bound to the endpoint Schur complement because the full vector's norm bounds the endpoint norm from above. The least eigenvalue of this complement is $D-s$.

`ARGUED` On the chosen lift the signed error $E_\gamma$ takes values $-a_\gamma,b_\gamma$, with conditional mean zero and conditional variance $V_\gamma=a_\gamma b_\gamma\le\delta_N^2$, since each gap is at most $2\delta_N$ long. At grid points $V_\gamma=0$. By conditional independence the relative angle error $E=E_\beta-E_\alpha$ has conditional mean zero and variance

$$
\operatorname{Var}(E\mid\alpha,\beta)=V_\alpha+V_\beta\le 2\delta_N^2.
$$

For a real $2\pi$-periodic $C^2$ function $g$ of the relative angle, the linear term in Taylor's formula has conditional mean zero. The absolute conditional averaging error is at most $\tfrac12(V_\alpha+V_\beta)\|g''\|_\infty\le\delta_N^2\|g''\|_\infty$.

Set $A=\|x\|^2+\|y\|^2$ and $d=2s|v|$. In either orientation the rotated kernel is a shift or reversal of $F(t)=e^{-DA+d\cos t}$. Setting $w=d(1-\cos t)$ and differentiating gives

$$
F''(t)=d e^{-DA+d-w}\bigl[w+(w-1)\cos t\bigr].
$$

For $0\le w\le1$ the bracket lies in $[2w-1,1]$, so its magnitude is at most $1\le e^w$. For $w\ge1$ it lies in $[1,2w-1]$, and $2w-1\le1+w+w^2/2\le e^w$. Thus $\|F''\|_\infty=d e^{-DA+d}$, with equality at $t=0$. Using $d\le sA$ and averaging over the angles and both orientations gives

$$
\begin{aligned}
|G_N^{\mathrm{cen}}(x,y)-G(x,y)|&\le \delta_N^2 d e^{-DA+d}\\
&\le \delta_N^2 s A e^{-(D-s)A}.
\end{aligned}
$$

For $\|x\|,\|y\|\le L$, the last expression is maximized at $A_*=\min\{2L^2,1/(D-s)\}$. It is at most $2sL^2\delta_N^2$ and at most $s\delta_N^2/[\mathrm{e}(D-s)]$. Substituting $s<26.286$, $D-s>0.6723$ and $\delta_N<9.504\times10^{-5}$ into the latter bound gives a unit-ball kernel error below $1.300\times10^{-7}$ at $N=22109$. Interval elimination tests the precision bound on 32 equidistant nodes for each clock and extends it to the full phase torus using the operator norm of the clock phase perturbation. [Nineteen-site matrix](https://github.com/the-omega-institute/trureturing-experiments/blob/d5403d62c7ad07fc0bf1b984099403b6155a2730/experiments/ch39-omega-research/replay/ch39-arc-relative-determinant.py)

`ARGUED` The continuous paired kernel gives a nonnegative quadratic form in this preparation. Write $\mu_k=\mathbb E e^{ik\beta}$ for the right angle moment. The left law reverses the right angle, so independence makes the relative angle moment $\mu_k^2$. For $s>0$, put $t=(1+\Re K/s)/2$, so $b^2=at$. Expanding the Poisson density as geometric series gives $\mu_{2j}=a^j(1+t^j)/2$ for $j\ge1$ and $\mu_{2j+1}=ba^jt^j/2$ for $j\ge0$. Thus $K^k\mu_k^2=s^k|\mu_k|^2$ for $k>0$. In the expansion of the Gaussian cross term, the coefficient of $v^m\bar v^n$ is $s^{m+n}|\mu_{m-n}|^2/(m!n!)$, with $\mu_0=1$. With the Gaussian factors included, each term is a nonnegative multiple of the Gram kernel of $x\mapsto e^{-D\|x\|^2}x^{\otimes m}\otimes\bar x^{\otimes n}$. The series converges absolutely and uniformly on bounded endpoint balls. At $K=0$ only the product of the two Gaussian factors remains.

`ARGUED` At a fixed negative real gain $K=-s<0$, the exchange law $L_K=R_{\bar K}$ gives identical laws for the independent endpoint draws. If $\nu_k$ is the common law's $k$th moment, the relative angle moment is $|\nu_k|^2$. Restrict the endpoints to a circle of squared radius $u>0$ on the first complex coordinate axis. The $k$th Fourier coefficient of the paired kernel in the endpoint angle difference, for $k>0$, is

$$
(-1)^k e^{-2Du}|\nu_k|^2
\sum_{h\ge0}\frac{(su)^{2h+k}}{h!(h+k)!}.
$$

This follows by expanding the two conjugate cross exponentials and collecting terms with power difference $k$. A nonzero odd moment gives a strictly negative quadratic form for the corresponding character on the circle. Approximate the circle test by a finite weighted sum of point masses, then replace each point mass by a smooth bump of unit integral with the original coefficient. By continuity of the kernel, a sufficiently fine sum and small bumps give a bounded, compactly supported volume test with the same strict sign.

The continuous Poisson law has $b=0$ at $K=-s$, so all its odd moments vanish. For a common law supported on finite $F_N$, let $z_\ell,w_\ell$ be its $J$ support points and masses. No nonzero integer power of $c$ equals $-1$, so the $z_\ell^2$ are pairwise distinct. The first $J$ odd moments are the product of the Vandermonde matrix on $z_\ell^2$ and the vector $(w_\ell z_\ell)_\ell$. The matrix is invertible and the vector is nonzero, so some odd $k\le 2J-1\le 4N+1$ gives a strict negative sign. Angle reversal interchanges the two distances, so centered rounding commutes with reversal and leaves independent draws on $F_N$ subject to the same odd-mode obstruction. This obstruction concerns independent draws at a fixed gain under the specified exchange. Determining the sign after mixing backgrounds requires the specified integration weights.

## Recovering a relative phase through a hidden native word {#ou-fiber-hidden-native-phase}

`MODEL` In the registered quaternion comparison, prepare fresh copies of $q_D=q$ and $q_B=q\exp(i\beta/2)$ with a common but unknown unit spinor $q$. Take the fixed alphabet $\beta\in\{0,\pi,+\alpha,-\alpha\}$, $0<\alpha\le\pi/2$. Before one shared hidden native gate word $G(z)=az\bar b$, choose a pure-right native tag $t$ and a candidate endpoint. The only report is the oriented vector $H_i(G(q_Dt))$ or $H_i(G(q_Bt))$ in a common output frame. For each report allow arbitrary additive Euclidean error at most $\eta$. The best uniform error threshold is $\eta<\sin(\alpha/4)$ for the signed sine or for the full relative phase pair. In this range four and five exposures, respectively, are sufficient and necessary in the worst case, even with adaptive tag selection.

`ARGUED` Let $(e_0,e_1,e_2)=(i,j,k)$ and $R_z$ denote quaternion conjugation by $z$. The projective Hurwitz group acts on these axes by cyclic permutations with even sign changes. Write each tag as $R_t e_l=s_t(l)e_{l+p(t)}$, with indices modulo three. For the hidden pulled-back axis $R_b^{-1}i=\sigma e_l$, put $M=\sigma R_{a q}$. The exact raw reports are

$$
D_t=s_t(l)M e_{l+p(t)},\qquad B_t=s_t(l)M R_i(\beta)e_{l+p(t)},
$$

where $R_i(\beta)$ is the rotation of signed angle $\beta$ about $i$. Every $l$ and orthogonal frame $M\in O(3)$ are jointly attainable, by choosing $\sigma=\det M$, an appropriate native pulled-back axis and a lift of $\sigma M$ to a unit quaternion. This keeps the dependence of each tag sign on the hidden axis.

Use the three cyclic tags $u^p$, $p=0,1,2$, $u=(1+i+j+k)/2$, with the empty word for $p=0$ and chronological address pairs $(30030,1001)$ and $(1,30)$ for $p=1,2$. The first pair gives $-u$ on the right, with its sign invisible to the Hopf readout. Abbreviate their reports by $D_p,B_p$. The three entries $(D_1\cdot B_0,D_0\cdot B_2,-D_1\cdot B_2)$ are $(0,0,\sin\beta)$, $(\sin\beta,0,0)$ or $(0,\sin\beta,0)$ as $l$ varies. Their sum recovers the sine from four exposures. A fifth exposure $B_1$ gives the cosine as $\min(D_0\cdot B_0,D_1\cdot B_1)$, since at least one of the two queried axes is transverse.

Normalize each noisy vector to unit length. Its angular error is at most $\arcsin\eta$ by the distance to its positive ray. A signed pair angle then has error at most $2\arcsin\eta$. The three sine-bearing angles ideally lie in $\{\pi/2-\alpha,\pi/2,\pi/2+\alpha\}$. Below the stated threshold nearest-level rounding recovers all three ideal values. A nonzero recovered sine determines the phase label. For zero sine, the fifth exposure distinguishes zero from $\pi$ by the maximum of the two same-tag angles, which is either zero or $\pi$ before noise.

For the exposure lower bound, reserve three observed orthogonal unit vectors indexed by the cyclic positions. Answer a query at a globally new position with its reserved vector. Leave $l$ free until a cyclic position is repeated at one endpoint or a position is shared across endpoints. In the first case fix the first queried position as axial, and in the second fix the shared position as axial. The prior distinct-axis responses can be realized for any such $l$. A repeated position now reports its previous vector multiplied by the known sign ratio $s_{\rm new}(l)s_{\rm old}(l)$. Sharing the axial position across endpoints uses the same sign ratio. All new positions still receive their reserved vectors.

With three queries across the two endpoints, this rule can make an endpoint's only cyclic position axial. Changing $\beta$ between $+\alpha$ and $-\alpha$ while holding the other endpoint's frame fixed gives identical replies. Replies from just one endpoint also admit both phases. Thus sine recovery requires four. With four queries and no shared transverse position, the transcript at phase zero is also realized at phase $\pi$ by changing the signs of the unobserved frame axes. Concretely choose a diagonal orthogonal correction equal to $+1$ on every axis queried at $D$, and equal to its entry in $R_i(\pi)$ on every axis queried at $B$. These assignments agree on shared axial positions. A shared transverse position can first occur only at query four, since the prior lock of $l$ consumed a repeat or a share. In that case the earlier responses involve only the axial direction and that transverse direction. Reflect the frame across their plane and replace $\alpha$ by $-\alpha$. This preserves the earlier observations and the final transverse observation after rotation. All changed frames are attainable in the hidden model, so these pairs of hypotheses also give identical adaptive transcripts. Full phase recovery therefore needs five exposures.

At the noise boundary there is a common transcript for every possible tag. Use the same hidden word and one initial $q_0$. Compare $q_D=q_B=q_0$ at phase zero with $q_D=q_0e^{-i\alpha/4}$ and $q_B=q_0e^{i\alpha/4}$ at phase $\alpha$. Each ideal report changes by a spatial rotation of magnitude $\alpha/2$ about the same registered axis, so the Euclidean difference is at most $2\sin(\alpha/4)$. Its midpoint is a valid report for both hypotheses when $\eta\ge\sin(\alpha/4)$. Their sine and full phases differ, proving the threshold even with arbitrarily many repeat exposures. The resulting signed value can be passed to the calibrated fixed RH Fejér readout when its independent zero law and lag command are available.

Which side of a single continuation gate carries the prime clock? Fix the Hopf readout $H_i(q)=qi\bar q$ and write the right trigram as $b=(1+si+tj+uk)/2$. With the left rotation undone, the pulled-back axis $\bar b i b=((st-u)j+(su+t)k)/2$ lies at one of the four vertices $j,k,-j,-k$, two trigrams per vertex. For uniform right trigrams with their labels erased, the transverse quarter-turn between the octant routes preserves the whole square law. If the right trigrams instead come from the cosine signs of $7,11,13$ at the first $100000$ tabulated positive zero ordinates, the total variation after a quarter-turn is $5447/100000$. [Square enumeration and zero-table calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294007564)

To isolate individual prime terms in the first moment, sample the six signs independently conditional on the positive ordinate $\gamma$, with respective means $\cos(\gamma\log p)$ for $p=2,3,5,7,11,13$. Use the critical-line location from [@thm-ou-ch03-imported-rh] and count zeros with analytic multiplicity. The conditional right-axis mean contains single-frequency and product terms from $7,11,13$. Landau's fixed-argument formula removes the products from the height sum scaled by $2\pi/T$, leaving the limit $w=(\log13)j/(2\sqrt{13})-(\log11)k/(2\sqrt{11})$. Here $N(T)$ counts positive zeros through $T$ with multiplicity. When the statistic is an ordinary mean for a uniform draw from those $N(T)$ heights, the corresponding multiplier is $L_T=2\pi N(T)/T$. Apply $L_T$ also to each class-conditional population mean below. Erasing the left trigram removes this leading vector because its eight rotations sum to zero. Retain the bit that marks one left trigram $a_0$, with signed weights $+1,-1$ for the two outcomes. The resulting scaled first moment tends to $R_{a_0}R_qw/4$. Taking the squared norms of the two limiting scaled conditional mean vectors and weighting them by the class probabilities gives $\|R_qw\|^2/7$, since the other seven rotations sum to $-R_{a_0}$. Retaining the first two left bits instead gives $\|R_qw\|^2/2$ in the same squared measure. [Prime terms and signed first moment](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294007564) · [Squared conditional signal](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294081712)

### Four acute addresses suffice for a transverse Hopf readout {#ou-acute-transverse-hopf-menu}

`ARGUED` Let $H_i(q)=qi\bar q$ be the fixed readout of a registered unit spinor in the full four-coordinate carrier. Set $b=(1-i-j-k)/2$, the outer Kun factor. With the left signs $\alpha\in\{\pm1\}^3$, a native address applies $q\mapsto a q\bar b$ for $a=(1+\alpha)/2$. Since $\bar b i b=j$, the measured direction is $aH_j(q)\bar a$. Retain the chosen address and undo $a$ to recover $H_j(q)$.

Put $x=q(2b-1)\bar q$ in imaginary coordinates, so $|x|^2=3$. The signed overlap of the input and the addressed output is $(1+\alpha\cdot x)/4$. Match the signs of $x$ and reverse the sign on a coordinate of least absolute value. The resulting dot product is the sum of the two largest absolute coordinates minus the smallest. It is at least $1$, since it is at least the largest coordinate, and at most $\sqrt6$. Thus the selected native step has overlap in $[1/2,(1+\sqrt6)/4]$. The calibrated signs and absolute coordinate ordering of $x$, or an equivalent comparison of overlaps, suffice to select the address.

A fixed menu with only four addresses also works. Use the two antipodal pairs generated by $\alpha=(-1,-1,-1)$ and $\beta=(1,-1,-1)$. Their addresses are $1,2,15,30$ with outer Kun. Choose the pair with the smaller absolute dot product with $x$ and take its nonnegative sign. The selected dot product is nonnegative and is at most
$$
\frac{|\alpha\cdot x|+|\beta\cdot x|}{2}
\leq\frac{\sqrt8\sqrt3}{2}=\sqrt6,
$$
because the two signed sums of the generators have squared norms $4$ and $8$. This gives strictly acute overlap throughout $[1/4,(1+\sqrt6)/4]$.

Four is minimal for a strictly acute one-step menu with this fixed right factor. At a cube corner $x$, the acceptable left signs are the three Hamming-distance-one neighbors of $x$. Covering the four corners of either sign parity requires at least two left signs of the opposite parity. These corner tests already occur on integer rays. If $u=2b-1$ and $x\ne-u$, take the ray of $x+u$, which satisfies $(x+u)u=x(x+u)$. For $x=-u$, use a nonzero integer imaginary perpendicular to $u$.

The cube-corner test forces a four-address menu to have two signs of each parity. Such a menu also needs an antipodal pair. To see this, write the even-parity tetrahedron as $e_1,e_2,e_3,e_4$. Up to relabeling, a menu without a pair consists of $e_1,e_2,-e_3,-e_4$. Each has dot product $2$ with $e_1+e_2$, so $x=-\sqrt{3}(e_1+e_2)/2$ makes all four overlaps negative. A menu with a pair always works. Use the member of that pair with nonnegative dot product. If its overlap equals one, the remaining sign of opposite parity is at Hamming distance one from $x$ and gives overlap $1/2$. Thus exactly $36-6=30$ four-address menus work. For any such menu, take $x$ perpendicular to an antipodal pair and nonpositive on the projections of the other two signs. The two corresponding closed semicircles in the perpendicular plane intersect. At this input the maximum overlap is $1/4$, proving that the uniform lower overlap $1/4$ is optimal among four-address menus.

For a rational input ray, clear to an integer representative $X$ and prepare $4X$. The numerator of the selected instruction uses $2a$ and $2b$, and its denominator is $4$, so its output is integral. Normalizing the output for $H_i$ recovers the calibrated transverse direction. The argument uses fresh copies with the address selected for each preparation. [Strict-overlap convention](appendix-a-actual-body-transport.md#ou-boundary-full-acute-orbits)

### A smoothed prime-power window for a same-clock gate comparison {#ou-same-clock-prime-gate-pairings}

The single-gate example kept a tag from one side. Suppose instead that two preparations report the same time and give each side the same distribution of tags. Can a directed reading still distinguish how the sides were paired?

**Clock and readout (`MODEL`).** Start every trial at the unit rotor $1$. Use left labels $(1,10)$ and right labels $(7,13)$ in that order, with their product giving the gate address $N$. As in §38.18.4, divisibility by $2,3,5$ and $7,11,13$ gives the left and right trigrams. A divisor contributes $+1$, and its absence contributes $-1$. For each sign triple $\sigma$, set $u_\sigma=(1+\sigma_1 i+\sigma_2 j+\sigma_3 k)/2$. In the ternary transfer $[x,y,z]=xy^{-1}z$ on rational unit rotors, the gate first applies $[u_L,1,q]$ and then sends the result $x$ to $[x,u_R,1]$. This gives $q\mapsto u_Lq\bar u_R$. Traverse the short great-circle arc from $1$ to the gate output on the unit $S^3$ at the same angular speed $v>0$ in each cell. The round metric and these paths specify the clock here. Proper time on the actual arc body and timing along a two-leg orthogonal route require their own paths and metrics. [Bilateral gate encoding (§38.18.4)](https://github.com/the-omega-institute/trureturing-books/blob/8921a429ca1c47c0f619bc11e22e331286f67668/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-4) · [Ternary comparison transfer (§1.3)](https://github.com/the-omega-institute/trureturing-books/blob/8921a429ca1c47c0f619bc11e22e331286f67668/books/omega-math/en/ch01-axiom-omega-and-cic.md#def-ch01-axiom-omega) · [One and two orthogonal turns (§15.5.2)](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#sec-ou-ch15-5-2)

**Four gate products (`ARGUED`).** Write $H_n(q)=qn\bar q$ and fix $d=(i+j)/\sqrt2$. Using $(2,0,0,0)$ as the integer representative of the input, each coordinate in the gate numerator is $\pm4$, so all four gates pass the divisibility test by $4$. Normalizing gives the outputs below. Each has real part $1/2$, so every trial takes $\arccos(1/2)/v=\pi/(3v)$.

| Cell $(a,b)$ | Address $N$ | Coordinates of $2q_N$ | $k\cdot H_k$ | $d\cdot H_d$ | $i\cdot H_k$ |
| --- | ---: | --- | ---: | ---: | ---: |
| $(0,0)$ | $7$ | $(1,-1,1,-1)$ | $0$ | $-1/2$ | $+1$ |
| $(0,1)$ | $13$ | $(1,1,-1,-1)$ | $0$ | $-1/2$ | $-1$ |
| $(1,0)$ | $70$ | $(1,-1,-1,1)$ | $0$ | $1/2$ | $-1$ |
| $(1,1)$ | $130$ | $(1,1,1,1)$ | $0$ | $1/2$ | $+1$ |

For example, the first cell uses $u_L=(1-i-j-k)/2$ and $u_R=(1+i-j-k)/2$. Then $q_7=u_L\bar u_R=(1-i+j-k)/2$, and conjugation sends $k$ to $i$ and $i+j$ to $-j-k$. The other three rows use the same multiplication.

**Pairing (`MODEL / ARGUED`).** Draw an initial cell $(a,b)$ with probability $w_N/Z$ from the window below, where $Z$ is the sum of the four weights. Independently draw a fair bit $F$. The positive preparation executes the gate in cell $(a\oplus F,b\oplus F)$ and the negative preparation executes the gate in cell $(a\oplus F,b\oplus F\oplus1)$. Conditional on any initial cell, each output side is uniform. Flipping both bits preserves the parity of $a+b$, and the extra flip reverses it. Put

$$
Z=w_7+w_{13}+w_{70}+w_{130},\qquad
D=w_7-w_{13}-w_{70}+w_{130},\qquad M=D/Z .
$$

In the positive preparation, each diagonal cell has probability $(1+M)/4$ and each off-diagonal cell has probability $(1-M)/4$. The negative preparation swaps the two probabilities. The control redraws the two uniform marginals independently, giving probability $1/4$ to every cell. In all three cases, the first self-projection is always $0$ and the second takes $\pm1/2$ equally often. The third reading has means $M,-M,0$, respectively. Even strictly positive weights can give $D=0$. The row-major weights $(1,2,3,4)$ give three identical laws.

In this table $H_k$ takes the directed values $+i,-i$. The two values are in the same projective class under `RayEquiv`, and squaring each reading gives $(i\cdot H_k)^2=1$ in every cell. Changing the sign of the entire rotor leaves $H_k$ unchanged. Rotating the analyzer from $i$ to $\cos\theta\,i+\sin\theta\,j$ multiplies all three directed means by $\cos\theta$. They all vanish at $\theta=\pi/2$.

**Four window weights (`MODEL / ARGUED`).** Weighting the addresses directly by $\Lambda(N)$ removes $70,130$, so before flipping, the left marginal is concentrated at one label. Use the residue convention of §38.18.4 to take the least prime $p_N\equiv N\pmod{71}$. These primes are $(7,13,283,59)$ in row order. Set $b_0=1/3200$ and let $U$ be the uniform density on $[-b_0,b_0]$. Let $\eta$ be the even smooth bump proportional to $\exp(-1/(1-(2x/b_0)^2))$ for $|x|<b_0/2$, zero elsewhere, with integral $1$. Define

$$
g=\mathbf1_{[-9b_0,9b_0]}*U^{*8}*\eta,\qquad
f_p(u)=g(u-\log p),\qquad W(u)=\sum_N f_{p_N}(u).
$$

The function $g$ equals $1$ for $|u|\le b_0/2$, has support of half-width $17.5b_0$, and integrates to $18b_0$. Route the part of $W$ in $|u-\log p_N|<18b_0$ to gate address $N$. The gate still reads divisibility bits from $N$. The four routing intervals are disjoint. Put $r=18b_0$ and enclose the integer range of each interval by $[p(1-r),p/(1-r)]$. Enumerating all prime powers $n\le285$ leaves just the representative $p$ in each interval. Thus $w_N=\sum_{n\ge2}\Lambda(n)f_{p_N}(\log n)/\sqrt n=\log p_N/\sqrt{p_N}$.

**Evaluating the same window from zeros (`ARGUED`).** Write $F_p(z)=\int f_p(u)e^{zu}\,du$ and $h_p(t)=\operatorname{Re}F_p(it)$. Use $w_p$ for the weight at representative $p$. Classical RH gives the critical-line form $1/2+i\gamma$ of the nontrivial zeros. By conjugate symmetry and $\zeta(1/2)\ne0$, applying the positive-half-line Guinand–Weil identity to $f_p$ gives

$$
\begin{aligned}
w_p &= B_p-2\sum_{\gamma>0}m_\gamma h_p(\gamma),\\
B_p &= \int f_p(u)\left[2\cosh(u/2)-\frac{e^{-u/2}}{1-e^{-2u}}\right]du\\
&=F_p(1/2)-\sum_{k\ge1}F_p(-1/2-2k).
\end{aligned}
$$

Here $m_\gamma$ is analytic multiplicity. The first term of the gamma kernel's geometric series cancels $F_p(-1/2)$. Keeping $k\le16$ leaves a remainder of at most $(18b_0)6^{-34}/(1-6^{-2})$, since $u>\log 6$ on the support. See [@thm-ou-ch03-imported-rh] and the [smooth-test identity in G.5.2](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes).

Convolution gives $h_p(t)=\cos(t\log p)(2\sin(9b_0t)/t)\operatorname{sinc}(b_0t)^8\widehat\eta(t)$, with $\operatorname{sinc}(x)=\sin(x)/x$ extended continuously at zero and $\widehat\eta(t)=\int\eta(u)\cos(tu)\,du$. Since $|\widehat\eta|\le1$, for $|t|>T>0$ we have $|h_p(t)|\le2\cdot3200^8/|t|^9$. On the critical line the two-sided first Li mass, counted with multiplicity, is $L=2+\gamma_E-\log(4\pi)$, where $\gamma_E$ is Euler's constant. Subtract the finite mass and multiply the remainder by the decreasing envelope at $T$. This bounds the omitted zero terms by

$$
E_T=\frac{2\cdot3200^8(T^2+1/4)}{T^9}
\left[L-2\sum_{0<\gamma\le T}\frac{m_\gamma}{\gamma^2+1/4}\right].
$$

[Frozen first Li mass identity](lean:D5/S3/Weil/ZeroData/ActualReciprocalSquareBounds.actual_complex_pairWeight_hasSum)

**Interval calculation (`CERT`).** Take $T=32768$. With Python-flint 0.9.0 and FLINT 3.6.0, `arb.zeta_nzeros` counts $39424$ positive zeros with multiplicity. Starting at index $1$, enclose the first $39425$ positive ordinates with `acb.zeta_zeros` at $72$ bits in batches of at most $2048$. The intervals are strictly disjoint, the real parts are all $1/2$, and the last two ordinates are approximately $32767.37149755632$ and $32768.06722190967$, strictly bracketing the cutoff. The number of distinct enclosures below the cutoff equals the count with multiplicity, so all enclosed roots below it are simple. The remaining first Li mass lies in $(9.28601846476108,9.28601846476110)\times10^{-5}$, giving $E_T<5.0340\times10^{-8}$. [FLINT 3.6.0 zero routines](https://github.com/flintlib/flint/tree/v3.6.0/src/acb_dirichlet) · [Python-flint 0.9.0](https://pypi.org/project/python-flint/0.9.0/)

Evaluate the finite sum with $112$-bit Arb arithmetic. For $j=0,\ldots,24$, integrate $x^{2j}\exp(1/(x^2-1))$ from $0$ to $127/128$ with `acb.integral` at absolute and relative tolerances $2^{-90}$. The remaining endpoint integral is at most $e^{-16384/255}/128<2^{-98}$. Widen each interval by $2^{-98}$ to enclose the full moment $I_j$. Evaluate $\widehat\eta(t)$ using $P(z)=\sum_{j=0}^{24}(I_j/I_0)z^j/(2j)!$ at $z=-(b_0t/2)^2$. For $F_p(\lambda)$ use

$$
F_p(\lambda)=p^\lambda\frac{2\sinh(9b_0\lambda)}{\lambda}
\left(\frac{\sinh(b_0\lambda)}{b_0\lambda}\right)^8
\int\eta(u)\cosh(\lambda u)\,du .
$$

Enclose the last integral with $P((b_0\lambda/2)^2)$. Widen both kinds of polynomial evaluations by $2^{-70}$, which covers the Taylor remainder bounded by $512\cdot 6^{50}/50!$ because the cosine and hyperbolic cosine arguments have magnitude less than $6$. On the finite-zero side, including the gamma integral remainder, all four ball radii are less than $10^{-16}$. All four differ from the independently evaluated prime-side weights by less than $4\times10^{-14}$. Including the omitted zero terms, the total arithmetic error is less than $5.04\times10^{-8}$ per cell. Interval arithmetic on the prime-side values $\log p/\sqrt p$ gives $Z\approx2.313311003947714$ and

$$
0.094824743543422138 < M < 0.094824743543422139 .
$$

**Readout error (`ARGUED`).** With absolute error at most $e$ in each weight and $Z>4e$, the numerator and denominator each change by at most $4e$. Putting the two ratios over a common denominator bounds the mean error by $4e(1+|M|)/(Z-4e)$. For $e=5.04\times10^{-8}$ this is less than $9.6\times10^{-8}$. If the report uses a unit rotor and unit axes with chordal errors at most $\eta_q,\eta_k,\eta_i$ for the rotor, probe $k$ and analyzer $i$, respectively, substituting each in turn bounds the additional scalar error by $2\eta_q+\eta_k+\eta_i$. For instance, if the remaining direction, preparation and mean estimation errors total at most $0.02$ per report, the ideal gap $M$ between the positive preparation and the independent control exceeds four times the total error radius per report. The two report intervals are then separated by more than twice that radius. The $0.02$ is a prescribed budget. Timing, probe directions and joint sampling still require calibration in the same physical preparation.

### Two continuation readings with a shared ordinate {#ou-native-continuations-shared-ordinate}

`MODEL / ARGUED` When the two readings share an ordinate, their dot product retains the spherical excess even after both gate addresses are erased. Horizontally lift the direct arc and its right-corner alternative from the same spinor, giving end states $q_D$ and $q_D\exp(iE/2)$. Use the [critical-line conclusion of classical RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) and draw a positive ordinate $\gamma$ uniformly with multiplicity up to $T$. Conditional on that ordinate, draw six independent signs per gate with means $\cos(\gamma\log p)$, using $(2,3,5)$ on the left and $(7,11,13)$ on the right. Draw the two gates independently conditional on the same $\gamma$. Apply the first to the direct lift and the second to the test lift, then take the dot product of the resulting Hopf unit vectors. At a fixed direct frame its limiting mean is $(9/64)\cos E$. On the octant the direct baseline therefore tends to $9/64$ and the direct-versus-corner mean to zero. A fresh ordinate for each gate instead makes their mean dot product tend to zero.

To detect a small angle to first order, add a positive quarter turn to the test spinor. Fix $P,Q,\lambda>0$ and take leg lengths $P\epsilon,Q\epsilon$, where $\epsilon=\lambda\gamma/(\gamma^2+1/4)$. Use the orientation $\tan(E_\gamma/2)=\tan(P\epsilon/2)\tan(Q\epsilon/2)$ and a smooth direct frame with a limit as the legs shrink. Average with multiplicity over $T\le\gamma<2T$ and subtract the corner mean from the direct baseline at the same quarter-turn control. Multiplying the difference by $T^2$ gives the limit $9PQ\lambda^2/256$. This response uses the shared ordinate and the additional phase. [Conditional gate moments, quarter-turn control and octave computation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7298546612)

With a fixed instrument error, how many readings resolve the small turn? Calibrate the direct frame to the identity at each height and write the dot product as $a\cos E+b\sin E$. After drawing the addresses, toss one independent fair coin shared by both gates. On heads, flip the last two signs of each address whose six signs have positive product. On tails leave both addresses alone. Before applying the involution the two sine readings can have unequal weights at finite cutoff. For example, in the identity direct frame at $T=23$, the mean sine coefficient over the first two positive zeros is about $0.0240383$. [Independent two-zero calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7300055461) The involution preserves $a$ and reverses $b$ for every pair. Averaging over the coin therefore balances the two sine readings at each actual ordinate. When the involution is applied, it costs at most two flips per address and one on average for uniform addresses. Both costs are minimal among simultaneous bijections that preserve every cosine coefficient and reverse every sine coefficient.

`MODEL / ARGUED` Put $\kappa=PQ\lambda^2/2$. Sample zeros uniformly with replacement from the octave $[T,2T)$, counting multiplicities. Prepare each pair independently and add independent Gaussian error of fixed standard deviation $\sigma>0$ to the scalar reading. The recorded data may include the ordinate. Erase the addresses, the coin and the individual flips. The direct-minus-corner mean difference satisfies $T^4\Delta_0\to21\kappa^2/1024$ at zero control and $T^2\Delta_+\to9\kappa/128$ at a positive quarter-turn. A fixed testing advantage requires $\Theta(T^8)$ independent readings at zero control and $\Theta(T^4)$ at quarter control. Thresholding the sample mean midway between the two expectations gives the upper bounds. At zero control, mirror symmetry cancels the first-order density change, giving one-sample relative entropy $O(E_\gamma^4)$. At quarter control it is $O(E_\gamma^2)$. Relative entropy adds over the independent samples, yielding the corresponding lower bounds. [Mirror control, optimal flip counts and finite-height replay](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7299009577)

`MODEL / ARGUED` Can the instrument detect a turn of known angle $0<E\le\pi$ in an unknown frame if each trial supplies two quadratures from each route? Work at one fixed ordinate. Write $v_\phi=(\cos\phi,\sin\phi)$ and let $R_E$ rotate the readout plane by $E$. The amplitude $r>0$ and unknown orientation $\phi$ are fixed across $N$ independent trials. Without a turn the two routes both have mean $rv_\phi$. With a turn their means are $rv_\phi$ and $rR_Ev_\phi$. Add independent centered Gaussian noise of variance $\sigma^2$ to each coordinate of each route. Let $X,Y$ be the reference and target sample means. Declaring a turn when $Y\cdot(R_E-I)X>0$ minimizes the worst-case error probability. The likelihood averaged over a uniform orientation increases with $\|X+R_{-\delta}Y\|$ for each candidate angle $\delta=0,E$. Subtracting the two squared norms gives the decision rule. Its two error probabilities coincide and are invariant under a common frame rotation.

Put $S=Nr^2/\sigma^2$ and $s=\sin(E/2)$. The matrix $B=(R_E-I)/(2s)$ is orthogonal, so $(Y+BX)/\sqrt2$ and $(Y-BX)/\sqrt2$ are independent Gaussian vectors. Comparing their squared lengths gives error probability $\Pr\{U>V\}$ for independent noncentral chi-squares $U\sim\chi^2_2(S(1-s))$ and $V\sim\chi^2_2(S(1+s))$. For $E=\pi/2$ and $S=4$, the error is about $0.1639075$. The minimum squared distance between the two sets of joint means is $4r^2[1-\cos(E/2)]$, giving large-sample error exponent $r^2\sin^2(E/4)/\sigma^2$ per observed pair. With a known reference orientation the simple-hypothesis exponent is $r^2\sin^2(E/2)/(2\sigma^2)$. In the critical-line height model here, $E_\gamma\sim\kappa/\gamma^2$, giving a leading exponent of $r^2\kappa^2/(16\sigma^2\gamma^4)$ per pair with a noisy reference. [Finite-sample test, exponent, and numerical calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7301235480)

A tagged scalar population mean with nonzero response can also measure the signed transport angle. Suppose both routes share $r(t)=o+A\cos t+B\sin t$, with $A^2+B^2>0$ and stationary bias, gain and mounting phase. If a sampled right trigram can be rewritten before the gate is applied, one programmed native gate per trial realizes each of the four observed phases. Put $P(s,t,u)=(s,-u,t)$. In the preceding right-axis formula, $P$ sends the coordinates $(J,K)$ to $(-K,J)$. Keep the same underlying sampling law, left trigram and original left tag, and apply $P^m(s,t,u)$ on the right to rotate that axis by $m\pi/2$. Each signed quarter-turn changes exactly one bit. With opaque, immutable addresses, the eight right trigrams generate $24$ Hurwitz units. Only $\{\pm1,\pm i\}$ commute with $i$, giving pure fiber phases $0,\pi\bmod 2\pi$. A calibrated external phase shifter or the holonomy of an oriented octant loop and its reverse can then supply the additional pure fiber phase $q\mapsto q\exp(i\theta/2)$ at $\theta=\pm\pi/2$. [Address-by-address programmable-gate calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294771014)

Read $x=r(0),y=r(\pi/2)$ on the direct route and $z=r(E)$ on the broken one. If $|z-y|\ge|z-x|$, take $w=r(E+\pi/2)$ and set $(x_0,y_0)=(x,y)$. Otherwise take $w=r(E-\pi/2)$ and set $(x_0,y_0)=(y,x)$. Put $V=y_0+w-x_0-z$ and $U=z+w-x_0-y_0$. If $V^2+U^2>0$, the pair $(V^2-U^2,2VU)/(V^2+U^2)$ gives $(\cos\delta,\sin\delta)$, with $\delta=E$ in the first branch and $\delta=\pi/2-E$ in the second. If the selected branch gives $U=V=0$, all four readings agree and $E=0\bmod 2\pi$. Four adaptively chosen exact population means therefore recover the signed angle on the full circle. Three adaptive settings are insufficient, and the minimum for predetermined settings is five. [Identifiability lower bounds](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294460374) · [Four quarter-turn settings and exact rational checks](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294551316)

::: {.theorem #thm-ou-native-adaptive-quarter-readout title="Four adaptive quadrature readings identify an oriented rotation" lean="D5/S3/Observer/Tomography/AdaptiveQuarterObserver.trace_identifies"}
Let $x,y,z,w$ be four readings in a linearly ordered commutative ring. A fit of the coordinates $(c,s)$ consists of $o,a,b$ with $a^2+b^2>0$, $c^2+s^2=1$, $x=o+a$, $y=o+b$ and $z=o+ac+bs$. It also requires $w=o+bc-as$ if $|z-x|\le|z-y|$, and $w=o+as-bc$ otherwise. Any two fits to the four readings give the same $(c,s)$.
:::

::: proof
In the first branch use $V,U$ above. The unit-circle identity gives $(V^2+U^2)c=V^2-U^2$ and $(V^2+U^2)s=2VU$. If $V^2+U^2>0$, cancel the common factor to compare the two fits. The other branch exchanges the reference readings and the corresponding rotation coordinates. When both auxiliary quantities vanish, the branch rule forces a constant record, and positive response energy forces $(c,s)=(1,0)$. The full proof is checked by the Lean kernel.
:::

## Raw-clock histories of the same native process {#ou-native-clock-history-identification}

`ARGUED` Under the observation contract for the [persistent native kernel and posterior](appendix-h-native-reflection-and-elapsed-time.md#ou-native-persistent-posterior-detail), a finite record, an exact population law and an infinite history have different identifying power. Use the same $G$-orbit $O$, finite duration set $T_O$, original address multiplicities $c_O(t)$, positive weights and fixed effective mark $z=\kappa\lambda$. Record complete rays and individual raw clocks, without preparing the same geometric point afresh or resampling the mark. The [complete classification and invariance](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-native-mark-erasure) of $\mathcal E$ determine every strictness condition below.

[Finite records, infinite histories and stability](appendix-g-native-population-clock-calibration.md#ou-population-mark-clock-histories).

<a id="ou-native-censored-epoch-filter"></a>

**Age censoring of an unfinished instruction.** [The complete filter and identification argument](appendix-h-native-reflection-and-elapsed-time.md#ou-native-censored-epoch-filter-detail)
extends the epoch posterior above to source-holding cuts, distinguishing observed age,
hidden stationary age, finite records and unbounded elapsed time.

### Can a bounded population record calibrate both gain and relative weights? {#ou-native-finite-population-calibration}

`ARGUED` If both the common gain $\kappa>0$ and the relative weights $w$ are unknown, a single path leaves an ambiguity between its effective mark and a tilt of the weights. A known common prior lets the population law of independent paths remove that ambiguity. On one known, fixed, nonexceptional complete finite native orbit with $m\ge2$ distinct durations, retain the first $N=2m-2$ original instruction completions of each independently prepared path. Their exact joint population law determines $\kappa$ and every weight ratio at overlaps attained on the orbit. Two parameter pairs give the same law exactly when their gains agree and those weights differ by one common positive factor. The finite bound concerns the length of each path; an exact population law is still distinct from data supplied by finitely many random realizations.

[The population calibration proof](appendix-g-native-population-clock-calibration.md) derives the finite moment test and explains the exceptional orbits.

The preceding observations concern persistent spectral marks and their common calibration. The next experiment uses fresh copies of one calibrated input and known continuations to identify an unknown gate action.

<a id="ou-fiber-timed-native-corner-probe"></a>[Shutter timing for one intermediate Hopf reading](appendix-a-native-gate-calibration-and-clocks.md#ou-native-path-shutter-corner-probe).

<a id="ou-four-projective-continuation-readings"></a>[Identifying a gate action from four scalar readings](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-four-projective-continuation-readings).

- <a id="ou-fiber-three-scale-corner-axis"></a> [How do three native right-corner phases determine one Hopf axis?](appendix-a-complementary-calibration-design.md#calibration-three-scale-corner-axis)
- <a id="ou-fiber-tetrahedral-squared-phase-axis"></a> [Can squared phases from twelve native loops at one scale determine the axis line?](appendix-a-complementary-calibration-design.md#calibration-tetrahedral-squared-phase-axis)

## How much uncertainty does one Hopf direction leave in a signed comparison? {#ou-fiber-clock-signed-score-interval}

`ARGUED` Fix the reference imaginary axis $i$. Keep only $H_i(p),H_i(q)$ for two unit spinor preparations $p,q$, and let $\beta\in[0,\pi]$ be the angle between the two base directions. The signed AXIOM-Ω score is $K=(1+\langle p,q\rangle)/2$. Write the relative spinor as $\bar p q=w+xi+yj+zk$. The dot product on the base is $\cos\beta=2(w^2+x^2)-1$. Moving $q$ on its fiber by right multiplication by $e^{ti}$ preserves the two recorded directions and changes the signed overlap to $w\cos t-x\sin t$. Thus for the given pair of directions the attainable scores form exactly the interval

$$
\frac{1-\cos(\beta/2)}{2}\le K\le\frac{1+\cos(\beta/2)}{2}.
$$

For a single estimate under absolute error, the interval midpoint $1/2$ attains the smallest worst-case error $\cos(\beta/2)/2$. Opposite base directions determine the score $1/2$. Identical directions allow every score from zero to one. If a separate calibration establishes $\langle p,q\rangle\ge m\ge0$, put $M=\cos(\beta/2)\ge m$. The endpoints then become $(1+m)/2,(1+M)/2$ and the smallest worst-case error falls to $(M-m)/4$. For nearby preparations this identifies the additional information needed to obtain a correspondingly small error from one direction: proximity of the signed lifts must also be established.

<a id="ou-fiber-right-corner-two-lifts"></a>

**Can a direct arc and a right-angle detour agree on both the clock and the full final Hopf direction?** `MODEL` Fix the signed unit input $P$. Each short arc $X\to Y$ of acute angular length takes time $-K_0\log(X\cdot Y)$, with $K_0>0$. The instrument reads total time $T$ and the full endpoint direction $h=H_i(Q)$. A direct arc gives $P\cdot Q=c=e^{-T/K_0}$. On a broken route whose tangents at the junction $M$ are perpendicular, the spherical identity $P\cdot Q=(P\cdot M)(M\cdot Q)$ gives the same relation.

`ARGUED` Put $R^2=(1+H_i(P)\cdot h)/2$. As $Q$ runs through the specified fiber, the real and $i$ components of $\bar P Q$ trace a circle of radius $R$, since right multiplication by $e^{i\theta}$ rotates the two components together. There is no compatible endpoint when $c>R$, exactly one when $c=R>0$, and exactly two when $0<c<R$. For the two candidates the additional signed reading $(Pi)\cdot Q$ is $\pm\sqrt{R^2-c^2}$. The word $(1,330)$ prepares the reference $Pi$. An absolute error strictly below $\sqrt{R^2-c^2}$ in this reading separates the two candidates. Repeating the original $T,h$ readings alone leaves both possibilities. [Native word for a fiber phase](appendix-a-rational-orthogonal-gates.md#sec-ou-native-fiber-approximation)

`CERT` Use coordinates $(1,i,j,k)$. Divide all four of the following vectors by $\sqrt5$ to obtain unit spinors.

$$
P=(0,1,0,2),\qquad M=(-3,3,1,1)/2,\qquad
D=(3,-1,3,1)/2,\qquad E=(-3,-1,-3,1)/2.
$$

From $P$, address $273$ prepares $D$. Starting again at $P$, addresses $1,2310$ in order prepare $M$, and address $14$ then prepares $E$. Traverse the short arcs $PD$ on one route and $PM,ME$ on the other, timing each arc between its specified endpoints. The two instructions preparing $M$ jointly specify the endpoint of the first leg. The overlaps are $P\cdot M=1/2$, $M\cdot E=1/5$, and $P\cdot D=P\cdot E=1/10$. The corner at $M$ is exactly right and each route takes $K_0\log10$. Both report $H_i(D)=H_i(E)=-k$, while their signed endpoints differ by the fiber phase $\bar D E=(-4-3i)/5$.

One common gate and a fixed analyzer axis distinguish the two preparations when the instrument retains the full spinor until it applies the bilateral gate. If the instrument stores only the original qubit ray, its two input density matrices are identical and every measurement on that stored state has the same statistics. Apply address $1$ to each endpoint. The new Hopf directions are $(4i-3k)/5$ and $(4i+3k)/5$, respectively. A spin port along $+k$ has click probabilities $1/5$ and $4/5$. An absolute probability error below $3/10$ distinguishes them. At $3/10$ the midpoint reading $1/2$ fits both. A majority vote over seven independent ideal trials misclassifies either route with probability $521/15625$. This measurement compares geometric arcs between the specified native preparations. Physical time per instruction requires separate calibration.

<a id="ou-fiber-right-corner-closed-phase"></a>

**Do three base vertices determine the interference phase when the two equal-clock paths are closed?** `MODEL` Horizontally transport from $P$ along the Hopf projections of the spinor arcs in the [preceding example](#ou-fiber-right-corner-two-lifts), using the connection $\alpha=\langle\bar q\,dq,i\rangle$. Follow the projected detour and return along the projected direct arc in reverse. The two routes have the same final base direction. Their relative phase $W$ is also the ratio of the two closed-loop phases obtained by appending any common return arm on the base. Transport on that arm cancels in the ratio.

`ARGUED` On a short spinor arc $X\to Y$ put $\bar X Y=c+xi+yj+zk$ and $I_{XY}=\int_{XY}\alpha$. The arc traversed at unit speed has the form $X\exp(su)$, with constant $i$ component $x/\sqrt{1-c^2}$ in the body axis $u$. Thus $I_{XY}=x\arccos(c)/\sqrt{1-c^2}$. To obtain the horizontal lift, right-multiply the endpoint of each route by its $e^{-i\int\alpha}$. In this example,
$$
W=\bar D E\, e^{i(I_{PD}-I_{PM}-I_{ME})}=-e^{i\eta},\qquad
\eta=\arctan(3/4)+\frac{\arccos(1/10)}{\sqrt{11}}
-\frac{\arccos(1/2)}{\sqrt3}-\frac{\arccos(1/5)}{\sqrt6}.
$$
Rephasing a representative lift by $q\mapsto qe^{i\chi}$ adds $\chi_{\rm end}-\chi_{\rm start}$ to its integral. At a common initial phase, the change in $\bar D E$ cancels the change in the difference of integrals. The two factors depend on the gauge and their product $W$ is invariant.

`CERT` Now retain only the base vertices $(-3i+4k)/5,(4i+3k)/5,-k$ and join them cyclically by shortest great-circle arcs on the base. They traverse one entire great circle. Their successive pairwise dots are $0,-3/5,-4/5$ and their scalar triple product is zero. The three spin projectors have product trace $(1-3/5-4/5)/4=-1/10$, giving the normalized phase $-1$. For transport along the original projected spinor arcs, $-0.076759<\eta<-0.076757$ and $0.0766828<\operatorname{Im}W<0.0766830$. These bounds follow from $\arccos c=\pi/2-\arctan(c/\sqrt{1-c^2})$ and the alternating arctangent series. With coherent arms, unit contrast and dynamical phases removed, calibrate the reference phase to read $p=(1+\operatorname{Im}W)/2$. The two interpolations give port probabilities of approximately $0.53834146$ and $1/2$. The sharp absolute probability error for guaranteed separation is strictly below $\operatorname{Im}W/4\simeq0.01917073$. Changing the arcs between the stored vertices changes this loop reading.

<a id="ou-fiber-hidden-loop-clock-budget"></a>

**How long must an unrecorded loop be to erase the phase difference between the two interpolations?** `MODEL` The preceding interpolations have closed phases at circular distance $d=|\eta|\simeq0.07675827$. Reserve a time window at a recorded base vertex. A continuously steered arm may leave that vertex along a piecewise smooth curve and return to it, with the rest of the path fixed. Write $\ell$ for the added loop length on the unit base sphere. An orientation-preserving change of timing or extra samples on the same curve preserve the geometric phase. An additional return path shared by both arms also cancels from their relative phase.

`ARGUED` For the standard Hopf connection, a loop producing principal phase magnitude $\theta\in[0,\pi]$ has length at least $L(\theta)=2\sqrt{\theta(2\pi-\theta)}$. This follows from the isoholonomic bound for a pure state, since unit Bloch-sphere length is twice Fubini–Study length. Take a small circle through the insertion point with polar radius $r$ chosen so that half its cap area is $\pi(1-\cos r)=\theta$. Its circumference $2\pi\sin r$ attains $L(\theta)$, and reversal selects the opposite phase. [Minimum length for a pure-state geometric phase](https://doi.org/10.1088/1402-4896/acf8a2)

If only one interpolation admits an extra loop and the other is an exact reference, the first possible phase coincidence costs $L(d)\simeq1.38042688$. If each candidate independently admits an unknown loop of length at most $\ell$, both can reach the phase midpoint by moving through $d/2$. The critical budget is then $L(d/2)\simeq0.97912258$ per candidate. The triangle inequality on the phase circle gives the matching lower bound. For $\ell<L(d/2)$ the remaining separation is at least $d-2[\pi-\sqrt{\pi^2-\ell^2/4}]>0$. If base speed is at most $v$ and each candidate has a spare interval $\Delta t$ at the vertex, $v\Delta t<L(d/2)$ guarantees a positive separation. Attainment assumes steering that can execute the indicated circle.

The logarithmic clock accumulated over cuts gives a different reading. The horizontal spinor lift of a base loop of length $\ell$ has length $\ell/2$. Mark $N$ equal arclength intervals on this same smooth lift, with endpoints $q_j$. Consecutive spinors have spherical distance at most $\ell/(2N)$. For $\ell/(2N)<\pi/2$ this gives
$$
0\le -K_0\sum_{j=0}^{N-1}\log(q_j\cdot q_{j+1})
\le -N K_0\log\cos\!\left(\frac{\ell}{2N}\right)
=\frac{K_0\ell^2}{8N}+O(N^{-3}).
$$
The circle producing phase $d$ thus has accumulated clock readings tending to zero under finer cuts. Using the time window to rule out this loop requires an independently calibrated speed bound. At each sampling resolution the interferometer transports along the original curve.

<a id="ou-fiber-four-address-contrast"></a>

**Can pooling native addresses hide a difference between equal-clock routes?** In the arithmetic proof of classical RH, the one-sided criterion selects a quadratic twist whose $L$-functions are nonzero throughout the rectangle containing a putative zero. This prevents the twisted terms from cancelling the log-derivative pole under examination. A related experimental choice is to retain a label on a probe whose response can change sign. The following calculation uses the bilateral gate model and a spin port along $+k$. [One-sided criterion, twist selection](https://github.com/the-omega-institute/trureturing/blob/16e7c342b89d321134d741b131168ac1dbf2b96b/D5/S3/Zeros/GRH/New/Endgame/OneSidedCriterion.lean#L43)

`MODEL` Prepare repeatable unit spinors $Q,Q'=Qe^{i\theta}$ sharing the Hopf direction $h=Qi\bar Q$. Apply address $(L,R)$ before measuring the port, retaining the spinor until this gate. Write $O_Qv=Qv\bar Q$. The click probability is $p=(1+n\cdot O_Qv)/2$ with $n=\bar L kL$ and $v=\bar R iR$. Across the 64 addresses these two effective axes range independently and uniformly over $\{\pm i,\pm j\}$ and $\{\pm j,\pm k\}$. Their unlabelled mean click probability is exactly $1/2$ for each preparation. The four addresses $1,11,2,22$ give the positive axis pairs $(i,j),(i,k),(j,j),(j,k)$ in that order. For the [direct arc and right-angle detour](#ou-fiber-right-corner-two-lifts) of time $K_0\log10$, their four probabilities are $(1/5,9/10,9/10,4/5)$ and $(4/5,9/10,9/10,1/5)$.

`ARGUED` Let $\Delta p$ be the difference of the two probabilities at a labelled address. Its mean square on the four settings equals that on all 64 and satisfies
$$
\operatorname{mean}\bigl((\Delta p)^2\bigr)=\frac{\sin^2\theta}{4}\bigl(1+(k\cdot h)^2\bigr).
$$
Indeed, on $i^\perp$ the difference $O_{Q'}-O_Q$ is $2|\sin\theta|$ times an isometry onto $h^\perp$ when $\sin\theta\ne0$. Projection of that plane onto $k^\perp$ has singular values $1,|k\cdot h|$. The four probability contrasts are half the entries of this projected difference. At least one has magnitude $\ge|\sin\theta|/2$. At $\theta\in\pi\mathbb Z$ all four vanish. In the stated route pair the mean square is $9/50$.

Four is the minimum fixed list when the spin port is fixed, the addresses are applied one at a time, and the common Hopf direction and spinor can vary freely. If an axis pair $(u,v)$ is missing even up to sign, choose $O_Q$ sending $v$ to $u$ and the other transverse coordinate axis to $k$, with the third image determined by orientation. Set $\theta=\pi/2$. Among the four matrix entries, only the omitted entry changes. Thus any three fixed addresses admit a blind pair of spinors. This minimum concerns the continuous input model. In the displayed native route pair the single known address $1$ already separates the endpoints.

<a id="ou-fiber-twin-coordinate-decisions"></a>

**How many copies distinguish the two routes if the observer can change native gates and coordinate probes after each reading?** `MODEL` Choose $Q=D$ or $E$ once with equal priors in the [direct-arc and right-corner experiment](#ou-fiber-right-corner-two-lifts). Each independent preparation repeats that same route, and each copy gives one port reading. Previous outcomes may select any native word $T(q)=Lq\bar R$, followed by measurement of $H_i(T(Q))$ along a signed coordinate axis. The click probability is always $(1+n\cdot Qm\bar Q)/2$ for signed coordinate axes $n,m$. Conjugation by a native rotor permutes these axes, so both word factors can be absorbed into the probe choices.

`ARGUED` In the ordered basis $i,j,k$, the three columns of each conjugation $v\mapsto Qv\bar Q$ are

$$
R_D=\frac15\begin{pmatrix}0&-3&4\\0&4&3\\-5&0&0\end{pmatrix},\qquad
R_E=\frac15\begin{pmatrix}0&3&4\\0&4&-3\\-5&0&0\end{pmatrix}.
$$

Corresponding entries are equal or have opposite signs with magnitude $3/5$. Each setting therefore produces a route-independent bit or the bit from a probe clicking with probabilities $1/5,4/5$, up to reversing the labels. Independent randomness simulates the first type, and a fresh outcome from the fixed probe supplies the second. Applying that simulation successively to the settings specified by each history reproduces any adaptive coordinate-probe experiment using the same number of fixed-probe copies. Address $1$ and the fixed $+k$ detector attain these probabilities.

The equal-prior decision uses a majority vote with random tie breaking. Six copies give conditional error $181/3125$ on either route. Seven give $521/15625$. Extra copies may always be discarded, so seven is the minimum in this measurement class for error at most $5\%$ on both routes.

<a id="ou-fiber-twin-rational-feedback"></a>

**How many preparations distinguish the equal-clock routes if the observer stores just the previous bit?** `MODEL` Apply the same address $1$ to the endpoints of the [two equal-clock arcs](#ou-fiber-right-corner-two-lifts) and extract ideal pure qubits. Choose one route with equal priors and prepare copies independently conditional on that choice. Label the broken route $+$ and the direct route $-$. Their Bloch vectors are $(a,0,\pm b)$ with $a=4/5,\ b=3/5$. Calibrate projective detectors along the following rational directions. Measure the first copy along $+k$ and store its outcome $s=\pm1$. Measure the second along $(3s/5,0,4/5)$ and each of the third and fourth along $(4s/5,0,3/5)$. Overwrite $s$ after every measurement and report its final sign.

`ARGUED` Let $q$ be the current probability of a wrong decision. With probe $(sd,0,e)$, the next error probability conditional on a correct preceding decision is $(1-ad-be)/2$. A wrong preceding decision increases it by $ad$. Symmetry gives the same recursion $q'=(1-ad-be)/2+adq$ on either true route. After one copy $q_1=1/5$, and after two $q_2=29/250$. On each of the last two copies a correct decision is retained with certainty, while an error persists with probability $16/25$. Thus

$$
q_4=\frac{29}{250}\left(\frac{16}{25}\right)^2
=\frac{3712}{78125}<0.05 .
$$

Four copies also attain the minimum copy count for this error goal. The two pure states have squared overlap $16/25$. Diagonalizing the equal-prior density-matrix difference on the span of the two product states gives minimum average error $(1-\sqrt{1-(16/25)^n})/2$ for arbitrary joint measurements. For three copies it exceeds $0.05$. The bound applies to the specified pure-qubit outputs. The tilted probes require calibration in a common frame, and the experimental clock supplies the copy index. [Acín et al. on adaptive individual measurements](https://doi.org/10.1103/PhysRevA.71.032338) · [Two-state collective bound in the text](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-s-arc-lune-gram-width)

<a id="ou-fiber-two-clock-phase-law"></a>

**Can two reference clocks determine a full phase distribution when each measurement uses a fresh preparation?** `MODEL` Fix a terminal direction $h$ with known [fiber radius](#ou-fiber-right-corner-two-lifts) $R>0$. The fiber angle $\theta$ has a fixed probability law $\mu$ on the whole circle. Referencing the endpoint to $P e^{i\beta}$ and dividing the inner product by $R$ gives $X_\beta=\cos(\theta-\beta)$. Repeat each setting on independent preparations and retain the signed value. An arc-clock implementation can use opposite references, recording which overlap is positive and recovering its magnitude from that clock. Record zero overlaps separately. All trials count in the probabilities. The two settings supply population laws.

`ARGUED` Set $C_n=\int\cos(n\theta)\,d\mu$, $S_n=\int\sin(n\theta)\,d\mu$, and use the Chebyshev polynomial $T_n(\cos u)=\cos(nu)$. At reference angles $0,\alpha$ the clocks yield

$$
\mathbb E T_n(X_0)=C_n,\qquad
\mathbb E T_n(X_\alpha)=C_n\cos(n\alpha)+S_n\sin(n\alpha).
$$

If $\alpha/\pi$ is irrational, this determines every $S_n$. Trigonometric polynomials are dense in continuous functions on the circle, so these moments uniquely determine $\mu$, including atoms. The external reference rotor $(3+4i)/5$ has such an angle. A rational multiple of $\pi$ would give a root of unity, making its sum with its conjugate, $6/5$, a rational algebraic integer.

For the converse, use densities $1\pm\eta\sin(n\theta)$ relative to the uniform circle law, where $0<\eta\le1$. The two preparations have total variation distance $2\eta/\pi$. Their first-clock laws coincide. At the second clock the output densities relative to the arcsine law are $1\pm\eta\sin(n\alpha)T_n(x)$, so the output distance is $(2\eta/\pi)|\sin(n\alpha)|$. For rational $\alpha/\pi$ some $n$ makes this zero. For irrational $\alpha/\pi$ these values still get arbitrarily close to zero. Thus exact identification by two references coexists with arbitrarily poor sensitivity to high-order phase differences. [Circular heading reconstruction in Chapter 2](ch02-quaternion-clocks-and-haar-zeros.md#ou-norm17-three-lap-heading-tomography) · [Gröchenig and Jaming on projections of quadratic surfaces](https://arxiv.org/abs/1608.06738)

<a id="ou-fiber-finite-band-clock-design"></a>

**If only the first $N$ phase moments are needed, how far apart should the reference clocks be?** `MODEL` Let $N\ge1$ and use [two reference angles](#ou-fiber-two-clock-phase-law). Allow error $\delta$ on each measured Chebyshev moment at each setting. Recovering $S_n$ entails division by $\sin(n\alpha)$. The largest attainable worst-order denominator is

$$
\max_\alpha\ \min_{1\le n\le N}|\sin(n\alpha)|
=\sin\frac{\pi}{N+1},\qquad \alpha_*=\frac{\pi}{N+1}.
$$

`ARGUED` Place $0,\alpha,\ldots,N\alpha$ on a circle of circumference $\pi$. A repeated point gives a zero denominator. Otherwise some neighboring pair has spacing at most $\pi/(N+1)$. The difference of its indices is at most $N$, giving the upper bound on the absolute sine. The points are equally spaced at $\alpha_*$. Errors in the two input moments give error at most $\delta(1+|\cos(n\alpha)|)/|\sin(n\alpha)|$ at order $n$. This coefficient is $\cot(d/2)$, where $d$ is the angular distance from $n\alpha$ to $\pi\mathbb Z$. Thus $\alpha_*$ also minimizes the worst coefficient across the specified orders, giving $\cot(\pi/[2(N+1)])$.

Suppose the first reference is exact and the angle of the second differs from $\alpha_*$ by at most $b$ radians. Its order-$n$ expectation moves by at most $nb$. Take $m$ independent preparations at each setting and compute all $N$ Chebyshev observables, each in $[-1,1]$, from each reading. With $\delta=\sqrt{2\log(4N/\varepsilon)/m}$, Hoeffding's inequality and a union bound ensure, with probability at least $1-\varepsilon$, that every $S_n$ error is at most

$$
\delta\cot\frac{\pi}{2(N+1)}+\frac{Nb}{\sin(\pi/(N+1))}.
$$

This design optimizes the specified moment-by-moment inversion. Its rational multiple of $\pi$ suffices for the requested bandwidth and has its first zero denominator at order $N+1$.

<a id="ou-fiber-haar-clock-branches"></a>

**When a clock and a Hopf direction admit two endpoint rotors, what sets the probabilities of the branches?** `MODEL` Fix a signed start $P$ and reference $i$. Draw $Q$ from uniform Haar measure on the unit three-sphere and keep acute endpoints $c=P\cdot Q>0$. Write $h=H_i(Q)$, $R^2=(1+H_i(P)\cdot h)/2$, and define $\theta$ by $c=R\cos\theta$ and $(Pi)\cdot Q=R\sin\theta$. The case $R=0$ has measure zero. Right multiplication by $e^{i\varphi}$ preserves $h$, so Haar invariance gives a uniform angle conditional on the fiber. The acute condition keeps half of every such fiber. The direction $h$ remains uniform on the base sphere, $R^2$ is uniform on $[0,1]$, and $\theta$ is independently uniform on $(-\pi/2,\pi/2)$. [Two lifts at one clock time](#ou-fiber-right-corner-two-lifts)

`ARGUED` Given $h$ and $0<c<R$, the two signs of the fiber angle are equally likely in this preparation. Changing variables to the arc clock $T=-K_0\log c$ gives the conditional and marginal time densities

$$
f_{T\mid h}(t)=\frac{2c}{\pi K_0\sqrt{R^2-c^2}}
\quad(t>-K_0\log R),\qquad
f_T(t)=\frac{4c\sqrt{1-c^2}}{\pi K_0}
\quad(t>0),\qquad c=e^{-t/K_0}.
$$

Each is zero off its stated support. The factor two in the conditional density counts the branches. Integrating over $R^2$ from $c^2$ to $1$ gives the marginal. To test the role of the preparation, multiply the acute Haar density by $1+\eta\sin\theta$, $|\eta|\le1$. The two density factors still sum to two, so the entire joint law of $(T,h)$ is preserved, while the positive-branch probability becomes

$$
\Pr_\eta(\theta>0\mid c,h)=\tfrac12\left(1+\eta\sqrt{1-c^2/R^2}\right).
$$

Recording the sign of $(Pi)\cdot Q$ on each endpoint gives population mean $2\eta/\pi$ and detects the bias. This calculation specifies a probability law for endpoint preparations. Assigning coherent amplitudes to complete paths additionally requires a path measure and an action phase.

<a id="ou-fiber-winding-paired-clocks"></a>

**When the Hopf direction remains fixed, how can the observer tell which way the path winds and how many turns it makes?** `MODEL` Fix a fiber with $R>0$ and a common reference frame. During one period of the external clock let $\theta(t)=U+2\pi Mt$, where the starting angle $U$ is uniform on the circle and independent of the integer winding $M$. Each path returns to its initial rotor at $t=1$. For fixed $|M|$, opposite orientations traverse the same length at the same speed. Let $X(t)=\cos\theta(t)$ and $Y(t)=\sin\theta(t)$ be normalized signed geometric readouts. Pair two readings on the same path, or on copies registered to the same initial phase and winding.

`ARGUED` Retaining only $X$ makes the replacement $(U,M)\mapsto(-U,-M)$ invisible at every instant. Even a record of the whole period then hides the antisymmetric part of the winding law. Paired readings give

$$
\Phi(t)=2\,\mathbb E\!\left[X(0)(X(t)+iY(t))\right]
       =\mathbb E\,e^{2\pi iMt}.
$$

Expanding $\cos U$ removes the term containing $e^{2iU}$ upon averaging. Integrating $\Phi(t)e^{-2\pi i m t}$ on $[0,1]$ gives $\Pr(M=m)$. At the grid times $t=j/n$, $j=0,\ldots,n-1$, the analogous discrete average gives $\Pr(M\equiv m\bmod n)$, the exact ambiguity of the finite grid. Independently redrawing the initial phase at the two times would instead give zero correlation.

If $M=\pm1$ is known, a single pair $X(0),Y(1/4)$ suffices because $Y(1/4)=MX(0)$. Exact readings determine the orientation except on a null set. If both absolute reading errors are at most $0\le\delta<1$, the product of their signs still gives the true orientation whenever $|\cos U|>\delta$. Even if all other records are misclassified, the error probability is at most $2\arcsin(\delta)/\pi$.

<a id="ou-fiber-winding-orthogonal-references"></a>

**If the starting phase favors some windings, can two orthogonal clock references still read oriented transport?** `MODEL` Let a path start at phase $U$ and reach $U+D$ after time $t$, allowing any joint law of $U,D$. Draw one reference angle $\beta$ for each pair of readings, independently of the path, and write $X_\beta(t)=\cos(\theta(t)-\beta)$. Use one group of paired records for $X_\beta(0)X_\beta(t)$ and an identically prepared group for $X_\beta(0)X_{\beta+\pi/2}(t)$. Combine their two population means as real and imaginary parts and multiply by two to obtain $V$. [Winding readout for uniform starts](#ou-fiber-winding-paired-clocks)

`ARGUED` Expanding the cosine on each path and putting $m_2=\mathbb E e^{-2i\beta}$ gives

$$
V=\mathbb E e^{iD}+m_2\,\mathbb E e^{i(2U+D)}.
$$

The estimator thus gives $\mathbb E e^{iD}$ for every joint start and transport law exactly when $m_2=0$. The residual has magnitude at most $|m_2|$, attained by deterministic $U,D$. With two distinct reference settings, a weighted mean of their two unit complex numbers vanishes only if they are antipodal and have equal weights. In the original angle this means equiprobable settings $0,\pi/2$, with separation taken modulo $\pi$ and an arbitrary common offset, corresponding to references $P,Pi$. This choice permits arbitrary dependence between starting phase and winding.

If the first setting has actual probability $p$ and their separation is $\pi/2+e$, and the terminal quadrature offset from each actual base setting is independently calibrated to $\pi/2$, the worst absolute population bias is exactly

$$
|m_2|=\sqrt{(2p-1)^2+4p(1-p)\sin^2e}.
$$

For an integer winding $M$ set $D=2\pi Mt$. If residue $r$ has probability $\pi_r$, Fourier orthogonality on $n$ equally spaced times gives bias $m_2\mathbb E[e^{2iU}\mathbf 1_{M\equiv r\pmod n}]$ in that bin, of magnitude at most $|m_2|\pi_r$. Orthogonality here concerns the two clock references. This estimator uses one base reference per pair and reads both ends of the same path. Drawing independent base references changes the correlation and requires its own calibration.

### Reading a radius from one Hopf direction {#ou-hopf-radius-camera}

Two spinors can point in the same direction on the base sphere while retaining a free fiber phase. Now suppose their base curves are already distinct. How much can a camera see if it records only some coordinates? `MODEL` Fix the instrument's fiber axis, or undo the action of a known right trigram on that axis. Write the outer semicircle at Cayley radius $R$ on the base sphere as $p_c(\phi)=(s\cos\phi,s\sin\phi,c)$, where $c=(1-R^2)/(1+R^2)$, $s=\sqrt{1-c^2}$ and $-\pi/2\le\phi\le\pi/2$. Compare it with the equatorial trajectory $p_0$ at the same progress. Frozen classical RH sets $c=0$ at actual nontrivial zeros. Complex points away from the line serve as calibration inputs.

`ARGUED` Mount one signed probe and let each interpretation choose a fixed mounting orientation. The probe $(1,0,0)$ on the test side and $(s,0,|c|)$ on the equatorial side both read $s\cos\phi$ throughout. If the instrument records the full base direction, the two endpoint separations on the sphere are $\pi-2\arcsin|c|$ and $\pi$. A common report requires a per-frame angular error of at least $\arcsin|c|/2$. Using the same mounting orientation and taking the geodesic midpoint at each time attains the bound.

Now mount two ordered orthogonal probes and measure error by Euclidean distance in the detector plane. With independent orientations, the first common report occurs at per-frame error $c^2/[2(2+\sqrt3s)]$. The equatorial detector plane always contains a horizontal unit direction. Along it the equatorial signal has amplitude one. If the corresponding test probe has vertical component of magnitude $z$, its amplitude is $s\sqrt{1-z^2}$ and its constant offset has magnitude $|c|z$. A half cycle contains both a zero and an absolute extremum of the sinusoidal part. Balancing these constraints at $z=|c|/(2+\sqrt3s)$ allows the other coordinate to agree throughout. Requiring a common mounting orientation raises the two-coordinate threshold to $(1-s)/2$. Whether a change of viewpoint can erase the radius signal depends on the coordinates retained and on whether the two preparations share a calibration. [Per-report lower bounds and attaining orientations](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7299897261)

`ARGUED / CERT` If the right trigram can change which fiber axis the instrument reads, the trajectory on the base sphere changes too. Among the eight native right trigrams, two send $i$ to each of the four directions $\pm j,\pm k$. Behind one hidden gate, all four probes yield coplanar points at unit radius. For $0<|c|<1$, the vertical component of a transverse probe varies with $\cos(\delta+c\phi)$, while its horizontal components contain the frequencies $1+c$ and $1-c$. The angle $\delta$ is the unknown fixed initial phase. The highest frequency comes exclusively from the horizontal coordinates, so no affine plane contains the curve. Seven equally spaced exposures suffice to test this, even if the reference chooses its own exposure times. At $c=4/3141$ an interval certificate reduces the required number for the coplanarity test to five. With four exposures the oriented volume changes sign when the initial phase advances by $\pi$, so some phase makes it vanish. Two successive hidden native gates can return the probe to $i$ on the test side and send it to $k$ on the reference side, where the initial phase can set the same latitude. The two half circles of latitude run at the same speed and agree throughout after one fixed rotation. Reporting whether the gate word sends the instrument axis to the parallel or transverse class removes this ambiguity. [Native trigram enumeration, coplanarity and an exact two-letter match](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7299986042)

`ARGUED / CERT` The mounting direction offers another choice. The Hurwitz unit core in chapter 14 of *Omega Mathematics* supplies the normalization of the native trigram rotors. For a unit probe $v=(v_1,v_2,v_3)$, conjugation by any native right word acts on the three axes by a signed permutation. The smallest transverse component length it can leave is $\sqrt{1-\max_j v_j^2}$. Mounting the probe along a body diagonal makes this length $\sqrt{2/3}$ for every word, the strongest guarantee among all orientations. A nonzero transverse component leaves the frequency $1+|c|$ in the horizontal coordinates of the calibration curve. Its vertical component still varies with $\delta+c\phi$, so adding an axial component preserves noncoplanarity. Nine equally spaced exposures suffice for native words of any fixed length. The instrument must support an oblique probe or a separate calibration of its mounting direction. [Frozen Hurwitz normalization](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit) · [Oblique probe derivation and nine-frame calculation](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7300152336)

`ARGUED / CERT` For the shutter experiments below, mount the probe on a body diagonal. Each explanation may choose its own native gate word, laboratory orientation and initial phase, all fixed within a trial. The camera initially records the signed projection onto one fixed detector axis. The two-axis experiment adds a second, perpendicular detector axis. Take a calibration arc with $c=4/3141$. Write $x=0$ at the midpoint and $L=\pi/2$. The detector axis and initial phase can be chosen so that its scalar trace $F(x)$ is even and falls strictly from its peak $F(0)$ to its endpoint value $F(L)$ on the second half. On the unit-radius side, adjusting the latitude and detector axis gives the trace $F(L)+[F(0)-F(L)]\cos y$. Matching equal readings on each half defines a smooth relative clock $y(x)$. The clocks agree at departure, midpoint and arrival. Their relative rate stays between $0.9996129$ and $1.0010411$, and the one-axis recordings agree at every instant. Now record a second channel on the same trial, using the window isolating the prime two at spectral cutoff $Q=4096$, calibrated to read linearly in progress. For this pair of explanations to produce the same window report at every instant, the smallest allowed absolute error per reading is about $1.74\times10^{-7}$. [Relative clock construction, prime-window units and interval calculation](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7300649263)

`ARGUED / CERT` Even with two more timing marks, one fixed detector axis can give identical recordings. Project the horizontal and vertical readings onto a unit vector whose tilt matches the readings a quarter of the way through the arc. Symmetry about the midpoint gives agreement at the three-quarter mark as well. At the same $c=4/3141$ the relative clock rate stays between $0.99993437$ and $1.00001663$. Between the five marks, the clocks differ by less than $2.201\times10^{-6}$ of the total duration. Ruling out this pair with the same prime-two window requires an absolute error per window reading of about $4.7\times10^{-9}$ or less. With exact synchronization at every exposure, seven is the minimum for an equally spaced one-axis camera that includes both endpoints. Six photographs can give exactly the same six numbers at the two radii. With seven, the half-sums and half-differences of readings reflected about the midpoint impose incompatible tilts on the same detector axis. At this calibration point the distinction survives an absolute error below $1.1584\times10^{-10}$ in each raw coordinate reading. [Six-frame example, seven-frame calculation and error bound](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7300774264) [Tilt, relative clock and window threshold for five timing marks](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7300717136)

`ARGUED / CERT` How small an offset can seven readings resolve near the critical radius? For $0<|c|\le1/256$, let $\epsilon_7(c)$ be the smallest absolute error per reading that lets both radii fit the same seven reports. Then $10^{-5}c^2\le\epsilon_7(c)<0.252c^2$. The lower bound comes from imposing the even and odd constraints on the same detector axis. A vertical detector gives the upper bound because the height range it sees changes quadratically with the offset. The largest radius offset this scalar error can hide therefore scales as the square root of the error. [Quadratic error bounds throughout the neighborhood](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7300849056) Sufficiently close to the critical radius, even six freely placed exposures can agree under two fixed detector orientations. Interpolation at the six times splits the signal into a constant, the fundamental harmonic and three further components. One initial phase and two detector-axis components can cancel all three. The same neighborhood works for every six-point schedule. [Matching any six chosen exposures](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7300987618)

Continuous feedback has the same limit. Suppose six exposures include both endpoints and each new time depends continuously on earlier readings, with times strictly increasing for every admissible history. For each $0<c\le1/780$, fixed mountings exist for the two radii that give identical times and coordinates. The matching reference sinusoid varies continuously with the six times. Feeding its readings back into the shutter rule gives a fixed point that both trials reproduce. With a uniform eight-bit encoding of $[-1,1]$, all six raw coordinates can even lie in bin 23, counting from zero. [The six-exposure limit for feedback](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7301787978)

Can five exposures distinguish the radii if the first reading determines the shutter times? Keep both endpoints and the midpoint, and place the other frames at $\pm rL$, with $L=\pi/2$. For every $0<c\le1/780$ and $1/5\le r\le2/3$, the two radii admit fixed mountings that agree on all five readings and start at $-\sqrt{2/3}$. At $c=4/3141$ the inner frames may lie at any $0<r<1$. One may even prescribe any $m\in[0.816,0.832]$ and obtain matching records that both start at $-m$. Whichever $r$ the camera chooses on receiving that value, some pair of mountings completes the same record. [A fixed common first reading](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7302286417) · [First readings shared by all inner shutter positions](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7303258969)

Now record a second, perpendicular unit axis at the same five instants. At $c=4/3141$ and $1/5\le r\le2/3$, at least one of the ten corresponding true coordinates differs by more than $3.891\times10^{-9}$ between the two radii. Each recorded coordinate can therefore tolerate an absolute error of $1.9455\times10^{-9}$. A single axis can be perpendicular to both the even and odd residuals. For two perpendicular axes to miss both residuals, the residuals must lie on the same normal line. A strict lower bound on their cross product gives the stated resolution. [Two-axis separation and the same-trial prime-window budget](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7303258969)

A fine threshold on the first reading allows six exposures to guarantee separation. At $c=4/3141$, prepare two schedules on the unit time interval. The first divides the interval into five equal parts. The second uses $0,1/6,1/3,2/3,5/6,1$. A match requires equal endpoint values, so the first coordinate is the reference sinusoid’s constant term and is constrained by the attainable latitudes. Each schedule then admits only one first-reading magnitude for a match. Select the second schedule if the magnitude exceeds $0.815757654$ and the first otherwise. The rule sends each possible match to the other schedule. The threshold can vary by $9\times10^{-9}$ in either direction. [First-reading magnitudes for the two schedules](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7301829181)

The six-exposure switch also depends on coordinate accuracy. With an exact threshold, an absolute error at most $4.990\times10^{-14}$ per frame guarantees separation. At an error allowance of $5.231\times10^{-14}$, the two radii admit mountings that give the same six-frame report. Allowing a threshold setting error of $5\times10^{-9}$ changes these bounds to $2.369\times10^{-14}$ and $2.474\times10^{-14}$, respectively. The latter matching pair uses the largest positive threshold offset. Both instruments select the schedule from the recorded first frame. Each of the other five reported coordinates is the midpoint of the two true values. [Separation bounds and matching six-frame reports](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7302415617)

Drive the $Q=4096$ window isolating the prime $2$ by actual progress along the arc during the same trial. Write $t\in[0,1]$ for actual normalized arc progress. Calibrate the window center $u(t)$ in advance so that $R_Q(u(t))=R_Q(-2)+Wt$ throughout the passage, where $W=R_Q(2)-R_Q(-2)>0$. A trigger residual of at most $\eta$ in the raw reading then gives a progress error of at most $\eta/W$. Require every target reading to be reachable within the allowed time, including the first and last exposures. At each exposure the raw window measurement error and the trigger tolerance together may total at most $2.71\times10^{-17}$. The optical error may be as large as $10^{-18}$ and the independent timing error as large as $10^{-19}$ in normalized progress. The two endpoint readings from the actual zero spectrum and a bound on coordinate speed along the arc convert these into a total coordinate error below $2\times10^{-14}$ per frame. [Timing with the prime window](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7302072893) · [Conversion to coordinate error](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7302141466)

### Which seeds let a bilateral gate continue along the same oriented great circle? {#ou-bilateral-gate-continuation-fibers}

`ARGUED` Write the eight signed body diagonals as unit imaginary quaternions $u_a=(\pm i\pm j\pm k)/\sqrt3$. With $\alpha=\pi/3$, the normalized trigram factor is $r_a=e^{\alpha u_a}=(1+\sqrt3\,u_a)/2$. Starting at any unit seed $X\in S^3$, traverse the two factors of the gate as oriented great-circle arcs. Put $P=r_aX$, $u=\bar X u_aX$ and $v=-u_b$. The first leg is $Xe^{tu}$ and the second is $Pe^{tv}$, each for $0\le t\le\alpha$, ending at $Q=r_aX\bar r_b$. These lengths come from the product factorization. A compiled gate clock or a planar S-arc would require a separate calibration. [Bilateral gates in §15.5.3](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#sec-ou-ch15-5-3)

At $P$ the incoming and outgoing unit velocities are $Pu$ and $Pv$. The turn angle $\theta\in[0,\pi]$ therefore satisfies $\cos\theta=\zeta=u\cdot v=u_a\cdot H_v(X)$, where $H_v(X)=Xv\bar X$. Extending the first leg another $\alpha$ gives the heap continuation $Q_*=P\bar XP=r_a^2X$. With the seed and the continuation as respective references, the real parts of $\bar XQ=e^{\alpha u}e^{\alpha v}$ and $\bar Q_*Q=e^{-\alpha u}e^{\alpha v}$ give the signed overlaps

$$
s=\langle X,Q\rangle=\frac{1-3\zeta}{4},\qquad
s_*=\langle Q_*,Q\rangle=\frac{1+3\zeta}{4}.
$$

The signed AXIOM-Ω scores for the two references are $(1+s)/2$ and $(1+s_*)/2$. Squaring the overlaps gives the projective fidelities. Their difference determines the turn angle in the round metric.

$$
F=\kappa(X,Q)=\frac{(1-3\zeta)^2}{16},\qquad
F_*=\kappa(Q_*,Q)=\frac{(1+3\zeta)^2}{16},\qquad
\theta=\arccos\!\left(\tfrac43(F_*-F)\right).
$$

With absolute fidelity errors at most $\epsilon,\epsilon_*$ respectively, the estimate $\hat\zeta=\tfrac43(\hat F_*-\hat F)$ has absolute error at most $\Delta=\tfrac43(\epsilon+\epsilon_*)$. Applying arccosine to the right and left endpoints of $[\hat\zeta-\Delta,\hat\zeta+\Delta]\cap[-1,1]$ gives lower and upper bounds on the turn. Same-oriented continuation occurs exactly at $\zeta=1$, where $Q=Q_*$ and $s=-1/2$. The endpoint is orthogonal to the seed exactly at $\zeta=1/3$, a turn of $\arccos(1/3)$. At $X=1$ we have $\zeta=2d_H(a,b)/3-1$, so the two conditions select the $8$ gates with $d_H=3$ and the $24$ with $d_H=2$, respectively.

Conjugating the right factor selects the source axis $v=-u_b$, so the height read along the original axis is $u_a\cdot H_{u_b}(X)=-\zeta$. For example, take $u_a=v=(i+j+k)/\sqrt3$. The seeds $1$ and $i$ have the same fixed-axis reading $H_i(X)=i$. Conjugation by $i$ reverses $j,k$, so the two values of $\zeta$ are $1,-1/3$. Both seeds give $F=1/4$. Their signed overlaps $s$ are $-1/2,+1/2$ and their continuation fidelities $F_*$ are $1,0$.

Choose unit quaternions $A,B$ with $u_a=Ai\bar A$ and $v=Bi\bar B$. Writing $Y=\bar AXB=y_0+y_1i+y_2j+y_3k$ gives $\zeta=i\cdot(Yi\bar Y)=y_0^2+y_1^2-y_2^2-y_3^2$. In these coordinates the plane weights $\kappa_+(Y),\kappa_-(Y)$ of §15.5.3 are the squared radii. They determine the preimage of each latitude.

$$
y_0^2+y_1^2=(1+\zeta)/2,\qquad y_2^2+y_3^2=(1-\zeta)/2.
$$

For $-1<\zeta<1$ the preimage is a product of circles. Zero seed overlap gives the torus with radii $(\sqrt{2/3},\sqrt{1/3})$. Orthogonal leg tangents give $\zeta=0$, the equal-radius Clifford torus. At the poles $\zeta=\pm1$ the products reduce to the two Hopf core circles. The positive pole gives continuation and the negative pole gives retracing. The level $F=1/4$ comprises the continuation circle and the torus with radii interchanged, $(\sqrt{1/3},\sqrt{2/3})$.

Across arbitrary seeds, the three exact tests have different maximum gate counts. Same-oriented continuation reaches $8$, a right angle between the two leg tangents reaches $16$, and zero overlap with the seed reaches $24$. To count targets for one source line, order the absolute coordinates of its rotated image as $a\ge b\ge c\ge0$. The four absolute signed sums before division by $\sqrt3$ are $a+b+c,a+b-c,a-b+c,|a-b-c|$. Zero overlap requires $1/\sqrt3$, so the first sum is excluded. The other three attain that value together only at a body diagonal. Maximizing over all four source lines therefore gives the cube rotations. Outside the cube group, the next largest count is $18$, attained by $192$ projective rotations. Each maps one source to a body diagonal and the other three to images with absolute coordinates $((\sqrt5+1)/(2\sqrt3),(\sqrt5-1)/(2\sqrt3),0)$ up to permutation. After the body-diagonal image is fixed, the other three form one of two directed coordinate cycles, each with three proper assignments.

Orthogonal leg tangents instead require a zero signed sum. A source line contributes at most two signed targets unless its image is a face diagonal, when it contributes four. At most one source line can have a face-diagonal image, by the pairwise dot products. With that image fixed, the three remaining oriented images have azimuths $2\pi/3$ apart. Their orthogonal-target conditions reduce to $\sin t=\pm1/2$ or $\tan t=\pm\sqrt2$ on those azimuths. At most two of the three images give targets, and $t=\pi/6,5\pi/6,3\pi/2$ attains two. Simultaneously reversing source and target doubles the count, yielding $16$. [Exact maxima and equality witnesses](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7299797851)

The exact counts also differ across the three tests. Continuation permits $0,2,8$ labels and orthogonal leg tangents permit $0,4,8,12,16$. Zero endpoint overlap permits $0,2,4,6,12,18,24$. For the last set, two source images with two target hits force a body-diagonal image through the tetrahedron constraints. With one body-diagonal image the other three images have equal target counts, since a third of a turn about the body diagonal permutes both the three images and the target set. Without a body-diagonal image, a single two-hit source leaves at most one additional target hit, as seen by comparing the eight cone equations modulo $2\pi/3$. Four single hits would define a permutation of the source and target lines. After composing with a cube rotation, the four diagonal constraints on the remaining rotation force a body-diagonal image. This rules out eight labels for zero endpoint overlap. The retained counts are attained. [Exact count sets and constructions](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7300102821)

Fix the gate and draw $X$ from normalized Haar measure. Rotation invariance makes $H_v(X)$ uniform on the unit two-sphere. A strip of height $d\zeta$ has area $2\pi\,d\zeta$, so $\zeta$ is uniform on $[-1,1]$ and $s$ on $[-1/2,1]$. For $F=t$, the roots $s=\pm\sqrt t$ that lie in this interval give $\zeta=(1\mp4\sqrt t)/3$, respectively. For $t\ge0$, the CDF is the length of its intersection with $[-\sqrt t,\sqrt t]$ divided by $3/2$. Hence

$$
\Pr(F\le t)=
\begin{cases}
0 & t<0,\\
4\sqrt t/3 & 0\le t\le 1/4,\\
(1+2\sqrt t)/3 & 1/4<t<1,\\
1 & t\ge1.
\end{cases}
$$

The roots coincide at $t=0$. At $t=1/4$ the negative root reaches $-1/2$. Beyond that point only the positive root survives, reaching $1$ at $t=1$. This law assumes Haar seeds. Sampling seeds from Riemann zeros would require its own distributional argument.

Across the $64$ gates, continuation requires $H_v(X)=u_a$. Given one solution $X_0$, the solutions form the great circle $X_0e^{tv}$ because the unit quaternions commuting with $v$ are precisely $e^{tv}$. Simultaneously reversing source and target gives two gate labels on the same circle. Choose one orientation on each of the four source diagonals. Each source axis defines its own Hopf fibration, in which the eight signed targets select eight disjoint fibers. If fibers from different families meet at $X$, their tangent lines $\mathbb R Xv$ and $\mathbb R Xv'$ make angle $\arccos(1/3)$. Thus all $32$ circles are distinct.

A meeting specifies the images of two nonparallel signed axes. Those axes and their cross product determine a proper rotation uniquely from their images, so distinct circles meet in at most one projective point. For each dot product $+1/3$ or $-1/3$ there are $8\cdot3=24$ ordered pairs of signed diagonals. The $3!\,2^2=24$ proper signed coordinate permutations of the cube act freely on each set, since a rotation fixing a pair is the identity. The action is therefore transitive. Every compatible pair of axis correspondences is realized by exactly one cube rotation.

Conversely, each cube rotation selects one target for each of the four source axes, so four circles pass through it. Conjugation sends $X$ and $-X$ to the same rotation, and these are its two lifts. The $24$ projective nodes thus lift to $48$ signed seeds on $S^3$. Transitivity on the eight signed diagonals gives $24/8=3$ projective nodes (six signed points) per circle. Each node contributes three other circles, all distinct across the three nodes. Each circle meets nine others, giving $32\cdot9/2=144$ intersecting pairs. A seed off the circles, on just one circle, or at a node admits $0,2,8$ same-oriented gate labels, respectively.

**Continuation with a finite turn tolerance.** Allow a turn at most $\theta$ and put $r=\theta/2$. A seed then qualifies for a gate when its projective distance to the corresponding continuation circle is at most $r$. One tube has Haar probability $\sin^2r$. If $0\le\theta<\arcsin(1/3)$, tubes for incompatible pairs remain disjoint. All overlaps lie in disjoint neighborhoods of the $24$ cube rotations. In each neighborhood count the nearest of its four incident directions once and subtract the remaining multiplicity. The nearest body-diagonal line is selected by the signs of the three imaginary coordinates at the node. In round Hopf coordinates the volume element is $\rho\,d\rho\,dt\,da$. Integrating one tube outside its two nearest octants, then summing the four directions, gives the exact probability
$$
P(\theta)=32\sin^2r-\frac{24}{\pi^2}E(r),\qquad
E(r)=24\int_0^{\sin r}\rho\,d\rho
 \int_{-\pi/3}^{\pi/3}
 \arcsin\!\left(\frac{\sqrt2\,\rho\cos a}{\sqrt{1-\rho^2}}\right) da.
$$
In particular, $P(\theta)=32\sin^2(\theta/2)-(24\sqrt6/\pi^2)\theta^3+O(\theta^5)$. The cubic correction measures how often the same seed qualifies near a node for more than one continuation circle. [Tube geometry and volume calculation](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7299380882)

**Preparing the seed from actual zeros.** By [the frozen classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis), the nontrivial zeros have real part $1/2$. Draw three independent positive zero ordinates $\gamma\le T$ uniformly with multiplicity and set $U=\{\gamma\log6/(2\pi)\}$ for each. The uniform Landau formula at the non-prime powers $6^j$ and the Erdős–Turán inequality give interval discrepancy $D_T=O(1/\log T)$. Use the three draws as the squared plane radius and two phases of the Hopf chart. Premultiply by a fixed unit quaternion $A$ with $Ai\bar A=(i+j+k)/\sqrt3$. Both pole fibers are then separated from every continuation circle. For each of the three coordinates, the angle inequalities with the other two fixed give only a bounded number of interval pieces. The set of the other two coordinates with a nonempty section lies within $O(r)$ of finitely many projected curves. Replacing the three marginal laws in turn therefore gives
$$
|P_T(\theta)-P(\theta)|=O\bigl(D_T(r+D_T)\bigr).
$$
For $\theta\to0$ with $\theta^2\log T\to\infty$, the actual-zero preparation retains the Haar cubic correction. The estimate uses independent draws and this specific seed map. [Proof of the zero-sampling transfer](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7299380882)

`ARGUED` Fix a known seed $X$ and write $R=\operatorname{Ad}_X$. Allow a turn of at most $\delta$ between the oriented round arcs at $P$. A gate label $(a,b)$ then passes exactly when $\angle(Rv,u_a)\le\delta$, with $v=-u_b$. Suppose $0\le\delta<\delta_0=\arcsin(1/3)$ and put $\gamma=\arccos(1/3)=\pi/2-\delta_0$. Distinct signed targets are separated by at least $\gamma$. Since $2\delta<2\delta_0=\pi-2\gamma<\gamma$, each signed source can pass for at most one target. Reversing source and target together preserves the turn, so passing labels come in pairs.

Suppose directions on two distinct source lines pass. Reverse one source and its target together if necessary so that the ordered source pair $x,y$ makes angle $\gamma$. Rotation preserves this angle, and the spherical triangle inequality puts the angle of the ordered target pair within $2\delta$ of $\gamma$. The only angles between signed cube diagonals are $0,\gamma,\pi-\gamma,\pi$. The nearest other value is $2\delta_0$ away, so the target angle equals $\gamma$. By the ordered-pair count above, a unique proper cube rotation $C$ takes the two sources to their respective targets. At the endpoint the angles can differ. Choose targets separated by $\pi-\gamma$ and move inward by $\delta_0$ from each end of their shorter arc. The resulting points are $\gamma$ apart, so a proper rotation takes the source pair to them and both turns pass at $\delta=\delta_0$.

Measure $R$ relative to $C$ by the principal rotation angle $\tau\in[0,\pi]$ of $E=C^{-1}R$. This is their distance in $\mathrm{SO}(3)$. For a unit rotation axis $n$ and a unit vector $z$, the component perpendicular to $n$ sweeps out angle $\tau$ on a circle of radius $\sqrt{1-(n\cdot z)^2}$. The chord between the two directions therefore has length

$$
\|Ez-z\|=2\sin\bigl(\angle(Ez,z)/2\bigr)
=2\sin(\tau/2)\sqrt{1-(n\cdot z)^2}.
$$

For $z=x,y$ both chords have length at most $2\sin(\delta/2)$. The matrix $xx^{\mathsf T}+yy^{\mathsf T}$ has eigenvalues $1+1/3,1-1/3$ along $x+y,x-y$, respectively, and vanishes on their orthogonal complement. Hence $(n\cdot x)^2+(n\cdot y)^2\le4/3$, and at least one squared projection is at most $2/3$. The chord formula gives

$$
\tau\le\tau_\delta=2\arcsin\!\left(\sqrt3\sin(\delta/2)\right).
$$

On the short bisector $n=(x+y)/\|x+y\|$, both squared projections equal $2/3$. Taking $E$ to rotate about this axis through $\tau_\delta$ makes both turns for $R=CE$ exactly $\delta$, attaining the bound. For $\delta>0$, equality requires the sum of the squared projections to reach the top eigenvalue $4/3$, so the rotation axis must lie along this bisector. Also $\cos\tau_\delta=3\cos\delta-2>2\sqrt2-2>\cos(\pi/4)$, so $\tau_\delta<\pi/4$. Distinct proper cube rotations are at least $\pi/2$ apart, with equality for a quarter-turn about a face axis relative to the identity. Every other proper cube rotation is thus at distance at least $\pi/2-\tau>\tau$ from $R$, making $C$ uniquely closest.

For any fixed $0<\delta<\delta_0$, choose $n=(1,2,6)/\sqrt{41}$ and vary the seed $X=e^{\tau n/2}$ as $\tau$ runs from $0$ to $\pi/4$. The four body diagonals have squared projections $m^2/123$ on $n$, where $m=3,5,7,9$ are the values of $|\pm1\pm2\pm6|$. By the chord formula a source passes for its own direction exactly when

$$
\sin(\tau/2)\le\frac{\sin(\delta/2)}{\sqrt{1-m^2/123}}.
$$

These four thresholds increase strictly with $m$. Since $81/123<2/3$, even the largest is below $\sqrt3\sin(\delta/2)=\sin(\tau_\delta/2)<\sin(\pi/8)$. Throughout the rotation each source moves through a spherical angle of at most $\tau$. Its image stays at least $\gamma-\pi/4>\delta_0$ from every other signed target, since $\cos(\gamma-\delta_0)=4\sqrt2/9<\cos(\pi/4)$. Passing each threshold removes one antipodal pair of labels, giving the successive counts $8,6,4,2,0$.

If $X,\delta$ are fixed before drawing a zero with $0<\operatorname{Im}\rho\le T$, weighted by analytic multiplicity, the classical RH six-prime address law assigns probability $(1+O(1/\log T))/64$ to each depth-one address. Summing over the $N$ passing labels gives acceptance probability $(N/64)(1+O(1/\log T))$. The zero selects the gate label, and the seed and label determine the geometric turn. Converting that angle to a physical duration requires a clock calibration. [Six-prime word frequencies in Chapter 3](ch03-s04-s16-individual-gate-word-frequencies.md#ou-six-prime-individual-gate-words)

### Finite stationary laws for a logarithmic Hopf step {#ou-log-hopf-stationary-laws}

`ARGUED` On the signed unit quaternions write $q=z_1+z_2j$ and set $U=|z_1|^2$. Fix $K>0$ and a step $t\ne0$. Take $h(U)=-(K/2)\log U$ for $U>0$ and prescribe a single finite value $h(0)$ on the zero-amplitude fiber. Require the probability law to be invariant under each bilateral gate and under $F_t(q)=q\exp(ith(U))$. Round Haar probability is always stationary. Indeed, on $0<U<1$ write $z_1=\sqrt U e^{i\alpha}$ and $z_2=\sqrt{1-U}e^{i\beta}$. The three diagonal entries of the round metric are $1/[4U(1-U)],U,1-U$, so the volume density is constant. The map $F_t$ fixes $U$ and translates the angles by $(th(U),-th(U))$. The two endpoint fibers have Haar measure zero, and the bilateral gates are round isometries.

Let $T$ be the group of 24 Hurwitz units and $B$ the binary octahedral group of order 48. In each bilateral gate $q\mapsto r_aq\bar r_b$, both factors lie in $T$, so the gates preserve the two cosets of $T$ in $B$. Fixing the right factor and composing one gate with the inverse of another gives left multiplication by $r_a\bar r_c$. Taking $r_c$ on the opposite body diagonal to $r_a$ gives $r_a^2$. Also $(1+i+j+k)(1+i-j+k)/4=i$, where the second factor after normalization is the conjugate of a trigram factor. Cyclically permuting $i,j,k$ gives left multiplication by $j,k$, and squaring gives $-1$. Since $r_a^3=-1$, left multiplication by $r_a^2$ and $-1$ also gives left multiplication by $r_a^{-1}$. The eight $r_a$ and their negatives, together with $\pm1,\pm i,\pm j,\pm k$, exhaust $T$. Thus each coset is a transitive orbit of the bilateral gates.

On $T$, the only values of $U$ are $0,1/2,1$. Put $\zeta=e^{i\pi/4}$. Then $B=T\cup T\zeta$, and right multiplication by $\zeta$ preserves $U$, so the same three values occur in the other coset. The circle $\{e^{i\theta}\}$ meets $B$ in $\langle\zeta\rangle$, since its conjugation action must rotate the cube about the $i$ axis through a multiple of $\pi/2$. It meets $T$ in $\{\pm1,\pm i\}$. For $q\in B$, the point $F_t(q)$ stays in $B$ exactly when $\exp(ith(U))\in B$. If either $\theta_1=(Kt/2)\log2$ or $\theta_0=th(0)$ lies outside $(\pi/4)\mathbb Z$, points in both cosets leave $B$, so there is no common stationary probability supported on $B$. If both angles lie in $(\pi/2)\mathbb Z$, each coset is permuted and its uniform law is stationary. In the remaining case with both angles in $(\pi/4)\mathbb Z$, at least one value of $U$ sends points across the cosets. The map $F_t$ is invertible at fixed $U$, so it permutes $B$. Together with gate transitivity on each coset, this gives the uniform law on all 48 points as the unique common stationary law supported on $B$. [Derivation of the stationary laws and exceptional steps](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7310238760)

### Which rotation can be recovered after the gate addresses are erased? {#ou-anonymous-gate-turn-spectrum}

`ARGUED` At one fixed seed $X$, let each signed gate report the angle between its two oriented arcs at the join. Erase the addresses, keeping all $64$ readings with multiplicity. If the instrument reads two fidelities, first pair them within each gate to form its cosine score $s_{uv}=4(F_*-F)/3=u\cdot Rv$. Here $R=\operatorname{Ad}_X$, and the target $u=u_a$ and source $v=-u_b$ each range over the set $V$ of eight directed unit body diagonals. With labels, the identity $\sum_{v\in V}vv^{\mathsf T}=(8/3)I$ recovers the whole matrix as $R=(9/64)\sum_{u,v}s_{uv}uv^{\mathsf T}$. The anonymous angles still give the distance to the nearest cube node throughout the following range.

Choose a nearest proper cube rotation $C$ and let $\tau$ be the principal angle of $E=C^{-1}R$. The eight turns with $u=Cv$ are at most $\tau$. Every other turn is at least $\gamma-\tau$ by the spherical triangle inequality, where $\gamma=\arccos(1/3)$. Hence for $\tau\le\gamma/2$ the largest eight cosines are precisely the values $v\cdot Ev$, including multiplicities. Ties at the boundary leave those values unchanged. Their mean $M$ follows from the second moment of the diagonals,

$$
M=\tfrac18\sum_{v\in V}v\cdot Ev=\tfrac13\operatorname{tr}E,
\qquad \cos\tau=\tfrac{3M-1}{2}.
$$

The readings can certify the range without identifying $C$. If at least four exact turns pass a tolerance $0\le\delta<\delta_0=\arcsin(1/3)$, at least two source lines pass, since each line contributes at most one antipodal pair of addresses. The two-line bound gives $\cos\tau\ge3\cos\delta-2>2\sqrt2-2>\sqrt{2/3}=\cos(\gamma/2)$. With sorted angular errors at most $\epsilon$, the certificate still applies if the fourth smallest reported angle plus $\epsilon$ is at most $\delta$. The radius $\gamma/2$ is sharp over all axes. Take $x,y\in V$ with $x\cdot y=1/3$ and rotate $x$ toward $y$ about $x\times y$ through $\gamma/2<\tau<\pi/4$. The identity remains the unique nearest node. The self-match of $x$ has turn $\tau$, while the turn to $y$ is only $\gamma-\tau$. The largest eight cosines now have a strictly greater sum than the eight self-matches. [Continuation bound from two source lines](appendix-a-hopf-fiber-clocks.md#ou-bilateral-gate-continuation-fibers)

For positive $\tau$ in the closed band, put the absolute coordinates of the unit axis $n$ of $E$ in order $a\ge b\ge c$. Each matching score satisfies $s=\cos\tau+(1-\cos\tau)(n\cdot v)^2$. For each of the upper eight scores form $t=\sqrt{3(s-\cos\tau)/(1-\cos\tau)}$. Halve the multiplicity of each value to account for antipodes. The four numbers in decreasing order are $a+b+c,\ a+b-c,\ a-b+c,\ |a-b-c|$. Writing the first three as $t_1,t_2,t_3$ gives

$$
(a,b,c)=\tfrac12(t_2+t_3,\ t_1-t_3,\ t_1-t_2).
$$

This identifies the remaining ambiguity on the band. Independent proper cube rotations of the source and target frames permute the scores, and transposing $R$ exchanges their two indices. Conversely, equal spectra give the same $\tau$ and $(a,b,c)$. After removing the respective nearest nodes, the axes differ by a signed coordinate permutation. A permutation of positive determinant gives cube conjugation. One of negative determinant gives the same axis map after transposing the rotation to reverse its axis and applying a proper cube conjugation. At $\tau=0$ the distance is zero and the residual axis is undefined.

The error bound depends on what is read. Suppose $\tau\le T\le\gamma/2$ is known and each reported angle differs from its true angle by at most $\epsilon$ under sorted matching. Sorting preserves any such entrywise error bound. Average the cosines of the eight smallest reported angles and clip the resulting estimate of $(3M-1)/2$ to $[\cos T,1]$ before taking its arccosine. Then

$$
|\widehat\tau-\tau|\le L(T)\epsilon,\qquad
L(T)=\sqrt{\frac{2+\cos T}{1+\cos T}}.
$$

Where the inverse is unclipped, its partial derivatives in the eight angles are nonnegative. At an inferred angle $t$ they sum to $3\,\overline{\sin\theta}/(2\sin t)$, with the bar denoting the eight-entry mean. Since $\overline{\sin\theta}\le\sqrt{1-M^2}$, this sum is at most $L(t)\le L(T)$. Integrate along the segment between the sorted angle lists and extend by continuity at the endpoints. A coordinate-axis rotation has eight equal matching angles, and varying them together attains the local slope. If the instrument instead reports only the scalar mean with additive error $|\widehat M-M|\le\eta$, the same clipped inverse has error at most $\arccos(\max\{\cos T,1-3\eta/2\})$. A given angular increment changes the cosine least at zero on this band. Reporting $1-\eta$ at zero attains the bound, which is asymptotic to $\sqrt{3\eta}$ for fixed $T>0$.

Keeping all $64$ cosines restores linear angular stability near zero. For $\tau<\delta_0$, sort the scores and the cube-node scores in decreasing order and take the Euclidean distance $D$ between the two lists. The node values $1,1/3,-1/3,-1$ have multiplicities $8,24,24,8$. The two end groups come from matching and antipodal directions. Each middle group starts an angular distance $\delta_0$ from a right angle, so its scores keep their sign. Sorting thus permutes entries only within equal baseline values. Applying the frame identity in both indices gives

$$
D^2=\sum_{u,v\in V}\bigl(u\cdot(E-I)v\bigr)^2
=\tfrac{64}{9}\|E-I\|_F^2=\tfrac{512}{9}\sin^2(\tau/2).
$$

If every cosine in the complete reported spectrum is within $\eta$ of its sorted match in the true spectrum, then $|\widehat D-D|\le8\eta$. Invert by $2\arcsin(3D/(16\sqrt2))$, clipping $D$ first to the interval for the known angular range. The absolute angular error is at most $(3/\sqrt2)\sec(\delta_0/2)\eta$.

A single right join can give exactly the same passage bits as the identity. Divide the three norm-$25$ quaternions $25,\ 20+15i,\ 16+12i+15j$ by $25$ to obtain $x,y,z$ on round unit $S^3$. The two short legs and the direct arc have overlaps $u=v=4/5$ and $w=16/25=uv$. The join is orthogonal and the two logarithmic book clocks both read $-K_0\log(16/25)$. The Gram formula gives a transport fidelity loss of $1/82$. In the common left-trivialized frame, folded transport followed by inverse direct transport has rotor proportional to $9+k$. Align that frame's $i,j,k$ with the three coordinate axes of the gate cube and use the relative rotor $X=(9+k)/\sqrt{82}$ as the gate seed. Compare it with the seed $X=1$. Their nearest-node angles are $\tau=2\arctan(1/9)$ and zero. For the former seed all eight self-match cosines are $121/123$, and every other turn is at least $\gamma-\tau$. Fix $\delta=\arccos(49/50)$. Since $121/123>49/50$ and $\tau,\delta<\delta_0<\gamma/2$, both seeds pass exactly the eight labels with $u_a=-u_b$. [Gram formula for direct and folded transport](appendix-a-arc-body-transport.md#ou-s3-transport-gram-deficit-transport)

The labelled passage bits coincide, so the acceptance probabilities are exactly equal under any shared address weights. The frozen critical-line theorem [@thm-ou-ch03-imported-rh] puts all nontrivial zeros on the critical line. Fixing the seed and tolerance before sampling zeros with analytic multiplicity gives the existing depth-one weight $(1+O(1/\log T))/64$ per label, with $T$ now the zero-height cutoff. The recovered $\tau$ is an $\mathrm{SO}(3)$ angle. The geodesic distance on unit $S^3$ to the closer of the two lifts of the nearest node is $\tau/2$. The radius of the planar S-divider arc has its own length calibration. On the actual arc body, the registered waist comparison gives an equal-time example with one and two right joins. [Six-prime law for fixed gate words](ch03-s04-s16-individual-gate-word-frequencies.md#ou-six-prime-individual-gate-words) · [Routes with one and two right turns](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-four-leg-gram) · [Connection on the actual body boundary](appendix-a-arc-body-transport.md#ou-actual-body-holonomy-transport) · [Waist routes on the actual boundary](appendix-a-arc-body-transport.md#ou-waist-one-two-right-joins)

### Can dot products from several axes recover the sign? {#ou-fiber-scalar-triad}

`ARGUED` Let two preparations rotate identical sets of reference needles. Each needle reports only the dot product $d_n=H_n(p)\cdot H_n(q)$ of its two final directions. Write the relative spinor as $\bar p q=w+v$ with imaginary part $v$. Quaternion conjugation gives $d_n=2w^2-1+2(v\cdot n)^2$. For two orthogonal needles $i,j$, put $A=(1+d_i)/2,\ B=(1+d_j)/2$. The attainable values of $t=w^2$ fill precisely

$$
\max(0,A+B-1)\le t\le \min(A,B).
$$

The three squared components of $v$ are $A-t,B-t,1-A-B+t$. For every $t$ in the interval, taking square roots produces a unit spinor. Adding the $k$ needle gives $w^2=(1+d_i+d_j+d_k)/4$.

Give the unit needles positive weights $a_n>0$ summing to $1$, and put $D=\sum_n a_n d_n$ and $M=\sum_n a_n nn^\mathsf T$. The formula above gives the bias of $(1+3D)/4$ relative to $w^2$ as $(3/2)v^\mathsf T(M-I/3)v$. The estimate is exact for every spinor precisely when $M=I/3$. At fixed $|w|$ the largest absolute bias is $(3/2)(1-w^2)\|M-I/3\|_{\rm op}$, attained on an eigenvector whose eigenvalue has largest absolute value for the centered matrix.

Each needle measures the return dot product in a chosen direction. With the eight labelled native readings also available, one additional needle can distinguish loop rotations that give the same native readings. The admissible angular error depends on whether the two routes share a mounting or use separate mountings. [Choice and mounting tolerance of the ninth probe](appendix-a-arc-body-transport.md#ou-native-tangent-probe-calibration)

At a calibrated relative half-angle $0<c\le\pi/6$, do matching readings in a few directions determine the whole directional response? Use the [common clock for two orthogonal-axis rotations](ch03-s04-s06-periodic-probes-and-rotation-axes.md#periodic-ou-native-orthogonal-turn-clock). Write the endpoint of the two-leg route as $q=e^{dU}$, where each leg has length $a$ and $d=\arccos(\cos^2a)$. The direct route follows the resultant axis to $p=e^{2aU}$. At the same speed both routes cover length $2a$ in the same time. As $a$ increases from zero to $\pi/4$, the relative half-angle $c=2a-d$ increases strictly from zero to $\pi/6$. Rotating both paths together changes their relative axis while preserving the clock and $c$. The probe frame stays fixed when comparing these preparations.

`ARGUED` Write $\bar p q=\cos c+\sin c\,u$ for a unit imaginary axis $u$. Set $P=uu^\mathsf T$ and $g=2\sin^2c$. Then $d_n=1-g+g\,n^\mathsf T P n$. The whole directional response determines the projector $P$, hence the unoriented axis. When the relative axes are $i$ and $j$, all four body-diagonal needles give $1-2g/3$ in both preparations. The reading along $i$ is $1$ in the first and $1-g$ in the second.

For a set $N$ of needles, let $A_N(D)=(n^\mathsf T Dn)_{n\in N}$ on the space of traceless symmetric matrices. Two different unoriented axes can give the same report precisely when the kernel contains a nonzero singular matrix. Its spectrum is $(t,-t,0)$, so dividing the matrix by $t$ gives the difference of two orthogonal axis projectors. With at most three needles, the five-dimensional space leaves a kernel of dimension at least two. An invertible matrix and its negative have determinants of opposite signs. A semicircle joining them within the kernel and avoiding the zero matrix must pass through a singular matrix. Four needles suffice exactly when the kernel is generated by a single invertible matrix. This is the tomography criterion for measurements under a rank constraint. [Heinosaari, Mazzarella and Wolf, Propositions 4–5](https://arxiv.org/html/1109.5478#S3.SS2)

Normalize $(1,1,1),(1,-1,1),(-1,1,1),(7,1,5)$ to obtain four needles. The first three zero-difference equations force the three off-diagonal entries to vanish. The fourth gives $49D_{11}+D_{22}+25D_{33}=0$. Together with zero trace this leaves a kernel generated by $K=\operatorname{diag}(1,1,-2)$. Four needles chosen only from the three coordinate axes and four body diagonals always leave a singular matrix in the kernel. With at most one coordinate needle, two unmeasured coordinate axes give the same report. With two coordinate needles and two diagonals, set the diagonal entries to zero and take the off-diagonal entries to be the cross product of the two sign rows. One component is zero, so the determinant vanishes. With three coordinate needles and one body diagonal, two off-diagonal entries can cancel in the diagonal reading, again leaving a singular matrix. Two coordinate axes and any three body diagonals span the full five-dimensional measurement space. Five needles are therefore minimal within these two native direction orbits.

For the four-needle design, the row Gram matrix is $G_{rs}=(n_r\cdot n_s)^2-1/3$. Substitution gives $G-I/16$ positive definite, so the smallest singular value of $A_N$ on the orthogonal complement of $K$ exceeds $1/4$. For a difference $D=P-P'$ of two fixed-axis projectors, $|\langle D,K\rangle|=3|D_{33}|\le3\|D\|_{\rm F}/\sqrt2$ and $\|K\|_{\rm F}=\sqrt6$. The distance of $D$ from the kernel is therefore at least $\|D\|_{\rm F}/2$. If the Euclidean distance between two four-needle reports is $\delta$, the projectors differ by at most $8\delta/g$ in Frobenius norm and readings in any additional direction differ by at most $4\sqrt2\,\delta$. If the axis can vary randomly and only means are retained, the four readings coincide for a fixed $k$ axis and a preparation choosing $i$ and $j$ with equal probability. The second moments differ by $-K/2$. The readings along $k$ differ by $g$.

`MODEL` Take the certified nontrivial zero with positive ordinate $\gamma$ near $14.134725$. The frozen Riemann Hypothesis theorem gives $\rho=1/2+i\gamma$. Calibrate the relative half-angle with the square root of the Cayley phase $(\rho-1)/\rho$ having positive real part. This gives $c=\arctan(1/(2\gamma))$ and $g=2/(4\gamma^2+1)$. The two equal-clock preparations still agree exactly on the four body diagonals. The omitted coordinate needle distinguishes them by between $0.00249$ and $0.00250$. Using the zero label as an angle is a specified instrument calibration. [Certified height window](appendix-a-transfer-spectrum.md#sec-ou-appa-finite-spectral-readings) · [Frozen Riemann Hypothesis theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

When the mounting persists across coherent calls, [return discrimination at an unknown height](appendix-a-two-shape-tangent-clocks.md#ou-untagged-coherent-hopf-returns) quantifies how many calls distinguish the direct route from the broken route.

Now fix the reference preparation $p=1$, observe every needle's dot product continuously, and calibrate the positive sign of $w$ at the start. On $-1<t<1$ put $b(t)=e^{-1/t^2}$, with $b(0)=0$. Use $q=w+\sqrt{1-w^2}\,i$ for both paths. The first has $w=b(t)$ throughout. The second takes $b(t)$ for $t\le0$ and $-b(t)$ for $t>0$. Both paths are smooth and give identical dot products on every needle at every time, yet their signed scores $(1+w)/2$ differ for $t>0$. If $w$ is additionally real analytic on a connected time interval and its sign is calibrated at a nonzero reading, the identity theorem gives a unique continuation of the sign along the path. Applying that restriction to an instrument requires independent evidence.

**Common space, observation sections, and action class.** Take $M=\mathbb R_t\times\mathrm{Sp}(1)$, with the latter calibrated by the Clifford--Hopf unit spinor $q=(1+jz)/\sqrt{1+|z|^2}$ from §38.18. Use the metric $-dt^2+g_{a,b}$, where
$g_{a,b}(q(xi+yj+zk),q(xi+yj+zk))=b^2x^2+a^2(y^2+z^2)$. For a fixed initial spinor $q_0$, define the two endpoint observations
$$
O_H=(T,\tau(T),H_i(q(T))),\qquad
O_S=(T,\tau(T),q_0^{-1}q(T)),
$$
where $H_i(q)=qi\bar q$ and $\tau(T)=\int_0^T\sqrt{1-\lVert\dot q\rVert_{g_{a,b}}^2}\,dt$. The common left action $q\mapsto gq$ is an isometry. When base coordinates are conjugated by the same $g$, $O_H$ is only transported in that common coordinate frame, while the relative spinor in $O_S$ is unchanged. The level set of the endpoint map $H_i$ is the whole fiber $qU(1)_i$. At fixed initial state $q_0$, coordinate time $T$ and proper time $\tau$, the possible endpoints for $O_H$ form the intersection of this fiber with the reachable set for that triple. Right multiplication transports the initial state together with the path. The signed relative spinor in $O_S$ recovers the endpoint from $q_0$. A projective reading identifies $q$ with $-q$ whenever both are reachable. Write a bilateral gate as $q\mapsto Lq\bar R$. Requiring its action on every input to equal right multiplication by $-i$ leaves only $(L,R)=(1,i)$ and $(-1,-i)$, which are the same action. A single fixed input has a larger stabilizer family. Thus uniqueness refers to the full-input operator class. The comparison below uses the same $T$, the same calibrated endpoint fiber, the same $\tau(T)$, and the signed terminal spinor. Base position and $\tau(t)$ along the route are finer observations.

### Which signed phases recover a bilateral gate address? {#ou-native-triangle-phase-address}

`ARGUED / CERT` Use a single native letter $G(q)=u q\bar v$ from the bilateral gate encoding, with $u=(1+b_L)/2$, $v=(1+b_R)/2$ and $b_L,b_R\in\{-1,1\}^3$ in the imaginary quaternion coordinates. The triple $q_0=q,q_1=Gq,q_2=G^2q$ has a common signed overlap $c$ because $G$ is orthogonal and $G^3=I$. One inverse letter and two forward letters end at $q_2$. Take the minor round arc directly or the two successive minor arcs through $q_1$. Work in the range $0\le c<1$, and write $\ell=\arccos c$. Here each arc has length $\ell$. The planar zero–$\pi$ S-arc comparison motivates keeping the arc calibration separate from the carried comparison. [Bilateral letters and the S-arc (§38.18)](https://github.com/the-omega-institute/trureturing-books/blob/8921a429ca1c47c0f619bc11e22e331286f67668/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)

For a unit imaginary Hopf axis $n$, use $H_n(q)=qn\bar q$. On a round minor arc from $x$ to $y$ the tangent connection coefficient is constant, with value $n\cdot\operatorname{Im}(\bar xy)/\sin\ell$. Indeed the arc is $x\cos s+(y-cx)\sin s/\sin\ell$ and its left-trivialized tangent is constant. Canceling the vertical phase along each leg and comparing the two endpoint lifts gives, in a fixed order of subtraction,

$$
\Delta(n)=\frac{\ell}{\sin\ell}\,n\cdot A,\qquad A=\operatorname{Im}(\bar q_0q_1+\bar q_1q_2-\bar q_0q_2).
$$

Left translate by $\bar q$ and put $d=\bar q b_L q$ and $U=(1+d)/2$. The translated vertices are $1,U\bar v,\bar U v$. The first and last terms in $A$ have imaginary difference $(d-b_R)/2$. The middle product is $v\bar U^2v=-vUv$, with imaginary part $-d/2-(1-d\cdot b_R)b_R/4$. Since $c=(1+d\cdot b_R)/4$, we obtain $A=-(1-c)b_R$ and $\Delta(n)=-a\,n\cdot b_R$, where $a=\ell\tan(\ell/2)$.

The endpoint horizontal lifts and their induced rotation frames agree exactly when $n\cdot b_R=0$. In this range the phase has magnitude at most $\sqrt3\pi/2<\pi$. The right address sets its direction even when the seed and arc length vary.

For real signed phase representatives with calibrated branch, let $M$ have $m$ unit axes as rows. Reversing the fixed subtraction sign gives clean vector $aMb_R$. A nearest-angle decoder uses the direction alone. For code vectors $p=Mb$, $q=Mb'$ with angle $\theta$, their equal-angle plane has distances $\|p\|\sin(\theta/2)$ and $\|q\|\sin(\theta/2)$ from the two vectors. The smaller distance is at most $\|p-q\|/2$, with equality only when the lengths match. If the words differ in one coordinate this latter number is the corresponding column norm. The shortest column bound is $\sqrt{m/3}$ because the three squared column norms sum to $m$.

For $m\ge3$, a tight frame $M^{\mathsf T}M=(m/3)I$ attains that bound. All code lengths are $\sqrt m$ and the squared sine of the half-angle for Hamming distance $h$ is $h/3$. At the optimum every one-coordinate flip must join equal length vectors. This makes $\|Mb\|^2$ constant on the sign cube, and its $b_i b_j$ coefficients force the off-diagonal entries of $M^{\mathsf T}M$ to vanish. Unit tight frames exist for all $m\ge3$ by taking equally spaced rows on the latitude of height $1/\sqrt3$. Hence the exact Euclidean radius is $a\sqrt{m/3}$. A shortest-edge midpoint gives the same upper bound for any decoder given the amplitude. When noise is intrinsically circular, $k$ copies of the three coordinate axes attain $a\sqrt{k}$ for $m=3k$. Reports of different words at amplitudes $a,a'\le\pi/2$ are at least $\sqrt{k}(a+a')$ apart, so the open balls at the respective radii do not intersect.

Two axes suffice for the right word alone. For $n_\pm=(9,\pm5,\pm8)/\sqrt{170}$, taking the sum and difference divided by $\sqrt2$ gives $(9b_1,5b_2+8b_3)/\sqrt{85}$ per unit amplitude. Set $\beta=\arctan(1/3)$. The four directions in one half-plane are $-3\beta,-\beta,\beta,3\beta$. The three successive gaps are $2\beta$ and the closing gap before the opposite half is $\pi-6\beta$. The smallest bisector distance is $3/\sqrt{85}$. Thus these two axes tolerate Euclidean error below $3a/\sqrt{85}$. Optimizing over all two-axis designs remains open.

The full bilateral letter also needs just two signed readings if one measures each connection. Conjugating all triangle vertices exchanges $u$ and $v$, so a right phase on the conjugated triangle reads $b_L$ with the same $a$. Use axes parallel to $(4,7,21)$ for $b_L$ and $(7,9,20)$ for $b_R$. The absolute dot products are $2\{5,9,12,16\}/\sqrt{506}$ and $2\{2,9,11,18\}/\sqrt{530}$. The sixteen positive ratios are distinct. With both signs, the 64 possible letters give distinct oriented rays. The replay checks all 2,016 pairs and certifies nearest-angle identification for errors below $19a/1000$. When the report consists of one signed phase from a fixed side and the common overlap $c$, and the seed may vary, the opposite address remains ambiguous. Each letter admits a real unit seed at that same $c$, since conjugating $b_L$ sweeps the sphere of radius $\sqrt3$.

Using [the critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis), prescribe the Cayley half-angle $\ell=\arctan(1/(2\gamma))$ at a positive zero ordinate $\gamma$. Then $a=1/(8\gamma^2)+O(\gamma^{-4})$. The round arcs have size of order $\gamma^{-1}$, while their address-sensitive phase tolerances have size of order $\gamma^{-2}$. Exact rational preparations at the prescribed ordinate remain subject to the separate arithmetic constraints.

## A common-clock interval with finite fiber slew {#ou-fiber-clock-finite-slew}

[A common-clock interval with finite fiber slew](appendix-g-s-arc-common-native-readout.md#s-arc-clock-finite-slew)

### Phase adjustment on both routes with stationary fiber endpoints {#ou-fiber-clock-rest-cap}

[Phase adjustment on both routes with stationary fiber endpoints](appendix-g-s-arc-common-native-readout.md#s-arc-clock-rest-cap)

## Distinguishing the equal-clock S-arc and semicircle by their base tracks {#ou-s-arc-ordered-hopf-tracks}

[Distinguishing the equal-clock S-arc and semicircle by their base tracks](appendix-g-s-arc-common-native-readout.md#s-arc-ordered-base-tracks)

### Planar timing, body proper time and native reachability {#ou-s-arc-actual-spindle-metric}

[Planar timing, body proper time and native reachability](appendix-g-s-arc-common-native-readout.md#s-arc-actual-spindle-metric)

[Confined acute S-arc words, their minimum clocks and their spectrum](appendix-g-s-arc-common-native-readout.md#ou-s-arc-confined-acute-words).

## How accurately do four readings recover height? {#ou-four-exposure-box-height}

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

## The global rational projective reflection of the minimal arc body {#ou-revolved-projective-reflection}

See [The global rational projective reflection of the minimal arc body](appendix-a-actual-body-transport.md#ou-revolved-projective-reflection).

### Boundary registration and native stationary observations {#ou-boundary-native-observation}

See [Boundary registration and native stationary observations](appendix-a-actual-body-transport.md#ou-boundary-native-observation).

### Geometric reflection and native path pairings {#ou-boundary-native-geometric-reflection}

See [Geometric reflection and native path pairings](appendix-a-actual-body-transport.md#ou-boundary-native-geometric-reflection).

## Normal transport on the actual boundary

For a direct and a folded path with the same starting point, compare boundary transport, its rotor representation, the clock reading, and the Gram deficit.

- <a id="ou-actual-body-holonomy"></a>[The actual boundary transport of a short orthogonal pair](appendix-a-actual-body-transport.md#ou-actual-body-holonomy)
- <a id="ou-body-normal-bilateral-rotor"></a>[Bilateral rational rotors for the actual normal connection](appendix-a-actual-body-transport.md#ou-body-normal-bilateral-rotor)
- <a id="ou-body-normal-right-join"></a>[Exact right-join normal clocks on actual arc paths](appendix-a-actual-body-transport.md#ou-body-normal-right-join)
- <a id="ou-s3-transport-gram-deficit"></a>[The Gram determinant measures direct and folded tangent transport](appendix-a-actual-body-transport.md#ou-s3-transport-gram-deficit)

## Distinguishing quarter-turn components with class and fiber probes {#hopf-native-component-probes}

<a id="hopf-probe-quarter-class-coherent-query-count"></a>

**How many spin-gate calls distinguish two calibrated candidate stations?** `MODEL` Represent the noiseless unit quaternions $p,q$ by the standard two-dimensional unitaries. The two candidates are known, and the oracle implements one of them. A global sign leaves a channel invariant, so put $\delta=\arccos|\langle p,q\rangle|\in(0,\pi/2]$. The relative eigenphases can be chosen as $\pm\delta$. Allow coherent probes, noiseless controls and a joint final measurement.

`ARGUED` The least number of calls for perfect discrimination is $N_*=\lceil\pi/(2\delta)\rceil$. Below this threshold the optimal equal-prior error is $(1-\sin(N\delta))/2$. For a single input, even with an auxiliary system, the angle between the two pure outputs is at most $\delta$. Indeed, the relative-gate expectation lies on the segment from $e^{-i\delta}$ to $e^{i\delta}$ and has modulus at least $\cos\delta$. Replace the oracle calls one at a time in any adaptive circuit, purify its measurements, and use the triangle inequality for the projective angle. The output angle is at most $N\delta$. For parallel calls, equal weights on the all-positive and all-negative eigenvectors attain overlap $\cos(N\delta)$. At the threshold $\pi/2\le N_*\delta<\pi$, with a single call when $\delta=\pi/2$. Averaging the two extreme eigenphases now gives a nonpositive real value. The middle phase for even $N_*$ is zero, and the middle pair for odd $N_*$ is $\pm\delta$, giving a nonnegative real average. Mixing the eigenvector weights can therefore make the overlap zero.

For [cross-component candidates of height at most $B$](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-quarter-class-two-station-distance), let $O$ be the greatest odd integer under the cap and $T$ the greatest integer under the cap equal to two modulo four. Replacing a station by its antipode preserves its class and height. Thus the least projective angle is $\delta_B=\arccos(1-1/(OT))$. The worst calibrated binary problem requires $\lceil\pi/(2\delta_B)\rceil\sim\pi B/(2\sqrt2)$ calls for perfect discrimination. At $B=14$ one has $\cos\delta_B=181/182$, and 15 coherent calls suffice. If each probe is prepared independently in an optimal single-use pure state, the overlap of the $N$ outputs is $(181/182)^N$. Even with a joint terminal measurement this requires 151 calls to reach an equal-prior error of $5\%$. These budgets apply to a specified pair of candidates.

<a id="hopf-probe-quarter-hopf-axis-parity"></a>

**If the fiber phase is discarded and only the image of $i$ is read, does the quadrant component survive?** `ARGUED` For a signed rational unit quaternion $q$, observe $v=q i\bar q$. Reduce the common positive denominator of the pure unit $v=(A i+B j+C k)/D$. Then $D$ is odd and exactly one of $A,B,C$ is odd. Indeed, three squares including an odd square cannot sum to zero modulo four. With odd denominator, the unit norm then forces exactly one odd numerator. Its position on $i,j,k$ identifies the [three quadrant components](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-rational-quarter-components) of $q$ as $K,HK,H^2K$ respectively. For $q\in K$ the quaternion reduces to a coordinate unit modulo two and conjugation fixes $i\bmod2$. Left multiplication by $H=(1+i+j+k)/2$ cycles the output coordinates $i\to j\to k\to i$. Reversing the direction leaves the test invariant. This reading uses exact rational coordinates.

Which directions can the apparatus reach? Write $v=x i+y j+z k$. For $v\ne-i$, set $g=(1-v i)/2$. Then $g i=v g$ and $N(g)=(1+x)/2$. All nonzero rational solutions of $q i=vq$ are $g c$, where $c$ is a nonzero rational complex number commuting with $i$. A norm-one solution exists precisely when $(1+x)/2$ is a sum of two rational squares, since the group of nonzero Gaussian rational norms is closed under inversion. A positive rational satisfies this test exactly when its valuation at every prime congruent to three modulo four is even, by clearing denominators and applying the integer two-square classification. For $v=-i$ take $q=j$. For example, $v=(i+2j+2k)/3$ is a rational unit direction, but $(1+x)/2=2/3$ has odd valuation at three, excluding a rational unit lift from $i$. [Frozen classification of sums of two squares](lean:D5/S3/PrimeForms/SumTwoSquaresClassification.eq_sq_add_sq_iff_even_factorization)

<a id="hopf-probe-quarter-hopf-dark-zero-budget"></a>

**How many dark-port trials resolve a small change in the Hopf axis?** `MODEL` Take the reference spinor $1$ and an alternative $q=(D-1+b i+j+k)/D$ with $D=(b^2+3)/2$ and odd positive $b$. Its norm is one. Measuring the qubit with Bloch direction $v=q i\bar q$ along $i$ gives dark probability $u=(1-v\cdot i)/2=2/D^2$. A second apparatus uses a separately calibrated delay input, zero for the reference and $u$ for the alternative. On each independent trial it redraws a signed ordinate from its specified width-one Poisson spectrum. Its dark probability is $P=(1-F(u))/2$, with cosine mean $F$. In either experiment the ideal reference always gives a bright outcome. With equal prior probabilities the optimal decision selects the alternative as soon as a dark outcome occurs. For dark probability $p>0$ the mean error after $m$ fixed trials is $(1-p)^m/2$. [Single-axis observation](#hopf-probe-quarter-hopf-axis-parity)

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

## Angular resolution, rational orbits and repeated Hopf measurements {#hopf-native-station-resolution}

<a id="hopf-probe-quarter-hopf-two-station-resolution"></a>

**With both stations free to move, how close can different components come in a single-axis reading?** `ARGUED` In the [single-axis angle formula](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-quarter-hopf-fixed-resolution) use the relative rotor $r=\bar p q=(a+bi+cj+fk)/m$. If $d,e$ are the odd parts of the two heights, then $m\mid M=2de$. All four numerators are odd, so the shorter chord between the two unoriented axes is at least $\sqrt8/M$. With both heights at most $B$, the least axis angle from $C_0$ to either nontrivial class is $(\sqrt8+o(1))/B^2$. Between the two nontrivial classes it is $(2\sqrt8+o(1))/B^2$.

For attainment of the leading terms, choose $b^2+3=4de$. Then $r=(M-1+bi+j+k)/M$ has norm one and angle $2\arcsin(\sqrt2/M)$. Its scalar part has full denominator $M$. The [Hurwitz factor construction](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-quarter-class-two-station-distance) therefore splits it between the prescribed station heights, with conjugation interchanging the nontrivial relative classes. For the pair of nontrivial classes take $d=n^2+n+1,\ e=n^2-n+1,\ b=2n^2+1$. Use the largest $n$ with $2d\le B$. Both heights are $B-O(\sqrt B)$, giving $M\sim B^2/2$.

For an odd-height and an even-height station, take positive odd solutions of $u^2-2v^2=-1$ with $v$ of order $B^{1/6}$. Starting at $(1,1)$, the recurrence $(u,v)\mapsto(3u+4v,2u+3v)$ supplies these at bounded ratios. Since $u,v$ are coprime, $xv-yu=2$ has odd solutions recurring at step $(2u,2v)$. Put
$$
d=(x^2+3u^2)/4,\qquad e=(y^2+3v^2)/4,\qquad b=(xy+3uv)/2.
$$
Then $4de-b^2=3$ and $d,e$ are odd. Along the progression take the largest positive $x$ keeping both $d,2e$ at most $B$. From $y=(vx-2)/u$ and $u^2=2v^2-1$ the two heights differ by $O(B/v^2+\sqrt B/v+1)$. One step increases each height by $O(v\sqrt B)$, so both are $B-O(B^{2/3})$. This gives $M\sim B^2$. The chord divided by its small angle tends to one, yielding the claimed constants. For example, $p=(6-2j+3k)/7$ and $q=(5+i-j+3k)/6$ give $r=(41+9i+j+k)/42$ with oriented axis dot product $440/441$.

<a id="hopf-probe-quarter-three-label-universal-probe"></a>

**How can a spin oracle report its quadrant component when only its height cap is known and no binary candidate list is supplied?** `MODEL` The oracle implements the same noiseless $SU(2)$ gate on every call. Its quaternion has denominator at most $B\ge2$. A known $B$ permits a finite catalogue, and antipodes share a class. Write $\delta_B$ for the [least projective angle between different components](#hopf-probe-quarter-class-coherent-query-count). Estimate the gate direction and return the class of a nearest catalogue station. An angular error below $r=\delta_B/2$ guarantees a correct class.

`ARGUED` Use $2m$ parallel calls per trial, supplying each integer spin $j=0,\ldots,m$. Choose one copy of each irreducible representation and an auxiliary space of the same dimension $d_j=2j+1$. Let $\Phi_j$ be their normalized maximally entangled state and prepare the equal-amplitude coherent sum over these states. Use a covariant readout with Haar probability measure on $SU(2)$ and seed vector $\sum_j d_j\Phi_j$. Group averaging removes cross terms between distinct spins and gives the identity on each selected representation times its auxiliary space, so this is a normalized measurement on the chosen subspace. The density of the estimated gate relative to the true one is $|\sum_{j=0}^m\chi_j(\theta)|^2/(m+1)$, with character $\chi_j(\theta)=\sin((2j+1)\theta)/\sin\theta$. The radial Haar density is $2\sin^2\theta/\pi$. Folding to projective angle $\delta=\min(\theta,\pi-\theta)$ and summing the odd-frequency sines gives the exact density
$$
\frac{4\sin^4((m+1)\delta)}{\pi(m+1)\sin^2\delta},\qquad 0<\delta<\pi/2 .
$$
Thus $\Pr(\delta\ge r)\le4\cot r/[\pi(m+1)]$ for every input. Choosing $m+1\ge16\cot r/\pi$ bounds the one-trial error by $1/4$. Taking a majority over $K$ independent trials gives failure probability at most $e^{-K/8}$. For fixed target error $0<\varepsilon<1/2$ the upper query bound grows linearly in $B$. Allowing the error to vary gives $O(B\log(1/\varepsilon))$. Conversely, a three-class test must distinguish the closest known cross-class pair in the catalogue. The adaptive binary angle bound gives an $\Omega(B)$ lower bound at fixed error. These bounds count oracle calls. Enumerating the catalogue and implementing the covariant detector use additional resources.

<a id="hopf-probe-quarter-hopf-rational-orbits"></a>

**When the initial direction of the apparatus changes, which rational slices can one rotor connect?** `ARGUED` For a rational pure unit $w\ne-i$ set $g_w=(1-wi)/2$ and $\sigma(w)=N(g_w)=(1+w_i)/2$. Use $g_{-i}=j$ and $\sigma(-i)=1$. Here $N$ is the sum of the four squared coordinates. Let $L(w)$ be the set of primes congruent to three modulo four at which $\sigma(w)$ has odd valuation. A rational unit $q$ sends input $n$ to $v=q n\bar q$ precisely when $L(n)=L(v)$. Indeed, $g_w i=w g_w$, so all nonzero rational transporters are $g_v z g_n^{-1}$ with $z\in\mathbb Q(i)^\times$. Unit norm requires $\sigma(n)/\sigma(v)$ to be a Gaussian rational norm, which is the [two-square test](#hopf-probe-quarter-hopf-axis-parity). For an existing transporter, the difference of the odd-coordinate positions modulo three gives its component. Each prime-labeled orbit contains all three odd-coordinate positions because $H$ cycles the coordinates.

Every finite subset of the primes congruent to three modulo four occurs. Let $M$ be their product and choose a rational quaternion $a$ with $N(a)=M$ using the four-rational-squares representation. Then $w=a i a^{-1}$ is a rational pure unit, and $g_w^{-1}a$ commutes with $i$. Hence $\sigma(w)$ differs from $M$ by a Gaussian rational norm factor. For example, both $(i+2j+2k)/3$ and $(-i+2j+2k)/3$ have label $\{3\}$. The rational unit $(2+j+2k)/3$ carries the former to the latter. [Frozen four-rational-squares representation](lean:D5/S3/Quantum/Entanglement/Marginals/RationalQubitMixedEndpoint.four_rational_squares)

Matching two nonparallel input-output pairs $(n_1,v_1),(n_2,v_2)$ imposes one more square test. Require equality of their Gram matrices and solve $a n_r=v_r a$ for $r=1,2$ over the rationals. The Gram condition gives a proper real rotation, hence a nonzero real solution. Only real scalars commute with both nonparallel imaginary quaternions, so the solution space is one-dimensional. Rational row reduction gives a nonzero rational generator $a$. A common rational unit lift exists precisely when $N(a)$ is a rational square, giving the two solutions $\pm a/\sqrt{N(a)}$. For instance, $i\mapsto i$ and $j\mapsto(-3j+4k)/5$ are individually attainable and agree on both their Gram matrix and parity shift. Their common generator is $1+2i$ of norm five, excluding a common rational unit rotor.

<a id="hopf-probe-quarter-hopf-two-input-risk"></a>

**With independently prepared spin outputs, how many repetitions can a second perpendicular input save?** `MODEL` Take two known cross-component candidates $p,q$ with equal priors. Each use sends a prescribed positive spin state into the unknown gate. The outputs can be stored for a joint measurement. Write the reduced relative rotor as $r=(a+bi+cj+fk)/m$. For input $+i$ the two pure outputs have squared overlap $F_i=1-(c^2+f^2)/m^2$. For input $+j$ it is $F_j=1-(b^2+f^2)/m^2$. For $N$ independent identical probe units of squared overlap $F$, the optimal equal-prior error is $(1-\sqrt{1-F^N})/2$.

`ARGUED` With only $+i$ inputs the hardest height-capped pair requires $\Theta(B^4)$ output copies at any fixed target error $0<\varepsilon<1/2$. The [two-station single-axis construction](#hopf-probe-quarter-hopf-two-station-resolution) realizes $1-F_i$ of order $B^{-4}$, and every cross-component pair satisfies $c^2+f^2\ge2$ and $m\le B^2$. Now use one independently prepared $+i$ and one $+j$ in each round. The pair has squared overlap $F_iF_j$. Since $|a|\le m-1$,
$$
1-F_iF_j\ \ge\ \tfrac12[(1-F_i)+(1-F_j)]
\ \ge\ \frac{b^2+c^2+f^2}{2m^2}
\ \ge\ \frac{2m-1}{2m^2}.
$$
Thus $O(B^2)$ rounds suffice. Conversely take an [extremizing full-rotor pair](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-quarter-class-two-station-distance) with $a=m-1$ and $m$ of order $B^2$. It satisfies $1-F_iF_j\le(1-F_i)+(1-F_j)\le2(2m-1)/m^2$. The number of two-input rounds is therefore $\Theta(B^2)$, with two gate uses per round. Both scalings use the specified fixed input preparations.

<a id="hopf-probe-quarter-hopf-spectrum-band"></a>

**How much zero-clock bandwidth resolves a small Hopf-axis discrepancy encoded as a delay?** `MODEL` Compare two known preparations against a zero-false-positive baseline. For the [two-station one-axis construction](#hopf-probe-quarter-hopf-two-station-resolution), let $u$ be the loss at the positive-spin reference port. Direct axis measurement gives dark probability $u$. In a second experiment the source independently calibrates this loss as a delay $u$ and sends the [central paired-zero clock](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-quarter-zero-clock-frequent-observation) through a balanced interferometer. The dark probability against zero delay is $p(u)=[1-F(u)]/2$. Redraw the ordinate independently on each trial and assume ideal extinction at zero delay. The optimal equal-prior error in $N$ trials is $(1-p)^N/2$.

`ARGUED` For the full spectrum $p(u)\sim u\log(1/u)/(4Z)$, where $Z=\sum_{\gamma>0}2/(1+\gamma^2)$ counts multiplicities. At a fixed nonempty cutoff, normalized within the catalogue, $p_H(u)\sim u^2\mathbb E_H\gamma^2/4$. With both endpoints movable, realizable losses $u$ have order $B^{-4}$. On this family the trials required at fixed error have orders $\Theta(B^4/\log B)$ for the complete spectral instrument, $\Theta(B^8)$ for a fixed catalogue, and $\Theta(B^4)$ for direct axis measurement.

Now increase the height cutoff as $u\downarrow0$. If $Hu\to0$, the cosine expansion holds uniformly over the catalogue. The moment $\mathbb E_H\gamma^2\sim H\log H/(\pi Z)$ gives $p_H(u)/u\sim uH\log H/(4\pi Z)$. Thus if $uH\log H\to v$, the ratio tends to $v/(4\pi Z)$ in this regime. If instead $Hu$ tends to a positive number or infinity, choose $0<\alpha<\min(1,\liminf Hu)$ and keep only $\alpha/(2u)<\gamma<\alpha/u$. The number of these zeros has order $\log(1/u)/u$, each weight has order $u^2$, and $1-\cos(u\gamma)$ is bounded below by a positive constant. Hence $p_H(u)/u$ tends to infinity. The clock experiment uses a delay supplied by the source, whereas the direct axis instrument receives the spin output.
