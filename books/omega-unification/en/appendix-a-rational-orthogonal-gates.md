# G.6 Rational Inputs and Exact Right Turns of Native Gates {#sec-ou-rational-orthogonal-gates}

In the [clock experiment](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-octant-orthogonal-routes), two successive native gates can produce a right turn on the unit spinor sphere. Which turns survive when the initial spinor must have a rational homogeneous representative?

`ARGUED` Can a word of native gates take a rational ray to a state at projective angle $\pi/4$ from it, with projective fidelity $\kappa=1/2$? Write $N(X)=X\cdot X$ and $h_a=2u_a=(1,\pm1,\pm1,\pm1)$ for twice the unit trigram rotor $u_a$. Since $N(h_a)=4$, each bilateral gate $X\mapsto h_aX\bar h_b/4$ preserves rational coordinates and squared norm. Take the norm-preserving representatives $X,Y$ at any two points along the same gate sequence. Their fidelity is $\kappa(X,Y)=[(X\cdot Y)/N(X)]^2$. A rational square cannot equal $1/2$, and rescaling either homogeneous representative leaves $\kappa$ unchanged. The additional projective operation $F(X)=(1+i)X$ multiplies the squared norm by $2$. Reading $v\mapsto qvq^{-1}$ along $[1],[1+i],[i]$, the probe $i$ gives $i$ throughout, while $j$ gives $j,k,-j$. [Quarter turn in OMEGA Math](https://github.com/the-omega-institute/trureturing-books/blob/fed683dcd2ae2ca272934e554f88096da4004bb6/books/omega-math/en/ch03-canonical-ternion-manifold.md#ex-ch03-five-anchors-and-closure)

How closely can one native gate approach the half-step reading? Vary the integer input $X=(a,b,-b,0)$ with $b>0$, using the same trigram $h=1+i+j+k$ for both sides of the gate. The rotation cycles the three imaginary coordinates, giving $Y=(a,0,b,-b)$ and passing the mod-$4$ divisibility test on every trial. With $t=a/b$ the fidelity is $\kappa(X,Y)=[(t^2-1)/(t^2+2)]^2$. Taking rational $t$ tending to $\sqrt{4+3\sqrt2}$ makes this one-gate fidelity arbitrarily close to $1/2$. At $t=23/8$ it exceeds $1/2$ by $89/95922$. This family varies the input. We now fix the two gates in the clock experiment and require equal leg lengths with a right turn at their common vertex.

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

`MODEL` Use the [full Poisson preparation](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp). Share one zero ordinate $\Gamma$ between the two arms of a record, prepare independent records, and take $(1-\cos(\Gamma d_H))/2$ as the conditional click probability. An exactly equal-time control has zero click probability. Write $A$ for the full-spectrum coefficient in $1-\Re F(d)\sim(A/2)|d|\log(1/|d|)$. For a fixed frequency band, renormalize the retained law and let $V$ be its positive second moment. To obtain at least one click with miss probability at most a fixed $0<\alpha<1$, the minimum independent record counts for the two preparations satisfy

$$
M_{\rm full}\sim\frac{H^4\log(1/\alpha)}{16A\log H},
\qquad M_{\rm band}\sim\frac{H^8\log(1/\alpha)}{64V}.
$$

The full-spectrum click probability per record is asymptotic to $16A\log H/H^4$. In a fixed band the quadratic cosine term gives $Vd_H^2/4$. For single-record probability $p$, the chance of missing every click in $M$ records is $(1-p)^M$. Resolving these routes depends on the spectrum the observer can prepare and the number of independent records.

`MODEL` The Pell-family calculation uses an independent preparation for each record. In a different equal-leg experiment on the octant, a block of $d$ trials shares one preparation, and the detector counts clicks. Compare the direct arc $i\to k$ with the broken route $i\to j\to k$ using one fixed unit direction for both the input and detector axes. At each trial draw a fresh right rotation $B$ and relative gate $Q$ independently of the height and the other trials. Take $B$ uniform on the twelve tetrahedral rotations and independently choose $Q$ as a half-turn about $y$ or $z$ with probabilities $2/3$ and $1/3$. The left rotation is $BQ$. Set $h=\log(65/64)$. The [critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) gives each nontrivial zero the form $1/2+i\gamma$. Draw a signed ordinate with probability proportional to its analytic multiplicity times $2(\cosh h-\cos(h\gamma))/(1+\gamma^2)$. The block shares $V=(1-\cos(\gamma\log 3))/2$. Set $s=2V-1$ and use the co-mounted detector model with conditional mean operators $M_D=\operatorname{diag}(-1,s,-s)$ and $M_B=\operatorname{diag}(s,-1,-s)$. For a fixed common unit axis $w$, the click probability is one half plus half the reading $w^{\mathsf T}BQM B^{\mathsf T}w$. Uniform tetrahedral conjugation averages the reading to $\operatorname{tr}(QM)/3$. Averaging over $Q$ then gives the conditional direct and broken click probabilities $p_\pm(V)=(5\pm2V)/9$. An integer preparation also draws once per block, sampling an integer point $x^2+y^2=R^2$ with arbitrary fixed probability weights on one positive integer radius. Set $V=y^2/R^2$ and use the same Bernoulli response functions. [Common detector axis and gate distribution](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7291281377)

`ARGUED` Write $C$ for the number of clicks in the $d$ trials and $(n)_k=n(n-1)\cdots(n-k+1)$. Conditional independence gives $\mathbb E[(C)_k]/(d)_k=\mathbb E[p_\pm(V)^k]$ for $1\le k\le d$. The factorial moments determine a count law supported on $0,\ldots,d$, and both affine click functions have nonzero slope. An integer preparation weighted for this fixed population therefore matches all count probabilities on one route exactly when the two laws of $V$ agree through degree $d$. The same weights then work on the other route.

`CERT` Radius $5$ gives the four levels $0,9/25,16/25,1$. In that order the unique weights matching the first three moments are approximately $0.11133140,0.21921078,0.38575529,0.28370253$. With four trials per block, this preparation and the original spectrum give different count distributions. The polynomial $P(v)=v(v-9/25)(v-16/25)(v-1)$ vanishes at each level, while the full spectrum gives $\mathbb E P(V)\simeq-0.0050314599434351$. Expanding the binomial probabilities for four trials cancels all terms through degree three. The five differences in count probabilities alternate in sign. Their total variation is $8(2/9)^4|\mathbb E P(V)|\simeq0.00009815986477057$, attained by sorting the counts by parity. Enumerate the allowed levels $v$ at each candidate radius. Moment matching is possible precisely when the target moment vector lies in the convex hull of the points $(v,v^2,\ldots,v^d)$. For $d=1,\ldots,8$, testing the radii in increasing order gives least positive integer radii $1,5,5,25,25,65,65,205$, respectively. [Population moment criterion, lattice enumeration, and prime-side enclosures](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7292228035)

`ARGUED` Return now to the small arcs of the Pell family. They can be concatenated repeatedly on the same input. Compare the closed words $(30030,14,33)$ and $(910,33)$, where $33$ is the inverse of $910$. Both arms return exactly to the initial spinor each cycle with positive overlap on every leg. Write $s=S/N,\ g=(S^2+16)/N^2$. The slower arm takes normalized time $c_H=-2\log s-\log g\sim16/H$ per cycle. Give each arm a fixed normalized time budget $T>0$. The maximum number of complete cycles is $m=\lfloor T/c_H\rfloor$, so

$$
m\sim TH/16,\qquad m d_H\sim T/H^3 .
$$

This is the largest accumulated clock difference within this family of closed words at the stated budget. The calculation uses the common inverse gate and the expansions $1-s\sim4/H,\ 1-g\sim8/H$.

`MODEL` For the symmetric full-spectrum preparation of the Pell family, first share one ordinate across the entire path and make one click measurement after phase accumulation. Its probability is $[1-F(md_H)]/2\sim(3AT/4)\log H/H^3$. Drawing a fresh independent ordinate on each cycle and sharing it across both arms of that cycle gives $[1-F(d_H)^m]/2\sim AT\log H/H^3$ for the same measurement, since $m[1-F(d_H)]\to0$. In a symmetric fixed frequency band the corresponding leading terms are $V(md_H)^2/4$ and $Vm d_H^2/4$. Comparing the two concatenation experiments requires specifying how long the clock reference is held fixed within a record.

`CERT` Could a different common reset word shorten each cycle and allow more repetitions within the time budget? For every input in this Pell family, the single gate $33$ already minimizes logarithmic return time from the common endpoint to the original spinor among positive-overlap paths using all $64$ gates. This comparison varies the common reset word with both outward paths fixed as above.

At the first height $H=25$, start at the endpoint and store the largest rational path overlap product for each state. Process the available state of largest product and try every gate. The original spinor is first removed from the queue with product exactly $g$. The remaining inputs have $H\ge193$ and chord distance $\rho$ from the unit spinor $1$ satisfying $\rho^2\le6/H+10/H^2<1/25$. Until the first gate with unequal left and right factors, each step acts by conjugation and preserves this distance. That gate moves $1$ by at least a unit chord, so its step from the current state has length greater than $3/5$. The direct reset has chord less than $2/5$, leaving only gates with equal factors to consider.

Put $r=x/y$ and remove the common scale $4y$ from the imaginary coordinates. From $(-1,0,r)$ to $(r,1,0)$ each conjugation gate acts by a signed coordinate permutation. Let $L$ be the direct squared edge length. The time along a path is at least the sum of $1-h$ over its steps, with $h$ the step overlap. Direct time is at most $(1-g)/g$, and $g>23/25$. Hence any competitive path has total squared edge length at most $11L/10$. Loops between repeated states can be removed. The recurrence gives $2618/1000\le r\le8/3$. Bound each squared coordinate difference from below on this interval and $L$ from above, then enumerate simple prefixes from the common endpoint that fit the budget. There are $21$ prefixes including the empty one. Only $(33)$ and $(2145,1)$ reach the original state. The latter retraces the two original legs and gives product $s^2<g$.

## Unequal legs

`CERT` Unequal legs allow an integer input to give an exact right turn. Normalize the homogeneous vector $(-109,25,63,-13)$ and apply gates $30030,14$ in order. Let $a,b$ be the angular lengths of the two short legs and $c$ that of the direct arc. The three inner products give $\cos a=54/73$, $\cos b=50/57$ and $\cos c=(54/73)(50/57)$. The spherical cosine law gives a right angle at the turn. The direct gate $910$ reaches the same spinor.

<a id="ou-native-unequal-altitude-clock-split"></a>

**What do the endpoint overlap and corner height tell us about the two leg clocks?** `ARGUED` Write $u=\cos a,\ v=\cos b$ for the leg cosines of a spherical right turn and $p=uv\in(0,1)$ for the endpoint overlap. In a common spatial frame one can measure the height $h$ of the corner above the direct arc. This is also the distance between the paths when arbitrary continuous monotone retiming is allowed. Put $s=\sin^2h$ and use the calibrated logarithmic readings $T_1=-K\log u,\ T_2=-K\log v$ with $K>0$. [Trace distance and altitude](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-right-trace-distance)

$$
s_*=\frac{1-p}{1+p},\qquad
(1-p^2)(s_*-s)=(u-v)^2
=2p\bigl(\cosh((T_1-T_2)/K)-1\bigr).
$$

The first equality follows by expanding the height formula $(1-p^2)s=(1-u^2)(1-v^2)$. At fixed $p$, let the larger leg cosine $u$ run from $\sqrt p$ towards $1$ with $v=p/u$. The two real acute legs realize exactly $0<s\le s_*$. Equal legs reach the maximum, and including a zero-length leg adds $s=0$. This interval describes right turns on the round sphere. A specified pair of native gates at rational input can impose additional restrictions. The total clock reading is $U=-K\log p$. The individual readings are $(U-D)/2$ and $(U+D)/2$, where
$$
D=|T_1-T_2|=M_p(s_*-s),\qquad
M_p(t)=2K\operatorname{arsinh}\sqrt{\frac{(1-p^2)t}{4p}} .
$$
Exchanging the legs preserves $p,s$, so these two spatial observations determine the readings up to exchange. A separate measurement of the Levi-Civita rotation magnitude $\Phi$ around the same triangle gives a consistency check. From $\tan(\Phi/2)=\tan(a/2)\tan(b/2)$ one obtains $\sin^2\Phi=s\,s_*$. [Parallel transport and the split clock](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-isotropic-speed-transport)

Hold $p$ exact. If two feasible values of $s$ differ by at most $\delta$, where $0<\delta<s_*$, the largest possible difference in recovered $D$ is $M_p(\delta)$. Indeed, $M_p$ is increasing and concave with $M_p(0)=0$, and $s=s_*$, $s'=s_*-\delta$ attain the bound. Near equal legs the worst error in the clock difference is therefore asymptotic to $K\sqrt{(1-p^2)/p}\,\sqrt\delta$. Each sorted leg reading has half this error. For the integer input above, $p=900/1387$, $s=1807337/10023921$ and $s_*=487/2287$. The recovered difference is exactly $K\log(1825/1539)$. At this particular $p$, balance requires the irrational leg cosine $30/\sqrt{1387}$. The continuous spherical model attains the worst error, while the bound also applies to the rational native inputs.

Suppose one also records where the perpendicular foot falls along the direct arc. Let $\lambda$ be its angular distance in radians from the labelled start and $c=\arccos p$ the angular length of the direct arc. The normalized projection gives $u=\cos h\cos\lambda$ and $v=\cos h\cos(c-\lambda)$. The signed difference and its derivative are
$$
J=T_1-T_2=K\log\frac{\cos(c-\lambda)}{\cos\lambda},\qquad
\frac{dJ}{d\lambda}=\frac{K\sin c}{\cos\lambda\cos(c-\lambda)} .
$$
For $0<\lambda<c<\pi/2$ the denominator equals $[p+\cos(2\lambda-c)]/2$. Every interior foot occurs in a real spherical right turn by setting $\cos^2h=p/[\cos\lambda\cos(c-\lambda)]$. At fixed $p$, changing the foot reading by at most $\eta$ radians changes the signed clock difference by at most $K\tan(c)\,\eta$. This global Lipschitz constant is sharp. The derivative approaches $K\tan c$ at either endpoint and stays strictly below it inside the arc. At equal legs the foot bisects the arc and the slope is $2K\tan(c/2)$. Reflecting the foot to $c-\lambda$ preserves the height and reverses the sign of $J$. In the integer example $v>u$, hence $\lambda>c/2$ and the first leg takes longer on this clock.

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

`ARGUED` Take two shortest arcs on the unit two-sphere, with start $A$, right-angle turn $B$, and endpoint $C$. Let the leg angles be $\alpha,\beta\in(0,\pi/2)$ and suppose their half-angle tangents $s=\tan(\alpha/2)$ and $t=\tan(\beta/2)$ are rational. In the frame formed by $B$ and the two orthogonal unit tangents at the turn, all three vertices have rational coordinates because both leg angles have rational sines and cosines. Compare the direct shortest rotation, the two leg rotations composed in order, and the relative rotation obtained by following the two legs and then undoing the direct rotation.

Write $D,F,R$ for the squared scalar parts of the respective unit quaternion lifts, and set $P=(1+s^2)(1+t^2)$ and $Q=1+s^2t^2$. Since $A\cdot C=\cos\alpha\cos\beta$, we have $D=(1+\cos\alpha\cos\beta)/2=Q/P$. The leg rotation axes are orthogonal, so the scalar part of their quaternion product is the product of their half-angle cosines, giving $F=1/P$. The relative rotation fixes $A$, so the vector part of its lift lies along $A$. The vector part of the direct lift is perpendicular to $A$. The lift for the two legs is the direct lift times the relative lift, and the dot product of the two vector parts vanishes. Thus $F=DR$ and $R=1/Q$.

All three rotations have rational matrices. For each shortest rotation between unit endpoints $x,y$, let $Kz=(x\times y)\times z$. The rotation matrix is $I+K+K^2/(1+x\cdot y)$. For a rotation matrix $M$ whose unit quaternion lift has scalar part $w\ne0$, the three vector components are the corresponding entries of $M-M^{\mathsf T}$ divided by $4w$. For a rational rotation matrix with $w\ne0$, a rational unit lift exists exactly when $w^2$ is a rational square. The three squared scalar parts here are strictly positive, so this criterion applies to each rotation. The identity $F=DR$ implies that if any two entries are squares, the third is also a square.

In the order direct, two-leg, relative, a $1$ marks the existence of a rational unit lift. The table realizes all five possible patterns. The three patterns with exactly two rational unit lifts are excluded by $F=DR$. A reduced positive fraction is a rational square exactly when its numerator and denominator are both integer squares.

| Lift pattern | $s$ | $t$ | $D$ | $F$ | $R$ |
| --- | --- | --- | --- | --- | --- |
| `000` | $1/3$ | $1/2$ | $37/50$ | $18/25$ | $36/37$ |
| `001` | $4/5$ | $2/3$ | $289/533$ | $225/533$ | $225/289$ |
| `010` | $1/2$ | $1/2$ | $17/25$ | $16/25$ | $16/17$ |
| `100` | $9/32$ | $11/24$ | $225/289$ | $589824/770185$ | $65536/66625$ |
| `111` | $12/91$ | $9/16$ | $85264/113569$ | $2119936/2839225$ | $132496/133225$ |

[Source for the five rational unit lift patterns](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7309208147)

`ARGUED` If the product of the half-angle tangents is a rational square, write $st=(a/b)^2$ with coprime positive integers $a,b$. A rational unit lift of the relative rotation would make $Q=1/R$ a rational square, so $b^4Q=a^4+b^4$ would have a rational square root. A rational square root of an integer is an integer, which contradicts Fermat's theorem on sums of two fourth powers. For equal legs, $s=t$, so the folded rotation has $F=(1+s^2)^{-2}$, a rational square, while $R$ is nonsquare. Since $F=DR$, $D$ is also nonsquare. Thus every strictly acute equal-leg sample with rational half-angle tangent has a rational unit lift only for the folded rotation, giving pattern `010`.

The endpoint inner product $K=2R-1$ for the same unit tangent probe transported along the two routes cannot distinguish all lift patterns. Take $(s,t)=(1/4,1/4)$ and $(1/2,1/8)$. Both have $st=1/16$, giving $R=256/257$ and $K=255/257$. Substitution gives $(D,F)=(257/289,256/289)$ and $(257/325,256/325)$, respectively. The latter two fractions are reduced and their denominator $325$ is nonsquare, so the second sample has pattern `000`. [Proof of the equal-leg classification and equal-reading counterexample](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7312482137)

### Recovering orthogonality from four endpoint overlaps {#ou-four-overlap-tangent-comparison}

Take short geodesic legs on the unit sphere $S^3$. Write $\alpha_i\in(0,\pi/2)$ for the $i$th length, $c_i=\cos\alpha_i$, $s_i=\sin\alpha_i$, and $F_{pq}=\langle q_{p-1},q_q\rangle$ for the signed real endpoint overlap across legs $p$ through $q$. An empty interval has overlap one. The incoming tangent $v_p=(c_pq_p-q_{p-1})/s_p$ and the outgoing tangent $w_q=(q_q-c_qq_{q-1})/s_q$ are compared in the common ambient $\mathbb R^4$.

**Calculation.** Expanding the inner product of these tangents gives

$$
-s_ps_q\langle v_p,w_q\rangle=F_{pq}-c_pF_{p+1,q}-c_qF_{p,q-1}+c_pc_qF_{p+1,q-1}.
$$

The cosine products give zero in the same four-term expression. Substituting in order of increasing interval length shows that every endpoint overlap equals its product of leg cosines exactly when all these tangent readings vanish for $p<q$. If the total route is shorter than $\pi/2$, the direct overlaps are positive. The condition then gives equality of the direct and segmented unit logarithmic clock $T(P)=-\log P$ on each interval.

For adjacent legs the formula reduces to $F_{p,p+1}-c_pc_{p+1}=-s_ps_{p+1}\langle v_p,w_{p+1}\rangle$, the right-angle test at one join. If both local turns of a three-leg route are right, $\langle v_1,w_3\rangle$ remains to be tested. Write $u_i$ for the directions transported back along the prefix to the same initial frame. The second leg's rotation fixes $u_3$, so the third defect is exactly $-s_1s_3\,u_1\cdot u_3$. For two legs each of length $\pi/3$, tangent products $0$ and $2/3$ give signed direct overlaps $+1/4$ and $-1/4$. The routes have the same absolute overlap and projective clock. Distinguishing the tangent products requires a sign reference.

These formulas quantify the precision of the test. Suppose the leg lengths are calibrated and each endpoint overlap used in a reading may independently err by up to $\delta$. If all four entries carry error, the worst error of the recovered tangent product is

$$
\frac{(1+c_p)(1+c_q)}{s_ps_q}\,\delta .
$$

The bound is attained by aligning the signs of the errors with the four coefficients. Drop the contributions of calibrated adjacent overlaps and empty intervals. Two legs give the factor $1/(s_ps_q)$, three give $(1+c_p+c_q)/(s_ps_q)$, and four or more give the displayed factor. For actual zeros on the line given by [the critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis), if height $\gamma_i>0$ supplies the Cayley leg angle $\alpha_i=2\arctan(1/(2\gamma_i))$, the three factors are asymptotic to $1$, $3$, and $4$ times $\gamma_p\gamma_q$, respectively, as both endpoint heights grow. If the perturbed overlaps must themselves come from a second route, its Gram matrix imposes further constraints on the feasible errors.

## Repeating and reordering loops at fixed elapsed time {#ou-native-repeated-corner-orders}

Use the [two native right-corner loops](appendix-a-native-gate-calibration-and-clocks.md#ou-native-right-corner-order) based at the same point. Each of $A,B$ takes time $4\tau$.

What happens if the two orders are replayed many times? Let $U,V$ be the near-identity unit-quaternion lifts of the round-frame rotations for $AB,BA$. They have the same scalar part $\cos\eta$, with $s=\sin(\alpha/2)$ and
$$
\cos\eta=1-s^2(1-a^2),\qquad |U-V|=2s^2\sqrt{1-a^4}.
$$
Indeed the reflection interchanging the $i,j$ coordinates fixes $q$, takes $A$ to $B$ and $n_A$ to $n_B$, and reverses the orientation of the tangent space. Their oriented rotation axes consequently have dot product $-a^2$. The two quaternion products differ in the sign of their cross term.

`ARGUED` Raising each product to the $N$th power multiplies the difference of their vector parts by $\sin(N\eta)/\sin\eta$. Their scalar parts still agree. For all sufficiently small $t$, uniformly in $N\ge1$, the principal frame discrepancy between the two $N$-fold replays is therefore
$$
4\arcsin\!\left(s^2\sqrt{1-a^4}\,\frac{|\sin(N\eta)|}{\sin\eta}\right).
$$
Since $\eta\sim2\sqrt2\,t^3$, the largest achievable discrepancy, interpreted as a supremum over $N$, is $4t^2+O(t^4)$. For the lower bound take the nearest integer to $\pi/(2\eta)$, giving $|\sin(N\eta)|\ge\cos(\eta/2)$. With a fixed time budget $S>0$, the number of complete blocks is $\lfloor S/(8\tau)\rfloor$. Now $N\eta=O(t)$, and the discrepancy is asymptotic to $S t^3/(\sqrt2 K)$.

A different stitching gives a finite limiting frame angle. Follow $AB$ and the reverse of $BA$ in each block. As a reference follow $AB$ and its own reverse. The two blocks again have identical ordered arc times and abelian holonomies. Their round transports are respectively a rotation through $\kappa(t)$ and the identity. Given $0<\delta<\pi$, take $N=\lfloor\delta/\kappa(t)\rfloor$. The resulting discrepancy tends to $\delta$, at an elapsed time $16\tau N$ asymptotic to $2\sqrt2 K\delta\,t^{-3}$. The placement of the reverse paths determines whether the small rotations accumulate about the same axis.

Does a fixed time budget force every ordering to approach the same round-frame reading? For $N=\lfloor S/(8\tau)\rfloor$, form a word using $N$ copies each of $A$ and $B$, in any order. Every word has identical ordered arc times and abelian holonomy. The largest principal angle between the round frames of two such words is of order $t$ as $t\downarrow0$, for every fixed $S,K>0$.

`ARGUED` Choose the near-identity lifts of the single-loop rotations. The quaternion distance from the lift of $B$ to the inverse lift of $A$ is $\varepsilon=s\sqrt{2(1-a^2)}$. This follows from their equal half-angle and the oriented axial dot product $-a^2$. In any word replace every $B$ by that inverse. The new product is the identity, and the chord from the original product is at most $N\varepsilon$ since left and right multiplication preserve quaternion distance. Thus the chord between two original products is at most $2N\varepsilon$, giving an angular upper bound $4\arcsin(N\varepsilon)=O_{S,K}(t)$ at sufficiently small $t$, when $N\varepsilon<1/\sqrt2$ puts the lift on the principal branch.

To attain this order, compare $A^p B^p$ with $B^p A^p$ and pad both by the same word containing the remaining $N-p$ copies of each loop. For $p=\lfloor\lambda N\rfloor$, $0<\lambda\le1$, the same commutator calculation gives a principal angle
$$
4\arcsin\!\left(\sin^2(p\alpha/2)\sqrt{1-a^4}\right).
$$
Dividing by $t$ gives the limit $8\sqrt2\sin^2(\lambda S/(16K))$. Taking $\lambda=\min(1,8\pi K/S)$ makes this positive at every budget. With the same two native corners, the interleaved words $(AB)^N$ and $(BA)^N$ give an order-$t^3$ discrepancy and grouping them can give an order-$t$ discrepancy. Both tend to zero at fixed budget.

## Ordered pairs agreeing on every spinor

**How many native gate pairs obey the angular bound?** `CERT` Among all $4096$ ordered pairs of native gates, $640$ agree on every spinor with a single native gate. These split into $64$ repeated gates and $576$ ordered pairs of distinct gates. To see the split, write a trigram as $(1+u)/2$, with the imaginary sign vector $u$ a vertex of the cube. If two such vectors differ in $k$ coordinates, the scalar part of their ordered trigram product is $(k-1)/2$. The left and right quaternion products represent a single native gate exactly when both equal native trigrams up to a common sign. Checking the imaginary parts then leaves precisely the distances $(0,0)$ and $(2,2)$ on the two sides.

`ARGUED` Every pair in the class of $576$ has the same rational angular restriction as the gates $30030,14$. The $24$ proper rotations of the cube permute transitively the $24$ ordered pairs of vertices at distance $2$. A rotation fixing one vertex cyclically permutes its three distance-$2$ neighbors. Choose the left and right rotations independently to carry the reference pair of trigrams to the prescribed ones. If their unit quaternion lifts are $p,r$, the isometry $q\mapsto pq\bar r$ intertwines both gates and preserves the three sphere distances. The coordinate quarter turns have lifts proportional to $1+i$ and $1+j$ and generate the cube rotations, so the isometry and its inverse preserve rational projective inputs. For the $64$ repetitions, the right corner requires angular length $\pi/2$. Thus throughout all $640$ pairs, every nondegenerate exact right turn with equal legs and rational projective input has common leg length strictly greater than $\arccos(1/3)$. The hypothesis on the product is equality on every spinor. Equality at a single chosen input or after Hopf projection gives a different condition.

<a id="ou-native-lift-compilation-signs"></a>

**Can a choice of lift sign at each address make every two-gate transport agree with its one-gate replacement?** `MODEL` Write the action at address $g$ of §38.18 as $q\mapsto L_gq\bar R_g$. Taking both trigram rotors with real part $1/2$ gives the lift $(L_g,R_g)$ in $\mathrm{Spin}(4)$. Allow a fixed common sign $e_g=\pm1$ on the two factors at each address. Write $[a,b\to c]$ for executing $a$ then $b$ and comparing with the single gate $c$. When the actions on every quaternion $q$ agree, their factor pairs can differ only by a central sign $\delta$. The comparison after recalibration reads $\delta e_a e_b e_c$. Measuring it requires coherent control of one chiral spin representation, recombining the two-gate amplitude with the single-gate reference arm. The quaternion endpoint and the density matrix of either arm cancel the central sign.

`CERT` The following four comparisons all agree on every input quaternion:
$$
[30030,14\to910],\quad[462,910\to30030],\quad
[14,30030\to462],\quad[1,1\to30030].
$$
With the positive-real-part lifts their signs are $+,+,+,-$. Every $e_g$ occurs an even number of times in the product, which therefore reads $-1$ under every fixed address calibration. Four is the smallest possible number of comparisons exhibiting this negative product. Each comparison depends on an odd number of address signs with odd multiplicity, so a calibration-independent product requires an even number of comparisons. A negative product of two would require one repeated gate and one pair of distinct gates. Their odd-multiplicity address sets have sizes one and three, so cannot cancel.

`ARGUED / CERT` Among all $640$ ordered comparisons at least $64$ read negative. The original positive-real-part calibration uniquely attains this number. Reverse a canonically positive comparison $[a,b\to c]$ to obtain $[b,a\to d]$. The three calibrated signs for $[a,b\to c],[d,c\to a],[b,a\to d]$ have product $e_a$. The counts are reproducible in integers. Represent each trigram by $(1,\pm1,\pm1,\pm1)$, multiply two such quaternions and divide by two to get the doubled coordinates of their product. Compare both doubled factors to the target and retain the $576$ ordered pairs for which both match. Reversing each retained pair gives $d$, and $[d,c\to a]$ has positive canonical sign in every case. Among the resulting $576$ triples of comparisons, each $a$ starts nine triples and each positive comparison occurs three times as a member. Flipping $t$ addresses makes $9t$ triple products negative, requiring at least $3t$ distinct negative readings among those comparisons. Of the $64$ repeated-gate comparisons with distinct targets, $64-t$ still read negative. The total is at least $64+2t$. These counts test coherent gate transport. The clock on a native right-angle arc is determined separately by its path.

`ARGUED` Two nonparallel oriented Hopf axes at the endpoint erase the common sign. Comparing these readings on all inputs gives $384$ further two-gate words with a unique native single-gate match, each satisfying $GF=-H$. The left and right Hamming distances are $(2,0)$ or $(0,2)$. Distance $0$ gives the negative of a native factor, while distance $2$ gives a positive native factor. Each case has $24\cdot8$ ordered pairs.

On the unit spinor sphere modulo sign, the short-arc angle is $\arccos|x\cdot y|$. Among these $384$ words, the shortest common leg of a nondegenerate equal-leg right turn is $\arccos((1+X_*)/4)\simeq0.877733$ radians, where $X_*$ is the root of $X^3-5X^2+51X-71=0$ in $(1,\sqrt{3})$. Independent left and right cube rotations and quaternion conjugation reduce all these ordered pairs to address $1$ followed by $6$, with single-gate address $3003$. Equal legs require signed overlaps that are equal or opposite.

For the reference word, take $t=q(-i-j-k)\bar q$. The leg overlaps are $(1-t_i-t_j-t_k)/4$ and $(1-t_i+t_j+t_k)/4$, and the signed start-to-end overlap is $(-1-t_i+t_j-t_k)/4$. When the signed leg overlaps agree, write $t=(-X,Y/\sqrt2,-Y/\sqrt2)$, so $X^2+Y^2=3$ and $s=(1+X)/4$. Perpendicular tangents at the corner require a start-to-end overlap of $s^2$, giving $4\sqrt2Y=X^2-2X+5$. Squaring gives $(X+1)(X^3-5X^2+51X-71)=0$. The cubic is strictly increasing and takes opposite signs at $1$ and $\sqrt3$. The positive choice of $Y$ satisfies the unsquared equation, so the root realizes a right turn. The other root $X=-1$ gives $s=0$. If the leg overlaps are opposite, then $t_i=1$. With $U=t_j-t_k$, the start-to-end overlap minus the product of the leg overlaps is $-(U-2)^2/16$. Its vanishing again makes both leg overlaps zero. The other possible common leg angle is therefore $\pi/2$. A rational projective input gives rational $X$. The cubic has no rational root, so $\pi/2$ is the only angle for those preparations.

The bound is also attained with a preparation on the Clifford torus. A quarter turn of the left frame about $k$ gives the word $2,3$ and the single gate $1001$. The target vector becomes $t'=(-Y/\sqrt2,-X_*,-Y/\sqrt2)$. Choose a unit vector $u$ in $i^\perp$ with $u\cdot t'=-1$. The projection of $t'$ into that plane has length greater than $1$, so this is possible. The preparation rotation sends $i$ to $u$ and $(-i-j-k)/\sqrt3$ to $t'/\sqrt3$. The vector pairs have the same Gram matrix and both span a plane, so the map extends to a proper rotation. Either unit spinor lift has $i\cdot(qi\bar q)=0$, placing it on the Clifford torus.

The endpoint readouts agree. At the same constant speed $v$, the broken route takes $2a/v$ and the direct route takes $\arccos(\cos^2a)/v$. Their difference strictly increases with the common leg angle $a\in(0,\pi/2]$ and has minimum approximately $0.605139/v$ at the preparation just constructed. The clock measures shortest arcs in the sign quotient. The torus condition applies to the initial state. A quarter-circle example uses only half-units. Starting at $(1+i-j-k)/2$, gates $1,6$ give $(1-i-j+k)/2$ and $(1+i+j+k)/2$, in that order. Gate $3003$ gives the antipode of the last state. The three states of the broken route are pairwise orthogonal, so the respective times are $\pi/v$ and $\pi/(2v)$.

**How a repeated gate moves between ticks.** `MODEL` Run the left and right rotors of a native gate from the identity to their positive-real representatives at constant angular rates within one tick. Write the rotors as $e^{\pi e/3},e^{\pi f/3}$ for unit pure imaginary quaternions $e,f$. Set $U(\phi)q=e^{\phi e/2}q e^{-\phi f/2}$ and $\theta=2\pi/3$. The inverse of $F=U(\theta)$ is another native gate, and $F^{-1}=F^2$. In a repetition each tick takes half the total time $T$. At time $tT$ the paths are $U(-\theta t)x$ and $U(2\theta t)x$. The repetition continues along the same circle across the tick boundary. The right angle above belongs to the short great-circle arcs between gate endpoints. The pulses here traverse a small circle, with the repeated gate running at twice the speed of the single gate. The Taiji S-arc and outer semicircle can share a clock at the same speed because their lengths agree. Here separate speed settings make the external clocks agree. [The Taiji S-arc constant-rate law](https://github.com/the-omega-institute/trureturing-books/blob/233ff1a0bf2e1174a98c7ea444cc83d6c22c5e1e/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#L75)

`ARGUED` The map $U(\phi)$ fixes the plane $eq=qf$ and rotates the orthogonal plane $eq=-qf$ through $\phi$. If the three gate endpoints $x,Fx,F^2x$ are pairwise orthogonal, the squared norm of $x$ in the rotating plane is $m=2/3$, since $\langle x,Fx\rangle=1-m+m\cos(2\pi/3)=0$. The signed inner product of the two paths at equal times is therefore $c(t)=(1+2\cos(2\pi t))/3$. At a chosen exposure time, select unit axes $n,u$ in advance and take one reading $u\cdot(qn\bar q)$. Its largest gap between the paths is $2\sqrt{1-c(t)^2}$. The relative spinor turns the Hopf direction through at most $2\arccos|c(t)|$. Pointing the probe perpendicular to the relative rotation axis and reading along the difference of the two outputs attains the bound. The midpoint gap is $4\sqrt2/3$, and only $t=1/3,2/3$ reach $2$. With exact preparation and timing, the two reports are disjoint at an optimal exposure when each absolute reading error is below $1$. At error $1$ both can report zero.

`CERT` For the Clifford divider input $x=(1,1,1,-1)/2$, the word $(1,1)$ and gate $30030$ both end at $(1,-1,1,1)/2$. At $T/3$ the common known change of frame $U(\theta/3)$ cancels the single gate's phase, leaving $x$ and $Fx=(1,1,-1,1)/2$. Since $\bar x Fx=k$, the setting $n=i,u=-k$ reads $1,-1$. The change of frame can be absorbed into the two calibrated probe axes. When the endpoint calibration supplies only the common ray, an exposure at $T/4$ with $n=j,u=i$ gives the shortest compatible word length for the two-gate record. The two-gate spinor is $(3,5,-1,-1)/6$ with reading $-1/9$. Every native single gate has spinor displacement at most $\pi/6$ at that time, so its initial Hopf direction $i$ turns by at most $\pi/3$ and its reading is at least $1/2$. Absolute error below $11/36$ on each report still excludes every native single gate. The endpoint excludes the empty word. This conclusion uses the short generator for each tick. If a single tick can use $U(2\theta t)$, it reproduces the entire continuous record.

With the same preparation and external clock, one unoriented Hopf line can rule out every shorter word on its own. `ARGUED` At a preset time $t$, the instrument reads only $[qi\bar q]$. Each report has an angular error on the real projective plane, and there is no separate endpoint calibration. Put $r=\tan(\pi t/(3T))/\sqrt3$ and $K=1+3r^2$. For an address $d\mid30030$, the left and right sign triples $A,B$ take a positive sign for the corresponding divisors from $(2,3,5;7,11,13)$. The spinor for one gate is $(1+rA)x(1-rB)/K$. For the repeated gate, set $D=-i-j-k$, replace the left and right factors by $1-3r^2+2rD$ and $1-3r^2-2rD$, and divide by $K^2$. Let $c_d(r)$ be the inner product of the oriented Hopf axes for the candidate and the repeated gate, with $d=0$ for the empty word. The two closed error balls first meet at half the true line angle, so a single exposure has error threshold $\tfrac12\arccos\max_d|c_d(r)|$.

`CERT` Each $P_d=K^6c_d$ is a rational polynomial of degree at most 12. The optimal exposure is given by the unique root $r_*$ of $P_{55}+P_{390}=0$ in $331/2000<r<83/500$. The two gates give opposite axis inner products there, with absolute value about $0.7821945051$. Every other candidate has absolute value below $391/500$. To the left of the root the decreasing $c_{55}$ rules out a better time. To the right, the increasing $-c_{390}$ does so up to $1/5$. The remaining five intervals have endpoints $1/5,3/10,2/5,1/2,3/5,1$. The addresses $39,15,22,154,5005$ respectively certify $-c_d>79/100$ on them. The derivative and polynomial signs can be checked exactly using Bernstein coefficients on these intervals.

The optimal time is $t/T\simeq0.2670894388$. With angular error strictly below $\tfrac12\arccos c_{55}(r_*)\simeq0.3363079850$ radians per report, the shortest word compatible with a repeated-gate report has length two. At equality, the midpoint of the shorter great-circle arc between the target line and the line for address $55$ gives a shared report. At the rational setting $r=53/320$, every shorter word already has absolute cosine below $79/100$. The final unoriented line agrees with the empty word, and a single tick using twice the generator angle can reproduce the entire target readout.

**Continuous line readings on a fixed clock.** `MODEL` Keep the same preparation and register the terminal real ray exactly. The single gate occupies $T$, the two gates occupy $T/2$ each, and the left and right factors move at constant angular speed within their slots. Along the path, read the unoriented Hopf line $[h(q)]$, where $h(q)=qi\bar q$. `ARGUED` If the two paths admit a common continuous report with pointwise line-angle errors below $\pi/2$, orient its lift from the common initial axis. Its inner products with both true oriented axes stay positive. For any single gate reaching the common terminal ray, left multiplication by $\bar x$ gives the pulse $w(r)=(1+rA)(1-rB)/(1+3r^2)$, with three-sign imaginary quaternions $A,B$ and $w(1)=\sigma i$ for $\sigma=\pm1$. From $1-B=\sigma(1-A)i$, projection onto $\operatorname{span}(j,k)$ gives $\|P w(r)\|=2r(1-r)/(1+3r^2)\le1/3$. At the join, where the two-gate path reaches $+k$, the true oriented axes have inner product at most $-7/9$. The spherical triangle inequality gives a lower bound of $\tfrac12\arccos(-7/9)$ on the common-report radius. `CERT` Take gate $30030$ and the word $(1,1)$, with common parameters $s=t/T$, $r=\tan(\pi s/3)/\sqrt3$, and $D=-i-j-k$. Set $Q_1=(1-rD)x(1+rD)$, $Q_2=(1-3r^2+2rD)x(1-3r^2-2rD)$, and $H(Q)=Qi\bar Q$. The polynomial $9H(Q_1)\cdot H(Q_2)+7(1+3r^2)^6$ is divisible by $(1-3r)^2$. On $[0,1/3]$ and $[1/3,1]$, the minimum Bernstein coefficients of the degree-ten quotient are $16$ and $20480/729$, respectively. The normalized axes $u,v$ therefore satisfy $u\cdot v\ge-7/9$ everywhere, with equality at $t=T/2$. The continuous line $[u+v]$ lies within the stated radius of both paths and agrees with their common Hopf line at the initial and terminal times. These two witnesses also have identical signed spinors at the start and at the end, and share the exactly registered terminal real ray. Below that radius the target record has shortest compatible word length two. At equality this common report admits a one-gate realization. [Sharp bound and certificate for continuous line readings](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7357226458)

**Two exposures in a common unknown frame.** Keep the preparation, short pulses, and external clock above. At $T/2,T$, record the oriented Hopf directions for the same fixed body axis $i$. The two exposures share one unknown spatial rotation, so the record retains only the angle $\beta$ between the directions. A separately calibrated instrument reports the final real ray. Each hypothesis allows final projective angular error $\delta$ and directional angular error $\varepsilon$ per exposure. The two instruments' errors can vary independently. The word $(1,1)$ gives $k,-k$ at the two exposures, with angle $\pi$.

The 64 addresses of §38.18 give the single-gate reports by direct substitution. Let $A=(1+s)/2$ and $B=(1+t)/2$, where $s,t$ are pure imaginary quaternions with three coordinates in $\{\pm1\}$. The single gate has midpoint $m=(3+s)x(3-t)/12$ and endpoint $f=A x\bar B$. Set $z=(1,-1,1,1)/2$. Grouping by $|z\cdot f|=1,1/2,0$ gives $8,32,24$ gates, respectively. Within these groups the minimum $\cos\beta=H_i(m)\cdot H_i(f)$ is $7/9,0,-1/9$, attained at addresses $30030,2,1$, respectively. A common endpoint report requires $\arccos|z\cdot f|\le 2\delta$. The midpoint of a shortest projective geodesic supplies such a report. Thus for $0\le\delta<\pi/6$, $\pi/6\le\delta<\pi/4$, and $\pi/4\le\delta$, a single gate and the two-gate word can first share a report at per-exposure angular errors $(\pi-\arccos(7/9))/4$, $\pi/8$, and $\arccos(1/9)/4$, respectively. [Bilateral trigrams and six-bit addresses](https://github.com/the-omega-institute/trureturing-books/blob/8cd3286b122f94d0787449c80face4425d5ca1fe/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-4)

The error in an opening angle is at most the sum of the two directional errors. Place each candidate's directions symmetrically about a common bisector on one great circle. A report with the mean opening angle then costs each hypothesis exactly one quarter of the angular gap at each exposure. The endpoint and exposure constructions can be used together. Below the corresponding threshold, the shortest word compatible with the two-gate record has length two. The empty word gives identical directions at both exposures and needs at least $\pi/4$ of error per exposure to share a report with antipodal directions. The record determines a minimum compatible length. Eight equally spaced pulses of address $1$ in the same total time reach the same two exposure states at the fourth and eighth ticks.

An instrument that averages over the entire pulse can also recover the minimum word length by combining that mean with the endpoint reading. Keep the input $x$ fixed and at the common final time $T$ record the two directed axes $(H_i,H_k)$, where $H_n(q)=qn\bar q$. Equality of both readings identifies the terminal spinor up to sign. Applying each gate $d\mid30030$ to $x$ gives exactly eight single gates with the same projective endpoint as $(1,1)$. Their addresses are $6,22,35,39,143,910,1155,30030$. Run each gate with its short generator as above and take the uniform time average of $k\cdot H_i(q)$ with fixed axes. All eight single gates give $-1/3-\sqrt3/\pi$. The repeated gate gives $-1/3+\sqrt3/(2\pi)$. The exact endpoint report admits a one-gate word. With the mean added, the shortest compatible word has length two. The classes stay disjoint when the absolute error bound on each mean is below $3\sqrt3/(4\pi)$. At equality both can report the midpoint of the two means.

For the calculation, let $s$ be the conjugation angle measured from the middle of each exposure. The quaternion exponent uses $s/2$, so the angular half-widths are $\pi/3$ for one tick and $2\pi/3$ for two. The two outer factors in $R_{U(s)q}=R_{e^{se/2}}R_qR_{e^{-sf/2}}$ each contain a constant and first harmonics. Symmetric exposure retains only the even part $A+B\cos s+C\cos 2s$ of the scalar reading. Use the cosine values $1,13/14,1/2$, all within both windows, with corresponding $\sin|s|/\sqrt3$ equal to $0,3/14,1/2$. Averaging the quaternion readings at opposite angles gives $(-7/9,-41/49,-1)$ for each single gate and $(1,359/441,-1/9)$ for the repeated gate. Interpolation using $\cos 2s=2\cos^2s-1$ yields the coefficients $(-1/3,-8/9,4/9)$ and $(-1/3,8/9,4/9)$. For each window of half-width $h$, weight those coefficients by $1,\sin(h)/h,\sin(2h)/(2h)$ and sum to obtain its mean. This angle calibration describes the small-circle pulses. The right angle belongs to the great-circle legs joining the gate endpoints.

The two-to-one identities test each component separately. [Calibration and clocks for native gate paths](appendix-a-native-gate-calibration-and-clocks.md) uses words that mix the components to test the frame and compare elapsed times.

## The projective gate quotient has no multiplicative signed lift {#ou-native-signed-extension}

`ARGUED` Keep the signed group of $288$ native bilateral gate actions and its quotient of $144$ actions that agree in all future Hopf readings. The quotient map identifies exactly the overall signs of an action. It has no group-homomorphic section, even on the four-element subgroup exhibited below. Thus recovering a projective representative with every future Hopf experiment still leaves a sign that cannot be chosen coherently with multiplication.

Write $u=(1+i+j+k)/2$ and $T(a,b)(q)=aq\bar b$. The native address $30030$ is $U=T(u,u)$, which fixes $1$ and cycles $i,j,k$. Hamilton multiplication gives $i\bar u=(1+i+j-k)/2$ and $j\bar u=(1-i+j+k)/2$. Therefore address $6$ is $L_i U^{-1}$ and address $15$ is $L_j U^{-1}$, where $L_i(q)=iq$ and $L_j(q)=jq$. In execution order the words $A=(30030,6)$ and $B=(30030,15)$ are exactly the signed left actions $L_i,L_j$. All prefix actions of these words are signed coordinate permutations. They meet the bilateral integer-prefix condition on every integer input.

The projective classes $\pi(A),\pi(B)$ are distinct commuting involutions, since $A^2=B^2=-I$ and $AB=-BA$. They generate a Klein four subgroup. Its signed inverse image consists of

$$
\{\pm I,\pm L_i,\pm L_j,\pm L_k\}\simeq Q_8.
$$

A multiplicative section would send the order-two element $\pi(A)$ to an element squaring to $I$. Both of its lifts $\pm A$ square to $-I$. This rules out the section. Explicitly, index the four projective elements by $(a,b)\in\{0,1\}^2$ and take the signed representatives $S(a,b)=L_{i^a j^b}$. Their sign defect is

$$
S(a,b)S(a',b')=(-1)^{aa'+bb'+ba'}S(a\mathbin{\oplus}a',b\mathbin{\oplus}b').
$$

The first two terms record the squares of axial quaternions, and the third records their anticommutation. In particular every sign convention retains the square obstruction. Executing block $A$ before block $B$ sends $1$ to $-k$, while reversing the blocks sends it to $k$. The two words have the same address multiset and the same projective action. Their signed comparison to $k$, given by $(1+\langle q,k\rangle)/2$, is respectively $0$ and $1$. The exact signed distinction thus requires ordered lift information in addition to the commutative prime-register ledger and the all-continuation quotient.

A shortest literal reversal already realizes this obstruction with three addresses. In execution order take $W=(6,30030,15)$ and $V=(15,30030,6)$. From the two axial factorizations, $V$ is address $10$ and $W$ is its negative. All prefixes act by signed coordinate permutations. No two-letter reversal can give opposite signed operators: equality of bilateral actions up to sign would force one pair of octant units $u=(1+s)/2$, $v=(1+t)/2$ to anticommute. For imaginary sign triples $s,t$, $2(uv+vu)=1-s\cdot t+s+t$. A vanished imaginary part forces $t=-s$, for which the scalar part is $4$. Zero- and one-letter reversals are identical. Thus three letters are minimal. With any nonzero common input, use the normalized output of address $10$ as the signed reference $r$. The two scores are $0,1$. If the reference may have Euclidean chord error at most $e\in[0,\sqrt2]$ and the additive score error is at most $\eta$, their closed possible score intervals are disjoint exactly for $2\eta+e^2/2<1$, by $r\cdot r'=1-\lVert r-r'\rVert^2/2$.

## A sharp integer gap for a nonorthogonal native clock {#ou-native-integral-clock-gap}

`ARGUED` Take three integer quaternion states $X,Y,Z$ with common squared norm $N\ge3$. Their normalized points on round $S^3$ have positive adjacent overlaps strictly below one and positive endpoint overlap. Set $U=X\cdot Y$, $V=Y\cdot Z$, $W=X\cdot Z$. The normalized difference between the folded and direct logarithmic clocks is

$$
\Delta=\log\frac{NW}{UV}.
$$

It vanishes exactly when the nondegenerate join at $Y$ is orthogonal, since the projected endpoint tangents at $Y/\sqrt N$ have dot product $W/N-UV/N^2$. Otherwise, with $Q=(N-1)^2$,

$$
|\Delta|\ge\delta_N=\log\frac{Q}{Q-1}.
$$

::: {.theorem #thm-ou-integer-clock-products title="Separation of integer clock products" lean="D5/S3/Quantum/AURICOmega/IntegralClockGap.mixed_gram_ratio_gap"}
Let $N\ge3$ and $U,V,W$ be natural numbers with $U,V\le N-1$. Put $p=UV$, $r=NW$, $Q=(N-1)^2$ and $q=N(N-2)$. If $p\ne r$, then either $p<r$ and $pQ\le rq$, or $r<p$ and $rQ\le pq$.
:::

::: proof
We have $p\le Q=q+1$. If the smaller product is at most $q$, the larger exceeds it by at least one, which gives the inequality after multiplication. The remaining case is $p=Q<r$. Since $Q$ has remainder one modulo $N$ and $r$ is a multiple of $N$, we have $r\ge Q+N-1\ge Q+2$. The required comparison follows from $(q+1)^2\le q(q+3)$. The full proof is checked by the Lean kernel.
:::

Both products in the geometric model are positive. Dividing by the smaller product and taking logarithms gives the stated clock gap. The integer comparison also covers zero overlaps, while the logarithmic clock requires positive products.

The bound is attained by actual integer-prefix native words for an infinite sequence of norms. Take $Y=(0,0,1,k)$, $X=(1,0,0,k)$ and $Z=(-1,0,0,k)$ for integer $k\ge2$, so $N=k^2+1$. Address $1430$ has left trigram $(+,-,+)$ and right $(-,+,+)$, and acts by $(w,x,y,z)\mapsto(y,w,x,z)$. Address $6$ has left $(+,+,-)$ and right $(-,-,-)$, and acts by $(w,x,y,z)\mapsto(-y,w,-x,z)$. The first sends $Y$ to $X$, its inverse address $21$ sends $X$ to $Y$, and the second sends $Y$ to $Z$. Every intermediate state is integral. The overlaps are $U=V=N-1,W=N-2$, yielding $NW-UV=-1$ and $\Delta=-\delta_N$.

The sharp gap occurs also on rational unit spinors for infinitely many square norms. Choose $h,t>0$ with $h^2-2t^2=1$, starting at $(h,t)=(3,2)$ and iterating $(h',t')=(3h+4t,2h+3t)$. Take $Y=(1,0,t,t)$, $X=(0,1,t,t)$ and $Z=(0,-1,t,t)$, so $N=h^2$. The two native words $(1,26)$ and $(1,35)$ send $Y$ to $X$ and $Z$, respectively. The coordinate maps are $(w,x,y,z)\mapsto(x,w,z,y)$ and $(w,x,y,z)\mapsto(-x,-w,z,y)$. The individual gates are signed coordinate permutations, and the inverse first word is $(1155,30030)$. Once again $NW-UV=-1$, and normalization by $h$ is exactly rational. Here each complete word supplies the endpoint of one shortest round arc, as in the stated clock comparison. The integer prefixes certify executability of the word. A route that visits every instruction prefix has its own intermediate arc lengths and clock.

Equality in the cross-product comparison carries the strict ordering of its branch. Under either strict ordering, equality holds precisely for $(p,r)=(Q,q)$, equivalently $U=V=N-1$ and $W=N-2$. The strict guards matter over the natural numbers because $p=r=0$ makes both sides of a cross-product equation vanish. [Equality for the two products](lean:D5/S3/Quantum/AURICOmega/IntegralClockGap.mixed_gram_ratio_gap_eq_iff) · [Equality for the three overlaps](lean:D5/S3/Quantum/AURICOmega/IntegralClockGap.mixed_gram_ratio_gap_eq_iff_overlaps)

For square norms $N=h^2$, $h\ge2$, with endpoints in one native-word orbit, the Pell family gives every attaining triple up to signed coordinate relabeling. To see this, write $a=X-Y,b=Z-Y$. The equality data give

$$
a\cdot a=b\cdot b=2,\qquad a\cdot b=0,\qquad Y\cdot a=Y\cdot b=-1.
$$

Both differences have two nonzero entries $\pm1$. Their supports coincide or are disjoint. In the disjoint case the two coordinates of $Y$ in each support pair have opposite parity, so $N\equiv2\pmod4$, impossible for a square. With equal supports, a signed coordinate relabeling gives $Y=(1,0,s,t)$, $X=(0,1,s,t)$, $Z=(0,-1,s,t)$. The equation $h^2=1+s^2+t^2$ implies that $h$ is odd and $s,t$ are even. Neither tail entry can vanish, since a difference of two nonnegative integer squares equal to one has only the solution $(1,0)$.

Let $Q_8=\{\pm1,\pm i,\pm j,\pm k\}$ and $v=(1+i+j+k)/2$. The Hurwitz unit group consists of the cosets $Q_8,vQ_8,v^2Q_8$: $v^3=-1$ and $vQ_8\bar v=Q_8$, and the last two cosets comprise the sixteen half-integral units. A native word acts as $q\mapsto A q\bar B=(A\bar B)(Bq\bar B)$ for two such units. Conjugation by $B$ induces an even signed permutation, since conjugation by $v$ is a three-cycle and that by a basis unit changes only signs. For $A\bar B\in Q_8$, left multiplication contributes an identity or double transposition. Otherwise its coordinate matrix has all entries $\pm1/2$. The odd squared norm implies an odd coordinate sum, so the latter case produces half-integral output on any integer endpoint. Therefore the native endpoint map here has an even underlying permutation. The distinct absolute values $0,1$ exchange positions and the other two coordinates must simultaneously exchange, requiring $|s|=|t|$. The exact condition is $h^2-2t^2=1$, with $t\ge2$ after sign relabeling. Multiplication by $3-2\sqrt2$ sends a positive solution $(h,t)$ to $(3h-4t,3t-2h)$ with first entry positive and second in $[0,t)$, giving the entire sequence generated from $(1,0)$ by $3+2\sqrt2$.

In this orientation the directed words $(1,26),(55,10),(26,10)$ realize $X\to Y,Y\to Z,X\to Z$. Their coordinate actions are $(x,w,z,y)$, $(-x,-w,z,y)$, and $(-w,-x,y,z)$, respectively. The concatenation of the first two agrees with the third as a signed map on arbitrary input. The successive integer overlaps for the first two words are each $t^2+2t,t^2+t$, and for the third they are $t^2+t,t^2+t$. All are positive and below $N$ for $t\ge2$. An integral single gate has underlying coordinate permutation a three-cycle, since the right factor is half-integral and the even permutation from the left factor belongs to the double-transposition subgroup. None of the required endpoint permutations can be a three-cycle, since the set of tail coordinates must be preserved. Thus all three word lengths are minimal. Any signed coordinate relabeling normalizes the alphabet: decompose it into left multiplication by a basis unit and a map fixing the scalar coordinate, which is a quaternion automorphism or anti-automorphism. Conjugating by these maps preserves the spinor scalar parts and the magnitudes of the three signs, possibly interchanging and conjugating the two factors. The relabeled words retain integral prefixes and all their overlaps.

The raw integer Gram determinant at equality is $4(N-1)$, and the determinant on unit representatives is $4(N-1)/N^3$. By the [round transport formula](appendix-a-arc-body-transport.md#ou-s3-transport-gram-deficit-transport), the folded versus direct Levi-Civita transport loss is exactly

$$
1-\kappa(F,D)=\frac{1}{(2N-1)^2}.
$$

Its ratio to $|\Delta|$ tends to $1/4$ along the unbounded Pell sequence. Summing the separate instruction-prefix arcs of the same words yields clock difference $2\log(N/(t^2+2t))$, tending to $\log4$.

`MODEL` For a spectral observation of that clock defect, use the same independently calibrated exponential-gain observer as in the [four-leg route comparison](ch03-s04-s02-four-leg-orthogonal-routes.md). Draw a shared signed zero $\Gamma$ from the fixed full Poisson mixture and an independent unit-rate exponential variable $E$. Give a bit success probability $(1-\cos(\lambda E\Gamma\Delta))/2$ with fixed $\lambda>0$. Its unconditional probability is

$$
p(\lambda|\Delta|)=\frac12\mathbb E\frac{\Gamma^2\lambda^2\Delta^2}{1+\Gamma^2\lambda^2\Delta^2}.
$$

It vanishes at the orthogonal join and strictly increases with $|\Delta|$. Thus the exact worst nonzero-defect probability on the integer carrier is bounded below by $p(\lambda\delta_N)$, attained by the given native families at their norms. Let $A_P=\sum_j p_j a/Z_a(u_j)$ be the coefficient of the signed Poisson weight. The full signed zero law gives $p(s)\sim(A_P/4)s\log(1/s)$ as $s\downarrow0$. Indeed, the cosine deficit is asymptotic to $(A_P/2)r\log(1/r)$ at $r\downarrow0$. Integrate it against the exponential density at $r=sE$, using $\int_0^\infty ye^{-y}dy=1$ and splitting at $y=s^{-1/2}$ to discard the exponentially small tail. Since $\delta_N\sim N^{-2}$, applying the classical critical-line theorem [@thm-ou-ch03-imported-rh] to the zero law above gives the sharp probability scale

$$
p(\lambda\delta_N)\sim\frac{A_P\lambda\log N}{2N^2}.
$$

With independent repetitions, $m\ge\log(1/\varepsilon)/p(\lambda\delta_N)$ yields missed-detection probability at most $\varepsilon$ for any nonorthogonal join in this model. The ideal orthogonal join always produces zero. The integer geometric gap itself is independent of the distribution of zero labels.

`ARGUED` For a fixed integer seed of squared norm $N$, every word that passes the mod-$4$ test at each step satisfies $|\kappa-1/2|\ge 1/(2N^2)$. The two-gate word $(1,26)$ attains equality on infinitely many Pell seeds. Detectability at the endpoint also depends on probe direction and axis calibration. [The Pell construction and Hopf probe resolution](appendix-a-rational-arc-clock-classification.md#ou-native-half-step-pell-and-hopf-details)

## The minimum nonzero transport loss on a native Pell shell {#ou-native-pell-gram-minimum}

`ARGUED` Take a positive Pell solution $h^2-2t^2=1$, $h\ge3$, so $N=h^2=2t^2+1$. Consider the whole native integer-prefix orbit of $Y=(1,0,t,t)$, normalized by $h$. Compare direct and folded shortest round arcs of any ordered triple in this orbit with all raw overlaps $U,V,W$ strictly between $0$ and $N$. The [Gram transport formula](appendix-a-arc-body-transport.md#ou-s3-transport-gram-deficit-transport) gives the loss

$$
\delta(X,Y,Z)=\frac{D}{M},\quad D=N^3+2UVW-N(U^2+V^2+W^2),\quad M=2(N+U)(N+V)(N+W).
$$

The least strictly positive loss on the shell is exactly $1/442$ at $(h,t)=(3,2)$, and $1/(2N-1)^2$ at every subsequent positive Pell solution. The latter equals the whole-arc transport loss of the sharp integer-clock triple.

The native orbit has precisely the 96 signed coordinate rearrangements of $(1,0,t,t)$. At odd norm, a native integer-prefix step must be a signed permutation as established above. For a direct generation proof, addresses 1 and 26 act as the unsigned maps $(w,y,z,x)$ and $(z,w,y,x)$. They generate the twelve even permutations: their action is transitive on the four coordinate slots, and the stabilizer of the scalar slot contains the three powers of address 1. Address 35 acts as $(-z,-w,y,x)$, so composing 35 after the inverse of 26 flips the first two signs. Conjugation by the even permutations gives every two-coordinate sign flip, and these generate all even sign patterns. An even coordinate permutation suffices for any rearrangement of the two indistinguishable tail entries, and the sign on the zero slot can adjust the sign parity. This proves orbit transitivity. The 96 count follows by choosing the zero and unit-magnitude slots in $4\cdot3$ ways and the three nonzero signs in $2^3$ ways. In particular it suffices to fix the middle state $Y$ in enumerating the loss.

The exact finite polynomial calculation for the whole infinite tail of this family is as follows. Use the polynomial ring $\mathbb Z[s]$ with $t=4+s$ and $s\ge0$. Enumerate the distinct signed permutations of $(1,0,4+s,4+s)$. For a polynomial $f$, let $P(f)$ mean its constant coefficient is positive and every coefficient is nonnegative, and $Z(f)$ mean every coefficient is zero. For the three raw overlaps form $D,M$ as above. The following enumeration uses ordinary polynomial arithmetic and coefficient comparisons.

```text
for X,Z in all 96 states, independently:
    U,V,W = dot(X,Y), dot(Y,Z), dot(X,Z)
    for a in [U,V,W]:
        require P(a) and P(N-a),
        or verify all coefficients of a or N-a are nonpositive and skip
    if Z(D): skip
    verify P(D) and P(M)
    H = D*(2*N-1)^2 - M
    verify every coefficient of H is nonnegative
    if Z(H): count equality; otherwise verify H(0)>0
```

The exact counts are 990 positive-loss ordered pairs, 254 different ordered overlap tuples (57 up to permutation), six equality pairs, and minimum constant coefficient $2076096$ among the other $H$. The six pairs choose any two distinct points among $(-1,0,t,t),(0,-1,t,t),(0,1,t,t)$. Their overlap multisets are $\{N-2,N-1,N-1\}$. Thus the coefficient test proves the minimum for every real $t\ge4$ on the stated rearrangement carrier, and hence for all later Pell shells, whose next value is $t=12$. For the first shell $t=2$, the same enumeration with constant coordinates gives 874 positive-loss ordered pairs and 42 unordered overlap types. The minimum occurs in precisely 12 ordered pairs, with multiset $\{4,7,8\}$, giving $D=16$ and $M=7072$. All other positive ratios exceed $1/442$. This case and the coefficient comparisons require no floating-point approximations.

`MODEL` This gives a finite-shell margin for an actual two-axis tangent detector. If two source unit probe axes have acute unoriented angle $\alpha$, write $s_\alpha=\sin(\alpha/2)$. For a relative destination rotation of angle $\phi$ and unit axis $a$, its chord on test axis $n_i$ is $2\sin(\phi/2)\sqrt{1-(a\cdot n_i)^2}$. The minimum, over all axes $a$, of the larger of the two chords is $2s_\alpha\sin(\phi/2)$, attained by a bisector. Indeed use the orthonormal directions proportional to $n_1+n_2$ and $n_1-n_2$, to bound the average of the two squared projections by $\cos^2(\alpha/2)$.

Suppose the direct and folded vector reports have Euclidean error radii $e_D,e_F$, separately for each of the two axes, and the common destination frame is unknown. The broad comparison model permits arbitrary relative rotation axes, with alternative angles at least $2\arcsin\sqrt{\delta_*}$ for a prescribed positive loss margin $\delta_*$. A uniform detector exists precisely when

$$
\arcsin\min(1,e_D/s_\alpha)+\arcsin\min(1,e_F/s_\alpha)<\arcsin\sqrt{\delta_*}.
$$

In fact, intersection of one arm's two noisy records bounds the angular distance of its ideal rotations by $2\arcsin\min(1,e_X/s_\alpha)$. The triangle inequality bounds the relative angle in a collision with an equality record by the sum of the two angular radii. Conversely, in the broad model, choose both rotations around a common bisector, split the minimum relative angle between the two arms and use the midpoints of their respective probe vectors as reports. This attains a collision at or above the threshold. With orthogonal probes and equal radii, the condition is $e<\tfrac12\sqrt{1-\sqrt{1-\delta_*}}$.

For the finite Pell orbit and any two distinct coordinate axes among $i,j,k$, a stronger exact chord margin follows from the same enumeration. For each triple use $J=\operatorname{Im}(\bar X Y)\times\operatorname{Im}(\bar X Z)$ and $C=N(N+U+V+W)$. The relative rotor is represented by $C+J$, so its squared norm is $P=C^2+|J|^2$ and $\delta=|J|^2/P$. The two coordinate-axis squared chords are $4(|J|^2-J_i^2)/P$. A native even signed permutation is a bilateral unit map, and under such a transformation the two body products and $J$ transform by conjugation of the right factor. That conjugation gives a signed cyclic permutation of the three imaginary coordinate axes. Address 1 itself cycles the axes. Consequently a fixed middle state and all three unordered pairs of coordinate axes suffice to find the global minimum of the larger chord for any fixed pair of distinct native coordinate axes.

For $t\ge4$, again expand in $s=t-4$. In each of the 990 positive-loss triples, compute the three polynomials

$$
G_i=4(|J|^2-J_i^2)N(2N-1)-2P.
$$

For each of the 2970 pair comparisons at least one polynomial of its pair has all coefficients nonnegative. Precisely 18 comparisons have one identically zero polynomial and the other nonpositive coefficientwise. In every other pair, at least one polynomial has positive constant coefficient and all coefficients nonnegative. Constant arithmetic at $t=2$ gives the corresponding first-shell minimum. Hence the exact minimum of the maximum of the two squared chords is

$$
L_N=\begin{cases}10/1989,&N=9,\\2/[N(2N-1)],&\text{later Pell shells}.\end{cases}
$$

The six minimal-Gram pairs on the tail have $J$ with absolute coordinates $(4t^2,2t,2t)$ up to permutation. For the finite comparison with equal radius $e$, write $\psi_N=2\arcsin(\sqrt{L_N}/2)$. A collision necessarily satisfies $e\ge\sin(\psi_N/4)$. Indeed the alternative chord is at least $\sqrt{L_N}$ on one probe. Its two unit ideal directions have angle at least $\psi_N$, and the best intermediate unit direction has maximal distance at least $2\sin(\psi_N/4)$ from them. The two reports could belong to an equality record only if that distance is at most $2e$.

For every later Pell shell this lower bound is attainable. Choose a minimal-Gram pair and two coordinate probes, one on its large axis component $a_i^2=1-1/N$ and the other on a small component $a_j^2=1/(2N)$. Its principal angle $\phi$ has $s=\sin(\phi/2)=1/(2N-1)$. In the common geodesic midpoint frame the two alternative rotations are by angles $\pm\phi/2$ about $a$. Write $c=\cos(\phi/2)$. Their two ideal directions on the larger-chord probe have arithmetic mean $m_j=c e_j+(1-c)(a\cdot e_j)a$. Use the normalized mean $u_j=m_j/|m_j|$ as the equality direction. It gives maximal distance $2\sin(\psi_N/4)$ from those two ideal directions. The normalization inequality $|m/|m|-v|\le2|m-v|$ for unit $v$ gives $|u_j-e_j|\le2(1-c)\le2s^2$. Use the normalized orthogonal projection $u_i$ of $e_i$ onto $u_j^\perp$ as the second equality direction. The same inequality gives $|u_i-e_i|\le2|e_i\cdot u_j|\le4s^2$. Its distances from the respective alternative directions are bounded by $4s^2+2\sin(\phi/4)/\sqrt N\le s(4s+\sqrt{2/N})$. For $N\ge33$ the last factor in parentheses is less than $1/\sqrt2$, whereas $2\sin(\psi_N/4)\ge\sin(\psi_N/2)=s\sqrt{1-1/(2N)}\ge s/\sqrt2$. Thus the two orthogonal equality directions define a common oriented orthogonal frame whose distances on both probes fit the lower bound. Midpoint reports yield the collision at equality. The precise finite-shell threshold on every later Pell shell is therefore

$$
e<\sin\!\left(\tfrac12\arcsin\frac{1}{\sqrt{2N(2N-1)}}\right)\sim\frac{1}{4N}.
$$

At the first shell the exact optimum has a different form. The 2622 constant-coordinate probe comparisons have 12 attaining $L_9=10/1989$, all with $(C,|J|^2,J_i^2,J_j^2)=(252,144,64,64)$, and next distinct squared maximum $L'=250/44217$. For an attaining pair write the two alternative rotations in their midpoint frame as $M\pm sK$, where $c=21/\sqrt{442}$, $s=1/\sqrt{442}$, $M=cI+(1-c)aa^\mathsf{T}$, $Kx=a\times x$. Reverse probe signs if necessary so that $a\cdot e_i=a\cdot e_j=2/3$. In the orthonormal basis $u=(e_i+e_j)/\sqrt2$, $v=(e_i-e_j)/\sqrt2$, $w=u\times v$, write $a=A u+B w$ with $A=2\sqrt2/3$ and $B^2=1/9$. Let $r=(1-c)B$, for which $|r|\le s$. Then $b_i=(M-rK)e_i$ and $b_j=(M+rK)e_j$ are convex combinations of the corresponding alternative directions. They satisfy $(b_i+b_j)/\sqrt2=u$ and $(b_i-b_j)/\sqrt2=\lambda v$, $\lambda=c-(1-c)B^2>0$. For any equality rotation $Q$, the smallest of its four probe dot products is at most their convex average $(Qe_i\cdot b_i+Qe_j\cdot b_j)/2=(Qu\cdot u+\lambda Qv\cdot v)/2\le(4+5c)/9$. The equality frame $Q=I$ achieves this value on all four dot products. Its optimal collision radius is therefore $E_9=\sqrt{(5/18)(1-c)}$. Since $16E_9^2/L_9=2/(1+c)<16/15<325/289=L'/L_9$, the triangle bound excludes every nonattaining comparison at or below $E_9$. Hence the exact entire first-shell criterion is

$$
e<E_9=\sqrt{\frac5{18}\left(1-\frac{21}{\sqrt{442}}\right)}.
$$

The endpoint clock gap along the sequence is of order $N^{-2}$.

## Coincidence at one initial state {#sec-ou-gate-coincidences}

**Can a single initial state identify the direct gate?** `CERT` Fix native gates $F,G,H$ and follow the path from $q$ through $Fq$ to $GFq$. If only $Hq=GFq$ is required, a distinct map $H\ne GF$ can reach the same full spinor. Among the $64^3$ ordered triples, the real dimension of $\ker(GF-H)$ is $0,2,4$ in $173952,87552,640$ cases, respectively. The coincidences in the middle class lie on a great circle. Require nondegenerate legs of equal length that meet at a right angle. On those circles the cosine of their common angular length $a$ can then take only $0,1/2$ or the two real roots of the following equation. All four values occur.

$$
4s^4-4s^3+2s^2-1=0,\qquad s=\cos a .
$$

Hence on the real spinor sphere, if $a<33.6324566^\circ$ (the exact threshold is the arccosine of the positive root), any native single gate reaching this endpoint must agree with $GF$ on every initial state. There is at most one such gate. The threshold is attained. Use gate $1$ followed by $65$, and take $182$ as the single gate. They agree at the endpoint for $q\propto(1+t,0,1,t)$. The root of $t^4+2t^3+3t^2-2t-3=0$ with $0<t<1$ attains the threshold. With rational projective input the exceptional triples $H\ne GF$ admit an equal-leg right corner only at $a=\pi/2$.

For the computation, cube rotations on each side reduce ordered trigram triples to $24$ orbits. Take a rational basis for each coincidence circle. In one chart for the homogeneous input set $N=q\cdot q$, $P=q\cdot Fq$, $R=Fq\cdot Hq$, $D=q\cdot Hq$. Equal lengths and orthogonality give $P-R=0$ and $DN-PR=0$, respectively. Taking their polynomial gcd, eliminating the circle parameter, and checking the point at infinity in the other chart gives the spectrum above. For rational inputs one must also check whether the parameter itself is rational. This uniqueness concerns the full spinor endpoint. Timing and parallel transport retain their own observation conditions.

**Reading the Clifford divider along the paths.** `ARGUED` Let $x$, $y=Fx$, and $z=Gy$ all lie on the [Clifford divider](https://github.com/the-omega-institute/trureturing-books/blob/1357e4337b773c773a3f351a39ec8ed116b47f60/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#L13). Require nondegenerate signed minor arcs meeting at right angles at $y$. Suppose a direct gate $H$ agrees with $z$ on both Hopf axes $i,k$, so that $Hx=\pm z$. Put $J=\operatorname{diag}(1,1,-1,-1)$. The divider reading is $D(q)=q^{\mathsf T}Jq=\langle i,qi\bar q\rangle$, which is invariant under sign reversal. The two plane weights are evaluated in [canonical homogeneous quaternion coordinates](https://github.com/the-omega-institute/trureturing-books/blob/1357e4337b773c773a3f351a39ec8ed116b47f60/books/omega-math/en/ch03-canonical-ternion-manifold.md#L83). All three arcs are quarter circles, and exactly one leaves the divider between its endpoints.

Let $Q_q$ be the rotation matrix of conjugation by $q$ on the imaginary quaternions. Each gate acts on its two sides by signed three-cycles. The divider conditions at $x,y$ give two zeros of $Q_x$ in distinct rows and columns. Place these in the first two diagonal positions. The inner product of the two rows has only one potentially nonzero term, so one of those rows has a single nonzero entry and $Q_x$ matches a coordinate axis. If neither net cycle cancels, the divider condition at $z$ gives a third zero in a new row and column. The same row orthogonality forces $Q_x$ to be a signed coordinate permutation. If either net cycle cancels, compare the net action with that of $H$. On the side with cancellation the relative rotation is a signed three-cycle. The relative rotation on the other side is conjugate to it by $Q_x$. Its trace is zero, so it too is a three-cycle. Thus $Q_x$ also matches two oriented body diagonals. Their projections onto the planes normal to the matched axes are square diagonals. The two plane isometries sending one such directed diagonal to another are both signed coordinate permutations. In either case $Q_x,Q_y,Q_z$ are signed coordinate permutations.

A relative frame rotation with a nontrivial unsigned permutation has absolute spinor overlap $1/2$. The identity permutation gives $0$ or $1$. This follows from $\operatorname{tr} Q_{\bar a b}=4(a\cdot b)^2-1$. The relative permutations along both legs are even, and the direct permutation exponent is the sum of the leg exponents modulo $3$. The right angle requires $x\cdot z=(x\cdot y)(y\cdot z)$. If both exponents are nonzero, the right side has absolute value $1/4$. If exactly one is nonzero, the right side vanishes and the direct exponent is nonzero. Hence both exponents vanish, and nondegeneracy makes $x,y,z$ pairwise orthogonal.

The three frame permutations have the same parity. On the divider, even permutations lift to $(\pm1,\pm1,\pm1,\pm1)/2$. An odd permutation lifts to a spinor with two nonzero coordinates, each $\pm1/\sqrt2$, one in each coordinate plane of $J$. For any orthogonal pair $a,b$, the inner products in the two planes are opposites and each is $0$ or $\pm1/2$. Thus $a^{\mathsf T}Jb\in\{0,1,-1\}$. If all three cross terms vanished, $J$ would map their three-dimensional span into its one-dimensional orthogonal complement. A nonzero cross term gives $Ja=\pm b$, so the other two vanish. Along the quarter arc $\cos u\,a+\sin u\,b$, the divider reading is exactly $(a^{\mathsf T}Jb)\sin(2u)$.

`MODEL` Let both paths use the same external duration $T$, each at its own constant spherical speed. Write $t$ for elapsed time as a fraction of $T$. If the direct arc leaves the divider, the absolute reading difference is $\sin(\pi t)$. If the first or second leg leaves it, the difference is $\lvert\sin(2\pi t)\rvert$ in the corresponding half and zero in the other. Covering both legs requires one fixed sample in each half. Write the times as $a,1-b$ with $0<a,b<1/2$ and put $m=\max(a,b)$. When the direct arc leaves the divider, the larger difference across the two readings is $\sin(\pi m)$. When the corresponding leg of the broken path leaves it, the larger difference is $\sin(2\pi m)$. The smaller of these two values is at most $\sqrt3/2$. With $a=b=1/3$ all three cases attain that separation. If each absolute reading error is smaller than $\sqrt3/4$, a single record cannot fit both depths. The orthogonal endpoints also rule out the empty word, so for a record from the broken path, the shortest compatible word with these two extra readings has two gates. This comparison uses the shared sampling clock and calibrated endpoints. Using the [common-speed comparison for the Taiji S-arc](https://github.com/the-omega-institute/trureturing-books/blob/1357e4337b773c773a3f351a39ec8ed116b47f60/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#L75) at the same positive speed gives a $1:2$ ratio of total durations.

**One directed reading at the midpoint.** `ARGUED` An instrument that reads the full vector $H_n(q)=qn\bar q$ needs only one exposure at $T/2$ on the common external clock. Choose the unit imaginary quaternion $n$ before the trial. The direct arc has midpoint $w=(x\pm z)/\sqrt2$, with the sign set by its gate. The broken path reaches $y$ at that time. Since all three frames have the same unsigned permutation, $\bar yx$ and $\bar yz$ lie on distinct signed coordinate axes. Thus $v=\bar yw$ is a unit diagonal in one of the coordinate planes. Conjugation by $v$ is a half-turn about that axis, so the squared chord distance between the readings is $4(1-(v\cdot n)^2)$.

All six unoriented diagonals occur with one preparation. `CERT` Take $x=(1,-1,-1,-1)/2$. In execution order, the two-gate words $(91,1)$, $(143,1)$, and $(143,143)$ have their positive and negative endpoint lifts supplied by direct gate pairs $(55,6)$, $(21,10)$, and $(15,26)$, respectively. The corresponding axes of $v$ are $i\pm k$, $j\pm k$, and $i\pm j$. For example, $(91,1)$ gives $y=(-1,1,-1,-1)/2$ and $z=(-1,-1,-1,1)/2$, so $\bar yx=k$ and $\bar yz=i$.

Sort the absolute coordinates of $n$ as $a\ge b\ge c$. The largest $|v\cdot n|$ over the six diagonals is $(a+b)/\sqrt2$, so the minimum squared chord distance over the class is exactly $4-2(a+b)^2$. Since $(a+b)^2-1=2ab-c^2\ge b^2$, the coordinate axes alone maximize this minimum, giving distance $\sqrt2$. The six diagonals are precisely the axes that permit exact coincidence. Assume exact preparation, terminal two-axis readings, and shutter timing, with arbitrary additive Euclidean error in the three-vector report. The closed error balls around the two ideal readings first meet at half their chord distance. A coordinate axis therefore gives the sharp radius $1/\sqrt2$. Below this radius a report from the broken path rules out every direct gate with the same terminal reading. Orthogonality of the endpoints also rules out the empty word, so the shortest compatible word has two gates. A two-axis exposure can also require the report itself to be an orthonormal pair. The [sharp threshold and replay for two columns](appendix-g-native-phase-readouts.md#ou-clifford-half-time-frame-radius) use the same six half-turn axes.

`CERT` Take $x=(1,1,1,1)/2$. In execution order, the words $(143,1)$, $(91,91)$, and $(91,1)$ leave the divider on the first leg, the second leg, and the direct arc, respectively. Use direct gates $14,14,10$ in those cases. The signed cross terms $(x^{\mathsf T}Jy,y^{\mathsf T}Jz,x^{\mathsf T}Jz)$ are $(1,0,0)$, $(0,-1,0)$, and $(0,0,1)$. The first two words share their initial state and terminal quotient orbit. A single fixed sample always misses one of their excursions.

**How far can the halfway shutter drift?** `MODEL` Keep the shared external clock, the route-specific constant speeds, and the exact two oriented terminal axes. Add one reading of the unoriented Hopf line for $n=(2i+j)/\sqrt5$. The actual exposure falls within normalized time $[1/2-\tau,1/2+\tau]$. Its time is unreported, and each candidate can use its own time in the window. `ARGUED` After cancelling the common left factor $y$, the direct spinor is $D=U\cos\alpha+V\sin\alpha$, where $U=\bar yx$ and $V=\bar yHx$ are signed imaginary coordinate units on distinct axes and $\alpha\in[\pi/4-\pi\tau/2,\pi/4+\pi\tau/2]$. The folded spinor is $W=\cos\beta+A\sin\beta$, where $A=U$ or $A=\pm V$ with the sign fixed by the actual folded lift, and $0\le\beta\le\pi\tau$. The two lines agree exactly when the vector part of $\bar WD$ is parallel to $n$, or when the scalar part vanishes and the vector part is perpendicular to $n$. For $0<\alpha<\pi/2$ and $0<\beta<\pi/2$, the scalar $\sin\beta(A\cdot D)$ is nonzero. The $k$ component of the vector part $\cos\beta D-\sin\beta(A\times D)$ is also nonzero. It comes from the first term when the plane of $D$ contains $k$ and from the second term otherwise. The first collision can therefore occur only at the fold, with $\beta=0$. Here $D$ must lie in the $i,j$ plane and be parallel or perpendicular to $n$, so $\tan\alpha$ must be $1/2$ or $2$. An exact line reading still gives the folded route a shortest compatible word of two gates when $\tau<1/2-(2/\pi)\arctan(1/2)$. `CERT` From $x=(i-j)/\sqrt2$, the word $(13,1001)$ gives $y=(1+k)/\sqrt2$ and $z=(-i-j)/\sqrt2$. Direct gate $715$ gives $Hx=-z$. At $\tan\alpha=1/2$, it has $D=(i-2j)/\sqrt5$ and reports the opposite Hopf direction to the fold. Direct gate $7$ gives $Hx=z$. At $\tan\alpha=2$, it has $D=-n$ and reports the same direction. To check the gate steps on the integer scale $\sqrt2$, choose the two trigrams from the six divisibility bits and divide all four product coordinates by $4$. Each direct gate matches the fold at its respective edge of the window, making the closed-window threshold about $20.48\%$ of the total duration. The word length counts native gates with the specified short arcs. The distinct initial and terminal spinor rays rule out the empty word.

**One exposure of an unoriented axis.** `MODEL` Fix a preparation $x$ on the divider whose rotation is a signed coordinate permutation. Fix the common terminal ray $[z]=[ixi]$, and require both legs of the broken route to stay on the divider. The two orders pass through $\pm ix$ or $\pm xi$, respectively, and the direct route goes to $\pm z$. All three routes give the same two labeled, oriented axes at the endpoint. Keep the shared external clock and use constant speed on each route. At elapsed fraction $t$, take one exposure. The instrument reports the unoriented line spanned by $h=qi\bar q$, represented by the rank-one projector $hh^{\mathsf T}$.

`ARGUED` Put $u=\bar x i x$, $v=ui$, and $\phi=\pi t$. Undo the common initial rotation. In the first half the direct, left-first, and right-first axes are $\cos\phi\, i\mp\sin\phi\,u$, $\cos(2\phi)i\pm\sin(2\phi)v$, and $i$, respectively. The largest absolute dot product across route classes is $\max(\cos\phi,|\cos(2\phi)|)$. With $c=\cos\phi$, this maximum reaches its unique minimum of $1/2$ at $c=1/2$. Time reversal gives the symmetric result in the second half. The squared distance between two line projectors is $2(1-(h\cdot h')^2)$. The optimal times are therefore exactly $1/3$ and $2/3$, with a minimum interclass Frobenius distance of $\sqrt{3/2}$. At the halfway point the two broken orders give the same line. For an exposure at $t=1/3$ or $t=2/3$, allow an arbitrary real matrix error $E$ added to the ideal projector. Each candidate uses the same closed error radius $r$, so $\|E\|_F\le r$. When $r<\sqrt{3/8}$, the radius is less than half the minimum interclass distance. The triangle inequality then makes the closed error balls for different classes disjoint. At the threshold $r=\sqrt{3/8}$, the arithmetic midpoint of a closest pair of ideal projectors from different classes is a common report in the ambient matrix space. At either optimal exposure time with $r<\sqrt{3/8}$, a report generated by a two-gate broken route has minimum compatible word length two. The orthogonal endpoints rule out the empty word, interclass separation rules out every single-gate direct route, and the generating two-gate word gives the upper bound. A route class can have several gate addresses or words. [Sharp radius and midpoint](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7345499651)

`CERT` For $x=(1,1,1,1)/2$, the single gate $10$, the left-first word $(6,1)$, and the right-first word $(15,26)$ all reach $z$ exactly. The two broken routes pass through $ix$ and $xi$, respectively. With $2x$ as the integer representative, these words also pass the modulo-$4$ divisibility test at every step. [Gate words and integer divisibility](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7345499651)

**Gate words whose entire arcs lie in the divider.** `MODEL` Start from any real unit preparation $q\in C=\{D=0\}$. Each tick follows a signed minor great-circle arc, and each nondegenerate arc must stay in $C$ throughout. Compare paths over the same external clock duration $T$, recording the images of the ordered directed axes $i,k$ at the endpoint and the divider reading $D$ along the path.

`ARGUED` A nondegenerate minor arc from $q\in C$ to the gate endpoint $r$ stays in the divider throughout exactly when $r\in C$ and $q^TJr=0$. Writing $q=(e^{i\alpha}+e^{i\beta}j)/\sqrt2$, and similarly for $r$, shows that the two plane phase increments have equal cosines. Thus $r=e^{i\theta}q$ or $r=qe^{i\theta}$. Both factors of a gate have real part $1/2$. Right multiplication requires $\cos\theta-s_b\sin\theta=1$, and left multiplication requires $\cos\theta+s_a\sin\theta=1$, where $s_a,s_b$ are the signs of the respective factors' $i$ coordinates. The only nonidentity solutions give $r=\pm iq,\pm qi$.

These confined moves exist exactly when $Q_q$ is a signed coordinate permutation. For right multiplication, $a=q(e^{i\theta}b)\bar q$, and the parenthesized factor is again a positive-real-part half-unit. Hence $Q_q$ maps a cube body diagonal to another. Also $Q_qi$ lies in the $jk$ plane. Write it as $(0,u,v)$. Its dot product with the image diagonal is $\pm1$, so $u^2+v^2=1$ and $(\pm u\pm v)^2=1$ imply $uv=0$. With that coordinate axis registered, the square diagonals in its perpendicular plane are registered as well, forcing a signed permutation. For left multiplication apply the same argument to the inverse rotation. Conversely, for these preparations the relative spinors of all four moves are signed coordinate imaginary units. Four right factors give real part $1/2$ after multiplication by the relative spinor, and conjugation by $Q_q$ gives an admissible left factor.

The ordered terminal axes identify spinors up to central sign. Left and right multiplication by $i$ act as commuting involutions on rays. Every mobile component is a four-cycle with vertices $[q],[iq],[qi],[iqi]$. The other divider rays are isolated. The shortest confined word to the opposite vertex $[iqi]$ has length two. Both orders of multiplication follow two quarter-circle arcs meeting at a right angle. With confinement lifted, a single gate can reach the specified terminal lift. Since $iqi=-Jq$, the direct arc has $|D|=1$ at its geometric midpoint, while the broken path has $D=0$ throughout. If each route runs at constant speed over the shared external clock interval $[0,T]$, the join and the direct midpoint both occur at $T/2$. Sampling the directed $i$ axis at that time distinguishes the two orders of multiplication, since $Q_{qi}i=Q_qi$ and $Q_{iq}i=-Q_qi$.

`CERT` The 16 mobile divider rays form four four-cycles. Each ray edge has eight addresses, four for each signed lift. There are $64$ shortest confined words to a specified opposite lift and $128$ if either lift is allowed. With confinement lifted, four single-gate addresses reach the specified lift. For $q=(1,1,1,1)/2$, gate $10$ and the word $(6,1)$ in execution order both reach $(-1,-1,1,1)/2$. [Classification of confined moves and finite gate counts](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7344083651)

`ARGUED` The orthogonal action of every fixed letter and its inverse is isometric in the Euclidean norm. If each preparation is perturbed by at most $\eta<1/\sqrt2$ and the join is still sampled at half time, the direct midpoint is the normalized sum of the endpoints, with error at most $2\sqrt2\eta$, while the join has error at most $\eta$. By $|D(p)-D(q)|\le2\|p-q\|$, the half-time divider gap is at least $1-(4\sqrt2+2)\eta$. With a reading error $\epsilon$ on each route, $2\epsilon+(4\sqrt2+2)\eta<1$ still separates the routes. The square classification uses exact confinement, and the physical arc-body speeds and divisibility schedule require separate calibration.

**One continuous exposure.** `MODEL` Return to the comparison class with all three vertices on the divider. The two routes share a known signed initial spinor $x$. Native gates $F,G$ give $y=Fx$ and $z=Gy$, with $x,y,z\in C$. The two nondegenerate signed minor great-circle arcs meet orthogonally at $y$. The native single gate $H$ follows a signed minor great-circle arc to $h=Hx$. Its two ordered, oriented terminal Hopf axes $i,k$ match those of $z$ exactly, so $h=\pm z$. Each arc may leave the divider in its interior. The routes share an exact external duration $T$, and each runs at its own constant spherical arc speed over the entire route. On normalized time $t\in[0,1]$, the instrument opens one contiguous window and reports the mean of the signed divider reading $D$ over that window. `ARGUED` By the classification above, all three arcs are quarter circles and the join occurs at $t=1/2$. Each pair of candidates has a single fixed-sign pulse in its reading difference, so the absolute mean difference equals the mean pulse amplitude. Let the exposure length be $\ell\in[1/M,1]$, where $M\ge1$ caps the normalized weight. An interval lying entirely in one half misses the excursion on the other leg. For an interval straddling the corner, let $u,v$ be the durations covered in the two halves, so $u+v=\ell$. The mean amplitudes of the two possible broken-path excursions are $(1-\cos(2\pi u))/(2\pi\ell)$ and $(1-\cos(2\pi v))/(2\pi\ell)$. Their numerators increase strictly over a half-duration, so the smaller amplitude is uniquely maximized at $u=v=\ell/2$. The direct excursion $\sin(\pi t)$ is pointwise at least half the sum of the two broken-path pulses. Under this centered exposure the worst-case gap over all three cases is therefore

$$
g(\ell)=\frac{1-\cos(\pi\ell)}{2\pi\ell}
=\frac{\sin^2(\pi\ell/2)}{\pi\ell}.
$$

Writing $r=\pi\ell/2$, the derivative has the sign of $2r\cos r-\sin r$, while $\tan r/r$ increases strictly from $1$ to infinity. Let $r_*$ be the unique root of $\tan r_*=2r_*$ in $(0,\pi/2)$. The optimal length is $\max(1/M,2r_*/\pi)$. `NUM` For $M=2$ the optimal exposure covers approximately $0.742$ of the total time, with worst-case gap approximately $0.362306$, exceeding the half-duration maximum-gain gap $1/\pi$. [Numerical exposure length and gap](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7337162164)

`CERT` From $x=(1,1,1,1)/2$, the gate addresses $(143,1;14)$, $(91,91;14)$, and $(91,1;10)$ above realize an excursion on the first leg, the second leg, and the direct arc, respectively. `ARGUED` For a centered exposure of length $\ell$, a report from the broken route rules out every single gate with the same terminal axes if each candidate is allowed its own scalar error of absolute value at most $\eta<g(\ell)/2$. Orthogonal initial and terminal spinors also rule out the empty word, so the shortest compatible native word has length two. At $\eta=g(\ell)/2$, either broken-leg witness gives a common report at the arithmetic midpoint of its two ideal scalar readings. Thus $g(\ell)/2$ is the sharp radius at which a common report first becomes possible in the three-vertex divider model for this exposure length.

`ARGUED` The small-angle identification also has an error margin. Take any sequence of nondegenerate exact right turns with equal leg angle $a\to0$ in the real spinor sphere. For a native candidate $H\ne GF$, measure the ordinary Euclidean chord error $e=\|GFq-Hq\|$ on the full unit spinor. Then

$$
\liminf_{a\to0}\frac{e}{a}\ \ge\ \frac{\sqrt5-1}{2}.
$$

The constant is sharp. To compute it, a sequence with bounded $e/a$ has a subsequence with fixed gate labels and a limiting spinor fixed by all three gates. Translate that spinor to $1$ by right multiplication. Each gate now acts on the imaginary part by a cube rotation about a body diagonal. Write $q=\cos\rho+v\sin\rho$, with $v$ a unit imaginary vector, and write $f,g,h$ for the three rotations. In the limit, $L=(f-I)v$ and $M=(g-I)fv$ satisfy $\|L\|=\|M\|$ and $L\cdot M=0$. Parallel axes for the first two gates give a repeated gate or its inverse and exclude a shrinking nondegenerate right turn. Otherwise $L\ne0$ at each limiting direction, and $e/a$ tends along the subsequence to $\|(gf-h)v\|/\|L\|$.

`CERT` Fix the first axis at $(1,1,1)$. Up to its cyclic rotations the second sign vector differs in one or two coordinates. Solving the two tangent equations gives respectively three or two projective directions. Testing the eight candidate axes and omitting $h=gf$ gives minimum squared ratios $1$ and $(3-\sqrt5)/2$. For the gates $30030,14$, the branch of the real equal-leg family with $x\ge y>0$ has $y/x\to(3-\sqrt5)/2$. Candidate gate $1$ attains the stated limiting ratio on this branch. The bound concerns endpoint error with the equal-leg and right-angle conditions imposed exactly.

The same limiting margin survives imperfect turns. It suffices that the second leg length $b$ satisfy $b/a\to1$ and that the interior angle tend to $\pi/2$. Equal chord lengths and perpendicular tangents in the limiting calculation then follow by dividing by the first chord length. More explicitly, for three consecutive unit points $x,y,z$, put $P=x\cdot y$, $R=y\cdot z$, $D=x\cdot z$. The chord product is $(y-x)\cdot(z-y)=-(D-PR)-(1-P)(1-R)$. The first term divided by $a^2$ tends to zero by the angle condition, the second by the shrinking lengths. Thus the same finite list of limiting directions and the same sharp bound apply. The integer approximation above approaches the attaining direction with $y/x\to(3-\sqrt5)/2$. This makes the limiting constant attainable by rational projective inputs when angular errors may tend to zero.

`MODEL` Suppose the initial spinor is calibrated and the measured full endpoint lies within $\delta a$ of each of two predictions, one for the two-gate path and one for a wrong single gate. For all sufficiently short turns as above this double fit is impossible if $\delta<(\sqrt5-1)/4$. The triangle inequality gives the factor $2$ in the error budget. The midpoint of the two predictions on the attaining family, normalized to the unit sphere, asymptotically attains the half-margin.

Native gates alone also suffice for loop measurements when the instrument resets its gain between exposures. In a registered frame at the base point, record the eight normalized right-trigram traces for the loop $U=\operatorname{Ad}_q$. Repeat after appending a known right-trigram rotation of the tangent frame, with unit lift $h=(1,s_1,s_2,s_3)/2$. Each set of eight readings has its own offset as its mean. Its signed averages give the six products of distinct coordinates $P_{ij}=gq_iq_j$, with $g>0$ the gain for that exposure. If at least three coordinates are nonzero, $P_{ij}P_{ik}/P_{jk}=gq_i^2$, and product ratios recover $[q]$. If the second exposure meets this condition, recover $[hq]$ and cancel the known $h$ on the left. On rational rays this is the ternary transport cancellation $[1,h,[h,1,q]]=q$.

`ARGUED` The reports still determine the rotation when both exposures have fewer than three nonzero coordinates. If the baseline has just one nonzero coordinate, each column of the left multiplication matrix has four nonzero entries, so the second exposure recovers the ray. If the baseline has exactly two nonzero coordinates $a,b$, its only nonzero product identifies their positions and the sign of $ab$. The two columns of the left multiplication matrix are orthogonal, and all entries are signed halves. The absolute coordinates of $hq$ therefore consist of two copies each of $|a+b|/2$ and $|a-b|/2$. A zero in the second exposure gives $|a|=|b|$. Together with the positions and sign this determines the ray, including all twelve exceptional rays. Two exposures are necessary because all four coordinate rays give the same offset in a single exposure. For routes compared at a common actual zero, the frozen classical RH theorem [@thm-ou-ch03-imported-rh] gives $p^{\rho-1/2}=e^{i\gamma\log p}$. The real parts of the phases for $p=2,3,5$ can select the three signs, taking zero as positive and retaining the gate label. All eight selections give the same recovery guarantee. [Native quaternion recovery and rational replay](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7312072738)

Recovery also tolerates finite raw errors. Suppose each gain is at least $g_0>0$ and the sixteen raw readings of two candidate loops differ by at most $\delta$ in each channel. Keeping the same right-handed frame across exposures and using the same labeled control in both candidates gives the uniform sufficient bound $\lVert U-V\rVert_2\le270\delta/g_0$. If the third largest absolute coordinate in either exposure reaches $1/10$, that exposure supplies pair products bounded away from zero for the denominators. If the third largest absolute coordinate is below $1/10$ in both exposures, the baseline has two large coordinates and the two reinforcing control rows have large readings. Baseline product ratios give the two small coordinates relative to the first. The ratio of a subtracting control row to a reinforcing row then gives the second large coordinate relative to the first. Each gain cancels within its exposure. For the actual one-turn and two-turn routes matched in elapsed time and loop rotation angle, the axial components along the endpoint direction differ by $\sqrt{810000/19379421721}$. Even allowing error radius $1.199\times10^{-5}g_0$ in every raw channel, the two routes at the same actual zero cannot give a common report. [Independent error calculation, a counterexample for different control labels and the route resolution budget](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7312594910)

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

<a id="native-pulse-allocation-quadratures"></a>

**Can the Dazhuang gate reveal the phase applied on each leg when the scalar total is the same?** `MODEL` Take the native gate $G(q)=a q\bar b$ at address $210$, with $b=(1+i-j-k)/2$. On every unit spinor $q$, $G^2(q)$ agrees with the single gate at address $143$. Write a right clock pulse as $E(s)=\exp(is)$, where $s$ is the quaternion exponent angle. Keep the total phase $\Theta$ fixed within a record, applying $\alpha$ after the first gate and $\Theta-\alpha$ after the second. Prepare a reference arm at the same input and total, applying $s,\Theta-s$ respectively with calibrated signed pulses. For each setting, repeated preparations estimate the signed spinor comparison $\kappa=(1+p\cdot q')/2$. A detector accumulating only scalar phases reads $\exp(i\Theta)$ for every allocation.

`ARGUED` Set $n=bi\bar b=-j$. Removing the common left factor $G^2(q)$ gives the test and reference outputs $U(\alpha)$ and $U(s)$, where
$$
U(z)=\exp(nz)\exp(i(\Theta-z)),\qquad
U(\alpha)\cdot U(s)=\cos^2(\alpha-s).
$$
The four unit quaternions $1,i,n,ni$ are mutually orthogonal, so the two factors each contribute a cosine. All phase after the last gate, equal pulses after each gate, and all phase between the gates correspond to $s=0,\Theta/2,\Theta$. The first and last allocations have inner product $\cos^2\Theta$, and each has inner product $\cos^2(\Theta/2)$ with the equal split.

The two reference settings $s=0$ and $s=\pi/4$ yield $4\kappa_0-3=\cos(2\alpha)$ and $4\kappa_{\pi/4}-3=\sin(2\alpha)$. These determine $\alpha\bmod\pi$ and hence the corresponding class of the second pulse from the known total. Adding $\pi$ to $\alpha$ and subtracting it from the second pulse changes the sign of both exponential factors, preserving even the full signed spinor. `CERT` At $\Theta=\pi$, the splits $\alpha=\pi/6$ and $5\pi/6$ both have inner product $3/4$ with the endpoint-only reference. The second reference gives $4\kappa_{\pi/4}-3=+\sqrt3/2$ and $-\sqrt3/2$ respectively. When $\alpha$ is drawn anew per record, the two averaged settings yield the real and imaginary parts of $\mathbb E e^{2i\alpha}$. If $\alpha=g\gamma t$ and both signs of the ordinate have equal weight, the sine mean vanishes. A reference pulse of fixed sign distinguishes the two directions on records conditioned on the ordinate or prepared at a fixed ordinate.

When both routes reach the same projective endpoint, a reading taken in transit can still reveal the turn. [Shutter error and the chord for each probe axis](appendix-a-native-gate-calibration-and-clocks.md#ou-native-path-shutter-corner-probe).

<a id="sec-ou-four-projective-gate-readings"></a>[Identification from four scalar readings](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-four-projective-continuation-readings).

## At which total leg lengths does exchanging the orders preserve the native gate dictionary? {#ou-variable-scale-native-observer-details}

`MODEL / ARGUED` Keep the two ordered endpoints and the unique observer $G_L$ from the [comparison of the two orthogonal orders](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md#ou-single-arc-orthogonal-order), with $0<L\le\pi/2$ and $a+b=L$. Their chordal distance is $2\sin a\sin b=\cos(a-b)-\cos L$. It is largest at $a=b$, where it equals $1-\cos L$. How far does the observer itself move? The two reflecting hyperplanes defining $G_L$ have unit normals $k$ and $n$ with $\langle k,n\rangle=-\sin L/\sqrt2$. On their span the product is a rotation through twice the angle between the normals, and it fixes the orthogonal complement. Its Euclidean operator distance from the identity is therefore $\|G_L-I\|=2\sqrt{1-\sin^2 L/2}$. As the arc shrinks, the maximal endpoint distance tends to zero quadratically and the observer distance tends to two. [Observer at general scale](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7321851610)

Conjugation by $G_L$ permutes the 64 bilateral gate addresses exactly at $L=\pi/4$ and $L=\pi/2$. To see how the gate dictionary constrains the angle, write $s=\sin L$, $c=\cos L$. In the quaternion coordinates $(1,i,j,k)$ a bilateral lift is $G_L(q)=Pq\bar R$ with $P=(s,c,-c,-s)/\sqrt2$ and $R=(s,c,-c,s)/\sqrt2$. A native gate factor is $(1,\alpha)/2$ with $\alpha\in\{\pm1\}^3$. Each of the two conjugations must preserve these eight sign vertices. The first row of the rotation induced by $P$ on imaginary quaternions is $(0,-\cos 2L,-\sin 2L)$. At every other allowed scale a choice of signs gives first coordinate of magnitude $|\cos 2L|+\sin 2L>1$. At $\pi/4$ both factors are native half units and $G_L$ is the single gate $182=2\cdot7\cdot13$. At $\pi/2$ both adjoint rotations permute the cube vertices and the address permutation consists of sixteen four-cycles. The factors $(1\mp k)/\sqrt2$ at this scale lie outside the binary tetrahedral group of native factors, so a gate sequence realizes $G_L$ only at $\pi/4$. The strict integer calculation checks the unnormalized row identity and the squared norm of its quaternion numerator. [Gate permutations and strict integer identities](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7321851610)

One can also choose a separate native word at each point. At either endpoint of the parameter interval one leg vanishes and the orders agree. In its interior a native word takes $Q_+$ to $Q_-$ exactly when at least one of $a+b,a,b,|a-b|$ equals $\pi/4$. In particular there is no such word anywhere in the interior for $0<L<\pi/4$. For the criterion, put $q=(w,x,y,z)$ and form $D(q)=wxyz\prod_{e,f,g=\pm1}(w+ex+fy+gz)$. This product of the twelve short-root forms of the 24-cell is invariant under the native group and changes sign under $z\mapsto-z$. Its zero set is the union of the corresponding reflection hyperplanes. On any one of them the point is fixed by its reflection, whose composition with the $z$ reflection belongs to the native group. Thus $D=0$ is also sufficient. At an interior point divide $Q_+$ by $\cos a\cos b$ to get $(1,\tan a,\tan b,\tan a\tan b)$. The eight remaining factors give precisely the stated angular conditions. Since the native group contains $-I$, the same criterion applies to the projective rays of these unit spinors. [Pointwise classification and single-gate witnesses](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7321951865)

### When does changing the native frame preserve an integer instruction? {#ou-native-integer-right-instruction}

`MODEL / ARGUED` An ordered product of two rotations can represent the same native orbit in two frames. An integer right instruction also tests divisibility on its chosen state lattice. [Integer instruction semantics](https://github.com/the-omega-institute/trureturing/blob/3c2b40898227cb21e1bb59aaa3060dec83c488d8/src/OmegaMath/Computability/QuaternionFractran.lean) · [Clifford–Hopf rotors and 64 bilateral gates](https://github.com/the-omega-institute/trureturing-books/blob/fe477b6dbca9c1a21b181f6f07f4924aeff6aa29/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)

For the integer quaternion instruction with numerator $C$ and positive denominator $M$, a state $p$ admits a successor precisely when $pC/M$ has integer coordinates. Take $A=2+i$ and $B=3+j$. The two leg orders give $P=AB=(6,3,2,1)$ and $Q=BA=(6,3,2,-1)$ at total half-angle $\pi/4$. Native gate $182$ carries $P$ to $Q$, and gate $165$ carries $Q$ back. Apply the instruction $(3-j)/10$. From $P$ it returns $2+i$. From $Q$ its candidate successor is $(2,4/5,0,-3/5)$, and $5Q$ is the first positive integer multiple that admits the step. Transport the instruction and the state lattice together through gate $182$. The numerator becomes $3+i$, and the successor $(3,3,1,-1)/2$ belongs to the transported lattice. The Hurwitz order, comprising the integer vectors and the vectors with four half-integer coordinates, is the least additive lattice containing the integer states and preserved by all native frames. The left and right factors of a native frame are units of this order, so they preserve it. Any invariant lattice containing the integer states also contains a half-integer unit obtained by acting on $1$. Together with the integer lattice this generates the Hurwitz order. [ElonSG’s integer and native gate replay](https://github.com/the-omega-institute/trureturing-experiments/blob/599ed19ccbcf451d3db2ea1a40eb75ffea7b97e1/experiments/ch39-omega-research/replay/native-axis-order/native-lattice-unwind.py)

For $A=m+ni$ and $B=r+sj$ with positive integers and $\gcd(r,s)=1$, write $M=r^2+s^2$ and $d=M/\gcd(M,2)$. Multiplication gives $(BA)\bar B=(Mm,n(r^2-s^2),0,-2nrs)$. An odd prime dividing $M$ divides neither $r$ nor $s$. If $r,s$ are both odd, $M$ is twice an odd integer. Thus the inverse instruction is legal on $\ell BA$ exactly when $d$ divides $\ell n$.

For two nonzero states $P,Q$ in either order, every labelled rational right instruction gives the same success or failure precisely when $Q=uP$ for a unit of the order. In fact testing the two multipliers $P^{-1},Q^{-1}$ suffices. Agreement puts $QP^{-1}$ and its inverse in the order. Conversely left multiplication by a unit preserves the order and commutes with every right instruction, so the same result holds for finite sequences. This gives eight units on the integer lattice and 24 on the Hurwitz lattice. The geometric change of observer thus has a specified arithmetic condition for preserving executable operations. The unit-orbit criterion is due to ElonSG.

### Which parts of the prime-coded instruction does a clock reveal? {#ou-prime-instruction-clock}

`MODEL / CERT` Let $s_p=+1$ when the address includes $p$, and $s_p=-1$ otherwise. Start with the unit seed and track the additive lattice class of the native gate image of the integer lattice. Intermediate states may have half-integer coordinates. In the [three lattice classes](ch03-s04-s16-individual-gate-word-frequencies.md#ou-first-return-to-integral-coordinates) the increment is $\delta=s_2s_3s_5-s_7s_{11}s_{13}\bmod 3$. For this squarefree address $N=\prod_{s_p=+1}p$, multiplication by the gate adds $\delta$ to the current class.

The six prime bits select an increment $\delta\in\mathbb Z/3$ for the state lattice. In the inverse-square clock a positive ordinate $\gamma$ of analytic multiplicity $m$ receives mass $m A^2/\gamma^2$, with $A^{-2}=\sum_{\gamma>0}\gamma^{-2}$ counting multiplicities. Include $p$ in the address when $\cos(\gamma\log p)\ge0$. The three increment probabilities satisfy $0.3361<p_0<0.3597$, $0.4464<p_1<0.4700$, and $0.1939<p_2<0.2175$. The enclosures use the book's critical-line input, 1,500 positive ordinates, and a bound on their joint remaining mass. Write $m_i$ for the resolved masses and $e$ for their common remainder. The calculation gives $m_1>m_2+e$, so $p_1p_2$ lies between $m_1m_2$ and $m_1(m_2+e)$. Sampling independently at successive ticks gives probability $2p_1p_2\in(0.1731,0.1942)$ of a first return at tick two. Holding one sampled address fixed instead makes the first return occur at tick one or three, according as the increment vanishes or survives. With independent draws the walk on the three classes is irreducible with uniform stationary law. The mean return time is the reciprocal of the stationary mass. The corresponding means are three and $3-2p_0\in(2.2806,2.3278)$. [ElonSG’s three-state return calculation](https://github.com/the-omega-institute/trureturing-experiments/blob/599ed19ccbcf451d3db2ea1a40eb75ffea7b97e1/experiments/ch39-omega-research/replay/native-axis-order/prime-lattice-machine.py)

The same address can supply an actual positive denominator $m$. Conditional on each $m$, draw the numerator independently of the preparation, uniformly in $(\mathbb Z/m)^4$. Its visible label is its complete residue modulo $m$. At modulus five the order pair $P=(6,3,2,1)$, $Q=(6,3,2,-1)$ admits 25 of 625 possible uniform numerator residues at either state. The two accepted sets share only zero. Recording the numerator together with success or failure gives total variation $48/625$. After averaging over this uniform numerator and erasing its label, the Smith normal form of quaternion multiplication gives equal success probabilities at every denominator. Both left multiplication matrices have absolute determinant $50^2$ and entries with gcd one. The two-by-two minors include $6^2+3^2=45$, $6^2+2^2=40$ and $6^2+1=37$, so their gcd is one. Their adjugates are $50$ times the corresponding conjugate multiplication matrices. Thus both have invariant factors $1,1,50,50$. A fixed numerator can separate the states even when its label is hidden: at $m=5$, $3-j$ passes at $P$ and fails at $Q$. When both the six-prime denominator and numerator remain visible, averaging over the inverse-square clock gives variation in $(0.0047820,0.0065853)$ for the two fixed states. Independently drawing either order with equal probability halves the difference from the direct order. [Modular kernels and spectrum](https://github.com/the-omega-institute/trureturing-experiments/blob/599ed19ccbcf451d3db2ea1a40eb75ffea7b97e1/experiments/ch39-omega-research/replay/native-axis-order/raw-rule-spectrum.py)

### When do all finite words have the same observation law? {#ou-six-prime-instruction-depth}

`MODEL / ARGUED` Fix a finite sequence of squarefree denominators dividing $30030$. At each tick draw an independent integer quaternion numerator uniformly modulo the product of the remaining denominators, keep its label hidden, and pass its actual successor to the next instruction. The visible record gives the denominators and the sequence of successes through the first failure. For nonzero $X$, let $s_p$ be the $p$-adic valuation of the gcd of its four coordinates, and let $t_p=v_p(N(X))-2s_p$ for its squared norm $N(X)$. Two states have the same law for every finite word precisely when $(s_p,t_p)$ agrees at the six address primes. Thus $1$ and $17$ have identical laws here. The first nine positive zeta ordinates already realize all six singleton denominators, so observing the clock's addresses preserves this classification both for independent ordinates and when one ordinate is held throughout a run. ElonSG’s classification follows from divisibility at each prefix. Write $W_i$ for the ordered product of the first $i$ numerators and $M_i$ for the corresponding denominator product. Survival through a given tick requires $M_i\mid XW_i$ at every prefix. Modulo an odd prime power, represent $i,j$ by $\left(\begin{smallmatrix}0&-1\\1&0\end{smallmatrix}\right)$ and $\left(\begin{smallmatrix}u&v\\v&-u\end{smallmatrix}\right)$ with $u^2+v^2=-1$. The two sets of squares and translated negative squares each have size $(p+1)/2$ modulo $p$, so they intersect. Lift along a nonzero coordinate. The four basis elements now give a matrix basis. Smith reduction takes $X$ to $\operatorname{diag}(p^s,p^{s+t})$. Left units preserve divisibility, and the first uniform numerator absorbs a right unit. For repeated $p$, the two rows of $W_i$ must be divisible by $p^{\max(0,i-s)}$ and $p^{\max(0,i-s-t)}$ respectively. At fixed $s$ the survival events grow with $t$. Using $\operatorname{diag}(p,1)$ at every tick shows strict inclusion at the first separating tick. For unequal $s$ use identity numerators. [Interval replay for the six singleton addresses](https://github.com/the-omega-institute/trureturing-experiments/blob/599ed19ccbcf451d3db2ea1a40eb75ffea7b97e1/experiments/ch39-omega-research/replay/native-axis-order/six-prime-depth.py)

The first distinguishing word can repeat just one prime. Different $s_p$ separate at $1+\min(s_p,s'_p)$ ticks. If $s_p=s'_p=s$ and the $t_p$ differ, an odd $p$ separates at $1+s+\min(t_p,t'_p)$, and two separates at $1+s$. Taking the minimum over differing primes gives the exact depth even when mixed addresses are allowed. The underlying integer identities specify how extra random digits propagate. From $XC=dQ$, replacing $C$ by $C+dkU$ gives $Q+kXU$, while replacing $X$ by $X+dkU$ gives $Q+kUC$. Both preserve the possibility of taking the step. At two, after removing $2^s$, one or three odd coordinates give $t=0$, two give $t=1$, and four give $t=2$. Up to a left unit and a signed permutation of the axes preserving multiplication the representatives are $1,1+i,1+i+j+k$. For two odd coordinates take $h$ to be the sum of the corresponding basis elements. For four take a sign vector $h$ agreeing with the primitive state modulo four. Right multiplication by $\bar h$ followed by division by $N(h)$ gives an odd-norm unit. Modulo two, $e=1+i,f=1+j$ satisfy $e^2=f^2=0$, and $1,e,f,ef$ form a basis. The three representatives reduce to $1,e,ef$, with multiplication kernels $0,(e),(e,f)$ respectively. The first $s$ ticks always succeed. At tick $s+1$ the numerator product has full support, so the three probabilities increase strictly. In any mixed word of length $j$ each denominator exponent is at most $j$. Before the first separating tick the normal forms agree modulo the corresponding prime powers. Apply the local axis change to every numerator, absorb the right unit into the first and combine by the Chinese remainder theorem. This preserves both the prefix tests and the uniform laws. [Strict quaternion identities and replay](https://github.com/the-omega-institute/trureturing-experiments/blob/599ed19ccbcf451d3db2ea1a40eb75ffea7b97e1/experiments/ch39-omega-research/replay/native-axis-order/OmegaHiddenLift.lean) · [Fresh-kernel replay entry point](https://github.com/the-omega-institute/trureturing-experiments/blob/599ed19ccbcf451d3db2ea1a40eb75ffea7b97e1/experiments/ch39-omega-research/replay/native-axis-order/ReplayHiddenLift.lean)

## A positive native law that needs eight shots {#ou-native-eight-counts-details}

`MODEL / CERT` Fix the signed Hurwitz unit group $H$, the seed $q=(2,5,10,20)/23$ and the 288 signed native roots $F=HqH$. Draw $X,Y$ independently from one law on $F$ and retain the signed endpoint $z=XY^{-1}$. At each of $1,i,j,k$, take $K$ conditionally independent signed shots on that same endpoint with positive probability $(1+z_j)/2$. Eight shots per reference recover the signed autocorrelation for every strictly positive root law on this seed. Seven can give identical counts for distinct autocorrelations even at a common small positive fundamental readout.

The count probabilities span the tensor Bernstein polynomials of degree at most $K$ in each coordinate. Interchanging $X,Y$ inverts $z$, so the output law is symmetric under quaternion conjugation. Its observations are the moments of the monomials in that box whose total imaginary exponent is even. The 3192 relative endpoints merge into 1597 inversion classes. At $K=8$ the corresponding moment matrix has rank 1597 modulo 65521, using integer endpoint numerators. This minor proves recovery of all real inversion-symmetric output laws on the stated support.

For the lower bound take the midpoint $w_x=(1+1_{x\in Hq})/312$. Let $D_{z,x}$ count $1+1_{y\in Hq}$ for all $y\in F$ whose relative endpoint $xy^{-1}$ belongs to the inversion class $z$. Then $D$ is a positive scalar multiple of the derivative of the inversion-class masses at $w$. Let $N_K$ be that matrix preceded by the inversion-even moment evaluation. Since $w_{-x}=w_x$, the central-odd moment rows vanish. In integer arithmetic the full ranks are

| Matrix | $D$ | $N_5$ | $N_6$ | $N_7$ | $N_8$ |
| --- | ---: | ---: | ---: | ---: | ---: |
| Rank | 129 | 59 | 96 | 123 | 129 |

For a reproducible calculation, enumerate the 24 vectors of norm two in quaternion coordinates given by $(\pm1,\pm1,\pm1,\pm1)$ and the four signed coordinate axes scaled by two. Form the 288 root numerators $a(2,5,10,20)b$ over 92, with $a$ one representative per central pair and $b$ any of the 24 vectors. For each pair $x,y$ compute $x\bar y$ using these numerators and merge it with its conjugate. Build $D$ by starting each root weight at one and adding one to roots with $b=2$. For $N_K$ use the inversion-even monomials that also have even total degree. Removing any common scale from a moment row preserves its rank. The ranks up to $N_7$ are exact integer-matrix ranks and agree with reduction modulo 65521. At $K=8$ the rank-129 derivative minor modulo that prime matches the upper bound from $D$. The full rank 1597 at $K=8$ uses every inversion-even monomial, including central-odd monomials for the arbitrary output law.

Both $D$ and $N_K$ observe total mass. Their rank gap at $K=7$ therefore gives a rational zero-mass vector $v$ in $\ker N_7$ outside $\ker D$. One may take $v$ even under the central sign, since the odd direction has zero derivative at $w$. For small rational $\epsilon>0$, both $p_\pm=w\pm\epsilon v$ are strictly positive. The quadratic difference of their autocorrelations equals $2\epsilon$ times the derivative in direction $v$. Thus the seven-count laws agree while the signed autocorrelations differ.

To give this pair a common positive fundamental readout, add odd root weights $4\eta w_x\langle x,q\rangle$ to both laws, with $0<\eta<1/4$, and choose $\epsilon$ small enough to retain positivity. The added weights sum to zero. The second moment of $w$ is the identity divided by four, because it is invariant under left multiplication by $1,i,j,k$ and the four left images of each unit root form an orthonormal basis. Thus the added weights give each root law mean $\eta q$. Convolution of a centrally even measure and a centrally odd measure vanishes in either order, because the averaging and differencing idempotents of the central involution have zero product. The common odd part therefore preserves the difference of the two autocorrelations. Each autocorrelation has quaternion mean $\eta^2$, which permits every positive scalar calibration below $1/16$ in the stated native model. Both laws can have rational weights when $\eta$ is rational. For a retained zero $\rho=1/2+i\gamma$, the frozen critical-line theorem gives its real part $1/2$. The preparation selects its ordinate $\gamma$. [Critical-line theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

### Eight is also sharp on a generic signed native orbit {#ou-native-eight-counts-generic-details}

The same threshold holds on a nonempty Zariski-open subset of the unit seeds. At the enriched midpoint from the preceding section, the full class derivative on the directions invariant under left $Q_8=\{\pm1,\pm i,\pm j,\pm k\}$ has rank 30. The seven-count derivative on those directions has rank at most 24, uniformly in the seed. This supplies the collision through the same quadratic difference argument. The full eight-count evaluation minor on the 1597 inversion classes transports unchanged in scope to the generic labelled partition. The calibration by a common central-odd perturbation continues to give every fundamental scalar in $(0,1/16)$.

To prove the uniform upper rank, label the 36 left $Q_8$ root orbits by $(r,c)$, where $r=0,1,2$, $u=(1+i+j+k)/2$, and $c$ runs through a projective Hurwitz transversal. Put $z_c=qcq^{-1}$. On this fixed block the distinguished left orbit $Hq$ first averages the test polynomial over all right $H$ factors. The uniform background adds the sum of the twelve $c$ columns to each column at fixed $r$, an invertible column operation. The left and right $Q_8$ averages and inversion retain only the all-even exponent patterns. Their permutations are the four double transpositions, including the identity. The 76 orbit sums $f_e$ on $\{0,2,4,6\}^4$ give a basis family. Define $F_e(y)=\sum_{h\in H}f_e(yh)$. The resulting evaluation matrix is $F_e(u^r z_c)$.

Conjugation by $u$ cycles the three imaginary coordinates and preserves the moment box. Write $\sigma$ for this action on the exponent-orbit labels. The nontrivial part of the $r$ cycle is therefore evaluated from $2F_e-F_{\sigma e}-F_{\sigma^2e}$. The coefficient matrix of these polynomials on the unit sphere has exact rank 16. For a reproducible coefficient calculation, replace $h$ by each of the doubled integer Hurwitz numerators in the sum defining $F_e$. Divide the resulting polynomial by the monic relation $y_0^2+y_1^2+y_2^2+y_3^2-1$ in $y_0$. The factor $2^{\sum e_i}$ is common across the three members of each $\sigma$ orbit. Subtract the two cyclic remainders from twice the first, and collect coefficients of the resulting 444 distinct monomials. The rank is over the rationals and bounds every evaluation in the unit seed. The $r$-invariant part contributes at most eight columns because the identity contributes one, the pure axes contribute three, and the eight remaining classes pair by inversion after the full left average. The total rank is thus at most $16+8=24$.

The root labels and the inversion classes are constant wherever their maximal sizes 288 and 1597 are attained with the fixed distinct labels. They attain both sizes at the rational witness, so excluding the other coincidence equations leaves a nonempty Zariski-open subset. This transports the full left-$Q_8$ derivative rank 30, which depends only on that integer class partition. Excluding the zero of the eight-count minor then gives the claimed sharp threshold. Rational generic seeds and rational square fundamental calibrations also give rational positive colliding laws.

## Approximating a fiber phase on all inputs {#sec-ou-native-fiber-approximation}

`MODEL` For $0\le a\le\pi/2$, the best operator error when approximating right multiplication by $e^{ia}$ with a single native word on all unit spinors is $2\sin(\min(a,\pi/2-a)/2)$. Reading the mean output vector of a randomized word gives an optimal error of $(\cos a+\sin a-1)/\sqrt2$ before normalization. [Fiber-phase constructions and error bounds for Hopf readouts](appendix-a-hopf-fiber-clocks.md#ou-fiber-phase-native-word-readouts)

## The Sharp Bandwidth Constant for One Comparison {#ou-s3-native-one-choice-sharp-bandwidth-proof}

`ARGUED` Let $F\in V_L$ be a real-valued readout with $L\ge1$, and let $\Pi F$ be its right average over the axis circle of the relative rotation $d=g^{-1}h$. By translation invariance of Haar measure, the one-comparison defect is $\eta=\|R_gF-R_hF\|_2=\|F-R_dF\|_2$. For the original rational loop pair, the angle $\alpha$ satisfies $c=\cos\alpha=241063/390625$.

Decompose the readout orthogonally by axis-circle frequency. The average $\Pi$ retains frequency zero. On the real component of frequency $k$, the operator $I-R_d$ multiplies the squared norm by $|1-e^{ik\alpha}|^2=2(1-T_k(c))$, where $T_k$ is the Chebyshev polynomial. The smallest constant for which $\|F-\Pi F\|_2\le C_L\eta$ holds is therefore

$$
C_L=\left[2\min_{1\le k\le L}(1-T_k(c))\right]^{-1/2}.
$$

For a minimizing frequency $k$, a real spin-$k$ matrix coefficient can be chosen entirely in that frequency, attaining equality. If $e^{i\alpha}$ were a root of unity, then $2c=e^{i\alpha}+e^{-i\alpha}$ would be an algebraic integer. Here $2c$ is rational and nonintegral, so every positive-frequency defect coefficient is strictly positive.

Set $a=241063$ and $b=390625$ and compare the frequencies using the integers $P_k=b^kT_k(c)$. The Chebyshev recurrence becomes

$$
P_0=1,\qquad P_1=a,\qquad P_{k+1}=2aP_k-b^2P_{k-1}.
$$

Exact comparisons through $k=104$ give successive record frequencies $1,6,7,104$ for the smallest defect. Each open interval follows by squaring its rational endpoints, multiplying by the corresponding $2(1-P_k/b^k)$, and comparing with $1$.

| Record frequency $k$ | Interval for the sharp constant $C_k$ |
| --- | --- |
| $1$ | $(1.14275,1.14277)$ |
| $6$ | $(1.21414,1.21416)$ |
| $7$ | $(17.59680,17.59682)$ |
| $104$ | $(18.80791,18.80794)$ |

## An exact spectral certificate for spins two through forty-eight {#ou-s3-native-spin-certificate-replay}

[Two comparisons at a common clock time](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-s3-native-finite-spin-certificate)

`ARGUED` **Spin-two comparison.** Suppose the rotations have common angle cosine $0<c<1$ and the absolute inner product of their axes is $m<1$. The symmetric translation average includes both directions, so choose the signs of the axes to give inner product $m$. In bisector coordinates write $u=(a,b,0)$ and $v=(a,-b,0)$, with $a^2=(1+m)/2$ and $b^2=(1-m)/2$. Put $k=1-c$ and $s^2=1-c^2$. The largest spin-one eigenvalue is $\lambda_1=c+ka^2$.

Spin two acts on real symmetric trace-free tensors. The coordinate-axis half-turns permute the two rotations and their inverses, so the symmetric translation average commutes with the half-turns. The diagonal plane and the three off-diagonal coordinates have distinct sign patterns under those turns, giving one two-dimensional block and three one-dimensional blocks. Use Rodrigues' formula in the action $Q\mapsto RQR^{\mathsf T}$. With $p=c+ka^2$ and $q=c+kb^2$, the three off-diagonal eigenvalues are $c+2k^2a^2b^2,\qquad pc-s^2b^2,\qquad qc-s^2a^2$.

The first is at most $c+k^2/2<c+k/2\le\lambda_1$, and the other two are at most $c<\lambda_1$. The diagonal block is the entrywise square of any of the rotation matrices. It is symmetric and doubly stochastic. The weights joining the third coordinate to the first two are $s^2b^2,s^2a^2$, respectively, so its Laplacian form on a zero-sum vector $x$ is at least

$$
s^2b^2\big((x_1-x_3)^2+(x_2-x_3)^2\big)
=s^2b^2(\|x\|^2+3x_3^2).
$$

Since $s^2b^2=(1+c)(1-\lambda_1)>1-\lambda_1$, the diagonal block on the zero-sum space also has eigenvalues strictly below $\lambda_1$. For the specified rational loop pair, the same inequality therefore holds after subtracting the Haar mean of any readout of bandwidth at most two, with sharp constant $125/(42\sqrt3)$. The linear readout above still attains equality.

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

Run `python3 experiments/ch39-omega-research/replay/native-comparison-spin-certificate.py` from the experiment repository root to replay each spin block.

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

When words can be chosen directly, use all fair prefixes of exact length $n$ as the initial set. Their Gram error is at most $s_n\sqrt{(d_{2L}-1)d}$, with $s_n=O(e^{-\beta n})$. To choose each complete route by ordinate, use the depth-$n+2$ word support catalogue of height at most $T$. Keep the prefixes for which all three prescribed suffixes have representative ordinates. Choose one missing suffix for every unusable prefix. The resulting extensions have total fair probability one quarter of the excluded prefix mass, and have finite-height probability zero. Hence the excluded fair mass is at most $4\Delta_{n+2,T}$, where $\Delta_{n+2,T}$ is the total variation distance for the complete word law. The uniform measure on the retained prefixes has initial Gram error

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

Run `python3 experiments/ch39-omega-research/replay/native-summed-moment-rank.py` from the experiment repository root to recover the two finite-bandwidth ranks.

- <a id="ou-s3-native-common-conjugacy"></a>[Recovering the Common Conjugacy Class from Traces](appendix-a-native-frame-return-tests.md#frame-ou-s3-native-common-conjugacy)
- <a id="ou-s3-native-full-angle-registration"></a>[Optimal Common Registration Near a Half-Turn](appendix-a-native-frame-return-tests.md#frame-ou-s3-native-full-angle-registration)
- <a id="ou-s3-native-two-product-traces"></a>[Reading both product traces](appendix-a-native-frame-return-tests.md#frame-ou-s3-native-two-product-traces)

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

Run `python3 experiments/ch39-omega-research/replay/native-rounded-axis-certificate.py` from the experiment repository root to reconstruct the rounded axes.

### Independent highest-weight replay and moment stability {#ou-s3-native-top-weight-exactness}

`ARGUED` An independent check of the proof above verifies the two extremal left-weight spaces for both loop pairs at every integer $2\le L\le504$. The input top-row degrees $(2L,2L)$ and $(2L,2L-2)$ give output degrees $4L$ and $4L-2$. Work modulo $1009$, with imaginary unit $469$. For output degree $k\le1008$, use $k+1$ distinct evaluation points. For higher degrees, take values at all field elements and a formal derivative at the first $k+1-1009$ points. Vanishing on these coordinates would force $k+1$ roots counted with their specified multiplicities, so the evaluation map is invertible. All $2012$ matrices for the two models have full rank. [Evaluation and Hermite replay](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7282200854)

For each fixed $L\ge2$, the rotation pairs for which the summed energy determines all moments form a nonempty Zariski-open set. The coefficient matrix is polynomial in the unit quaternions $g,h$. At $g=1$ with $h$ of infinite order, the two comparisons coincide and the single-energy argument gives full rank. The corresponding maximal minor is a nonzero function on $S^3\times S^3$, whose zero set has Haar measure zero. Taking the countable intersection over integer bandwidths and passing through the double cover to $SO(3)^2$ gives the property at every integer $L\ge2$ for almost every rotation pair. [Almost-everywhere argument](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7280711793)

For the two fixed pairs in this appendix, let $\nu$ be a candidate probability measure minus Haar probability. If $|\nu(Q(f,f))|\le\epsilon\|f\|_2^2$ for all real $f\in V_L$, then $|\nu(F)|\le C(L+1)^{3/2}\epsilon\|F\|_2$ for $F\in V_{2L}$. The constant $C$ depends only on the loop pair. In the symmetric tensor norm, construct right inverses for graph isolation and antisymmetric contraction. A Bézout right inverse for the fixed coprime factors extends to higher degrees by symmetric tensor multiplication with bounded norm. For the highest weight, division by the common quadratic costs $O(\sqrt L)$. The tensor nuclear norm and Haar normalization supply a compensating $O(L^{-1/2})$ factor. At the next weight, using input weights that differ by one or two keeps the phase denominators fixed and nonzero. This gives top-row functional norm $O(\epsilon)$ in each spin. Left translation and Schur orthogonality give the bound $O((2J+1)\epsilon)$ on the Haar-normalized spin-$J$ moments. Applying Cauchy–Schwarz to these blocks gives the stated polynomial bound. [Norm estimates and reconstruction](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7282505760)

## Haar Moment Denominators and Localization {#ou-s3-native-haar-moment-denominators}

[Haar moment denominators for equal-weight native gates](appendix-a-native-haar-moment-denominators.md).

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

By the critical-line theorem and equidistribution of the ordinates, the height-$T$ gate-word law differs in total variation from the fair depth-$n$ word law by at most $C_{\mathrm{RH}}(2^n+1)/\log T$. In the range of the law, an error below $2^{-n}$ guarantees at least one zero ordinate representing each prescribed depth-$n$ word. The divisibility conditions apply to exact equal-weight lists formed from those words. [Finite-height gate-word law](ch03-s04-poisson-preparations-and-clock-readouts.md)

## Exact Equal-Weight Cubature at One Native Clock Time {#ou-s3-native-equal-weight-existence}

`ARGUED` For the rational loop pair and the fixed rounded pair, repetition of prefixes gives an equal-weight list integrating $V_{2L}$ exactly at one clock time, with $\log N=O(L^4\log(L+1))$. [From rational weights to an equal-weight prefix list at the same clock time](appendix-a-native-gate-calibration-and-clocks.md#ou-s3-native-equal-weight-existence-derivation)

## Zero Heights for Individual Native Words {#ou-s3-native-single-word-zero-height}

The first-prime phase gives a height threshold for each individual binary native word. The spectral-cutoff appendix derives the bound. [Spectral cutoff for individual native words](appendix-a-window-cutoffs-and-path-memory.md#ou-s3-native-single-word-zero-height-proof)
