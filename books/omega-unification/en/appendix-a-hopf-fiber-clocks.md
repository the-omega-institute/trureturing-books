# Timing the Hopf fiber with native gates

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

## How much can a single gate stretch a path? {#ou-fiber-clock-distortion}

`ARGUED` Even when fiber length varies over the base, one native gate can test whether the three-dimensional timing metric is round. Fix the preceding base scale $a$ and the standard Hopf horizontal distribution. Replace the vertical scale $b$ by $f(H(q))>0$ for a smooth function on the base, where $H(q)=qi\bar q$. For a native gate $F(q)=Lq\bar R$, its differential acts in body coordinates by $u\mapsto Ru\bar R$. On each of the $64$ native gates, $Ri\bar R$ is one of $\pm j,\pm k$. The rotation thus takes the source vertical axis to a target horizontal axis and one source horizontal axis to the target vertical axis.

At $q$ the three metric singular values of the differential, in no prescribed order, are $a/f(H(q)),\, f(H(F(q)))/a,\,1$. The remaining matched axes are horizontal at both ends. Let $C_F$ be the least constant for which every piecewise smooth curve $\sigma$ satisfies $C_F^{-1}\ell(\sigma)\le\ell(F\sigma)\le C_F\ell(\sigma)$. Since $F$ is bijective and $H$ is onto, integrating the three stretch bounds and testing shrinking arcs in extremal directions gives

$$
C_F=\max\!\left\{\frac{\max f}{a},\,\frac{a}{\min f}\right\}.
$$

Thus any one native gate that preserves timing to within a factor $C$ on all inputs and arbitrarily short arcs gives $a/C\le f\le Ca$ everywhere on the base. Conversely, this bound gives the same length bound for every native gate. Exact length preservation for one gate on all curves already forces $f\equiv a$. A closed loop tested at a single base point can measure the fiber scale there. The global criterion requires varying the input and probe direction.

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

## What do three circuits with separate leg timings recover? {#ou-fiber-clock-local-metric}

`CERT` Prepare the same spinor $w+ri$ and repeat one native gate three times, recording the duration of each leg. For addresses $1,14,33$ the imaginary axes run through

$$
(i,k,j,i),\qquad(i,-j,-k,i),\qquad(i,-j,k,i).
$$

Direct multiplication of the two rotors verifies these signs. As $r\downarrow0$, the short round segment from axis $e$ to $e'$ has round angle $\alpha=\arccos(1-r^2)$ and its unit tangent tends to $(e'-e)/\sqrt2$. Together the three settings probe the six unoriented lines obtained by taking the sum and difference of each pair of coordinate axes.

`ARGUED` Allow the timing metric at the identity spinor to be any positive definite symmetric matrix $G$. Assume the metric is continuous, paths follow the prescribed short round arcs, and their common metric speed $v$ is calibrated. For distinct unit axes $e_b,e_c$ let $L_{bc}^\pm$ be the limits of $(vT/\alpha)^2$ along $(e_b\pm e_c)/\sqrt2$. Then

$$
S_{bc}=L_{bc}^++L_{bc}^-=G_{bb}+G_{cc},\qquad
G_{bc}=(L_{bc}^+-L_{bc}^-)/2 .
$$

For example, $G_{ii}=(S_{ij}+S_{ik}-S_{jk})/2$, and cycling indices gives the other diagonal entries. The cross terms test whether the proposed horizontal plane is orthogonal to the fiber. With speed known only to be common, the readings determine $G/v^2$. Within the class of settings that repeat one conjugating gate fixing the identity from this same preparation, any two settings cover at most five lines. Each line supplies a linear observation, and at most five equations leave room for a small perturbation of a positive definite matrix. Three settings are minimal in this experiment class for identifying general $G$. Retaining only the total circuit durations also loses information. For example, any diagonal matrix and the matrix obtained by interchanging two of its unequal diagonal entries have the same normalized total-time limits on these circuits.

`ARGUED` Use the reconstructed local metric to test equal time for one direct arc and two orthogonal legs. Start at $w+ri$ and apply addresses $65,910$ in order. The intermediate point is $w+rj$ and the endpoint is $w-ri$. Take the short round arcs between successive vertices and compare with the direct short arc between the two endpoints at the same speed. The direct arc is a separately prescribed experimental path. On shrinking to the identity spinor, the two oriented displacements divided by $r$ tend to $j-i,-i-j$. They are orthogonal in the round frame. Let $K$ be the ratio of the largest to smallest eigenvalue of $G$ on their plane. If $G$ is continuous and positive definite and both routes use a common metric speed, then

$$
\lim_{r\downarrow0}\frac{T_{\rm via}}{T_{\rm direct}}
=\frac{\|i-j\|_G+\|i+j\|_G}{2\|i\|_G}
\ \ge\ \sqrt{1+1/K}.
$$

