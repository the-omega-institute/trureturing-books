# Matched waist paths and rational transport closure

## Norm square classes and exact closure {#ou-waist-rational-equal-length-closure}

For rational unit normals on the actual round waist, let a path have acute angular legs $\theta_1,\ldots,\theta_n$, a right turn at every internal vertex, and total angle $L<\pi$. In the common quaternion frame its return numerator uses the edge factors $r(a,b)=1+\bar b a$, multiplied with later factors on the left. The square class of its open numerator norm is $[(1+\cos L)/2]$ in $\mathbb Q_{>0}/\mathbb Q^{\times2}$. Thus rational paths of equal intrinsic length and common endpoints have the same norm square class after any common rational closing path. [Waist geometry and equal-length turns](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport)

At a rational waist vertex $b$ with neighbors $a,c$, the two projected leg vectors $v=a-(a\cdot b)b$ and $w=c-(c\cdot b)b$ are rational and orthogonal. Their cross product is a rational multiple of $b$, so $\sin\theta_j\sin\theta_{j+1}=\lVert v\times w\rVert$ is rational. The ratio $\sin\theta_{j+1}/\sin\theta_j$ is rational as well. Therefore all half-angle tangents $u_j=\sin\theta_j/(1+\cos\theta_j)$ are rational multiples of one square root of a positive rational. In the product $\cos(L/2)=\prod_j\cos(\theta_j/2)\,\operatorname{Re}\prod_j(1+\mathrm{i}u_j)$, the scalar factor on the right is rational because the real expansion has only even-degree monomials. It is nonzero because $L<\pi$. Each edge has squared norm $4\cos^2(\theta_j/2)$, proving the class identity. A common rational return multiplies both norms by the same factor.

