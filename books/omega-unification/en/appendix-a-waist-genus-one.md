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
python3 books/omega-unification/replay/waist-pinned-genus-one.py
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

The frozen critical-line theorem identifies the first marked zero as $1/2+i\gamma_1$, hence its unit mark at clock reading $s$ is $e^{i\gamma_1s}$. For a clock difference $\delta$, the phase chord is $2|\sin(\gamma_1\delta/2)|$. The terminal fixed-start phase agrees exactly. At the common intermediate time the chord exceeds $0.0752$ on the whole interval. With unit reset gain the pinned terminal reset phase chord exceeds $1.5199$. Both numerical bounds use interval evaluation of the same first ordinate. [Frozen classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)

## Joint phase separation across the zero catalogue {#ou-waist-pinned-joint-phases}

At the pinned match and unit reset gain, let $x_1=2261/2249$ and $x_2=3757/3325$. The two retained phase differences under a common positive ordinate $\gamma$ are $(\gamma\log x_1,\gamma\log x_2)$ modulo $2\pi$. Their empirical law over $0<\gamma\le T$, counting multiplicities, converges to uniform measure on the two-dimensional torus.

For any nonzero mode $(k,l)\in\mathbb Z^2$, the rational number $x_1^k x_2^l$ and its inverse both avoid prime powers. Indeed $x_1=7\cdot17\cdot19/(13\cdot173)$ and $x_2=13\cdot17^2/(5^2\cdot7\cdot19)$. When both exponents are nonzero, the valuations at $173$ and $5$ are both nonzero. When one exponent vanishes, the other ratio itself has several prime factors. This also excludes the frequency zero. For the fixed angular frequency $k\log x_1+l\log x_2$, the fixed-frequency Landau estimate bounds the zero sum by $O_{k,l}(\log T)$. Dividing by the number of zeros gives $O_{k,l}(1/T)$ for each nonzero Fourier mode. Weyl's criterion gives the claimed joint law, and the two phase chords are simultaneously at least one on a limiting fraction $4/9$ of the retained zeros. [Fixed-frequency zero sum](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-2)

The earliest positive zero for which both chords exceed one is $\gamma_{78}$. The replay checks $\gamma_{77}\log x_1<\pi/3$, which excludes every earlier ordinate by the first chord alone. At $\gamma_{78}$ the two chords exceed $1.0004$ and $1.0317$.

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
python3 books/omega-unification/replay/waist-pinned-clock-fibre.py
~~~
