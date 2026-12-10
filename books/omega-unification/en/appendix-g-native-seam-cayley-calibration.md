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
