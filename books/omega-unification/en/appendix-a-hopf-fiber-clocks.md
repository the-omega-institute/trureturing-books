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

### When the two reference rays rotate together {#ou-fiber-common-reference-rotation}

`ARGUED` Keep the same fixed-lag comparison in the real unit-quaternion model. Let $u,r$ be the ideal unit-fidelity and zero-fidelity reference spinors, so $\langle u,r\rangle=0$. Hold the comparison ray $[u]$ and the fold preparation fixed while both references are left-multiplied by one unit quaternion $\lambda$. Let its projective chord from the identity be at most $s\le\sqrt2$, with $e=1-(1-s^2/2)^2\le1/8$. Put $v=\bar\lambda u$, $y=1-\langle u,v\rangle^2$, and $x=\langle r,v\rangle^2$. The actual reference fidelities are $x,1-y$. The identity $\langle u,v\rangle=\operatorname{Re}\lambda$ and the squared orthogonal projection bound give $0\le x\le y\le e$. Every point of this triangle is attainable. For a unit spinor $w$ orthogonal to $u,r$, choose $v=\sqrt{1-y}\,u+\sqrt{x}\,r+\sqrt{y-x}\,w$ and take $\lambda=u\bar v$.

Keep the shared affine comparator and common conditional record laws. Then $p=t+(1-t)x-ty$ and $0<t\le p/(1-e)\le50/119<1/2$. Evaluating the linear expression at the triangle's vertices gives the exact interval

$$
I_t^{\mathrm{rot}}=J\cap[t(1-e),\,t+(1-2t)e].
$$

With the common motion confined to the plane spanned by $u,r$, we have $x=y$ and the interval is $J\cap[t,\,t+(1-2t)e]$. Each feasible point can use the preceding affine calibration with actual reference click probabilities $1/4,3/4$ and fold probability $1/4+t/2$. Thus all three full-record laws can coincide across compatible heights. The minimax population error is the supremum of the inverse-height interval's half-width. At the midpoint $t$ of $J$, both $t$ and $1-2t$ are at least $1/4$. The compatible probability interval then has width at least $\min(e/2,|J|)$. With $c=60/289$, the same height-to-probability secant bounds give $\min(U^3e/8,cU/8)\le R\le\min(U/4,U^3e/(2c))$ on the continuous height band. If the comparison ray and target also move by the same left multiplication, all corresponding squared fidelities retain their original values.

**Inversion from finitely many records.** Take confidence intervals $[\ell_j,u_j]$ for the three groups $j=0,1,f$. For example, with fixed counts $n_j$ and independent observations within each group, use the bounded score sample means and radii $\sqrt{2\log(6/\alpha)/n_j}$ clipped to $[-1,1]$. The union bound gives simultaneous coverage with probability at least $1-\alpha$. When $u_0<\ell_1$, compatible ratios form the interval $T$ of points in $[0,50/119]$ satisfying

$$
\ell_f\le(1-t)u_0+t u_1,\qquad (1-t)\ell_0+t\ell_1\le u_f.
$$

The interpolated reference means attain every value between the two corresponding endpoint combinations. If $T=[t_-,t_+]$ is nonempty, monotonicity of both endpoints gives the probability confidence interval $J\cap[(1-e)t_-,\,e+(1-2e)t_+]$. Invert it to obtain a height interval. Return the entire height band when the reference intervals touch, reverse order or overlap, or when either intersection is empty. This fallback preserves coverage.

## Which fiber timings survive a change of horizontal connection? {#ou-fiber-clock-connection-alias}

`CERT` Start at $x=(-109,25,63,-13)/\sqrt{16644}$, apply gates $30030,14$ to obtain $y,z$, and use gate $910$ to reach $z$ directly from $x$. The short round great-circle arcs form an exact right triangle. Also prepare the three conjugate vertices for a mirror experiment. [Integer calculation of the right angle](appendix-a-rational-orthogonal-gates.md). At $H(x)$ the unnormalized horizontal body coordinates of the first and direct tangents are $(5548,-9728)$ and $(5256,-8436)$, with determinant $4327440$. The other four projected arcs miss $H(x)$ because each real plane spanned by its endpoints intersects $\operatorname{span}_{\mathbb R}(x,xi)$ only at zero. Local base coordinates $(s,t)$ can thus put the two projected arcs on the coordinate axes, parametrized by their original round arc lengths.

`ARGUED` Fix the base metric $g_B$ and standard connection $\alpha_0=\langle dq,qi\rangle$, with initial fiber radius one. Allow total-space metrics $H^*g_B+\ell^2(\alpha_0+H^*d\chi)^2$. Take a smooth cutoff $\eta$ equal to one on $[-1/4,1/4]$ and zero outside $[-1/2,1/2]$. Choose $R>0$ small enough that the coordinate square misses the other four edges. Put $f(s)=s^2\eta(s/R)/R$, $\ell^{-1}=1+c f'(s)\eta(t/R)$, and $\chi=c p f(s)\eta(t/R)$. Here $c>0$ is small enough to keep $\ell>0$ and $p$ is the constant reading of $\alpha_0$ on the first leg's round unit tangent. Extend by the original metric outside the square. Along the first leg the lifted tangent gives exactly $p$ under $\ell(\alpha_0+d\chi)$. On the direct leg both perturbations have zero tangential contribution. All six prescribed arcs therefore retain their pointwise speeds. The connections differ by an exact form and give the same Hopf phase on every closed loop. Also $\chi$ vanishes at all prepared endpoints.

