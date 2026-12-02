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
