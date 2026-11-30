# 3.4.1.1.3 Native Directions and Loop Calibration

Which rotations can a finite gate family probe, and what can a closed path measure? The sections below connect the accessible directions and elapsed time to geometric phase, curvature and signed spectral readings.

## 3.4.1.1.3.1 Which directions can the native gates test? {#calibration-ou-four-leg-native-axes}

`ARGUED` There is a sharp angular bandwidth for this six-direction blind spot. At each signed axis $p$ choose a native left frame translation carrying $i$ to $p$, translating the same two-gate comparison. Divide its measured limiting coefficient by the reference value $(1+\sqrt5)/4$. Left translation preserves the reference connection, so the resulting reading is $\kappa(p)$. If the curvature multiplier on the sphere is the restriction of a polynomial of degree at most three, then the mean of these six readings is exactly one. Indeed inversion symmetry kills each monomial of odd total degree both on the sphere and at the six points. The mixed quadratic moments vanish and each coordinate square has mean $1/3$ for both averages. The global curvature integral fixes the spherical mean. At least one normalized reading is therefore at least one. Degree four is the first polynomial degree at which all six can vanish, as realized by [the curvature multiplier in the Hopf construction](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-four-leg-hopf-phase).

With continuously adjustable left frame rotations one can sample uniformly over the entire sphere, at the cost of expanding the allowed frame controls. For any smooth multiplier the mean normalized signed reading then equals one and its mean square equals $1+\operatorname{Var}(\kappa)$. Thus the reference constant-curvature value gives the least possible mean-square phase coefficient. Equality forces $\kappa=1$ everywhere by continuity. On the simply connected base sphere two circle connections with the same curvature differ by the pullback of an exact one-form, so all their closed-path phases agree. These conclusions refer to the connection and this family of relative path readings.

One native gate also gives a closed-path test without distinguishing a direct and a broken route. Start at $q=w+ri$ with $0<r<1$ and $w=\sqrt{1-r^2}$. Repeat gate $30030$ three times. Its conjugation sends $i$ to $j$, $j$ to $k$ and $k$ to $i$. Join successive preparations by short great-circle arcs as before. The three leg angles are the same $a=\arccos(1-r^2)$. On closing the loop the terms linear in the imaginary positions telescope with the same $a/\sin a$ factor. Of the three oriented cross products, only that for $j$ followed by $k$ contributes to the $i$ component. Hence the reference connection integral is exactly

$$
J=-r^2a/\sin a=-a\tan(a/2).
$$

The reverse circuit, obtained by repeating gate $1$, gives $-J$. Each circuit restores every initial spinor as a gate action. Their elapsed logarithmic time on this preparation is the same $3T(a)$, while their relative horizontal phases differ whenever $0<a<\pi/2$. Selecting either orientation with equal probability cancels the mean signed sine and keeps the cosine loss $1-\cos J>0$. The readout uses the specified short arcs, the reference Hopf connection and the retained orientation or the stated random mixture.

The six Hopf directions actually contain the limiting centers of **every** shrinking right corner built from two single native instructions, including unequal legs and arbitrary real input spinors. Let $q_1=g_1q$, $q_2=g_2q_1$ with $g_j(q)=L_jqR_j^{-1}$. Denote the two positive chord lengths by $\delta_1,\delta_2$, and suppose the short geodesic legs meet at a right angle. If $3\delta_1+\delta_2<1/\sqrt3$, there is a lift $q_*$ of a proper cube rotation, fixing the input under both programmed gates in the sense $g_1q_*=g_2q_*=q_*$, for which

$$
\operatorname{dist}_{S^3}(q,q_*)\leq\arcsin(2\delta_1+\delta_2).
$$

To see this, take the unit imaginary axes of each right and left trigram. Conjugation by $q$ takes the first right axis within $2\delta_1/\sqrt3$ of its left partner. For the second pair use $|g_2q-q|\leq2\delta_1+\delta_2$ and the same conversion factor $2/\sqrt3$. The left and right axis dot products then differ by less than $2/3$, so they coincide on the grid $\{-1,-1/3,1/3,1\}$. Parallel pairs would make the second gate identical to the first or its inverse. Repeating a native gate of order dividing three gives equal leg and endpoint overlaps $s$, incompatible with $s=s^2$ for a short positive right corner. Its inverse returns to the start, also incompatible with a short positive right corner. For either nonparallel dot product the $24$ proper cube rotations act freely and transitively on the $24$ ordered axis pairs with that dot product. The unique matching rotation has a lift fixing both instructions.

For the relative rotation of angle $\theta\in[0,\pi]$ between $q$ and this cube frame, at least one of the two right axes has sine of its angle to the rotation axis at least $1/\sqrt3$. Indeed the largest eigenvalue of the sum of the two axis projectors is $1+1/3$. The larger displacement of the axes is therefore at least $2\sin(\theta/2)/\sqrt3$. The preceding error bounds give $\sin(\theta/2)\leq2\delta_1+\delta_2$. Choose the closer of the two lifts to obtain the stated distance. Its Hopf image is a signed coordinate axis, and all six directions occur by native frame translation. A smooth connection flat near these six directions thus makes the relative Hopf phase exactly trivial for every sufficiently small native right corner against its direct short arc. The conclusion here covers arbitrary preparations of two single gates and uses the specified geodesic interpolation.

`ARGUED` Suppose each leg may execute a native word of arbitrary length, and join the initial and final spinors of each word by the shorter great-circle arc. The limiting Hopf directions of shrinking right corners are still precisely the six signed coordinate directions above. Let $\delta_1,\delta_2$ be the positive Euclidean chord lengths and $q_1$ the common corner. If $\delta_1+\delta_2<1/2$, some lift $q_*$ of a proper cube rotation is fixed by both words and satisfies

$$
\operatorname{dist}_{S^3}(q_1,q_*)\le
\arcsin\!\left(\sqrt{1+1/\sqrt3}\,\max(\delta_1,\delta_2)\right).
$$

Write each word as $LqR^{-1}$ with Hurwitz units $L,R$. The two words displace the common corner by exactly $\delta_1,\delta_2$, respectively, since the first word acts isometrically. Hence $|q_1R_j\bar q_1-L_j|=\delta_j$. Their half-integral real parts differ by less than $1/2$ and so agree. Choose simultaneous signs to make the real part nonnegative. Positive legs exclude the identity. The remaining unit imaginary axes are signed coordinate axes or body diagonals, with imaginary parts of length $1$ or $\sqrt3/2$, respectively. The misalignment of each matched pair of unit axes is at most $2\delta_j/\sqrt3$.

The dot product of the two right axes differs from that of the left axes by less than $1/\sqrt3$. At fixed ordered axis types the possible dot products are spaced at least $2/3$ apart, so they agree. Parallel axes have the same type and give repeated or inverse actions. Inverse actions and repeated half-turns return to the start. Repeating an order-three action gives the same overlap $s$ on all three edges, while a right corner requires $s=s^2$, impossible for short positive legs. For each remaining ordered type and dot product the oriented axis pairs form one orbit of size $24$ under the proper cube rotations. One rotation therefore matches both pairs exactly. Take its nearer lift $q_*$. For nonparallel axes the absolute dot product is at most $1/\sqrt3$. The sine of the angle from the relative rotation axis to at least one of them is at least $\sqrt{(1-1/\sqrt3)/2}$. The axis displacement formula gives the stated bound. The single-gate preparations already attain all six directions.

`CERT` Recording the gates inside a word can reveal an intermediate vertex far from the limiting center. In the native right-corner preparation tending to $1$, insert three copies of gate $30$ before the first leg. With $L=(1+i+j+k)/2$, this gate acts by $q\mapsto LqL$. Since $L^3=-1$, the three insertions compose to the identity on every input. After the first insertion the spinor tends to $L^2$, at chord distance $\sqrt3$ from $1$, and its fixed-axis Hopf direction tends to $k$ from an initial limiting direction $i$. Computing transport gate by gate therefore requires the internal instructions and their arcs.

[Integer squares and spinor reconstruction](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md).

