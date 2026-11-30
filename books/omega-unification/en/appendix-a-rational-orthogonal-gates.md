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