Decompose $j=t i+h$ with $h$ orthogonal to $i$ in $G$. Apply convexity of $x\mapsto\sqrt{x^2+\|h\|_G^2/\|i\|_G^2}$ at $1\pm t$. Also $\|h\|_G^2\ge\lambda_{\min}$ since the round length of $j-ti$ is at least one. The bound is attained when $i$ and $j$ are eigenvectors of the largest and smallest eigenvalues, respectively.

If the two legs are also orthogonal in the timing metric, their length ratio lies between $1/\sqrt K$ and $\sqrt K$. The Pythagorean identity improves the sharp lower bound to $(1+\sqrt K)/\sqrt{1+K}$, attained with the two legs along the principal axes. For this microarc a bounded condition number in a positive definite local metric thus leaves a relative time gap as the paths shrink. Changing the clock law changes the conclusion. For example, the maximum norm on the tangent plane assigns one unit to each leg and two to the direct displacement $-2i$, giving exact equality of tangent times. Determining the law for realized paths requires an observation.

## Calibrating the fixed-lag comparison with two native rays {#ou-fiber-clock-affine-references}

The fixed-lag receiver estimates a positive fold's height from its calibrated click probability. When the comparator has a shared unknown offset and gain, two reference rays can be prepared from the same spinor. [The fixed-lag observation model](ch03-s04-s09-zero-readouts-and-prime-smoothing.md)

