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

One right-trigram address can probe both transverse coordinates. Start two continuations from the same prepared frame. Apply the fair right trigram $h=(1+ai+bj+ck)/2$ and its conjugate $\bar h$ to the same incoming body axis, with three independent fair signs drawn independently of the preparation. For incoming $i$ the two outgoing axes are $cj,bk$ when $abc=1$, and $-bk,-cj$ when $abc=-1$. Each transverse coordinate is selected once, in fair order and with independent signs. Draw the two coordinate Hopf analyzer axes independently and uniformly, independently of the preparation and the address signs. Given the preparation, the two outgoing directions, and the two analyzers, make conditionally independent singlet comparisons on separate copies, each between the reference and its continued endpoint. [Quaternion calculation for complementary addressing](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7273093915)

Write the coordinates in the order position, incoming tangent and two transverse axes. For the first preparation choose $(7,7,1,1)/10$ or $(7,1,5,5)/10$ equally. For the second use $(7,5,1,5)/10$ on every trial. All three are rational unit vectors. One continuation samples a single transverse coordinate: in both preparations its square is equally likely to be $1/100$ or $1/4$. Complementary addressing reveals whether both coordinates are large together. The mean product of the transverse squares is larger in the first preparation by $(1/4-1/100)^2/2$. For leg angles $d_1,d_2$, the independent signs cancel the odd cross terms in the overlaps. Given the preparation and outgoing directions, let $u$ be the reference-to-endpoint overlap on one branch. Averaging over that branch’s uniformly chosen coordinate analyzer gives a singlet click probability of $(1-u^2)/3$. Independence gives the joint probability by multiplying the two averaged branch probabilities, yielding a gap of $2\sin^2d_1\sin^2d_2/625$. Taking both tangent half-angles equal to $1/2$ gives a gap of $512/390625$. If the absolute error in a population probability is at most $1/M$, the two closed error intervals are disjoint starting at $M=1526$. [Rational preparations and precision calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7273239846)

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

[Periodic probes and distributions of rotation axes](ch03-s04-s06-periodic-probes-and-rotation-axes.md).

