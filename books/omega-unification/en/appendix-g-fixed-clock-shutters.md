# Fixed shutters and observations of antipodal heat bridges

Use the [shared-axis comparison of octant routes](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-right-route-variance). The direct route goes from $e_1$ to $e_3$ and the bent route passes through $e_2$. Let $\Delta(t)$ be the direct position minus the bent position at the same fraction of each journey. On the first half, $u=\tan(\pi t/4)$ gives $\Delta(t)=(6u^2-2u^4,-4u+4u^3,2u+2u^3)/(1+u^2)^2$. For the second half, interchange the first and last coordinates at the reflected time. The worst shared-axis separation is $\Gamma=\min_{\|n\|_2=1}\max_{t\in[0,1]}|n\cdot\Delta(t)|$, which lies in $[0.11858258,0.11858260]$. [Whole-trajectory certificate](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294574919)

**Three fixed shutters lose part of the separation.** In the shared-axis model, write $\Gamma(S)$ for the same minimax separation with times restricted to a fixed set $S$. Within the symmetric schedules $\{t,1/2,1-t\}$, the best separation lies in $[0.11367010,0.11367020]$. The upper bound follows by inverting the shutter matrix on the cube vertex with opposite outer readings and a positive middle reading. In the half-angle parameter $u$, clearing the denominators and removing the common endpoint factors gives a polynomial comparison over $\mathbb Q(\sqrt2)$. Bernstein subdivision bounds it throughout the interval. At $u=169271987133/10^{12}$, checking all vertex classes gives the lower bound.

For any three fixed times, $\Gamma(S)<0.118459$. On the grid $j/500$, round each component of $\Delta$ to denominator $20000$. An exact integer cube-vertex comparison for all $20{,}833{,}250$ distinct grid triples bounds the separation of the rounded rows by $0.1137$. Repeated times and singular rounded triples give zero separation on the rounded grid. The $3\pi/2$ Lipschitz bound for $\Delta$ and the certified coordinate error show that snapping and rounding together perturb $\Gamma(S)$ by at most $3\pi/2000+\sqrt3(1/40000+10^{-16})$. Thus even the best fixed triple has a strictly smaller sharp error radius than the whole trajectory. [Symmetric and arbitrary triple certificates](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294911731)

**Every finite fixed schedule has a strict loss.** At a whole-trajectory minimizing axis, at most two shutter times attain $\Gamma$. The finite polar certificate confines every such axis to four small boxes related by sign and reflection. On one representative box the quartic derivative numerator has one root per half, and the midpoint has smaller absolute discrepancy. For a finite schedule that contains active times, sign their rows so that $n\cdot\Delta(t)$ becomes $\Gamma$. There is a unit direction in the two-dimensional tangent plane with nonpositive dot product against the at most two signed rows. Rotating $n$ slightly in this direction reduces those readings strictly, while continuity keeps the other finitely many readings below $\Gamma$. Hence $\Gamma(S)<\Gamma$ for every finite $S$. The optimum for any fixed number of shutters also has a strict gap, since the design space is compact. [Rational certificate and tangent-plane argument](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7295093901)

<a id="ou-shared-clock-six-records"></a>

**Six records with a hidden shared clock (`MODEL / ARGUED / CERT`).** By [@thm-ou-ch03-imported-rh], removing the real part of the zero exponent leaves the phase $e^{i\gamma t}$. Take the first two positive ordinates $\alpha\in[14.134724,14.134726]$ and $\beta\in[21.022039,21.022041]$. [Ordinate enclosures](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate). Number the modes $\alpha,-\alpha,\beta,-\beta$ from $0$ to $3$. On the [two octant routes](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-octant-orthogonal-routes), start with the same tangent $e_2$ and take $\sigma$ to be the sign of the final tangent's projection onto the fixed axis $(e_1+e_2)/\sqrt2$. The direct route gives the positive sign and the broken route the negative sign. Let $W$ have rows $(2,1),(2,-1),(1,-2i),(1,2i)$, set $P_+=WW^*/10$, and take $P_-$ to be its entrywise conjugate. Draw an independent fair hidden bit for each record. It selects $P_\sigma/2$ or $(I-P_\sigma)/2$ as the state of both labelled slots, prepared as a product given the bit. The block shares an origin $|t|\le0.1$ and an arbitrary scale offset $h$. The slot times are $t+h$ and $t+h/2$. A record retains coherence within each block of equal total $\pm\beta$ mode count. Pool the matrices with $t,h$ unreported, allowing each route to fit its own joint clock law.

Through five records, a finite scale law can erase every nonzero scale gap. Then only the origin frequencies $\pm2\alpha,\pm2\beta$ can carry the route difference. An origin law on $0$ and $\pm\pi/(\alpha+\beta)$ kills both frequencies. Together the two laws make the full pooled matrices equal. At six records, the entry between `00|03|10|10|13|13` and `11|31|01|01|02|31` cancels the scale offset. One fixed binary measurement reads its imaginary part and has pass probability $1/2+\sigma m\mathbb E\cos(2(2\alpha-\beta)t)$, where $m=6561/64000000000000$. The two probabilities stay on opposite sides of $1/2$ even with separate clock fits. For this measurement, the sharp absolute probability error radius is $m\cos(2(2\alpha-\beta)/10)$, between $1.24060\times10^{-11}$ and $1.24063\times10^{-11}$. [Hidden clock law, matrix-entry derivation and interval check](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7314187214)

<a id="ou-two-detuned-registers"></a>

**A short clock window for two detuned registers (`MODEL / ARGUED / CERT`).** On the round sphere, parallel transport carries the tangent $e_2$ from $e_1$ to $e_3$. The direct route and the route through $e_2$ yield $e_2$ and $-e_1$, respectively. The fixed axis $(e_1+e_2)/\sqrt2$ labels them by $\sigma=+1,-1$. Take classical RH as input and take the same two positive ordinates and interval bounds as in the preceding example. Both routes use the four-mode generator $H=\operatorname{diag}(\alpha,-\alpha,\beta+\varepsilon/2,-\beta+\varepsilon/2)$, with a laboratory detuning of $\varepsilon=1/100$. Recording starts after arrival, with enough delay to accommodate every allowed shift. [@thm-ou-ch03-imported-rh] · [Octant routes](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-octant-orthogonal-routes)

Let the four rows of $V$ be $(2,1),(2,-1),(1,-2i),(1,2i)$, each divided by $\sqrt{10}$. The preparation couples the positive sign to the window projector $P_+=VV^*$ and the negative sign to $P_-=\overline{P_+}$. A fair coin drawn for each record selects the window or its complement for both registers. Each register uses the corresponding normalized projector state. The registers are independent conditional on the coin and the common clock shift $S$. After compensating for the known nominal lag, the evolution times are $\theta+S-\delta/2$ and $\theta+S+\delta/2$. The shift $S$ is independent of the route and coin, and the readout averages over $S$.

A matrix entry of the two-register state across a gap $\omega$ of $H\otimes I+I\otimes H$ acquires the multiplier $\mathbb E e^{i\omega S}$. This example cancels $26$ positive gaps and keeps one beat at $\varepsilon$. Convolving a fair shift of $\pm\pi/(2\omega)$ for each gap gives a support half-width of about $1.58122$. Solving the zero cosine moment equations at the calibrated gaps gives positive weights on $27$ pairs of opposite times in $[-0.965,0.965]$, with beat multiplier $K=\mathbb E\cos(\varepsilon S)>0.999992$. A linear combination of the $26$ cosines is strictly positive on $[-0.960,0.960]$, so a probability law supported there cannot give every cosine zero mean.

Let $a_1,a_2$ be the ordered mode pairs $(\alpha,-\alpha),(-\alpha,\alpha)$, and let $b_1,b_2$ be the corresponding $\beta$ pairs labeled before detuning. The fixed binary effect $(I+M)/2$ reads the imaginary parts of the two paired coherences, with $M=i\sum_{j=1}^2(|a_j\rangle\langle b_j|-|b_j\rangle\langle a_j|)$. Its pass probability is

$$
\frac12+\frac{\sigma K}{25}\cos(\varepsilon\theta)\cos((\beta-\alpha)\delta).
$$

Allow each route its own clock center and lag error, with $|\varepsilon\theta|\le\pi/3$ and $|\delta|\le1/40000$. With coherent joint access to both registers and a registered relative phase, the reported population probabilities stay separated at an absolute error of $0.0199998397$ per route. [Moment equations, support bound, and independent calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7310164201)

<a id="ou-five-probe-clock-origin"></a>

