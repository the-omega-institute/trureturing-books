# Genus-one families of rational waist paths

## Fixed first legs and the genus-one matching curve {#ou-waist-pinned-genus-one}

`ARGUED / CERT` There are infinitely many rational acute waist paths with one and two right joins, the same endpoints, physical length, and terminal fixed-start normal clock. They can have distinct initial and final great circles. One family fixes the first two half-angle tangents of the three-leg path at $1/18,1/21$, and its third half-angle tangents accumulate at $11/24$. Use the regular round waist, whose physical arc lengths are $r_0=(\sqrt2-1)/2$ times their angle. [Actual waist and signed transport](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport)

Let $A,B,C,D$ be the three-leg vertices and $\alpha,\beta,\gamma$ the acute angles. Set $a=\cos\alpha$, $b=\cos\beta$. The right turns make the two outer transverse components parallel to $B\times C$. For their relative sign $\sigma=\pm1$, the endpoint overlap is
$$
 H=ab\cos\gamma+\sigma\sin\alpha\sin\gamma.
$$
The one-turn angles $p,q$ must satisfy $p+q=L=\alpha+\beta+\gamma$ and $\cos p\cos q=H$. Put $K=\cos L$, $M=2H-K$, $k=\cos(\alpha+\beta)$, $u=\cos(\alpha-\beta)$, and $v=2\sigma\sin\alpha+\sin(\alpha+\beta)$. Then $M=u\cos\gamma+v\sin\gamma=\cos(p-q)$. If $0<L<\pi$, two acute $p,q$ exist precisely for $\max(0,K)<H\le(1+K)/2$, by the bound $|p-q|<\min(L,\pi-L)$. The cosine sum and difference have squared values $(1+K)(1+M)$ and $(1-K)(1-M)$. Their rational square roots give rational acute leg cosines. With $a_1=\cos p,\ b_1=\cos q$, a comparison joint is
$$
 X=\frac{(a_1-Hb_1)A+(b_1-Ha_1)D\ \pm(H-K)(A\times D)}{1-H^2}.
$$
Its dot products with $A,D$ are $a_1,b_1$. The identity $(H-K)^2=(1-a_1^2)(1-b_1^2)$ gives unit norm, and $H=a_1b_1$ gives the right join.

For rational vertices the sine lengths of adjacent legs are rational multiples of one another. At a join, the two rational perpendicular tangent vectors lie along $V$ and the rational cross product of the vertex with $V$, for one rational $V$. Therefore the three sines lie in $\sqrt d\,\mathbb Q$ for one positive rational $d$. Write $\tan(\gamma/2)=\sqrt d\,t$ and $\tan((\alpha+\beta)/2)=\sqrt d\,m$. Conversely $t\in\mathbb Q$ realizes a rational $D=\cos\gamma\,C+\sigma(\sin\gamma/\sin\beta)(B\times C)$ in the chosen orientation. The two square conditions become a pair of projective quadrics
$$
 \begin{aligned}
 Y_+^2&=(1+k)F_+(t,z),&
 Y_-^2&=d(1+k)F_-(t,z),\\
 F_\pm(t,z)&=(1\pm u)z^2\pm2v\sqrt d\,tz+d(1\mp u)t^2.
 \end{aligned}
$$
On $z=1$, the cosine sum and difference are $Y_+(1-dmt)/(1+dt^2)$ and $Y_-(m+t)/(1+dt^2)$. These formulas use $1+K=(1+k)(1-dmt)^2/(1+dt^2)$ and $1-K=d(1+k)(m+t)^2/(1+dt^2)$. Both removed factors are nonzero in the acute region.

The two discriminants are $4d(u^2+v^2-1)$, where
$$
 u^2+v^2-1=4\sin\alpha\,(\sigma+b)(\sigma\sin\alpha+a\sin\beta).
$$
This vanishes in the acute region exactly for $\sigma=-1$ and $\tan\alpha=\sin\beta$. There $v=\sin(\alpha-\beta)$ and the matching angles are $\alpha,\beta+\gamma$ in either order. In every other case $F_+,F_-$ have simple, disjoint roots. A common root would require $z^2+dt^2=0$ by addition, while $u>0$ makes the real part of the substituted coefficient of $t^2$ nonzero. The two independent quadratic extensions give a degree-four cover of the projective line with four branch points, two points of index two above each. Riemann–Hurwitz gives genus one. A nonconstant rational-function parameter for the third leg and comparison joint would induce a nonconstant map from the projective line to this smooth curve, excluded by the same formula.

## A certified infinite family with distinct endpoint arcs {#ou-waist-pinned-infinite-family}

Take $d=1$, $\sigma=1$ and half-angle tangents $1/18,1/21,11/24$. Then $(k,u,v,m)=(416/425,71816/71825,471/1105,39/377)$. The quadrics have a point $O_C$ at $t=0$ with $(Y_+,Y_-)=(10991/5525,87/5525)$, and a point $P_C$ at $t=11/24$ with $(Y_+,Y_-)=(87/40,-29/120)$. The one-turn half-angle tangents are $1/3,3/14$. The exact overlap pair $(H,K)=(748/1025,496/1025)$ gives strict acute matching. For the two signs in the joint formula, the pairs $(\det[A,B,X],\det[C,D,X])$ are $(-906444/26017225,47367936/163143305)$ and $(823284/18503225,-28917504/116026105)$. Their nonzero values exclude a shared initial or final great circle and persist on a real neighborhood of $P_C$.

Use $O_C$ as the elliptic origin and map to the quartic $y^2=F_+(t,1)F_-(t,1)$ by $y=Y_+Y_-/(1+k)$. Write the quartic as $e+f t+g t^2+j t^3+\ell t^4$ and $q_0=1137/71825$, so $q_0^2=e$ and $y(O_C)=q_0$. Set
$$
 x=\frac{2q_0(y+q_0)+ft}{t^2},\qquad
 w=\frac{2(x^2-4q_0^2\ell)t-2fx-4q_0^2j}{4q_0}.
$$
Eliminating $y$ gives
$$
 w^2=x^3+gx^2+(jf-4q_0^2\ell)x+q_0^2j^2+\ell f^2-4q_0^2\ell g .
$$
The map sends $O_C$ to infinity, so it is a homomorphism on the smooth elliptic curves. The image of $P_C$ is $(-19382407362/5158830625,36070272/17850625)$. Modulo $11$ and $19$ the three coefficients following $x^3$ are $(10,8,2)$ and $(15,1,6)$, with nonzero discriminants $4,11$. The curve modulo $11$ has eight points, while the image $(15,11)$ modulo $19$ has order twelve. A rational torsion point with this second reduction would have a nontrivial $3$-primary part, which injects at the good prime $11$ and is excluded by the size eight. Therefore $P_C$ has infinite order.

The points $P_C+[2n]P_C$ are dense in its real component, since the real identity component is a circle and the component group has order at most two. Distinct rational parameters thus accumulate at $11/24$ in the open acute and nonshared neighborhood. Each has common length $r_0L$ and the same terminal value $-\log H$ of the fixed-start normal clock. With a common positive leg-reset gain $g_0$ the three-leg clock exceeds the two-leg clock by $g_0\log(H/(ab\cos\gamma))>0$, since $\sigma=1$. The matched endpoints and elapsed time retain this distinction between the two clock readings.

~~~sh
python3 experiments/ch39-omega-research/replay/waist-pinned-genus-one.py
~~~

The third multiple of the image of $P_C$ also gives an explicit second match. The inverse quartic coordinate is $t=676476338332153/903778062580008$. The replay verifies both rational squares and the strict acute inequalities at that parameter.

## The common clock leaves a signed spin gap {#ou-waist-pinned-spin-gap}

Close the two routes by the same oriented chord and use the based frame of the round waist. For an oriented unit-sphere triangle $U,V,W$, a signed half-angle spin ray has coordinates $(1+U\cdot V+V\cdot W+W\cdot U,\det[U,V,W])$. This is the solid-angle formula, with the lift chosen continuously at the degenerate triangle. The three-leg polygon is the product of the triangles $ABC$, $ACD$. At the pinned point its ray slope is $74/3101$. The two one-turn mountings have slopes $-1/14$ and $1/14$. Thus the relative two slopes are $21/220$ and $-2065/43488$. Their normalized signed imaginary coordinates both have absolute value greater than $1/25$. The difference of the normalized tangent traces is the same for both mountings, $57820/9621677$. These strict gaps persist on a neighborhood of the point, so infinitely many rational matched routes retain a registered spin difference while sharing the same physical and fixed-start terminal clocks.

The same replay subdivides $|t-11/24|\le1/1000$ into 32 intervals. On both mountings it bounds the signed imaginary coordinate gap above $0.047$ and the normalized tangent trace gap above $0.0059$. The two endpoint determinants stay away from zero throughout.

One common intermediate time also separates the fixed-start clock histories. Use angular arclength $\ell=\alpha+\beta/2$, with physical time $r_0\ell$ divided by the common speed. In the verified neighborhood both one-turn leg angles exceed $\ell$, so that route is still on its initial arc. Its overlap with $A$ is $\cos\ell$. The twice-turned route is halfway along the second leg and has overlap $\cos\alpha\cos(\beta/2)$, since its tangent at the first join is perpendicular to the incoming tangent. The one-turn fixed-start reading exceeds the twice-turn reading there by
$$
 \log\frac{\cos\alpha\cos(\beta/2)}{\cos(\alpha+\beta/2)}
 =\log\frac{2261}{2249}.
$$
At the pinned point the terminal reset-clock gap is instead $g_0\log(3757/3325)$, with the twice-turned path having the larger reading.

The frozen critical-line theorem writes the first marked zero as $1/2+i\gamma_1$. At clock reading $s$ its unit mark is $e^{i\gamma_1s}$, and a clock difference $\delta$ gives a phase chord of $2|\sin(\gamma_1\delta/2)|$. The terminal fixed-start phase agrees exactly. At the common intermediate time the chord exceeds $0.0752$ on the whole interval. With unit reset gain the pinned terminal reset phase chord exceeds $1.5199$. Both numerical bounds use interval evaluation of the same first ordinate. [Frozen classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)

**A paired reading with a drifting phase reference.** `MODEL / ARGUED` At $t=11/24$ use the one-turn mounting of slope $-1/14$ and put $\Delta=\arctan(21/220)$. Write $\sigma=1$ for the two-turn route and $\sigma=-1$ for the one-turn route. Orthonormalize two independent theta lifts in their common Petersson space to obtain $U,V$ and use the ordering states $h_0=U\otimes V$, $h_1=V\otimes U$. Each packet has equal amplitudes on the two lines, with an adjustable relative phase, so its ordering probabilities are $(1/2,1/2)$. Assume coherent preparation and the phase controls and measurements described below. [Theta-lift pairing](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-rallis-bridge)

Use two labelled layouts, $s=+1,-1$, with four banks of two packets each. For each layout choose an integer row $k$ and one signed ordinate $\gamma$ shared by its four banks. Put $n=(9,10,12,15)$, $b=(1,2,-4,-8)$ and $F_j=2\pi b_j k/15+4\gamma\log n_j$. Program the sum of the two packet phases in bank $j$ to be $F_j$ for $j=1,2,4$ and $sF_3+\sigma\Delta$ for $j=3$. The three nonroute phase offsets can reset between pairs and are shared within each pair. In bank 3 bound each packet's phase error by $\Delta/4$ and require the sum $D$ of the four bank-3 errors to be independent of the ordinate pair.

Draw $q_s$ independently and uniformly from $\{0,1,2,3,4\}$ after setting the controls. With $\zeta_5=e^{2\pi i/5}$ and $v_s=(-1,-1,s,1)$, record $+1$ or $-1$ in bank $j$ on the line $(h_0\otimes h_0\pm\zeta_5^{q_sv_{s,j}}h_1\otimes h_1)/\sqrt{2}$, and $0$ on its orthogonal complement. Assume the eight bank outcomes are independent given the preparations and settings. Write $Z_s$ for the product of the four outcomes. For each layout a fair common reversal in bank 4 can make $Z_s$ have probabilities $(1/32,15/16,1/32)$ on $(-1,0,1)$ for either route. Averaging $256\zeta_5^{4q_s}Z_s$ over the outcomes and settings instead selects the phase combination $v_s$. The integer-row contribution is a whole number of turns and the ordinate contributes $\gamma\log16$.

Draw the first ordinate uniformly from the signed zeros through a cutoff $T$ containing at least one positive ordinate, counting multiplicity. For the second layout, reuse it with probability $1/2$ and otherwise redraw independently. With $M_T=\mathbb E e^{i\gamma\log16}$, the common nonroute offsets cancel in the paired score $\Im\mathbb E[256^2 Z_+Z_-\zeta_5^{4(q_+-q_-)}]$. Its factors are $(1+|M_T|^2)/2$ and $\mathbb E\sin(2\sigma\Delta+D)$. Since $|D|\le\Delta$, the scores have opposite signs and both magnitudes are at least $\sin(\Delta)/2=21/442$. An additive reporting error strictly smaller than $21/442$ preserves the distinction. [Paired-score calculation and error bounds](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7370270698)