- <a id="ou-projective-periodic-harmonics"></a>[Arithmetic probes on a projective phase](ch03-s04-s06-periodic-probes-and-rotation-axes.md#periodic-ou-projective-periodic-harmonics)
- <a id="ou-periodic-so3-extension"></a>[From a single phase axis to arbitrary frame rotations](ch03-s04-s06-periodic-probes-and-rotation-axes.md#periodic-ou-periodic-so3-extension)
- <a id="ou-axis-cusp-maximum"></a>[Which choice of axes gives the largest loss on an inverse pair?](ch03-s04-s06-periodic-probes-and-rotation-axes.md#periodic-ou-axis-cusp-maximum)
- <a id="ou-native-axis-cusp-minimum"></a>[Which native frames give the smallest loss?](ch03-s04-s06-periodic-probes-and-rotation-axes.md#periodic-ou-native-axis-cusp-minimum)
- <a id="ou-axis-law-transport"></a>[Can two observers recover the inverse pair by sharing their random frames?](ch03-s04-s06-periodic-probes-and-rotation-axes.md#periodic-ou-axis-law-transport)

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

The same four corners support three different measurements. Compare the [ordered ternary completion](#ou-native-ternary-rectangle), the [clock over repeated laps](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-fixed-time), and the [arithmetic scan](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes).

`ARGUED` Take $w,x,y>0$ and $|wz|=xy$. Set $u=\arctan(x/w)$ and $v=\arctan(y/w)$. The two unit inputs are exactly $q_+=e^{iu}e^{jv}$ and $q_-=e^{jv}e^{iu}$, differing only in the sign of the $k$ component. Put $a=2u,b=2v$ with $0<a,b<\pi/2$. For either input, $C_i$ reverses $v$ and $C_j$ reverses $u$. Compare the route beginning with $C_i$ to the route beginning with $C_j$ and return along the latter in reverse. This traces the parameter rectangle $(u,v),(u,-v),(-u,-v),(-u,v),(u,v)$. The four edges are short great-circle arcs of successive lengths $b,a,b,a$ and meet at right angles. Both inputs have the same edge lengths, diagonal lengths and logarithmic times for these arcs.

For the same unit fiber direction $n$, the integral of $\langle q^{-1}dq,n\rangle$ is $n\cdot V_\pm$, where

$$
V_+=2a\sin b\,k,\qquad V_-=2b\sin a\,k .
$$

On the first input the vector-valued form is $(i\cos(2v)+k\sin(2v))\,du+j\,dv$. On the second it is $i\,du+(j\cos(2u)-k\sin(2u))\,dv$. Summing along the four sides gives the formulas. For $a\ne b$, strict decrease of $\sin x/x$ on this interval makes the two readings distinct for every observer with $n_k\ne0$. At $a=b$ the vector integrals coincide. For any $a,b$, a fiber direction in the $i,j$ plane gives zero integral. These comparisons use lifted real integrals. A circle-valued phase identifies readings separated by a whole number of turns.

### Can the native rectangle distinguish the two transported frames? {#ou-native-invariant-frame-rectangle}

`MODEL` Keep the native gates, right corners and short great-circle arcs above. Transport a tangent frame along each arc by the bi-invariant connection $\nabla^\lambda_XY=\lambda[X,Y]$ on left-invariant fields $X,Y$. Both gate orders reach $C_kq$ and both agree with the direct arc on the logarithmic clock. Comparing their final frames amounts to measuring transport around the four-edge loop.

`ARGUED` On $q_+=e^{iu}e^{jv}$ write a tangent vector with left coordinates $V$ in the moving frame $W=\operatorname{Ad}_{e^{jv}}V$. The parallel equation $dV=-\lambda[q^{-1}dq,V]$ becomes

$$
dW=-\lambda[i,W]\,du+(1-\lambda)[j,W]\,dv .
$$

Start at $(a/2,b/2)$, decrease $v$ by $b$, decrease $u$ by $a$, and return along the remaining edges. Set $A=e^{\lambda ai}$ and $B=e^{(1-\lambda)bj}$. In the $W$ frame the loop acts by conjugation with $A^{-1}BA B^{-1}$, whose real part is $1-2s_+^2$. For $q_-=e^{jv}e^{iu}$ use $\operatorname{Ad}_{e^{iu}}V$ instead. The corresponding real part is $1-2s_-^2$, where

$$
s_+=\sin(\lambda a)\sin((1-\lambda)b),\qquad
s_-=\sin((1-\lambda)a)\sin(\lambda b).
$$

The trace of the frame rotation $H_\pm$ is therefore $4(1-2s_\pm^2)^2-1$. An observer retaining a full frame finds equal transports exactly when $s_\pm^2\in\{0,1\}$. For $0<\lambda<1$ and $0<a,b<\pi/2$, both preparations give a detectable frame difference. In this range at most one of the two gate orders can agree with the direct route on endpoint, logarithmic time and tangent frame together.

Can finitely many squares detect flatness over the entire real parameter family? Set $a=b=h$ with $0<h<\pi/2$. Identity transport around the square reduces to

$$
\lambda h\in\pi\mathbb Z\quad\text{or}\quad(1-\lambda)h\in\pi\mathbb Z .
$$

Indeed, if both sines had unit magnitude, their phases would sum to an integer multiple of $\pi$, contrary to the allowed range of $h$. A single scale always misses infinitely many curved connections. For example, $\lambda=m\pi/h$ passes for every integer $m$.

Measure the same connection at $h_1=\pi/(3\sqrt2)$ and $h_2=\pi/(3\sqrt3)$. Both squares return the frame exactly when $\lambda=0$ or $\lambda=1$. If $\lambda h_i$ is an integer multiple of $\pi$ at both scales, their irrational ratio forces $\lambda=0$. Choosing $(1-\lambda)h_i$ twice forces $\lambda=1$. A mixed choice gives $1=3m\sqrt2+3n\sqrt3$ for integers $m,n$, contradicting rational linear independence of $1,\sqrt2,\sqrt3$. Both remaining connections have zero curvature and give equal transport along any two paths with common endpoints on the spinor sphere. Dividing the two lengths $h_i$ by any common positive integer preserves the argument. Thus the two-scale criterion works in arbitrarily small angular neighborhoods with exact frame readings.

Can the two exact readings uniformly exclude large curvature at finite resolution? Fix the two lengths above, take convergents $n/m$ to $\sqrt{2/3}$ and choose $\lambda=3m\sqrt2$. The first square returns its frame exactly. On the second, $|m\sqrt{2/3}-n|<1/m$ gives $|\sin(\lambda h_2)|\leq\pi/m$. Measure departure by the trace defect $E=3-\operatorname{tr}H=16s^2(1-s^2)$. The second reading satisfies $E\leq16\pi^2/m^2$, while the curvature coefficient $|\lambda(\lambda-1)|$ grows without bound as $m$ increases.

If a prior bound $|\lambda|\leq L$ is available, a single square with any $0<h\leq\pi/[4(L+1)]$ gives the following resolution estimate:

$$
\frac{192}{\pi^4}\lambda^2(1-\lambda)^2h^4
\ \leq\ E\ \leq\
16\lambda^2(1-\lambda)^2h^4 .
$$

Both phase magnitudes are then at most $\pi/4$, giving $|s|\leq1/2$. Apply $2|x|/\pi\leq|\sin x|\leq|x|$ to each factor. An experimental upper bound $\delta$ for $E$ gives $|\lambda(1-\lambda)|\leq\pi^2\sqrt{\delta/192}/h^2$. Maintaining the same curvature resolution as the arcs shrink requires the absolute trace error to decrease at least as fast as $h^4$.

Within $0<\lambda<1$, the measurements can recover the connection parameter itself. Fix unequal lengths $0<b<a<\pi/2$, prepare the two labeled inputs $q_+,q_-$ above, and read both loop traces. Now $0<s_\pm\leq\sin(\lambda\pi/2)\sin((1-\lambda)\pi/2)\leq1/2$, so $E_\pm=16s_\pm^2(1-s_\pm^2)$ determines each positive $s_\pm$ uniquely. Their ratio obeys

$$
\log\frac{s_+}{s_-}=G(\lambda)-G(1-\lambda),\qquad
G(z)=\log\frac{\sin(az)}{\sin(bz)} .
$$

Since $x\cot x$ decreases strictly on $(0,\pi/2)$, we have $G'(z)=a\cot(az)-b\cot(bz)<0$. The right side decreases strictly with $\lambda$ and vanishes at $\lambda=1/2$. One rectangle of known dimensions, two labeled preparations and two trace readings therefore determine the connection uniquely within this interval. Exchanging the preparation labels transforms the answer to $1-\lambda$. At $\lambda=0,1$ every closed-loop frame returns, and separating those two endpoints requires an open-path frame comparison or a torsion measurement.

### When do one direct arc and two orthogonal legs transport the same frame? {#ou-native-direct-broken-frame-alias}

`ARGUED` Compare the two routes in a triangle directly. In left coordinates let the leg increments be $g=e^{aU}$ and $h=e^{bV}$ with nonparallel unit imaginary axes $U,V$ and $0<a,b<\pi$. The direct short arc has increment $gh$ and angle $0<d<\pi$. Use the logarithm of each short arc to define real powers. For the bi-invariant connection $\nabla^\lambda$, the two full tangent-frame transports agree exactly when at least one of the following conditions holds:

$$
\lambda(a,b,d)\in\pi\mathbb Z^3,\qquad
(\lambda-1)(a,b,d)\in\pi\mathbb Z^3 .
$$

In left coordinates, transport along increment $g$ acts by conjugation with $g^{-\lambda}$. Equality of the two routes is equivalent to $g^\lambda h^\lambda=\pm(gh)^\lambda$. If the right side is real, the left side is real only when $g^\lambda$ and $h^{-\lambda}$ represent the same ray. Their axes are nonparallel, so both powers must be real. This gives the first condition.

If the right side has nonzero imaginary part, its axis is parallel to $\operatorname{Im}(gh)$. In the basis $U,V,U\times V$ the third coefficient of $\operatorname{Im}(gh)$ is $\sin a\sin b\ne0$. The three coefficients of $\operatorname{Im}(g^\lambda h^\lambda)$ are

$$
\sin(\lambda a)\cos(\lambda b),\quad
\cos(\lambda a)\sin(\lambda b),\quad
\sin(\lambda a)\sin(\lambda b).
$$

Parallel axes require the third coefficient to be nonzero. Dividing the first and second coefficients by the third gives $\cot(\lambda b)=\cot b$ and $\cot(\lambda a)=\cot a$. Thus $g^\lambda=\pm g$ and $h^\lambda=\pm h$, and we must also have $(gh)^\lambda=\pm gh$. This gives the second condition. Substitution proves sufficiency for both. In particular every such nondegenerate triangle distinguishes direct and broken transport for $0<\lambda<1$, even when the two logarithmic clock readings of a right triangle already agree.

A direct comparison on a triangle can use just one rational preparation. Return to the native half-turns $C_i,C_j$ and their input $q_t=(1+ti+tj+t^2k)/(1+t^2)$ with $t=1/n$ for an even integer $n\geq2$. Applying $C_k$ directly has the same endpoint as applying $C_i,C_j$ in order. Both legs have length $a=2\arctan(1/n)$ and the direct short arc has length $d=\arccos(\cos^2a)$. The triangle is nondegenerate and right, and the logarithmic clocks agree. Its full tangent-frame transports agree exactly when $\lambda=0$ or $\lambda=1$. Any single preparation in this family suffices for the test.

Indeed, put $s=(n^2-1)/(n^2+1)$. Then $\cos a=s$ and $\sin a=2n/(n^2+1)$ give $e^{ia}\in\mathbb Q(i)$. Since $\sin d=\sin a\sqrt{1+s^2}$, we have $e^{id}\in\mathbb Q(\sqrt{-2(n^4+1)})$. For even $n$, the integer $2(n^4+1)$ is two modulo four and cannot be a square. The two distinct quadratic fields intersect in $\mathbb Q$. A rational $a/d$ would give equal positive powers of $e^{ia}$ and $e^{id}$, whose common value must be a rational point $\pm1$ on the unit circle. This would make $2\cos a$ an algebraic integer, yet it is rational and strictly between one and two. Thus $a/d$ is irrational, leaving only $\lambda=0,1$ in the two branches of the triangle criterion. Taking $n=2$ gives $(\cos a,\cos d)=(3/5,9/25)$. Increasing the even integer $n$ shrinks the whole comparison to arbitrarily short arcs.

At any fixed triangle in this family, finite resolution can still produce a false match. Take convergents $j/m$ to $d/a$ and put $\lambda=m\pi/a$. Transport on each leg now acts by a real quaternion in left coordinates, while the direct transport has trace defect $4\sin^2(m\pi d/a)\leq4\pi^2/m^2$. At every positive tolerance there are therefore connections with arbitrarily large curvature that pass this single-triangle test.

### Does finite testing determine flatness under all native gate symmetries? {#ou-native-finite-frame-symmetry}

`ARGUED` The single-triangle criterion above assumes invariance under **all** left and right translations. Requiring the finite native gate symmetries of §38.18 allows an analytic counterexample on any prescribed finite set of great-circle arcs. Let $\mathcal P$ contain their two-dimensional linear planes and all images of these planes under the native gate group. On the unit spinor sphere put

$$
f(q)=c\prod_{P\in\mathcal P}\|\operatorname{pr}_{P^\perp}q\|^2 .
$$

Each gate acts orthogonally and permutes the planes, so $f$ is gate-invariant. It vanishes on every tested arc. A finite union of proper planes cannot cover the sphere, so choose $c>0$ to give $\max f=M$ for any prescribed $M>1$.

In the left translation frame, add the bilinear tensor $f(q)[X,Y]$ to the flat connection $\nabla^0$, obtaining $\nabla^f$. Each bilateral rotation acts on left coordinates by a single bracket-preserving rotation, so every native gate preserves this connection. The cross-product term preserves the metric and, since $[X,X]=0$, preserves every parametrized great-circle geodesic. Along each chosen arc the frame transport of $\nabla^f$ agrees pointwise with that of $\nabla^0$. Its curvature on left-invariant fields is

$$
R^f(X,Y)Z=(Xf)[Y,Z]-(Yf)[X,Z]+f(f-1)[[X,Y],Z].
$$

At a maximum $f=M$ the first two terms vanish, leaving coefficient $M(M-1)$ in the last term, as large as desired. Even with all native gate symmetries, the same great-circle speeds, the same logarithmic clock and finitely many ideal frame comparisons, a deduction of global flatness therefore needs an additional constraint on spatial variation of the connection.

### Can paired zeros detect transport on the rational triangle? {#ou-native-right-frame-rh-clock}

`MODEL` Compare flat transport with round Levi-Civita transport on the same rational triangle. Suppose an instrument converts the principal angle $\Phi\geq0$ of the full relative frame to a lag $g\Phi$ with fixed gain $g>0$. Paired Riemann zeros can then probe the magnitude. Flat transport gives $\Phi=0$. In the round case $\lambda=1/2$, the spherical excess in the great two-sphere gives $\tan(\Phi/2)=\tan^2(a/2)=1/n^2$, hence

$$
\Phi=2\arctan(n^{-2}),\qquad E=3-\operatorname{tr}H=\frac4{n^4+1}.
$$

Assume classical RH and use independent readings from the centered Poisson spectrum of this chapter, with single-trial click probability $u=(1-F_\eta(g\Phi))/2$. The flat case never clicks. The round case has positive click probability at every fixed $n$. For an allowed miss probability $0<\alpha<1$, the full-spectrum cusp $1-F_\eta(t)\sim c_\eta|t|\log(1/|t|)$ gives the independent readout count

$$
M_{\rm full}\sim\frac{\log(1/\alpha)}{2g c_\eta}\frac{n^2}{\log n}.
$$

Alternatively renormalize over a fixed bandwidth having positive mass, and let its second moment be $V_B>0$. Then $u\sim V_Bg^2/n^4$ and the required count is asymptotic to $n^4\log(1/\alpha)/(V_Bg^2)$. These estimates use the no-click probability $(1-u)^M$.

A different instrument first stores the frame comparison as a classical bit. Choose uniformly among three orthonormal tangent vectors $v$ and click with probability $(1-v\cdot Hv)/2$. Averaging gives exactly $E/6$. Send this bit through the fixed-gain arithmetic channel above, with conditional transmission probability $r(g)=(1-F_\eta(g))/2$. With fresh independent trials, the final round-versus-flat click probability is $2r(g)/[3(n^4+1)]$. Keeping the miss probability fixed then takes asymptotically $3n^4\log(1/\alpha)/(2r(g))$ trials. Access to the transport angle and access to an already measured bit are distinct physical assumptions.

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

For two labeled mirror catalogues in distinct oriented classes, the [one- and two-operation criterion](#ou-ray-ternary-depth-classification) gives the minimum operation count for a nonzero separation. The [finite congruence obstruction](#ou-ray-congruence-obstruction) addresses whether the separation can reach one.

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

`ARGUED` The star catalogue's labels are part of the observation. Let the four orthogonal leaf rays be $e_i$ and the nonzero hub coordinates be $h_i$. Their weights $h_i^2$ are available from projective overlap. Given a pair of mirror preparations, erasing some leaf labels permits exchanges only when the weights and all retained labels agree. An orthogonal map $T$ preserving the resulting catalogue and the hub ray is a signed permutation satisfying

$$
Te_i=\epsilon_i e_{\sigma(i)},\qquad
\epsilon_i=\delta\,h_{\sigma(i)}/h_i,\qquad
\det T=\operatorname{sgn}(\sigma).
$$

Here $Th=\delta h$ with $\delta=\pm1$. The product of the $\epsilon_i$ is one because the four coordinate ratios have product one. Conversely the formula realizes every allowed permutation by a choice of signs. The mirror catalogues therefore remain in distinct oriented classes precisely when every interchangeable equal-weight class is a singleton. For a three-leaf star, use the orthogonal complement as a fixed fourth coordinate line and the same argument applies.

For a class of $m$ previously indistinguishable equal-weight leaves, giving individual names to $m-1$ of them is both necessary and sufficient. Two unnamed equal-weight leaves still admit a transposition, which reverses orientation. At $H=(1+i+j+k)/2$ all four leaf weights equal $1/4$. At least three leaves must be identifiable to retain the mirror distinction tested by the two ternary operations. If all four weights are different, they already identify the leaves.

`MODEL` The two ternary operations above use the actually prepared hub as an operand. With externally oriented gate addresses from §38.18 one can specify a different experiment explicitly. Fix a laboratory frame and take the candidate inputs to be $h=w+xi+yj+zk$ and $\bar h$. Apply the same gate $p\mapsto Lp\bar R$ to both and compare with the laboratory scalar ray. Its projective reading is $\langle v,p\rangle^2$ with $v=\bar L R$. A coordinate ray $v$ gives identical readings. For $v=(1,\epsilon_x,\epsilon_y,\epsilon_z)/2$ the difference is $w(\epsilon_x x+\epsilon_y y+\epsilon_z z)$.

`CERT` Among the $64$ gates each of the eight half-integral rays appears as a reference $4$ times, and each of the four coordinate rays $8$ times. Thus the largest absolute gap for this calibrated scalar readout is $|w|(|x|+|y|+|z|)$. For the hub $H$ above, address $30$ implements $p\mapsto HpH$. The original candidate gives $H^3=-1$ and the mirror candidate gives $H\bar H H=H$. The projective readings are one and $1/4$, separated by $3/4$. This single-address experiment uses the same external rotors and scalar reference on both preparations. The intrinsic experiment assembles $hi\bar h$ from the actual input.

`ARGUED` The classification by a single sufficient operation is sensitive to exact orthogonality, and its precision requirement can be tracked continuously. Keep $1,i,k,H$ fixed in the five-ray example and replace the comparison leaf $j$ by $j_\theta=j\cos\theta+i\sin\theta$, with $0<\theta<\pi/4$. The only new edge between leaves is $i,j_\theta$. A matching for a one-operation mirror test must consist of this edge and an edge from $H$ to $1$ or $k$. On these quadruples $|S|=\sin\theta/2$ and $|D|=\cos\theta/2$, since the other two matching products vanish and only the $j$ component contributes to the determinant. The largest projective gap over all one-operation tests is therefore $\sin\theta\cos\theta$.

The two-operation conjugation $Hi\bar H$ compared with $j_\theta$ reads $\cos^2\theta$ on the original catalogue and zero on its conjugate mirror. Suppose each probability reading has absolute error bounded by $\delta$ with arbitrary sign. In the range

$$
\tfrac12\sin\theta\cos\theta\leq\delta<\tfrac12\cos^2\theta
$$

this nested test separates the two specified mirrors, while every one-operation catalogue comparison has overlapping error intervals. As $\theta$ decreases to zero the ratio of the optimum one-operation gap to this two-operation gap is $\tan\theta$. The allowed synthesis depth and the instrument's absolute resolution must therefore be specified together when testing observational equivalence near native orthogonality.

### How much separation can one extra ternary operation give? {#ou-ray-three-step-optimum}

`MODEL` Take the star catalogue with rational ray representative $h=(1+2i+3j+4k)/\sqrt{30}$ and the four coordinate rays. Each operation may take any three reproducible preparations already available, including repeated selections. Compare the final ray with an original catalogue ray. The two inputs are the catalogue and its quaternion conjugate. Count the total number of ternary operations, allowing a prepared intermediate ray to be reused in subsequent steps.

`CERT` At most two operations give a largest absolute projective gap of $32/75$. At most three raise it to $27008/28125$. One attaining program is

$$
U=[1,h,j],\qquad V=[k,h,U],\qquad W=[V,h,V],
$$

followed by comparison with $h$. Although two operations already distinguish the mirrors, the third raises the gap from about $0.427$ to about $0.960$ in this example.

To check optimality, record each available state as a pair of rays, one output of the same program on each mirror. A nonzero integer quaternion represents a ray, with common coordinate factors and the overall sign removed for exact deduplication. One operation produces $26$ new state pairs beyond the original five. Enumerating pairs of new states that can coexist after two operations gives $1051$ possibilities up to storage order. For each possibility use both states with the original catalogue and scan every triple of operands for the third operation and every terminal comparator. The numbers of distinct reachable output pairs within two and three operations are $200$ and $3364$. This enumeration retains whether two intermediates can be prepared jointly within the program budget.

### Joint closure of the two mirror outputs {#ou-mirror-joint-reachability}

`ARGUED` Allow reproducible exact inputs and any finite number of ternary operations. The joint closure of the outputs on both mirrors can then be determined. Based at the scalar ray, spinor rays form the rotation group $SO(3)$ with product and inverse realized by $[X,1,Y]$ and $[1,X,1]$. Regard the hub $h=\cos\theta+n\sin\theta$ as a spatial rotation $R$ of angle $2\theta$ about unit axis $n$. Suppose all three coordinates of $n$ are nonzero and $\theta/\pi$ is irrational. The group of output pairs attainable by the same program on the two mirrors has closure equal to the whole of $SO(3)\times SO(3)$.

Indeed, the seeds include pairs of identical coordinate half-turns and the hub pair $(R,R^{-1})$. Integer powers of the latter are dense in a one-parameter subgroup, so the Lie algebra of the closure contains an anti-diagonal direction. Under the usual identification of infinitesimal rotations with vectors one has

$$
(n,-n),\qquad
[(u,-u),(v,-v)]=(u\times v,u\times v)
$$

where the second expression gives diagonal directions from anti-diagonal brackets. Conjugating the first pair simultaneously by the coordinate half-turns negates any two coordinates of $n$. Since its three coordinates are nonzero, these vectors span three-space. This gives the full anti-diagonal subspace, and its brackets give the full diagonal algebra. Together they span the six-dimensional Lie algebra of the product. Connectedness of the product gives the claimed closure by the closed subgroup theorem. [MIT 18.755](https://live.ocw.mit.edu/courses/18-755-lie-groups-and-lie-algebras-ii-spring-2024/mit18_755_s24_lec_full.pdf)

For $h=(1+2i+3j+4k)/\sqrt{30}$ one has $2\cos(2\theta)=-28/15$. If $\theta/\pi$ were rational, this rational algebraic integer would have to be an integer, proving irrationality in this example. For each positive tolerance there is a finite program with outputs close to the scalar ray and to the $i$ ray, respectively. Its projective gap against the scalar reference approaches one. The required operation count and the existence of exact unit contrast require further analysis.

### A rational ray with unattained unit contrast {#ou-ray-congruence-obstruction}

`ARGUED` Within the same ternary model one can distinguish arbitrarily accurate approximation from exact finite attainment. Choose the hub

$$
h=\frac{1+2i+3j+5k}{\sqrt{39}},\qquad
2\cos(2\theta)=4/39-2 .
$$

Its three axis components are nonzero and the displayed rational number is nonintegral, so the preceding joint density result applies. The same program on both mirrors can give a projective gap arbitrarily close to one against the scalar ray. Divisibility gives a finite-word constraint.

Represent the hub by the integer quaternion $(1,2,3,5)$. Compute each ternary operation directly as $A\bar Q B$, retaining common factors. Generator squared norms are $1$ or $39$, so every output squared norm is a nonnegative power of $39$ and remains invertible modulo $5$. Use the common map $T(p)=kp\bar k$. In coordinates modulo $5$, the integer representatives of $T(h)$ and $\bar h$ agree since the final component vanishes. On each coordinate seed the corresponding representatives give the same ray as well. The map $T$ preserves the heap, inner products and norms. Thus for every finite program the two mirror readings are congruent modulo $5$, even if the reference is also synthesized by the same rule on both mirrors. An exact unit gap requires one reading to be one and the other zero, contradicting the congruence.

More explicitly, if the output and reference together use $m$ hub occurrences after full expansion, their two probabilities have a common denominator $39^m$. Consequently $1-|P_+-P_-|\geq39^{-m}$. Reuse of an intermediate preparation counts with its expanded multiplicity in $m$. This bounds finite expressions even in the absence of instrument noise.

`ARGUED` The expanded occurrence count also controls preparation error. Use projective angle distance $d(X,Y)=\arccos|\langle X,Y\rangle|$. Multiplication on either side by a unit rotor and inversion are isometries. Replacing operands separately and using the triangle inequality gives

$$
d([A,Q,B],[A',Q',B'])\leq d(A,A')+d(Q,Q')+d(B,B').
$$

If only the hub has angular error at most $\delta$ and the other seeds and gates are exact, an output with $m$ expanded hub occurrences has angular error at most $m\delta$. If the reference is synthesized, include its hub occurrences in $m$. Since $|\cos^2u-\cos^2v|\leq|u-v|$, the absolute error of each projective probability is also at most $m\delta$. If both mirrors have this preparation tolerance, the predicted gap can change by at most $2m\delta$.

The angular bound linear in expanded multiplicity can be attained. Start with $W_0=h$ and execute $W_{r+1}=[W_r,1,W_r]$, giving $W_r=h^{2^r}$. Shift $h$ by spinor angle $\delta$ along the same axis. While $2^r\delta<\pi/2$, the final ray distance is exactly $2^r\delta$. A fixed external gate preserves the distance between two inputs. Reusing the same intermediate state can accumulate many aligned errors in few instructions. The counts measure gate application and actual input multiplicity, respectively.

`ARGUED` For an integer-coordinate hub $(w,x,y,z)$ and the four labeled coordinate rays, all odd primes coprime to its squared norm can be treated together. Take any intrinsic ternary program and compare its output with a reference prepared by the same rule on both mirrors. Let $m$ count all hub occurrences in the fully expanded output and reference. The difference of their projective probabilities has the following form, for a program-dependent polynomial $C$,

$$
P_+-P_-=\frac{wxyz}{N^m}\,C(w^2,x^2,y^2,z^2),\qquad
N=w^2+x^2+y^2+z^2,\quad C\in\mathbb Z[X_0,X_1,X_2,X_3].
$$

Computing with integer quaternions gives an integer polynomial in the numerator. Changing the sign of one hub coordinate reflects four-space and fixes the four coordinate rays. Two reflections compose to a proper map preserving the heap and all projective comparisons. One reflection exchanges the roles of the original and mirror catalogue. Thus the numerator of the difference is odd separately in every coordinate. Each nonzero monomial contains all four coordinates to odd powers, leaving an integer polynomial in their squares after division by $wxyz$.

When all four coordinates are nonzero and an odd prime $p\nmid N$, every finite program's nonzero probability difference has $p$-adic valuation at least $v_p(wxyz)$. The two-operation conjugation test gives $16wxyz/N^2$, attaining the common lower bound. In particular take integer hub $(1,1,1,p)$ for prime $p\geq5$. Its squared norm is $p^2+3$ and its angle satisfies $2\cos(2\theta)=4/(p^2+3)-2$, a nonintegral rational number. The joint outputs are therefore dense, yet every finite program's gap vanishes modulo $p$. This gives infinitely many preparations with arbitrarily close approximation and no exact unit gap.

`CERT` For the particular hub of squared norm $39$, finite-step gaps give a direct check against the universal congruence. With reusable preparations and a terminal comparison to an original catalogue ray, the maximum gap in at most two ternary operations is $160/507$, rising to $661120/771147$ in at most three. The reduced denominators are coprime to $5$ and both numerators are divisible by $5$. Joint search on the two mirrors retaining simultaneously preparable intermediates gives $200$ output pairs within two operations and $3364$ within three. The preceding closure and congruence arguments govern density and finite nonattainment at greater lengths.

### Can a hub of squared norm thirty attain unit contrast? {#ou-norm30-mod-four}

`ARGUED` Return to $h=(1+2i+3j+4k)/\sqrt{30}$. Joint density above gives a supremum of one. To decide finite attainment, use the spatial rotation $R_h$ induced by the unit spinor. Its denominator is odd, so its entries admit reduction modulo $4$. With $D$ the coordinate half-turn about $i$, direct calculation gives

$$
R_h=\frac1{15}\begin{pmatrix}-10&2&11\\10&-5&10\\5&14&2\end{pmatrix},
\qquad D=\operatorname{diag}(1,-1,-1),\qquad R_h^\top\equiv D R_h D\pmod 4 .
$$

The conjugate mirror has hub rotation $R_h^\top$. The four coordinate seeds have diagonal rotations, equal on both mirrors and commuting with $D$. Thus the two rotations output by the same program always satisfy this fixed conjugacy modulo $4$, which is preserved by multiplication and inversion. Include the inverse reference in the output to obtain relative rotations $S,\widetilde S$. They still obey $\widetilde S\equiv D S D\pmod4$. The projective probability satisfies $4P=1+\operatorname{tr}S$.

If one reading is one, its relative rotation is the identity and the other relative rotation satisfies $\widetilde S\equiv I\pmod4$. For its reading to be zero it must be a half-turn, making $\Pi=(I+\widetilde S)/2$ a rank-one orthogonal projector. The congruence gives odd denominators for the entries of $\Pi$ and implies $\Pi\equiv I\pmod2$. Its determinant would be one modulo two, although rank one forces determinant zero. This rules out unit contrast for every finite program.

With $m$ expanded hub occurrences in the output and reference together, both relative rotations have a common matrix denominator $15^m$. Their trace difference vanishes modulo $4$, so $15^m(P-\widetilde P)$ is an integer. Finite nonattainment then gives $1-|P-\widetilde P|\geq15^{-m}$.

`CERT` For the hub $h=(1+2i+3j+4k)/\sqrt{30}$, the maximum gap is $27008/28125$ with at most three ternary operations and $94392704/94921875$ with at most four, approximately $0.994425$. An attaining program with an original catalogue reference is

$$
U=[h,k,h],\quad V=[j,U,k],\quad W=[V,h,V],\quad X=[W,i,W],
$$

followed by comparison of $X$ with the coordinate ray $i$. The original and mirror probabilities are $7086104041/7119140625$ and $6651241/7119140625$, respectively. Allowing any previously prepared intermediate ray as the reference gives the same four-step optimum.

The enumeration first selects intermediates that can be prepared together, representing each by its pair of mirror outputs. There are $71432$ unordered sets of three distinct new states obtainable in the first three steps. For each set of intermediates used as operands in the fourth operation, take the union of references that can coexist with those operands. Then enumerate ordered operands, including reuse of one state. This gives $98984$ outputs and $3052944$ distinct combinations of an output with a feasible reference. Exact integer-quaternion comparisons give the same stated maximum for both reference conventions.

`ARGUED` For a primitive integer hub $(w,x_1,x_2,x_3)$, exact unit contrast by a finite program requires all four coordinates to be odd. Write $N=w^2+\sum_i x_i^2$. If $N$ is odd, the integer quaternion seeds of the two mirrors agree modulo two, hence so do all output and reference computations. The probability denominator $N^m$ is odd, so the two probabilities agree modulo two, precluding zero and one.

If $N$ is even and some coordinate is even, primitivity forces exactly two odd coordinates. Then $n=N/2$ is odd and each rotation matrix entry admits denominator $n$. For distinct axis indices $i,j,\ell$ one has

$$
(R_h)_{ij}=(x_i x_j-\epsilon_{ij\ell}w x_\ell)/n,\qquad
(R_h)_{ji}=(x_i x_j+\epsilon_{ij\ell}w x_\ell)/n,\qquad n=N/2 .
$$

where $\epsilon_{ij\ell}$ is the permutation sign. For even $w$, transposition changes each off-diagonal numerator by $\pm 2\epsilon_{ij\ell}w x_\ell$, giving $R_h^\top\equiv R_h\pmod4$. For odd $w$, precisely one spatial coordinate is odd, at index $k$. Choose a diagonal half-turn $D$ about either of the other two coordinate axes. For the entry between these other two axes the diagonal signs of $D$ are opposite. The numerators after transposition and conjugation differ by a signed $2x_ix_j$, divisible by four. On the remaining entries the same-sign test uses $2wx_\ell$ and the opposite-sign test uses $2x_ix_j$, each with an even coordinate in the relevant product. Thus $R_h^\top\equiv D R_h D\pmod4$. The rank-one projector determinant argument rules out unit contrast at any finite length. This necessary condition can be combined with the odd-prime divisibility tests.

`CERT` Four odd coordinates can indeed yield exact finite contrast. Take $h=(1+i+j+3k)/\sqrt{12}$. At most two ternary operations give a largest gap of $1/3$, allowing the final ray to be compared with any available reference. Three attain one. Take

$$
U=[k,h,k],\qquad V=[1,h,U],\qquad W=[i,V,U],
$$

then compare with the hub ray. On the original catalogue $W$ has integer representative $(3,1,-1,-1)$, orthogonal to $(1,1,1,3)$. On the mirror its representative is $(1,-1,-1,-3)$, the mirrored hub itself. The two-operation bound comes from selecting every first output, using that output together with all seeds at the second step, then checking all available references.

`ARGUED` The same example has joint density since its hub axis has three nonzero components and $2\cos(2\theta)=4/12-2=-5/3$ is a nonintegral rational number. For the same observation model, the dense preparations of squared norms $12$ and $30$ have the same limiting optimal gap. Finite attainment depends on the hub.

### Which integer hubs can only approach unit contrast?

`MODEL` Give each tuple in the positive integer box $1\leq w,x,y,z\leq H$ equal weight, set $N=w^2+x^2+y^2+z^2$, and normalize the tuple to a hub ray. Alternatively count only primitive tuples, giving each direction one representative. Density then means the limiting proportion in these boxes as $H$ increases.

`ARGUED` Under either convention a density-one set of hubs has supremum one for the mirror gap, with every finite program giving absolute gap strictly below one. For finite attainment, fix a prime $p\geq7$. A tuple with exactly one coordinate divisible by $p$ and $p\nmid N$ cannot yield a gap of $\pm1$, by the integer polynomial formula above. Write $b_p$ for the fraction of residue classes of this type. Choose the zero coordinate and two nonzero entries. At most two values of the remaining nonzero entry make the sum of squares vanish. Hence

$$
\frac{4(p-1)^2(p-3)}{p^4}\leq b_p\leq \frac4p .
$$

For any finite set of primes $S\subseteq\{p\geq7\}$, the Chinese remainder theorem gives limiting proportion $\prod_{p\in S}(1-b_p)$ for avoiding all these obstructions. This product can be made arbitrarily small because the prime reciprocal sum diverges. To see divergence, expand the Euler product $\prod_{p\leq H}(1-1/p)^{-1}$. It covers at least the harmonic sum $\sum_{n\leq H}1/n$, whereas convergence of $\sum_p1/p$ would bound the product.

For approximation, a rational multiple $\theta$ of $\pi$ would make $2\cos(2\theta)=4w^2/N-2$ both rational and an algebraic integer. For fixed $w,x,y$, the condition $4w^2/N\in\{1,2,3\}$ allows at most three positive values of $z$, hence at most $3H^3$ exceptional tuples. The remaining hubs have three nonzero axis components and satisfy the joint density criterion above. Finally the fraction of nonprimitive tuples is at most $\sum_{d\geq2}d^{-4}\leq5/48$. Conditioning on primitivity retains a positive fraction, so both exceptional sets still have density zero.

The count also applies to angular neighborhoods shrinking to the identity ray. Take integers $H,L$, restrict $H/2\leq w\leq H$ and $1\leq x,y,z\leq L$, and let $L\to\infty$ with $L/H\to0$. Every hub lies within angular distance $\arctan(2\sqrt3\,L/H)$ of the identity ray. Each of the four coordinate intervals still grows in length, so every residue class modulo any fixed integer occurs with the same limiting frequency. The finite prime sieve above therefore makes the fraction attaining unit contrast in finitely many operations tend to zero. Meanwhile, eventually **every** hub in these boxes satisfies $1<4w^2/N-2<2$ and has three nonzero axis components. All can approximate unit contrast arbitrarily closely.

To count primitive directions alone, let $W$ be the number of admissible $w$ values. The fraction with all coordinates divisible by $d$ is at most $(1/d+1/W)d^{-3}$ and vanishes for $d>L$. Summing over $2\leq d\leq L$ bounds the nonprimitive fraction by $5/48+O(1/W)$. The same conclusion thus holds for primitive directions. This small-arc limit counts integer directions and uses a transverse sampling width $L$ that tends to infinity.

### What does it cost to distinguish mirrors on a shrinking arc?

`ARGUED` Take a prime $p\geq5$ and hub $h_p=(p+i+j+k)/\sqrt{p^2+3}$ at angular distance $\theta_p=\arctan(\sqrt3/p)$ from the identity ray. The prime $p$ divides the product of the hub coordinates and is coprime to $p^2+3$, so every finite program has absolute mirror gap strictly below one. An explicit program approaches one with a calculable cost. Compare the ray $h_p^k i h_p^{-k}$ with $j$ on both mirrors. After rotation about $(1,1,1)/\sqrt3$ through $t=2k\theta_p$, the $j$ component of $i$ is $(1-\cos t)/3+\sin t/\sqrt3$. The mirror reverses the sine term. The difference of the squared components is

$$
f(t)=\frac{4}{3\sqrt3}(1-\cos t)\sin t,\qquad
f(2\pi/3)=1,\qquad f'(2\pi/3)=0 .
$$

Choose the integer $k$ nearest to $\pi/(3\theta_p)$. Then $|t-2\pi/3|\leq\theta_p$, and $|f''|\leq4/\sqrt3$ gives $1-f(t)\leq 2\theta_p^2/\sqrt3$. This program uses $2k=O(p)$ expanded hub occurrences and comes within $O(p^{-2})$ of unit contrast. Conversely, the mirror hubs lie exactly $2\theta_p$ apart. With $m$ expanded occurrences across the output and its reference, the angular distance bound above gives $|P_+-P_-|\leq2m\theta_p$. The minimum expanded count needed to maintain any fixed gap $0<c<1$ thus has order $\Theta(p)$.

With reusable intermediates, binary powering by $[u,1,v]=uv$ constructs $h_p^k$ in at most $2\lfloor\log_2 k\rfloor$ operations. Two more implement the conjugation. Conversely, any output and reference produced with at most $d$ ternary operations together have at most $2\cdot3^d$ expanded hub occurrences. The minimum operation count for fixed $c$ therefore has order $\Theta(\log p)$. These counts assume ideal reuse. Converting them into elapsed physical time requires assumptions about the duration and availability of the operations.

Let $C_d(p)$ denote the maximum absolute contrast attainable with at most $d$ operations. For fixed $d$, shrinking the arc sends all these contrasts to zero. For fixed $p$, the rational number $2\cos(2\theta_p)=4p^2/(p^2+3)-2$ lies strictly between one and two, so $\theta_p/\pi$ is irrational. The angles $2k\theta_p$ are dense modulo $2\pi$, and the formula for $f$ gives $C_d(p)\to1$ as the budget increases. Taking the limits along primes yields

$$
\lim_{d\to\infty}\lim_{p\to\infty}C_d(p)=0,\qquad
\lim_{p\to\infty}\lim_{d\to\infty}C_d(p)=1 .
$$

### Can a hub attaining unit contrast in finitely many operations lie arbitrarily near the identity?

`ARGUED` Fix the axis $n=(i+j+3k)/\sqrt{11}$ and write $h(t)=\cos t+n\sin t$, with ray angles taken modulo $\pi$. For $t_*=\arccos(1/\sqrt{12})$, the hub $h(t_*)$ admits the three-operation unit-gap program above. For any positive integer $q$ and integer $a$, put

$$
t=\frac{t_*+a\pi}{q}.
$$

Raising $h(t)$ to the power $q$ recovers the ray of $h(t_*)$. The same program on the mirror recovers the conjugate ray. Use this prepared ray everywhere the three-operation construction calls for its hub, including the final reference. The resulting gap is exactly one. For a fixed $q$ these angles are spaced by $\pi/q$, so increasing $q$ approximates any point on this arc. Choosing $a=0$ in particular gives unit-gap examples tending to the identity ray. Each constructed $t/\pi$ is irrational because $t_*/\pi$ is irrational. Hence all these examples also satisfy the joint density criterion.

The set of hubs on this arc that attain unit contrast in finitely many operations is at most countable. Fix any finite program of ternary operations and a choice of reference. Its signed gap $D(t)$ is a finite trigonometric polynomial because unit quaternion multiplication, conjugation and the squared projective inner product are polynomial in the coordinates. At $t=0$ the catalogues agree ray by ray, so $D(0)=0$ and $D(t)^2=1$ has only finitely many solutions per period. Taking the union over the countably many finite programs gives the claim. In every open angle interval on this fixed axis, hubs attaining unit contrast in finitely many operations are dense and have measure zero. Almost every angle permits arbitrarily close approximation to unit contrast. Finite-resolution angular calibration by itself cannot decide whether the gap can reach one.

How sensitive is an exactly separating preparation to calibration error? Suppose the program and reference contain a total of $m$ expanded hub occurrences. Let the angular error of each mirror hub be at most $\delta$, with exact auxiliary seeds and operations. On the side giving ideal probability one, the perturbed output and reference lie at most $m\delta$ apart. On the side giving zero, they remain at least $\pi/2-m\delta$ apart. For $m\delta\leq\pi/4$ the observed gap is at least $\cos(2m\delta)$. Angular error can accumulate to first order, while the loss in probability contrast at its maximum is at most $2\sin^2(m\delta)$.

The quadratic term can be computed on the fixed axis above. Set $x=\tan(t)/\sqrt{11}$ and use the representative $(1,x,x,3x)$. For the three-operation program $U,V,W$ with the hub as reference, the signed gap, taking the mirror probability minus the original one after normalization, is

$$
D(t)=\frac{3456x^5(7x^2-1)}{(11x^2+1)^4}.
$$

At $t=t_*$ we have $x=1$. As a function of $x$, the expression on the right has first and second derivatives $0,-2$ there, and $dx/dt=12/\sqrt{11}$. In the program that first takes a power $q$, shifting the root angle by $\epsilon$ along the same axis gives contrast

$$
D(t_*+q\epsilon)=1-\frac{144}{11}(q\epsilon)^2+O(|q\epsilon|^3).
$$

This expansion holds as $q|\epsilon|\to0$. For angular errors in arbitrary directions the preceding lower bound applies with $m=4q$. The three-operation output contains three expanded hub occurrences and the reference adds one more. Along $t_*/q$ approaching the identity ray, a sufficiently small fixed relative angular tolerance still allows a uniform positive contrast. If the absolute angle interval includes zero, it contains the identity hub, where every program gives zero contrast.

`MODEL` When the instrument receives unknown pure-state copies of either $h_p$ or $\bar h_p$, the discrimination cost can be computed separately. Give the candidates equal priors, prepare the copies independently and allow a joint projective measurement. Put $s_p=(p^2-3)/(p^2+3)$. The two pure tensor products on $n$ copies have inner product $s_p^n$. On their span the difference of their trace-one projectors has trace zero and determinant $-(1-s_p^{2n})$. Its positive and negative eigenvalues give optimal binary success probability $(1+\sqrt{1-s_p^{2n}})/2$. For required success at least $(1+a)/2$, with fixed $0<a<1$, this gives

$$
n_{\min}=\left\lceil\frac{\log(1-a^2)}{2\log s_p}\right\rceil
\sim\frac{-\log(1-a^2)}{12}\,p^2 .
$$

A fixed §38.18 gate with a scalar reference measured on each copy already achieves the same order. Use the analyzer $(1+i+j+k)/2$ from above. The two click probabilities are $(p\pm3)^2/[4(p^2+3)]$, with gap $3p/(p^2+3)$. Threshold the sample mean of $n$ independent bits halfway between the probabilities. Its variance is at most $1/(4n)$, so Chebyshev's inequality bounds the error by $1/[n(3p/(p^2+3))^2]$. The copy requirement for fixed success thus also has order $\Theta(p^2)$. The binary powering budget assumed reusable spinor preparations. The copy budget describes an instrument supplied with unknown inputs.

For this fixed gate the limiting success probability can be computed directly. Let the copy count $n$ increase along with the prime $p$, with $n/p^2\to t>0$. The two click probabilities above both approach $1/4$. Subtract the midpoint of the two predicted means from the total click count and divide by $\sqrt{3n}/4$. Under the two candidates the limiting distributions are normal with respective means $\pm2\sqrt{3t}$ and unit variance, by the central limit theorem for bounded independent Bernoulli variables. The midpoint decision thus has limiting success $\Phi(2\sqrt{3t})$, where $\Phi$ is the standard normal distribution function. With joint measurements, $s_p^{2n}\to e^{-12t}$ gives limiting success $(1+\sqrt{1-e^{-12t}})/2$. For the same growth of the copy count as $p^2$, these limits predict distinct success curves for the stated native per-copy reading and the joint measurement.

### How much contrast survives a paired-zero readout of a perfect geometric test? {#ou-ray-rh-binary-transport}

`MODEL` Let the ordered spinor comparison first generate a classical bit $X$, with click probabilities $P_+,P_-$ on the mirrors. Use the same gain $g>0$ to convert this bit to a clock lag $gX$, then independently draw a signed ordinate $\Gamma$ from the full centered Poisson spectrum under classical RH. Let the probe click, $Y=1$, with probability $(1-\cos(gX\Gamma))/2$. Observing only this probe gives

$$
r(g)=\frac{1-F_\eta(g)}2,\qquad
|\Pr_+(Y=1)-\Pr_-(Y=1)|=r(g)|P_+-P_-|.
$$

Every zero has positive mass in the full spectrum, and for every fixed nonzero gain the zero phases are equidistributed around the circle. Hence $0<r(g)<1$. Even if the three-operation geometric comparison at squared norm $12$ gives zero and one, one arithmetic projection has positive probability of reporting zero on input one.

This loss can be controlled quantitatively. Draw the gain independently and uniformly on $[0,G]$ for each reading, with $G>0$. If $\gamma_1$ is the first positive zero ordinate, the conditional mean click probability $r_G$ on input $X=1$ satisfies

$$
r_G=\tfrac12\!\left(1-\mathbb E\,\frac{\sin(G\Gamma)}{G\Gamma}\right),
\qquad |r_G-\tfrac12|\leq\frac{1}{2G\gamma_1}.
$$

Assume the same classical bit can be retained. Make $k$ conditionally independent readings and report one after any click. The resulting gap is exactly $[1-(1-r_G)^k]|P_+-P_-|$. For example $G\geq2/\gamma_1$ bounds the fractional loss by $(3/4)^k$. Even for a perfectly distinguished geometric pair, this arithmetic channel can approach unit contrast only by increasing the number of independent readings.

A different order of observation changes the cost. Use the [biased spectral comparison](#ou-ray-rh-biased-comparison) below to convert the predicted geometric probabilities to lags before probing the zeros. Let the geometric gap be $\Delta>0$ and fix gain $g>0$. Centering at the mean of the two predictions and adding a known bias gives candidate lags $0,2\lambda$, where $\lambda=g\Delta/2$. The zero lag never clicks. On the other candidate each independent readout clicks with probability $u=(1-F(2\lambda))/2$. For $0<u<1$ the minimum number of readouts needed for a miss probability at most $\alpha\in(0,1)$ is $\lceil\log(\alpha)/\log(1-u)\rceil$.

`ARGUED` For the prime hubs $h_p$ above, the two-operation conjugation test gives $\Delta=16p/(p^2+3)^2$, so $\lambda\sim8g/p^3$. Under classical RH the full centered Poisson spectrum satisfies $1-F_\eta(t)\sim c_\eta|t|\log(1/|t|)$. Alternatively truncate to a fixed bandwidth $B$ containing positive mass and renormalize the spectrum. Write $V_B>0$ for its second moment. The finite spectrum gives $1-F_B(t)=V_Bt^2/2+O(t^4)$. At fixed allowed miss probability the independent readout counts then satisfy

$$
M_{\rm full}\sim \frac{\log(1/\alpha)}{24g c_\eta}\frac{p^3}{\log p},
\qquad
M_B\sim\frac{\log(1/\alpha)}{64g^2 V_B}\,p^6 .
$$

If the powered test above is run first, using $O(\log p)$ ternary operations with reusable preparations, then $\Delta\to1$ and the full-band click probability tends to $(1-F_\eta(g))/2>0$. A uniformly bounded number of independent readings suffices as $p$ grows. The same holds for a bounded spectrum satisfying $F_B(g)<1$. This calculation assumes an instrument with the stated gain and prediction-dependent bias. It counts independent readings. Elapsed time also depends on preparation, calibration, and the duration of each reading.

### Exact unit contrast at the native tetrahedral hub {#ou-ray-native-joint-subgroup}

`ARGUED` The native hub $H=(1+i+j+k)/2$ permits an exact description of every output pair. In the ray group write $K=\{1,i,j,k\}$, identifying overall signs. This is the Klein four-group. The tetrahedral rotation group is $G=K\rtimes\langle H\rangle$, with cyclic quotient $G/K$ of order three. Each seed pair has inverse components in this quotient, so all output pairs lie in

$$
\{(g_1,g_2)\in G^2:\ g_1K=(g_2K)^{-1}\}.
$$

Conversely the seeds contain the diagonal pairs $(v,v)$ for $v\in K$. Conjugation by $(H,H^{-1})$ gives $(\sigma v,\sigma^{-1}v)$, where $\sigma$ cycles the three nonidentity elements. The latter subgroup meets the diagonal only at the identity since $\sigma v=\sigma^{-1}v$ requires $\sigma^2v=v$. Both lie in the abelian group $K\times K$, so they generate all $16$ pairs. Multiplying by the three powers of the hub pair gives all $48$ pairs in the displayed set. Each mirror separately has $12$ reachable outputs. The quotient condition specifies exactly which can be reached together by the same program.

`CERT` Starting at the same input $1$, the §38.18 addresses $(1,6,15,10,42)$ applied individually prepare the rays $1,i,j,k,H$, respectively. Exact quaternion traversal from these labeled rays and their mirrors gives the stated $48$ pairs. In particular every pair in $K\times K$ is exactly reachable and a scalar reference can separate outcomes one and zero.

### Which four-dimensional ray catalogues require the second operation? {#ou-ray-ternary-depth-classification}

`ARGUED` Fix a finite labeled set of rays and collapse repeated rays to single vertices. Compare this catalogue with its specified mirror by applying ternary operations to available preparations and testing the output against an original ray. If the span is four-dimensional and the mirrors belong to different oriented classes, one operation suffices except for **one hub incident to three or four mutually orthogonal leaves**. This exceptional shape requires exactly two operations. Incidence here means nonzero real inner product.

First suppose the graph is disconnected. Distinct mirror classes require every component to have even rank, so there must be two rank-two components. Choose two distinct adjacent rays from each. The pairs lie in orthogonal subspaces and together form a basis with the required matching, giving a one-operation test. Now consider a connected spanning graph. Take the two-plane spanned by the endpoints of each edge. Two planes with zero intersection again provide a basis with the required matching. Otherwise every two edge planes meet nontrivially.

Choose distinct edge planes. They meet in a line $L$ and span a three-space $E$. Since the edge planes together span four-space, some edge plane lies outside $E$. Its intersections with the two chosen planes must be the same line, since otherwise they would span it inside $E$. Its intersection with $E$ is thus exactly $L$. The same argument puts $L$ in every edge plane outside $E$. Each edge plane inside $E$ must intersect the one outside and therefore also contains $L$.

Group rays other than $L$ by the plane they span with $L$. Rays in different groups must be orthogonal, since an edge between them would span a plane containing $L$ and the groups would coincide. Full rank gives at least two groups, so connectedness requires $L$ itself to be a catalogue ray. If a group contained two distinct rays, they would span its entire plane including $L$. All other groups would then be orthogonal to $L$, contradicting connectedness. Thus every group is a single leaf nonorthogonal to $L$. Full rank requires three or four such leaves. Send any three to $1,i,j$ by an orientation-preserving map. The hub has nonzero components along these three directions. Full rank or its nonzero overlap with a fourth leaf gives a nonzero fourth component. The preceding two-operation conjugation test therefore has a positive separation. An oriented orthogonal change of four-dimensional coordinates acts by left and right unit rotors, preserving the heap and the projective readings.

`CERT` For a finite replay take all $12$ Hurwitz unit rays, four coordinate axes and eight half-integral units modulo overall sign. Among all their spanning subsets, $3410$ admit a one-operation test, $120$ require two operations, and $3$ are properly congruent to their mirrors.

### Can a paired-zero projection read a mirror sign? {#ou-ray-rh-biased-comparison}

`MODEL` Assume classical RH and use this chapter's full, zero-centered signed Poisson spectrum, $F_\eta(t)=\mathbb E\cos(t\Gamma)$. On the star catalogue suppose an interface directly converts the ordered projective reading's displacement from the mean of the two predictions into a signed lag. With gain $g>0$ the mirrors give opposite lags $\pm\lambda$, where $\lambda=8g|wxyz|$. Pairing the zeros makes $F_\eta$ even, so this spectral reading at zero bias agrees exactly on the two signs.

If the instrument can add the same known bias $b=\lambda>0$ before projection, the two tested lags become $0,2\lambda$. The click probability $(1-F_\eta(t))/2$ then vanishes at zero and is positive on the other mirror. Indeed every signed zero ordinate carries positive mass. Equality $F_\eta(2\lambda)=1$ would require $2\lambda\gamma\in2\pi\mathbb Z$ for every positive ordinate. Equidistribution of their phases on the circle for every fixed nonzero $\lambda$ rules this out. [Ford & Zaharescu](https://www.ford126.web.illinois.edu/wwwpapers/fz.pdf)

As $\lambda\downarrow0$ the single-trial click probability on the other mirror satisfies $p\sim c_\eta\lambda\log(1/\lambda)$, where $1-F_\eta(t)\sim c_\eta|t|\log(1/|t|)$. For $M$ independent trials the probability of no click is $(1-p)^M$. At fixed allowed miss probability $0<\alpha<1$, the least sufficient integer count is $\lceil\log\alpha/\log(1-p)\rceil$ for $0<p<1$. This requires the instrument to impose and calibrate the signed lag before the zero phase is drawn.

`ARGUED` If the instrument first reports a projective click $X\in\{0,1\}$ and runs the arithmetic program on that record, attainable sign discrimination has a further bound. Let the probability of $X=1$ be $P_+,P_-$ on the two mirrors. Given $X$, the downstream program may draw zero ordinates independently, select a bias, and generate a random output $Y$. Write $u=\Pr(Y=1\mid X=1)$ and $v=\Pr(Y=1\mid X=0)$ for its conditional click probabilities, using the same program on both mirrors. Total probability gives

$$
|\Pr_+(Y=1)-\Pr_-(Y=1)|
=|P_+-P_-|\,|u-v|\le |P_+-P_-|.
$$

On several independent inputs, the difference between the predictions of any subsequent test is likewise bounded by the total variation distance of the raw record laws, since the conditional probability of each output event lies between zero and one. This constraint uses only the passage of information between instruments and holds for any positive probability spectrum.

On the rectangular star $h=q_+$ and its mirror, $xy=wz$ gives single-trial probability $p=\sin^2a\sin^2b$ on one preparation and zero on the other. The total variation distance of $M$ raw clicks is exactly $1-(1-p)^M$. Every record except the all-zero record occurs only on the first preparation. If false positives on the second are forbidden, declaring a positive after any click attains the smallest possible miss probability $(1-p)^M$. Thus as $a=b$ shrinks, the sample size at fixed miss level grows as $a^{-4}$. The logarithmic factor from the Poisson probe in the preceding comparison uses direct control of a continuous lag. Its gain and precision are additional physical inputs.

### Native references for signed spinor comparisons {#ou-native-signed-spinor-reference}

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

[Clocked rectangles and observer readouts](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md).

- <a id="ou-native-rectangle-fixed-time"></a>[Repeated rectangles at fixed total time](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-fixed-time)
- <a id="ou-native-rectangle-prime-slopes"></a>[Scanning prime powers through rectangle transport](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)
- <a id="ou-native-rectangle-spectral-memory"></a>[When is a spectral ordinate drawn again?](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-spectral-memory)
- <a id="ou-native-padding-hopf-ticks"></a>[Which Hopf direction best separates the paths at instruction boundaries?](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-padding-hopf-ticks)
- <a id="ou-native-word-error-transport"></a>[When does linearization amplify an error?](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-word-error-transport)
- <a id="ou-native-right-loop-frame-budget"></a>[Transported frames at fixed log time and fixed speed](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-right-loop-frame-budget)
- <a id="ou-unlabeled-native-return-histogram"></a>[What survives when the addresses are erased?](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-unlabeled-native-return-histogram)
- <a id="ou-unlabeled-native-spectral-probe"></a>[Reading the erased addresses through the paired zeros](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-unlabeled-native-spectral-probe)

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