**Five probes with an unrecorded clock origin (`MODEL / ARGUED`).** Take the one- and two-turn waist routes with common endpoints, equal length, and the same speed. Carry the common initial pointer $p_0=(3j+4e_3)/5$, where $j$ is the unit waist tangent used in the rational example and $e_3$ is the parallel unit normal to the waist inside the body. The report keeps the squared axial and transverse shares $16/25$ and $9/25$. Assume a calibrated spectral detuning derived from the signed transverse pointer, with the pointer itself absent from the report. The two offset bands are $[0.00949,0.09059]$ and $[0.20929,0.29079]$. Divide the ordinates of the first two conjugate pairs of critical-line zeros by $\gamma_1$ to obtain poles $(-g,-1,1,g)$ with $g=\gamma_2/\gamma_1$. Each route uses fixed nonnegative pole weights with positive total mass and avoids all poles. [Waist routes](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport) · [Classical RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [Ordinate certificate](appendix-a-window-cutoffs-and-path-memory.md#ou-app-two-axis-weight-recovery)

Use the common template $t=(-0.95,-0.55,0,0.45,0.69)$. Each route can translate all five settings by one unrecorded shift $d$ with $|d|\le\varepsilon$. For offset $u$, the entries before trace normalization are $K_{ij}=\sum_r m_r/[(t_i+u+d-r)(t_j+u+d-r)]$. At $\varepsilon=0.05935$, use offsets $0.09059,0.20929$, shifts $+0.05935,-0.05935$, and common weights $(1,2,3,4)$. Both routes have $u+d=0.14994$, so all $25$ entries agree. For this fixed template, with one common shift across all five settings of each route, a smaller radius excludes exact equality, even if each route chooses its own weights and the report identifies matrices up to simultaneous permutation of rows and columns. [Proof of the sharp bound and exact check](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7331481370)

## Three-label counts with heat weights {#ou-heat-weighted-three-label-counts}

**Three-label counts with heat weights (`MODEL / ARGUED`).** Now let the instrument compress each block of signs to one count label. On the unit Hopf sphere, take the meridian from $e_3$ to $(3/5,0,4/5)$. The broken route turns at a right angle onto the latitude and ends at $(0,3/5,4/5)$. In a fixed frame the endpoints have the same projections on $e_3$ and $n=(e_1+e_2)/\sqrt2$. Apply the same native gate sequence `(+++,+++)`, `(++-,---)` to both routes. It acts on the readout $qk\bar q$ by $\operatorname{diag}(1,-1,-1)$. Both axial readings are $-4/5$, and the readings along $n$ are $a$ and $-a$ for the direct and broken routes, respectively, with $a=3/(5\sqrt2)$.

By [@thm-ou-ch03-imported-rh], write $\rho=1/2+i\gamma$. Sample with weights $\exp(-s^2\gamma^2/T)$ on $|\gamma|\le T$, counting both signs and multiplicities, with $\sqrt{\log2}/4\le s\le\sqrt{\log2}$. Each block draws three heights with these marginals and an arbitrary coupling. Given the heights, draw independent signs with means $\pm aW(\gamma\log2)$, where $W(\theta)=\sum_{j=1}^6 w_j\cos(j\theta)$ and $w=(1200849,18670,-279858,129,79009,-18799)/1000003$. Each route can fit its own aperture and coupling, fixed across independent blocks. The shared encoder reports counts $0,1,3$ as they are. At count $2$ it uses an independent coin to report $3$ with probability $1/2+0.423881b/\log T$ and $1$ otherwise, where $b=2a(\log2)\sum_{j=1}^6w_j2^{-j/2}$. With this tilt the lower limit of the worst-case error exponent per block times $(\log T)^2$ exceeds $0.1809210$. [Error exponent derivation and interval check](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7301072086)

A two-point preparation shows how the cubic moment enters. Give gain $1/2$ probability $(1-4\delta)/3$ and gain $-1/4$ the remaining probability, so that each gain has mean $-\delta$. At $\delta=0$, let $d$ be the average of the three expected pair products and $c$ the expected triple product. Averaging each coupling over permutations preserves both moments. Enumerating the resulting laws by the number of gains equal to $1/2$ gives the three vertices $(-1/16,1/32)$, $(1/32,-5/128)$ and $(1/8,1/32)$ of the $(d,c)$ region. At $c=0$, the largest $d$ is $1/12$, attained when the number of gains equal to $1/2$ has law $(16,0,6,5)/27$. Both routes then give the raw count law $(5,11,11,5)/32$. Reporting $3$ at count $2$ with probability $1/2+(45/52)\delta$ gives a sharp asymptotic error exponent of $(12/13)\delta^2$. The least favorable limiting score variance is $39/32$. The largest score variance common to both routes with the fair encoder is $321/256$. [Two-point couplings and the three-label upper bound](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7301072086)

## The minimum-gain shutter under uneven illumination {#ou-weighted-critical-shutter}

Even with a shutter rotating at constant speed, the phases of incoming photons can have a nonuniform density $w(t)$, with $w\ge0$ and integral $1$ on the phase circle of circumference $1$. By [@thm-ou-circle-shutter-output-laws], a readout that traverses $[0,1]$ with Lipschitz gain $2$ in the shortest-arc metric must have the form $g_a(t)=2d(t,a)$, with adjustable zero phase $a$.

`ARGUED` At a reading $0<x<1$, the two preimages are $a\pm x/2$ modulo $1$, each with arc length element $dx/2$. The output density is therefore almost everywhere

$$
f_a(x)=\tfrac12\bigl[w(a+x/2)+w(a-x/2)\bigr].
$$

The output is uniform exactly when $w(a+s)+w(a-s)=2$ for almost every $s\in(0,1/2)$. The part odd about $a$ cancels between the two preimages. A single nonzero cosine harmonic can thus be removed by putting the zero phase at a zero of the harmonic.

Take the two-harmonic illumination $w(t)=1+\varepsilon(\cos(2\pi t)+\cos(4\pi t))$ with $0<|\varepsilon|\le1/2$ to ensure $w\ge0$. After folding, the coefficients of $\cos(\pi x)$ and $\cos(2\pi x)$ are $\varepsilon\cos(2\pi a)$ and $\varepsilon\cos(4\pi a)$, respectively. These modes are orthogonal on the reading interval and each has squared norm $1/2$. Put $u=\cos^2(2\pi a)$ and apply the double-angle identity to obtain

$$
\int_0^1(f_a(x)-1)^2\,dx
=\frac{\varepsilon^2}{2}\bigl[u+(2u-1)^2\bigr]
=\varepsilon^2\bigl[2(u-3/8)^2+7/32\bigr].
$$

Adjusting the zero phase ranges over $u\in[0,1]$, so the minimum squared $L^2$ error is $7\varepsilon^2/32$, attained exactly at $u=3/8$. At $\varepsilon=1/4$, for example, even the optimal mounting leaves squared error $7/512$. [Folded density and mounting calculation](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7387914655)

## Anonymous shutter counts for the terminal plane {#ou-anonymous-plane-shutter-counts}

`MODEL` On the unit sphere of imaginary quaternions, take $n=(0,0,1)$, $u=(3/5,0,4/5)$ and $v=(12/25,3/5,16/25)$. The direct route $D$ goes from $n$ to $v$ and the broken route $H$ passes through $u$. Since $n\cdot v=(n\cdot u)(u\cdot v)=16/25$, the legs meet at right angles at $u$. The terminal plane $W$ is $\operatorname{span}(n,v)$ for $D$ and $\operatorname{span}(u,v)$ for $H$. The instrument probes that plane at the two labelled bearings $n,u$. Each actual unit bearing $q$ lies within chord distance $1/20$ of its nominal bearing. The two measuring shutters each have nominal coefficient $1+199\|P_{W^\perp}q\|^2$, and the two reference shutters each have coefficient $17/2$. Each shutter has its own adjustable gain in $[1/2,2]$. The four at each bearing share an exposure $E\in[16,64]$ controlled separately from the travel time. Each route may fit its own settings, which stay fixed across trials at each bearing.

Multiply exposure, gain and nominal coefficient to obtain four effective shifts $s_i$. Each packet draws a single hidden $X=\gamma^2$. With the critical-line input from [@thm-ou-ch03-imported-rh], both routes use the same spectral law, with normalized inverse-square weights on positive ordinates counting analytic multiplicity. Given $X$, the shutters report zero independently with probabilities $s_i/(X+s_i)$. The instrument retains the endpoint and the population count law at each bearing. Mounting, gain and exposure determine the uncertainty in this readout. [Other transport readouts for routes with a common endpoint](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-right-route-variance)

`ARGUED` For any fixed law on $X>0$ shared by both routes, the anonymous count law determines exactly the multiset of shifts. Write $P(z)=\prod_{i=1}^4(z+s_i)=\sum_{j=0}^4 a_jz^j$. Reverse the five count bins to get the conditional probabilities $p_j(X)=a_jX^j/P(X)$ for the number of nonzero outcomes. With $\log a_j$ as variables, the Jacobian of the population probability vector is $\mathbb E[\operatorname{diag}(p)-pp^{\mathsf T}]$. Its quadratic form is the mean conditional variance, strictly positive in every nonconstant direction because all five conditional probabilities are positive. Integrating along the line between two log coefficient vectors shows that equal population probabilities force the log coefficients to differ by a constant. The monic condition $a_4=1$ fixes the constant, and the roots of $P$ recover the shifts with multiplicity.

The nominal projections onto the plane normal have lengths $(0,3/\sqrt{41})$ for $D$ and $(3/5,0)$ for $H$. The drift angle has cosine at least $799/800$. From an in-plane bearing, tilting toward the normal and taking the largest gain attains the measuring coefficient bound $B=2(1+199\cdot1599/640000)$, with gain included. For either nonzero projection length $h$, tilting toward the plane and taking the smallest gain attains the lower bound

$$
A(h)=\frac{1+199\bigl(799h-\sqrt{1599(1-h^2)}\bigr)^2/800^2}{2}.
$$

Put $A_n=A(3/5)$ and $A_u=A(3/\sqrt{41})$. The reference coefficient interval is $[c,d]=[17/4,17]$. Since $B<c<d<\min(A_n,A_u)$, the smallest in-plane shift comes from a measuring shutter and the largest from a reference shutter. The order is reversed on the out-of-plane route. Matching both extrema requires the in-plane exposure divided by the out-of-plane exposure to be at least $\max(c/B,A(h)/d)$. This is $R_n=A_n/d$ at $n$ and $R_u=c/B$ at $u$. If the larger exposure divided by the smaller within each route is at most $K$, the product of the required ratios is at most $K^2$. A common record therefore requires $K\ge K_*=\sqrt{R_nR_u}$.

To attain $K=K_*$, set $f=16\sqrt{R_n/R_u}$ and assign exposures $(16R_n,f)$ to $D$ and $(16,R_uf)$ to $H$. At $n$ take measuring and reference coefficient pairs $(B,d)$ and $(A_n,R_nB)$ for the two routes. At $u$ take $(A_u,c)$ and $(B,A_u/R_u)$. Use each coefficient twice. The exposures and reference coefficients lie in their allowed ranges. The products exchange the measuring and reference shifts at each bearing, giving equal laws at every $X$. `NUM` Rational bounds give $1.6248188399<K_*<1.6248188400$. In the full-spectrum model at $K\le8/5$, the larger of the two bearing-wise total variation distances exceeds $1/66785000000$. Put $t=197/200$. Since $(8/5)/K_*<t$, at least one bearing attains at most $t$ times its required exposure ratio. Let $r$ be the mismatched extreme shift there, so one shift polynomial vanishes at $-r$. On the other side two shifts differ from $r$ by at least a factor of four and the remaining two by at least $1/t$, all in the same direction. The absolute ratio of that polynomial at $-r$ and $r$ is at least $\delta=[3(1-t)/(5(1+t))]^2$. Comparing coefficients gives a maximum log coefficient difference of at least $\delta/(1+\delta)>1/50000$. The monic coefficient has zero difference, so the difference vector projected off constants has length greater than $1/(50000\sqrt2)$.

The first atom has $199<X_1<200$. The normalization bound $C<37/1600$ gives it mass greater than $8/37$. At this atom both outcomes have probability greater than $1/57$ for a measuring shutter and $3/20$ for a reference shutter. Thus each of the five bins has probability greater than $h_0=(3/(20\cdot57))^2$. Along the log coefficient segment each probability is a normalized geometric interpolation. Hölder's inequality bounds the normalizing denominator above by one, so the same floor holds throughout. On the orthogonal complement of constants the covariance quadratic form is at least $h_0\|v\|_2^2$. Integrating the Jacobian and using $\operatorname{TV}\ge\|\Delta p\|_2/\sqrt2$ gives the population bound $(8/37)h_0/100000=1/66785000000$. [Equality construction, interval bounds and total variation estimate](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7305836015)

Erasing the bearing labels changes the threshold. Set every exposure to $32$, use zero drift and take all reference gains to be $1$. Use measuring gains $1$ on $H$ and change only the out-of-plane measuring gain on $D$ to $(1+199\cdot9/25)/(1+199\cdot9/41)\in[1/2,2]$. The in-plane laws match across routes, and the two out-of-plane laws also match at every $X$. The unordered pair of count laws thus agrees even at $K=1$.

## Erasing adverse swap readings by prime phase {#ou-prime-phase-signed-exchange-shutter}

`MODEL` Compare the direct octant arc with the two right-angle legs. Coherently prepare matched theta-lift packets at the same signed zero ordinate $\gamma$, compensate the known difference in travel times, and use a common calibrated swap measurement. Work in a level window satisfying the sharp Rallis hypotheses. Assume a Petersson-unitary $\mathrm{SU}(2)$ action on the source with weights $\pm1$ about the input axis, intertwined by the lift with a unitary target action. Normalize the injective lift $L$ to the isometry $L(L^*L)^{-1/2}$. Let $+,-$ denote the two normalized weight vectors and prepare the joint packet state $(\lvert +,-\rangle+e^{i\gamma t}\lvert -,+\rangle)/\sqrt2$ at lag $t$. The broken arc has relative rotor $(1+i)/\sqrt2$. Applying this rotor and its inverse to the two packets gives phases $i,-i$ on the exchanged components. With these controls and Born measurements, the symmetric swap has probability $(1+b\cos(\gamma t))/2$ at lag $t$, with $b=1$ for the direct arc and $b=-1$ for the broken arc. [Theta lifts and their inner-product hypotheses](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1-1-rallis-bridge)

Independently of the route and ordinate, choose nominal lags $0,s,-s$ with probabilities $1/2,1/4,1/4$, where $s=\log 2$. The actual lags are $e,s+e+d_+,-s+e+d_-$. The common slip satisfies $|e|\le\varepsilon$, and the two side settings have additional slips $|d_\pm|\le\kappa$. The slips can vary arbitrarily with the ordinate and are shared by both routes. Flip the score bit at the side settings, then pool the retained scores. The acceptance probability $\alpha(\gamma)$ depends only on the calibrated ordinate. Each rejection gives an erasure, counted alongside scores $0$ and $1$ in the population law.

`ARGUED` Put $x=\varepsilon|\gamma|$ and $\delta=\kappa/\varepsilon$, and reduce $q=s\gamma$ to $[-\pi,\pi]$. Write $M_a(v)=\cos((\operatorname{dist}(v,2\pi\mathbb Z)-a)_+)$ with $y_+=\max(y,0)$. This is the largest cosine attainable within phase distance $a$ of $v$. The minimum difference in score-one probabilities, direct minus broken, is

$$
r_\delta(x,q)=\min_{|u|\le x}
\left\{\tfrac12\cos u-\tfrac14\bigl[M_{\delta x}(u+q)+M_{\delta x}(u-q)\bigr]\right\}.
$$

Both routes have the same erasure probability, so total variation is the absolute pooled signed gap. The minima at each ordinate can be attained simultaneously, the signed gap is nonnegative at zero slip, and continuous variation of the slips gives the intermediate values. For a sampling law $\mu$, worst-case total variation is therefore $(\sum_\gamma\mu_\gamma\alpha(\gamma)r_\delta(x,q))_+$. The optimal shutter accepts where $r_\delta>0$, with either choice at zero. For $x\ge\pi/2$, a common phase slip of $\pi/2$ and no extra side slips give a gap of zero, so $r_\delta\le0$. In the local rescaled plane fix $x=\pi/4$ and set $q=\sqrt\delta\,z$. As $\delta\downarrow0$, $r_\delta/\delta$ tends to $(\sqrt2/8)(z^2-\pi/2)$. Thus for sufficiently small $\delta$ the shutter erases at $z=6/5$ and accepts at $z=3/2$. In the local rescaled plane, one hard cutoff gives the same decision at a fixed $x$. On the zero catalogue, the signed ordinate determines $q$ and $r_\delta$ is even in $q$, so a rule with arbitrary dependence on absolute height can realize the phase shutter itself.

Use classical RH to write the full spectrum as $1/2+i\gamma$. Fix the triangular window width $h=2^{-24}$ and count both signs with analytic multiplicity $m_\gamma$. Put $H_h(\gamma)=2(1-\cos(h\gamma))/(h\gamma^2)$, $Z=\sum_\gamma m_\gamma H_h(\gamma)$, and $\mu_\gamma=m_\gamma H_h(\gamma)/Z$. Let $\ell=\log(1/\varepsilon)$. In the joint limit $\varepsilon\downarrow0$, $\ell\delta\to\lambda\in(0,\infty)$, the optimal phase shutter improves worst-case total variation over the best hard height cutoff by

$$
(C_*+o(1))\frac{\varepsilon\ell\delta^{3/2}}{hZ},\qquad
C_*=\frac{2}{3\pi^2}\int_0^{\pi/2}\frac{\sin x}{x}\sqrt{2x\tan x}\,dx.
$$

The zero count and uniform Landau estimate control phase layers of width $\sqrt\delta$. In the comparison region $0<x<\pi/2$, the negative gap is $O(\delta)$ in depth. Its local profile after division by $\delta$ is $z^2\cos x/4-x\sin x/2$, whose negative part supplies the coefficient when summed over $0<x<\pi/2$. An optimal height cutoff can be chosen within $O(\delta)$ below $\pi/2$. This adjustment recovers only $O(\varepsilon\ell\delta^2/(hZ))$. Rational interval bounds give $0.16640043<C_*<0.16642902$. The population gain assumes coherent preparation and shared calibration. [Classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [The Landau sum with a sharp height cutoff](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff) · [Optimal rule, spectral estimates, and integral bounds](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7311310719)

## Two post-arrival power readings on a shared clock {#ou-common-clock-two-power-readings}

**MODEL / ARGUED / CERT.** Use the direct and bent octant routes above. At the same constant angular speed and with zero dwell they take $T_0$ and $2T_0$. At delay $cT_0$ after arrival, the spectral clock lag for route $q=1,2$ is $(q+c)v+b$, where $v\in[0.29585,0.29685]$ and $|b|\le10^{-5}$. Both fits share one catalogue, one window preparation, and one choice of $v,b$. Retain the eight positive zero enclosures and the three windows' raw weights, sharp lower edges, and individual omission budgets. Fix the upper ramp half-width at $h=0.001$ and the maximum displacement of each edge at $r=24.9773000641$. The critical-line theorem gives the pure phases and the enclosures supply separate ordinate data. The calibration model allows fitted heights anywhere in the enclosure box. [Three-window preparation and eight zeros](appendix-a-transfer-spectrum.md#sec-ou-appa-finite-spectral-readings) · [@thm-ou-ch03-imported-rh]

With normalized spectral weights $p_j$, the clean power is $F_q(c)=|\sum_j p_j e^{i\gamma_j((q+c)v+b)}|^2$. Exposure $i$ reports $B+G_q(1+e_{q,i})F_q(c_i)$. The dark level $B$ is known exactly. Each route can fit its own positive gain $G_q$, constant across exposures, and choose each relative error independently within $|e_{q,i}|\le\varepsilon<1$. Subtract $B$ and take the ratio of the two readings to cancel the gain. Put $R_i=F_1(c_i)/F_2(c_i)$ and $k=(1+\varepsilon)/(1-\varepsilon)$. The clean powers are positive, so a common report is possible exactly when $G_2/G_1$ belongs to every interval $[R_i/k,kR_i]$, or equivalently $\max_i R_i/\min_i R_i\le k^2$. Gain alone can always match a single exposure.

Take $c_1=2.478418$ and $c_2=3.772386$. At $\varepsilon=0.4189338$, rational interval bounds give $R_1>k$ and $R_2<1/k$. The three windows pass a full prefix of the catalogue and at most a fraction of the next zero. The vertices of a rectangle of clock parameters control the two-mode case. For longer prefixes, the contrast of the unnormalized powers with the error factors included is a concave quadratic in the last partial weight. Its lower bound therefore comes from the full-prefix endpoints. The two exposures guarantee separation at relative errors up to $41.89338\%$.

To test any finite schedule, fix a two-mode calibration. Take the first ordinate at the lower end of its enclosure and all the others at their upper ends. Keep the first window and all lower edges nominal, spend the second window's full omission budget, and set the third upper edge to its lowest allowed value. Set $v=0.29585$ and $b=-10^{-5}$. For the two normalized weights let $z=2p_1p_2$ and $\phi=(\gamma_2-\gamma_1)v/2$. The two-mode cosine powers give the following exact maximum over $c\ge0$ for the absolute power difference divided by the sum of the powers.

$$
\varepsilon_*=\frac{z\sin\phi}{\sqrt{(1-z)^2-z^2\cos^2\phi}}.
$$

At these two exposures the clean powers on this calibration are approximately $(0.90110951,0.36899916)$ and $(0.36901226,0.90107751)$. As the delay sweeps a full period, the contrast attains both signed extrema. At $\varepsilon_*$ the gain-ratio intervals all contain $1$, so any finite schedule of post-arrival readings admits a common report. The interval computation gives $0.41893404<\varepsilon_*<0.41893405$. Thus under this shared calibration model, even with more exposures the error cap that guarantees separation can improve only slightly on the two-exposure guarantee. [Ratio criterion, interval bounds, and two-mode calibration](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7303462251)

## Coherent endpoint readout from a right-closed band and an open band {#ou-coherent-landau-endpoint-multiplicity}

`MODEL` Keep the direct and broken routes with the shared endpoint of the [registered height-bin example](appendix-a-window-cutoffs-and-path-memory.md#ou-registered-height-four-shutters). Calibrate them separately to the rising taper $f_+(u)=2u$ and the falling taper $f_-(u)=2(1-u)$. Use a height band with $H\ge2^{40}$, set $u=(\gamma-H)/H$, $\ell=\log2$ and $a_2=\ell/(2\pi\sqrt2)$, and prepare complex fields at carrier $\ell+t/H$ with $|t|\le1$. Let $C=(H,2H]$ and $O=(H,2H)$. Both arms use the same catalogue, analytic multiplicities $m_\gamma$, and centered phase convention. Calibrate their relative phase and subtract with unit coefficients.

$$
A_{I,f}(t)=-\frac{1}{a_2H}\sum_{\gamma\in I}m_\gamma f(u)e^{i\ell\gamma+it(u-1/2)},
\qquad D=A_{C,f}(t)-A_{O,f}(t).
$$

`ARGUED` At a common carrier every interior term cancels. Let $m$ be the analytic multiplicity at $2H$, taken to be zero when there is no zero at that height. Set $\kappa=2/a_2$ and $\phi=2H\ell$. The rising taper gives exactly $-(\kappa m/H)e^{i(\phi+t/2)}$ and the falling taper gives zero. The reference $P=A_{C,f_P}(t)$ uses the tent $f_P(u)=2-4|u-1/2|$, which vanishes at both endpoints.

Measure four interference powers $Y_k=g|P+i^kD|^2+b$ for $k=0,1,2,3$, the reference $Y_P=g|P|^2+b$, and the dark reading $Y_\varnothing=b$. The gain $g>0$ and offset $b$ are fixed within each block and may vary between routes. The four phases extract $gD\overline P$, and subtracting the dark reading from the reference gives $g|P|^2$. Hence

$$
 Z=-\frac{He^{-i\phi}}{\kappa}\,
 \frac{Y_0-Y_2+i(Y_3-Y_1)}{4(Y_P-Y_\varnothing)}
 =-\frac{He^{-i\phi}}{\kappa}\frac{D}{P}.
$$

The common field phase, gain and offset cancel. With $P\ne0$, the clean normalized report retains exactly $D/P$. The two routes have equivalent clean reports precisely when $m=0$.

Use the critical-line theorem [@thm-ou-ch03-imported-rh] in the signed Landau sum with $x=2e^{t/H}$ and $L=\log(16H)$. For $H\le V\le2H$, subtract the resonant term $H^{-1}\int_0^V e^{ity/H}\,dy$ from $-(2\pi/H\ell)\sum_{0<\gamma\le V}m_\gamma x^\rho$. The explicit bound with coefficients $216,180$ gives a remainder at most $5000L^2/H$. Partial summation controls the reference by the tent's total variation of $4$. Thus $|P-F(t)|\le\varepsilon=21000L^2/H<1/50000$, where $F(t)=\operatorname{sinc}^2(t/4)$ and $\operatorname{sinc}(y)=\sin(y)/y$ with value one at zero. For $|t|\le1$, $0.97<F(t)\le1$, $0.97<|P|<1.001$, and $|F'|\le1/24$. The unit-height count gives $m\le50L$. [Sharp cutoff formula](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff) · [Explicit error constants](appendix-c.md#bounds-for-the-brackets-and-fourier-sums)

Suppose the additive error vector for the six powers satisfies $r=\|e\|_2/(\sqrt8\,g)\le1/(4H)$, and let $\widehat Z$ be the report from the perturbed powers. Double the principal argument of $\widehat Z$ after clipping it to $[-1/2,1/2]$ to obtain $\widehat t$, taking $\arg0=0$. Set $\widehat m=F(\widehat t)|\widehat Z|$. The continuum reference gives target $Z_*=me^{it/2}/F(t)$ for the rising taper and zero for the falling taper. With matched carriers, the reference approximation puts $Z$ within $0.032$ of its target. The power errors perturb the complex cross term divided by $g$ by at most $r$, and the denominator divided by $g$ by at most $4r$. The denominator stays positive and the resulting ratio error in $Z$ is below $0.012$. If $|\widehat Z-Z_*|\le\eta\le0.06$ and $m\ge1$, then $|\widehat t-t|\le2\arcsin(\eta/m)\le3\eta/m$. The mass error is at most $\eta(1+1/(8\cdot0.97))$. A zero target gives an estimate at most $\eta$. With matched carriers the mass error is below $0.06$, so rounding gives $m$ for the rising taper and zero for the falling taper.

The two cutoff arms can have separate detunings $|t_C|,|t_O|\le1$, with the reference following the right-closed arm. The difference field then includes $\int_{t_O}^{t_C}A'_{O,f}(s)\,ds$. Apply the same partial summation bound with derivative weight $(u-1/2)f(u)$ and remove the upper endpoint for the open band. This gives $|A'_{O,f}(s)-F_f'(s)|\le\varepsilon$ for $F_f(s)=\int_0^1 f(u)e^{is(u-1/2)}\,du$, with $|F_f'|\le1/4$. If $|t_C-t_O|\le1/H$, the mass error with mismatch is below $0.07$ and rounding still works. The common carrier offset can be as large as $1/H$, while this guarantee permits a carrier difference of $1/H^2$.

If $m=0$, use the rising taper with $t_O=0$ and $t_C=120/H$. Since $F_{f_+}'(0)=i/6$, the derivative estimate on that interval gives $\operatorname{Im} A'_{O,f_+}>4/25$. Even with exact powers the residual interior field yields $|Z|>0.70$ and a decoded mass above $0.68$, which rounds to a nonzero count. The counterexample bounds what this decoder can tolerate in the difference between carriers. [General multiplicity bounds and counterexample](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7308263520)

## Radial shutters on waist routes of equal length {#ou-waist-radial-shutters}

A single gate can read the radial direction along equal-length routes on the round, totally geodesic waist sphere. Put $\tan e=1/5$, $w=\arctan((1+\sqrt2)\tan e)$ and $P=e+w$. The two-turn route follows an equatorial arc of angle $2w$ between two meridian arcs of angle $e$ on the same side of the equator. The endpoint inner product is $1-2\cos^2e\sin^2w=\cos^2 P$, so a spherical right triangle with legs $P,P$ gives a one-turn route with the same endpoints. Both have total angle $2P$. With ideal instantaneous right turns and the same constant subluminal speed in an ultrastatic product spacetime, they agree in elapsed coordinate time and proper time. [Terminal transport on the waist](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport)

In a common frame, register the unit normal $\nu$ to the endpoint plane along $i$. Set $U=(1+i+j+k)/2$ and $V=(1-i-j+k)/2$ and apply $Ux\bar V$ to the instantaneous radial unit pure quaternion $x$. Since $\bar VU=i$, the squared scalar component is $(\nu\cdot x)^2$. The detector takes the smaller of the scalar share and its complement. Let $\beta$ be the norm of the mean of the endpoint unit normals, $p$ the actual exposure fraction and $t=\min(p,1-p)$. At the one-turn corner the normal component has magnitude $\sin P/(\sqrt2\beta)$, so great-circle interpolation gives the share $\sin^2(2Pt)/(2\beta^2)$. On a two-turn outer leg at angle $\ell$ from its endpoint, the normal component has magnitude $\cos w\sin\ell/\beta$. On the middle leg at signed angle $\theta$ from its midpoint, the magnitude is $\sin e\cos\theta/\beta$. The peak shares are $M_1=\sin^2P/(2\beta^2)$ and $M_2=\sin^2e/\beta^2$. Both are below $1/2$, so taking the smaller port preserves these squared shares. [Geometry and bilateral gate calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7344856459)

### When can every threshold bit be zero? {#ou-waist-radial-bit-erasure}

**MODEL / ARGUED.** By [@thm-ou-ch03-imported-rh], the nontrivial zeros lie on the critical line. Fix $H\ge10^{12}$ and draw uniformly from the positive ordinates $H<\gamma\le2H$, counting analytic multiplicity. The nominal exposure fraction is $s=\gamma/H-1$. Both routes share one preselected strictly increasing continuous bijection $\phi$ fixing $0,1$, with $\|\phi-\mathrm{id}\|_\infty\le r$. Read the raw share at $\phi(s)$ with closed additive error of radius $\delta=10^{-3}$. The report keeps the common endpoints, the elapsed time and one bit. A reading strictly above $M_2+\delta$ gives $1$, so the two-turn route always gives $0$. Since $M_2+2\delta<M_1$, the one-turn route must give $1$ in the open window $(L_-,L_+)=(1/2-\lambda,1/2+\lambda)$, where

$$
\lambda=\frac12-\frac{\arcsin\sqrt{2\sin^2e+4\beta^2\delta}}{2P}.
$$

Taking the error to be $-\delta$ gives $0$ at both edges. For $0\le r<\lambda$, nominal triggers in $(L_-+r,L_+-r)$ must stay in the open window. The piecewise linear clock through $(0,0),(L_-+r,L_-),(L_+-r,L_+),(1,1)$ has precisely that trimmed interval as the preimage of the open window. With error $-\delta$, the minimum fraction of ones is therefore the count with multiplicity at $|\gamma/H-3/2|<\lambda-r$ divided by the full window count.

Let $D_H$ be the distance from mid-trip to the nearest nominal trigger, adjoining $0,1$ to the trigger set. The least budget permitting all zeros is exactly $\max(0,\lambda-D_H)$. Below that budget the nearest trigger still forces a one. To attain the bound, send the adjacent times $s_L\le1/2<s_R$ to $\min(s_L,L_-)$ and $\max(s_R,L_+)$, keep the endpoints fixed and interpolate linearly. A trigger exactly at mid-trip serves as $s_L$. The largest displacement is $\max(0,s_L-L_-,L_+-s_R)$, and the open window is empty of triggers. With error $-\delta$, the two routes give identical records.

**NUM.** Let $N(u)$ count positive ordinates through $u$ with multiplicity. Put $M(u)=u(\log(u/(2\pi))-1)/(2\pi)$ and $B(u)=0.1038\log u+0.2573\log\log u+9.3675$. The explicit count bound $|N(u)-M(u)|\le B(u)$ bounds the difference between the window cumulative distribution and its normalized main term by $b_H=2B(2H)/(M(2H)-M(H))$, also at left limits. The main term has normalized density at least $49/50$ in the $\gamma/H$ coordinate. Thus the empty open window at mid-trip gives $D_H\le 50b_H/49$, and the open window of half-width $\lambda-r$ has mass at least $(49/25)(\lambda-r)-2b_H$. Substitution gives $0.27819292<\lambda<0.27819294$ and $D_H<10^{-11}$ for all $H\ge10^{12}$. At $r=1/4$ the trimmed window contains more than $5.525\%$ of the occurrences. In $100$ independent draws with replacement, the probability of missing every forced bit is at most $(1-0.05525)^{100}<0.004$, even with correlated share errors. [Explicit zero-count bound](https://doi.org/10.1016/j.jnt.2021.06.032) · [Window mass and strict threshold calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7344856459)

### Can five unpaired exposures distinguish the turn counts? {#ou-waist-radial-unpaired-five-shutters}

**MODEL / ARGUED.** Use the same radial detector, now with each route's share normalized by its own peak $M_1$ or $M_2$. Set $a=e/(2P)$ and $q=\cos^2w$. At folded time $t$ the normalized shares are

$$
\begin{aligned}
F_1(t)&=\sin^2(2Pt)/\sin^2P,\\
F_2(t)&=\begin{cases}
26q\sin^2(2Pt),&0\le t\le a,\\
\cos^2(P-2Pt),&a\le t\le1/2.
\end{cases}
\end{aligned}
$$

Fix $H=10^{12}$ and $\eta=8/H$. Select one zero occurrence, counting analytic multiplicity, in each of the five nominal phase windows $(0,\eta]$, $(a,a+\eta]$, $(1/2-\eta,1/2]$, $(1-a-\eta,1-a]$ and $(1-\eta,1]$, and use the same five for both routes. Each window has height width $8$. On $[H,2H]$ the main term of the count has derivative greater than $4$, and the error is smaller than $16$ in absolute value at each endpoint. Hence every window contains a zero. The bounds below hold for any such selection. [Explicit zero-count bound](https://doi.org/10.1016/j.jnt.2021.06.032)

The two-turn route exposes at $p=s$. The one-turn route exposes at $p=\phi(s)$, where $\phi$ is an increasing $8$-Lipschitz homeomorphism fixing $0,1/2,1$, with $\|\phi-\mathrm{id}\|_\infty\le R$. The errors have radii $\delta=0.001$ in normalized shares and $J$ in timestamps measured in units of the total travel time $T$. The errors may be correlated. Each trip may have its own unknown positive affine response for shares and another for timestamps, both fixed within that trip. The error bounds apply before these responses. Erase the ordinate labels and the pairing between shares and timestamps. From the smallest and largest reported shares $m,M$, count the shares at or above $m+Q(M-m)$, with $Q=q-2\delta-60\eta^2$. Sort the five timestamps separately as $z_1\le\cdots\le z_5$ and use the ratio $(z_4-z_2)/(z_5-z_1)$. Both statistics are invariant under the corresponding positive affine responses.

In units before the response, the two-turn route has three interior ideal shares at least $q$. Its smallest and largest reported shares are at most $60\eta^2+\delta$ and $1+\delta$, respectively, so its cutoff is at most $q-\delta$. In either route the central window gives a report of at least $1-32\eta-\delta$, since the midpoint is fixed, $F_1'<4$, and $F_2$ uses its cosine branch there. Together with $m\ge-\delta$, this means a high share has ideal value at least $(1-32\eta)Q-2\delta$. The outer two exposures on each route fall short of this bound, with ideal shares at most $32\eta$ on the one-turn route and $60\eta^2$ on the two-turn route. Thus the two-turn route has exactly three high shares. If the one-turn route also has three, each interior folded phase is at least $v_-=F_1^{-1}((1-32\eta)Q-2\delta)$, so the left interior window requires $R\ge v_--a-\eta$.

Before timestamp errors, the one-turn full span is at least $L=1-16\eta$ and its span from rank two to rank four is at most $W_1=1-2v_-$. On the two-turn route the full span is at most $1$ and the rank-two-to-four span is at least $W_2=1-2a-2\eta$. Even if the perturbations reorder the timestamps, the $k$th order statistic moves by at most $J$. At least $k$ perturbed values are at most the clean value plus $J$, and at least $6-k$ are at least the clean value minus $J$. Hence for $2J<\min(L,W_2)$ the sorted ratio is at most $(W_1+2J)/(L-2J)$ for one turn and at least $(W_2-2J)/(1+2J)$ for two turns. For example, the five times $(0,1/8,1/2,7/8,1)$ can become $(3,1,16,31,29)/32$ within radius $3/32$. The span ratio formed using the three interior and two exterior labels is $15/13$. Separate sorting gives $13/15$.

**NUM.** For $J\le0.10307395098$, whenever the high count is three, the sorted ratio is at most $0.405309986882251$ for one turn and at least $0.405309986918121$ for two. The cutoff $0.40530998690$ separates them. A count other than three identifies one turn. For $R\le0.28970170544$ the count alone distinguishes the routes.

The narrow gap can be reproduced with rational bounds. Bracket $\sqrt2$ between $1.41421356237309504880168$ and $1.41421356237309504880170$. Use the 40- and 41-term alternating sums for $\arctan$ as lower and upper bounds, rounding angles outward to multiples of $10^{-22}$. On $[0,\pi/2]$ use the 12- and 13-term sine sums as lower and upper bounds. By monotonicity of $F_1$, substitution at each pair of interval endpoints gives $0.1524941538296365<a<0.1524941538296366$, $0.44219585928442<v_-<0.44219585928444$ and $0.44219585934829<v<0.44219585934830$. Use the lower endpoint for $v_-$ in $W_1$ and the upper endpoint for $a$ in $W_2$. Rational cross multiplication in the two span-ratio bounds then gives the stated strict separation. [Rational enclosures and common-record calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7353348737)

Slightly larger budgets allow a common full record. Put $v=F_1^{-1}(q-4\delta)$ and take $\phi(t)=\max(t,F_1^{-1}(\max(0,F_2(t)-4\delta)))$ on the first half. Reflect it about the midpoint on the second half. On an outer leg the active inverse-composition branch has slope between $1$ and $8$, and on the middle leg its slope is at most $0.61$. Thus the shutter is increasing and satisfies the Lipschitz bound, with maximum displacement $v-a$. The two-turn share minus the retimed one-turn share lies in $[0,4\delta]$. Shift the two-turn response by $-2\delta$ and take the pointwise midpoint of the two responses. Each route then uses at most $\delta$ of share error.

Set $g=(1-v)/(1-a)$ and use clean timestamps $y_1=\phi(s)-1/2$ and $y_2=g(s-1/2)$. On the first half their difference attains its extrema $-(1-g)/2$ and $(1-g)/2$ at $0,a$, respectively. The signs reverse on the second half. The common timestamp $(g y_1+y_2)/(1+g)$ needs input-equivalent error of at most $(v-a)/(2(2-a-v))$ on either route. Thus $R=0.28970170552$ and $J=0.10307395103$ already permit identical reports entry by entry, even with the full pairing and ordinate labels retained. For the exact reference phases $0,a,1/2,1-a,1$, setting $\eta=0$ in the separation bounds shows that a collision requires $R\ge v-a$ and $J\ge(v-a)/(2(2-a-v))$. The common record attains both bounds. For the actual zero windows the separation guarantee and the common-record construction bound the exact collision thresholds. [Paired version and common-record construction](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7353348737)

### Five shutters with the order retained within each record {#ou-untagged-ordinate-five-shutters}

`MODEL / ARGUED` On the round waist sphere, take equal-length one- and two-turn routes made of short arcs. Give the two-turn route leg angles $(\alpha,\beta,\alpha)$ with opposite turns and set $(\cos\alpha,\sin\alpha)=(15,8)/17$, $(\cos\beta,\sin\beta)=(63,16)/65$. The endpoint inner product is $B=\cos^2\alpha\cos\beta-\sin^2\alpha=2003/3757$. For total angle $s=2\alpha+\beta$, set $\cos\theta=2B-\cos s$ with $\beta<\theta<s$. One right turn between legs of angles $(s-\theta)/2,(s+\theta)/2$ gives the same endpoint inner product. A rotation aligns the ordered endpoints. With a common constant subluminal speed and instantaneous turns in the ultrastatic metric, the routes have the same arrival and proper times. Their first legs have different lengths. A common affine calibration of the first-junction normal clock assigns nominal lags $\log2,\log4$. [Equal-length construction and normal clock](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport)

Take the [certified intervals for the first two simple positive ordinates](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate), writing the ordinates as $a<b$. Assign the two ordinates to the two records without replacement, so each of $a,b$ occurs exactly once. All shutters share an effective lag $d$. Keep the shutter order within each record and erase the ordinate tags and the order of the records. Put $\ell=\log2$ and $x=d-3\ell/2$. The two routes place $x$ in intervals of half-width $J$ centered at $-\ell/2$ and $\ell/2$. A record of ordinate $\gamma$ gives $y_j=g_\gamma\cos(\gamma(x+z_j))+u_\gamma+v_\gamma z_j$ at offset $z_j$. Each record can have its own fixed affine baseline and nonzero signed gain.

Set $z_j=jh$ for $j=-2,\ldots,2$, with $h=1/10$. The second differences of consecutive triples, $q_-,q_0,q_+$, cancel the baseline and satisfy $q_-+q_+=2\cos(\gamma h)q_0$. At $x=\pi/(2a)$ the $a$ record has $q_0=0$, while the central cosine of the $b$ record is between $-0.70$ and $-0.68$. Its recurrence identifies $b$ first. In general the ordinate intervals give $\max(|\cos(ax)|,|\cos(bx)|)>1/6$ for $|x|\le\ell$, so the recurrence identifies at least one tag. The vector $(q_0,(q_--q_+)/(2\sin(\gamma h)))$ is proportional to $(\cos(\gamma x),\sin(\gamma x))$. A nonzero signed gain leaves only its projective direction. The two directions determine $x$ on $[-\ell,\ell]$ because the phases have no nonzero common projective period over the differences in that interval.

Exact readings distinguish the routes throughout $J<\ell/2$. At $J=\ell/2$ the routes can share a lag. If every fitted gain satisfies $|g_\gamma|\ge g_{\min}>0$, errors of at most $g_{\min}/300$ per reading still allow separation at $J=0.345$. With a wrong assignment the recurrence residual rules out a common report. With a correct assignment, the two sine differences are bounded by $(425/72)\epsilon/g_{\min}$, where $\epsilon$ bounds each reading error. The ordinate intervals give a lower bound $\min(8\Delta,1/50)$ on the larger sine difference, where $\Delta$ is the absolute difference of the fitted lags. Opposite routes require $\Delta\ge\ell-2J$.

Every design with four common fixed settings already admits a collision at $J_0=3\pi/(2a)\approx0.333391$. After affine cancellation each record has at most two dimensions. At full rank the projective angle makes one circuit per lag period $\pi/\gamma$. The $a$ angles on the negative band cover $3\pi$ and can be matched continuously inside the range of the $b$ angles on the positive band. Along this match the other two angles change by more than $4\pi$ and less than $3\pi$, respectively. Their difference crosses a multiple of $\pi$, completing the exchanged match. If only one map has full rank, choose two lags a period apart for that map and avoid isolated zeros of the other. A nonzero rank-one record has a single projective direction. This gives a universal upper bound on the jitter half-width that four settings can tolerate.

For example, fix the four offsets $(-3,-1,1,3)/20$. Subtract the affine function through the first two entries of each record and retain the last two residuals. As $t$ goes from $0.09537201$ to $0.09537202$, the determinant of the $a$ residual at $-t$ and the $b$ residual at $t$ changes from negative to positive. At a root, reflection of the offsets gives the other proportionality. Thus $-t,t$ give an exact exchanged match. [Recurrence bounds, projective winding and numerical intervals](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7328228947)

### Optimal two-port readings from an exposure address {#ou-waist-cauchy-two-ports}

`MODEL / ARGUED` Radial shutters can sample the route along its length. With exposures only at the start and after closure, the readings can instead be combined into a real address for a zero-kernel readout. Take two routes of angular length $3\pi/4$ on the round waist. The one-turn leg angles are $(3\pi/8,3\pi/8)$ and the two like right turns use $(\pi/8,\pi/2,\pi/8)$. Both have endpoint inner product $r^2$, where $r=\sin(\pi/8)$, so their endpoints can be aligned and the same short geodesic used to close them. Equal constant subluminal speeds in the static product spacetime give equal proper times. Composing the short-arc rotors gives the closed spin $(1+ti)/\sqrt{1+t^2}$ with registered slopes $t_1=(1-r)/(1+r)$ and $t_2=r$ for one and two turns. [Equal-length routes and waist transport](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport)

Hold one native bilateral gate fixed across the two shutters on each route, with left and right factors drawn from $(1\pm i\pm j\pm k)/2$. Use exposure $8(1+3X-4X^2)/15$ for squared line overlap $X$. Register the start spin as the identity. Let $S_0$ be the start mean on the four coordinate lines and $C_1$ the terminal mean on the four lines $1\pm i,j\pm k$ minus the terminal mean on the four coordinate lines. The instrument is calibrated to address $a=(15/2)(2/3-S_0-C_1)$. The sums of squares in both orthonormal bases agree. Substituting the fourth powers into the exposure gives the clean address $4t^2/(1+t^2)^2$. The two-turn address is $v=4r^2/(1+r^2)^2$, and the one-turn address is $u=1-v$. Each of the twelve raw exposures can have an independently chosen additive error of magnitude at most $e$. Each coefficient in the address has magnitude $15/8$, so both address bands have exact radius $\beta=45e/2$. [Exposure identity and error propagation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7356585399)

Take the first four distinct positive ordinates $\gamma_j$ and their conjugate pairs using the critical-line theorem. With positive pole $R_j=\gamma_j/\gamma_1$ and analytic multiplicity $m_j$, the finite real boundary kernel has coordinates $\sqrt{m_j}/(a-R_j),\sqrt{m_j}/(a+R_j)$ for pair $j$. In a fixed parity basis, take their difference and sum, with the ratio of the sum to the difference equal to $a/R_j$. Multiplicity cancels in normalization. A **single** preparation in pair plane $j$ is the projector $P(k_j a)$, where $k_j=1/R_j$ and $P(s)$ projects onto $(1,s)^{\mathsf T}/\sqrt{1+s^2}$. Each route can use any mixture over the four planes, and the instrument can set an effect separately in each plane. [@thm-ou-ch03-imported-rh] · [Real boundary kernel](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1) · [Zero ordinate intervals](appendix-a-transfer-spectrum.md#sec-ou-appa-finite-spectral-readings)

Let $A=u-\beta$ and $B=v+\beta$ be the nearest endpoints. If both closed bands lie in $[0,1)$ and $B<A$, the plane-$j$ difference $P(k_j A)-P(k_j B)$ has eigenvalues $\pm d_j$, where

$$
d_j=\frac{k_j(A-B)}{\sqrt{(1+k_j^2 A^2)(1+k_j^2 B^2)}}.
$$

Send each positive eigenline to the first port and its complement to the second. With $\theta=\arctan(k_ja)$ and $\mu_j=[\arctan(k_jA)+\arctan(k_jB)]/2$, the first-port probability $[1+\sin(2(\theta-\mu_j))]/2$ increases across the bands and takes $(1+d_j)/2,(1-d_j)/2$ at $A,B$, respectively. The angle gap $\arctan(k_jA)-\arctan(k_jB)$ increases with $k_j$ because $k_j^2AB<1$, so $d_4$ is smallest. Every pair of route mixtures has total variation at least $d_4$. Conversely, on the two nearest pure plane-4 states, every event of a finite positive measurement has an effect $0\le G\le I$ and a trace pairing gap of at most $d_4$. The two fixed ports therefore attain the optimum. Overlapping bands allow identical states at a common address. `NUM` Raw exposure errors of at most $10^{-5}$ and exact effect settings give $d_4\in(0.04765612,0.04765614)$. This gap compares population laws, with the exposure errors entering before detection through the preparation address.

**Exact collision with a shared effect.** If each port uses the same effect in all four registered bases, its probability depends only on the sum of the four plane matrices. Use the clean addresses and let $k=k_4$. The order $kv<ku<v<u$ makes the chords $[P(ku),P(u)]$ and $[P(kv),P(v)]$ cross inside the circle of rank-one projectors. The linear functional $P(s)\mapsto(s-a)(s-b)/(1+s^2)$ specifies exact mixtures. Use $(a,b)=(kv,v)$ to set its value to zero on the one-turn chord and $(a,b)=(ku,u)$ to set it to zero on the two-turn chord. These mixtures give the same intersection. Both use only planes 1 and 4, with about $0.23584$ and $0.49633$ on plane 1, respectively. Their summed matrices coincide, giving equal probabilities at every such port. [Optimal gap, interval calculations and exact mixtures](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7356585399)

## Sorted squared scores and a bit for both clocks crossing {#ou-waist-and-clock-sorted-fejer}

`MODEL / ARGUED` Use the [equal-length waist routes](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport) with a common initial pointer, constant speed and terminal frame. Retain the common waist-normal share $16/25$ and affinely calibrate a signed transverse component to delay centers $r,s$ for the one- and two-turn routes. Take the [first two positive ordinates](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate) $\gamma_1,\gamma_2$ and the critical-line phases from [@thm-ou-ch03-imported-rh]. Set $p=2\pi/\gamma_1,\ k=\gamma_2/\gamma_1,\ \lambda=1+k,\ r=1/[k(k+2)],\ s=\lambda r$. At physical delay $pu$ read $S_f(u)=\cos^2(\pi fu)$ for $f=1,k,\lambda$ simultaneously. The third phase is the product of the first two. Let $F_1(x),F_2(x)$ sort the three scores in ascending order at $u=r+hx,s+hx$, respectively, with $h=10^{-4}$.

Each offset $X$ has density $q=80/253$ on $(-1,1)$ and mass $m=93/506$ at each endpoint. Two clocks read $X+W_1,X+W_2$. Independently of $X$, draw independent standard Laplace noises with probability $\alpha$ and reuse one draw otherwise. Retain the bit $B$ for both clocks reaching $1$ and the sorted scores. At $X=x$, the crossing probability is $w_\alpha(x)=(1-\alpha)e^{x-1}/2+\alpha e^{2(x-1)}/4$. Each route can randomize its report using its own offset and bit with closed per-coordinate error radius $ht/2$. A common joint population law exists precisely when the trials for each bit can be coupled with $\|F_1(x)-F_2(y)\|_\infty\le ht$. Reporting the midpoint in the intersecting error boxes realizes the common law.

The identities $ks=1-kr$ and $\lambda s=1+r$ give equal center scores, with middle scores $S_k(r+hx),S_k(r-hx)$ in the two windows. The magnitude of the decreasing middle-score slope is between $4.54h$ and $4.56h$. The corresponding bounds for the first-frequency score are $2.93h,2.95h$. For $t<t_c=[S_k(r-h)-S_k(r+h)]/h$, same-sign endpoint pairs fail the middle-coordinate bound and opposite-sign pairs fail the top-coordinate bound. Consider the event that the bit is one and the report has max-norm distance at most $ht/2$ from at least one endpoint score on route two. Under every admissible reporting kernel it contains both flagged route-two atoms and excludes both route-one atoms. The probability difference is therefore at least the joint flagged endpoint demand minus the entire flagged interior capacity,

$$
\begin{aligned}
D(\alpha)&=(1-\alpha)D_0+\alpha D_1,\\
D_0&=m(1+e^{-2})/2-q(1-e^{-2})/2,\\
D_1&=m(1+e^{-4})/4-q(1-e^{-4})/8 .
\end{aligned}
$$

For a common law, exchange each endpoint and its adjacent interval of width $\delta$ with interior trials. The negative end uses $[-1+\delta,0.58]$, the positive end $[-0.58,1-\delta]$. Weight the pools separately for each bit by $w_\alpha$ or $1-w_\alpha$. Each demand must fit its pool and the total demand must fit their union. Allocate exclusive capacity first, then the overlap, and pair the unused interior at equal offsets. The slope bounds leave strict slack below $t_c$ for these pairs. When only the union capacity fails, this allocation still matches all mass except the union deficit, giving an upper bound on the minimum total variation.

`NUM` At $\alpha=0.8,t=9.096,\delta=1/4000$, all three capacity inequalities hold for both bits and the pairs can report their midpoints. At $\alpha=0.805,t=9.0965$, with $\delta=1/20000$, either flagged endpoint has enough compatible mass separately, yet the flagged endpoint atoms together exceed the entire flagged interior mass by about $0.00011821$. Thus all admissible joint report laws are distinguishable. The critical mixture is $\alpha_*=-D_0/(D_1-D_0)\in(0.80207108,0.80207110)$. For $\alpha\ge\alpha_*$ every $t<t_c$ separates the laws, including equality at the critical mixture by enlarging the atoms to sufficiently short tails to obtain a strict deficit. For $\alpha<\alpha_*$ there is strict capacity slack and a sufficiently small positive $\delta$ gives agreement at some $t<t_c$. At $\alpha=0.805$ the left limit of the minimum population total variation is $D(0.805)$. At $t_c\approx9.0966181$ the equal-offset pairs differ by at most $ht_c$ in each coordinate, so midpoint reporting reduces the distance to zero. This threshold belongs to the specified noise mixture, joint observation and closed error model. [Capacity, slopes and interval calculations](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7339688330)

## Distinguishing two routes when the phase reports reuse noisy references. {#ou-reused-noisy-reference-thresholds}

`MODEL` Use the [direct and folded routes on the actual arc body](appendix-a-arc-body-transport.md#ou-actual-body-holonomy-transport). Transport the same unit tangent in the two-dimensional section and project onto the direct route's final direction. The squared projections are $1$ and $\cos^2 J$. With absolute error below $\sin^2 J/2$, comparison with their midpoint encodes the routes as $q=0^\circ$ and $180^\circ$, respectively. The errors below act on circular angles after this encoding.

Take two pairs of critical-line zeros with positive ordinates $g<h$. Set $L=2\pi/h$, assign total mass $k=(\sqrt3\tan32.5^\circ-1)/2$ to $\pm g$, and give $\pm h$ the remaining mass, split equally within each pair. Retain the draw $\Gamma$ as $\Gamma'$ with probability $1/3$ and redraw independently otherwise. Set $X=\sin(L\Gamma/2)$ and $Y=\sin(L\Gamma'/2)$. The higher ordinate has zero response. In setting $j$ take carrier phase $c_j=\arg\mathbb E[XYe^{i\beta_j}]$, with $|\beta_j|\le30^\circ$ allowed to depend on the two draws. On division by $\mathbb E X^2$, the positive and absolute negative masses of $XY$ are $(1+k)/3$ and $k/3$. The extremes occur at $\beta_j=\pm\operatorname{sgn}(XY)30^\circ$, so $|c_j|\le32.5^\circ$ and every intermediate phase is attainable. [Classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [Carrier phase bound](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7320387184)

The two labelled settings also require $|c_1+c_2|\le15^\circ$. In setting $j$ the raw marks are $(q+c_j+u_j,q-c_j)$, with slips $|u_j|\le60^\circ$ and $|u_1-u_2|\le80^\circ$. The ideal references obey $|\delta_1|\le22.5^\circ$ and $|\delta_2-\delta_1|\le15^\circ$. Each mark can shift by up to $a$, and each reference by up to $7.5^\circ$. Subtract the noisy reference $R_j$ from both noisy marks in its setting. Report both unordered phase pairs and the signed difference $R_2-R_1$ of those same references, all modulo one turn.

`ARGUED` Matching signed differences forces the same cross-route reference offset $e$ in both settings, with a representative bounded by $|e|\le2\cdot22.5^\circ+2\cdot7.5^\circ=60^\circ$ from the two independently fitted first ideal references and their two errors. Once the references are fixed, the mark reports agree exactly when a pairing in each setting makes all circular distances at most $2a$. Shortest-arc midpoints realize equality. Write $f_j,v_j$ for the folded carrier and slip. After removing the half-turn, pairing in order gives offsets $e-(c_j-f_j)$ and $e+(c_j-f_j)+u_j-v_j$. Swapping gives $e+(c_j+f_j)+u_j$ and $e-(c_j+f_j)-v_j$.

Use degrees and put $D_j=c_j-f_j$ and $S_j=c_j+f_j$, both bounded in magnitude by $65$. Suppose all four ordinary offset magnitudes exceed $120$. The two offsets in each setting have sum $2e+u_j-v_j$ of magnitude at most $240$, so their signs differ. In an ordered setting $|e-D_j|>120$ forces $|e|>55$ and $D_j$ has sign opposite to $e$ and magnitude greater than $60$. In a swapped setting with a positive first offset, the two inequalities give $S_j>60-e$ and $S_j>60+e$. A negative first offset instead gives $-S_j>60+|e|$. Thus a swap requires $|e|<5$, ruling out mixed pairings. Two ordered settings would give $D_1,D_2$ the same sign, contradicting $|D_1+D_2|\le30$. For two swaps, $|S_1+S_2|\le30$ forces opposite signs for $S_1,S_2$. Adding the four magnitudes gives at most $2(|S_1|+|S_2|)+|u_1-u_2|+|v_1-v_2|\le420$, whereas their sum would exceed $480$. Hence one ordinary offset has magnitude at most $120$. Restoring the half-turn gives a matched circular distance of at least $60^\circ$.

With separate calibrations, both settings attain this bound with carrier phases zero. Use constant slips $+60^\circ,-60^\circ$ and ideal references $-22.5^\circ,+22.5^\circ$ on the direct and folded routes, respectively. Apply reference errors $-7.5^\circ,+7.5^\circ$. Thus both actual references on the direct route equal $-30^\circ$, and both on the folded route equal $+30^\circ$. The raw marks are $(60^\circ,0^\circ)$ and $(120^\circ,180^\circ)$. Add $30^\circ$ to each direct mark and subtract $30^\circ$ from each folded mark. Both settings then report $\{60^\circ,120^\circ\}$ and the signed reference difference is zero. The first common report occurs at $30^\circ$ of error per mark.

For shared ideal references the two reference errors of at most $7.5^\circ$ give $|e|\le15^\circ$. If the carriers and slips are shared as well, an ordered pairing has offset $e$. With two swaps put $w_j=2c_j+u_j$. The smaller offset magnitude in each setting is $\bigl||w_j|-|e|\bigr|$. For like signs $\min |w_j|\le|w_1+w_2|/2\le(30+120)/2=75$. For opposite signs $\min |w_j|\le|w_1-w_2|/2\le(130+80)/2=105$. In the setting with smaller $|w_j|$ there is therefore an offset of magnitude at most $\max(105,15)=105$, giving a matched distance of at least $75^\circ$ after the half-turn. Give both routes carriers $(32.5^\circ,-32.5^\circ)$ and slips $(40^\circ,-40^\circ)$, with both ideal references and both reference errors zero on each route. Every swapped pair is $75^\circ$ apart, so its shortest-arc midpoint realizes first contact at $a=37.5^\circ$.

A report-level error model gives the normalized marks independent radii $a+7.5^\circ$ and the signed difference its own radius $15^\circ$. With separate fits its threshold is $27.5^\circ$. For example, choose direct carriers $(-32.5^\circ,32.5^\circ)$, slips $(-45^\circ,35^\circ)$, and ideal references $(-22.5^\circ,-37.5^\circ)$, with their negatives on the fold. The matched distances are $70^\circ$ and the ideal signed differences are $-15^\circ$ and $15^\circ$, so the independent monitor can report zero for both. Achieving the same zero difference through the raw references gives distances $(85^\circ,55^\circ)$ for the ordered pairing and $(85^\circ,85^\circ)$ for the swapped pairing. Each noisy reference contributes to both the phase pair and the signed difference. [Derivation for both error models](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7320387184)

## Recovering an ordinate's sign after the prime labels are lost {#ou-prime-anonymous-ordinate-sign-calculation}

`MODEL` Use the equal-time one-turn and two-turn waist routes, with half of each pointer's squared norm in meridional memory. Read the normalized angular components as two lines with azimuths $\alpha_1,\alpha_2$. Hold one signed ordinate $\gamma$ and an unknown common phase origin $t$ fixed throughout the experiment. At each scheduled prime $p$, probe at azimuths $t+\gamma\log p+\theta_j$, where $\theta_j=0,\pi/6,\pi/3$ are settings of calibrated handedness. Keep the unordered pair of squared overlaps $\{A_j,B_j\}$ at each labelled setting and erase the prime label of the report. Classical RH gives the normalized Mellin multiplier $p^{4(\rho-1/2)}=p^{4i\gamma}$. For these waist routes the angular inner product is $47959/48841$, so at least one setting in each ideal report has an overlap gap greater than $0.16$. [Equal-time waist transport](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport) · [@thm-ou-ch03-imported-rh]

`ARGUED` Put $\bar\alpha=(\alpha_1+\alpha_2)/2$ and $q_j=e^{4i\theta_j}$. Multiplying the doubled-angle cosines gives $P_j=(2A_j-1)(2B_j-1)=\cos^2(\alpha_1-\alpha_2)-1/2+\Re(z_pq_j)/2$, where $z_p=e^{4i(t-\bar\alpha)}p^{4i\gamma}$. The three $q_j$ are roots of unity, so $z_p=(4/3)\sum_jP_j\overline{q_j}$. For any three reports, form $\mathcal T(z_1,z_2,z_3)=\frac{((z_1+z_2+z_3)/3)^3}{z_1z_2z_3}$.

Common rotation and permutation preserve $\mathcal T$. Reversing the ordinate conjugates it. The calibrated probe handedness fixes the orientation of this comparison. For unit phases the second elementary symmetric function is the product of the phases times the conjugate of their sum. If two triples have the same $\mathcal T$, a common rotation aligns their sums and products. When the sums vanish, use any cube root of the ratio of the products. The monic cubics with the phases as roots then agree.

`NUM` Use the intervals for the first two positive ordinates and their negatives as the four-entry catalogue, with scheduled primes $2,11,13,17,19$. At the first positive ordinate, $2,11,13$ give $\Im\mathcal T\approx-0.035068$. Each entry has ten prime triples, giving $600$ cross-entry comparisons. Interval bounds put every such $\mathcal T$ distance above $0.006040$. [First two positive ordinates in §C.8](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate) · [Three-phase interval calculation](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7359186456)

`ARGUED` Allow up to one whole-report replacement and absolute error at most $e=47\times10^{-6}$ in each remaining raw overlap. Clipping to $[0,1]$ bounds each $P_j$ error by $4e$. The sum of the three real errors times $q_j$ has maximum modulus $8e$ at a vertex of the error box, so the extracted phase is within chord distance $32e/3$. Fit each candidate with a single phase origin and assign at least four reports to distinct primes. Two fits share at least three reports, and their ideal phases there differ by at most $64e/3$ each. Replacing one factor at a time in the cubed mean and the conjugated product bounds the change in $\mathcal T$ by six times the largest chord discrepancy. The two fits would have $\mathcal T$ distance at most $128e=0.006016$, so only the true catalogue entry can fit.

Two reports can still agree under sign reversal. Put $w_p=e^{2i\gamma\log p}$ and $w_q=e^{2i\gamma\log q}$. Multiplying their conjugates by $w_pw_q$ interchanges the two phases. A change of common origin realizes that rotation, interchanging the complete raw reports. Thus three intact reports are necessary and sufficient for this catalogue. With a known erasure, four scheduled reports suffice. With a possible replacement, four are insufficient. Combine the two common reports with one additional report from each sign, and both signs can explain three of the four. Five scheduled reports are therefore necessary and sufficient. [Four-prime readout with labels](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-calibration-ou-right-spectral-orientations) · [Exact sign collision](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7359186456)

## Exposure design for prime clocks at two heights

The labeled four-ray readout compares the terminal pointers of the two waist routes. The fixed and rotating groups have squared transverse lengths $u$ and $v$, respectively, and the difference of the pointer projectors has squared Frobenius norm $2s^2$ with $s=6840/32761$. The six clocks use primes $2,3,5,7,11,13$. [Ray geometry and normalized gain](appendix-g-finite-clock-calibration.md#ou-two-height-prime-intensity)

<a id="ou-two-height-exposure-weights"></a>

**Which clock still leads with unequal exposure at the two heights?** `ARGUED` Use the same labeled four-ray groups and compare the two reports at the same mounting. Let $\gamma_1,\gamma_2$ be the first two positive zero ordinates and $D_0=\gamma_2-\gamma_1$ their gap. All six clocks use the same actual heights $a,b$ with gap $D=b-a$. At prime $p$ give the two heights weights $w_p,1-w_p$, keeping equal exposure between the groups and among the rays within each group. Adding the two fourth-harmonic terms gives

$$
|\nu_p|^2=1-4w_p(1-w_p)S_p(D),\qquad S_p(D)=\sin^2(2D\log p).
$$

The uniform squared gain $(1-|\nu_p|)/8$ increases strictly with $4w_p(1-w_p)S_p(D)$. For the specified pointers on the equatorial design, the fixed group adds the same constant at every prime, so the two comparisons give the same ranking. When the clocks all use one weight $0<w<1$, the ranking at a given gap is preserved. At $w=0$ or $1$, every clock sees a single height and its clock contribution vanishes.

`CERT` Suppose each clock can independently take $|w_p-1/2|\le\eta$, with $0\le\eta\le1/2$. Clock $11$ is weakest at an endpoint of the weight interval, while a competitor is strongest at equal exposure. At $D_0$ the strongest competitor is clock $7$. Thus $11$ leads uniquely for every admissible assignment exactly when $(1-4\eta^2)S_{11}(D_0)>S_7(D_0)$, or $\eta<r(D_0)$, where

$$
r(D)=\tfrac12\sqrt{1-S_7(D)/S_{11}(D)},\qquad r(D_0)\approx0.045360708.
$$

At equality, $w_{11}=1/2+r(D_0)$ and $w_7=1/2$ give an exact tie. A larger radius allows $7$ to overtake $11$. If each height may also depart from its true value by $0.005$, the shared gap lies in $[D_0-0.01,D_0+0.01]$. Throughout that interval $11$ leads at equal exposure, $7$ remains the strongest competitor, and $S_7/S_{11}$ strictly decreases. The sharp radius is therefore $r(D_0-0.01)\approx0.030763532$. The tie is attained by taking $a=\gamma_1+0.005$ and $b=\gamma_2-0.005$, with an endpoint weight for $11$ and equal exposure for $7$ at this gap. These bounds concern exposure fractions and heights. The weighted Euclidean radius in the ray calibration concerns errors on the raw intensities. [Equal-exposure gap certificate](https://github.com/the-omega-institute/trureturing/issues/39171#issuecomment-7389119850) · [Weight thresholds and 32 Arb intervals covering the gap range](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7389433954) · [Pinned source of the interval calculation](https://github.com/the-omega-institute/trureturing-books/blob/8619709aecd330cef470e3327aaa768146062518/books/omega-unification/en/appendix-g-fixed-clock-shutters.md#ou-two-height-exposure-weight-arb)

<a id="ou-two-height-exposure-weight-arb"></a>

**Interval calculation for the two exposure-weight radii.** The calculation uses python-flint with 192-bit Arb balls for the first two positive ordinates. Its 32 closed intervals cover the allowed height gaps. On each interval it compares all six strengths and checks that the numerator of the derivative of $S_7/S_{11}$ is negative. The two printed radii are evaluated at the measured gap and at the left endpoint of the allowed range.

```python
from flint import acb, arb, ctx

ctx.prec = 192
primes = (2, 3, 5, 7, 11, 13)
first, second = acb.zeta_zeros(1, 2)
gap = second.imag - first.imag
frequency = {p: 2 * arb(p).log() for p in primes}


def strength(p, d):
    return (frequency[p] * d).sin() ** 2


def slope(p, d):
    return frequency[p] * (2 * frequency[p] * d).sin()


def radius(d):
    return (1 - strength(7, d) / strength(11, d)).sqrt() / 2


for index in range(32):
    center = gap + arb(2 * index + 1 - 32) / 3200
    cell = center + arb(0, arb(1) / 3200)
    assert strength(11, cell) > strength(7, cell)
    assert all(strength(7, cell) > strength(p, cell)
               for p in primes if p not in (7, 11))
    numerator = slope(7, cell) * strength(11, cell) - strength(7, cell) * slope(11, cell)
    assert numerator < 0

for d in (gap, gap - arb(1) / 100):
    print(radius(d).str(27))
```

<a id="ou-two-height-exposure-allocation"></a>

**How should exposure be allocated before the heights are known more precisely?** `MODEL / ARGUED` Now allow $|a-\gamma_1|,|b-\gamma_2|\le1/5$, with the same actual pair of heights for all six clocks. Before observing the heights choose fractions $\lambda_p\ge0$ with $\sum_p\lambda_p=1$, and give the heights equal exposure within each clock. Compare the two specified pointers at the same mounting, retain the prime, height, group and ray labels, and square each intensity difference before averaging by exposure. With independent azimuths each clock can reach its own worst angle simultaneously. The least normalized mean-square separation over the mounting angles is $u^2s^2/4+v^2F$, where

$$
F=\sum_p\lambda_p\frac{1-|\cos(2D\log p)|}{8},\qquad |D-D_0|\le 2/5.
$$

`CERT` For each prime take the integer $k$ nearest to $2D_0\log p/\pi$. The gap $D=k\pi/(2\log p)$ is admissible and makes that clock's contribution exactly zero. With a single clock the rotating group contributes zero at that gap. The fixed group still distinguishes the two pointers if $u>0$. Optimizing continuous fractions for the worst gap gives a guaranteed clock contribution in $(0.03240013833,0.03240013834)$. In prime order $2,3,5,7,11,13$, the allocation $(0,0.18934906477122,0.38615841660452,0.33785240277245,0,0.08664011585181)$ certifies the lower bound. Outward-rounded bounds cover 66 closed intervals, using tangent bounds from convexity where needed on intervals of fixed cosine sign. For the upper bound a weighted average over two admissible gaps lies below the upper endpoint for every prime, hence so does the worst-gap value for any allocation. [Interval certificate for continuous allocations](https://github.com/the-omega-institute/trureturing/issues/39171#issuecomment-7389463439)

`CERT` If each selected clock gets one equal exposure block, the six clocks offer $63$ nonempty subsets. The unique optimum is $\{3,5,7,13\}$ with a quarter of the exposure each, and its worst clock contribution lies in $(0.02874892758,0.02874892759)$. The lower bound covers 37 closed intervals. Each of the other $62$ subsets has an admissible rational gap offset at which its contribution falls below $0.025918$. Each clock uses two heights and two groups of four rays per height, so four clocks require $64$ labeled scalar intensity readings per route. [Interval certificate for equal exposure blocks](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7389677782)

`ARGUED` If all clocks share one unknown azimuth, all fourth harmonics rotate together. Sum the weighted complex phases first and then minimize over that azimuth to get the clock contribution $(1-|M|)/8$, where

$$
M=\sum_p\frac{\lambda_p}{2}\bigl(e^{4ia\log p}+e^{4ib\log p}\bigr).
$$

The complex phases can cancel, making $|M|$ smaller than the weighted sum of the individual magnitudes. Relative phases between primes depend on both absolute heights, so the minimum now ranges over the full square of height errors. `CERT` The best guarantee over continuous allocations lies in $(0.12016313,0.12016315)$. In the same prime order, the allocation $(0.24796724,0.35690844,0.09734771,0.20235850,0,0.09541811)$ certifies the lower bound. The certificate encloses $|M|^2$ for that allocation over rectangles and uses five weighted projections at four admissible height pairs to give an upper bound valid for every allocation. Two distinct unit projection directions are used at the height-error pair $(1/5,1/5)$. All three intervals measure the normalized clock contribution for these two pointers. To recover the full mean-square separation, multiply the contribution by $v^2$, add the fixed term $u^2s^2/4$, and multiply by $2s^2$. [Rectangular enclosures and projection certificate for a common azimuth](https://github.com/the-omega-institute/trureturing/issues/39171#issuecomment-7389590743)

## Paired phases after erasing one prime label {#ou-prime-erasure-paired-window-phases}

**MODEL / ARGUED / CERT.** Draw one height per record and use it for both a positive and a negative exposure. The two preparations share the same eight actual positive zero ordinates, initially with equal weights. Each window has lower and upper edges $\ell,u$ within $10^{-6}$ of the nominal $14.134038,37.586865$. Write $C(x)=\max(0,\min(1,x))$ and $h=0.001$. The transmission is $C((\gamma-\ell+h)/(2h))C((u-\gamma+h)/(2h))$. Hold the settings fixed within each preparation. Normalize the single transmission and the pointwise product of three to get the height laws $P,Q$. Random shutters implement the product when they are conditionally independent given the height. Zeros $2$ through $5$ pass fully, $7$ and $8$ are rejected, and the ramps weight $1$ and $6$. [Eight zero enclosures](appendix-a-transfer-spectrum.md#sec-ou-appa-finite-spectral-readings) · [@thm-ou-ch03-imported-rh]

Use the equal-length rational routes with common endpoints on the round waist, choosing the second one-turn corner. Begin with the same unit tangent pointer and transport it by the Levi–Civita connection. Register the one-turn arrival pointer as the external reference, with the relative transport angle $\delta$ oriented so that $e^{i\delta}=(47959+9240i)/48841$. In an ultrastatic product spacetime and at the same constant subluminal speed with zero dwell at turns, both routes also have equal coordinate and proper times. On each arm, take the absolute differences $b_0,b_1$ of complementary squared projections at analyzer axes $0,\pi/8$. A planar unit pointer at angle $\phi$ gives $b_\alpha=|\cos(2\phi-2\alpha)|$, hence $(2b_0^2-1)+i(2b_1^2-1)=e^{4i\phi}$. Dividing the route arm's fourth phase by the reference arm's cancels their common installation angle. [Terminal transport on the rational waist routes](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport) · [Complementary projection identities](lean:D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities)

Given the erased label from $\{2,5,13\}$, assign the survivors $p<q$ to the route and reference arms, respectively. Put $c=25.8604515$, $A=\log(q/p)/8$ and $B=\log(pq)/8$. For sign $\sigma=\pm1$ the respective arm increments are $-\sigma(\lambda_\sigma+d_\sigma)(\gamma-c)\log p/32$ and $-\sigma(\lambda_\sigma-d_\sigma)(\gamma-c)\log q/32$, with $|\lambda_\sigma-1|\le k=0.0125$ and $|d_\sigma|\le D$. Subtracting and multiplying by four gives the relative phase increment $\sigma(A\lambda_\sigma-Bd_\sigma)(\gamma-c)$. Each ratio allows a further angular error of at most $\eta\in[0,0.01]$ radians. Gains and errors may vary by preparation, height, and exposure sign, with randomization conditional on height. Keep both ratios from the same draw as an unordered pair.

Put $L=(1-k)A-BD$, $U=(1+k)A+BD$, and $m_i=|\gamma_i-c|$. In the parameter range below, each pair has opposite signed deviations from its route's zero-detuning phase before wrapping, with magnitudes independently selectable in $[Lm_i-\eta,Um_i+\eta]$. With $2$ erased, if $Um_3+\eta<Lm_4-\eta$, the event that both phases are within circular distance $Um_3+\eta$ of the route center selects exactly the third zero. Its probability gives the total variation lower bound $Q_3-P_3$. The first contact of bands $3$ and $4$ satisfies $Um_3+\eta=Lm_4-\eta$, or

$$
D_*=\frac{A((m_4-m_3)/(m_4+m_3)-k)-2\eta/(m_4+m_3)}{B}.
$$

For $0.12\le D<D_*$ the bound is attained for any fixed window settings. Write $a=Q_3-P_3$. The four interior heights each lack mass $a$, and the two edges have total surplus $4a$. Each edge retains its mass in $Q$ and sends its surplus to heights $2,4,5$ in proportions $1:2:1$. Each transfer can report a symmetric phase pair chosen in the overlap of the two bands. Height $4$ sends mass $a$ of its own to height $3$. Below contact only this transfer requires different reports, making the minimum total variation exactly $a\ge0.01629951$. At contact it too can use a common report, and the one-window and three-window preparations first admit the same population law on a fixed route. The threshold $D_*$ is about $0.15419766$ at $\eta=0$ and $0.14711808$ at $\eta=0.01$. The respective bounds over the entire ordinate box are $(0.15419755,0.15419777)$ and $(0.14711798,0.14711817)$. If $5$ or $13$ is erased, the band for the third zero stays isolated through $D=0.155$.

With the registered external reference, the route centers differ by $4\delta\in(0.76,0.77)$ radians. Through $D=0.155$, both phases at the third zero are within $0.27$ radians of their own center. For a report from the other route to put both opposite signed deviations in this neighborhood, one deviation would have to wrap by an amount exceeding $2\pi-0.77-0.27$, above the allowed magnitude bound $3.6$. The two routes therefore still have distinct population laws. A reference transported with each route cancels the transport angle difference at common clock settings. [Phase-band contact, mass coupling, and rational enclosures](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7359692392)

## Height-independent angle errors and shared window edges {#ou-shared-edge-paired-phase-laws}

**MODEL / ARGUED / CERT.** Use the same round waist routes, window setting ranges, and height laws $P,Q$ for one and three windows. Each record again reads two relative fourth phases at one sampled height. Here the laboratory calibrates the slopes to $+s,-s$, with $s\in[0.045,0.055]$ and $|\mu-(\gamma_1+\gamma_6)/2|\le0.001$. After common centering the clean angles are $d_j\pm s(\gamma-\mu)$, with $d_P=-d,d_Q=d$. A fixed one-turn terminal reference gives $d=2\delta$, and a reference transported with each route gives $d=0$. In the error ranges used here, the principal angles of both records admit a common real-valued lift. Each route can choose its own pair of exchangeable additive errors $(E_1,E_2)$, independent of the drawn height, with $|E_i|\le\eta$. Let $X_j$ be $s(\gamma-\mu)$ with an independent fair sign and set $\Delta=\operatorname{Var}(X_P)-\operatorname{Var}(X_Q)>0$. Require $|\operatorname{Cov}(E_1,E_2)|\le\Delta/2$.

The unordered record is equivalent to the joint law of its midpoint $S=d_j+(E_1+E_2)/2$ and absolute half-difference $W=|X_j+Z|$, with $Z=(E_1-E_2)/2$. Exchangeability makes $Z$ symmetric conditional on $S$, so a fair sign in the definition of $X_j$ gives the same law. The error box is equivalent to $|S-d_j|+|Z|\le\eta$, and the error covariance is $\operatorname{Var}(S)-\mathbb E Z^2$.

Set $R=(\gamma_6-\gamma_1)/2$ and let $F_j(t)=\mathbb E\cos(tX_j/s)$ be the clean spectral cosine transform. At $t=n\pi/(2R)$ for odd $n$, the equal-weight sum of the edge cosines vanishes because $\cos(Rt)=0$. This leaves the controlled edge imbalance and the four common interior contributions. For every midpoint event $H$, the restricted observed transform factors as $F_j(t)\mathbb E_j[1_H\cos(tZ/s)]$. The odd modes constrain the support of the difference error conditional on the midpoint, while three zeros of $F_P$ where $F_Q$ is nonzero constrain $\mathbb E_Q Z^2$. Combining these bounds with the error box and covariance bound shows that equal laws require $\eta>d+18.75s$. For $\eta\le d+18.5s$, the population total variation exceeds $1.23\times10^{-7}$ with the fixed reference and $4.53\times10^{-7}$ with transported references. Total variation here is the supremum of the absolute differences of event probabilities.

For a rational nominal example, use the centers of the eight enclosures, the nominal windows, $s=0.05$, and $\mu=(\gamma_1+\gamma_6)/2$. The raw mass at either edge is $0.8435$ for one window and $0.8435^3$ for three. At the odd modes where the edge cosine sum cancels, the interior cosine sum can vanish only when the mode number is a multiple of $19\cdot137143$. The resulting periodicity gives a stronger lower bound on the conditional difference-error support under equality. To construct equal laws, draw $Z$ on each route from the other route's $X$ law. Use the same midpoint law $S=\pm\sqrt{(\operatorname{Var}(X_P)+\operatorname{Var}(X_Q))/2}$ with equal probabilities, independent of $Z$ and the height. Both absolute half-differences are the absolute value of the same convolution, and the error covariances are $\Delta/2,-\Delta/2$, respectively. The construction uses the error cap $d+sR+\sqrt{(\operatorname{Var}(X_P)+\operatorname{Var}(X_Q))/2}$, about $d+0.952858$ radians. The infimum cap for equality in this nominal calibration lies in $d+(0.9407,0.95286)$ radians. Its exact value remains open. [Odd modes, three-zero certificate, and nominal convolution](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7364403886)

**The role of the common zeros (ARGUED).** In a synthetic counterexample take $s=1,d=0$. Form each clean half-difference law by convolving the uniform law on $\{-1,1\}$ with a law on $\{-2,0,2\}$. The two latter laws have weights $(1/6,2/3,1/6)$ and $(1/12,5/6,1/12)$. Use a common independent midpoint $S=\pm1$ with equal probabilities, and swap these two three-point laws to supply the routes' difference errors. The unordered reports then have exactly equal laws. The clean edge radius is $3$, the difference-error radius is $2$, and the error covariances are $\pm1/3$. A support bound from the shared edges thus also needs the condition on common zeros. [Rational example and Fourier condition](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7364403886)

## Observation windows and path length on the antipodal heat bridge

The fixed shutters first compare the endpoints of arc pairs. Apply an observation window to random paths joining antipodes, and its reading also depends on when the path is sampled.

<a id="mirror-arc-antipodal-heat-bridge-observer-window"></a>

**For a path integral between antipodal poles, what share of paths passes through a chosen midpoint window?** `MODEL` Choose a normalized Euclidean-time model. On the unit sphere let $K_t$ be the heat kernel for $\partial_t K=\Delta K$, of integral one against area. Condition the diffusion to travel from $p$ to $-p$ in time $2t$. Write $z$ for the midpoint, $\theta$ for its angular distance from $p$, and $\phi$ for its azimuth. This is a Brownian bridge. Its probability of passing a midpoint window $E$ is

$$
\frac{\int_E K_t(p,z)K_t(z,-p)\,dS_z}{K_{2t}(p,-p)} .
$$

For $E=S^2$ the heat semigroup composition law gives exactly one. It specifies the midpoint measure and both segment weights at each positive time. Diffusion time is an external parameter in this experiment. [Heat kernels and Brownian bridges near the cut locus](https://arxiv.org/abs/math/0605700)

`ARGUED` Both kernels depend only on $\theta$. Thus $\phi$ is uniform at every $t>0$ and independent of $\theta$. An azimuthal window of width $a$ receives exactly $a/(2\pi)$. The equator itself has area zero, so at finite time the probability of an exactly equatorial midpoint, perpendicular to both poles, is zero. As $t\downarrow0$, the transverse displacement $(\theta-\pi/2)/\sqrt t$ converges in distribution to a standard normal. Imposing the additional band $|\theta-\pi/2|\le b\sqrt t$ therefore retains a limiting fraction $(a/2\pi)\operatorname{erf}(b/\sqrt2)$ for $0\le a\le2\pi,\ b\ge0$.

In a fixed narrow neighborhood of the equator each leg stays away from its own cut point. The single-leg kernel has leading term $(4\pi t)^{-1}\exp(-r^2/(4t))\sqrt{r/\sin r}$ with uniform relative error $O(t)$. Use $r=\theta,\pi-\theta$ for the two legs and multiply by the area element $\sin\theta\,d\theta\,d\phi$. The resulting leading density is proportional to

$$
\sqrt{\theta(\pi-\theta)}\,e^{-\pi^2/(8t)}
\exp\!\left(-\frac{(\theta-\pi/2)^2}{2t}\right)d\theta\,d\phi .
$$

Outside this neighborhood the sum of the squared leg distances is strictly larger than $\pi^2/2$. The uniform logarithmic small-time heat kernel estimate on the compact sphere gives faster exponential decay there. Normalization yields the Gaussian limit. Retaining the kernel factors $(4\pi t)^{-2}$, the azimuth integral $2\pi$ and the transverse Gaussian integral, and writing $s=2t$, also gives $K_s(p,-p)\sim(\sqrt\pi/4)s^{-3/2}e^{-\pi^2/(4s)}$. Equal-length minimizing meridians fill every azimuth, while the finite-time measure includes paths away from those meridians. A real-time coherent amplitude requires a phase dynamics and an observation rule.

<a id="mirror-arc-heat-bridge-hopf-window-moments"></a>

**Which part of a spinor phase survives a window on a pole-to-pole journey?** `MODEL` Equip the [spherical heat bridge](#mirror-arc-antipodal-heat-bridge-observer-window) with the Hopf geometry of §38.18. For a unit spinor $(z_1,z_2)\in S^3$ use sphere coordinates $x+iy=2\bar z_1z_2$ and $z=|z_1|^2-|z_2|^2$. Start with $(1,0)$ over the north pole and take $(0,1)$ as the reference over the south pole. Lift the whole path horizontally for the standard connection $\operatorname{Im}(\bar z_1\,dz_1+\bar z_2\,dz_2)=0$, using Stratonovich differentials along the diffusion. Write the terminal spinor as $(0,U)$ with $|U|=1$. Let $\theta,\phi$ be the colatitude and azimuth at the midpoint. At positive time the midpoint hits a pole with probability zero. [Horizontal lifts of Brownian motion and Hopf fibrations](https://arxiv.org/abs/1602.06470)

`ARGUED` The spinor map $(z_1,z_2)\mapsto(z_1,e^{i\alpha}z_2)$ lifts a rotation about the polar axis by $\alpha$. It fixes the starting spinor, preserves the connection and the bridge law, and sends $(\phi,U)$ to $(\phi+\alpha,e^{i\alpha}U)$. Thus $U$ is uniform on the unit circle. Set $D=Ue^{-i\phi}$. The pair $(D,\theta)$ is invariant. Averaging over polar rotations shows that $\phi$ is independent of $(D,\theta)$. For a colatitude window $B$, an azimuth window $W$ and any integer $m$ this gives

$$
\mathbb E[U^m\mathbf{1}_{\theta\in B}\mathbf{1}_{\phi\in W}]
=\mathbb E[D^m\mathbf{1}_{\theta\in B}]\,\frac{1}{2\pi}\int_W e^{imv}\,dv .
$$

A full azimuth window removes every nonzero harmonic from the mean. With positive acceptance probability the first moment conditioned on $B$ and a half-circle centered at zero is $(2/\pi)\mathbb E[D\mid\theta\in B]$. A window invariant under quarter turns retains only harmonics divisible by four. A smooth meridian provides a calibration. Its horizontal lift is $(\cos(s/2),e^{i\phi}\sin(s/2))$, where $s$ is arclength from the north pole. Splitting this meridian at the equator gives the same $D=1$. On a random bridge the factor $\mathbb E[D^m\mid\theta\in B]$ still depends on transport along both legs. This geometrical window factor can be reproduced within the model. A physical phase readout also requires a reference.

<a id="mirror-arc-heat-bridge-rational-window-numbers"></a>

**If an observer window is specified by rational coordinates, how far is the finite-time reading from its Gaussian approximation?** `MODEL` Give each leg of the [antipodal heat bridge](#mirror-arc-antipodal-heat-bridge-observer-window) time $t$ and retain all azimuths with $|p\cdot z|\le h$. Take $t=1/k^2,\ h=1/k$. This is a rational threshold in $x=p\cdot z$, with angular half-width $\arcsin h$.

`ARGUED` Write $F_t(x)=\sum_{\ell\ge0}(2\ell+1)e^{-t\ell(\ell+1)}P_\ell(x)$ for Legendre polynomials $P_\ell$. The kernel composition law and $dS=d\phi\,dx$ give the window probability

$$
\Pr_t(|p\cdot z|\le h)=\frac{\int_{-h}^{h}F_t(x)F_t(-x)\,dx}{2F_{2t}(-1)}.
$$

The four entries below are rounded to eight decimal places.

| $k$ | 2 | 4 | 8 | 12 |
| --- | ---: | ---: | ---: | ---: |
| Window probability | 0.73238011 | 0.69413530 | 0.68549881 | 0.68393392 |

Use 400-bit ball arithmetic and the three-term Legendre recurrence to form the finite polynomial $S_L$, then evaluate a primitive of the product at $\pm h$. The four cutoffs are $45,45,128,288$. Since $|P_\ell|\le1$, put $r=(2L+5)e^{-2t(L+2)}/(2L+3)<1$. The tail is bounded by $R=(2L+3)e^{-t(L+1)(L+2)}/(1-r)$. With $M$ the sum of the first $L+1$ positive coefficients, the numerator error is at most $2hR(2M+R)$. Apply the same tail bound at $2t$ and multiply by two for the denominator.

For fixed $b>0$ put $h=b\sqrt t$ and write $\varphi$ for the standard normal density. The leading correction is

$$
\Pr_t(|p\cdot z|\le b\sqrt t)
=\operatorname{erf}(b/\sqrt2)+2b\varphi(b)\left(\frac{b^2}{6}+\frac2{\pi^2}\right)t+O_b(t^2).
$$

Indeed the density of the scaled latitude $s=(\theta-\pi/2)/\sqrt t$ contains the factor $\sqrt{\theta(\pi-\theta)}=(\pi/2)(1-2ts^2/\pi^2+O(t^2s^4))$. The next single-leg heat coefficient is smooth in an equatorial neighborhood. The sum of the coefficients from the two legs is even across the equator. Its constant part cancels in normalization and its varying contribution starts at order $t^2s^2$. The first relative density correction after normalization is $2(1-s^2)t/\pi^2$. Gaussian tails and the exponential heat-kernel bound away from the equator allow termwise integration. The aperture itself gives $\arcsin(b\sqrt t)/\sqrt t=b+b^3t/6+O_b(t^2)$. Combining the two terms gives the formula.

<a id="mirror-arc-heat-bridge-linear-sum-condition"></a>

**How much can two linear expansions of the same [antipodal heat response](#mirror-arc-antipodal-heat-bridge-observer-window) amplify computational errors?** `MODEL` Fix total diffusion time $s>0$. For an absolutely convergent real series $\sum_j a_j$ with nonzero sum, let every term carry an independently selectable relative error of magnitude at most $\epsilon$. The largest relative output error is exactly $\epsilon\sum_j|a_j|/|\sum_j a_j|$, attained by making the additive perturbations have the same sign. This models separate termwise rounding or calibration errors. Physical preparations that correlate the errors require their own error model.

`ARGUED` The antipodal heat kernel has a spherical-harmonic expansion and a Poisson-dual expansion,

$$
\begin{aligned}
K_s(p,-p)&=\frac1{4\pi}\sum_{\ell\ge0}(2\ell+1)(-1)^\ell e^{-s\ell(\ell+1)}\\
&=\frac{\sqrt\pi\,e^{s/4}}{4s^{3/2}}
  \sum_{j\ge0}(-1)^j(2j+1)e^{-(2j+1)^2\pi^2/(4s)} .
\end{aligned}
$$

The first uses multiplicity $2\ell+1$ and antipodal parity. For the second define the half-integer sum $\Theta(t)=\sum_{n\in\mathbb Z}e^{-s(n+1/2)^2}e^{i(n+1/2)t}$. The spectral expression is $-e^{s/4}\Theta'(\pi)/(4\pi)$. Poisson summation gives $\Theta(t)=\sqrt{\pi/s}\sum_{k\in\mathbb Z}(-1)^k e^{-(t-2\pi k)^2/(4s)}$. Differentiate at $\pi$ and pair $k=-j$ with $k=1+j$ to obtain the second line. Both formulas give the same value at every $s>0$.

Taking absolute values in the first sum gives the diagonal kernel $K_s(p,p)\sim1/(4\pi s)$. Thus its short-time amplification factor is

$$
\frac{K_s(p,p)}{K_s(p,-p)}\sim\frac{\sqrt s}{\pi^{3/2}}e^{\pi^2/(4s)} .
$$

After removing the common prefactor in the dual sum, the second term has magnitude $3e^{-2\pi^2/s}$ relative to the first. The remaining terms start at $5e^{-6\pi^2/s}$. With the common prefactor treated as exact, the dual amplification is $1+6e^{-2\pi^2/s}+O(e^{-4\pi^2/s})$. At $s=1/5$ the kernel is approximately $0.0000228450053$ and the first termwise readout has amplification about $18626$. The travel time, endpoints and kernel agree in both calculations. Which quantities the instrument perturbs independently accounts for the difference.

<a id="mirror-arc-heat-bridge-tilted-endpoint-window"></a>

**Near the antipode, on what scale do distinct meridians begin to receive different path weights?** `MODEL` Fix the starting point at the north pole $p$ in the [spherical heat bridge](#mirror-arc-antipodal-heat-bridge-observer-window). Move the south endpoint toward the north along azimuth $\phi=0$ by an angle $\delta=\kappa t$, with $\kappa\ge0$ fixed and diffusion time $t$ on each leg. Keep the north-referenced midpoint coordinates $\theta,\phi$. This changes the physical endpoint. Rotating only the azimuth scale with both poles fixed preserves the original uniform azimuth law.

`ARGUED` As $t\downarrow0$, the midpoint variables $s=(\theta-\pi/2)/\sqrt t$ and $\phi$ converge jointly to independent variables. The first is standard normal and the second has density on $[0,2\pi)$ given by

$$
\frac{\exp(h\cos\phi)}{\int_0^{2\pi}\exp(h\cos v)\,dv},\qquad h=\pi\kappa/4.
$$

Indeed, the second-leg distance $r$ satisfies $\cos r=-\cos\theta\cos\delta+\sin\theta\sin\delta\cos\phi$. In a fixed equatorial neighborhood this gives $r=\pi-\theta-\delta\cos\phi+O(\delta^2)$ uniformly in $\theta,\phi$. Relative to the antipodal experiment the heat-kernel product gains $(\pi-\theta)\delta\cos\phi/(2t)+O(\delta^2/t)$ in its exponent, while the ratio of the local volume factors tends to one. Substitute $\theta=\pi/2+\sqrt t\,s$. The added exponent tends to $h\cos\phi$ for bounded $s$. It remains uniformly bounded throughout the equatorial neighborhood, so the Gaussian tail bound still applies to the integral. The action gap outside the neighborhood stays positive under the small endpoint displacement. Normalization now gives the joint distribution.

Take equally narrow windows centered at the forward and backward azimuths. First take the short-time limit above and then shrink their common width to zero. The forward-to-backward window probability ratio tends to $e^{2h}$. For example, choosing $\delta=(2\log3/\pi)t$ gives ratio three while the transverse fluctuation scale remains $\sqrt t$. Endpoint changes of order $t$ can therefore redistribute azimuthal weight substantially while the typical midpoint latitude displacement is of order $\sqrt t$.

<a id="mirror-arc-heat-bridge-mesh-clock-and-length"></a>

**With the duration fixed, what length do we read when every interval is cut in half again?** `MODEL` Fix the total diffusion time $T$ on the [pole-to-pole heat bridge](#mirror-arc-antipodal-heat-bridge-observer-window), and take $N=2^k$ equal intervals of length $\delta=T/N$. Measure the three-dimensional chords $d_j=|X_{j\delta}-X_{(j-1)\delta}|$ between successive observations. Put $L_N=\sum_j d_j$ and $V_N=\sum_j d_j^2$. Use the unit sphere and generator $\Delta$. Repeated composition by the heat semigroup gives the same endpoint kernel at every mesh.

`ARGUED` Almost surely along the dyadic meshes,

$$
\frac{L_N}{\sqrt N}\longrightarrow\sqrt{\pi T},\qquad V_N\longrightarrow4T .
$$

First leave the endpoint free. Spherical symmetry makes the conditional law of a step's scalar chord length independent of its starting position. The chord lengths at a fixed step size are therefore independent and identically distributed. For a single chord $D$ let $z=1-D^2/2$. The first two zonal harmonics give $\mathbb Ez=e^{-2\delta}$ and $\mathbb Ez^2=(1+2e^{-6\delta})/3$. Thus $\mathbb ED^2=4\delta+O(\delta^2)$ and $\mathbb ED^4=O(\delta^2)$. The short-time tangent Gaussian for displacement divided by $\sqrt\delta$ has variance two per coordinate, giving $\mathbb ED/\sqrt\delta\to\sqrt\pi$ by the second-moment bound. The variances of the two normalized readings above are both $O_T(1/N)$. Chebyshev and Borel–Cantelli give the limits along $N=2^k$. The first half of the bridge is absolutely continuous with respect to the diffusion from its starting pole. The reversed second half has the same property at the other pole. Adding the two half-interval results proves the claims. [Spherical Brownian motion and its projected diffusion equation](https://arxiv.org/abs/1806.00266)

A constant-speed meridian of the same duration has $d_j=2\sin(\pi/(2N))$, hence $L_N\to\pi$ and $V_N\to0$. The heat bridge almost surely has infinite curve length and a fixed squared-displacement reading $4T$. On this compact space, integrating over the intermediate point gives a precise equality between one propagation and two successive propagations. A comparison of geometric lengths or physical clock rates requires its own observable.

<a id="separation-loss-with-fixed-shutters"></a>

<a id="fixed-time-observations-with-shutters-and-bridges"></a>

Fix the observation time. The following experiments compare a window crossing, a transported phase and a returning frame. Each records a different quantity.

## Midpoint and two-window probabilities

<a id="mirror-arc-heat-bridge-two-observer-cuts"></a>

**If two octant azimuth windows open successively on one path, is the second cut equivalent to an independent draw?** `MODEL` Start the [antipodal heat bridge](#mirror-arc-antipodal-heat-bridge-observer-window) at the north pole and end it at the south pole. Give it total diffusion time $T$ and generator $\Delta$. Observe at fixed times $\lambda T,\mu T$ with $0<\lambda<\mu<1$. Write the respective north-referenced coordinates as $(\theta_1,\phi_1),(\theta_2,\phi_2)$. Use the meridian planes $x=0$ and $y=0$, accepting $x,y>0$ and allowing either sign of $z$. This selects a common azimuth sector of width $\pi/2$. [The three cutting planes of §30.7](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md?plain=1#L39-L46) By the heat semigroup the joint area density of the observation points is proportional to the product of three leg kernels. Polar rotations make $\phi_1$ exactly uniform and independent of both colatitudes and the relative azimuth $\Delta\phi=\arg e^{i(\phi_2-\phi_1)}$.

`ARGUED` Set $a=\pi\lambda,\ b=\pi\mu$. As $T\downarrow0$, the two observations concentrate on a single constant-speed meridian, near colatitudes $a,b$. More precisely, divide each of $\theta_1-a,\theta_2-b,\Delta\phi$ by $\sqrt T$. The limit is centered Gaussian. The first two readings have covariance $2(\min(u,v)-uv)$ at $u,v\in\{\lambda,\mu\}$. The third is independent of them and has variance

$$
\frac{2}{\pi}\bigl(\cot a-\cot b\bigr).
$$

To check the constant, the middle distance $r$ satisfies $\cos r=\cos(\theta_2-\theta_1)-\sin\theta_1\sin\theta_2(1-\cos\Delta\phi)$. The quadratic coefficient of the relative angle in $r^2$ is therefore $(b-a)\sin a\sin b/\sin(b-a)$. Multiply by the middle heat exponent coefficient $1/[4T(\mu-\lambda)]$ to recover the stated variance. With colatitude deviations $\sqrt T\,x,\sqrt T\,y$ the three legs give the radial quadratic term $[x^2/\lambda+(y-x)^2/(\mu-\lambda)+y^2/(1-\mu)]/4$, yielding the covariance above. All three minimizing subarcs lie off their respective cut loci. The heat prefactors are smooth in a tube about the minimizing family, and a closed set away from it has a positive energy gap. These expansions therefore determine the normalized limit.

For $\lambda=1/3,\ \mu=2/3$, the scaled relative azimuth has limiting variance $4/(\pi\sqrt3)$. If both windows accept the same quarter sector, the probability of passing both tends to $1/4$. Sampling each observation on a separately prepared independent bridge gives the product $1/16$ at every $T>0$. This protocol measures the memory of path direction retained across two cuts.

## Hopf phase at a fixed time

<a id="mirror-arc-heat-bridge-hopf-equator-charge"></a>

**With the midpoint and its azimuth fixed on the equator, how much spinor coherence survives the passage from pole to equator and equator to opposite pole?** `MODEL` Use the [north-to-south Hopf transport](#mirror-arc-heat-bridge-hopf-window-moments). Let $F_m(t,\theta)$ be the conditional moment of the meridian-relative phase $D$ to order $m$, using the continuous version given by transition densities for $0<\theta<\pi$. Each leg takes diffusion time $t$ for the generator $\Delta$ on the unit sphere. The north meridian section has connection $A_N=\sin^2(\theta/2)\,d\phi$. At fiber frequency $m$ the horizontal heat operator acting on the axisymmetric kernel from the north pole reduces to

$$
L_m=\partial_\theta^2+\cot\theta\,\partial_\theta-\frac{m^2}{4}\tan^2(\theta/2).
$$

Let $k_m(t,r)$ denote its kernel from the north pole with respect to spherical area. Then $k_0$ is the ordinary spherical heat kernel. Reading the second leg backwards in the south gauge gives the same potential at distance $\pi-\theta$. The meridian factor from the change of gauge has already been removed in $D=Ue^{-i\phi}$. The two legs are independent given their midpoint and the radial kernels are real. Hence

$$
F_m(t,\theta)=
\frac{k_m(t,\theta) k_m(t,\pi-\theta)}{k_0(t,\theta)k_0(t,\pi-\theta)}.
$$

By Feynman–Kac each leg ratio is the bridge average of the exponential of minus the integrated killing potential. Each factor lies strictly between zero and one for $m\ne0$ at positive time.

`ARGUED` The shortest arc from either pole to the equatorial midpoint is unique. The first transport correction to the heat kernel ratio is a loss of $t$ times the mean potential along that constant-speed arc. At general polar distance $r<\pi$ the mean is $\frac{m^2}{4}\int_0^1\tan^2(ur/2)\,du=\frac{m^2}{4}(2\tan(r/2)/r-1)$. Setting $r=\pi/2$ and composing the legs gives, for fixed $m$,

$$
F_m(t,\pi/2)=1-\frac{m^2}{2}\left(\frac4\pi-1\right)t+O_m(t^2).
$$

The monopole harmonics give a spectral check. With $a=|m|$, term $n$ of the zonal kernel is

$$
\frac{2n+a+1}{4\pi}e^{-t[n(n+a+1)+a/2]}\cos^a(r/2)P_n^{(0,a)}(\cos r),
$$

with $P_n^{(0,a)}(1)=1$. At $t=1/16$ the equatorial first and second moments are approximately $0.99091274546$ and $0.96415585159$. A smooth constant-speed meridian with the same poles, midpoint and leg durations gives $D=1$, so both moments equal one. In the model the ensemble average at either harmonic distinguishes these two preparations. An instrument implementing this comparison requires a shared phase reference and a phase-sensitive detection protocol. Interpreting the result as a clock reading also requires clock dynamics. [Construction of the monopole harmonics](https://www.sciencedirect.com/science/article/pii/0550321376901437)

<a id="mirror-arc-heat-bridge-hopf-random-variance"></a>

**Once the equatorial midpoint is fixed, can one variance describe the phase noise on both legs?** `ARGUED` For the [equatorial reading](#mirror-arc-heat-bridge-hopf-equator-charge), view each leg from its own pole by reversing the second leg. Let $r_1(s),r_2(s)$ be the independent colatitude paths for $0\le s\le t$. Put

$$
Q=\frac14\sum_{j=1}^2\int_0^t\tan^2(r_j(s)/2)\,ds .
$$

Each leg ends at the prescribed equatorial point and almost surely avoids the antipode of its starting pole. Continuity then gives finite $Q$ on that path. Radial Feynman–Kac gives $F_m=\mathbb E e^{-m^2Q}$ for all integral harmonics. With $Z$ standard normal and independent of $Q$, the circle variables $\exp(i\sqrt{2Q}\,Z)$ and the meridian-relative phase $D$ have the same Fourier coefficients at every integer and therefore the same law.

At positive time the bridge gives positive probability to tubes about the constant-speed meridian and to tubes about paths spending part of the time at a larger colatitude. The two tubes can be kept away from the opposite pole and chosen to give disjoint ranges of $Q$. Thus $e^{-Q}$ is nonconstant. Strict Jensen applied to its fourth power gives $F_1^4<F_2<F_1$. At $t=1/16$, for example, $F_2-F_1^4\approx0.00001239539$. A wrapped Gaussian of fixed variance would give $F_2=F_1^4$, so two harmonics can detect this variation along the paths.

As $t\downarrow0$, the endpoints of each leg lie off one another's cut locus. After rescaling $u=s/t$, each bridge concentrates on its unique constant-speed minimizing arc, giving $r_j(tu)=\pi u/2+o_{\mathbb P}(1)$ uniformly in $u\in[0,1]$. It follows that $2Q/t$ converges in probability to $\int_0^1\tan^2(\pi u/4)\,du=4/\pi-1$. Using the circle law above, the principal argument of $D$ divided by $\sqrt t$ converges in distribution to a centered normal of variance $4/\pi-1$. This scaling quantifies transport-phase precision at identical endpoints, duration and observation slice. [Concentration of conditioned diffusions away from the cut locus](https://arxiv.org/abs/1505.03464)

<a id="ou-four-shutters-fitted-clock"></a>

**Four shutters with a fitted clock (actual zero ordinates, `MODEL / ARGUED`).** By [@thm-ou-ch03-imported-rh], the zeros corresponding to the first fifteen distinct positive ordinates $\gamma_j$ are $\rho_j=1/2+i\gamma_j$. Assume they lie within $3\times10^{-9}$ of the tabulated values. On the round waist take the two-turn route with legs $(\pi/8,\pi/2,\pi/8)$, right turns and both outer legs on the same side of the middle great circle. Traverse it at constant speed and close each shutter path by the short radial arc. Use the Hamilton detector at address $0$ and mounting $1$. [Waist routes](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport) · [Hamilton detector](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#ou-native-ordered-midpoint)

Normalize elapsed time to $[0,1]$. Write $w_j=(\gamma_j^2+1/4)^{-1}$, $z_j=(\rho_j-1)/\rho_j$, $c=1/6$ and $s_j=c(1-w_j/w_1)$. For $i=1,7,11,15$, setting $i$ sends ordinate $j$ to shutter input $c+1/2500+s_i-s_j$. Each preparation uses one increasing $C^3$ clock $T$ across all settings. It fixes $0,c,1$ and satisfies $1/2\le T'\le3/2$ and $|T''|,|T'''|\le1$. Each pair draws one ordinate and makes two conditionally independent clicks. Keep both setting labels, including when they coincide, and omit the ordinate and realized shutter times from the record.

Start with $p_j=1/15$ and $T(t)=t$. For each of the heights $j=2,\ldots,6$, only the last three settings can click. On these five heights put $b_j=1/\prod_{\ell\ne j}(w_j-w_\ell)$, with the product and maximum restricted to the five heights, and change $p_j$ by $10^{-30}b_j/\max_\ell|b_\ell|$. Keep the other masses fixed. Interpolation preserves the total and the moments through degree three, so the means of $|\sum_{k=0}^{n-1}z_j^k|^2$ for $n=2,3,4$ agree. The kernel at $n=5$ is monic of degree four in $w_j$. Its mean increases by $10^{-30}/\max_\ell|b_\ell|$.

Multiply each column of the five-height click table by the square root of its mass. The two vectors of square roots have equal norm. Rotate the weighted rows and the mass vector by the same orthogonal map, sending the old mass vector to the new one. The row inner products give the paired success probabilities, and the inner products with the mass vector give the marginals. Divide by the new square roots to obtain the target conditional probabilities. The fifteen active inputs on this block lie more than $3.8\times10^{-6}$ from one another and from every other active input. Around each of them the click probability increases strictly with the time since the turn. A $C^3$ clock perturbation supported in intervals of radius $10^{-6}$ realizes all fifteen targets within the derivative bounds. The different preparations therefore give exactly the same four marginals and ten paired laws. [Derivation, ordinate inputs, and independent replay](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7353839027)

<a id="ou-two-veto-filter-settings"></a>

**Two veto-filter settings (model example, `MODEL / ARGUED / CERT`).** Start at the north pole $e_3$ of the unit sphere and end at $v=(12/25,3/5,16/25)$. One route follows the short great-circle arc. The other first reaches $(3/5,0,4/5)$, then leaves in direction $e_2$ along a second great-circle arc of the same length as the first. The two legs meet at a right angle. At arrival, the instrument uses the terminal unit tangent $T$ to set the memory window $\operatorname{span}(v,T)$ and probes it along $n=e_3$. The fraction outside the window, $\ell=1-(n\cdot v)^2-(n\cdot T)^2$, is $0$ on the direct route and $9/25$ on the two-leg route.

Draw $X_j=\gamma_j^2$ with probability $\mu_j/(CX_j)$ over the distinct positive ordinates, where $\mu_j$ is the analytic multiplicity and $C=\sum_j\mu_j/X_j$. Classical RH [@thm-ou-ch03-imported-rh] supplies the critical-line spectrum for this calculation. Assume the first positive ordinate is simple and lies in $14.134725142\pm3\times10^{-9}$. Set $q_u(X)=X/(X+u)$ and calibrate the first arm's squared bandwidth by $p=1+199\ell$. A surviving packet gives a first-arm click with probability $q_{gp}(X)$, with gain $g\in[1/2,2]$. The survival probability at the first height is at least $1/2$. For a vetoed packet, the logger retains the veto with probability $q_u(X)$ using that packet’s height $X$. Set $u=k,rk$ with $9\le k\le d=908/25$ and $1.98\le r\le2.02$. Each route may fit its own $k,r$. Within each route, the survival probability and gain at each height stay fixed across the two settings.

The instrument reports just the two rates. For each setting, $P_u$ is the fraction of all attempts with a first-arm click or a retained veto. The score $(7P_k-3P_{rk})/4$ keeps the first-arm response and replaces the veto response with $L_{k,r}=(7q_k-3q_{rk})/4$. Pointwise, $q_d\le L_{k,r}\le q_2$. The closest extreme scores are therefore attained when only the first height has survivors, with survival probability $1/2$ and effective first-arm bandwidths $2$ and $d$, respectively. Since $L_{k,r}$ decreases with $k$ and increases with $r$, the minimum for the direct route occurs at $(k,r)=(d,1.98)$, and the maximum for the two-leg route at $(9,2.02)$.

Full-spectrum interval bounds put the direct score above $0.98518$ and the two-leg score below $0.98077$. Absolute errors of at most $0.00085$ in each rate change the score by at most $0.002125$, so the cutoff $0.983$ still separates the routes. The first setting alone can give the same rate for both routes after fitting their scales. [Filter derivation and full-spectrum interval calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7298197036)

## Five exposures with mounting labels distinguish time reversal {#ou-waist-terminal-gate-time-reversal}

`MODEL / ARGUED` Hold the frames of the two equal-time routes after arrival. Their terminal spins are $q_1=(745+144i)/\sqrt{575761}$ and $q_2=(756+65i)/\sqrt{575761}$. The first conjugate pair $1/2\pm i\gamma_1$ supplies one fair sign $\sigma$ per run, independent of the gate controller. Calibrate away the initial Cayley factor and right-multiply by $e^{i\sigma\gamma_1 x}$ at time $x$. [Rational terminal spins](appendix-g-waist-spin-calibration.md) · [Classical RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [Cayley criterion](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-fejer-gap) · [First positive ordinate](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate)

At least $0.002$ time units before nominal time zero, both routes have arrived, their terminal frames are held, and the six-state controller has started in its uniform stationary law. The address sign is $f=(1,1,1,-1,-1,-1)$. Let $P$ project onto constants, let $D$ multiply pointwise by $f$, and set $b=(1,-1,0,1,-1,0)$ and $c=(1,1,-2,1,1,-2)$. On the orthogonal basis $(1,f,b,c,Db,Dc)$ define $Nf=b$, $Nc=f+Db$ and $N(Db)=Dc$, with $N$ zero on the other three basis vectors. Use generator $L=-2(I-P)+N/2$ on the one-turn route and its stationary reverse $L^{\mathsf T}$ on the two-turn route. Both have zero row and column sums and minimum off-diagonal rate $1/24$. The two-time conditional law from sign $a$ to $a'$ at lag $s$ is $(1+aa'e^{-2s})/2$. These tables form a semigroup in the lag, even though different hidden states with the same sign leave that address at different rates.

On the mean-zero subspace, $S_s=e^{sL}=e^{-2s}(I+sN/2+s^2N^2/8)$. With the uniform inner product, address product moments are computed by inserting $D$ between successive $S_s$. The third moment vanishes. At gaps $(s,t,r)$ the fourth moment is $e^{-2(s+r)}+str\,e^{-2(s+t+r)}/8$. These moments and the first two are invariant under gap reversal. In the forward fifth moment only the $Dc$ component of $N^2c$ contributes. Subtracting the reversed moment gives

$$
\Delta_5(s,t,r,d)=e^{-2(s+t+r+d)}strd(t-r)/64.
$$

Normalize the sum of $q_1,q_2$ to get $m$. Their spin angles relative to $m$ are $\pm\delta$, with $\cos^2\delta=361/362$. Put $G(z)=\ell z\bar\ell$ for $\ell=(1-i-j-k)/2$. The positive and negative addresses apply $G(z)$ and $G(z(-k))$, respectively. Independently at each exposure draw and retain a fair mounting label $M$, using $-1$ for the ray of $G(m)$ and $+1$ for that of $G(mk)$. The clicks $B$ are independent given the state path, phase and mountings. At squared overlap $u$ the click probability is $H(u)=8(1-u)(1+4u)/15$. At relative angle $\theta$ the two addresses give mounting responses $(H(\cos^2\theta),H(0))$ and its swap. Exchanging the routes and reversing $\sigma$ negates the relative angle, so the nominal emission kernels given the addresses agree. Averaging over $M$ also removes the address dependence. The nominal click-only laws thus agree at every length.

The labelled law is determined by address product moments on all subsets of the scheduled times, so the laws agree for any fixed nominal schedule of up to four exposures. Set $T=\pi/\gamma_1$ and take times $(0,2,7,8,10)T$. Here the conditional mean of $M(2B-1)$ is $f[H(0)-H(361/362)]$. Since all proper-subset moments agree, the full product contrast is $[H(0)-H(361/362)]^5\Delta_5(2T,5T,T,2T)$, with $\Delta_5=(5/4)T^5 e^{-20T}$. The total variation of the labelled laws is exactly half that contrast. `NUM` It is about $1.60148\times10^{-7}$. [Gate moments and nominal record calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7352488348)

`NUM` Each route may have a fixed phase-clock origin error of at most $0.004$ time units, a timestamp error of at most $0.002$ time units per exposure, and a phase pulse error of at most $0.002$ radians per exposure. Timestamp errors shift the actual controller queries and enter the phase. Origin and pulse errors enter only the phase. The errors are jointly independent of the preparation draws. Each gap moves by at most $0.004$, and so does the difference between the first and last timestamps. Enclose the forward and reverse fifth moments using both bounds. With $Y=M(2B-1)$ and $Z=16/15-2B$, the same score $\prod Y-\tau\prod Z$ on each route, with $\tau=5.7\times10^{-6}$, subtracts the same threshold from the two fifth moments and weights them by their positive phase gains. Using $H(0)-H(\cos^2\theta)>12/25$ and the score bound $1+\tau(16/15)^5$ in absolute value, the interval calculation gives total variation greater than $9.32\times10^{-8}$ for the perturbed record laws. [Timing and pulse error calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7352488348)

## What tag–phase correlation survives a half-period exposure? {#ou-half-aperture-signed-zero-tags}

A half-period aperture cancels the nonzero even harmonics exactly at finite height (`MODEL / ARGUED`, numerical bounds `CERT`). On the round waist, take the one-turn route with leg angles $(3\pi/8,3\pi/8)$ and the two-turn route with leg angles $(\pi/8,\pi/2,\pi/8)$ and two right-angle turns of the same sign. Align the ordered endpoints by a rotation preserving orientation. Put $s=\sin(\pi/8)$ and close both paths by the common shorter geodesic. Relative to the registered analyzer frame, take the positive signed spherical excesses $E_1=2\arctan((1-s)/(1+s))$ and $E_2=2\arctan s$. In the ultrastatic model, start together and travel at the same constant subluminal speed without dwell. Both routes give the same elapsed times and the same squared shares along and perpendicular to the meridional normal when carrying a common initial pointer by parallel transport. Put $H=2^{64}$ and $c=3H/2$. Sample positive ordinates of $\zeta$ in $(H,2H]$ with weight equal to analytic multiplicity times $2-4|\gamma-c|/H$. The imported critical-line theorem gives the corresponding zeros $1/2+i\gamma$. Set $B=-1$ for $\gamma\le c$ and $B=1$ otherwise. Set $\lambda=\log2+4\pi/H$, $v=\lambda\gamma-4\pi c/H-\arccos(1/3)$ and $\alpha=12\Delta-1.305574$, with $\Delta=E_1-E_2$. [Calculation by height octave](appendix-a-window-cutoffs-and-path-memory.md#ou-app-height-dependent-fejer-shutters) · [Waist-route transport](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport) · [Classical RH theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

Use $r=1,-1$ for the one- and two-turn routes. On a registered analyzer axis the unit phase is $e^{i(v+r\alpha)}U$, where the independent factor $U$ is $1$ with probability $19/20$ and uniform on the circle otherwise. The grid spacing in height is $\pi/\lambda$. An independent uniform grid origin gives uniform midpoint phase error $J$ on $[-\pi/2,\pi/2]$. The tag editor receives $B$ and $v+r\alpha+\delta_r+J+G$ modulo $2\pi$, with independent centered Gaussian noise $G$ of standard deviation $\sigma\ge0.04$ radians and $|\delta_+-\delta_-|\le0.02$ radians. The grid and Gaussian errors enter only the editor input used to choose a tag flip. The real part weighted by the tag comes from the analyzer phase $e^{i(v+r\alpha)}U$. Both routes use the same measurable flip rule, with its randomization independent of $U$ given the editor inputs. The per-route budgets are $2\times10^{-6}$ for tag-flip probability, $10^{-8}$ for subsequent phase-negation probability and $5\times10^{-7}$ for absolute scalar reporting error. Within each tag, only odd spectral moments enter the deviation of the editor input density from uniform. In the cosine-marked kernel difference, the nonconstant modes use even moments, and the constant mode uses the first moment. The written Landau estimate with constant $400$ bounds the first $78$ moments. The Gram matrix for $40$ frequencies spaced two apart uses only the even moments from these bounds. The one-turn population mean of edited tag times the real part of the edited phase exceeds the two-turn mean by at least $2.33\times10^{-10}$ after allowing for the report errors. Sampling adds a separate estimation error. [Kernel difference, tail bound, and rational computation](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7377407282)

<a id="ou-shared-detuning-box-tent-moments"></a>

**Odd moments of box and tent windows at a shared detuning (`MODEL / ARGUED`, rational bounds `CERT`).** Keep the equal-time routes and frame above. Recover the quadrupled endpoint phases with labeled analyzer readings at $0$ and $\pi/8$. Reference the midpoint of the two transport phases. Stipulate gain three and opposite route biases of magnitude $0.652787$ in the calibration of the coherent endpoint phase ratio $Q$. Combining its square $Q^2$ with the common clock phase gives the clean reading with route phase offset of magnitude $\alpha=12(E_1-E_2)-1.305574$, with $0.000473<\alpha<0.000474$. Again use $(H,2H]$, $H=2^{64}$ and $c=3H/2$. Sample positive zero ordinates with weights equal to analytic multiplicity times the box weight $w_B=1$ or tent weight $w_T=2-4|\gamma-c|/H$. Both routes share $z=4\pi+\delta$. Put $x=2e^{z/H}$ and $W=e^{i\gamma\log x-izc/H}$. The clean registered phase is $Y_r=e^{ir\alpha}WU$, $r=1,-1$, where $U$, independent of the ordinate, equals $1$ with probability $A=19/20$ and is uniform on the unit circle with probability $1/20$. This full noise law is common to both routes and window shapes.

Each record also carries an independent fair pilot sign $G$, initially copied into both pilots. At the population level, each route may select exactly a fraction $q=10^{-8}$ of records, pair records with the same clean state and opposite pilot signs, and swap the second pilot within each pair. The registered phase $V=Y_r\overline{A_1}A_0$ changes from $Y_r$ to $-Y_r$ on selected records, while each pilot marginal is preserved. The report retains complex population moments and omits the height, pilot, swap and uniform-component labels. Each reported moment on each route has additive complex error of modulus at most $5\times10^{-8}$.

Write $Z=\sum_{\gamma}m_\gamma w(\gamma)$ and $M_j=\mathbb E[W^j]$. By [@thm-ou-ch03-imported-rh] and the [signed Landau estimate](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff), the nearest prime power for $x^j$ is $2^j$, $j=1,2,3$. Partial summation of the right-continuous prefix discrepancy $R(t)$ gives the window error $w(2H)R(2H)-w(H)R(H)-\int_H^{2H}w'(t)R(t)\,dt$. The box includes the upper edge and excludes the lower edge, while both edges of the tent have zero weight. Both height integrals equal $H$, and the [explicit unfiltered positive-zero count](https://doi.org/10.1016/j.jnt.2021.06.032) gives $6.76H-64<Z<6.89H+64$. The uniform Landau prefix error after division by $\sqrt{x^j}$ is below $E=2.3\times10^{10}$, so

$$
\left|M_j+\frac{H\log2}{2\pi x^{j/2}Z}P_w(jz)\right|
\le\frac{k_w E}{Z},
$$

where $k_B=2,\ k_T=4$, $P_B(t)=\operatorname{sinc}(t/2)$, $P_T(t)=\operatorname{sinc}^2(t/4)$ and $\operatorname{sinc}(0)=1$. The two profiles have simple and double zeros, respectively, at $4\pi$.

The clean $j$th moment is $Ae^{ijr\alpha}M_j$. Swapping changes each odd moment by at most $2q$ and preserves every even moment. For $1/5\le\delta\le3/10$, the box satisfies $P_B(z)\ge\sin(1/10)/(z/2)$, so the first-moment report gap has lower bound $2A\sin\alpha\,|M_1|-4q-10^{-7}>1.49\times10^{-8}$. For the tent, $P_T(jz)\le(\delta/z)^2$, making the odd moments easier to cancel by paired swaps.

An exact collision requires one selection to correct both moments. In the uniform noise component, $Y_r$ remains uniform conditional on height. Let $S=A\sum_{j=1,3}|\sin(j\alpha)M_j|$. Relative to normalized Haar measure on the circle, select records using the subdensity of total mass $q$

$$
f_r(v)=q+2\Re\sum_{j=1,3}c_{r,j}\bar v^j,
\qquad c_{r,j}=\frac{irA\sin(j\alpha)M_j}{2}
$$

(with conditional probability $f_r(v)/(1-A)$, independent of the pilot sign). If $S\le q$ and $2q\le1-A$, then $0\le q-S\le f_r\le q+S\le1-A$. By Haar orthogonality the selected subdensity has $j$th moment $c_{r,j}$, and the swaps change the population moment by $-2c_{r,j}$. The same exact odd moments $A\cos(j\alpha)M_j$ result for both routes after the swaps. Throughout the outer detuning band above, the tent satisfies $S<7.47\times10^{-9}$. Near the node, $0\le\delta\le1/125$, both windows satisfy $S<8.35\times10^{-9}$ and both admit a collision.

The tent on the outer band still has a second-moment gap $2A\sin(2\alpha)|M_2|$ before reporting error, greater than $3.38\times10^{-9}$ and below $10^{-8}$. The reporting disks can intersect, so a common report remains possible even with all three moments. These are population moments at a fixed detuning. A sample estimator needs its own error guarantee, and equality of odd moments alone leaves the full phase distribution undetermined. [Box and tent bounds and paired selection](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7370742225)

### Folded-phase clicks under tetrahedral mountings {#ou-tetrahedral-folded-phase-clicks}

**Worked example with a folded phase (MODEL / ARGUED / CERT).** The one-join and two-join routes across the waist share endpoints, length and clock profile. Their registered section transports rotate by $-J$ and $0$, respectively. Extend them by fixing the common normal $e_3$. Both transports then give squared components $(16/25,9/25)$ along and perpendicular to $e_3$ for the input $(3e_1+4e_3)/5$. Now add common calibrated rotations and frame resets to prepare the following two detector gates. [Equal-clock waist routes and section transport](appendix-a-arc-body-transport.md#ou-body-equal-clock-rate-geodesics)

Both gate angles have cosine $-7/8$. Take a unit vector $a$ with positive coordinates of squares $1/3-1/1000,1/3,1/3+1/1000$. Use the gate axes $b=a$ and $b=(a_2,a_1,-a_3)$, respectively, and fix the analyzer at $a$. On each shot independently draw one of the twelve proper tetrahedral rotations $M$ uniformly, rotate only the gate axis, then erase the mount label. Rodrigues' formula gives the squared reading $Q=((15(a\cdot Mb)^2-7)/8)^2$. Add independent centered Gaussian jitter $tW$ and record the folded phase $Z=\arccos(\cos(\arccos(2Q-1)+tW))$. Use classical RH [@thm-ou-ch03-imported-rh] to take the first two positive ordinates on the critical line and set $t=(39\gamma_2-58\gamma_1)/3$. Each route may fit its own variance $v$ for $W$, fixed across shots, subject to $e^{-198^2t^2v/2}\ge17/20$. [Prime-power certificate for the first two positive ordinates](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate)

Count a click when the reported phase is at most $0.0016$ radians, allowing absolute reporting error up to $0.00005$ radians on each shot. The one-join route has zero phase at the identity mount before jitter. The three smallest phases of the two-join route before jitter all exceed $0.00473$ radians. The thresholds $0.00155$ and $0.00165$ sandwich the observed click count between two counts from the exact phases. Binomial tails at success probabilities $0.0341$ and $0.0218$ control the two errors. In $1000$ independent preparations, classify the route as one-join at $28$ clicks or more. The probability of calling a two-join route one-join is below $0.112$, and the reverse error is below $0.13$. Reporting errors may be correlated across shots.

Let $R_N$ be the maximum error probability over both routes and all allowed parameters. Using the binomial likelihood ratio at these two probabilities to choose the count threshold for each sample size gives $\liminf_{N\to\infty}[-\log(R_N)/N]$ above $0.000704$. If the instrument gives only the pair of sample means of $(1+\cos(kZ))/2$ at $k=198,396$ from the same exact phases, every test has $\limsup_{N\to\infty}[-\log(R_N)/N]$ below $0.000577$. At attenuations $0.931$ and $0.901$ at harmonic $198$, small changes in the auxiliary mount weights give the two routes the same expected vector. The auxiliary sample means retain overlapping probability near that common center. Relative entropy bounds the error exponent when transferring back to the actual laws with uniform mounts. [Derivation and numerical checks for the error exponents](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7331122819)

<a id="ou-folded-waist-phase-jitter"></a>

**One unlabelled folded projection (`MODEL / ARGUED`, rational bounds `CERT`).** When the detector retains only the smaller squared projection onto two orthogonal lines and noise acts directly on phase, the full probability laws matter. Take the two routes of the [rational equal-time waist calibration](appendix-g-waist-spin-calibration.md#can-random-inputs-recover-the-same-terminal-angle). From their relative spin $(180+19i)/181$, orient the tangent plane so the extra transport rotation of the two-turn route is $J=2\arcsin(19/181)$. Use the same constant subluminal speed in a static product spacetime, with ideal joins. A preparation lap follows the two-turn route out and the one-turn route back, giving net rotation $J$. Reset the pointer for each record and provide two equal-time preparation slots. Fill unused slots by retracing the one-turn route, with zero net rotation.

Use [@thm-ou-ch03-imported-rh] and sample a positive ordinate $\gamma$ with weight equal to analytic multiplicity times $K(v)=(1-|v|)_+$, where $v=(\gamma-H)/L$, $H=2^{96}$ and $L=2^{84}$. Take $n=0$ laps for $v\le0$ and $n=2$ for $v>0$. Both routes share a fixed detector, fixed detuning $|u|\le2\pi$ and common phase origin. Program the input phase according to the ordinate. In quadrupled-angle units the arrival phase is

$$
\Phi_\pm=\gamma\log2+uv+(4n-4)J\pm2J+\varepsilon.
$$

The minus sign denotes one turn and the plus sign two turns. The folded angle $t=\arccos(\cos\Phi_\pm)\in[0,\pi]$ gives the smaller squared projection $Q=(1-\cos(t/2))/2$ bijectively. Only $Q$ is reported. Ordinate, lap count, jitter and projection labels are erased. With exact phase control $\varepsilon=0$, a collision requires $\Phi_-(\gamma)\equiv\pm\Phi_+(\gamma')\bmod 2\pi$. With the same sign, a zero slope in detuning requires $\gamma=\gamma'$, giving the nonzero difference $-4J$. With the opposite sign, a zero slope requires $\gamma+\gamma'=2H$. The phase sum is $2H\log2$, or $2H\log2-8J$ if both ordinates are at the center and use zero laps. The first phase has residue modulo $2\pi$ in $(1.0553,1.0554)$, with $1.0554<8J<2\pi$, excluding both zero-slope collisions. The finite height band contains finitely many zeros and every other comparison has finitely many detuning solutions. Hence outside a finite set of detunings the ideal supports are disjoint and total variation is one.

Now let $\varepsilon$ be the sum of eight independent uniform $[-1/8,1/8]$ offsets, with the same law on both routes and independent of the ordinate. Write $W_0=\sum m_\gamma K(v)$ and $C_m=\mathbb E[\exp(im(\gamma\log2+uv+(4n-4)J))]$. For $1\le m\le74$, put $x_m=2^m e^{mu/L}$, whose nearest prime power is $2^m$. Divide the [inclusive signed Landau estimate](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff) by $\sqrt{x_m}$. The unit-phase prefix $F_m(T)$ has main term $-\frac{\log2}{2\pi\sqrt{x_m}}\int_0^T e^{imut/L}\,dt$ and error at most $E_m=10^6[\sqrt{x_m}\log^2(3x_m(H+L))+\log(2(H+L))/(\sqrt{x_m}\log x_m)]$. The [explicit zero-count error](https://doi.org/10.1016/j.jnt.2021.06.032) is below $18$ throughout the window, and partial summation gives $W_0/L\ge\log((H-L)/(2\pi))/(2\pi)-36/L>10.25$.

Put $c_\pm=e^{\pm4imJ}$. The jump at the window center means that $W_0 C_m e^{imuH/L}$ equals

$$
\begin{aligned}
&(c_--c_+)F_m(H)\\
&-c_-\int_{-1}^{0}F_m(H+Lv)K'(v)\,dv\\
&-c_+\int_0^1 F_m(H+Lv)K'(v)\,dv .
\end{aligned}
$$

The inclusive $F_m(H)$ assigns any central zero to the zero-lap branch. Both outer endpoint weights vanish. Substituting the continuous main term leaves an integral whose factor $K(v)c(v)e^{imuv}$ is conjugated by reflection $v\mapsto-v$, with $c_-$ on the left and $c_+$ on the right. The signed main term is therefore real and the discrepancy gives $|\Im C_m|\le4E_m/W_0$.

Folding is invariant under $\Phi\mapsto-\Phi$, so symmetrize the circle laws first. The jitter has Fourier coefficients $j_m=\operatorname{sinc}^8(m/8)$. The difference of real coefficients is $-2\sin(2mJ)j_m\Im C_m$. Denote it by $d_m$. Then $|d_m|\le8E_m|j_m|/W_0$ for $m\le74$ and $|d_m|\le2|j_m|$ thereafter. The symmetrized densities are square integrable, so Parseval and Cauchy–Schwarz bound the squared total variation of the folded laws by $\frac12\sum_{m\ge1}|d_m|^2$. Use $|j_m|\le\min(1,(8/m)^8)$ and the convex-function midpoint integral bound $\sum_{m>74}m^{-16}\le1/(15(74+1/2)^{15})$. With $s_m=2\pi m/L$, enclose $E_m$ using $\sqrt{x_m}\le2^{\lceil m/2\rceil}/(1-s_m/2)$, $\log x_m\ge m\log2-s_m$, $\log(3x_m(H+L))\le(m+99)\log2+s_m$ and $\log(2(H+L))<68$. Rational bounds for the first $74$ terms and the counting lower bound yield $\operatorname{TV}<7\times10^{-8}$ throughout the fixed-detuning band. With equal priors and known laws at that detuning, the best single-report success probability is below $0.500000035$.

An exact analogue on a finite circle uses nine equally weighted phases $0,5,\ldots,40$ modulo $45$ and the same phases shifted by $2$. Folding to circular distance from zero gives disjoint supports. Add an independent discrete uniform offset from $\{-2,-1,0,1,2\}$ to each population, and both become uniform on the circle even before folding. For the actual zero window the result follows from the Landau remainder and jitter bounds above. [Folded-law derivation and rational certificate](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7342876938)

### Three shared offsets leave an odd-count difference {#ou-waist-shared-offset-odd-clicks}

`MODEL / ARGUED` Choose the larger mirror gap $J$ of the rational equal-length waist routes, with $\sin(J/2)=21/221$. Reset the departure pointer before each traversal. A preparation lap follows the two-turn route out and the one-turn route back. Before the test route, take $n=0,1,2$ preparation laps and fill the remaining slots with retracings whose transport cancels. With ideal joins and a common constant subluminal speed in the static product spacetime, the two tests take equal coordinate and proper times. Align the detector line with the unprepared two-turn arrival pointer and orient the tangent plane so the arrival angles are $(n-1)J,nJ$. Click if the smaller squared projection onto two perpendicular lines exceeds $9J^2/16$. With arrival angle error at most $J/8$ and additive error in the smaller share at most $J^2/16$, the click pairs in one-turn, two-turn order are still $(1,0),(0,1),(1,1)$. An on-axis reading has perturbed share at most $J^2/64$ before additive error. Off-axis angles have magnitudes in $[7J/8,17J/8]\subset(0,\pi/4)$, leaving room on the other side of the threshold. Exchanging the detector lines preserves the click table. At fixed memory shares, real Gram rank and native rotor orbit can each vary. [Two exact Gram and rotor-orbit counterexamples](appendix-g-waist-spin-calibration.md#ou-waist-real-gram-rotor-orbits) · [Rational routes and both mirror gaps](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport)

Each record contains three trials with the same input phase $\theta$ and a single independent uniform offset $V\in\{0,2\pi/3,4\pi/3\}$. Put $t=\theta+V$. Given $t$, draw the lap counts independently. For the first trial the probabilities of $0,1,2$ laps are $((1+\cos t)/2,(1-\cos t)/2,0)$. For each later trial they are $((1-\sin t)/4,(1-\sin t)/4,(1+\sin t)/2)$. The two routes differ by $\cos t$ in the first conditional click probability. Averaging removes $\cos t$ and $\cos t\sin t$, so all one-bit and two-bit marginals agree at every $\theta$. With $z$ marking a click, $\cos t\sin^2t=(\cos t-\cos 3t)/4$ gives the one-turn minus two-turn count polynomial

$$
-\frac{\cos(3\theta)}{64}(z-1)^3.
$$

The odd-count probability differs by $-\cos(3\theta)/16$. The full three-bit record, the count, and the parity bit all have total variation equal to the magnitude of this difference. The same coefficient pattern persists under mixing over the input phase.

Center the height window at $H=2^{96}$ with half-width $L=2^{84}$. Sample actual positive zero ordinates with analytic multiplicity times the tent weight $(1-|\gamma-H|/L)_+$, of total weight $W$. Both routes and all detunings $u$ use the same sampling law. The controller receives $\theta=[\gamma\log2+u(\gamma-H)/L]/3$ with the phase origin calibrated in advance. The offset $V$ is independent of the height and detuning. By [@thm-ou-ch03-imported-rh], $x^\rho/\sqrt x=e^{i\gamma\log x}$. For $x=2e^{u/L}$, subtract the two inclusive prefix sums from C.1 across each centered band and average over half-widths from $0$ to $L$ to obtain the tent sum. The nearest prime power is $2$ and gives a negative main term for the phase average. The Fourier transform of the tent contributes $\operatorname{sinc}^2(u/2)$, where $\operatorname{sinc}v=\sin v/v$ and $\operatorname{sinc}0=1$. [Signed sharp cutoff](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff) · [Explicit zero count](ch12-shared-arithmetic-clock.md#rem-ou-ch12-windowed-rate)

`NUM` The one-turn minus two-turn population difference in odd-count probability is

$$
\Delta(u)=\frac{\log 2}{32\pi\sqrt 2\,(W/L)}\operatorname{sinc}^2(u/2)+R(u),
\qquad |R(u)|<10^{-17}\quad (|u|\le 2\pi).
$$

The remainder includes both cutoff endpoints and the substitution of $\sqrt{2}$ for $\sqrt x$. On $|u|\le\pi$ the difference exceeds $0.000191$, including under any mixture of detunings shared by the two routes. A common record-phase error of at most $\eta$ before the offset is added, conditionally independent of $V$ given the record, still preserves the one-bit and two-bit marginals across routes and changes the parity difference by at most $3\eta/16$. These are population probabilities under the specified control, sampling and detection conditions. [Third-harmonic average and finite-height bounds](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7339187206)

## When can the same jitter marginal hide a route in one bit? {#ou-flat-top-bit-jitter}

`MODEL / ARGUED` Keep the [first-junction calibration to $\log2,\log4$](#ou-untagged-ordinate-five-shutters). The two routes have the same normalized endpoint chord, with squared radial share $(1-B)/2=877/3757$ at the start and complementary share $2880/3757$. This time the record is a single bit indicating whether a second lap was triggered. Write $t_i=\log2,\log4$ for the two nominal lags. The realized lag is $t=t_i+J$, with $|J|\le0.09$.

Convolve the indicator of $[-0.11,0.11]$ four times with the uniform density on $[-0.005,0.005]$ to obtain $g_f$. It equals one on $[-0.09,0.09]$ and vanishes outside $[-0.13,0.13]$. Let $H_f$ be its angular Fourier transform and evaluate its background $B_f(t)$ at the realized lag using the [kernel of C.8](ch03-s04-s04-prime-frequency-clock-filters.md#ou-prime-frequency-background-kernel). Classical RH [@thm-ou-ch03-imported-rh] supplies the signed critical-line ordinates, counted with multiplicity. At cutoff $T=32768$ draw each occurrence with probability $|H_f(\gamma)|/Z_T$, where $Z_T=\sum_{|\gamma|\le T}|H_f(\gamma)|$. The conditional probability of a second lap is

$$
\frac12+\frac{B_f(t)-Z_T\operatorname{sgn}(H_f(\gamma))\cos(t\gamma)}{2(1+Z_T)}.
$$

If jitter is independent of the ordinate on each route, conditioning on the jitter and averaging recovers the truncated cosine sum. The two windows see only $2$ and $4$, respectively. Subtracting the full spectral term from the background gives scores $\log2/\sqrt2$ and $\log2/2$, and the absolute truncation tail is below $1.33\times10^{-7}$ at either lag. The difference of the two population success probabilities therefore exceeds $0.1435/[2(1+Z_T)]$.

The probability gap can vanish exactly with the same jitter marginal on both routes. Share the ordinate draw, start at $J=-0.09$, and only on the first conjugate pair switch both routes to $+0.09$ with conditional probability $q$. If $p_1$ is the probability of this pair, the unnormalized background-corrected contrast becomes $\Delta_-+q(p_1D-M)$. Here $\Delta_-$ is the initial contrast, $D$ the change of the difference of backgrounds, and $M$ the weighted spectral step from the first pair. The bounds $0.01620<D<0.01621$ and $0.5618694<M<0.5618696$ give a unique zero $q=\Delta_-/(M-p_1 D)$ in $(0.2554,0.2631)$. Choosing $+0.09$ with probability $qp_1$ independently of the ordinate preserves the jitter marginal and restores the probability gap. The equality concerns the Bernoulli law reported separately for each route. Paired bits, the realized jitter or the ordinate would add information to the record. [Explicit formula, spectral tail and exact collision](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7331724895)

These shares use the common endpoint chord. If the observation changes to arithmetic rotor reachability, even at fixed memory the real Gram rank and the rotor orbit define incomparable equivalence relations. [Rational examples of each failed implication](appendix-g-waist-spin-calibration.md#ou-waist-real-gram-rotor-orbits)

## How does midpoint retiming affect the separation of four readings? {#ou-prime-window-midpoint-retiming}

`MODEL / ARGUED` Keep the [two registered routes of the half-period exposure](#ou-half-aperture-signed-zero-tags) and their clock conditions. Read the transport angle $E$ obtained by closing the traversed prefix along the short geodesic. Use the score $K=\sin^2 E$. Interpreting it as four times the product of the two complementary projection shares requires a separately calibrated isometry between the closure-spin plane and the detector plane. At arrival the scores are $k_1=((1-w)/(1+w))^2$ and $k_2=1-k_1$, where $w=(2-\sqrt2)/4$.

Use the full signed multiset of ordinates with multiplicity, as supplied on the critical line by classical RH [@thm-ou-ch03-imported-rh]. Put $a=9/200$, $b=1/1200$, $d=1/40$, and let $Q_b$ be the uniform density on $[-b,b]$. With the spatial derivative $\partial$, define the flat-top window and its transfer by

$$
\begin{aligned}
F&=(1-4\partial^2)(1-2\partial/3)(1-2\partial/5)
        (\mathbf{1}_{[-a,a]}*Q_b^{*24}),\\
T_N(u,e)&=-\sum_\gamma\int_0^\infty
 [1-(1+e)e^{-2t}]F(t-\log N-u)\cos(\gamma t)\,dt .
\end{aligned}
$$

The window $F$ equals one on $[-d,d]$ and its Laplace moments vanish at $\pm1/2,-3/2,-5/2$. For $N=4,8$ and $|u|\le d$, the translate contains only the integer logarithm $\log N$. The pole terms cancel in the explicit formula. At $e=0$ the gamma background cancels as well, leaving $(1-N^{-2})\log2/\sqrt N$. At nonzero $e$, the remaining background comes from the exponential series for the [kernel of C.8](ch03-s04-s04-prime-frequency-clock-filters.md#ou-prime-frequency-background-kernel).

Give each route a private offset $q_i$ and gain $g_i\in[1,2]$. Each of its three active windows can have its own shift $|u|\le d$. A single $|e|\le1/20$ applies to both routes and all windows. The four labeled clean readings are $(q_i,q_i+g_iT_8,q_i+g_iK_{i,M}T_4,q_i+g_i k_iT_8)$, the baseline, reference, midpoint and arrival. Each route can retime by its own increasing clock that fixes both endpoints. The midpoint can move by at most a fraction $\rho$ of the total travel time and arrival stays fixed. Each real reading admits absolute error $\eta$. With all other parameters fixed, the optimal relative offset centers the difference vector. The least error for a common report is one quarter of the range of the unshifted differences, attained by taking the coordinatewise midpoint of the reports.

For $0\le\rho\le1/12$, write $D(v)=4v^2/(1+v^2)^2$ and $z=3\pi\rho/8$. The one-turn route can attain zero at the midpoint and has maximum score $x=D(\tan(3\pi/16)\tan z)$. The two-turn route has minimum midpoint score $y=D(\tan(\pi/16)\tan(\pi/8-z))$. The worst shared coefficient is $e=1/20$. Let $[L,U]$ and $[J,H]$ be the intervals of $T_8$ and $T_4$ there. The optimal gains are $1$ and $r=\max(U/L,(U-Hx)/(L-Jy))$, giving minimal range $k_1 L-U+r(L-k_2 U)$. Omitting the midpoint gives $r=U/L$. Thus the extra separation from the midpoint vanishes exactly when $Hx\ge (U/L)Jy$. With shared coefficient error bounds of $0$ and $1/20$, the first retiming budgets that lose this advantage are about $0.078127$ and $0.078085$, respectively.

The transfer intervals at any fixed $e$ show how the range minimum arises. Divide the differences by $g_1$ and put $r=g_2/g_1$. Comparing the arrival difference to the baseline, reference and midpoint differences gives three affine lower bounds. The reference bound $k_1 L-U+r(L-k_2 U)$ increases with $r$. The other two, $k_1 L-rk_2 U$ and $k_1 L-Hx+r(Jy-k_2 U)$, decrease. Take the larger intersection with the reference bound, using reference transfers $U,L$ and arrival transfers $L,U$. When the midpoint binds, choose $x,y$ to make its difference equal the reference difference. Otherwise vary the one-turn midpoint score continuously until the midpoint difference is zero. These choices attain the lower bound. Comparing $+|e|$ and $-|e|$, then differentiating the two branches for nonnegative $e$, gives the worst case at $e=1/20$.

`NUM` With $\rho=1/16$ and shared coefficient error at most $1/20$, the first common-report radii for three and four readings are about $0.00654410$ and $0.00688752$. At $\eta=0.0066$, the three-reading reports can agree, and the four-reading reports are disjoint. Repeat the experiment using the full spectrum and the [critical-line theorem for primitive Dirichlet characters](lean:D5/S3/Zeros/GRH.LFunction_eq_zero_re_of_isPrimitive). For $\chi_{-3}$, one has $\chi_{-3}(4)=1$ and $\chi_{-3}(8)=-1$. Reverse the signs of all readings to make the reference transfer positive. The midpoint difference then lies inside the optimal range for three readings. The four-reading radius is about $0.00653830$, so the same error permits a common report. [Transfer intervals, optimal gains and rational enclosures](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7353529905)

## Positive quadrature that retains a signed shutter reading {#ou-weil-signed-shutter-quadrature}

`MODEL` In the ultrastatic product, use the equal-time one- and two-turn routes on the round waist of radius $(\sqrt2-1)/2$, with leg angles $(3\pi/8,3\pi/8)$ and $(\pi/8,\pi/2,\pi/8)$. Choose branches of opposite signed area, transport the same initial line at the same constant subluminal speed, and align the ordered endpoints by rotations preserving orientation. In the common frame the arrival lines differ by $\pi/2$. Two labelled analyzers at angles $0,\pi/8$ reconstruct $D(\phi)=e^{4i\phi}$ from the squared shares, since their share difference $d_\alpha$ satisfies $2d_\alpha^2-1=\cos(4(\phi-\alpha))$. The terminal $D$ is the same for both routes. [Equal-time construction, common terminal reading, and reference zero law](appendix-g-waist-spin-calibration.md#ou-waist-affine-preparation-moments)

By classical RH, index distinct positive ordinates $\gamma_i$ in increasing order, with analytic multiplicities $n_i$. Let $X(t)=t^2/(1251.085994+t^2)$, $x_i=X(\gamma_i)$, and $H(t)=(1-X(t))^{19}$. The reference probabilities $p_i$ are proportional to $n_iH(\gamma_i)$. Write $\phi_r(x)$ for the transport angle of the prefix closed by the shortest geodesic, where $x$ is the elapsed fraction of proper time. For each route divide $D(\phi_r(x))$ by its own reference at $x_1$, then compare the two phases. This cancels the fixed installation origin of each route. Open the shutter only in the first half. Reflection reverses the phase difference, so record signed counts in $(0.30,0.33)$ and $(0.48,0.52)$ radians and the corresponding reflected cells. [@thm-ou-ch03-imported-rh]

`NUM` In the first half the closed one-turn prefix has zero area. Put $b_0=\pi/8$. After the first turn the closed two-turn prefix forms a right spherical triangle, with fourth-angle magnitude $8\arctan(\tan(b_0/2)\tan((6b_0x-b_0)/2))$. The interval certificate allows a timing error of $0.001$ of the total duration per route, an absolute error of $0.0000185$ per share, and an analyzer-separation error of $0.0001$ radians per reading. Under the catalogue conditions below, only node $3$ enters the first cell, only node $4$ enters the second, and from node $6$ on the shutter stays closed even with the timing error. With reweighted probabilities $q_i$, the two handed comparisons therefore yield population readings $\pm(q_3,q_4)$, and the one-turn control gives $(0,0)$. [Phase cells and instrument error certificate](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7370532469)

`ARGUED / NUM` Choose finitely supported nonnegative weights $q_i$ with $\sum_i q_i=1$ and keep $m_2=E_p[x^2]=E_q[x^2]$ exactly. Define $c(x)=(x^2-x_1^2)(x^2-x_2^2)$. Impose $E_q[c]\le\epsilon=10^{-6}$. The fourth moment can then be at most $(x_1^2+x_2^2)m_2-x_1^2x_2^2+\epsilon$, which allows only $\epsilon$ above the exact fit on the first two nodes. This budget constrains the quadrature moments. The three instrument errors above govern cell assignment. Measure the quadrature error by the worst relative change in the squared reading of any nonzero real polynomial $P$ of degree at most two.

$$
\tau(q)=\sup_{\substack{P\ne0\\\deg P\le2}}
\frac{|E_q[P^2]-E_p[P^2]|}{E_p[P^2]}.
$$

The even weighted test $H(t)P(X(t))^2$ is holomorphic on $|\operatorname{Im}t|<\sqrt{1251.085994}$ and decays as $O((1+|t|)^{-38})$ on narrower strips. Its zero side in the explicit formula is $E_p[P^2]$ times a common positive normalization. The catalogue conditions are that the first $94$ positive zeros are simple, exhaust the positive ordinates below $225$, and lie within $3\times10^{-9}$ of their tabulated ordinates. The paired Li sum $\sum_{\gamma>0}n_\gamma/(\gamma^2+1/4)<1/2$ bounds the unnormalized catalogue tail by $(225^2+1/4)H(225)/2$. This bound propagates to each moment matrix entry. [Explicit-formula normalization](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) · [Zero catalogue](https://github.com/the-omega-institute/trureturing-books/blob/c833345e991ab2ab13cbfe6f862f9e5ae4b63960/books/omega-unification/films/two-quaternion-clocks/data/zeros.json) · [Full Li sum](lean:D5/S3/Weil/ZeroData/ActualReciprocalSquareBounds.actual_pairWeight_hasSum) · [Li sum bound](lean:D5/S3/Weil/ZeroData/ActualReciprocalSquareBounds.firstLiMass_lt_one) · [Optimality certificate](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7370532469)

Because $c$ vanishes at the first two nodes and $c(x_4)>c(x_3)>0$, the maximum visibility $V=q_3+q_4$ is $v_{\max}=\epsilon/c(x_3)\approx0.00025252$. Require $V\ge v$, with $0\le v\le v_{\max}$. On the first $94$ nodes the unique optimum has $q_3=v$, $q_4=0$, and $q_{94}=(\epsilon-vc(x_3))/c(x_{94})$. Normalization and the second moment fix the other two weights. At half the visibility ceiling the minimum $\tau$ lies in $(0.91993,0.91995)$. Without a height cap, moving the farthest node towards $x=1$ gives an infimum in $(0.91846,0.91848)$. A finite rule on actual nodes attains the infimum only at $v=v_{\max}$. Then the first three nodes suffice and both minima lie in $(0.98315,0.98316)$.

The optimality certificate compares the $p$ and $q$ square-reading matrices on the space of quadratic polynomials. For the candidate rule the least generalized eigenvalue $\lambda$ gives the error $1-\lambda$, and the largest is below $2-\lambda$. For the square $P^2$ corresponding to the least eigenvector, interpolate it by $L(x)=\alpha+\beta x^2+kc(x)$ at $x_1,x_2$ and the farthest node $u$, where $u=x_{94}$ or $1$. The certificate gives $k>0$ and a positive remainder $R=L-P^2$ at all other admissible nodes, with $R(x_4)>R(x_3)>0$. Taking expectations raises the error lower bound by at least $R(x_3)/E_p[P^2]$ per unit of visibility above the requirement, with an additional $(R(x_4)-R(x_3))/E_p[P^2]$ per unit assigned to the second cell. The second cell is therefore empty at the optimum. [Generalized eigenvalue and interpolation certificate](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7370532469)

## Estimating the imaginary carrier from eight phase readings {#ou-three-shift-carrier}

`MODEL / ARGUED` Take $H=2^{207}$. Map the positive ordinates $H<\gamma\le2H$, with multiplicity, to $\phi=4\gamma\log2\bmod 2\pi$. Give each occurrence weight $2\pi/H$, yielding a measure $\mu$ of mass $C$. Classical RH [@thm-ou-ch03-imported-rh] gives $x^\rho/\sqrt{x}=e^{ik\phi}$ at $x=2^{4k}$. Subtracting the two cutoff estimates from C.1 and normalizing gives $|S_k+(\log2)4^{-k}|<2^{-120}$ for $1\le k\le23$, where $S_k=\int e^{ik\phi}\,d\mu$.

Fix an unknown nonnegative shutter $s(\phi)=\sum_n c_ne^{in\phi}$ of degree at most $22$ and circle mean one. Each query averages the shifts $\theta/3+2\pi j/3$ for $j=0,1,2$, giving a shutter $g_\theta$. The instrument reports only $Y(\theta)=P(\theta)+b+e(\theta)$, with $P(\theta)=\int g_\theta\,d\mu$, an unknown fixed offset $b$, and $|e(\theta)|\le\xi$. The target carrier is $Q=\int e^{i\phi}g_0(\phi)\,d\mu$. The three equally spaced shifts keep only harmonics divisible by three, so $P=C+2\Re\sum_{k=1}^7c_{3k}S_{3k}e^{ik\theta}$.

Use weights $w_j=\cot(\theta_j/2)/8$ at $\theta_j=(2j+1)\pi/8$ for $0\le j<8$. Averaging powers of the eight $e^{i\theta_j}$ gives $\sum_jw_j=0$ and $\sum_jw_je^{ik\theta_j}=i$ for $1\le k\le7$. Substituting the geometric main terms in $P,Q$ gives $(15/8)\sum_jw_jY(\theta_j)$ as the imaginary-part estimate. Since $|c_n|\le1$, the moment remainder contributes less than $3.11\times10^{-35}$ and report errors contribute at most $3.465\xi$ more. Without report noise, the eight-point mean is $\overline Y=C+b$. One more reading at $\theta=0$ gives the real-part estimate $-(\log2)/4+(17/8)(Y(0)-\overline Y)$ with error less than $(179/4)2^{-120}+(17/4)\xi$. The polynomial $\cos\theta+\cos(7\theta)$ vanishes at the eight points and is two at zero, giving a real-part ambiguity for this design.

Seven deterministic noiseless queries cannot attain imaginary-part error $4\times10^{-35}$, even with adaptive settings. Follow the constant transcript $C+1$ and form the monic polynomial with the queried unit complex numbers as roots. Express the imaginary carrier as a real linear functional of the count coefficients after removing the constant term. Its scaled Toeplitz matrix is close to $(i\operatorname{sgn}(j-i))_{0\le i,j\le7}$, with inverse maximum row sum less than $14$. Shifting the powers in the monic polynomial and taking a suitably phased real part therefore gives a degree-seven perturbation that vanishes at every query and changes the functional. Use $|S_{3k}|>2^{-43}$ to translate the perturbation into shutter coefficients. Both signs give nonnegative mean-one shutters. Adjusting their fixed offsets makes their transcripts identical, and half the difference between their imaginary carriers exceeds $2^{-59}$. [Eight-point formula, seven-query lower bound and calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7326062945)

For $s(\phi)=1+\sin(3\phi)$, one has $|P(0)-C|<2^{-120}$, yet $-0.02031<\Im Q<-0.02030$ and $0.17447<|Q|<0.17448$. Use that carrier on the two actual-boundary routes with matched arrival events and proper times. In a common arrival frame, transport of the same initial $e_1$ gives $R(-J)e_1$ and $e_1$, with $\sin J=1/10000$. Read the squared projection onto the oriented axis at $\pi/4-J/2$ from $e_1$, and use its complement for the second channel. Common exposure $E>0$ and gain $A\ne0$ set the scale $E|A||Q|$. The routes swap the channels exactly, and the closed per-channel error boxes first meet at radius $E|A||Q|/20000$, at the coordinatewise midpoint. Erasing the channel labels gives identical exact reports. [Matched clocks and actual transport](appendix-a-actual-normal-frame-dynamics.md#ou-actual-boundary-joined-clock-calibration)

## Paired counts after erasing a block's calibration phase {#ou-waist-erased-calibration-pair-counts}

`MODEL` Use the [equal-length waist routes from the half-period exposure](#ou-half-aperture-signed-zero-tags), with same-side turns and a common short closing arc. A pointer whose initial component along the parallel meridian is $4/5$ gives the same squared meridional share $16/25$ on both routes. Calibrate to the midpoint of the terminal spin phases and put $\delta=(E_1-E_2)/2>0$, the difference of the half-excesses. Allow each route a fixed spin phase slip of at most $r=0.001$ radians. The terminal fourth phases $\theta_\pm$ then lie in $[v,X]$ and $[-X,-v]$, with $v=2\delta-4r$ and $X=2\delta+4r$.

Each pair draws one of the first two positive zero labels or their conjugates, all four equally likely, and multiplies the spin by its unit Cayley factor. Write $\phi_j=8\arctan(1/(2\gamma_j))$, so the factor has fourth phase $\sigma\phi_j$ for $\sigma=\pm1$. The pair replays the same label and the same native address at both endpoints. Each route may choose its own four conditional address tables. Each lies within total variation $d=0.1$ of uniform on the 64 addresses, and their average is exactly uniform. The overlap for this instrument is the squared scalar part after gating. [Classical RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [Cayley criterion](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-fejer-gap) · [First two positive ordinates](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate)

The starting fourth phase $\alpha$ is common to both routes. At each endpoint draw independent fair bits $U,C$, shift the spin phase by $U\pi/2+C\pi/4$, draw a click with probability $H(z)=8(1-z)(1+4z)/15$ at squared overlap $z$, and flip the click bit by $C$. For the recoded bit $B_{\rm click}$ use the sign $(-1)^{B_{\rm click}}$. For each pair draw another fair bit $W$, adding fourth phases $W\pi/2$ at the start and $W(\pi/2+\varepsilon)$ at the end. Each route has one fixed $\varepsilon$ with $|\varepsilon|\le s$. For each block draw $h$ uniformly from $\{0,\pi/3,2\pi/3\}$ and add it to the fourth phase at both endpoints of every pair in that block. Pairs are independent given $h$, and clicks are independent given the full preparation. Add a terminal fourth-phase analyzer offset $\lambda\in\{0,\pi/4,\pi/2,3\pi/4\}$. Retain only its setting and the block's disagreement count.

`ARGUED` For planar spin $x+iy$, the five squared-overlap address classes are $0,y^2,(x-y)^2/4,(x+y)^2/4,x^2$, of sizes $16,8,16,16,8$. The local shifts and recoding give signed click mean $2f\cos(4a)$ at spin angle $a$, with $f=0,4/15,-1/15,-1/15,4/15$ in the five classes. Put $A=\mathbb E f^2=1/50$, $B=\mathbb E[f^2e^{2i\sigma\phi_j}]$ and $u=\varepsilon/2$. Code agreement as $+1$ and disagreement as $-1$. Averaging over $W$ gives conditional mean $2\operatorname{Re}(e^{i\lambda}Z_h)$ for a pair, where

$$
\begin{aligned}
Z_h&=M_0+C_0e^{2ih},\\
M_0&=A e^{i(\theta+u)}\cos u,\\
C_0&=-i e^{2i\alpha+i(\theta+u)} B\sin u.
\end{aligned}
$$

The pairs are exchangeable within a block, so the count yields the product mean $R_k(\lambda)$ of any $k$ distinct pair signs. The four-setting Fourier sum $\tfrac14\sum_\lambda e^{-ik\lambda}R_k(\lambda)$ recovers $M_0$ at $k=1$ and $M_0^3+C_0^3$ at $k=3$. The averages of $e^{2ih}$ and $e^{4ih}$ vanish, while $e^{6ih}=1$. One pair yields $M_0$. Two also yield $|C_0|$. The full three-pair law is determined by $(M_0,C_0^3)$, since multiplying $C_0$ by a cube root of unity permutes the hidden phases.

When $s<2v$ the imaginary parts of $M_0$ on the two routes have opposite signs. At $s=2v$, uniform address tables with $\theta_\pm=\pm v$ and $\varepsilon_\pm=\mp2v$ give the same $M_0$ and opposite $C_0$. This is the first exact collision for both one and two pairs. `NUM` The threshold is about $0.209675$ radians.

For three pairs the threshold depends on the phase shift the tables can give $B$. Set $m=A(\cos 2\phi_1+\cos 2\phi_2)/2$ and $S=(\sin 2\phi_1+\sin 2\phi_2)/2$. Pooling the four tables forces opposite real weight deviations at the two heights. The per-table total variation budget bounds the change in the mean of $f^2$ by $(16/225)d$. Together these give $|\arg B|\le\beta=\arctan((16/225)dS/m)$. The whole segment $B=m+iy$ for $|y|\le(16/225)dS$ is attainable by transferring mass between address classes with $f^2=0$ and $16/225$, reversing the transfer at the conjugate label.

For $s<\pi$, equality of $M_0$ across routes forces $u_+=-u_-\ne0$ and $\theta_++u_+=\theta_-+u_-$, by positivity of $\cos u$ and the phase bounds. Equality of $C_0^3$ would then require $-B_+/B_-$ to be a cube root of unity, excluded by $2\beta<\pi/3$. At $s=\pi$, both routes can take $\varepsilon=\pi$, making $M_0=0$. Here $2X+2\beta<2\pi/3$, so the only phase match is equality of $\theta+\arg B$ on the two routes. The choice $\theta_\pm=\pm v$ and $B_\pm=m(1\mp i\tan v)$ attains this with table budget $d_*=m\tan(v)/((16/225)S)$. `NUM` The first two ordinates give $0.0578132<d_*<0.0578136$. Thus at $d=0.1$ the first three-pair collision is at $\pi$. A table budget below $d_*$ leaves too little phase shift for a collision at any dither budget, since $\varepsilon$ can be reduced modulo $2\pi$.

The fourth-phase dither budget $s$ and report error are separate constraints. At $s=2v,d=0.1$, the smallest common absolute error radius on every reported $R_k(\lambda)$ on each route that permits a shared report lies in $(5\times10^{-9},1.28\times10^{-8})$ (`NUM`). Redrawing $h$ for every pair reduces the block moments to powers of the one-pair mean. If each route can fit its own $\alpha$, shifting one by $\pi/2$ removes the sign difference in $C_0$ at $s=2v$. These bounds compare population count laws of the specified instrument. [Fourier extraction, exact collisions and interval calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7347100904)

## Orientation on the periodic Klein strip

<a id="mirror-arc-klein-spin-periodic-unfolding-control"></a>

**Do a Klein seam and a $720^\circ$ spin return by themselves force a planar unfolding to lose its translational periods?** `MODEL` On a unit-square tiling put $a(x,y)=(x+1,y)$ and $b(x,y)=(-x,y+1)$. Identifying under $a,b$ gives a compact flat Klein bottle, with $bab^{-1}=a^{-1}$ and $b^2$ a vertical translation by two. Attach two independent marks to the cells in row $r$. The first is the throat label $J^r(1,2,3,4)$ from [§30.8](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md). The second is an internal spin reference $i^r$, the continuous lift of successive half turns about one axis. A horizontal step preserves both labels. The row glide advances both by one step.

`ARGUED` After two steps the transverse throat coordinates reverse and the spin label changes sign. After four steps both return. The fully decorated planar covering still has two independent translation periods $(1,0),(0,4)$. Attaching the same local octant labels to each square and transporting them under the row reversal also preserves the four-row period. The spin reference is an internal mark carried by the cell with its transformation specified independently.

The Spectre and Chair44 examples in [§30.9](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md) therefore raise a further testable question in their respective dimensions: which global translations do their boundary or contact rules exclude? The periodic example above uses the square matching rule. It supplies a control for those unfoldings even when both orientation reversal and spin return are recorded.

<a id="mirror-arc-klein-heat-loop-orientation-window"></a>

**Can an observer distinguish odd from even glide parity on paths conditioned to close at a prescribed time?** `MODEL` Take the flat quotient used for the periodic stripe experiment with reflected tiles in §30.9. Its generators $g(x,y)=(x+L,-y)$ and $h(x,y)=(x,y+H)$, with $L,H>0$, satisfy the Klein relation $ghg^{-1}=h^{-1}$ of §30.8. Start a diffusion of generator $\Delta$ at $(0,y)$ on the quotient, condition it to return there at time $t>0$, and parallel transport an oriented orthonormal frame. Its plane lift ends at $(mL,(-1)^m y+nH)$, and the returned orientation is $(-1)^m$. This uses the flat stripe matching rule. [Periods, seams and spinor readings](#mirror-arc-klein-spin-periodic-unfolding-control)

`ARGUED` Write $A_j=\sum_{m\equiv j\bmod 2}\exp[-(mL)^2/(4t)]$ and $B(s)=\sum_{n\in\mathbb Z}\exp[-(nH-s)^2/(4t)]$. Sum the planar Gaussian heat kernel over deck images and normalize by the weight of all returning paths. The probability of an orientation reversal is

$$
P_y(t)=\frac{A_1 B(2y)}{A_0 B(0)+A_1 B(2y)} .
$$

The glide axis gives $P_0(t)>P_{H/4}(t)$ at every finite $t>0$. Indeed the $k$th Fourier coefficient of $B(s)$ is $\sqrt{4\pi t}\,e^{-4\pi^2tk^2/H^2}/H$. In $B(0)-B(H/2)$ all odd modes add with positive sign. Keeping the nearest images gives the short-time laws

$$
P_0(t)\sim 2 e^{-L^2/(4t)},\qquad
P_{H/4}(t)\sim 4e^{-(L^2+H^2/4)/(4t)} .
$$

For the translation vectors $A,B$ of the stripe card the primitive orthogonal lattice basis is $(A-B,B)$, and $g^2$ translates by $A-B$. Thus $L=|A-B|/2$ and $H=|B|$. In unit tile-edge lengths the card's boundary steps give $L^2=3/2$ and $H^2=24+12\sqrt3$. At $t=1/16$ the reversal probability is approximately $0.004933049$ on axis and $3.520337\times10^{-22}$ at $H/4$. [Stripe lattice and glide checks](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/tests/spectre-chair44-taiji-klein-sandbox.test.mjs#L110-L128)

A separate square-metric example with $L=H=1$ gives $0.03533684$ and $0.02534883$ at the same $t$. Two glides restore the frame orientation and displace the plane lift by $2L$. Endpoint, global duration, frame orientation and lifted endpoint can thus be checked separately in the same return experiment. A probability for an aperiodic Spectre or Chair44 unfolding would require its own matching space and path weights.

<a id="mirror-arc-klein-orientation-two-clock-inverse"></a>

**Can two observers recover the stripe dimensions and their relative position by reading only the orientation of returning frames at prescribed times?** `MODEL` On the [flat Klein stripes](#mirror-arc-klein-heat-loop-orientation-window), put one observer on the glide axis $y=0$ and the other on an unknown parallel line. At the same calibrated diffusion time $t$, each reads the reversal probability of its own based bridge. Write the odds as $O_y=P_y/(1-P_y)$ and put $d=\operatorname{dist}(2y,H\mathbb Z)$. The second observer lies a perpendicular distance $d/2$ from the nearest glide axis.

`ARGUED` The image formula for returning paths gives $O_0=A_1/A_0$, independent of the vertical period $H$. The odds ratio $R(t)=O_y/O_0=B(2y)/B(0)$ is independent of the horizontal glide length $L$. The nearest images give

$$
\lim_{t\downarrow0}-4t\log O_0(t)=L^2,\qquad
\lim_{t\downarrow0}-4t\log R(t)=d^2 .
$$

A tie between two closest images changes a finite multiplicity which disappears under the $t\log$ scaling. When $d>0$, the first pair of nonconstant Fourier modes of the vertical heat kernel also gives

$$
1-R(t)\sim 2\bigl(1-\cos(4\pi y/H)\bigr)e^{-4\pi^2t/H^2}\qquad(t\to\infty).
$$

Consequently $-\lim_{t\to\infty}t^{-1}\log(1-R(t))=4\pi^2/H^2$. The two orientation curves determine $L,H$ and the distance to the nearest axis. Reflection $y\mapsto-y$ and translation $y\mapsto y+H/2$ preserve both records and account for the coordinate ambiguity. If both observers lie on glide axes, $R\equiv1$ and every positive $H$ gives the same records. Recovery of spatial dimensions here uses a diffusion coefficient calibrated to one.

## Two observation windows on transported heat paths

Condition the bridge between antipodes at an intermediate time, lift its phase, and then compare two windows. The measured overlaps determine which offsets can be recovered.

<a id="mirror-arc-heat-bridge-hopf-zero-four-azimuths"></a>

**If a zero fixes the equatorial midpoint azimuth, which prime signal survives four observation directions separated by right angles?** `MODEL` Start at the north pole and end at the south pole, with diffusion time $t>0$ per leg. The [equatorial transport](#mirror-arc-heat-bridge-hopf-equator-charge) gives $F_m=F_m(t,\pi/2)$. Fix integers $n\ge2$ and $m\ge1$. For each positive zero ordinate $\gamma$, prepare the midpoint azimuth $\phi_\gamma=\gamma\log n\bmod 2\pi$ and read $\operatorname{Re}(U^m)$ from the conditional heat bridge. Averaging with its conjugate ordinate gives the same real reading. Count each pair once at its positive ordinate with analytic multiplicity. If four equally weighted preparations use $\phi_\gamma+j\pi/2$ for $j=0,1,2,3$, the expected reading on each row is

$$
\mathbf{1}_{4\mid m}\,F_m\cos(m\gamma\log n).
$$

This follows by summing four roots of unity. A single preparation replaces the indicator by one.

`ARGUED` Use the book's [frozen classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) and set $x=n^m$ in the [fixed-frequency explicit formula in Appendix C.1](appendix-c.md). Sum the expected readings for $0<\gamma\le T$ and divide by $T$. For the four preparations the limit is

$$
-\mathbf{1}_{4\mid m}\,F_m\,\frac{\Lambda(n^m)}{2\pi n^{m/2}} .
$$

For $t=1/16$ and $n=2$, the single-azimuth first harmonic tends to approximately $-0.07729760$. The four-azimuth first harmonic vanishes on every row, and the fourth harmonic tends to approximately $-0.02383766$, using $\Lambda(16)=\log 2$. When $n=6$ the prime-power coefficient vanishes for every fixed positive harmonic. In this preparation experiment the explicit formula supplies the prime-power coefficient, transport along the two legs supplies $F_m$, and the choice of azimuths determines which harmonics can be observed.

<a id="mirror-arc-prime-rotor-two-window-phase-inverse"></a>

**Can a scan of the second window recover the angle traversed between two observations?** `MODEL` In the [two cuts of a single path](#mirror-arc-heat-bridge-two-observer-cuts), let $V$ be the relative azimuth. The first azimuth is uniform and independent of $V$. Use windows of common width $w\in(0,2\pi)$ and rotate the second by $\alpha$ relative to the first. Record their joint acceptance $C_w(\alpha)$. Let $\widehat C_w(m)$ be the integral of $C_w$ against $e^{-im\alpha}d\alpha/(2\pi)$. Holding $V$ fixed and integrating over the common azimuth gives the circular autocorrelation of the sector indicator. Averaging over $V$ yields

$$
\widehat C_w(0)=(w/2\pi)^2,\qquad
\widehat C_w(m)=\frac{|1-e^{imw}|^2}{4\pi^2m^2}\,\mathbb E[e^{-imV}]\quad(m\ne0).
$$

`ARGUED` The right-angle sector $w=\pi/2$ has a positive multiplier when $4\nmid m$, a zero multiplier at nonzero multiples of four and a constant-mode multiplier of $1/16$. Two probability laws give identical scans exactly when their difference has zero Fourier coefficients at all $4\nmid m$. Their difference has zero total mass. By Fourier uniqueness the stated condition is equivalent to invariance of this signed measure under a quarter turn. The relative-angle densities $(1\pm\cos 4v)/(2\pi)$ therefore yield identical scan curves. Now choose polar axis $+k$ and equatorial boundary ray $i$. Conjugation by the [norm-five prime rotor](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-prime-orbit-origin-residue) $q=1+2k$ gives $qiq^{-1}=(-3i+4j)/5$. The counterclockwise width between these rays $w\in(0,\pi)$ has $u=e^{iw}=(-3+4i)/5=(1+2i)/(1-2i)$. If $u$ were a root of unity, the rational number $u+\bar u=-6/5$ would be an algebraic integer, contrary to its nonintegrality. Thus every nonzero frequency has strictly positive window coefficient. The full scan recovers every Fourier coefficient of the relative-angle law and thereby uniquely determines that probability measure. In the example the two acceptance probabilities at $\alpha=0$ differ by $72/(625\pi^2)$, since $|1-u^4|^2=2304/625$.

This experiment also quantifies linear error propagation. Write $(1+2i)^m=A_m+iB_m$ for $m\ge1$. Then $|1-u^m|^2=4B_m^2/5^m$ with $B_m$ a nonzero integer. An absolute error of at most $\varepsilon$ in scan coefficient $m$ gives an absolute error of at most $\pi^2 m^2 5^m\varepsilon$ in the recovered path coefficient. This bounds the error for a specified harmonic. Uniqueness across all harmonics uses the complete noiseless scan.

<a id="mirror-arc-prime-zero-scan-window-overlap"></a>

**When conjugate zero ordinates set the rotation of the second window, what prime signal do two cuts detect?** `MODEL` For the [two-window azimuth scan](#mirror-arc-prime-rotor-two-window-phase-inverse), keep the path preparation fixed and set $\alpha=\gamma\log n$ in turn at each positive zero ordinate $\gamma$, for an integer $n\ge2$. Average the joint acceptances at positive and negative angles, counting each conjugate pair once with analytic multiplicity. With $N(T)$ counting $0<\gamma\le T$, subtract $N(T)(w/2\pi)^2$ from the summed readings and divide by $T$.

`ARGUED` The overlap of two fixed sectors is continuous and piecewise linear. Averaging it over the law of relative azimuth $V$ preserves its Lipschitz bound. The full scan thus meets the absolute continuity requirement of Corollary 5 of Ford and Zaharescu. The book’s [classical critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) places the corresponding zeros on the critical line. Take their frequency parameter to be $\log n/(2\pi)$. For a prime power $n=p^a$ the limiting normalized residual is

$$
-\frac{\log p}{\pi}\sum_{m\ge1}\frac{|1-e^{imw}|^2}{4\pi^2m^2}
\,\operatorname{Re}\mathbb E[e^{-imV}]\,n^{-m/2}.
$$

For $n$ with at least two distinct prime factors the limit vanishes. The prime-power coefficient at each harmonic agrees with the fixed-frequency formula of [Appendix C.1](appendix-c.md). The test-function theorem justifies taking the limit for the entire scan. [Ford and Zaharescu, Corollary 5](https://ford126.web.illinois.edu/wwwpapers/fz.pdf)

A smooth meridian gives $V=0$. With $y=n^{-1/2}$ and $\operatorname{Li}_2(z)=\sum_{m\ge1}z^m/m^2$ the prime-power limit becomes

$$
-\frac{\log p}{2\pi^3}\bigl(\operatorname{Li}_2(y)-\operatorname{Re}\operatorname{Li}_2(ye^{iw})\bigr).
$$

For $n=2$ the right-angle window $w=\pi/2$ gives approximately $-0.01133137012$, and the norm-five rotor aperture $e^{iw}=(-3+4i)/5$ gives approximately $-0.01492726152$. If the two observations use independent uniform azimuths, every joint acceptance equals its baseline fraction and the residual vanishes at every cutoff. The zeros set the scan angles in this experiment. Taking both observations on the same path changes the response.

<a id="mirror-arc-heat-bridge-two-quarter-windows-replay"></a>

**At finite time, how many paths do two identical quarter-azimuth windows pass together?** `MODEL` In the [two-meridian-cut experiment](#mirror-arc-heat-bridge-two-observer-cuts), take total duration $T$ and observe at $T/3,2T/3$. Now fix the respective colatitudes at $\pi/3,2\pi/3$ using the continuous conditional law from the joint density. The first and last heat kernels are then constant. For azimuth difference $v\in[-\pi,\pi]$, the middle central angle has cosine $x(v)=-1/4+(3/4)\cos v$. The fraction of global rotations allowing both observations through a common window of width $\pi/2$ is $w(v)=(\pi/2-|v|)_+/(2\pi)$. Its mean under the normalized weight $K_{T/3}(\arccos x(v))\,dv$ is the joint acceptance probability.

`ARGUED` Expand $4\pi K_{T/3}$ as $\sum_{\ell\ge0}(2\ell+1)e^{-(T/3)\ell(\ell+1)}P_\ell(x(v))$. Truncate at $L$ and write the result as $\sum_{m=-L}^L a_m e^{imv}$. Real symmetry gives $a_{-m}=a_m$. The Fourier coefficients of the azimuth window give the truncated joint acceptance

$$
\frac1{16}+\frac1{a_0}\sum_{m=1}^L a_m\frac{1-\cos(m\pi/2)}{\pi^2m^2}.
$$

Substitution of $-1/4+3(z+z^{-1})/8$ for $x$ gives the Laurent coefficients by the three-term recurrence. If $R$ is the sum of the positive spectral weights starting at $L+1$, then $|P_\ell(x)|\le1$ bounds the denominator error by $R$ and the numerator error by $R/16$ in this normalization, using the mean of $w$. At $T=1/4,1/16,1/64$, 500-bit ball arithmetic with respective cutoffs $64,64,256$ gives the rounded values $0.19465021488928,\ 0.22267194040862,\ 0.23637696252301$.

At short times the relative azimuth divided by $\sqrt T$ tends to a centered normal with variance $v_*=4/(\pi\sqrt3)$. With both latitudes fixed, the one-dimensional heat exponent has a positive quadratic term near zero and a positive energy gap away from zero. Its Gaussian tail bound gives convergence of the first absolute moment too. The linear slope of the window overlap gives joint acceptance $1/4-\sqrt{2v_*/\pi}\,\sqrt{T}/(2\pi)+o(\sqrt T)$. The leading loss at finite time comes from paths near the window edges.

<a id="mirror-arc-one-prime-two-origin-path-law"></a>

**Can conjugate zeros resolve the sign of a path turn using powers of a single prime $p$?** `MODEL` Use the [zero-driven two-window scan](#mirror-arc-prime-zero-scan-window-overlap). Choose the directed aperture $w$ with $e^{iw}=(-3+4i)/5$, put $b_m=|1-e^{imw}|^2/(4\pi^2m^2)>0$, and write $c_m=\mathbb E[e^{-imV}]$. Preset the second window to offset $\beta$ and take paired readings at $\beta\pm\gamma\log(p^a)$. For each fixed $a\ge1$ take the baseline-subtracted height limit and multiply by $-\pi/\log p$. The preceding formula gives the value at $y_a=p^{-a/2}$ of

$$
G_\beta(y_a)=\sum_{m\ge1} b_m\operatorname{Re}(e^{im\beta}c_m)y_a^m .
$$

`ARGUED` At each reference angle the exact limits for $a=1,2,\ldots$ determine this power series. It is analytic on the unit disk, and $y_a\to0$. Given the first $m-1$ real coefficients, subtract their polynomial from $G_\beta(y_a)$, divide by $y_a^m$ and let $a\to\infty$ to extract coefficient $m$. Use two reference angles $0,w$. The first recovers $\operatorname{Re}c_m$, and the second recovers $\cos(mw)\operatorname{Re}c_m-\sin(mw)\operatorname{Im}c_m$. Since $e^{iw}$ is not a root of unity, $\sin(mw)\ne0$ for all $m\ge1$. All the resulting circle Fourier coefficients uniquely determine the probability law of $V$.

For example, the constant turns $V=\pi/2$ and $V=-\pi/2$ give identical prime-power residuals at $\beta=0$. At $\beta=w$ their first power-series coefficients differ by $2b_1\sin w=32/(25\pi^2)$. Each exponent $a$ is held fixed for the height limit, before taking $a\to\infty$ in coefficient extraction. Reconstructing a high harmonic from finite-height readings additionally requires control of the error amplified by division by $y_a^m$.

<a id="mirror-arc-prime-aperture-connected-maximum"></a>

**Which angular window reveals the largest prime-power signal at a prescribed throughput?** `MODEL` In the smooth-meridian preparation of the [zero-driven scan](#mirror-arc-prime-zero-scan-window-overlap), let both windows use the same set $E$, a finite union of circle arcs. Normalize circle measure $\sigma$ to one and prescribe the transmitted fraction $\sigma(E)=\eta\in(0,1)$. The overlap function is still Lipschitz, so the height limit for the full scan applies at $n=p^a$. Put $y=n^{-1/2}$ and $f=\mathbf{1}_E$. Multiplying the residual by $-\pi/\log p$ gives

$$
S_y(E)=\sum_{m\ge1}|\widehat f(m)|^2y^m
=\tfrac12\left(\int_E\int_E P_y(\theta-\phi)\,d\sigma(\theta)d\sigma(\phi)-\eta^2\right),\qquad
P_y(v)=\frac{1-y^2}{1-2y\cos v+y^2}.
$$

The second equality uses the Fourier coefficients $y^{|m|}$ of $P_y$. This Poisson kernel decreases strictly with circle distance. The circle rearrangement inequality gives $S_y(E)\le S_y(I)$ for a single arc $I$ of measure $\eta$. A connected arc thus attains the largest possible residual magnitude. [Convolution rearrangement on the circle](https://doi.org/10.1080/17476938908814351)

`ARGUED` The same throughput also permits arbitrarily small residuals. Define $E_q=\{\theta:q\theta\bmod 2\pi\in I\}$, a set of $q$ equally spaced short arcs. Its nonzero Fourier modes are multiples of $q$, with coefficient $qm$ equal to the original coefficient $m$. Hence $S_y(E_q)=S_{y^q}(I)$. The leading term is $y^q\sin^2(\pi\eta)/\pi^2$ and the remainder is $O_\eta(y^{2q})$. For $n=2,\eta=1/4$ and $q=1,4,64$, the height residuals before rescaling are approximately $-0.01133137,\ -0.00316369,\ -2.60247\times10^{-12}$, respectively. The residual stays strictly negative for each finite $q$, and all three windows have identical throughput. The arrangement of the accepted directions controls the visible size of the prime-power reading.

## Minimum bit changes for a negative two-tick spin lift

<a id="mirror-arc-two-native-address-negative-lift-bit-cost"></a>

**If two native ticks close projectively with a negative spinor sign, how many address bits must the second tick change?** `MODEL` Start at $q=1$, apply $(L,R)$, then $(A,B)$. Each trigram is $(1+u)/2$, where the three imaginary coordinates of $u$ are $\pm1$. Let $x$ count the differing bits of $A$ and $L$, and $y$ those of $B$ and $R$. The endpoint is $AL(BR)^{-1}$. To interpret the record as a continuous spin path, specify the short great-circle arc from $1$ to each unit trigram. During a tick apply the left and right arcs simultaneously through the bilateral action and begin the next tick at the previous endpoint.

`ARGUED` For two trigrams differing in $x$ bits, the real part of their product is $(1-(3-2x))/4=(x-1)/2$. A signed endpoint of $-1$ requires $AL=-BR$, hence $x+y=2$. An endpoint of $+1$ requires $AL=BR$, hence $x=y$. Both close in a projective readout. Two changed bits can realize the negative sign. For example, listing imaginary signs in $i,j,k$ order, choose $L=(---),R=(--+),A=(+--),B=(-++)$. Direct multiplication gives $AL=-BR$.

The multiplicities can be checked by enumerating eight choices for each of the four trigrams. When $AL=-BR$, counting by $(x,y)$ gives $24,96,24$ in classes $(0,2),(1,1),(2,0)$ respectively. For $AL=BR$ the classes $(0,0),(1,1),(2,2),(3,3)$ give $8,96,72,64$. Thus among uniformly weighted projectively closed records with $x=y=1$ the two signs are equally frequent. Under the specified continuous lift a word ending at $-1$ traces a nontrivial loop in $SO(3)$. Applying the word once more takes $-1$ back to $+1$ because the bilateral action commutes with an overall minus sign. This gives a six-bit address test for the spin closure discussed in the [projective throat experiment](#mirror-arc-klein-spin-periodic-unfolding-control).

## Shutter tolerance for the first 128 zeros

<a id="mirror-arc-zero-index-at-shutter-threshold"></a>

**How accurate must the shutters be to guarantee at least 100 detour detections in the first 128 zeros?** `MODEL` Use the [two prime-clock shutters](appendix-g-finite-clock-calibration.md#mirror-arc-proper-time-prime-snapshot-probability) with time measured in runs. Write $b=5/9$ and $u_{n,p}=\{\gamma_n\log p/(2\pi)\}$ for $p=2,3$. Timing errors of size up to $e$ are allowed independently at each shutter on each row. A hit requires a reading in the open transit interval. The better shutter on row $n$ has signed clearance

$$
m_n(s)=\max_{p=2,3}\min\{u_{n,p}-s,\ s+b-u_{n,p}\}.
$$

Write $m_{(k)}(s)$ for the $k$-th largest value. Every start retains at least $k$ rows under all allowed errors exactly when $e<e_k$, where $e_k=\min_{0\le s\le1-b}m_{(k)}(s)$. A shutter that reaches the boundary can miss the interior, which explains the strict inequality.

`CERT` For the first 128 actual zeros both limiting rows occur at $s=0$. The threshold for retaining 101 rows is $e_{101}=b-u_{108,2}$, about $2.313516\%$ of a run. For 100 rows it is $e_{100}=b-u_{25,3}$, about $2.732009\%$. At the latter threshold the prime-three shutter for zero 25 can fire just as the detour ends. Its prime-two shutter is already outside the window.

`ARGUED` Each $m_n$ and each order statistic is piecewise one of the lines $u_i-s$ and $s+b-u_j$, where $i,j$ span the 256 phases. A minimum occurs at a domain endpoint or at a crossing $s=(u_i+u_j-b)/2$ in the domain. Lines with the same slope have no isolated crossing.

`CERT` Enclose the positive zeros with 128-bit interval arithmetic, certify $h_i=\lfloor10^{10}u_i\rfloor$ separately for each phase, and use $(h_i+1/2)/10^{10}$ as its midpoint. In units of $1/(36\cdot10^{10})$, each phase and each candidate start has midpoint error at most 18. The order statistic at a candidate has error at most 36 because minimum, maximum and order statistics are all 1-Lipschitz under uniform perturbations. Keep every candidate within 18 units of the domain. For both $k=101$ and $k=100$, all candidate midpoint readings other than that at the fixed start zero exceed its reading by at least $37354544$ units. The two midpoint readings at zero are $8328656522$ and $9835232690$ units respectively. Both are separated from their neighboring ranks by over $32000000$ units. Comparing the two shutters and the two boundaries on each limiting row yields the zero indices and right-boundary formulas above. [Zero enclosure routine](https://python-flint.readthedocs.io/en/latest/acb.html#flint.acb.zeta_zeros)