For independently mounted returns $P_1,P_2$, rescale them rationally to the same norm. A common left closure $h$ equalizes their rotation traces exactly when $\operatorname{Re}(h(P_1-P_2))=0$ or $\operatorname{Re}(h(P_1+P_2))=0$. Each branch is a rational linear subspace. Its closest rotation ray to the identity is the orthogonal projection of $1$ onto that subspace when the projection is nonzero. If the projection vanishes, every ray there has angle $\pi$. In either case a rational ray attains the real minimum. The conjugacy test uses independent mountings and the angle of the added common closure. Registered transport in one common oriented frame still compares the two original return actions. [Registered forward transport](appendix-a-actual-normal-frame-dynamics.md#ou-body-holonomy-ternary-readout)

The minimizing ray can be realized on the same waist. At a pure unit base $A$, every closed numerator commutes with $A$ because $r(a,b)a=b\,r(a,b)=a+b$. Thus the normals of both trace-equality subspaces lie in $\operatorname{span}(1,A)$ and so do the projections of $1$. When a projection vanishes, $[A]$ gives the half turn. Choose a rational oriented orthonormal frame taking $i$ to $A$ by composing a rational Householder reflection with a coordinate reflection fixing $i$. In its coordinates set $C(s)=(1-s^2)/(1+s^2)$ and $S(s)=2s/(1+s^2)$. The triangle $i\to C(x)i+S(x)j\to C(y)i+S(y)k\to i$ has numerator $8(1+xy\,i)/[(1+x^2)(1+y^2)]$ by multiplication of its three edge factors. For a rational slope $0<|u|<1$, choose rational $|u|<x<1$ and $y=u/x$. All three overlaps are positive and the triangle realizes $[1+uA]$. Every finite nonzero slope can be split into two such small slopes by choosing a rational first slope close to the tangent of half its spin angle. The second slope from quaternion division is rational and has magnitude below one by continuity. The pure ray is realized by the three slopes $1/2,1/2,3/4$, whose product has zero scalar part. The minimizing ray therefore needs at most three acute rational waist triangles.

**Equal added arclength with exact registered transport.** Allow each closed path its own correction and give the two corrections equal physical lengths. For the common-frame relative ray choose a rational representative $V$ of $[P_2P_1^{-1}]$ with $\operatorname{Re}V\ge0$. The shared square class makes $n=\sqrt{N(V)}$ rational. The identity $(n+V)^2=2(n+\operatorname{Re}V)V$ gives a rational half rotation $h=[n+V]$. Append a rational waist realization of $h$ to the first route and its reverse to the second. Their transports now satisfy $[hP_1]=[h^{-1}P_2]$. Reversal gives equal added physical length and the same sum of reset readings. If the original relative transport has principal angle $\Delta$, the correction angles are both $\Delta/2$. Any pair of exact registered corrections has maximum angle at least $\Delta/2$ by the rotation-angle triangle inequality. This is equality of the oriented tangent actions.

At a total angle $L$ that is an odd multiple of $\pi$, the sine coefficient determines the class. Write $\tan(\theta_j/2)=r_j\sqrt d$ with $r_j$ rational and $d$ the first leg's squared sine. The imaginary coefficient in the half-angle product gives $1=dN f^2$ for nonzero rational $f$, where $N$ is the product of squared edge norms. Thus $[N]=[d]$. Two such equal-length paths have equal norm classes exactly when their first squared sines have the same class. A shared rational closure multiplies both norm products by the same positive factor. The normalized relative spin is rational precisely when the two classes agree, because its numerator is a nonzero rational quaternion and its denominator is $\sqrt{N_1N_2}$ after closure. [An acute $L=\pi$ example with distinct classes](appendix-a-induced-geodesic-orthogonal-clocks.md#ou-rational-waist-sharp-equalization)

The common radical can fail at a rational physical right join outside the waist. In the normal coordinates take the meridional leg from $(5,12,0,0)/13$ to $(0,1,0,0)$, then the waist leg to $(0,2,1,2)/3$. The incoming meridian and outgoing waist tangent are orthogonal in the normal and physical metrics at the joint. Their squared sine-length ratio is $(5/9)/(25/169)=169/45$, which has odd valuation at $5$. The two half-angle tangents therefore have distinct squared norm classes. The three spatial-part lengths are $12/13,1,1$, giving rational body rays. [Physical and normal right joins](appendix-a-arc-body-transport.md) · [Rational body-ray criterion](appendix-a-rational-arc-clock-classification.md)

## Exact native and paired-zero readouts

Write the pure normals as triples and take

$$
A=(41,-24,12)/49,\quad B=(1,0,0),\quad C=(31,12,24)/41,\quad
D=(31,36,12)/49,\quad X=(961,-612,1236)/1681.
$$

The triple $A\to B\to C\to D$ has angles $(\alpha,\beta,\alpha)$ with $\cos\alpha=41/49$, $\cos\beta=31/41$, and $\tan\alpha=\sin\beta=\sqrt{720}/41$. The projected leg vectors are perpendicular at $B$ and at $C$. The pair $A\to X\to D$ has angles $(\alpha,\alpha+\beta)$, since $\cos(\alpha+\beta)=551/2009$. Its join is right since $A\cdot D=551/2401=(A\cdot X)(X\cdot D)$. Both paths have intrinsic length $r_0(2\alpha+\beta)$, with $r_0=(\sqrt2-1)/2$. Their common endpoint normal clock is $-\log(551/2401)$. The ratio of the two-leg and three-leg products of consecutive overlaps is $551/1271$, so their leg-reset clocks differ.

The reset difference is forced for any pair of this type on the waist with acute legs and positive endpoint overlap. In a three-leg right-turn path, the two outer vertices have the form $\cos\alpha\,B+\sin\alpha\,U$ and $\cos\gamma\,C\pm\sin\gamma\,U$, where $U$ is a unit normal to the plane through the middle vertices $B,C$ and the origin. Their endpoint overlap differs from the product of adjacent overlaps by $\pm\sin\alpha\sin\gamma$. The two-leg right-turn product is exactly the endpoint overlap. Thus matching both clocks with distinct nondegenerate one- and two-turn paths requires leaving the round waist setting.

Close both paths by $D\to A$. In the original $i,j,k$ mounting the three-leg return has numerator ray $[1]$, and the two-leg return has numerator ray $[1960-369i+216j-108k]$. Dividing the two-leg representative by $2009$ gives a unit quaternion. Its axis is $-A$ in the pure frame and its angle is $2\arctan(9/40)$. The shortest common conjugacy closure has angle $\arctan(9/40)$, attained by the ray $[441+41i-24j+12k]$. This closure is the inverse half rotation, and the rotation-angle triangle inequality forces any equalizing common closure to have at least half the original angle. The minimizing integer representative has squared norm $82\cdot49^2$. The rational waist triangle with $x=y=1/3$ realizes its ray $[1+A/9]$.

For the literal 64-letter alphabet in the original mounting, every word has Hurwitz units as its two factors. Put $P=1960-369i+216j-108k$ and express a right factor as $u/2$. The absolute rotation trace gap for a common composed right factor is $|\operatorname{Re}(uP)^2/2009^2-\operatorname{Re}(u)^2|$. The eight signed coordinate choices for $u$ are twice the basis units. The other sixteen have each coordinate in $\{-1,1\}$. Substitution gives an unrestricted minimum over the 24 right factors of $16056/4036081$, at $u=\pm(1,1,1,-1)$. Requiring the bilateral word to fix the starting normal ray $[A]$ forces $A u\bar A$ to be another doubled Hurwitz unit, since the output is $\pm A$. Enumeration leaves only $u=\pm2$. For these based words the exact trace gap is $324/1681$. [The 24 possible right factors](appendix-a-hopf-fiber-clocks.md#ou-fiber-phase-hopf-direction-errors)

The right factors of a native word fixing a rational waist base $[A]$ have a complete description. With all three coordinates nonzero they are $\{\pm1\}$. With precisely one zero coordinate they also include the two signed pure basis units in that coordinate. At a coordinate base all 24 right factors occur. To prove this, take the imaginary vectors $v,w$ of a Hurwitz element and of its conjugate by $A$. The conjugation is the half turn $w=2(A\cdot v)A-v$. For $v+w\ne0$, a noncentral admissible pair makes $A$ parallel to $v+w$. Both $v,w$ are signed basis vectors, or both have all entries $\pm1/2$, according to their common scalar part. Thus all nonzero entries of $v+w$ have the same absolute value. Rational unit length requires exactly one nonzero entry, since $\sqrt2$ and $\sqrt3$ are irrational. For $v+w=0$, a basis vector qualifies precisely at a zero coordinate. A diagonal cannot qualify. A rational unit vector orthogonal to any signed diagonal would yield primitive integers $x,y,z,d$ with $x+y+z=0$ and $x^2+y^2+z^2=d^2$ after changing signs. Parity makes $d$ even, and reducing the square identity modulo four forces $x,y,z$ all even as well. At a coordinate base the half turn is an even sign change and preserves all Hurwitz units. These candidate pairs give word endpoints because the native letters generate both factors. [Generation of the bilateral Hurwitz group](appendix-a-actual-body-transport.md)

Prepare a common unit tangent in the plane perpendicular to $-A$ and use its positive quarter turn as analyzer. The signed coordinates are $q=720/1681$ on the two-leg path and $q=0$ on the three-leg path. The offset projection with click probability $(4+q)^2/25$ sends this difference to an exact mean gap $2040192\,D_Q/14128805$ in the paired-zero two-delay score, where $D_Q=R_Q(2)-R_Q(-2)>0$ for $Q\ge4096$ by the paired-zero estimate using [the critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis). The endpoint clock supplies the same phase on both routes at each retained zero. The route-sensitive input to the score is the signed tangent comparison. [Paired-zero two-delay calibration](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-right-frame-rh-clock)

## Dimension of four-versus-four synchronization with varying transport {#ou-waist-four-four-dimension}

Fix one pinned mounting at $z=11/24$. Let $t,s$ be the signed first half-angle tangents and $\tau$ the finite relative Cayley parameter. The four-edge formulas give a reset polynomial $f$ and, for each sign choice, a necessary length-phase polynomial $g$. Remove the factors drawn from $1+t^2,1+s^2,1+\tau^2$ and the two squared normalization numerators. These factors are nonzero on the strictly acute real paths. Every synchronous pair with positive clock and common signed transport thus still satisfies the remaining equations. [Four-edge formulas and certified boxes](appendix-a-waist-genus-one.md#ou-waist-four-four-direct-transport)

The replay checks primitivity of $f$ in $\mathbb Q[\tau][t,s]$ in all four mountings. In all $128$ sign systems, specializing $\tau=0$ preserves the total degrees of $f,g$ in $(t,s)$ and gives a coprime pair. A common factor depending only on $\tau$ would violate primitivity. A common factor of positive $(t,s)$ degree would retain its degree at $\tau=0$, since the degree of a product adds and the product keeps its degree. That would contradict the specialized gcd. Thus $f,g$ are coprime in all three variables. A Galois-invariant product of any common absolute factors gives the same conclusion over the algebraic closure. Each nonempty common zero set has dimension at most one.

The certified real analytic branch near direct transport in each mounting projects onto a nontrivial $\tau$ interval. The two third-edge cosines differ, placing these solutions on the nonreal phase-ratio branch. Hence the Zariski closure of the strictly acute real nonreal-ratio synchronizations with positive clock and common signed Spin has dimension exactly one. The two positive normalization roots satisfy quadratic equations, so reconstruction preserves the dimension bound.

The finite rational transports with curve fibres can also be located. A common factor of positive $s$ degree in a fixed $\tau$ fibre forces its Sylvester determinant in $s$ to vanish identically in $t$. Evaluate at two rational $t$ values retaining the elimination degrees, and take the gcd of the two univariate resultants in $\tau$. Exchange $t$ and $s$ to cover factors depending only on $t$. The rational candidates in the four mountings, in order, are $(-5499/1141,1141/5499)$, $(-7/23,23/7)$, $(-218/97,97/218)$ and $(-138/247,247/138)$. Specializing at these transports gives common factors of bidegree $(2,2)$ after removing factors supported on the forbidden denominators. These terminal lines come from reflected reversal, where the Cassels obstructions exclude a rational first arm. At every other rational transport the admissible first-angle fibre is finite. Rational points over varying transport remain open.

~~~sh
python3 experiments/ch39-omega-research/replay/waist-four-four-dimension.py
python3 experiments/ch39-omega-research/replay/waist-four-four-rational-fibres.py
~~~

## Rational matched routes at arbitrarily small lengths {#ou-waist-rational-matched-small}

For rational $0<v\le1/16$ define

$$
t=\frac{2v}{1+v^2},\quad z=\frac{1-v^2}{1+v^2},\quad
x=\frac{1-t^2}{1+t^2},\quad s=\frac{2t}{1+t^2},
\qquad
c=1-\frac{2(1-x)}{1+x^2},\quad w=1+\frac{2x(1-x)}{1+x^2},\quad
d=\frac{2sz}{(1+x^2)(1+t^2)} .
$$

Direct expansion gives $c^2+w^2=2$ and $1-c^2=d^2(1+t^2)$. Set $B=i$ and $C=ci+dj+dtk$. Let $\beta=\arccos c$, $\alpha=\arctan(\sin\beta)$ and $a=1/w=\cos\alpha$. Then $A=a(B+B\times C)$ and $D=a(C-B\times C)$ are rational unit vertices. The three-leg route has angles $\alpha,\beta,\alpha$, with opposite right turns. The bounds $c\ge1-4t^2\ge15/16$ and $0<\alpha<\beta<\pi/6$ make all the stated angles and endpoint overlaps acute.

Put $b=a(c-1+c^2)=\cos(\alpha+\beta)$, $H=ab=A\cdot D$ and $J=a^2(1-c^2)(1+c)=\sin\alpha\sin(\alpha+\beta)$. A rational vertex for the one-turn route is

$$
X=\frac{(a-Hb)A+(b-Ha)D+J(A\times D)}{1-H^2}.
$$

Its dots with $A,D$ are $a,b$, and $J^2=(1-a^2)(1-b^2)$ gives unit norm by expanding the numerator's squared norm. Since $H=ab$, the join is right. The two routes have the same physical length $\ell=r_0(2\alpha+\beta)$ and the same endpoint clock.

Close both routes by $D\to A$. The half turn about $B+C$ sends $A,B,C,D$ to $D,C,B,A$. It preserves the round orientation and sends the three-leg closed polygon to its reverse. All four vertices and their shortest arcs lie in the open hemisphere about $B+C$. The signed area in this hemisphere therefore equals its negative and is zero, giving the identity return. For the one-turn closed triangle the right-vertex calculation gives principal angle $2\arctan u$ with $u=J/[(1+a)(1+b)]$. A registered analyzer oriented by the triangle's axis reads $q=2u/(1+u^2)$ against zero for the three-leg return. In the limit $v\downarrow0$, $\alpha/\beta\to1$, $u/\beta^2\to1/2$ and $\ell/\beta\to3r_0$. Hence the paired-zero mean gap satisfies

$$
\frac{(8q+q^2)D_Q}{25}\ \sim\ \frac{8D_Q}{225r_0^2}\,\ell^2 .
$$

Every starting normal in this family has all three coordinates nonzero. Thus the literal native words fixing the base are central, and their remaining rotation trace gap is $4u^2/(1+u^2)\sim\ell^4/(81r_0^4)$. The signed tangent coordinate retains the quadratic-in-length signal.

## Rational attainability with two right turns {#ou-rational-waist-two-turn-attainability}

Let $a,b,c\in\mathbb Q\cap(0,1)$ be the three ordered adjacent cosines, and write $\delta=1-b^2$. A rational waist path $A\to B\to C\to D$ with two right turns exists exactly when $\delta$ is a sum of two rational squares and $(1-a^2)/\delta$, $(1-c^2)/\delta$ are rational squares. For necessity, use a rational orthogonal reflection taking $B$ to a coordinate axis and read the other two coordinates of $C$. In any such path the cleared right-turn equations are $A\cdot C=ab$ and $B\cdot D=bc$. Consequently $A-aB$ and $D-cC$ are each perpendicular to both $B$ and $C$. With $U=B\times C$, write $A=aB+rU$ and $D=cC+sU$. The multipliers are rational and their squares are the two claimed ratios. For sufficiency take $B=(1,0,0)$ and $C=(b,y,z)$ from $y^2+z^2=\delta$, and use these formulas for $A,D$ with either sign for each multiplier. The only possible endpoint overlaps are $H=abc\pm\sqrt{(1-a^2)(1-c^2)}$. Both occur. The sign of $\det[A,B,C]=r\delta$ distinguishes the two oriented classes for each $H$, since the ordered vertex Gram matrix is determined by $a,b,c,H$ and the first three vertices are linearly independent.

Write $L=\arccos a+\arccos b+\arccos c$ and $K=\cos L$, which is rational since the three sines share a radical. A real acute one-turn path with the same endpoints and total length requires $L<\pi$. For this range it exists exactly when $\max(0,K)<H\le(1+K)/2$. Indeed, its two angles $p,q$ must satisfy $p+q=L$ and $\cos(p-q)=2H-K$. Then $|p-q|<\min(L,\pi-L)$ is exactly the strict lower condition. On this range the one-turn joint is rational exactly when both $(1+K)(1+2H-K)$ and $(1-K)(1-2H+K)$ are rational squares. These are respectively $(\cos p+\cos q)^2$ and $(\cos p-\cos q)^2$. Once both cosines are rational, the perpendicular component of a joint is rational too. Its Gram determinant is $(\sin p\sin q)^2=(H-K)^2$, so in the basis $A,D,A\times D$ its transverse coefficient can be chosen as either sign of $(H-K)/(1-H^2)$.

The fixed-first-leg matching curve has genus one outside the exceptional branch developed below. [Genus-one matching curve and a second rational family](appendix-a-waist-genus-one.md#ou-waist-pinned-genus-one)

## An asymmetric family with a fixed signed return difference {#ou-asymmetric-waist-matching}

Fix rational unit waist directions $B,C$ with $b=B\cdot C=\cos\beta\in(0,1)$, $U=B\times C$ and $\delta=1-b^2$. Assume $a=(1+\delta)^{-1/2}$ is rational, and put $\alpha=\arctan\sqrt\delta$. Choose a rational $t>0$ and set

$$
c=\frac{1-t^2\delta}{1+t^2\delta},\qquad e=\frac{2t}{1+t^2\delta},\qquad
A=a(B+U),\quad X=bC+U,\quad D=cC-eU.
$$

Then $c=\cos\gamma$ and $e\sqrt\delta=\sin\gamma$ for $\gamma=2\arctan(t\sqrt\delta)$. Take $t$ sufficiently small that $\beta+\gamma<\pi/2$. Both $A$ and $X$ are fixed while $D$ varies. The vectors $A,X,D$ are rational unit directions. The equations $A\cdot C=ab$ and $B\cdot D=bc$ give two right turns on $A\to B\to C\to D$, with angles $(\alpha,\beta,\gamma)$. Also $A\cdot X=a$, $X\cdot D=bc-e\delta=\cos(\beta+\gamma)$, and $A\cdot D=a(X\cdot D)$, so $A\to X\to D$ has one right turn and angles $(\alpha,\beta+\gamma)$. This matches the total physical length and endpoint clock throughout the family.

Conversely, in a match of this form with $C$ between $X,D$ on the short arc and one-turn leg angles $(\alpha,\beta+\gamma)$, the two right turns force $A=aB\pm(\sin\alpha/\sin\beta)U$. The shared great-circle suffix forces $X=bC\pm U$. Subtracting $a(X\cdot D)$ from $A\cdot D$ and using the nonzero $U$ component of $D$ gives $\sin\alpha/\sin\beta=a$, with matching signs. Thus $\tan\alpha=\sin\beta$ is necessary in this construction.

The point $C$ lies on the acute arc from $X$ to $D$, since all three are on the same great circle and the two pieces have angles $\beta,\gamma$ on opposite sides of $C$. The two paths share the final segment $C\to D$ exactly. Their based signed relative return comes from $A\to B\to C\to X\to A$. The points $B,X$ have the same dot products with $A,C$ and are distinct, so reflection in the plane of $A,C$ interchanges them. The two oriented triangles along this loop have equal signed area. Put $\tau=a\delta/[(1+a)(1+b)]$. The right-triangle signed half-angle tangent is $\tau$ because $\det[A,B,C]=a\delta$. With the same quaternion order as in the replay, the normalized double-versus-single relative lift is

$$
\frac{(1-\tau^2)+2\tau A}{1+\tau^2}.
$$

Thus the relative tangent rotation and the magnitude $4\tau(1-\tau^2)/(1+\tau^2)^2$ of the signed quarter-turn reading are independent of $\gamma$. The one-turn minus two-turn reset-clock difference is $-\log(1-\tan\beta\tan\gamma)$ at unit gain. As the rational parameter ranges through the acute interval, these differences are dense in $(0,\infty)$, by continuity and the limits at $\gamma=0$ and $\gamma=\pi/2-\beta$. For the rational $B,C$ above take $t=41/180$. The third angle now has cosine $22/23$, $D=(682,510,405)/943$, and the common endpoint overlap is $502/1127$. The relative signed tangent reading still has magnitude $720/1681$.

The negative-sign family also gives a match without shared end arcs. Put $q=X\cdot D$, $H=A\cdot D$, and $\ell=(a-q)/(1-H)>0$. Reflection in the plane perpendicular to $A-D$ gives the rational joint $Y=X-\ell(A-D)$. It interchanges the two angles and leaves $\det[A,X,D]$ unchanged. The triangle half-angle formula therefore gives the same signed closed return after replacing $X$ by $Y$. Here $[A,B,Y]=a\delta(b+\ell c)>0$ and $[C,D,Y]=\ell e a\delta>0$, so both end arcs change their great-circle planes. The comparison with this joint retains the fixed signed reading and the dense set of reset gaps.

## A positive-sign matched pair with different initial and final arcs {#ou-waist-matching-without-common-end-arcs}

The positive sign of $H-abc$ also admits a rational match. Take

$$
A=(12,0,5)/13,\quad B=(1,0,0),\quad C=(5,12,0)/13,\quad
D=(55,132,24)/145,\quad X=(2505,2184,5480)/6409 .
$$

The triple $A\to B\to C\to D$ has adjacent cosines $12/13,5/13,143/145$ and two right turns. The pair $A\to X\to D$ has cosines $20/29,3/5$ and one right turn. The endpoint overlap is $H=12/29>abc$. Multiplying the complex numbers $\cos\theta+i\sin\theta$ along either path gives $(-24+143i)/145$. Each total angle is in $(0,\pi)$, so the two physical lengths agree. The products of leg overlaps differ. The determinants $[A,B,X]=840/6409$ and $[C,D,X]=3168/83317$ are nonzero, so the initial and final geodesic arcs of the two paths lie on different great circles.

Close both paths by $D\to A$ and use the same ordered quaternion products as above. The direct rational replay gives the unit relative lift $(12+5A)/13$, so the signed quarter-turn reading in the oriented relative frame has magnitude $120/169$.

At unit gain the two-turn minus one-turn reset-clock gap is exactly $\log(H/abc)=\log(13/11)$. In the common prime-window calibration, remove the one-turn reset lag and add $\log11$ to both phase arguments. Their centers are then $\log11$ and $\log13$. Use the same peak-one spline with half-width $\tfrac12\log(13/11)$ at both centers. The positive-lag explicit formula with the frozen critical-line input gives the background-subtracted scores $\log11/\sqrt{11}$ and $\log13/\sqrt{13}$. The adjacent outside prime powers are $9$ and $16$, and each lies farther from its adjacent center than the distance between $\log11$ and $\log13$. The one-turn score is larger because $\log x/\sqrt x$ decreases for $x>e^2$. This uses the reset clock while the terminal fixed-origin overlap and physical elapsed time agree. [Calibrated prime-window scores](ch03-s04-s09-prime-power-local-recovery.md#local-recovery-of-prime-power-jumps-from-integrated-readings)

The two separated prime scores persist using only zeros with $|\gamma|\le8192$. Let $B=\tfrac12\log(13/11)$ and use the peak-one cubic spline $F_4$ with that half-width. An independent drift of at most $B/64$ at each center keeps the other prime powers outside the support. Use the analytic background at the measured center. Since $F_4(s)=1-6s^2+6|s|^3$ for $|s|\le1/2$ and each prime weight is below one, the worst drift reduces the ordered score gap by less than $6/4096$. The unshifted gap is greater than $1/141$ by integrating $-(\log x/\sqrt x)'=(\tfrac12\log x-1)/x^{3/2}$ from $11$ to $13$, using $\log11>7/3$ and $13^{3/2}<47$. The dyadic zero tail bound per score is less than $7/10000$ at height $8192$ by $B>1/12$, $\log(16387)<10$ and $\log2<1$. Thus the finite ordered difference exceeds $1/250$ before reading noise. Errors of up to $1/500$ per score preserve its sign. [Spline and two-sided zero tail bound](appendix-c.md#ou-overlapping-prime-power-windows)

## Infinitely many positive-sign matches near the two-leg limit {#ou-positive-waist-match-density}

Keep the first two angles of the preceding example. Write $a=12/13$, $b=5/13$, and $\gamma=2\arctan t$, so the first two angles sum to $\pi/2$. On the positive branch $H=b(a\cos\gamma+\sin\gamma)$ and $K=-\sin\gamma$. Insert these into the two rational-square conditions. For $0<t<1$, cancel the nonzero squared factors $(1\mp t)^2/[169(1+t^2)^2]$. The remaining equations are

$$
U^2=289+598t+49t^2,\qquad V^2=49-598t+289t^2.
$$

The point $(t,U,V)=(0,17,7)$ lies on the real branch with $U,V>0$. The explicit example above gives $(1/12,221/12,13/12)$. To see that rational points on this branch approach $t=0$ from the right, put $x=(U-17)/t$ and $y=V(x^2-49)$. Then $t=(598-34x)/(x^2-49)$ and

$$
y^2=49x^4+20332x^3-28322x^2-12748164x+120987801.
$$

For a quartic $y^2=a_0^2 x^4+b_0 x^3+c_0 x^2+d_0 x+e_0$, put $\eta=b_0/(2a_0)$, $u=y+a_0x^2+\eta x$, and $v=2(\eta^2-c_0-2a_0u)x-2\eta u-d_0$. Substitution gives the cubic in coordinates $(X_E,Y_E)=(56u,56v)$,

$$
Y_E^2=X_E^3-113288X_E^2-4526548471104X_E+3753603812724226560.
$$

This change has a rational inverse where $\eta^2-c_0-2a_0u\ne0$, including at $t=0$ on the stated branch. The two points give $P_0,P_1$ on the cubic. The replay counts $32$ and $40$ points at good primes $23$ and $31$. Torsion injects on the part prime to the reduction prime, so any rational torsion order divides $8$. For $R=P_1-P_0$, at $23$ the eighth multiple is $(3,0)$ and the sixteenth is the identity. Thus $R$ has infinite order. The even multiples of $R$ are dense in the identity component of the real elliptic curve, which is a circle. Near $P_0$, the parameter $t$ is a local coordinate because the two square roots are nonzero. Translates by $P_0$ therefore give rational $t>0$ arbitrarily close to zero in the real branch. The real acute inequalities hold strictly at $t=0$ and persist, with $t>0$ giving three nonzero legs. [Torsion under good reduction](https://public.websites.umich.edu/~asnowden/teaching/2013/679/L08.html)

Choose the one-turn joint continuously with $\det[A,D,X]>0$. At $t=0$ it is the reflection of $B$ in the plane of $A,C$, since $\det[A,C,B]<0$. Thus $A,B,X$ remain noncoplanar for all sufficiently small $t>0$. The plane of $C,D$ is fixed for $t>0$. At the limit, a joint in this plane with dot $b$ against $C$ would be $bC\pm U_0$, where $U_0=B\times C$. Its dot with $A$ would be $a(b^2\pm b)\ne a$. Hence the final arcs also remain on different great circles. This gives infinitely many rational matched waist pairs of the positive sign with both end arcs distinct.

Along this sequence the two-turn minus one-turn reset gap is $\Delta=\log(1+\tan\gamma/a)$ and tends to zero. At the limit the two right triangles with joints $B$ and its reflection have half-angle tangent $ab/[(1+a)(1+b)]=2/15$ with opposite signs. The relative signed tangent reading therefore tends in magnitude to $26520/52441$. For the full centered Poisson preparation of width $\rho$, the common-phase contrast $1-\mathbb E\cos(\Gamma\Delta)$ is asymptotic to $\rho\gamma\log(1/\gamma)/(2aZ_\rho(0))$ and tends to zero. Thus in this family a uniform bound on the signed transport difference in terms of the scalar phase deficit must allow a positive difference even as the deficit tends to zero. [Short-delay Poisson law](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp)

### Positive-sign matches at arbitrarily small physical lengths {#ou-positive-waist-matches-small}

The positive-sign matching pairs with different end arcs can also have all angles tend to zero. In the small-angle construction above, choose its starting parameter $v=236/(1+527n)$ for positive integers $n$. Write $b$ for the middle cosine there, $\delta=1-b^2$ and $a=(1+\delta)^{-1/2}$. The rational construction gives rational $a,b$ and $\delta$ as a sum of two rational squares, with $a,b\to1$. Modulo $17$ and $31$, the values of $(a,b)$ reduce to those of $(41/49,31/41)$. Indeed $v\equiv15\bmod17$ and $v\equiv19\bmod31$ give $2v/(1+v^2)=1/3$ in both fields, then the intermediate cosine $4/5$ gives the stated pair.

Use the fixed first angles $\alpha=\arctan\sqrt\delta$ and $\beta=\arccos b$ and a third angle with $\tan(\gamma/2)=\sqrt\delta\,t$. On the positive-sign branch put

$$
k=a(b-\delta),\quad s=a(b+1),\quad m=\frac{s}{1+k},\quad
u=a(b+\delta),\quad \mu=\delta(2a+s).
$$

The two matching square roots satisfy $Y_+^2=(1+k)F_+(t)$ and $Y_-^2=\delta(1+k)F_-(t)$ for $F_\pm(t)=1\pm u\pm2\mu t+\delta(1\mp u)t^2$. The comparison cosine sum and difference are $Y_+(1-\delta mt)/(1+\delta t^2)$ and $Y_-(m+t)/(1+\delta t^2)$. At $t=0$ choose $Y_+=a+b$ and $Y_-=(a-b)/m$, so the ordered comparison cosines are $(a,b)$. The quotient coordinate $y=Y_+Y_-/(1+k)$ satisfies $y^2=\delta F_+(t)F_-(t)$ and at the base equals $q_0=(a^2-b^2)/(m(1+k))$. A second rational point uses $t_*=-a/(1+a)$, so $\gamma=-\alpha$, $L=\beta$, and $H=ak$. Its signed comparison angles are $-\alpha$ and $\alpha+\beta$. Their cosines $a,k$ satisfy the two square conditions and give

$$
Y_{+,*}=\frac{(a+k)(1+\delta t_*^2)}{1-\delta m t_*},\qquad
Y_{-,*}=\frac{(a-k)(1+\delta t_*^2)}{m+t_*}.
$$

Write the quotient quartic as $y^2=e+d_1t+c_1t^2+b_1t^3+a_1t^4$. With $e=q_0^2$, set

$$
X_E=\frac{2q_0(y+q_0)+d_1t}{t^2},\qquad
Y_E=\frac{2(X_E^2-4q_0^2 a_1)t-2d_1X_E-4q_0^2 b_1}{4q_0}.
$$

Completing the square gives the cubic $Y_E^2=X_E^3+c_1X_E^2+(b_1d_1-4q_0^2a_1)X_E+q_0^2b_1^2+a_1d_1^2-4q_0^2a_1c_1$. The map from the genus-one matching curve to this cubic sends the base point to infinity. It is a group homomorphism using that base as origin. The denominator factors $(1+k,m,q_0,1+a,t_*,1-\delta mt_*,m+t_*)$ reduce to $(9,13,15,6,2,11,15)$ modulo $17$ and $(28,9,4,5,24,2,2)$ modulo $31$, all nonzero. The cubic reductions have coefficient triples $(2,9,2)$ and $(16,25,20)$ with respectively $24,40$ points. The image of the second point reduces to $(4,7)$ modulo $17$, whose fourth multiple $(12,16)$ has order three. The group modulo $31$ has size $40$, so prime-to-$31$ torsion injectivity excludes rational torsion with order divisible by three. These reductions persist for every chosen seed. Thus the second point has infinite order at each sufficiently large $n$.

Translates of even multiples now give positive $t$ arbitrarily close to zero on the comparison branch. For every $n$, choose $\gamma$ sufficiently small and positive that the three legs are acute and $\gamma<\beta$. Mount the one-turn joint as the reflection of $B$ in the plane of $A,C$ in the limit $\gamma\to0$. This joint tends to $X_0=bC+U$ with $U=B\times C$, and $[A,B,X_0]>0$ ensures different initial planes. If an acute comparison joint lay in the terminal plane $\operatorname{span}(C,U)$, the right-angle condition in that plane would force it to be parallel to $D$ or to the projection of $A$ onto the plane. The nonzero terminal leg excludes the first. The second gives $X_0$ since the projection is $aX_0$. Its final angle would be $\beta-\gamma$, giving too little total length. Hence both end planes differ. By choosing $\gamma$ sufficiently small relative to each $\beta$, one may also make the signed relative reading asymptotic to $\beta^2$ and the total physical length asymptotic to $2r_0\beta$. This follows from the two reflected right triangles at the limit and $\tau=a(1-b)/(1+a)\sim\beta^2/4$.

Run the exact rational replay from the experiment repository root.

```sh
python3 experiments/ch39-omega-research/replay/waist-equal-length-closure.py
```

### Strict spin separation over the entire acute matching branch {#ou-waist-pinned-full-spin-separation}

Apply the frozen theorem `waist_spin_strict` to the half-lengths of the acute branches in the pinned genus-one matching equations. The sums of the half-lengths agree and the common endpoint dot product is exactly the hypothesis with sign $+1$ or $-1$ according to the relative outer components. The theorem gives a strictly smaller unsigned spin angle for the twice-turned route at every point of the real acute branch. This includes the exceptional angle branch $\tan\alpha=\sin\beta,\ \sigma=-1$ wherever its comparison angles are acute. Equal signed or tangent transports have equal principal angle, so the spin-equality locus is empty over that entire branch. [Rational matching curve](appendix-a-waist-genus-one.md#ou-waist-pinned-genus-one) · [Frozen strict waist spin inequality](lean:D5/S3/Geometry/WrappedGyroscope/WaistSpinGap.waist_spin_strict)

### Refining a reset clock detects jumps in the tangent direction {#ou-waist-reset-refinement-turns}

A reset clock depends on its marks even along one smooth leg. For positive acute $a,b$ with $a+b<\pi/2$, the uncut reading exceeds the two reset readings by $-\log(1-\tan a\tan b)$. The formula follows from the cosine addition law. Physical arclength and ordered transport compose across the added mark.

For a prescribed normal path $n:[0,T]\to S^2$ that is piecewise $C^2$, use physical time as its parameter. Partition by a mesh of step $h$, including both endpoints, and denote an interval length by $h_i$. Define
$$
 \mathcal E_h=2\sum_i\frac{-\log(n(t_i)\cdot n(t_{i+1}))}{h_i},
 \qquad
 \mathcal E=\int_0^T|\dot n(t)|^2\,dt .
$$
With $h$ small, all adjacent overlaps are positive. On each interval $I$, use $n(t_i)\cdot n(t_{i+1})=1-|\Delta n_i|^2/2$. The logarithm correction to $|\Delta n_i|^2/h_i$ is $O(h_i^3)$, uniformly for bounded speed, so the combined correction is $O(h^2)$. For $v=\dot n$, the remaining energy deficit on $I$ of length $h_i$ is exactly
$$
 \int_I|v|^2-\frac{|\int_I v|^2}{h_i}
 =\frac1{2h_i}\int_I\int_I|v(s)-v(t)|^2\,ds\,dt .
$$
On a smooth interval this is $O(h_i^3)$ by bounded acceleration. On an interior mesh interval containing one turn at fractional position $\theta$, replace $v$ by its one-sided limits $v_-,v_+$. The replacement changes the integral by $O(h^2)$, and the two constant pieces give $h\theta(1-\theta)|v_+-v_-|^2$. A turn exactly at a mesh endpoint contributes zero. Hence
$$
 \mathcal E-\mathcal E_h
 =h\sum_{\text{turns }j}\theta_j(1-\theta_j)|v_{j,+}-v_{j,-}|^2+O(h^2).
$$
There are finitely many turns, and all end intervals are smooth when $h$ is sufficiently small.

Translate the grid by one shared shift uniform on $[0,h)$, retaining the endpoints. Each interior turn fraction is then uniform on $[0,1)$. Its mean factor is $1/6$, regardless of correlations among turns. At constant normal angular speed $V$, two equal-time paths have equal $\mathcal E$. Every right turn contributes $|v_+-v_-|^2=2V^2$. The expected refined reset reading of the once-turned path therefore exceeds that of the twice-turned path by $hV^2/3+O(h^2)$. On the round waist, common constant physical speed gives this common $V$ after dividing by $r_0$. The result applies to the matched rational paths above and uses the same time grid for both routes.

On this round waist, the shift-averaged difference also has an exact finite form. Take $h$ below each leg's physical duration and let $L(x)=-\log\cos x$. If a full step contains a right turn, with angular lengths $a=Vh\theta,\ b=Vh(1-\theta)$ on either side, its overlap is exactly $\cos a\cos b$. The signed reduction from a smooth step is $L(Vh)-L(a)-L(b)$. The two endpoint truncations contribute the same smooth-step terms for each route. Averaging over the common shift gives
$$
 \mathbb E(\mathcal E_h^{(1)}-\mathcal E_h^{(2)})
 =\frac2h\left(L(Vh)-2\int_0^1 L(Vhs)\,ds\right).
$$
For $Vh<\pi/2$ this is at least $V^2h/3$ by $-\log(1-\tan a\tan b)\ge ab$. Its expansion is $V^2h/3+V^4h^3/10+O(h^5)$.

Two deterministic grids suffice for a uniform finite gap. Use shifts $0,h/2$ and average the two readings. The average of $\theta(1-\theta)$ and its half-period translate equals $1/8+\{2\theta\}(1-\{2\theta\})/4$, so it lies in $[1/8,3/16]$. If $Vh\le1/4$, the one-turn reduction $D=L(a+b)-L(a)-L(b)$ satisfies $ab\le D\le(6/5)ab$. For the upper bound use $\tan x\le x\sec^2(Vh)$ and $-\log(1-y)\le y/(1-y)$ with $y=\tan a\tan b$. The constant follows from $\cos(Vh)\ge31/32$ and $ab\le(Vh)^2/4$. Thus the averaged two-turn deficit is at least $2(Vh)^2/8$ before multiplying by $2/h$, while the one-turn deficit is at most $(6/5)(Vh)^2(3/16)$. The resulting once-minus-twice reading is at least $V^2h/20$, uniformly in all admissible turn positions.

For $h=T/N$, the unshifted grid has $N$ full intervals. The half-shifted grid has $N-1$ full intervals and two half intervals. If each logarithmic overlap report has absolute error at most $e$, the average of the two refined readings for one path has error at most $e(2N+3)/h$. Thus the certified finite gap survives independent errors on both paths whenever $e<V^2h^2/[40(2N+3)]$. It is the inverse step length in the refined clock and the number of terms that give the $h^{-2}$ amplification of a uniform raw error.

### Exact prime densities for the two four-versus-four boundaries {#ou-waist-four-four-boundary-density}

On the long-first negative degree-$48$ component, take the residual degree-$48$ factor $A$ of the $t=\infty$ boundary polynomial and the degree-$48$ polynomial $B$ of the $\tau=\infty$ boundary. Their splitting fields together with the nonsplit tangent field $\mathbb Q(\sqrt{9012089})$ have joint Galois group $S_{48}\times S_{48}\times C_2$. [Boundary equations and denominator conditions](appendix-a-waist-genus-one.md#ou-waist-four-four-degree48-residues)

The replay verifies these degree-preserving squarefree cycle types.

| Prime | $A$ | $B$ |
| ---: | --- | --- |
| 43 | $(1,2,3,5,6,31)$ | $(1,2,2,5,5,33)$ |
| 59 | $(1,2,45)$ | $(1,1,2,4,9,31)$ |
| 223 | $(1,1,19,27)$ | $(1,2,3,17,25)$ |
| 251 | | $(48)$ |
| 1901 | $(48)$ | |

The $48$-cycles give transitivity. The $31$-cycle in each group gives primitivity, since it can act neither on at most 24 blocks nor within a block of size at most 24. The powers of the Frobenius elements at $59$ for $A$ and $223$ for $B$ that kill their odd cycles give transpositions. A primitive group containing a transposition is the full symmetric group. At $43,59,223$ the sign bits of $A$, $B$ and the tangent quadratic character are $(0,0,1),(1,0,0),(0,1,0)$. Thus the three quadratic characters are independent. Two $S_{48}$ splitting fields with distinct discriminant characters have trivial intersection, since every nontrivial common normal quotient would give the common sign quotient. The tangent quadratic field is outside their compositum, since the two signs generate all quadratic characters of the product.

Write $D_{48}$ for the number of permutations on 48 letters without a fixed point. Outside finitely many primes involved in the boundary reductions, $B$ has no residue root on a set of natural density $D_{48}/48!$, approximately $0.367879$. None of these primes divides a rational transport denominator on the component. The three conditions of no residue roots of $A$ and $B$ and a nonsplit tangent at $97/218$ hold simultaneously on a set of exact natural density
$$
\frac12\left(\frac{D_{48}}{48!}\right)^2\approx0.067668.
$$
This is Chebotarev in the product group. For each prime in this set, a first-control denominator divisible by it forces the transport into the split residue $315/121$, with the branch congruences of the boundary calculation.

Put $\delta=D_{48}/48!$. Among positive integers at most $X$, only $O(X/(\log X)^\delta)$ can occur as reduced transport denominators. To see this, let $f(n)$ indicate that $n$ avoids all the forbidden primes given by $B$. The function is completely multiplicative. The identity $\log n=\sum_{p^k\mid n}\log p$ and the Chebyshev bound give $\sum_{n\le X}f(n)\log n\ll X\sum_{m\le X}f(m)/m$. The last sum is at most $\prod_{p\le X,\, f(p)=1}(1-1/p)^{-1}\ll (\log X)^{1-\delta}$ by partial summation of the prime counts for this fixed Chebotarev set and ordinary Mertens. Splitting off $n\le\sqrt X$ gives the bound. Thus the number of height-$X$ rational transports eligible under just this boundary test is $O(X^2/(\log X)^\delta)$.

~~~sh
python3 experiments/ch39-omega-research/replay/waist-four-four-boundary-density.py
~~~

## Low-genus transport bases preserve full monodromy {#ou-waist-four-four-low-genus-base}

For every checked degree-$48$ main projection at $z=11/24$, any nonconstant transport map $B\to\mathbb P^1_\tau$ from a smooth projective connected geometric curve of genus at most $272$ preserves the full $S_{48}$ monodromy after base change. The bound is independent of the degree of the map. In particular, a rational or elliptic transport parameter cannot split the generic first-angle equation.

Take the geometric splitting field $N$ over $K=\overline{\mathbb Q}(\tau)$. The [single-projection certificate](appendix-a-waist-genus-one.md#ou-waist-four-four-global-finiteness) gives at least $639$ distinct simple branch values with transposition inertia for each projection. Let $H<S_{48}$ be a proper subgroup of index $d$. On the $48$ sheets, join two vertices when their transposition belongs to $H$. The graph must be disconnected, since the edge transpositions of a connected graph generate the full symmetric group. At least $47$ transpositions are therefore absent from $H$. On the $d$ cosets of $H$, a transposition fixes $d|H\cap T|/1128$ cosets, where $T$ is the class of all $1128$ transpositions. Indeed each element of $H\cap T$ has the same number of conjugators. The transposition contributes half the number of moved cosets to the ramification degree, so its contribution is at least $d/48$.

If $H$ does not contain $A_{48}$, the coset action of $A_{48}$ is nontrivial and hence faithful by simplicity. Its order $48!/2>47!$ forces $d\ge48$. Riemann–Hurwitz on the quotient curve gives genus at least $1-d+639d/96\ge545/2$, hence at least $273$. The remaining proper subgroup $A_{48}$ has index two and its quotient has genus at least $-1+639/2$, hence at least $319$. Thus every proper subgroup quotient has genus at least $273$.

Let $L$ be the function field of $B$, embedded with $N$ in an algebraic closure of $K$. The intersection $N\cap L$ is the function field of a quotient curve dominated by $B$. Riemann–Hurwitz forces this intersection to be $K$ when $g(B)\le272$. The restriction isomorphism from $\operatorname{Gal}(NL/L)$ to $\operatorname{Gal}(N/(N\cap L))$ then gives the asserted monodromy.

There is also a bound for an individual factor. If a monic factor has degree $r$, its coefficients generate the field of the $r$-subset quotient, since fixing those coefficients is equivalent to preserving the subset of roots. Its transport degree is $\binom{48}{r}$. Each simple branch value contributes $\binom{46}{r-1}$ to its ramification, by counting the subsets containing exactly one of the interchanged sheets. Hence its genus is at least
$$
1-\binom{48}{r}+\frac{639}{2}\binom{46}{r-1}.
$$
For $2\le r\le46$ this is at least $13570$, the value at $r=2$ and $46$. Indeed, for $r\le24$ the expression equals $1+\binom{48}{r}(639r(48-r)/4512-1)$ with both positive factors increasing, and complementation handles the other values. A base curve of genus at most $13569$ therefore cannot acquire a factor of degree $2$ through $46$.

Over either $\overline{\mathbb Q}(\tau)$ or $\mathbb Q(\tau)$, a finite algebraic base extension whose normal closure is solvable also preserves irreducibility in arbitrary degree. Its normal closure meets the corresponding splitting field in a Galois subextension with solvable group. The subgroup of $S_{48}$ fixing that intersection contains the transitive commutator subgroup $A_{48}$. The first-angle polynomial is consequently irreducible even over the normal closure. These restrictions apply to generic transport. Isolated rational four-versus-four synchronizations remain open.

### Joint transport monodromy and simultaneous first-angle roots {#ou-waist-four-four-joint-transport-genus}

Use the $32$ representative forward degree-$48$ main factors and their $32$ pullbacks by $\tau\mapsto-1/\tau$. For this collection, if every individual first-angle equation retains full $S_{48}$ after a nonconstant transport base change from a smooth projective geometric curve $B$ with $g(B)\le635$, then the joint monodromy also stays full. In particular this holds with no separate individual hypothesis when $g(B)\le272$. [The individual projection bound](#ou-waist-four-four-low-genus-base)

**Independent simple inertia.** In the degree-preserving reduction at $59$ of each forward cover, let $D_i$ be the resultant with the first-angle derivative and $L_i$ the first-angle leading coefficient. For a reciprocal cover transform the transport monomial $\tau^j$ to $(-1)^j\tau^{w-j}$, where $w$ is the transport degree. Take the multiplicity-one part of $D_i$, remove its gcd with $L_i$, and then remove its gcd with every $D_jL_j$ for $j\ne i$. The exact finite-field calculation leaves squarefree degree at least $637$ for each of the $64$ covers. Each remaining root lifts to a distinct characteristic-zero simple branch value with transposition inertia supported only in coordinate $i$. The geometric group projects onto $S_{48}$ in that coordinate. Conjugating the supported transposition generates its entire symmetric factor, giving joint group $G=S_{48}^{64}$ for the original transport line.

**Base changes.** Let $N$ be the joint geometric splitting field and $H$ the subgroup fixing $N\cap k(B)$, where $k=\overline{\mathbb Q}$. The pulled-back group is $H$, and the individual hypothesis makes it surjective onto each coordinate. If $H$ contains one supported transposition in a coordinate, surjectivity and conjugation give the whole factor in $H$. A proper $H$ must miss the supported transpositions in at least two coordinates. Otherwise $H$ contains all the other factors and, by surjectivity to the last one, must be all of $G$. Put $d=[G:H]$. In each of the two missing coordinates at least $637$ simple branch values have no fixed cosets in $G/H$, since their transpositions are conjugate to no element of $H$. Each contributes $d/2$ to the ramification on the quotient. Its genus is at least
$$
1-d+\frac{1274d}{4}\ge636,
$$
using $d\ge2$ for a proper subgroup. The quotient is dominated by $B$, so Riemann–Hurwitz forces $H=G$ when $g(B)\le635$.

The same count classifies smaller losses of joint monodromy when the individual groups remain full. If $H$ fails to contain $A_{48}^{64}$, its commutator subgroup is a proper subdirect subgroup of $A_{48}^{64}$. A proper subdirect product of copies of a nonabelian simple group has a two-factor projection that is the graph of an automorphism. Indeed, take a minimal set of coordinates on which the projection is proper and apply Goursat’s lemma to the last factor and the product of the preceding factors. A surjection from that product to the last simple group comes from exactly one factor, by simplicity and commutation among the factor images. On the resulting pair the projection of $H$ normalizes the graph. The kernel of the first projection of this normalizer is trivial, because the centralizer of $A_{48}$ in $S_{48}$ is trivial. Thus the pair image has order $48!$ by surjectivity to the first coordinate. Its index $48!$ divides $d$, and the two-coordinate branch bound gives $g(B)\ge1+(635/2)48!$.

Below this bound, $H$ contains $A_{48}^{64}$ and all lost independence is described by linear relations between the $64$ signs. Let $r$ be the rank of the relation space over $\mathbb F_2$ and $s$ the size of its support. Then $d=2^r$. Every supported coordinate contributes at least $637$ exclusive branch values with no fixed cosets, so $g(B)\ge1-2^r+637s\,2^{r-2}$. The individual surjectivity excludes any relation involving a single sign. When $r>0$, this implies $s\ge r+1$, since a relation space of dimension $s$ on $s$ coordinates would contain all the coordinate vectors. In particular for $g(B)\le1907$ there is at most one independent sign relation. For $g(B)\le954$ any nonzero relation equates two coordinate signs. Equivalently, the product of those two first-angle discriminants is a square in $k(B)$.

**Simultaneous factors.** For distinct coordinates $i\in I$, suppose the pulled-back equations have monic factors of degrees $1\le r_i\le47$. Set $d_i=\binom{48}{r_i}$ and $D=\prod_{i\in I}d_i$. Together the coefficients generate the field fixed by the product of the corresponding subset stabilizers and the entire unused factors. Its transport degree is $D$, which divides the degree of $B\to\mathbb P^1_\tau$. Above the exclusive simple branch values of coordinate $i$, the inertia index is $(D/d_i)\binom{46}{r_i-1}$. The corresponding quotient and therefore $B$ have genus at least
$$
1-D+\frac{637}{2}\sum_{i\in I}\frac{D}{d_i}\binom{46}{r_i-1}.
$$
For roots in two different certified coordinates this gives $D=2304$ and $g(B)\ge28273$. For $m$ distinct coordinates with a first-angle root in each, the bound is $1-48^m+637m\,48^{m-1}/2$. A birational reconstruction of both controls of a single marked curve counts as one coordinate in this bound. The restrictions concern nonconstant transport families. The existence of isolated rational matches remains open.