At the initial base point the original $d\ell=0$ changes to $d\ell=-2c\,ds/R$. There is an independent reading for this difference. At $(R/8,0)$ a complete fiber orbit has circumference relative to the initial fiber circumference $1/(1+c/4)$ in place of one. Thus these finitely many right and mirrored routes allow different fiber-length gradients even with full speed traces and closed-loop phases. Measuring a fiber circumference at another base point distinguishes the models.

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

`ARGUED` Use the critical-line coordinates $W(h)=((h^2-p)/(h^2+p),2h\sqrt p/(h^2+p))$ with $p=(\lambda/2)^2>0$. The four single-gate readings at addresses $1,30,1001,30030$ share one unknown right phase. After correcting the known signs, the record is $uW(h)^{\mathsf T}$ with a unit phase vector $u$. Each reported entry has absolute error at most $\epsilon$. For preparations at actual zeros, [@thm-ou-ch03-imported-rh] gives the critical-line coordinates. [Critical-line height readouts](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-right-frame-rh-clock)

For candidate heights $x,y$, write $D=W(y)-W(x)$, $S=W(y)+W(x)$, $A=\|D\|_2$ and $B=\|S\|_2$. The candidate phase vectors $u$ at $y$ and $v$ at $x$ can differ. Write $u=ce+sf$, $v=ce-sf$ with $e,f$ orthonormal and $c,s\ge0$ satisfying $c^2+s^2=1$. The difference of the records can be written $ceD^{\mathsf T}+sfS^{\mathsf T}$. Each column contributes at least its Euclidean norm divided by $\sqrt2$ to the maximum entrywise difference. The maximum squared column norm is the maximum of the two affine functions $tD_i^2+(1-t)S_i^2$, where $t=c^2$. Its minimum is at an endpoint or at the balance point $t=B^2/4$. In fact $D$ and $S$ are orthogonal and $A^2+B^2=4$, so the balanced columns are orthogonal with length $AB/2$. At an endpoint the nonzero columns share a direction. In both cases a rotation of $e,f$ places the column directions along diagonals and attains the entrywise bound. If $A$ or $B$ vanishes, equal or opposite phases already give identical records. The resulting minimum box distance is

$$
\frac{1}{\sqrt2}\min\{\|D\|_\infty,\ \|S\|_\infty,\ AB/2\}.
$$

For reciprocal heights $xy=p$, take $W(x)=(-k,j)$ and $W(y)=(k,j)$ with $k,j>0$. The distance is $\sqrt2\,kj$. Closed error boxes intersect when the distance is at most $2\epsilon$, and the midpoint of a nearest record pair attains equality. [General box distance](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7289645403) · [Reciprocal-height derivation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7288512255)

On the band $[H,2H]$ fix a target separation $Hd$ with $0<d\le1$, and put $t=d/(4-d)$. Any pair has chord length $A\le2(y-x)/(y+x)\le2/3$. The first bound follows from $(p+x^2)(p+y^2)-p(x+y)^2=(p-xy)^2$, with equality for distinct heights exactly at $p=xy$. The general distance is bounded above by $A\sqrt{1-A^2/4}/\sqrt2$, which is strictly increasing for $A\le2/3$. The top pair $H(2-d),2H$ therefore bounds the guarantee by $\sqrt2\,t\sqrt{1-t^2}$, with equality possible only at $p=H^2(4-2d)$.

At that scale, the critical-line $k$-coordinate secant bound gives $\|D\|_\infty\ge2t$ for every qualifying pair. It also gives $A\ge2t$. The sum has $\|S\|_\infty\ge B/\sqrt2\ge4/3$ by $A\le2/3$. All three terms of the distance formula reach the needed lower bound, and the top pair attains it. For a gap larger than $Hd$, the $k$-secant bound is strict by monotonicity. Thus the box distance is strictly larger as well. [Secant bound](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7285122865)

For $0<\epsilon\le2/9$, let $t_\epsilon=\sqrt{(1-\sqrt{1-8\epsilon^2})/2}$ and $d_\epsilon=4t_\epsilon/(1+t_\epsilon)$. The top pair at separation $Hd_\epsilon$ can share a report at any scale because its best distance equals $2\epsilon$. Choosing the optimal scale for $d_\epsilon$ excludes any larger separation within the compact set of heights compatible with each report. Its extreme midpoint attains worst-case error $Hd_\epsilon/2$. At zero noise the height is identified exactly. When $\epsilon\ge2/9$, the two band endpoints can share a report at every scale, and returning the band center attains error $H/2$. [Continuous-height derivation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7289894566)