- <a id="ou-right-corner-coordinate-height"></a>[Right-angle bounds and readings on a rational square](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#square-ou-right-corner-coordinate-height)
- <a id="ou-native-integer-square-observers"></a>[Timing and transport on an integer square](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#square-ou-native-integer-square-observers)
- <a id="ou-native-square-reflection"></a>[Two preparations with the same square readouts](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#square-ou-native-square-reflection)
- <a id="ou-native-square-single-gate"></a>[A single gate to distinguish the reflected preparations](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#square-ou-native-square-single-gate)
- <a id="ou-native-return-tomography"></a>[Reconstructing a spinor with labeled gates](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#square-ou-native-return-tomography)

## Calibrating the constant-speed S-arc {#ou-native-s-arc-calibration}

`MODEL` For the constant-speed S-arc of §38.18 of *Quantum Geometry*, the [calibrated relative fiber transport](ch03-s04-poisson-preparations-and-clock-readouts.md) has a known axis $i$. As the interior split varies, $q=e^{-i\Phi}$ covers $0<\Phi<F_R=2\pi R^2/(1+R^2)$ strictly monotonically at fixed radius $R>0$. Native self-return measurements can then use fewer addresses. Conjugation by $q$ rotates the transverse plane through $-2\Phi$. Direct substitution in the gate formula gives

$$
4b_{30030}-3=\cos(2\Phi),\qquad
4b_{6006}-3=\sin(2\Phi).
$$

Here both right triples are $+++$. The two left triples are $+++$ and $++-$.

`ARGUED` One fixed address suffices for every interior split exactly when $0<R\leq1/\sqrt3$. Indeed the cosine is strictly decreasing on the observed interval if $2F_R\leq\pi$. For every address the transverse parts of the sign triples are either parallel or perpendicular, so each individual return is a constant plus a signed multiple of only the cosine or only the sine. Neither is injective on an interval of length greater than $\pi$. For $1/\sqrt3<R\leq1$ precisely two addresses suffice, using the displayed pair. For $R>1$, even all labeled native returns agree at some two distinct splits because their fiber angles differ by $\pi$. Under the Cayley radius calibration $R=|(\rho-1)/\rho|$, classical RH places every nontrivial zero at the boundary $R=1$. The two addresses there determine each interior split, while opposite endpoint limits have the same pair of readings.

`ARGUED` How can the opposite endpoint limits at the RH-calibrated radius be distinguished in the presence of noise? Write $a=R^2$, $x=1-2p$. Both inner half-disk fluxes have the same radical $\sqrt{(1+a)(1+ax^2)}$. Subtracting them gives the closed phase and its derivative

$$
\Phi_R(p)=\frac{\pi a}{1+a}+\frac{\pi a x}{\sqrt{(1+a)(1+ax^2)}},
\qquad
-\Phi'_R(p)=\frac{2\pi a}{\sqrt{1+a}(1+ax^2)^{3/2}}.
$$

For an unwrapped phase put $y=(\Phi_R-\pi a/(1+a))\sqrt{1+a}/(\pi a)$. Then $x=y/\sqrt{1-ay^2}$ and $p=(1-x)/2$.

Suppose the apparatus can reproduce the same fraction $p$ in a second chart of known radius $0<R<1$. The two native quadratures there give $U_R(p)=e^{2i\Phi_R(p)}$. For any two fractions in the closed interval, the chord has the uniform lower bound

$$
|U_R(p)-U_R(p')|\geq \frac{2\sin F_R}{1+a}|p-p'|.
$$

Indeed the smallest phase slope is $2\pi a/(1+a)^2$, and $\sin z/z\geq\sin F_R/F_R$ for $0\leq z\leq F_R<\pi$. In particular $R=1/\sqrt3$ gives opposite endpoint vectors and a lower bound of $3/2$ times the fraction difference. If each of two candidates fits the same measured quadrature vector within Euclidean error $\varepsilon$, their fractions differ by at most $4\varepsilon/3$ at this radius. The quadrature vector uses $4b-3$ for each gate reading.

Even a single extra return at a sufficiently small radius gives a global linear error bound. Use address $6006$, the sine quadrature. If $0<R<1/\sqrt7$, the minimum of $|db_{6006}/dp|$ is exactly $\pi a\cos(2F_R)/(1+a)^2>0$, attained at $p=0$. Here the derivative of the phase has smallest magnitude at both endpoints, and the cosine factor is smallest at $p=0$. At $R=1/\sqrt7$ this derivative vanishes at one endpoint. For larger radii the sine channel has an interior turning point, while the cosine channel always has zero endpoint slope. Since every single gate reads just one quadrature, $1/\sqrt7$ is the sharp upper threshold for a single native return to have a uniform Lipschitz inverse on the closed split interval. The auxiliary radius is an additional experimental control.

In fact $R=1/\sqrt3$ is the unique radius maximizing the worst-case chord gain over the whole closed split interval. Its exact bound is $|U_R(p)-U_R(p')|\geq2|p-p'|$. Consequently two candidates each fitting the same normalized quadrature vector within $\varepsilon$ differ in fraction by at most $\varepsilon$.

To obtain the sharp constant write $h=|p-p'|$ and $\Delta=|\Phi_R(p)-\Phi_R(p')|$. At this radius the total phase range is $\pi/2$, and its slope magnitude lies between $m=3\pi/8$ and $M=\pi/\sqrt3$. For $0\leq h\leq1/2$, monotonicity of sine and its concavity on this range give $\sin\Delta\geq\sin(mh)\geq 2h\sin(m/2)\geq h$. For $1/2\leq h\leq1$, put $u=1-h$. On the two omitted portions of the split interval the total phase change is at most $Mu$. Hence $\sin\Delta\geq\cos(Mu)\geq1-M^2u^2/2\geq1-u=h$, using $M<2$. The chord is $2\sin\Delta$, and the two endpoints attain equality. At every radius the endpoint chord is at most $2$. For $R<1$ it attains $2$ only at $F_R=\pi/2$, and for $R\geq1$ the closed interval has a repeated phase. This optimum assumes equal Euclidean weighting of the two calibrated quadratures.

`MODEL` At the RH-calibrated radius $R=1$, a signed external spinor reference gives another way to distinguish the endpoints without changing the chart. On the continuous lift $q=e^{-i\Phi}$ use the signed AXIOM-Ω comparison with $1$ and the native address $6006$. In calibrated coordinates these report $Y=(2\kappa(q,1)-1,\,4b_{6006}-3)=(\cos\Phi,\sin2\Phi)$. The first component distinguishes the lifts at opposite ends of the split interval. The second retains a nonzero slope there.

For all $p,p'\in[0,1]$ this pair satisfies $\|Y(p)-Y(p')\|\geq|p-p'|/2$. Indeed put $m=(\Phi+\Phi')/2$ and $d=|\Phi-\Phi'|/2$. The two differences have absolute values $2\sin m\sin d$ and $4|\cos2m|\cos d\sin d$. If $\sin m\geq1/2$ the first is at least $\sin d$. Otherwise $d\leq\min(m,\pi-m)$ gives $\cos d\geq\sqrt3/2$ and $|\cos2m|\geq1/2$, so the second is at least $\sin d$. Finally $2\sin d\geq2|\Phi-\Phi'|/\pi\geq|p-p'|$, because $|\Phi'_1|\geq\pi/2$. This gives the claimed uniform inverse bound.

A single fixed signed spinor reference cannot give a Lipschitz inverse on the full interval at $R=1$. Its reading is a constant plus a sinusoid of $\Phi$ on an interval of length $\pi$. The derivative vanishes somewhere on the closed interval, or the reading is constant. The two-observation construction uses the signed lift as additional physical data. Every native self-return gives the same reading on the two endpoint lifts.

### Recovering the radius from complementary splits {#ou-complementary-s-arc-scales}

`MODEL` One can also estimate an unknown base radius without knowing the split. At each controlled scale multiply the two quadrature phases for complementary fractions $p$ and $1-p$. Use $a=R^2>0$ and multiply the squared radius by a known $s>0$. In the preceding $U$ convention the product is $W_s(a)=\exp[2\pi i f_s(a)]$, where $f_s(a)=2sa/(1+sa)$. It depends only on the radius. Here one observation is a complete complex product at a specified scale.

`ARGUED` Exactly three fixed scales suffice to determine every positive finite $a$, and two suffice if the second scale is chosen after reading the first. To see what two fixed scales miss, absorb the first into the choice of unit and write the other as $s\ne1$. Two radii squared $a<b$ have the same first product exactly when $f_1(b)-f_1(a)=1$, since the strictly increasing function takes values in $(0,2)$. This gives $0<a<1$ and $b=(1+3a)/(1-a)$. At the second scale equality likewise requires $2s(b-a)=(1+sa)(1+sb)$. Combining the two equations gives $(s-1)(1-sab)=0$. For every $s\ne1$ there is exactly one colliding unordered pair, since $a(1+3a)/(1-a)$ increases from zero to infinity. Its smaller member solves $3sa^2+(s+1)a-1=0$.

A third distinct scale cannot satisfy the same product condition for this pair. Conversely the first exact reading gives at most two candidates. If they are $a,b$, selecting any new scale other than $1/(ab)$ and the first unit scale distinguishes them. The lower bounds follow from the exhibited collisions. These counts apply when the instrument keeps the complex complementary product at each scale. After estimating $R$, a further chart of effective radius below $1/\sqrt7$ permits stable single-address recovery of the shared fraction.

The second adaptive scale can place the two exact first-round candidates at opposite points of the detector circle. For a colliding pair $0<a<1<b$, their ratio satisfies $b/a\geq9$, with equality at $a=1/3,b=3$. Indeed $b-9a=(1-3a)^2/(1-a)$. The lifted difference at scale $s$ is

$$
D_s=\frac{2s(b-a)}{(1+sa)(1+sb)}.
$$

It is zero at $s=0$ and equals one at $s=1$. Setting $D_s=1/2$ gives $ab s^2+(5a-3b)s+1=0$. The root between zero and one is $s=2/[3b-5a+\sqrt{(3b-5a)^2-4ab}]$. At this scale the two products have chord distance $2$, the maximum possible. This choice assumes the candidate values from the first reading are known exactly.

Under adversarial absolute errors, no finite adaptive sequence of finite positive scales gives a uniform inverse over all $a>0$. Fix any error bound $\varepsilon>0$. Follow the proposed protocol on a record consisting entirely of unit products. This selects a finite list of scales. At each of them both $W_s(a)\to1$ as $a\downarrow0$ and $W_s(a)\to1$ as $a\to\infty$. Thus the very same record is within $\varepsilon$ of the predictions for arbitrarily small and arbitrarily large radii. The argument allows each scale to depend on all the earlier recorded products. On a specified compact subinterval of $a>0$, three distinct fixed scales do have a uniformly continuous inverse, by exact injectivity and compactness.

### What is preserved after repeated S-arcs? {#ou-s-arc-repeated-observations}

`ARGUED` Which equal-arrival S-arcs have the same labeled frame returns as the outer semicircle? Use the same endpoint calibration for both and compare their relative fiber multiplier $e^{-i\Phi_R(p)}$ with the identity. The complete labeled return data have root-mean-square difference $|\sin\Phi_R(p)|/\sqrt8$. In one traversal with $0<p<1$ the difference can vanish only at $\Phi_R=\pi$, since $0<\Phi_R<F_R<2\pi$. This occurs for exactly one fraction if $a=R^2>1$, namely

$$
p_*=\frac12\left[1-\frac1{\sqrt{a(a^2+a-1)}}\right].
$$

For $a\leq1$ the difference is positive at every interior split. The formula follows by inverting the unwrapped phase at $\pi$. At $a\downarrow1$ the unique fraction satisfies $p_*=a-1+O((a-1)^2)$. Thus classical RH with the Cayley calibration gives equal traversal times and distinct projective transport for every nondegenerate single S-arc comparison.

If the apparatus composes the common-basepoint comparison $m$ times before reading out, its relative multiplier is $e^{-im\Phi_R(p)}$. The number of interior fractions with identity projective transport is exactly $\lceil 2ma/(1+a)\rceil-1$, obtained by counting $0<k<mF_R/\pi$ at $\Phi_R=k\pi/m$. At $R=1$ this gives $m-1$ such fractions. For several positive repetition counts let $d$ be their greatest common divisor. All of their return comparisons coincide with the identity precisely when $d\Phi_R/\pi$ is an integer, by Bézout's identity. In particular two coprime counts remove the extra coincidences created by repetition. This calculation assumes the same split in each traversal and composition of the fiber multipliers without resetting the phase.

How stable is the recovery of a one-loop transverse phase if it is observed only after repeated traversals? Let $z,w$ be unit complex phases from two candidate paths. For consecutive positive repetition counts $m,m+1$ the sharp global chord inequality is

$$
|z-w|\leq 2\cos\!\left(\frac{\pi}{2m+1}\right)
\max\bigl(|z^m-w^m|,\ |z^{m+1}-w^{m+1}|\bigr).
$$

For two and three traversals the factor is $(1+\sqrt5)/2$. The bound concerns the unit-circle phase and can be combined with a calibrated lower chord bound when a fraction is inferred from it.

For the proof put $x=\tfrac12|\arg(z\bar w)|\in[0,\pi/2]$. Each chord is twice the corresponding absolute sine. The case $m=1$ follows directly from the first reading and is sharp for $z=-w$. For $m\geq2$ put $v=\pi/(2m+1)$. If $x\leq v$, then $\sin(mx)\geq\sin x$. If $v\leq x\leq2v$, then $mx\in[mv,\pi-v]$ gives $\sin(mx)\geq\sin v$, and $\sin x\leq\sin(2v)$. Finally, for $2v\leq x\leq\pi/2$ at least one of $mx,(m+1)x$ has distance at least $x/2$ from $\pi\mathbb Z$, by the triangle inequality on the circle of period $\pi$. Hence the larger absolute sine is at least $\sin(x/2)$ and the ratio is at most $2\cos(x/2)\leq2\cos v$. At $x=2v$ the two absolute sines both equal $\sin v$, giving equality. Thus increasing the repetition count preserves a uniform factor below two even though one repetition count by itself admits exact coincidences.

### Arithmetic probes on a projective phase {#ou-projective-periodic-harmonics}

`ARGUED` Which arithmetic probe is a well-defined function of the projective transport phase? Write $F(t)=\mathbb E e^{it\Gamma}$ for the full centered Poisson distribution of signed zero ordinates, with positive weight at each ordinate. Under classical RH, $|F(t)|<1$ at every fixed $t\ne0$. To see this take $x=e^{|t|}>1$. Landau's fixed-$x$ explicit formula gives

$$
\sum_{0<\gamma\leq T}e^{i|t|\gamma}
=-\frac{\Lambda(x)T}{2\pi\sqrt x}+O_x(\log T),
$$

since $\rho=1/2+i\gamma$. Here $\Lambda(x)$ vanishes except at integer prime powers. Division by the positive-ordinate count $N(T)\sim T\log T/(2\pi)$ makes the mean tend to zero. The phases therefore cannot all agree. With strictly positive Poisson weights, equality in the complex triangle inequality would require precisely that agreement. The fixed-frequency formula is equation (1) in [Gonek's paper](https://www.sas.rochester.edu/mth/people/faculty/gonek-steve/assets/pdf/8-landau-form.pdf).

`MODEL` In an apparatus that retains only $e^{2i\Phi}$, angles $\Phi$ and $\Phi+\pi$ give the same input. The proposed gain $F(2\kappa\Phi)$ with $\kappa>0$ assigns them different readings already at $\Phi=0$, since $F(0)=1$ and $|F(2\pi\kappa)|<1$. It requires an unwrapped phase or a branch convention. A coupling to the measured chord gives the loss $1-\Re F(2\kappa|\sin\Phi|)$. This is a function of the projective observation, and it vanishes exactly at $\Phi\in\pi\mathbb Z$. For $\Phi=n\pi+h$ with $h\to0$, its leading loss is $A_{\rm P}\kappa|h|\log(1/|h|)$ by the paired-zero cusp. Thus the chord-coupled probe tests the same equality as the projective transport and has a calculable short-angle response.

`MODEL` A different coupling implements the arithmetic phase directly as integer harmonics of the measured circle. Put $\theta=2\Phi$, $Y=\kappa\Gamma$ and write $Y=n+r$, with $n=\lfloor Y\rfloor$ and $0\leq r<1$. Conditional on the sampled ordinate, read the harmonic $N=n$ with probability $1-r$ and $N=n+1$ with probability $r$. This uses only $(e^{i\theta})^N$. Its phase response $H(\theta)=\mathbb E e^{iN\theta}$ is $2\pi$-periodic with nonnegative Fourier weights $\Pr(N=j)=\mathbb E(1-|Y-j|)_+$, where $u_+=\max(u,0)$.

`ARGUED` This is the unique conditional integer law of minimum squared error among those with mean $Y$. Fix the ordinate. The expectation of $(N-n)(N-n-1)$ is nonnegative and gives $\mathbb E[(N-Y)^2\mid Y]\geq r(1-r)$. Equality forces support on the two adjacent integers, and the mean fixes their probabilities. Taylor's remainder for the exponential, with the conditional linear term canceled, gives the distribution-free bounds

$$
|H(\theta)-F(\kappa\theta)|
\leq \tfrac12\theta^2\,\mathbb E[r(1-r)]
\leq\theta^2/8 .
$$

This conditional argument only uses the bounded rounding error. Thus the new circular response retains the full-spectrum short-angle loss with leading coefficient $A_{\rm P}\kappa/2$ multiplying $|\theta|\log(1/|\theta|)$.

At least one positive-weight ordinate has $Y$ nonintegral, since otherwise $F(2\pi\kappa)$ would equal one. Its two neighboring integer modes both have positive weights. Hence $|H(\theta)|=1$ holds exactly at $\theta\in2\pi\mathbb Z$, by equality in the triangle inequality. With this particular unbiased calibration, the periodic arithmetic detector has the same exact identity test as projective transport. Minimum conditional variance singles out the interpolation only within the specified class of integer-valued readouts.

The neighboring modes also certify finite-resolution separation on the whole measured circle. Write $p_j=\Pr(N=j)$ and $B_1=\sum_j p_jp_{j+1}>0$. Expanding the squared visibility into pairs of modes gives

$$
1-|H(\theta)|^2
=\sum_{j,k}p_jp_k[1-\cos((j-k)\theta)]
\geq B_1|e^{i\theta}-1|^2 .
$$

Every term is nonnegative, and the ordered pairs at distance one alone give the lower bound. The coefficient is observable through $B_1=(2\pi)^{-1}\int_0^{2\pi}|H(\theta)|^2\cos\theta\,d\theta$. Thus a squared-visibility loss of at most $\varepsilon$ puts the projective chord within $\sqrt{\varepsilon/B_1}$ of identity. A finite-band preparation retains the same type of bound whenever it keeps a pair of neighboring positive weights, using its own normalized $B_1$.

The first correction introduced by the interpolation is also measurable. The bounded conditional rounding error gives

$$
\lim_{\theta\to0}\frac{H(\theta)-F(\kappa\theta)}{\theta^2}
=-\tfrac12\,\mathbb E[r(1-r)],\qquad
\mathbb E[r(1-r)]=\tfrac16-\frac1{\pi^2}\sum_{j\geq1}\frac{\Re F(2\pi j\kappa)}{j^2}.
$$

For the limit, factor out the unit phasor $e^{iY\theta}$ inside each conditional expectation, then use the preceding quadratic bound and dominated convergence. The second identity is the absolutely convergent Fourier series of $r(1-r)$, extended periodically from $[0,1]$. Truncating the series after $J$ terms gives absolute error at most $1/(\pi^2J)$ in the variance. These relations use the positive Poisson law without requiring a finite second moment for its ordinates.

`MODEL` How does the periodic arithmetic probe compose when a path is split at a junction? Keep the same sampled $Y=n+r$ and write $h_Y(x)=e^{inx}(1-r+re^{ix})$. If both legs use the same rounded integer, the conditional transfer is $h_Y(x+y)$. Independent rounding on the two legs instead gives $h_Y(x)h_Y(y)$. Their exact difference is

$$
h_Y(x+y)-h_Y(x)h_Y(y)
=r(1-r)e^{in(x+y)}(1-e^{ix})(1-e^{iy}).
$$

The difference can thus be tested on a closed out-and-back path with phase increments $x,-x$. With one integer kept through the return its visibility is one. Rounding independently on the two legs while keeping the ordinate gives conditional visibility $1-4r(1-r)\sin^2(x/2)$.

`ARGUED` Repeat this path $m$ times. Keep the ordinate through the experiment and refresh only the rounding on every leg. If $x\to0$ and $mx^2\to\lambda>0$, the mean visibility tends to $\mathbb E e^{-\lambda r(1-r)}$ by bounded convergence. If instead the ordinate and rounding are both redrawn independently on every leg, the visibility is $|H(x)|^{2m}$. Its single-pair loss is asymptotic to $A_{\rm P}\kappa |x|\log(1/|x|)$ for the centered RH preparation. Thus on the preceding quadratic scale it tends to zero. On the finer scale $m|x|\log(1/|x|)\to\lambda$ the latter visibility tends to $e^{-A_{\rm P}\kappa\lambda}$, while the protocol refreshing only the rounding tends to one. The geometric path closes exactly in each case. These different readouts test which random choice persists through the junction.

### From a single phase axis to arbitrary frame rotations {#ou-periodic-so3-extension}

For the comparison of one turn with two, start with the [native words and constant-speed clock](#ou-native-orthogonal-turn-clock), then apply the [spinor-sphere right-angle criterion](#ou-native-halfturn-spinor-corner) to a particular input. When the two legs have different observers, the [cost of coupling their axis laws](#ou-axis-law-transport) quantifies the residual loss.

`ARGUED` Let an axis probe have response $H(\theta)=\sum_{j\in\mathbb Z}p_j e^{ij\theta}$ with nonnegative weights summing to one. When can these same readings describe rotations about every axis through a continuous, conjugation-invariant positive-definite function $K$ on $SO(3)$? Positive definiteness requires the matrix with entries $K(A_i^{-1}A_j)$ to be positive semidefinite for every finite list of frame rotations. The extension exists exactly when

$$
p_{-j}=p_j,\qquad p_j\geq p_{j+1}\quad(j\geq0).
$$

When it exists it is unique, since every rotation is conjugate to one on the calibrated axis.

Indeed a normalized central positive-definite function on a compact group is a probability mixture of normalized irreducible characters. The integer-spin $\ell$ character of $SO(3)$ restricted to one axis is $\chi_\ell(\theta)=\sum_{j=-\ell}^{\ell}e^{ij\theta}$. These are the compact-group character expansion and the rotation character formula, respectively. [Compact-group expansion, Proposition 4.1](https://www.jstage.jst.go.jp/article/jmath/60/4/60_4_1187/_pdf) · [Rotation characters, equation (1.2.1)](https://math.berkeley.edu/~fengt/249C_2017.pdf)

If $w_\ell$ is the mixture weight of $\chi_\ell/(2\ell+1)$, the axis weights are $p_j=\sum_{\ell\geq|j|}w_\ell/(2\ell+1)$. Conversely set $w_\ell=(2\ell+1)(p_\ell-p_{\ell+1})$. Under the displayed conditions these are nonnegative, the axis sum telescopes back to each $p_j$, and summing over $j$ gives total mixture weight one. For the rounded paired-zero law of the preceding experiment, let $\gamma_1$ be the least positive ordinate. Whenever $\kappa\gamma_1\geq1$, the sampled integer has $p_0=0$ and some nonzero mode has positive weight. This axis calibration consequently has no central positive-definite extension at that gain. An apparatus retaining an oriented reference axis can still implement its circle response.

`MODEL` An isotropic preparation can instead use the rounded harmonic to select a whole angular momentum multiplet. Sample the signed ordinate, perform the preceding unbiased rounding of $Y=\kappa\Gamma$ to $N$, and set $L=|N|$. Give the $2L+1$ magnetic modes equal weights. A frame rotation of principal angle $\theta$ then has response

$$
K(\theta)=\mathbb E\!\left[\frac{1}{2L+1}\sum_{j=-L}^{L}\cos(j\theta)\right].
$$

This is central and positive definite by its character mixture. With $c=\mathbb E[\mathbf1_{\{L\geq1\}}/(2L+1)]>0$, the terms $j=\pm1$ alone give $1-K(\theta)\geq2c(1-\cos\theta)$. The relative return of two arbitrary frame transports therefore gives unit response precisely when the transported rotations agree.

`ARGUED` The isotropic coupling changes the short-angle coefficient of the paired-zero projection. Put $\operatorname{sinc}(x)=\sin(x)/x$, with value one at zero. The normalized character is $\operatorname{sinc}((L+1/2)\theta)/\operatorname{sinc}(\theta/2)$. Since $|L+1/2-|Y||\leq3/2$ and $\operatorname{sinc}(x)=\int_0^1\cos(ux)\,du$ is Lipschitz, the numerator after averaging differs from $\int_0^1\Re F(\kappa u\theta)\,du$ by $O(|\theta|)$. The denominator is $1+O(\theta^2)$. Integrating the paired-zero cusp gives

$$
1-K(\theta)\sim \frac{A_{\rm P}\kappa}{4}\,|\theta|\log(1/|\theta|).
$$

Indeed $\int_0^1u\,du=1/2$ and $u\log(1/u)$ is integrable. Compared at the same gain, the equiweighted multiplet gives half the axial coefficient. Doubling $\kappa$ in this multiplet preparation matches the axial leading coefficient. The complete rotation response still depends on which preparation is used.

`ARGUED` Which observation can distinguish doing two frame transports in opposite orders? Let $A,B$ be rotations through principal angles $a,b$ about axes with angle $\beta$. The two products $AB$ and $BA$ are conjugate, so every central spectrometer gives $K(AB)=K(BA)$ when each arm is read on its own. Comparing the arms in a common frame instead samples $K((BA)^{-1}AB)$. Put

$$
h=\sin(a/2)\sin(b/2)|\sin\beta|,\qquad
\Theta=2\arccos|1-2h^2|.
$$

Then $\Theta$ is the principal angle of the relative rotation. Indeed the real part of the commutator of the unit quaternion lifts is $1-2|\operatorname{Im}q_A\times\operatorname{Im}q_B|^2$. One way to see this is that $q_Aq_B-q_Bq_A$ has imaginary part twice this cross product and scalar part zero. Its squared norm is twice one minus the scalar product of the two unit outputs. Passing to the projective rotation takes the absolute value of that scalar product.

The isotropic multiplet has $K(\Theta)=1$ exactly when $h=0$ or $h=1$. The first case is a trivial leg or parallel axes. The second requires two half-turns about orthogonal axes. Their projective transports commute, while the signed lifts in opposite orders differ by sign, as $ij=k$ and $ji=-k$ illustrate. At a fixed nonparallel axis angle and with both leg angles shrinking, $\Theta\sim ab|\sin\beta|$. The measured loss is then asymptotic to $(A_{\rm P}\kappa/4)\,ab|\sin\beta|\log[1/(ab|\sin\beta|)]$. This calculation uses an arm comparison before taking the central readout and the specified paired-zero isotropic preparation.

`MODEL` Compare applying a rotation and its inverse with two ways of changing the frame. With one fixed conjugating frame both actions cancel exactly. Now conjugate the two specified rotations independently by uniform rotations of space, keeping the same sampled integer spin $L$. The two applied rotations then have independently randomized axes. Write $u_\ell=\chi_\ell/(2\ell+1)$. Averaging the matrix of the conjugated first action in spin $\ell$ gives $u_\ell(\theta)I$, since it commutes with every rotation and has the trace of the original action. Independence and the same calculation for the inverse give mean return $B(\theta)=\mathbb E[u_L(\theta)^2]$. A third protocol multiplies two scalar one-leg readouts with independently drawn sectors, giving $K(\theta)^2$.

`ARGUED` The two randomized protocols have distinct cusp coefficients. In the shared sector the squared normalized character differs by $O(|\theta|)$, uniformly in the ordinate and rounding, from $\operatorname{sinc}(|Y|\theta)^2$. Let $U,V$ be independent uniform variables on $[-1,1]$. Then $\operatorname{sinc}(x)^2=\mathbb E\cos((U+V)x)$. Their sum has density $(2-|w|)/4$ on $[-2,2]$ and $\mathbb E|U+V|=2/3$. Integration of the axial cusp gives

$$
1-B(\theta)\sim \frac{A_{\rm P}\kappa}{3}|\theta|\log(1/|\theta|),\qquad
1-K(\theta)^2\sim \frac{A_{\rm P}\kappa}{2}|\theta|\log(1/|\theta|).
$$

The coefficient is zero for the original common-frame cancellation. Thus the three coefficients distinguish the specified protocols within this full-spectrum RH model. Independent frame conjugations generally change the product of the applied rotations, whereas independent sector sampling changes the averaging rule for the observations.

`MODEL` Replace the uniform spatial conjugations by uniform native tetrahedral frame changes, implemented as words of bilateral Hurwitz gates. Start with an axis along $i$ and conjugate the forward and inverse rotations independently. Each oriented axis is uniform on the six signed coordinate axes. For a common sampled spin sector the resulting average is

$$
B_{\rm T}(\theta)=\tfrac16+\tfrac16K(2\theta)+\tfrac23K(\psi),\qquad
\psi=2\arccos(\cos^2(\theta/2)).
$$

Here $K(2\theta)$ denotes the value on the rotation through that angle, using its periodic extension. Of the axis pairs, probability $1/6$ gives the same direction and exact cancellation, $1/6$ gives opposite directions, and $2/3$ gives orthogonal directions. In the last case the quaternion product has scalar part $\cos^2(\theta/2)$. Since $\psi\sim\sqrt2|\theta|$, the cusp coefficient of $1-B_{\rm T}$ is $A_{\rm P}\kappa(1+2\sqrt2)/12$. This differs from the coefficient $A_{\rm P}\kappa/3$ for uniform spatial conjugations, even though both axis distributions have second moment $I/3$.

There is an exact finite-angle test as well. At $\theta=\pi$ the three unoriented coordinate half-turns are equiprobable. Within a fixed spin $\ell$, put $v=(-1)^\ell/(2\ell+1)=u_\ell(\pi)$. The native mean is $1/3+2v/3$ and the uniform spatial mean is $v^2$. Their difference is $(1-v)(1+3v)/3$. It vanishes at $\ell=0,1$ and is positive at every $\ell\geq2$. In particular the spin-two readings are $7/15$ and $1/25$. For the full rounded zero law positive mass occurs at spins at least two, so this half-turn test separates the two randomized-frame procedures.

`ARGUED` The native and continuous frame distributions agree in a different refinement experiment. Draw the spin $\ell$ once for the whole run, apply $m$ forward and inverse pairs with fresh independent frame conjugations on every leg, and read the normalized trace at the very end. For the six native signed axes a single averaged action in this sector is

$$
T_\ell(\theta)=\tfrac13\sum_{j=1}^3\cos(\theta J_j)
=I-\tfrac16\ell(\ell+1)\theta^2 I+O_\ell(\theta^4),
$$

where the Hermitian spin generators obey $\sum_j J_j^2=\ell(\ell+1)I$. The inverse action has the same average. Independence gives $T_\ell(\theta)^{2m}$ for the mean product. Uniform spatial conjugation gives the scalar operator $u_\ell(\theta)^{2m}I$ with the same second-order coefficient per leg. If $m\theta^2\to\lambda>0$ as $\theta\to0$, both procedures give the same limiting mean return

$$
\mathbb E\exp[-\lambda L(L+1)/3].
$$

The sectorwise error constant may grow with $\ell$. Bounded convergence applies after taking each fixed-sector limit because the averaged unitary matrices are contractions.

If a new spin is drawn for every pair and the independent scalar pair returns are multiplied, the two visibilities are instead $B_{\rm T}(\theta)^m$ and $B(\theta)^m$. On the scale $m|\theta|\log(1/|\theta|)\to\lambda$ these tend to $\exp[-\lambda A_{\rm P}\kappa(1+2\sqrt2)/12]$ and $\exp[-\lambda A_{\rm P}\kappa/3]$. Keeping one spin for the full run gives limit one on this finer scale because $m\theta^2\to0$. The comparison specifies both the distribution of frame orientations and the point at which the arithmetic sector is refreshed.

### Which choice of axes gives the largest loss on an inverse pair? {#ou-axis-cusp-maximum}

`MODEL` Place the two oriented unit axes at a common origin. The closer their tips, the closer the composition of a forward and a reverse turn through the same angle comes to the identity. Draw $X,Y$ independently from a probability law $\mu$ on the sphere. Keep one arithmetic spin for the pair and let $B_\mu$ be the mean terminal trace. At small angles the relative rotation angle is exactly $\Theta=4\arcsin(|X-Y||\sin(\theta/2)|/2)$. Substitution into the preceding cusp gives

$$
D(\mu)=\mathbb E|X-Y|,\qquad
\lim_{\theta\to0}\frac{1-B_\mu(\theta)}{|\theta|\log(1/|\theta|)}
=\frac{A_{\rm P}\kappa}{4}D(\mu).
$$

Pairs with $X=Y$ contribute zero. For the other chords, $\Theta/|\theta|$ converges uniformly to $|X-Y|$. Boundedness of $r|\log r|$ on $0<r\leq2$ allows passage to the limit under the expectation.

`ARGUED` Among all independent choices from a common law, the uniform surface probability $\sigma$ uniquely attains $D=4/3$. Put $F_{\mu,u}(t)=\Pr(u\cdot X\leq t)$. The spherical cap identity of Stolarsky takes the form

$$
\frac43-D(\mu)=4\int_{S^2}\int_{-1}^1
  \left[F_{\mu,u}(t)-\frac{t+1}{2}\right]^2\,dt\,d\sigma(u).
$$

Indeed, $\int|u\cdot v|\,d\sigma(u)=|v|/2$. Write the distance between projections as the integral of the indicator that they fall on opposite sides of a threshold. Expanding for the signed measure $\mu-\sigma$ of total mass zero gives the displayed square. Each uniform projection is uniform on $[-1,1]$, and the mean chord distance from any fixed point is $4/3$. Equality forces almost every directional projection to agree with the uniform sphere's projection. Continuity of the characteristic function in the direction gives agreement for every projection, hence $\mu=\sigma$. This uniqueness concerns the loss measured with two independently chosen axes. [Bilyk, Dai & Matzke](https://arxiv.org/abs/1611.04420)

### Which native frames give the smallest loss? {#ou-native-axis-cusp-minimum}

`ARGUED` Suppose the axis law has zero mean and isotropic second moment, so $\mathbb EX=0$ and $\mathbb E[XX^\top]=I/3$. Take four alternating corners of a cube centered at the origin and normalize them. Equal mass on these four directions gives the regular tetrahedron as a reference law. For any independent axes $X,Y$ obeying the moment conditions, write $t=X\cdot Y$. Then $\mathbb Et=0$ and $\mathbb Et^2=1/3$, the latter from $\mathrm{tr}[(I/3)^2]$. The following remainder is nonnegative,

$$
\sqrt{2-2t}-\sqrt{\tfrac83}\,(3v^2-v^4)/2
=\sqrt{\tfrac83}\,v(v-1)^2(v+2)/2,\qquad
v=\sqrt{3(1-t)/4}.
$$

and $\mathbb Ev^2=\mathbb Ev^4=3/4$, giving $D(\mu)\geq\sqrt{3/2}$. Equality requires each pair of support points to coincide or have dot product $-1/3$. The almost-sure conclusion extends to the whole support by continuity and nonnegativity of the remainder. At any support point $x$, integrating $\int x\cdot y\,d\mu(y)=0$ gives $\mu(\{x\})=1/4$. Thus there are exactly four equal masses and the regular tetrahedron is the unique shape attaining the bound, up to rotation.

If the law also gives equal weight to every set and its antipodal image, then $t$ and $-t$ have the same distribution. The right side below is the chord joining the endpoints of the strictly concave function $s\mapsto\sqrt{1+\sqrt{1-s}}$ on $[0,1]$. Hence

$$
\frac{\sqrt{2-2t}+\sqrt{2+2t}}2
=\sqrt{1+\sqrt{1-t^2}}\ \geq\ (1-t^2)\sqrt2+t^2 .
$$

Averaging gives $D(\mu)\geq(1+2\sqrt2)/3$. Equality requires $t^2\in\{0,1\}$, so the support consists of mutually orthogonal lines. Isotropy requires exactly three lines of mass $1/3$ each, and antipodal symmetry assigns mass $1/6$ to each direction. Both configurations are native tetrahedral rotation orbits, starting at a body diagonal or a coordinate axis, respectively. Their second moments agree. Each orbit minimizes the leading inverse-pair loss in its specified class of axis laws.

### Can two observers recover the inverse pair by sharing their random frames? {#ou-axis-law-transport}

`MODEL` Allow the two legs to share randomness, with axis laws $\mu,\nu$. Let $\pi$ be the joint distribution of their axis choices and $\Pi(\mu,\nu)$ the set of couplings with these marginals. Keep one spin for the pair and read at its endpoint. The relative-angle formula holds for each pair, so the small-angle loss satisfies

$$
\lim_{\theta\to0}\frac{1-B_\pi(\theta)}{|\theta|\log(1/|\theta|)}
=\frac{A_{\rm P}\kappa}{4}\int |x-y|\,d\pi(x,y),\qquad
\min_{\pi\in\Pi(\mu,\nu)}\int |x-y|\,d\pi(x,y)=W_1(\mu,\nu).
$$

Here $W_1$ uses the Euclidean chord between tips on the sphere as transport cost. Compactness of the sphere and continuity of the cost give attainment. The minimum vanishes exactly when $\mu=\nu$, in which case each draw can use $Y=X$. For a specified coupling, the loss coefficient vanishes exactly when $Y=X$ almost surely. To realize cancellation the observers must coordinate individual choices of axis as well as their frequency tables.

`ARGUED` The cost can be computed directly for two native orbits in §38.18. Use the four equally likely regular tetrahedral directions $(\pm1,\pm1,\pm1)/\sqrt3$ with positive sign product on the forward leg, and the six equally likely signed coordinate axes on the reverse leg, in aligned coordinate frames. Every dot product is $\pm1/\sqrt3$, giving exactly two possible chord lengths,

$$
d_-=\sqrt{2-2/\sqrt3},\qquad d_+=\sqrt{2+2/\sqrt3}.
$$

Given a tetrahedral vertex, choose one of the three coordinate directions whose sign matches that vertex, uniformly. The cost is always $d_-$. Each coordinate direction matches exactly two vertices, so the reverse leg has the required uniform marginal. Choosing the opposite signs instead always costs $d_+$. The minimum, independent, and maximum loss factors are therefore $d_-$, $(d_-+d_+)/2$, and $d_+$. Even optimal coordination leaves a positive leading coefficient for these distinct orbits.

### One clock for two rotations about orthogonal axes {#ou-native-orthogonal-turn-clock}

`MODEL` Give the one-step and two-step comparison an explicit frame calibration. The single leg turns through $0<\theta\leq\pi$ in time $T$ at constant angular speed about a freely chosen axis. The other path uses the same speed and total time, turning for half the time about each of the perpendicular coordinate axes $i,j$. Start both at the same frame and measure the relative rotation of their endpoints. Orthogonality here refers to the two oriented rotation axes. The discrete gates of §38.18 supply reference directions and the angle along each leg is continuously adjustable.

`ARGUED` The real part of the quaternion for the two legs is $\cos^2(\theta/4)$, giving principal angle $\beta$. Choosing the composite axis for the single leg attains the minimum relative angle $\delta_{\min}$. The reverse triangle inequality for rotation distance supplies the lower bound for every axis. Explicitly,

$$
\beta(\theta)=2\arccos(\cos^2(\theta/4)),\qquad
\delta_{\min}=\theta-\beta(\theta)
\sim (1-1/\sqrt2)\theta .
$$

Since $\cos^2(\theta/4)=(1+\cos(\theta/2))/2>\cos(\theta/2)$, a positive gap remains at every positive angle. With this clock, the arithmetic loss at the best aligned axis, $1-K(\delta_{\min})$, divided by $\theta\log(1/\theta)$ tends to $(A_{\rm P}\kappa/4)(1-1/\sqrt2)$. The geometric gap is determined before a Riemann zero is sampled.

For matching endpoints alone, assign angle $\alpha$ to each orthogonal leg and use the composite axis for the single turn. Then

$$
\alpha=2\arccos\sqrt{\cos(\theta/2)},\qquad
q_j(\alpha)q_i(\alpha)=c^2+sc(i+j)-s^2 k,\quad
c=\cos(\alpha/2),\ s=\sin(\alpha/2).
$$

Now $2\alpha/\theta\to\sqrt2$. At fixed angular speed the total duration of the two legs divided by the duration of the single leg also tends to $\sqrt2$. Within $0<\alpha<\pi$, the composite axis is a body diagonal exactly at $\alpha=\pi/2$, when $\theta=2\pi/3$. At $\alpha=\pi$ it is the coordinate axis $-k$. Matching these directions is a geometric check. Implementing a particular intermediate angle with a single native discrete gate requires a separate gate-word check.

`ARGUED` At the endpoint $\alpha=\pi$ the equivalence can be tested with the addresses of §38.18 itself. Write $C_u(q)=u q u^{-1}$ and use native gates with equal left and right rotors. Execute each address pair from left to right,

$$
W_i=(1,33),\qquad W_j=(1,65),\qquad W_k=(1,14).
$$

giving $-i,-j,-k$ in both rotor factors, respectively. Executing $W_i$ and then $W_j$ gives $(-j)(-i)=-k$ on each side, exactly as for $W_k$. Reversing the order gives $(-i)(-j)=k$. Both orders act as the same $C_k(q)$ on every input quaternion, while an observer who can track one rotor factor's sign can distinguish them. Enumeration of the eight diagonal addresses gives eight two-instruction realizations of each coordinate half-turn conjugation within this set. Every elementary gate has order three, so the order-two coordinate half-turn needs at least two instructions.

`MODEL` If every address takes a common duration $\tau>0$, the direct program $W_k$ takes $2\tau$ on the instruction clock and the two-leg program takes $4\tau$. These words witness endpoint gate equivalence for a single turn and a pair about orthogonal axes. Measuring a single-sided lift, instruction time, or an intermediate vertex adds an observable absent from the endpoint action.

`ARGUED` The same gates test whether the endpoint and the instruction clock can be matched together. Flipping every sign in the six lines inverts both rotor factors. Address $n$ thus has inverse address $30030/n$. Compare the following two four-instruction programs,

$$
(1,33,1,65),\qquad(1,14,30030,1).
$$

The first turns about $i$ and then about $j$, through a half-turn each. The second turns through a half-turn about $k$ and applies a gate followed by its inverse. Both have the signed rotor pair $(-k,-k)$ and finish at $4\tau$ for a common instruction duration $\tau$. Any address followed by its inverse can fill the last two slots of the second program, giving $64$ ordered paddings with the same endpoint and duration.

For the rational input $q=(3+4i)/5$, the first route returns to $q$ at $2\tau$, while the second reaches $(3-4i)/5$. Their real inner product is $-7/25$, so even after identifying overall signs the projective midpoint distance is $\arccos(7/25)>0$. An observer retaining the terminal state and total instruction time identifies the programs. A midpoint reading distinguishes them. Padding inserts an observable excursion and its return into the route. The unpadded single constant-speed arc has its own duration.

### When do orthogonal axes give a right angle on the spinor sphere? {#ou-native-halfturn-spinor-corner}

`ARGUED` Execute $C_i$ followed by $C_j$ and join the endpoints of each leg by its short great-circle arc. For a unit spinor $q=w+xi+yj+zk$, the successive vertices are $q,C_iq,C_kq$. Write $a,b$ for successive real inner products and $c$ for the first-to-last inner product. When $0<a,b<1$, the tangents at the middle vertex are perpendicular exactly when $c=ab$. Projecting the first and last points to that vertex's tangent plane gives inner product $c-ab$. In coordinates,

$$
a=1-2(y^2+z^2),\quad b=1-2(x^2+z^2),\quad c=1-2(x^2+y^2),\qquad
c-ab=4(w^2z^2-x^2y^2).
$$

Thus within this range the orthogonal-axis program produces a right angle on the spinor sphere precisely when $|wz|=|xy|$. An explicit family is

$$
q_t=\frac{1+ti+tj+t^2 k}{1+t^2},\qquad
a=b=\frac{1-t^2}{1+t^2},\qquad c=a^2,\qquad 0<t<1.
$$

Each leg has length $\ell=2\arctan t$ and the direct arc has length $d=\arccos(a^2)$. As positive rational $t$ decreases to zero, the quaternion coordinates stay rational and the corner remains exactly right. The two-leg and direct times agree exactly for the logarithmic clock $-K\log(\text{overlap})$. At common constant speed their time ratio $2\ell/d$ tends to $\sqrt2$. Taking $t=1/2$ gives $q=(4+2i+2j+k)/5$, $a=b=3/5$ and $c=9/25$, a hand check with three distinct vertices. This tests both gate-axis and state-path orthogonality with an explicit choice of clock on each observed arc.

`ARGUED` The same endpoint and logarithmic time can be supplemented by a measurement of relative Hopf transport. Traverse the two short arcs forward and the direct arc backward. Fix the connection $\langle q^{-1}dq,i\rangle$ and orient the circuit as $q_t,C_iq_t,C_kq_t,q_t$. The integral along a short arc of length $h$ from $p$ to $r$ is $h\,\operatorname{Im}_i(\bar p r)/\sin h$. In the preceding coordinates the three imaginary numerators are $0,-\sin\ell\cos\ell,\sin\ell$. Summing gives

$$
J=-\ell\cos\ell+\frac{d}{\sqrt{1+\cos^2\ell}}
=\frac{2}{3}\ell^3+O(\ell^5),\qquad d=\arccos(\cos^2\ell).
$$

Expanding $\cos d=\cos^2\ell$ gives $d=\sqrt2\,\ell(1-\ell^2/12+O(\ell^4))$. Substitution shows cancellation at first order. The relative horizontal phase is $e^{-iJ}$, so an observer resolving this phase distinguishes the paths for every sufficiently small positive $\ell$. The cubic term uses the specified fiber direction and transport along the three short arcs.

`MODEL` Treat the fiber direction in the preceding experiment as an observer calibration. For a fixed unit vector $n=(n_i,n_j,n_k)$ choose the connection $\langle q^{-1}dq,n\rangle$. Its integral on the same triangular circuit is $J_n=n\cdot V$. Retaining all imaginary components in the edge calculation gives

$$
V=\left(f-\ell\cos\ell,\quad f\cos\ell-\ell,\quad \ell\sin\ell\right),
\qquad f=\frac{d}{\sqrt{1+\cos^2\ell}} .
$$

`ARGUED` As $\ell$ tends to zero, $V_k=\ell^2+O(\ell^4)$, $V_i=2\ell^3/3-\ell^5/15+O(\ell^7)$ and $V_j=-\ell^3/3-\ell^5/15+O(\ell^7)$. An observer fixed at $n_k\ne0$ thus distinguishes the paths at second order. If $n_k=0$ and $2n_i\ne n_j$, the first difference is cubic. The remaining fixed unit directions are parallel to $(1,2,0)$, giving $J_n=-n_i\ell^5/5+O(\ell^7)$. Each fixed direction separates this family at all sufficiently small positive scales. At a single prescribed scale one can still choose a direction perpendicular to that particular $V$ and obtain an exactly vanishing readout.

### Closing the two orders into a right rectangle {#ou-native-halfturn-rectangle-flux}

The same four corners support three different measurements. Compare the [ordered ternary completion](#ou-native-ternary-rectangle), the [clock over repeated laps](#ou-native-rectangle-fixed-time), and the [arithmetic scan](#ou-native-rectangle-prime-slopes).

`ARGUED` Take $w,x,y>0$ and $|wz|=xy$. Set $u=\arctan(x/w)$ and $v=\arctan(y/w)$. The two unit inputs are exactly $q_+=e^{iu}e^{jv}$ and $q_-=e^{jv}e^{iu}$, differing only in the sign of the $k$ component. Put $a=2u,b=2v$ with $0<a,b<\pi/2$. For either input, $C_i$ reverses $v$ and $C_j$ reverses $u$. Compare the route beginning with $C_i$ to the route beginning with $C_j$ and return along the latter in reverse. This traces the parameter rectangle $(u,v),(u,-v),(-u,-v),(-u,v),(u,v)$. The four edges are short great-circle arcs of successive lengths $b,a,b,a$ and meet at right angles. Both inputs have the same edge lengths, diagonal lengths and logarithmic times for these arcs.

For the same unit fiber direction $n$, the integral of $\langle q^{-1}dq,n\rangle$ is $n\cdot V_\pm$, where

$$
V_+=2a\sin b\,k,\qquad V_-=2b\sin a\,k .
$$

On the first input the vector-valued form is $(i\cos(2v)+k\sin(2v))\,du+j\,dv$. On the second it is $i\,du+(j\cos(2u)-k\sin(2u))\,dv$. Summing along the four sides gives the formulas. For $a\ne b$, strict decrease of $\sin x/x$ on this interval makes the two readings distinct for every observer with $n_k\ne0$. At $a=b$ the vector integrals coincide. For any $a,b$, a fiber direction in the $i,j$ plane gives zero integral. These comparisons use lifted real integrals. A circle-valued phase identifies readings separated by a whole number of turns.

### Does origin-free ternary comparison determine the fourth corner? {#ou-native-ternary-rectangle}

`ARGUED` In the quaternion representation of AXIOM-Ω in §39.1 of *Quantum Geometry*, the ternary operation is $[X,Y,Z]=X\bar YZ$ and the reading is $\kappa_\Omega(X,Y)=(1+\langle X,Y\rangle)/2$. Label the rectangle $Q=q_\pm,A=C_iQ,B=C_jQ,C=C_kQ$. Reflecting the $k$ coordinate carries all four vertices for one input to their counterparts for the other, so every pairwise reading agrees. Complete the three known vertices $A,Q,B$ in both orders and compare the predictions with the measured corner $C$. Then

$$
q_+:\ [B,Q,A]=C,\qquad q_-:\ [A,Q,B]=C,\qquad
|[A,Q,B]-[B,Q,A]|=2\sin a\sin b .
$$

For example on $q_+$, $B\bar Q A=e^{-iu}e^{jv}e^{-jv}e^{-iu}e^{iu}e^{-jv}=C$. The order reverses on $q_-$. To compute the distance between the predictions, translate $Q$ to the unit spinor for the calculation and put $x=\bar Q A,\ y=\bar Q B$. The chord is $|xy-yx|=2|\operatorname{Im}x\times\operatorname{Im}y|$. The two imaginary parts are perpendicular, of lengths $\sin b,\sin a$, respectively. The correct order therefore reads one and the reverse order reads $1-\sin^2a\sin^2b$. At the rational example $a=b=2\arctan(1/2)$, the latter is $369/625$. On each positive nondegenerate rectangle, one ordered ternary operation and one comparison distinguish these completions. Recording only the six pairwise readings identifies them.

`ARGUED` The order test can be expressed for any four labeled unit spinors. Form a real matrix $M$ with coordinate rows in the order $Q,A,B,C$ and put $G=MM^\top$, so $G_{XY}=2\kappa_\Omega(X,Y)-1$. Use the orientation $(1,i,j,k)$ and put $D=\det M$. Then

$$
2\kappa_\Omega([A,Q,B],C)-1
=G_{QA}G_{BC}+G_{QB}G_{AC}-G_{QC}G_{AB}+D,\qquad
D^2=\det G .
$$

Interchanging $A,B$ reverses the sign of $D$ alone. To see this, left-multiply all four spinors by $\bar Q$, preserving both inner products and orientation. Denote the translated imaginary parts of $A,B,C$ by $u,v,w$. The cross term in $AB$ contributes $(u\times v)\cdot w=D$ to its inner product with $C$. Combining the remaining dot products gives the formula. Thus the two ordered readings differ by exactly $D$. Pairwise comparisons alone give its magnitude $\sqrt{\det G}$.

This specifies the extent of uniqueness for four preparations. Equal $G$ gives an orthogonal transformation between labeled tuples because the associated linear map on their spans preserves inner products. If $G$ has full rank and overall changes of coordinates preserve orientation, the configurations form two classes. One sign bit of $D$ selects the class, and one ordered ternary reading supplies that bit. At lower rank a reflection on the orthogonal complement lets any extension be chosen orientation-preserving. There is then one class and the ordered readings coincide. This classification uses signed unit spinors and labeled comparisons.

### Signed and projective comparisons of order {#ou-native-ternary-projective-reading}

`MODEL` An instrument retaining only spinor rays can compare two endpoints by the projective overlap $P(U,V)=\langle U,V\rangle^2$. The ternary operation is well defined on rays since a change of any input sign can only change the overall output sign. Comparing the two ordered predictions with $C$ gives

$$
P_\pm=(S\pm D)^2,\qquad P_+-P_-=4SD,\qquad
S=G_{QA}G_{BC}+G_{QB}G_{AC}-G_{QC}G_{AB}.
$$

Changing the sign of any one representative changes the signs of both $S,D$, so both readings and their difference are independent of the representatives. This ordered projective test distinguishes the completions exactly when $SD\ne0$. For example take $Q=1,A=i,B=j,C=k$. The four spinors are pairwise orthogonal, with $D=1$ and $S=0$. The completions are $k,-k$. Their signed AXIOM-Ω readings are one and zero, while both projective readings are one. Order information can therefore be lost even at full rank.

On the native rectangle put $h=\sin^2a\sin^2b$. The absolute difference of the correct and reversed projective readings is $4h(1-h)$. This distinguishes the completions for every nondegenerate rectangle with strictly acute edges. At $a=b=\pi/2$ the limiting rectangle has four pairwise orthogonal vertices and the projective difference again vanishes. For two short edges the leading difference is $4a^2b^2$, giving the scale an order-sensitive reading must resolve.

### Which signs are missing from a catalogue of rays? {#ou-ray-gram-cycle-signs}

`ARGUED` With only projective overlaps $P_{ab}=G_{ab}^2$, the signed Gram matrix used above needs additional information. Join labels whose overlap is nonzero. Changing a spinor representative's sign switches all adjacent edge signs, while the product around any cycle stays fixed. Choose a spanning forest and choose representatives along its trees to make all tree inner products positive. Each remaining edge sign then equals the sign of its fundamental cycle with the tree. Thus the pairwise magnitudes and these cycle signs determine the catalogue up to an overall orthogonal map and individual representative signs. For an actual catalogue of rank at most four this supplies a sufficient set of additional readings. [Chien & Waldron](https://arxiv.org/abs/1312.5393)

Pairwise projective data can genuinely miss a sign. Take three spinors with all three pairwise inner product magnitudes equal to $1/4$. The positive and negative cycle choices give Gram determinants $1-3/16+2/64$ and $1-3/16-2/64$. Both Gram matrices are positive definite and realizable in a real three-dimensional subspace, with identical projective overlaps.

If the recovered catalogue spans real four-space, one can also decide whether an orientation-preserving map identifies it with its mirror. An orthogonal map fixing each labeled ray must multiply each representative by a sign. Preservation of inner products makes that sign constant on each connected component of the nonzero-overlap graph. The component spans are mutually orthogonal. Negating a component of rank $r$ multiplies the ambient orientation by $(-1)^{r}$. Thus a component of odd rank lets an orientation-preserving map identify the mirror. If all ranks are even, one orthogonal equivalence class splits into two oriented classes. Below full rank, reflection in a direction perpendicular to the total span adjusts the orientation.

`ARGUED` On four linearly independent inputs, permuting the labeled operands sometimes suffices to detect orientation. Put $x=G_{12}G_{34},y=G_{13}G_{24},z=G_{14}G_{23}$. Under permutations the scalar $S$ in the preceding formula can take the values $x+y-z,x+z-y,y+z-x$. These three vanish together exactly when $x=y=z=0$. Thus two specified mirror catalogues admit a distinguishing test with one ternary operation and projective comparison to a catalogue ray exactly when four linearly independent inputs can be partitioned into two pairs, each with nonzero inner product. A repeated label gives $D=0$ and cannot witness the distinction in this test.

Take five native rays from §38.18, represented by $1,i,j,k,H$, where $H=(1+i+j+k)/2$. The nonzero-overlap graph joins the center $H$ to four mutually orthogonal rays. It is connected and the span has dimension four, so quaternion conjugation gives a labeled mirror in a different oriented class. No four labels can supply the two nonorthogonal pairs. Every one-operation test against a catalogue ray therefore agrees on the mirrors.

With two ternary operations form $U=[H,1,i]$ and then $V=[U,H,1]=Hi\bar H$. Compare the result projectively with $j$. Conjugation by $H$ cycles $i,j,k$, giving $V=j$ and reading one on the original catalogue. On the mirror, the same labeled program gives $\bar H(-i)H=-k$ and reads zero against the mirrored $-j$. Independent sign changes of the inputs preserve the ray at every step. Thus for this catalogue exactly two ternary operations suffice in a model that starts with catalogue preparations, uses the given heap operation, and compares the synthesized output with an original ray.

`ARGUED` Replace the central ray by any unit spinor $h=w+xi+yj+zk$, retaining the labeled rays $1,i,j,k$. The pairwise projective readings now give $w^2,x^2,y^2,z^2$. If all four are nonzero, any realization of the same data can only choose coordinate signs once the four coordinate rays are fixed. The product of the four sign changes determines the orientation of that transformation and is invariant under an overall sign change of $h$. The two oriented classes thus differ by the sign of $wxyz$. If a coordinate vanishes, its axis can be reflected while fixing the entire catalogue, placing the mirror in the same oriented class.

The same two-operation conjugation $hi\bar h$ compared projectively to $j$ gives the following readings on the original catalogue and its conjugate mirror,

$$
P_+=4(xy+wz)^2,\quad P_-=4(xy-wz)^2,\quad
P_+-P_-=16wxyz .
$$

since the $j$ component of $hi\bar h$ is $2(xy+wz)$, while for the inverse rotation it is $2(xy-wz)$. The known squared coordinates give the average prediction $4(x^2y^2+w^2z^2)$. The sign of a terminal reading's displacement from this average therefore determines the orientation. With all four coordinates nonzero, two ternary operations are necessary and sufficient. When any coordinate vanishes this catalogue has no distinct mirror class to resolve. By the arithmetic–geometric mean inequality, the full gap $|16wxyz|=1$ is attained exactly when all four coordinate magnitudes are $1/2$.

Using the orthogonal-rectangle input $h=q_\pm$ as the central ray gives gap magnitude $\sin^2a\sin^2b$, with leading term $a^2b^2$ for two short edges. With the other calibrations exact, absolute error strictly below $8|wxyz|$ suffices to separate the two specified mirrors using this single reading. At that value the midpoint becomes consistent with both.

### Which four-dimensional ray catalogues require the second operation? {#ou-ray-ternary-depth-classification}

`ARGUED` Fix a finite labeled set of rays and collapse repeated rays to single vertices. Compare this catalogue with its specified mirror by applying ternary operations to available preparations and testing the output against an original ray. If the span is four-dimensional and the mirrors belong to different oriented classes, one operation suffices except for **one hub incident to three or four mutually orthogonal leaves**. This exceptional shape requires exactly two operations. Incidence here means nonzero real inner product.

First suppose the graph is disconnected. Distinct mirror classes require every component to have even rank, so there must be two rank-two components. Choose two distinct adjacent rays from each. The pairs lie in orthogonal subspaces and together form a basis with the required matching, giving a one-operation test. Now consider a connected spanning graph. Take the two-plane spanned by the endpoints of each edge. Two planes with zero intersection again provide a basis with the required matching. Otherwise every two edge planes meet nontrivially.

Choose distinct edge planes. They meet in a line $L$ and span a three-space $E$. Since the edge planes together span four-space, some edge plane lies outside $E$. Its intersections with the two chosen planes must be the same line, since otherwise they would span it inside $E$. Its intersection with $E$ is thus exactly $L$. The same argument puts $L$ in every edge plane outside $E$. Each edge plane inside $E$ must intersect the one outside and therefore also contains $L$.

Group rays other than $L$ by the plane they span with $L$. Rays in different groups must be orthogonal, since an edge between them would span a plane containing $L$ and the groups would coincide. Full rank gives at least two groups, so connectedness requires $L$ itself to be a catalogue ray. If a group contained two distinct rays, they would span its entire plane including $L$. All other groups would then be orthogonal to $L$, contradicting connectedness. Thus every group is a single leaf nonorthogonal to $L$. Full rank requires three or four such leaves. Send any three to $1,i,j$ by an orientation-preserving map. The hub has nonzero components along these three directions. Full rank or its nonzero overlap with a fourth leaf gives a nonzero fourth component. The preceding two-operation conjugation test therefore has a positive separation. An oriented orthogonal change of four-dimensional coordinates acts by left and right unit rotors, preserving the heap and the projective readings.

`CERT` For a finite replay take all $12$ Hurwitz unit rays, four coordinate axes and eight half-integral units modulo overall sign. Among all their spanning subsets, $3410$ admit a one-operation test, $120$ require two operations, and $3$ are properly congruent to their mirrors.

`ARGUED` If a separately prepared reference spinor is available, two native instructions attain the most sensitive signed comparison. Let $U,V$ be the two ordered completions and put $p=\sin a\sin b>0$. For a unit reference $E$ the absolute difference of its two $\kappa_\Omega$ readings is at most $|U-V|/2=p$, attained by taking $E$ parallel to $U-V$. The physical fourth corner $C$ gives a difference of $p^2$. Changing the reference can thus change the leading order of a short-edge measurement.

On $q_+=e^{iu}e^{jv}$ the difference vector is perpendicular to $Q,A,B$, by cross-product orthogonality after translating $Q$ to the unit spinor. The vector $iQj$ is also perpendicular to all three. Indeed, the four coordinates of $e^{iu}e^{jv}$ are products of the two circle-coordinate pairs $(\cos u,\sin u),(\cos v,\sin v)$. In $iQj$ each factor has been rotated through a right angle. The spinors $Q,A,B$ retain both original factors, the first factor, and the second factor, respectively, so the three inner products vanish. They are linearly independent, so $iQj$ spans the normal line. The addresses $(1,39)$ implement $Q\mapsto-iQj$ and attain the optimum. On $q_-$ the factors exchange roles and $(1,55)$ gives the reference $-jQi$. This uses a reproducible input and knowledge of which multiplication order prepared it.

`CERT` Restricting the reference to the native orbit of $q=(4+2i+2j+k)/5$, enumeration of the $288$ spinors gives a largest signed gap of $16/25$, with $256/625$ at the fourth corner. For projective overlap on the same orbit the largest gap is $377856/390625$, attained by the physical fourth corner itself.

`ARGUED` If the preparation does not disclose the multiplication order, a catalogue of reference words can still be fixed in advance. On every acute rectangle the coordinates give

$$
iQj=(z,-y,-x,w),\qquad jQi=(-z,-y,-x,-w),\qquad
|\langle iQj,jQi\rangle|=\cos a\cos b .
$$

Here $1-2(x^2+y^2)=\cos a\cos b$. Using only $(1,39)$ therefore gives the optimal gap $p=\sin a\sin b$ on one preparation and $p\cos a\cos b$ on the other. In the shrinking-edge limit the gap of this single fixed word approaches the optimal gap in relative terms on both preparations. For an exact optimum at every positive finite scale, use $(1,39)$ and $(1,55)$ on reproducible inputs and take the larger absolute reading difference.

Two is the smallest fixed catalogue attaining this pointwise optimum. Each reference word acts as a real linear orthogonal map $Q\mapsto H Q$, with $H$ its four-dimensional matrix. On the open $q_+$ parameter domain equality requires $HQ=\pm iQj$. Both unit vectors vary continuously, so the sign is constant on the connected domain. Choose two distinct $u$ values and two distinct $v$ values. The four inputs are products of two bases of circle-coordinate vectors and span the full real four-dimensional space. Such an $H$ must therefore equal $Q\mapsto iQj$ up to one fixed sign on the whole space. On $q_-$ the required normal has absolute inner product $\cos a\cos b<1$ with this vector, preventing equality. The minimality concerns fixed linear gate words for these two unlabeled preparations.

`ARGUED` The same orientation sign serves a whole catalogue of signed spinors. Given all pairwise $\kappa_\Omega$ readings on a finite labeled set of preparations, convert them to the real Gram matrix $G$. If the span is four-dimensional, choose an ordered quadruple $I$ maximizing the principal minor $\det G_{I,I}$. Let $M_I$ consist of those four coordinate rows. After one ordered ternary comparison selects the sign of $D_I$, every other ordered quadruple $J$ satisfies

$$
D_I=\det M_I,\qquad D_J=\frac{\det G_{I,J}}{D_I},\qquad
|D_I|=\sqrt{\det G_{I,I}} .
$$

Indeed the cross submatrix is $G_{I,J}=M_I M_J^\top$. The pairwise readings and that one sign determine all ordered ternary endpoint readings. If the span has dimension less than four, the oriented volumes vanish and no orientation choice is needed.

Suppose $G$ is known exactly and each ordered reading has absolute error at most $\delta$. Then $\delta<|D_I|/2$ guarantees separation of the mirror catalogues from this single measurement. When $2\delta\geq |D_I|$, both mirror predictions for any original quadruple differ by at most $2\delta$. Reporting their midpoint at each query remains consistent with both catalogues even when the next query is chosen adaptively. This is the exact separation threshold for quadruples taken from the catalogue and arbitrary bounded error at each query.

### Repeated rectangles at fixed total time {#ou-native-rectangle-fixed-time}

`ARGUED` Can a macroscopic clock retain transport from a shrinking rectangle? Repeat the four-edge circuit $N$ times. Each lap returns to the same input and requires no reset between laps. The logarithmic duration per lap is $-2K\log(\cos a\cos b)$. Fix total time $T>0$ and aspect ratio $r=a/b>0$. For each $N$ there is a unique $b$ giving precisely that total time, since the per-lap reading increases strictly from zero to infinity with $b$. Then

$$
N V_\pm\longrightarrow\frac{T}{K}\frac{2r}{1+r^2}\,k,\qquad
0<2a\sin b,\ 2b\sin a\leq 2ab\leq a^2+b^2
\leq -2\log(\cos a\cos b).
$$

The bound holds for both multiplication orders and follows from $\sin x\leq x$ and $-2\log\cos x\geq x^2$. The limit follows by the quadratic expansions as $a,b$ tend to zero. Among fixed positive finite aspect ratios, the limiting magnitude reaches $T/K$ only at $r=1$. Reversing the circuit changes the sign, and aspect ratios approaching zero give zero as a limit. Thus the full set of limiting vector integrals in this family is the segment from $-(T/K)k$ to $(T/K)k$. A fixed fiber direction reads its projection onto that direction.

At common constant speed $v_0$, a lap takes $2(a+b)/v_0$. If the total duration of $N$ laps is fixed and both sides shrink, the cumulative integral has norm at most $2Nab\leq v_0T\min(a,b)$, so the reading tends to zero in every fiber direction. Both clocks time individual arcs. They respond at different orders to short arc length.

### Scanning prime powers through rectangle transport {#ou-native-rectangle-prime-slopes}

`MODEL` Fix the logarithmic time budget above and multiply the lifted real integral by a calibrated gain $\kappa>0$. For $n_k\ne0$, varying the aspect ratio over $0<r<1$ makes the limiting parameter $s=2Lr/(1+r^2)$ range over $(0,L)$, where $L=\kappa |n_k|T/K$. Use the arithmetic reading $F_\eta(s)=Z^{-1}\sum_\gamma\eta e^{i\gamma s}/(\eta^2+\gamma^2)$ with $Z=Z_\eta(0)$ and $\eta>0$. Assume classical RH and include every signed zero ordinate $\gamma$ with multiplicity. Pairing makes the reading real.

`ARGUED` On $s>0$ the Guinand–Weil explicit formula gives the following distributional identity, with $\Lambda$ the von Mangoldt function,

$$
(\eta^2-\partial_s^2)F_\eta(s)=\frac{\eta}{Z}
\left[2\cosh(s/2)-\frac{e^{-s/2}}{1-e^{-2s}}
-\sum_{m\ge2}\frac{\Lambda(m)}{\sqrt m}\,\delta_{\log m}(s)\right].
$$

Take a smooth test function $\varphi$ compactly supported inside the positive half-line and substitute $h(z)=\int\varphi(s)e^{izs}\,ds$. The differential operator first cancels the Poisson denominator. The pole terms give $2\cosh(s/2)$, the digamma integral gives $-e^{-s/2}/(1-e^{-2s})$, and the angular-frequency convention places one atom at $\log m$ for every positive prime power. Terms supported at the origin vanish on these tests. [Carneiro & Milinovich, Lemma 2.2](https://www.math.bas.bg/mathmod/Proceedings_CTF/CTF-2023/files_CTF-2023/05-Carneiro-Milinovich.pdf)

Summability of the Poisson weights makes $F_\eta$ continuous. Integrating locally across a prime-power position $s_0=\log m$ gives $F_\eta'(s_0+)-F_\eta'(s_0-)=(\eta/Z)\Lambda(m)/\sqrt m$. The response is smooth between adjacent atoms. An ideal continuous aspect-ratio scan reaches exactly the interior prime powers with $0<\log m<L$. For the derivative with respect to $r$, each jump acquires the factor $2L(1-r^2)/(1+r^2)^2$. When $L\leq\log2$ there is no interior prime-power jump. The resolution of a continuous scan and the noise of repeated measurements require separate observational specifications.

`ARGUED` The available scan range at finite lap count can also be calibrated. Use $q_+$ and put $h=T/(2KN)>0$. The constraint is $\cos a\cos b=e^{-h}$ and the cumulative integral has magnitude $2Na\sin b$. As $a$ runs from zero to $\arccos(e^{-h})$, $b$ decreases to zero. The objective vanishes at both endpoints and has a unique interior maximum satisfying

$$
\tan^2 b=a\tan a,\qquad
a=\sqrt h\,(1+O(h^2)),\quad
b=\sqrt h\,(1-h/6+O(h^2)).
$$

Differentiating the constraint gives $\tan a\,da+\tan b\,db=0$. In the stationarity equation the left side $e^{2h}\cos^2 a-1$ strictly decreases and the right side $a\tan a$ strictly increases, giving a unique crossing. Also $\tan a>a$, so the maximizing shape has $a>b$. Expansion of the stationarity equation and $-\log(\cos a\cos b)=h$ at zero gives the displayed coefficients. For $q_-$ exchange the sides. The optimum aspect ratio at finite lap count tends to one as $h$ shrinks.

The greatest positive lag is therefore $L_N=L[1-h/3+O(h^2)]$, strictly less than $L$. From the degenerate rectangle to the stationary point the continuous scan covers $(0,L_N]$. Every fixed prime power with $\log m<L$ eventually admits interior measurements with finitely many laps. A prime power exactly at the limiting boundary cannot be bracketed on both sides by interior samples to measure its slope jump.

`ARGUED` Three samples inside the available finite-lap range can test the slope jump. Take $0<s-d<s+d<L_N$ and put $W_d(x)=\sinh(\eta(d-|x|))/\eta$ for $|x|\leq d$, extending it by zero. Write $B(y)=2\cosh(y/2)-e^{-y/2}/(1-e^{-2y})$. Local integration of the explicit formula against this window gives

$$
\frac Z\eta\big[F_\eta(s+d)+F_\eta(s-d)-2\cosh(\eta d)F_\eta(s)\big]
+\int_{-d}^{d} W_d(x)B(s+x)\,dx
=\sum_{m\ge2}\frac{\Lambda(m)}{\sqrt m}\,W_d(\log m-s).
$$

On integration by parts the jumps of the window slope at $-d,0,d$ are $1,-2\cosh(\eta d),1$, which yield exactly the three samples. When the window contains no prime-power position the background-corrected statistic vanishes. When the center $s=\log m$ isolates one prime power, it is $(\Lambda(m)/\sqrt m)\sinh(\eta d)/\eta$.

Suppose each real sample has absolute error at most $\delta$, with calibrated gain, $Z$, and background integral. The statistic's error is bounded by $(2Z/\eta)[1+\cosh(\eta d)]\delta$. The error intervals for an empty window and a centered single atom are strictly separated when $\delta<\Lambda(m)\tanh(\eta d/2)/(4Z\sqrt m)$. This is the threshold for this statistic when the three errors may independently take either sign. A finite experiment also requires realizing the prescribed lags for the three samples.

`MODEL` A finite example fixes the parameters of the prime-power scan. Take one lap, $q_+$, $n=k$, and unit gain. Set the budget so that $\cos a\cos b=9/25$. The rectangle can vary continuously from a vanishing edge to $a=b=2\arctan(1/2)$. The accessible lag includes all positive values up to $2a\sin a=(16/5)\arctan(1/2)>1.48$. At spectral width $\eta=1/2$, classical RH gives

$$
Z_{1/2}(0)=\frac{\xi'(1)}{\xi(1)}
=1+\frac{\gamma_{\rm E}}2-\frac12\log(4\pi).
$$

Here $\xi(s)=s(s-1)\pi^{-s/2}\Gamma(s/2)\zeta(s)/2$. Evaluating the logarithmic derivative of the paired-zero product at $s=1$ gives the first equality. Substitution of $\zeta(s)=1/(s-1)+\gamma_{\rm E}+O(s-1)$ gives the second.

Set the window half-width to $d=\log(9/8)$. With center $\log(3/2)$ the exponentiated window is $[4/3,27/16]$, containing no prime power. With center $\log2$ it is $[16/9,9/4]$, containing only $2$. Both three-sample windows lie inside the accessible range of this single lap. With calibrated background and $Z$, the per-sample absolute error threshold above is $(\log2)\tanh(d/4)/(4Z\sqrt2)\approx0.15618$. This number refers to the normalized full-zero reading. Realizing it requires preparing the specified arithmetic spectrum and measuring its expectation.

`MODEL` If the spectrum admits independent repeated draws, the tolerance in the preceding example translates into a trial count. At lag $s$ draw an independent $\Gamma$ and record $X=\cos(s\Gamma)$. One can also independently generate a binary $\pm1$ outcome with conditional mean $\cos(s\Gamma)$ given $\Gamma$. In either case $-1\leq X\leq1$ and $\mathbb EX=F_\eta(s)$. Average $M$ readings at each of the six points for the two windows. Hoeffding's inequality and a union bound give

$$
\Pr\!\left(\max_{1\le j\le6}|\widehat F_j-F_j|\geq\epsilon\right)
\leq 12e^{-M\epsilon^2/2}.
$$

With $\epsilon=0.15$ and $M=631$ the right side is below $0.01$. Thus with exact background and spectral normalization, no lag bias, and the stated independent sampling, a total of $3786$ records suffices for all six means to fall within tolerance with probability at least $0.99$. This is a sufficient design bound. Systematic error in preparation or clock calibration would consume part of the same error budget.

`ARGUED` The same spectral reading can calibrate a clock offset. For nominal lag $s$ and actual lag $s+x$, the full signed Poisson spectrum gives

$$
|F_\eta(s+x)-F_\eta(s)|\leq\sqrt{2(1-F_\eta(x))},\qquad
\left|\frac{F_\eta(s+x)+F_\eta(s-x)}{2}-F_\eta(s)\right|
\leq 1-F_\eta(x).
$$

The first inequality applies Cauchy–Schwarz to the expectation of $e^{is\Gamma}(e^{ix\Gamma}-1)$. The second uses the real cosine response of the paired zeros. Its error is $\mathbb E[\cos(s\Gamma)(\cos(x\Gamma)-1)]$, whose modulus is at most $\mathbb E[1-\cos(x\Gamma)]$. If offsets $+x$ and $-x$ can be imposed with equal probability independently of the ordinate, the symmetrized reading still admits one bounded outcome per draw.

For example, retain the preceding statistical tolerance of $0.15$ and bound systematic bias by $0.006$. Their sum is below the exact threshold for the prime two window. For a one-sided offset it suffices that $1-F_\eta(x)\leq0.000018$. For equiprobable opposite offsets it suffices that $1-F_\eta(x)\leq0.006$. Both conditions measure the same normalized response near the origin and can be checked against the instrument's offset calibration.

### When is a spectral ordinate drawn again? {#ou-native-rectangle-spectral-memory}

`MODEL` Vary when the arithmetic draw is made in the same rectangle program. Let $s_j$ be the signed lag accumulated over block $j$. A single zero ordinate retained throughout gives the terminal reading $F_\eta(\sum_j s_j)$. One draw shared within each block and refreshed independently between blocks gives $\prod_jF_\eta(s_j)$, since each block accumulates one phase conditional on its ordinate. Both readings use the same normalized positive spectrum.

`ARGUED` Write $c_\eta=\lim_{x\to0}(1-F_\eta(x))/(|x|\log(1/|x|))>0$, as given by the full centered Poisson cusp. For an increasingly fine partition suppose $V=\sum_j|s_j|$ tends to a finite positive value and $\max_j|s_j|\to0$. Discard zero blocks and put $\omega_j=|s_j|/V$. Then

$$
\frac{-\log\!\left(\prod_j F_\eta(s_j)\right)}
 {V\,H(\omega)}\longrightarrow c_\eta,\qquad
H(\omega)=\sum_j\omega_j\log(1/\omega_j).
$$

Indeed, the factors are positive near one, and $-\log F_\eta(x)\sim c_\eta|x|\log(1/|x|)$ has a uniform relative error bound on a shrinking window. Also $\sum_j|s_j|\log(1/|s_j|)=V[H(\omega)-\log V]$ and $H(\omega)\geq\log(1/\max_j\omega_j)\to\infty$. These relations give the limit.

For example, at fixed aspect ratio and fixed total logarithmic time take each of the $N$ laps as an independent block. When the total absolute lag tends to $V_*>0$, the reading is $N^{-c_\eta V_*+o(1)}$. Reversing every other lap in an even-length sequence gives exactly one for a single ordinate retained throughout, while refreshing at each lap still gives this decay. With fixed total time on the constant-speed clock, a fixed aspect ratio gives per-lap lag $O(N^{-2})$. The total logarithmic loss with refresh is then $O(\log N/N)$ and tends to zero. The arithmetic distinction depends on both the clock and the timing of spectral sampling.

### Which Hopf direction best separates the paths at instruction boundaries? {#ou-native-padding-hopf-ticks}

`MODEL` Use the equal-leg input $q=e^{iu}e^{ju}$ and let $a=2u\in(0,\pi/2)$. After each instruction, read $h_m(p)=pm\bar p$ for one fixed unit imaginary quaternion $m$. Compare the two-axis word $W=(1,33,1,65)$ with the direct word $D=(1,14)$. Insert any inverse pair $(g,30030/g)$ before, between, or after the two addresses of $D$. Measure the largest Euclidean chord between simultaneous sphere readings, then minimize this value over the padding choices. The result is

$$
\Delta(m)=2\sin a\sqrt{1-\max\{(m\cdot i)^2,(m\cdot e)^2\}},
\qquad e=i\cos a-k\sin a .
$$

For front and middle insertions, reading $3$ is the state following the first gate of $D$. Its relative rotor against the state of $W$ has axis $i$ and spinor angle $a$. For end insertions the two states at reading $2$ are $C_iq,C_kq$, whose relative rotor has axis $\pm e$ and the same spinor angle $a$. A relative rotor about a unit axis $v$ gives Hopf-image chord $2\sin a\sqrt{1-(m\cdot v)^2}$. The middle insertion $(1,33,910,14)$ and the end insertion $(1,14,462,65)$ each match the spinor states of $W$ at every other reading. Both lower bounds from the forced readings are therefore attained in their respective groups. Only $m=\pm j$ is perpendicular to both $i,e$ and attains the maximum separation $2\sin a$.

`CERT` For $q=(4+2i+2j+k)/5$, enumeration of the $192$ insertions gives $190$ distinct words. At $m=i$, the two words $(1,33,910,14)$ and $(1,3003,10,14)$ match the Hopf images of $W$ at every sampled time. At $m=j$, the minimum separation over all candidates is $8/5$. This is the distance between two discrete records measured at the tick of their greatest difference.

`ARGUED` A length-independent test survives arbitrarily many insertions of inverse gates in both programs. Keep the rational input and the $j$ analyzer above. Record a route as a sequence of vertices given by its Hopf images. An insertion of $g,g^{-1}$ adds only an excursion $A,B,A$ at some vertex $A$. Collapse consecutive equal vertices, then traverse the sequence, popping the last vertex whenever an edge immediately retraces its predecessor. The resulting reduced graph path is invariant under an inserted excursion. The same property holds after any fixed grouping of the vertices and reduction of the resulting group sequence.

`CERT` Take every Hopf image in the native orbit, join two images when their squared chord distance is strictly less than $32/125$, and group by connected component. Exact traversal under the gates gives $288$ spinors and $60$ distinct images. The distance graph has $12$ singleton components and $8$ components of six images each. Write $A,B,C,D'$ for four distinct components. The direct route reads $A,B,C$ and the broken route reads $A,B,A,D',C$, reducing to $A,D',C$.

`ARGUED` Hence, for any insertions of inverse pairs into both programs giving the same final instruction count, at least one synchronized Hopf chord reaches $\sqrt{32/125}$. If all distances were strictly smaller, the synchronized vertices would be in the same components and the component records would agree at every tick, contradicting their distinct reduced paths. This lower bound covers nested insertions. Its optimality remains open.

### When does linearization amplify an error? {#ou-native-word-error-transport}

`ARGUED` On two inputs to the same native word, multiplication by the left and right unit rotors preserves the real inner product exactly. Both spherical distance and projective distance after sign identification are therefore preserved. If a new error enters each diagonal instruction in the preceding experiment, the outcome depends on correlations. Let $G_j$ be the intended spatial rotation and execute $\exp(\epsilon[Z_j]_\times)G_j$, where $[z]_\times v=z\times v$. Write $P=G_m\cdots G_1$ for the intended product and $\widehat P$ for the realized product. For fixed word length and bounded perturbations, transport each error direction to the terminal frame by the rest of the program to obtain

$$
\widehat P P^{-1}
=I+\epsilon\left[\sum_{j=1}^m H_jZ_j\right]_\times+O(\epsilon^2),
\qquad H_j=G_m\cdots G_{j+1},\qquad H_m=I.
$$

For independent centered local errors with $\mathbb E|Z_j|^2=1$, the expected squared norm of the vector inside the brackets is $m$. Thus the first-order root-mean-square angular errors are $\sqrt2|\epsilon|$ for the direct two-instruction program and $2|\epsilon|$ for a four-instruction program. For perturbations bounded by one at each step, choosing all $H_jZ_j$ along one common unit vector gives the worst first-order error $m|\epsilon|$. For an even number of steps, opposite pairs of transported directions cancel the entire first-order term. All use the same linearization. Amplification, preservation and cancellation depend on where error enters and how the errors are correlated.

## Transported frames at fixed log time and fixed speed {#ou-native-right-loop-frame-budget}

`MODEL` On the unit round spinor sphere, carry an oriented tangent frame by Levi-Civita transport. Compare a positive acute right route of leg angles $a,b$ with the direct short arc between its endpoints. Read the transported frames as projective spinors in the same calibrated apparatus. The [spherical excess formula](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-isotropic-speed-transport) gives the magnitude $\Phi$ of their relative rotation about the triangle's normal, with $k=\tan(a/2)\tan(b/2)=\tan(\Phi/2)$. The root-mean-square difference of the labeled native returns is exactly $k/\sqrt{8(1+k^2)}$. For two shrinking legs it is asymptotic to $ab/(4\sqrt8)$. This measures a frame discrepancy even when the one-leg and two-leg log times agree.

`ARGUED` Close each triangle by the reversed direct arc. Put $T(u)=-K\log\cos u$ with $K>0$. The complete loop costs $L=2[T(a)+T(b)]$ in log time. Each loop satisfies $\Phi<L/(4K)$, and the limiting coefficient is sharp. Indeed with $x=\tan(a/2),y=\tan(b/2)$ one has $2\arctan(xy)<2xy\leq x^2+y^2$, and $T(a)/K=\log[(1+x^2)/(1-x^2)]\geq2x^2$, with the same inequality for $b$. The principal angle of a product of loop rotations is at most the sum of their angles, by the triangle inequality for rotation distance.

In the continuous control model allow each loop to start again at the common basepoint with its tangent plane and orientation freely chosen. At fixed total log time $t$, the attainable limiting frame rotations for shrinking right triangles are exactly those with principal angle at most $\min(\pi,t/(4K))$. For attainability choose $n$ equal-sided triangles with $4nT(a)=t$. Then $n\Phi\to t/(4K)$ since $\Phi\sim a^2/2$. In a common plane each loop orientation supplies either sign, so the total angles form a mesh of spacing $2\Phi$ on $[-n\Phi,n\Phi]$. Choosing the plane sets the desired rotation axis. Under a fixed physical time and the same constant arc speed, the total traversed length is bounded. If all legs shrink, $\sum\Phi\to0$, since each $\Phi$ is bounded by a constant times the largest leg length times its loop perimeter. This leaves only the identity frame rotation in that limit.

`ARGUED` Repetition tests extend to frame transports about different axes. For two proper rotations $A,B$ let $D(A,B)=\|A-B\|_{\rm F}/8$, the root-mean-square difference of their labeled returns. Repeating each route with its own transport gives $A^k$ or $B^k$. Two and three repetitions satisfy the sharp bound

$$
D(A,B)\leq\varphi\max\{D(A^2,B^2),D(A^3,B^3)\},
\qquad \varphi=(1+\sqrt5)/2.
$$

For the proof put $u_0=\varphi^{-2}$ and $\lambda=2(1-u_0)/(3-2u_0)$. For any two unit complex eigenvalues with phase difference $2x$, set $u=4\cos^2 x$. The exact identity

$$
\lambda u+(1-\lambda)(u-1)^2=u_0+(1-\lambda)(u-u_0)^2
$$

bounds the weighted sum of $\sin^2(2x)$ and $\sin^2(3x)$ below by $u_0\sin^2 x$, after multiplication by $\sin^2 x$. Diagonalize the two rotations separately with orthonormal complex eigenbases $(v_i),(w_j)$ and eigenvalues $\alpha_i,\beta_j$. The squared Frobenius distance at repetition $k$ is $\sum_{ij}|\langle v_i,w_j\rangle|^2|\alpha_i^k-\beta_j^k|^2$. Applying the weighted scalar bound under this sum gives the result even for noncommuting rotations. Taking $A=I$ and $B$ a rotation through $4\pi/5$ realizes equality.

More generally, with any consecutive positive counts $m,m+1$, bi-invariance of $D$ and $A=A^{m+1}A^{-m}$ give $D(A,B)\leq D(A^{m+1},B^{m+1})+D(A^m,B^m)$. Both estimates assume the same frame calibration on the two routes and reproducible composition of their transport maps.

How much does the frame calibration contribute to the repetition test? Suppose each traversal reports only the trace of a proper rotation. At repetition $k$ this determines $\cos(k\theta)$ for the principal angle $0\leq\theta\leq\pi$. For coprime counts $m,n$, the pair of scalar traces leaves exactly $(m-1)(n-1)/2$ unordered pairs of distinct principal angles with identical readings. Each ambiguous pair is

$$
\left\{\pi\left|\frac{j}{m}-\frac{\ell}{n}\right|,\
\pi\left(\frac{j}{m}+\frac{\ell}{n}\right)\right\},
\qquad
1\leq j<m,\quad 1\leq\ell<n,\quad \frac jm+\frac\ell n<1 .
$$

Indeed two matching cosines imply that at each frequency the phases are equal or conjugate. If the same choice works at both frequencies, coprimality fixes the principal angle. For distinct angles the choices must be opposite. Their half-sum and half-difference are then positive integer multiples of $\pi/m$ and $\pi/n$ in one order or the other. This gives the displayed pairs. The fractions cannot be equal or sum to one by coprimality. Their denominators identify the order uniquely, and the involution $(j,\ell)\mapsto(m-j,n-\ell)$ leaves half the choices with sum below one.

One further trace at $m+n$ distinguishes every listed pair. Indeed $\cos((m+n)\theta)=\cos(m\theta)\cos(n\theta)-\sin(m\theta)\sin(n\theta)$. The product of the two sines changes sign between the candidates and is nonzero there. For two and three traversals the only ambiguity is $\theta=\pi/6$ or $5\pi/6$. The fifth traversal separates them. These scalar data determine a principal angle. Reconstructing a spatial rotation axis needs directional observations.

The rational native square reaches the angular rate $1/(4K)$ along a specified axis. Start at the normalized integer vertex $q=B/M$. Use the column swap $C$, then the diagonal word $RC$, then the row swap $R$. These words visit $q,Cq,Rq,q$ and are read at their endpoints along short arcs. The right corner is at $q$. Both adjacent legs have $\cos a=1-1/M$, so one cycle has angular magnitude and clock time

$$
\Phi_M=2\arctan[1/(2M-1)],\qquad
\tau_M=-4K\log(1-1/M).
$$

In the body frame at $q=q(\theta,\theta)$ from the square construction, the row tangent is $j$ and the column tangent is $i\cos(2\theta)+k\sin(2\theta)$. Their unit normal is $i\cos a-k\sin a$ up to sign, since $2\theta=\pi/2-a$. The normal is parallel along the great two-sphere of the loop. Thus repeated loops about this basepoint rotate about the same axis, tending to $i$ in body coordinates as the integer height increases.

At target log time $t>0$ run $m=\lfloor t/\tau_M\rfloor$ cycles. The actual time tends to $t$ and coherent orientation gives a signed angle tending to $t/(4K)$. If orientations are instead sampled independently and uniformly at each return, let $D_m$ be the root-mean-square labeled reading difference from the initial frame. For this sampling law $\mathbb E D_m^2=[1-(\cos\Phi_M)^m]/16\to0$. Indeed the characteristic function of the sum of the signed angles is $(\cos\Phi_M)^m$ at unit argument, and $m\Phi_M^2\to0$. The two orientation procedures have exactly the same word clock at every finite height and cycle count.

## What survives when the addresses are erased? {#ou-unlabeled-native-return-histogram}

`ARGUED` Suppose the observer retains only the multiset of all $64$ exact return readings taken once per address. For the four tetrahedral triples $v_i$ form $M_{ij}=v_i^\mathsf{T}O_qv_j$. From the centered values $8b-5$ one obtains the unordered magnitudes of these $16$ entries with a known fourfold repetition. Away from a finite union of exceptional linear sections of the rotation group, the multiset determines the rotation up to independent proper cube rotations on its left and right, and transposition.

Here is a reconstruction. A row or column sums to zero since $\sum_i v_i=0$. Generically the only sets of four distinct magnitudes admitting a signed zero sum are precisely the four rows and four columns. To justify this, write $V$ for the matrix with columns $v_i$. A coefficient array $C$ gives an identity for every rotation precisely when $VCV^\mathsf{T}=0$, since rotations span the real three-by-three matrices. For example, linear combinations of diagonal half-turns and the identity project onto individual coordinate axes, and multiplication by proper signed permutation matrices supplies every matrix unit. The row space of $V$ is the orthogonal complement of the all-ones vector. Therefore the kernel consists of arrays $C_{ij}=u_i+w_j$. If both lists vary, an entry vanishes only at matching values of $u_i$ and $-w_j$. Each list has largest multiplicity at most three, so at most $3\cdot3+1\cdot1=10$ entries vanish. A nonzero identity supported on at most four entries is consequently one complete row or column with a common coefficient. All further four-term cancellations, zeros and equal magnitudes occur on a finite union of proper linear sections. Its complement is dense because the rotation group is connected and the entries are real analytic.

Within each recovered quartet the relative signs are unique up to simultaneous reversal. Two quartets in the same family are disjoint and each row meets every column once. This recovers the square grid up to independent row and column permutations and exchange of the two families. Agreement at its intersections fixes all relative signs up to one overall change. Finally $VV^\mathsf{T}=4I$ gives $O_q=VMV^\mathsf{T}/16$. Permuting the tetrahedron induces orthogonal symmetries on the two sides and exchanging rows and columns transposes the rotation. The remaining overall sign is fixed by the requirement of positive determinant after choosing the two symmetries. Absorbing possible minus signs into them gives proper cube rotations. Conversely every such transformation preserves the unlabeled distribution. These readouts consequently determine a finite class of orientations for a generic state.

Even at exceptional orientations an unlabeled moment detects the cube frames. Let $Z=8b-5$ for a uniform address and $m_4=\mathbb E Z^4$. For a fixed vector $v$ the fourth moment of its scalar product with a uniform sign triple is $3\|v\|^4-2\sum_i v_i^4$. Apply this first with $v=O_qr$, then to the rows of $O_q$, to obtain

$$
m_4=9+4\sum_{ij}(O_q)_{ij}^4\leq21.
$$

Equality means each unit row is supported on a single coordinate. It identifies exactly the proper signed permutation matrices, all of which give the same histogram. Put $D=(21-m_4)/4$. If $D<1/2$, each row's largest squared entry is at least its sum of fourth powers and exceeds $1/2$. The chosen columns are therefore distinct. Recording their signs gives a permutation matrix with signs $P$ satisfying $\|O_q-P\|_{\rm F}^2\leq2D$, by summing the rowwise squared distances. It has positive determinant since an improper orthogonal matrix is at Frobenius distance at least $2$ from a proper one.

The first directional information in this moment near a cube frame enters at fourth order. Take $O_q$ to be a rotation by $\theta$ about a unit axis $n$ relative to such a frame. With $S_4=\sum_i n_i^4$, expansion gives

$$
m_4=21-16\theta^2+(22/3+14S_4)\theta^4+O(\theta^6).
$$

Indeed the diagonal entries are $1-(1-\cos\theta)(1-n_i^2)$ and the off-diagonal fourth powers together contribute $2S_4\theta^4+O(\theta^6)$, pairing transposed entries to cancel odd powers. Thus the fourth moment estimates angular distance to leading order with the same coefficient along every axis. Its inverse angle scale is proportional to the square root of the measured fourth-moment deficit.

There is also a finite inverse at exceptional orientations. Place the sixteen magnitudes with arbitrary signs into a four-by-four array $M$, retaining multiplicities. A candidate is realized by a proper rotation exactly when all of the following tests hold. Its row and column sums vanish, $M^\mathsf{T}M=16I-4\mathbf1\mathbf1^\mathsf{T}$, and $VMV^\mathsf{T}/16$ has positive determinant. Necessity follows from $M=V^\mathsf{T}O_q V$. For sufficiency, $V^\mathsf{T}V/4$ projects onto $\mathbf1^\perp$, on which $M/4$ is an isometry by the Gram condition. Thus $VMV^\mathsf{T}/16$ is orthogonal and reproduces $M$. Testing the finite signed arrangements and identifying cube and transpose symmetries gives all candidate classes for that particular histogram.

At a generic orientation the recovery also has an explicit tolerance. Let $g>0$ be the minimum of the sixteen magnitudes, their pairwise separations and the absolute values of all nonzero signed sums of four distinct entries of the magnitude list. Suppose the recovered magnitudes each have error at most $\varepsilon<g/8$. Their order is preserved. Every true signed quartet has measured sum of magnitude at most $4\varepsilon$, while every incorrect signed combination has magnitude at least $g-4\varepsilon>4\varepsilon$. Hence the same rows, columns and relative signs are recovered. Up to the allowed symmetries, the linear estimate $V\widehat M V^\mathsf{T}/16$ differs from the true matrix by at most $\varepsilon$ in Frobenius norm: $\|\widehat M-M\|_{\rm F}\leq4\varepsilon$ and the operator norm of $V$ is $2$. The combinatorial margin $g$ is required for this generic error guarantee.

## Reading the erased addresses through the paired zeros {#ou-unlabeled-native-spectral-probe}

`MODEL` Assume classical RH and take a signed ordinate $\Gamma$ from the [centered full Poisson preparation](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp), independently of the uniformly drawn gate. Use the centered return $Z=8b-5$ as phase gain and record $G_q(t)=\mathbb E\cos(t\Gamma Z)$. This specifies a coupling of the gate readout to the arithmetic reference. From the paired-ordinate cusp with coefficient $A_{\rm P}/2$, averaging the finitely many gate gains gives

$$
\lim_{t\to0}\frac{1-G_q(t)}{|t|\log(1/|t|)}
=\frac{A_{\rm P}}2\,\mathbb E|Z|.
$$

`ARGUED` This coefficient has an exact angular range in which it depends only on the distance from a cube frame. Reduce the frame to the identity by relabeling the sign triples, and let $\theta$ be the relative rotation angle. For $0\leq\theta\leq\arcsin(1/3)$, each $\ell^\mathsf{T}O_qr$ keeps the sign of $\ell\cdot r$ or reaches zero. Indeed the two normalized input vectors have absolute inner product $1$ or $1/3$, and the shortest angular distance to the orthogonal plane is the arcsine of that magnitude. Therefore

$$
\mathbb E|Z|=\tfrac12\operatorname{tr} O_q=\tfrac12+\cos\theta.
$$

The matrix $\mathbb E[\operatorname{sign}(\ell\cdot r)\ell r^\mathsf{T}]$ is scalar by coordinate sign and permutation symmetry. Its trace is $\mathbb E|\ell\cdot r|=3/2$, proving the formula. The radius is sharp for an identity uniform in the rotation axis. Rotate a pair with normalized overlap $1/3$ along the shortest arc to orthogonality and continue slightly farther. Its absolute value now strictly exceeds its original signed linear continuation, while every other term is at least its own continuation. Hence the trace formula fails just beyond that radius on this path. In the interior the leading spectral coefficient gives the angle and is identical for all axes at that angle.

`ARGUED` The full delay trace determines the entire unlabeled histogram in this model. For $0<s<1$ define

$$
I_s(G)=\frac{\int_0^\infty[1-G(t)]\,dt/t^{1+s}}
{\int_0^\infty(1-\cos u)\,du/u^{1+s}}.
$$

The denominator is finite and positive. Nonnegative integration followed by the substitution $u=t|\Gamma Z|$ gives $I_s(G_q)=\mathbb E|\Gamma|^s\,\mathbb E|Z|^s$ by independence, including records with $Z=0$. The arithmetic factor is known from the ordinate preparation. It is positive and finite for $s<1$ by the $O(T\log T)$ zero count and the Poisson weight of order $|\gamma|^{-2}$ in the tail.

Use $s=k/17$ for $k=1,\ldots,16$. The tetrahedral grid gives sixteen equally weighted magnitudes including repetitions. Hence $16 I_{k/17}(G_q)/\mathbb E|\Gamma|^{k/17}$ is the $k$th power sum of the sixteen numbers $|M_{ij}|^{1/17}$. The Newton identities determine their monic polynomial from these sixteen sums, starting with leading coefficient one. Its roots, including multiplicities and zero, recover the magnitudes after taking seventeenth powers. Thus equality of full arithmetic delay traces is equivalent to equality of the unlabeled gate histograms, even at exceptional orientations. The sixteen inputs to the inversion are integrals of the full trace. A finite observation window supplies truncated integrals with a separate error.

`ARGUED` A finite delay window gives quantitative control of this inverse. Let $B_s=\int_0^\infty(1-\cos u)\,du/u^{1+s}$. On $[h,L]$ suppose the error in the measured trace is uniformly at most $\varepsilon$, with $0<h<1<L$. The paired-zero cusp and $|Z|\leq3$ give $1-G_q(t)\leq C t[1+\log(1/t)]$ for sufficiently small positive $t$, uniformly in the gate orientation. Indeed the extra gain term $|Z|\log(1/|Z|)$ is bounded on this gain range with its continuous value at zero. Denote the integral calculated only on the measured interval using those readings by $\widehat I_s$. Then

$$
B_s|\widehat I_s-I_s|\leq
C h^{1-s}\left[\frac{1+\log(1/h)}{1-s}+\frac1{(1-s)^2}\right]
+\frac{\varepsilon h^{-s}}s+\frac{2L^{-s}}s.
$$

The three terms follow by integrating the cusp bound below $h$, the uniform error inside the window and the bound $1-G_q\leq2$ above $L$. For instance, take $h=\varepsilon/\log(1/\varepsilon)$ and $L=1/\varepsilon$ as $\varepsilon\to0$. The errors of all sixteen recovered power sums are then $O(\varepsilon^{1/17}[\log(1/\varepsilon)]^{16/17})$, with constants depending on the calibrated arithmetic preparation. The Newton coefficients are polynomial functions of these bounded sums. If the sixteen transformed gains are distinct, simple-root inversion is locally Lipschitz, with the sensitivity at a root $u_j$ involving $1/|\prod_{i\ne j}(u_j-u_i)|$. Thus a quantitative assignment of individual gains also requires their separation. The integral estimate itself remains applicable when gains coincide.

## 3.4.1.1.3.2 Closed gate words at fixed elapsed time {#calibration-ou-native-clock-loops}

`ARGUED` Reading the intermediate instructions can change a Hopf phase even when a whole word acts as the identity. Use gate $30$, with left rotor $L=(1+i+j+k)/2$ and right rotor $\bar L$, so it sends $q$ to $LqL$. Three repetitions restore every input since $L^3=-1$. At input $q=1$ put $u=(i+j+k)/\sqrt3$. The gate visits $1,L^2,L^4,1$ in order, advancing each time through the short arc of angle $2\pi/3$ on the oriented great circle $e^{tu}$. Along that circle the reference Hopf connection reads $\langle u,i\rangle\,dt=dt/\sqrt3$. One full word has

$$
J=2\pi/\sqrt3.
$$

Inserting any number $n$ of these identity words at this same preparation leaves the implemented gate action fixed. When the intermediate short arcs are recorded, their horizontal phases $e^{-2\pi i n/\sqrt3}$ are dense on the circle because $1/\sqrt3$ is irrational. These instruction-level arcs have endpoint overlap $-1/2$, outside the positive-overlap domain of the previous logarithmic clock. The horizontal transport remains well-defined on them. Endpoint-action equivalence alone therefore permits an entire dense set of phases in this specified transport model.

Positive-overlap gates already allow an ambiguity that grows under concatenation at fixed elapsed time. Use the threefold $30030$ cycle and its inverse $1$ cycle at the same $q=w+ri$ described above. Write $b=a\tan(a/2)>0$. Choose either cycle on each of $n$ repetitions. All histories restore the spinor and take exactly $3nT(a)$ with the positive logarithmic clock. With $k$ forward choices their relative phase against the all-reverse history runs through $\{e^{2ikb}:0\leq k\leq n\}$, since the forward connection integral is $-b$ and the reverse integral is $b$.

If $b/\pi=p/d$ in lowest terms, the number of distinct equal-time phases is $\min(n+1,d)$. If $b/\pi$ is irrational there are exactly $n+1$, and for every angular tolerance the relative phases eventually cover the whole circle within that tolerance. The latter follows from density of irrational rotations and compactness. Since $b$ increases strictly from $0$ to $\pi/2$ as $a$ runs from $0$ to $\pi/2$, the resonant angles are countable and dense. There are irrational choices at arbitrarily small positive arc lengths. For example choose $b/\pi=\sqrt2/N$ for integers $N\geq3$. The projected paths and horizontal connection are measured throughout each history. Holding the total positive elapsed time and the endpoint action fixed at each count still allows the indicated growing phase set.

Can phases still spread when the total physical clock reading is kept at one prescribed value as the arcs shrink? Fix $t>0$ and $K>0$, put $H=t/(3K)$, and for each repetition count $n$ prepare the common arc angle $a_n=\arccos(e^{-H/n})$. Every history of $n$ forward or reverse triples then takes exactly $t$ and returns to its own initial spinor, which tends to $1$ as $n$ grows. Let $b_n=a_n\tan(a_n/2)$. The lifted connection readings form the equally spaced set $\{(2k-n)b_n:0\leq k\leq n\}$. Since $x=-\log\cos a$ gives $a\tan(a/2)=x-x^2/6+O(x^3)$, the endpoints approach $\pm H$ with $nb_n=H-H^2/(6n)+O(n^{-2})$. The spacing $2b_n$ tends to zero. The complete set of real limiting readings is therefore $[-t/(3K),t/(3K)]$. On reducing modulo $2\pi$ it covers the entire phase circle exactly when $t\geq3\pi K$.

For every finite positive arc the strict inequality $a\tan(a/2)<-\log\cos a$ holds. The derivative of the difference is $\int_{a/2}^a\sec^2 v\,dv-(a/2)\sec^2(a/2)>0$. Thus finite histories stay inside the limiting endpoints. The choice of orientations matters: with independent equally probable orientations the lifted reading has mean zero and variance $nb_n^2\leq H^2/n$, so it converges to zero in mean square. Controlled histories and unbiased random histories can therefore have different limiting phase observations at the very same positive elapsed time. This threshold uses the native triple family, the specified logarithmic clock and this connection.

The time required to fill the phase circle depends on the allowed native cycles. There is a four-gate identity with a lower threshold. Start at $q=w+rj$ and apply the addresses $14,910,14,910$. The product of the four conjugating rotors is $-1$, giving the identity action on every spinor. The imaginary directions of this preparation visit $j,k,-j,-k,j$ at common radius $r$. Every neighboring overlap is $s=1-r^2=\cos a>0$. Each directed cross product contributes $r^2$ in the $i$ direction, and the linear terms telescope. The exact reference integral and elapsed time are $-4a\tan(a/2)$ and $4T(a)$ respectively. Reversing the four steps switches the integral's sign. The three-dimensional geodesic turns are near-right: their exact interior cosine is $-(1-s)/(1+s)$.

At fixed total time $t$, choose $a_n=\arccos(e^{-t/(4Kn)})$ and use either orientation for each of $n$ circuits. The complete set of lifted limiting readings is $[-t/K,t/K]$, by the same shrinking-mesh argument. Consequently the full circle is attainable in the limit at every $t\geq\pi K$, including times below the threshold for the three-gate cycles. The factor comes from the four signed area contributions of this polygon. These are explicit attainable sets for the two specified circuit families; optimizing over all admissible paths would require a separate bound.

## 3.4.1.1.3.3 Right-angle continuity at the joins {#calibration-ou-native-right-junctions}

`ARGUED` An exact right turn at **every** junction imposes a different concatenation rule. Return to [the $A>B$ preparation](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-four-leg-native-gates) and let $p=(A,B,0)$, $u=(0,A,B)$, $v=(-B,0,A)$. Repeating the three gates $30030,14,65$ twice visits the imaginary directions $p,u,v,-p,-u,-v,p$ at common radius $r$. The six-gate action is the identity. Every neighbor overlap is $s$ and every overlap two steps apart is $s^2$, including across the join when the circuit is repeated. Thus all corners are right. The oriented cross products of these directions sum to $2(1+AB)(1,-1,1)$. Using $r^2(1+AB)=1-s^2$, the reference Hopf connection integral is exactly $J=-2a\sin a$, and the positive clock time per circuit is $6T(a)$.

On the twelve-direction tetrahedral orbit of this preparation, an ordered first edge forces the entire equal-leg right path. A neighbor must have imaginary-direction dot product $AB$ and the vertex two steps away must give $-AB$. Apart from $\pm AB$ the possible dot products are $\pm1$ and $\pm(A^2-B^2)$, distinct throughout $0<AB<1/3$. For example, after $p,u$ the neighbors of $u$ with dot $AB$ are $(\pm A,B,0)$ and $(\pm B,0,A)$. Only $v$ also has dot $-AB$ with $p$. Direct enumeration gives a unique continuation on each of the $48$ directed edges and partitions them into eight oriented six-cycles. Their signed $i$-area sums all have the same absolute value. On this orbit, reversing a completed circuit while insisting on the same positive edge length violates the right-turn condition at the join.

For fixed elapsed time $t$, take $a_n=\arccos(e^{-t/(6Kn)})$ and concatenate $n$ circuits without a reset. The possible limiting lifted integrals for paths keeping every corner right are precisely $\pm2t/(3K)$, since each full circuit keeps its orientation and $a_n\sin a_n\sim t/(3Kn)$. If the clock procedure explicitly permits a reset of the entering direction between circuits, each circuit independently admits either orientation as a control choice. The limiting readings then fill $[-2t/(3K),2t/(3K)]$. The two experimental rules share the same vertices, clock, within-circuit right angles and total elapsed time. Their distinction is the constraint imposed at the joins.

The unique continuation has a finite angular tolerance. Fix the neighbor overlap $s$ on the twelve-direction orbit, and write $\psi$ for the interior angle of a candidate continuation. If the first and third imaginary directions have dot product $d$, then $\cos\psi=r^2(d+AB)/(1-s^2)$. Put $D=A^2-B^2>0$. Each edge has the three possibilities $d=1,AB,-AB$, plus one of $-D,+D$. For $p=(A,B,0)$ followed by $u=(0,A,B)$ the fourth value is $-D$. Enumerating the neighbors of each vertex gives $24$ directed edges with each sign. The choice $d=-AB$ is the unique right turn on every edge. Over all edges, the least absolute cosine of an incorrect choice is

$$
g(s)=\min\left\{\frac{s}{1+s},\frac{\sqrt{4+4s-3s^2}-s}{2(1+s)}\right\}.
$$

The first branch comes from $d=AB$ and is minimal up to $s=(1+\sqrt{13})/6$. The second comes from $d=-D$ and is minimal from that value onward. For example $g(1/2)=1/3$. As $a\to0$, the worst-case margin $g(\cos a)$ tends to $(\sqrt5-1)/4=\sin(\pi/10)$, so the closest incorrect continuation anywhere on this orbit misses the right angle by $18$ degrees in the limit.

In raw endpoint overlap the minimum separation over all edges is $(1-s^2)g(s)\sim a^2\sin(\pi/10)$. If each candidate's overlap is observed with absolute error at most $\delta$ and $s$ is calibrated exactly, a threshold on its deviation from $s^2$ distinguishes every correct continuation whenever $2\delta<(1-s^2)g(s)$. At an edge attaining the minimum, the correct and nearest incorrect choices have an observation in common as soon as their two error intervals overlap.

`ARGUED` How close to right must **every** join remain for the two limiting phases to persist? One direction reset already realizes every limiting reading in $[-2t/(3K),2t/(3K)]$ if its location may depend on the desired phase. For $n$ six-gate circuits, take the first $k$ in one orientation and the remaining $n-k$ in the other. There is at most one faulty join, and the resulting signed circuit count is $2k-n$. At the reversal the first new edge retraces the preceding edge. The interior angle there is zero, giving $|\cos\psi|=1$; all other tested interior cosines vanish. Thus for any finite $p>0$ the mean $p$-th power of the corner residual over $6n-1$ interior joins is at most $1/(6n-1)$, tending to zero. Yet with the same total time the limiting signed readings fill the full interval. Uniform control below the gap and control of a path average have different consequences for this experiment.

For a statistical alternative, let a path have $M=6n-1$ interior joins and let the probability of an incorrect continuation be at most $p_n$ at each join, conditional on correct continuation so far. Then the probability of any error is at most $Mp_n$, without an independence assumption. Since $a_n^2\sim t/(3Kn)$ at fixed clock time, $p_n=o(a_n^2)$ suffices for the path to follow one strict orientation with probability tending to one. With independent error flags of common rate $p_n$ the exact no-error probability is $(1-p_n)^M$, tending to $e^{-c}$ when $Mp_n\to c$. This last probability concerns uninterrupted right continuation. The phase recorded after a fault also depends on the subsequent instructions.

## 3.4.1.1.3.4 Geometric phase under changes of orientation {#calibration-ou-right-loop-orientations}

`ARGUED` At every fixed leg angle $0<a<\pi/2$, some orientation of this six-edge right circuit has a nontrivial phase for any smooth principal circle connection on the Hopf bundle. Assume that any unit quaternion $S$ can left translate the entire spinor path $P_a$ while the measured connection stays fixed. This requires continuous control of the frame of the preparation and its paths. Each translated circuit $SP_a$ still closes with the same leg lengths and right angles, including the joins. For the phase chord distance from $1$ after $m\ge1$ repetitions, the sharp bound over smooth connections and orientations is

$$
\inf_{\alpha'}\max_{S\in SU(2)}
  \left|1-\exp\!\left(-im\oint_{SP_a}\alpha'\right)\right|
  =2|\sin(m a\sin a)|.
$$

Write $\alpha'=\alpha+n^*\beta$, with $n$ the Hopf map and $\beta$ a smooth one-form on its base. The reference connection $\alpha$ is left invariant. Averaging the pullbacks of $\beta$ by the induced base rotations, using normalized Haar probability on $S$, gives a rotation-invariant one-form. A half-turn about the normal at any basepoint reverses every tangent vector there, so this average form vanishes. The continuous real function $S\mapsto\oint_{SP_a}\alpha'$ therefore has mean equal to the reference integral $-2a\sin a$. The orientation space is compact and connected, so some orientation takes exactly that value. Repeating its circuit $m$ times proves the lower bound. The reference connection attains equality in every orientation. In particular the one-circuit bound is positive throughout the open interval of leg angles. For $m=2$ the unique leg angle satisfying $2a\sin a=\pi/2$ guarantees an orientation with phase exactly $-1$ after two circuits for every smooth principal connection.

What range of Hopf phases can a single right corner produce against the direct arc? In the round AXIOM-Ω spinor geometry choose the corner at $1$ and endpoints $x=\cos a+u\sin a$, $y=\cos b+v\sin b$, with orthogonal unit imaginary directions $u,v$ and $0<a,b<\pi/2$. The direct length is $c=\arccos(\cos a\cos b)$. The logarithmic times agree for every such orientation. Follow $x$ to $1$ to $y$, then return from $y$ to $x$ by the short arc. Write $h=c/\sin c$. For the reference Hopf connection, its signed integral is the $i$ component of the vector

$$
V=(-a+h\cos b\sin a)u+(b-h\cos a\sin b)v+h\sin a\sin b\,(u\times v).
$$

Indeed the radial legs give $-au+bv$, and the returning arc contributes $h\operatorname{Im}(\bar y x)$. The coefficient $h\sin a\sin b$ is positive. Allow all oriented orthogonal pairs $(u,v)$ and put $L=|V|$. The possible real integrals are exactly $[-L,L]$, including zero. Under uniform rotation of the pair their distribution is uniform on that interval, since a fixed component of a uniformly rotated unit vector is uniform on $[-1,1]$. For an integer repetition count $m>0$ their mean phase is $\sin(mL)/(mL)$.

This also gives an exact bound when the connection is unknown. Allow arbitrary left translations of each comparison as well as arbitrary orientations of the right corner. For a smooth principal Hopf connection write $J'$ for the translated loop integral. For a fixed oriented pair, the Haar mean over left translations is the reference integral by the vanishing of the averaged base one-form. Some translation therefore realizes that reference value. As the pair varies, every number in $[-L,L]$ occurs for the unknown connection. The reference connection itself realizes exactly this interval, hence

$$
\inf_{\alpha'}\max_{\rm placements}|1-e^{-imJ'}|=2\sin\bigl(\min(mL,\pi)/2\bigr).
$$

Here the placements include changes of the basepoint and of the tangent frame. Thus equality of one observed phase is possible for every such connection, while some placement has a detectable relative phase at the very same positive leg lengths and elapsed time.

## 3.4.1.1.3.5 Curvature from circular paths {#calibration-ou-hat-curvature-inversion}

`ARGUED` A finite loop can also test which spatial variations of a Hopf connection an observer can identify. Allow the gate-$30$ circuit at input $1$ and continuously adjustable left frame translations. Its great circle is $q(u)=e^{u v}$ with $v=(i+j+k)/\sqrt3$ and $0\leq u\leq2\pi$. The projected direction rotates about $v$ through angle $2u$ at constant height $c=1/\sqrt3$. It traces the positively oriented boundary of the cap twice. For curvature $-\kappa\omega/2$, the horizontal phase is therefore $\exp(iM_c\kappa(p))$, where the cap center is $p$ and $M_c\kappa(p)=\int_{p\cdot n\geq c}\kappa(n)\,d\omega(n)$. For the reference connection the directly computed lift integral $2\pi/\sqrt3$ and the double-cap flux $-2\pi(1-1/\sqrt3)$ differ by one full turn. If the circle phase is known continuously over all cap centers, its real lift is unique after fixing its mean to $2\pi(1-c)$, since the center sphere is simply connected and the curvature multiplier has mean one.

More generally take a double traversal of a circular latitude with a prescribed $-1<c<1$ and scan its center. On a spherical harmonic of degree $\ell$, the cap integral multiplies that component by $2\pi\int_c^1P_\ell(u)\,du$; this follows by rotation symmetry and evaluating a zonal harmonic about its pole. Here $P_\ell$ is the Legendre polynomial. For $\ell\geq1$ integration of its differential equation gives $(1-c^2)P'_\ell(c)/[\ell(\ell+1)]$ for the integral without $2\pi$. Consequently a harmonic is invisible precisely when $P'_\ell(c)=0$. At a hemisphere all positive even degrees disappear: an arbitrarily small multiple of $P_2(n\cdot i)$ added to the unit multiplier gives the same phases at every center. The native height $1/\sqrt3$ sees this mode. Outside a countable set of heights all degree multipliers are nonzero, so one exact continuous scan determines a smooth curvature and hence the connection up to gauge. This statement uses additional frame and latitude controls for the general scan. [NIST spherical harmonic addition formula](https://dlmf.nist.gov/14.30#E9)

Exact recovery from a cap scan has a measurable noise cost. Subtract the known mean-curvature signal and write $f=\kappa-1$. Allow all cap heights as well as all centers and observe the real lifts $M_cf$. On scan data use squared norm $\int_{-1}^1\|M_cf\|_{L^2(S^2)}^2\,dc/(1-c^2)$. It is finite for smooth mean-zero curvature because both limiting caps have zero signal. On each harmonic degree $\ell\geq1$ the scan multiplies the input norm by the exact factor

$$
\sigma_\ell=2\pi\sqrt{\frac{2}{\ell(\ell+1)(2\ell+1)}}.
$$

To obtain it, square the preceding cap multiplier and integrate in $c$. Integration by parts in the Legendre equation gives $\int_{-1}^1(1-c^2)P'_\ell(c)^2dc=2\ell(\ell+1)/(2\ell+1)$. Thus the inverse on degrees up to $D\geq1$ has sharp norm $1/\sigma_D$, growing as $D^{3/2}$. This amplification concerns recovery from additive errors in the lifted, weighted scan data.

There is also a finite-band distinction between one latitude and two. A hemisphere sees every odd degree because $P'_\ell(0)\ne0$ for odd $\ell$. For each positive even degree the derivative at $c=0$ of the multiplier $2\pi\int_c^1P_\ell$ equals $-2\pi P_\ell(0)\ne0$. Consequently for any fixed cutoff $D\geq2$, adding a second height $c=\epsilon$ with sufficiently small $|\epsilon|>0$ identifies every degree up to $D$. With the two lifted scans given equal weight, the inverse norm is of order $1/|\epsilon|$ as $\epsilon\to0$ for fixed $D$. Resolving the degeneracy by moving the latitude only slightly makes the new information correspondingly sensitive to error.

## 3.4.1.1.3.6 Signed zero readings under frame rotation {#calibration-ou-right-spectral-orientations}

`MODEL` A controlled change in the orientation distribution recovers signed arithmetic information that a uniform right-corner scan erases. Use the reference connection and its real loop integral $J$ for the ordered right-angle comparison, retaining a rotation label $U=J/L$. Under uniform orientations $U$ is uniform on $[-1,1]$. Draw the complete RH Poisson ordinate independently of the frame and put $z=\lambda L>0$. With a tunable calibration $\lambda$ record the complex mean of $e^{izU\Gamma}$. In a second scan reweight the frame by $1+\eta U$ for fixed $0<|\eta|\leq1$, which is nonnegative and has uniform-frame mean one. Denote the uniform and tilted means by $G_0(z)$ and $G_\eta(z)$. Writing $F(t)=\mathbb E e^{it\Gamma}$ gives

$$
G_0(z)=\frac1z\int_0^z\Re F(t)\,dt,\qquad \Im G_\eta(z)=\frac{\eta}{z^2}\int_0^z t\,\Im F(t)\,dt.
$$

Uniform frames therefore identify $\Re F$ by differentiating $zG_0(z)$. They cannot distinguish the spectral law from its sign reflection. The tilt gives $\Im F(z)=(z^2\Im G_\eta(z))'/(\eta z)$. This recovers the complete characteristic function whenever the scans cover every positive $z$. Continuity suffices for these integral inversions.

Near zero, [the full-spectrum cusp for the Poisson preparation](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp) gives $1-G_0(z)=(A/4)z[\log(1/z)+B+1/2]+O(z^2\log^2(1/z))$. The paired-ordinate derivative $\mu$ gives $\Im G_\eta(z)=\eta\mu z/3+o(z)$. These conclusions compare the same geometric angle and the same signed spectral law. The observation requires calibrated frame labels and a real lift of the geometric phase. A source of sign information is the controlled orientation bias.

Continue with [the spherical clock law](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-positive-right-clock).

## Spinor Readout with Labeled Gates {#ou-labeled-gate-spinor-readout}

A labeled gate can turn the Clifford-torus split of §38.18 of *Quantum Geometry* into a probe of the hidden spinor. For a unit quaternion $q$ let $R_q$ act on imaginary quaternions by conjugation. The signed imbalance between the two solid tori is $2\kappa_+(q)-1=i\cdot R_q i$. A setting $q\mapsto a q\bar b$ gives the reading $(R_a^{-1}i)\cdot R_q(R_b^{-1}i)$. For a single hexagram each of the two probe axes runs independently through $\pm j,\pm k$. All single-gate settings therefore give the four entries of the transverse submatrix of $R_q$, with known signs. These readings leave a real ambiguity. The trigrams $u_{+++}$ and $u_{+--}$ have the same transverse submatrix and are distinct even up to sign.

If each setting may apply two labeled gates to a fresh copy of the same input, either probe axis can be any of $\pm i,\pm j,\pm k$. This follows by composing the inverse trigram axis permutations twice, with independent choices on the two sides. The signed readings can now recover all nine matrix entries and hence $q$ up to sign. For the preceding ambiguous pair, applying code $30030$ followed by $2310$ gives imbalances $+1$ and $-1$. Two gates per setting are sufficient and one per setting is insufficient for this detector. This experiment requires known gate labels, preparation of repeat copies, and measurement of the signed continuous imbalance.

**Six fixed coordinate readings suffice and five leave a collision.** Each setting here applies two labeled gates to a fresh copy of the same spinor and reads one signed imbalance. After correcting the known sign, each setting reads an entry of $R_q$. Read the two columns indexed by $j,k$. Their cross product gives the column indexed by $i$ because $R_q$ preserves orientation. For a lower bound, any five settings omit at least four cells. Among four cells there must be two in different rows and columns. Indeed, a set with every pair sharing a row or column is contained in one row or one column. Complete the two omitted cells to a permutation matrix and choose signs on its three nonzero entries for determinant $+1$. Reversing the signs in those two omitted cells preserves the determinant and every recorded entry. These are two distinct rotations and therefore two distinguishable spinors when compared up to sign.

**Five adaptive settings recover the spinor (hand derivation, `ARGUED`).** Read the entire first column $u$ and choose an index $\ell$ with largest absolute coordinate. Read the two entries of the second column $v$ with indices different from $\ell$. Orthogonality determines $v_\ell$ from $u_\ell v_\ell=-\sum_{s\ne\ell}u_s v_s$, and $|u_\ell|\ge1/\sqrt3$. Their cross product recovers the last column.

The same rule gives a uniform linear error bound near zero noise. Choose $\ell$ from the observed first column, and suppose two candidate rotations fit all five readings within error $\eta$. For each first column, $|u_\ell|\ge1/\sqrt3-2\eta$. Subtracting the two orthogonality equations bounds the missing coordinate by
$$
|v_\ell-v'_\ell|\le\frac{2(\sqrt2+\sqrt3)\eta}{1/\sqrt3-2\eta}
\qquad \left(0\le\eta<\frac1{2\sqrt3}\right).
$$
The numerator uses the Euclidean differences of the two measured entries of $v$ and all three entries of $u$. Together with the cross product, the estimate controls the projective spinor distance by a constant times $\eta$ as $\eta\to0$.

Four adaptive settings cannot always recover the spinor. Restrict the input rotations to signed permutation matrices of determinant $+1$. Give zero to the first query. If the second query uses a different row and column from the first, a second zero leaves three permutation patterns, with four sign assignments apiece. Two further ternary answers cannot separate twelve candidates. If the second query shares a row or column with the first, a second zero leaves two patterns sharing the forced nonzero entry of that row or column. Any third query has an answer that leaves at least four candidates. A cell present in both patterns has either sign in four of the eight candidates. A cell missing from at least one pattern has four or more zero answers. A fourth ternary answer cannot separate four candidates. Repeating either query also leaves ambiguity.

The fixed protocol measuring both complete columns has a uniform error bound in the projective spinor distance $\min(\|q-q'\|,\|q+q'\|)$. For two candidate spinors let $d=|\langle q,q'\rangle|$, and let $n$ be a unit rotation axis of $R_q^{\mathsf T}R_{q'}$. The sum of squared differences of the two recorded columns is $4(1-d^2)(1+(n\cdot i)^2)\ge4(1-d^2)$. It follows that if the six entries of the two candidates differ by at most $\varepsilon$ each, their projective distance is at most $\sqrt3\,\varepsilon$, using $2(1-d)\le 2(1-d^2)$. These statements use the signed readout on a calibrated pair of axes and two repetitions of the gate alphabet per setting.

**Sharp noise bound for the six fixed readings (hand derivation, `ARGUED`).** The common observation consists of six scalars. Each can be perturbed independently by an absolute error of at most $\eta\ge0$. Two candidates can produce a common observation exactly when their clean readings differ by at most $\varepsilon=2\eta$ in each entry. The midpoint of each pair of readings gives such an observation. The sharp projective distance is
$$
\sqrt{2\left(1-\sqrt{\max(0,1-\tfrac32\varepsilon^2)}\right)}.
$$
The bound follows by combining the sum of the six squared entry differences with $4(1-d^2)$. To attain it, let $n=(j+k)/\sqrt2$, and choose a common rotation $U$ taking $i$ to $(i+j+k)/\sqrt3$. Take the two candidate rotations $U\operatorname{Rot}_n(\alpha)$ and $U\operatorname{Rot}_n(-\alpha)$, with $0\le\alpha\le\pi/2$. In the $j,k$ columns their difference is $2\sin\alpha$ times the images of $n\times j,n\times k$ under $U$. Every recorded entry differs in magnitude by $\sqrt{2/3}\sin\alpha$, and the spinor distance is $\sqrt{2(1-\cos\alpha)}$. The distance saturates at $\sqrt2$ for $\varepsilon\ge\sqrt{2/3}$. For small $\varepsilon$ the slope is $\sqrt{3/2}$. When each reading can err separately by at most $\eta$, a common record for two candidates exists exactly when their six clean readings differ by at most $2\eta$ in every coordinate.

## Three Calibrated Frames for Squared Readings {#ou-three-common-calibrations}

`ARGUED` A fixed common frame $F$ measures the nine labelled entrywise squares of $F^{\mathsf T}RF$, using the same basis for input and output. Three fixed frames can recover every proper rotation $R$, hence every unit spinor up to sign. The uniform two-point inverse has sharp exponent $1/3$ in maximum squared-entry error.

For two frames, choose an axis $n$ perpendicular to one basis vector from each and take the two rotations about $n$ through angles $\pm\theta$, with $0<\theta<\pi$. In frame $F$, write $u=F^{\mathsf T}n$. Rodrigues' formula gives zero difference on the diagonal and an absolute squared-entry difference of the following magnitude at every off-diagonal entry.
$$
4(1-\cos\theta)|\sin\theta|\,|u_1u_2u_3|.
$$
Both chosen frames give zero. In every common frame $|u_1u_2u_3|\leq1/(3\sqrt3)$, so the difference is at most of order $\theta^3$ as $\theta\to0$. The distance of the two spinor lifts modulo sign is $2\sin(\theta/2)$ for small positive $\theta$. Even observing more common frames leaves this cubic obstruction to a greater inverse exponent.

For sufficiency use the rotations induced by the normalized quaternion numerators $(1,0,0,0)$, $(1,2,3,4)$ and $(1,2,4,6)$. For every pair of distinct frames the absolute dot products of their axes lie strictly between zero and one. Also, each choice of one axis per frame spans the imaginary quaternions. To check these conditions with integers, use the columns of the identity and the matrices with rows $(-10,2,11),(10,-5,10),(5,14,2)$ and $(-47,4,32),(28,-23,44),(16,52,17)$, with denominators $1,15,57$. Take the minimum and maximum absolute column dot products for each pair. The intervals are $[4,28]/30$, $[4,52]/57$ and $[20,1702]/1710$, in pair order $01,02,12$. In the 27 column triples the minimum absolute determinant is $40/1710$. This follows by taking each cross product of the last two unnormalized columns, taking the smallest absolute coordinate of each product, and dividing the smallest such value by $15\cdot57$.

Let $p,q$ lift two preparations with equal tables. The [one-frame bilateral sign classification](ch03-s04-poisson-preparations-and-clock-readouts.md) gives a match $U(b_j)=a_j$ at each frame $j$, where $U(z)=p zq^{-1}$. The signed unit quaternions $a_j,b_j$ are real or a frame axis. Indeed, determinant-preserving diagonal sign changes lift to scalar units or the half-turn quaternions on the frame axes. The map $U$ is orthogonal. For each pair of different frames the absolute inner product of selected vectors is $1$, $0$ or strictly between, according as the pair has zero, one or two imaginary vectors. Equality of the three pairwise counts fixes the individual types on both sides. A real match forces $U(1)=\pm1$. If all three matches are imaginary, their vectors on both sides span the imaginary quaternions, so their orthogonal complement again gives $U(1)=\pm1$. Thus $p=\pm q$.

For table error $h$ over all three frames, the one-frame inverse gives signed choices with $\|U(b_j)-a_j\|\leq\epsilon=8h^{1/3}$. Here the distance between two unit spinors modulo sign is at most half their rotation matrices' Frobenius distance. Pairwise absolute inner products change by at most $2\epsilon$. As long as $2\epsilon<4/855$, the intervals above separate the three types and force the same types on both sides. A real match gives distance at most $\epsilon$. In the all-imaginary case the dot product of $U(1)$ with each $a_j$ is at most $\epsilon$ in absolute value. The inverse of the matrix with rows $a_j$ has Frobenius norm at most $\sqrt3/(4/171)$ by the cofactor formula. Hence $\|\operatorname{Im} U(1)\|\leq3\epsilon/(4/171)$. The distance of $p$ from $\{q,-q\}$ is at most $\sqrt2$ times this norm. The spinor diameter modulo sign covers larger $h$. The bound therefore holds uniformly, including zero entries and half-turns.

The [double-return gate experiment](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-right-route-variance) reads these tables by preparing $f_j^{-1}qf_j$ for each known frame lift $f_j$. When the two recorded cyclic shifts are zero, every retained word gives the corresponding squared entry as four times the square of the memory share's difference from $1/2$. If the measured and exact shares lie in $[0,1]$ and differ by at most $\eta$, the squared-entry error is at most $4\eta$. The ideal retention probability is at least $1/16$ at depth $d\geq2$. Under classical RH, the absolute difference between this ideal probability and the actual retained mass for zeros through height $T$ is $O((2^d+1)/\log T)$. The record identity is exact conditional on retention. This experiment assumes a fixed preparation at each known calibration and recorded gate shifts. An interpretation for general minimal circular arcs also requires a calibrated transport and clock.

### Error amplification near the identity {#ou-three-common-frames-near-identity}

`ARGUED` In the same three frames, let $h$ be the maximum squared-entry discrepancy. Write the positive-scalar lifts as $q=(w,v)$ and $p=(t,z)$, and put $r=\max(\|v\|,\|z\|)$. For $0<r\leq1/2$, their distance modulo sign is at most $C h/r^2$. When $h < c r^3$ for a fixed $c>0$, it is at most $C' h/r$. Both constants are uniform over the preparations.

Every rotation diagonal in this range is at least $1/2$, so corresponding diagonal entries differ by at most $h$. In an orthonormal frame a squared spinor component is one quarter of one plus its matching rotation diagonal minus the other two diagonals. For each frame axis $a$ it follows that $|(a\cdot(v-z))(a\cdot(v+z))|\leq 3h/4$. Every triple chosen from the six axes of frames zero and one has absolute determinant at least $2/15$. The mixed triples use one of the inter-frame dot products above. By the cofactor bound, at most two of the six absolute projections of a unit direction can be less than $2/45$. Hence some axis has both projections of the two normalized vectors $v-z$ and $v+z$ at least $2/45$. Since the larger of those two vector norms is at least $r$, the smaller is at most $Kh/r$, where $K=6075/16$. A zero vector already satisfies this bound.

Suppose the smaller vector is $v+z$ and take $\|v\|=r$. In each frame take the axis with smallest absolute $v$ projection. The three chosen axes have determinant magnitude at least $4/171$, so the cofactor bound gives a frame where all three projections of $v$ have magnitude at least $\rho r$, with $\rho=4/513$. If $\|v+z\|\geq\rho r/2$, the bound just proved gives $h\geq(\rho/(2K))r^3$. Otherwise each component of $z$ has opposite sign from its counterpart in $v$. In that frame the oriented entry-square difference $R_{21}^2-R_{12}^2=16w v_1v_2v_3$ then has opposite signs for the two lifts. Since $w\geq\sqrt3/2$, this gives $h\geq4\sqrt3\rho^3r^3$. Thus below the smaller cubic threshold the close pair is $v,z$ in their actual orientation. Passing from imaginary coordinates to positive lifts costs at most a factor $2/\sqrt3$, by differentiating $\sqrt{1-\|v\|^2}$. If the opposite orientation occurs, the lift distance is at most $4r/\sqrt3$, giving the uniform $h/r^2$ estimate.

The weight $r^{-2}$ is sharp as $r$ tends to zero. Opposite vectors $z=-v$ have lift distance $2r$ and squared-entry gap of order $r^3$, with a lower bound from the selected frame and an upper bound from the cubic entry formula. If one endpoint is held at the identity, the gap instead satisfies $2r^2\leq h\leq4r^2$. For the lower bound choose a diagonal axis having $|a\cdot v|^2\leq r^2/3$ and use the factor $1+R_{ii}\geq3/2$. For the upper bound, the diagonal deficits satisfy $1-R_{ii}^2\leq4r^2$ and each off-diagonal square is at most its row's diagonal deficit. Thus the sharp fixed-identity inverse exponent is $1/2$.
