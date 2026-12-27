# Native Midpoint and Cayley Route Calibration

## Midpoint inference without observer registration {#native-midpoint-frame-free}

**MODEL / ARGUED / CERT.** Fix the known signed endpoint operator $G_{a,b}$ and its ten two-letter realizations. Use the same external schedule for the direct gate and the two-letter route. At the intermediate time the direct route is idle and the two-letter route has executed its first gate. A separately reset pilot gives a reference at the start and a directed Hopf vector at the intermediate time. Both reports share an arbitrary unknown proper observer rotation. The pilot is an integer register payload up to an overall nonzero scale.

### The eight classes seen by the fixed Hopf axis

For a trigram $u$ let $A_u=\operatorname{Ad}_u$ on imaginary quaternions, and for a unit pilot $q$ put $Q=\operatorname{Ad}_q$. A first gate with factors $(a_1,b_1)$ gives the directed midpoint vector $A_{a_1}Q A_{b_1}^{-1}i$. The idle vector is $Qi$. For each of the two target factors, the four possible first-factor labels lie in the opposite trigram sign parity. Three give the positive product and one gives the negative product. The latter first factor is the target's conjugate, since $\bar u^2=-u$. The circular permutation of coordinate axes for these four labels is the same, while their diagonal signs run over the four determinant-one patterns. Therefore the right pullbacks of $i$ consist of both signs of one transverse axis, each occurring twice. In the three positive-product right factors the multiplicities are two and one.

For each of the three positive-product left first factors, two of the three right possibilities thus give the same full $i$-Hopf function of the pilot. This gives three doubletons and three singletons. The negative-product realization gives another singleton with a different left factor. Idle gives the eighth class. Distinct signatures $(A_{a_1},A_{b_1}^{-1}i)$ give distinct functions of $Q$. To see this, hold $Q A_{b_1}^{-1}i$ fixed and vary $Q$ by all rotations about the input axis. Equality forces the other input axis to be parallel to the first. The same sign then forces equality of the left rotations, while a reversed sign would force one proper rotation to equal the negative of the other. The same argument separates the idle signature. The three doubletons survive any number of resets and any measurements of the fixed-axis midpoint vectors.

### One invariant scalar resolves all eleven histories

For an analyzer axis $g$, let $x=Qg$ and $y=A_{a_1}Q A_{b_1}^{-1}g$ at the start and midpoint, with $y=x$ for idle. The scalar $x\cdot y$ uses the same unknown observer rotation on both vectors. One midpoint vector without a reference has a single orbit under that rotation and yields no separation. A start reference and a midpoint vector suffice, even for full history identification, with the oblique axis $g=(i+j)/\sqrt2$. Every exact level for the known final gate comes from the ten allowed first factors or idle.

With the fixed axis $i$ and integer pilot $(1,2,5,8)$, the minimum adjacent scalar gap among the eight classes is $44/2209$, uniformly over all 64 targets. Use the same pilot and add the analogous scalar for axis $j$. The eleven histories now have minimum separation $80/2209$ in either the Euclidean or maximum norm of the two scalars. A phase mate of an $i$-Hopf doubleton changes the midpoint spinor by right multiplication by $\pm i$, so its directed $j$-Hopf vector reverses. The exact gaps include the comparison with the start reference.

With the oblique axis, $(0,3,3,-2)$ gives scalar gap $1/121$ and has the smallest squared norm $22$ among integer pilots executable for all native gates with this analyzer and full separation. The pilot $(0,5,5,4)$ gives gap $35/1089$. This is maximal up through squared norm $66$ for the same analyzer. To verify the finite claims write $N=\|q\|^2$, $W=q(i+j)\bar q$ and $V=q[A_{b_1}^{-1}(i+j)]\bar q$, without normalizing the integer payload $q$. The score numerator is $W\cdot A_{a_1}V$ with denominator $2N^2$. Compare every pair of distinct histories within each of the 64 endpoint families. For the height cutoff enumerate all signed four-tuples with $N\le66$, retaining even $N$ for the common divisibility condition and one representative of $q,-q$. For the axial scores use denominator $N^2$.

If the minimum score gap is $\delta$, a scalar error strictly below $\delta/2$ suffices, and equality admits a common midpoint report. Unnormalized vector reports each accurate to $\eta$ change their scalar product by at most $2\eta+\eta^2$. This gives an explicit sufficient vector-error bound for either scalar design. The oblique axis is a specified analyzer setting. The axial alternative uses only native coordinate-axis measurements.

The terminal direction can also be the sole reference. With $q=(1,2,5,8)$ and $g=(i+j)/\sqrt 2$, the inner product of the terminal and midpoint directions has gap $8/2209$ across all eleven histories, conditional on the known terminal gate. Without either reference, arbitrary midpoint-only probes always identify at most the first right factor and idle. Indeed a common observer rotation absorbs any change of the left factor simultaneously for every pilot and axis, preserving all inner and oriented triple products. Two pilots $(1,2,5,8)$ and $(1,2,4,17)$ with axis $(i+2j+3k)/\sqrt{14}$ attain this bound. Their midpoint inner product has nine distinct values for the full list of eight right factors and idle, with gap $332/50995$. Each fixed-target family uses four of these factors and idle, hence has exactly five observable classes in this experiment.

### Optimal angle margin for deciding the number of gates

When the task is only to decide whether the route is idle at the midpoint or has traversed a first gate, choose the pilot according to the known endpoint. If the left and right target sign products are opposite use $q=1$, represented by the executable integer pilot $2$. If the two sign products agree use $q=(1+i)/\sqrt2$, represented by $(1,1,0,0)$. The idle direction is $i$ for both. The right pullbacks of $i$ for every allowed first gate are the two signs of the same transverse coordinate axis. When the target sign products are opposite the left circular permutation sends this axis to a coordinate other than $i$. When the target sign products agree the quarter turn about $i$ swaps the transverse axes before that same permutation. Thus in each design the start and midpoint vectors are orthogonal for all ten two-step histories and identical for idle.

For arbitrary unit pilots, the positive-product group contains an opposite pair of midpoint vectors for each fixed compatible positive left factor. At least one of the two makes an angle at most $\pi/2$ with the start. In the two-vector model with arbitrary common proper rotation, the minimum maximum-coordinate-vector distance between the idle orbit and the orbit at angle $\theta$ is $2\sin(\theta/4)$. The angular triangle inequality gives the lower bound, and placing the repeated idle direction at the geodesic midpoint of the alternative pair attains it. With independent Euclidean errors on the two reports, allowing reports off the unit sphere, the sharp common-report radius is half this distance. The chosen pilots therefore give the optimal radius $\sin(\pi/8)$ over all pilots with this fixed Hopf axis and these two reports. Decoding below the radius can use the angle between the two normalized reports, with threshold $\pi/4$.

### An isolated prime readout of the midpoint scalar