**When the signed reference can change the ordinate pairing.** `MODEL / ARGUED / CERT` Use the same routes and ordering states with a different preparation. The imported critical-line theorem gives real part $1/2$ for every nontrivial zero. The cited finite count gives four signed ordinates through height $23$. In this preparation each ordinate has marginal probability $1/4$. Give equal-ordinate pairs total probability $5/8$. In each exposure the joint law of $(\Gamma_1,\Gamma_2,D)$ is symmetric under swapping the ordinates and satisfies $|D|\le\Delta$. Within each route the two settings share the full ordinate pairing and have joint laws within $5/24$ in total variation. At either setting the phase-error histograms of the two routes are within $1/10$ in total variation. [Classical RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [Ordinate intervals](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate) · [Count and simplicity](appendix-a-window-cutoffs-and-path-memory.md#ou-app-two-axis-weight-recovery)

At setting $j=\pm1$ inject the phase $2j\sigma\Delta$ and use the two ordering quadratures to read the complex mean of $\sec D\,e^{i(2j\sigma\Delta+(\Gamma_1-\Gamma_2)\log16+D)}$. The reference omits the spin phase and adds the calibrated phase $\beta=\gamma_1\log(64/63)$. Its preparation is within total variation $\eta$ of the fair mixture of the two settings on that route, with the same marginals and diagonal mass. One unknown plane orientation, allowing a reflection, acts on all three labelled readings in each fit.

The smallest budget admitting a common report is $\eta_*$ with $0.12905145<\eta_*<0.12905150$. For a collision, use the same law in both settings and on both routes. Put $5/8$ equally on the four diagonal cells at $D=\Delta$. Spread the remaining $3/8$ equally over the four ordered pairs of different absolute heights and opposite signs at $D=-\Delta$. In the reference, move mass $\eta_*$ equally from those pairs to the pairs of different absolute heights and equal signs at $D=-\Delta$. This preserves both marginals and the diagonal mass. At the threshold the move lowers the spectral argument by exactly $\beta$, so one reflection matches all three readings.

If the reference must also keep the full ordinate pairing, the first collision instead occurs at total variation between $0.29432595$ and $0.29432598$. With $\eta\le1/25$ even when the pairing can change, complex reporting error strictly below $0.0139820$ in each reading still separates the two routes. [Sharp thresholds and finite calculation](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7376980451)

### Two-packet exchange with a shared phase origin {#ou-equal-clock-packet-exchange}

`MODEL` A common phase origin removes the absolute phase from a single packet, while the pair can retain a relative phase. Take the one- and two-turn routes on the actual boundary with their prescribed speeds and wait. Apply gain $10000$ to the oriented transverse component to add phase $\theta_R$ to the first packet, giving $-1$ and $0$ radians on the two routes. Assume coherent preparation of equal-amplitude packets $\lvert\phi\rangle=(\lvert0\rangle+e^{i\phi}\lvert1\rangle)/\sqrt2$, with common relative-coherence visibility $0<V\le1$ and unchanged populations. The phase gain, exchange projector and Born readout are calibrated model inputs. [Actual-boundary routes and clocks](appendix-a-actual-normal-frame-dynamics.md#ou-actual-boundary-joined-clock-calibration)

Use the full critical-line spectrum from [@thm-ou-ch03-imported-rh], with weights proportional to analytic multiplicity times $h\operatorname{sinc}^2(h\gamma/2)$ on all signed ordinates, where $h=1/128$. Give the two packets phases $A+\theta_R+\xi$ and $B+\xi$, with $A=\Gamma\log5$, $B=\Gamma'\log10$ and common origin $\xi$. On a designated branch of probability $q$ use a shared draw $\Gamma'=\Gamma$. The other branch may use any coupling preserving both marginals, including incidental reuse. Both routes use the same joint law and hide the draws and branch labels.

`ARGUED` For measurements invariant under the common $U(1)$ action, average the density matrix over that action using normalized uniform measure on the circle. This gives population $1/4$ on each product basis state $00,01,10,11$. Only $10$ and $01$, with equal excitation number, retain an off-diagonal entry $Ve^{i\theta_R}K/4$ and its conjugate, where $K=\mathbb E e^{i(A-B)}$. A shared draw gives $-s$, with $s=-\mathbb E\cos(\Gamma\log2)>0$. Thus $K=-qs+(1-q)K_f$, where $K_f$ is the coherence on the other branch. All invariant measurements agree exactly when $K=0$. Set $\lambda=\arg(1-e^{-i})$ and project onto $(\lvert10\rangle+e^{-i\lambda}\lvert01\rangle)/\sqrt2$ on each route. The binary total variation is $V\sin(1/2)|\operatorname{Re}K|/2$.

At $q=7/10$ one can set $K=0$ by mixing two draws on the other branch. One draws the ordinates independently. The other draws their magnitudes independently and uses one fair random sign to align the signs of the phase sines. It preserves both marginals since each sign remains fair given its magnitude. The two coherences are real and lie on either side of $7s/3$. For an upper bound on $\operatorname{Re}K_f$ under any coupling, apply Cauchy–Schwarz separately to the centered cosines and to the sines, using just the marginal moments.

`CERT` Approximating the tent by smooth tests in the explicit formula gives interval bounds on the marginal moments. The set of designated shared fractions that admit identical readings is $[0,q_*]$, where $q_*=M/(M+s)$ and $M$ is the largest real coherence on the other branch. The maximum exists because fixed marginals make the couplings uniformly tight, and coherence is the expectation of a bounded function on the discrete ordinate pairs. Averaging the maximizing law with its simultaneous sign reversal makes the coherence real, so mixing with independence attains the necessary values throughout the interval. The interval calculation gives $0.70994<q_*<0.874906$. At $q\ge7/8$, the fixed exchange projector above gives binary total variation greater than $0.0000525\,V\sin(1/2)$ for any admissible coupling. [Couplings, moment bounds and projector calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7327104051)

For Theta carriers, choose two linearly independent rapidly decreasing source forms at a common level and compatible sharp data in the strict rank range, with both lifts in one Petersson space. Injectivity gives two independent directions, which can be orthonormalized there. The phase control still requires a construction of a Petersson-unitary action preserving this plane and acting on its two lines by the prescribed relative character. [Theta lift and spectral inner product](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1-1-rallis-bridge)

## Joint phase separation across the zero catalogue {#ou-waist-pinned-joint-phases}

At the pinned match and unit reset gain, let $x_1=2261/2249$ and $x_2=3757/3325$. The two retained phase differences under a common positive ordinate $\gamma$ are $(\gamma\log x_1,\gamma\log x_2)$ modulo $2\pi$. Their empirical law over $0<\gamma\le T$, counting multiplicities, converges to uniform measure on the two-dimensional torus.

For any nonzero mode $(k,l)\in\mathbb Z^2$, the rational number $x_1^k x_2^l$ and its inverse both avoid prime powers. Indeed $x_1=7\cdot17\cdot19/(13\cdot173)$ and $x_2=13\cdot17^2/(5^2\cdot7\cdot19)$. When both exponents are nonzero, the valuations at $173$ and $5$ are both nonzero. When one exponent vanishes, the other ratio itself has several prime factors. This also excludes the frequency zero. For the fixed angular frequency $k\log x_1+l\log x_2$, the fixed-frequency Landau estimate bounds the zero sum by $O_{k,l}(\log T)$. Dividing by the number of zeros gives $O_{k,l}(1/T)$ for each nonzero Fourier mode. Weyl's criterion gives the claimed joint law, and the two phase chords are simultaneously at least one on a limiting fraction $4/9$ of the retained zeros. [Fixed-frequency zero sum](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-2)

The earliest positive zero for which both chords exceed one is $\gamma_{78}$. The replay checks $\gamma_{77}\log x_1<\pi/3$, which excludes every earlier ordinate by the first chord alone. At $\gamma_{78}$ the two chords exceed $1.0004$ and $1.0317$. In a population comparison on the same matched routes, we can combine the two signs of an ordinate under a squared-height tag and test how much separation that tag preserves.

`MODEL / ARGUED / CERT` **Six clocks with a squared-height tag.** Use the mounting with relative spin $(220+21i)/221$ and let $t=4\arctan(21/220)$ and $s=\sin t$. Divide the prime channels into $(233,239,251)$ and $(257,263,269)$. All six share one signed draw $\Gamma$ and one unknown installation angle. The fourth-phase rates agree within each group and their calibrated difference across groups is $v_H=\log 2+2/H$ for $H>0$. When both groups take the one-turn route, the nine phase ratios from the first group to the second equal $e^{iv_H\Gamma}$. Sending the second group along the two-turn route multiplies them by $e^{2it}$. At each labeled analyzer setting $\beta=0,\pi/8$, take the absolute difference $D_\beta$ of the two unordered complementary squared projections. The identity $2D_\beta^2-1=\cos(4\phi-4\beta)$ recovers the fourth phase $e^{4i\phi}$ from the two settings. Taking ratios cancels the common installation angle.

Take two equally likely synthetic tags $Y=\Gamma^2/H^2$, with $v_H|\Gamma|$ equal to $2\pi$ and $\pi$ respectively, and both signs equally likely at each tag. A controller may use the signed ordinate and randomness to replace at most one unit fourth phase. Let $R$ be the mean of the nine cross-group ratios and put $N=\operatorname{Im}(e^{-it}R)$. On either clean assignment the two tags give opposite values of $N$, so both unweighted means vanish. Weight the two tags by $1/g$ and $-1/g$, where $g=(1+s)/3$. The weighted population means are then $-s/g$ and $s/g$. One replacement affects three of the nine terms. The directed normal component of each affected term can move at most from $-s$ to $1$, so a replacement moves the weighted reading toward the other mean by at most $g/g=1$.

The common cap on the two replacement probabilities must therefore be at least $s/g=2658846960/3271725601$ for the population means to agree. To attain it, replace with probability $s/g$ at each tag, choose a channel uniformly, and drive its three affected ratios to the required normal endpoint. Use the reflected cross-group correction about $e^{it}\mathbb R$ for the second assignment. The cross-group means then coincide on that line. The within-group means are real by uniform channel choice and agree under reflection. For these two tags, the single weighted mean thus requires the same replacement budget as the entire list of radial moments of the phase ratios. [Six-clock example, population threshold derivation, and rational check](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7364664981)

## The pinned family has three transport classes at one terminal clock {#ou-waist-pinned-clock-fibre}

`ARGUED / CERT` Keep the positive-sign family with fixed half-angle tangents $x=1/18$, $y=1/21$. Write $z=\tan(\gamma/2)$ for the third tangent, $H=A\cdot D$, $K=\cos L$ and $M=2H-K$. On this carrier the terminal clock $-\log H$ determines $z$ even when physical length is omitted. For each admissible rational $z$, the resulting fibre contains the designated three-leg route and exactly four rational two-leg routes. They give three signed transport classes with cardinalities $1,2,2$.

Indeed $1-M=(143641z^2-61230z+9)/(71825(1+z^2))$. The quadratic roots lie in $(0,1/100)$ and $(1/4,1)$ and are irrational, since the discriminant is strictly between $61187^2$ and $61188^2$. Admissible $z$ lies outside the interval between these roots. Here

$$
H(z)=\frac{4[1045(1-z^2)+234z]}{4225(1+z^2)}.
$$

Its derivative has the sign of $234(1-z^2)-4180z$. Thus it increases on the small admissible branch and decreases on the large one. The difference $H(z)-H(0)$ has the sign of $234-2090z$ on $z>0$, so the two branch ranges are disjoint. On each fibre, the equation $M=\cos(p-q)$ and the common total angle $p+q=L$ determine the acute leg angles up to order, and $M<1$ ensures $p\ne q$. The joint formula above gives two rational joints for each order, with opposite nonzero determinants $\det[A,X,D]=\pm(H-K)$.

Close the five paths by $D\to A$ in the oriented waist frame. The spin phases of the two-leg paths are $\pm\arctan k$, where $k=\tan(p/2)\tan(q/2)$. A fixed determinant sign gives the same phase for both leg orders. For the three-leg path in the orientation $A=(\cos\alpha,0,\sin\alpha)$, $B=(1,0,0)$, $C=(\cos\beta,\sin\beta,0)$ and $D=\cos\gamma\,C+(0,0,\sin\gamma)$, the phase is $\arctan r$ with

$$
r=\frac{y(x+z)}{1+xz}.
$$

The oriented triangles $ABC,ACD$ have spin slopes $xy$ and $\cos\alpha\sin\beta\,z/(1+\cos\alpha\cos\beta+\sin\alpha\,z)$ by the determinant formula. Adding the two phases gives the expression for $r$, with both phases positive and their sum below $\pi/2$. Write $V=(1+k)/(1-k)>0$, so $V^2=(1+M)/(1+K)$. The identity

$$
(1+M)(1-r)^2-(1+K)(1+r)^2
=\frac{16xz\bigl(1-y(x+z)\bigr)(1+r^2)}{(1+x^2)(1+y^2)(1+z^2)}
$$

gives $k>r>0$. The right side is positive because $1-y(x+z)>xz$ follows from $L<\pi$. The left side also equals $4(1+K)(k-r)(1-kr)/(1-k)^2$, with $r,k<1$. Hence the relative signed spin tangents of the three-leg path compared to the positive and negative two-leg mountings are $(r-k)/(1+rk)$ and $(r+k)/(1-rk)$. The spinor chord for any two phases $\phi,\psi$ is $2|\sin((\phi-\psi)/2)|$.

At $z=0$ one has $k=r=xy$. In the real matching branch there, the positive-side phase gap satisfies $\arctan k-\arctan r=(42/379)z+O(z^2)$, by differentiating $V^2$ and $r$. The even multiples of $P_C$ are dense in the real identity component of the matching curve. The two square-root coordinates are nonzero at $O_C$, so $z$ is a local parameter there. This yields admissible positive rational $z$ arbitrarily near zero and makes zero the infimum of the positive-side gap. On the opposite side $r>xy=1/378$, so the absolute imaginary coordinate of the relative spin is greater than $1/\sqrt{142885}$ throughout the admissible family.

The full fixed-start clock history gives a different partition of the same five paths. At angular arclength $s$, the two-leg overlap with $A$ changes from $\cos s$ to $\cos p\cos(s-p)$ at its single join. Its first derivative changes from $-\sin p$ to zero there. The three-leg history has both joins, with derivative changes from $-\sin\alpha$ to zero and from $-\cos\alpha\sin\beta$ to $\sin\alpha$. All overlaps are positive along the paths, so the fixed-start logarithmic clock preserves these kink locations. The full history identifies turn count and leg order, with the two reflected joints equal at each order. The signed transport identifies the reflection sign and groups the two leg orders at fixed sign. Together their reports distinguish all five paths. Any prime or zero filter that receives only the common terminal clock still receives the same input for every path in the fibre. [Prime-clock readouts](ch03-s04-s09-zero-readouts-and-prime-smoothing.md)

### The earliest fixed fraction for one clock sample

Write $S=\alpha+\beta$ and $\tau_*=\alpha/S$. The fixed sampling fractions that recover the partition of the full history are exactly $\tau\in[\tau_*,1)$, at angular arclength $s=\tau L$. On the small branch $z<1/1000$, as the quadratic above is already negative at $1/1000$. Then $\gamma<\alpha-\beta$ because $\tan((\alpha-\beta)/2)=3/379>z$. Also $M>\cos(\alpha-\beta)$ by $M-u=2z(v-uz)/(1+z^2)>0$, so $\min(p,q)>\beta$. To bound the larger leg, $\alpha>L/2$ and $\cos\alpha\cos(L-\alpha)<H$ by the positive outer-sign overlap formula. The function $\cos t\cos(L-t)$ decreases strictly for $L/2<t<L$, so $\max(p,q)<\alpha$. The sample has $s>\alpha$. If $s\le S$, the three overlaps have the form $\cos d\cos(s-d)$ for the distinct first leg lengths $d=p,q,\alpha$. Their pairwise differences are $-\sin(d+d'-s)\sin(d-d')$ and the sums $p+q=L$ and $\alpha+\min(p,q)>S$ exceed $s$.

If $S<s<L$ on the small branch, all three routes are on their last arcs. The overlaps are $H\cos(L-s)-d\sin(L-s)$ with endpoint derivatives $d$. The two one-turn derivatives are $-H\tan p$ and $-H\tan q$, both negative and unequal. The three-leg derivative is $-ab\sin\gamma+\sin\alpha\cos\gamma>0$ because $\gamma<\alpha$ and $\tan\alpha=\sin\alpha/a<\sin\alpha/(ab)$. Thus all three overlaps are distinct in this interval as well.

On the large branch $z>1/4$, put $R=\sqrt{(ab)^2+\sin^2\alpha}$ and $\omega=\arctan(\sin\alpha/(ab))$. The bounds $\gamma>2(1/4-(1/4)^3/3)$ and $S+2\omega<2(x+y)+2\sin\alpha/(ab)$ give $\gamma>S+2\omega$. Thus $\delta=\gamma-\omega>L/2$. At $t=\delta$, the decreasing function $\cos t\cos(L-t)$ has value $\cos\delta\cos(S+\omega)<R\cos\delta=H$, since $\arccos R=\arcsin(a\sin\beta)<\beta$. Hence $\delta>\max(p,q)$. The sample satisfies $s\ge\tau_*L>L/2>S$. If a two-leg route is on its first arc, its overlap is $\cos s$. The three-leg overlap there exceeds $\cos s$, since their difference is $(ab-\cos S)\cos(s-S)+(\sin\alpha+\sin S)\sin(s-S)>0$. If the two-leg route is on its last arc with last leg $q$, its overlap is $H[\cos(L-s)+\tan q\sin(L-s)]$. The three-leg overlap has the same formula with $\tan\delta$ in place of $\tan q$ and is larger because $\delta>q$. The two leg orders differ as soon as $s>\min(p,q)$ and $s<L$. Before the later join, the first completed join increases the overlap over $\cos s$ by $\sin(\min(p,q))\sin(s-\min(p,q))$. After the later join, the distinct last angles give distinct tangents. Here $s>L/2\ge\min(p,q)$, so all three sampled overlaps differ.

For any fixed $\tau<\tau_*$, along the rational sequence tending to zero one has $\tau L<\max(p,q)$ for sufficiently small $z$, since $L\to S$ and $\max(p,q)\to\alpha$. The three-leg and longer-first two-leg routes are both on their first arcs and share the overlap $\cos s$. At $\tau=1$ all the paths share $H$. At $\tau_*$ the sample and signed transport together distinguish all five paths. At common constant speed $\tau$ is also the fraction of the common travel time.

On the small branch let $p_*=\max(p,q)$ and compare the designated route with the two-leg route of first leg $p_*$ and the same reflection sign. Their fixed-start clocks agree up to $p_*$. From $p_*$ to $\alpha$, the difference of the three-leg clock minus the two-leg clock increases, since the derivatives are $\tan s$ and $\tan(s-p_*)$. From $\alpha$ to $S$, these derivatives are $\tan(s-\alpha)$ and $\tan(s-p_*)$, so the difference decreases. After $S$ the three-leg overlap increases, since $\gamma<\alpha-\beta<\omega$, and the two-leg overlap decreases. The difference thus decreases to zero at $L$. The full-history uniform distance is attained at $\alpha$ and equals

$$
\log\frac{\cos p_*\,\cos(\alpha-p_*)}{\cos\alpha}
=\frac{20808}{7201}\,z+O(z^2).
$$

Here $p_*=(L+\arccos M)/2$ has derivative $-9826/379$ at zero, giving the coefficient $-p_*'(0)\tan\alpha$. Along the positive rational sequence tending to zero, both this full-history distance and the same-sign spinor distance vanish linearly. Hence uniform absolute error tolerance over the whole pinned family is zero even with both the complete clock history and the registered spin. An additive clock phase at any critical ordinate bounded independently of $z$ also has vanishing uniform distance on this pair.

#### The height needed for a fixed RH phase separation

Keep this same-side pair on the small branch and write $D(z)$ for its maximum clock gap above. At a positive critical ordinate $\gamma_0$, the frozen classical RH gives the unit clock marks $e^{i\gamma_0 C_3(s)}$ and $e^{i\gamma_0 C_1(s)}$ for the two clock histories. Their gap ranges up to $2\sin(\min(\gamma_0D(z),\pi)/2)$, because the continuous clock difference attains every value in $[0,D(z)]$. For a target phase chord $\eta\in(0,2]$, put $b_\eta=2\arcsin(\eta/2)$. The least usable ordinate is exactly the first positive zero height at or above $b_\eta/D(z)$. At this height a common sample attaining clock difference $b_\eta/\gamma_0$ reaches the target. [Frozen classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)

The Riemann–von Mangoldt formula $N(T)=\frac{T}{2\pi}\log\frac{T}{2\pi e}+O(\log T)$ ensures a zero in $(T,T+H_0]$ for all sufficiently large $T$ with one fixed $H_0$. Indeed the main term increases by $(H_0/(2\pi)+o(1))\log T$ on that interval, so choosing $H_0$ large bounds the two count errors by strictly less than the increase. Thus the least usable height is $\frac{7201b_\eta}{20808z}+O(1)$, and the index of its first occurrence, counting multiplicities, is asymptotic to $\frac{7201b_\eta}{2\pi\cdot20808}\frac{\log(1/z)}{z}$. For $\eta<2$ the maximizer $s=\alpha$ already reaches the target at that height for sufficiently small $z$, since its phase gap lies in $[b_\eta,b_\eta+O(z)]$ and remains below $\pi$. [Zero count](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-2)

A shared admissible continuation multiplies the signed open transports by the same unit spinor. Their equality classes and chord gaps persist. A shared right join in the full body must use the meridional line at $D$. For either leg order, the two reflected arrival tangents have a common nonzero component along the closing-chord tangent and opposite nonzero transverse components in the waist tangent plane. They span that plane, so the meridional line is exactly their common orthogonal complement in the three-dimensional body tangent space. [Actual waist and meridional continuation](appendix-a-actual-normal-frame-dynamics.md)

~~~sh
python3 experiments/ch39-omega-research/replay/waist-pinned-clock-fibre.py
~~~

## Route-dependent right turns can restore signed transport {#ou-waist-right-loop-correction}

The pinned waist routes admit continuations chosen separately for their arrival directions. Both continuations can consist entirely of acute arcs with right joins, return to the common endpoint, add equal physical lengths, and bring the signed transports into agreement. The fixed-start terminal clock still has its common value. At $z=11/24$ there are exact rational continuations for both mountings. The construction imposes a right join at the original arrival and at every new internal vertex. [Equal-length registered correction](appendix-a-waist-rational-closure.md#ou-waist-rational-equal-length-closure)

Use the unit-direction sphere of the round waist. In an oriented orthonormal frame at the endpoint $D=e_0$, choose two acute angles $a,b$ and set

$$
Y=\cos a\,D+\sin a\,e_1,\quad T=-\sin a\,D+\cos a\,e_1,\quad
Z=\cos b\,Y+\sin b\,e_2,\quad W=\cos c\,Z-\sin c\,T,\quad
\tan c=\frac{\tan a}{\cos b}.
$$

The loop $D\to Y\to Z\to W\to D$ has right joins at $Y,Z,W$. At $Y$ the continuation is along $e_2$, perpendicular to the arrival tangent $T$. At $Z$, $T$ is perpendicular to the plane of $Y,e_2$. At $W$ the right join follows from $D\cdot Z=(D\cdot W)(Z\cdot W)$. Put $R=D\cdot W=\sqrt{\cos^2b+\sin^2a\sin^2b}$. Its fourth side length is $\arcsin(\cos a\sin b)$. The interior angle at $D$ is $\pi/2+E$, with

$$
\tan E=\sin a\tan b,\qquad \cos E=\frac{\cos b}{R},
\qquad \sin E=\frac{\sin a\sin b}{R}.
$$

Indeed the projection of $W$ onto the tangent plane has coordinates proportional to $(-\sin a\sin b,\cos b)$. The quadrilateral is simple and convex. In the gnomonic projection at $D$, $Y$ is on the positive horizontal axis, $Z$ lies directly above $Y$, and $W$ lies strictly to their left with negative horizontal and positive vertical coordinates. The area on the unit sphere equals $E$ by the angle excess. Its signed spin phase is $E/2$. Reflection in the plane of $D,e_1$ reverses this phase while preserving every side length. [Signed waist transport](#ou-waist-pinned-spin-gap)

Choose $e_1$ for each route perpendicular to that route's arrival tangent. The two loops can use the same side angles and opposite orientations. If the original signed phase difference is $\psi$, use $m$ rounds of loops, with $E=|\psi|/m$ and the correcting signs. In the based frame at $D$ the loops and the relative spin act about the same waist axis, so the new phase difference is exactly zero. Taking $a=b$ realizes arbitrarily small prescribed $E$ because $\sin a\tan a$ increases from zero to infinity. For each new round rotate its first direction to make a right join with the previous arrival. A sufficiently large $m$ keeps every loop inside an arbitrarily small geodesic cap around $D$. A cap contained in $A\cdot U>0$ keeps the fixed-start clock defined. Both suffixes have the same total physical length and end at $D$.

At the pinned point $z=11/24$, compare the three-leg phase of tangent $74/3101$ to the one-turn mounting of tangent $-1/14$. Their relative phase has tangent $21/220$. Use one loop per route, with

$$
(\cos a,\sin a)=(323,36)/325,\quad
(\cos b,\sin b)=(528,455)/697,\quad
(\cos c,\sin c)=(836,123)/845 .
$$

The two opposite loop phases have tangents $\pm1/21$. The four successive side cosines are $323/325,528/697,836/845,156/205$. All arrival directions at the pinned point have rational unit coordinates, so the frames $(D,e_1,D\times e_1)$ and both mounted loops are rational. Every loop point stays within the cap of cosine $\cos a\cos b=10032/13325$. Since $H=748/1025$ and $H^2+(\cos a\cos b)^2-1=705663/7102225>0$, this cap lies within the clock domain. Add the negative loop phase to the three-leg path and the positive one to the one-turn path. The resulting common signed phase has tangent $-7/295$. Each original phase and correction has absolute value below $\pi/4$, so equality of these final tangents gives equality of the signed lifts. Each added arc stays on the actual waist and each added join is right.

For a rational quadrilateral of this construction, $\cos E=\cos b/(D\cdot W)$ and the signed $\sin E=\det[D,Y,Z]/(D\cdot W)$ are rational. At both pinned mountings the unit complex relative phase has denominator divisible by $13$ exactly once, with primitive numerators. The two denominators are $43537$ for tangent $-2065/43488$ and $221$ for tangent $21/220$. Above $13=(3+2i)(3-2i)$ the Gaussian valuations of either phase are $+1$ and $-1$ in some order, since the numerator norm contains $13^2$ and the two primes cannot both divide a primitive numerator. Thus neither phase is an $m$-th power in $\mathbb Q(i)$ for $m\ge2$. Repeating identical congruent rational loop pairs gives such a power.

The same-side case is equivalent to positive rational rank of a specific elliptic curve. Put $v=2065/43488$. The angle equations for a rational Lambert loop are $s^2+c^2=1$ and $r^2=s^2+v^2$, with $s,c,r\in\mathbb Q_{>0}$. Here $s=\sin a$, $c=\cos a$, and the second side has sine $v/r$ and cosine $s/r$. The incoming rational unit direction and the right initial join make the first local unit axes rational, so these equations are necessary for any rational single loop of the stated form. Set $x=v^2/s^2$. Then $x,x+1,x-v^2$ are all rational squares and $x>v^2$. Conversely these square conditions recover $s=v/\sqrt{x}$, $c=\sqrt{x-v^2}/\sqrt{x}$ and $r=s\sqrt{x+1}$. For

$$
\mathcal E_v:\qquad y^2=x(x+1)(x-v^2),
$$

the three-square condition says the point is twice a rational point. One direction follows by evaluating $f(X)-L(X)^2=(X-u)^2(X-x)$ at the three roots of $f$, where $L$ is the tangent at the point being doubled. For the converse put $r_i^2=x-e_i$ for the three roots $e_i$ and choose the signs with $r_1r_2r_3=-y$. Set $u=x+\sum_{i<j}r_ir_j$ and $L(X)=-y-(\sum_i r_i)(X-x)$. Evaluation at the three roots proves the same cubic identity and gives the rational half $(u,L(u))$.

The integral model has roots $0,-43488^2,2065^2$. It has good reduction and respectively $16,24$ points over $\mathbb F_{11},\mathbb F_{23}$. Reduction bounds the rational torsion order by eight. The point $(v^2,0)$ has a rational half because $v^2$ and $1+v^2$ are squares, so the torsion group is $\mathbb Z/2\times\mathbb Z/4$. Its doubles are the identity and $(v^2,0)$. If the rank were positive, the doubles of a nontorsion point would be dense in the real identity circle. They would meet the open arc with $s$ close to $1/2$ and $x>v^2$. The cap condition holds there, since at $s=1/2$ its squared cosine is $(3/16)/(1/4+v^2)$ and adding $H^2$ gives more than one.

In fact the rational rank is zero. Put $m=2065$, $n=43488$, $h=43537$, $A=n^2-m^2$, $B=-n^2m^2$. The companion of the integral model $y^2=x(x^2+Ax+B)$ has coefficients $A'=-2A$, $B'=A^2-4B=h^4$. In the two-isogeny descent the square class of $x$ in either curve must be represented by a signed squarefree $d$ dividing the corresponding constant coefficient. For primes outside that coefficient this follows from the parity of the valuation in the cubic. On the companion $x\ge0$ because its quadratic factor has negative discriminant. A nonzero $x$ in class $d$ gives coprime integers $U,V$ and an integer $J$ with

$$
J^2=dU^4+AU^2V^2+(B/d)V^4
$$

using the respective coefficients. This follows by substituting $x=d(U/V)^2$ and dividing the curve equation by $(dU/V^3)^2$. The exceptional points at infinity and at $x=0$ give the identity and the class of the constant coefficient, respectively.

The replay checks the quartic modulo $3^5,13^3,17^3,151^2,197^2$ on the original curve and modulo $2^8,5^3,7^3$ on the companion. For each modulus a primitive pair uses one of the charts $V=1$, or $U=1$ with $V$ divisible by the prime. Rescaling by a unit multiplies the right-hand side by a fourth power, so the charts cover all primitive pairs. The only classes left are $\{-4130,-1,1,4130\}$ on the original curve and $\{1\}$ on the companion. The original classes are attained because $(-n^2,0)$ supplies $-1$ and $(m(m+h),mh(m+h))$ supplies $4130$ via $m(m+h)=4130\cdot151^2$. The descent maps are homomorphisms with kernels the incoming isogeny images. The trivial companion image implies that the outgoing isogeny is surjective on rational points, so the incoming image is $2\mathcal E_v(\mathbb Q)$. Therefore the quotient by doubles has order four, equal to the size of the rational two-torsion group, and the rank is zero. This excludes a nondegenerate same-side correction by a single congruent rational Lambert pair.

The same-side mounting admits a correction with two different loop shapes on each arm. Keep the first loop with area tangent $21/220$ and add a second loop with

$$
(\cos a,\sin a)=(48807,16576)/51545,\qquad
(\cos b,\sin b)=(1776,793)/1945.
$$

Its area tangent is $28/195$, so its spin phase has tangent $1/14$. The remaining side cosines are $146421/156221$ and $116624/126425$. They follow from the same formula for $c,R$, since $\sqrt{1+(28/195)^2}=197/195$. The cap cosine here is $86681232/100255025$ and again $H^2+(\cos a\cos b)^2>1$. Both loop shapes can be mounted successively in rational frames. The final edge sine of every loop is $\cos a\sin b$, hence rational, and its rational unit arrival tangent determines the next perpendicular direction. Give the first and second loops signs $-,+$ on the three-leg route and $+,-$ on the positive one-turn route. The final signed phase tangent is $1/21$ on both. Indeed

$$
\frac{43488-2065i}{43537}
=\frac{220+21i}{221}\frac{195-28i}{197}
$$

splits the original relative phase into the first loop's area and the negative of the second's. All joins, cap bounds and final signed phase identities are checked on the actual rational coordinates by the replay.

The same two shapes synchronize the entire five-path fibre at this pinned point. Use signs $+,+$ for the negative one-turn mountings, while keeping $-,+$ on the three-leg path and $+,-$ on the positive one-turn mountings. Write $\theta=\arctan(1/21)$ and $\xi=\arctan(1/14)$. The three starting phases are $2\theta-\xi,\xi,-\xi$. The table of signs sends all three to $\theta$. The replay uses both leg orders for each mounting. Each path receives the same two shape lengths in the same order, and every final signed spin and terminal clock agrees. Within a protocol that uses one common ordered list of loop shapes and chooses their orientations separately on each route, two loops are minimal. One shape would offer only two signed phase increments for three distinct starting phases.

### The reset clock can also be matched by real right turns

Use the unit-gain reset increment $-\log\cos\ell$ on each acute leg of angle $\ell$. For the quadrilateral above the product of the four side cosines is $(\cos a\cos b)^2$, because $\cos c\,\cos d=\cos a\cos b$ for fourth leg $d$. A pair of congruent loops with opposite orientations has identity signed transport, since both phases are about the same axis at $D$. Its reset increment is $-4\log(\cos a\cos b)$. The second loop can be mounted in a new frame with its first direction perpendicular to the first loop's arrival. Rotating that frame leaves all its side lengths and its oriented area the same.

Fix a sufficiently small angular perimeter $P$ for each quadrilateral and vary its aspect ratio $k=b/a$ in $[1,3]$. The perimeter function has expansion

$$
a+b+\arctan(\tan a/\cos b)+\arcsin(\cos a\sin b)
=2(1+k)a+O(a^3).
$$

Its derivative in $a$ at zero is uniformly positive in $k$, so there is a continuous family of shapes of perimeter $P$ with $a=P/[2(1+k)]+O(P^3)$. Their pairs of opposite loops have reset increments

$$
\mathcal R_k(P)=\frac{1+k^2}{2(1+k)^2}P^2+O(P^4).
$$

In particular $\mathcal R_3(P)-\mathcal R_1(P)=P^2/16+O(P^4)>0$. All members fit within an arbitrarily small cap as $P\to0$, uniformly in $k$.

After first matching the signed transports, let the remaining reset difference be $G\ge0$ with the routes named accordingly. For this $P$, choose an integer $m$ with $m(\mathcal R_3-\mathcal R_1)\ge G$. Give the route with the larger reset $m$ pairs at $k=1$. Continuity gives a $k\in[1,3]$ whose $m$ pairs add precisely $\mathcal R_1m+G$ to the other route. Both add the same physical length $2m r_0P$ and return to $D$ with identity signed corrections. This keeps the matched signed transports and fixed-start terminal clocks equal and also matches the reset clocks. The same argument applies to all five pinned paths by choosing $m$ for the largest deficit and a separate aspect ratio for each path. The construction uses real side-angle controls.

For rational four-edge loops with all three internal joins right, the reset overlap is always a rational square. In fact the diagonal joining the base to the opposite vertex has cosine equal to the product of the first two side cosines, and also to the product of the last two. At $z=11/24$, the ratio of the one-turn original reset overlap to the three-leg original reset overlap is

$$
\frac{H}{\cos\alpha\cos\beta\cos\gamma}
=\frac{3757}{3325}=\frac{13\cdot17^2}{5^2\cdot7\cdot19}.
$$

Every finite concatenation of rational four-edge right-join loops multiplies each reset overlap by a rational square. The ratio above has odd valuation at $13$, so it cannot be made one by corrections from this class. The obstruction does not depend on the appended lengths, orientations or signed transports.

A rational five-edge loop can change this valuation. Use the first two vertices $Y,Z$ of the construction above with half-angle tangents $1/6,1/7$, and set $U=\cos c\,Z-\sin c\,T$ with half-angle tangent $5/14$. The next right direction is $F=\sin b\,Y-\cos b\,e_2$. The projections of $D$ on $U,F$ are $168/185,49/185$, whose norm is $35/37$. Normalize this projection to obtain $V$. Then $D\to Y\to Z\to U\to V\to D$ has all four internal joins right. The join at $V$ follows from $D\cdot U=(D\cdot V)(U\cdot V)$. Its reset overlap is $4826304/7563725$ with valuation $-1$ at $13$. The vertices stay in the cap of cosine $168/185$, which is inside the pinned clock domain. Exact rational synchronization of length, signed transport and reset with return to $D$ remains open beyond the four-edge class.

### Rational synchronization at a shared reflected endpoint

Consider two equal-length paths $P_1,P_3$ from $A$ to $D$ on the waist. Let $v_1,v_3$ be their unit arrival tangents and $Jv=D\times v$. Take the orthogonal reflection $R$ fixing $D$ whose tangent action sends $v_3$ to $Jv_1$ or $-Jv_1$. Since the tangent reflection is symmetric, $v_3\cdot Rv_1=v_1\cdot Rv_3=0$. Append $R$ applied to the reverse of $P_3$ to $P_1$, and append $R$ applied to the reverse of $P_1$ to $P_3$. Both new joins are right, and every old right join in the reversed path is preserved. The common new endpoint is $R(A)$. The two paths have precisely the same multiset of side lengths, so they have equal total physical lengths and reset clocks. The added lengths also agree by the original equal-length premise.

For the signed spin comparison, write $q_1,q_3$ for the shortest-arc products carrying $A$ to $D$. Let $s$ be either spin lift of the proper rotation $-R$. Reflection of an oriented minor arc conjugates its signed rotor by $s$, since the cross-product vector in the rotor is transformed by $-R$. Reversal inverts the signed rotor. The new products are therefore $s q_3^{-1}s^{-1}q_1$ and $s q_1^{-1}s^{-1}q_3$. The unit spin $q_1q_3^{-1}$ fixes $D$. Since $-R$ sends $D$ to $-D$, conjugation by $s$ inverts this relative spin. It follows directly that the new products are equal as signed unit quaternions.

If $D,v_1,v_3$ are rational then so is $R$, using input frame $(D,v_3,Jv_3)$ and output frame $(D,\pm Jv_1,\pm v_1)$ with the same sign in the last two entries. At $z=11/24$ the arrival vectors are rational for both leg orders and both mountings. The exact replay chooses a sign of $R$ for each pair and checks that every appended vertex has overlap with $A$ above $1/2$. Positive minor-arc interpolation then keeps the fixed-start clock defined along the entire continuation. The resulting terminal value agrees because the endpoint agrees. The replay also compares the quaternion numerators directly, with identical edge-norm products on the two paths. Thus every one-turn mounting at the pinned point has a rational pairing with the three-leg route that matches physical length, signed transport, fixed-start terminal clock and reset clock at the shared reflected endpoint.

The reflection is rational for every equal-length rational acute right-join pair with total angle $0<L<\pi$. To see why, let $d$ be the squared sine of the last edge angle for one path. Orthogonal rational projections give rational ratios of adjacent sines, so every $\tan(\theta_j/2)$ lies in $\sqrt d\,\mathbb Q$. The product $\prod_j(1+i\tan(\theta_j/2))$ has real part $r\in\mathbb Q$ and imaginary coefficient $\sqrt d\,f$ with $f\in\mathbb Q$. Both are nonzero because its phase is $L/2\in(0,\pi/2)$. Thus $\tan^2(L/2)=d(f/r)^2$. Equal $L$ gives the same square class for the squared arrival lengths of the two paths. In the tangent matrix $R|_{D^\perp}=\pm[(Jv_1)v_3^{\mathsf T}+v_1(Jv_3)^{\mathsf T}]$, the product of the two normalization denominators is rational. The entire matrix is therefore rational. An interval replay on $|z-11/24|\le 10^{-3}$ verifies that the same choice of reflection signs keeps every appended vertex above overlap $1/2$ in both orders and mountings. In particular the rational points accumulating at $11/24$ give infinitely many exact reflected-endpoint synchronizations. [Adjacent sine ratios and the angle sum](appendix-a-waist-rational-closure.md#ou-waist-rational-equal-length-closure)

For the short-first negative mounting with $1-10^{-3}\le z<1$, both tangent reflection signs leave the clock domain. With the sign sending $v_3$ to $-Jv_1$, the replay bounds $A\cdot R(A)$ below $-0.20$. With the other sign it bounds $A\cdot R(X)$ below $-0.07$. These two signs exhaust the tangent-plane reflections that give the right seam. This interval contains infinitely many acute rational matches. Indeed the pinned real matching branch with fixed signs of its two square roots extends from $11/24$ to $1$, since $0<M<1$ along that interval and both square-root radicands are positive. Near $1$ the two comparison legs remain acute. The rational translates of the even multiples of the published infinite-order point are dense in that component.

On the large branch with negative mounting, the exact admissibility criterion is $H\cot q>a\sin\beta$, where $q$ is the last comparison leg and $a=\cos\alpha$. In fact $A\cdot Jv_3=a\sin\beta$, $A\cdot Jv_1=-\sin p$. For the sign $R v_3=Jv_1$ one has

$$
A\cdot R(X)=H\cos q-a\sin\beta\sin q,\qquad
A\cdot R(C)=H\cos\gamma+\sin\gamma\sin p.
$$

The large-branch inequality $\gamma-\omega>\max(p,q)$ above and $p>\beta$ give positivity at the other vertices. For the latter, $\cos\beta\cos(L-\beta)<H$ and $\beta<L/2$, while $\cos t\cos(L-t)$ increases for $t<L/2$. Now $B=\cos\beta\,C+\sin\beta\,Jv_3$ gives $A\cdot R(B)>0$, using $\sin\gamma>\sin q$ and $\sin(p-\beta)>0$. Also

$$
A\cdot R(A)=H^2+H\tan(\gamma-\omega)\sin p
-a\sin\beta\cos p\sin q>0,
$$

since $H\tan(\gamma-\omega)>H\tan q=\cos p\sin q$ and $\sin p>a\sin\beta$. If the criterion fails, this sign loses positivity at $X$. With the opposite sign, $A\cdot R(C)=H\cos\gamma-\sin p\sin\gamma<0$ because $H\cot\gamma<H\cot q\le a\sin\beta<\sin p$. Hence neither reflection is admissible. For the short-first order $q=(L+\arccos M)/2$ increases strictly and $H$ decreases strictly throughout the large branch. The criterion changes sign exactly once, at a value of $z$ in $(0.829820,0.829821)$ certified by the replay, and permits precisely the points below that cutoff on the large branch.

Every other mounting admits the reflected reverse. On the large branch the long-first negative mounting has $q<\pi/4$. For $z\le4/5$ this follows from $\tan(L/2)\le (39/377+4/5)/(1-(39/377)(4/5))<1$. For $z\ge4/5$ one has $M(z)\le M(4/5)<1/\sqrt2$, so $q=(L-\arccos M)/2<S/2+\pi/8<\pi/4$. Together with $H\ge\sin\alpha>a\sin\beta$ this gives the criterion. For the positive mounting on the large branch take the sign $Rv_3=-Jv_1$. The formulas for $C,B,A$ then have the positive terms $+\sin\gamma\sin p$, $+\cos\beta\sin\gamma\sin p+\sin\beta\cos p\sin q$, and $+H\tan(\gamma-\omega)\sin p+a\sin\beta\cos p\sin q$, respectively. At $X$ the overlap is $H\cos q+a\sin\beta\sin q>0$.

On the small branch the same sign $Rv_3=-Jv_1$ works for both mountings. At $C$, $H\cos\gamma-\sin\gamma>0$ already bounds the overlap below, since $H\ge ab$ and $\gamma<\alpha-\beta$. The formula for $B$ adds the positive term $\sin\beta\cos p\sin q$. At $X$ the overlap is $H\cos q+a\sin\beta\sin q$. At $A$ the negative mounting gives $H^2-H\tan(\gamma-\omega)\sin p+a\sin\beta\cos p\sin q>0$ because $\gamma<\omega$. The positive mounting gives at least $H^2-H\tan\omega>0$, since $\tan\omega=\sin\alpha/(ab)<ab\le H$. This completes the clock-domain classification for the two reflected-reverse choices on the pinned positive-sign family.

If prescribed marked curves on the full body are admitted, the same synchronized pair can return to the original $D$. Put $E=R(A)$ and use the common sequence meridian, fixed latitude, meridian. In the actual metric $ds^2+r(s)^2g_{S^2}$, choose the latitude $s=b\lambda$ with $b=1/\sqrt2$ and $(\sin\lambda,\cos\lambda)=(5,12)/13$. Leave the waist at $E$ along its meridian, follow the short direction-sphere arc from $E$ to $D$ at that latitude, then return along the meridian through $D$. The first join is orthogonal to both waist arrivals, and both latitude joins are orthogonal in the actual metric. Since $E\cdot D=A\cdot D>0$, the fixed-latitude direction arc uses positive interpolation. Its overlap with the starting waist normal stays positive, and on either meridian this overlap is scaled by the positive factor $\cos\lambda$. The marked unit normals are rational, and the off-waist body-ray coordinate is $(17/7)$ times the corresponding rational direction. All appended length, signed parallel transport and reset increments agree because the suffix is common. It ends at $D$ and so restores the original common fixed-start terminal value. The middle piece is a marked latitude arc. The acute intrinsic return has a different arithmetic constraint. [Actual sectional metric](appendix-a-actual-normal-frame-dynamics.md) · [Rational body rays](appendix-a-rational-arc-clock-classification.md)

The initial tangents also obstruct every shared right continuation confined to the waist after the two signed transports have been matched. On an oriented round waist, let $P$ denote tangent parallel transport along an entire path, and let $u$ be its initial unit tangent. Along a minor geodesic the running unit tangent is parallel. At a right join it rotates by $+\pi/2$ or $-\pi/2$. Oriented tangent transport commutes with these rotations, so the terminal tangent is $J^k P u$ for some integer $k$, with $J$ the positive quarter-turn at the terminal point. Equality of the signed waist lifts implies equality of the tangent transports. Thus, if two paths have the same signed transport, the angle between their final tangent lines modulo $\pi/2$ equals the initial angle modulo $\pi/2$. The same conclusion holds when one assumes equality after a shared suffix, since its signed transport is invertible.

For the three-leg path against the four one-turn alternatives, the initial unit tangent dot products in short-first negative, short-first positive, long-first negative, long-first positive order are
$$
-\frac{161}{289},\qquad
-\frac{6274359}{15770441},\qquad
-\frac{68172}{80053},\qquad
-\frac{42292}{56933}.
$$
For a unit tangent leaving $A$ toward $W$, the replay uses $(W-(A\cdot W)A)/\sqrt{1-(A\cdot W)^2}$. Each cosine $c$ satisfies $\min(c^2,1-c^2)\ge (6274359/15770441)^2>0$. Therefore the angle between the final unoriented tangent lines is at least $\arcsin(6274359/15770441)$, even after independent waist continuations that match the signed transport. No waist tangent is perpendicular to both.

### A common intrinsic return needs more than a meridian and one geodesic

At the pinned reflected endpoint $E$, the two arrivals span the waist tangent plane, since the original departure lines at $A$ are distinct. A common right continuation must start along the meridian. If its second leg is an intrinsic geodesic, it leaves the meridian purely in a direction-sphere tangent. Write $r(s)=b\cos(s/b)-1/2$, $r_0=r(0)$, and $p=r(s_0)$ for its launch latitude $s_0\ne0$. By the Clairaut first integral, its direction-sphere angle from launch to its first return to the waist is

$$
\Phi(p)=bp\int_p^{r_0}\frac{dr}{r\sqrt{(r^2-p^2)(r_0-r)(r+r_0+1)}}.
$$

Use $r^2=p^2+(r_0^2-p^2)\sin^2 t$. Then

$$
\Phi(p)=b\int_0^{\pi/2}\frac{p}{r^2}
\sqrt{\frac{r+r_0}{r+r_0+1}}\,dt .
$$

Here $\int_0^{\pi/2}p/r^2\,dt=\pi/(2r_0)$, by the tangent substitution. The square-root factor lies between its values at $r=0$ and $r=r_0$. Since $r_0(1+r_0)=1/4$ and $2r_0+1=2b$, the bounds imply

$$
\frac{\pi}{\sqrt2}<\Phi(p)\le\frac{\pi}{2}\sqrt{\frac b{r_0}}<\pi.
$$

The required angle from $E$ to $D$ is $\arccos H<\pi/2$. The first waist return therefore cannot hit $D$. Later waist returns along this same direction great circle require an angular advance of at least $3\Phi(p)>\pi$. The set where a fixed initial normal has positive overlap with that moving direction is contained in an open semicircle, so such travel would leave the clock domain. This also excludes replacing the marked middle latitude by one intrinsic geodesic between two meridians. Its next purely angular arrival is at the opposite turning latitude, after angular advance $2\Phi(p)>\pi$. [Clairaut dynamics on the actual metric](appendix-a-actual-normal-frame-dynamics.md)

The first waist return also fails the reset condition for every angular launch direction. If $W$ is this waist point and $\lambda_0=s_0/b$, the overlap of the launch normal with the arrival normal is $\cos\lambda_0(E\cdot W)=\cos\lambda_0\cos\Phi(p)<0$. For the long-first positive mounting there is even a fixed-start obstruction to reaching any first waist point. The admissible reflection gives $A\cdot E=6887692/7102225>\sqrt3/2$, and the other reflection gives $A\cdot R(B)=-1481632/157887925<0$. In an arbitrary launch azimuth $w\perp E$, write the angular direction as $E\cos t+w\sin t$. Since $|A\cdot w|\le\sqrt{1-(A\cdot E)^2}$, its first zero overlap with $A$ occurs by $t=\pi-\arcsin(A\cdot E)<2\pi/3$. This is earlier than $\Phi(p)>\pi/\sqrt2$.

Three real intrinsic legs do suffice. Let $\delta=\arccos H$. Choose a small convex normal ball around $D$ within the clock domain. First leave $E$ along the meridian to a small nonzero latitude $s_0$. Launch an intrinsic geodesic purely in the direction of the angular minor arc from $E$ through $D$. By the bound on $\Phi$, this geodesic reaches angular parameters $\delta-\epsilon$ and $\delta+\epsilon$ before returning to the waist, for every sufficiently small fixed $\epsilon>0$. Its latitude stays between zero and $s_0$ there. Choose $\epsilon$ so this whole short portion is in the convex normal ball for all sufficiently small $s_0$, and the angular path from $E$ to $\delta+\epsilon$ stays in the positive clock domain. At angular parameter $\delta$, the distance to $D$ is at most $|s_0|$ along the meridian. At $\delta\pm\epsilon$ these distances have strictly positive limits as $s_0\to0$, namely the distances from the corresponding distinct waist points to $D$. Thus the minimum distance from $D$ along the short portion occurs in its interior for small $s_0$. Join this minimizing point to $D$ by the unique short intrinsic geodesic in the convex ball. First variation makes its initial tangent perpendicular to the preceding geodesic. The first join is right by the pure angular launch. This produces an acute three-leg common suffix and preserves all synchronized terminal quantities.

The common intrinsic alternative requires at least one nonalgebraic turning normal. The first right join from $E$ is meridional, and any return to a different waist direction must leave that first meridian. At the next right join, a nontrivial second geodesic has purely angular initial velocity. The joining latitude is nonzero, so its positive angular momentum is $p=b\cos\lambda_0-1/2\in(0,r_0)$. If both marked normals of that geodesic were algebraic, this formula would make $p$ algebraic and the angular increment $\phi$ would have algebraic $e^{i\phi}$. In the generalized Jacobian argument, the azimuth form on the Clairaut elliptic curve has residues $\pm\sqrt2$. The path logarithm has algebraic exponential if $p$ and the endpoint normals are algebraic. By the analytic subgroup theorem, the hyperplane pairing this form with $i\phi\ne0$ would give a torus cocharacter with nonzero integer last coordinate in $\sqrt2\mathbb Z$. This is impossible. The argument for angular momentum needs only the physical section and $0<p<r_0$. It also applies through a latitude turning point, where the form $dx/y$ is regular. Thus any common all-intrinsic right return in the regular body requires a nonalgebraic marked point. This leaves open the all-intrinsic return with different corrections on the two paths. [Transcendence of Clairaut momentum](appendix-a-induced-geodesic-orthogonal-clocks.md#ou-oblique-geodesic-transcendence)

More generally, for an intrinsic right-join path with algebraic marked normals, any right join incident to a nonconstant meridional leg must lie at the waist. A non-waist join would force its other leg to have an algebraic turning normal and two algebraic endpoints, giving the same contradiction. Thus an algebraically marked right-join path from the waist to the waist in the regular band has no meridional leg.

~~~sh
python3 experiments/ch39-omega-research/replay/waist-right-loop-correction.py
python3 experiments/ch39-omega-research/replay/waist-reflected-clock-band.py
~~~

## Independent three-leg rational waist returns {#ou-waist-independent-rational-return}

At the pinned value $z=11/24$, each of the two routes in every reflected pair has its own rational waist return to $D$ with three acute edges and right joins. The witnesses are independent. Their reset products differ, so these particular returns separate rational reachability from synchronization at $D$.

Pull back through $R$. The reflected endpoint becomes $A$, the target remains $D$, and the incoming tangent line is that of an original departure. Let $u$ be the corresponding original unit tangent at $A$. Put $w=A\times u$, $H=A\cdot D$, $\chi=w\cdot D$, and $\nu=u\cdot D$. These are rational for the pinned pair. The return has first vertex $Y=\cos a\,A+\sigma\sin a\,w$, where $0<a<\pi/2$ and $\sigma=\pm1$. Set $x=D\cdot Y$ and $r=\sqrt{x^2+\nu^2}$. If $x>0$, $\nu\ne0$, and $r<1$, the second vertex
$$
Z=\frac{xY+\nu u}{r}
$$
makes the three acute edges $A\to Y\to Z\to D$. The first seam is right because $Y\cdot u=0$. The two internal joins follow from $A\cdot Z=\cos a\,(Y\cdot Z)$ and $Y\cdot D=(Y\cdot Z)(Z\cdot D)$. The successive cosines are $\cos a,x/r,r$. The reset overlap is $\cos a\,x$, and the corresponding sines are $\sin a,|\nu|/r,|\sigma\chi\cos a-H\sin a|$. Thus the total angle phase $e^{i(a+b+c)}$ of any rational return of this form is a product of three explicit rational complex units. Equality of total angles requires equality of these units' products and is equivalent to it for three acute edges.

For rational marks, each such completion is found by testing
$$
y^2=\big[H(1-t^2)+2\sigma\chi t\big]^2+\nu^2(1+t^2)^2,\qquad t=\tan(a/2)\in(0,1),
$$
with $y=r(1+t^2)>0$. Conversely any three acute right edges from the prescribed incoming line have this form. Their first direction must be $\pm w$, the plane of the second leg is $\operatorname{span}(Y,u)$, and the final right join forces its penultimate vertex to be the normalized projection onto that plane.

For the three-leg original departure use $t=35/86,\sigma=+1$ in all four pairs. The last cosine is $2784/3145$. For the one-turn original departure, use the following values.

| Original leg order and mounting | $t$ | $\sigma$ | Last cosine |
| --- | ---: | ---: | ---: |
| Short first, negative | $615/748$ | $-1$ | $4/5$ |
| Short first, positive | $8/25$ | $-1$ | $84/205$ |
| Long first, negative | $40/187$ | $-1$ | $2805/2813$ |
| Long first, positive | $40/187$ | $+1$ | $2805/2813$ |

Reflection back by $R$ returns each path to $D$ with right joins. The exact replay checks all marked overlaps with the fixed initial $A$ after reflecting. Positive interpolation keeps each edge inside the clock domain.

The arm paired with the three-leg original departure requires at least three rational waist edges. Here $\nu=-201696/296225\ne0$ excludes one direct right edge. A two-edge return would have leg angles $a,b$ with $H=\cos a\cos b$ and $\sigma\chi=\sin a\cos b$. Hence its second edge cosine squared would be $H^2+\chi^2=47067974209/87749250625$. This rational number reduces to $21$ modulo $29$, a quadratic nonresidue. Its square root cannot be rational. For the other arm, $\nu\ne0$ as well. In the short-first and long-first cases, the squared cosine reduces to $3$ and $15$ modulo $19$, respectively. Both are quadratic nonresidues. Three edges are therefore individually minimal on both arms. The simultaneous equal-length, reset, and signed-transport conditions give additional equations on the rational returns.

### Three edges per arm cannot synchronize reset and length

Reduction modulo $211$ excludes both short-first mountings. Reduction modulo $283$ excludes both long-first mountings. The certificate compares the attainable triples $(\rho,\cos L,\sin L)$, where $\rho=\cos a\,x$ and $L=a+b+c$. Put $C=\cos a$, $S=\sin a$, and $k=\sigma\chi C-HS$. The triple is calculated by
$$
\rho=Cx,\qquad e^{iL}=(C+iS)(x+i|\nu|)(r+i|k|)/r .
$$
For the three-leg original departure, $(\chi,|\nu|)=(735/11849,201696/296225)$. The two-leg original departure gives $(\pm3/5,336/1025)$ in the short-first cases and $(\pm84/205,561/1025)$ in the long-first cases.

For either prime $p$, all these fixed fractions are $p$-integral and $\nu\ne0\bmod p$. Reduce the first-leg half-angle parameter using primitive projective coordinates $t=m/n$. Because $p\equiv3\pmod4$, $m^2+n^2$ never vanishes at a projective residue. Thus $C,S,x$ are $p$-integral. The identity $r^2=x^2+\nu^2$ makes $r$ a $p$-adic unit, since $-1$ is a nonsquare. The replay visits every $t\in\mathbb P^1(\mathbb F_p)$, both first directions, both nonzero roots for $r$, and both signs for $k$ in the role of $|k|$. It collects $380$ triples against $421$ modulo $211$, and $593$ against $613$ modulo $283$. Both intersections are empty. The four mountings therefore admit no pair of three-edge rational waist suffixes matching total length and reset, even with arbitrary signed transports. As each arm already needs at least three edges, a synchronized rational waist return would need at least four edges on one arm.

### Fixed three-edge witnesses cannot be matched by four edges

Each displayed three-edge witness also excludes every four-edge rational waist return on its opposite arm that shares both reset and signed transport. The first angles of both arms may vary in the unrestricted three-versus-four problem.

To derive the four-edge condition, pull both paths through $R$ and write the four-edge path as $A\to Y\to Z\to W\to D$. For its incoming tangent line use the frame $(A,w,-u)$, where $w=A\times u$. Along an edge, transport this frame by the shortest-arc rotation and use a signed angle to choose the direction of motion. At each right join replace the tangent frame $(v,n)$ by $(n,-v)$ before the next edge. Thus the components of the transported $u$ change by $(a,b)\mapsto(b,-a)$. Starting with $(0,-1)$, three joins give $(1,0)$. Let $P$ be the tangent transport of the fixed three-edge witness, and put $p=P u$. For any matching four-edge path, $p$ is therefore its final reference tangent. The first and last signed angles $a,d\in(-\pi/2,\pi/2)$ give
$$
Y=\cos a\,A+\sin a\,w,\quad W=\cos d\,D-\sin d\,p,
\quad T_1=-\sin a\,A+\cos a\,w,\quad T_4=\sin d\,D+\cos d\,p.
$$
The second and third edge planes have unit normals $T_1,T_4$. The join at $Z$ forces $T_1\cdot T_4=0$. Then $(T_1,T_4,Z)$ is an orthonormal frame up to orientation. Since $Y\perp T_1$ and $W\perp T_4$, the two middle-edge cosines multiply to $Y\cdot W$. Hence the four-edge reset overlap is $\cos a\cos d\,(Y\cdot W)$.

Let $s=\tan a$. Define $M=(w-sA)\cdot D$, $N=(w-sA)\cdot p$, $E=(A+sw)\cdot D$, and $F=(A+sw)\cdot p$. In the pinned witnesses $M,N$ have no common zero, as certified by their nonzero determinant modulo the primes below. Thus $T_1\cdot T_4=0$ requires $M\ne0$ and $\tan d=-N/M$. Matching the reset $\rho$ of the fixed witness gives the quartic
$$
M(ME+NF)-\rho(1+s^2)(M^2+N^2)=0 .
$$
All coefficients are rational. The replay computes $P$ by rational shortest-arc rotation matrices and checks the homogenized quartic on every projective residue. The primes for the four mountings are as follows.

| Mounting | Fixed $35/86$ witness | Fixed opposite witness |
| --- | ---: | ---: |
| Short first, negative | $79$ | $31$ |
| Short first, positive | $43$ | $23$ |
| Long first, negative | $31$ | $127$ |
| Long first, positive | $43$ | $19$ |

There are no projective roots in any of the eight tests. Equality of signed transport implies equality of $P$, so this excludes the displayed three-edge witnesses from forming a synchronized pair with any four-edge rational return, independently of its physical length.

The four-edge exclusion holds on an infinite family around each displayed witness. For $\mu=1-\nu^2$, use the projective return curve
$$
x^2+k^2=\mu v^2,\qquad r^2+k^2=v^2 .
$$
In the affine chart $v=1$, the values $\cos a=(Hx+\chi k)/\mu$ and $\sin a=(\chi x-Hk)/\mu$ recover the signed first angle. The two square roots over the $k$-line have distinct branch pairs $\{\pm\sqrt\mu\}$ and $\{\pm1\}$. They give a connected degree-four cover with eight simple ramification contributions, so the smooth projective curve has genus one. It has a rational base point from each displayed witness.

The map to $E_\nu\colon Y_E^2=X_E(X_E-1)(X_E-\mu)$ is $X_E=k^2/v^2,\ Y_E=kxr/v^3$. It becomes an isogeny after translating the image of the base point to the origin. For the three values $|\nu|=201696/296225,\ 336/1025,\ 561/1025$, good-prime counts are respectively $(8,16)$ at $(7,13)$, $(16,24)$ at $(11,23)$, and $(8,24)$ at $(7,19)$. Prime-to-characteristic torsion reduction at the two primes bounds the torsion order by eight in each case. The full rational two-torsion and the halves of $(1,0)$ already supply eight points. The halves have $X_E=1\pm|\nu|$, as one finds by intersecting the cubic with the lines $Y_E=(1\pm|\nu|)(X_E-1)$. The displayed witness images have $0<X_E<\mu$ and $X_E\ne1-|\nu|$, so they have infinite order and the return curves have positive rank.

Choose the displayed witness as the origin on its return curve. Multiples of a rational point of infinite order accumulate at the origin in the product of the real group and the local group at its exclusion prime, since both groups are compact. This gives infinitely many rational returns arbitrarily close to the witness in both topologies. The acute edges and clock domain hold on an open real neighborhood. The reduced four-edge quartic and its nonzero determinant are constant on a sufficiently small local neighborhood. Thus each exclusion extends to infinitely many admissible three-edge returns.

~~~sh
python3 experiments/ch39-omega-research/replay/waist-independent-return.py
~~~

## Algebraic three-versus-four waist synchronization {#ou-waist-algebraic-three-four-return}

Each of the four reflected pairs at $z=11/24$ admits a synchronized right-join waist return to $D$ using three acute edges on one arm and four on the other. Either arm can have the three edges. The marked normals are algebraic. The matching includes physical length, unit-gain reset and full signed transport. The initial clock stays defined and its terminal value follows from the common endpoint.

For each pair, pull back both suffixes by the same $R$ so they begin at $A$. Use the three-edge projection formula above with signed first angle $\alpha$. For its transport $P$, put $p=P u$, where $u$ is the incoming reference tangent of the other arm. Choose the four-edge signed first angle $\beta$. It gives $Y,T_1$ as in the four-edge calculation above. Write $m=T_1\cdot D,\ n=T_1\cdot p$. In the boxes below, $m\ne0$. Set
$$
\cos d=\frac{|m|}{\sqrt{m^2+n^2}},\qquad
\sin d=\frac{-\operatorname{sgn}(m)n}{\sqrt{m^2+n^2}} .
$$
Then $W=\cos d\,D-\sin d\,p$ and $T_4=\sin d\,D+\cos d\,p$. The middle vertex is the sign of $T_1\times T_4$ that gives positive dot product with $Y$. The joins are right by the perpendicular edge planes, and the last tangent line is $\mathbb R p$.

Take the vector $f(\alpha,\beta)$ of the two differences in reset products and total angular lengths. On each closed box of coordinate radius $10^{-8}$, the replay computes an enclosure of the full Jacobian $J$ by differentiating the edge formulas with Arb interval arithmetic. It chooses an invertible dyadic matrix $B$ from the inverse of the center Jacobian. If $c$ is the center and $s=10^{-8}$, the checked inequality in each coordinate is
$$
|(Bf(c))_i|+s\sum_j\sup_{\text{box}}|(I-BJ)_{ij}|<s .
$$
Consequently $x\mapsto x-Bf(x)$ is a contraction of the box into itself. Its unique fixed point makes both differences zero.

| Original order and mounting | Three-edge suffix on the arm with original three-edge departure, $(\alpha,\beta)$ | Three-edge suffix on the other arm, $(\alpha,\beta)$ |
| --- | --- | --- |
| Short first, negative | $(1.2865844728646474,\,0.16676458192445603)$ | $(-0.6212713775942326,\,0.19019851595927162)$ |
| Short first, positive | $(-1.3720924842302924,\,0.04654559283116328)$ | $(0.18595200951003263,\,0.19227585288521995)$ |
| Long first, negative | $(1.386958186504017,\,0.12455104056061052)$ | $(-0.449625111519749,\,0.22512953202936145)$ |
| Long first, positive | $(-1.405430072060845,\,0.060085227010818)$ | $(0.14971568167123564,\,0.20292891518362985)$ |

Throughout all eight boxes the edge overlaps are in $(0,1)$ and all reflected vertex overlaps with the initial normal are positive. Three right joins send the transported incoming normal to the final reference tangent line of the four-edge arm. Thus the relative rotation fixes $D$ and either fixes $p$ or sends it to $-p$. In the latter case its angle is $\pi$, making the scalar product of the two unit quaternion lifts zero. The replay instead bounds the dot product of the quaternion numerators strictly above zero. This excludes the half-turn and the negative lift of the identity.

For algebraicity, replace the two first angles by their tangent half-angles in the unique-root neighborhoods. All coordinates of the intermediate vertices are obtained by algebraic operations and specified positive square roots. Equality of the length phases $e^{iL}$ is a pair of algebraic equations obtained by multiplying the cosine and positive sine of each acute edge. The certified length difference has modulus less than one throughout each box, so equality of phases is equivalent there to equality of lengths. An open rational rectangle in the two half-angle variables can be chosen inside each box around its root. The resulting semialgebraic system over the rationals has exactly one solution in that rectangle. The real algebraic numbers form a real closed field, so this solution, and every marked normal, is algebraic.

The constructions are pairwise for the four reflected comparisons. They leave open the case in which all turning marks are rational.

### The first three-edge mark is irrational in each certified box

Write $t=\tan(\alpha/2)$, $s=\tan(\beta/2)$. For the three-edge arm use the signed-angle frame $Y=\cos\alpha\,A+\sin\alpha\,w_3$, $T=-\sin\alpha\,A+\cos\alpha\,w_3$, and let $x=Y\cdot D,\ k=T\cdot D,\ \nu=u_3\cdot D,\ r^2=x^2+\nu^2$. For the other arm put $p_0=rP u_4$. Parallel transport in the successive right-join frames gives
$$
p_0=-(u_4\cdot w_3)\{k(xY+\nu u_3)-r^2T\}+(u_4\cdot u_3)(xu_3-\nu Y).
$$
In particular this numerator is rational in $t$. To see the formula, start with the tangent frame $(w_3,-u_3)$. After two right joins the transported components change sign. The last reference tangent is $k(xY+\nu u_3)/r-rT$, and its reference normal is $(xu_3-\nu Y)/r$.

For the four-edge arm put $m=T_1\cdot D,\ n_0=T_1\cdot p_0,\ q^2=m^2r^2+n_0^2,\ \ell_0=T_1\cdot(D\times p_0)$, and $Z_0=T_1\times(-n_0D+mp_0)$. The last three length factors for this arm have cosine-sine pairs represented by
$$
\frac{|Y_4\cdot Z_0|+i|u_4\cdot Z_0|}{q},\qquad
\frac{|\ell_0|+i q}{r},\qquad
\frac{|m|r+i|n_0|}{q}.
$$
The first factor uses the plane $\operatorname{span}(Y_4,u_4)$. For the middle factor, $T_1\cdot W$ has magnitude $q/r$ and gives the sine. The last uses the normalized pair for $d$ above.

Set $A_3=(\cos\alpha+i|\sin\alpha|)(x+i|\nu|)$ and $A_4=(\cos\beta+i|\sin\beta|)(|Y_4\cdot Z_0|+i|u_4\cdot Z_0|)$. Writing $A_3q^2/A_4=B_\mathrm{re}+iB_\mathrm{im}$, $K=|k|,\ M=|m|,\ N=|n_0|,\ \Lambda=|\ell_0|$, the length equation is
$$
(B_\mathrm{re}+iB_\mathrm{im})(r+iK)=(\Lambda+i q)(Mr+iN).
$$
Eliminating $q$ between the real and imaginary parts gives $C+Dr=0$, where
$$
C=\Lambda q^2-B_\mathrm{re}(Mr^2+KN),\qquad D=B_\mathrm{im}(MK-N).
$$
Thus $C^2-D^2r^2=0$ is necessary. Both it and the common-reset equation are rational in $(t,s)$ after fixing the absolute-value signs. The reset formula uses
$$
\rho_4=\cos\beta\,m\frac{m(D\cdot Y_4)+n_0(p_0\cdot Y_4)/r^2}{m^2+n_0^2/r^2}.
$$

The replay encloses every sign throughout the respective box, clears denominators, and computes the exact resultant eliminating $s$. In each of the eight boxes the resultant in $t$ has degree $352$. It multiplies the factors back to check exact reconstruction and gives each factor a prime with no projective root. A rational $t$ would reduce to a projective root of a factor at that prime. Thus $t$ is irrational in each box. Since a rational first mark $Y$ would give $t=(w_3\cdot Y)/(1+A\cdot Y)\in\mathbb Q$, each certified solution contains an irrational first mark on its three-edge arm.

### A common early exposure distinguishes the synchronized histories

All synchronized terminal quantities in these eight constructions agree within each pair. Sample both routes at angular progress $s_*=2\arctan(1/128)$ after the reflected point $E$, at the same physical time on the two paths. Their original and reflected-prefix lengths agree. The first edge of every suffix has angle greater than $1/64>s_*$ throughout its certified box. In the pullback frame the clock overlap on an arm whose signed first direction is $w$ is
$$
F_w=(E\cdot A)\cos s_*+(E\cdot w)\sin s_*.
$$
The formulas use rational $A,E,w$ and rational $(\cos s_*,\sin s_*)=(16383,256)/16385$. Hence the certified sign of the first angle suffices to read this overlap without computing the isolated root further.

The replay checks $1/2<F_w<1$ for both arms. If $\delta$ is the difference of their fixed-start clock readings, the logarithm derivative gives $|F_1-F_2|\le|\delta|\le2|F_1-F_2|$. Use the frozen critical-line input and the first marked zero $1/2+i\gamma_1$, with $14<\gamma_1<15$. The normalized phase mark $e^{i\gamma_1 C}$ at clock reading $C$ gives chord $2|\sin(\gamma_1\delta/2)|$. Because $|F_1-F_2|\le2\sin s_*$, its phase difference has magnitude less than $60\sin s_*<1$. The chord is therefore at least $2\gamma_1|\delta|/\pi$, which is greater than $98|F_1-F_2|/11$. The least of these rational lower bounds is $23395739136/6726183492925>0.0034$. Any readout depending only on the synchronized terminal quantities gives identical values on the two routes. The common-time interior clock and the registered critical-line phase distinguish them in all eight cases. [Critical-line input](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [First-ordinate clock calibration](appendix-a-waist-genus-one.md#ou-waist-pinned-spin-gap)

~~~sh
python3 experiments/ch39-omega-research/replay/waist-four-three-real.py
python3 experiments/ch39-omega-research/replay/waist-four-three-elimination.py
~~~

## Rational synchronization needs at least eight suffix edges {#ou-waist-rational-three-four-exclusion}

For every reflected comparison at $z=11/24$, a rational synchronized right-join waist return to $D$ needs at least eight edges across its two suffixes. Each arm already needs at least three acute edges, and the two three-edge arms cannot match length and reset. The remaining seven-edge case is three versus four. It is excluded for all rational turning marks by the exact elimination below.

Use the two polynomials in $(t,s)$ from the preceding section: the common reset equation and $C^2-D^2r^2=0$ implied by common angular length and tangent transport. If the four-edge quantity $m$ vanishes, its first cosine would be $H/\sqrt{H^2+(w_4\cdot D)^2}$. The short-return tests above show that this is irrational for both possible incoming lines and both orders. A rational four-edge path thus has $m\ne0$. Strict acuteness gives $t,s,k,n_0,\ell_0,b_0,b_1\ne0$, where $b_0=Y_4\cdot Z_0$ and $b_1=u_4\cdot Z_0$. These quantities determine all sign choices in the polynomial equations.

Let $\epsilon=\operatorname{sgn}m$ and $p=p_0/r$. The unit tangent $T_4$ satisfies $W\times T_4=D\times p$, while $T_1=\epsilon(q/r)W+(\ell_0/r)(D\times p)$. Consequently $Z_0\cdot W=-q\epsilon\ell_0/r$. The two middle edges are acute, so $b_0$ and $Z_0\cdot W$ have the same sign. In particular $\operatorname{sgn}b_0=-\operatorname{sgn}m\,\operatorname{sgn}\ell_0$.

Two sign changes leave the eliminated equation invariant. Flipping the choices $(M,N,\Lambda)$ reverses both $C,D$. Flipping the choices $(b_0,b_1,\Lambda)$ also reverses $C,D$, since it negates $A_4$ and hence $B$. The reset equation is independent of those choices. These flips permit positive signs for the raw polynomials $m,b_0$, forcing the negative sign for $\ell_0$. The other five choices, for $t,s,k,n_0,b_1$, run through all $32$ combinations. This covers both signs of either first angle as well as the permissible orientations of the remaining arcs.

These flips act only on the polynomial sign choices. They leave the actual candidate coordinates $(t,s)$ and the raw values in the reset equation unchanged. For an actual solution, start with its signs of the positive length factors, apply the two flips as needed, and keep that same $(t,s)$ in the normalized polynomial equations. The scan imposes no further sign inequalities. Both first edge cosines are positive, so the half-angle parameters are finite, and their edge lengths exclude zero. Common physical lengths imply equality of the length phases directly.

On each of the four mountings and each assignment of three or four edges to the arms, the replay computes all $32$ resultants eliminating $s$. It removes only factors that are strictly positive at an admissible return. All $256$ resultants are nonzero and have no rational linear factor. A rational pair of first half-angle parameters would give a rational root in $t$ in one of the resultants. A rational first vertex gives a rational half-angle parameter by projection onto its rational frame, so no rational three-versus-four synchronization exists. The first lengths still to decide are four versus four and three versus five.

~~~sh
python3 experiments/ch39-omega-research/replay/waist-four-three-rational-scan.py
~~~

## A Gaussian prime contrast at height 15 {#ou-waist-gaussian-early-contrast}

Use the two fixed-start clock readings at the common early exposure established for the eight algebraic synchronized pairs. Put $\delta=C_1-C_2$. For the existing centered Gaussian prime observer
$$
R_v(c)=-2\sum_{\gamma>0}m_\gamma e^{-v\gamma^2/2}\cos(c\gamma)
$$
define $V_{v,H}(\delta)=R_{v,H}(\delta)-R_{v,H}(0)$, with $R_{v,H}$ retaining $0<\gamma\le H$. The full $V_v$ uses the absolutely convergent Gaussian series, by the $O(T\log(T+2))$ zero count. The same-ordinate squared chord identity gives
$$
V_{v,H}(\delta)=\sum_{0<\gamma\le H}m_\gamma e^{-v\gamma^2/2}
       |e^{i\gamma C_1}-e^{i\gamma C_2}|^2 .
$$
Every term is nonnegative. At $v=1/64,\ H=15$ the first marked ordinate alone gives $V_{v,15}(\delta)>e^{-225/128}q_*^2$, where $q_*=23395739136/6726183492925$ is the uniform early chord bound. For $x=225/128$, the exponential is bounded above by $\sum_{j=0}^6 x^j/j!+x^7/(7!(1-x/8))<6$. Hence $V_v(\delta)\ge V_{v,15}(\delta)>q_*^2/6>1/500000$ in all eight cases. At the synchronized terminal readings $\delta=0$ and both contrasts vanish.

In the prime formula, $V_v(\delta)$ evaluates the same centered observer at the signed clock difference and at zero. Equivalently it compares the two route phases at a common registered ordinate. The imported critical-line theorem places the nontrivial zeros on the critical line. The explicit formula for the Gaussian observer pairs the phases of conjugate zeros. Applying the contrast requires a device that retains that common phase reference or supplies the interior clock difference to the existing observer. [Gaussian prime observer](ch03-s04-s04-prime-frequency-clock-filters.md) · [Critical-line input](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

On the whole interval $0\le d\le1/15$, termwise differentiation of the finite sum gives $V_{1/64,15}'(d)>40d$ for $d>0$. Each retained derivative is nonnegative since $\gamma d\le1$, and the first supplies the bound using $\sin(\gamma_1d)\ge2\gamma_1d/\pi$, $\gamma_1>14$, and $e^{-225/128}>1/6$. It follows that
$$
|V_{1/64,15}(d_1)-V_{1/64,15}(d_2)|\ge20|d_1^2-d_2^2|.
$$
Thus the contrast determines the clock-gap magnitude on this interval with a quadratic lower sensitivity at zero. Each of the eight early comparisons lies in the interval.

The relative clock also has an exact finite prime-power representation. The two early overlaps are rational, so write $F_2/F_1=N_+/N_-$ in lowest terms. Then
$$
\delta=\log(F_2/F_1)
 =\sum_p v_p(N_+)\log p-\sum_p v_p(N_-)\log p,\qquad
e^{i\gamma\delta}=\prod_p e^{i\gamma\log(p^{v_p(N_+)})}
                        \prod_p e^{-i\gamma\log(p^{v_p(N_-)})},
$$
where each product uses its nonzero valuations. For the eight comparisons the replay verifies both factorizations, with at most nine signed prime-power factors per pair and maximum individual prime power $701020794319$. This bound is on the integer factors used to represent the clock difference. The spectral cutoff in the contrast remains $15$. If each unit factor has chord error at most $\varepsilon$, telescoping the products gives an error at most $9\varepsilon$ in the relative unit phase.

Across the eight rows there are $31$ distinct primes. A registered phase table can assign each prime the two symbols $e^{i\gamma\log p}$ and $e^{-i\gamma\log p}$. These use $62$ labels. Including the identity uses $63$ of the $64$ available labels. Repeating a symbol according to its exponent realizes each relative phase using at most ten symbols. The assignment requires those prime phases as the registered symbol actions.

### An isolated prime window reads the early overlap

Let $L=\log2$, $d=\log(9/8)$, and $g=d/8$. For $a>0$, put $T_a(x)=(1-|x|/a)_+/a$, the triangular probability density on $[-a,a]$, and set $K=T_d*T_g$. Calibrate the input overlap $F\in[-1,1]$ to the center $\ell(F)=L+d/2+dF/4$. Define
$$
M(F)=\sum_{n\ge2}\frac{\Lambda(n)}{\sqrt n}K(\log n-\ell(F)).
$$
For $x=\ell(F)-L\in[d/4,3d/4]$, every $x-y$ with $|y|\le g$ is on the positive linear part of $T_d$. The zero mean of $T_g$ gives $K(x)=(d-x)/d^2$. The union of the prime windows over $F\in[-1,1]$ is $[L-7d/8,L+15d/8]$, inside $(0,\log3)$, by $2^8 8^7>9^7$ and $2^8 9^{15}<3^8 8^{15}$. Thus its only prime-power term is $n=2$, and
$$
M(F)=\kappa(2-F),\qquad \kappa=\frac{\log2}{4d\sqrt2}.
$$
The inverse has Lipschitz constant $1/\kappa$. At the eight early comparisons $|F_1-F_2|\ge2626052352/6726183492925$, so $|M(F_1)-M(F_2)|>0.0004061649$.

For the spectral formula write $w_a(t)=\operatorname{sinc}^2(at/2)$ and $h_\ell(t)=w_d(t)w_g(t)\cos(\ell t)/\pi$. Its angular Fourier transform is $K(u-\ell)+K(u+\ell)$. It is even and entire with fourth-power decay on horizontal strips. The book's Guinand–Weil formula then gives $M(F)=\pi[A(h_\ell)-\sum_\gamma h_\ell(\gamma)]$, with the specified pole and gamma background $A$ and both signed ordinates. The arithmetic side has one term. The formula's spectral sum is the full one. [Fourier and explicit-formula normalization](appendix-c.md#ou-overlapping-prime-power-windows)

Each initial overlap $F(s)$ on the waist has $|F'(s)|\le1$ in angular arclength. Independent exposure shifts of at most $\eta_0=1/4000000$ keep both samples before the first corner, since $1/64-2\arctan(1/128)>\eta_0$ by the alternating arctangent expansion. The perturbed prime gap exceeds $0.0004056447$. On $F\in[1/2,1]$, the decoded normalized first-zero phase $\exp(-i\gamma_1\log(2-M/\kappa))$ has Lipschitz constant at most $30/\kappa$ in the prime reading. This observer uses a calibrated transfer from the actual interior overlap to $\ell(F)$.

### A signed phase distinguishes both departure directions

For each pinned mounting, consider arbitrary suffixes starting along the two prescribed right-join lines and with first edges longer than $s_*=2\arctan(1/128)$. In the pullback frame put $w_i=A\times u_i$ for the two reference directions. At the common exposure the four choices of signs $\sigma_0,\sigma_1\in\{-1,1\}$ give rational overlap ratios
$$
R_{\sigma_0,\sigma_1}=
\frac{(E\cdot A)\cos s_*+\sigma_1(E\cdot w_1)\sin s_*}
     {(E\cdot A)\cos s_*+\sigma_0(E\cdot w_0)\sin s_*}.
$$
In every mounting the four ratios are distinct, with pairwise distance greater than $1/1250$. At the first zero the phase values $e^{i\gamma_1\log R_{\sigma_0,\sigma_1}}$ have pairwise chord distance greater than $1/100$. Thus a signed relative phase measurement with registered first-zero reference and chord error below $1/200$ recovers both signs. The test uses no edges after the common exposure.

~~~sh
python3 experiments/ch39-omega-research/replay/waist-gaussian-early-contrast.py
~~~

## The eight synchronized pairs have marking fields of degree 48 {#ou-waist-marking-degree-48}

For each boxed algebraic three-versus-four synchronization, the field over $\mathbb Q$ generated by all marked normals has degree exactly $48$. Let $t,s$ be the signed first half-angle tangents of the two arms. The replay computes both resultants of the reset and phase polynomials over $\mathbb Q$. In each coordinate box, interval Horner evaluation excludes every irreducible factor except one of degree $48$. Thus $t$ and $s$ both have degree $48$ over $\mathbb Q$.

To show that $s\in K=\mathbb Q(t)$, the replay specializes the two polynomials in $s$ at a simple root of the minimal polynomial of $t$ modulo a prime $p$. In the order of the two columns within each row of the earlier box table, the prime and residue pairs are
$$
(29,16),\ (61,46),\ (19,2),\ (67,32),\
(31,13),\ (31,8),\ (43,35),\ (61,33).
$$
Hensel lifting gives an embedding of $K$ into $\mathbb Q_p$ with $t$ in that residue class. The replay checks that both leading coefficients in $s$ are $p$-adic units. After division by these coefficients the two polynomials are monic and integral. A monic common factor is integral and reduces in the same degree, since its roots are integral over $\mathbb Z_p$. The two reduced polynomials have gcd of degree one. The minimal polynomial of the actual $s$ over $K$ divides both, so it has degree one.

All quantities in the phase elimination except the radii $r,q$ are now in $K$. The coefficient $D=B_\mathrm{im}(MK-N)$ is bounded away from zero on each root box. The unsquared relation $C+Dr=0$ therefore puts $r$ in $K$. The real part of the phase equation gives $q=((\Lambda M-B_\mathrm{re})r+B_\mathrm{im}K)/N$, with $N>0$ by the acute last edge. This puts $q$ and all marked normals in $K$. Conversely the first mark of the three-edge arm recovers $t$ by rational projection and normalization, so the marks generate $K$.

The primitive minimal polynomials of both first parameters have coefficients of absolute value less than $2^{691}$. The Mahler measure is bounded by the coefficient Euclidean norm, so their absolute logarithmic Weil heights in base two are less than $(691+\tfrac12\log_2 49)/48<14.46$.

~~~sh
python3 experiments/ch39-omega-research/replay/waist-four-three-field.py
~~~

## Four edges per arm with the direct signed transport {#ou-waist-four-four-direct-transport}

Each of the four pinned reflected comparisons has an algebraically marked synchronous waist return with four acute edges per arm. Both suffixes have the same signed transport as the direct minor arc from their common starting point to $D$. This prescribed transport provides a restricted arithmetic question. A pair of rational four-edge suffixes with this transport cannot match reset and physical length.

Pull the suffixes back through the shared reflection to $A$. Fix $P_0$, the ordinary transport of the direct minor arc from $A$ to $D$. For each incoming line $u$, use $p=P_0u$ in the four-edge formula and retain its signed first angle as a free parameter. The replay applies the same interval contraction for the reset and physical length equations on boxes of coordinate radius $10^{-8}$ about the following centers.

| Original order and mounting | First angles on the two arms |
| --- | --- |
| Short first, negative | $(-0.7588849566050414,-1.033976635361065)$ |
| Short first, positive | $(-1.219877967189888,0.7148465614620995)$ |
| Long first, negative | $(-1.108785170170453,-1.3015415125845131)$ |
| Long first, positive | $(-1.1087851701704445,1.3015415125845051)$ |

All edge overlaps lie in $(0,1)$ and all reflected overlaps with the fixed starting clock are positive on these boxes. Each relative rotation with respect to the direct transport preserves the line of $p$. Strict positivity of its signed quaternion numerator dot product with the direct numerator then selects the direct lift. Replacing the angular equations by equality of the corresponding complex phases gives a rational semialgebraic system in first half-angle tangents and the positive normalization roots. The certified length difference has modulus less than one on each box. As in the three-versus-four construction, the isolated solution is algebraic.

For rational exclusion, $p=P_0u$ is rational on each arm. On a four-edge arm with signed first angle $a$, put $m=T_1\cdot D,\ n=T_1\cdot p,\ q^2=m^2+n^2,\ \ell=T_1\cdot(D\times p)$, and $Z_0=T_1\times(-nD+mp)$. For $b_0=Y\cdot Z_0$ and $b_1=u\cdot Z_0$, the length phase is
$$
e^{iL}=B(\Lambda+iq),\qquad
B=\frac{(\cos a+i|\sin a|)(|b_0|+i|b_1|)(|m|+i|n|)}{q^2},\qquad \Lambda=|\ell|.
$$
The formula follows from the three last-edge factors with $r=1$. For the two arms let $T=B_1/B_2$. Equality of the phases implies
$$
(\operatorname{Re}(T)\Lambda_1-\Lambda_2)^2
 -(\operatorname{Im}(T))^2q_1^2=0 .
$$
It accompanies the equality of the two rational reset products
$$
\rho=\cos a\,m\frac{m(Y\cdot D)+n(Y\cdot p)}{m^2+n^2}.
$$
For a rational return, $m\ne0$ by the short-return nonresidues used above. In particular $q>0$. The two middle edges are acute, so $\operatorname{sgn} b_0=-\operatorname{sgn}m\,\operatorname{sgn}\ell$, with no zero signs.

As before, flipping both signs in either of the pairs $(m,n)$, $(b_0,b_1)$ and also flipping $\Lambda$ sends $B$ and $\Lambda$ both to their negatives. The eliminated phase equation stays invariant for a flip on either arm and the raw reset equation is independent of the sign choices. Normalize the polynomial choices for $m,b_0$ to positive and for $\ell$ to negative on each arm. Conjugating both $B$'s changes the sign of $\operatorname{Im}(T)$ only, so one first-sine choice can also be fixed. The replay traverses the $32$ remaining formal choices, without imposing extra inequalities on the normalized coordinates.

For each original order it suffices to run these tests in the negative mounting. Reflection through the plane of $A,D$ interchanges the two original one-turn departure lines while preserving direct transport and the angle and reset products on that arm. The scan excludes a pair even when the fixed-start clock inequalities are omitted. For both orders all $32$ cleared resultants eliminating the other half-angle parameter are nonzero polynomials of degree $192$ without rational linear factors. Thus a rational synchronous four-versus-four return, if one exists, must use common transport different from the direct ordinary transport.

### Dependence on the common transport parameter

The direct examples continue to a real analytic family. Write $P_\tau$ for the direct transport followed by a rotation about $D$ with half-angle tangent $\tau$. Replace each terminal direction $p_0$ by $((1-\tau^2)p_0+2\tau D\times p_0)/(1+\tau^2)$ in the four-edge formula. The interval contraction uses the same two-angle boxes of radius $10^{-8}$ and the same fixed preconditioner as at $\tau=0$. It maps each box strictly inside itself with contraction constant below one for every $|\tau|\le 5\cdot10^{-12}$. All edge and clock inequalities hold uniformly. Taking the dot product against the positive direct lift composed with $(1+\tau D)/\sqrt{1+\tau^2}$ selects the prescribed signed lift. The contraction bound also gives an invertible derivative in the two angles, hence a locally real analytic branch. For each algebraic $\tau$ in the interval, the unique solution in the box has algebraic marks by the same length-phase equations. Every nonzero rational $\tau$ in this interval gives ordinary relative transport of infinite order.

For the long-first negative mounting the replay also gives a separate box at $\tau=1/1000$, centered at first angles approximately $(-1.1032560440343217,-1.2977189773814153)$. The common ordinary transport is rational and of infinite order relative to direct transport. Its first arm terminal direction is nonparallel to $D\times S(u_1)$, so this solution lies outside the reflected-reversal construction. The same contraction holds for $|\tau-1/1000|\le5\cdot10^{-12}$.

Throughout the boxes at and near $\tau=0$ and $\tau=1/1000$, the third-edge cosines differ by more than $1/5$. For a length match this forces the ratio of the factors $B_1/B_2$ to be nonreal, since a real ratio would make the two positive quadrant factors $\Lambda+i q$ identical. The long-first negative mounting also has a certified box at $\tau=-121/315$, centered approximately at $(-0.8304223582652231,0.5374699289354795)$, with third-edge cosine difference greater than $1/10$. These algebraic constructions give exact instances of the nonreal-ratio branch with matched signed Spin and reset.

For the long-first negative mounting, neither $\tau=1/129$ nor $\tau=1/1000$ admits a rational four-versus-four match. At each transport, remove the factors from $1+t^2$ and the positive normalization squares. The 32 first-angle resultants covering both phase-ratio branches are nonzero polynomials of degree 192, with no rational root in $0<|t|<1$. Thus the certified algebraic synchronization at $\tau=1/1000$ requires irrational marks.

Both phase-ratio branches are also excluded at $\tau=\pm1/2$ in all four mountings. Each of the eight transport fibres gives 32 degree-192 resultants. Substituting every acute rational first root into the original pair of equations and taking their gcd gives no acute rational second root. Reversing $p$ sends $\tau$ to $-1/\tau$, excluding $\tau=\pm2$ as well. Together with the direct, quarter-turn, and half-turn cases, this excludes rational matches at every Cayley height at most two.

At $\tau=-121/315$, the 32 exact first-angle resultants have degrees $190$ or $192$. Their only rational linear root is $t=0$, excluded by a nonzero first edge. This rules out rational marks for exact synchronization at this transport. The rational families for the two individual arms can still approach the certified match with the signed transport fixed.

The rotation matrix has rational entries in $\tau$. There are no two rational functions $t(\tau),s(\tau)$ that give the two first half-angle parameters of synchronized acute four-edge paths for infinitely many real values of $\tau$. Indeed, some single formal sign choice would hold at infinitely many values, so the two homogeneous necessary equations would vanish identically as rational functions of $\tau$.

The same specialization excludes every algebraic family of odd degree over the transport parameter. In the direct-transport replay, the 67 distinct resultant factors have degree two or 48. Each monic factor has a prime of degree-preserving reduction where its GCD with $X^{p^k}-X$ is constant for every positive odd $k$ less than its degree. Thus every irreducible rational factor has even degree. Over any odd-degree residue field the finite half-angle factor $1+t^2$ is nonzero. The normalization $q^2$ cannot vanish either. A real embedding would then give $T_1=\pm(D\times p)$, contrary to the verified $u\cdot(D\times p)\ne0$ for the direct transport. The replay checks constant GCD on both projective boundaries and excludes the point with both half-angles infinite.

On any smooth projective matching curve finite over the transport line, the fibre at $\tau=0$ has total residue degree counted with multiplicity equal to the degree of the map. If that degree were odd, an odd-degree closed point would supply the two projective half-angle values. All polynomial identities extend to those values, since the direct-transport coefficients are regular. The direct odd-degree exclusion gives a contradiction. Degree one recovers the rational-function obstruction. Individual rational fibres and even-degree families remain open.

### The real phase-ratio curve has five elliptic factors

In the real-ratio branch, equality of the length phases forces the ratio to be $1$ and the positive third-edge factors to agree. At fixed ordinary transport, put $\kappa_i=u_i\cdot(D\times P_\tau u_i)$ for arms $i=1,2$. If $\kappa_1^2,\kappa_2^2,1$ are nonzero and distinct, the common value $q$ of the third-edge sine is constrained by
$$
y_0^2=f_0(q^2),\quad y_1^2=f_1(q^2),\quad y_2^2=f_2(q^2),
\qquad (f_0(x),f_1(x),f_2(x))=(1-x,x-\kappa_1^2,x-\kappa_2^2).
$$
These square roots recover the third-edge cosine and the two other coordinates in the first-angle planes. The smooth normalization has genus five. Its degree-eight map to the $q$-line has four simple ramification points over each of the six distinct values $\pm1,\pm\kappa_1,\pm\kappa_2$, and no ramification at infinity.

For each pair $i<j$, the map $(x,v)=(q^2,q y_i y_j)$ gives the elliptic quotient $v^2=x f_i(x)f_j(x)$. The two remaining quotients are $v^2=f_0 f_1 f_2$ via $v=y_0y_1y_2$ and $v^2=x f_0 f_1 f_2$ via $v=q y_0y_1y_2$. The five pullbacks of $dx/v$ are respectively $2\,dq/(y_i y_j)$, $2q\,dq/(y_0y_1y_2)$, and $2\,dq/(y_0y_1y_2)$. The sign changes of the three square roots separate the three pair characters and the triple character. Within the triple character the functions $1$ and $q$ are independent. The pullbacks span the five-dimensional space of regular differentials, so the map of Jacobians to the product of these elliptic curves is an isogeny. For a fixed transport, any elliptic factor of rank zero gives a finite list of rational $q^2$ values from its torsion. Every surviving value still has to satisfy the reset and signed transport tests.

### Finite-order relative transport is excluded for rational marks

The scalar equations for a prescribed terminal tangent $p$ depend only on its line. Replacing $p$ by $-p$ reverses $n,\ell,b_0,b_1$ and leaves the positive length factors and reset unchanged. This extends the direct-transport exclusion to a half-turn from direct transport. The same exact $32$-choice replay with $p=D\times P_0u$ excludes a quarter-turn in either order. Reflection across the plane of $A,D$ exchanges the comparison mountings, reverses the quarter-turn orientation, and preserves the same terminal tangent line. Thus all four directed quarter-turn multiples relative to $P_0$ are excluded.

A rational marked route has a rational ordinary transport matrix, since every edge uses the rational rotation with axis $X\times Y$ and cosine $X\cdot Y$. In a rational unit tangent frame at $D$, its rotation relative to $P_0$ is therefore a unit of $\mathbb Q(i)$. If this unit has finite order, it is an algebraic integer in $\mathbb Z[i]$ of norm one, hence one of $1,-1,i,-i$. An exact rational four-versus-four synchronization must therefore use an infinite-order relative rotation.

### Unequal first-edge lengths are necessary for rational synchronization

Allow any rational ordinary transport and suppose that both first edges have equal lengths. For signed first half-angle tangents $t,s$, this means $s=t$ or $s=-t$. Away from the relative half-turn, use the finite Cayley parameter $\tau$ and compute the final tangents after multiplying them by $1+\tau^2$. This scaling gives a common positive factor in the two terms of the reset difference. It also gives a common positive factor in the two terms of the eliminated phase equation.

For each of the four mountings and each sign $s=\pm t$, the replay computes 32 exact resultants eliminating $\tau$. Their degrees are among $398,400,430,432$. The only rational linear factors are $t$, $t-1$, and $t+1$. All their roots violate strict acuteness, which requires $0<|t|<1$. The omitted relative half-turn is already excluded by the fixed transport test. The general rational four-versus-four problem therefore requires different first-edge lengths.

### A reflected reversal gives explicit quadratic marks

An exact construction works with one square root per pair. In the pullback sphere let $S$ be reflection through the plane perpendicular to $A-D$. It interchanges $A,D$ and is rational. On the arm with original three-edge departure $u_3$, use $w=A\times u_3$ and prescribe the final tangent line of $p=D\times S(u_1)$. Use this $p$ in the four-edge formula to produce $P=(A,Y,Z,W,D)$. The other arm is $S$ applied to the reversed path. Its initial seam is right because $W\in\operatorname{span}(D,p)$ is perpendicular to $S(u_1)$. Reversal and reflection preserve the arc lengths, right joins and reset factors.

The signed transports agree exactly. If $Q_0$ is direct signed transport and $Q=BQ_0$ the signed lift of $P$, then $B=b+cD$ fixes $D$. Let $s$ be a spin lift of $-S$. The reflected reversal has lift $sQ^{-1}s^{-1}$. Covariance of the positive short-arc lift gives $sQ_0^{-1}s^{-1}=Q_0$. Also $sB^{-1}s^{-1}=b+cA$ because $-S$ sends $D$ to $-A$. Multiplying and using $Q_0 A Q_0^{-1}=D$ recovers $BQ_0$.

Take the following signed first half-angles and exact squared normalization factors $q^2=m^2+n^2$.

| Original order and mounting | First half-angle tangent | $q^2$ |
| --- | ---: | --- |
| Short first, negative | $1/2$ | $59066622388990801/168322806280140625$ |
| Short first, positive | $-1/2$ | $34977560743990321/85136516687640625$ |
| Long first, negative | $1/2$ | $690616033369/2193731265625$ |
| Long first, positive | $-1/2$ | $2717892167502900512809/6532439788925977515625$ |

The replay writes $Z,W$ as rational numerator vectors divided by $q$. It checks the two unit norms and all acuteness, seam and clock conditions by clearing these positive denominators. All marked vertices in either arm are in $\mathbb Q(q)$, and $q^2$ is nonsquare in every case. A nonzero coordinate of $W$ recovers $q$, so the marking fields here have degree exactly two. Their common ordinary transport is rational, since it carries the rational tangent frame at $A$ to the frame at $D$ with $u_3$ sent to one of $\pm p$. Both its sine and cosine relative to the direct transport are nonzero by the replay. Thus its relative rotation has infinite order.

### The reflected reversal has no rational marks

Put $h=S(u_1)$ and $\delta=|u_3\cdot h|$. Since $D\times p=-h$ and $T_1$ is a unit vector perpendicular to $u_3$, the two rational quantities $\ell=T_1\cdot(D\times p)$ and $k=T_1\cdot(u_3\times h)$ satisfy $\ell^2+k^2=1-\delta^2$. This follows by projecting $h$ onto $u_3^\perp$ and taking its perpendicular there. The four-edge formula also gives $\ell^2+q^2=1$. The norm $q$ is positive as $\delta>0$. If the vertices were rational then $T_1$ would be rational, and any nonzero coordinate of $W$ in its rational numerator formula would give $q\in\mathbb Q$. Thus rational marking requires a rational point of
$$
L^2+K^2=R T^2,\qquad L^2+Q^2=d^2 T^2,\qquad \delta=a/d,\quad R=d^2-a^2.
$$
The affine coordinates for $T=1$ are $(L,Q,K)=(d\ell,dq,dk)$. This smooth intersection is the two-covering with class $(1,-1,-1)$ for $E:y^2=x(x-d^2)(x-R)$, using this order of roots for the descent. A rational point on it would put the class in the image of $E(\mathbb Q)/2E(\mathbb Q)$, in the left kernel of the Cassels pairing. In fact it belongs to the two-Selmer group and has pairing $-1$ with another class in each of the four cases. [Cassels, *Second descents for elliptic curves*](https://doi.org/10.1515/crll.1998.001)

| Original order and mounting | $a/d$ | Size of the two-Selmer group | First two square classes of pairing witness | Places with local factor $-1$ |
| --- | --- | ---: | --- | --- |
| Short first, negative | $22057931/82054325$ | 16 | $(697,697)$ | $41$ |
| Short first, positive | $24979941/58356325$ | 16 | $(859251145,10455)$ | $3,41,246557$ |
| Long first, negative | $156228/296225$ | 16 | $(1105,3995)$ | $2,13,47$ |
| Long first, positive | $10283080732/16164702025$ | 32 | $(2237329,2237329)$ | $41,197,277$ |

The replay obtains the local Kummer images by exhibiting classes of local points and generating a subgroup of size four at odd primes and eight at two. These are the indices of doubling on $E(\mathbb Q_p)$ with full rational two-torsion. At a prime outside $2adR$ the permitted classes have even valuations. A prime dividing precisely one of $d,R,a$ can occur only in the two coordinates for the corresponding root difference. At the real place the first coordinate is positive and the second can have either sign. These support and sign rules give the finite list filtered by the local images. The third class of a witness is the product of its first two.

For the three conics obtained by omitting $L,Q,K$ respectively, take tangent forms $K-Q$, $RT-L_0L-K_0K$, and $dT-Q$, with $L_0^2+K_0^2=R$. The replay computes the Hilbert symbols of these three forms against the three witness coordinates. At every odd prime outside $adR$, the tangent forms have even valuation in primitive local coordinates whenever they are nonzero. Multiplying each by its complementary linear form gives, up to sign, $a^2T^2$, $(K_0L-L_0K)^2$, or $L^2$ respectively. If the two factors in one such product both vanished modulo the prime, the corresponding projected conic coordinates would all vanish modulo the prime, contrary to primitivity and the covering equations. The local factor at infinity is $1$ by taking $L=0$, $Q=-d$, $K=\sqrt R$, $T=1$, which makes all forms positive. The remaining places are evaluated in the replay, using exact square classes. Each row has an odd number of negative local factors, so every reflected reversal with these four pinned inputs has marking field degree at least two if it has algebraic marks. The explicit constructions above attain degree two. General synchronization with four edges per arm and infinite-order relative transport remains open.

### An arithmetic period obstruction at every rational reflected reversal

For any rational right-join arm between these endpoints, the common square class of the length-phase numerator norm and the Spin numerator norm is determined by its ordinary transport. Write $H=A\cdot D=748/1025$. At finite relative Cayley parameter $\tau$, the quaternion $(1+\tau D)(1+H+A\times D)$ has squared norm $2(1+H)(1+\tau^2)$. It represents the same ordinary rotation as the product of edge numerators. The two rational quaternions are proportional over $\mathbb Q$, so their squared norms differ by a rational square. At the relative half-turn use $D(1+H+A\times D)$ and the class of $2(1+H)$.

If an angular length is a rational multiple of $\pi$, its phase must be one of $\{1,-1,i,-i\}$ because every edge has rational sine and cosine. The first pair requires the norm class to be trivial and the second requires class $2$. Therefore the only possible finite $\tau$ for such angular lengths satisfy $1+\tau^2\in (2\cdot41\cdot197)\mathbb Q^{\times 2}$ or $1+\tau^2\in (41\cdot197)\mathbb Q^{\times 2}$, respectively. Both conics of possible transports can be parametrized from rational points, using $2\cdot41\cdot197=5^2+127^2$ and $41\cdot197=66^2+61^2$. The relative half-turn has norm class $2\cdot41\cdot197$ and cannot give a rational period.

Let $P$ be the ordinary transport of the suffix on the $u_3$ arm, of any positive number of acute edges, with each interior join right. Its reflected reversal has the required initial right join only if the final arc normal is parallel to $h=S(u_1)$. On each edge transport takes the departure tangent to the arrival tangent and preserves the arc normal. At a right join these two lines exchange their roles for the next edge. The first arc has normal line $u_3$. Thus $P(u_3)=\pm h$ for odd edge count and $P(u_3)=\pm(D\times h)$ for even edge count. For each of the four mountings and each of the four possibilities $v=P(u_3)$, exact rational substitution gives
$$
v_{41}(1+\operatorname{tr}P)=-1,\qquad
1+\operatorname{tr}P=1+A\cdot D+u_3\cdot v+(A\times u_3)\cdot(D\times v)>0.
$$

With rational marks, the first departure frame is rational. Inductively each edge has rational cosine and sine because its signed displacement along the rational unit departure tangent is rational. The next departure line is the transported arc normal, again rational and of unit length. Write $c_j,s_j$ for the cosine and positive sine of edge angle $\theta_j$. The complex product $\prod_j(1+c_j+i s_j)=X+iY$ has norm square $N=X^2+Y^2=\prod_j2(1+c_j)$ and normalized phase $e^{iL/2}$ with $L=\sum_j\theta_j$. The product of quaternion edge numerators has the same norm square $N$ and rational coefficients. The trace identity above therefore forces $v_{41}(N)$ odd, since $1+\operatorname{tr}P$ is four times the square of the normalized quaternion's real part.

The same rational calculation gives the square class of $N$. In table order the odd-edge squarefree representatives are $2\cdot41\cdot277$, $2\cdot41\cdot197$, $41$, and $41\cdot197\cdot277$. For even edge count multiply by two and remove a square factor. Both the signed Spin lift and the real and imaginary parts of the arclength half phase generate the corresponding real quadratic field whenever the marks are rational.

In $\mathbb Q(i)$ write $41=(5+4i)(5-4i)$. The two Gaussian valuations of $X+iY$ above $41$ have odd sum, because $N=(X+iY)(X-iY)$ has odd $41$-adic valuation. Their difference, the valuation of $e^{iL}=(X+iY)/(X-iY)$ at $5+4i$, is also odd. In particular the arclength phase has no rational half phase in $\mathbb Q(i)$.

If $L/\pi$ were rational then $e^{iL}=\prod_j(c_j+i s_j)$ would be a root of unity in $\mathbb Q(i)$, hence one of $1,-1,i,-i$. This puts $X+iY$ on a coordinate axis or a diagonal. Accordingly $N$ would be a rational square or twice a rational square, which has even $41$-adic valuation. Thus every rational reflected reversal of these pinned routes has $L/\pi$ irrational, including the five-edge families below.

The period obstruction and quadratic field also hold for the entire crossed route. If the initial three- and two-edge paths have the common angle sum $L_0$, their rational complex half-angle numerators have positive real ratio because their phases agree. Their squared norms therefore differ by a rational square, so their product is a square. This product is the squared norm of the edge numerators of the crossed reflected prefix. The prefix has a rational signed Spin lift and adds $2L_0$ to the angle. Its contribution to the full length phase, $e^{2iL_0}$, is a square of a rational unit complex number. The signed lift of the full route retains the same normalization square class. The odd Gaussian valuation also persists, excluding a rational multiple of $\pi$ for the full angular length. [Crossed reflected prefix](#ou-waist-right-loop-correction)

The eight pairs of mounting and edge parity have distinct nontrivial length-phase square classes in $\mathbb Q(i)$. Indeed $e^{iL}=(X+iY)^2/N$ has the class of $N$, and a positive rational is a square in $\mathbb Q(i)$ exactly when it is already a rational square. The same classes hold for the full routes. If two full angular lengths from different pairs had ratio $m/n$ with coprime positive integers $m,n$, their phases would satisfy $z_1^n=z_2^m$. Modulo squares, if one of the exponents is even the other would force a phase class to be trivial. If both are odd they would force the two classes to agree. Therefore these full angular lengths have irrational ratios. Gelfond–Schneider makes every such ratio transcendental, since the determinations $iL_1,iL_2$ exponentiate to algebraic numbers and $e^{iL_1}$ differs from zero and one. The same argument with the determination $i\pi$ of $\log(-1)$ makes each full $L/\pi$ transcendental.

~~~sh
python3 experiments/ch39-omega-research/replay/waist-four-four-real.py
python3 experiments/ch39-omega-research/replay/waist-four-four-direct-scan.py
python3 experiments/ch39-omega-research/replay/waist-four-four-fixed-transport.py
python3 experiments/ch39-omega-research/replay/waist-four-four-reflected-reverse.py
python3 experiments/ch39-omega-research/replay/waist-reflected-jacobi-descent.py
python3 experiments/ch39-omega-research/replay/waist-four-four-equal-first-elimination.py
~~~

### Four degree-48 marked components have geometric genus at least 299 {#ou-waist-four-four-component-genus}

Use the certified nonreal-phase branch near direct transport in each of the four mountings at $z=11/24$. Each branch satisfies strict acuteness, positive clocks and common signed Spin throughout $|\tau|\le5\cdot10^{-12}$. The contraction at every transport in the interval gives a nonconstant analytic branch with respect to $\tau$. Each marked component has a geometrically integral smooth projective normalization with geometric genus between $299$ and $2397$. Faltings's theorem gives finitely many rational marked pairs on each component. The proof below uses the long-first negative case, with first signed angles in the radius-$10^{-8}$ boxes around $-1.108785170170453$ and $-1.3015415125845131$.

Write $F$ for the reset polynomial and use the phase polynomial with formal signs $(-1,1,1,1,1)$ in the order of the existing four-edge replay. Its factorization has a single factor $H$ that can vanish on the box. The respective degrees in $(t,s,\tau)$ of $F,H$ are $(8,8,8)$ and $(4,4,6)$. In $\operatorname{Res}_s(F,H)$ the only factor that can vanish on the box is a polynomial $R(t,\tau)$ of bidegree $(48,52)$ and multiplicity one. After making $R$ primitive integral, its reduction at $59$ preserves both degrees and is irreducible over $\mathbb F_{59}$. It has a smooth point at $(0,32)$ with gradient $(0,20)$. The geometric components of an irreducible finite-field polynomial are permuted transitively by Frobenius, and the unique component through a smooth rational point is fixed. The reduction is therefore absolutely irreducible. A characteristic-zero factorization would reduce to a nontrivial factorization over a residue extension at $59$. Both variable degrees are preserved in the product, so the degree of each factor in either variable is also preserved.

The leading coefficients of $F,H$ as polynomials in $s$ have $t$-degrees less than $48$, so they remain nonzero over the function field of $R$. The Sylvester determinant has order one along $R$. Its matrix has nullity one there, since nullity $k$ over the residue function field forces order at least $k$ in the determinant over the discrete valuation ring at $(R)$. Thus $F,H$ have a linear common factor in $s$ over that field. This recovers $s$ rationally on the component. The unsquared length relation recovers each normalization root as a rational function as well. For each arm the replay constructs $U,V$ with $H\mid U^2-V^2 S$, where $S$ is that arm's squared normalization numerator, and checks that $V$ stays nonzero on the box. The positive root is one of $U/V,-U/V$ with a fixed choice on the branch. The marked curve is therefore birational to $R$. The degree of its transport projection is $48$. The arithmetic genus of the bidegree-$(48,52)$ closure in $\mathbb P^1\times\mathbb P^1$ is $(48-1)(52-1)=2397$, an upper bound for the genus of its normalization.

For the lower bound, compute $D(\tau)=\operatorname{Res}_t(R,\partial_tR)$ modulo $59$ from the same primitive integral representative of $R$. Both $t$-degrees are preserved under reduction, so the fixed-size Sylvester determinant specializes to the computed resultant. Its reduction has degree $4940$. Its multiplicity-one part has degree $739$, and removing the zeros of the leading coefficient of $R$ in $t$ leaves a squarefree polynomial of degree $691$. The replay reconstructs the squarefree decomposition in the same reduction used for absolute irreducibility.

Every one of these $691$ distinct roots in $\overline{\mathbb F}_{59}$ lifts by Hensel to a distinct simple root of the characteristic-zero $D$ at which the leading coefficient is nonzero. Each root lifts over a finite unramified extension with residue field containing the root, and the resulting root is algebraic over $\mathbb Q$ because it satisfies $D$. At such a value there is precisely one double $t$ root, since the Sylvester determinant has order one and the specialized polynomial and its derivative retain their degrees. Over the complete local ring at that transport value the double root gives a monic quadratic factor, while the other roots give pairwise disjoint simple factors. The quadratic discriminant has order one, since the leading coefficient and the cross resultants are units. Its square root gives ramification index two. These $691$ values therefore contribute at least $691$ to the degree of the ramification divisor of the degree-$48$ map to the transport line. Riemann–Hurwitz gives $2g-2\ge -96+691$, hence $g\ge299$.

The finiteness also covers every finite rational triple satisfying $F=H=0$. In both elimination directions, each other resultant factor is either a univariate quadratic without rational roots or a quadratic in the remaining first control. The latter has leading coefficient without rational zeros and discriminant equal to a negative constant times the square of a quadratic without rational roots. Hence every rational solution projects to the respective degree-$48$ main factor in both directions. These two projected curves are birational, since the reverse resultant again has multiplicity one and the leading coefficients retain their degrees on its main factor. Every nonsingular rational point lifts to a rational point of the normalization, and there are only finitely many singular points. Both sets of projected rational pairs are therefore finite, which also gives finitely many triples and rational markings. Determining them and treating the other phase factor, sign choices and edge splits remain open.

The replay checks the same degree, multiplicity, rational reconstruction and auxiliary-factor properties in all four mountings. In each case the selected projected polynomial reduces to an irreducible bidegree-$(48,52)$ polynomial modulo $59$ with the smooth point in the table. The last column counts the simple resultant roots after removing leading-coefficient zeros. For both $691$ and $692$ roots the genus lower bound is $299$.

| Mounting | Formal signs | Smooth point and gradient modulo $59$ | Simple branch values |
| --- | --- | --- | --- |
| Short-first negative | $(-1,1,1,1,1)$ | $(1,40)$, $(3,21)$ | $692$ |
| Short-first positive | $(-1,1,-1,1,1)$ | $(1,4)$, $(52,47)$ | $692$ |
| Long-first negative | $(-1,1,1,1,1)$ | $(0,32)$, $(0,20)$ | $691$ |
| Long-first positive | $(-1,1,-1,1,1)$ | $(1,21)$, $(51,36)$ | $691$ |

~~~sh
python3 experiments/ch39-omega-research/replay/waist-four-four-component-genus.py
~~~

### Finiteness of rational four-versus-four synchronizations {#ou-waist-four-four-global-finiteness}

At $z=11/24$, each pinned mounting admits only finitely many strictly acute rational four-versus-four synchronizations with positive clocks and common signed Spin. This covers both phase-ratio branches and all relative transports.

The fixed-transport calculation excludes the direct and relative half-turn transports. The Cassels obstruction excludes the two directed lifts of the reflected-reversal terminal line in each mounting. At any remaining transport the rational parameters $t,s,\tau$ are finite and nonzero. They satisfy the reset equation $F=0$ and one of the $32$ necessary phase equations $G=0$ in their mounting, with the nonvanishing factors removed as above. [Direct transport and reflected-reversal obstruction](#ou-waist-four-four-direct-transport)

For the discarded factors, $1+t^2,1+s^2,1+\tau^2$ are positive. If a four-edge normalization were zero, its first terminal tangent would be perpendicular to the span of $D,p$. The last tangent $T_4$ lies in that span and is perpendicular to the penultimate vertex. The other middle vertex would then lie on the penultimate vertex's line because it is perpendicular to both tangents. This violates strict acuteness. The replay also verifies that each excluded nonzero Cayley parameter does give the reflected-reversal terminal line. This identifies the Cassels cover by the direction of its first arm.

Under $t\mapsto-1/t$, the first vertex and first tangent change signs. The normalized reset equation is invariant after clearing the coordinate power. In the phase equation this change toggles the first arm's second imaginary sign. The analogous change of $s$ toggles the other arm's second imaginary sign. Under $\tau\mapsto-1/\tau$, both terminal tangents reverse. The reset stays invariant and the phase equation toggles both final imaginary signs. The replay verifies these identities over $\mathbb Q$ after clearing the unique coordinate powers and comparing the polynomials up to nonzero scalar. Thus it suffices to check the four representative tuples $(-1,1,\epsilon,1,\eta)$ with $\epsilon,\eta\in\{1,-1\}$. The transformations are bijections of the finite nonzero rational coordinates. The finiteness argument can use their images without imposing acute or clock inequalities on the transformed variables.

Each representative phase polynomial has two remaining factors of degree $(4,4,6)$ in $(t,s,\tau)$ after discarding the factors of the prescribed nonzero normalization numerators. Let $H$ be either factor. Each of the two resultants $\operatorname{Res}_s(F,H)$ and $\operatorname{Res}_t(F,H)$ has a unique main factor, of degree $48$ in the retained first-angle control. Every rational root of a one-variable transport factor is either zero or one of the two reflected-reversal transports for that mounting. The factors quadratic in the retained first-angle control have nonzero leading coefficients at rational transports. Their discriminants are negative constants times squares of quadratics without rational roots. Consequently every rational solution at the remaining transports projects to the main factor in each direction.

Both projected main factors are checked independently. All $64$ checks give a degree-preserving irreducible reduction at $59$ with a smooth rational point, giving absolute irreducibility by the Frobenius argument above. The test then counts simple finite roots of the reduced resultant with the first-angle derivative, away from leading-coefficient zeros. Each lifts to a distinct characteristic-zero simple branch value of the degree-$48$ transport projection, as in the preceding discriminant proof. The minimum geometric-genus lower bounds from Riemann–Hurwitz, in the order short-first negative, short-first positive, long-first negative and long-first positive, are $275,274,273,273$.

By Faltings's theorem the smooth projective normalization of each main factor has finitely many rational points. Each singular locus is finite. Therefore the two affine sets of projected rational pairs are both finite. Their common triples are finite too, including points where specialized reconstruction of one angle might fail. A triple has at most finitely many vertex markings, as each nonzero normalization root has at most two signs and the remaining vertices are determined by the right-join formulas. This proves finiteness for every original sign system. Enumeration of the resulting rational points remains open.

### Full monodromy of the transport projections

Each of the checked degree-$48$ projections has arithmetic and geometric monodromy $S_{48}$. In its same primitive reduction modulo $59$, the replay gives a transport value with a degree-$48$ squarefree fibre and an irreducible factor of prime degree greater than $24$. The factor degrees are the cycle lengths of a Frobenius element at the corresponding integer specialization. A suitable power leaves just the large prime cycle, since the remaining lengths sum to less than that prime. The arithmetic group is transitive. A nontrivial system of blocks would have at most $24$ blocks of size at most $24$. The prime cycle must fix each block as a set, and no such block can contain its orbit. Hence the arithmetic action is primitive.

Any of the certified simple branch values gives a transposition in the geometric group by local ramification. That group is normal in the arithmetic group, so it contains all arithmetic conjugates of the transposition. The graph on the sheets with those conjugate transpositions as edges has a connected component with more than one sheet. Its components are blocks, so primitivity makes the graph connected. The edge transpositions generate $S_{48}$.

The sheet stabilizer $S_{47}$ is maximal, so the geometric transport map has no nontrivial intermediate cover. Every nonconstant map to a line of degree $e<48$ is therefore birational onto its joint image with the transport projection. That image in $\mathbb P^1\times\mathbb P^1$ has arithmetic genus $47(e-1)$. The genus lower bounds give geometric gonality at least $7$ for all these curves, and at least $8$ for each selected component of genus at least $299$. For a map to a genus-one curve of degree $e$, the same argument applies because a line has no nonconstant map to a genus-one curve. The bound from the product surface is then $e+47(e-1)$, which gives the same lower bounds on $e$.

~~~sh
python3 experiments/ch39-omega-research/replay/waist-four-four-global-finiteness.py
~~~

### No rational four-versus-four match through transport height 2048 {#ou-waist-four-four-global-height}

For all four mountings at $z=11/24$, a strictly acute rational four-versus-four synchronization must have finite relative Cayley transport of height greater than $2048$. The direct and half-turn cases and the eight reflected-reversal transports already have exact exclusions. For a reduced finite transport $a/b$, the height is $\max(|a|,b)$ with $b>0$. The transformation $\tau\mapsto-1/\tau$ preserves this height. A first control from a strictly acute edge cannot be $0,1,-1$, and its reciprocal transform also avoids these values.

Use the four representative phase sign systems in each mounting and both remaining phase factors, as in the finiteness proof. For every projected main factor $R$ the search covers all $5{,}102{,}343$ reduced finite transports of height at most $2048$. Its projective sieve retains a transport only when the reduced $t$ fibre has a projective root at each of 30 primes. It includes the first-angle chart point at infinity when the leading coefficient vanishes after reduction. Bihomogenization in $\tau$ likewise includes transport residues at infinity. The surviving characteristic-zero fibres are checked individually for rational roots outside $\{0,1,-1\}$, which covers both the original and the reciprocal first controls.

In the order short-first negative, short-first positive, long-first negative and long-first positive, the remaining exact fibre counts across the eight factors per mounting are $2972,3887,4153,4050$. These counts include a transport once for each factor tested against it. None of these fibres contains a rational first-angle root outside $\{0,1,-1\}$.

~~~sh
python3 experiments/ch39-omega-research/replay/waist-four-four-global-height.py
~~~

## Two bounded exclusions for rational four-versus-four returns {#ou-waist-four-four-bounded-exclusions}

The [four-edge formulas](#ou-waist-four-four-direct-transport) yield two finite exclusions in all four pinned mountings. For unequal absolute first angles, there is no rational synchronization when both reduced first half-angle denominators are at most $24$. In the real phase-ratio branch, there is no rational synchronization when the reduced relative Cayley parameter $\tau=n/d$ has $\max(|n|,d)\le128$. The second bound leaves the rational first angles unrestricted.

Fix two signed first half-angle tangents $t,s\in(-1,1)\setminus\{0\}$. For each arm compute the reset numerator and denominator from the four-edge formula at the common transport $P_\tau$. After cancelling the common factor $1+\tau^2$ in the homogeneous expression, both are polynomials of degree at most four in $\tau$. Equality of the two resets gives a polynomial of degree at most eight by cross multiplication. The replay enumerates the reduced signed $t,s$ with denominators at most $24$ and $|t|\ne|s|$. In each mounting all $127448$ ordered pairs give nonzero polynomials without a rational root. This excludes the entire finite Cayley chart for those first-angle pairs. The earlier half-turn exclusion covers the missing chart point.

For the second result write the length phase of an arm as $B(\Lambda+\mathrm{i}q)$, with $\Lambda=|\ell|>0$, $q>0$, and $B=K/q^2$ a rational unit complex number. The reset is $R/q^2$. Equality of phases and a real ratio of the two factors $B$ force that ratio to be $1$ because both $\Lambda+\mathrm{i}q$ lie in the open first quadrant. Hence $q^2$, $R$ and $K$ agree on the two arms. A rational marked arm has rational $q$ by its penultimate-vertex formula.

At $p=19,23,31,43,67$, the half-angle controls reduce projectively. The homogeneous denominator $x^2+y^2$ is a unit for any primitive projective pair modulo these inert primes. For every relative transport residue the replay enumerates all first-angle residues for each arm. It retains square values of $q^2$, including zero, and all formal signs in $K$. Disjoint sets of triples $(q^2,R,K)$ exclude the transport residue. The comparison uses the equal numerators even at residues where $q^2$ vanishes.

| Mounting | Finite transport values of height at most $128$ | Values left by the five-prime sieve |
| --- | ---: | ---: |
| Short-first negative | $20087$ | $822$ |
| Short-first positive | $20087$ | $434$ |
| Long-first negative | $20087$ | $618$ |
| Long-first positive | $20087$ | $186$ |

At each surviving transport the replay eliminates the second first-angle parameter from the reset equation and either signed equality $\ell_1=\pm\ell_2$. It checks every admissible rational root of the resultant by a gcd in the remaining parameter. The two signs cover equality of absolute middle cosines, and the strict acute constraints keep the discarded denominator factors nonzero. All remaining fibres are excluded. The first bound and this second bound apply to different parameters of a prospective synchronized pair.

In the positive mountings, the reset congruence constrains the next digit modulo $23$. For the short-first mounting use $(\tau,t,s)=(3,6,9)$ as base. Increment the controls by $23h,23j,23k$. Equal reset then requires $12+8h+17j+18k=0\bmod23$. In the long-first mounting the base is $(3,6,14)$ and the condition is $22+8h+17j+5k=0\bmod23$. Both reset denominators are units at $23$. Expanding the rational reset in the three increments eliminates every second-order term modulo $529$. The replay checks the constant and the three coefficients by the base value and three unit increments. The two base classes themselves are excluded modulo $529$, at arbitrary control height and in either phase-ratio branch.

The height bound $2048$ also constrains the directed relative rotation itself. For a reduced transport $a/b$, the rotation cosine and sine have the same reduced denominator $(a^2+b^2)/\gcd(2,a^2+b^2)$. Indeed coprimality of $a,b$ rules out any odd prime common to $a^2+b^2$ and either numerator $b^2-a^2$ or $2ab$. The common factor at two is exactly two when both are odd. The excluded half-turn and direct transports leave $a,b$ nonzero. Therefore each reduced denominator of a rational four-versus-four match is at least $(2049^2+1)/2=2099201$. [Height exclusion](#ou-waist-four-four-global-height)

~~~sh
python3 experiments/ch39-omega-research/replay/waist-four-four-unequal-first-scan.py
python3 experiments/ch39-omega-research/replay/waist-four-four-real-ratio-sieve.py
python3 experiments/ch39-omega-research/replay/waist-four-four-reset-lift.py
~~~

### Projective transport exclusions and the rational boundary {#ou-waist-four-four-degree48-residues}

Take the degree-$48$ nonreal-phase component of the long-first negative mounting. Write $t,s$ for the two signed first half-angle controls and $\tau$ for common Cayley transport. Its finite rational markings satisfy $F(t,s,\tau)=H(t,s,\tau)=R(t,\tau)=0$, with multidegrees $(8,8,8)$, $(4,4,6)$ and $(48,0,52)$ respectively.

Replace each equation by its primitive integral polynomial and homogenize separately in each variable. For example, the term $c_{ij}t^i\tau^j$ of $R$ becomes $c_{ij}T_0^iT_1^{48-i}U_0^jU_1^{52-j}$. Each rational coordinate can be represented by a pair of integers primitive at $p$, so its reduction is a point of $\mathbb P^1(\mathbb F_p)$. A missing common zero in the reduced transport fibre therefore rules out a rational marking in that class at any height. The replay enumerates the $p$ affine representatives and the point at infinity in each coordinate. Singular residues are included.

For $p=31,59,131$, the projection equation $R=0$ alone excludes $18,28,39$ classes. Imposing $F=H=0$ jointly excludes $21,28,39$ out of $32,60,132$ projective transport classes. The additional transport classes modulo $31$ are $5,22,30$. In particular the numerator of any reduced finite transport is coprime to $31\cdot131$ and its denominator is coprime to $31$. The surviving fraction of the product of the three projective residue sets is $31/240$.

The same projective check can fix the residue of $t$ and allow every residue of $\tau$. Over the 38 primes in the replay, every one of the $159702$ reduced controls $t=a/b$ with $0<|a|<b\le512$ has an empty transport fibre in at least one reduction. This excludes all such first controls of the selected component for arbitrary rational transport and arbitrary second first-angle control.

For rational transport, the replay also finds $5,7,14$ residue classes at $31,59,131$ where the leading coefficient in $t$ is a unit and every irreducible factor of the reduced fibre has even degree. In any number field of odd degree some place over the tested prime has odd residue degree, since the sum of ramification indices times residue degrees is the field degree. A root at that place would reduce to a root of odd degree, so these classes exclude all odd-degree first-angle markings. At the class $52$ modulo $59$ and the classes $49,126$ modulo $131$, the affine reduction is irreducible of degree $48$. For every rational transport in one of those classes the characteristic-zero fibre polynomial is irreducible of degree $48$, so every first-angle root has that degree.

This gives actual strictly acute algebraic synchronizations with a vertex marking field of degree exactly $48$. Take $\tau=1/200000181970$, which lies in the certified real interval and reduces to $52$ modulo $59$. Its first control $t$ has degree $48$. The replay checks that the leading coefficients of $F,H$ in $s$ remain nonzero polynomials after specializing $\tau$. Their $t$-degrees are at most eight, so they are nonzero at this $t$. Every auxiliary resultant factor is nonzero on the certified box. The specialized resultant therefore has a simple zero at $t$, since the selected projected factor is squarefree there. The Sylvester matrix has nullity one over $\mathbb Q(t)$, so the second control $s$ belongs to this same field. The two positive normalization roots on the box are the earlier signed rational functions of these controls. All vertex coordinates are consequently in $\mathbb Q(t)$, and the first edge recovers $t$ as its signed sine divided by one plus its cosine.

For every denominator $200000181970+239599m$ with integer $m\ge0$, the full-degree specialized reductions have squarefree factor degrees $(2,11,35)$, $(48)$ and $(1,47)$ at $31,59,131$. The $48$-cycle yields transitivity and the $47$-cycle gives double transitivity. Raising the first Frobenius permutation to $385$ leaves a single transposition. Hence the normal closure of the vertex marking field has group $S_{48}$ at every specialization in this progression that retains both $s$-degrees. Only finitely many specializations can make one of the two leading coefficients identically zero.

In the fixed Hopf frame $(A,A\times u,-u)$ of the first arm, no two words of native $64$-gate endpoints on one common nonzero quaternion seed give its two first interior waypoints $Y,Z$. To see the restriction, each side of a gate has Hurwitz rotor $(1\pm i\pm j\pm k)/2$. Its adjoint is a cyclic coordinate permutation with signs of product one. The twelve such adjoints form a group. The two words act as $h_i q k_i^{-1}$, so the fixed-axis normalized Hopf outputs, after undoing the left adjoints, are signed columns of the rotation of $q$. Therefore for some relative adjoint the two waypoint vectors must be parallel or orthogonal.

The frame coordinates of $Y$ are proportional to $(1-t^2,2t,0)$. Put $T=-2tA+(1-t^2)(A\times u)$ and let $p_{\tau}$ be the prescribed terminal tangent. The second waypoint is proportional to $T\times(-(T\cdot p_{\tau})D+(T\cdot D)p_{\tau})$. Its three coordinate numerators have degrees at most four in $t$. For $\tau$ in the progression they reduce to nonzero polynomials modulo $31$ at $\tau=9$. The twelve relative-adjoint dot numerators also reduce to nonzero polynomials, of degrees at most six. Since $t$ has degree $48$, the three coordinates of $Z$ are nonzero and no relative adjoint makes the pair orthogonal. The zero coordinate of $Y$ excludes parallelism. This is a restriction on native endpoint readout in this frame.

The transport projection has geometric and arithmetic monodromy $S_{48}$. At $\tau=3$ the polynomial reduced modulo $131$ retains degree $48$ and is squarefree, with the linear factor $t-36$ and an irreducible factor of degree $47$. Frobenius on this specialized fibre is a $47$-cycle. Away from the discriminant and leading-coefficient zeros the splitting cover is finite étale, so the Galois action on the specialized roots is the restriction of a subgroup of the generic arithmetic group. The generic group is transitive by irreducibility. The stabilizer of the point fixed by the $47$-cycle is transitive on the other points, so the group is doubly transitive. A simple branch value from the genus certificate supplies a transposition in the geometric group. The geometric group is normal in the arithmetic group, so it contains all conjugates of that transposition, which by double transitivity include every transposition. Both groups are therefore $S_{48}$. A strictly intermediate cover of the transport line would give a subgroup strictly between the point stabilizer $S_{47}$ and $S_{48}$, which is impossible.

The degree-$52$ projection to the first-angle line has geometric and arithmetic monodromy $S_{52}$ by the same argument. At $t=48$ the reduction modulo $131$ is squarefree with the linear factor $\tau-9$ and an irreducible factor of degree $51$. In the same reduction, the multiplicity-one part of $\operatorname{Res}_{\tau}(R,\partial_{\tau}R)$ has degree $788$. Removing the common roots with the leading coefficient leaves $740$ simple branch values that lift to characteristic zero. This supplies a geometric transposition and strengthens Riemann–Hurwitz to $2g-2\ge -104+740$, so $g\ge319$.

The geometric gonality is at least eight. A nonconstant function $u$ on the normalization of degree $d<48$ lies outside $\overline{\mathbb Q}(\tau)$, since every function of $\tau$ has degree a multiple of $48$. The transport projection has no intermediate field, so $(u,\tau)$ gives a birational model in $\mathbb P^1\times\mathbb P^1$ of bidegrees $48,d$. Its arithmetic genus gives $319\le g\le47(d-1)$ and hence $d\ge8$.

There are only finitely many closed points of degree at most three on the normalization. For a fixed $d\le3$, a degree-$d$ point gives an effective rational divisor and its class in $\operatorname{Pic}^d$. Two distinct effective divisors of degree $d$ in the same class would produce a function of degree at most $d$. Infinitely many such points would thus give infinitely many rational classes in the Abel image of $\operatorname{Sym}^d$. Identify $\operatorname{Pic}^d$ with the Jacobian using any rational divisor class under consideration. Mordell–Lang then gives a translate $z+B$ of a positive-dimensional Abelian subvariety in the Abel image. For $a\in B(\overline{\mathbb Q})$, choose effective divisors representing $z+a$ and $z-a$. Their sums all have degree $2d$ and class $2z$. Infinitely many different first summands cannot be subdivisors of one fixed effective divisor. The sums therefore give two distinct linearly equivalent effective divisors of degree $2d\le6$, contradicting gonality at least eight.

Over $\mathbb Q$, setting $\tau=\infty$ gives a degree-$48$ polynomial in $t$ with no rational root, and setting $t=\infty$ gives a degree-$52$ polynomial in $\tau$ with precisely the rational roots $315/121$ and $97/218$, each of multiplicity two. Full degrees exclude the corner. At each of these two boundary points, expand the polynomial in $x=1/t$ and $y=\tau-\tau_0$. The constant and linear terms vanish. The quadratic term has nonzero discriminant, so both points are ordinary nodes. At $315/121$ it has two rational tangent directions. At $97/218$ its tangent directions are conjugate over a quadratic extension. The normalization thus has exactly two rational points above the projective boundary, both above $t=\infty$ at $315/121$. Each node also contributes one to the genus defect of the bidegree-$(48,52)$ model, giving geometric genus at most $2395$.

At each of these two finite transports, the affine polynomial in $t$ has degree $46$. Its primitive integral form preserves this degree modulo $53$ at $315/121$ and modulo $37$ at $97/218$, with no root in the respective field. A rational affine root would have unit denominator at the indicated prime because the leading coefficient is a unit. Thus the projective fibres at these transports have only the boundary point over $\mathbb Q$.

At the nonsplit node $\tau=97/218$, put $x=1/t$ and $y=\tau-97/218$. Multiply the reversed and translated projection by $218^{52}$ to clear denominators. Its quadratic part is $C(Ax^2+Bxy+Ey^2)$, where $C$ is the coefficient content. The replay verifies that $B^2-4AE$ has square class $113\cdot173\cdot461=9012089$. For any odd $p$ with $218C(B^2-4AE)$ a unit and $9012089$ a nonsquare modulo $p$, this quadratic part is anisotropic over $\mathbb F_p$. In the punctured tube $x,y\in p\mathbb Z_p$, divide the equation by $p^{2m}$ with $m=\min(v_p(x),v_p(y))$. Higher-degree terms vanish modulo $p$, while the quadratic term is nonzero on the resulting nonzero pair. Thus the tube has no plane-curve point apart from the node itself. The two points of its normalization over the node are defined by the nonsplit tangent cone, so the whole tube has no point of the normalization over $\mathbb Q_p$.

The replay verifies $p=31,43,53,61,67,71,73,79,83,89,97,101,149,251,263$. At every such prime, if $t=a/b$ and $\tau=c/d$ are in lowest terms with $p\mid b$ and $p\nmid d$, one must have $218c\not\equiv97d\pmod p$. For instance, at $31$ the projective residue $(t,\tau)=(\infty,4)$ cannot lift to a rational marking of this component.

The $\tau=\infty$ boundary polynomial keeps degree $48$ and has no affine root modulo $3,31,53,101,149,167,179,181,211,251,263,271,307$. The full degree excludes the projective corner at each prime. Hence a rational transport denominator on this component is coprime to all thirteen primes. At $149,251,263$ the remaining degree-$48$ factor of the $t=\infty$ boundary polynomial has no root, and the nonsplit residue is excluded by the local argument. Thus if one of these primes divides the first-control denominator, the transport must reduce to $315/121$, with residues $26,181,233$, respectively.

Both restrictions hold simultaneously on a set of primes of natural density at least $1/635040$. In the compositum of the two degree-$48$ boundary splitting fields and $\mathbb Q(\sqrt{9012089})$, take the Frobenius conjugacy class at $149$. The degree-preserving squarefree cycle types on the two boundaries, in the order $t=\infty$ residual factor and $\tau=\infty$, are $(3,45)$ and $(6,14,28)$, and the quadratic character is nontrivial. Chebotarev gives the asserted conditions on its class outside finitely many primes dividing the coefficients or node constants involved in the reductions. The compositum group embeds in $S_{48}\times S_{48}\times C_2$. The centralizer of this Frobenius element in that product has order $2\cdot3\cdot45\cdot6\cdot14\cdot28=635040$, so the density of its class in the compositum is at least the reciprocal.

At the split residue the condition lifts with the valuation of the first-control denominator. Set $x=1/t$, $y=\tau-315/121$ and $m=v_p(x)>0$. At $149,251,263$ the coefficient of $y^2$ in the translated quadratic part is a unit and the two rational tangent slopes $\rho_1,\rho_2$ stay distinct modulo $p$. If $v_p(y)<m$, division by $p^{2v_p(y)}$ leaves only the nonzero $y^2$ term modulo $p$. Hence $y=xz$ with $z$ integral. Dividing the equation by $x^2$ gives the tangent polynomial in $z$ plus terms divisible by $x$. Its simple roots yield $v_p(z-\rho_j)\ge m$ on one branch, so $\tau\equiv315/121+\rho_j/t\pmod {p^{2m}}$.

The slope pairs modulo the three primes are $(5,54),(151,168),(16,32)$. Hensel's lemma on the divided equation gives one analytic slope function for each residue. The same argument applies to the positive-density prime set after removing primes that make the two slopes coincide or lose the unit coefficient.

Let $b_S$ be the part of the reduced first-control denominator $b$ supported on that prime set. Since $v_p(\tau-315/121)\ge v_p(b)$ on a first-control pole, $b_S$ divides $121c-315d$ for $\tau=c/d$. This latter integer is nonzero by the fixed-transport test, giving $b_S\le436\max(|c|,d)$. For branch $j$ write $\rho_j=m_j/n_j$ and let $b_{S,j}$ retain the full powers of primes choosing that branch. The finer congruence gives
$$
b_{S,j}^2\mid a n_j(121c-315d)-121d m_j b .
$$
The integer on the right is nonzero for every finite rational point on the component. To check this, substitute $\tau=315/121+\rho_j x$ in $x^{48}R(1/x,\tau)$ on each rational tangent line. After stripping $x^3$ the primitive polynomial has degree $97$, with a full-degree rootless reduction at $31$ on the first line and at $37$ on the second. Thus the two divisibilities bound the corresponding prime-power parts of a first-control denominator even when its height is unrestricted.

The cubic term gives the next exact restriction. Let $Q(z)$ and $C_3(z)$ be the quadratic and cubic homogeneous parts evaluated at $(1,z)$. At slope $\rho_j$ the expansion of $Q(z)+xC_3(z)+O(x^2)$ gives $z\equiv \rho_j+\eta_j x\pmod {p^{2m}}$, with $\eta_j=-C_3(\rho_j)/Q'(\rho_j)$. Thus $\tau\equiv315/121+\rho_j/t+\eta_j/t^2\pmod {p^{3m}}$. The correction residues at $149,251,263$ are $(65,65,172)$ on the first branch and $(36,244,59)$ on the second. For $\eta_j=e_j/f_j$, the integer
$$
a^2 n_j f_j(121c-315d)-121d(a b m_j f_j+b^2 e_j n_j)
$$
is divisible by $b_{S,j}^3$ at primes where the coefficients are integral. Substituting this quadratic approximation in the projection and stripping $x^4$ gives two primitive degree-$148$ polynomials, both with full-degree rootless reduction at $31$. Hence this integer is also nonzero at every finite rational point of the component.

#### The discriminant resolvent and its pullback

Put $\Delta=\operatorname{disc}_t R$ and let $B_d$ be the smooth model of $dy^2=\Delta(\tau)$ for any $d\in\mathbb Q^\times$. At $59$ the multiplicity-one part of $\operatorname{Res}_t(R,R_t)$ away from the leading coefficient has degree $691$. Every root lifts to a distinct simple characteristic-zero branch value. The discriminant has odd order at each, so the double cover $B_d\to\mathbb P^1_\tau$ branches there. Its branch count is even, hence at least $692$, giving $g(B_d)\ge345$.

Over $\overline{\mathbb Q}(\tau)$ the two subfields of the $S_{48}$ Galois closure correspond to the point stabilizer $S_{47}$ for the marked curve and $A_{48}$ for $B_d$. The point stabilizer contains transpositions, so no map from the marked curve to $B_d$ over transport exists. Their compositum gives a connected degree-two cover of the marked curve. Above each of the $691$ simple values there is one marked point of ramification index two and $46$ unramified marked points. Pulling back the odd discriminant order gives even order at the former and odd order at all the latter. The double cover therefore branches at at least $691\cdot46=31786$ points. Using the established lower bound $319$ for the marked genus, its genus is at least $2\cdot319-1+31786/2=16530$.

At transport $\tau=2$, the residue $t=26$ is a simple root modulo $59$. It lifts to a $\mathbb Q_{59}$ point on the marked curve, where the discriminant has nonsquare unit residue $23$. This point has no lift to the untwisted discriminant cover. Thus any arithmetic descent through constant discriminant twists must account for the ramified pullback and the twist dependence of local lifting.

~~~sh
python3 experiments/ch39-omega-research/replay/waist-four-four-degree48-residues.py
~~~

### Nonsingular local points in a fixed rational transport fibre {#ou-waist-four-four-padical}

Take the long-first negative mounting and fix the relative Cayley coordinate at $\tau=1/1000$. Its certified real solution box has strict acute edges, positive clocks and matching signed Spin. The same sign branch of the equations has a point over each of $\mathbb Q_{23}$ and $\mathbb Q_{31}$. The rational elimination above excludes the fibre over $\mathbb Q$ under strict acuteness. Thus congruences at these two primes, even through arbitrary powers, allow points on the same algebraic sign branch as the certified real solution.

Use the rational starting and terminal frames of the four-edge construction. Write $F$ for the first edge's terminal tangent, $p$ for the prescribed image of the starting normal, and $m=F\cdot D$, $n=F\cdot p$. Use a signed root $q$ of $q^2=m^2+n^2$, so the penultimate point is $W=(mD+np)/q$ and its tangent toward $D$ lies along $T=(-nD+mp)/q$. The other intermediate point is $-F\times T$ on both arms. In the real box, the signed root is $q=\operatorname{sgn}(m)\sqrt{m^2+n^2}$. Arb checks the oriented edge sines relative to the axes $(u,F,T,D\times p)$ on a slight enlargement of the certified real box with the same centers. The signs that make them positive are $(+,-,-,-)$ on the first arm and $(+,-,-,+)$ on the second. Use the same signs in the local equations.

For edge cosines $c_j$ and the corresponding signed sines $s_j$, write $L=\prod_j(1+c_j+i s_j)$ and let $Q$ be the ordered quaternion product of $(1+c_j,X_j\times X_{j+1})$, with the last edge multiplying on the left. Both have squared norm $\prod_j 2(1+c_j)$. The simultaneous equations used for Hensel lifting are the reset difference and $\operatorname{Im}(L_1\overline{L_2})=0$. In the residue classes in the table, all edge cosines avoid $0,\pm1$ and the normalization roots are units. They lift as analytic functions of their first controls by the simple-root criterion.

For real acute four-edge arms with the same ordinary transport, equality of $Q/L$ is equivalent to simultaneous equality of signed Spin and total angle. In fact each normalized quaternion equals the other up to sign, and the normalized complex numbers are the half-length phases. Equality of the quotients forces those phases to differ by the same sign. Both total angles lie strictly between $0$ and $2\pi$, so their difference cannot be a nonzero multiple of $2\pi$. The phases and the signed quaternions therefore agree. The reverse implication follows by dividing the normalized quaternions by the normalized phases.

| Prime | First controls $(t,s)$ modulo $p$ | Signed roots $(q_1,q_2)$ modulo $p$ | Jacobian columns modulo $p$ | Determinant modulo $p$ | Controls modulo $p^2$ |
| --- | --- | --- | --- | --- | --- |
| $23$ | $(18,10)$ | $(9,11)$ | $(19,9)$ and $(1,21)$ | $22$ | $(340,470)$ |
| $31$ | $(20,21)$ | $(20,27)$ | $(15,30)$ and $(20,6)$ | $17$ | $(702,548)$ |

On either arm the edge rotations send each vertex to the next and fix the edge's normal. The first rotation leaves $u$ fixed. At the first join the line of $u$ is the second edge's tangent line. The second rotation maps it to the second edge's terminal tangent, which is the third edge's normal line by the right join. The third rotation fixes this line. The fourth rotation maps it from the fourth edge's initial tangent line to its terminal tangent line $\mathbb Q_p p$. Hence the ordinary transport takes $A$ to $D$ and carries the incoming normal to $p$ or $-p$. The replay checks both vector images in the residue field and selects the directed choice $p$. The two choices stay distinct in the residue class since the terminal tangent is a unit vector and the residue characteristic is odd. The lifted rotations therefore agree and $Q_1,Q_2$ are proportional over $\mathbb Q_p$. At a solution of the two Hensel equations $L_1,L_2$ are proportional over $\mathbb Q_p$ as well. Equality of the squared norms on each arm gives $Q_1/L_1=\pm Q_2/L_2$ in the quaternion algebra over $\mathbb Q_p(i)$. Equality of these unit-norm quotients modulo the prime, checked by the replay, selects the plus sign. The common quotient expresses the signed Spin and half-length phase comparison without choosing a square root of their shared squared norm.

At the inert primes $43,59,127$, the same chart has a local obstruction. A primitive projective pair for either first half-angle has square-sum a unit. The rational first frame is therefore integral at the test prime. If $q$ is a unit, reduce $m/q,n/q$ using both residue roots of $q^2$. If $q$ has positive valuation, anisotropy of the sum of two squares implies $v(q)=\min(v(m),v(n))$. The pair $(m/q,n/q)$ is then integral and reduces to some point of the residue unit circle. The replay includes every point of this circle in that case.

For an edge reducing to $c_j=-1$, divide its quaternion and complex numerators by $s_j$. They reduce to $(0,\epsilon_j a_j)$ and $i$ respectively, where $a_j$ is the prescribed axis and $s_j=\epsilon_j(X_j\times X_{j+1})\cdot a_j$. The scalar coefficient is $s_j/(1-c_j)$, integral and zero modulo the prime. The original representatives have unit norms in the remaining cases. These choices leave the quotient $Q/L$ unchanged and make it reducible even on the indicated boundary. The two sets of pairs $(\rho,Q/L)$ have sizes $(48,48)$, $(48,42)$ and $(118,112)$ at $43,59,127$ respectively. The two sets at each prime are disjoint.

Allowing the transport to vary on this sign branch gives additional exclusions, valid at arbitrary rational heights. The replay reduces primitive projective pairs for $\tau$ in the same inert-prime chart and checks all $p+1$ transport residues. At $p=19,23,31,43,59,67,127$ the numbers excluded are $2,7,21,14,28,18,49$, respectively.

~~~sh
python3 experiments/ch39-omega-research/replay/waist-four-four-padical.py
python3 experiments/ch39-omega-research/replay/waist-four-four-signed-inert.py
~~~

### The complete local transport image at 59 {#ou-waist-four-four-degree48-local}

Use the primitive equations $R=F=H=0$ of the long-first negative degree-$48$ component. If the rational transport is in the class $32$, $35$, or $58$ modulo $59$, the only projective common residue triple $(t,s,\tau)$ is respectively $(0,24,32)$, $(10,24,35)$, or $(13,45,58)$. These are affine in every coordinate. The replay checks that all five factors removed by saturation are units throughout each disc. The integer model of the cofactor $\operatorname{Res}_s(F,H)/R$ also has nonzero residue at each triple. The exact resultant identity then gives $R=0$ on every $59$-adic lift of $F=H=0$ there.

The exact image of each ramified disc is $\tau_*+59^2a\{w^2:w\in\mathbb Z_{59}\}$, with $a=57,14,28$, respectively. The critical values modulo $59^3$ are $106999,68652,91272$. Each disc therefore contributes one transport class modulo $59^2$ and $30$ modulo $59^3$.

To see this, use the free variable $x=t,t,s$, respectively. The $2\times2$ minors of the Jacobian of $F,H$ in the two dependent coordinates are $56,14,22$ modulo $59$. The $59$-adic implicit function theorem gives unique integral analytic dependent coordinates on the residue disc in $x$. The first derivative of $\tau$ is zero modulo $59$. For the first free digit $d=(x-x_0)/59\bmod59$, substitution through $59^3$ gives the transport's third digit as the quadratics $57d^2+30d+6$, $14d^2+57d+57$, and $28d^2+17d+27$, respectively, after its first two digits are fixed. Their leading coefficients are the unit values of $\tau''/2$ modulo $59$.

Let $o$ be the other control. The derivative of $\tau$ is $J$ divided by the implicit Jacobian minor, where $J=H_oF_x-F_oH_x$. The full Jacobian determinants of $(F,H,J)$ at the three residue triples are $23,1,36$ modulo $59$. Hensel lifting the exact three equations gives the unique critical point $x_*$ on each disc. Their transport coordinates modulo $59^8$ are $110198839642932$, $119239044631942$ and $58463881233808$, which reduce to the stated values modulo $59^3$. The integral analytic expansion at these critical points factors as
$$
\tau(x)-\tau_* = a(x-x_*)^2 u(x),\qquad u(x)\equiv 1\pmod {59}.
$$
The unit $u$ has an integral analytic square root congruent to one. In the coordinate $z=(x-x_*)/59$ the map $z\mapsto z\sqrt{u(x_*+59z)}$ is the identity modulo $59$ and has unit derivative. Hensel's lemma makes it a bijection of $\mathbb Z_{59}$, proving the displayed image at every precision. At transport residues $32,35$ the first projection has only one odd-degree factor, the displayed double linear root, and the second control is also forced to the same residue by the linear gcd. Thus the square-class condition also holds for a marking over any odd-degree number field with rational transport. Some prime above $59$ has odd local degree, and an element of $\mathbb Q_{59}$ becoming a square over that field is already a square in $\mathbb Q_{59}$. At residue $58$ there is also a degree-nine factor. Over its residue field the common second-control polynomial has two simple roots, each with nonzero two-control Jacobian and resultant cofactor. For every transport in this residue class those two branches lift over the unramified local extension of degree nine. The square-class condition at $58$ therefore governs the rational residue pair.

The other projective transport discs consist of $28$ empty discs and $29$ full ones. In each full disc the replay finds an affine pair of first controls with unit two-control Jacobian, resultant cofactor and normalization squares. It uses the reciprocal chart at infinite transport. Fixing the transport and Hensel lifting the two controls gives the whole disc. The complete image over $\mathbb Q_{59}$ for this projective polynomial system has measure $29/60+3/(2\cdot60^2)=387/800$ when the $60$ residue discs have equal mass and each uses normalized additive Haar measure. The square subset of $\mathbb Z_{59}$ has Haar measure $59/120$, by summing over even valuations and unit squares.

At $31$ all $11$ surviving projective residue discs contain a unit two-control Jacobian and cofactor witness. At $131$ this holds in $91$ of the $93$ surviving discs. For the other two, use $(t,s,\tau)=(22,32,15),(69,49,96)$. The two-control minors are $110,64$ modulo $131$. The cofactor vanishes modulo $131$ there, but Hensel lifting with the fixed integer transports $15,96$ gives nonzero cofactors modulo $131^8$. On each of these two analytic solution discs the exact resultant identity factors as $R$ times the cofactor. The cofactor is a nonzero analytic function, so $R$ vanishes identically on the disc. Thus all $93$ surviving transport discs at $131$ are full.

Among rational transports ordered by reduced height, the limiting fraction meeting the three projective local tests at $31,59,131$ is $(11/32)(387/800)(93/132)=11997/102400$. Primitive pairs in a height box are equidistributed among the projective classes at any fixed prime-power precision by Möbius inversion and the Chinese remainder theorem. The square-class discs at $59$ can be approximated from above and below by such classes because their boundaries consist of the three critical values.

~~~sh
python3 experiments/ch39-omega-research/replay/waist-four-four-degree48-local.py
~~~
