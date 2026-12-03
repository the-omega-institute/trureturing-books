# Hopf Resolution with Axial Calibration Error

[Independent calibration errors and a shared axial drift](appendix-a-native-frame-return-tests.md#frame-ou-native-independent-and-shared-calibration)

## Aperture threshold for unoriented Hopf readouts {#ou-unoriented-hopf-half-turn-stabilizer}

For the readout protocol, see [Aperture threshold for unoriented Hopf readouts](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-unoriented-hopf-layer).

`ARGUED` Fix two nonparallel unit imaginary axes $n,m$. The endpoint spinor lies on the known polar layer $q=\cos c+u\sin c$, where $0<c<\pi/2$ and $\lVert u\rVert=1$. The instrument reports the unoriented lines spanned by $qn\bar q$ and $qm\bar q$, with both axis labels retained. The readout is injective on the entire layer exactly when $c<\pi/4$.

If $q,r$ give the same reports, conjugation by $\bar q r$ preserves both input lines. A nonidentity spatial rotation with angle other than $\pi$ has only one real invariant line, so distinct endpoints can differ only by a half-turn. A half-turn fixes vectors on its axis and reverses vectors in the perpendicular plane. For nonorthogonal $n,m$, its axis must lie along $n\times m$. For orthogonal $n,m$, its axis can lie along $n$, $m$, or $n\times m$. The identity rotation has spinor lifts $\pm1$, and the fixed positive real part excludes $r=-q$.

For any allowed unit half-turn axis $w$, we have $r=\pm qw$. Since $\operatorname{Re}(qw)=-\sin c\,(u\cdot w)$, a choice of sign puts $r$ on the same layer exactly when $|u\cdot w|=\cot c$. There is no solution for $c<\pi/4$. At equality take $u=w$, and for $c>\pi/4$ take $u$ on a cone satisfying the equation. Both cases give distinct endpoints on the same layer with identical reports. For two equal orthogonal arc legs with $\cos c=\cos^2 a$, the first ambiguous leg angle is $a=\arccos(2^{-1/4})$.

A third labeled unoriented axis can remove all these ambiguities. For example, take $n=(1,0,0)$, $m=(1,1,0)/\sqrt2$, and third axis $(1,1,1)/\sqrt3$. The half-turn about the common normal to the first two axes sends the third axis to a different line. With three mutually orthogonal axes, a half-turn about any coordinate axis still preserves all three lines. [Half-turn classification and aperture derivation for unoriented readouts](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7285708663)

## Exact native resolution under a small axial calibration error {#ou-native-cayley-balance-sensitivity}

`ARGUED` The two nominal rotations are the identity and the half-turn about $i$. Keep cap radii $r_1=\alpha-t$ and $r_2=\pi-\alpha-t$, and let the second center vary through all signed axial shifts in $[-\varepsilon,\varepsilon]$. Use two native transverse probes $j,k$. This calibration interval arises from $|\log R|\le\eta$ by $\varepsilon=\pi\tanh\eta$ in the same-clock S-arc comparison. For a nontrivial zeta zero, the [frozen critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) gives $R=1$ and calibrates the nominal half-turn. [Calibration and the enlarged-ball bound](https://github.com/the-omega-institute/trureturing-books/pull/4940)

Let $B=\cos(r_2/2)$, $h=\sin r_1$, $K=\cos r_1$, $\kappa=1+1/\sqrt2$, and $u=\varepsilon/2$. Let $a_+(b)$ be the positive root of $2ba-h=(1-b^2-a^2)/\sqrt2$, and put

$$
\mathcal B(b)=\frac{K+2b^2-1+\kappa[1-b^2-a_+(b)^2]}{\sqrt2}.
$$

For each nominal $(\alpha,t)=(\pi/4,t_0)$ with $t_0>t_*$, there is a neighborhood in the admissible parameters and small nonnegative $\varepsilon$ where the exact distance over all laboratory frames is $\mathcal B(b_\varepsilon)$. Here $b_\varepsilon$ is the root near $B$ of

$$
b_\varepsilon\cos u+a_+(b_\varepsilon)\sin u=B.
$$

The optimal frame has azimuth $\pi/4$ about $i$. It uses an axial first lift and the second lift at the balance root. On the cap boundary one can put $a=B\sin u+a'\cos u$ and $b=B\cos u-a'\sin u$. The positive solution near the nominal $a_+$ then solves

$$
(1/\sqrt2-\sin(2u))(a')^2+2B\cos(2u)a'
+B^2\sin(2u)-h-(1-B^2)/\sqrt2=0.
$$

### The actual union and its boundary minimizers {#ou-native-cayley-balance-union}

Near a positive nominal balance witness the real and axial lift components satisfy $b>a>0$. The center at axial offset $2s$ has unit lift $-\sin s+i\cos s$. Over $|s|\le u$ the largest absolute inner product with the lift is $b\cos u+a\sin u$ for small $u$. This uses $u<\arctan(a/b)$ in the chosen neighborhood. Hence local feasibility is exactly $b\cos u+a\sin u\ge B$. All sign-related witnesses follow by common conjugation. Compactness places nearby minimizing pairs for the diagonal frame in these neighborhoods, since the admissible sets converge to the nominal caps.

The first-lift replacement keeps $b$ fixed and increases $a$ to preserve the signed difference of the imaginary parts of the squared real-axial coordinates. This preserves the new cap inequality and maintains positive transverse mass. The same strict ratio $a/b>\tan(r_1/2)$ makes the planar objective weakly decrease. At $r_1=0$ the first lift already is the identity. After this replacement the first lift is axial.

At fixed $b$, the transverse phase optimum decreases with $a$ up to $a_+(b)$ and increases after it near the witness. Its balanced value increases with $b$, while $b\cos u+a_+(b)\sin u$ also increases for small $u$. Thus for $b\ge b_\varepsilon$ the best value occurs at the first feasible balance root. For $b<b_\varepsilon$, the least feasible $a$ is $(B-b\cos u)/\sin u>a_+(b)$. The unbalanced value there is $(K+b^2-a^2+2ba-h)/\sqrt2$, whose derivative along the cap boundary is $\sqrt2[(a+b)-(b-a)\cot u]<0$ for small positive $u$. This recovers the same minimum from the other side. The axial entries remain strictly slack at the balance witness.

At the nominal parameters the frame at azimuth $\pi/4$ with one axial line is the unique maximizer up to signs and row permutations. Varying the second lift's real coordinate and squared transverse phase equalizes the three active entries under a frame perturbation. With the cap equation enforced, their two independent equality equations have nominal Jacobian rows $(0,2S)$ and $(L'-H',0)$, where $S=1-B^2-a_+(B)^2$ and $L'>0>H'$ are the real-coordinate derivatives. The Jacobian remains nonsingular. The first-order lab rotation functional has nonzero transverse part and a strictly positive axial component at the nominal witness. Quarter turns about $i$ and the half-turn about $j$ preserve the union and generate an orbit giving strict linear decrease for every nonzero small rotation of the frame. These inequalities persist for small $\varepsilon$. Compactness confines all maximizing frames to this neighborhood up to signed permutations, proving the exact aligned optimum. [Nominal frame uniqueness and witness derivatives](https://github.com/the-omega-institute/trureturing-books/pull/4921)

### Error sensitivities and the branch boundary {#ou-native-cayley-balance-switch}

At fixed nominal caps, $b_\varepsilon'|_{0^+}=-a_+(B)/2$. The enlarged spherical ball instead has boundary component $b_{\rm en}=\cos((r_2+\varepsilon)/2)$ and derivative $-\sqrt{1-B^2}/2$. Since $\mathcal B'(B)>0$, both distances decrease. The exact gap between them begins as

$$
\frac{\mathcal B'(B)}{2}\left[\sqrt{1-B^2}-a_+(B)\right]\varepsilon+O(\varepsilon^2).
$$

The coefficient is positive because the balance witness has positive transverse mass. In the variable $\eta$, the right derivative is multiplied by $\pi$. The ratio of the actual decrease rate to the enlarged-ball rate is $a_+(B)/\sqrt{1-B^2}=\sqrt{1-S/(1-B^2)}$.

Near the nominal tie $(\pi/4,t_*)$, there are two types of nominal minimizing pair. The balanced neighborhoods give the same $\mathcal B(b_\varepsilon)$. In the axial neighborhoods the effective angle and gap of the enlarged balls are $\alpha-u$ and $t-u$. The antisymmetric projection estimate gives every pair in those neighborhoods a box distance of at least $G_\varepsilon=2\sin(t-u)\cos(\alpha-u-\pi/4)$ in the aligned frame. Both signed geodesic pairs belong to the true union because the second axial endpoint of each lies in an extreme shifted ball. In every laboratory frame at least one of these pairs has box distance at most $G_\varepsilon$, by the two geodesic tangent-line comparison at the effective parameters. Together with the signed balance-witness orbit, this gives the exact optimum $\min(G_\varepsilon,\mathcal B(b_\varepsilon))$ near the tie. [Local projection and pointwise geodesic witness bounds](https://github.com/the-omega-institute/trureturing-books/pull/4906)

Put $\Delta_0=\mathcal B(B)-G_0$ and $C_0=\sqrt{1-B^2}$. At the central angle, $\Delta_0=S(1-f)/\sqrt2$ with $f=2B/(C_0+a_+(B))$. At the tie write $a=a_+(B)=2B-C_0$. Along the nominal gap coordinate at fixed $\alpha=\pi/4$, $B_t=C_0/2$, $(C_0)_t=-B/2$, and $h_t=-K$. Differentiating the balance equation gives

$$
a_t=\frac{-K-(2a+\sqrt2 B)C_0/2}{2B+\sqrt2 a},\qquad
f_t=\frac{C_0+B/2-a_t}{2B}>0,\qquad
\partial_t\Delta_0=-Sf_t/\sqrt2.
$$

The switch slopes in $\varepsilon$ for the union and the enlarged ball are $(\cos t_*-a\mathcal B'(B)/2)/(-\partial_t\Delta_0)$ and $(\cos t_*-C_0\mathcal B'(B)/2)/(-\partial_t\Delta_0)$, respectively. To evaluate them, obtain $\tan(t_*/2)$ as the positive root of $(\sqrt2+1)y^2+2(\sqrt2-1)y+1-\sqrt2=0$. Use $B=\sqrt{(1-h)/2}$, $C_0=\sqrt{(1+h)/2}$, and $a_+'(B)=-(\sqrt2 a+B)/(\sqrt2 B+a)$ to compute $\mathcal B'(B)$ at fixed $h,K$. Outward rational intervals enclose the two slopes in $(1.18637,1.18638)$ and $(0.73750,0.73751)$. Their difference is positive by the first-order distance gap above. [Nominal switch curve](https://github.com/the-omega-institute/trureturing-books/pull/4906)

### Height dependence of the Cayley projection {#ou-native-cayley-critical-offset}

For $z=1/2+x+\mathrm{i}T$ with $T>0$ and $|x|\le1/2$, use $R=|(z-1)/z|$. Use the signed center displacement $\delta\phi=-\pi x/(T^2+x^2+1/4)$ in the chosen axis orientation. At known height, the angular error gain near the critical line is $(T^2+1/4)/\pi$ for the inverse. For an unknown height, a nonzero offset can admit a continuum of $(T,x)$ pairs. [Critical-line calibration and its inverse](ch03-s04-poisson-preparations-and-clock-readouts.md)

For $0<\theta=|\delta\phi|\le\pi/2$, the half-turn report and one displaced report have clean box distance $\sin\theta$ in the native axes. The two symmetric displacements have distance $2\sin\theta$. Their closed common-radius error boxes first intersect at radii $\sin\theta/2$ and $\sin\theta$, respectively. For fixed nonzero $x$ both scales decay as $T^{-2}$. For the zero inputs the same arithmetic theorem gives $x=0$, yielding the reference half-turn exactly under this calibration.

## Hopf overlap at a fixed pole and a shared gate {#ou-shared-gate-fixed-pole}

When both arms always receive the same address, we can also compare directed pointers. Take the unit spins $q_1,q_2$ of the [two waist routes](appendix-g-waist-spin-calibration.md#waist-coherent-address-fringes). Take left and right half-unit gates $l,r$, each with real part $+1/2$. Apply $Q_a=lq_a\bar r$ on both routes. Start with one pure quaternion $n=xi+yj+zk$ and read the real inner product $A_n(l,r)$ of the two pointers $Q_a n\bar Q_a$.

::: {.theorem #thm-ou-shared-gate-hopf-right-parity title="Shared-gate Hopf overlap by right-address parity" lean="D5/S3/Geometry/UnitQuaternions/PairedHopfRightParity.paired_hopf_right_parity"}
Let $\kappa=(180^2-19^2)/181^2$ and let $e$ be the product of the three signs of the right address. For every real vector $n$ and every address, the reading is $A_n(l,r)=\kappa\|n\|^2+(1-\kappa)t_e$, where $t_{+1}=y^2$ and $t_{-1}=z^2$.
The reading is constant across all addresses exactly when $y=z$ or $y=-z$. The mean over independent uniform left and right addresses is $\kappa\|n\|^2+(1-\kappa)(y^2+z^2)/2$.
:::

::: proof
Each of the planes $y=z$ and $y=-z$ cuts the unit sphere in a great circle. Choosing a pole on either circle gives the same overlap for every gate address. The inner product cancels the left rotation shared by the two pointers. Since $q_1=q_2(180+19i)/181$, the cosine of their relative rotation is $\kappa$. Pulling the pole back by the right gate gives a squared projection onto the $i$-axis of $y^2$ for positive parity and $z^2$ for negative parity. At $n=j$ the reading therefore switches between $1$ and $\kappa$, while at $n=i$ both address classes give $\kappa$. The full proof is checked by the Lean kernel.
:::

## Mixed axial calibration and the switch of the closest pair {#ou-native-mixed-axial-calibration}

`ARGUED` Keep the native probes $j,k$ and the two rotation-angle balls of radii $r_1=\alpha-t$ and $r_2=\pi-\alpha-t$ about $I$ and the half-turn about $i$. Add a shared axial offset $s\in[-e,e]$ and independent offsets of magnitude at most $2v,2u$ to the respective centers. For a fixed $s$ the common rotation carries the comparison into a frame whose azimuth is shifted by $-s$. [One-center and shared calibration](https://github.com/the-omega-institute/trureturing-books/pull/4975)

### Exact mixed-error distance near the nominal switch {#ou-native-mixed-axial-distance}

Write $c=\cos\phi$, $s_\phi=\sin\phi$, $U=c+s_\phi$, $C=c-s_\phi$, $h=\sin(r_1+2v)$, $K=\cos(r_1+2v)$, and $B=\cos(r_2/2)$. Set $S=1-b^2-a^2$, $m(b)=K+2b^2-1$, $p=m(b)+S$, and $q=2ba-h$. Near the central nominal balanced pair, the real and axial coordinates $a,b$ are the unique simultaneous solution near their nominal values of

$$
qU=(1+C)S+m(b)C,\qquad b\cos u+a\sin u=B.
$$

Let $F(t,u,v,e)=p s_\phi+q c$ at $\phi=\pi/4-e$, with the dependence on $\alpha$ understood. For small budgets and near the nominal tie, the exact optimal distance is the smaller of $F(t,u,v,e)$ and

$$
G=2\sin(t-u-v)\cos\bigl(|\alpha+v-u-\pi/4|+e\bigr).
$$

The diagonal frame attains the optimum. At each fixed nominal strict balanced gap the distance is locally $F(t,u,v,e)$. At strict geodesic gaps it is locally $G$ for $t>u+v$, including arbitrarily small positive gaps. For $t\le u+v$ the independent unions already meet on the axis for every common offset.

Enlarge the first cap to radius $r_1+2v$ for the lower bound. Its relevant axial endpoints remain attainable with independent shifts when constructing upper-bound witnesses. Near the positive nominal balance, the true second cap condition is $b\cos u+a\sin u\ge B$. At fixed signed $q$ and $b$, replacing the first lift by its axial endpoint increases $a$ and preserves this cap condition. The replacement decreases both positive planar components and the smallest available transverse-square radius. The optimized phase objective is nondecreasing in all three, so it cannot increase under the replacement.

At fixed $b$, the planar objective decreases with $a$ to its balance root and then increases. The balanced value increases with $b$, and the root first becomes feasible at the simultaneous solution above. Below that feasible axial component, the least feasible real coordinate is $(B-b\cos u)/\sin u$. Along this cap boundary the derivative of the planar maximum is $2(b s_\phi+a c)-2(bc-a s_\phi)\cot u<0$ for sufficiently small positive $u$. The boundary segment from a local feasible point to the simultaneous root remains local by monotonicity of the boundary coordinate. The axial readout terms stay slack. Reflection exchanges azimuths $\phi$ and $\pi/2-\phi$, so the increasing balanced value in the positive branch takes its robust minimum at an extreme drift.

At the extreme drift, varying the second lift's real coordinate and transverse-square phase equalizes the three active report entries. The cap equation keeps this witness feasible and has a persistent Jacobian for equalization. Conjugation by the axial quarter-turn and by a transverse half-turn carries these witnesses to the signed derivative orbit, reversing the drift at the other extreme. The orbit gives uniform strict linear decrease away from the nominal diagonal frame, and compactness confines the maximizing frames to its signed-permutation neighborhoods.

For the axial witnesses, the two enlarged caps have effective parameters $\alpha+v-u,t-u-v$. Both nearest signed axial pairs are feasible in the true unions. The antisymmetric projection gives the diagonal lower bound in their neighborhoods, and the projective triangle argument gives their upper bound in every frame. As the nominal gap tends to zero, the two native reports reconstruct the rotation, so coalescing reports force a common contact of the two nominal balls. Their radii sum to the half-turn distance, and equality in that triangle inequality leaves precisely the two axial contacts. The same local projection then covers arbitrarily small positive effective gaps. [Nominal contact geometry and frame comparison](https://github.com/the-omega-institute/trureturing-books/pull/4940)

### Cancelling the first-order motion of the switch {#ou-native-mixed-axial-cancellation}

At $\alpha=\pi/4$ let $t_*$ be the nominal switch gap in $(\pi/6,\pi/4)$ and denote the independent angular slopes by $\lambda_1=(1+t_c'(\pi/4))/2$ and $\lambda_2\in(1.18637,1.18638)$. The mixed switch expands as

$$
t_{\rm mix}=t_*+2\lambda_1v+2\lambda_2u-\cos(\pi/8)e+O((u+v+e)^2).
$$

The balanced branch is smooth as a continuation in the budgets. The geodesic cosine contributes no term of degree one at zero, and the gap derivative of the nominal balanced-minus-geodesic difference is strictly negative. The coefficients therefore follow from the single-budget switches. [Independent and common switch slopes](https://github.com/the-omega-institute/trureturing-books/pull/4975)

Write $D=F-2\sin(t-u-v)\cos e\cos(v-u)$, and let $T_{\rm sm}$ be the nearby smooth root of $D=0$. The exact geodesic angle yields an additional term $2\sin(t-u-v)\sin e\,|\sin(v-u)|$ in the balanced-minus-geodesic difference. Dividing this term by the absolute gap derivative gives

$$
t_{\rm mix}=T_{\rm sm}+\frac{2\sin t_*}{-D_t(t_*,0)}e|v-u|+O((u+v+e)^3).
$$

The remainder is uniform through $u=v$. The different quadratics on the two sides preclude one quadratic Taylor polynomial for $t_{\rm mix}$, even in the nonnegative budgets.

On the first-order cancellation plane put $e_{\rm lin}=(2\lambda_1 v+2\lambda_2 u)/\cos(\pi/8)$. For $u\ge v$, the remaining homogeneous quadratic is $Q(u,v)=A u^2+C_2 uv+Jv^2$, with

$$
A\in(9.68052,9.68053),\qquad C_2\in(-10.75212,-10.75211),\qquad
J\in(-3.55420,-3.55419).
$$

For $v\ge u$, the coefficients in the same order lie in $(-1.15645,-1.15644)$, $(-2.31290,-2.31289)$, and $(-1.15645,-1.15644)$. The unique positive zero direction is at $v/u\in(0.72607,0.72608)$. Below the zero direction the second-order switch motion is positive. Above it the motion is negative.

One can reproduce the enclosures by scaling the budgets by $\tau$ at fixed $t=t_*$. Write $a=a_0+\tau a_1+\tau^2a_2+O(\tau^3)$ and obtain $b=B-\tau a_0u+\tau^2(Bu^2/2-a_1u)+O(\tau^3)$. In the balance equation the coefficients multiplying $a_1$ in degree one and $a_2$ in degree two are both $2\sqrt2B+2a_0$. Substitute into $F$. If $F_2$ is its degree-two coefficient, the smooth quadratic is $[F_2+\sin t_*((u+v)^2+e^2+(v-u)^2)]/(-D_t(t_*,0))$. Evaluating at $(u,v)=(1,0),(0,1),(1,1)$ recovers the smooth quadratic coefficients. Adding the absolute-value term gives the two displayed enclosures.

For small nonzero independent budgets, there is a unique small positive shared drift that keeps the switch exactly at $t_*$. At $e=0$, the balanced-minus-geodesic difference at $t_*$ is positive to first order and decreases strictly with $e$ near zero. The small root satisfies $e=e_{\rm lin}+Q(u,v)/\cos(\pi/8)+O((u+v)^3)$. Thus the signed quadratic shift also gives the direction of the correction to the shared drift prescribed by the linear rule.

## How many endpoint labels change the midpoint measurement? {#ou-native-midpoint-endpoint-labels}

Keep the exact endpoint $g$ at the decoder and stay in the intermediate error interval. The instrument receives the nominal midpoint line and a deterministic label of $g$. Its bounded-error report law is common to both orders. For each parity and each label, keep only the compatible endpoint coordinates with that label in [the vector radius program](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#ou-native-midpoint-shared-law). Sum the resulting information over the two parities and all labels. The instrument may choose separate allocations for different labels and parities.

Let $V(B)$ be the sum of the two parity contributions from a subset $B$ of endpoints assigned one label. For each set $S$ and label count $k$, let $F_k(S)$ be the least total over partitions into $k$ nonempty classes. With $F_1(S)=V(S)$, take the minimum of $V(B)+F_{k-1}(S\setminus B)$ over classes $B$ that contain the first endpoint of $S$ and leave at least $k-1$ endpoints. Every partition has exactly one such class containing the first endpoint. Increasing the label budget can only lower the minimum because the instrument may use the same report law in both parts of a split.

For the six registered prime weights the strict bounds are

| Labels | Lower bound | Upper bound |
| --- | ---: | ---: |
| $1$ | $1.4719980967778$ | $1.4719980967781$ |
| $2$ | $1.1026084199944$ | $1.1026084199948$ |
| $3$ | $0.9234322009796$ | $0.9234322009800$ |
| $4$ | $0.9223200791665$ | $0.9223200791669$ |
| $5$ | $0.9220014522555$ | $0.9220014522559$ |

For the interval calculation, enclose each subset's information at rational midpoint weights using the outward edge-length bounds. Evaluate the partition recurrence separately on the lower and upper bounds. Apply the uniform contrast perturbation bound once to the resulting interval, since it applies to every partition and its allowable instruments.

Five labels reach the exact-endpoint minimum. Number the endpoints in the order represented by

$$
\begin{gathered}
k,\ j,\ i,\ 1-i-j-k,\ 1-i-j+k,\ 1-i+j-k,\\
1-i+j+k,\ 1+i-j-k,\ 1+i-j+k,\ 1+i+j-k,\ 1+i+j+k,\ 1 .
\end{gathered}
$$

starting at zero. Here $i,j,k$ in the list are the quaternion units. Order the four midpoint corners cyclically, starting with the lexicographically first sign word and using the earlier neighboring word as corner $1$. In negative midpoint parity, the instrument can use the common scalar-optimal matching $\{03,12\}$ for $\{0,1,7,10\}$ and $\{01,23\}$ for $\{2,4\}$. The remaining endpoints $5$ and $11$ each use their individual optimum. In positive parity the same two matchings apply to $\{0,1,6\}$ and $\{2,8\}$, with individual optima for $3,9,11$.

For these matching claims, put $|x_i-x_j|/2$ at both ends of each matched edge for the scalar contrast $x$. The two disjoint edge constraints alone give the resulting radius lower bound. The unused edge constraints hold throughout the weight box. The matched gaps have fixed sign there, so the unused constraints reduce to affine inequalities and can be checked at the 64 box vertices. Each pair of endpoints in different classes within one parity has a shared-law information minimum exceeding the sum of its individual minima by more than $0.000318$. Apply the two-coordinate radius calculation and the same outward enclosures to all 45 such pairs. This covers any larger class containing one of those pairs, since every other endpoint contributes at least its individual optimum.

The five global classes $\{0,1,6,7,10\}$, $\{2,4,8\}$, $\{3,5\}$, $\{9\}$, and $\{11\}$ therefore attain the exact-endpoint minimum. Each class intersects each parity in a subset that can use a common optimal allocation. The positive-parity endpoints $0,2,3,9,11$ are pairwise incompatible, so four labels cannot attain that minimum. These bounds describe leading order information under the registered preparation, with the upstream remainder under frozen classical RH.