The midpoint and start directions can instead be compared by the local randomized native parity measurement in the [S-arc prime-window model](appendix-g-s-arc-junction-calibration.md#s-arc-dihedral-prime). For each pair let $s=x\cdot y$. The parity result that chooses window $1$ has probability $(3-s)/6$. With reference expectations $Y_0>Y_1$, the invariant scalar is exactly $s=3(2Y-Y_0-Y_1)/(Y_0-Y_1)$. Under the frozen RH input the same window expectations are computed from the paired critical-line ordinates via the explicit formula for the isolated prime $2$.

With deterministic absolute error at most $E$ in each of $Y,Y_0,Y_1$, the estimated scalar has error at most $12E/(\Delta-2E)$ for $\Delta=Y_0-Y_1>2E$. Indeed the three coefficients in the error numerator are $6,-3-s,-3+s$, whose absolute values sum to twelve. Consequently $(24+2\delta)E<\Delta\delta$ suffices for all histories to decode at score gap $\delta$. If the window labels themselves are retained in independent preparations, the probability gap is $\delta/6$. A nearest-level decoder has error at most $2\exp(-n\delta^2/72)$ after $n$ pairs by Hoeffding's inequality. The equal endpoint and the distinct midpoint responses are simultaneously realized in this model.

## Continuous Hopf paths with the same signed endpoint {#native-continuous-hopf}

**MODEL / ARGUED / CERT.** Use the same native one-letter gate and ten two-letter factorizations of its signed operator. For a unit pilot let $x,y,z$ be the initial, intermediate and final signed spinors of the two-letter route. A leg is the minor round geodesic on the signed unit quaternion sphere. The one-letter route runs the leg from $x$ to $z$. Both routes can fit the same elapsed time by changing speed. Use independent continuous strictly increasing clocks on the two routes and a single common proper observer frame. Remove zero-length legs when comparing the ordered paths.

### The exact equivalence under clock changes

For distinct nonantipodal endpoints $u,v$, a minor leg has the form $\exp(tn)u$ for $0\le t\le d(u,v)<\pi$, with $n=\Im(v\bar u)/|\Im(v\bar u)|$. Along the leg the fixed-axis Hopf vector $H_g(q)=qg\bar q$ rotates about $n$ through angle $2t$. It is constant exactly when the leg lies in a Hopf fiber for $g$. Otherwise its nonconstant trace determines a unique support plane with normal along $n$, and its forward direction determines the sign of $n$.

If the direct Hopf path is nonconstant and the two projected routes agree under increasing reparametrization, both nonzero legs must be nonconstant. They must have the same support plane and forward normal as the direct projection, and their rotation angles must add to its angle. The direct angular span is strictly below $2\pi$, so equality of the ordered circle paths fixes the total lifted angular progress. The two legs then follow the same signed great circle as the direct leg, with $y$ on the oriented minor arc. Conversely that condition gives the same signed path and all the same Hopf paths after a clock change. If the direct projection is constant, equality holds exactly when all three signed vertices lie in one fiber. Such an observation can erase reversals and additional travel within that fiber.

### Seed-dependent exact subdivisions

For the nine factorizations with positive one-sided products, apply a fixed bilateral isometry to the signed sphere. Independently on each side rotate the target trigram to $(1+i+j+k)/2$ and the first factor to $(1+i+j-k)/2$. This is possible because each of the three positive first factors differs from its target in one sign, giving the same angle between their imaginary axes on each side. The isometry sends the target and first gate to conjugations preserving the real coordinate. On the imaginary coordinates write the resulting actions as $Gv=(v_3,v_1,v_2)$ and $Uv=(v_2,-v_3,-v_1)$.

Three distinct signed vertices on one great circle must have zero common real coordinate in this form. With nonzero common real coordinate, their affine plane of constant real part would meet their two-dimensional linear span in an affine line, which meets the sphere in at most two points. For a unit pure imaginary start $v$, the condition for a nondegenerate subdivision of the direct minor arc is

$$
Uv=\lambda v+\mu Gv,\qquad \lambda,\mu>0.
$$

Cases where $v=Gv$ give no positive subdivision. For distinct endpoints the positive span describes the interior minor arc exactly. In this normal form $\det(U-\lambda I-\mu G)=1-\lambda^3-\mu^3+\lambda\mu$. The condition therefore has the following parameterization. Choose $s\in(1,2]$, take $\lambda,\mu$ to be the two roots with sum $s$ and product $(s^3-1)/(3s+1)$ in either order, and take a unit real kernel vector of $U-\lambda I-\mu G$. The positivity of the roots follows from the product and discriminant $(4+s^2-s^3)/(3s+1)$. Necessity of $s>1$ follows from the norm of a positive combination of distinct unit endpoints. A fixed point of $G$ cannot be one of these kernel vectors since $\|Uv\|=1$ and $s>1$. The target is never antipodal to its input, as a native gate acts as a rotation of $2\pi/3$ on one plane and fixes the complementary plane.

For example $v=(i-k)/\sqrt2$ has $Uv=v+Gv$. This is the midpoint of a direct $2\pi/3$ arc with two $\pi/3$ sublegs. For the negative-product factorization both gates are $G^{-1}$. The triple $(x,G^{-1}x,Gx)$ has equal pair distances. A nonzero such triple cannot give a subdivision, since subdivision requires one distance to equal the sum of the other two. A constant Hopf observation of the triple is still possible when the entire path lies in a fiber.

### One native pilot separates every alias at every fixed Hopf axis

Use the integer pilot $q=(0,1,1,4)$ of squared norm $18$, which is executable for every native address. Replay all 640 pairs of known endpoint and two-letter realization. In each case the normalized $3$ by $3$ Gram determinant of $x,y,z$ is positive, with minimum $2/243$. This rules out a shared signed great circle and hence a shared fixed-axis Hopf path under clock changes for every axis.

The test has a lower bound independent of the Hopf axis. Write $m=\Im(z\bar x)$, using equal-norm integer representatives of $x,y,z$. At the corner $y$ and at the two leg midpoints use the representatives $p=y,\ x+y,\ y+z$. Form the real matrix $M$ with rows

$$
\frac{\Im(\bar p m p)}{|p|^2}-\frac{\Im(\bar x m x)}{|x|^2}.
$$

For any unit $g$, the three signed distances to the support plane of the direct Hopf path are the components of $Mg/|m|$. The same plane still contains the direct observation if it is constant. Each $M$ is invertible. The squared minimum of $\|Mg\|_\infty/|m|$ over unit $g$ is

$$
\frac{1}{|m|^2\max_{\sigma\in\{-1,1\}^3}\|M^{-1}\sigma\|^2}.
$$

Indeed the largest Euclidean norm in the inverse image of the unit cube is attained at one of its vertices. Exact rational enumeration gives the minimum $4/258635$ across the 640 cases. Thus one of these three points is at Euclidean distance at least $2/\sqrt{258635}$ from every point of the direct Hopf trace, irrespective of clock or common frame.

### Finite readings when progress is unknown

Use the fixed axis $i$ and the integer pilot $(1,2,4,17)$ for an experiment that takes only the two endpoint vectors as frame references. For equal-norm unit spinors define $m_{uv}=\Im(v\bar u)$, with $|m_{uv}|\le1$. The plane score for a sample $W$ on the Hopf sphere is $m_{uv}\cdot(W-H_i(u))$. On the $(u,v)$ track it vanishes. The exact replay gives the following simultaneous bounds over all native endpoint families.

- The score magnitude of the two-letter corner in the direct plane is at least $2/775$.
- The score magnitude of the direct midpoint in **each** allowed two-letter leg plane is at least $4/2015$.
- The squared sine between the two common endpoint Hopf vectors is at least $1595529/23088025>1/16$.

The last bound permits common-frame reconstruction from the ordered endpoint pair. Normalize the noisy first vector to get the first basis vector, normalize the component of the noisy second vector perpendicular to it to get the second, and take their cross product. For per-vector Euclidean error at most $\eta$ and true endpoint sine $\sigma\ge1/4$, the basis errors are at most $2\eta$, $6\eta/\sigma$, and their sum. In this estimated frame rotate each known plane normal and retain its known scalar offset. Every measured plane score then has error at most $53\eta$. The uniform true witness margin is at least $\delta=1/600$.

Reject the direct route as soon as its plane score magnitude exceeds $\delta/2$. Reject the two-letter family if a reading has score magnitude above $\delta/2$ for all its leg planes. If $53\eta<\delta/4$, progressively finer dyadic time samples eventually reach a witness neighborhood by continuity, with no false rejection. This terminates for each individual continuous increasing clock. If the spinor speed is bounded by $V$, Hopf speed is at most $2V$. A uniform time mesh of spacing at most $\delta/(4V)$ then suffices by taking the nearest time to the witness. Arbitrarily flexible clocks give no uniform finite query budget at positive noise. Along the transcript where every queried interior time reports the start, both routes can stay within the noise tolerance until the last such time and then complete the remaining progress before the common terminal time.

Each plane score with a nonzero normal can also be implemented by comparing the observed vector to the normal direction through the prime-two window pair. The calibrated additive offset is the same plane constant used above. Under the frozen RH input the window values agree with the paired critical-line spectral readings. The score therefore transfers the continuous geometric witness to the isolated prime power through the same invariant comparison. [Prime-window calibration](appendix-g-s-arc-junction-calibration.md#s-arc-dihedral-prime)

## Native subdivisions in the induced arc-body metric {#native-induced-subdivision}

**MODEL / ARGUED / CERT.** Fix the signed axial normal coordinate to be the real quaternion coordinate. Set $a=1/\sqrt2$ and write the unit Gauss normal as $(\sin\lambda,\cos\lambda\,\omega)$ with $\omega\in S^2$ and $|\lambda|<\pi/4$. Twice the induced metric is $d\lambda^2+f(\lambda)^2d\Omega^2$, where $f=\cos\lambda-a$. In this section lengths and angular momenta use this rescaled metric unless stated otherwise. First ask which exact, positive-length round subdivisions keep their whole inverse-Gauss trace as an induced geodesic.

### Classification in the fixed body frame

The common-arc criterion leaves a waist great circle or a pure meridian. In fact, at round unit speed the angular momentum $h=\cos^2\lambda\,\dot\varphi$ is constant. For $c=\cos\lambda$, the squared Clairaut momentum computed on the inverse-Gauss trace is

$$
p^2(c)=\frac{h^2(c-a)^4}{c^4-h^2(2ac-a^2)} .
$$

For nonzero $h$ and varying $c$ this cannot be constant, by comparing the cubic coefficients after clearing the denominator. A great circle of constant latitude lies on the waist, and $h=0$ gives a meridian. [Common arcs in the induced metric](appendix-a-induced-geodesic-orthogonal-clocks.md#ou-induced-geodesic-short-leg-clock)

Use the positive-product round subdivision normal form from the native continuous comparison. Both factors of the target are sent to $g=(1+i+j+k)/2$ and both first factors to $u=(1+i+j-k)/2$. The canonical maps on the pure imaginary space are $Gv=(v_3,v_1,v_2)$ and $Uv=(v_2,-v_3,-v_1)$. An exact subdivision satisfies $Uv=\alpha v+\beta Gv$ with $\alpha,\beta>0$. For $s=\alpha+\beta\in(1,2]$ its endpoint dot product is

$$
v\cdot Gv=1-\frac{s^2-1}{2\alpha\beta}
         =\frac{1-2s-s^2}{2(s^2+s+1)}\in[-1/2,-1/3).
$$

Every such arc has length greater than $\pi/2$ in the round normal metric. A connected regular meridian segment has normal length less than $\pi/2$, so any common arc here must lie on the waist. The negative-product word is two copies of the inverse target and has no positive-length round subdivision. [Signed subdivision normal form](#native-continuous-hopf)

The conjugating rotations for each ordered target and first-factor pair are unique signed coordinate permutations of determinant one. The sign triples agree in two entries, so their sum and difference specify the two perpendicular lines, with their orientations and cross product fixing the rotation. There are 24 ordered pairs on each side and all 24 rotations occur. If the two canonicalizing spin lifts are $L,R$, the physical axial normal becomes $m=L\bar R$ in the canonical coordinates. The waist condition for the canonical plane $\operatorname{span}(v,Gv)$ is orthogonality to $\Im m$. If $m$ is real every subdivision plane satisfies it.

The nonzero imaginary axes of the possible $m$ range over thirteen unoriented lines. For a representative $d$, the waist condition puts $v$ in the joint kernel of the three rows $d^\mathsf T,d^\mathsf TG,d^\mathsf TU$. Up to an arbitrary scale the nonzero cases are as follows.

| Axis $d$ | Kernel vector $v$ | Relation for $Uv$ |
|---|---|---|
| $(0,1,-1)$ | $(1,1,1)$ | $Gv=v$ |
| $(1,0,1)$ | $(-1,-1,1)$ | $v$ |
| $(1,1,0)$ | $(-1,1,1)$ | $Gv$ |
| $(1,-1,1)$ | $(1,1,0)$ | $v-Gv$ |
| $(1,1,-1)$ | $(0,1,1)$ | $Gv-v$ |
| $(1,1,1)$ | $(-1,0,1)$ | $v+Gv$ |

The remaining seven axes have zero kernel. Only the axis of $g$ admits a positive subdivision. If the canonicalizing rotations agree, the two original target factors and the two first factors agree between left and right. If the relative rotation has axis $g$, it is one of the two nontrivial trigonally symmetric rotations about $g$, and the original target factors still agree with each other. Conversely, when the two target factors agree, the relative rotation fixes $g$. This gives exactly 72 of the 576 positive-product factorizations admitting a positive-length inverse-Gauss subdivision that is a physical geodesic. In 24, the first factors also agree and the whole round subdivision locus survives. In 48, the first factors differ and only the two antipodal midpoints in the canonical normal form survive.

These waist arcs are globally shortest. In the band $|\lambda|\le\pi f(0)/2$, convexity of $1-\cos$ gives $f(\lambda)\ge f(0)\cos(\lambda/f(0))$. The map to the round sphere of radius $f(0)$ preserving $\lambda$ as meridian distance and preserving $\omega$ decreases length. It bounds length from below by the usual short waist arc distance, attained by the waist arc. A path leaving the band and returning costs at least $\pi f(0)$ in latitude travel alone. The short waist arc is unique since the round comparison has a unique minimizing arc for angular distance below $\pi$. At literal addresses $30030$ and $462\to910$, the waist pilot $(i-k)/\sqrt2$ gives two sublegs each of original metric length $\pi(1/\sqrt2-1/2)/3$. At the same speed they and the single leg have the same elapsed and proper times in the static product model.

### An oblique induced geodesic can still contain the native intermediate vertex

For the literal target $6006$ and the word $154\to2730$, take the equal-norm integer representatives

$$
x=(1,1,-1,-1),\quad y=(0,0,0,-2),\quad z=(-1,-1,1,-1).
$$

Their normalized normals satisfy $y=x+z$ after the common normalization. Multiplication on the left by $(1+i)/\sqrt2$ gives the canonical midpoint example. The original endpoints have latitudes $\pm b$, with $b=\pi/6$, and their angular directions have separation $\varphi=\arccos(-1/3)$. The intermediate angular direction bisects their unique short angular arc at latitude zero. The direct normal great circle is tilted and remains inside the belt, since the maximum absolute axial coordinate on its circle is $1/\sqrt3$. Its inverse-Gauss image has nonconstant physical Clairaut momentum.

The actual minimizing geodesic between these endpoints is unique and still passes through the indicated intermediate vertex. A competitor interpolating latitude and azimuth linearly has length at most $\sqrt{(\pi/3)^2+(f(0)\varphi)^2}<\pi\sqrt{13}/9<\pi/2$. Touching either tip requires at least $\pi/2$ of latitude travel. A shortest path exists in the compact completed length space and therefore stays in the regular belt in this case. Its angular variation equals $\varphi$, since any longer angular track can be replaced by the unique shorter great-circle angular track at the same fractional progress, shortening the full path.

If the minimizer turns in latitude, write its conserved momentum as $p=f(\lambda_*)\le f(b)$ at the turning point. The angular advance includes twice the integral from $0$ to $|\lambda_*|$ of $p/[f\sqrt{f^2-p^2}]$. Using $|f'|\le1/\sqrt2$ gives the lower bound $2\sqrt2\arccos(p/f(0))$. Since $f(b)/f(0)<1/\sqrt2$, this is greater than $\pi/\sqrt2>2\pi/3>\varphi$. Hence the minimizing latitude is monotone. For the monotone solution the angular advance $2\int_0^b p/[f\sqrt{f^2-p^2}]\,d\lambda$ is strictly increasing in $p$. This proves uniqueness. Its even integrand makes the waist crossing exactly the angular midpoint. The two native sublegs can therefore use the corresponding portions of this unique actual geodesic, with equal lengths and the same signed geometric path as their direct actual geodesic. This result concerns the native vertices and the induced geodesic chosen between them. The inverse-Gauss image of the round trace is a different curve.

### A prime-window test of the oblique correction

The rescaled Clairaut momentum at a point is $f(\lambda)$ times the signed dot of the physical unit tangent with the local angular unit tangent. Both tangents can be expressed in their common three-dimensional orthonormal frame. The local parity construction reads that dot through the two windows isolating prime $2$. Measure at the first endpoint and the waist. On the actual geodesic the two reconstructed momenta coincide. On the inverse-Gauss normal arc $h^2=2/3$, and the squared momenta are

$$
p_{\rm waist}^2=(2-\sqrt2)^3/16,\qquad
p_{\rm end}^2=(374-152\sqrt6)/313.
$$

In the forward angular convention $p_{\rm waist}-p_{\rm end}>19/500$. Thus an absolute error below $19/1000$ in the difference resolves the two path prescriptions, even if they are assigned the same total elapsed time. With a uniform error bound $\epsilon$ on each decoded tangent dot, the error in that difference is at most $(f(0)+f(b))\epsilon$. RH supplies the critical-line zero representation of the window expectations. The geometric contrast is between the induced minimum and the inverse-Gauss continuation. Both gate counts still share the same minimum in this example. [Prime-two dot-product calibration](appendix-g-s-arc-junction-calibration.md#s-arc-dihedral-prime)

## An asymmetric native obstruction to physical subdivision {#native-asymmetric-clairaut}

**MODEL / ARGUED / CERT.** Use the fixed body frame, twice the induced metric, and the literal address pair $6006$ and $154\to2730$ from the [symmetric example](#native-induced-subdivision). Write $f(\lambda)=\cos\lambda-1/\sqrt2$ and $F=f(0)$. Keep the same operators and change the seed. In the canonical pure imaginary coordinates take $v=(1,t,r)$, where $r=-93/100$ and $t$ is the unique root of $1-rt-t^3+r^3=0$ in the rational interval $(-0.222158620569092,-0.222158620569091)$. The physical unit seed is the normalized $v$ left multiplied by $(1-i)/\sqrt2$. This is an algebraic seed for the geometric action of the literal operators.

The polynomial is the determinant of the three columns $v,Uv,Gv$ for the canonical first and target gates. The exact root condition gives coplanarity. The two coefficients of $Uv$ in the basis $v,Gv$ are positive, as checked by their Gram formulas. Hence the three signed normals define an exact round subdivision. Their full great circle lies strictly inside the regular belt. The two latitude steps are strictly decreasing with the first crossing the waist, and the angular projections of the three vertices lie on the same ordered short arc.

### A criterion from the intrinsic geodesics

For a monotone latitude leg with interval $I$ and total angular advance $\Phi$, the Clairaut momentum $p>0$ must satisfy

$$
\Phi=A_I(p)=\int_I\frac{p}{f(\lambda)\sqrt{f(\lambda)^2-p^2}}\,d\lambda .
$$

The function $A_I$ is strictly increasing in $p$ below the smallest radius of the leg. Suppose the three endpoint pairs admit unique minimizing legs with monotone latitude, the two latitude intervals concatenate, and the ordered angular spans add. The middle point lies on the direct physical minimum exactly when the two separate momentum roots coincide. A shared root gives the direct angle by additivity of the integral. Conversely restriction of the direct minimum preserves its Clairaut momentum. This criterion also gives a signed tangent witness at the join whenever those roots differ.

For the stated seed, the three angular spans lie respectively in $(1.186,1.188)$, $(0.722,0.723)$, and $(1.909,1.910)$. The linear latitude-and-angle competitors have lengths at most $\sqrt{(\lambda_i-\lambda_j)^2+(F\Phi)^2}$. Each bound is strictly below $\pi/2-|\lambda_i+\lambda_j|$, the lower bound on length through a tip. Thus the global minima stay in the smooth belt. Their angular variation must equal the short angular distance, since replacing a longer angular track at the same fractional progress shortens the actual curve.

To rule out a latitude turn for endpoints across the waist, let $R\le Q$ be their endpoint radii and let $p\le R$ be the momentum at the turning point. Along either half of the belt, $|f'|\le1/\sqrt2$. Integrating the mandatory legs to and from the turning point gives a lower bound

$$
\sqrt2\,[2\arccos(p/F)+\arccos(p/R)-\arccos(p/Q)]
\ \ge\ \sqrt2\,[2\arccos(R/F)-\arccos(R/Q)].
$$

The smaller lower bound uses a turn on the side of radius $R$. The inequality follows by differentiation in $p$. For the same-side pair an outward turn gives a lower bound $\sqrt2\arccos(R/Q)$ and an opposite-side turn gives $2\sqrt2\arccos(R/F)$. The replay checks that each relevant bound exceeds the required angular span. Each minimum is therefore latitude-monotone and unique by the momentum equation.

### Certified failure at the middle vertex

For the first leg $A_I(947/10000)<\Phi$ and for the second leg $A_I(937/10000)>\Phi$. To check the signs use $w=\sin|\lambda|$, put $c=\sqrt{1-w^2}$, and bound the integral with upper and lower Darboux sums on 1024 equal panels on each hemisphere interval. The integrand $p/[c(c-a)\sqrt{(c-a)^2-p^2}]$ with $a=1/\sqrt2$ is increasing in $w$. Arb enclosures in the replay include the algebraic seed, angular spans, and all endpoint rounding. The resulting momenta satisfy $p_{01}-p_{12}>1/1000$. The physical broken route has a signed tangent discontinuity at the exact round subdivision point.

Let $p_{02}$ be the direct momentum. The additivity and strict increase of $A_I$ put it between $p_{12}$ and $p_{01}$. At the native intermediate latitude the direct line falls short in azimuth by a positive $\delta$ equal to both $\Phi_{01}-A_{I_{01}}(p_{02})$ and $A_{I_{12}}(p_{02})-\Phi_{12}$. Since $A_I'(p)\ge |I|/F^2$, the momentum gap is bounded above by $F^2(1/|I_{01}|+1/|I_{12}|)\delta<\delta/2$. In particular the direct line falls short by more than $1/500$ radians.

The rescaled length excess of the broken route over the direct minimum is greater than $10^{-6}$. For an angular change of a monotone leg with fixed latitude endpoints, the derivative of length with respect to the angle is $p$. Differentiate the length integral $\int_I f/\sqrt{f^2-p^2}$ and divide by $A_I'(p)$. Move the intermediate point backward along its latitude by angular distance $1/500$, retaining the endpoint azimuths. The first angular span decreases by that amount and the second increases by it. The same monotone solution branches cover this range, as checked for the second leg at $p=1/10$. Their summed length as a function of the intermediate azimuth has second derivative at most $F^2(1/|I_{01}|+1/|I_{12}|)<1/2$. The decrease in summed length exceeds $(1/500)(1/1000)-(1/4)(1/500)^2=10^{-6}$. In the original induced metric the bound is divided by $\sqrt2$. At equal elapsed time $T$ and constant speeds with light speed one, the proper times are $\sqrt{T^2-L^2}$ for the respective original-metric lengths $L$, so the shorter direct route records larger proper time for $T$ above both lengths.

### Signed prime-window readout at the join

In the local angular frame the incoming and outgoing forward tangent dots with the angular unit vector differ by $(p_{01}-p_{12})/f(\lambda_1)>3/1000$. The direct geodesic has equal one-sided dots at the same latitude. The [prime-two parity calibration](appendix-g-s-arc-junction-calibration.md#s-arc-dihedral-prime) reads those dots through a common pair of isolated prime windows. The incoming expectation exceeds the outgoing expectation by more than $\Delta/2000$ for $\Delta=Y_0-Y_1>0$, so absolute raw expectation errors below $\Delta/4000$ preserve the strict sign. RH gives the paired critical-line spectral representation of these same window expectations.

## The signed first variation at the symmetric native seed {#native-seam-first-variation}

**MODEL / ARGUED / CERT.** Use the exact round subdivision family for $6006$ and $154\to2730$ in the fixed arc-body frame. Write the canonical seed as $v=(1,t(s),r(s))$, with $r(s)=-e^{-s}$. The analytic solution $t(0)=0$ of $1-rt-t^3+r^3=0$ exists since the partial derivative in $t$ at the symmetric seed is one. Use the unit normalization and the same physical frame as in the [asymmetric Clairaut test](#native-asymmetric-clairaut). The strict regular-belt, tip-exclusion and turn-exclusion bounds at the symmetric seed persist for sufficiently small $|s|$. In particular the two single-leg turn bounds at $s=0$ are at least $\sqrt2\arccos(f(b)/f(0))>\pi/(2\sqrt2)$ for $b=\pi/6$. This exceeds their angular distance $\arccos(-1/3)/2<\pi/3$. The full arc has the strict turn bound from the symmetric case. Each minimum thus stays latitude-monotone and has an analytic momentum root, since the derivative of its angular advance with respect to momentum is positive and the root at zero stays strictly below the endpoint radii.

### Reflection and the first variation

Reciprocity $r(-s)=1/r(s)$ interchanges the first and third canonical coordinates, followed by a change of sign in the unit representative. Indeed $t(-s)=t(s)/r(s)$ by uniqueness, and the unit representative transforms by $(x,y,z)\mapsto(-z,-y,-x)$. With $v,Uv,Gv$ the three canonical vertices, the transformation reverses their order in the latitude and angular-distance data and negates the latitudes. This follows by multiplying the matrices of $U,G$ in the canonical basis and comparing the three pairwise dots and the axial components. Thus the two small-leg momenta interchange, the direct momentum is even, the signed momentum jump is odd, and the length excess is even.

Write $K(\lambda,p)=p/[f(\lambda)\sqrt{f(\lambda)^2-p^2}]$ in twice the induced metric, with $f(\lambda)=\cos\lambda-1/\sqrt2$ and $F=f(0)$. Let $p_*$ be the common momentum at the symmetric seed. Define

$$
\int_0^b K(\lambda,p_*)\,d\lambda=\frac{\arccos(-1/3)}2,\qquad
M=\int_0^b \frac{f(\lambda)}{(f(\lambda)^2-p_*^2)^{3/2}}\,d\lambda ,
$$

$$
D=\frac{13}{3\sqrt2}-\frac{K(b,p_*)}{2\sqrt3}-\frac32K(0,p_*).
$$

The derivative of the pure imaginary seed before normalization is $(0,-3,1)$. In the physical mounting the latitude derivatives at the three vertices are $1/(2\sqrt3),-3/2,1/(2\sqrt3)$. For each angular distance first subtract the product of the axial normal components from the signed spinor dot, then divide by the product of the two latitude cosines. Differentiation gives angular derivatives $13/(3\sqrt2),-13/(3\sqrt2),0$ for the first, second and direct arms. On the first leg, differentiation of the two moving integration limits at fixed momentum contributes $K(b,p_*)/(2\sqrt3)+(3/2)K(0,p_*)$. Thus the first momentum has derivative $D/M$, the second has derivative $-D/M$, and the direct momentum has derivative zero.

Let $\delta(s)$ be the native intermediate azimuth minus the azimuth of the direct minimum at that latitude. Since the direct momentum has zero first derivative, differentiating this difference gives $\delta'(0)=D$. Reflection makes both $\delta(s)$ and the momentum jump odd. It follows that

$$
\delta(s)=D s+O(s^3),\qquad p_{01}(s)-p_{12}(s)=\frac{2D}{M}s+O(s^3).
$$

The signed gap opens on every sufficiently small nonzero perturbation. The direct route keeps the same terminal native operator throughout the family.

### Quadratic length loss and prime-window response

At a given intermediate latitude, regard the summed lengths of the two unique monotone geodesics as a function of the intermediate azimuth. Its minimum occurs at the direct crossing. The first derivative is the difference of the two momenta. At the symmetric seed the second derivative is $2/M$, since each angular derivative of momentum is $1/M$. Taylor expansion at the minimizing azimuth with displacement $\delta(s)$ gives the coefficient $D^2/M$. Reflection eliminates the cubic term. For the lengths in twice the induced metric this gives

$$
L_{01}+L_{12}-L_{02}=\frac{D^2}{M}s^2+O(s^4).
$$

The replay brackets $p_*$ between $0.092240$ and $0.092243$ by monotone Darboux sums with Arb outward interval arithmetic. It gives $0.0699<D<0.0701$, $12.72<M<12.73$, $0.0109<2D/M<0.0111$ and $0.00038<D^2/M<0.00039$ in this normalization. The symbolic check verifies the latitude and angular derivatives and the exact reflection identities.

The signed difference between the incoming and outgoing tangent dots with the angular unit vector is $(p_{01}-p_{12})/f(\lambda_1)$. The join radius is even under reflection. For the two isolated prime-two windows with contrast $\Delta=Y_0-Y_1>0$, the outgoing expectation minus the incoming one therefore equals

$$
-\frac{\Delta D}{3MF}s+O(s^3).
$$

Use the unit-circle Cayley calibration supplied by the frozen RH theorem. One choice of preparation at nonzero signed zero ordinate $\gamma$ is $s=2\arctan(1/(2\gamma))$. Then the signed window response is $-\Delta D/(3MF\gamma)+O(|\gamma|^{-3})$, while the rescaled length loss is $D^2/(M\gamma^2)+O(|\gamma|^{-4})$. The sign of the spectral calibration reverses the tangent witness and leaves the length loss even. For the original metric divide the length coefficient by $\sqrt2$. If both routes move at constant speed over a common elapsed time $T>L_0$, where $L_0$ is their common original-metric length at zero, the direct route has proper-time advantage $L_0D^2/(\sqrt2 M\sqrt{T^2-L_0^2}\,\gamma^2)+O(|\gamma|^{-4})$. RH supplies the critical-line Cayley input and the explicit-formula representation of the fixed prime windows. [Prime-two tangent readout](appendix-g-s-arc-junction-calibration.md#s-arc-dihedral-prime)

## A certified height range and sample counts under hidden sign {#native-seam-finite-window}

**MODEL / ARGUED / CERT.** Continue the exact round subdivision family for $6006$ and $154\to2730$. For the positive branch put $\xi=1-e^{-s}$ and use $0\le\xi\le3/40$. The other branch is obtained by the reflection that exchanges the legs. Write $\delta$ for the native intermediate azimuth minus that of the direct physical minimum at the intermediate latitude. In twice the induced metric the following inequalities hold at every $\xi>0$ in the interval:

$$
\frac{\xi}{50}<\delta<\frac{13\xi}{50},\qquad
\frac{\delta}{45}<p_{01}-p_{12}<\frac{\delta}{2},\qquad
\frac{\delta^2}{90}<L_{01}+L_{12}-L_{02}<\frac{\delta^2}{4}.
$$

On the reflected branch the azimuth and momentum differences change sign. The length bounds use $|\delta|$ and hold on both branches.

### Uniform verification of the geometric inequalities

Write the canonical seed as $(1,t,r)$ with $r=-1+\xi$ and $1-rt-t^3+r^3=0$. For the stated range there is a unique solution in $[-26/100,0]$ and it decreases with $r$. The polynomial has opposite signs at these two ends, including equality at zero for $r=-1$. Its $t$ derivative $-r-3t^2$ is positive throughout this box. Divide the $\xi$ interval into 512 equal rational cells. Bracket $t$ at each pair of endpoints by rational bisection and use its monotonicity to enclose the entire cell. With the exact determinant zero, interval Gram tests verify the positive coefficients of the middle vertex and strict inclusion of the full normal great circle in the regular belt. The angle and latitude inequalities from the [asymmetric test](#native-asymmetric-clairaut) exclude all tip passages and latitude turns for each of the three pairs. The minimizing geodesics are therefore unique and monotone in latitude.

At fixed momentum let $B_{ij}=\partial_\xi(\Phi_{ij}-A_{I_{ij}})$, evaluated at the direct momentum $p_{02}$, and $M_{ij}=\partial_p A_{I_{ij}}$. Differentiating the shooting equation gives

$$
\delta'(\xi)=B_{01}-\frac{M_{01}}{M_{02}}B_{02}.
$$

In each cell the replay encloses $p_{02}$ and the two integrals for $M_{ij}$ by monotone Darboux sums with 384 panels per hemisphere interval. A floating-point approximation selects the rational test momenta only. Enclosed advance values prove the bracket independently. The enclosures verify $0.091<p_{02}<0.096$ and $1/50<\delta'<13/50$ throughout. Integrate from $\delta(0)=0$ to obtain the first inequality.

For either subinterval and for $0.085\le p\le0.105$ the bounds on its latitude span and radius give $4<\partial_p A_I<90$. Indeed each span is between $0.36$ and $0.7$, $f\ge0.15$, and $f\le F$. The lower derivative is at least $|I|/F^2$. The upper bound follows from the maximum of $f/(f^2-p^2)^{3/2}$ at the smallest radius and largest momentum. From the certified direct bracket, changes in the angular advance at the corridor ends exceed the largest allowed $|\delta|$. This puts each subleg momentum throughout the azimuth interpolation in the same corridor. Giving angle $\delta$ extra to the first leg and taking it from the second makes the momentum difference lie between $2\delta/90$ and $2\delta/4$. Integrating that difference in the intermediate azimuth gives the length bounds.

### Which records resolve a hidden Cayley sign

For the RH-calibrated choice $|s|=2\arctan(1/(2|\gamma|))$, every $|\gamma|\ge14$ lies in the verified interval and $\xi\asymp|\gamma|^{-1}$. The [prime-two tangent bit](#native-seam-first-variation) has probabilities $q+Sa$ and $q-Sa$ at the two sides, where $q$ is their mean, $S$ is the sign and $a=|p_{01}-p_{12}|/(12f(\lambda_1))$. The geometric bounds give $a\asymp|\gamma|^{-1}$ uniformly. Here $q$ lies between $1/3$ and $1/2$. In the following comparison the null has the same center $q$ in both marginal probabilities. This tests the odd response after matching the center. An independently calibrated even center could supply a separate observable.

If a fresh fair $S$ is drawn before every observation, both single-bit laws are exactly Bernoulli with probability $q$. If $S$ is drawn once per fair two-observation block, the law in order $11,10,01,00$ is

$$
(q^2-a^2,\ q(1-q)+a^2,\ q(1-q)+a^2,\ (1-q)^2-a^2).
$$

It retains both the marginal and the negative covariance when only the count in each block is reported. Relative to the null, its chi-squared divergence is $a^4/[q^2(1-q)^2]$. The centered product $(X-q)(Y-q)$ has mean $-a^2$ under the alternative and zero under the null. A bounded-variable tail bound supplies the upper sample order $a^{-4}\log(1/\eta)$ for each error at most $\eta$. The chi-squared bound on relative entropy and the two-hypothesis testing inequality give the matching lower order for $0<\eta\le1/8$. If $q$ is fixed and unknown, use two independent blocks with counts $C_1,C_2$ and statistic $(\mathbf 1_{C_1=2}+\mathbf 1_{C_2=2})/2-C_1C_2/4$. Its mean is again $-a^2$ and its range is bounded.

If the unknown $S$ stays fixed over the entire experiment and the two sides retain their labels, the mean of $X-Y$ is $\pm2a$. The magnitude of its average gives sample order $a^{-2}\log(1/\eta)$ and the bound is sharp by restricting the alternative to one sign. The common center can vary across pairs because it cancels in their difference. Erasing the order separately in each pair gives the same count law as the fair block mixture and restores the fourth-power sample order.

For the fair block mixture a freely varying common center can mask a cross-side pair. A center chosen independently at $q_0\pm a$ with equal probabilities under the alternative yields exactly the null law at $q_0$. If the drift is fixed before measurement settings are chosen, randomly alternate two same-side preparations with two cross-side preparations. Multiply the product of the two bits by $+1$ for the former setting and by $-1$ for the latter. Conditional on the center, the same-side product has mean $q^2+a^2$ and the cross-side product has mean $q^2-a^2$. Equal setting probabilities give mean $a^2$ under the alternative and zero under the null, restoring the fourth-power bound. With a signed critical-line ordinate the second- and fourth-power orders are respectively $|\gamma|^2$ and $|\gamma|^4$ times the confidence logarithm.

## Recovering the intrinsic length excess from prime readings at the join {#native-seam-length-from-momentum}

**MODEL / ARGUED.** Use twice the induced arc-body metric. Suppose the two native minimizing legs and the direct minimum have strictly monotone latitude. The join latitude lies between the endpoints, and the three angular directions occur in order along one short great-circle arc. For leg $i$ with latitude interval $I_i$ and angular advance $\Phi_i$, write $A_i(p)=\int_{I_i}K(\lambda,p)\,d\lambda$, where $K=p/[f(\lambda)\sqrt{f(\lambda)^2-p^2}]$ and $f(\lambda)=\cos\lambda-1/\sqrt2$. The two leg momenta satisfy $A_i(p_i)=\Phi_i$. The direct momentum solves $A_1(p_d)+A_2(p_d)=\Phi_1+\Phi_2$. Every momentum lies in the strict domain of each integral in which it is used.

If the three latitudes and the two momenta are known, strict monotonicity determines $p_d$ from $A_1(p_d)+A_2(p_d)=A_1(p_1)+A_2(p_2)$, without a separate measurement of the azimuths. Take the primitive $P_i(p)=-\int_{I_i}\sqrt{1-p^2/f^2}\,d\lambda$, with $P_i'=A_i$. For an angular advance $\Phi$, the length on the leg is $p\Phi-P_i(p)$ at $\Phi=A_i(p)$, since substitution gives the length integral $\int_{I_i}f/\sqrt{f^2-p^2}\,d\lambda$. Both the latitude integral and the angular advance add along the direct minimum. Hence the excess of the two-leg length over the direct length is

$$
E=L_1+L_2-L_d=\sum_{i=1}^2\big[P_i(p_d)-P_i(p_i)-A_i(p_i)(p_d-p_i)\big].
$$

The formula for leg $i$ only uses momenta between $p_i$ and $p_d$. If the two leg momenta coincide, then so does the direct momentum and $E=0$. Otherwise label the legs $+$ and $-$ so that $g=p_+-p_->0$. Monotonicity gives $p_-<p_d<p_+$. Starting at the intersection of the direct minimum and the join latitude, transfer angular advance $u$ from leg $-$ to leg $+$ by setting $A_+(p_+(u))=A_+(p_d)+u$ and $A_-(p_-(u))=A_-(p_d)-u$. The original join is at $u=\Phi_+-A_+(p_d)>0$. The roots stay within the respective momentum intervals. Write $M_i=A_i'$. The derivative of leg length with respect to advance is $p$, so the derivative of the total leg length with respect to $u$ is $v(u)=p_+(u)-p_-(u)$, with $v'=1/M_++1/M_->0$. Changing variables to $v$ gives

$$
E=\int_0^g v\,\frac{M_+(p_+(u(v)))M_-(p_-(u(v)))}{M_+(p_+(u(v)))+M_-(p_-(u(v)))}\,dv.
$$

If $0<a_i\le M_i\le b_i$ on the respective momentum intervals, then

$$
\frac{a_1a_2}{2(a_1+a_2)}g^2\le E\le\frac{b_1b_2}{2(b_1+b_2)}g^2.
$$

These constants are sharp given only derivative bounds on the scalar shooting functions. Affine functions with the corresponding slopes attain equality. For this native family the certified $4<M_i<90$ give $g^2\le E\le(45/2)g^2$. At the symmetric seed both derivatives equal $M$, so $E/g^2\to M/4$. Reflection interchanges the legs and the quadratic coefficient of $g^2$ is nonzero. Analyticity then gives $E-(M/4)g^2=O(g^4)$ near the seed. Divide lengths by $\sqrt2$ for the original induced metric. [Certified parameter range](#native-seam-finite-window) · [Reflection and shooting derivative at the symmetric seed](#native-seam-first-variation)

In the common local frame at the join, the window-selection probabilities $q_i$ for the isolated prime $2$ satisfy $p_i=f(\lambda_1)(3-6q_i)$. Thus two side readings and the join radius give $g=6f(\lambda_1)|q_1-q_2|$. The absolute probability difference already gives an interval for the length excess. With the two side probabilities individually identified and all three latitudes known, the integral formula yields the exact excess. The critical-line theorem expresses the same window expectations through paired spectral ordinates. Length recovery uses the calibrated local measurement and the arc-body metric. [Local prime-two window calibration](appendix-g-s-arc-junction-calibration.md#s-arc-dihedral-prime)

### Ambiguity from the two windows and the endpoints alone

In the general monotone model, the same complete endpoints and side probabilities can give different length excesses. Fix endpoint latitudes $-b,b$ and vary the join latitude $x$. Fix tangent dots $1>c_1>c_2>0$ and let $p_i=f(x)c_i$. The two shooting functions determine the angular location of the join and the total advance

$$
\Theta(x)=\int_{-b}^x K(\lambda,f(x)c_1)\,d\lambda+\int_x^b K(\lambda,f(x)c_2)\,d\lambda.
$$

Fix $c_2$ and take $b>0$ sufficiently small, then choose $c_1>c_2$ sufficiently close to $c_2$. All momenta stay strictly below $f(b)$. The paths have length $O(b)$ and lie in one convex normal neighborhood of a waist point, where the shooting geodesics are minimizing. At $c_1=c_2$ the function $\Theta$ has its strict maximum at the waist and $\Theta'(b)<0$, since the full shooting integral is strictly increasing in momentum and $f(x)$ peaks at the waist. The strict inequalities $\Theta(0)>\Theta(b)$ and $\Theta'(b)<0$ persist for $c_1>c_2$ close enough. Also $\Theta(-b)<\Theta(b)$ by the strict momentum order at the endpoints. For $x<0$ we have $\Theta'(x)>0$. Its moving-boundary term is $(c_1/\sqrt{1-c_1^2}-c_2/\sqrt{1-c_2^2})/f(x)>0$ and its momentum contribution is positive as well.

Choose one endpoint angular separation just above $\Theta(b)$. It gives two interior joins, one with negative latitude and one near $b$. As the separation decreases to $\Theta(b)$, the positive branch tends to $b$, its second leg shrinks to zero, and its length excess tends to zero. The negative branch tends to an interior join with unequal momenta, whose excess is strictly positive. Thus some pair of fixed full endpoints and fixed labeled window probabilities gives two different positive excesses. The construction permits the join to vary continuously in the arc body.

### The endpoint dot for a fixed native word

The positive round subdivisions for $6006$ and $154\to2730$ in the fixed mounting admit an endpoint readout. Write $Uv=\alpha v+\beta Gv$, $u=\alpha+\beta$, and $h=\alpha-\beta$. For the unit signed normals the endpoint dot is $d=v\cdot Gv$. The [positive-product normal form](#native-continuous-hopf) gives

$$
d=\frac{1-2u-u^2}{2(u^2+u+1)},\qquad h^2=\frac{4+u^2-u^3}{3u+1},\qquad 1<u\le2.
$$

The first function decreases strictly on this interval since the numerator of its derivative is proportional to $u^2-4u-3<0$. Hence $d$ determines $u$ and $|h|$. For a chosen sign of $h$, the cross product of the first two rows of $U-\alpha I-\beta G$ gives the seed direction $(-1-\alpha\beta,\beta^2-\alpha,\alpha^2+\beta)$, whose first entry is nonzero. The remaining global sign acts by the antipodal isometry of the arc body. To exchange $\alpha,\beta$, apply $J(x,y,z)=(-z,-y,-x)$ to the seed. The map $GJ$ takes $(v,Uv,Gv)$ to $(GJv,UJv,Jv)$ and reverses the mounted axial coordinate. It is an isometry of the induced metric on the mounted three-dimensional span and extends to the whole belt by negating the canonical real coordinate. Thus both ambiguities preserve $E$. A single common-frame endpoint dot determines $E$ on this fixed word's subdivision family.

Near the symmetric seed, $u=2-7h^2/8+O(h^4)$, so $d=-1/2+h^2/16+O(h^4)$. The ratio of the third and first seed coordinates is $r=-1-h/4+O(h^2)$. Combining $r=-e^{-s}$ with oddness under reflection gives $h=-4s+O(s^3)$, so $d+1/2=s^2+O(s^4)$. Substitution in the seam length expansion yields $E=(D^2/M)(d+1/2)+O((d+1/2)^2)$ in twice the induced metric. [Length expansion at the symmetric seed](#native-seam-first-variation)

If the mounting supplies a common three-dimensional measurement space containing the two signed endpoint normals, apply the same prime-two parity calibration to those directions. The probability $q$ of window $1$ obeys $d+1/2=6(7/12-q)$, so the leading term of the length excess is proportional to the probability shift. Both gate counts share this reading for fixed endpoints. It predicts the length excess between their minimizing routes, while the seam observations distinguish the route actually taken.

The mounting label matters even for exact native words. Use the asymmetric seed $r=-93/100$ in the canonical imaginary space for the aligned pair $30030$ and $462\to910$. Its left and right gates are identical, with the same canonical $G,U$ as above. Thus the same normalized $v,Uv,Gv$ are now physical waist normals. The ordered short waist arc is minimizing, so $E=0$. In the oblique mounting for $6006$ and $154\to2730$ those three canonical normals give the same endpoint dot and $E>10^{-6}$ in the rescaled metric. Thus the same endpoint prime probability can occur with different intrinsic length excesses when the mounting is left unspecified. [The waist criterion](#native-induced-subdivision) · [The certified asymmetric seed](#native-asymmetric-clairaut)

Even the unsigned tilt of the full normal plane leaves an ambiguity. At the symmetric seed $v=(1,0,-1)/\sqrt2$, compare $6006$ and $154\to2730$ with $15015$ and $2310\to455$. Conjugating the left factors of the second comparison by $(1+j)/\sqrt2$ sends them to the same canonical factors as on the right. The mounted axial sine is therefore the second imaginary coordinate divided by $\sqrt2$, which gives the three values $(0,1/2,1/2)$. For the first comparison the corresponding values are $(1/2,0,-1/2)$. Both have endpoint dot $-1/2$ and maximum absolute axial sine $1/\sqrt3$ on the whole normal great circle. The first comparison has $E=0$ by symmetry. For the second let $b=\pi/6$. Its first leg has latitudes $0,b$ and angular advance $\arccos(1/\sqrt3)$, so it is isometric to the symmetric minimizing half-leg and arrives with increasing latitude and momentum $p_*$. If $E=0$, the concatenation is a single minimizer and must keep this momentum past the join. Returning to latitude $b$ would require an outward turn. By $|f'|\le1/\sqrt2$ its angular advance would be at least $2\sqrt2\arccos(p_*/f(b))>\pi/2$, using $p_*<0.093$ and $f(b)>0.15$. The second leg instead has angular advance $\arccos(1/3)<\pi/2$. A minimizing path uses the short angular track. This proves $E>0$ for the second mounting with the same dot and tilt.

### Two axial readings across mountings

For any positive-product native round subdivision in the regular belt, label the endpoint nearer the join in round distance $x$ and the other $z$. If the distances tie, either label order gives the same excess. With $d=x\cdot z$, put $C=\sqrt{(1+d)/2}$ and $S=\sqrt{(1-d)/2}$, and let $w_+=(x+z)/(2C)$ and $w_-=(x-z)/(2S)$. The join is $y=u Cw_++|h|S w_-$ because the coefficient of the nearer endpoint is the larger one. The axial dots $P=e_0\cdot w_+$ and $Q=e_0\cdot w_-$ give the three sine latitudes $CP+SQ$, $uCP+|h|SQ$, and $CP-SQ$. The full normal Gram matrix is already determined by $d,u,|h|$. Subtract the product of the axial coordinates from each entry and normalize by the latitude cosines to recover the angular Gram matrix. That matrix determines the angular directions up to an orthogonal transformation, which preserves the induced metric. The signed bisector readings $P,Q$ together with $d$ therefore determine the excess across all these mountings. The unsigned plane tilt gives $P^2+Q^2$.

### One additional scalar with a marked-direction preparation

Suppose the signed normals $x,y,z$ are accessible in a shared frame and the unit vector proportional to $x+t z+t^2 y$ can be prepared. Here $x,z$ retain their original order and $t$ is chosen after measuring the exact endpoint dot $d$. At fixed $d$, the 576 positive factorizations, the two orders of the two coefficients, and the two signs of each kernel seed give finitely many records. Write $a,b,c$ for the axial coordinates of $x,z,y$ in a record. Its axial dot for this probe is $(a+t b+t^2c)/\sqrt{N_h(t)}$, where the signed $h$ corresponds to the original endpoint order and

$$
N_h(t)=C^2(1+t+ut^2)^2+S^2(1-t+ht^2)^2.
$$

For records with the same $h$, equality of the squared readout as a function of $t$ forces their numerator polynomials to agree up to a global sign, which is an axial reflection. For opposite nonzero $h$, the two norm polynomials differ by $4S^2ht^2(1-t)$ and are both positive at $0,1$, so they have no common root. Each is squarefree. Indeed, put $A=C(1+t+ut^2)$ and $B=S(1-t+ht^2)$. The real polynomial $A$ is irreducible and $B$ is a nonproportional real polynomial of degree at most two. The factors $A+iB$ and $A-iB$ are therefore coprime. The imaginary part of the discriminant of $A+iB$ is $-2CS[1+2(u+h)]\ne0$, so both factors have simple roots. If two squared readout functions were equal with nonzero numerator polynomials, a simple root of one norm polynomial would have odd multiplicity on one side of the cross-multiplied equality and even multiplicity on the other. Hence opposite $h$ can give identical functions only for the zero axial record, where all three normals are at the waist and $E=0$.

Any two records with different excess thus have different squared readout functions. With $m$ candidate records, discard the identical squared functions and choose a setting among the integers from $0$ to $8\binom{m}{2}$. Each nonidentical pair rules out at most eight of them, so a setting that separates all these functions exists. One exact scalar reading at that setting determines $E$ at the given $d$. The common-dot example with $6006$ and $15015$ shows why at least one extra reading is needed. This minimum is for the stated preparation with access to the marked intermediate normal and exact $d$.

There are at most 33 squared functions for a given $d$. The relative canonicalizing rotations are the 24 proper rotations of the cube. The imaginary parts of their signed spin lifts consist of zero, six coordinate unit vectors, six coordinate vectors of norm $1/\sqrt2$, eight signed triples with entries $\pm1/2$, and twelve signed two-coordinate vectors with entries $\pm1/\sqrt2$. The real part of the lift does not affect the axial dots on the canonical imaginary space. After identifying opposite imaginary parts, each coefficient order gives at most 16 nonzero functions, plus the shared zero function. Pairs within an order give at most four roots because their denominators agree. Pairs across orders give at most eight. Comparing a nonzero function with zero only requires finding roots of its quadratic numerator. Thus at most $2\binom{16}{2}\cdot4+16^2\cdot8+32\cdot2=3072$ settings are excluded. The fixed grid $t=j/3072$ for $j=0,\ldots,3072$ contains a separating setting in $[0,1]$.

The probe direction and the axis lie in a common three-dimensional measurement space whenever that interface is available. The prime-two parity calibration then converts the axial dot to a window probability. At a chosen separating setting, an absolute probability error less than half the least gap between records of different excess preserves the result. This is a finite-record precision bound at the specified value of $d$.

A coherent register that can control the identity, target gate, and first gate supplies a direct preparation. Give its three branches amplitudes proportional to $1,\sqrt{t},t$, apply the controlled gates to the common seed, undo the branch preparation, and retain the outcome returning the register to its initial state. The surviving vector is $(x+t z+t^2 y)/(1+t+t^2)$ before normalization. Its success probability is at least $C^2(1+t+ut^2)^2/(1+t+t^2)^2\ge1/4$. A projective measurement onto the body axis reads the squared dot on the accepted state, which also suffices for the separation proved above.

Records with identical squared functions also have the same direct length and the same sum of leg lengths. The same-order case has an isometry matching the vertices. In the opposite-order zero case both routes take the waist distance at the given $d$. In the static product model with light speed one, let $\ell_D,\ell_B$ be these two lengths in the original induced metric. If each route runs at constant speed over the same elapsed time $T>\ell_B$, its proper time is $\sqrt{T^2-\ell_D^2}$ or $\sqrt{T^2-\ell_B^2}$. The finite scalar readout therefore determines the two proper times under this clock prescription. Equality holds exactly when the join belongs to a minimizing route between the endpoints.

## Stability of seam length recovery under readout error {#native-seam-signed-axial-stability}

**MODEL / ARGUED.** For a positive-product native round subdivision, let $d$ be the signed endpoint dot and let $a,b,c$ be the signed axial coordinates of the start, end, and join. If two records differ by at most $\varepsilon$ in each coordinate of $(d,a,b,c)$, their intrinsic length excesses $E$ differ by at most $O(\sqrt\varepsilon)$, uniformly over the mountings and coefficient orders. Lengths below use twice the induced metric. [Exact reconstruction](#native-seam-length-from-momentum)

Clamp the latitude of a spherical normal to $[-\pi/4,\pi/4]$ and collapse each angular fiber at the boundary to its tip. On the belt the metric $d\lambda^2+(\cos\lambda-1/\sqrt2)^2d\Omega^2$ is bounded by the round metric. Each exterior cap maps to a point. Splitting a round short geodesic at the belt boundary gives a continuous clamped curve of no greater length. Thus distance in the completed arc body is at most the round normal distance, which is at most $\pi/2$ times the Euclidean displacement of the normals. By the triangle inequality, the difference in excesses is at most $\pi$ times the sum of the three Euclidean displacements after matching the vertices.

In endpoint bisector coordinates take $x=(C,S)$, $z=(C,-S)$, and $y=(uC,hS)$, with $C=\sqrt{(1+d)/2}$, $S=\sqrt{(1-d)/2}$, and $u,h$ as above. Put $P=(a+b)/(2C)$ and $Q=(a-b)/(2S)$. Use $(P,Q,\sqrt{1-P^2-Q^2},0)$ as the body axis. The values of $u,C,S,P,Q$ in the two records differ by $O(\varepsilon)$ since the derivative of $d(u)$ stays away from zero and $C,S$ are bounded below. The bounded derivative of $h^2$ in $u$ gives a difference of $O(\sqrt\varepsilon)$ in the magnitudes of $h$. The third axial coordinate also changes by $O(\sqrt\varepsilon)$. The minimal rotation taking one body axis to the other moves any unit vector by at most the Euclidean difference of the axes. If the signs of $h$ agree or one is zero, this matches all three vertices within $O(\sqrt\varepsilon)$ directly.

For opposite signs of $h,h'$, subtract the two expressions $c=uCP+hSQ$. Since $Q'=Q+O(\varepsilon)$ and $S'=S+O(\varepsilon)$, this gives $(|h|+|h'|)|Q|\le O(\varepsilon)$. Direct matching still works if $|h|+|h'|\le\sqrt\varepsilon$. Otherwise $|Q|+|Q'|\le O(\sqrt\varepsilon)$. Reverse the endpoints in the second record, changing the signs of both $h'$ and $Q'$ and preserving the squared axis projection. This matches all three vertices within $O(\sqrt\varepsilon)$. Endpoint reversal preserves $E$, so the distance estimate proves the claim.

For the single additional coherent probe, let $d_0$ be the reported endpoint dot clamped to $[-1/2,-1/3]$, with $|d-d_0|\le\varepsilon$. Extend the native candidates continuously to $1\le u\le2$. When evaluating an auxiliary candidate, use the clamped completed metric so the candidate remains defined across the regular-belt boundary. With mounting, coefficient order and seed sign fixed, the canonical seed has first unnormalized coordinate $-1-\alpha\beta$ and norm at least one. Hence moving from $d$ to $d_0$ changes the three normals by $O(\sqrt\varepsilon)$ and the length excess by at most $K_L\sqrt\varepsilon$. For $0\le t\le1$ the mixed vector has norm at least $1/2$, so its squared axial reading changes by at most $K_F\sqrt\varepsilon$. Both constants are uniform over the candidate records.

At $d_0$ select a grid setting that separates the distinct squared functions, and let $\sigma$ be the minimum gap between their scalar values. The norm and polynomial arguments extend to $u=1$ since $u+h$ and $u-h$ remain nonnegative. At that endpoint one may also return zero directly, since the join coincides with one endpoint. If the squared-dot error is $\eta$ and $K_F\sqrt\varepsilon+\eta<\sigma/2$, nearest-level decoding recovers the correct equivalence class. Its candidates have the same excess at $d_0$, within $K_L\sqrt\varepsilon$ of the true value. If there is only one scalar value, all candidates belong to that class. On intervals separated from $d=-1/2$, the square-root branch has bounded derivative and the same-candidate variation estimates improve to $O(\varepsilon)$.

### A uniform error modulus when class gaps can close

Use the fixed catalogue of at most 16 nonzero axial templates per coefficient order, with the shared zero template. For a pair across orders, multiply the squared-readout difference by both norm denominators to get a polynomial $H$ of degree at most eight. On the grid there is a finite constant $B$ such that $\|H\|_{\rm coeff}\le B\max_{t\in S}|H(t)|$ on any set $S$ of nine distinct grid points. Take the largest inverse interpolation norm over those sets and use maximum coefficient norm. Hence each $H\ne0$ has at most eight nodes with $|H(t)|<\|H\|_{\rm coeff}/B$. Within an order the numerator difference of squares needs five interpolation points. Against zero the unsquared numerator needs three. Skip a comparison polynomial that vanishes identically at the specified $d_0$. The same count of at most 3072 excluded nodes gives a common setting. The norm denominators are at most nine each, so at this setting the squared-level gap bounds the coefficient norm times a positive grid constant, or the square of that norm in the comparison with zero. The node can be chosen at $d_0$ from the candidate polynomials.

Parameterize the catalogue by $k=|h|\in[0,1]$. The relation $u^3-u^2-4+(3u+1)k^2=0$ has positive partial derivative with respect to $u$ along the entire closed interval. Thus $u(k)$ and the normalized candidate seeds are analytic there. Each candidate excess in the clamped metric is Lipschitz in $k$ by the distance bound. When a coefficient vector used to select the node vanishes, the two squared functions coincide and so do their excesses. Any vector that is nonzero as a function has only finitely many zeros on the compact interval.

The coefficient estimate gives a linear bound on the difference in excesses. To see this, fix either order and let $n$ be the unit normal to $\operatorname{span}(v,Gv)$ in the canonical imaginary space. For $k>0$ this plane is distinct from its image under $G^{-1}$. The only invariant real plane of $G$ is perpendicular to $(1,1,1)$, where the endpoint dot is $-1/2$. If $n'=0$, differentiating $n\cdot v=n\cdot Gv=0$ puts $v'$ in the intersection of those two planes, namely the line of $v$. Unit normalization would give $v'=0$, contradicting $d'(k)\ne0$. At $k=0$ the raw seed $(-2,0,2)$ gives cross product $(4,4,4)$ with $Gv$ before normalization. Its derivative with respect to signed $h$ is $(1,-1,3)$, which has a nonzero transverse part. Thus for a fixed nonzero axial vector the polynomial of its three axial readings has only simple common coefficient zeros. At such a zero the vector is a multiple of $n$, and at least one of the first derivatives of its endpoint dots is nonzero because $n'$ is nonzero.

Within the same order the difference of squared numerator polynomials factors as $(P-Q)(P+Q)$. At a collision its vanishing order is one unless both numerators vanish, when it is at most two. A comparison with zero also has order at most two after squaring. For opposite orders at $k>0$ a collision requires both numerators to vanish. The first nonzero numerator terms then cannot cancel at order two, by the same simple-root and coprimality argument for $N_h,N_{-h}$. At $k=0$ a collision with nonzero numerator $P_0$ has order one. The derivative of the denominator with respect to signed $h$ is $N_1=2S^2t^2(1-t)$. Cancellation of the first-order term would require $N_0$ to divide $P_0^2N_1$. The quartic $N_0$ is squarefree, coprime to $N_1$, and cannot divide the quadratic $P_0$. If both numerators vanish at $k=0$, their axial vectors are multiples of $(1,1,1)$. Unequal magnitudes yield order two. For equal magnitudes the excesses coincide for every $k$, since $GJ$ reverses the route and changes the sign of that axial direction. A common axial sign change is an isometry as well.

At every order-two collision the two records are on the waist. Put $r=|k-k_0|$ near such a record and $F=f(0)$. The entire ordered short normal arc has latitude and latitude derivative $O(r)$ with respect to its round arc length, since the axial projection onto its plane is $O(r)$. Let $\phi$ be the short angular span of a pair of vertices. Along that arc the angular speed is bounded away from zero, $f=F+O(r^2)$, and the induced length is at most $F\phi+O(r^2)$. For a lower bound, compare to the sphere of radius $F$ with meridian coordinate $\lambda$ in the band $|\lambda|\le\pi F/2$. Here $f(\lambda)\ge F\cos(\lambda/F)$ by differentiation, while a route leaving the band costs at least $\pi F-O(r)$ in latitude travel. The angular spans have a uniform upper bound below $\pi$ near the collision, so leaving the band cannot minimize. Write $\mu_i=\lambda_i/F$ and let $\psi$ be the central angle on the comparison sphere. The identity $\sin^2(\psi/2)=\sin^2((\mu_1-\mu_2)/2)+\cos\mu_1\cos\mu_2\sin^2(\phi/2)$ gives $\psi\ge\phi-O(r^2)$, including when the span tends to zero. The three $\phi$ values add along the ordered angular track. Thus the excess is $O(r^2)$ near a waist record.

At first-order collisions the excess difference is Lipschitz and zero at the collision. At second-order collisions it is $O(r^2)$. Identical excesses require no comparison. Away from these collisions the coefficient norm has a positive lower bound. Finiteness of the catalogue gives a uniform constant $A$ for which any two excesses at the selected node differ by at most $A$ times their squared-level gap.

Choose the candidate whose squared prediction at that node is nearest the observed squared dot. Its predicted level differs from the true candidate's prediction at $d_0$ by at most $2(K_F\sqrt\varepsilon+\eta)$. The reconstructed excess thus has error at most $K_L\sqrt\varepsilon+2A(K_F\sqrt\varepsilon+\eta)$. This bound is uniform even where exact class labels can change.

## Sharp endpoint-dot precision for a single mixed-direction readout {#native-seam-endpoint-noise-sharp}

**MODEL / ARGUED / CERT.** With the mounting unreported, the square-root endpoint-dot error in [the stability bound](#native-seam-signed-axial-stability) is sharp for a deterministic selection of one setting $t\ge0$ in the normalized probe proportional to $x+t z+t^2y$. Take the reported signed endpoint dot to be $-1/2$ with absolute error at most $\varepsilon$. Two regular native records can give the same exact signed axial reading at the selected setting while their intrinsic length excesses differ by at least a fixed positive multiple of $\sqrt\varepsilon$. The construction uses the same observed data for the two records and permits the setting to depend on the reported dot and error budget. Lengths use twice the induced metric.

### Two regular native mountings

Use $10010$ with $154\to455$ and $6006$ with $2310\to273$. With right canonical mounting the left spin lifts can be taken as $(1+k)/\sqrt2$ and $-(i+j)/\sqrt2$, respectively, where $i,j,k$ here denote quaternion units. In the canonical imaginary space their axial vectors are $A=(0,0,1)/\sqrt2$ and $B=(-1,-1,0)/\sqrt2$. Use the analytic signed parameter $h=\alpha-\beta$ and the normalized kernel seed with $v(0)=(-1,0,1)/\sqrt2$. The two full normal circles at $h=0$ have maximum axial absolute value $1/\sqrt3$, so they stay regular for sufficiently small $|h|$. The seed derivative is $(1,-6,1)/(8\sqrt2)$, and $d(h)=-1/2+h^2/16+O(h^4)$.

The reversal $GJ$ sends the axes to $(0,-1,0)/\sqrt2$ and $(1,0,1)/\sqrt2$ and sends the route at $h$ to its reverse at $-h$. With these reversed axes the three latitudes at zero are $(0,b,b)$ for $b=\pi/6$. The three angular advances in order $01,12,02$ are $\arccos(1/\sqrt3)$, $\arccos(1/3)$, and $\arccos(-1/\sqrt3)$. A minimizing curve uses the angular short arc, since substituting it at equal fractional angular progress shortens any curve with greater angular travel. The straight interpolation in latitude and angle excludes tips by the bound $\sqrt{b^2+(F\Phi_{02})^2}<\pi/3$, where $F=f(0)$. A turn on the negative side costs at least $2\sqrt2\arccos(f(b)/F)$ in angular advance. With momentum $p$ an outward turn beyond $b$ needs advance at least $A_{[0,b]}(p)+2\sqrt2\arccos(p/f(b))$. The replay checks that this exceeds $\Phi_{02}$ throughout $0\le p\le f(b)$ using increasing Darboux lower sums for the first term and decreasing endpoint bounds for the second. The two $0$-to-$b$ paths are consequently latitude-monotone and unique.

For the $b$-to-$b$ pair the latitude circle excludes tips and the waist because its candidate length $f(b)\Phi_{12}$ is below $b$. The regular minimum stays at positive latitude. Its latitude is concave by the geodesic equation, so it turns outward once. Put $R=f(b)$ and let $W(s)=(1-(s+1/\sqrt2)^2)^{-1/2}$. Its angular advance is $2\int_0^{\arccos(p/R)} W(p/\cos t)\,dt$. The turn bound implies $p>0.9R$. On that range the derivative of the integral without the factor two is strictly negative. Its boundary term is $-W(R)/\sqrt{R^2-p^2}\le-2/R$ and the positive integral term is at most $4\sqrt3\arccos(0.9)/0.9<2/R$. Thus the turning minimum is unique. The strict exclusions and the nonzero shooting derivatives give smooth minimizing branches near the two fixtures. One can see persistence by taking limits of minimizing geodesics within the compact belt kept by the strict tip exclusions, then using the unique local shooting branch.

### First variations and indistinguishable records

Differentiating the dot of the projected angular directions gives the latitude and angular derivatives. In the order used above the latitude derivatives for the first reversed axis are $(3/8,\sqrt3/24,-\sqrt3/24)$. For the second they are $(1/8,-7\sqrt3/24,-5\sqrt3/24)$. The angle derivatives are $\sqrt2(-7/12,3/4,1/6)$ and $\sqrt2(-13/24,1/2,-1/24)$ respectively. Let $p,r,q$ denote the momenta of the first, second and direct paths. A latitude endpoint contributes its derivative times the signed radial component of the unit tangent, with the start term negated. An angular advance contributes its derivative times the momentum. For an outward turn with both endpoints at $b$ the latitude contribution is $-\sqrt{1-r^2/R^2}(\lambda_1'+\lambda_2')$. Subtract the direct length derivative from the two leg derivatives. The certified slopes $D_A,D_B$ for the reversed fixtures satisfy $0.089<D_A<0.093$ and $-0.014<D_B<-0.010$. The original mountings have slopes $-D_A,-D_B$. The two excesses agree at zero since the axial triples and the normal Gram matrices agree there.

The signed axial readings $g_A(h,t),g_B(h,t)$ for the original mountings agree at $h=0$. Their $h$-derivatives there have common denominator $16N_0(t)^{3/2}$, with numerators

$$
L_A=-(t+1)(t^5+13t^3-9t^2+8t-1),\qquad
L_B=7t^6+11t^5+11t^4+13t^2-7t+5.
$$

Both $L_B$ and $5L_B+L_A$ are positive on $[0,1]$ by their Bernstein coefficients, and on $[1,\infty)$ by the coefficients after translating $t$ by one. Since $0<-D_B/D_A<1/5$, the determinant $D_A L_B-D_B L_A$ is strictly positive for every $t\ge0$. For uniform bounds, compactify with $s=t/(1+t)$ and use the probe with weights $(1-s)^2,s(1-s),s^2$. At $s=1$ the numerator leading coefficients of $L_A,L_B$ are $-1,7$, so the derivative of $g_B$ and the determinant divided by $16N_0^{3/2}$ stay bounded away from zero on the compactified interval.

For each setting, choose the first seed at $h$ and solve $g_B(h',t)=g_A(h,t)$ near zero. The implicit root satisfies $h'=h\,\partial_hg_A(0,t)/\partial_hg_B(0,t)+O(h^2)$ with uniform remainder. The nonzero determinant makes the two excesses differ by at least $c|h|$ for some uniform $c>0$. Both signed endpoint dots differ from the report $-1/2$ by at most $C h^2$ with a fixed constant $C$. Choosing $|h|$ proportional to $\sqrt\varepsilon$ yields both admissible records. Any length prediction from the common data has error at least half their excess difference on one of the records. Their isolated prime-two probabilities agree under the same calibrated affine readout.

### Linear precision with two settings

Two settings suffice for a uniform error $O(\varepsilon+\eta)$ in the recovered excess, with endpoint-dot error $\varepsilon$ and absolute error $\eta$ in each squared axial dot. Near the symmetric parameter use the fixed pair $t=1/4,3/4$. Let $F_A(h)$ be the vector of these two squared readings for a template $A$. The templates are the 17 axial vectors modulo a common sign. At $h=0$ they give ten squared functions. The exact replay verifies three facts. At $t=1/4$ the ten levels are distinct. For every nonzero function, both axial dots at the chosen settings and the derivative of the first squared reading are nonzero. The six pairs of distinct templates which share a nonzero function have linearly independent two-reading derivative vectors. The last check uses the determinant of the signed derivatives. Rescaling each row by the same nonzero signed axial dot at that setting gives the squared derivatives, after aligning the sign of the two coincident profiles.

For different base profiles, the fixed numerical level separation persists for all small $|h|,|h'|$. For the same nonzero template, variation in the first squared reading bounds $|h-h'|$ by the mean-value theorem. For distinct templates with the same nonzero profile, their independent derivatives give $\|F_A(h)-F_B(h')\|\ge c(|h|+|h'|)$ by Taylor expansion. The excesses agree at zero within each profile class and are Lipschitz in the signed parameter by the clamped distance estimate. These facts give a linear error bound within and between all the nonzero classes.

The zero class contains the zero axis and the diagonal axis $(1,1,1)/2$ modulo sign. The zero axis always gives waist routes. For the diagonal axis the square of the first reading is bounded below by a constant times $h^2$, since its signed derivative is nonzero. Its excess is $O(h^2)$ by the waist estimate. To compare two records with this same diagonal axis, the excess is also analytic and even in $h$. Indeed the waist minima at $h=0$ are unique. Use the angular coordinate $\phi$ as independent variable along the nearby geodesic. The linearization of the latitude equation at the waist is $\lambda_{\phi\phi}+F\lambda=0$. The derivative of the final latitude with respect to its initial angular slope is $\sin(\sqrt F\Phi)/\sqrt F\ne0$ for each of the reference angles $\Phi\in\{\pi/3,2\pi/3\}$. The analytic shooting solution persists as the minimum by uniqueness and compactness, and the axial reflection with route reversal makes the excess even. As $d+1/2=h^2/16+O(h^4)$, the excess is Lipschitz in $d$ near the symmetric value. This treats the entire zero class.

Consequently any two candidates near $h=0$ have excess difference bounded by a constant times the sum of their endpoint-dot difference and their two squared-reading differences. Given a report, fit a candidate in a closed symmetric neighborhood by minimizing discrepancy to the three observations. The actual candidate has discrepancy at most $\varepsilon+2\eta$, so the error bound follows by the triangle inequality. The candidate distances use the completed metric. Take $\rho>0$ such that $d+1/2\le2\rho$ is in the neighborhood just proved. Use the two fixed settings when the report satisfies $d_0+1/2\le\rho$. If $\varepsilon\le\rho/2$, the true value then obeys $d+1/2\le3\rho/2$. Otherwise use the single adaptive setting in the region $d+1/2,d_0+1/2\ge\rho/2$, where the square-root parameter has bounded derivative and gives linear precision. A larger error budget is covered by a bound on all candidate lengths. Thus at most two settings suffice throughout, and two are necessary in the worst case within the stated deterministic normalized probes for uniform linear endpoint precision.

The same precision bound holds for the direct length and the sum of the leg lengths separately. At a waist collision both lengths differ from $F\arccos d$ by $O(h^2)$ near symmetry, or by $O(|h-h_0|^2)$ near a fixed waist record with parameter $h_0$. Indeed projecting the endpoint normals to angular directions changes their dot by a term quadratic in their axial coordinates. The three short angular spans still add. The comparison-sphere estimate then applies to both lengths. At a nonwaist collision the isometry gives equality of both lengths, and both are Lipschitz in the signed parameter. On the diagonal template both lengths are analytic and even by the same reflection and shooting argument. These estimates apply term by term in the reconstruction bounds. In the equal-elapsed-time model, if the elapsed time exceeds the folded length by a fixed positive margin, $\sqrt{T^2-L^2}$ is Lipschitz in the original metric length $L$ on that range. The two calibrated readings therefore give the same precision order for the proper-time comparison.

### One setting with its acceptance rate retained

The acceptance probability in the coherent preparation is $N_h(t)/(1+t+t^2)^2$. It is independent of the mounting. At $h=0$ its derivative at $t=1/4$ is $2/49$, so near symmetry the observed acceptance rate gives the signed parameter $h$ to an error linear in the rate error. At that setting the distinct squared base levels are separated. Within any pair of templates that share a nonzero base level, the first derivatives of their squared levels differ, as the exact replay checks. Their squared levels at common $h$ differ by at least a constant times $|h|$, which controls differences in their lengths. In the zero class the diagonal axis and zero axis have an order-$h^2$ gap, which controls the order-$h^2$ length discrepancy there.

Use the acceptance estimate of $h$ to form the candidate squared levels and choose the one nearest the observed squared dot. Since changing $h$ perturbs both the levels and lengths by at most linear order, the total reconstruction error is linear in the acceptance-rate and squared-level errors near symmetry. Away from symmetry use the single adaptive axial setting with the endpoint report as above. The acceptance and axial rates can be obtained in the same trials. Their three outcomes are rejection, acceptance with the axial projection, and acceptance without it. The acceptance probability is at least $1/4$, so converting the joint frequencies to the conditional squared axial rate has bounded sensitivity. This gives uniform linear precision with one setting when both rates are observed. The one-scalar lower bound uses only the conditional axial reading.

## Which symmetric native subdivisions preserve intrinsic time {#native-seam-symmetric-classification}

**MODEL / ARGUED / CERT.** On the positive-product native family, use the balance $h=\alpha-\beta$ of the coefficients in $Uv=\alpha v+\beta Gv$. Require the entire ordered short normal arc to stay in the regular belt. Of the 576 literal two-letter factorizations, exactly 288 meet this requirement at $h=0$. Exactly 144 of those have the join on an intrinsic shortest path. For every sufficiently small nonzero $h$, exactly 288 factorizations still meet the regularity requirement, and exactly 24 have the join on an intrinsic shortest path. The counts describe the factorizations with their normalized kernel seeds, up to the common antipodal sign.

### The relative rotations and the three regular shapes

The two canonicalizing rotations separately range over the 24 proper rotations of a cube. Each relative rotation is therefore represented by 24 literal factorizations. Use the fixed canonical seed $(-1,0,1)/\sqrt2$ at $h=0$. The endpoints have dot $-1/2$, and the join is their sum. For axial coordinates $(a,b,c)$ at the three vertices, the squared tilt of the full plane is $4(a^2+ac+c^2)/3$. The axial census gives 12 relative rotations with tilt squared below $1/2$. Modulo common axial sign and route reversal, they have three shapes. Three rotations give $(0,0,0)$, including the identity and the two nontrivial rotations with axis $(1,1,1)$. Three give $(-1/2,0,1/2)$. Six give $(0,1/2,1/2)$.

The 12 other rotations fall into three classes. Three have a vertex beyond the regular belt. Six have neighboring vertices at the same boundary latitude, with axial sine $\pm1/\sqrt2$. Their round midpoint already lies beyond the regular belt. Those nine rotations remain inadmissible under perturbation. The remaining three rotations have opposite boundary sines at the endpoints. Their endpoint sine derivatives are equal and nonzero, so either sign of a small perturbation sends one endpoint beyond the belt. This proves the asserted regular count in a neighborhood of zero.

### The full regularity intervals of the normal short arcs

Put $u=\alpha+\beta\in(1,2]$. Route reversal conjugates the finite mounting list, so it suffices to give the table for $h\ge0$. Let $u_1,u_2,u_3$ be the unique roots in $(1,2)$ of $2u^3-3u-3$, $u^4-4u-1$, and $u^6+6u^4-18u^2-18u-3$, respectively, in increasing order. Let $e_1,e_2,e_3$ be the coordinate vectors in the canonical imaginary space and set $D=e_1+e_2+e_3$. Axial vectors are taken up to a common sign. The regular parameter sets are

| Axial vector | Regular values of $u$ |
|---|---|
| $0$, $D/2$, $e_i/\sqrt2$ for $i=1,2,3$, $(e_1+e_3)/\sqrt2$ | $(1,2]$ |
| $e_1$, $e_3$, $e_2-D/2$ | $(1,u_2)$ |
| $(e_2+e_3)/\sqrt2$ | $(u_1,2]$ |
| $(e_1+e_2)/\sqrt2$ | $(u_3,2]$ |
| $e_2$, $e_1-D/2$, $e_3-D/2$, $(e_i-e_j)/\sqrt2$ for $i<j$ | empty |

For the exact check, let the ordered endpoint dot be $d$ and the axial sines be $a,c$. There is at most one stationary point of the axial sine along the short arc unless the whole arc is at the waist. Its endpoint derivatives have signs of $c-da$ and $dc-a$. The maximum absolute sine on the arc is attained at a vertex unless the derivatives have opposite signs. In that case its square is $(a^2+c^2-2dac)/(1-d^2)$. Thus it suffices to test the two strict endpoint inequalities and, when applicable, the strict interior inequality with threshold $1/2$ in squared coordinates.

Insert the raw kernel vector and the rational function $d(u)$. Clear the positive denominators and reduce each inequality to the sign of $A(u)+B(u)h$ using $h^2=(4+u^2-u^3)/(3u+1)$. Its possible zeros are isolated by the polynomial numerator of $A(u)^2-B(u)^2h^2$. At an algebraic candidate root the signs of $A,B$ and their squared difference decide which signed branch is attained. The replay uses exact rational polynomial root isolation, tests one point in each cell, and tests all boundary roots. When an endpoint derivative changes sign the critical point passes through that endpoint. Therefore the derivative sign can change admissibility only at the listed endpoint or interior threshold roots. The resulting numbers of literal regular factorizations on $(1,u_1)$, $(u_1,u_2)$, $(u_2,u_3)$, and $(u_3,2]$ are respectively 336, 360, 264, and 288.

### Intrinsic equality in the regular shapes

The four types of axial vectors among the regular rotations are zero, the diagonal $(1,1,1)/2$, the two crossing templates, and the four shoulder templates. The zero vector gives the waist for the whole family. At $h=0$ the diagonal is also a waist case, and the crossing shapes give the symmetric oblique shortest path through the join. The shoulder shapes have positive length excess at zero by the [same-tilt obstruction](#native-seam-length-from-momentum). They keep positive excess nearby by continuity of the intrinsic distance.

The diagonal obstruction holds for the entire interior family away from $h=0$. After choosing a common axial sign, both endpoint latitudes equal $b>0$. With endpoint dot $d$, we have $\sin^2 b=(1+2d)/4$ by summing the coordinates of the canonical unit seed. Hence $b<3/10$, and the angular short span $\Phi$ satisfies $\cos\Phi=(2d-1)/(3-2d)\ge-1/2$. The round normal arc stays at latitude at most $\pi/6$, since its largest squared axial coordinate is $(1+2d)/(2(1+d))\le1/4$.

A constant-latitude competitor has length $f(b)\Phi\le F(2\pi/3)<\pi/2-2b$ with $F=f(0)$, excluding tips. A minimizing curve stays north of the waist. Reflecting any part below the waist to the north preserves length and makes a kink at a transverse crossing, which a minimum in the smooth belt cannot have. A tangency to the waist would force the geodesic to stay there by uniqueness of the initial-value problem. The minimum uses the angular short arc. Its latitude is strictly concave as a function of arclength, with one maximum $m$. Put $R=f(b)$ and $p=f(m)>0$. The two angular advances to the maximum agree. With the change of variable $t=\arccos(p/f(\lambda))$, each equals an integral of $1/\sin\lambda$ with respect to $t$, and so

$$
\frac\Phi2\ge\frac{\arccos(p/R)}{\sin m}
\ge\sqrt{\frac{1-(b/m)^2}{F}}.
$$

For the second inequality use $\arccos x\ge\sqrt{2(1-x)}$, $R\le F$, and $\cos b-\cos m\ge (\sin m/m)(m^2-b^2)/2$, obtained by integrating $\sin\lambda\ge\lambda\sin m/m$. Thus $m<5b/4$. In particular $m<3/8$, $f(m)>11/50$, and $R/f(m)<9/8$ since $R-f(m)\le(m^2-b^2)/2$. For the latitude $\lambda_P(\phi)$ of any direct minimum, Clairaut's first integral now gives

$$
 (\lambda_P')^2\le F^2[(9/8)^2-1],\qquad
 -\lambda_P''=\sin\lambda_P\big(f(\lambda_P)+2(\lambda_P')^2/f(\lambda_P)\big)<2b/3.
$$

The round short arc has latitude $\lambda_R\ge b$ and satisfies $-\lambda_R''\ge\sin\lambda_R\cos\lambda_R>4b/5$. These derivatives use the same angular coordinate $\phi$. The strict curvature bounds follow from $F<3/10$, $\lambda_P\le5b/4$, $\sin b\ge49b/50$, and $b\le\lambda_R\le\pi/6$. The function $\lambda_R-\lambda_P$ is strictly concave with zero endpoint values, so it is positive throughout the open arc. The native join on the round trace cannot lie on any direct minimum for $h\ne0$.

For the crossing shapes take axial vectors $(-1,0,0)/\sqrt2$ and $(0,1,1)/\sqrt2$ after a common sign choice. Their latitudes at zero are $(\pi/6,0,-\pi/6)$. In both cases the direct angular span has zero first derivative and the endpoint latitude derivatives coincide, so the direct Clairaut momentum has zero derivative. Let $K_b,K_0$ be the angular advance density at latitude $b=\pi/6$ and at the waist with the common symmetric momentum. Differentiating the native middle azimuth minus the direct azimuth at that latitude gives, respectively,

$$
-\frac{13\sqrt2}{24}+\frac{\sqrt3 K_b}{24}+\frac{3K_0}{8},\qquad
-\frac{17\sqrt2}{24}+\frac{5\sqrt3 K_b}{24}-\frac{K_0}{8}.
$$

The exact first jets and rigorous momentum bracket give the intervals $(-0.018,-0.017)$ and $(0.47,0.48)$. The unique direct minimum therefore misses the native join for small nonzero $h$ in both crossings. Uniqueness persists from the strict monotone-geodesic estimates at the symmetric seed. Only the identity relative rotation still gives equality for sufficiently small nonzero $h$. At a common elapsed time greater than both original-metric lengths, with constant speeds and light speed one, proper times agree precisely in the counted cases.

## An intrinsic native subdivision away from symmetry {#native-off-symmetry-subdivision}

**MODEL / ARGUED / CERT.** For the literal target $2002$ and the word $770\to546$, there is exactly one parameter on the full regular positive balance branch for which the native join lies on the actual shortest route. Its value is in $(137/100,139/100)$. This supplies an intrinsic equality away from the symmetric seed of the [local classification](#native-seam-symmetric-classification).

With right canonical mounting, left multiplication by $i$ puts the two gates in the canonical form $G,U$. In canonical imaginary space the physical axial reading is the first coordinate. Set $h=\sqrt{(4+u^2-u^3)/(3u+1)}$, $\alpha=(u+h)/2$, and $\beta=(u-h)/2$. The normalized kernel vector is proportional to $(-1-\alpha\beta,\beta^2-\alpha,\alpha^2+\beta)$. The three endpoints are $v,Uv,Gv$. The relation $Uv=\alpha v+\beta Gv$ gives an exact ordered spherical subdivision, since both coefficients are positive. The two endpoint axial derivatives along the short spherical arc are positive, and the endpoint axial sines lie in the regular belt. This proves regularity of the entire short trace. The three latitudes obey $\lambda_0<\lambda_1<0<\lambda_2$.

Write $F=f(0)$, $R=f(\lambda_2)$ and $Q=f(\lambda_0)$, so $0<R<Q<F$. The straight latitude-and-angle competitor has length below $\pi/2-|\lambda_0+\lambda_2|$. This excludes a tip passage. The two sides of any latitude turn give the lower angular bound $\sqrt2[2\arccos(R/F)-\arccos(R/Q)]$ from the [Clairaut turn estimate](#native-asymmetric-clairaut). The replay encloses this bound strictly above the specified direct angle throughout 256 interval cells. Therefore the actual minimum is unique and latitude-monotone. It has a positive momentum $p_d$ satisfying $A_{02}(p_d)=\Phi_{02}$.

Let $\delta=\Phi_{01}-A_{01}(p_d)$ be the signed azimuthal error of the native join. At $u=137/100$, Darboux sums put $p_d$ between $0.02746$ and $0.02751$ and give $\delta<-0.004$. At $u=139/100$, they give $0.02579<p_d<0.02584$ and $\delta>0.009$. The intermediate latitude belongs to the direct minimum exactly when $\delta=0$.

The same interval cells bracket $p_d$ between $0.0255$ and $0.0278$. Write $K_i$ for the angular density at $\lambda_i$ and $M_{ij}=\partial_p A_{ij}(p_d)$. Differentiation of the direct shooting equation gives $p_d'=(\Phi_{02}'+K_0\lambda_0'-K_2\lambda_2')/M_{02}$. Inserting this in $\delta'=\Phi_{01}'+K_0\lambda_0'-K_1\lambda_1'-M_{01}p_d'$ gives a strictly positive interval bound in each cell. The $M_{ij}$ checks use monotone Darboux bounds in sine latitude for $f/(f^2-p_d^2)^{3/2}$ with the sine-coordinate Jacobian. Hence the zero is unique in the stated interval. At this parameter the folded route can take the two parts of the same intrinsic minimum, so it has the same length and the same proper time as the direct route at common admissible constant-speed elapsed time. On either side the calibrated seam window response distinguishes the two tangent momenta when the two legs are monotone. The signed azimuth residual itself already witnesses failure of intrinsic subdivision there.

### A second literal mounting

The word $154\to455$ with target $10010$ has exactly one such parameter on the entire positive balance branch. Its zero is in $(135/100,138/100)$. The left mounting is given by $(1+k)/\sqrt2$, with $k$ the quaternion unit. Use the common axial reflection to take the axis $-e_3/\sqrt2$, giving the same latitude order as above. The regularity and tip comparisons persist. Here $R$ is the radius at the first endpoint. A turn on either side has angular advance at least $A_{02}(p)+2\sqrt2\arccos(p/R)$. To bound it on $p/R\in[i/16,(i+1)/16]$, evaluate the increasing first term at the lower endpoint and the decreasing second term at the upper endpoint. Every such sum exceeds the direct angle in the 256 parameter cells of the root interval. The derivative test applies with $0.1280<p_d<0.1292$. It is strictly positive throughout, and the endpoint residuals lie below $-0.001$ and above $0.002$, respectively.

Outside the root interval use a normalized residual to keep the shrinking leg at $u=1$ well conditioned. If $a,b,c$ are the three axial sines, then $\sin\Phi_{01}=\beta T$ with $T=\cos\lambda_2\sin\Phi_{02}/\cos\lambda_1$, by the positive-coefficient relation between the projected angular vectors. The sine difference satisfies $b-a=\beta X$, where $X=c-(2\alpha d+\beta)a/(1+\alpha)$. This follows by subtracting $1$ from the squared norm of $\alpha x+\beta z$. In these coordinates $\alpha>1>\beta>0$ when $1<u<2$, because $h^2-(2-u)^2=4u(u-1)(2-u)/(3u+1)>0$. The axial order $a<b<0<c$ follows from the kernel coordinates. In particular $(b-a)\sqrt{2}\|v_{\rm raw}\|=(\alpha-1)(\alpha+1-\beta)$. Also $|a|\ge c$, so the smaller endpoint radius is consistently $R$.

The normalized angle $\Phi_{01}/\beta$ is $\arcsin(\beta T)/\beta$. At the degenerate end the replay encloses it between $T$ and $T/\sqrt{1-(\beta T)^2}$. Write $H(s,p)$ for the angular density in the sine coordinate, including the Jacobian. Then $A_{01}(p)/\beta=X\int_0^1 H(a+\beta Xr,p)\,dr$. The density decreases on this negative-sine interval, giving monotone Darboux enclosures without subtracting two nearby cumulative integrals. The replay repeats the direct minimum and momentum checks on the outer parameter intervals, refining the last turn bins near $p/R=1$. It certifies $\delta/\beta<0$ up to $u=135/100$ and $\delta/\beta>0$ from $u=138/100$ to $2$. Thus there are no other intrinsic subdivisions on this positive balance branch.

For the first word $2002$, the regular interval ends at the quartic cutoff $u_2$ in the [regularity table](#native-seam-symmetric-classification). Its final latitude approaches the north tip. Throughout the open regular interval $\lambda_2\ge|\lambda_0|$, since the raw difference of the endpoint sine magnitudes is $(\alpha-1)(\alpha+1-\beta)$. A meridian followed by the final latitude arc has length $\lambda_2-\lambda_0+R\Phi_{02}$. It is strictly shorter than passing through the north tip because $R\le(\pi/4-\lambda_2)/\sqrt2$ and $\Phi_{02}<2\sqrt2$. The north tip is the nearer of the two tip routes. The lower bound on a latitude turn from the first proof then applies all along the branch. On the last cells one may use $\arccos(R/Q)\le\pi/2$ and an upper bound on $R$ in the other term.

The same $\beta$-normalized expressions apply to this mounting. In the cells touching the quartic cutoff it suffices to place $p_d$ between zero and the upper bound on $R$, since the residual integral is over the negative-latitude first leg, where $f\ge Q>R$. No division by a vanishing endpoint radius is needed in that integral. The replay checks $\delta/\beta<0$ up to $u=137/100$ and $\delta/\beta>0$ from $u=139/100$ to the end of the regular interval, using a rational enclosure of $u_2$ on the final cells. This excludes any second equality in the first mounting.

At either isolated root in this section, write $u_*$ for the root and $M_{1,*},M_{2,*}$ for the two shooting derivatives at its common physical momentum. The two minimizing legs are restrictions of the unique monotone direct geodesic at the root. The strict regularity and the positive shooting derivatives keep the minimizing legs monotone on a neighborhood. Varying the join azimuth at its latitude therefore gives

$$
E(u)=\frac12\big(M_{1,*}^{-1}+M_{2,*}^{-1}\big)\delta'(u_*)^2(u-u_*)^2+O(|u-u_*|^3).
$$

Indeed the azimuth derivative of the summed length is the difference of the two momenta. Its value at the direct crossing is zero, and its derivative there is $M_1^{-1}+M_2^{-1}$. Since $\delta'(u_*)>0$, the transverse change of the seam momentum is linear and the length loss is quadratic at each of the asymmetric equalities.

### Two mountings excluded by the turning angle

On the positive balance branch, neither axial template $e_2/\sqrt2$ nor $e_2-D/2$ gives an intrinsic subdivision anywhere in its regular parameter interval. Use a common axial sign so that their sine latitudes have the order $0<a<c\le b$, where $b$ denotes the join. For the raw kernel coordinates $(x,y,z)$, we have $x<y<0<z$ and $z>|x|$ when $1<u<2$. For $-e_2/\sqrt2$ the sines are $(-y,z,-x)/(\sqrt2\|v_{\rm raw}\|)$. For $D/2-e_2$ they are $(x-y+z,y+z-x,y+z-x)/(2\|v_{\rm raw}\|)$ by the formulas for $U$ and $G$. This proves the order. The symmetric value $u=2$ for $e_2/\sqrt2$ is the known shoulder shape with positive excess.

A meridian followed by the final latitude arc excludes both tips: the north tip is nearer, and the angular span is below $2\sqrt2$. The minimum stays in positive latitude by waist reflection and geodesic uniqueness. Suppose it passed through the join. Its latitude is strictly concave and it has a turn at or above the join. Write $R_b=f(\arcsin b)$ and let $p\le R_b$ be the momentum. For the second template the join and final latitude agree. An earlier turn would give strictly decreasing latitude between them, which is impossible. For the first template the replay verifies $\cos\Phi_{01}>R_b/f(\arcsin a)$. If the turn occurred before or at the join, the first leg would already have angular advance at least $\sqrt2\arccos(p/f(\arcsin a))>\Phi_{01}$, by changing variables from latitude to radius. Thus the first leg would have to be monotone in either case.

The normalized first-leg shooting integral at $p=3R_b/5$ exceeds its prescribed angle throughout both intervals. The replay uses the same $\beta$-normalized representation and increasing Darboux lower sums in positive sine latitude. Therefore any such geodesic has $p<3R_b/5$. Both sides from join latitude to the outward turn contribute, giving total angle at least $2\sqrt2\arccos(p/R_b)>2\sqrt2\arccos(3/5)$. The replay verifies that the actual endpoint angular separation is below the last quantity. This excludes the supposed intrinsic subdivision throughout both regular intervals, including approaches to a boundary latitude.

### The original crossing has only its symmetric equality

For $6006$ with $154\to2730$, the axial template is $e_1/\sqrt2$. In canonical coordinates $\lambda_0<\lambda_1<0<\lambda_2$ and $\lambda_2\ge|\lambda_0|$ on the positive balance branch. As in the $2002$ comparison, the parallel competitor excludes tips and the crossing turn estimate excludes turns on $1<u\le99/50$. A lower enclosure for $p_d$ comes from the exact test $A_{02}(p_{\rm low})<\Phi_{02}$. The replay checks $A_{01}(p_{\rm low})/\beta>\Phi_{01}/\beta$ on 3562 cells. The angle advance is increasing in momentum, so $\delta<0$ there.

On $99/50\le u<2$ the canonical seed ratio has $1<|z/x|<40/37$. In fact $|z/x|-1=(\alpha-1)(\alpha+1-\beta)/(1+\alpha\beta)$, and $0<h<152/1000$ on that interval gives the claimed bound. In the signed Cayley coordinate $z/x=-e^{-s}$, this is inside the reflected half of the [certified finite window](#native-seam-finite-window). Its nonzero seam residual rules out intrinsic equality there. Only the symmetric seed $u=2$ gives equality in this mounting, using route reversal for the other balance branch.

### The other crossing templates

For $e_3$, use the common reflection to take axial sines proportional to $(-z,x,-y)$ from the raw kernel vector $(x,y,z)$. The first latitude is negative and has largest absolute value. The direct arc crosses the waist, and the same exclusion of tips and latitude turns applies. On the portion away from the first tip, a lower enclosure for $p_d$ bounds $A_{01}(p_d)/\beta$ strictly above the normalized prescribed angle. Near the quartic cutoff, write $\delta=A_{12}(p_d)-\Phi_{12}$ by additivity. The radius $R$ at the first vertex bounds $p_d$ from above. The second leg stays at radii bounded away from zero, so its angle at an upper enclosure of $R$ remains strictly below $\Phi_{12}$. The 2218 cells exclude every residual zero on the regular interval of $e_3$.

For $(e_2+e_3)/\sqrt2$ reflect to take sines proportional to $(-(y+z),z+x,-(x+y))$. The join is north of the waist for $h>0$. The direct path remains latitude-monotone by the tip and turn inequalities. On the portion $u_1<u\le99/50$, bound $p_d$ from above and enclose $A_{01}(p_d)$ by the sum of the two hemisphere integrals. This gives $\delta>0$ on 2788 cells. Near $u=2$ use $h$ instead of $u$, with $du/dh=-2(3u+1)h/(3u^2-2u+3h^2)$. The derivative formula for $\delta$ gives $d\delta/dh>0$ on 256 cells covering $0\le h\le0.152$. Here $\delta(0)=0$ and that balance interval reaches past $u=99/50$. This crossing therefore has only the symmetric equality.

### The two remaining tilted templates

For $(e_1+e_3)/\sqrt2$, the three sine latitudes $a,b,c$ are proportional to $(x+z,y-x,y+z)$ and satisfy $0<a<b<c=a+b$ in the interior. The meridian and parallel competitor excludes tips, since $\Phi_{02}<2\sqrt2$. The direct minimum stays north of the waist by reflection and uniqueness, and its latitude is strictly concave along arclength. If it passed through the join, its first leg would be monotone in latitude. It would then either remain monotone, or turn once north of the final latitude.

Use $\tau=u-1$ and write the sines as $\tau S_i$ and momentum as $p=F-\tau^2 P$. Let $C(y)=\sqrt{1-\tau^2y^2}$, $L(y)=y^2/(1+C(y))$, and $f_y=F-\tau^2 L(y)$. Dividing the first angular equation by $\tau$ removes the degenerate leg. In fact $S_1-S_0=\tau B$ for an analytic bounded $B>0$. To evaluate these expressions at $\tau=0$, put $w=\beta/\tau=2(u^2+u+1)/((3u+1)(u+h))$. The seed equation gives $w-3/4=7\tau^2/[4(3\tau+4)(4+\tau-4\tau w)]$, which removes the last cancellation in $B$. In the scaled sine variable the integration density is

$$
\frac{p}{C(y) f_y \sqrt{(P-L(y))(f_y+p)}}.
$$

Monotone Darboux sums bracket $P$ from the first angular equation, then enclose the full monotone advance below $\Phi_{02}$. For a turning continuation the two endpoint-to-turn integrals are bounded below using $1/\sin m$, where $m$ is the turn latitude. Using $\arccos x\ge\sqrt{2(1-x)}$, the sum of the lower bounds is

$$
\sum_{i\in\{0,2\}}
   \frac{\sqrt{2(P-L(S_i))/f_{S_i}}}{\sqrt{2P-P^2\tau^2}}.
$$

It is strictly greater than $\Phi_{02}$ on the same 2558 parameter cells. Both continuations are excluded. The symmetric endpoint of this template is a shoulder and has positive excess.

For $(e_1+e_2)/\sqrt2$, reflect to take sines proportional to $(-x-y,z-y,-z-x)$. The start is north, the end south, and the join is north of the start. The nearest tip is excluded by the parallel competitor at the start latitude. A minimum through the join has to turn on the north side, with momentum at most the radius $R_b$ at the join. For start radius $R$, its angular advance is at least $A_{02}(p)+2\sqrt2\arccos(p/R)$. The 112 parameter cells check this lower bound against the prescribed angle on $0\le p/R\le R_b/R$. In each momentum bin use the monotone advance at its left endpoint and the turn term at the right endpoint, splitting bins as needed. This excludes equality throughout the regular interval. The symmetric endpoint is again a shoulder.

### Count over the full regular family

The two roots above are distinct. Stricter endpoint sign checks put the $10010$ root in $(1.3607,1.3608)$ and the $2002$ root in $(1.3764,1.3765)$. Over all 576 positive factorizations, the number of regular intrinsic subdivisions is $144$ at $u=2$, $72$ at the first root, $48$ at the second root, and $24$ at every other value $1<u<2$. The identity relative rotation always contributes 24. The axial vector $e_3/\sqrt2$ comes from two relative rotations, adding 48 at the first root. The vector $e_1$ comes from one relative rotation, adding 24 at the second root. A sign change of $h$ exchanges the endpoint-weight order and permutes the mounting templates by $GJ$, preserving all counts. Hence these numbers apply to both balance branches. With both paths run at constant speed over the same admissible elapsed time, the same counts classify equality of proper times.

## Observer and clock precision at an intrinsic native equality {#native-off-symmetry-drift}

**MODEL / ARGUED / CERT.** Consider either asymmetric equality in the [native subdivision classification](#native-off-symmetry-subdivision). At the join latitude, register the forward latitude and angular directions of the direct and two-leg minima in the same two-dimensional tangent frame. Denote their directed angles from the latitude direction by $\psi_d,\psi_1,\psi_2$. An orientation error rotates the local tangent in this frame. Let $\nu$ bound the absolute common angle offset and $r$ bound the absolute side-specific offsets. The offsets are fixed during a batch and may be different under the two route hypotheses. Assume the admissible angles all stay in an interior subinterval of $(-\pi/2,\pi/2)$.

For a direct crossing, both reports start at $\psi_d$. For a folded crossing they start at $(\psi_1,\psi_2)$. Write $g=\psi_1-\psi_2$ and $m=(\psi_1+\psi_2)/2-\psi_d$. The two sets of possible angle reports have maximum-norm distance

$$
G=\left[\frac{|g|}{2}+(|m|-2\nu)_+-2r\right]_+.
$$

Indeed, subtract the two unknown common offsets. Their difference runs over $[-2\nu,2\nu]$. For each difference $v$, the maximum of the absolute side discrepancies before the side-specific adjustment is $|m+v|+|g|/2$. The two independent side corrections can reduce each discrepancy by at most $2r$, and achieve this independently on both sides. Minimizing over $v$ gives the formula, including an explicit common report when $G=0$. Thus the sharp side-error threshold is $r<|g|/4+(|m|-2\nu)_+/2$.

For a reported angle $\psi$, the calibrated prime-two probability is $q=(3-\sin\psi)/6$. On the assumed compact angle range this is a change of coordinate with absolute derivative bounded above and below. Therefore the possible pairs of probabilities are disjoint exactly when $G>0$, and their distance has order $G$. With independent trials on each side at the fixed offsets, empirical frequencies and nearest-set decoding give sample order $G^{-2}\log(1/\eta)$ for both errors at most $\eta$. The lower bound takes any pair of closest allowable angle reports and uses the Bernoulli relative-entropy bound on a compact interior probability range. Even adaptive choice of the side at a trial has conditional relative entropy at most a constant times $G^2$. Binary data processing gives the matching confidence factor for $0<\eta\le1/8$. The frozen RH input supplies the real paired critical-line representation of the calibrated window expectations. [Local prime-two parity calibration](appendix-g-s-arc-junction-calibration.md#s-arc-dihedral-prime)

Write $f_1=f(\lambda_1)$ and use the forward latitude direction of each increasing-latitude route. Near either root, $\psi_i=\arcsin(p_i/f_1)$ and $\psi_d=\arcsin(p_d/f_1)$. Put $B_*=(f_{1,*}^2-p_*^2)^{-1/2}$, and let $\delta$ be the signed seam azimuth error of the intrinsic classification. The same two azimuth equations give

$$
g=B_*\left(M_{1,*}^{-1}+M_{2,*}^{-1}\right)\delta+O(\delta^2),\qquad
m=\frac{B_*}{2}\left(M_{1,*}^{-1}-M_{2,*}^{-1}\right)\delta+O(\delta^2).
$$

Here $\delta'(u_*)>0$. The interval replay gives $M_{2,*}>M_{1,*}$ at both roots. Consequently both the ordered gap and the center displacement vary linearly in $u-u_*$. Sufficiently uncertain common alignment removes the center term from the threshold, while exact direct alignment uses it. The center effect here is first order because the two latitude intervals at the intrinsic equality have different shooting derivatives.

For the clock comparator, write $\ell_D,\ell_B$ for original-metric lengths and $T$ for the common intended elapsed time. If the two realized elapsed times lie within $r_T$ of $T$ and $T-r_T>\ell_B$, the direct proper time is uniformly larger exactly when

$$
4Tr_T<\ell_B^2-\ell_D^2.
$$

The smallest squared proper-time difference occurs at the realizations $T-r_T$ and $T+r_T$, where it equals the right-hand side minus $4Tr_T$. The exact intrinsic length expansion at each root makes this clock tolerance quadratic in $|u-u_*|$, whereas the angular readout tolerance is linear. These are the accuracy requirements for the same pair of physical paths under the stated observer and constant-speed clock interfaces.

## Position readings at the asymmetric native seam {#native-off-symmetry-position-samples}

**MODEL / ARGUED / CERT.** On either asymmetric branch, take the unique increasing-latitude direct minimum $D$ and the two increasing-latitude minima concatenated at the native join $B$. Use the twice-induced metric and its Clairaut advance $A_I$. A position reading at a marked latitude returns the angular unit direction $\omega\in S^2$ of the Gauss normal there. The latitude trigger and direction reading may share a passive frame with the mounted axis and the endpoints. Because each latitude is crossed exactly once, arbitrary increasing retiming leaves these data unchanged.

An actual boundary position $(U,W)$ supplies both quantities. Its regular meridian obeys $(U-1/2)^2+(|W|+1/2)^2=1/2$. The outward normal gives $U=1/2+\sin\lambda/\sqrt2$ and $W=R(\lambda)\omega$ with $R(\lambda)=f(\lambda)/\sqrt2>0$. Triggering on the axial coordinate and normalizing the transverse position therefore gives the stated sample. At fixed seam latitude the two actual positions have Euclidean chord distance $2R(\lambda_1)\sin(|\delta|/2)$. If the position output instead has a Euclidean error radius $e$ in the ambient coordinate space, one seam reading distinguishes the candidates exactly when $e<R(\lambda_1)\sin(|\delta|/2)$. This is the disjoint-ball criterion for that single sample. [Actual body coordinates](appendix-a-actual-body-transport.md)

Let $\theta_B(\lambda),\theta_D(\lambda)$ be angular advances from the common initial direction along the ordered short great circle. For $\lambda\le\lambda_1$ their difference is $A_{[\lambda_0,\lambda]}(p_1)-A_{[\lambda_0,\lambda]}(p_d)$. For $\lambda\ge\lambda_1$ it is $A_{[\lambda,\lambda_2]}(p_d)-A_{[\lambda,\lambda_2]}(p_2)$. At the join both expressions equal $\delta=\Phi_{01}-A_{[\lambda_0,\lambda_1]}(p_d)$. The integrand $p/[f\sqrt{f^2-p^2}]$ increases strictly with $p$. Hence the difference has the sign of $\delta$ and increases in absolute value from zero to $|\delta|$ on the incoming leg, then decreases to zero. The total angular span is below $\pi$, so the same formula gives the spherical distance between the two angular positions at each latitude. Its maximum is exactly $|\delta|$, attained at the seam.

With per-reading angular error bounded by $\epsilon$ in spherical distance, the two route families of reports are uniformly distinguishable exactly when $2\epsilon<|\delta|$. For sufficiency, one reading at $\lambda_1$ distinguishes the two disjoint angular balls. If the inequality fails, the two reports can be the same at every latitude by selecting the spherical midpoint of the two positions. This also provides a common report against adaptive latitude queries. The argument includes errors out of the route plane. It assumes the mounted candidate paths and the seam latitude are known. At equality of the paths there is a single physical history under the common constant-speed clock. For $u\ne u_*$ near either asymmetric root the maximal position signal has a nonzero term of order $|u-u_*|$.

The existing local parity readout gives a prime-two implementation of the position comparison when the angular directions of the initial point and the observed crossing can be prepared as the two pointers. Their dot product is $\cos\theta$, so the probability of window 1 is $(3-\cos\theta)/6$. The folded minus direct position signal in probability units is

$$
q_B-q_D=\frac{\cos A_{[\lambda_0,\lambda_1]}(p_d)-\cos\Phi_{01}}{6}
       =\frac{\sin\Phi_{01,*}}6\,\delta+O((u-u_*)^2).
$$

Both mounts have $0<\Phi_{01,*}<\pi$. The dot product is invariant under a common passive rotation. With exact position pointers, independent local parity trials give order $|u-u_*|^{-2}\log(1/\eta)$ for error probability at most $\eta\le1/8$. Hoeffding bounds nearest-mean decoding, and the Bernoulli relative entropy bound on $[1/3,2/3]$ with binary data processing gives the matching lower bound in this window experiment. The frozen critical-line input supplies the paired-zero representation of the same two means. [Native prime-two parity calibration](appendix-g-s-arc-junction-calibration.md#s-arc-dihedral-prime)

### Recovering the signed tangent gap from positions

With the endpoint directions supplied, the single exact seam crossing also determines both advances by its spherical distances from the endpoints. Invert $A_{[\lambda_0,\lambda_1]}$ and $A_{[\lambda_1,\lambda_2]}$ on the monotone branches. This recovers both momenta even when the readout uses no precomputed momentum for either candidate.

Use the three exact crossings $\lambda_1-w,\lambda_1,\lambda_1+w$ with fixed $w>0$ inside the two legs. For each consecutive pair take their spherical distance. This is their unsigned azimuth advance, which is the forward advance in the positive momentum convention. Solving $A_I(p)$ equal to the reported advance separately on the two intervals recovers $(p_-,p_+)=(p_d,p_d)$ on $D$ or $(p_1,p_2)$ on $B$. Thus $\arcsin(p_-/f_1)-\arcsin(p_+/f_1)$ recovers the signed forward tangent gap. This uses the two measured advances and the metric rather than the predicted momenta. The three crossing directions and the mounted latitude suffice throughout these monotone neighborhoods.

The reconstruction has a uniform error bound. Set $F=f(0)$. The shooting derivative on each length-$w$ interval is at least $w/F^2$, since $f/(f^2-p^2)^{3/2}\ge1/f^2\ge1/F^2$. If each position direction has spherical error at most $\epsilon$, each pairwise distance has error at most $2\epsilon$. Clip each distance to the image of a compact momentum interval $[0,P]$ containing the true momenta and lying below the minimum $f$ on the sampled intervals. Clipping can only improve the error relative to the actual advance. The error of the recovered gap is at most

$$
\frac{4F^2\epsilon}{w\sqrt{f_1^2-P^2}}.
$$

When latitude triggers have error at most $\zeta<w/2$, use four nominal levels $\lambda_1-2w,\lambda_1-w,\lambda_1+w,\lambda_1+2w$. Each pair stays strictly on its own side. On a common compact domain let $K$ bound $p/[f\sqrt{f^2-p^2}]$. The advance over each actual pair differs from that over its nominal interval by at most $2K\zeta$. The same inversion bound holds with $\epsilon+K\zeta$ in place of $\epsilon$. The focused replay verifies $w=1/50$, $K<7$, and a gap error bound of $120(\epsilon+7\zeta)$ throughout the two supplied root brackets. This is a spatial crossing acquisition model for the specified geodesic branches. The prime-window implementation also requires a direction-to-pointer preparation at a crossing.

For one nominal seam crossing whose true latitude is unreported and may differ by $\zeta$ under either hypothesis, the angular directions covered by each route form a short arc. If $\delta>0$, the two arcs are separated by

$$
D_\zeta=\left[\delta-A_{[\lambda_1-\zeta,\lambda_1]}(p_1)-A_{[\lambda_1,\lambda_1+\zeta]}(p_d)\right]_+.
$$

The leftmost folded direction and rightmost direct direction attain this difference when the arcs are disjoint. If $\delta<0$, use $|\delta|$ and replace $(p_1,p_d)$ in the two subtractions by $(p_d,p_2)$. These formulas follow from the ordering of the two angular profiles at each latitude. With directional error $\epsilon$, one report distinguishes the candidates exactly when $2\epsilon<D_\zeta$. Writing $K_*=p_*/[f_{1,*}\sqrt{f_{1,*}^2-p_*^2}]>0$, the unclipped separation is $|\delta|-2K_*\zeta+O((|u-u_*|+\zeta)\zeta)$. This quantifies the first-order cost of uncertainty in the trigger when only the direction is reported.

### Sampling an unknown seam latitude

Keep the direct geodesic and exact latitude triggers. In the model where the seam may move, allow a two-leg monotone route through any interior latitude with a specified small azimuth deviation of magnitude $d>0$ there. Define $K_\lambda(p)=p/[f(\lambda)\sqrt{f(\lambda)^2-p^2}]$ and the coordinate

$$
s(\lambda)=\frac{\int_{\lambda_0}^{\lambda}\partial_pK_x(p_d)\,dx}{\int_{\lambda_0}^{\lambda_2}\partial_pK_x(p_d)\,dx}.
$$

Assume the unknown seam coordinate $t$ ranges in $[a,b]\subset(0,1)$. Both signs of the seam deviation are realizable for every $t$ when $d$ is sufficiently small. The two separate shooting functions increase with derivatives uniformly bounded below because both legs have widths bounded away from zero and $p_d$ lies in the regular interior. Adjust their advances by $\pm d$ on the first leg and by the opposite amount on the second. In particular the maximum change $\rho$ of either leg momentum from $p_d$ is $O(d)$ uniformly in $t$.

In either leg the finite difference of its angular density from the direct density, divided by the momentum difference, is the average of $\partial_pK_\lambda$ between the two momenta. The derivative of $\log\partial_pK_\lambda$ with respect to $p$ is $3p/(f^2-p^2)$, bounded by some $L$ on a compact neighborhood. The average therefore lies within factors $\exp(\pm L\rho)$ of $\partial_pK_\lambda(p_d)$. Dividing the partial difference by its value at the seam shows that the angular position signal divided by $d$ is within factors $\exp(\pm2L\rho)$ of

$$
H_s(t)=\begin{cases}s/t,&s\le t,\\(1-s)/(1-t),&s\ge t.\end{cases}
$$

For $n\ge1$ samples the optimal guaranteed leading fraction of the seam signal is $c=n/(n+b-a)$. Indeed $H_s(t)\ge c$ means $1-(1-s)/c\le t\le s/c$, an interval of width $(1-c)/c$. Covering $[a,b]$ requires $n(1-c)/c\ge b-a$. Equality is realized by the sampling coordinates $s_j=c(a+j(b-a)/n)$ for $1\le j\le n$, whose intervals meet consecutively. Under pointwise bounded direction errors the leading threshold for uniform discrimination is consequently $\epsilon/d=c/2$ as $d\to0$. For the lower bound even a deterministic adaptive query algorithm can be fed the same response on every query, namely the direct position shifted forward by $\epsilon$ on the common great circle. These replies are allowed on the direct route. Once its $n$ sample coordinates on this transcript are fixed, choose a seam $t$ at a worst-covered position and take the positive deviation. Its true signals at those coordinates are nonnegative and at most $d c\exp(2L\rho)$. Whenever this upper bound is at most $2\epsilon$, the same transcript is allowed on the broken route. The construction with the displayed fixed samples gives the complementary sufficient bound $2\epsilon<d c\exp(-2L\rho)$ using the uniform bound on $\rho$. The movable-seam model concerns all nearby monotone two-leg routes and treats the native mounting with specified seam as the case $a=b$.

## Recovering a shared latitude calibration bias {#native-seam-common-latitude-bias}

**MODEL / ARGUED / CERT.** Consider the local angular position experiment in a regular monotone neighborhood of either asymmetric native seam. The three-dimensional transverse space has a mounted latitude axis, and the angular directions follow an ordered short great-circle segment. Retain only the angular advances between successive reported positions. No endpoint advance is an input to this local experiment. The true latitude at nominal trigger $x$ is $x+b$, with one unknown bias $b$ for all samples. The physical seam where the momentum is allowed to change has calibrated latitude $\lambda_1$. For a direct route the two momenta at this latitude agree.

Take $w=1/100$ and $|b|\le w/2$. Use nominal triggers $\lambda_1-3w,\lambda_1-2w,\lambda_1-w,\lambda_1+w$. The first three stay on the incoming leg, and the fourth stays on the outgoing leg. Write $K(\lambda,p)=p/[f(\lambda)\sqrt{f(\lambda)^2-p^2}]$ for the angular density. For two successive incoming intervals $I_1,I_2$, the reported advances are $J_i(p,b)=\int_{I_i+b}K(\lambda,p)\,d\lambda$. These recover the incoming momentum $p$ and the bias $b$ jointly.

Indeed, $\partial_pJ_i>0$ and the quotient $\partial_bJ_i/\partial_pJ_i$ is the $\partial_pK$-weighted mean over $I_i+b$ of

$$
Q(\lambda,p)=\frac{\partial_\lambda K(\lambda,p)}{\partial_p K(\lambda,p)}
             =p\sin\lambda\left(\frac{2}{f(\lambda)}-\frac{p^2}{f(\lambda)^3}\right).
$$

Put $B(f)=2/f-p^2/f^3$. On the sample domain $0<p$ and $3p^2<2f^2$. Then $B>0$, $B'<0$, and $\partial_\lambda Q=p[\cos\lambda B-\sin^2\lambda B']>0$. The second weighted mean is strictly greater than the first. Holding $J_1$ fixed makes $p$ a function of $b$, along which $J_2$ has strictly positive derivative. This proves global uniqueness on the chosen compact momentum and bias rectangle. The admissible bias set on that level is an interval because both boundary functions $J_1(p_{\min},b)$ and $J_1(p_{\max},b)$ decrease strictly in $b$: the first interval stays in negative latitude, where $\partial_\lambda K<0$.

Now subtract the incoming advance from the third trigger to $\lambda_1$ from the measured third advance. The remainder is the advance from $\lambda_1$ to the fourth actual latitude. Its strictly increasing shooting function gives the outgoing momentum. The four readings thus recover both momenta, the unknown bias, and the sign of the tangent gap. The pair $(J_1,J_2)$ has positive Jacobian determinant in $(p,b)$ throughout the rectangle. Smoothness, a positive minimum singular value on the compact rectangle, and global injectivity give a Lipschitz inverse on its image. For nearby pairs this follows by a uniform Taylor estimate and for separated pairs by compactness. The last shooting derivative has a uniform positive lower bound because the last trigger stays at least $w/2$ past the seam, so recovery of the outgoing momentum has the same local uniform stability. Nearest-image fitting extends these bounds to small errors in the three advances.

Three straddling positions in this local experiment can report exactly the same relative angles on a direct route and a route with a nonzero corner. Start with interior momentum and interior bias on the direct route, with all sample latitudes distinct from the seam. If two positions are on the incoming side, their advance determines an analytic $p_-(b)$ as the bias varies. The crossing advance next determines an analytic $p_+(b)$ by the implicit function theorem since its outgoing part has positive shooting derivative. If two positions are on the outgoing side, solve the two equations in reverse order. If these new momenta agreed, the two successive advances would be those of one smooth geodesic with that common momentum and the new bias. On the two successive intervals the weighted-mean ordering of $Q$ holds across the seam as well. The Jacobian for the smooth pair is nonsingular, so nearby the only common-momentum solution is the initial one. Every sufficiently small nonzero bias change therefore gives a folded path with the same two observed advances. When all three positions lie on one side, the other momentum is free. This ambiguity allows the global endpoints to vary and applies to the local experiment specified above.

The two asymmetric root brackets satisfy the required margin $3p^2<2f^2$ over the entire trigger band for both legs. Each of the three measured advances is strictly between zero and $\pi$. The local prime-two parity comparison of each consecutive pair supplies the same advance through $(3-\cos J)/6$, with strictly positive derivative on those compact ranges. The geometric inverse therefore also applies to the three prime-window means after their calibrated change of coordinates. RH supplies their paired critical-line representation through the existing window identity. [Native prime-two parity calibration](appendix-g-s-arc-junction-calibration.md#s-arc-dihedral-prime)

### Two position readings with calibrated endpoints

Now supply both endpoint latitudes and directions, as in the native mounting. Two incoming positions with nominal triggers $x_1=\lambda_1-2w$ and $x_2=\lambda_1-w$ suffice in the same bias range. Use the advances $C_i(p,b)=A_{[\lambda_0,x_i+b]}(p)$ from the known initial direction. The derivatives have $\partial_pC_i>0$ and $\partial_bC_i=K(x_i+b,p)>0$. The ratios $\partial_bC_i/\partial_pC_i$ strictly decrease from $i=1$ to $i=2$: the numerators decrease as latitude increases on the negative half of the belt, and the denominators are positive integrals of $\partial_pK$ over strictly nested intervals. Thus along a level of $C_1$, the second advance $C_2$ decreases strictly with $b$. The bias set on the level is an interval because both momentum-boundary values of $C_1$ increase with $b$. This proves global injectivity for the incoming momentum and bias on the rectangle. Its Jacobian is nonsingular and gives the same compact Lipschitz bound as in the local experiment.

The known total angular span $\Phi_{02}$ determines the outgoing momentum by $A_{[\lambda_1,\lambda_2]}(p_+)=\Phi_{02}-A_{[\lambda_0,\lambda_1]}(p)$. An interior angular readout as in the mounting could thus substitute two incoming position measurements for a calibrated local tangent. The prime-two comparison of the initial direction with each of the two positions supplies the two advances.

One interior position has an exact ambiguity in the class of nearby monotone two-leg routes with those fixed endpoints and a seam constrained to latitude $\lambda_1$. Take a direct route with an interior bias and a sample strictly on the incoming side. Preserving its initial-to-sample advance leaves a smooth family of different incoming momenta as the bias varies, since both derivatives of $C_1$ are positive. The known total span gives a unique outgoing momentum nearby, varying in the opposite direction because both leg shooting maps increase. The two momenta differ for every sufficiently small nonzero change of bias. For a sample on the outgoing side, preserve its sample-to-final advance first. Its bias derivative is $-K$, and the known total span again forces the other momentum to change oppositely. In this ambiguity construction only the latitude of the seam is fixed. The two-position reconstruction also applies if the native angular direction of the seam is supplied.

### A shared offset and a scale error

With calibrated endpoints, consider the affine trigger $z=\lambda_1+b+a(x-\lambda_1)$ with $|b|\le w/2$ and $9/10\le a\le11/10$. Use three nominal triggers $\lambda_1-3w,\lambda_1-2w,\lambda_1-w$. Their actual latitudes are equally spaced and lie in $[\lambda_1-1/25,\lambda_1-1/250]$ on the incoming leg. For a given recorded initial-to-sample advance $C_i$, solve $A_{[\lambda_0,z_i]}(p)=C_i$ for $z_i$ as a function of the incoming momentum $p$. Its derivative with respect to $p$ is $-H(z_i,p)$, where

$$
H(z,p)=\frac{\int_{\lambda_0}^{z} \partial_pK(\lambda,p)\,d\lambda}{K(z,p)}.
$$

On this band $H$ is strictly convex in $z$ for both mountings. To verify it, set $D=f^2-p^2$ and $G=2f^2-3p^2$, evaluating $f$ at $z$. Differentiating the quotient twice in $z$ yields

$$
H_{zz} = \frac{ff'G}{pD^2}
          +H\left[-\cos z\left(\frac{1}{f}+\frac{f}{D}\right)+\frac{(f')^2G}{D^2}\right].
$$

For example, first write $H_z=K_p/K-HK_z/K$, with $K_p/K=f^2/(pD)$ and $K_z/K=-f'(1/f+f/D)$. The replay bounds the integral in $H$ above by $(\lambda_1-\lambda_0)\,K_p(\lambda_0,p_{\max})$ and its denominator below by $K(\lambda_1,p_{\min})$. These bounds use the monotonicity in radius and momentum on the negative-latitude first leg. Subdividing the sampling band and the admitted momentum interval each in four certifies $H_{zz}>100$ for target $2002$ and $H_{zz}>20$ for target $10010$ throughout their respective root brackets.

The equation $z_3(p)-2z_2(p)+z_1(p)=0$ imposes the affine trigger condition. At any solution its derivative is strictly negative by the strict convexity of $H$ at three equally spaced positions. If there were two admissible solutions, all three $z_i(p)$ would exist throughout the interval between the two momenta, since the shooting map increases in both the upper integration bound and momentum. Each $z_i(p)$ stays between its two endpoint values and therefore in the certified band. Each zero on the interval is crossed with negative derivative, which precludes two zeros. The incoming momentum is consequently unique. Two recovered latitudes determine $a,b$, and the known total span determines the outgoing momentum. The Jacobian is nonsingular because the three columns, after dividing each row by $K(z_i,p)$, have entries $H(z_i,p),1,x_i-\lambda_1$. Strict convexity gives a nonzero second difference in the first column. The reconstruction thus has a uniform Lipschitz inverse on the image of the compact domain. With only two incoming samples and both affine parameters in their interior, every nearby $p$ gives two recovered $z_i(p)$ and a unique nearby affine trigger. Adjusting the outgoing momentum to preserve the fixed endpoints then gives exact two-sample aliases with a nonzero seam angle in the same class of nearby routes.

## Optimal parity readings for an unknown seam {#native-seam-parity-design}

**MODEL / ARGUED.** In the movable-seam experiment use the integrated shooting derivative coordinate, with seam $t\in[a,b]\subset(0,1)$ and a signed azimuth deviation $\sigma d$, $\sigma\in\{-1,1\}$. The broken minus direct angle at sample coordinate $s\in[0,1]$ is $\Delta=\sigma d H_s(t)(1+O(d))$, with $H_s(t)=s/t$ for $s\le t$ and $H_s(t)=(1-s)/(1-t)$ for $s\ge t$. The relative estimate is uniform in both coordinates and signs because the two momenta remain $O(d)$ from the direct momentum on the compact regular belt. [Position readings and the shooting derivative coordinate](#native-off-symmetry-position-samples)

For $r\ge1$ the largest worst-seam value of $\int H_s(t)^r\,d\mu(s)$ over probability measures $\mu$ is $v_r=1/[1+r(b-a)]$. An optimal distribution of readings and a dual distribution of seams are

$$
\begin{aligned}
\mu_*&=v_r\bigl[a\delta_a+(1-b)\delta_b+(r+1)\mathbf 1_{[a,b]}(s)\,ds\bigr],\\
\nu_*&=v_r\bigl[(1-a)\delta_a+b\delta_b+(r-1)\mathbf 1_{[a,b]}(t)\,dt\bigr].
\end{aligned}
$$

Here $\delta_x$ is unit mass at $x$. Both measures have mass one, including when $a=b$. For $t\in[a,b]$, split the $\mu_*$ integral at $t$ and divide by $v_r$. The two terms are

$$
\frac{a^{r+1}+(r+1)\int_a^t s^r\,ds}{t^r}=t,\qquad
\frac{(1-b)^{r+1}+(r+1)\int_t^b(1-s)^r\,ds}{(1-t)^r}=1-t.
$$

The corresponding $\nu_*$ integral at $s\in[a,b]$, divided by $v_r$, has terms

$$
(1-s)^r\left[(1-a)^{1-r}+(r-1)\int_a^s(1-t)^{-r}\,dt\right]=1-s,
\qquad s^r\left[b^{1-r}+(r-1)\int_s^b t^{-r}\,dt\right]=s.
$$

For samples outside $[a,b]$, the dual potential is $v_r(s/a)^r$ on the left and $v_r((1-s)/(1-b))^r$ on the right. Thus the average over dual seams for any design is at most $v_r$, and the displayed design attains $v_r$ at every seam. For $r>1$ the design is unique. Equality in the dual bound confines it to $[a,b]$, and continuity plus full support of $\nu_*$ makes its response constant on $[a,b]$. At an interior seam a sample atom would produce a nonzero jump in the derivative of the response, so there are no interior atoms. Writing $A(t)=\int_{[a,t]}s^r\,d\mu(s)$ and $B(t)=\int_{(t,b]}(1-s)^r\,d\mu(s)$, the constant response and its zero derivative give $A=v_rt^{r+1}$ and $B=v_r(1-t)^{r+1}$. These determine the density and both endpoint masses. When $a=b$, the single unit atom at $a$ is the only optimal design.

For the local parity trial, prepare the angular crossing direction and a reference direction $R$ in their shared orientation. If $e$ is the known direct angular direction and $T$ its unit tangent in the positive azimuth direction, let $c_0=R\cdot e$ and $z=R\cdot T$. Under an angle difference $\Delta$ their dot product is $c=c_0\cos\Delta+z\sin\Delta$. The retained prime-two window label has probability $q=(3-c)/6$ for window $1$. The Fisher information in $\Delta$ at zero is $z^2/(9-c_0^2)\le1/9$, since $c_0^2+z^2\le1$. Preparing $R=T$ at each sampled latitude attains equality. The two means are then $1/2$ and $1/2-\sin\Delta/6$. This design uses known direct geometry, an exact latitude trigger and direction-to-pointer preparation. With RH as input the two fixed window expectations also have the paired real-ordinate representation of the existing calibration. [Local parity and the prime-two explicit formula](appendix-g-s-arc-junction-calibration.md#s-arc-dihedral-prime)

For $N$ trials let $P_D$ denote the direct-route transcript law and $P_{t,\sigma}$ the broken-route law. Retain action choices and the parity labels. For any randomized adaptive policy the law of each action conditional on the transcript is shared by the hypotheses. The relative entropy chain rule thus averages single-trial Bernoulli divergences under $P_D$. For each chosen reference these are $\Delta^2 z^2/[2(9-c_0^2)]+O(|\Delta|^3)$, uniformly because the probabilities stay in $[1/3,2/3]$. If $\mu_N$ is the expected empirical distribution of sampled coordinates under $P_D$, the divergence per trial is at most $d^2\int H_s(t)^2\,d\mu_N(s)/18+O(d^3)$. By the dual bound its worst-seam leading coefficient is at most $v_2/18$. Independent draws from $\mu_*$ with $r=2$ and the quadrature reference attain this for every seam and sign. The optimal worst-case leading coefficient of $D(P_D\Vert P_{t,\sigma})/(Nd^2)$ is therefore $1/[18(1+2(b-a))]$, including adaptive latitude and reference choices.

Both decision errors can be made at most $\eta\le1/8$ in order $d^{-2}\log(1/\eta)$ trials for a fixed compact seam interval. The lower bound follows from binary data processing, since the transcript divergence is then at least $(1-2\eta)\log[(1-\eta)/\eta]$. For the upper bound draw the coordinates independently from the optimal design. The conditional biases have the same sign and $\int H_s(t)\,d\mu_*\ge\int H_s(t)^2\,d\mu_*=v_2$. The absolute bias of the independent parity bits is at least $dv_2/12$ for small $d$. A two-sided sample-mean test at distance $dv_2/24$ from $1/2$ gives the bound by Hoeffding's inequality.

An unknown additive baseline in the binary readout cancels exactly if it is shared by opposite reference preparations at the same latitude. Use an independent fair sign $\kappa$ and prepare $R=\kappa T$. If the probability of bit $1$ is $q_0(s)-\kappa\sin(\Delta)/6$, flip the bit for $\kappa=-1$ and retain the corrected bit with its latitude. Its probability of $1$ is then $1/2-\sin(\Delta)/6$, even if $q_0(s)$ differs between the route hypotheses. The same cancellation holds given earlier trials when the current baseline is fixed before drawing the sign. The optimal design and uniform testing bound therefore apply to this additive bias model as well. Rotating the actual reference direction changes the angle inside the sine, which is a different measurement model.

## Recovering a seam under common angular reference drift {#native-seam-angular-drift}

**MODEL / ARGUED / CERT.** Keep the movable-seam geometry, exact latitude triggers and native prime-two parity bit. A reference direction may have a common angular offset $\eta$ in the mounted angular great circle, with its value unknown and fixed during the experiment. It can differ between the direct and folded hypotheses. In the quadrature experiment the window-1 mean is $q_s=(3-\sin(\Delta_s-\eta))/6$, where $\Delta_s$ is the azimuth displacement from the known direct route. Use a neighborhood where $|\Delta_s-\eta|<\pi/2$. The inputs, with classical RH [@thm-ou-ch03-imported-rh] supplying the paired real-ordinate representation, are those of the calibrated parity experiment. [Native parity placement](#native-seam-parity-design)

Write $s=0$ for the initial endpoint, and let the possible seam coordinates be $t\in[a,b]\subset(0,1)$. At $0$ the routes agree and $\Delta_0=0$. Thus $\arcsin(3-6q_s)-\arcsin(3-6q_0)=\Delta_s$ exactly. If the allowed drift includes $[-d,d]$, any one coordinate admits identical means for the direct route and a folded route of seam deviation magnitude $d$. Set the direct drift to zero and the folded drift to $\Delta_s$, whose magnitude is at most $d$. One endpoint and any one interior coordinate distinguish the routes. This follows because a nonzero signed deviation at the seam keeps its sign and stays strictly nonzero at every interior coordinate.

Three means at $0,a,b$ recover the seam itself when $a<b$ and the deviation is nonzero. The departures up to $a$ all use the incoming momentum $p_1$, and the portions from $b$ to the endpoint all use the outgoing momentum $p_2$. Recover the displacements $\Delta_a,\Delta_b$ by the endpoint subtraction, then invert the two Clairaut advances

$$
 A_{[\lambda_0,\lambda(a)]}(p_1)=A_{[\lambda_0,\lambda(a)]}(p_d)+\Delta_a,
 \qquad A_{[\lambda(b),\lambda_2]}(p_2)=A_{[\lambda(b),\lambda_2]}(p_d)-\Delta_b.
$$

Extend the incoming angular profile from the start and the outgoing angular profile backwards from the end across $[a,b]$. Their difference is zero at the actual seam and its latitude derivative is $K_\lambda(p_1)-K_\lambda(p_2)$, with $K_\lambda(p)=p/[f(\lambda)\sqrt{f(\lambda)^2-p^2}]$. The shooting derivatives are strictly positive on the common compact regular domain. The signed seam displacement is $\sigma d$ on the first leg and the remaining advance changes by $-\sigma d$ on the second, so $p_1-p_d$ and $p_2-p_d$ have opposite signs and magnitudes bounded below by a constant times $d$. Consequently the extended profiles intersect exactly once. For errors at most $\epsilon$ in the three means, keep $\Delta_s-\eta$ in a compact subinterval of the stated sine branch. Clip the inputs to the two inversions to their compact admissible ranges. The inverse sine and the two fixed-interval shooting inverses are then uniformly Lipschitz. The extended difference has uniform error $O(\epsilon)$ and its true slope in $s$ has magnitude at least a positive constant times $d$. For $\epsilon\le c d$ with sufficiently small fixed $c$, the perturbed slope has the same sign. Take its zero, or the closest boundary if the zero leaves $[a,b]$. The resulting seam error is $O(\epsilon/d)$. At $d=0$ the extended profiles coincide and the subdivision position is arbitrary.

### Optimal local information with drift

For a positive deviation scale $d$, let the two hypotheses choose constant drift in $[-d,d]$. Define $H_s(t)=s/t$ for $s\le t$ and $(1-s)/(1-t)$ for $s\ge t$. The geometric expansion is $\Delta_s=\sigma d H_s(t)(1+O(d))$ uniformly in the sample, seam and sign. Let

$$
 V([a,b])=\max_\mu\min_{t\in[a,b]}\operatorname{Var}_{s\sim\mu} H_s(t),
$$

where $\mu$ ranges over probability measures on $[0,1]$. The maximum exists since the integrands are jointly continuous on compact sets. The optimal worst-case coefficient of the direct-to-folded transcript relative entropy divided by $Nd^2$ is exactly $V([a,b])/18$ for the fixed-budget parity experiment, even allowing adaptive positions and reference directions.

For the lower bound, use independent $\mu$-distributed positions with the quadrature reference. The one-trial divergence is $(\Delta_s-\eta_B+\eta_D)^2/18+O(d^3)$, uniformly over both allowed drift values. Minimizing the mean of the leading square removes the constant component in $s$, leaving $d^2\operatorname{Var}_\mu H_s(t)$. The minimum shift is feasible, since $|\sigma d\int H_s(t)\,d\mu|\le d$. For the upper bound choose direct offset zero. In any adaptive experiment, let $\mu_N$ be the expected empirical distribution of positions under that direct law. Choose a seam minimizing its variance and choose folded offset $\sigma d\int H_s(t)\,d\mu_N(s)$. The chain rule sums conditional Bernoulli divergences under the direct law. Every reference has angular Fisher information at most $1/9$ by the native parity bound. This gives the same variance upper bound after division by $Nd^2$, with uniform error $O(d)$. At a known seam, $V([a,a])=1/4$, attained with equal probability at the seam and an endpoint by the range bound for the variance of a variable in $[0,1]$.

### A finite linear program with certified convergence

One may confine samples to $\{0\}\cup[a,b]$. Replace $s<a$ by a random sample at $a$ with probability $s/a$ and at $0$ otherwise. Replace $s>b$ by a sample at $b$ with probability $(1-s)/(1-b)$ and at $0$ otherwise. For each seam these substitutions preserve the first moment and increase the second. If $w=b-a$ and $h_0=\min(a/b,(1-b)/(1-a))$, then

$$
 \frac{1}{4(1+2w)}\le V([a,b])\le\frac{(1-h_0w)^2}{4}.
$$

The lower bound puts half the readings at $0$ and half in the optimal $r=2$ design. Its second moment averaged on the latter half is $1/(1+2w)$ for every seam, and the squared first moment there is at most that value. For the upper bound, write $p$ for the mass in $[a,b]$ and find a seam where the conditional first moment $m$ in that interval is at most $1/(1+w)$ by the $r=1$ design result. The conditional second moment $n$ satisfies $n\le(1+h_0)m-h_0$, since $h_0\le H\le1$ on the interval. Completing the square yields $pn-p^2m^2\le n^2/(4m^2)\le(1-h_0w)^2/4$. Zero interval mass gives zero variance. On shrinking intervals bounded away from $0,1$, both sides give $V=1/4-w/2+O(w^2)$.

Take a seam grid $T\subset[a,b]$ including both endpoints, with maximum gap $h$, and a center grid $C\subset[0,1]$ with covering radius $\rho$. Solve the linear program maximizing $z$ over sampling masses $p_s$ on $\{0\}\cup T$ with sum one, nonnegative, and constraints

$$
 z\le\sum_s p_s(H_s(t)-c)^2\qquad(t\in T,\ c\in C).
$$

Call its value $W$. For grid seams, random interpolation to adjacent sample knots preserves the first moment and increases the second because $H_s(t)$ is affine between those knots as a function of $s$. This proves $V\le W$. For an optimizer the variance at each grid seam is at least $W-\rho^2$ by choosing a center nearest to its first moment. Between consecutive seams write $X(t)=H_s(t)$ as a random variable with the optimizer's sampling weights. With $L=\max(1/a,1/(1-b))$, one has $|X'|\le L$ and $0\le X''\le2L^2$ in the open cell. Then

$$
 (\operatorname{Var} X)''=2\operatorname{Var}(X')+2\operatorname{Cov}(X,X'')\le3L^2,
$$

using the variance bound by squared range divided by four and Cauchy–Schwarz. Continuity and comparison with the chord give $W-\rho^2-3L^2h^2/8\le V$. Thus the program determines the continuum optimum to any prescribed accuracy and its optimal sampling weights give designs with the same guaranteed error bound.

For $[a,b]=[1/4,3/4]$ an exact rational certificate gives $0.137800\le V\le0.137847$. The upper certificate uses a probability measure on grid pairs $(t,c)$. Its potential is convex in $s$ between seam knots, so exact comparison at the knots and endpoints bounds the entire sampling interval. For the lower certificate, on each cell write the first and second moments as $A_1/t+B_1/(1-t)$ and $A_2/t^2+B_2/(1-t)^2$. Multiplying the variance minus the lower bound by $t^2(1-t)^2$ gives a quartic. All of its Bernstein coefficients on each cell are nonnegative by exact rational computation.

The narrow-interval expansion has a sharp second term. For $b=a+w$ with $a$ in a compact subinterval of $(0,1)$,

$$
 V([a,a+w])=\frac14-\frac w2+\frac54w^2+O(w^3).
$$

For the proof write $q=1-a$, let $p$ be the mass in the interior sampling interval, and let $Y=(s-a)/w$ under its conditional law. At seam $t$, write $m=\mathbb E(1-H_s(t))$ and $n=\mathbb E[(1-H_s(t))^2]$ under that law. The unconditional variance is $p(1-p)(1-2m)+pn-p^2m^2$. For an optimum, the first-order lower bound above and the existence of an endpoint with $m\ge w/(1+w)$ force $p=1/2+rw$ for bounded $r$. Indeed the endpoint variance is at most $1/4-m/2-(1-2m)(p-1/2)^2+O(w^2)$. The same bound at each endpoint forces both deficits to be at most $w+O(w^2)$. Since the endpoint deficits are $w\mathbb E Y/q$ and $w(1-\mathbb E Y)/(a+w)$, this implies $\mathbb E Y=q+kw$ with bounded $k$. The inequalities $Y^2\le Y$ and $(1-Y)^2\le1-Y$ bound the two endpoint variance coefficients at order $w^2$ by $-1/4-r^2+(1-k)/(2q)$ and $-1/4-r^2+(2+k)/(2a)$. Their average with weights $q,a$ is $5/4-r^2$.

For the lower bound put $p=1/2$. In the conditional law of $Y$ use masses $a-k_0w-2w$ and $q+k_0w-2w$ at $0,1$, respectively, and density $4w$ on $[0,1]$, where $k_0=3a-2$. These weights are nonnegative for small $w$. At $t=a+xw$, first use masses $a-k_0w$ and $q+k_0w$ alone. The coefficient of $w^2$ in the variance is a quadratic in $x$ with leading coefficient $1/a+1/q$ and value $5/4$ at both ends. To see the leading coefficient directly, the coefficient of $w^2$ in $m$ is $-x^2/a+x(1-x)/q+k_0((1-x)/q-x/a)$, and that in $n$ is $x^2/a+(1-x)^2/q$. Now replace $2w$ of each endpoint mass by uniform density. The leading conditional deficit of a sample $y$ is $w(x-y)/a$ for $y\le x$ and $w(y-x)/q$ for $y\ge x$. Integration shows that the replacement changes $m$ by $-2w^2(1/a+1/q)x(1-x)+O(w^3)$ and changes $n$ only at order $w^3$. This cancels the quadratic loss in the variance. All remainders are uniform in $x\in[0,1]$.

## Four fixed readings with two common calibration offsets {#native-seam-joint-bias}

**MODEL / ARGUED / CERT.** Use the angular great circle and monotone latitude model at either asymmetric native mounting. The endpoints $(\lambda_0,\theta_0)$ and $(\lambda_2,\theta_2)$ are known. If $t$ is the seam latitude, the two angular profiles are

$$
 L_p(\lambda)=\theta_0+A_{[\lambda_0,\lambda]}(p),\qquad
 R_q(\lambda)=\theta_2-A_{[\lambda,\lambda_2]}(q),\qquad L_p(t)=R_q(t).
$$

Here $p,q>0$ are the incoming and outgoing Clairaut momenta. Work on a compact regular momentum range around the direct momentum $p_d$ and allow $t$ in a nontrivial compact interval strictly between the endpoints. Positive and negative small seam deviations are realizable at every interior $t$ by increasing the first shooting advance from its direct value and decreasing the second by the same signed amount. Each shooting function is strictly increasing in momentum.

A nominal trigger $x_i$ reads at the actual latitude $y_i=x_i+b$, with the same unknown translation $b$ at each trigger. Prepare a quadrature reference relative to the nominal direct direction with common unknown angular offset $\eta$. If $Y_i$ is the window-1 probability, the native parity calibration gives $3-6Y_i=\sin(\theta(y_i)-\theta_D(x_i)-\eta)$. On a compact subinterval of the injective sine branch the decoded observation $z_i=\theta_D(x_i)+\arcsin(3-6Y_i)$ is exactly $\theta(y_i)-\eta$. The two offsets may differ between route hypotheses. Assume both have an admissible neighborhood of zero. All probes considered below have true latitudes strictly between the endpoints and in a compact negative-latitude trigger band. The two fixed prime-window means have their paired real-ordinate representation with RH as input. [Common latitude calibration](#native-seam-common-latitude-bias) · [Reference angle calibration](#native-seam-angular-drift)

### Four readings recover the seam

Choose three strictly ordered triggers whose actual latitudes stay below every admissible $t$, and a fourth that stays above every admissible $t$. The first two differences of $z_i$ remove $\eta$ and give the advances on two ordered incoming intervals. Write $J_i(p,b)=\int_{x_i+b}^{x_{i+1}+b}K(\lambda,p)\,d\lambda$ for $i=1,2$. On the trigger band assume the earlier calibration margin $3p^2<2f(\lambda)^2$, with $f(\lambda)=\cos\lambda-1/\sqrt2$ and $K=p/[f\sqrt{f^2-p^2}]$. Then $Q=K_\lambda/K_p$ strictly increases in latitude. The ratio $J_{i,b}/J_{i,p}$ is the $K_p$-weighted average of $Q$ on its interval. It strictly increases from interval one to interval two. Also $J_{1,b}<0$ on the negative band. On a level of $J_1$, the admissible biases form an interval since the two boundary values at the momentum bounds decrease in $b$. Along that level $J_2$ strictly increases in $b$. This recovers $(p,b)$ uniquely on the compact rectangle, and the positive Jacobian determinant gives a Lipschitz inverse there.

Compute $\eta=L_p(x_1+b)-z_1$. Then solve $R_q(x_4+b)=z_4+\eta$ for $q$ using strict monotonicity of the last shooting integral and the known endpoint. If $p\ne q$, the function $L_p-R_q$ has a unique zero because its derivative is $K(\lambda,p)-K(\lambda,q)$ of fixed strict sign. The zero recovers $t$. When $p=q$, the endpoint span forces $p=p_d$ and every subdivision gives the same path.

For errors at most $\epsilon$ in the means, the compact calibration and guarded triggers give $O(\epsilon)$ errors in both offsets and momenta. One can fit the first two differences to the compact image before applying the inverse and clip the last advance to its admissible interval. For a seam deviation of magnitude $d>0$, the opposite signed changes of the two full-leg advances and their bounded shooting derivatives give $|p-q|\ge c d$ for a positive constant $c$. The reconstructed difference of profiles has uniform error $O(\epsilon)$, and the true slope has magnitude bounded below by a positive constant times $d$. For $\epsilon\le c' d$ with small fixed $c'$, the perturbed profiles keep the sign of that slope. Taking the zero clipped to the seam interval gives $O(\epsilon/d)$ seam error.

### Three fixed triggers admit exact ambiguities

Fix any three distinct triggers in the stated negative band and start with bias zero. Choose an open interval of permissible seam positions avoiding all three triggers. If all three are on one side, hold that side's non-direct momentum and both offsets fixed and vary the seam. The remaining momentum is determined by the endpoint span through a strictly increasing shooting advance. This yields different seams and identical observations.

If the triple straddles the seam, vary $b$ and solve the two observations on the same side by first matching their difference and then fitting $\eta$. The remaining observation determines the other momentum by its strictly monotone partial shooting advance. These parameters vary smoothly with $b$ while the triggers stay on their sides. To see that the seam generically varies along this family, evaluate the derivatives at the direct data for the chosen trigger pattern. Set

$$
 I(y)=\int_{\lambda_0}^{y}K_p(\lambda,p_d)\,d\lambda,\qquad
 U(y)=\int_y^{\lambda_2}K_p(\lambda,p_d)\,d\lambda.
$$

At the direct state the two momentum derivatives $p',q'$ along the same-data family depend on the trigger positions and pattern. The derivative of the momentum on the side with two triggers is the negative quotient of the difference of $K(y,p_d)$ by the integral of $K_p$ between those triggers. It is nonzero since $K$ strictly decreases in latitude on the band. The bias derivative at any fixed latitude $t$ of the extended difference $L_p-R_q$ is $p'I(t)+q'U(t)$. Because $I+U$ is constant and $I$ strictly increases, this expression vanishes at most once for the trigger pattern. Choose a permissible $t$ outside that point. Take an arbitrarily small nonzero folded deviation at this $t$. By continuity the bias derivative of the difference stays nonzero, and the latitude derivative is already nonzero at a genuine fold. The simple zero moves as $b$ varies along the same-data family. Small changes preserve the strict side assignments and admissible offsets. Thus even with exact three means, two genuine folded routes can have the same data and different seams. This proves the lower bound for fixed triggers.

The lower bound also covers deterministic adaptive triggers in this band. Feed the strategy the first two exact responses from the zero-offset direct route and fix the third trigger chosen from those responses. Choose an interior seam away from those three trigger positions and, in the mixed case, away from the exceptional seam of the bias derivative. At the direct route the first two decoded responses have nuisance derivative rows $(K(y_i,p_d),-1)$ in $(b,\eta)$. Distinct trigger latitudes give independent rows because $K$ strictly decreases. Repeated triggers give a single condition. A sufficiently small fold at the chosen seam can therefore keep the first two responses exactly equal to the direct ones by adjusting the two offsets. This fold induces the same third trigger. The fixed-triple construction now gives different seams with the same three responses as this fold. Both folds induce the same complete adaptive transcript.

In some placements the ambiguity includes the direct route itself. Take three zero-bias trigger latitudes $y_1<y_2<y_3$ in the same negative band, where $Q(\lambda,p_d)$ strictly increases, and allow all seams in $[y_2,y_3]$. Match the direct data by treating the first two points as incoming and the third as outgoing, with $b$ variable. At zero bias set $u=p'>0$, $v=q'$, and $K_i=K(y_i,p_d)$. Matching the first two gives $u=-(K_2-K_1)/(I(y_2)-I(y_1))$ and $\eta'=K_2+uI(y_2)$. Matching the third gives $vU(y_3)=K_3-\eta'<0$. The first bias coefficient of the extended difference $L_p-R_q$ is $uI+vU$. Its value at $y_2$ is $K_3-K_2+v(U(y_2)-U(y_3))<0$. At $y_3$ it is

$$
 K_3-K_2+u(I(y_3)-I(y_2))=\int_{y_2}^{y_3}(Q(\lambda,p_d)+u)K_p(\lambda,p_d)\,d\lambda>0.
$$

The strict sign follows because $-u$ is the $K_p$-weighted average of $Q$ on $[y_1,y_2]$. The coefficient is strictly increasing, hence has a unique zero inside $(y_2,y_3)$. The perturbed difference divided by $b$ converges uniformly to it. For small nonzero $b$ the unique zero is interior and between $y_2+b$ and $y_3+b$, so the fitted profiles give a genuine broken route with precisely the same three observations as the direct route.

In the two certified asymmetric root brackets, let $w=1/100$ and take $|b|\le w/4$ and seam latitude $t\in[\lambda_1-w/4,\lambda_1+w/4]$ around the native seam $\lambda_1$. The four offsets from $\lambda_1$ can be $-3w,-2w,-w,w$. The alias construction can instead use offsets $-2w,-w/8,w/8$. Interval arithmetic verifies the strict trigger guards, negative latitude and calibration margin for both mountings. These statements keep the endpoints and mounted angular great circle fixed and allow the join latitude and direction to vary within the local monotone route family.

## Five readings with affine latitude calibration {#native-seam-affine-calibration}

**MODEL / ARGUED / CERT.** Allow the actual latitude to be $y=\lambda_1+b+a(x-\lambda_1)$, with unknown gain $a>0$ and shift $b$. The decoded parity observation is $\theta(y)-\eta$ with a common reference offset $\eta$. Keep the known endpoints, movable seam and compact regular domain of the translation model. On either asymmetric mounting take $w=1/200$, $|b|\le w/4$, $9/10\le a\le11/10$, and seam latitude within $w/4$ of $\lambda_1$. Use nominal offsets $-4w,-3w,-2w,-w,2w$. The first four actual triggers lie before the seam, and the fifth lies after it. All lie strictly in the negative-latitude band $Y=\lambda_1+[-24/1000,13/1000]$. Five exact window means recover a genuine seam throughout the guarded calibration box. Four means cannot give uniform exact recovery, even if a deterministic strategy chooses subsequent latitudes from earlier means in this band. The parity-selected prime windows retain the paired real-ordinate representation with RH as input. [Translation and reference offsets](#native-seam-joint-bias)

### Inverting the four incoming observations

Write $A(y,p)=A_{[\lambda_0,y]}(p)$, $K=\partial_y A$, $P=\partial_p K$, $I=\partial_p A$, $G=1/K$ and $H=IG$. Primes denote latitude derivatives. Divide each row of the incoming Jacobian in $(p,b,a,\eta)$ by its positive $K$. It becomes the evaluation of $(H,1,x-\lambda_1,-G)$ at the four actual latitudes. The linear functions of $x$ span the same space as the linear functions of $y$. The certificate proves that $G''$ has fixed nonzero sign and $W=H'''G''-H''G'''>0$ over the whole band and the padded momentum interval. This last expression can be checked without the primitive $I$, since

$$
 W=(P''G+3P'G'+3PG'')G''-(P'G+2PG')G'''.
$$

A combination of $H,G,1,y$ with four distinct zeros would have a second derivative with two zeros. The strict increase of $H''/G''$ forces both coefficients of $H,G$ to vanish. The affine remainder must also vanish. This proves the local inverse and its Jacobian bound. The same interval cells certify $P<80$, $|G''|<8$ and $P'G+2PG'>30$. Hence for all $y,y_i\in Y$,

$$
 H''(y,p)-I(y_i,p)G''(y,p)>30-\frac{37}{1000}\,80\,8>0.
$$

For global uniqueness, fix the four incoming data $r_i$ after subtracting the known initial azimuth. At given $p$ obtain $y_i(p,\eta)$ from $A(y_i,p)=r_i+\eta$. All four inverse latitudes lie in $Y=[L,U]$ exactly on the interval $[A(L,p)-r_1,A(U,p)-r_4]$ of $\eta$. Its length is strictly increasing in $p$ because $P>0$. If two admissible candidate momenta $p_-<p_+$ exist, this interval has positive length throughout the interval between them and the four true trigger values are interior at the two candidates.

Let $F_1=y_3-2y_2+y_1$. At any zero the three points are equally spaced. The derivatives $y_{i,\eta}=G(y_i,p)$ and $y_{i,p}=-H(y_i,p)$ imply that $F_{1,\eta}$ has the strict sign of $G''$ at every zero. Thus for fixed $p$ there is at most one zero. At the two admissible endpoints of $\eta$ the latitudes $y_1=L$ and $y_4=U$ are fixed, respectively. Along such a boundary, at any zero of $F_1$ its $p$-derivative is the second difference of $I(y_i,p)G-H$, with $i=1$ or $i=4$ fixed. The previous curvature bound makes that derivative negative. Therefore each boundary function can cross zero only downwards as $p$ increases. When $G''>0$ the left boundary is negative at $p_-$ and the right boundary positive at $p_+$. These signs persist to the right and left respectively. For $G''<0$ the two roles are interchanged. Hence $F_1=0$ has a unique smooth interior branch $\eta(p)$ from $p_-$ to $p_+$.

Along that branch let $F_2=y_4-2y_3+y_2$. At any zero of $F_2$ all four latitudes are equally spaced. Let $D_1,D_2$ be the second differences on the first and second triples. Implicit differentiation gives

$$
 F_2'=(D_2G)\left(\frac{D_1H}{D_1G}-\frac{D_2H}{D_2G}\right).
$$

The two ratios differ by the four-row independence already proved. Their difference has fixed sign throughout the allowed ordered equally spaced configurations and momentum range by continuity on that connected domain. The sign of $D_2G$ is fixed as well. Thus every zero of $F_2$ along the branch crosses in the same direction, which precludes two candidate momenta. Equal momenta already force equal $\eta$ by uniqueness for $F_1$. Two inverse latitudes then recover $a,b$. The fifth observation fixes the outgoing momentum from the calibrated end. Compactness, global injectivity and the local Jacobian bounds give a Lipschitz inverse for the calibration and momenta. The unique genuine seam has error $O(\epsilon/d)$ for mean errors of size $\epsilon\le c d$ and seam deviation magnitude $d$, using the same slope estimate as in the translation model.

### Four readings can coincide at distinct seams

Fix four distinct trigger latitudes in the certified negative band at nominal calibration. In any open seam interval avoiding these latitudes with all triggers on one side, hold the sampled momentum and calibration parameters fixed while moving the seam. The total angle fixes the other momentum. In a mixed interval use $p,t$ as route parameters and determine the outgoing momentum from the total span. At the direct state $p=p_d$ the derivative column in $p$ has entries $I_i=I(y_i,p_d)$ for incoming triggers and $I(t)U_i/U(t)$ for outgoing triggers, with $U(y)=I(\lambda_2,p_d)-I(y,p_d)$ and $U_i=U(y_i)$. The latter formula follows by differentiating the endpoint constraint.

After division by $K_i$, the three nuisance columns span the samples of $1,y,G$. Their one-dimensional annihilator has alternating nonzero weights from the signed three-row minors, since $G''$ has strict sign. Its value on the normalized route column is affine in $I(t)/U(t)$. In a one-versus-three split one of the two coefficients is a single nonzero term. In a two-versus-two split the incoming coefficient is the sum of the first two weighted values of $H$. If $D_{ijk}$ is the determinant of $(1,y,G)$ on rows $i,j,k$, then

$$
 D_{134}-D_{234}=(y_2-y_1)(G_4-G_3)-(y_4-y_3)(G_2-G_1).
$$

This has the strict sign of $G''$ by the ordered secant slopes. The absolute first weight is therefore smaller than the second. Since $0<H_1<H_2$ on the negative band, the incoming coefficient is nonzero. Thus the combined derivative in $p,b,a,\eta$ is nonsingular except at most one seam in any given mixed interval, as $I(t)/U(t)$ strictly increases. At an interior nonexceptional seam choose a sufficiently small genuine fold. The same derivative stays nonsingular, so the implicit function theorem allows the seam to move while those four parameters keep all four data fixed.

For an adaptive deterministic strategy, feed its first three readings from the nominal direct path to fix its fourth trigger. Choose a nonexceptional seam for these positions. The nuisance derivative for the first three distinct positions has full row rank because the normalized columns are $1,y,G$, with strictly signed curvature of $G$. Repeated positions have the same condition. Adjust the nuisance parameters so a small genuine fold at the chosen seam preserves these first readings exactly. The fourth trigger is unchanged. The fixed-design construction at this fold gives a second fold with a different seam and the same complete transcript. All variables stay inside their admissible neighborhoods.

## Prime-window information with unknown latitude and angle calibration {#native-seam-calibration-information}

**MODEL / ARGUED.** Fix one asymmetric mounting, and use the guarded negative-latitude band of the exact reconstruction. The calibrated endpoints and the direct momentum $p_d$ are known. At nominal latitude $x$ write $k(x)=K(x,p_d)$ and $I(x)=\int_{\lambda_0}^x K_p(v,p_d)\,dv$. The scaled coordinate $s(x)=I(x)/I(\lambda_2)$ makes the first-order angular signal of a folded route $d\sigma H_{s(x)}(t)$, with $d$ the unsigned seam deviation, $\sigma\in\{-1,1\}$ and $H_s(t)=s/t$ for $s\le t$ and $(1-s)/(1-t)$ for $s\ge t$. The allowed seam coordinates form a compact interior interval $T\subset(0,1)$. Let $X$ be a compact interval of sample latitudes in the calibrated band containing the guarded design used below. The prime-two window label follows the calibrated binary parity law and has its paired real-ordinate reading with RH as input. [Guarded affine reconstruction](#native-seam-affine-calibration) · [Prime-window experiment](#native-seam-parity-design)

The nuisance score vector for latitude translation and angular offset is $g(x)=(1,k(x))$. With unknown affine gain it is $g(x)=(1,k(x),(x-\lambda_1)k(x))$. Indeed the shift at $x$ is $b+(a-1)(x-\lambda_1)$, and its first-order azimuth effect is $k(x)$ times that shift. The reference drift adds a constant. Use $m=\dim\operatorname{span}g$, so $m=2$ or $3$.

### Exact local information with adaptive latitude choices

For a probability design $\mu$ on $X$, let

$$
 E(\mu)=\min_{t\in T}\inf_{c\in\mathbb R^m}
  \int_X\bigl(H_{s(x)}(t)-c\cdot g(x)\bigr)^2\,d\mu(x),
 \qquad V=\max_\mu E(\mu).
$$

Consider a local experiment in which the calibration coefficients under either hypothesis have Euclidean norm at most $r_d$, with $d=o(r_d)$ and $r_d=o(\sqrt d)$. The coefficients are measured relative to nominal calibration and signs can be absorbed into $c$. The optimal worst-case direct-to-folded transcript relative entropy divided by $Nd^2$ tends to $V/18$ as $d\to0$, uniformly over positive integer budgets $N$. The optimization permits randomized adaptive latitude and reference choices. The radius assumptions describe the experiment in which the full nuisance tangent space is accessible. A fixed coefficient constraint at scale $d$ instead gives a constrained approximation problem.

At the quadrature reference, the difference of probabilities between the folded and direct hypothesis is

$$
 -\frac16\bigl(d\sigma H_{s(x)}(t)+g(x)\cdot(\beta_B-\beta_D)+o(d)\bigr).
$$

The $o(d)$ is uniform in $x,t,\sigma$ and the allowed calibration. The smooth direct angle contributes a Taylor remainder $O(r_d^2)$. The first-order tent as a function of the sample latitude is uniformly Lipschitz on the compact seam interval, so evaluation at the displaced trigger costs $O(dr_d)$. The same estimate holds at a seam crossing because the tent is continuous there. The remaining geometric error is $O(d^2)$ and the sine Taylor remainder is $O((r_d+d)^3)$. Both probabilities tend uniformly to $1/2$. Consequently their Bernoulli relative entropy is $(2+o(1))$ times the square of the probability difference, by Taylor's formula on a compact interior probability range. Independent draws from any fixed $\mu$ with the quadrature reference give a lower bound of $E(\mu)/18+o(1)$: the square root of the projected squared residual changes by at most the $L^2(\mu)$ norm of the uniform $o(1)$ angle remainder after division by $d$. The design maximum exists since the infimum of continuous linear functionals of $\mu$ is upper semicontinuous on the compact space of probability designs.

For the upper bound on an adaptive policy, first fix the nominal direct calibration. Its transcript law determines one expected empirical measure $\mu_{N,d}$ of sample latitudes for the whole policy. Choose a fixed full-rank design $\mu_0$ with Gram matrix $\int gg^{\mathsf T}\,d\mu_0\succeq g_0\,\mathrm{Id}$, $g_0>0$. For any $0<\kappa<1$ optimize the residual under the mixed design $(1-\kappa)\mu_{N,d}+\kappa\mu_0$. The fitted projection has norm at most one because $|H|\le1$. Therefore its coefficient norm is at most $(\kappa g_0)^{-1/2}$. Choose its worst seam and this fitted coefficient for the folded hypothesis, using an actual offset of size $d$ times the coefficient. It lies within the allowed radius for small $d$ at fixed $\kappa$. Its residual against $\mu_{N,d}$ has squared norm at most $V/(1-\kappa)$. For any chosen reference the angular Fisher information is at most $1/9$. The chain rule under the fixed direct transcript law gives a normalized relative entropy at most $V/[18(1-\kappa)]+O_\kappa(d)$. The remainder is uniform in the policy and budget because the chosen coefficients are bounded. Taking $d\to0$ and then $\kappa\to0$ gives the adaptive upper bound.

### Positive information and optimal placement

The guarded incoming design uses $m+1$ latitudes on the incoming side of every allowed seam. There $H_{s(x)}(t)=I(x)/I(\lambda(t))$, where $\lambda(t)$ is the seam latitude in the scaled coordinate. The previous calibration Jacobians show that the sampled $I$ column together with the nuisance columns is independent. Thus a contrast $w_i$ on these latitudes can annihilate all nuisance columns and satisfy $\sum_i w_i I(x_i)=1$. For positive sampling masses $p_i$, the exact projected squared residual on this support is

$$
 \frac{1}{I(\lambda(t))^2\sum_i w_i^2/p_i}.
$$

The weighted orthogonal complement of the nuisance values is one-dimensional, spanned by $(w_i/p_i)_i$. Cauchy–Schwarz shows that $p_i=|w_i|/\sum_j|w_j|$ minimizes the denominator. These masses simultaneously optimize all seams for that support. All weights are nonzero by independence of any $m$ nuisance rows. On the whole compact interval of incoming-only latitudes the same separation of variables gives a closed design characterization using the uniform approximation of $I(x)$ by the nuisance space.

More generally, for one known seam the exact value is

$$
 V_t=\bigl(\min_c\|H_{s(\cdot)}(t)-c\cdot g\|_\infty\bigr)^2.
$$

The pointwise uniform fit gives the upper bound. The uniform minimizer exists because evaluating on a full-rank set bounds its coefficients on each sublevel set. At its extreme residual points, zero belongs to the convex hull of the signed nuisance vectors. Otherwise a strict separating hyperplane yields a perturbation improving the uniform error, by continuity and compactness. Carathéodory's theorem gives a probability design on at most $m+1$ extreme points. Its residual is orthogonal to the nuisance columns and has constant squared size $V_t$ on the support, giving the reverse bound. The nuisance space, after division by $k$, is spanned by $(1,1/k)$ or $(1,x-\lambda_1,1/k)$. Strict monotonicity of $1/k$ or the certified strict sign of its second derivative makes every $m$ rows independent. When the uniform error is positive the design has $m+1$ rows and their residual signs alternate by the signs of the signed minors. An interior seam gives positive error since its tent has a nonzero slope jump. The full guarded design gives positivity uniformly even when all its samples are before the seam.

For the movable seam one can approximate $V$ with certified error by finite linear programs. Restrict $\|c\|_2\le B$ and call the resulting maximum $V_B$. The full-rank mixture with mass $\kappa$ shows $V\ge(1-\kappa)V_B$ for $B\ge(\kappa g_0)^{-1/2}$, since the minimizing projection of the mixture has coefficient norm at most $B$. Thus $0\le V_B-V\le\kappa$. Put covering grids on $X,T$ and the coefficient ball, with radii $h_X,h_T,h_C$. On the sample grid maximize $z$ over probability masses, with one linear constraint $z\le\sum_i p_i(H_{s(x_i)}(t)-c\cdot g(x_i))^2$ per grid pair $(t,c)$. If $M=\sup_X\|g\|_2$, and $L_X,L_T,L_g$ are Lipschitz bounds for the tent in $x,t$ and for $g$ in $x$, the finite optimum differs from $V_B$ by at most

$$
 2(1+BM)\bigl((L_X+BL_g)h_X+L_T h_T+M h_C\bigr).
$$

Indeed moving each sample to a nearest grid point changes each squared residual by at most the sample part of that bound. Moving the minimizing seam and coefficients to grid points changes it by at most the other part. The bounds are uniform. Mixing the computed design with mass $\kappa$ on $\mu_0$ makes its coefficient truncation exact. Its unrestricted value is at least $(1-\kappa)$ times its grid value minus the opponent grid error. This gives a design and a value certificate with arbitrarily small prescribed error.

### Finite-bit discrimination

For the full guarded calibration boxes, the $m+1$ incoming means already separate the direct and folded routes. Their inverse gives the incoming momentum with a uniform Lipschitz constant. Its gap from $p_d$ is at least a constant times $d$, by the bounded derivative of the full incoming shooting advance. The two sets of mean vectors are therefore at distance at least a constant times $d$. Repeating the guarded trials at each latitude and choosing the nearest set of means gives both errors at most $\varepsilon$ with $O(d^{-2}\log(1/\varepsilon))$ labels by Hoeffding's inequality and a union bound. This uses three incoming latitudes for translation and four for affine calibration. Those counts concern discrimination. Recovering the seam latitude uses the additional outgoing measurement.

Any adaptive policy has the matching order lower bound for $0<\varepsilon\le1/8$. Match the two calibrations at nominal values and take one allowed folded route. Its angular difference from the direct route at each latitude is at most $d$. For every reference the probability gap is at most $d/6$, and both probabilities belong to $[1/3,2/3]$. The one-trial relative entropy is at most $d^2/8$ by the Bernoulli chi-square bound. The chain rule and binary data processing then require $Nd^2/8\ge(1-2\varepsilon)\log((1-\varepsilon)/\varepsilon)$.

With at most $m$ exact-mean queries, even a deterministic adaptive strategy can have an exact direct/fold ambiguity. Fix its nominal direct transcript and choose an interior seam avoiding those queried positions. At the direct route the derivatives of the decoded angles in the nuisance parameters have full row rank at the distinct latitudes by the independent-row property above. Repeated latitudes give the same angle condition. The implicit function theorem keeps all those angles exactly fixed for a sufficiently small genuine fold by adjusting the nuisance coefficients. The alternative then presents the same means and induces the same triggers. Thus $m+1$ locations suffice for finite-sample discrimination and the lower count holds in the exact-mean trigger experiment just specified.
