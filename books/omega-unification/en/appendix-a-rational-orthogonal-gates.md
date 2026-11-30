# Rational Inputs and Exact Right Turns of Native Gates {#sec-ou-rational-orthogonal-gates}

In the [clock experiment](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-octant-orthogonal-routes), two successive native gates can produce a right turn on the unit spinor sphere. Which turns survive when the initial spinor must have a rational homogeneous representative?

## Equal legs and the integer approximation

`ARGUED` Requiring rational projective inputs for these same two gates gives an explicit lower bound on angular length. Take homogeneous coordinates $(w,x,y,z)$. The leg cosine numerators differ by $2z(x+y)$, so equal legs require $z=0$ or $y=-x$. On $z=0$ the right-angle equation is $w^2(x^2+y^2-3xy)=xy(x^2+xy+y^2)$. If $xy\ne0$, write $x=gm,y=gn$ with coprime integers $m,n$. Put $M=mn$, $D=m^2-3mn+n^2$, $C=D+4M$. Then $(w/g)^2=MC/D$. Since $C>0$, a rational solution requires $M,D>0$. The denominator $D$ is odd and satisfies $\gcd(D,M)=1$, making it coprime to $MC$. A reduced rational square has square denominator, so $D$ is a square. Thus $X=m/n>0$ would give a rational point on $Y^2=X^3+X^2+X$. This elliptic curve has rational rank $0$ and its only finite rational point is $(0,0)$, excluding that case. When $xy=0$ only fixed points or quarter arcs occur. [Equation and rational point group of elliptic curve 48.a5](https://www.lmfdb.org/EllipticCurve/Q/48.a5)

On the plane $y=-x$, if $x\ne0$, put $t=z/x,h=w/x$. The right-angle condition reduces to $h^2(t^2+2t+5)=-(2t^3+t^2+4t+1)$. Eliminating $h^2$ gives the common leg cosine

$$
s=-\frac{2(t+1)}{t^2+3},\qquad
\frac13-s=\frac{(t+3)^2}{3(t^2+3)} .
$$

Equality requires $t=-3$ and $h^2=7$, impossible for rational $h$. If $x=0$ only fixed points or quarter arcs remain. Together the two cases show that every nondegenerate exact equal-leg right turn from rational inputs for these specified gates has angular leg length strictly greater than $\arccos(1/3)$. The real-input construction reaches arbitrarily small scales.

`CERT` Integer inputs still give a controlled approximation. Starting from $(x,y)=(3,1)$ iterate $(x,y)\mapsto(3x-y,x)$, preserving $x^2-3xy+y^2=1$. Put $t=xy$ and take the primitive input $(8t+1,4x,4y,0)$. The legs remain exactly equal and the two-gate and single-gate actions still coincide. With $a$ the common angular length, $a\sim t^{-1/2}$ and the exact corner cosine is $1/[2(2t+1)(8t+3)^2]\sim a^6/256$. The first input is $(25,12,4,0)$ and its corner cosine is $1/10206$. The angular lower bound and the integer approximation are both independent of the Riemann hypothesis.

`ARGUED` For the fixed gates $30030,14$ the integer approximation also has a sharp height cost. Let $H$ be the largest absolute coordinate of a primitive integer input. Take equal legs of angular length $a\to0$ and denote the interior corner cosine by $\eta$. If $|\eta|=O(a^6)$, then $\liminf Ha^2\ge8$. More precisely, every finite accumulation value of $Ha^2$ is a positive multiple of $8$. On a subsequence with bounded $Ha^2$ one necessarily has $\eta/a^6\to1/256$. The displayed Pell family realizes the minimum $8$.

For the derivation, on $y=-x$ put $N=\|q\|^2$, $\tau=3x^2+z^2=N(1-\cos a)$. The corner numerator in the formula for $\eta$ is $N(5x^2+2xz+z^2)-\tau^2$, with denominator $\tau(2N-\tau)$. The quadratic in parentheses is at least $2\tau/3$, so this plane cannot give the required limit. On $z=0$ put $M=xy$, $D=x^2-3xy+y^2$, $\tau=D+2M$ and $K=D(w^2-M)-4M^2$. Here $\eta=K/[\tau(2N-\tau)]$. Bounded $Ha^2$ gives $H=|w|$ eventually, $\tau=O(H)$ and $M=O(H)$. The error hypothesis makes $K$ bounded, and its defining identity bounds $D$. Passing to fixed integers $D,K$ gives $D>0$, $M/H\to\sqrt D/2$ and $Ha^2\to2\sqrt D$.

It remains to restrict $D$. Put $u=x-y$. Then $Dw^2=4u^4-7Du^2+3D^2+K$. The integral points with $Z=4Du^2$, $W=4D^2uw$ lie on the cubic

$$
W^2=Z^3-7D^2Z^2+4D^2(3D^2+K)Z .
$$

As $u$ grows in magnitude, Siegel's theorem on integral points forces this cubic to be singular. Its discriminant vanishes only at $16K=D^2$ or $K=-3D^2$. The first case gives $16Dw^2=(8M+D)^2$, hence $D$ is a square. In the second, $Dw^2=u^2(4u^2-7D)$ and $(x+y)^2=5u^2-4D$. If an odd prime has odd valuation in $D$, compare that valuation with its valuation in $u^2$. A smaller valuation for $u^2$ gives opposite parities on the two sides of the first identity, and a larger one makes the second square have odd valuation. The exponent of $2$ in $D$ is even because the form $x^2-3xy+y^2$ is odd after removing common powers of $2$. Thus $D=d^2$ in both cases. [Siegel on integral points](https://doi.org/10.1007/978-88-7642-520-2)

Finally, $(4d|w|)^2-(8M+D)^2=16K-D^2$ is fixed. The sum of the two positive bases diverges, forcing their integer difference to vanish. Hence $4d|w|=8M+d^2$ and $4\mid d$ (an odd $d$ already fails modulo $4$, and $d\equiv2\bmod4$ fails modulo $8$). Substitution gives $K=d^4/16$, $\tau/H\to d$ and the stated sixth-order limit.

`ARGUED` Primitivity determines exactly which finite height limits occur in this estimate. They are $8l^2$, where $l$ is a positive odd integer all of whose prime factors are congruent to $\pm1\bmod5$. In particular the first two possible limits are $8$ and $968$.

To see the restriction, write $d=4k$ in the preceding calculation. Then $D=16k^2$ and $2k|w|=xy+2k^2$. Removing common powers of $2$ from $x,y$ leaves an odd value of the quadratic form, so the common exponent of $2$ in $x,y$ is $2+v_2(k)$. An even $k$ would make $w,x,y$ all even. For an odd prime $p\mid k$ put $s=v_p(k)$ and $m=\min(v_p(x),v_p(y))$. The identities force $1\le m\le s$. If $m=s$, the three coordinates share $p$. For $m<s$ both reduced coordinates $X=x/p^m,Y=y/p^m$ are units modulo $p$, since their form vanishes modulo $p$. Integrality of $w$ and primitivity now require $2m=s$. Thus $k=l^2$. The identity $4(X^2-3XY+Y^2)=(2X-3Y)^2-5Y^2$ shows that $p=5$ gives valuation exactly $1$, whereas this branch requires $s\ge2$. For every remaining prime, $5$ must be a quadratic residue, equivalently $p\equiv\pm1\bmod5$.

Conversely put $\beta=(3+\sqrt5)/2$. The form is the norm of $X-\beta Y$ in the ring of integers of $\mathbb Q(\sqrt5)$. This ring is norm Euclidean: rounding both coefficients in the basis $1,(1+\sqrt5)/2$ leaves absolute norm at most $3/4$. For each prime of $l$ choose one of its two conjugate prime factors, and use that factor to twice its exponent in $l$. Their product has norm $l^2$ and no rational prime divisor in the ring. Multiplication by $\beta^{-n}$ yields positive coprime $X,Y$ with $X^2-3XY+Y^2=l^2$ as large as desired. The inputs $(8XY+l^2,4lX,4lY,0)$ are primitive because $XY$ is a unit at every prime dividing $l$. They give the predicted limit. For $l=11$ one may start at $(X,Y)=(16,3)$ and iterate $(3X-Y,X)$.

`ARGUED` On the Pell family above, the single gate $910$ and the ordered pair $30030,14$ always reach the same signed spinor. Accumulating logarithmic clock time along each route gives a difference that depends explicitly on preparation height. Let $H=8t+1$ be the largest absolute coordinate of the primitive input, $N=64t^2+64t+17$ its squared norm, and $S=(H+1)^2-3$. Both overlaps along the broken route equal $S/N$, and the direct overlap is $(S^2+16)/N^2$. The broken time minus the direct time, in clock units $K$, is therefore

$$
d_H=\log(1+16/S^2)\sim16/H^4 .
$$

These identities follow by taking the endpoint inner products for the three gate actions and using $x^2-3xy+y^2=1$. The difference is positive at every finite height in this family.

`MODEL` Use the [full Poisson preparation](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp) under classical RH. Share one zero ordinate $\Gamma$ between the two arms of a record, prepare independent records, and take $(1-\cos(\Gamma d_H))/2$ as the conditional click probability. An exactly equal-time control has zero click probability. Write $A$ for the full-spectrum coefficient in $1-\Re F(d)\sim(A/2)|d|\log(1/|d|)$. For a fixed frequency band, renormalize the retained law and let $V$ be its positive second moment. To obtain at least one click with miss probability at most a fixed $0<\alpha<1$, the minimum independent record counts for the two preparations satisfy

$$
M_{\rm full}\sim\frac{H^4\log(1/\alpha)}{16A\log H},
\qquad M_{\rm band}\sim\frac{H^8\log(1/\alpha)}{64V}.
$$

The full-spectrum click probability per record is asymptotic to $16A\log H/H^4$. In a fixed band the quadratic cosine term gives $Vd_H^2/4$. For single-record probability $p$, the chance of missing every click in $M$ records is $(1-p)^M$. Resolving these routes depends on the spectrum the observer can prepare and the number of independent records.

`ARGUED` These small arcs can be concatenated repeatedly on the same input. Compare the closed words $(30030,14,33)$ and $(910,33)$, where $33$ is the inverse of $910$. Both arms return exactly to the initial spinor each cycle with positive overlap on every leg. Write $s=S/N,\ g=(S^2+16)/N^2$. The slower arm takes normalized time $c_H=-2\log s-\log g\sim16/H$ per cycle. Give each arm a fixed normalized time budget $T>0$. The maximum number of complete cycles is $m=\lfloor T/c_H\rfloor$, so

$$
m\sim TH/16,\qquad m d_H\sim T/H^3 .
$$

This is the largest accumulated clock difference within this family of closed words at the stated budget. The calculation uses the common inverse gate and the expansions $1-s\sim4/H,\ 1-g\sim8/H$.

`MODEL` For the symmetric full-spectrum preparation above, first share one ordinate across the entire path and make one click measurement after phase accumulation. Its probability is $[1-F(md_H)]/2\sim(3AT/4)\log H/H^3$. Drawing a fresh independent ordinate on each cycle and sharing it across both arms of that cycle gives $[1-F(d_H)^m]/2\sim AT\log H/H^3$ for the same measurement, since $m[1-F(d_H)]\to0$. In a symmetric fixed frequency band the corresponding leading terms are $V(md_H)^2/4$ and $Vm d_H^2/4$. Comparing the two concatenation experiments requires specifying how long the clock reference is held fixed within a record.

`CERT` Could a different common reset word shorten each cycle and allow more repetitions within the time budget? For every input in this Pell family, the single gate $33$ already minimizes logarithmic return time from the common endpoint to the original spinor among positive-overlap paths using all $64$ gates. This comparison varies the common reset word with both outward paths fixed as above.

At the first height $H=25$, start at the endpoint and store the largest rational path overlap product for each state. Process the available state of largest product and try every gate. The original spinor is first removed from the queue with product exactly $g$. The remaining inputs have $H\ge193$ and chord distance $\rho$ from the unit spinor $1$ satisfying $\rho^2\le6/H+10/H^2<1/25$. Until the first gate with unequal left and right factors, each step acts by conjugation and preserves this distance. That gate moves $1$ by at least a unit chord, so its step from the current state has length greater than $3/5$. The direct reset has chord less than $2/5$, leaving only gates with equal factors to consider.

Put $r=x/y$ and remove the common scale $4y$ from the imaginary coordinates. From $(-1,0,r)$ to $(r,1,0)$ each conjugation gate acts by a signed coordinate permutation. Let $L$ be the direct squared edge length. The time along a path is at least the sum of $1-h$ over its steps, with $h$ the step overlap. Direct time is at most $(1-g)/g$, and $g>23/25$. Hence any competitive path has total squared edge length at most $11L/10$. Loops between repeated states can be removed. The recurrence gives $2618/1000\le r\le8/3$. Bound each squared coordinate difference from below on this interval and $L$ from above, then enumerate simple prefixes from the common endpoint that fit the budget. There are $21$ prefixes including the empty one. Only $(33)$ and $(2145,1)$ reach the original state. The latter retraces the two original legs and gives product $s^2<g$.

## Unequal legs

`CERT` Unequal legs allow an integer input to give an exact right turn. Normalize the homogeneous vector $(-109,25,63,-13)$ and apply gates $30030,14$ in order. Let $a,b$ be the angular lengths of the two short legs and $c$ that of the direct arc. The three inner products give $\cos a=54/73$, $\cos b=50/57$ and $\cos c=(54/73)(50/57)$. The spherical cosine law gives a right angle at the turn. The direct gate $910$ reaches the same spinor.

`ARGUED` Both legs can be arbitrarily short at once. Take a homogeneous representative $q=(w,1,1+t,1-t)$ and write $N=q\cdot q$. For $t\ne0$ the right-angle condition reduces to $w^2(3t-4)=-3t^3+2t^2+3t+12$. With $X=112/(3t-4)$ and $Y=3wX$ this gives the elliptic curve

$$
Y^2=X^3-23X^2-1120X-12544 .
$$

Its rational point $P=(56,168)$ doubles to $2P=(200,-2616)$, which gives the integer example above. The curve has good reduction at $5,11$, with respective point counts $7,13$. Torsion of order prime to a good reduction prime injects into the reduced group. These two counts exclude every rational point of prime order, so $P$ has infinite order. [Torsion under good reduction](https://public.websites.umich.edu/~asnowden/teaching/2013/679/L08.html)

The real projective elliptic curve is a compact group. Take a convergent subsequence of distinct multiples of $P$. Differences of consecutive terms are nonzero rational multiples tending to the identity. As these approach the point at infinity, $X\to+\infty$, so $t\to4/3$ and $|w|\to\infty$. Clearing denominators gives integer representatives. The formulas $N(1-\cos a)=3t^2$ and $N(1-\cos b)=t^2-2t+4$ show that both legs shrink to zero with $a/b\to\sqrt{12/7}$. Every sufficiently late member of this sequence gives a nondegenerate exact right turn.

`ARGUED` At a fixed integer scale the turn can certify whether the intermediate native step was legal on the lattice. Let $x,y,z$ be successive states of squared norm $N$, with $x,z$ integral. A native matrix has half-integer entries and orthonormal rows. A row with a nonintegral entry must have four entries of magnitude $1/2$; orthogonality then excludes any integral row. If $y$ is nonintegral, all coordinates of $2y$ are odd and $N$ is odd. Set $m=\|x-y\|^2$, $n=\|y-z\|^2$, $d=\|x-z\|^2$. Then $m,n$ are odd and $d$ is even. For the normalized arc endpoints, the cosine of the nondegenerate interior angle $\phi$ is

$$
\cos\phi=\frac{2N(m+n-d)-mn}{\sqrt{mn(4N-m)(4N-n)}} .
$$

A half-integral midpoint makes the numerator odd. Thus an exact right angle with integral endpoints forces $y$ to be integral at that same scale. When $mn\le2N$, the first numerator term is a multiple of $4N$ and its distance to $mn$ is at least $mn$. A half-integral midpoint therefore gives $|\cos\phi|\ge\tan(a/2)\tan(b/2)$ for leg angles $a,b$. `CERT` The bound is sharp. Apply $105$ then $5$ to $x=(0,-j-1,-j,-2)$ with positive integer $j$. Here $2y=(1,-2j-3,1-2j,-3)$, $z=(2,-j,-j-1,0)$, $N=2j^2+2j+5$, and $(m,n,d)=(1,9,10)$. The two legs shrink with $b/a\to3$ while the angle attains the bound in every case.

## Ordered pairs agreeing on every spinor

**How many native gate pairs obey the angular bound?** `CERT` Among all $4096$ ordered pairs of native gates, $640$ agree on every spinor with a single native gate. These split into $64$ repeated gates and $576$ ordered pairs of distinct gates. To see the split, write a trigram as $(1+u)/2$, with the imaginary sign vector $u$ a vertex of the cube. If two such vectors differ in $k$ coordinates, the scalar part of their ordered trigram product is $(k-1)/2$. The left and right quaternion products represent a single native gate exactly when both equal native trigrams up to a common sign. Checking the imaginary parts then leaves precisely the distances $(0,0)$ and $(2,2)$ on the two sides.

`ARGUED` Every pair in the class of $576$ has the same rational angular restriction as the gates $30030,14$. The $24$ proper rotations of the cube permute transitively the $24$ ordered pairs of vertices at distance $2$. A rotation fixing one vertex cyclically permutes its three distance-$2$ neighbors. Choose the left and right rotations independently to carry the reference pair of trigrams to the prescribed ones. If their unit quaternion lifts are $p,r$, the isometry $q\mapsto pq\bar r$ intertwines both gates and preserves the three sphere distances. The coordinate quarter turns have lifts proportional to $1+i$ and $1+j$ and generate the cube rotations, so the isometry and its inverse preserve rational projective inputs. For the $64$ repetitions, the right corner requires angular length $\pi/2$. Thus throughout all $640$ pairs, every nondegenerate exact right turn with equal legs and rational projective input has common leg length strictly greater than $\arccos(1/3)$. The hypothesis on the product is equality on every spinor. Equality at a single chosen input or after Hopf projection gives a different condition.

`CERT` Does checking every native two-to-one gate identity on every input calibrate transport along longer paths? Give each gate the sign $\sigma\in\{-1,1\}$ obtained by multiplying the six imaginary signs of its left and right trigrams. Join the two instructions and their replacing gate by edges for every valid identity. Among all $64^2$ ordered gate pairs, the $640$ identities give two connected components, each containing $32$ gates and $320$ identities, one for each value of $\sigma$. To reproduce the count, multiply the quaternion pairs. For $H_a$ followed by $H_b$, compare $(L_bL_a,R_bR_a)$ with each native pair, allowing a simultaneous sign change. From any address the resulting edges reach precisely the addresses with the same sign.

`ARGUED` In the $\sigma=-1$ component replace every gate by $WHW^{-1}$ for one change of coordinates $W$, retaining the original calibration in the other component. Every identity still holds at every input because its three gates belong to a single component. For an explicit isometry take $W(q)=e^{ti}q,\ \tan t=1/10$. Gates $30030,14$ and their replacement $910$ all have $\sigma=1$, so the right-turn example with matching endpoints in this appendix gives the same readings under both calibrations. Now execute $1001,1,30,30030$ in chronological order. Its original product is the identity. The new product acts by left multiplication by

$$
K=\frac{9900-990i+2101j-810k}{10201}.
$$

Applying the four gates to the quaternion basis checks the product. For every unit input, the signed AXIOM-Ω score against the expected endpoint falls short of $1$ by $301/20402$. Repeating the mixed circuit $N$ times produces endpoint chord error $2|\sin(N\arccos(9900/10201)/2)|$. This mixed circuit supplies a calibration measurement independent of the table of two-to-one identities.

`ARGUED` Suppose every gate in the negative component has been recalibrated by the same left multiplication $W(q)=uq$ for a unit quaternion $u$. How many mixed circuits of this type determine whether the frame changes any gate action? For a unit body diagonal $n$, set $A=(1+\sqrt3\,n)/2$ and $B=uA\bar u$. In execution order choose the left and right factor pairs $(\bar A,A),(\bar A,\bar A),(A,\bar A),(A,A)$. The gate components alternate negative, positive, negative, positive. After recalibration the right factors still cancel, and the circuit acts by left multiplication by $K=ABA^{-1}B^{-1}$. Write $R(n)=un\bar u$. For any specified signed unit input the chord distance from the final spinor to the initial one is

$$
|K-1|=|AB-BA|=\tfrac32|n\times R(n)|.
$$

The last equality uses twice the cross product of the two imaginary parts. Exact closure thus says that $R$ preserves the unoriented diagonal, allowing an exchange of its two ends. The three native words below, read from left to right, correspond respectively to the directions $(1,1,1),(1,-1,-1),(-1,1,-1)$,

$$
(1001,1,30,30030),\qquad(105,2145,286,14),\qquad(110,910,273,33).
$$

If two words close, each unit axis maps to itself up to sign. Their inner product is $-1/3$, so its invariance forces the two signs to agree. Two positive signs give the identity rotation. Two negative signs give a half-turn about the common normal. For the first two axes take the normal $(0,1,-1)/\sqrt2$. The formula above gives return distance $\sqrt2$ on the third circuit at every unit input for this half-turn. If all three words close, the three independent axes must carry the same sign. Taking all signs negative would give determinant $-1$, so $R$ is the identity and $u=\pm1$. All gates then act as originally calibrated. Any two distinct body diagonals admit the half-turn just described, making three tests minimal within this family of four-gate commutators. The conclusion assumes the same left multiplication throughout the negative component and a full signed return reading.

`ARGUED` How tightly do three finite-precision return readings constrain a frame already calibrated near its reference? Suppose an independent calibration places the principal angle of $R$ in $\beta\in[0,\pi/2]$. Write $E$ for the largest signed spinor chord residual on the three circuits above. Over all rotations with this fixed angle,

$$
\min E=\tfrac12\sqrt{9-(1+2\cos\beta)^2}.
$$

For rotation axis $a$ and tested diagonal $n$, Rodrigues' formula gives $n\cdot Rn=\cos\beta+(1-\cos\beta)(a\cdot n)^2$. The three diagonal projectors sum to $(4/3)I-n_4n_4^\mathsf T$, where $n_4$ is the omitted unit body diagonal. In fact every $a$ has $|a\cdot n|\le1/\sqrt3$ on at least one tested line. To see why three larger projections are impossible, order the absolute coordinates of $a$ as $x\ge y\ge z\ge0$. The four unnormalized absolute diagonal projections are $x+y+z,x+y-z,x-y+z,|x-y-z|$. The last two are at most $x\le1$, so any three lines include a value at most $1$. Since $\cos\beta\ge0$, the corresponding circuit supplies the displayed lower bound. A rotation around any cube coordinate axis gives squared projection $1/3$ on every diagonal and attains it.

Let $\widehat E$ be the largest of the three reported residuals. If each reported residual has absolute measurement error at most $\delta$, then every true residual is at most $e=\widehat E+\delta$. For exact measurements take $\delta=0$. When $e\le\sqrt2$, the small-angle prior gives $\beta\le\arccos((\sqrt{9-4e^2}-1)/2)$. Its first-order term at small error is $\sqrt{2/3}\,e$. Large angles can reverse the axes. Rotating through $\pi$ about the omitted fourth body diagonal, for example, gives $n\cdot Rn=-7/9$ on all three tested lines and hence $E=2\sqrt2/3$. Using the small-angle inversion on this reading would underestimate the actual rotation.

`CERT` A bilateral frame $W(q)=uq\bar v$ on the negative component can make all three circuits appear to close on the same input. Take $u=i,v=j$ and keep the original calibration on the positive component. Multiplying the addressed gates gives net left and right factors $(j,j),(-j,-j),(j,j)$ for the three circuits in order. Each acts on every input by conjugation $q\mapsto jq\bar j$. On the ordered basis $1,i,j,k$ the outputs are $1,-i,j,-k$. Testing the two preparations $1,j$ passes every circuit. Adding input $i$ gives chord distance $2$ on each return.

`ARGUED` For arbitrary unit $u,v$ it suffices to test each circuit on three real-linearly independent signed unit inputs. A circuit is an orientation-preserving orthogonal transformation of real four-space. If it fixes three independent inputs, it must also act by the positive sign on their one-dimensional orthogonal complement. Hence the circuit is the identity. Let $K_L,K_R$ be its net left and right factors. Evaluation at $1$ gives $K_L=K_R$. The common factor must commute with every input, so it is $\pm1$.

Write $[A,B]=ABA^{-1}B^{-1}$. Multiplying the same four addressed gates gives $K_L=[A,uA\bar u]$ and $K_R=[A,v\bar A\bar v]$. Both factors have chord distance at most $3/2$ from $1$, since both imaginary parts in each commutator have length $\sqrt3/2$. The common factor must therefore be $+1$. Each trivial commutator requires the corresponding frame rotation to preserve the unoriented body diagonal. Applying the preceding diagonal criterion to the three circuits gives $u,v\in\{1,-1\}$, which restores the original action of every gate in the negative component.

`ARGUED` What uniform guarantee follows from finite-precision tests on a few inputs? Let the net action of a mixed circuit be an orientation-preserving linear isometry $T$ of real four-space. Measure the signed endpoint chord $\|Tq-q\|$ relative to an ideal return. If three mutually orthogonal unit inputs each give a chord at most $\delta$, then every unit input gives a chord at most $\min(2,\sqrt3\,\delta)$. Testing all four vectors of an orthonormal basis improves this to $\min(2,\sqrt2\,\delta)$. Both coefficients are optimal over the class of such isometries.

Decompose $T$ into rotations of two orthogonal planes. The singular values of $T-I$ on the planes are $a,a$ and $b,b$ with $0\le b\le a\le2$. The squared return chords of four orthonormal basis vectors sum to $2a^2+2b^2$. If the fourth direction is omitted, its contribution is at most $a^2$, leaving a sum of at least $a^2$ on the other three. With all four readings the sum is at least $2a^2$. This gives both guarantees. For three inputs $e_1,e_2,e_3$, rotate the plane spanned by $e_4$ and $(e_1+e_2+e_3)/\sqrt3$ while fixing its orthogonal complement. Each tested chord is exactly $a/\sqrt3$. For four inputs take the rotation plane spanned by $(e_1+e_2)/\sqrt2$ and $(e_3+e_4)/\sqrt2$. Each tested chord is then $a/\sqrt2$. These readings bound the action of a given circuit over its inputs. Attributing a discrepancy to a specific stage also requires a model of the gate sequence.

`ARGUED` In the model that recalibrates the negative component by one left multiplication, adding the fourth body diagonal gives an error bound at arbitrary rotation angles. Add the word $(78,462,385,65)$ to the three four-gate circuits above. For each word measure the return chord $d_j$ on any known signed unit spinor, and put $E^2=\sum_{j=1}^4 d_j^2/4$. Write $0\le\beta\le\pi$ for the spatial rotation angle of the frame and $t=1-\cos\beta$. Then

$$
3t-\tfrac43t^2\ \le E^2\le\ 3t-t^2 .
$$

Indeed, for unit rotation axis $v$ and unit body diagonal $n_j$, put $x_j=(v\cdot n_j)^2$. Rodrigues' formula gives $n_j\cdot Rn_j=1-t(1-x_j)$, and the four-gate commutator has chord $\tfrac32\sqrt{1-(n_j\cdot Rn_j)^2}$. Expanding over the four sign directions gives $\langle x_j\rangle=1/3$ and $\langle x_j^2\rangle=(3-2\sum_i v_i^4)/9$. The range of $\sum_i v_i^4$ is $[1/3,1]$. A body-diagonal rotation axis attains the lower bound and a coordinate axis attains the upper bound. Continuity as the axis moves realizes every mean square between the bounds.

In particular, suppose the reported root mean square of the four chords is $\widehat E$ and the root mean square reporting error is at most $\delta$. Put $e=\widehat E+\delta$. If $e<\sqrt{2/3}$, then even without a small-angle prior,

$$
1-\cos\beta\le\frac{9-\sqrt{81-48e^2}}8 .
$$

The lower envelope is a concave quadratic in $t$ and takes the value $2/3$ at $t=2$. At $e=\sqrt{2/3}$ a half-turn about a body diagonal attains this root mean square. Thus at the threshold the readings admit a large frame rotation that respects the original gate composition identities. Attributing the chords to a single left frame is the calibration assumption in this inversion.

`ARGUED` If both frames change, readings on different inputs can prevent cancellation between the two sides. For each of the four words above, measure return chords on the four signed spinors of a real orthonormal basis. Let $D$ be the root mean square of all $16$ chords. The fixed left and right frames have spatial angles $\beta_L,\beta_R\in[0,\pi]$ and act only on the negative component as above. If $D<\sqrt{2/3}$, then for $i=L,R$,

$$
1-\cos\beta_i\le\frac{9-\sqrt{81-48D^2}}8 .
$$

For noisy observations the reported root mean square plus an upper bound on the root mean square error may replace $D$, provided their sum stays below the threshold.

For word $j$ write $K_L,K_R$ for its commutator factors and put $a=\Re K_L,\ b=\Re K_R$. Each unit factor has chord at most $3/2$ from $1$, so $-1/8\le a,b\le1$. The map $q\mapsto K_L q\overline{K_R}$ has real trace $4ab$. Indeed, averaging conjugations over the quaternion basis $1,i,j,k$ cancels each imaginary component and retains the real part of the right factor. The mean squared chord on any real orthonormal basis is consequently exactly $2(1-ab)$.

In this scalar range $1-ab\ge(7/8)(1-a)$, and the inequality holds upon exchanging the sides. Write $E_i$ for the four-word root mean square with only side $i$ present. Then $D^2\ge(7/8)E_i^2$. If both real parts are nonnegative in every word, then $ab\le\min(a,b)$, so $D^2\ge E_i^2$. The preceding one-sided angle bound now applies to each side. A half-turn about a body diagonal on one side with the other side fixed attains $D=\sqrt{2/3}$.

`CERT` Why must all real parts be nonnegative below the threshold? Suppose one side has a nonpositive real part on some word. Let $x$ be the squared projection of its rotation axis $v$ on the corresponding diagonal and put $t=1-\cos\beta_i$. The commutator formula gives $|1-t(1-x)|\le1/3$. The reproducible bound below gives $E_i^2>16/21$ on this region, hence $D^2>2/3$.

Put $K=\sum_l v_l^4$. The four-diagonal average gives $E_i^2=3t-(3-K)t^2/2$. Coordinate signs can be chosen to align the chosen diagonal with $(1,1,1)$, and the axis can be written $v_l=\sqrt{x/3}+b_l$, with $\sum_l b_l=0$ and $\sum_l b_l^2=1-x$. On this plane $\sum_l b_l^4=(1-x)^2/2$ and $|\sum_l b_l^3|\le(1-x)^{3/2}/\sqrt6$, with equality in the latter bound when two components coincide. Hence

$$
K\ge \max\left\{1/3,\ x^2/3+2x(1-x)+(1-x)^2/2-\sqrt{8x(1-x)^3}/3\right\}.
$$

Start with the $(t,x)$ rectangle $[0,2]\times[0,1]$. Discard a rectangle if the range of $1-t(1-x)$ misses $[-1/3,1/3]$. On the remaining rectangles bound $K$ below by lower endpoints of its positive terms, using upper endpoints of the positive factors under the radical and rounding the square root up to a multiple of $10^{-7}$. For $2x(1-x)$ take the smaller endpoint value. Substitute the lower bound for $K$ in $E_i^2$. Concavity in $t$ leaves just the two endpoints to check. If the lower bound does not yet exceed $16/21$, bisect both coordinates. All $39$ retained terminal rectangles have lower bound greater than $16/21$.

`ARGUED` What do the return tests guarantee along a longer gate path? Keep the common bilateral frame $W$ and suppose the preceding error-adjusted root mean square bound is $e<\sqrt{2/3}$, giving $\beta_L,\beta_R\le B$. For a specified word let $m$ be its number of maximal consecutive runs of negative-component gates. On every signed unit input the chord between the ideal and recalibrated endpoints is at most

$$
\min\{2,\ 4m\sin(B/2)\}.
$$

Within each negative run the intermediate factors $W^{-1}W$ cancel. Its ideal product $P$ becomes $WPW^{-1}$. Choose the signs of the quaternion lifts so their spinor angles are $\beta_L/2,\beta_R/2$. Changing the overall sign of $W$ preserves conjugation. The spherical distance through which $W$ moves any unit input is at most the sum of these angles, giving $\|W-I\|_{\rm op}\le2\sin((\beta_L+\beta_R)/4)$. Each run contributes operator error at most $2\|W-I\|_{\rm op}$, and the other gates act isometrically. Replacing the $m$ runs successively and applying the triangle inequality gives the bound.

For words of unrestricted length, every positive calibration tolerance admits paths ending arbitrarily near the antipode of their ideal endpoint. Fix the right frame and take the left lift proportional to the rational quaternion $(n,1,0,0)$ for positive integers $n$ tending to infinity. All $16$ return errors tend uniformly to zero. The first mixed word $(1001,1,30,30030)$ acts by left multiplication by a unit quaternion $K_n$. Its coordinates are rational since the inner conjugation divides only by $n^2+1$. For sufficiently large finite $n$ the small nonzero coordinate-axis rotation moves the chosen body diagonal off its line. Hence $K_n\ne1$, while $\Re K_n\to1$.

Put $\alpha_n=\arccos(\Re K_n)$. For sufficiently large $n$ one has $1<2\Re K_n<2$. If $\alpha_n/(2\pi)$ were rational, then $2\cos\alpha_n$, the sum of a root of unity and its inverse, would be a rational algebraic integer and hence an integer. The displayed interval excludes this. Repeating the word therefore gives phases dense on the circle. Some repetition counts $N$ make the signed endpoint chord $2|\sin(N\alpha_n/2)|$ arbitrarily close to $2$. All repetitions use the same fixed frame. This exhibits the distinction between finite return accuracy and transport along paths of unbounded length.

`ARGUED` If an individual gate can take zero time on some inputs, does a finite clock budget still bound the number of negative runs? Consider an ideal native-gate path on which each step has signed overlap $h>0$ and costs $-K\log h$ for $K>0$. At every unit spinor joining consecutive gates of opposite components, the combined time of those two steps is at least

$$
\tau_*=-2K\log\left(\frac{1+2\sqrt2}{4}\right)>0 .
$$

The bound is attained. On any path of total clock time at most $T$, the number of maximal negative runs satisfies $m\le1+\lfloor T/\tau_*\rfloor$. For each negative run after the first, pair its first gate with the immediately preceding positive gate. These pairs use disjoint steps. Inserting this bound on $m$ into the preceding finite-word estimate controls the signed endpoint chord by the clock budget and frame error. The budget counts the ideal time of every native gate along the path.

To minimize the cost of two steps, let $q$ be the spinor at their junction. Write $n_j,m_j$ for the left and right unit body diagonals of gate $j$, with $j=1,2$. The first step ending at $q$ has the same overlap as its inverse starting there. Both overlaps thus take the form $h_j=(1+3n_j\cdot R_q m_j)/4$, where $R_q$ is spatial conjugation by $q$. Let $\alpha$ be the angle between the two left axes and $\beta$ that between the two right axes. Resolving each pair into its sum and difference gives orthogonal directions within each pair. Cauchy's inequality yields

$$
n_1\cdot R_qm_1+n_2\cdot R_qm_2\le2\cos((\alpha-\beta)/2).
$$

A rotation taking the unit sum and difference directions of the right pair to their respective left counterparts makes both dot products equal to that upper average. Parallel degeneracies follow by continuity. The product of positive overlaps is bounded by their squared arithmetic mean.

Let $d_L,d_R$ be the respective Hamming distances between the left and right trigram sign vectors. The angle is $\arccos(1-2d/3)$ for $d=0,1,2,3$. Opposite gate components make $d_L+d_R$ odd. The smallest allowed separation of these angles occurs at distances $1,2$ and equals $2\arcsin(1/3)$. The greatest mean overlap is thus $(1+2\sqrt2)/4$, with equal overlaps attainable. For example, gate $30030$ followed by $195$ has distances $1,2$, and the alignment of the two axis pairs above gives an attaining junction spinor. Interpreting a gate sequence as a physical path with these ideal times also requires calibration of the clock scale and accessible spinor preparations.

`ARGUED` The clock budget can also be measured along the recalibrated path itself. Let the actual left and right spatial frame angles be $\beta_L,\beta_R$, and put $s=\beta_L+\beta_R$ and $\Delta=2\arcsin(1/3)$. All negative-component gates share these frames while positive gates retain their reference calibration. When $s<\Delta$, every two consecutive gates of opposite components cost at least

$$
\tau_{\rm pair}\ge -2K\log\left[\frac{1+3\cos((\Delta-s)/2)}4\right]>0
$$

along the actual path. If each angle is bounded by $B$ and $2B<\Delta$, one may replace $s$ by $2B$ on the right. The preceding bounds on negative runs and endpoint error then apply using an upper bound on the total time reported by the recalibrated clock.

In each left axis pair exactly one axis rotates, so its included angle changes by at most $\beta_L$. The same holds on the right. The absolute difference between the two included angles therefore remains at least $\Delta-s$. Applying the sum and difference axis calculation at the actual junction gives the bound. The lower bound is attained when only the two frame angles are prescribed. For addresses $30030,195$ the left reference pair has smaller angle than the right pair. Rotate the negative gate's left axis outward in its pair plane by $\beta_L$ and its right axis inward in its pair plane by $\beta_R$. The resulting angle difference is $\Delta-s$. Choose the junction spinor to align the respective sum and difference axes.

At $s=\Delta$ the two included angles agree and the same junction spinor is fixed by each gate. Arbitrarily many alternating applications of these two gates have zero total measured clock time and can contain arbitrarily many negative runs. This gives the critical total frame angle for a positive uniform switch cost. For the preceding four-loop root mean square test put $t_*=1-2\sqrt2/3$ and $e_*=\sqrt{3t_*-4t_*^2/3}$. If the true signed root mean square is bounded by $e<e_*$, the angle inversion above gives $B<\Delta/2$. Independent return calibration can thus test the condition required to bound the run count with measured clock time.

`CERT` At the critical frame angle, how far can zero-time alternating gates carry the signed endpoint from its ideal transport? Start at $q=(3-i-j-k)/\sqrt{12}$ and apply gates $30030,195$ in order, repeating the pair six times. The positive gate $30030$ fixes $q$ under both calibrations. For the negative gate $195$, the reference left and right unit axes are $p=(-1,1,1)/\sqrt3$ and $m=(-1,-1,1)/\sqrt3$. Direct conjugation gives

$$
R_qm=p'=(-5,1,1)/(3\sqrt3),\qquad p\cdot p'=7/9=\cos\Delta .
$$

On the negative component use the left frame rotation taking $p$ to $p'$ along the shorter great-circle arc, and keep the right frame fixed. Its angle is exactly $\Delta$. The new left axis is the image of the right axis under $q$, so this gate fixes $q$ as well. Every implemented overlap is $1$, giving zero total logarithmic clock time over all twelve steps.

In the reference calibration one application of the pair has left and right factors $L=A_{195}A_{30030}$ and $R=B_{195}B_{30030}$, where $A_j,B_j$ are the left and right trigrams of address $j$. Their real parts are $0,1/2$ respectively, so $L^6=-1,\ R^6=1$. The ideal program acts as the negative identity on every signed input, while the implemented program stays at the specified $q$. The final chord is $2$. A detector of real rays sees the original ray after twelve steps. Measuring after the sixth step instead gives inner product $0$ between the reference state $L^3q\overline{R^3}$ and the implemented state $q$, so the two rays are already orthogonal. This example uses a preparable input, a common left frame drift, and the positive-overlap logarithmic clock.

`CERT` If each reference step must also have positive overlap, which zero-time programs in the preceding example permit a comparison of both clocks? Keep $q=(3-i-j-k)/\sqrt{12}$ and use the unit lift $u=(4-j+k)/\sqrt{18}$ for the left frame on the negative component. It rotates $p$ to $p'$ with angle cosine $7/9$. For this fixed input, among all programs with exactly zero implemented clock time and well-defined reference clock time, the greatest chord between reference and implemented endpoints is exactly $1$.

The enumeration can be reproduced entirely with rational quaternions. Every implemented step has nonnegative cost, so zero total cost requires each step to fix $q$. For all $64$ addresses $j$ take the trigram pairs $(A_j,B_j)$, replacing the left factor by $uA_j\bar u$ on the negative component. Direct evaluation gives exactly the fixing addresses $1,154,195,30030$. On the reference side start at $q$ and try each of these four unmodified gates from every visited state $x$, retaining $y=A_jx\overline{B_j}$ only if $x\cdot y>0$. Stop when no new state appears. The integer representative $(3,-1,-1,-1)$ of the initial state can be used throughout, dividing dot products by $12$ at the end.

The closure contains $17$ reference states. Their dots with $q$ are $1$ for $1$ state, $5/6$ for $6$, $2/3$ for $6$, and $1/2$ for $4$. The greatest squared chord $2(1-q\cdot x)$ is therefore $1$. The word $(154,1,154)$ attains the maximum, with successive reference overlaps $5/6,2/3,1/2$. The implemented state stays at $q$, while the reference clock accumulates $K\log(18/5)$. This compares the paths and readings obtained by executing the same instructions under the two calibrations.

`ARGUED` How well does the unit-chord bound survive arbitrarily many steps with preparation uncertainty? Keep the critical frame above and start both calibrations at the same signed unit input $y$, with $\|y-q\|\le\delta$. Let $T_{\rm imp},T_{\rm ref}$ be the permitted total logarithmic clock budgets under the two calibrations. If

$$
e^{-T_{\rm imp}/K}>2/3+2\delta,\qquad e^{-T_{\rm ref}/K}>2\delta ,
$$

then the endpoint chord of every word admissible under both clocks and budgets is at most $1+2\delta$.

Evaluating the $64$ recalibrated gates at $q$ gives only the signed overlaps $1,2/3,0,-1/3$. Exactly four gates fix $q$. While those gates are used, the implemented state stays within $\delta$ of $q$. For any linear isometry $H$ the overlap function $x\mapsto x\cdot Hx$ changes by at most $2\|x-x'\|$ on the unit sphere. Hence the first gate that does not fix $q$ would have overlap at most $2/3+2\delta$ and would exceed the implemented budget on that step alone. Now execute the same reference word from both $q$ and $y$. Their pointwise distance stays at $\|y-q\|$. Each accepted reference overlap from the prepared state is at least $e^{-T_{\rm ref}/K}$, so the reference path from $q$ has strictly positive overlaps throughout. Its endpoint belongs to the preceding list of $17$ states and lies within chord $1$ of $q$. Two triangle inequalities give the stated bound, regardless of word length.

For example, take $\delta=0.01$, $T_{\rm imp}=0.3K$ and $T_{\rm ref}=2K$. The word $(154,1,154)$ is admissible for every such preparation. Its implemented step chords are at most $2\delta$, so its total implemented time is at most $-3K\log(1-2\delta^2)<0.00061K$. Its reference overlaps are at least $5/6-2\delta,2/3-2\delta,1/2-2\delta$, respectively, and its reference time is below $2K$. This word gives endpoint discrepancy at least $0.98$, while every word satisfying both budgets gives discrepancy at most $1.02$.

`CERT` Can the words that stand still on one side test equal timing for a direct step and two orthogonal steps? Return to the exact preparation $q$ and the critical frame above. From any of the $17$ reachable reference states take two consecutive positive-overlap native steps $x\to y\to z$ of nonzero length, requiring the implemented state to stay at $q$. Let $h=x\cdot y,\ k=y\cdot z,\ g=x\cdot z$. At $y$ the unit tangents toward $x$ and $z$ make an angle $\phi$ satisfying

$$
\cos^2\phi=\frac{(g-hk)^2}{(1-h^2)(1-k^2)}\ge\frac1{55}.
$$

Every nondegenerate reference junction in this finite graph thus lies at least $\arcsin(1/\sqrt{55})$ from a right angle. Equal logarithmic time for the two steps and the direct path timed by endpoint overlap would require $g=hk>0$. The lower bound excludes that equality here.

For a replay try each ordered pair of the four fixing addresses from each of the $17$ states and retain $0<h,k<1$. This yields $188$ address-labeled two-step instances. Evaluating the squared ratio above in rational arithmetic gives minimum $1/55$. For example, reach $x$ by first executing $154$ from $q$, then take $154,1$ as the measured steps. These give $h=5/6,\ k=2/3,\ g=1/2$ and attain the bound. If all three reported overlaps have absolute error strictly below $1/54$, clip them to $[-1,1]$. The reported $g-hk$ then has the correct sign. Across these $188$ instances the least $|g-hk|$ is $1/18$, while the combined error in the product and the endpoint overlap is at most three times the individual error bound.

`ARGUED` How much calibration error permits a switch between opposite components to cost zero clock time? Let $D_{\rm crit}$ be the infimum of the root mean square of the $16$ return chords over common bilateral calibrations that allow two opposite-component gates to fix the same signed spinor. Put $t=1-2\sqrt2/3$, $P(Z)=3Z-13Z^2/6$, and $a(x)=1-9[1-(1-t(1-x))^2]/8$. Then

$$
0.56106<\sqrt{P(2t)}\le D_{\rm crit}\le\sqrt{2-a(0)^2-a(2/3)^2}<0.56351 .
$$

Consequently a root mean square error bound of $1/2$ guarantees a uniform positive time floor for adjacent opposite-component gates when the clock follows the implemented path. The minimum inside the bracket remains open.

On either side set $z=1-\cos\beta$ and $x=(n\cdot v)^2$, averaging over the four body diagonals. The commutator real part $b$ satisfies $1-b=9[2z(1-x)-z^2(1-x)^2]/8$. The moments $\langle x\rangle=1/3,\ \langle x^2\rangle\le7/27$ give $\langle b\rangle\le1-3z/2+2z^2/3$ and $\langle(1-b)^2\rangle\le3z^2$. For a true reading $D<0.57$, the preceding single-side angle inversion gives $z_L,z_R<1/8$. Expand $D^2=2(1-\langle b_Lb_R\rangle)$, apply Cauchy's inequality to the product of the two deficits, and use $z_Lz_R\le Z^2/4$. This yields $D^2\ge P(Z)$ with $Z=z_L+z_R$. This polynomial increases on $[0,1/4]$. A common fixed spinor requires $\beta_L+\beta_R\ge\Delta$, so concavity of cosine gives $Z\ge2t$.

For the upper bound take gates $30030,78$. On both sides of the negative component rotate about $(-1,1,0)/\sqrt2$ through $\Delta/2$. The original left imaginary axis vector $(1,1,-1)$ of gate $78$ becomes $(1,1,-2)/\sqrt2$, and the right vector is its negative. Both are perpendicular to $(1,1,1)$, so conjugation by the pure spinor $(i+j+k)/\sqrt3$ carries the right axis to the left and fixes the axis of gate $30030$. Both gates therefore fix this spinor. Half of the four calibration diagonals have $x=0$ and half have $x=2/3$. The identical rotations make the left and right real parts agree term by term, giving the root mean square in the upper bound.

`CERT` Can a native single gate and a nondegenerate exact right turn both stand still under a different calibration? Take the unit spinor $r=(i+j)/\sqrt2$ and the unit input $p$ of the earlier integer right turn, with homogeneous coordinates $(-109,25,63,-13)$. Put $q=rp$. Conjugation $v\mapsto rv\bar r$ interchanges the first two imaginary coordinates and negates the third. Apply this conjugation to the left factor of each original gate, retaining its right factor. The gates $30030,14,910$ become the negative-component native addresses $6006,105,273$, respectively. Left multiplication by $r$ intertwines the original and new actions isometrically. Thus $6006$ followed by $105$ and the single gate $273$ act identically on every signed input.

Starting at $q$, the two successive reference overlaps and the direct overlap of the new gates are

$$
h=54/73,\qquad k=50/57,\qquad g=900/1387=hk.
$$

The broken route has an exact right angle at its junction, and each route takes time $K\log(1387/900)$. Now conjugate every negative-component left factor by the same $u=q\bar r$. For these three gates, if $B$ is the right factor then the reference left factor is $rB\bar r$, making the implemented left factor $qB\bar q$. Each implemented gate fixes $q$, so each route takes zero time. Both calibrations satisfy equality of the one-step and two-step endpoints and equality of their times. The AXIOM-Ω comparison of the terminal spinor with an independently prepared initial state, $(1+g)/2$ in the reference calibration, reads $2287/2774$ there and $1$ in the implemented calibration. This absolute reading detects the shared calibration change missed by the relative route comparison.

`ARGUED` Which preparations can stand still for this pair of gates under one fixed calibration? Let unit spinors $u,v$ conjugate the negative-component left and right factors respectively. The two distinct gates above both fix the input $q$ exactly when

$$
q=\pm u r\bar v .
$$

Indeed, $\bar v\bar q u r$ must commute with both right trigram factors. Their imaginary axes are nonparallel, so quaternion commutation forces this unit spinor to be real. Substitution gives the converse. Thus one fixed calibration allows only this antipodal pair of stationary preparations. Repeating the experiment on a second independently prepared real ray distinct from the first tests the common-stationarity assumption.

Let $\beta(w)=2\arccos|\Re w|$ be the principal spatial angle of a unit spinor. The minimum total angle $\beta(u)+\beta(v)$ needed to make a specified $q$ stationary is exactly $\beta(q\bar r)$, and the minimum of $\max(\beta(u),\beta(v))$ is half that value. The spatial rotation of $q\bar r$ factors as the rotation of $u$ times that of $r\bar v\bar r$. The triangle inequality for rotation distance gives the lower bound. Splitting a shortest axis-angle rotation into two halves about its axis and assigning them to $u$ and $r\bar v\bar r$ attains equality.

Let $a$ be the common leg angle in the [real equal-leg right-turn family](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-octant-orthogonal-routes), and set $s=\cos a$. Here $q=rp_s$ and $\Re p_s=\sqrt{s(1+s)/2}$, so

$$
\beta(q\bar r)=2\arccos\sqrt{s(1+s)/2}\sim\sqrt3\,a .
$$

At every positive scale a calibration makes the implemented time vanish for both routes, and the minimum total angle of that calibration tends to zero with the arcs. The reference logarithmic clock reads $-2K\log s\sim Ka^2$ on both routes. Requiring common calibration across scales makes the stationary-input criterion directly testable with distinct preparations.

`ARGUED` Can a change of viewing angle completely hide motion along the reference right turn? On independent repetitions of the same preparation observe the junction $y$ and endpoint $z$ separately. Fix one unit imaginary quaternion $n$ as the common Hopf axis of the two readings and measure the Euclidean chord from $P_n(x)=xn\bar x$ to the initial reading $P_n(q)$. Put $h=q\cdot y,\ k=y\cdot z,\ g=q\cdot z=hk$, with $0<h,k<1$. Write $v=\operatorname{Im}(\bar q y),\ w=\operatorname{Im}(\bar q z)$. Even the common axis that best hides motion gives the following exact value for the larger of the two chords:

$$
\min_{|n|=1}\max_{x\in\{y,z\}}\|P_n(x)-P_n(q)\|
=\frac{2|v\times w|}{|v+w|}
=\frac{2\sqrt{(1-h^2)(1-k^2)}}{\sqrt{(1-h^2)(1+2k)+1-g^2}} .
$$

Both chords vanish in the stationary implementation above. If the viewing axis can be chosen afresh each time, axes along $v,w$ hide the respective displacements individually.

The chords are $2|v\times n|,2|w\times n|$. Here $v\cdot w=k-hg=k(1-h^2)>0$ and the squared cross product is $(1-h^2)(1-k^2)$. Projecting the axis into the plane of $v,w$ and normalizing increases the absolute axial projections, so it suffices to consider unoriented lines in that plane. The two vectors enclose an acute angle. For an axis to approach both lines within a given chord error, the two allowed angular widths must together cover the shorter intervening angle. At the minimum error the two widths just meet, at $n=(v+w)/|v+w|$, where the two cross products have equal length. For the integer example the squared minimum is $33782/147747$. For equal real leg angles $a$ and $s=\cos a$ the minimum is $2\sqrt{(1-s^2)/(2+2s+s^2)}\sim2a/\sqrt5$. This gives the angular resolution scale for distinguishing the moving and stationary paths with a common viewing axis.

`MODEL` For the integer right-turn preparation, can a zero-spectrum detector register motion without knowing the direction of the Hopf axis? Fix one common axis before each record, choose the junction or endpoint with equal probability, and obtain its projected chord $d$. The choice is independent of the axis and spectral draw. Assume an ideal detector with conditional click probability $[1-\cos(b\Gamma d)]/2$ for a signed ordinate $\Gamma$, with calibrated gain $b=0.22226$. Either vertex of the stationary implementation gives $d=0$. On the reference route the preceding bound puts at least one vertex in the range

$$
\sqrt{33782/147747}\ \le d\le 2\sqrt{1-(900/1387)^2}.
$$

The upper bound follows from $2|w|$ since the terminal displacement has the larger imaginary norm of the two.

`CERT` Under classical RH and the same centered Poisson preparation of width $1/2$, the first zero pair has mass exceeding $0.216$. Enclose its positive ordinate in $14.134725142\pm0.000000003$. Throughout the chord interval, $1-\cos(b|\Gamma|d)>0.93$. The phase interval contains $\pi$ and lies in $(0,2\pi)$, so only its two endpoints need to be checked. The remaining zeros and the other vertex all contribute nonnegative click probabilities. Hence the reference click probability per record is at least $0.216\times0.93/4>0.05$, uniformly in the fixed axis. Over $90$ independent records the reference probability of missing every click is below $0.01$. The ideal stationary route always gives zero clicks. The gain, phase coupling to a measured chord, and zero detector background are observation assumptions.

`MODEL` If the signed endpoints agree exactly in both calibrations, can the zero-spectrum clock distinguish their elapsed times? Return to the experiment with $17$ reachable reference states. Prepare $q=(3-i-j-k)/\sqrt{12}$, use the unit lift $u=(4-j+k)/\sqrt{18}$ for the negative component's left frame, and retain the reference right frame. In each block choose one of the following four-step programs with equal probabilities: $(30030,30030,30030,30030)$, $(195,154,30030,30030)$, or $(195,1,30030,154)$. Every block returns to $q$ in both calibrations with positive overlap at every step. Its implemented time is zero. In the reference calibration the three times in units of $K$ are $0,A,A+B$, where

$$
A=2\log(6/5),\qquad B=2\log(3/2).
$$

The nontrivial overlaps in the last two programs are $5/6,5/6$ and $5/6,2/3,2/3,5/6$, respectively. Set the phase gain in these time units and couple the difference of the accumulated reference and implemented times to the spectral readout.

Under classical RH, draw one signed ordinate $\Gamma$ per preparation from the full centered Poisson spectrum of width $1/2$. Share it across all $n$ blocks within the preparation. The block choices are independent of each other and of the ordinate. Conditional on $\Gamma=\gamma$ the mean phase factor is $m(\gamma)^n$, where

$$
m(\gamma)=[1+e^{i\gamma A}+e^{i\gamma(A+B)}]/3 .
$$

`ARGUED` Every nonzero real $\gamma$ satisfies $|m(\gamma)|<1$. Otherwise both $\gamma A$ and $\gamma B$ would be integer multiples of $2\pi$. This requires rational $A/B$, yet $(6/5)^u=(3/2)^v$ is impossible for positive integers $u,v$ since the prime factor $5$ appears only on the left. Dominated convergence gives $\mathbb E[m(\Gamma)^n]\to0$. Coupling only the implemented zero time to the same phase gives a reading of $1$ throughout. The chosen clocks therefore have distinguishable spectral responses even on paths with identical endpoints.

`CERT` Already at $n=100$ one has $|\mathbb E[m(\Gamma)^{100}]|<0.0081$. To reproduce the bound, enclose each of the first $100000$ positive tabulated ordinates $g$ in $g\pm0.000000003$ and use the lower conjugate-pair mass $w_g=[0.023096(1/4+(g+0.000000003)^2)]^{-1}$. Apply interval cosines to $|m(\gamma)|^2=[3+2\cos(\gamma A)+2\cos(\gamma B)+2\cos(\gamma(A+B))]/9$, and let $U_g$ be its upper bound capped at $1$. Then $1-\sum_g w_g(1-U_g^{50})<0.0081$, assigning modulus $1$ to all unallocated mass. This bounds the expectation in the ideal preparation. [Tabulated heights and accuracy](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

`CERT` How much delay drift can the closed-route experiment tolerate? Suppose the three possible reference delays in each four-gate block differ from their nominal values by at most $0.0001$ in units of $K$. Calibrations may vary between blocks. Conditional on the ordinate and the preassigned calibrations, the program choices remain uniform and independent. The calibrations do not adapt to the realized program history. Since $|e^{ix}-e^{iy}|\le |x-y|$, the conditional mean in block $j$ satisfies

$$
|m_j(\gamma)|\le \min(1,|m(\gamma)|+0.0001|\gamma|).
$$

Taking the product over $100$ blocks and averaging over the ordinate bounds the modulus of the reference phase factor below $0.030$. The first $10000$ ordinate pairs in the preceding table suffice. With the same lower masses and $U_g$, replace $U_g^{50}$ by $\min(1,\sqrt{U_g}+0.0001(g+0.000000003))^{100}$ and assign modulus $1$ to all unallocated mass. The delay error here includes the gain conversion from logarithmic clock units.

`MODEL` Feed the phase $\varphi$ of each preparation to a binary detector with click probability $[1-v\cos\varphi]/2$. Its contrast obeys $0.9\le v\le1$ and is independent of the ordinate and word within the preparation. Suppose the zero-input channel delivers exactly zero phase. Its click probability is at most $0.05$. Under the stated drift the reference-delay channel clicks with probability at least $(1-0.030)/2>0.45$. Take $40$ independent preparations and select the reference channel on at least $8$ clicks. Binomial tails at the worst-case probabilities $0.05$ and $0.45$ give a false reference probability below $0.00072$ and a false zero-input probability below $0.00025$. Each preparation supplies just one bit. These error rates depend on the contrast and independence assumptions.

`CERT` How many prime phases can equal-length instruction words resolve independently at the critical preparation? Enumerating all positive-overlap edges from the preceding $17$ reference states with the four implemented fixing gates gives possible overlaps $1,5/6,2/3,1/2$. Hence every admissible reference time divided by $K$ is an integer linear combination of $\log2,\log3,\log5$. The following four closed reference programs each use seven native gates. The table lists the required instructions, padded after return to $q$ by address $1$ to the common length. Every implemented gate fixes $q$.

| Program | Addresses in execution order | $\exp(T/K)$ |
| --- | --- | --- |
| $W_0$ | $154,154,154$ | $216/125$ |
| $W_1$ | $154,1,1,1,195$ | $243/50$ |
| $W_2$ | $154,1,154,195,30030,195$ | $324/25$ |
| $W_3$ | $154,1,154,154,154,30030,195$ | $648/25$ |

Relative to $W_0$, the prime-exponent differences of the last three rows are $(-4,2,1),(-1,1,1),(0,1,1)$ in the column order $2,3,5$. The integer matrix has determinant of magnitude $1$. Thus the additive group generated by equal-instruction-count closed time differences is precisely $\mathbb Z\log2+\mathbb Z\log3+\mathbb Z\log5$, where the group permits differences and integer combinations of recorded times.

`MODEL` Suppose all four unit phases use the same ordinate $\gamma$, common phase gain and common unknown additive phase offset, with both cosine and sine available. For $j=1,2,3$ let $P_j$ be the oriented phase ratio of $W_j$ to $W_0$. In phase units normalized by $K$,

$$
e^{i\gamma\log2}=P_3/P_2,\qquad
e^{i\gamma\log3}=P_1P_2^{-4}P_3^3,\qquad
e^{i\gamma\log5}=P_1^{-1}P_2^4P_3^{-2}.
$$

The common offset cancels in each ratio. If each input ratio has angular error at most $\epsilon$, the three output circle distances are bounded by $2\epsilon,8\epsilon,7\epsilon$, respectively, from the sum of absolute exponents in each formula. The same calculation applies preparation by preparation to a shared Riemann zero ordinate. Averaging separately over different ordinates changes the readout model.

`CERT` Why use seven gates? At the fixed input and critical calibration above, require zero implemented time, positive reference overlap at each step and return to the same signed reference input. Seven steps are the shortest common length that generates all three prime exponents. Let $n$ be the nonnegative integer instruction count. At $n=1,2,3,4,5,6,7$ the respective numbers of distinct closed exponent vectors are $1,2,3,5,8,13,21$. At $n=6$ every vector $(v_2,v_3,v_5)$ has even $v_2+v_3$, and their generated sublattice has index exactly $2$. If the three unit prime phases are independent unknowns, multiplying the first two by $-1$ simultaneously preserves the phase of every path. This ambiguity applies to free prime phases. Restriction to a known set of ordinates adds a separate input.

To reproduce the counts, start from $(q,(0,0,0))$. At each stored pair $(x,v)$ try the four implemented fixing addresses. If the reference gate takes $x$ to $y$ with $h=x\cdot y>0$, add $(y,v+e_h)$ to the next layer and remove duplicates. For $h=1,5/6,2/3,1/2$, respectively, the increments $e_h$ are $(0,0,0),(1,1,-1),(-1,1,0),(1,0,0)$. In each layer retain the exponent rows with $y=q$ and take the greatest common divisor of the absolute three-row determinants. All determinants vanish through the fifth layer. The sixth and seventh layers give greatest common divisors $2,1$, respectively. At full rank this is the index of the generated sublattice, as also follows by integer row and column reduction. Address $1$ gives the zero vector at any length, so differences at the same length generate the same lattice. The four seven-step programs above realize an explicit inverse at the minimum length.

`CERT` If each word directly reports a unit phase with a common offset, which words minimize angular error amplification? Keep seven gates and four phase readings, each with circle distance error at most $\epsilon$. In order, the four complete words below give readings $Q_0,Q_1,Q_2,Q_3$.

$$
\begin{aligned}
&(1,1,1,1,154,154,154),\\
&(1,154,1,154,195,30030,195),\\
&(154,1,1,154,195,1,195),\\
&(154,1,154,154,154,30030,195).
\end{aligned}
$$

Their exponent vectors are $(3,3,-3),(2,4,-2),(1,5,-2),(3,4,-2)$. The phases for primes $2,3,5$ are respectively $Q_3/Q_1,\ Q_2Q_3/Q_1^2,\ Q_1^2/(Q_0Q_2)$. The exponents in each expression sum to zero, canceling the shared offset. The three circle distances are bounded respectively by $2\epsilon,4\epsilon,4\epsilon$.

The worst local amplification factor $4$ is the smallest possible under these constraints. For a replay enumerate all $5985$ four-element subsets of the $21$ closed exponent vectors above. Subtract the first selected row from the others. Retain the subsets whose difference determinant has magnitude $1$, exactly those allowing globally unique recovery for arbitrary independent unit phases and a common offset. For each row $r$ of the integer inverse the exponents on the four raw readings are $(-\sum r_j,r)$. Take the sum of their absolute values, then the maximum over the three rows. Four subsets attain the minimum $4$. For sufficiently small independent angular errors the signs of a worst row realize this local amplification.

`ARGUED` Which preparations can test the bilateral frame if the detector compares only real spinor rays $[q]=\{q,-q\}$? Use three independently calibrated states

$$
x_1=1,\qquad x_2=(1+i+j+k)/2,\qquad x_3=(1+i-j-k)/2 .
$$

In the reference frame the last two are the images of $1$ under native addresses $165,10010$, respectively. Their relative rays must be known independently of the frame under test. The three vectors are linearly independent, and $\langle x_1,x_2\rangle=\langle x_1,x_3\rangle=1/2$. If the real action $T\in SO(4)$ of a mixed loop fixes each ray, write $Tx_j=s_jx_j$. Orthogonality forces all three signs $s_j$ to agree. On the complement of their three-dimensional span the sign must also agree because $\det T=1$. Thus $T=I$ or $T=-I$.

The negative identity is impossible for the four-gate commutators here. If $K_L q\overline{K_R}=-q$ for every $q$, then $q=1$ gives $K_L=-K_R$. Using all quaternions forces the factors to be real scalars of opposite sign. One has chord $2$ from $1$, exceeding the native commutator bound $3/2$. Hence passing one loop on all three projective preparations forces an identity return on every signed input. Passing the mixed loops about the three distinct body diagonals above then constrains both fixed frames by the preceding commutator criterion. In contrast, all four orthogonal basis rays $[1],[i],[j],[k]$ are insensitive to the sign reversals of the explicit native loop $q\mapsto jq\bar j$ above.

At finite precision there is also a sign consistency test. Suppose each projective chord $\min_{s=\pm1}\|Tx_j-sx_j\|$ is at most $\eta<1/2$, and take the nearest signs. The triangle inequality for inner products of unit vectors gives $|\langle Tx_1,Tx_j\rangle-s_1s_j\langle x_1,x_j\rangle|\le2\eta$. For $j=2,3$, opposite signs would make the left side equal to $1$. Thus the three signs still agree inside this error window. This finite-error conclusion synchronizes the signs. Quantitative angle recovery also depends on the sizes of the measured returns.

`ARGUED` The same three projective inputs also give a quantitative signed return bound. Suppose their true projective chords on one word are all at most $\eta$. For noisy reports one can use the largest reported value plus the absolute error bound per reading as $\eta$. Write $\lambda=1-1/\sqrt2$ and $C=\sqrt{3/\lambda}$. If $\eta<\sqrt{7\lambda/12}$, then the return chord on every signed unit input is at most $C\eta$.

The Gram matrix of the three preparations has diagonal entries $1$. The first preparation has inner product $1/2$ with each of the others, which are mutually orthogonal. Its smallest eigenvalue is $\lambda$. The prescribed $\eta$ is below $1/2$, so the nearest signs have a common value $s$. Let $U$ be their span, $\Pi_U$ its orthogonal projection, and $A=T-sI$. Since $\sum_j x_jx_j^\mathsf T\ge\lambda\Pi_U$,

$$
3\eta^2\ge\sum_j\|Ax_j\|^2\ge\lambda\,\operatorname{tr}(\Pi_U A^\mathsf T A)\ge\lambda\|A\|_{\rm op}^2 .
$$

The last inequality follows from the two rotation planes in real dimension four. Since $sT$ preserves orientation, the largest singular value of $A$ occurs at least twice. Removing one direction still leaves at least its square in the trace. If $s=-1$, the real parts $a,b\in[-1/8,1]$ of the commutators give $\|T+I\|_{\rm op}^2\ge2(1+ab)\ge7/4$, where the middle expression is the mean squared chord on an orthonormal basis. This conflicts with $C^2\eta^2<7/4$. The three projective readings therefore select the positive sign and give the stated signed bound.

If all three projective probes on each of the four loops satisfy $\eta<\sqrt{2\lambda/9}$, then $C\eta<\sqrt{2/3}$. Using $C\eta$ as the upper bound for $D$ in the bilateral angle formula constrains both frame angles. This uses $12$ projective readings and allows a detector that cannot distinguish the two signs on a ray. The finite-error thresholds are sufficient conditions.

`CERT` The same number of inputs allows a choice of native rays with a better error bound. Keep $x_1=1$ and $x_2=(1+i+j+k)/2$, and choose $x_3'=(1+i+j-k)/2$ as the third state. With an independent reference calibration, addresses $165$ and $3$ prepare the last two states from $1$, respectively. All pairwise inner products are $1/2$. The Gram eigenvalues are $2,1/2,1/2$, improving the preceding coefficient to $C=\sqrt6$. For each word, if all three true projective chords are at most $\eta<1/3$, then $C\eta<\sqrt{2/3}$. Applying the same true error bound to the $12$ reports on four words therefore controls both angles by the preceding bilateral formula.

Among the $12$ real rays determined by the $24$ Hurwitz units, this choice maximizes the smallest Gram eigenvalue used in the three-input sign test. Here the edges joining nonorthogonal preparations must connect the three vertices. The absolute inner product of two different native rays is either $0$ or $1/2$, directly from the coordinate basis and the half-integral sign vectors. A connected triple contains a pair of absolute inner product $1/2$, whose two-dimensional Gram submatrix has smallest eigenvalue $1/2$. Extend a minimizing eigenvector on those two coordinates by zero and use its Rayleigh quotient in the full matrix to get $\lambda_{\min}\le1/2$. The stated triple attains the bound. This optimality concerns the Gram error estimate. The actual tolerance of a bilateral calibration also depends on the loop structure.

## Coincidence at one initial state {#sec-ou-gate-coincidences}

**Can a single initial state identify the direct gate?** `CERT` Fix native gates $F,G,H$ and follow the path from $q$ through $Fq$ to $GFq$. If only $Hq=GFq$ is required, a distinct map $H\ne GF$ can reach the same full spinor. Among the $64^3$ ordered triples, the real dimension of $\ker(GF-H)$ is $0,2,4$ in $173952,87552,640$ cases, respectively. The coincidences in the middle class lie on a great circle. Require nondegenerate legs of equal length that meet at a right angle. On those circles the cosine of their common angular length $a$ can then take only $0,1/2$ or the two real roots of the following equation. All four values occur.

$$
4s^4-4s^3+2s^2-1=0,\qquad s=\cos a .
$$

Hence on the real spinor sphere, if $a<33.6324566^\circ$ (the exact threshold is the arccosine of the positive root), any native single gate reaching this endpoint must agree with $GF$ on every initial state. There is at most one such gate. The threshold is attained. Use gate $1$ followed by $65$, and take $182$ as the single gate. They agree at the endpoint for $q\propto(1+t,0,1,t)$. The root of $t^4+2t^3+3t^2-2t-3=0$ with $0<t<1$ attains the threshold. With rational projective input the exceptional triples $H\ne GF$ admit an equal-leg right corner only at $a=\pi/2$.

For the computation, cube rotations on each side reduce ordered trigram triples to $24$ orbits. Take a rational basis for each coincidence circle. In one chart for the homogeneous input set $N=q\cdot q$, $P=q\cdot Fq$, $R=Fq\cdot Hq$, $D=q\cdot Hq$. Equal lengths and orthogonality give $P-R=0$ and $DN-PR=0$, respectively. Taking their polynomial gcd, eliminating the circle parameter, and checking the point at infinity in the other chart gives the spectrum above. For rational inputs one must also check whether the parameter itself is rational. This uniqueness concerns the full spinor endpoint. Timing and parallel transport retain their own observation conditions.

`ARGUED` The small-angle identification also has an error margin. Take any sequence of nondegenerate exact right turns with equal leg angle $a\to0$ in the real spinor sphere. For a native candidate $H\ne GF$, measure the ordinary Euclidean chord error $e=\|GFq-Hq\|$ on the full unit spinor. Then

$$
\liminf_{a\to0}\frac{e}{a}\ \ge\ \frac{\sqrt5-1}{2}.
$$

The constant is sharp. To compute it, a sequence with bounded $e/a$ has a subsequence with fixed gate labels and a limiting spinor fixed by all three gates. Translate that spinor to $1$ by right multiplication. Each gate now acts on the imaginary part by a cube rotation about a body diagonal. Write $q=\cos\rho+v\sin\rho$, with $v$ a unit imaginary vector, and write $f,g,h$ for the three rotations. In the limit, $L=(f-I)v$ and $M=(g-I)fv$ satisfy $\|L\|=\|M\|$ and $L\cdot M=0$. Parallel axes for the first two gates give a repeated gate or its inverse and exclude a shrinking nondegenerate right turn. Otherwise $L\ne0$ at each limiting direction, and $e/a$ tends along the subsequence to $\|(gf-h)v\|/\|L\|$.

`CERT` Fix the first axis at $(1,1,1)$. Up to its cyclic rotations the second sign vector differs in one or two coordinates. Solving the two tangent equations gives respectively three or two projective directions. Testing the eight candidate axes and omitting $h=gf$ gives minimum squared ratios $1$ and $(3-\sqrt5)/2$. For the gates $30030,14$, the branch of the real equal-leg family with $x\ge y>0$ has $y/x\to(3-\sqrt5)/2$. Candidate gate $1$ attains the stated limiting ratio on this branch. The bound concerns endpoint error with the equal-leg and right-angle conditions imposed exactly.

The same limiting margin survives imperfect turns. It suffices that the second leg length $b$ satisfy $b/a\to1$ and that the interior angle tend to $\pi/2$. Equal chord lengths and perpendicular tangents in the limiting calculation then follow by dividing by the first chord length. More explicitly, for three consecutive unit points $x,y,z$, put $P=x\cdot y$, $R=y\cdot z$, $D=x\cdot z$. The chord product is $(y-x)\cdot(z-y)=-(D-PR)-(1-P)(1-R)$. The first term divided by $a^2$ tends to zero by the angle condition, the second by the shrinking lengths. Thus the same finite list of limiting directions and the same sharp bound apply. The integer approximation above approaches the attaining direction with $y/x\to(3-\sqrt5)/2$. This makes the limiting constant attainable by rational projective inputs when angular errors may tend to zero.

`MODEL` Suppose the initial spinor is calibrated and the measured full endpoint lies within $\delta a$ of each of two predictions, one for the two-gate path and one for a wrong single gate. For all sufficiently short turns as above this double fit is impossible if $\delta<(\sqrt5-1)/4$. The triangle inequality gives the factor $2$ in the error budget. The midpoint of the two predictions on the attaining family, normalized to the unit sphere, asymptotically attains the half-margin.

`MODEL` Can the short-turn gate test be performed by reading Hopf directions alone? Prepare three copies of each predicted endpoint. Read $h(p)=pi\bar p$ on the first. Apply gate $1$ or $11$ to the other copies before reading $h$, and undo each known left rotation. The right trigrams $---$ and $-+-$ carry the analyzer $i$ to $j$ and $k$, respectively, under inverse conjugation. These three readings are the columns of the rotation $R_p$. For endpoints $p,r$ the combined Euclidean reading distance is

$$
E_3=\|R_p-R_r\|_{\rm F}=2\sqrt2\sqrt{1-(p\cdot r)^2}.
$$

For example $p$ and $-p$ give the same three columns. Every native gate $H$ has two fixed directions and a rotation of angle $2\pi/3$ in the complementary plane, so $d(q,Hq)\le2\pi/3$ for spherical distance $d$. If the broken endpoint $r=GFq$ has $d(q,r)<\pi/3$, its antipode is too far from $q$ to equal $Hq$. Equal right legs of angle $a<\pi/4$ meet this condition because $\cos d(q,r)=\cos^2 a$.

`ARGUED` Consequently the sharp full-spinor threshold $33.6324566^\circ$ given above also applies to this three-setting Hopf experiment, with the same attaining family. For shrinking turns with $b/a\to1$ and corner angle tending to $\pi/2$, the sharp lower limit for a wrong native candidate is $\liminf E_3/a\ge\sqrt2(\sqrt5-1)$. Indeed the chord between $Hq$ and $-GFq$ is bounded away from zero as $a\to0$. Any sequence with bounded $E_3/a$ therefore approaches the positive-sign branch, where $E_3/\|Hq-GFq\|\to2\sqrt2$. If the observed three-vector record fits both predictions to combined Euclidean error at most $\delta a$ each, then $\delta<(\sqrt5-1)/\sqrt2$ excludes the double fit for all sufficiently short turns under these hypotheses.

`CERT` For two specific candidate gates, an independent corner calibration changes what one analyzer can distinguish. Take nominal preparation $q=(\sqrt{113064},21,8,0)/337$ and analyzer $m=(i+j)/\sqrt2$. Gate $1$ sends $(w,x,y,z)$ to $(w,y,z,x)$, and gate $910$ sends it to $(w,-y,-z,x)$. The latter also equals gate $30030$ followed by $14$. Let each candidate fit its own preparation within $1/75$ radians of $q$ and its own analyzer within $2\arcsin(1/200)$ of $m$. Read the direct short arc and the endpoint Hopf direction to absolute errors of $1/160$ radians and $0.001$ in chord distance, respectively.

First leave the intermediate corner unconstrained. Normalize $(9978473,644515,113192,43077)$ and $(9980449,606818,129122,75776)$ for the two inputs in order. Both lie in the allowed cap and their direct arc lengths differ by less than $1/80$. The two Hopf directions for the nominal analyzer make an angle less than $4\arcsin(1/200)+4\arcsin(0.001/2)$. Adjusting each analyzer toward the spherical midpoint of the outputs allows a common arc and direction record.

Now require the two legs realizing $910$ to be exactly equal and meet at a right angle. With the same error budgets, the two sets of records are disjoint. The following finite calculation checks separation. On the cap $x+y>0$, so the equal-leg condition of this appendix gives $z=0$. Substituting $s=y/x$ into the right-angle equation gives $1-3s+s^2=x^2 s(1+s+s^2)/w^2$. The cap gives $0<x<0.076,\ w^2>0.99$ and $0<s<1$, which successively imply $0.3803<s<0.382$. Center a grid of spacing $0.002$ in the three imaginary coordinates at the imaginary part of $q$, completing each point with the positive real square root. Every possible input for gate $1$ is within chord distance $0.0018$ of a grid point. For $910$ it suffices to grid $x$ at the same spacing and set $y=0.381x,\ z=0$, giving covering radius $0.0013$. These radii follow from nearest-coordinate errors and a local Lipschitz factor below $1.01$ for lifting imaginary coordinates to the sphere.

Retaining points within $1/75$ plus the corresponding covering radius of $q$ gives $1837$ and $13$ candidates. A common arc reading would put the direct chord lengths of the two grid points within $0.019$ of each other. For every such pair, conjugating the nominal analyzer by the two endpoint spinors gives a separation exceeding $0.0407$ in chord distance. A common direction reading would require separation below $0.029$, since the change in the rotated analyzer is at most twice the input spinor chord error. This discrimination depends on independently confirming the equal legs and the right angle at the intermediate corner.

`CERT` If both preparation and analyzer can be chosen, how many single gates can one final direction distinguish? Use the unit spinor $q=(0,1,3,3)/\sqrt{19}$ and the analyzer $n=(i+2k)/\sqrt5$. Record the full final direction $(Hq)n\overline{Hq}$ for each native gate $H$. This single setting gives $64$ distinct directions. The closest chord has length $12/(19\sqrt5)$. For example, gates $7$ and $110$ give $(-20,37,6)/(19\sqrt5)$ and $(-20,37,-6)/(19\sqrt5)$, respectively. The calculation uses integer vectors. Insert each unnormalized endpoint $v=H(0,1,3,3)$ into $v(i+2k)\bar v$. Each resulting vector has squared length $1805$. Among the $2016$ unordered pairs the smallest squared difference is $144$, attained by $16$ pairs.

`ARGUED` Suppose the preparation, analyzer and final direction have angular errors bounded by $\alpha$, $\beta$ and $\eta$, respectively, with arbitrary directions allowed within their caps. A single reading guarantees unique decoding of all $64$ addresses precisely when

$$
2\alpha+\beta+\eta<\arcsin\frac{6}{19\sqrt5}\simeq0.141699 .
$$

Every native gate is an isometry of the spinor sphere, so the preparation cap reaches an endpoint cap of radius $\alpha$. Rotating the endpoint about an axis perpendicular to the needle can turn the needle by $2\alpha$ along any chosen great circle for a spinor displacement of $\alpha$ within the range up to the antipode. Varying the displacement fills the cap. Analyzer and readout errors can extend it along the same great circle. The possible records for each gate thus fill the cap of radius $\min(\pi,2\alpha+\beta+\eta)$ around its nominal direction. At the stated threshold the great-circle midpoint of a closest pair is attainable for both. This decoding experiment assumes an input action from the specified single-gate dictionary. The intermediate path and its timing require their own observations even after the address has been identified.

## Identifying a gate action from four scalar readings {#sec-ou-four-projective-gate-readings}

**How many continued scalar readings distinguish a gate action?** On fresh copies of the same input, apply an unknown bilateral action $g(q)=Aq\bar B$, then a known continuation, and read the fixed memory fraction $\kappa_i=(1+i\cdot R_q i)/2$. The continuation selects a left and right axis pair $(x,y)$. Its imbalance $2\kappa_i-1$ is $(R_A^{-1}x)\cdot R_q(R_B^{-1}y)$. Equality of these functions on all unit spinors identifies the two pulled-back axes up to a simultaneous sign. Their quadratic form is a bilateral involution, whose factors are determined up to a common central sign.

Draw one edge per selected pair between the left and right coordinate axes. If two actions agree at each setting, their relative rotations act by a sign on the tested axes, with equal signs at the endpoints of each edge. The current reading tests $(i,i)$. All native one-step continuations offer four further unoriented pairs in $\{j,k\}\times\{j,k\}$. The graph has two components. The signs at the $i$ vertices must be positive by determinant, while the other component can flip together. The remaining ambiguity is a half-turn about $i$ on both sides. Among $144$ projective actions the counts of scalar response classes are $18$ at depth zero and $72$ through depth one.

Four settings distinguish all $144$ actions. Use $(i,i),(j,j),(j,k),(i,j)$. With $a=u_{---}$, $b=u_{-+-}$ and $c=u_{--+}$, these come from the empty word, $(a,a)$, $(a,b)$, and $(a,c)$ followed by $(b,c)$. The last word connects the two components. The three observed right axes force the common sign positive by determinant. Two left axes already determine the left rotation. Three settings leave an ambiguity. If one side sees only one axis, it can turn about it. With two axes on each side, flip both on each side. With two axes on one side and three on the other, flip the degree-two vertex, its two neighbors and the unobserved axis. With three axes on both sides, the three edges form a matching and two edges can flip. These are Hurwitz half-turns. This proves the depth-two and four-setting bounds for the labeled probe functions.

Exact integer replay on the calibrated spinor $q_*=(1,6,11,13)/\sqrt{327}$ gives $144$ different four-reading tuples. The least maximum-coordinate difference of the imbalance tuples is $26/327$. Thus per-reading imbalance errors below $13/327$ permit unique decoding, or below $13/654$ for the memory fractions themselves. This is a finite certificate. For integer execution, start with $(2,12,22,26)\in D_4$ for each trial. It represents the same unit direction, and native prefixes preserve the lattice. The experiment identifies an unknown projective gate action using known continuations of one known input.

If we change the calibration, how close can the four-reading records of two different actions come? Prepare four copies of the same unit spinor $q$, set $M=R_q$, and number the axes $i,j,k$ by $0,1,2$. Two distinct actions whose one-step readings agree for every unit input differ by a half-turn about $i$ on both sides. A two-step continuation can select $i$ on one side and $j$ or $k$ on the other, giving opposite readings. If that entry vanishes, the two candidates still agree at this setting.

`ARGUED` Of the choices of four distinct edges among the nine axis pairs, exactly $81$ distinguish the projective actions as functions of the input. Of the other $45$, $9$ form rectangles and $36$ contain a three-edge matching covering all six axes. Each allows an undetectable choice of axis sign reversals. For any separating design $E$, keep the settings in order and form nine tuples of magnitudes

$$
t_{ab}=\bigl(|M_{r+a,s+b}|\bigr)_{(r,s)\in E},
\qquad a,b\in\{0,1,2\},
$$

with indices added modulo three. Two independent axis signs on each side allow the four reading signs to vary independently. Within one tuple of magnitudes the closest pair flips a smallest entry. Between two tuples, matching corresponding signs attains the closest distance. Thus the least maximum-coordinate distance between imbalance records of distinct actions is

$$
\Delta=\min\left\{2\min_{r,s}|M_{rs}|,\
\min_{(a,b)\ne(c,d)}\|t_{ab}-t_{cd}\|_\infty\right\}.
$$

One calibrated input identifies all $144$ actions exactly when all nine entries are nonzero and the nine ordered tuples of magnitudes are distinct. Individual magnitudes may repeat. In the preceding example the two candidate gaps are $26/327$ and $52/327$. With an error of at most $\epsilon$ in each imbalance, recovery is guaranteed exactly when $2\epsilon<\Delta$. At equality the midpoint between two closest records fits both actions. Applying the calculation to physical arcs requires a calibration relating arc operations, preparations and instrument readings. A preparation using actual zero phases also requires a specified phase encoding under classical RH and a margin calculation for the resulting preparation.

**Denominator bounds and the precision of a rational rotation reading (hand derivation).** The preceding example used four numbers to identify a gate. Suppose the apparatus reports the entire rotation matrix and we wish to recover one arithmetic bit. Represent a rational rotation in three dimensions by conjugation with a nonzero rational quaternion $q$. Write $N(q)=q\bar q$ and set $b_2(R_q)=v_2(N(q))\bmod 2$. Rescaling $q$ by a nonzero rational multiplies its norm by a square, so the bit depends only on the rotation. Bound the least positive integer $n$ such that $nR_q$ has integer entries by the same integer $D\ge1$ for every candidate. Write $\delta_D$ for the minimum Frobenius distance between matrices of opposite bits.

For a primitive integral representative $q=(c,\mathbf v)$ the matrix denominator is the odd part of $N(q)$. A relative rotation with odd bit therefore has norm $2M$, where $M$ is its denominator. Its squared distance from the identity is $4(2M-c^2)/M$. The relative denominator divides the product of the original denominators and so can be written $mn$ for odd $m,n\le D$. Conversely, choose $c=\lfloor\sqrt{2mn}\rfloor$. The remainder $2mn-c^2$ is one or two modulo four, so the three-square theorem supplies a vector part of that squared norm. After dividing out common factors, Euclidean factorization in the Hurwitz quaternions allocates the odd factors to the two rotations within their individual denominator caps. This attains the corresponding distance and gives the finite formula

$$
\delta_D^2=4\min_{\substack{1\le m,n\le D\\m,n\ {\rm odd}}}\frac{2mn-\lfloor\sqrt{2mn}\rfloor^2}{mn}.
$$

For $D=3,13,29$ the squared distances are $8/9,8/99,4/841$. The numerator is a positive integer, so $\delta_D\ge2/D$, with equality precisely when $2D^2-1$ is a square. Across all integer caps, $D\delta_D\to2$. Fix consecutive convergents $p/q,p^\prime/q^\prime$ to $\sqrt2$. For even $j>0$ the plane vectors $(q,jq+q^\prime)$ and $(p,jp+p^\prime)$ have determinant of absolute value one. The first squared length is odd and the second is twice an odd integer. Their matrix denominators are $M=q^2+(jq+q^\prime)^2$ and $N=(p^2+(jp+p^\prime)^2)/2$, and their squared distance is $4/(MN)$. For each sufficiently large $D$ take the largest even $j$ with $\max(M,N)\le D$. Successive values of this maximum have ratio tending to one, so $\max(M,N)/D\to1$. Since $N/M\to p^2/(2q^2)$, this gives $\limsup D\delta_D\le2\max(p/(\sqrt2 q),\sqrt2 q/p)$. Advancing the convergents gives the claimed limit. If the instrument can report any real matrix, error strictly below $\delta_D/2$ always distinguishes the bit. At half that distance a midpoint between nearest matrices can be a common report. [Factorization, asymptotic construction and exact enumeration](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7286731524)

## Approximating a fiber phase on all inputs {#sec-ou-native-fiber-approximation}

`MODEL` How accurately can the $64$ native gates reproduce a continuous fiber phase $T_a(q)=q(\cos a+i\sin a)$ for $0\le a\le\pi/2$? Allow arbitrary word lengths and use the real operator norm on signed spinors. The closest single word has error $2\sin(\min(a,\pi/2-a)/2)$. On input $1$ every word outputs a Hurwitz unit. These are the $8$ signed coordinate units $\{\pm1,\pm i,\pm j,\pm k\}$ and the $16$ half-integral units $(\pm1\pm i\pm j\pm k)/2$, with four independent signs in the latter expression. The inner product of any of the $24$ possibilities with $\cos a+i\sin a$ is at most $\max(\cos a,\sin a)$. The identity minimizes the error for $0\le a\le\pi/4$, and right multiplication by $i$ minimizes it for $\pi/4\le a\le\pi/2$. At $a=\pi/4$ both give the same error $2\sin(\pi/8)$ on every unit spinor. Gates $1$ then $330$ implement right multiplication by $i$.

If the detector instead averages the signed output vectors over a random choice of words, the smallest operator error is $(\cos a+\sin a-1)/\sqrt2$. Every Hurwitz output $(w,x,y,z)$ of input $1$ satisfies $w+x\le1$. The perpendicular projection of the target onto $w+x=1$ lies on the edge from $1$ to $i$. Mixing the two corresponding right multiplications realizes that projection with the same error for every unit input. A detector that divides the averaged vector by its norm can even reproduce the target direction exactly on every input. Choose the two words with probabilities proportional to $\cos a$ and $\sin a$. The retained norm is then $1/(\cos a+\sin a)$, the greatest possible when the mean must point in the exact target direction for input $1$. Recording this norm distinguishes directional agreement from exact action on each spinor.

`MODEL` Averaging the Hopf directions on individual records gives another test of an attempted continuous fiber phase. Use all $24$ Hurwitz input spinors $q$ equally often, with a random native word $W$ chosen independently of the input. Write $h_n(q)=qn\bar q$. Record two correlations,

$$
I=\mathbb E[h_i(Wq)\cdot h_i(q)],\qquad C=\mathbb E[h_j(Wq)\cdot h_k(q)] .
$$

The first reads the preservation of the original fiber axis. The second reads a signed transverse rotation. The attainable pairs for arbitrary mixtures of arbitrary-length native words are exactly $|I|+|C|\le1$.

`ARGUED` For a fixed $Wq=u q\bar v$, averaging over the Hurwitz inputs replaces the left rotation $R_u$ by $(\operatorname{tr}R_u)I_3/3$ in the input frame. On the right the three axes are permuted cyclically up to sign. If $R_{\bar v}$ sends $j$ to $\pm k$, it carries $i$ away from the $i$ axis, so at most one correlation is nonzero for any word. Pure right actions attain $(1,0),(-1,0),(0,1),(0,-1)$, proving the claim by mixing. An exact fiber phase $q\mapsto qe^{ia}$ instead gives $(1,\sin(2a))$. The smallest possible maximum absolute error in these two correlations for a native mixture is $|\sin(2a)|/2$. For $0<a<\pi/2$ it is strictly positive even though the normalized signed-spinor mean in the preceding experiment reproduces the target direction exactly.

`MODEL` A clock using the shared signed ordinate sends $q$ to $qe^{i\gamma t/2}$ on each record. Consider its mean Hopf direction separately for every unit input $q$ and every unit analyzer axis $n$. In the frame of the input rotation $R_q$, the mean action on $n$ fixes $i$ and multiplies the transverse plane as a complex line by $F(t)=A+iB$. A simulator may sample any native word independently of $q,n$. Measure its error by the largest Euclidean difference of the two mean vectors over all $q,n$. If $|A|\le1-2|B|/3$, the smallest possible error is exactly $2|B|/3$.

`ARGUED` To bound the error from below, average the response in the input frame over the $24$ Hurwitz inputs. Let $I$ be the axial entry and $S$ half the difference of the two opposite off-diagonal transverse entries, signed so that the target gives $S=B$. A fixed word gives a tetrahedral rotation times the normalized trace of its left rotation. A right action carrying $j$ to $\pm k$ or $k$ to $\pm j$ has zero axial entry and at most one of those off-diagonal entries is nonzero. Hence $|S|\le(1-I)/2$ for every mixture. An error at most $\epsilon$ requires $I\ge1-\epsilon$ and $|S-B|\le\epsilon$. Conversely put weight $2|B|/3$ on the uniform mixture of the four pure right actions whose transverse skew has sign $B$ and magnitude $1/2$. Their mean has zero axial and diagonal entries and transverse skew of that same signed magnitude. With the remaining weight, mix the identity and right multiplication by $i$ to set the transverse real part to $A$. This attains the bound on the full sphere. For $B=0$ only the last two words are needed.

`CERT` At $t=1/7000$ the full four-center Poisson preparation of width $10^{-5}$ under classical RH satisfies the real-part condition, and the optimal uniform error lies between $0.6664115762$ and $0.6664115771$. The interval retains each component's central atom and bounds all other signed ordinates by their total mass. The finite-word obstruction and the condition on $A,B$ apply to any phase distribution with that mean.

`ARGUED` The same simulator has an exact optimization for *every* complex mean phase $A+iB$. Put $u=1-|A|$, $b=|B|$ and write $x_+=\max(x,0)$. Its best uniform error is

$$
\min_{0\le f\le\min(1,2b)}\max\left\{ f,\ \sqrt{(f-u)_+^2+(b-f/2)^2}\right\}.
$$

To obtain the lower bound, average in the Hurwitz input frame and average the resulting matrix under conjugation by quarter turns around $i$. These averages preserve the target and cannot increase the operator error. Write $I$ for the resulting axial entry and $C+iS$ for the transverse block. Every native word satisfies $I+2|S|\le1$ and $|C|+2|S|\le1$. Taking $f=2|S|$ gives the displayed lower bound. A value above $2b$ is dominated by reducing it to $2b$. The mixtures just constructed attain every trial value with $I=1-f$, transverse skew of the target sign and the nearest allowed real part.

For a fixed nonzero ordinate $\gamma$, $F(t)=e^{i\gamma t}$ has $u/b\to0$. The optimum error is asymptotic to $2|\gamma t|/\sqrt5$. Indeed the transverse distance is minimized at $f=(4u+2b)/5$ in this regime and exceeds the axial error there. Under RH the full signed four-center clock instead has $u$ of order $|t|\log(1/|t|)$ and $b\sim|I'(0)t|$, where $I(t)=\Im F(t)$. Thus for all sufficiently small nonzero $t$ its optimal error is exactly $2|\Im F(t)|/3$. The positive and negative zero weights differ by $O(|\gamma|^{-3})$ in each remote pair, giving the finite signed slope. The change in the native simulation error depends on how the spectral law approaches the real point $1$.

`ARGUED` For the input-frame average used above, how many different native preparations are necessary? Overall spinor sign does not change its rotation, so combine antipodal inputs from the $24$ Hurwitz units into $12$ rays. Suppose the average of $R_q^T M R_q$ is required to equal $(\operatorname{tr} M)I_3/3$ for every real matrix $M$. Then **every one of the twelve rays must have weight $1/12$**. Each ray acts on coordinates by one of three cyclic permutations with one of four sign patterns of product $1$. The tests on diagonal matrix units require total weight $1/3$ in each permutation. For an off-diagonal matrix unit each permutation contributes to its own entry. Its sign is a product of two signs, equal to the third sign. The tests therefore require three vanishing weighted sign sums in each permutation. Inverting these sums together with the total weight gives four equal probabilities within that permutation.

This calibration has a sharp finite tolerance. If every matrix-unit test is accurate to $\eta$ in each entry, every ray probability differs from $1/12$ by at most $\eta$. Indeed each probability is one quarter of the permutation weight plus its three appropriately signed sums, all four terms enclosed to accuracy $\eta$. Omitting one ray therefore costs at least $1/12$ in some tested entry. The bound is attained by leaving the other three weights in its permutation unchanged and distributing the missing mass equally among the eight rays of the other two permutations. This minimum concerns a single distribution that calibrates the entire conjugation average.

## An exact spectral certificate for spins two through forty-eight {#ou-s3-native-spin-certificate-replay}

[Two comparisons at a common clock time](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-s3-native-finite-spin-certificate)

`ARGUED` For the same rational loop pair, the largest spin-one eigenvalue is $\lambda_1=14302/15625$. Let $S_\ell$ be the spin-$\ell$ average of $d,d^{-1},e,e^{-1}$, and put $n=2\ell$ and $m=n+1$. Represent a quaternion $q=(w,x,y,z)$ by

$$
U(q)=\begin{pmatrix}w+ix&y+iz\\-y+iz&w-ix\end{pmatrix}.
$$

Compute the degree-$n$ symmetric power of $U(q)$ in the monomial basis $e_1^{n-j}e_2^j$. The $j$th monomial is the equally weighted average of $\binom{n}{j}$ orthogonal tensors, so the Gram matrix is $\Gamma=\operatorname{diag}_{0\le j\le n}(\binom{n}{j}^{-1})$. With $D=15625$, all four matrices $DU(q)$ have Gaussian integer entries.

Let $B$ be diagonal with $B_{jj}=2^{\lfloor\frac12\log_2\binom{n}{j}\rfloor}$. The exponent uses the binomial coefficient itself. Multiplying the Gram matrix by $B$ on both sides gives $B\Gamma B$ with diagonal entries in $(1/4,1]$. Set

$$
M=B\Gamma(\lambda_1 I-S_\ell)B.
$$

Use integer division to round the real and imaginary parts of each upper-triangular entry of $2^{32}M$ down to integers. Reflect by Hermitian symmetry to obtain $R$. Each entry error has modulus less than $\sqrt 2$. The error matrix is Hermitian, so the maximum absolute row sum yields $\|R-2^{32}M\|_{\mathrm{op}}<\sqrt 2\,m<2m$. Positive definiteness of $R-2mI$ therefore implies that of $M$.

Apply Bareiss elimination over the Gaussian integers to $R-2mI$. Its successive pivots are the leading principal minors. Each step checks that the pivot is positive real and that the divisions are exact. All $2397$ leading principal minors for $2\le\ell\le48$ are positive. Sylvester's criterion and diagonal congruence put the largest eigenvalue in each of those spins strictly below $\lambda_1$. The sharp constant for the two comparisons is therefore $125/(42\sqrt3)$ at every bandwidth $1\le L\le48$, with equality in spin one.

Run `python3 books/omega-unification/replay/native-comparison-spin-certificate.py` from the repository root to replay each spin block.

## The deterministic partition for equal-weight calibration {#ou-s3-native-deterministic-calibration-proof}

Approximate calibration at a common clock time uses $O(d_L/\varepsilon^2)$ equally weighted prefixes. [Equal-weight calibration in the main text](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-s3-native-deterministic-calibration)

Let the initial prefix set $S_0$ have $M$ elements. Write the values of a real Haar-orthonormal basis at frame $i$ as a column vector $v_i$, with squared norm $d$. Set $K_j=M/2^j$ and write $B_j=K_j^{-1}\sum_{i\in S_j}v_iv_i^{\mathsf T}$ for the retained set $S_j$ at step $j$. Use the operator norm for matrices and require $\|B_0-I\|\le\varepsilon/16$. If $\|B_j-I\|\le1/2$, the vectors $u_i=B_j^{-1/2}v_i/\sqrt{K_j}$ have matrix sum $I$ and satisfy $\|u_i\|^2\le\delta_j=2d/K_j$.

Marcus–Spielman–Srivastava Corollary 1.5 states that if $\sum_i u_i u_i^*=I$ and $\|u_i\|^2\le\delta$, then for every positive integer $r$ there is a partition into $r$ parts such that the matrix sum on each part has norm at most $(r^{-1/2}+\sqrt\delta)^2$. With $r=2$, the upper bound for either part gives the lower bound for its complement. Keep either part and halve the nominal node count to obtain

$$
\|B_{j+1}-B_j\|
\le \tfrac32(2\sqrt{2\delta_j}+2\delta_j)
=6\sqrt{d/K_j}+6d/K_j.
$$

[Marcus–Spielman–Srivastava, Corollary 1.5](https://arxiv.org/abs/1306.3969)

Set $K_*=4096d/\varepsilon^2$. If $M<K_*$, use all prefixes. Otherwise split until $K_*\le K_t<2K_*$. Summing the step bounds gives error at most $\varepsilon/16+15\sqrt{d/K_t}+6d/K_t\le\varepsilon/3$ at every step, verifying the intermediate condition $\|B_j-I\|\le1/2$. Finally, set $a=|S_t|/K_t$. The identity $\|v_i\|^2=d$ gives $a=\operatorname{tr}(B_t)/d$, so $|a-1|\le\varepsilon/3$. The actual equal-weight Gram matrix is $B_t/a$, with error

$$
\left\|B_t/a-I\right\|
\le\frac{2(\varepsilon/3)}{1-\varepsilon/3}
\le\varepsilon .
$$

Consequently $|S_t|\le(1+\varepsilon/3)2K_*$. At each step one can enumerate splits in a fixed order and take the first that meets the matrix bounds. This gives a finite deterministic search.

When words can be chosen directly, use all fair prefixes of exact length $n$ as the initial set. Their Gram error is at most $s_n\sqrt{(d_{2L}-1)d}$, with $s_n=O(e^{-\beta n})$. Under the classical Riemann hypothesis, to choose each complete route by ordinate, use the depth-$n+2$ word support catalogue of height at most $T$. Keep the prefixes for which all three prescribed suffixes have representative ordinates. Choose one missing suffix for every unusable prefix. The resulting extensions have total fair probability one quarter of the excluded prefix mass, and have finite-height probability zero. Hence the excluded fair mass is at most $4\Delta_{n+2,T}$, where $\Delta_{n+2,T}$ is the total variation distance for the complete word law. The uniform measure on the retained prefixes has initial Gram error

$$
\|B_0-I\|\le s_n\sqrt{(d_{2L}-1)d}+4\Delta_{n+2,T}d.
$$

The bound $\Delta_{n+2,T}=O((2^{n+2}+1)/\log T)$ shows that choosing $n=\beta^{-1}\log(d/\varepsilon)+O(1)$ and $\log T$ at least a sufficiently large constant times $(d/\varepsilon)^{1+\log 2/\beta}$ makes both terms at most $\varepsilon/32$. The selected prefixes still have exact length $n$. At each frame the three complete words can use separate ordinates from the catalogue and share the same prefix. [Fixed-depth band-limited Gram bound and finite-height word law](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-s3-native-random-prefix-calibration)

## Haar moments determined by exact comparison energies {#ou-s3-native-exact-energy-moments}

For the unrounded rational native loop pair or the fixed $m=2$ rounded pair, take an equal-weight list of $N$ prefixes at one depth in the common base frame, counting repetitions. Replay each prefix $X$ from the same initial frame with the three suffixes $gg,gh,hg$. All three routes finish at the same clock time. With $Z=Xgg$ as reference, the other endpoints are $Zd,Ze$, where $d=g^{-1}h$ and $e=g^{-1}dg$. In both models these relative rotations have infinite order and distinct axis lines. Extending this finite-bandwidth readout to general minimal arcs requires a clock-preserving correspondence that identifies their transport and readout with these frames and comparisons. [Equal-weight calibration in the main text](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-s3-native-exact-equal-weight-cost)

`ARGUED` Let $m$ be Haar probability on $SO(3)$ and let $V_L$ be the real space of matrix coefficients through spin $L$. Write $R_rf(X)=f(Xr)$ and $\Delta_r=I-R_r$ for the relative rotations $r=d,e$. For every integer $L\ge2$, a probability measure that matches the Haar integral of either single energy $(\Delta_r f)^2$ for all $f\in V_L$ integrates all of $V_{2L}$ exactly. Matching the sum first gives exactness on $V_{2L-2}$. For both pairs, [the two highest spins](#ou-s3-native-summed-moment-rigidity) complete $V_{2L}$. Exactness on $V_{2L}$ suffices for both individual energies and their sum. At bandwidth one, nine frames give a counterexample to full moment exactness. [Nine equal-weight frames](#ou-s3-native-combined-spin-one-obstruction)

Lift the functions to $SU(2)$. Homogeneous polynomials of degree $2B$ in its four matrix entries restrict to the complexification of $V_B$. This degree has no spins above $B$. Each spin-$\ell$ matrix coefficient comes from the degree-$2\ell$ symmetric power. Multiplying it by the determinant to the power $B-\ell$ fills out the degree and leaves its value on the group unchanged.

For a fixed $r$, choose the weight basis along its axis so right multiplication lifts to $\operatorname{diag}(e^{i\theta/2},e^{-i\theta/2})$, with $\theta/\pi$ irrational. A degree-$2L$ monomial with $k$ first-column factors has $R_r$ eigenvalue $e^{i(k-L)\theta}$, so it lies in the image of $\Delta_r$ when $k\ne L$. For $L\ge2$, pairwise sums from the allowed set $A=\{0,\ldots,L-1\}\cup\{L+1,\ldots,2L\}$ cover $0,\ldots,4L$. Adding the two intervals to themselves and to each other gives

$$
[0,2L-2],\qquad [L+1,3L-1],\qquad [2L+2,4L].
$$

Thus every degree-$4L$ monomial splits into two factors of degree $2L$, both with first-column counts in $A$. Polarizing the real energy identity and extending complex bilinearly gives Haar exactness of every product $(\Delta_r f)(\Delta_r g)$. These products already span the complexification of $V_{2L}$.

For the sum of the energies, put $Q(f,g)=\sum_{r=d,e}(\Delta_r f)(\Delta_r g)$. Take $v$ to be the unit axis of $e$, let $p_j(X)=(Xv)_j$, and write $c=v^{\mathsf T}dv<1$. For $f,g\in V_{L-1}$, the products $p_jf,p_jg$ belong to $V_L$. Using $\sum_j p_j^2=1$, $\sum_j p_jR_ep_j=1$, and $\sum_j p_jR_dp_j=c$ gives

$$
\sum_{j=1}^3 Q(p_j f,p_j g)-Q(f,g)
=(1-c)\bigl((R_df)g+f(R_dg)\bigr).
$$

Every term on the left is determined by polarization of the summed energy. When $f,g$ have integer weights $k,l$ under $R_d$, the right-hand side is $fg$ times $(1-c)(e^{ik\theta}+e^{il\theta})$. Irrationality of $\theta/\pi$ makes this factor nonzero. Products of two homogeneous degree-$2(L-1)$ monomials span the complexification of $V_{2L-2}$, so the summed energy determines all Haar moments in that space.

Apply the criterion to the empirical distribution of $Z=Xgg$. Right multiplication by $gg$ preserves Haar probability and maps $V_{2L}$ bijectively onto itself. The translated list therefore integrates $V_{2L}$ exactly if and only if the original prefix list does. If the equal-weight mean of one chosen squared difference matches its Haar mean for every real $f\in V_L$, or the mean of their sum does so for every such $f$, the degree-$B$ tests with $B=2L$ apply to the same $N$ prefixes. [Binomial moments and the preparation count](#ou-s3-native-padic-binomial)

## Summed comparison energies determine all band-limited moments for both loop pairs {#ou-s3-native-summed-moment-rigidity}

`ARGUED` For either the unrounded rational pair or the fixed rounded pair, use its relative rotations $d,e$. Write $R_rf(X)=f(Xr)$, $\Delta_r=I-R_r$, and

$$
Q(f,g)=(\Delta_df)(\Delta_dg)+(\Delta_ef)(\Delta_eg).
$$

For every integer $L\ge2$, the functions $Q(f,g)$ with $f,g\in V_L$ span $V_{2L}$. Thus exactness of the summed comparison energy for every bandwidth-$L$ readout is equivalent to exactness of all Haar moments through spin $2L$. Polarization recovers $Q(f,g)$ from $Q(f,f)$. The span is invariant under left translations, so its spin components can be treated individually. The symmetric contraction supplies $V_{2L-2}$. The following arguments cover the two highest spins. The nine-frame example shows why the assertion starts at $L=2$. [Symmetric contraction](#ou-s3-native-exact-energy-moments) · [Bandwidth-one example](#ou-s3-native-combined-spin-one-obstruction)

### Spin $2L$

Use the unit quaternion representation

$$
U(w,x,y,z)=
\begin{pmatrix}w+ix&y+iz\\-y+iz&w-ix\end{pmatrix}.
$$

Set $D=U(d)^{\mathsf T}$ and $E=U(e)^{\mathsf T}$. Write the first row of an $SU(2)$ matrix as a column $z\in\mathbb C^2$, so right multiplication takes it to $Dz$ or $Ez$. Put $n=2L$. A left highest-weight readout is a homogeneous polynomial of degree $n$ in $z$, and its product with another such readout lies in the left highest-weight space of spin $2L$. For every polynomial $F(x,y)$ of bidegree $(n,n)$, the complex span of the polarized energies contains

$$
\begin{aligned}
\mathcal A F(z)={}&2F(z,z)-F(Dz,z)-F(z,Dz)\\
&-F(Ez,z)-F(z,Ez)+F(Dz,Dz)+F(Ez,Ez).
\end{aligned}
$$

Let $[x,y]$ denote the determinant of the two columns. Taking $F(x,y)=\prod_{s\in\{I,D^{-1},E,E^{-1}\}}[x,sy]\,H(x,y)$ leaves only $-F(Dz,z)$, since the other terms lie on the vanished graphs $x=sy$. The image therefore contains $Q_D$ times every binary form of degree $2n-8$, where $Q_D(z)=\prod_s[Dz,sz]$. Indeed, substituting $(Dz,z)$ in all admissible bihomogeneous $H$ gives every form of that degree, since $D$ is invertible and each monomial splits into two factors of degree $n-4$. Interchanging $D,E$ gives the same conclusion for another degree-eight form $Q_E$.

The four quadratic factors of $Q_D$ have roots at the projective eigenlines of $D,D^2,E^{-1}D,ED$. Those of $Q_E$ come from $E,E^2,D^{-1}E,DE$. Both relative rotation angles are irrational multiples of $\pi$, so squaring preserves each pair of eigenlines. Transposition reverses products, so $D,E,E^{-1}D,ED,DE$ correspond to transposes of the quaternion products $d,e,de^{-1},de,ed$, respectively. For the rational pair their primitive integer axis vectors are

$$
(-36,82,17),\quad(857,1476,1510),\quad(-183374,16543,-34220),
\quad(6326,50893,16680),\quad(-298,1651,1356).
$$

For the fixed rounded pair the skew-axis vectors specialize modulo $1009$ to $(599,215,304)$, $(201,428,598)$, $(322,154,900)$, $(648,942,586)$, and $(843,689,467)$. Each pair has a nonzero cross product in the prime field, so the real axes are pairwise distinct. The two projective eigenlines of an $SU(2)$ rotation are antipodal, so sharing one entails sharing both. The greatest common divisor of $Q_D,Q_E$ is therefore the quadratic $q$ for $E^{-1}D$, since $D^{-1}E$ is its inverse. Dividing by $q$ gives two coprime sextics. Their multiples span every homogeneous degree $k\ge11$. The two spaces of multiples each have dimension $k-5$, and their intersection consists of multiples of the product and has dimension $\max(0,k-11)$. Taking $k=4L-2$ shows that the image contains every degree-$4L$ multiple of $q$ for $L\ge4$.

Let $z_1,z_2$ represent the two eigenlines of $q$. At either $z_i$, the vectors $Dz_i,Ez_i$ span the same line. The rotation $D$ neither fixes nor exchanges the two eigenlines. Its axis differs from theirs, and an exchange of antipodal directions would require a half-turn, while $d$ has infinite order for both pairs. Thus the two sets $\{[z_i],[Dz_i]\}$ are disjoint. For either $i$, take $F$ with a quadratic factor in its first argument vanishing on both lines of the other set. Also take one linear factor in each argument vanishing on $[Dz_i]$. Fill out the bidegree with factors nonzero at $(z_i,z_i)$. Then $\mathcal A F(z_i)=2F(z_i,z_i)$ and the other evaluation vanishes. Independent evaluations at the two roots add the two dimensions missing from the multiples of $q$. This gives the whole left highest-weight space in spin $2L$, and left translations generate all its matrix coefficients.

### Spin $2L-1$

Use the physical $SO(3)$ rotations $d,e$ in this calculation. Let $v$ be the axis vector of $e$ and write $p_i(X)=(Xv)_i$. For $f,g\in V_{L-1}$, form

$$
Q(p_i f,p_j g)-Q(p_j f,p_i g)
=(p_jR_dp_i-p_iR_dp_j)\bigl(fR_dg-(R_df)g\bigr).
$$

The $e$ terms cancel because $R_ep_i=p_i$. The first factor gives the components of $X(v\times dv)$ up to sign. Put $J=L-1$. Take $f,g$ in the left highest-weight space of spin $J$ with right weights $k,l$ in the basis of the $d$ axis. If $k\ne l$, the second factor is a nonzero multiple of $fg$ because the rotation angle of $d$ is an irrational multiple of $\pi$. These sums $k+l$ cover $-2J+1,\ldots,2J-1$. In binary forms their span consists of the quadratic for the $d$ axis times all forms of degree $4J-2$. Multiplying by the highest-weight component of the first factor gives a subspace in the spin-$2J+1$ highest-weight space. It consists of the multiples of the quartic with quadratic factors for the $d$ axis and $v\times dv$. Interchanging $d,e$ gives a second quartic, from the $e$ axis and $u\times eu$, where $u$ is the axis vector of $d$.

For the rational pair take $u=(-36,82,17)$ and $v=(857,1476,1510)$, and put $w=v\times dv$ and $z=u\times eu$. The axes are distinct, $w,z$ are nonzero, and $u\perp z$ and $v\perp w$. Direct rational calculation gives

$$
u\cdot(w\times z)=\frac{78665756084970768}{390625}\ne0.
$$

For the fixed rounded pair, the same scalar triple product for the skew-axis vectors reduces to $488$ modulo $1009$. For each pair the two sets of axes share no line, and the quartics are coprime. The same dimension count as for the sextics shows that the two spaces of multiples span every degree at least seven. For $L\ge3$, the target degree $4J+2$ is at least seven. Left translations then give all matrix coefficients of spin $2L-1$.

### Exact checks at low bandwidth

Bandwidth two supplies both highest spins and bandwidth three supplies spin six, which is below the range of the graph argument. For $L=2,3$, use all degree-$2L$ monomials in the four unit quaternion coordinates as inputs and form their pairwise $Q$ products. Evaluation and elimination over $\mathbb F_{1009}$ give ranks $165$ and $455$, respectively, the full dimensions $\binom{4L+3}{3}$ of the degree-$4L$ homogeneous spaces. The rational rotations have denominators that are powers of five. For the rounded rotations, use each projective quaternion $q$ over the coefficient field. The degree-$2L$ action substitutes the unnormalized quaternion and divides by $(q\cdot q)^L$. Both squared norms reduce to $875$ modulo $1009$, so this division commutes with specialization. Each pair attains the stated ranks in the prime field, hence also over its characteristic-zero field. The evaluation points are taken from $\mathbb F_{1009}^4$. Over the reals, radial homogeneity makes restriction to the unit sphere injective, with resulting space $V_{2L}$. The equivalent coordinates given by $SU(2)$ matrix entries give its complexification. In the calculation, coordinate $j$ of evaluation point $i$ is the SHA-256 digest of the ASCII string `L:i:j` interpreted as a big-endian integer modulo $1009$. The indices start at zero, with $\binom{4L+3}{3}$ evaluation points.

Run `python3 books/omega-unification/replay/native-summed-moment-rank.py` from the repository root to recover the two finite-bandwidth ranks.

### Recovering the Common Conjugacy Class from Traces {#ou-s3-native-common-conjugacy}

`ARGUED` The two relative rotations $d,e$ share one frame and obey $e=g^{-1}dg$, so their rotation angles agree. Consider an ordered pair $(r_1,r_2)$ with common rotation angle $0<\theta<\pi/2$ and separation $0<\alpha<\pi$ between its oriented axes. The bisector and the oriented normal to the plane of the axes define a frame. When two pairs have the same $\theta$ and $\alpha$, aligning these two frame axes aligns both rotation axes at once. Thus $\theta,\alpha$ determine the common conjugacy class.

Put $c=\cos(\theta/2)$ and $s=\sin(\theta/2)$. The inner product of the two positive-scalar quaternion lifts is $b=c^2+s^2\cos\alpha\ge\cos\theta>0$. This is also the scalar part of the positive-scalar lift of the relative product $r_1^{-1}r_2$. The trace $4c^2-1$ of a single rotation and the relative-product trace $T=4b^2-1$ therefore determine $\theta$ and $\alpha$. The axis overlap is

$$
\cos\alpha=\frac{b-c^2}{s^2}.
$$

The rational loops give $c=562/625$ and $b=14302/15625$, hence $\cos\alpha=662/1187$. At fixed $\theta$, two allowed product traces $T,T'$ and their corresponding axis overlaps give the exact error gain

$$
\frac{|\cos\alpha-\cos\alpha'|}{|T-T'|}
=\frac{1}{4(b+b')s^2}\qquad (T\ne T').
$$

As $\theta\to0$, the gain is uniformly asymptotic to $1/(2\theta^2)$ because $b,b'$ tend uniformly to one. The axis overlap is a recoverable invariant whose contribution to the trace is suppressed to second order as the rotation arc shrinks.

The two traces identify all nonparallel axis pairs precisely for $0<\theta\le\pi/2$. For $\theta>\pi/2$, the value $b$ ranges over $(\cos\theta,1)$. When $0<|b|<-\cos\theta$, both signs give valid axis overlaps and the same product trace. At $\theta=2\pi/3$, for example, the overlaps $-1/6$ and $-1/2$ both give $T=-15/16$. An additional reading $T_+=\operatorname{tr}(r_1r_2)$ uses the forward product, whose lifted scalar part is $c^2-s^2\cos\alpha$. Subtracting the two product traces gives, for any $0<\theta<\pi$,

$$
\cos\alpha=\frac{T-T_+}{4\sin^2\theta}.
$$

Once the single-rotation trace gives $\theta$, this signed trace difference recovers the common conjugacy class over the full angle range.

Suppose the two pairs have common angles $\theta,\theta'$ with $\theta+\theta'<\pi$. Under any common registration, the separations $\eta_1,\eta_2$ between corresponding axes satisfy $\eta_1+\eta_2\ge|\alpha-\alpha'|$. Aligning the bisectors and oriented normals gives $\eta_1=\eta_2=|\alpha-\alpha'|/2$. The angular distance $\delta$ between corresponding rotations satisfies $\sin^2(\delta/4)=\sin^2((\theta-\theta')/4)+ss'\sin^2(\eta/2)$, with $s'=\sin(\theta'/2)$. This follows from the inner product of the lifts, which is at least $\cos((\theta+\theta')/2)>0$. Hence $\delta$ increases with $\eta$, and the bisector registration minimizes the larger of the two angular distances. Its minimum is

$$
4\arcsin\sqrt{\sin^2((\theta-\theta')/4)+ss'\sin^2((\alpha-\alpha')/4)}.
$$

In particular, for equal rotation angles and two fixed, distinct axis separations, the registered angular distance is of order $\theta$, while the difference of product traces is of order $\theta^2$. The same pair of loops thus gives a direct comparison between geometric displacement and its attenuation in the trace projection.

Suppose the common angle is known only to lie in an interval $0<\theta_-\le\theta\le\theta_+<\pi/2$. Write $u=\sin^2(\theta/2)\in[u_-,u_+]$ and $v=1-\cos\alpha\in[0,2]$. The single-rotation trace is $3-4u$ and the relative-product trace is $4(1-uv)^2-1$, with raw error bounds $\varepsilon_s,\varepsilon_r$, respectively. Put $\eta=\varepsilon_s/2$, $\kappa=\varepsilon_r/2$, $F(z)=(1-\sqrt{(1-z)^2+\kappa})_+$ and $M(u)=\min(u+\eta,u_+)$. With $u_0=\max(u_-,u_+-\eta)$, the exact minimax error for the axis overlap is

$$
1-\frac12\min\left\{\frac{F(2u_-)}{M(u_-)},\,\frac{F(2u_0)}{u_+}\right\}.
$$

Two models can share a report when their $u$ values differ by at most $\eta$ and their squared relative quaternion scalar parts differ by at most $\kappa$. For the model with the larger $v$ and angle parameter $u$, the least compatible $v'$ in the other model is $F(uv)/M(u)$. Monotonicity and the Lipschitz bound for $F$ let the worst difference reach $v=2$. The remaining ratio attains its minimum at an endpoint where the denominator is affine, and is nondecreasing where the denominator is constant. The two endpoints give the formula above. The midpoint of the compatible overlap extremes achieves the error bound. Two models with a shared report give the matching lower bound. Nonparallel axes can approach the same supremum.

Assume classical RH and use Cayley calibration $u(\gamma)=1/(4\gamma^2+1)$ on the height window $[H,rH]$ with $r>1$. Let $\varepsilon_s=A/H^2$ and $\varepsilon_r=B/H^2$. As $H$ increases, the expression tends to

$$
1-\frac{(1/(2r^2)-B/4)_+}{2\min(1/(4r^2)+A/2,\,1/4)}.
$$

The limit is the same when the heights are restricted to actual zeros in the window and the axes remain continuously preparable. The zero count makes the scaled height grid dense in the limit. Approaching the two heights from the feasible side and recomputing the smaller axis difference at their actual calibrated values preserves both trace error bounds. [Exact interval, matching pair, and zero-window limit](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7287992745)

### Optimal Common Registration Near a Half-Turn {#ou-s3-native-full-angle-registration}

`ARGUED` When $\theta+\theta'$ exceeds $\pi$, the quaternion lifts of corresponding rotations can have a negative inner product. The rotation distance uses the absolute value of that product. Let the two ordered pairs still have common angles $\theta,\theta'\in(0,\pi]$ and oriented axis separations $\alpha,\alpha'\in(0,\pi)$. A half-turn axis can be given either orientation. Put $a=\cos(\theta/2)\cos(\theta'/2)$, $b=\sin(\theta/2)\sin(\theta'/2)$ and $\gamma=|\alpha+\alpha'-\pi|$. The smallest possible maximum rotation distance under a common registration is $2\arccos(\max(m_{\mathrm{same}},m_{\mathrm{mixed}}))$, where

$$
\begin{aligned}
m_{\mathrm{same}}&=a+b\cos(|\alpha-\alpha'|/2),\\
m_{\mathrm{mixed}}&=
\begin{cases}
b-a, & a\ge b\sin^2(\gamma/2),\\
b\cos(\gamma/2)\sqrt{1-\dfrac{a^2}{b^2\sin^2(\gamma/2)}},
& a<b\sin^2(\gamma/2).
\end{cases}
\end{aligned}
$$

Let $u_i$ and $v_i$ be the axes in the first and second pairs, and write $U$ for their common registration. Minimizing the larger rotation distance amounts to maximizing the smaller of the two absolute quaternion inner products $\min_i|a+b\,u_i\cdot Uv_i|$. Each absolute value is the greater of its two signed values. We can fix the two signs, maximize over registrations, and then compare the four sign choices.

With two positive signs, aligning the bisectors attains $m_{\mathrm{same}}$. With two negative signs, reversing both axes in the second pair preserves their separation $\alpha'$. This gives the same cosine term with offset $-a$, yielding a value at most $m_{\mathrm{same}}$. With one negative sign, reverse only its corresponding axis, giving a separation of $\pi-\alpha'$. Let $t,s$ be the resulting axis mismatches for the negative and positive terms. The spherical triangle inequality gives $t+s\ge\gamma$. Placing both axis pairs on the same oriented great circle realizes any nonnegative split with $t+s=\gamma$. If the sum is larger, there is a split on this boundary with both mismatches weakly decreased. It therefore suffices to maximize

$$
\min\{ -a+b\cos t,\ a+b\cos(\gamma-t)\},
\qquad 0\le t\le\gamma .
$$

The first term decreases and the second increases. If $a\ge b\sin^2(\gamma/2)$, the first term is already at most the second at $t=0$, and the maximum is $b-a$. Otherwise the terms meet at the maximum, where $\sin(\gamma/2-t)=a/(b\sin(\gamma/2))$. Substitution into the first term gives the second case above. Exchanging the negative and positive labels leaves the maximum unchanged.

For example, take $2\arccos(1/5)$ as the common angle in both pairs, with axis separations $\pi/3$ and $2\pi/3$. Then $m_{\mathrm{same}}=(1+12\sqrt3)/25$ and $m_{\mathrm{mixed}}=23/25$, so the optimal maximum distance is $2\arccos(23/25)$. When the two common angles sum to less than $\pi$, $a>b$ gives a negative mixed-sign score, and the formula recovers the bisector registration.

If either common angle is a half-turn, $a=0$. Reversing either axis in that pair exchanges the two scores and preserves the optimal distance. When $\theta=\theta'=\pi$, the distance reduces to $\min\{|\alpha-\alpha'|,|\alpha+\alpha'-\pi|\}$. The common conjugacy class of an ordered pair of half-turns therefore retains only the smaller angle between the unoriented axes.

### One Open Set Works at Every Integer Bandwidth {#ou-s3-native-all-bandwidth-open-set}

`ARGUED` Write $S_L(d,e)$ for the real span of the polarized sum $Q(f,g)$ with $f,g\in V_L$. For a fixed pair, $S_{L-1}(d,e)\subseteq S_L(d,e)$. The following finite conditions imply $S_L(d,e)=V_{2L}$ simultaneously for every integer $L\ge2$.

- The skew parts of $d,e,de^{-1},de,ed$ give five nonzero, pairwise nonparallel axis vectors.
- With $u,v$ the axis vectors of $d,e$, set $w=v\times dv$ and $z=u\times eu$. The sets of lines $\{\mathbb Ru,\mathbb Rw\}$ and $\{\mathbb Rv,\mathbb Rz\}$ are disjoint, and all four vectors are nonzero.
- The polarized sums at bandwidths two and three span $V_4$ and $V_6$, respectively.

The first condition excludes the identity and half-turns for $d,e$. Squaring preserves their projective eigenlines. The graph argument for the top spin gives the same shared quadratic. At its two roots, $D$ can neither fix nor exchange the eigenlines, so the two evaluations are still independent. This uses the separated axes and the exclusion of half-turns.

For the next spin, put $J=L-1$. Every weight sum $s\in[-2J+1,2J-1]$ is a sum of distinct integers $k,l$ in $[-J,J]$. Choose neighbors when $s$ is odd and a pair two apart when $s$ is even. Thus the phase difference $e^{il\theta_d}-e^{ik\theta_d}$ is nonzero whenever $e^{i\theta_d}\ne1$ and $e^{2i\theta_d}\ne1$. The same holds for $e$. The second condition makes the two quartics in the preceding argument coprime, so their multiples fill the next spin. Now induct from bandwidth three. Nestedness supplies $V_{2L-2}$ from $S_{L-1}$, and the two arguments supply the remaining spins.

The axis conditions are nonvanishing conditions for finitely many polynomials. The two low-bandwidth conditions can also be expressed by nonvanishing sums of squared maximal minors. Both native loop pairs satisfy the three conditions, so these conditions define one nonempty real Zariski-open subset of $SO(3)^2$. Its complement is the zero set of a nonzero real analytic function and has Haar measure zero and empty interior. For the loop rotations $g,h$ in these comparisons, the substitution $d=g^{-1}h$, $e=g^{-1}dg$ pulls back the same finite conditions. This map is polynomial on rotation matrices and the native loop pairs still witness nonvanishing, so the pullback also gives an open set of full Haar measure in the loop parameters.

This open set contains finite-order relative rotations arbitrarily close to the two native pairs. If $d$ has order $q$, the single difference at $L=q$ kills right weight $q$, so products of differences miss right weight $2q$. The summed energies still recover all Haar moments when the finite conditions hold. The result establishes identifiability for each bandwidth. The inverse amplification of readout errors also depends on the smallest singular value of the finite-dimensional map.

### How Summed-Energy Error Affects the Haar Moments {#ou-s3-native-energy-moment-stability}

`ARGUED` Choose a real Haar-orthonormal basis $f_i$ of $V_L$. The difference between the moments of two frame distributions on $V_{2L}$ has a unique representative $h$ under the Haar inner product. Both distributions have mass one, so $h$ has mean zero. Their polarized energy error is the matrix $A^*h=(\langle h,Q(f_i,f_j)\rangle_{\mathrm{Haar}})_{ij}$, where $A(M)=\sum_{ij}M_{ij}Q(f_i,f_j)$ and matrices carry the Frobenius norm.

Write $K_L(t)=\sum_{\ell=0}^L(2\ell+1)\chi_\ell(t)$, where $\chi_\ell$ is the spin-$\ell$ character. The reproducing identity $\sum_i f_i(x)f_i(y)=K_L(x^{-1}y)$ gives $AA^*$ the integral kernel $k_L(x^{-1}y)$, with

$$
\begin{aligned}
C_{rs}(t)&=K_L(t)-K_L(r^{-1}t)-K_L(ts)+K_L(r^{-1}ts),\\
k_L(t)&=\sum_{r,s\in\{d,e\}} C_{rs}(t)^2 .
\end{aligned}
$$

The first expression is the inner product of two vectors of difference readings. Summing over each of the two basis indices gives its square. Left-translation invariance splits $AA^*$ into spin blocks. The spin-$j$ block is $B_j=\int k_L(t)D_j(t)\,dt$, with one copy per left index, where $D_j$ is the spin-$j$ unitary representation and the integral uses Haar probability. For the two native loop pairs, the spanning result above makes the blocks positive definite for integer $L\ge2$. Put $\lambda_*=\min_{1\le j\le2L}\lambda_{\min}(B_j)$. Then

$$
\|h\|_{L^2(\mathrm{Haar})}\le
\frac{\|A^*h\|_{\mathrm F}}{\sqrt{\lambda_*}} .
$$

A real mean-zero eigenfunction at the smallest eigenvalue attains equality. Adding a sufficiently small multiple of it to the Haar density produces a probability density. If the only data bound is a summed-energy error at most $\eta$ for every unit readout, the symmetric matrix $A^*h$ has operator norm at most $\eta$. The constant readout lies in its kernel, so $\|A^*h\|_{\mathrm F}\le\sqrt{\dim V_L-1}\,\eta$. At bandwidth one, the common normal to the two relative rotation axes gives three unidentifiable directions. [Exact bandwidth-one example](#ou-s3-native-combined-spin-one-obstruction)

For both loop pairs, the floating-point calculation puts the smallest eigenvalue in spin $2L$ for $2\le L\le8$. At $L=2,6,8$, the Frobenius error multiplier $1/\sqrt{\lambda_*}$ is about $0.98233,0.33870,0.55945$, respectively. With the constant moment excluded, the condition number is about $11.255$ at $L=2$ and $69.93$ at $L=8$. The block integrals use equally spaced samples in each of two phase angles and Gauss–Legendre quadrature in the uniform radial variable. The integrands have total quaternion degree at most $8L$, and the zero phase modes have radial degree at most $4L$. Two quadrature grids gave matching results. At bandwidths one and two, a direct calculation with orthonormalized homogeneous polynomials also reproduced the full spectrum, with maximum absolute eigenvalue difference below $4.3\times10^{-13}$.

### Spinwise Error Bounds When the Rotations Change {#ou-s3-native-energy-rotation-perturbation}

`ARGUED` Easing the corners of the rational loops changes the rotations used in the differences. Pair the two relative rotations before and after the change as $r,r'$, and write $A'$ for the new polarization map. Let $\operatorname{ang}(r)\in[0,\pi]$ be the rotation angle and $\delta_r=\operatorname{ang}(r^{-1}r')$ the angular distance. For unit quaternion lifts $q,q'$, this distance is $2\arccos|\langle q,q'\rangle|$, independent of the signs of the lifts. On $V_L$, right translation by a rotation through $\theta$ has weight phases $e^{im\theta}$ with $-L\le m\le L$. Hence

$$
\rho_L(\theta)=2\max_{1\le m\le L}|\sin(m\theta/2)|,\qquad
\|I-R_r\|=\rho_L(\operatorname{ang}r),\qquad
\|R_r-R_{r'}\|=\rho_L(\delta_r).
$$

Let $N_L(f\otimes g)=fg$, and let $P_j$ project onto all spin-$j$ matrix coefficients. In an orthonormal basis, the Hilbert tensor norm is the Frobenius norm of the coefficient matrix. The reproducing identity gives $N_LN_L^*$ the kernel $K_L(x^{-1}y)^2$. The character product is $\chi_a\chi_b=\sum_{j=|a-b|}^{a+b}\chi_j$, and convolution with $\chi_j$ acts on spin $j$ by the scalar $1/(2j+1)$. Therefore

$$
c_j^2=\|P_jN_L\|^2
=\frac{\sum_{a,b=0}^{L}(2a+1)(2b+1)\,\mathbf 1_{\{|a-b|\le j\le a+b\}}}{2j+1}.
$$

Only $a=b=L$ contributes to the highest spin, so $c_{2L}=(2L+1)/\sqrt{4L+1}$. Write $A=N_L\sum_r\Delta_r\otimes\Delta_r$ and put $\Delta_{r'}=I-R_{r'}$. Each tensor difference expands as $(\Delta_r-\Delta_{r'})\otimes\Delta_r+\Delta_{r'}\otimes(\Delta_r-\Delta_{r'})$. The change in the operator on each output spin then satisfies $\|P_j(A-A')\|\le c_j S$, where

$$
S=\sum_r[\rho_L(\operatorname{ang}r)+\rho_L(\operatorname{ang}r')]\rho_L(\delta_r).
$$

Both maps commute with left translations, so distinct spins contribute orthogonally in the adjoint readout. Put $\sigma_j=\sqrt{\lambda_{\min}(B_j)}$. Applying the reverse triangle inequality on each spin bounds the smallest singular value of the new map on the nonconstant moments from below by

$$
\beta=\max\!\left(0,\min_{1\le j\le2L}(\sigma_j-c_j S)\right).
$$

When $\beta>0$, the new rotations still identify every nonconstant moment. With the new Haar energies as the baseline and the pseudoinverse of $(A')^*$ as the reconstruction map, the Frobenius readout noise is amplified by at most $1/\beta$. Reconstruction with the original operator from readings centered at the new Haar baseline also incurs the operator mismatch $(A'-A)^*h$. The angular distances between the two native pairs are approximately $5.48506\times10^{-6}$ and $1.11612\times10^{-5}$ radians. Taking the rational loops as the reference, the floating-point spectra at $L=2,6,8$ give $1/\beta$ of approximately $0.98250,0.33881,0.55993$.

## Nine equal-weight frames reproduce the bandwidth-one comparison energies {#ou-s3-native-combined-spin-one-obstruction}

`ARGUED` Let $m$ be Haar probability on $SO(3)$ and let $u,v$ be unit axes of the relative rotations $d,e$. Take a unit vector $\nu$ perpendicular to both axes and any unit vector $a$. Write $H(X)=a^{\mathsf T}X\nu$. For a real bandwidth-one readout $F(X)=a_0+\operatorname{tr}(M^{\mathsf T}X)$, sum the squared differences at the same reference frame $X$.

$$
E_F(X)=(F(X)-F(Xd))^2+(F(X)-F(Xe))^2.
$$

Set $B_r=I-r$ and $N_r=MB_r^{\mathsf T}$, so $F(X)-F(Xr)=\operatorname{tr}(N_r^{\mathsf T}X)$. The third Haar moment is $\int X_{i\alpha}X_{j\beta}X_{k\gamma}\,dm=\epsilon_{ijk}\epsilon_{\alpha\beta\gamma}/6$. Contracting this identity with the coefficients gives

$$
\int (F(X)-F(Xr))^2 H(X)\,dm
=\tfrac13 a^{\mathsf T}\operatorname{cof}(M)\operatorname{cof}(B_r^{\mathsf T})\nu.
$$

Here $\operatorname{cof}$ denotes the cofactor matrix. A rotation through $\theta_r$ about $u_r$ gives $\operatorname{cof}(B_r^{\mathsf T})=2(1-\cos\theta_r)u_ru_r^{\mathsf T}$, so the right-hand side vanishes. Since $H$ has zero Haar mean, $1+\eta H$ is a strictly positive continuous probability density for $0<|\eta|<1$. It preserves the Haar integral of every $E_F$ and gives $H$ mean $\eta/3$. [Two comparisons at common frames](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-s3-native-finite-common-frame)

Nine equal-weight frames also suffice. Let $C_a,C_\nu$ rotate through $2\pi/3$ about $a,\nu$, respectively. Choose $X_0$ with $a^{\mathsf T}X_0\nu=1/\sqrt3$ and take

$$
X_{ij}=C_a^iX_0C_\nu^j,\qquad 0\le i,j<3 .
$$

The order-three subgroups about $a$ and $X_0\nu$ intersect only at the identity because their axes differ, so the nine frames are distinct. The two cyclic averages in spin one project onto $a$ and $\nu$, giving $\operatorname{avg}_{i,j}X_{ij}=a\nu^{\mathsf T}/\sqrt3$. In the spin-two space of symmetric traceless matrices, the two projections are onto the lines of $aa^{\mathsf T}-I/3$ and $\nu\nu^{\mathsf T}-I/3$. The coefficient of $X_0$ between these lines is proportional to $(a^{\mathsf T}X_0\nu)^2-1/3=0$, so all spin-two moments vanish. Each squared difference lies in spins zero through two, and its spin-one right direction lies along $u_r$. Thus the nine frames reproduce the Haar values of both individual energies and their sum while giving $H$ mean $1/\sqrt3$. The reference frames are specified externally.

### Moments determined by the comparison energies

Polarize $E_F$. The tensor square of the standard representation splits into a symmetric part with spins zero and two and an antisymmetric part with spin one. Summing the energies of the nine matrix-entry readouts gives the positive constant $\sum_{r=d,e}\|B_r\|_{\mathrm F}^2$. The spin-one right map is $\sum_{r=d,e}\operatorname{cof}(B_r)$, with range $\operatorname{span}(u,v)$, so six spin-one moments are visible.

The adjoint of the spin-two right map sends a symmetric traceless matrix $Y$ to the symmetric matrix $B_d^{\mathsf T}YB_d+B_e^{\mathsf T}YB_e$. If the sum vanishes, both summands have range in the shared line $\mathbb R\nu$ of the two planes perpendicular to the axes and equal $\pm t\nu\nu^{\mathsf T}$. On the plane perpendicular to its axis, $B_r$ is invertible and $\nu^{\mathsf T}B_r^{-1}\nu=1/2$. Evaluating $\nu^{\mathsf T}Y\nu$ using both planes gives $t/4=-t/4$. The quadratic form of $Y$ therefore vanishes on both planes and is a multiple of $(u\cdot x)(v\cdot x)$. For the unrounded rational pair, the unit axes satisfy $u\cdot v=662/1187$. For the fixed rounded pair, the two relative skew-axis vectors reduce to $(599,215,304)$ and $(201,428,598)$ modulo $1009$ under the specialization $\sqrt3\mapsto149$, $\sqrt{14}\mapsto425$, $\sqrt{1+s^2}\mapsto229$. The denominators in the fillet and geodesic formulas are invertible at this specialization. The dot product reduces to $701$, so the rounded axes also have nonzero dot product. In either case the trace of the quadratic form forces the multiple to vanish. All twenty-five spin-two moments are visible. Together with the constant and the six spin-one moments, they give thirty-two visible dimensions, leaving three first moments in the right direction $\nu$.

Run `python3 books/omega-unification/replay/native-rounded-axis-certificate.py` from the repository root to reconstruct the rounded axes.

## Haar Moment Denominators and Localization {#ou-s3-native-haar-moment-denominators}

`ARGUED` Let $\mu$ be normalized Haar measure on $SO(3)$. The least common denominator of the Haar integrals of integer-coefficient polynomials of degree at most $B\ge1$ in the rotation entries is

$$
H_B=\frac{\operatorname{lcm}(1,2,\ldots,B+1)}{2}.
$$

For constants, $H_0=1$.

The rotation entries are quadratic polynomials with integer coefficients in the coordinates of a unit quaternion. Sphere integration kills terms with an odd exponent. For $m=\sum_{i=0}^3 a_i\le B$, the remaining quaternion moments are

$$
\int_{S^3}\prod_{i=0}^3 q_i^{2a_i}\,d\sigma(q)
=\frac{\prod_{i=0}^3(2a_i-1)!!}{2^m(m+1)!},
$$

where $\sigma$ is normalized sphere measure and $(-1)!!=1$. For an odd prime power $q=p^r$, put $r_i=a_i\bmod q$. Rewriting the double factorials as $(2a_i)!/(2^{a_i}a_i!)$ and using Legendre's formula gives the contribution at $q$ to the denominator valuation

$$
\left\lfloor\frac{1+\sum_i r_i}{q}\right\rfloor
-\#\{i:r_i\ge(q+1)/2\}.
$$

If $t$ residues meet the threshold, then $1+\sum_i r_i\le1+(4+t)(q-1)/2<(t+2)q$, so the contribution is at most one. For $q>m+1$, the original denominator factorial contributes nothing and the net contribution is at most zero. The denominator exponent at an odd prime $p$ is therefore at most $\lfloor\log_p(B+1)\rfloor$. Under Haar measure $R_{33}$ is uniform on $[-1,1]$, so $\int R_{33}^{2j}\,d\mu=1/(2j+1)$. Taking $2j+1=p^r\le B+1$ attains each required odd prime power.

At the prime two, take $\omega^2+\omega+1=0$ and let $W$ have columns $(1,\omega,\omega^2)^{\mathsf T}$, $(1,\omega^2,\omega)^{\mathsf T}$, and $(1,1,1)^{\mathsf T}$. Then $W^{\mathsf T}W=3J$, where $J$ swaps the first two coordinates. Thus $W,W^{-1}$ have entries in $\mathbb Z[\omega,1/3]$. After dividing $W$ by $\sqrt3$, the basis has the same complex bilinear Gram matrix as the standard weight basis $(e_1+i e_2)/\sqrt2,(e_1-i e_2)/\sqrt2,e_3$. A complex orthogonal transformation relates the two. Reversing its overall sign if necessary gives determinant one and the same conjugation action. Zariski density of the real rotations extends conjugation invariance of Haar polynomial moments to this transformation. This lets us compute moments of $W^{-1}RW$ in the standard weight basis and return to the original entries with coefficients integral at two.

In the standard weight basis, the middle Euler rotation has matrix

$$
\begin{pmatrix}
x&x-1&s\\
x-1&x&s\\
-s&-s&2x-1
\end{pmatrix},
\qquad x=(1+\cos\theta)/2,\qquad s=\sqrt{2x(1-x)}.
$$

Averaging the two outer angles retains monomials whose total row weight and total column weight are both zero. A surviving monomial contains an even number of factors $s$, because the row and column counts of nonzero weights are each even. If any factors $s$ occur, the resulting polynomial has a factor $2$. With no factors $s$, the two weight constraints force even exponents for both $x$ and $x-1$, while $2x-1\equiv1\pmod2$. Thus the averaged polynomial has degree at most $B$, with even coefficients at odd powers. Integrating uniform $x\in[0,1]$ cancels at least one factor $2$ from each even denominator. Returning to the original matrix entries gives a denominator exponent at two of at most $\max(0,\lfloor\log_2(B+1)\rfloor-1)$.

If $r=\lfloor\log_2(B+1)\rfloor\ge2$, take $k=2^r-1$ and $a=(k-1)/2$. Take $a$ factors from each of the two charged diagonal entries and one from the zero-weight diagonal. Its Haar moment is

$$
\int_0^1x^{2a}(2x-1)\,dx=\frac{k-1}{k(k+1)}.
$$

The reduced denominator has $2$-part $2^{r-1}$. Since this moment is a linear combination of the original monomial moments with coefficients integral at two, at least one of those monomials attains that exponent.

Suppose an equal-weight list of $N$ entries integrates these polynomials exactly and its node matrices have entries in $\mathcal O_K[1/D]$ for a fixed number field $K$. Multiplying each Haar moment by $N$ gives an element of $\mathcal O_K[1/D]\cap\mathbb Q=\mathbb Z[1/D]$, since clearing powers of $D$ leaves a rational algebraic integer, which is an integer. Hence $\prod_{p\nmid D}p^{v_p(H_B)}$ divides $N$. The count $N$ includes repetitions. For the unrounded rational native loops, take $D=5$.

### Binomial moments and the equal-weight preparation count {#ou-s3-native-padic-binomial}

`ARGUED` Suppose an equal-weight list of $N$ frames integrates polynomials of degree at most $B$ in the rotation entries exactly. For the rational loops the entries lie in $\mathbb Z[1/5]$, so take any odd prime $p\ne5$. For the fixed $m=2$ rounded loops put $K=F'=\mathbb Q(\sqrt{3},\sqrt{14},\sqrt{1+s^2})$, where $s$ is the sine of the rounding angle. The entries lie in $\mathcal O_K[1/D]$ with $D=5^4\cdot2251879892501^8$. Take a prime $p\nmid 2D$ that splits completely in this degree-eight multiquadratic field and use an embedding $K\hookrightarrow\mathbb Q_p$. In both cases $x=(1+R_{33})/2$ belongs to $\mathbb Z_p$ at every node and is uniform on $[0,1]$ under Haar probability. [Parameters and denominator for the fixed rounded loops](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-s3-rounded-gyroscope-words)

The polynomial $\binom{x}{k}$ takes integer values at nonnegative integers, so by density and continuity it maps $\mathbb Z_p$ into $\mathbb Z_p$. Put $c_k=\int_0^1\binom{x}{k}\,dx$. Integrating $(1+t)^x$ coefficient by coefficient gives

$$
\sum_{k\ge0}c_kt^k=\frac{t}{\log(1+t)}
=\left(1+\sum_{j\ge1}\frac{(-1)^j}{j+1}t^j\right)^{-1}.
$$

For $j\ge1$, we have $v_p(j+1)\le j/(p-1)$, with equality only at $j=p-1$. Indeed, if $a=v_p(j+1)>0$, then $j\ge p^a-1\ge a(p-1)$, with the second inequality strict for $a>1$. In the reciprocal series, each product of total degree $k$ has valuation at least $-k/(p-1)$. When $k=b(p-1)$, only the product of $b$ factors of degree $p-1$ attains that valuation. Thus $v_p(c_{b(p-1)})=-b$. Take $b=\lfloor B/(p-1)\rfloor$. Exactness makes $Nc_{b(p-1)}$ a sum of $p$-adic integers at the nodes, so

$$
v_p(N)\ge\left\lfloor\frac{B}{p-1}\right\rfloor .
$$

This is the largest denominator exponent detectable by an integer-valued polynomial in this coordinate through degree $B$. Extend the rational moment functional $\mathbb Q_p$-linearly. If $f\in\mathbb Q_p[x]$ is integer-valued on $\mathbb Z_p$, the coefficient of $\binom{x}{k}$ in its Newton expansion is the forward difference $(\Delta^k f)(0)\in\mathbb Z_p$. For $k\le B$ every $v_p(c_k)\ge-b$, and the single binomial above attains equality.

Sum the exponents with weights $\log p$. Taking floors costs at most $\sum_{p\le B+1}\log p=O(B)$. For the rational loops, omitting $2,5$ still gives $\sum_{p\le B+1}\log p/(p-1)=\log B+O(1)$. For the rounded loops, the three independent quadratic characters are simultaneously $1$ on one eighth of the reduced residue classes modulo the fixed conductor. The prime number theorem in those progressions and partial summation give $\tfrac{1}{8}\log B+O_{K,D}(1)$ for the same weighted sum after omitting $p\mid 2D$. The resulting bounds are

$$
\begin{aligned}
\log N &\ge B\log B-O(B) && \text{(rational loops)},\\
\log N &\ge \tfrac{1}{8} B\log B-O_{K,D}(B) && \text{(fixed rounded loops)}.
\end{aligned}
$$

These arithmetic bounds hold unconditionally. For the same-clock comparisons at integer bandwidth $L\ge2$, take $B=2L$, since all rotation-entry polynomials of degree at most $B$ belong to $V_B$. [Energy exactness and prefix moments](#ou-s3-native-exact-energy-moments) · [Classical prime-counting estimates](https://dlmf.nist.gov/27.12)

## Congruence obstructions for fixed-depth preparation {#ou-s3-native-fixed-depth-preparation-obstruction}

`ARGUED` Let $g,h$ be the rational loop rotations in the common base frame and put $P=\begin{pmatrix}0&1&0\\0&0&1\\1&0&0\end{pmatrix}$. Substituting the two quaternion lifts into the rotation formula over $\mathbb Z[1/5]$ gives

$$
g\equiv\begin{pmatrix}0&3&0\\0&0&3\\1&0&0\end{pmatrix},\quad
h\equiv\begin{pmatrix}0&1&0\\0&0&3\\3&0&0\end{pmatrix}\pmod4,
\qquad g\equiv h\equiv P\pmod3.
$$

For each depth-$n$ forward word with rotation $X$, the matrix $Y=XP^{-n}$ is diagonal with signs modulo $4$ and satisfies $Y\equiv I\pmod3$. Suppose an equal-weight list of $N$ such words integrates $V_{2J}$ exactly, where $J\ge1$. The count includes repetitions.

Right multiplication by $P^{-n}$ preserves Haar probability and $V_{2J}$, so we can test the moments of $Y$ directly. Its off-diagonal entries are multiples of $4$ and its diagonal entries are odd. Column orthogonality gives $Y_{12}+Y_{21}\equiv0\pmod8$, and $2Y_{21}\equiv0\pmod8$. Thus $T=(Y_{12}-Y_{21})/8$ belongs to $\mathbb Z_2$ at the nodes. Under Haar probability, $Y_{12}-Y_{21}=\pm4wz$ for a uniform unit quaternion $(w,x,y,z)$ on $S^3$. The odd moments of $T$ vanish. For even $k$ the sphere moment formula gives

$$
M_k=\int T^k\,d\mu=\frac{((k-1)!!)^2}{2^{2k}(k+1)!},
\qquad v_2(M_k)=s_2(k)-3k .
$$

Here $s_2(k)$ is the binary digit sum, $v_2(k!)=k-s_2(k)$, and $k+1$ is odd. Adding one increases the digit sum by at most one, so the valuations of the nonzero moments decrease strictly over even degrees. The falling factorial $(2J)!\binom{T}{2J}$ is monic with integer coefficients. Only its top term attains the least valuation after integration. Dividing by $(2J)!$ and using $s_2(2J)=s_2(J)$ gives

$$
v_2\left(\int\binom{T}{2J}\,d\mu\right)=-8J+2s_2(J),
\qquad v_2(N)\ge8J-2s_2(J).
$$

At $3$, the unit length of the third column gives $(Y_{33}-1)(Y_{33}+1)=-Y_{13}^2-Y_{23}^2$. Since $Y\equiv I\pmod3$, the right side is divisible by $9$ and $Y_{33}+1$ is a unit. Thus $U=(Y_{33}-1)/9$ belongs to $\mathbb Z_3$ at the nodes. Under Haar probability $U$ is uniform on $[a,0]$ with $a=-2/9$, so its degree-$j$ moment is $a^j/(j+1)$.

To compare the integrated terms of $k!\binom{U}{k}$, let $E_d(k)$ be the elementary symmetric sum of degree $d$ in $0,\ldots,k-1$. From $E_0=1$ and $E_d(k+1)-E_d(k)=kE_{d-1}(k)$, induction gives a polynomial $E_d$ of degree at most $2d$. Its values at nonnegative integers, hence its Newton coefficients, are integers. Thus $(2d)!E_d(X)\in\mathbb Z[X]$. For $d\ge1$, the zero $E_d(d-1)=0$ gives the factor $X-d+1$ over $\mathbb Z$. Evaluating at $X=k$ controls the denominator of each lower term. For $1\le d\le k$,

$$
\begin{aligned}
v_3\left(E_d(k)\frac{a^{k-d}}{k-d+1}\right)
 &\ge -2(k-d)-v_3((2d)!)\\
 &> -2k \ge v_3\left(\frac{a^k}{k+1}\right),
\end{aligned}
$$

since $v_3((2d)!)=\sum_{i\ge1}\lfloor 2d/3^i\rfloor\le d<2d$. Only the leading term attains the least valuation. After division by $k!$, the binomial moment therefore has valuation exactly $-2k-v_3((k+1)!)$. Taking $k=2J$ and using integrality at the nodes gives

$$
v_3(N)\ge4J+v_3((2J+1)!).
$$

Through degree $2J$ these exponents are optimal for univariate integer-valued tests in $T$ and $U$, respectively. For $T$, every nonzero power moment in a lower-degree falling factorial has valuation above $v_2(M_{2J})$, and its factorial divisor has valuation at most $v_2((2J)!)$. For $U$, the binomial moment denominator exponents increase strictly with degree. Newton expansion extends both bounds to every integer-valued polynomial in the respective coordinate. The same rational prefix list satisfies these two bounds together with the binomial divisibility conditions for all $p\notin\{2,3,5\}$. Under the comparison-energy exactness hypothesis at integer bandwidth $L\ge2$, take $J=L$. [Binomial moments and the equal-weight preparation count](#ou-s3-native-padic-binomial)

Under classical RH, the height-$T$ gate-word law differs in total variation from the fair depth-$n$ word law by at most $C_{\mathrm{RH}}(2^n+1)/\log T$. In the range of the law, an error below $2^{-n}$ guarantees at least one zero ordinate representing each prescribed depth-$n$ word. The divisibility conditions apply to exact equal-weight lists formed from those words. [Finite-height gate-word law](ch03-s04-poisson-preparations-and-clock-readouts.md)

## Exact Equal-Weight Cubature at One Native Clock Time {#ou-s3-native-equal-weight-existence}

`ARGUED` For the unrounded rational loop pair and the fixed algebraic rounded pair, put $B=2L$ with $L\ge1$. Existing positive rational cubature integrates $V_B$ exactly at one prefix depth $n=O(\log(L+1))$. The rational pair uses a construction over $\mathbb Q$. The rounded construction uses all eight embeddings of its totally real degree-eight field and three Galois convolution steps to obtain rational weights. Here $n$ is the final prefix depth. Let $K$ be the corresponding number field, and fix a positive integer $D$ such that multiplying either generator matrix by $D$ makes its entries algebraic integers.

Take a basis of monomials in the rotation entries that includes the constant $1$. Expand the nonconstant evaluations in a fixed integral basis of $K$ to obtain rational moment equations, keeping a normalization row of ones. Eliminate support points by moving the weights along rational affine dependencies until a weight reaches zero. The remaining support is affinely independent and has size $s\le 1+k(d_B-1)$, where $k=[K:\mathbb Q]$ and $d_B=\dim V_B$. Thus $s=O(L^3)$. Select $s$ independent rows including normalization. Multiply each nonconstant row of degree $b_i\ge1$ by $D^{nb_i}$ to obtain an integer matrix $A$. Every native word is a rotation under every embedding. Thus the integer coordinates in that row have absolute value at most $C_K D^{nb_i}$, where $C_K$ depends only on the fixed integral basis and embedding matrix.

The least common denominator of Haar moments of integer-coefficient polynomials in the rotation entries of degree at most $j\ge1$ is $H_j=\operatorname{lcm}(1,\ldots,j+1)/2$. Put $H_B^{(D)}=\prod_{p\nmid D}p^{v_p(H_B)}$. The integral-basis coordinates of a rational Haar moment are that rational number times the integer coordinates of $1$. Since $v_p(H_{b_i})\le\lfloor\log_p(b_i+1)\rfloor\le b_i$, the scaling factor $D^{nb_i}$ clears the entire denominator at each $p\mid D$ when $n\ge1$. The remaining denominator divides $H_B^{(D)}$, and the normalization row has right-hand side $1$. By Cramer’s rule, $N=H_B^{(D)}|\det A|$ makes every positive weight times $N$ a positive integer. Repeating each node that many times gives exactly $N$ list entries. Hadamard’s inequality yields

$$
N\le H_B^{(D)}s^{s/2}C_K^{s-1}D^{n\sum_{i=1}^{s-1}b_i}.
$$

Thus both loop pairs admit exact equal-weight cubature of $V_{2L}$ at one clock time with $\log N=O(L^4\log(L+1))$. The localized common denominator $H_{2L}^{(D)}$ must divide $N$. For the two specified models the integer-valued binomials give stronger asymptotic lower bounds on $\log N$, namely $2L\log L-O(L)$ for the rational loops and $\tfrac{1}{4} L\log L-O_{K,D}(L)$ for the fixed rounded loops. Here $N$ counts all prefixes with repetition. [Denominator tests on the same prefix list](#ou-s3-native-padic-binomial)

Under classical RH, a zero ordinate can select each complete route in the equal-weight list. Let $w$ be a length-$n$ prefix from the list. For either same-clock loop pair, the three routes $wgg,wgh,whg$ share this prefix and have complete length $d=n+2$. The condition $\log T\ge C2^{n+2}$ suffices to find a representative ordinate through height $T$ for every such binary word. Applying the whole-word total variation bound to a single word gave the sufficient condition $\log T\ge C_0 4^{n+2}$. The improvement comes from the first-prime binary selector. The equal duration of the two loops follows from their geometric construction. [Zero heights for individual native words](#ou-s3-native-single-word-zero-height) · [Positive rational cubature for rounded loops](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-s3-rounded-positive-rational-cubature)

## Zero Heights for Individual Native Words {#ou-s3-native-single-word-zero-height}

`ARGUED` Assume the classical Riemann hypothesis. Draw one positive zero ordinate $0<\gamma\le T$ with equal weight per analytic multiplicity and use it for the entire route. The unrounded rational pair and the fixed rounded pair use the same first-prime phase $x=\gamma\log 2/(2\pi)\bmod 1$. Write $\nu_T$ for its law. At step $j$, starting with $j=0$, select $g$ when $\cos(2\pi 2^j x)\ge0$ and $h$ when it is negative. [Binary selection of the same-clock loops](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-s3-native-holonomy-mixing)

Fold the circle onto $[0,1]$ by $u=2\operatorname{dist}(x,\mathbb Z)$. Doubling on the circle then induces the tent map $u\mapsto 2\min(u,1-u)$. Its first letter is $g$ for $u\le1/2$ and $h$ for $u>1/2$. Starting with $[0,1]$, read the prescribed word backwards and take the inverse branch for each letter. For $g$ use $v\mapsto v/2$ with $0\le v\le1$. For $h$ use $v\mapsto1-v/2$ with $0\le v<1$, since the zero cosine at $u=1/2$ selects $g$. Each step halves the interval length and the branch domains settle endpoint membership. Thus each depth-$d$ word $w$, $d\ge1$, occupies one folded interval $I_w$ of length $2^{-d}$. Its preimage $A_w$ on the circle consists of at most two arcs. The two lifts $x=u/2$ and $x=1-u/2\bmod1$ each halve length, giving total circle length $2^{-d}$.

Take the prime-$2$ marginal in the six-prime smoothing argument, with the same normalized squared Fejér kernel $K_m$ of bandwidth $H\asymp\log T$. On this coordinate the explicit formula gives $\sum_{1\le |k|\le H}|\widehat\nu_T(k)|=O(1/\log T)$. Thus $\nu_T*K_m$ has density $1+O(1/\log T)$ uniformly relative to uniform circle measure. An independent shift $Z$ drawn from $K_m$, with circle distance $\|Z\|$ from zero, satisfies $\Pr(\|Z\|\le H^{-1})\ge c_0>0$ and $\mathbb E\|Z\|=O(H^{-1})$. [Six-prime explicit formula and smoothing estimates](ch03-s04-poisson-preparations-and-clock-readouts.md)

Let $B_r$ be the closed $r$-neighborhood of the at most four endpoints of $A_w$. Its circle length is at most $8r$. From $B_r$ a shift of length at most $H^{-1}$ lands in $B_{r+H^{-1}}$, so $c_0\nu_T(B_r)\le(\nu_T*K_m)(B_{r+H^{-1}})=O(r+H^{-1})$. For a fixed shift $z$, membership in $A_w$ can change only from a starting point in $B_{\|z\|}$, including ties. Averaging over shifts and integrating the smoothed density over $A_w$ gives

$$
\left|\nu_T(A_w)-2^{-d}\right|=O(1/\log T).
$$

The constant is independent of $w$ and $d$. Hence $\log T\ge C2^d$ gives every prescribed word mass at least $2^{-d-1}$ and covers all depths $1\le d\le\lfloor\log_2(\log T/C)\rfloor$ at the same height. For arbitrary events of depth $d$ over the $64$ gates, the six-prime law gives a total variation bound of $O((2^d+1)/\log T)$. Such an event can involve every cut at every step.

To allow for readout error, restrict $I_w$ to its middle half. Its circle preimage has length $2^{-d-1}$ and still has at most four endpoints. The same estimate, with a larger $C$, gives this set mass at least $2^{-d-2}$. The middle half is at distance at least $2^{-d-2}$ from either end of $I_w$. Since folding is $2$-Lipschitz, an error of less than $2^{-d-3}$ in the initial circle phase preserves the entire word. For an ordinate estimate it suffices that $|\widehat\gamma-\gamma|<(2\pi/\log 2)2^{-d-3}$.

The Riemann–von Mangoldt count gives $N(T)\asymp T\log T$. Subtracting the counting formula with its $O(\log t)$ remainder at $\gamma+1$ and $\gamma-1$ bounds the analytic multiplicity by $m_\gamma\le N(\gamma+1)-N(\gamma-1)=O(\log(T+2))$. Under the height condition above, divide the zero count in the middle half by this multiplicity bound. Each word then has at least $cT2^{-d}$ distinct ordinates with the stated phase margin. Let $R$ be the largest number of occurrences of any complete word in the equal-weight list. The additional condition $T\ge C'R2^d$ supplies a different ordinate for each occurrence of that word. Distinct complete words have disjoint phase sets, so all ordinates selected for the list are distinct. [Riemann–von Mangoldt count in Chapter 3](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-2)
