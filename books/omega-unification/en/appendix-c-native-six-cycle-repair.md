# Exact Repair of a Native Six-Cycle

## Sharp real and rational repair of a native six-cycle {#native-fractran-six-rational-repair}

Write $[a,b]\,(q)=aq\overline b$, $u=(1+i+j+k)/2$, $v=(1+i+j-k)/2$, and $Q_8=\{\pm1,\pm i,\pm j,\pm k\}$.

::: {.theorem #thm-ou-native-six-cycle-signed-obstruction title="The signed native six-cycle has no multiplicative lift in the eight-axis family" lean="D5/S3/Quantum/AURICOmega/NativeCyclicSpinObstruction.native_word D5/S3/Quantum/AURICOmega/NativeCyclicSpinObstruction.sixth_iterate D5/S3/Quantum/AURICOmega/NativeCyclicSpinObstruction.no_cyclic_section"}
On the whole rational quaternion space the composition $[v,u]\circ[u,u]$ is $[i,u^2]$. Every $X_r=[i,u^2r]$ with $r\in Q_8$ satisfies $X_r^6(q)=-q$ for every rational quaternion $q$. No multiplicative map from the additive cyclic group of order six to the endomaps of this space can preserve the identity and send the generator to any $X_r$.
:::

**MODEL / ARGUED / CERT.** The addresses $30030,6006$ realize the two half-unit actions in this order. The composition quotient sends $[a,b]$ to the left unit modulo sign and the right unit modulo $Q_8$. The quotient image of $[i,u^2]$ has order six; its eight lifts are the $X_r$ above. The obstruction is multiplication by $-1$ after six steps, since $i^6=-1$ while each half-unit $u^2r$ has sixth power one. The rational action identity also holds for real inputs by linearity. [Orthogonal gate paths](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-octant-frame-routes)

Fix any one of these lifts $X$ and six bounds $0\le e_j\le2$. Put $\alpha_j=2\arcsin(e_j/2)$. We seek orientation-preserving orthogonal operators $T_j$ with ordered product $T_6\cdots T_1=I$ and signed operator errors $\|T_j-X\|_{\mathrm{op}}\le e_j$.

### The real threshold

For a real unit vector $q$, form the hybrid path
$z_j=T_6\cdots T_{j+1}X^j q$, $0\le j\le6$. It starts at $q$ and ends at $-q$. Each chord has length at most $e_j$ by orthogonality of the common tail, so the spherical triangle inequality gives $\sum_j\alpha_j\ge\pi$. This lower bound allows noncommuting errors and also applies in the full orthogonal group.

Conversely choose angles $\beta_j\in[0,\alpha_j]$ with sum $\pi$ and any orthogonal complex structure $J$ on $\mathbb R^4$, so $J^{\mathsf T}=-J$ and $J^2=-I$. Put $C_j=\cos\beta_j I+\sin\beta_j J$ and
$$
 T_j=X^j C_j^{-1}X^{1-j}.
$$
Products telescope to $X^6(C_6\cdots C_1)^{-1}=I$. Orthogonal invariance of the operator norm gives $\|T_j-X\|_{\mathrm{op}}=2\sin(\beta_j/2)$. Thus the condition is sufficient. The uniform optimum is $2\sin(\pi/12)=\sqrt{2-\sqrt3}$. Choosing $J=X-X^{\mathsf T}$ gives an orthogonal complex structure commuting with $X$ because $X-X^{\mathsf T}=\pm L_i$. Taking all $C_j$ equal realizes the same optimum with a single stationary sixth root of identity.

### Rational attainment on the boundary

If $\sum_j\alpha_j>\pi$, choose angles strictly inside every positive bound with sum $\pi$. Approximate all but one of the positive-angle corrections by rational points on the unit circle using the parametrization $((1-t^2)/(1+t^2),2t/(1+t^2))$. Use a rational orthogonal complex structure, for example $L_i$. Set the last correction so that the product of corrections is $-I$, which preserves rationality. Continuity retains the strict margins, and the zero-bound corrections stay at identity. This gives rational operators whenever there is strict slack.

Suppose $\sum_j\alpha_j=\pi$. If only one $\alpha_j$ is nonzero, replace $X$ by $-X$ at that step. In the other cases choose any $\alpha_*\in(0,\pi)$ from the list. A rational repair exists exactly when every $\cos\alpha_j$ is rational, every ratio $\sin\alpha_j/\sin\alpha_*$ is rational, and $\sin^2\alpha_*$ is a sum of three rational squares.

To prove necessity, write $A_j=T_6\cdots T_{j+1}X^j$ and $t_j=\sum_{k\le j}\alpha_k$. At equality, for every unit $q$ the angle between $A_iq$ and $A_jq$ equals $t_j-t_i$ for $i\le j$. Otherwise replacing that segment by its shorter spherical distance would contradict the antipodal endpoint distance. In particular $\langle q,A_jq\rangle=\cos t_j$. For any $t_j\in(0,\pi)$, write
$A_jq=\cos t_j q+\sin t_j J_jq$.
The linear map $J_j$ takes each unit $q$ to a perpendicular unit vector. It is skew and orthogonal. The exact pairwise angle identities imply $\langle J_iq,J_jq\rangle=1$ for all unit $q$ and all interior indices, so these maps are a single $J$. The endpoint formulas extend to $t_j=0,\pi$. Thus $A_j^{-1}A_{j-1}=C_j^{-1}$ with $C_j=\cos\alpha_j I+\sin\alpha_j J$.

The $C_j$ are rational for rational repairs. Their traces force rational cosines. A nonzero entry of $K=\sin\alpha_*J$ gives rational ratios of the sines, since every $\sin\alpha_j J$ is rational. The skew matrix $K$ has first-row squared norm $\sin^2\alpha_*$. Its three off-diagonal entries give the necessary representation by three rational squares. Conversely choose a rational pure quaternion $a$ of that squared norm. Then $J=L_a/\sin\alpha_*$ makes every $C_j$ rational by the cosine and ratio conditions. The formula for $T_j$ gives the required rational repair, with no commutation premise on $J$.

The three-square condition is substantive. With two nonzero angles $\arccos(3/4)$ and $\pi-\arccos(3/4)$, the cosines and sine ratios pass, while the required $7/16$ is not a sum of three rational squares. Clearing denominators and descending past common powers of two would express a number congruent to seven modulo eight as three integer squares. With three angles $\pi/3$ and three zero angles, the squared sine $3/4$ is represented by the three coordinates $1/2$. This gives an attaining rational example whose sines are irrational. In the uniform optimal case the common angle is $\pi/6$, with irrational cosine. The real optimum is the rational infimum, attained only in the real relaxation of the uniform problem.

The repair bounds measure deviations in signed operator norm on $\mathbb R^4$. The rational repairs live in rational $\mathrm{SO}(4)$ and the native lifts are the specified elements of the original finite group. Each exponent counts applications. Converting the repair to an elapsed-time experiment requires a registered clock.

### Repair within the eight lifts

Fix the reference $X=[i,b]$ and constrain each corrected update to $T_j=[i,br_j]$ with $r_j\in Q_8$. The signed operator distance to $X$ is $|r_j-1|$, since left multiplication by $i$ and right multiplication by $\bar b$ are isometries. The costs for $r_j=1$, a pure signed axis, and $r_j=-1$ are respectively $0,\sqrt2,2$. Set $\varphi(r)=b^{-1}rb$. The right product of the six updates is $b^6\varphi^5(r_6)\cdots\varphi(r_2)r_1$. Thus the signed closure requires the twisted product to be $-1$, because $b^6=1$ and $i^6=-1$.

Allowing repetitions, closure is possible exactly when some $e_j\ge2$ or at least two $e_j\ge\sqrt2$. A single $-1$ suffices at cost two. For two pure corrections, choose their twisted values to be the same pure axis so that their product is $-1$. With neither resource the twisted product is either one or pure.

If all six lifts must be distinct, closure is possible exactly when at least five bounds reach $\sqrt2$. A smaller bound permits only $r=1$, so at most one can occur. Conjugation by $b^{-1}$ cycles the three unsigned axes. Choose a signed quaternion basis $I_1,I_2,I_3$ so that $\varphi$ cycles these actual units and $I_1I_2=I_3$. This is possible by starting with one signed axis and changing its sign if needed. The chronological corrections
$$
 (1,\ I_3,\ I_2,\ -I_1,\ -I_2,\ -I_3)
$$
give the twisted list $(1,I_1,I_1,-I_1,-I_3,-I_2)$. Its reversed product is $-1$. All six corrections are distinct, and none needs the cost two. Cyclic rotation of the six updates preserves identity closure and puts the cost-zero update at any designated site.

### Native execution and the observation quotient

Every lift $[i,b']$ in this fiber has a two-letter realization. Write $b'=c u$ with $c=b'u^{-1}\in uQ_8$. If $\Re c=1/2$, choose chronological left factors $(u,v)$ and right factors $(u,c)$. If $\Re c=-1/2$, choose left factors $(\bar v,\bar u)$ and right factors $(u,-c)$. Both constructions use the native real-part-$1/2$ alphabet and give the same signed lift. One native letter cannot realize the pure left factor $i$, so two letters per lift is minimal. In the six-update schedule all twelve letters and their twenty-four chiral halves can act on the common lattice $D_4=\{q\in\mathbb Z^4:\sum q_j\equiv0\pmod2\}$. Multiplication by a half-unit gives coordinate numerators of parity $\sum q_j$. Its integer outputs preserve the parity of squared norm, which equals the parity of the coordinate sum.

For projective Hopf observation along a coordinate axis $v$, read the line spanned by $qv\bar q$. Any two prefixes made of the same number of updates in this fiber have the same left factor and right factors differing by a right $Q_8$ factor. Conjugation by the right factors takes $v$ to the same signed axis up to a sign, so all such prefix lines agree. The zero-cost repetition ends at $-I$. The repaired word ends at $I$. A signed overlap with the nonzero initial payload distinguishes these endpoints, while the projective Hopf lines agree.

A common constant angular rate $\omega>0$ for sequential native halves gives a registered equal-time realization on each twelve-letter word. Each factor has positive real part $1/2$, so its short great-circle interpolation has angular length $\pi/3$. The same rate gives duration $8\pi/\omega$ in both words. The integer guards apply at the chiral boundaries and the interpolation is in the real sphere. The exact replay verifies the address factorizations, the common integer domain, and both budget criteria over all three-level budget patterns.

### A single payload resolves the projective quotient

On the full bilateral group $G$, equality of the projective single-axis Hopf readout for every input is precisely equality in $A_4\times C_3$. To see the reverse implication from a shared readout, put $v=b^{-1}ib$ and $w=(b')^{-1}ib'$. Equality for all unit $q$ gives
$R(qv\bar q)=\sigma qw\bar q$, where $R$ is conjugation by $(a')^{-1}a$. Continuity on the unit sphere makes the sign $\sigma$ constant. Varying $q$ among rotations about $v$ forces $w$ to be parallel to $v$. Varying over all $q$ then forces $R$ to be scalar on the imaginary space. Its positive determinant gives $R=I$, hence $a'=\pm a$. The projective stabilizer of the coordinate axis $i$ in the Hurwitz unit group is $Q_8$, so $b'Q_8=bQ_8$. The forward implication is the same computation used for the prefixes. This proves that the projective observation relation itself respects composition.

The payload $q=(0,1,1,4)\in D_4$ already separates all 36 quotient classes using a single projective Hopf axis. The three possible right-axis images before the left rotation have integer vectors $(-16,2,8)$, $(2,-16,8)$ and $(8,8,14)$. The left rotations act by the three cyclic coordinate permutations and the four even sign changes. Each vector has squared length $324$. The replay finds 36 distinct lines and largest absolute cross dot product 316. The least acute projective angle is therefore $\arccos(79/81)$, and nearest-line decoding succeeds for angular error strictly below $\arcsin(1/9)$. It also checks every nonzero $D_4$ payload of squared norm below 18. The maximum number of lines there is 15, so the chosen payload has the smallest possible squared norm for a single-axis quotient probe.

### A signed scalar resolves the remaining eight lifts

After the projective class is known, its eight normalized outputs on $q$ are the positive and negative vectors of an orthonormal basis. With the class representative $[a,b]$, the unnormalized basis is $a q r\bar b$ for $r=1,i,j,k$. Let $x_1\le x_2\le x_3\le x_4$ be the absolute coefficients of a registered unit analyzer in this basis. The minimum signed scalar gap $\delta$ is the minimum of $2x_1$ and the three successive differences. Hence $x_j\ge(j-\tfrac12)\delta$ and $1\ge21\delta^2$. Equality is attained by the analyzer with coefficients $(1,3,5,7)/\sqrt{84}$. The sharp deterministic error radius is strictly below $1/(2\sqrt{21})$. At equality two reading intervals meet at their midpoint.

For the integer probe $q=(0,1,1,4)$, the unnormalized analyzer is also a $D_4$ vector. It is the sum of its four unnormalized basis vectors with coefficients $1,3,5,7$, and its squared norm is $1512$. This construction uses an analyzer chosen by the decoded class. A single fixed analyzer $(7,1,0,0)\in D_4$ also works for all 36 classes once the projective class is decoded. The replay gives raw dot-product gap two in the worst class and rules out every fixed $D_4$ analyzer of squared norm below 50 for this payload. After normalizing both the analyzer and the payload, the fixed analyzer's worst scalar gap is $1/15$, giving error tolerance strictly below $1/30$. These bounds use separate registered projective and signed readings.

### The optimal fixed unit analyzer

For this same payload, the largest worst-class gap among all fixed unit analyzers is exactly $1/15$. All attaining directions are the normalized signed permutations of $(7,1,0,0)$ and $(4,4,3,3)$. Hence $1/30$ is the sharp deterministic scalar-error threshold for a fixed analyzer after the projective class is decoded.

Write $N$ for the unoriented raw differences of output vectors within any fiber, with signs included before taking differences. The exact quaternion replay gives 288 normals. They are all signed permutations, taken modulo overall sign, of $(4,4,2,0)$, $(5,3,1,1)$, $(6,4,4,2)$ and $(8,2,2,0)$. For an analyzer $w$, the unnormalized gap is $f(w)=\min_{n\in N}|n\cdot w|$. Divide by $\sqrt{18}$ to normalize the payload.

Signed coordinate permutations preserve $N$. The reflection with normal $(1,-1,-1,-1)$ also preserves $N$, as checked on the four signed-permutation sets. Sort coordinates into $a\ge b\ge c\ge d\ge0$. If $a<b+c+d$, this reflection raises the first coordinate to $(a+b+c+d)/2>a$. Sorting absolute coordinates again increases the largest coordinate. The group generated by these operations is finite because it permutes a finite spanning set of signed normals. Iteration therefore reaches $a\ge b+c+d$. By homogeneity we can use $w=(1,x,y,z)$ on $x\ge y\ge z\ge0$, $x+y+z\le1$.

On the region $2x\ge4y+4z$ and $1\ge5x+3y+z$, the four oriented normals
$$
 (0,2,4,4),\quad (0,2,-4,-4),\quad (1,-5,3,1),\quad (1,-5,-3,-1)
$$
all have nonnegative dot products with $w$. Their positive combination with weights $9/2,9/2,7/4,7/4$ is $v=(7/2,1/2,0,0)$, with total weight $25/2$. Thus $f(w)\le (v\cdot w)/(25/2)\le \sqrt{2/25}\,\|w\|$. Equality forces $w$ proportional to $v$.

The exact subdivision verifies a strict bound on the rest of the chamber. Starting from $[0,1]^3$, bisect all three coordinates of any unresolved box. Discard boxes outside the chamber and use the positive combination when the box lies in the displayed region. For every other terminal box the replay finds a normal whose maximum absolute dot product on the box is $H$, with $25H^2<2L$, where $L$ is the lower bound on $\|w\|^2$ from the lower box corner. Both comparisons are integer inequalities after clearing the dyadic denominator. The subdivision closes at depth seven with 1,555 terminal boxes, one using the positive combination. At $(7,1,0,0)$, the raw minimum dot product is two and the squared norm is 50. Thus $\sqrt{2/25}$ is attained, giving $1/15$ after payload normalization. Equality requires the orbit of that vector under the preserving operations. The reflection takes it to $(4,4,3,3)$ and preserves the union of the two signed-permutation sets, giving exactly 72 projective directions.

### Sharp spacing under a small angular change of the analyzer

Choose one nominal unit analyzer $w$ and allow a common actual unit direction at angle at most $\theta$ from it. At each actual direction use the scalar templates for that direction. The worst separation contributed by a raw difference vector of norm $L$ and nominal absolute projection $s$ is
$$
 F_L(s)=\max\{0,\ s\cos\theta-\sqrt{L^2-s^2}\sin\theta\}.
$$
This is the minimum absolute projection on the angular cap, attained by moving toward the vector's perpendicular hyperplane. The formula holds on $0\le\theta\le\pi/2$ and is increasing in $s$ wherever positive. A common rotation of the model and its cap preserves the same symmetry reduction as above.

For $0\le\theta\le10^{-4}$ radians, the global optimal worst gap is obtained from one equation. Let $x_\theta\in[1/7,5/32]$ be the unique solution
$$
 F_{\sqrt{72}}\!\left(\frac{2x_\theta}{\sqrt{1+x_\theta^2}}\right)
 =
 F_6\!\left(\frac{1-5x_\theta}{\sqrt{1+x_\theta^2}}\right).
$$
Their common value divided by $\sqrt{18}$ is the normalized gap. Normalize $(1,x_\theta,0,0)$ to obtain an attaining nominal analyzer. All optimizers are its images under the same signed permutations and reflection. For positive $\theta$ in this range, $x_\theta>1/7$.

The integer subdivision gives more than strict exclusion. Every chamber box outside the sole positive-combination box has nominal squared raw gap at most $18/227$ for a unit analyzer. The surviving box is $[1/8,5/32]\times[0,1/32]^2$. At the zero-angle optimizer the tilted raw gap is at least $\sqrt{2/25}\cos\theta-\sqrt{72}\sin\theta$, still greater than $\sqrt{18/227}$ throughout this range. An optimum therefore lies in the surviving box.

Within that box, use $(0,2,-4,-4)$ and $(1,-5,-3,-1)$ to bound the minimum among length-six normals at $w=(1,x,y,z)$ by $\min(2x,1-5x)/\|w\|$. Use the pair $(0,2,8,2),(0,2,-8,-2)$ for length $\sqrt{72}$. Since $8y+2z\le4x$, at least one absolute dot product is at most $2x$. The respective bounds are attained at $(1,x,0,0)$. This follows from the four normal shapes or by checking the linear forms at $1/8,1/7,5/32$ with their signs fixed. Off the axis the larger normalization denominator strictly lowers the spacing bound when the optimal gap is positive. Along the axis $F_{\sqrt{72}}(2x/\sqrt{1+x^2})$ increases and $F_6((1-5x)/\sqrt{1+x^2})$ decreases. Their order reverses between $1/7$ and $5/32$, so their unique crossing maximizes their minimum. The replay checks the chamber bound and the endpoint margins using rational inequalities.

### Sharp decoding when the actual analyzer direction is unobserved

If the actual direction is unobserved, assign each label its full set of possible scalar readings over the same angular cap. Competing labels may thus use different directions within the cap. For a nominal scalar $s$ with $|s|\le \cos\theta$, its attainable interval is
$$
 [s\cos\theta-\sqrt{1-s^2}\sin\theta,\ s\cos\theta+\sqrt{1-s^2}\sin\theta].
$$
In this model the optimal normalized spacing is the least interval separation, maximized over the nominal analyzer. Half of that spacing is the sharp strict scalar-error threshold.

For $0\le\theta\le10^{-4}$ the optimum stays in the same chamber box. The nominal optimizer guarantees at least $(1/15)\cos\theta-2\sin\theta$, above the normalized exclusion bound from the octree. In the surviving box all nominal scalars have absolute value below $0.99$. Indeed the raw signed output coordinate shapes are $(4,1,1,0)$ and $(3,2,2,1)$, up to signed permutation. This ensures the interval formula applies.

The chamber reduction must track the physical output pairs. Each generating reflection exchanges the actual pair set with its image under swapping the last two coordinates. This follows from the exact pair replay for the three adjacent swaps, the last coordinate sign change, and the half-root reflection. Thus an even reduction uses the original pair set and an odd reduction uses its reflected set. Their axial projections coincide because the swap fixes $(1,x,0,0)$. The off-axis estimates below apply to the reflected set after exchanging $y,z$.

For the nominal axis proportional to $(1,x,0,0)$, put
$$
 a(x)=\frac{x}{\sqrt{18}\sqrt{1+x^2}},\qquad
 b(x)=\frac{1-4x}{\sqrt{18}\sqrt{1+x^2}}.
$$
The exact optimum is the common value at the unique crossover on $[1/7,5/32]$ of
$$
 H(x)=2a(x)\cos\theta-2\sqrt{1-a(x)^2}\sin\theta,\qquad
 K(x)=(b(x)-a(x))\cos\theta-
       \bigl(\sqrt{1-a(x)^2}+\sqrt{1-b(x)^2}\bigr)\sin\theta.
$$

The antipodal pair of least projection gives $H$. It bounds every axis choice with $x<1/7$ strictly below the value at $1/7$. For $x\ge1/7$, the exact within-fiber pair list splits into pairs with raw projection difference at least $2x$ and pairs with difference $1-5x$. For the first set, concavity and evenness of $\sqrt{1-s^2}$ show that intervals with at least that gap are separated by at least $H$. For the second, the smallest absolute midpoint is attained by the projections $x$ and $1-4x$. The same concavity shows that this pair gives the smallest interval separation, namely $K$.

For an off-axis point $(1,x,y,z)$, the antipodal bound is no larger than $H(x)$ by the previous normal estimate. The raw pair $(0,1,4,1),(1,-4,1,0)$ belongs to one fiber and has a gap $1-5x-3y-z$. Its normalized gap is at least $(y+z)/5$ smaller than the axis pair's gap. Both projections are within $[-1/4,1/4]$. Their total displacement from the axis pair is at most $2(y+z)$, and $\sqrt{1-s^2}$ is 1-Lipschitz there. Thus this pair has a strictly smaller interval separation than $K(x)$ if $y+z>0$, since $\cos\theta/5>2\sin\theta$. The antipodal bound also strictly decreases off-axis at a positive optimum. On the axis $H$ strictly increases and $K$ strictly decreases. The derivative of $b-a$ is less than $-1$, while the sum of the absolute derivatives of $a,b$ is below two. At $1/7$, the antipodal pair is the limiting one, strictly for $\theta>0$ by concavity. At $5/32$, the smaller nominal gap of the second pair forces the reverse comparison. Thus the unique crossover solves the unobserved-direction problem. The optimizer set is again its signed-permutation and reflection orbit because the last-coordinate swap fixes the attaining axis.

### Maximum collision-free angle with the actual analyzer retained

For a unit analyzer $w$ the least angular distance to a scalar collision is $\arcsin(\min_{n\in N}|n\cdot w|/\|n\|)$. The collision set for a particular pair is the perpendicular great sphere of its difference normal. The maximum possible collision-free radius is
$$
 \arcsin\sqrt{\frac{10-7\sqrt2}{72}},
$$
about $0.0374$ radians. A normalized $(1,\sqrt2-1,0,0)$ attains this radius as a strict threshold. At equality the closed cap contains a collision. This concerns zero additive error and templates indexed by the actual analyzer direction.

Use the same symmetry chamber. A second exact subdivision, now using the unit-normal objective, leaves seven boxes in the region $3x-1\ge 5y+z$ and $2-4x\ge6y+4z$. In this region, the two pairs of oriented normals $(-1,3,\pm5,\pm1)$ and $(2,-4,\pm6,\pm4)$ with synchronized signs give the upper bound
$$
 \min\left(\frac{3x-1}{6\sqrt{1+x^2}},\frac{2-4x}{\sqrt{72}\sqrt{1+x^2}}\right).
$$
The region lies in $1/3\le x\le1/2$. The first term increases and the second decreases, with equality at $x=\sqrt2-1$. Both are positive at the crossing, so equality in the full box forces $y=z=0$. The replay checks every normal at this direction in $\mathbb Q(\sqrt2)$ and attains the displayed threshold.

For each remaining chamber box the replay finds a normal with squared length $S$ and upper absolute dot product $U$, and uses the lower squared norm $L$ of the analyzer from the box corner. It certifies $72U^2<SL(10-7\sqrt2)$ by checking $10SL-72U^2>0$ and squaring both positive sides. Including the boxes outside the chamber, the subdivision closes with 2,087 terminal boxes. This proves the global upper bound without extending the small-angle formula beyond its certified range.

### Full collision-free angle without an analyzer-direction reading

With zero additive error and no readback of the actual analyzer, the sharp cap radius is $\arcsin(a(x_*))$, approximately $0.03336$ radians. Here $x_*$ is the unique root in $(1/7,5/32)$ of
$$
 61x^3-9x^2+63x-9=0.
$$
The optimal nominal direction is proportional to $(1,x_*,0,0)$ up to the same symmetries. The cap must be strictly smaller than this radius.

For any pair of nominal scalar values $p,q$, the closed sets of attainable values first intersect at angle $|\arcsin p-\arcsin q|/2$. The intersection condition follows by measuring the angular distance from the analyzer to each signed output vector. Separate subdivisions for the two reflected pair sets exclude every box except $[1/8,5/32]\times[0,1/32]^2$ at the baseline $\theta_0=\arcsin(1/30)$. For a pair with raw gap bounded above by $U$, raw absolute projections bounded by $M$, and analyzer norm squared bounded below by $L$, the mean value bound on arcsine gives half-angle at most $U/(2\sqrt{18L-M^2})$. The replay finds a pair with $225U^2\le18L-M^2$ on each box being excluded. This bounds the radius there by $1/30<\theta_0$. Each subdivision uses 1,625 terminal boxes including boxes outside the chamber.

Inside the box the preceding two interval bounds $H(x),K(x)$ apply at the candidate radius as well. Its size is below $1/25$, so the projections are inside the domain of the interval formula, the derivative sign tests persist, and $\cos\theta/5>2\sin\theta$ still controls off-axis displacements. An axis with $x<1/7$ has radius at most $\theta_0$ by the antipodal bound. At the maximizing axis, the antipodal pair allows angle $\arcsin a(x)$ and the selected orthogonal pair allows $(\arcsin b(x)-\arcsin a(x))/2$. These meet when $\arcsin b(x)=3\arcsin a(x)$. The triple-angle identity gives the cubic above. Its derivative is strictly positive and the replay isolates the root between $0.142948$ and $0.142949$. At this root both limiting intervals touch at the threshold. For any smaller angle all within-fiber intervals are disjoint. The same monotonicity and strict off-axis comparison rule out a larger radius at another nominal direction.

### The full angular and scalar error frontier

For a retained actual direction, use a ratio $k\in[1,\sqrt2]$ and define
$$
 \begin{aligned}
 A(k)&=(1+5k/2)^2+(k/2)^2,& B(k)&=(2+3k/2)^2+(1+k/2)^2,\\
 p&=\min(A(k),B(k))^{-1/2},& q&=kp,\\
 u&=\sqrt{36-p^2},& v&=\sqrt{72-q^2}.
 \end{aligned}
$$
The full positive-spacing frontier, including its endpoints, is parameterized by
$$
 \theta(k)=\arctan\frac{q-p}{v-u},\qquad
 \Delta(k)=\frac{pv-qu}{\sqrt{18}\sqrt{(v-u)^2+(q-p)^2}} .
$$
For $\theta$ before collision, the signed scalar error must be strictly below $\Delta/2$. At $k=\sqrt2$, the gap is zero and the angular clearance is the threshold above. It stays zero for larger allowed angles.

The attaining axis is proportional to $(1,x_A,0,0)$ when $A(k)<B(k)$, with $x_A=k/(2+5k)$. It is proportional to $(1,x_B,0,0)$ when $B(k)<A(k)$, with $x_B=(2+k)/(4+3k)$. Both axes and their symmetry orbits attain the bound at the single switch $k=(1+\sqrt{17})/4$, at angle approximately $0.02658$. In the positive-spacing range all attaining directions are obtained this way.

Here $p,q$ are the minimum required nominal projections in the two raw norm groups $6,\sqrt{72}$. The tilted gaps at $p,q$ agree by the formula for $\theta(k)$. The functions $p(k)$ and $q(k)$ are strictly decreasing and strictly increasing respectively. This follows on each branch by differentiation of the positive quadratic denominators. Their maximum across the two branches preserves strict monotonicity. Hence $\theta(k)$ strictly increases. The gap is positive for $k<\sqrt2$ since $p^2v^2-q^2u^2=72p^2-36q^2$. The difference $B(k)-A(k)=4+2k-4k^2$ gives the unique switch. The two exact axis envelopes along the maximizing branches have low and high projections
$$
 \frac{(1-5x,\ 2x)}{\sqrt{1+x^2}}
 \quad\text{and}\quad
 \frac{(3x-1,\ 2-4x)}{\sqrt{1+x^2}},
$$
respectively. The replay verifies these from the four normal shapes using their signed linear forms.

For the upper bound on the chamber, the exact subdivision uses 2,297 terminal boxes. Let $U_6,U_{72}$ denote absolute projection upper bounds for the two norm groups, using the lower analyzer norm in a box. For each excluded chamber box either $U_6<p(23/16)$, $U_{72}<q(1)$, or there is a rational cut $k=j/16$ with both bounds strictly below $p(k),q(k)$. Monotonicity covers every $k$ on the two sides of that cut. Squaring makes the checks rational. Three surviving boxes lie in the first or second axis neighborhood. In the first neighborhood the paired signed normals bound the projections by $(1-5x,2x)/\|w\|$. In the second they bound them by $(3x-1,2-4x)/\|w\|$. These bounds use $\min(|a+s|,|a-s|)\le a$ for $a\ge0$ and $|s|\le2a$. Applying the appropriate quadratic in $(p,q)$ to either bounding pair gives $(1+x^2)/\|w\|^2\le1$. The candidate projections have both quadratics at least one. Strict increase in positive coordinates forces equality on the corresponding axis if the candidate gap is attained. This establishes global optimality.

For an unobserved actual direction the crossover of $H,K$ above gives the exact positive spacing for the entire interval $0\le\theta<\arcsin a(x_*)$. In the sole chamber box the same proof holds up to this collision angle, since it is below $1/25$ and the interval and off-axis derivative bounds hold throughout. To exclude all other boxes for the intermediate angles, strengthen the two pair subdivisions as follows. In each excluded chamber box choose one pair with nominal gap at most $d_0=133/2000$ and with nominal gap divided by the sum of the two interval penalties at most $1/30$. The second condition follows from $225U^2\le18L-M^2$, and the first follows by squaring the gap bound. The replay certifies both on the same box partition for each reflected pair set.

Divide the interval gap by $\cos\theta$ and set $t=\tan\theta$. An excluded box has gap at most $d_0(1-30t)$ for $t\le1/30$, and nonpositive gap for $t\ge1/30$. At the collision-optimal axis $(1,x_*,0,0)$ the nominal gap exceeds $d_0$, and the gap at $t=1/30$ is positive. The least interval gap divided by $\cos\theta$ is the minimum of affine functions of $t$, so concavity puts it strictly above the same line on $[0,1/30]$. This axis also gives positive separation up to the exact collision angle. The local $H,K$ proof therefore gives the global frontier. Its half-spacing is the sharp strict scalar-error threshold, with zero spacing at and after the collision angle.

### Joint errors in the projective and scalar readings

Fix the nominal analyzer $w=(7,1,0,0)/\sqrt{50}$. Allow projective line error $\eta$, angular analyzer error $\theta\in[0,\pi/2]$, and signed scalar error $\varepsilon$, with every combination in the product of the error sets allowed. For both retained and unobserved actual directions, the exact conditions for unique decoding of all 288 operators are
$$
 \eta<\arcsin(1/9),\qquad
 30\varepsilon<\cos\theta-\sqrt{899}\sin\theta.
$$

For an unobserved analyzer, associate to each candidate normalized output $p$ its line $L_p$ and its attainable scalar interval $I_p$ over the analyzer cap. Keep a candidate when its line is within $\eta$ of the report and the reported scalar is within $\varepsilon$ of $I_p$. Two candidates can share a report exactly when both $d(L_p,L_q)\le2\eta$ and the interval distance is at most $2\varepsilon$. A projective geodesic midpoint fits the two line bounds, and the scalar test is intersection of expanded intervals. If the direction is retained, use the two scalar values at the reported direction.

Below the line threshold only within-fiber pairs need to be separated. Their nominal scalar gap is at least $1/15$, and every output has nominal scalar magnitude at most $29/30$, by exact replay. For a retained direction, a difference of norm at most two and nominal absolute projection at least $1/15$ has cap-minimum projection at least $(\cos\theta-\sqrt{899}\sin\theta)/15$ while this expression is positive. This follows by resolving the difference parallel and perpendicular to $w$. For the unobserved direction in the same positive range, the interval for a template with nominal scalar $t$ has endpoints $t\cos\theta\pm\sqrt{1-t^2}\sin\theta$. At a nominal gap $d$, the concavity and evenness of $\sqrt{1-t^2}$ bound the sum of the transverse factors by $2\sqrt{1-d^2/4}$. The lower bound on interval separation is increasing in $d$, so the same bound applies. The signed outputs $q$ and $-q$ attain it at a common tilted direction. At and above $\arcsin(1/30)$ the cap contains a direction perpendicular to $q$, giving equal readings.

At the line threshold, use $x=(0,1,1,4)$ and $y=(0,1,-1,4)$. Their Hopf vectors are $(-16,2,8)$ and $(-16,-2,8)$. The line through $(-2,0,1)$ is an admissible report for both, with errors exactly $\arcsin(1/9)$. Both have signed scalar value $1/30$ at $w$. The chronological Ω-FRACTRAN words $(30030,1)$ and $(6,390)$ realize the two operators, with every intermediate boundary on $D_4$. They also have equal duration $4\pi/(3\omega)$ when the four sequential halves share a registered angular rate $\omega$, so this extra duration record leaves the pair ambiguous. The replay checks all 41,328 pairs and the two signed words. Redesigning the analyzer beyond the first cross-fiber boundary requires the full pairwise criterion above.

At this first boundary all 72 within-fiber maximizing axes lose positive scalar separation. The replay tests every signed permutation of $(7,1,0,0)$ and $(4,4,3,3)$ against the 288 unoriented cross-fiber differences at absolute Hopf dot product 316. Each direction has a zero projection. By compactness the optimized joint gap drops strictly below $1/15$ at the threshold.

### Global joint optimum at the first cross-fiber boundary

For exact analyzer direction and $\arcsin(1/9)\le\eta<\tfrac12\arccos(76/81)$, the optimal normalized signed scalar gap is $10/\sqrt{18\cdot7862}$, attained by the lattice vectors $(79,6,17,36)$ and $(79,6,36,-17)$ after normalization. The sharp scalar error radius is half this value.

The union of eligible within-fiber and cross-fiber unoriented raw differences contains 480 normals. The exact replay verifies that left Hurwitz unit multiplication and conjugation by $Q_8$ preserve this set. Choose a representative of an analyzer orbit with maximal first coordinate $a\ge0$. Because left multiplication by an appropriate half-unit has first coordinate $(a+|b|+|c|+|d|)/2$, maximality implies $a\ge |b|+|c|+|d|$. Conjugation by $Q_8$ changes two imaginary signs at once, so both chambers are covered by homogeneous vectors $(1,x,y,\pm z)$ with $x,y,z\ge0$, $x+y+z\le1$.

In the positive chamber choose $d_+=(79,6,17,36)$ and the oriented normals
$$
 (0,-4,2,0),\quad (0,8,2,-2),\quad
 (-1,-1,-5,5),\quad (2,-2,-8,0).
$$
In the negative chamber use $d_-=(79,6,36,-17)$ and normals $(0,-4,0,-2)$, $(0,8,-2,-2)$, $(-1,-1,5,5)$, $(2,-2,0,8)$. In each case $\|d_\pm\|^2=7862$ and each normal has dot product ten with the corresponding $d_\pm$. Their weighted sum with weights $(7558,4475,1934,1757)$ equals $20d_\pm$. Wherever the four projections are nonnegative, this gives a raw unit-gap bound $20\|d_\pm\|/15724=10/\sqrt{7862}$, with equality only along the displayed axis.

For the rest, bisect the three homogeneous coordinates into dyadic boxes. For lower corner $(i,j,k)/s$, $s=2^l$, discard boxes with $i+j+k>s$. Boxes where all four certificate normals have nonnegative projection are covered by their weighted sum. For another box, let $U$ be twice the scaled maximum absolute projection of a selected normal across that box and $L=s^2+i^2+j^2+k^2$. If $3931U^2<200L$, that box has raw unit gap strictly below $10/\sqrt{7862}$. All comparisons are integers. In each chamber the subdivision closes at depth nine, with 18,805 strictly excluded boxes, 18 weighted-sum boxes, and 1,184 boxes outside the simplex. The replay also verifies the minimum raw gap ten at the two candidate vectors. This proves the global optimum and confines every maximizing direction to the symmetry orbits of the two displayed directions.

At the second boundary, absolute Hopf dot product 304 adds 1,536 eligible pairs and 636 unoriented raw normals disjoint from the first set. Each of the two displayed optimal directions has minimum absolute projection one on the new normals. The reduced symmetry group preserves the Hopf eligibility relation itself. Left multiplication rotates every Hopf line by the same rotation, while conjugation by $Q_8$ also preserves the right-axis line. Thus every first-boundary optimizer loses its previous gap, and compactness gives a strict drop in the optimized gap at this second boundary.

### Small analyzer tilt after the first cross-fiber boundary {#native-fractran-first-joint-tilt}

Work with the same eligible pairs as on the first cross-fiber interval, $\arcsin(1/9)\le\eta<\tfrac12\arccos(76/81)$. Let $\theta$ be the allowed analyzer tilt and optimize the nominal unit direction. For all sufficiently small nonnegative $\theta$, the best normalized scalar gap lies on a single analytic branch up to the symmetries of the eligible pairs. At zero its value is $10/\sqrt{18\cdot7862}$. Its initial loss per radian is approximately $1.65451267$ if the actual direction is recorded and $1.92668394$ if it is unobserved.

Here are the equations for both branches. Use raw payload norms $\sqrt{18}$ until the final division. Put $d=(79,6,17,36)$, $w_0=d/\sqrt{7862}$, and $g=10/\sqrt{7862}$. The zero-tilt active normals, oriented so that each has dot product ten with $d$, are
$$
\begin{aligned}
n_0&=(-3,-3,5,5),&n_1&=(-2,4,0,4),&n_2&=(-1,-1,-5,5),\\
n_3&=(0,-4,2,0),&n_4&=(0,8,2,-2),&n_5&=(2,-2,-8,0).
\end{aligned}
$$
For a recorded direction, the local raw gap of normal $n_i$ is
$$
 f_i(w,\theta)=(n_i\cdot w)\cos\theta-P_i(w)\sin\theta,\qquad
 P_i(w)=\sqrt{\|n_i\|^2-(n_i\cdot w)^2}.
$$
For an unobserved actual direction take $P_i(w)=\sqrt{18-(x_i\cdot w)^2}+\sqrt{18-(y_i\cdot w)^2}$, where $y_i-x_i=n_i$. Choose the pairs, in the displayed normal order, by the following rows.
$$
\begin{array}{c|r|r|r}
i&x_i&y_i&(x_i\cdot d,y_i\cdot d)\\ \hline
0&(1,2,-3,-2)&(-2,-1,2,3)&(-32,-22)\\
1&(1,0,1,-4)&(-1,4,1,0)&(-48,-38)\\
2&(0,1,1,-4)&(-1,0,-4,1)&(-121,-111)\\
3&(-3,2,-1,2)&(-3,-2,1,2)&(-170,-160)\\
4&(0,-4,-1,1)&(0,4,1,-1)&(-5,5)\\
5&(-1,1,4,0)&(1,-1,-4,0)&(-5,5)
\end{array}
$$
At a fixed gap, the sum of the two square roots is strictly decreasing in the absolute midpoint by strict concavity and symmetry. Exact enumeration shows that each row and its simultaneous sign reversal with swapped order attain the smallest absolute midpoint at $w_0$. Those two pairs give the same penalty function throughout the neighborhood, and all other pairs with that normal have strict midpoint clearance. All square roots in these rows are positive. Nonactive normals remain separated by their strict zero-tilt gaps.

Set $J=(0,3,4,5)$ and $\lambda=(1934,5624,4475,3691)/15724$ in this order. The raw branch $(w(\theta),G(\theta))$ is the unique solution near $(w_0,g)$ of
$$
 \|w(\theta)\|^2=1,\qquad f_i(w(\theta),\theta)=G(\theta)\quad(i\in J).
$$
The four rows $n_i$, $i\in J$, form an invertible matrix. The exact identity $\sum_{i\in J}\lambda_i n_i=10d/7862=g w_0$ and $\sum_{i\in J}\lambda_i=1$ give an invertible derivative for this system. Indeed a kernel direction satisfies $w_0\cdot\delta w=0$ and $n_i\cdot\delta w=\delta G$ for all four rows. Taking the weighted sum gives $\delta G=0$ and then $\delta w=0$. The analytic implicit function theorem applies.

Write $p_i=P_i(w_0)$. Differentiation gives the normalized loss coefficient
$$
 -\frac{G'(0)}{\sqrt{18}}=\frac{1}{\sqrt{18}}\sum_{i\in J}\lambda_i p_i .
$$
For either penalty model the derivatives of the two remaining margins $f_1-G$ and $f_2-G$ are
$$
 p_0-p_3+(p_4+p_5)/2-p_1,\qquad p_0-p_3+p_5-p_2 .
$$
Both are strictly positive by rational square-root enclosures. Thus the branch attains the actual minimum gap in its neighborhood at small positive tilt.

For a global upper bound, the four selected gap gradients in a local tangent chart admit weights summing to one and having weighted gradient zero at the branch solution. The linear system for these weights is invertible at zero by the same derivative argument, so its solution stays positive. At each tilt, freeze these weights at the branch solution. At zero the weighted sum of the four gaps on the unit sphere is $g\,w_0\cdot w$. In the chart $w=w_0\sqrt{1-\|z\|^2}+z$, $z\perp w_0$, its Hessian at the origin is $-gI$. The weighted gap retains a negative definite Hessian in a fixed convex tangent ball for sufficiently small tilt. Its maximum therefore occurs at the branch solution, providing a local upper bound for the unweighted minimum. The eligible pair set is preserved by the left Hurwitz and $Q_8$ symmetries used above, and by $(a,b,c,e)\mapsto(a,b,e,-c)$. The latter symmetry, checked on all eligible pairs, interchanges the two displayed zero-tilt representatives. Moving an analyzer by at most $\theta$ changes a raw projection by at most $2\sqrt{18}\sin(\theta/2)$. Thus the finite cap-gap objective converges uniformly as $\theta\to0$, putting every global optimizer near the nominal maximizing orbits. The local bounds therefore give the global branch throughout some positive tilt interval. The interval endpoint is left implicit in this result.

### An explicit globally certified tilt interval

Both analytic branches above are globally optimal at least for $0\le\theta\le10^{-12}$ radians. The following bounds give an explicit common interval, with a conservative endpoint.

First reuse the exact nominal box certificate in the parent section. For each strictly excluded box, $3931U^2<200L$ and $L\le4\cdot512^2$, with $U,L$ integers. Its raw gap squared is at most $U^2/(4L)$. Hence the nominal raw gap is at least $1/(8\cdot3931\cdot4\cdot512^2)>3\cdot10^{-11}$ below $g$ there. The weighted-sum boxes instead give the bound $g\,w_0\cdot w$, after the appropriate symmetry. At tilt $\theta$, optimizing at least over the nominal maximizer gives raw gap at least $g-9\theta$: the change of two endpoint projections is at most $2\sqrt{18}\theta<9\theta$. The tilted gap cannot exceed the nominal gap at the same direction. Thus no maximizing direction lies in the strictly excluded boxes on the stated interval. In the weighted-sum boxes every maximizing direction obeys
$$
 \|w-w_0\|^2=2(1-w_0\cdot w)\le 18\theta/g .
$$
Here $1/10<g<1$, so all maximizing directions are within $10^{-4}$ of a nominal optimizing orbit.

For existence on this interval let $N$ be the matrix of the four selected rows, $R=N^{-1}$, and $B=(I-w_0w_0^\top)R$. Exact inversion gives $\|R\|_{\mathrm F}^2=1103/50<25$ and $R\mathbf 1=w_0/g$. Write $w(z)=w_0\sqrt{1-\|z\|^2}+z$ with $z\perp w_0$. The equal-gap equations are equivalent in this chart to
$$
 z=\tan\theta\,B(P_i(w(z)))_{i\in J}.
$$
Indeed the tangent projection removes the common unknown gap. On $\|z\|\le10^{-4}$ one has $\|w(z)-w_0\|\le2\|z\|$, and the map $w(z)$ is 2-Lipschitz. For the six selected or margin penalties, the square roots have positive arguments on the ambient ball $\|w-w_0\|\le1/100$. In the recorded case $\|n_i\|\le9$, $\|n_i\|>4$, and $|n_i\cdot w|<1$. In the unobserved case $|x_i\cdot w|,|y_i\cdot w|<3$ and $\|x_i\|=\|y_i\|=\sqrt{18}$. Differentiating $\sqrt{L^2-s^2}$ shows that each penalty and its first two ambient derivatives have norms at most $1000$ there. Each penalty is at most nine on the sphere. Thus the tangent map sends the closed $10^{-4}$ ball into the ball of radius $180\theta$, and has Lipschitz constant at most $40000\theta$: use $\|B\|<5$, four components, $\tan\theta\le2\theta$, and the 2-Lipschitz coordinate map. It is a strict contraction. Its solution satisfies $\|w_*-w_0\|\le360\theta$.

At this solution the four equal gaps are positive. Inactive normals had a nominal gap clearance of at least $1/\sqrt{7862}>1/100$, since their dot products with $d$ are integers. Moving both the nominal direction and cap by the stated bounds cannot consume that clearance. The strict midpoint ordering used for the unobserved penalties also persists, because distinct integer absolute midpoint sums at $d$ are separated by at least one, whereas comparing two such sums changes their difference by at most $4\sqrt{18}\,\|w_*-w_0\|$. Finally the two remaining active margins equal $\sin\theta$ times the same penalty combinations as in the derivative calculation above, now evaluated at $w_*$. Their values before multiplication by $\sin\theta$ at zero exceeded $0.8$ in both models. They change by at most $4\cdot1000\cdot360\theta$. Thus all six constraints have the required order throughout this interval.

For local optimality use the four ambient gradient rows of $f_i$ at $w_*$ in a matrix $A$. Then $\|A-N\|\le2010\theta$, by the derivative bounds and $1-\cos\theta\le\theta^2/2$. This yields $\|A^{-1}\|\le10$ by the inverse perturbation inequality. Put $q=A^{-\top}w_*$ and $q_0=N^{-\top}w_0=\lambda/g$. Since $\|q_0\|\le10$ and each component exceeds $0.1$,
$$
 \|q-q_0\|\le10(360\theta+2010\theta\cdot10)<3\cdot10^5\theta .
$$
The components stay positive, and their sum is less than twenty. Normalize them to weights $\alpha_i=q_i/\sum q_i$. The ambient gradient of the weighted gap $\sum\alpha_i f_i$ at the branch is $c w_*$ with $c=1/\sum q_i>1/20$. Its ambient Hessian norm throughout the $1/100$ ball is at most $1000\theta$. For any nearby unit $w$, the difference of the weighted gaps is therefore at most
$$
 (-c/2+500\theta)\|w-w_*\|^2,
$$
by Taylor's inequality and $w_*\cdot(w-w_*)=-\|w-w_*\|^2/2$. This is strictly negative away from the branch solution. The minimum of the four constraints is no greater than their weighted gap. The previously established localization covers every global maximizer, proving the explicit common interval.

### Enlarged certified interval and continued-branch events

A sharper integer box certificate proves the same global branches on $0\le\theta\le3/10000$ radians. Let $K=\{w:n_i\cdot w\ge0,\ i\in J\}$. Reduce the nominal direction to $(1,x,y,z)$ in the simplex by the eligible-pair symmetries, including the quarter turn between the two signed chambers. For a dyadic cube with lower corner $(i,j,k)/s$, retain it in $K$ if each selected projection is nonnegative on the whole cube. Exclude cubes outside the simplex and cubes where some unoriented normal has integer upper absolute projection $U$ in units $1/(2s)$ satisfying $10000U^2<484L$, $L=s^2+i^2+j^2+k^2$. The integer subdivision closes at $s\le2048$, with 1,184 outside cubes, 32 cone cubes and 24,993 excluded cubes. The largest excluded squared bound is $32/2645<121/10000$. Thus outside $K$ the nominal gap is below $11/100$. Since $g-9\theta>11/100$ on this interval, every global maximizer lies in a symmetry image of $K$.

Use the same tangent fixed point. On the radius-$1/1000$ tangent ball, its unscaled map $BP(w(z))$ is 40-Lipschitz and has norm at zero below one in both models. These bounds follow by differentiating the square-root penalties, using $\|R\|_{\rm F}<5$ and the selected endpoint projection bounds $(0.41,0.30)$, $(1.97,1.86)$, $(0.10,0.10)$, $(0.10,0.10)$ on the radius-$0.0101$ ambient ball. Since $\tan\theta<301/10^6$, contraction gives $\|w_*-w_0\|<1/3000$. All nonactive normals have nominal clearance at least $2/\sqrt{7862}$. Together with the exact margin combinations and midpoint clearances this proves feasibility throughout the enlarged interval.

The weighted-envelope proof now covers the whole cone intersected with the unit ball. With $A$ the selected ambient gradient matrix at $w_*$, the bounds give $\|A-N\|<7\theta$, $\|A^{-1}\|<6$, and $\|A^{-\top}w_*-\lambda/g\|<1/10$. The frozen positive weights obtained by normalizing $A^{-\top}w_*$ have weighted gradient $c w_*$ with $c>1/10$. On the cone-ball the retained selected projections are less than one, since $\lambda_i n_i\cdot w\le g w_0\cdot w$. The unobserved selected endpoint projections have magnitude below three: for every column $r_j$ of $R$ and every selected endpoint $x$, exact arithmetic gives $|x\cdot r_j|<3w_0\cdot r_j$ and $w_0\cdot r_j>0$. Write $w=Rs$ with $s\ge0$ and sum those inequalities. The weighted gap Hessian norm is consequently at most $24\theta$ on the cone-ball. Taylor's inequality bounds its difference from the attained gap by $(-c/2+12\theta)\|w-w_*\|^2$, strictly negative away from $w_*$. A nonpositive selected oriented gap already gives zero separation. This proves global optimality on the enlarged interval.

Further branch continuation is certified by interval inclusions for the tangent fixed point and its differentiated equations on 1,000 closed angle subintervals in each model. With the direction retained, the first new constraint on this branch is the normal $(3,-5,-5,-3)$ at an angle in $(0.00970104621,0.00970104623)$, with positive common gap. With direction unobserved the branch reaches zero in $(0.01379198146,0.01379198149)$ before another pair becomes active. The retained new constraint has derivative in $(-5,-4)$ with respect to $\tan\theta$ for the cosine-divided gap margin, and the corresponding unobserved branch gap derivative lies in $(-9,-8)$. The replay encloses all other margins above $1/50$ except the selected active margins and the retained new constraint. These are first events of the continued branches. Beyond the certified global interval, comparison against other orbits remains open.

### Global optimality through the first continued-branch events {#native-fractran-first-joint-tilt-global}

On the first joint projective plateau, both analytic branches are globally optimal up to their respective first events. For retained direction this is the first contact of $(3,-5,-5,-3)$ in $(0.00970104621,0.00970104623)$ radians. For unobserved direction the optimal gap vanishes in $(0.01379198146,0.01379198149)$ radians, and remains zero for larger allowed tilt by cap nesting.

Write $\tau=\tan\theta$, $h=G/\cos\theta$ for the selected branch. The contraction bounds give $\|w_*-w_0\|\le A\tau$ with $A=1.05$ for retained direction on $0\le\tau\le9702/10^6$, and $A=0.38$ for unobserved direction on $0\le\tau\le13793/10^6$. Multiplying the four equal-gap equations by $\lambda$ gives $h=g\sqrt{1-\|z\|^2}-\tau\lambda\cdot P(w_*)$. The nominal weighted penalties are below $7.02$ and $8.175$, respectively, and the selected penalty-vector derivative bounds are $0.61$ and $5$. Using $1-\sqrt{1-\|z\|^2}\le\|z\|^2$ gives branch lower lines $0.112780-7.1\tau$ and $0.112780-8.25\tau$ throughout the two stated intervals.

Reduce directions to the positive simplex as above. For each dyadic box outside the supporting cone $K$, obtain outward rational bounds $U$ on the absolute nominal normal projection and $L$ on the penalty from the projection bounds of that box. For the unobserved case the penalty lower bound is the sum of the two endpoint square-root lower bounds. The signed gap divided by $\cos\theta$ is at most $U-L\tau$ for that pair. This remains an upper bound before clamping when an actual endpoint saturates, since the formula-based intervals are contained in the true intervals.

Subtract the corresponding affine lower branch line from every such upper line. Exclude a box if one line is strictly negative over the whole interval, or two lines have strictly overlapping negative intervals covering it. Cross-multiplication of the rational crossing times verifies the latter condition. At scale $S=10^6$, the replay uses integer rounding of every projected absolute value upward and every square-root penalty downward. The retained subdivision has 4,463 outside-simplex boxes, 17 cone boxes, 36,562 excluded boxes and 5,863 subdivisions, including 171 two-line exclusions. The unobserved subdivision has 1,233 outside, 6 cone and 22,324 excluded boxes, with 3,366 subdivisions and 23 two-line exclusions. This excludes all other orbits through both event brackets.

For optimality on $K$, use the cosine-divided gaps $n_i\cdot w-\tau P_i(w)$ and put $q=(N-\tau DP)^{-\top}w_*$ at the branch. Interval inclusions on 200 subintervals of each event bracket verify positive components of $q$ bounded respectively by $(3/2,7/2,3,5/2)$. For retained direction their sum is below ten. The weighted gap with frozen weights $q$ has gradient $w_*$ at the branch. Each retained selected projection is below one on the cone-ball, so each penalty Hessian has norm below $9.2$. The total weighted Hessian norm, after multiplication by $\tau$, is less than $92(9702/10^6)<1$.

For unobserved direction the bounds for the four selected pairs' absolute endpoint projections on the cone-ball are $(.65,.39)$, $(2.21,1.90)$, $(.20,.20)$ and $(.25,.25)$. Verify these on each ray $R_j$ after dividing by $w_0\cdot R_j>0$. Their respective square-root Hessian coefficients are bounded above by $(1/4,1/4)$, $(2/5,7/20)$, $(1/4,1/4)$ and $(1/4,1/4)$. In positive-semidefinite order the unscaled weighted penalty Hessian is then bounded by
$$
 M=\begin{pmatrix}
107/4&-4/5&-71/10&-75/4\\
-4/5&301/8&11/4&-317/40\\
-71/10&11/4&29&53/20\\
-75/4&-317/40&53/20&135/8
\end{pmatrix}.
$$
The four leading principal minors of $50I-M$ are positive. Thus $\tau\|M\|<1$ on the unobserved bracket. In either model, Taylor's inequality on the convex cone-ball and the unit-sphere identity $w_*\cdot(w-w_*)=-\|w-w_*\|^2/2$ give a strict weighted upper bound away from $w_*$. Nonpositive oriented gaps already imply zero physical separation. Combine this with the exact box exclusion and the earlier branch feasibility certificates. In particular, at the unobserved branch zero every direction has zero minimum physical gap. This completes the first joint plateau's global collision threshold in the unobserved model.

### The exact global retained-direction collision radius

In the retained model a normal $n$ admits a collision when $\sin\theta\ge |n\cdot w|/\|n\|$. Thus the global collision angle is the arcsine of the largest over unit $w$ of the minimum of these normalized projections.

On the first joint plateau its exact value is
$$
 \theta_{\rm r}=\arcsin(1/\sqrt{M}),\qquad
 M=\frac{9896+194\sqrt{130}+2110\sqrt2+1068\sqrt{10}
                 +604\sqrt{65}+1524\sqrt{13}+3216\sqrt5}{9}.
$$
Interval replay gives $\theta_{\rm r}=0.0158065808079461365\ldots$ radians.

For the certificate take the four oriented normal rows
$$
 D=\begin{pmatrix}
 0&0&-6&2\\
 -1&3&1&-3\\
 -1&1&-5&5\\
 2&-4&4&0
 \end{pmatrix}.
$$
Let $\ell$ be their positive Euclidean lengths, $V=D^{-1}\ell$, and choose $w_{\rm r}=V/\sqrt M$ with $M=V\cdot V$. Exact radical arithmetic gives the displayed $M$, $D^{-\top}V>0$, and verifies strictly larger normalized projections for every nonactive normal at this direction.

In the cone $Dw\ge0$, put $\gamma=\min_i(D_iw/\ell_i)$ and $q=D^{-\top}V$. Then $\gamma M=\gamma q\cdot\ell\le q\cdot Dw=V\cdot w\le\sqrt M$. This bounds the minimum over all normals and attains equality at $w_{\rm r}$. For the complement use the same dyadic simplex method. A box is excluded if some normal gives the scaled integer upper projection $U$ and length lower bound $L$ satisfying $4003U^2<4L\|n\|^2$. Its squared normalized projection is then below $1/4003<1/M$. The subdivision terminates at scale 1024, with 6,187 outside-simplex boxes, 20 cone boxes and 53,686 excluded boxes after 8,556 subdivisions. This proves the global collision radius. Together with the earlier unobserved-direction result it determines both collision thresholds for the first joint plateau.


### Complete retained-direction positive-gap frontier

Let $A,E,D$ be the ordered matrices of normal rows
$$
 A=\begin{pmatrix}-3&-3&5&5\\3&-5&-5&-3\\0&8&2&-2\\2&-2&-8&0\end{pmatrix},
 \qquad
 E=\begin{pmatrix}0&0&-6&2\\-1&3&1&-3\\-1&1&3&3\\2&-4&4&0\end{pmatrix},
$$
with $D$ as above. For each such matrix $N$, define $s_i(G,\theta)=G\cos\theta+\sin\theta\sqrt{\|N_i\|^2-G^2}$, and let $G_N$ be the continued root of
$$
 \|N^{-1}s(G,\theta)\|^2=1,\qquad w_N=N^{-1}s(G_N,\theta).
$$
The positive retained frontier after the first contact $\theta_1$ is
$$
 G_{\rm ret}(\theta)=
 \begin{cases}
 G_A(\theta),&\theta_1\le\theta\le\theta_2,\\
 G_E(\theta),&\theta_2\le\theta\le\theta_3,\\
 G_D(\theta),&\theta_3\le\theta\le\theta_{\rm r}.
 \end{cases}
$$
Here $0.01352986291<\theta_2<0.01352986293$ is the unique equality $G_A=G_E$, and $0.01429200354<\theta_3<0.01429200357$ is the contact of the third row of $D$ with the $E$ branch. At $\theta_3$ the two optimizing directions coincide. Beyond $\theta_{\rm r}$ the physical minimum gap is zero.

For a positively oriented row $n$, positive retained gap at least $G$ requires $n\cdot w\ge s_i(G,\theta)$. This follows by monotonicity in $n\cdot w$ of the cosine-minus-sine formula on the positive projection interval. The same threshold gives an upper-bound test for any signed continued value $G_N$ in the small interval used here. On every certified branch $q=N^{-\top}w_N$ has positive components. Consequently, a unit $w$ in the selected cone with strictly larger gap than $G_N$ would satisfy
$$
 1=q\cdot s(G_N,\theta)<q\cdot Nw=w_N\cdot w\le1,
$$
a contradiction. Equality forces the same direction. This test applies even to an infeasible continued candidate, as an upper bound within its cone.

For each matrix the scalar root and its derivatives were enclosed by endpoint signs and interval Newton intersections in 500 equal slabs covering $[0.00970104621,0.01580658081]$. The initial floating root guess is checked by outward-rounded endpoint evaluations. The differentiated norm equation gives
$$
 G_N'=-\frac{q\cdot s_\theta}{q\cdot s_G},\qquad
 w_N'=N^{-1}(s_GG_N'+s_\theta).
$$
Throughout that interval the derivative ranges for $A,E,D$ respectively are $(-8.5,-8),(-5.6,-5.2),(-5.9,-5.5)$. All nonselected absolute-projection margins are strictly positive except the single changing row in each case. The omitted old row $(0,-4,2,0)$ on $A$ has signed margin derivative between $2$ and $5$. At the first contact the old branch satisfies all four $A$ equalities, and the positive dual identifies the continued root uniquely there. Hence $A$ is feasible until the crossover. On $E$ the third row of $D$ has signed margin derivative between $-3$ and $-1/2$, with the indicated sign change at $\theta_3$. On $D$ the third row of $E$ has derivative between $1/2$ and $4$. The positive dual gives equality of the $E,D$ solutions at contact, so $E$ is feasible before it and $D$ after it. The separated derivative intervals show that $G_A-G_E$ and $G_A-G_D$ decrease strictly. Interval endpoint signs isolate the crossover and contact in the displayed brackets. At the last angle $D^{-1}s(0,\theta_{\rm r})=V/\sqrt M$, identifying the zero.

For global exclusion use the two cones $Aw\ge0$ and $Dw\ge0,\ E_3\cdot w\ge0$. Within the latter all oriented rows of either $E$ or $D$ are available. For $\tau=\tan\theta$ the fixed unit directions proportional to $A^{-1}\ell_A$ and $D^{-1}\ell_D$ supply respective cosine-divided lower lines $0.123700-8.250000\tau$ on $[0.009701,0.013502]$ and $0.070680-4.472000\tau$ on $[0.013502,0.015809]$. Endpoint interval checks for every normal suffice because their fixed-direction cosine-divided gaps are affine in $\tau$. The exact integer dyadic exclusion described above covers the complement of the two cones on both intervals. The first subdivision has 5,949 outside-simplex boxes, 43 cone boxes, 55,658 excluded boxes and 8,807 subdivisions through scale 2048. The second has 6,574 outside-simplex boxes, 43 cone boxes, 58,197 excluded boxes and 9,259 subdivisions through scale 8192. Both use scale $10^6$ for rational projection and penalty bounds, with exact integer comparisons of overlapping exclusion intervals. Thus every optimum lies in one of these cones. The dual upper bounds there and the branch feasibility just proved give the displayed global frontier, including both transitions.