Set $u=(1+i+j+k)/2$, $r=(1+i-j-k)/2$, and $v=(1-i+j-k)/2$, and use $[q_Du]$ as the comparison ray. Starting at the direct reference $q_D$, apply $7,330$ in that order to obtain $q_Du$, or $7,210$ to obtain $-q_Dr$. Under the address rule of §38.18, both words have successive left factors $\bar u$ and $u$. The right factors give $\bar r\bar v=u$ and $\bar r^2=-r$, respectively. Since $\langle u,r\rangle=0$, the outputs have squared fidelities $1$ and $0$ against the same ray. [Native gate addresses](https://github.com/the-omega-institute/trureturing-books/blob/feef524bbca69206c1bdea00e1eb50fc9ca76eef/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-4)

`MODEL` Let the actual click probability at nominal fidelity $t$ be $a+bt$ with $b>0$, sharing $a,b$ across all three groups. Given the click bit, the full records have two common fixed conditional laws. The retained score lies in $[-1,1]$ and its conditional means differ by $D>0$, so the mean at nominal fidelity $t$ is $A+Bt$ with $B=Db$. The population ratio $(\mu_f-\mu_0)/(\mu_1-\mu_0)$ gives the positive fold's nominal probability $p(h)$. With just one endpoint reference, different heights can give the same pair of full-record laws. For the zero-fidelity reference, fix $a=1/4$ and change $b_1=1/4$ to $b_2=b_1p(h_1)/p(h_2)$. For the unit-fidelity reference, keep $a+b=3/4$ and take $b_2=b_1(1-p(h_1))/(1-p(h_2))$. Both constructions have feasible click probabilities throughout the chosen band.

`ARGUED` Take counts $n_f,n_0,n_1>0$ with independent records within and across all three groups. Then estimate $p(h)$ by the ratio of sample mean differences, clip to the band of admitted probabilities, and invert. Return any admitted height if the sample denominator is nonpositive. Write

$$
V_{01}=\frac1{n_0}+\frac1{n_1},\qquad
V(t)=\frac1{n_f}+\frac{(1-t)^2}{n_0}+\frac{t^2}{n_1}.
$$

For $h\in[U/2,U]$ with $U\ge2$, put $\rho=(60/289)\delta/U^3$. The probability of a height error greater than $\delta$ is at most $2\exp(-B^2/[8V_{01}])+2\exp(-B^2\rho^2/[8V(p(h))])$. The first term bounds the probability that the sample denominator misses $B$ by more than $B/2$. The sample numerator minus the true probability times the sample denominator equals $E_f-(1-p)E_0-pE_1$, where the $E_j$ are the three mean errors. The second term bounds the probability that this quantity exceeds $B\rho/2$ in magnitude. Both terms follow from weighted Hoeffding bounds on independent bounded scores. Outside the two events, the probability error is at most $\rho$, giving height error at most $\delta$.

For $0<\delta\le U/8$, take the heights $U$ and $U-3\delta$. Their $\delta$-success intervals are disjoint. Put $p'=p(U-3\delta)$ and $g=p'-p(U)$. In the first preparation, assign the references click probabilities $1/4,3/4$, giving $b=1/2$. In the second, move those probabilities by $d_0,d_1$. The folded click probability changes by $bg+(1-p')d_0+p'd_1$. By weighted Cauchy–Schwarz, the sum of squared probability changes weighted by their record counts has minimum $(bg)^2/V(p')$. Equality is attained at $d_0=-(1-p')bg/[n_0V(p')]$ and $d_1=-p'bg/[n_1V(p')]$ with the corresponding folded change. Because $g\le1/8$ and $p'\in[1/4,1/2]$, these choices satisfy $-g\le d_0\le0$ and $-2g\le d_1\le0$. All probabilities stay in $[1/8,7/8]$, and the second gain is at least $1/4$.

The common-mixture chi-square bound gives relative entropy per record at most $64/7$ times the squared click-probability difference. Adding over independent records and using the two-point testing bound gives worst failure probability at least $\exp(-64(bg)^2/[7V(p')])/4$. Suppose the model admits both lower-bound preparations, the group counts are equal, and the cutoff and conditional laws are fixed, with positive lower bounds on the score contrast $D$ and the admitted gain $b$. Then for any fixed target failure probability $0<\alpha<1/4$, the bounds give sample size of order $U^6/\delta^2$. Application at actual zero heights also uses the classical RH critical-line calibration and the fixed prime-smoothed receiver.

### Height intervals with imperfect reference rays {#ou-fiber-reference-errors}

Keep the shared affine comparator and allow the actual reference fidelities to vary independently in $r_0\in[0,e_0]$ and $r_1\in[1-e_1,1]$, with $0\le e_i\le1/8$. Take $U\ge2$ and put $J=[p(U),p(U/2)]$ for the height band $[U/2,U]$. The reference scores bracket the fold score, so the population ratio $t=(\mu_f-\mu_0)/(\mu_1-\mu_0)$ lies in $(0,1)$. Since $p=(1-t)r_0+tr_1$, the nominal probabilities compatible with $t$ form exactly the interval

$$
I_t=J\cap[t(1-e_1),\,t+(1-t)e_0].
$$

The interval has a witness using the full record. Fix the actual reference click probabilities at $1/4,3/4$ and the actual fold click probability at $1/4+t/2$. Each $p\in I_t$ admits reference fidelities giving that ratio. Choose $b=1/[2(r_1-r_0)]$ and $a=1/4-br_0$. Since $a\ge1/6$ and $a+b\le5/6$, the resulting probabilities are valid throughout the fidelity interval. With the same click probabilities and conditional record laws in all three groups, these heights give identical full-record laws. An independent constraint on $a,b$ further restricts the feasible interval.

Let $l_t,u_t$ be the endpoints of a nonempty $I_t$. The midpoint of the height interval $[p^{-1}(u_t),p^{-1}(l_t)]$ guarantees worst absolute error of half its width for the given $t$. This is also attainable as a lower bound in the worst case with full records, since the common-law construction realizes both extremes. Write $E=e_0+e_1$ and $c=60/289$. The minimax population error $R$ is the supremum of these radii over nonempty $I_t$ on the continuous band. It obeys

$$
\min(U^3E/16,cU/16)\ \le\ R\ \le\ \min(U/4,U^3E/(2c)).
$$

The upper bound uses $|I_t|\le E$ and the height-band width $U/2$. For the lower bound take $t$ at the midpoint of $J$ and write $w=|J|$. Then $|I_t|=\min(te_1,w/2)+\min((1-t)e_0,w/2)\ge\min(E/4,w/2)$. Combine $w\ge c/(2U^2)$ with the earlier secant bounds for the same probability gap.

For unit spinors measure preparation error by the projective chord distance $d([x],[y])=\min(\|x-y\|,\|x+y\|)$. Chord budgets $s_i\le\sqrt2$ at the ideal endpoint rays allow sharp fidelity deviations $e_i=1-(1-s_i^2/2)^2$. At the coincident endpoint, the chord gives a lower bound on the squared inner product. At the orthogonal endpoint, the Pythagorean decomposition gives an upper bound. Rotating in the real plane spanned by the two ideal references attains both bounds. When $e_i\le1/8$, the height error floor is of order $\min(U,U^3(s_0^2+s_1^2))$. Common left multiplication by a unit spinor preserves both chord distance and squared fidelity, so the interval applies in a jointly rotated observation frame. Its application at actual zero heights uses the classical RH calibration above. For a specified discrete zero catalogue, intersect the height interval with the catalogue.

## How many exposures are needed after a right-phase reset? {#ou-fiber-clock-exposure-resets}

`ARGUED` At a fixed scale $s=\lambda/2$, the four single-gate settings read the four entries of $uW(h)^{\mathsf T}$ after sign correction. Here $W(h)=((h^2-s^2)/(h^2+s^2),2hs/(h^2+s^2))$ and $u$ is a unit phase vector. Label the settings in the two rows $A,B$ and $C,D$. The phase is constant within each segment and can be chosen independently across at most $r$ preparation resets. For actual zeros, assume classical RH. [Critical-line coordinates and native exposures](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-right-frame-rh-clock)

Suppose the candidates include a distinct reciprocal pair $xy=s^2$. Their first coordinates have opposite signs and their second coordinates agree. Call the positive column magnitudes $k,j$. If a segment reads both columns of a row and the two candidates give identical reports, their phase components in that row must both vanish. With at most three distinct settings, both phase vectors can lie on the axis of the row with a missing setting. That row is read in at most one column and the phase signs can match its reading. With logged resets, some segment must therefore read all four settings. The cyclic sequence $A,C,B,D$ achieves this in $3r+4$ exposures. Every shorter sequence can be split into segments of at most three exposures.

With hidden resets, the two candidates may use different boundaries. Split the sequence at common resets and subdivide each resulting interval at the remaining resets. Equal reports tie the magnitudes in one row, unit length ties the other, and across every internal break one candidate retains its phase. The magnitudes therefore agree and are constant within each interval. If each row is read in both columns within some subdivision, both magnitudes would vanish. The cyclic sequence of length $4r+4$ always has such an interval. Every shorter sequence has a row with at most $2r$ column changes. The two candidates can cut all those changes with at most $r$ resets each and give identical reports. For nonreciprocal heights, any shared segment containing three distinct settings suffices. [Proof of the minimum fixed exposure counts](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7291512464)

For a known reciprocal pair, adaptive settings require exactly $2r+3$ exposures in the worst case, with either reset condition. Normalize the reports by their column magnitudes. After a nonzero reading, stay on the same row and change columns. After a zero reading, change rows. A common report sequence then requires at least one candidate reset after each column change from a nonzero reading. Between any two reset-free row changes, both candidates must reset at the same gap. With one fewer exposure, the candidates can use segments of at most two readings, setting each first reading to zero to allow a shared report. With a per-entry closed error budget satisfying $\epsilon/\min(k,j)<1/\sqrt{(4r+7)^2+9}$, a threshold in the same strategy still guarantees identification in $2r+3$ exposures. [Adaptive lower bound and closed error bounds](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7291692674)

With logged resets, the minimum clean box distance of the shortest fixed cyclic sequence is $\sqrt2\,kj$. For hidden resets, put $m=\min(k,j)$ and $M=\max(k,j)$. For $r\ge1$, the minimum clean box distance of the shortest fixed cyclic sequence satisfies

$$
\frac{m}{\sqrt{(2r+1)^2+2}+2r+1}
\le D_r\le
\min\left\{\sqrt2\,kj,\ 2M\sin\frac{\pi}{4(2r-1)}\right\}.
$$

The lower bound controls the change in squared phase magnitudes within an interval. The upper bound comes from alternating resets between the two candidates and rotating the phase magnitudes from one axis to the other over $2r-1$ segments. A closed per-entry error budget below $D_r/2$ guarantees identification. [Two-sided bounds on the box distance](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7291587205)

On a continuous height band $[H,KH]$, the choice $s\ge KH$ makes $W_j=2hs/(h^2+s^2)$ strictly increasing with height. Alternate the two rows of the second column. Logged resets leave an uninterrupted gap within $r+2$ exposures. Hidden resets leave a gap uninterrupted for both candidates within $2r+2$ exposures. Both counts are minimal. The two readings across the shared gap have minimum box distance equal to the difference in their radii $W_j$ divided by $\sqrt2$. After optimizing the scale, a closed error bound $\epsilon$ per reading gives the smallest worst-case height error

$$
\min\left\{\frac{2\sqrt2\,HK\epsilon}{1+2\sqrt2\,\epsilon},\ \frac{H(K-1)}2\right\}.
$$

[Exterior scale, minimum counts, and worst-case error](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7291640183)

## Which fiber timings survive a change of horizontal connection? {#ou-fiber-clock-connection-alias}

`CERT` Start at $x=(-109,25,63,-13)/\sqrt{16644}$, apply gates $30030,14$ to obtain $y,z$, and use gate $910$ to reach $z$ directly from $x$. The short round great-circle arcs form an exact right triangle. Also prepare the three conjugate vertices for a mirror experiment. [Integer calculation of the right angle](appendix-a-rational-orthogonal-gates.md). At $H(x)$ the unnormalized horizontal body coordinates of the first and direct tangents are $(5548,-9728)$ and $(5256,-8436)$, with determinant $4327440$. The other four projected arcs miss $H(x)$ because each real plane spanned by its endpoints intersects $\operatorname{span}_{\mathbb R}(x,xi)$ only at zero. Local base coordinates $(s,t)$ can thus put the two projected arcs on the coordinate axes, parametrized by their original round arc lengths.

`ARGUED` Fix the base metric $g_B$ and standard connection $\alpha_0=\langle dq,qi\rangle$, with initial fiber radius one. Allow total-space metrics $H^*g_B+\ell^2(\alpha_0+H^*d\chi)^2$. Take a smooth cutoff $\eta$ equal to one on $[-1/4,1/4]$ and zero outside $[-1/2,1/2]$. Choose $R>0$ small enough that the coordinate square misses the other four edges. Put $f(s)=s^2\eta(s/R)/R$, $\ell^{-1}=1+c f'(s)\eta(t/R)$, and $\chi=c p f(s)\eta(t/R)$. Here $c>0$ is small enough to keep $\ell>0$ and $p$ is the constant reading of $\alpha_0$ on the first leg's round unit tangent. Extend by the original metric outside the square. Along the first leg the lifted tangent gives exactly $p$ under $\ell(\alpha_0+d\chi)$. On the direct leg both perturbations have zero tangential contribution. All six prescribed arcs therefore retain their pointwise speeds. The connections differ by an exact form and give the same Hopf phase on every closed loop. Also $\chi$ vanishes at all prepared endpoints.

At the initial base point the original $d\ell=0$ changes to $d\ell=-2c\,ds/R$. There is an independent reading for this difference. At $(R/8,0)$ a complete fiber orbit has circumference relative to the initial fiber circumference $1/(1+c/4)$ in place of one. Thus these finitely many right and mirrored routes allow different fiber-length gradients even with full speed traces and closed-loop phases. Measuring a fiber circumference at another base point distinguishes the models.

## How much uncertainty does one Hopf direction leave in a signed comparison? {#ou-fiber-clock-signed-score-interval}

`ARGUED` Fix the reference imaginary axis $i$. Keep only $H_i(p),H_i(q)$ for two unit spinor preparations $p,q$, and let $\beta\in[0,\pi]$ be the angle between the two base directions. The signed AXIOM-Ω score is $K=(1+\langle p,q\rangle)/2$. Write the relative spinor as $\bar p q=w+xi+yj+zk$. The dot product on the base is $\cos\beta=2(w^2+x^2)-1$. Moving $q$ on its fiber by right multiplication by $e^{ti}$ preserves the two recorded directions and changes the signed overlap to $w\cos t-x\sin t$. Thus for the given pair of directions the attainable scores form exactly the interval

$$
\frac{1-\cos(\beta/2)}{2}\le K\le\frac{1+\cos(\beta/2)}{2}.
$$

For a single estimate under absolute error, the interval midpoint $1/2$ attains the smallest worst-case error $\cos(\beta/2)/2$. Opposite base directions determine the score $1/2$. Identical directions allow every score from zero to one. If a separate calibration establishes $\langle p,q\rangle\ge m\ge0$, put $M=\cos(\beta/2)\ge m$. The endpoints then become $(1+m)/2,(1+M)/2$ and the smallest worst-case error falls to $(M-m)/4$. For nearby preparations this identifies the additional information needed to obtain a correspondingly small error from one direction: proximity of the signed lifts must also be established.

### Can dot products from several axes recover the sign? {#ou-fiber-scalar-triad}

`ARGUED` Let two preparations rotate identical sets of reference needles. Each needle reports only the dot product $d_n=H_n(p)\cdot H_n(q)$ of its two final directions. Write the relative spinor as $\bar p q=w+v$ with imaginary part $v$. Quaternion conjugation gives $d_n=2w^2-1+2(v\cdot n)^2$. For two orthogonal needles $i,j$, put $A=(1+d_i)/2,\ B=(1+d_j)/2$. The attainable values of $t=w^2$ fill precisely

$$
\max(0,A+B-1)\le t\le \min(A,B).
$$

The three squared components of $v$ are $A-t,B-t,1-A-B+t$. For every $t$ in the interval, taking square roots produces a unit spinor. Adding the $k$ needle gives $w^2=(1+d_i+d_j+d_k)/4$.

Give the unit needles positive weights $a_n>0$ summing to $1$, and put $D=\sum_n a_n d_n$ and $M=\sum_n a_n nn^\mathsf T$. The formula above gives the bias of $(1+3D)/4$ relative to $w^2$ as $(3/2)v^\mathsf T(M-I/3)v$. The estimate is exact for every spinor precisely when $M=I/3$. At fixed $|w|$ the largest absolute bias is $(3/2)(1-w^2)\|M-I/3\|_{\rm op}$, attained on an eigenvector whose eigenvalue has largest absolute value for the centered matrix.

Now fix the reference preparation $p=1$, observe every needle's dot product continuously, and calibrate the positive sign of $w$ at the start. On $-1<t<1$ put $b(t)=e^{-1/t^2}$, with $b(0)=0$. Use $q=w+\sqrt{1-w^2}\,i$ for both paths. The first has $w=b(t)$ throughout. The second takes $b(t)$ for $t\le0$ and $-b(t)$ for $t>0$. Both paths are smooth and give identical dot products on every needle at every time, yet their signed scores $(1+w)/2$ differ for $t>0$. If $w$ is additionally real analytic on a connected time interval and its sign is calibrated at a nonzero reading, the identity theorem gives a unique continuation of the sign along the path. Applying that restriction to an instrument requires independent evidence.

## How accurately do four readings recover height? {#ou-four-exposure-box-height}

`ARGUED` Use the critical-line coordinates $W(h)=((h^2-p)/(h^2+p),2h\sqrt p/(h^2+p))$ with $p=(\lambda/2)^2>0$. The four single-gate readings at addresses $1,30,1001,30030$ share one unknown right phase. After correcting the known signs, the record is $uW(h)^{\mathsf T}$ with a unit phase vector $u$. Each reported entry has absolute error at most $\epsilon$. The comparison uses the critical line under classical RH when the preparations are actual zeros. [Critical-line height readouts](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-right-frame-rh-clock)

For candidate heights $x,y$, write $D=W(y)-W(x)$, $S=W(y)+W(x)$, $A=\|D\|_2$ and $B=\|S\|_2$. The candidate phase vectors $u$ at $y$ and $v$ at $x$ can differ. Write $u=ce+sf$, $v=ce-sf$ with $e,f$ orthonormal and $c,s\ge0$ satisfying $c^2+s^2=1$. The difference of the records can be written $ceD^{\mathsf T}+sfS^{\mathsf T}$. Each column contributes at least its Euclidean norm divided by $\sqrt2$ to the maximum entrywise difference. The maximum squared column norm is the maximum of the two affine functions $tD_i^2+(1-t)S_i^2$, where $t=c^2$. Its minimum is at an endpoint or at the balance point $t=B^2/4$. In fact $D$ and $S$ are orthogonal and $A^2+B^2=4$, so the balanced columns are orthogonal with length $AB/2$. At an endpoint the nonzero columns share a direction. In both cases a rotation of $e,f$ places the column directions along diagonals and attains the entrywise bound. If $A$ or $B$ vanishes, equal or opposite phases already give identical records. The resulting minimum box distance is

$$
\frac{1}{\sqrt2}\min\{\|D\|_\infty,\ \|S\|_\infty,\ AB/2\}.
$$

For reciprocal heights $xy=p$, take $W(x)=(-k,j)$ and $W(y)=(k,j)$ with $k,j>0$. The distance is $\sqrt2\,kj$. Closed error boxes intersect when the distance is at most $2\epsilon$, and the midpoint of a nearest record pair attains equality. [General box distance](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7289645403) · [Reciprocal-height derivation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7288512255)

On the band $[H,2H]$ fix a target separation $Hd$ with $0<d\le1$, and put $t=d/(4-d)$. Any pair has chord length $A\le2(y-x)/(y+x)\le2/3$. The first bound follows from $(p+x^2)(p+y^2)-p(x+y)^2=(p-xy)^2$, with equality for distinct heights exactly at $p=xy$. The general distance is bounded above by $A\sqrt{1-A^2/4}/\sqrt2$, which is strictly increasing for $A\le2/3$. The top pair $H(2-d),2H$ therefore bounds the guarantee by $\sqrt2\,t\sqrt{1-t^2}$, with equality possible only at $p=H^2(4-2d)$.

At that scale, the critical-line $k$-coordinate secant bound gives $\|D\|_\infty\ge2t$ for every qualifying pair. It also gives $A\ge2t$. The sum has $\|S\|_\infty\ge B/\sqrt2\ge4/3$ by $A\le2/3$. All three terms of the distance formula reach the needed lower bound, and the top pair attains it. For a gap larger than $Hd$, the $k$-secant bound is strict by monotonicity. Thus the box distance is strictly larger as well. [Secant bound](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7285122865)

For $0<\epsilon\le2/9$, let $t_\epsilon=\sqrt{(1-\sqrt{1-8\epsilon^2})/2}$ and $d_\epsilon=4t_\epsilon/(1+t_\epsilon)$. The top pair at separation $Hd_\epsilon$ can share a report at any scale because its best distance equals $2\epsilon$. Choosing the optimal scale for $d_\epsilon$ excludes any larger separation within the compact set of heights compatible with each report. Its extreme midpoint attains worst-case error $Hd_\epsilon/2$. At zero noise the height is identified exactly. When $\epsilon\ge2/9$, the two band endpoints can share a report at every scale, and returning the band center attains error $H/2$. [Continuous-height derivation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7289894566)

### How should the scale change for a wider height band? {#ou-four-exposure-wide-band}

On $[H,KH]$ with $K>1$, require that every pair separated by at least $Hd$ be distinguishable, where $0<d\le K-1$. Divide the heights by $H$, and use $p=(\lambda/(2H))^2$ for the normalized squared scale. Put $p_0=K(K-d)$. On the unit circle traced by $W$, the half-angle differences for the top pair $(K-d,K)$ and the band endpoints $(1,K)$ are

$$
a(p)=\arctan\frac{d\sqrt p}{p+p_0},\qquad b(p)=\arctan\frac{(K-1)\sqrt p}{p+K}.
$$

If $a(p_0)+b(p_0)\le\pi/2$, the unique optimal scale is $p_{\rm opt}=p_0$. If the sum exceeds $\pi/2$, take the larger root $p_{\rm opt}>p_0$ of $(p+p_0)(p+K)=d(K-1)p$. In the latter case with $d=K-1$, the scale $p_0^2/p_{\rm opt}$ is also optimal. The maximum of the minimum box distance is $g(d)=\sin(2a(p_{\rm opt}))/\sqrt2$. The preparation scale is $\lambda=2H\sqrt{p_{\rm opt}}$. [Derivation for arbitrary height bands](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7290391275)

The absolute angular derivative decreases with height, so the half-angle difference $\beta$ of every qualifying pair lies in $[a,b]$. The balanced terms for the top pair and the band endpoints give the upper bound $\min\{\sin(2a),\sin(2b)\}/\sqrt2$. The bound comes from the top pair when $a+b\le\pi/2$ and from the band endpoints when the sum exceeds $\pi/2$. The angle $a$ peaks at $p_0$, and $b$ peaks at $K\le p_0$. Both decrease for $p>p_0$, and both are less than $\pi/4$ at $p=K^2$. If $a(p_0)+b(p_0)>\pi/2$, the upper bound first strictly increases and then strictly decreases, peaking where $a+b=\pi/2$. Otherwise, it strictly decreases from $p_0$ onward. For $p<p_0$, reflection to $q=p_0^2/p$ preserves $a$ and weakly decreases $b$. In fact, with $s=\sqrt p$, the denominator of $\tan b$ changes from $s+K/s$ to $p_0/s+Ks/p_0$, a difference of $(p_0-K)(1/s-s/p_0)$. For fixed $a$, the upper bound is nonincreasing in $b\ge a$. The difference between the denominators is positive for $d<K-1$. When reflection lands on the larger root, the original scale has $a+b>\pi/2$, which gives a strictly smaller upper bound. For $d=K-1$, reflection exchanges the two endpoint vectors $W$ and negates their first coordinates, so the box distances at the two scales agree.

To attain the bound, take the specified $p=p_{\rm opt}\ge p_0$. Every qualifying pair $x<y$ satisfies $xy\le p$. Its mean endpoint angle $\mu$ lies in $[\pi/2,\pi-\beta]$. Thus $\|S\|_\infty\ge\sqrt2\cos\beta\ge1$ for $\beta\le\pi/4$, while $\|S\|_\infty\ge 2\cos\beta\sin\mu\ge\sin(2\beta)$ for $\beta>\pi/4$. Both estimates and the balanced term give at least $\sin(2a)$, since $\beta\in[a,b]$ and the chosen scale satisfies $a+b\le\pi/2$.

For the difference vector, set $s=\sqrt p$, $X=x/s$, $Y=y/s$, $z=Y-X$, and $\ell=d/s$. At fixed $z\ge\ell$, extend the range of $X$ to $[0,K/s-z]$, throughout which $XY\le1$. The two coordinates of the difference are

$$
D_k=\frac{2z(X+Y)}{(1+X^2)(1+Y^2)},\qquad
D_j=\frac{2z(1-XY)}{(1+X^2)(1+Y^2)}.
$$

The coordinate $D_j$ decreases with $X$. Write $D_k=f(X+z)-f(X)$ with $f(u)=(u^2-1)/(u^2+1)$. The derivative $f'$ increases to $1/\sqrt3$ and decreases thereafter. For intervals straddling that point, the derivative $f'(X+z)-f'(X)$ decreases with $X$. Hence the smallest value of $\max(D_k,D_j)$ can occur at an endpoint or where the two coordinates coincide. The right endpoint's $D_k$ strictly increases with $z$, so it is at least the top pair's first-coordinate difference.

At $p=p_0$, the required lower bound is $\sin(2a)=4\ell/(4+\ell^2)$, with $\ell\le2$. The right endpoint's coordinate difference is at least the top pair's chord length $2\sin a$. At the left endpoint, $\max(D_k,D_j)\ge4z/(4+z^2)$ for $z\le1$, and $\max(D_k,D_j)\ge1$ for $z\ge1$. When the coordinates coincide, $X+Y=1-XY$ implies $XY\le3-2\sqrt2$ by $(X+Y)^2\ge4XY$. Consequently,

$$
\max(D_k,D_j)=\frac{\sqrt2\,z}{\sqrt{(1+XY)^2+z^2}}
\ge\frac{\sqrt2\,\ell}{\sqrt{(4-2\sqrt2)^2+\ell^2}}
>\frac{4\ell}{4+\ell^2}.
$$

Squaring the final strict inequality reduces it to $\ell^4+128\sqrt2-176>0$.

At $p=p_{\rm opt}>p_0$, the identity $\tan a=1/\tan b>s/K$ gives $dK>p+p_0$, or $2d>K+p/K\ge2s$. Thus $z\ge\ell>1$, and the coordinate formulas give $D_k\ge D_j$. At the left endpoint $D_k=2z^2/(1+z^2)>1$. At the right endpoint $D_k$ is at least the top pair's first-coordinate difference. Since $K-d<s<K$, the top pair's endpoint angles straddle $\pi/2$. Their mean is at most $\pi/2+a$, so that coordinate difference is at least $2\sin a\cos a$. All three terms in the box-distance formula therefore attain the required lower bound.

At $p_0$, the product $\tan a\tan b=d(K-1)/(2K(K-d+1))$ strictly increases with $d$. At $d=K-1$, it equals $(K-1)^2/(4K)$. The larger-root branch therefore occurs only for $K>K_*=(1+\sqrt2)^2$, with transition at $d_c=2K(K+1)/(3K-1)$. [Sharp bandwidth](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7290280712)

### When is the optimal error attained under closed error bounds? {#ou-four-exposure-wide-band-minimax}

Set $g(0)=0$. The function $g(d)$ is continuous and strictly increasing. On the $p_0$ branch, $a=\arctan(d/(2\sqrt{K(K-d)}))$ increases with $d$. On the larger-root branch, $a$ increases with $d$ at fixed $p$, while $p_0(d)$ decreases with $d$. The larger root solving $a+b=\pi/2$ therefore increases with $d$. At that root, $b$ decreases and $a$ increases. When both branches occur, they meet at $d_c$, and $a\le\pi/4$ on both. Hence for $0<2\epsilon<g(K-1)$ there is a unique $d$ with $g(d)=2\epsilon$.

At each fixed scale the clean report $uW(h)^{\mathsf T}$ is continuous in $h$ on the compact band and in $u$ on the unit circle. The minimum distance among all phase choices and all height pairs with gap at least $Hd$ is therefore attained. For any allowed report, the compatible heights form a compact set, obtained by projecting the closed subset of height and phase pairs whose clean reports lie within its error box.

Every scale thus allows some pair separated by at least $Hd$ to share a report, by using the midpoint of nearest clean reports. The infimum of worst-case errors over scales and estimators is at least $Hd/2$. At the optimal scale for any $d'>d$, pairs that share a report are separated by less than $Hd'$. The midpoint of the smallest and largest heights compatible with a report gives error less than $Hd'/2$ on that report. Taking $d'$ down to $d$ gives the infimum $Hd/2$.

When $a(p_0)+b(p_0)<\pi/2$, the scale $p_0$ attains the infimum. A gap larger than $Hd$ gives $\beta>a$ and $z>\ell$. The balanced term is strictly greater than $\sin(2a)$, and so is the bound for the sum vector. For the difference vector, both ends of the extended interval give strict bounds, and the bound where the coordinates coincide was already strict. Greater gaps therefore cannot share a report.

For $K>K_*$ and $d_c\le d<K-1$, the infimum is unattained. The unique scale attaining $g(d)$ satisfies $a+b=\pi/2$. The band endpoints have box distance exactly $2\epsilon$ and can share the midpoint of two nearest clean reports. At any other scale, the minimum distance is strictly below $2\epsilon$. If a witnessing pair is separated by exactly $Hd$, moving one height slightly toward a band edge increases the gap and preserves ambiguity by continuity. Thus every scale has worst-case error strictly above $Hd/2$. When $\epsilon=0$, the readings identify height exactly. When $2\epsilon\ge g(K-1)$, the band center attains a worst-case error of half the bandwidth. For $K>K_*$, the saturation budget is $1/(2\sqrt2)$. [Inversion under closed error bounds](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7290449412)

For direct inversion, set $\theta=\sqrt{(1-\sqrt{1-8\epsilon^2})/(1+\sqrt{1-8\epsilon^2})}$, which is $\tan a$. On the $p_0$ branch, put $t=\theta/\sqrt{1+\theta^2}$ to get $d=2Kt/(1+t)$. On the larger-root branch, use $\tan b=1/\theta$ to obtain

$$
s=\frac{(K-1)\theta+\sqrt{(K-1)^2\theta^2-4K}}{2},\qquad
d=\frac{\theta(s^2+K^2)}{s+K\theta},
$$

where $s=\sqrt{p_{\rm opt}}$. This scale maximizes the separation guarantee for the specified gap. Under closed error bounds, the estimator can approach the infimum using a scale for a slightly larger target gap $Hd'$.
