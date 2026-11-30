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

### What do measurements throughout the sphere determine? {#ou-frame-spatial-curvature-control}

`ARGUED` What do the metric and parametrized great circles determine if comparisons extend to every point? Let a smooth connection preserve the round metric and have the same parametrized geodesics as $\nabla^0$. Form the difference tensor $A=\nabla-\nabla^0$. The geodesic equation gives $A(X,X)=0$, so polarization makes $A$ alternating in its first two inputs. Metric compatibility also makes $\langle A(X,Y),Z\rangle$ alternating in its last two inputs. This tensor is a three-form. On an oriented three-dimensional tangent space a three-form has just one independent coefficient, so in left coordinates there is a unique smooth real function $f$ with $A(X,Y)=f(q)[X,Y]$. The variable-coefficient family above therefore exhausts these connections.

Take arbitrary orthonormal left-invariant fields $X,Y$ and put $Z=X\times Y$. Substitution in the curvature expression gives

$$
R^f(X,Y)Y=4f(1-f)X-2(Yf)Z .
$$

At a given point one infinitesimal orthogonal direction pair suffices to recover the in-plane component $K(q)=\langle R^f(X,Y)Y,X\rangle=4f(q)(1-f(q))$ from frame transport. If this component vanishes at every point, then $f(q)\in\{0,1\}$. Connectedness leaves precisely two global possibilities $f\equiv0,1$, and both give flat transport. This conclusion uses infinitesimal comparisons throughout the sphere.

There is also a stability bound. Suppose $|K(q)|\leq\epsilon<1$ on the entire sphere. The function $f$ cannot cross $1/2$, where $K=1$, and continuity keeps the entire image on one side. Using $(2f-1)^2=1-K$ gives a single $j\in\{0,1\}$ such that

$$
\sup_q |f(q)-j|\leq \frac{1-\sqrt{1-\epsilon}}2 .
$$

The constant choice $f=(1-\sqrt{1-\epsilon})/2$ attains the bound. This estimate controls the connection coefficient. Its spatial derivatives also enter the transverse component of the frame rotation above.

How can sampling at different basepoints yield a global bound? Assume $0\leq f\leq1$, let $L>0$ bound its Lipschitz constant in round angular distance, and denote by $\mu$ the average of $K=4f(1-f)$ in normalized spherical volume. A ball of radius $r\in[0,\pi]$ in the unit three-sphere has volume fraction $v(r)=(r-\sin r\cos r)/\pi$. If $f=1/2$ at some point, then $1/4\leq f\leq3/4$ throughout the ball of radius $r_0=\min(\pi,1/(4L))$ around it. Consequently $\mu\geq3v(r_0)/4$. A mean below this threshold forces the whole sphere onto the same side between the two flat branches.

Choose the flat constant $j\in\{0,1\}$ on that side, and let $m=\max_q|f(q)-j|$. In a ball of radius $\min(\pi,m/(2L))$ about a maximizer, $|f-j|\geq m/2$, while $K\geq2|f-j|$. Thus

$$
\mu\geq m\,v\!\left(\min\!\left(\pi,\frac{m}{2L}\right)\right).
$$

For fixed $L$, the expansion $v(r)\sim2r^3/(3\pi)$ gives $m=O((L^3\mu)^{1/4})$ as $\mu\to0$. The fourth-root order can be attained. In a small geodesic ball use a fixed smooth radial bump of height $m$ and radius proportional to $m/L$, vanishing outside the ball. A bound on the slope of the normalized profile fixes the required Lipschitz constant. The bump has height at least $m/2$ on a central ball of fixed relative radius, so its mean curvature has order $m^4/L^3$. The bound uses the true spatial mean. Finite sampling also contributes uncertainty.

### Recovering spatial variation from one calibrated plane {#ou-frame-horizontal-recovery}

`ARGUED` If the same left-invariant orthonormal directions $X,Y$ are available at every basepoint, the full **signed** infinitesimal frame response can determine spatial variation as well. Put $Z=X\times Y$, so $[X,Y]=2Z$. Besides the in-plane value $K$, the operator $R^f(X,Y)$ gives

$$
Xf=-\tfrac12\langle R^f(X,Y)X,Z\rangle,\qquad
Yf=-\tfrac12\langle R^f(X,Y)Y,Z\rangle,\qquad
Zf=\tfrac12\{X(Yf)-Y(Xf)\}.
$$

The first two identities follow from the curvature formula and the third from the bracket of the left-invariant fields. If a second smooth connection $\nabla^g$ gives the same operator on this one plane at every point, then all three directional derivatives of $f-g$ vanish. Hence $g=f+c$ for a constant $c$. The common in-plane component $K=4f(1-f)$ yields $c(1-2f-c)=0$. Thus these data uniquely determine every nonconstant $f$. A constant coefficient has precisely the ambiguity between $f$ and $1-f$, with the two coinciding at $f=1/2$.

There is an explicit recovery step. Wherever $Xf$ or $Yf$ is nonzero, choose that direction $D$. Then $f=(1-(DK)/(4Df))/2$. Starting from such a point, the three recovered derivatives determine the value elsewhere by integration. If $Xf=Yf=0$ everywhere, the bracket makes $f$ constant. This identification uses oriented frame readings and their variation with basepoint. Measuring only unsigned frame angles loses the signs used to obtain the directional derivatives.

### Can paired zeros detect transport on the rational triangle? {#ou-native-right-frame-rh-clock}

`MODEL` Compare flat transport with round Levi-Civita transport on the same rational triangle. Suppose an instrument converts the principal angle $\Phi\geq0$ of the full relative frame to a lag $g\Phi$ with fixed gain $g>0$. Paired Riemann zeros can then probe the magnitude. Flat transport gives $\Phi=0$. In the round case $\lambda=1/2$, the [spherical excess in the great two-sphere](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-isotropic-speed-transport) gives $\tan(\Phi/2)=\tan^2(a/2)=1/n^2$, hence

$$
\Phi=2\arctan(n^{-2}),\qquad E=3-\operatorname{tr}H=\frac4{n^4+1}.
$$

Assume classical RH and use independent readings from the centered Poisson spectrum of this chapter, with single-trial click probability $u=(1-F_\eta(g\Phi))/2$. The flat case never clicks. The round case has positive click probability at every fixed $n$. For an allowed miss probability $0<\alpha<1$, the full-spectrum cusp $1-F_\eta(t)\sim c_\eta|t|\log(1/|t|)$ gives the independent readout count

$$
M_{\rm full}\sim\frac{\log(1/\alpha)}{2g c_\eta}\frac{n^2}{\log n}.
$$

Alternatively renormalize over a fixed bandwidth having positive mass, and let its second moment be $V_B>0$. Then $u\sim V_Bg^2/n^4$ and the required count is asymptotic to $n^4\log(1/\alpha)/(V_Bg^2)$. These estimates use the no-click probability $(1-u)^M$.

A different instrument first stores the frame comparison as a classical bit. Choose uniformly among three orthonormal tangent vectors $v$ and click with probability $(1-v\cdot Hv)/2$. Averaging gives exactly $E/6$. Send this bit through the [fixed-gain arithmetic channel](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-ou-ray-rh-binary-transport), with conditional transmission probability $r(g)=(1-F_\eta(g))/2$. With fresh independent trials, the final round-versus-flat click probability is $2r(g)/[3(n^4+1)]$. Keeping the miss probability fixed then takes asymptotically $3n^4\log(1/\alpha)/(2r(g))$ trials. Access to the transport angle and access to an already measured bit are distinct physical assumptions.

How can this shrinking frame angle select a particular prime in the explicit formula? Use the [four-center prime-frequency filter](ch03-s04-s04-prime-frequency-clock-filters.md) with its frequency $\omega$, half-width $h=\omega/2$ and labeled acceptance rule. `MODEL` Use the sum of a known carrier and the frame signal as the accepted phase readout, $t=\omega+g_n\Phi$. For each triangle choose

$$
g_n=\frac{\omega}{2\arctan(n^{-2})}\sim\frac{\omega n^2}{2}.
$$

Flat transport places the reading at $t=\omega$, whose Fourier window contains no prime power. Round transport places it at $t=2\omega$, whose window contains only $\log2$ among the prime-power frequencies. The acceptance rule is common to both preparations, so the full-spectrum normalization and smooth-background bounds apply to both. Conversely, for the upper window edge to pass $\log2$ and give prime two nonzero weight, one must have $g_n\Phi>\log2-h-\omega>0$. Putting this fixed prime term into the window thus requires gain of at least order $n^2$.

On accepted records use the real statistic $T=(\cos(t\Gamma)-\sqrt3\sin(t\Gamma))/2$, bounded in magnitude by one. The existing certificate gives $|\mathbb E T|<1.09\cdot10^{-8}$ in the flat case and $\mathbb E T\geq(0.01069+\sqrt3\cdot0.01853)/2$ in the round case. The gap exceeds $0.02139$. Thresholding at the midpoint of the conservative bounds, Hoeffding's inequality gives $\lceil8\log(1/\alpha)/0.02139^2\rceil$ independent accepted readings as sufficient to make the error under either candidate at most $\alpha$. The raw preparation count needed to collect these accepted samples is random, with expectation equal to the accepted count divided by the acceptance probability of about $3.853\cdot10^{-11}$. The sample bound is independent of arc length, with the cost appearing in the required gain and the acceptance rate.

### What phase resolution survives as the arc shrinks? {#ou-native-frame-phase-gram}

`ARGUED` Use the transport angle of this rational right triangle with fixed gain $g>0$ and the centered symmetric signed zero spectrum. Record $m\geq2$ phases $e^{ijt\Gamma}$ of the same ordinate $\Gamma$, where $0\leq j<m$ and $t=g\Phi$. Their Gram matrix has entries $G_{jk}=F_\eta((j-k)t)$. Flat transport gives the all-ones matrix. For $t>0$ every zero has positive mass under the full-band law assuming classical RH, and the ordinate phases are dense on the circle. Every nonzero finite phase polynomial therefore has positive mean square, making $G$ positive definite.

For fixed $m$, its smallest eigenvalue as $t\downarrow0$ satisfies

$$
\lambda_{\min}(G)\sim
\frac{c_\eta\,t\log(1/t)}{1+\cos(\pi/m)} .
$$

Subtract $c_\eta t\log(1/t)$ times the distance matrix $D_{jk}=|j-k|$ from the all-ones matrix. The remaining error is $o(t\log(1/t))$. The constant vector has eigenvalue $m$ at zero lag, separated by a positive gap, so the first-order terms for the other eigenvalues come from compressing $-D$ to the zero-sum subspace. For $z$ in that subspace let $u_r=\sum_{j<r}z_j$ with $u_0=u_m=0$. Cutting between consecutive indices gives $-z^*Dz=2\sum_r|u_r|^2$, while $\|z\|^2=\sum_{r=1}^m|u_r-u_{r-1}|^2$. The largest eigenvalue of the discrete Dirichlet operator in the latter form is $2+2\cos(\pi/m)$, giving the stated coefficient.

A bandwidth cutoff changes the scale of the weakest phase combination. Take $m=3$ and let $\mu_2,\mu_4$ be the even moments of a fixed symmetric finite-band law. The odd vector $(1,0,-1)$ has eigenvalue $1-F_B(2t)\sim2\mu_2t^2$. In the even subspace the two eigenvalues have product $1+F_B(2t)-2F_B(t)^2=2\operatorname{Var}(\cos(t\Gamma))$, and the larger tends to three. If at least two distinct absolute ordinates have positive mass, then

$$
\lambda_{\min}(G_B)\sim \frac{\mu_4-\mu_2^2}{6}\,t^4 .
$$

For a single absolute ordinate the three-phase Gram matrix is singular at every lag. For round transport, $t=2g\arctan(n^{-2})$; the three-channel minimum eigenvalue has order $\Theta(n^{-2}\log n)$ for the full spectrum and $\Theta(n^{-8})$ for the nondegenerate fixed band above. These comparisons concern the specified readings and assume an instrument with fixed gain and coherent phase records.

### How can the RH proof's two-sided comparison test the same readouts? {#ou-index-covolume-route-comparison}

The external proof of classical RH bounds one index-corrected lattice covolume from both sides in its main inequality. Cancelling the common leading term gives a one-sided bound on a weighted prime remainder. Direct and orthogonally broken routes likewise admit a comparison of one shared quantity. Here the comparison uses finite-dimensional probe forms. The geometric argument requires no lattice, index or arithmetic remainder. [Main inequality in the original proof](https://github.com/leanprover-community/riemann-hypothesis/blob/56213504fa5f5b758a85fd6d8aa19df1db58ce1b/src/New/Reduction/MainInequality.lean)

On the same $d\ge2$ dimensional space of preparations, suppose the total readout intensities on the two routes are $v^*Gv$ and $v^*Hv$, with $G,H$ positive definite. Write $X=G^{-1/2}HG^{-1/2}$ and $L=\max_j|\log\lambda_j(X)|$. The broken-to-direct intensity ratio of every nonzero preparation belongs to $[e^{-L},e^L]$, and $L$ is the least uniform logarithmic error bound. Adding the trace comparisons in the two directions cancels the log determinant terms and gives

$$
J=\operatorname{tr}(X+X^{-1})-2d
=2\sum_j(\cosh(\log\lambda_j)-1).
$$

`ARGUED` In one direction, $\operatorname{tr}X-d-\log\det X\ge0$ because each eigenvalue satisfies $r-1-\log r\ge0$. Reversing the routes reciprocates the relative eigenvalues. The sum gives $J$, which vanishes exactly when the intensities agree on all preparations. If the routes also satisfy $\det G=\det H$, the following stronger bound is sharp:

$$
J\ge 2(\cosh L-1)+2(d-1)\big(\cosh(L/(d-1))-1\big).
$$

The log eigenvalues now sum to zero. Choose one of magnitude $L$. The mean of the others is its negative divided by $d-1$, so convexity on the remaining terms gives the bound. Equality occurs when those terms are equal. Taking $G=I$ and diagonal $H$ with this extremal spectrum realizes every $L\ge0$. Equal covolumes alone thus permit arbitrarily large directional intensity discrepancies. The two-way trace supplies the missing control. An orthogonal rotation of the output can preserve all intensities, so the test determines the intensity geometry of the chosen probes.

For a fixed bandwidth, how does the number of channels change the weakest phase combination? Give $G_B$ its $m$ equally spaced channels and put $d=m-1$. Suppose the normalized spectrum gives positive mass to at least $m$ distinct signed ordinates. Let $H_d$ be the minimum of $\mathbb E[P(\Gamma)^2]$ over monic real polynomials $P$ of degree $d$. It is positive and

$$
\lambda_{\min}(G_B)\sim\frac{H_d}{\binom{2d}{d}}\,t^{2d}\qquad(t\downarrow0).
$$

To obtain the constant, select a set $I$ of $k$ channel indices. Expand $e^{ijt\Gamma}$ in the exterior product of the $k$ functions. The leading term uses each degree $0,\dots,k-1$ once, since repeated degrees vanish by alternation. Squaring the exterior norm gives the leading term of the corresponding principal minor,

$$
t^{k(k-1)}
\left(\frac{\prod_{i<j\in I}(j-i)}{\prod_{\ell=0}^{k-1}\ell!}\right)^2
\prod_{\ell=0}^{k-1}H_\ell .
$$

Bounded bandwidth gives mean-square Taylor convergence. The last product is the Gram determinant of the powers, obtained by successive projection off lower degrees. The sum of the order-$k$ principal minors is comparable to the product of the largest $k$ eigenvalues. Consequently the $k$th eigenvalue in decreasing order has order $t^{2(k-1)}$. These distinct orders make the smallest eigenvalue asymptotic to the full determinant divided by the sum of the order-$d$ minors. Deleting index $r$ from the consecutive indices $0,\dots,d$ makes the Vandermonde ratio above equal to $\binom{d}{r}$. The sum of squares $\sum_r\binom dr^2=\binom{2d}d$ yields the coefficient. With only $s<m$ signed ordinates the rank is at most $s$ at every lag. Interpreting a singular phase matrix thus also requires knowing how many distinct ordinates the detector retains.

How fast must the bandwidth grow as the arc shrinks? Let $B\to\infty$, restrict the centered Poisson law to $|\Gamma|\leq B$ and renormalize, using the [truncated spectrum normalization](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-spectrum-cutoff-refinement) $A_{\rm P}$. Let $\sigma(B,t)$ denote the smallest three-channel eigenvalue.

If $tB\to0$, partial summation of the zero counting law with multiplicities gives $\mu_2\sim A_{\rm P}B\log B/\pi$ and $\mu_4\sim A_{\rm P}B^3\log B/(3\pi)$. We have $\mu_2^2=o(\mu_4)$, and the quadratic cosine approximation has relative error $O((tB)^2)$ throughout the band. The even-sector product formula thus gives

$$
\sigma(B,t)\sim\frac{A_{\rm P}}{18\pi}t^4 B^3\log B .
$$

If $tB\to b$ with $0<b\leq\infty$, the first-order coefficients on the two zero-sum directions involve different integrals. Use the odd vector $(1,0,-1)/\sqrt2$ and the even vector $(1,-2,1)/\sqrt6$. Reflection symmetry kills their cross term. Put

$$
I_o(b)=\int_0^b\frac{1-\cos(2u)}{u^2}\,du,\qquad
I_e(b)=\frac23\int_0^b\frac{(1-\cos u)^2}{u^2}\,du .
$$

Then $\sigma(B,t)\sim(A_{\rm P}/\pi)t\log(1/t)\min(I_o(b),I_e(b))$. These integrals average the squared magnitudes of the two normalized phase polynomials in the variable $u=t|\Gamma|$. The zero counting law gives the limiting density on compact intervals away from zero. The integrands are bounded near zero, with high-frequency tails controlled by $O(u^{-2})$. The constant direction has a fixed eigenvalue gap, so its coupling to the even direction affects only higher orders. Both integrals are positive for every $b>0$. As $b\downarrow0$, $I_e(b)\sim b^3/18$. At the other end, $I_o(\infty)=\pi$ and $I_e(\infty)=\pi/3$. For triangles with $t=2g\arctan(n^{-2})$, bandwidth of order $n^2$ already recovers the full-spectrum decay order of the weakest channel.

### Can separate clock readings tell whether two stages shared a zero ordinate? {#ou-native-paired-harmonic-memory}

In each trial record $Z_1=e^{it\Gamma_1}$ and $Z_2=e^{2it\Gamma_2}$. Both draws have the same symmetric law with real characteristic function $F$. Retain the first ordinate for the second stage with probability $r$ and redraw independently with probability $1-r$. Single-channel experiments performed in separate runs have the same marginal distributions for every $r$. Keeping both records from one trial gives

$$
C=\mathbb E\Re(\overline Z_1Z_2)=r F(t)+(1-r)F(t)F(2t),\qquad
r=\frac{C-F(t)F(2t)}{F(t)[1-F(2t)]}.
$$

The inversion applies when the denominator is nonzero. Even with the marginals of $\Gamma_1,\Gamma_2$ calibrated exactly, identifying memory between the stages requires paired information. Without the specified mixture model, $C$ identifies only this one harmonic of the joint distribution.

`ARGUED` A binary detector can read this harmonic with conditional click probability $(1-\Re(\overline Z_1Z_2))/2$. For the full centered Poisson spectrum put $s=c_\eta t\log(1/t)$. As $t\downarrow0$, the shared and independent click probabilities are asymptotic to $s/2$ and $3s/2$, respectively. In a fixed symmetric band put $s=\mu_2t^2$ with second moment $\mu_2>0$. The probabilities are then asymptotic to $s/4$ and $5s/4$. Sharing leaves a phase difference of $t\Gamma$, while independent draws multiply the two harmonic means.

For either band, under equal priors and for any fixed target success strictly between $1/2$ and one, the minimum number of independent binary readings has order $\Theta(1/s)$. Thresholding at the midpoint of the probabilities uses a sample mean of variance $O(s/M)$ and a mean gap of order $s$. A sufficiently large constant times $1/s$ therefore suffices. Conversely, if $Ms\to0$, both candidates produce an all-zero record with probability tending to one. Quantitatively, success is at most $1/2$ plus half the sum of the two probabilities of any click, so a fixed success advantage also requires $M$ of at least order $1/s$.

If the retain-or-redraw assumption is removed, can all equal-gain echoes determine the order of the two stages? Under classical RH choose three distinct positive ordinates $a<b<c$ of the full centered Poisson law and their negatives. Write $p_x$ for the mass at $x$. Perturb the independent baseline $p_xp_y$ on finitely many pairs. Let $A_{xy}=1$ on the cycle $a\to b\to c\to a$ and its simultaneous sign reversal, take $-1$ on the reversed edges of both cycles, and set all other entries to zero. Put

$$
P_\pm(x,y)=p_xp_y\pm\epsilon A_{xy},\qquad
0<\epsilon<\min_{A_{xy}\ne0}p_xp_y .
$$

Both joint laws are strictly positive on the support, have the same full zero marginals and are invariant under simultaneous sign reversal. Every row and column of the perturbation sums to zero. Since $A$ is antisymmetric, any symmetric two-point reading has the same expectation under both laws. In particular $\mathbb E\cos(t(y-x))$ agrees at every real $t$.

`ARGUED` Instead use the ordered reading $C_\pm(t)=\mathbb E_\pm\cos(t(2y-x))$. Its difference between the laws has finite support and admits termwise expansion even though the full spectrum lacks a finite fourth moment. The constant and quadratic terms cancel by the row and column sums and antisymmetry. On the positive cycle $\sum A_{xy}xy^3=(b-a)(c-a)(c-b)(a+b+c)$, and the negative cycle contributes the same amount. Hence

$$
C_+(t)-C_-(t)=-4\epsilon(b-a)(c-a)(c-b)(a+b+c)t^4+O(t^6).
$$

These positive spectral path laws agree on every single-stage observation and every equal-gain echo. Doubling the second gain distinguishes the order at sufficiently small nonzero lags. Zero pairing is preserved throughout. The additional observable comes from weighting the two stages differently.

`ARGUED` Which observations determine the entire joint law? Suppose both ordinates lie in a known countable set $\mathcal Z$ and the joint law is invariant under $(x,y)\mapsto(-x,-y)$. Choose a gain $g>0$ and put $\omega_{xy}=gy-x$. Two distinct ordered pairs have the same frequency for at most one $g$. Outside a countable exceptional set, every gain therefore maps all ordered pairs to distinct real frequencies. For such a gain record the single real function $C_g(t)=\mathbb E\cos(t\omega_{xy})$. Sign reversal symmetry makes it equal to the complex characteristic function, giving

$$
P(x,y)=\lim_{T\to\infty}\frac1T\int_0^T C_g(t)e^{-it\omega_{xy}}\,dt .
$$

The averaging factor of each nontarget atom tends to zero and has magnitude at most one, allowing the limit inside the sum over the probability masses. A finite-time bound is also available. Choose a target in the finite table $|x|,|y|\leq B$ and let its frequency be at least $\delta_B>0$ from the others in the table. If each marginal tail has mass at most $\tau_B$, the integral stopped at $T$ estimates the target mass to within $2/(T\delta_B)+2\tau_B$. Every nontarget frequency inside the table has averaging factor at most $2/(T\delta_B)$ in magnitude, and the total mass outside is at most $2\tau_B$.

Conversely, any prescribed finite list of cosine readings, even together with all equal-gain echoes, leaves distinct joint laws on the full spectrum. Choose $N$ distinct positive ordinates. Antisymmetric real matrices on them with zero row sums form a space of dimension $(N-1)(N-2)/2$. The block on the first $N-1$ indices is free and determines the last column by the row sums. Copy the perturbation onto the negative ordinates. Adding and subtracting a sufficiently small multiple from the independent law preserves both marginals and sign reversal symmetry. Each additional cosine reading imposes at most one linear condition. If the displayed dimension exceeds the number of readings, a nonzero perturbation is invisible to all of them.

`ARGUED` For a known finite table the gain and readings can be chosen in advance. Let $\mathcal S$ be the candidate ordered pairs and allow a gain interval of length $L>0$. For each distinct pair of candidates $(x,y),(x',y')$ with $y\ne y'$, the gains making their frequencies differ by less than $\delta$ occupy an interval of length at most $2\delta/|y-y'|$. Count each unordered pair of candidates once. If $\delta$ is below every nonzero $|x-x'|$ for equal $y$ and $2\delta\sum_{y\ne y'}1/|y-y'|<L$, a gain can be chosen outside the union of these intervals. The distinct frequencies in the table are then at least $\delta$ apart.

If the preparation is supported entirely on the table and its law is invariant under simultaneous sign reversal, group the frequencies by absolute value into $K$ distinct $\nu_\ell\geq0$ with masses $w_\ell$. For $\max_\ell\nu_\ell>0$ take $0<\Delta<\pi/\max_\ell\nu_\ell$ and put $x_\ell=\cos(\Delta\nu_\ell)$. With $T_j$ the Chebyshev polynomials of the first kind, record

$$
C_g(j\Delta)=\sum_{\ell=1}^K w_\ell T_j(x_\ell),\qquad 0\leq j<K .
$$

The nodes are distinct and the first $K$ polynomials span the polynomials of degree less than $K$. Expand the cardinal polynomial $\prod_{\ell\ne i}(x-x_\ell)/(x_i-x_\ell)$ as $\sum_j a_{ij}T_j(x)$. Then $w_i=\sum_j a_{ij}C_g(j\Delta)$. Normalization supplies the zero-time reading, leaving $K-1$ additional real readings. If only the support and normalization are known and the masses can vary throughout the simplex interior, fewer than $K-1$ fixed linear readings leave a nonzero zero-sum null vector. Additional known marginals may reduce the effective dimension.

If the absolute error in each nonzero-time reading is at most $\epsilon$, the error in $w_i$ is at most $\epsilon\sum_{j=1}^{K-1}|a_{ij}|$. This is the exact worst case for the linear formula when measurement errors may choose their signs independently. The amplification factor depends on the nodes produced by the gain and sample spacing, so different instrument calibrations can give different errors on the same finite table.

### If every shorter subpath is calibrated, what freedom remains after concatenation? {#ou-native-proper-route-marginals}

Let a route have $m\geq3$ stages. Two preparations can agree on the joint ordinate law of every proper subset and still differ in their full-route phase. Choose distinct positive zero ordinates $a<b$. Let $u$ take values $1,-1$ at $a,-a$, respectively. Let $v$ take value $1$ at $\pm b$ and $-1$ at $\pm a$, with both functions zero elsewhere. Put $k=2\lfloor m/2\rfloor$. Add and subtract the following finite perturbation from the full independent joint law $\prod_j p_{x_j}$:

$$
\epsilon\prod_{j=1}^{k}u(x_j)\prod_{j=k+1}^{m}v(x_j).
$$

For sufficiently small $\epsilon>0$ both laws are strictly positive on the original support. They are invariant under simultaneous sign reversal, and summing over any missing coordinate annihilates the perturbation. Even access to the full signed ordinates on each proper subpath gives the same law. For equal positive lags $t$, however, the two expectations of the full phase $e^{it\sum_jx_j}$ differ by the real quantity

$$
2\epsilon(2i\sin(at))^k[2(\cos(bt)-\cos(at))]^{m-k}.
$$

`ARGUED` Its first nonzero order as $t\downarrow0$ is $2\lceil m/2\rceil$. This is the lowest possible order for a finite perturbation with all proper marginals equal and simultaneous sign reversal symmetry. In the multivariate exponential expansion, a monomial missing any coordinate has expectation determined by a proper marginal, so its difference vanishes. Every other monomial has total degree at least $m$, and sign reversal removes odd total degrees. The construction above attains the lower bound. An additional model assumption can change what the marginals determine. If the ordinates form a first-order Markov chain along the route, the initial law and the adjacent pair laws already determine the full law, because the transition probability out of a positive-mass state is the joint pair mass divided by its marginal mass.

### What does verified RH give for a smoothed prime remainder? {#ou-rh-prime-smoothing-window}

The external Lean proof of classical RH supplies Mathlib's $\mathrm{RiemannHypothesis}$. The [Fejér gap theorem in Chapter 3](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-fejer-gap) gives the frozen equivalence used here. Let $U$ denote its integrated Mangoldt remainder and $M$ its first Li mass. For each $0<c<1/48$ there is a threshold beyond which $U(x)\leq M\sqrt{x}-c(\log x)^2$ holds for every $x$. [Lean and Mathlib verification statement](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/)

`ARGUED` Put $L=\log x$ and sample a real shift $S$ of mean zero and variance $v$ in an observation window with $|S|\leq h$. Whenever $L-h$ exceeds the logarithm of the threshold, we have

$$
\mathbb E\,U(e^{L+S})\ \leq\
M e^{L/2}\mathbb E e^{S/2}-c(L^2+v).
$$

This follows by averaging the pointwise inequality against a positive probability kernel. The smoothed main term retains the exponential moment, and the averaged quadratic gap includes a variance correction. For two independent bounded centered shifts, the exponential moments multiply and the variances add. If the stages reuse the same fair sign and move by $\pm a,\pm b$, the composite exponential moment is $\cosh((a+b)/2)$ and its variance is $(a+b)^2$. Independence instead gives $\cosh(a/2)\cosh(b/2)$ and $a^2+b^2$. Thus identical marginal smoothing widths on each leg allow different bounds on the entire route. Identifying a path clock offset with $S$ is an additional instrument assumption.

Can a resolution rule make one direct arc and two orthogonal legs agree on the **entire smoothed prime reading**? Fix $\beta>1$ and take the finite positive measure $\mu_\beta=\sum_{n\geq2}\Lambda(n)n^{-\beta}\delta_{\log n}$ in logarithmic coordinates. It places an atom at each prime power. For an arc of length $a$, let the instrument convolve with a centered Gaussian of variance $V(a)\geq0$, taking zero variance to mean the identity. For an acute spherical right triangle with legs $a,b$, the direct length $d$ satisfies $\cos d=\cos a\cos b$. Use independent kernels on the legs. Requiring the direct and broken routes to yield equal prime-reading measures for all these triangles characterizes precisely

$$
V(a)=D[-\log\cos a],\qquad D\geq0 .
$$

`ARGUED` Gaussian variances add, proving sufficiency. Conversely $\widehat\mu_\beta(0)>0$, so continuity permits cancellation of the common factor $\widehat\mu_\beta$ in a neighborhood of zero. At any nonzero frequency the Gaussian multiplier $e^{-V\xi^2/2}$ distinguishes different values of $V$. Equal readings therefore force $V(d)=V(a)+V(b)$. Putting $u=-\log\cos a$ gives a nonnegative additive function on the positive half-line. Nonnegativity gives monotonicity, and approximation by rationals gives $Du$. This uniqueness uses Gaussian windows, independent composition and observation of the whole measure. The argument also applies to any finite positive measure of nonzero mass.

The same example quantifies when a linear operation amplifies errors. On square-integrable reading errors, forward convolution with variance $V>0$ is a contraction because the multiplier has magnitude at most one. For recovery from the smoothed reading with error spectrum confined to $|\xi|\leq B$, the inverse has exact norm $e^{VB^2/2}$ on that space. Concentrating errors near the band edge approaches this value. Without the band restriction the inverse is unbounded. RH supplied the preceding arithmetic remainder bound. The different forward and inverse error behavior here follows from the specified observation window.

If an instrument allows only bounded smoothing windows, can independent composition remain exact at every scale? Suppose that at a fixed logarithmic clock time the shift kernel has support diameter $W<\infty$ and variance $v>0$. If it equals the convolution of $n$ identically distributed independent short-leg kernels, then necessarily

$$
n\leq\frac{W^2}{4v}.
$$

The upper and lower support endpoints of an independent sum are the sums of the corresponding endpoints. Each short leg therefore has support diameter $W/n$. A distribution of diameter $w$ has mean squared displacement from the interval midpoint at most $w^2/4$, which also bounds its variance. Adding variances gives $v\leq n(W/n)^2/4$. Fair draws from the two endpoints on each short leg attain the bound. For example, at duration $s/n$ use shifts $\pm W/(2n)$, giving a bounded binomial law over the full duration. Suppose the original hypothesis only equates the smoothed $\mu_\beta$ readings and both the original and short-leg kernels have compact support. Since $\widehat\mu_\beta$ is nonzero near zero, the kernel transforms agree there. Compact support makes them entire, so the full kernels agree and the bound applies.

`ARGUED` Independent identically distributed short legs thus cannot combine nonzero resolution width, a deterministic finite window for the full duration, and arbitrary equal-time subdivision. Inter-stage memory admits a different clock. Draw one fair sign, and on every segment of duration $s$ use the same sign times $As$. The cumulative shift then agrees with the direct shift in each trial under any subdivision, with bounded support throughout. The preceding Gaussian construction allows independent subdivision and has unbounded tails at positive variance. Applying the earlier bounded-window Fejér remainder estimate to it requires additional control of the tail contribution.

For the independently composable Gaussian clock, the definition of $U$ supplies the missing tail control. Let $Y=L+\sqrt v\,Z$ with $Z$ standard normal and $v=v(L)>0$. If $v=o(L^2)$, then for every $0<c<1/48$ and all sufficiently large $L$,

$$
\mathbb E\,U(e^Y)\ \leq\ M e^{L/2+v/8}-c(L^2+v).
$$

`ARGUED` Choose $c<c'<1/48$ and let $y_0$ be a logarithmic threshold for the frozen Fejér bound at $c'$. The [finite sum defining $U$](https://github.com/the-omega-institute/trureturing/blob/96e023b1ccd664b4bc2035c6efdabd902b2d6411/D5/S3/Arith/Robin/CompleteMertensPeak.lean#L43) makes $U(e^y)$ bounded for $y\leq y_0$. Only finitely many prime powers occur there, and $x\log x\to0$ as $x=e^y\downarrow0$. At large arguments $\Lambda(n)\leq\log n$ gives $U(x)=O(x(1+\log^2x))$, ensuring Gaussian integrability. The positive part of $U(e^Y)-M e^{Y/2}+c'Y^2$ can occur only for $Y<y_0$, where it is at most $A+c'Y^2$ for a constant $A$ independent of $L,v$. Cauchy–Schwarz and the Gaussian tail bound put its expectation at

$$
O\!\left((1+L^2+v)\exp\!\left[-\frac{(L-y_0)^2}{4v}\right]\right).
$$

Here $\mathbb E Y^4=L^4+6L^2v+3v^2$. When $v=o(L^2)$ the error is $o(L^2+v)$ and is absorbed by $(c'-c)(L^2+v)$. Finally $\mathbb E e^{Y/2}=e^{L/2+v/8}$ and $\mathbb E Y^2=L^2+v$. At equal total variance the direct and independently subdivided Gaussian observations therefore share the same RH remainder bound when the window standard deviation is small compared with the logarithmic coordinate $L$.

At what scale is the integrated reading smooth? Write $r_+=\max(r,0)$ on the positive real axis. The finite sum above gives

$$
H(x):=U(x)+x\log x-(1+\gamma_E)x
=\sum_{n\ge 2}\frac{\Lambda(n)}{n}(x-n)_+,\qquad
U''=\sum_{n\ge 2}\frac{\Lambda(n)}n\,\delta_n-\frac{dx}{x}.
$$

`ARGUED` Only finitely many hinges contribute on each bounded interval. The first identity gives continuity of $U$. Each hinge has a step as its first derivative and a unit point mass at $n$ as its distributional second derivative, giving the second identity. The background curvature $-1/x$ is smooth everywhere. Each prime power contributes a definite jump in slope. RH controls the large-scale remainder in the bound above. The local identity follows from the definition.

Set $\Delta_h^2 f(x)=f(x+h)-2f(x)+f(x-h)$. A window of width parameter $h$ responds to a single hinge by $(h-|x-n|)_+$. At an integer $m\ge 2$, taking $0<h<1$ gives

$$
\frac{\Delta_h^2 H(m)}h=\frac{\Lambda(m)}m.
$$

If each of the three readings of $U$ has absolute error at most $\delta$ and the analytic background is known exactly, the recovered value has error at most $4\delta/h$. Endpoint errors $+\delta$ and midpoint error $-\delta$ attain the bound. Narrowing the window isolates a single prime power and amplifies fixed-amplitude sample errors by an explicit factor.

The same orthogonal composition rule permits a different error response. Take geometric time $t=-\log\cos a$ and $\beta>1$. For each prime $p$ and integer $k\ge1$, run an independent Poisson process of rate $p^{-k\beta}/k$. At each jump choose displacement $+k\log p$ or $-k\log p$ with equal probability, independently. The rates sum to $\log\zeta(\beta)<\infty$, so only finitely many jumps occur in a finite time almost surely. Write $K_t$ for the total displacement law at time $t$. This clock satisfies

$$
\widehat K_t(\xi)=\left(\frac{|\zeta(\beta+i\xi)|}{\zeta(\beta)}\right)^t,\qquad
\big\|(K_t*)^{-1}\big\|_{L^2\to L^2}
=\left(\frac{\zeta(\beta)^2}{\zeta(2\beta)}\right)^t.
$$

`ARGUED` In the log characteristic function, one jump species contributes $t p^{-k\beta}(\cos(k\xi\log p)-1)/k$. Summing and expanding the Euler product gives the first identity. Independent increments give $K_s*K_t=K_{s+t}$, so the direct and orthogonally broken routes produce the same output law from the same prime reading. This clock has variance $t(\log\zeta)''(\beta)$, which can be matched at every time by the preceding Gaussian clock.

Bounding each prime factor by $|1-p^{-\beta-i\xi}|\le 1+p^{-\beta}$ gives $|\zeta(\beta+i\xi)|\ge\zeta(2\beta)/\zeta(\beta)$. This infimum can be approached. The logarithms of any finite set of primes are rationally independent. Continuous Kronecker approximation therefore brings all their phases $\xi\log p$ arbitrarily close to $\pi$ modulo $2\pi$. Absolute uniform convergence of the Euler product controls the truncation error uniformly in $\xi$. The reciprocal multiplier consequently has the supremum in the second identity, and continuity makes it the essential supremum. This independent-increment observation model has a finite inverse error constant over the entire frequency axis. Route equivalence and matched variance alone leave inverse stability undetermined.

Letting the prime-weight exponent approach $1$ gives a third resolution law within the same model. Set $\beta=1+\varepsilon$ with $\varepsilon\downarrow0$, multiply the total displacement by $\varepsilon$, and keep geometric time $t>0$ fixed. At any fixed frequency $\xi$,

$$
\left(\frac{|\zeta(1+\varepsilon+i\varepsilon\xi)|}{\zeta(1+\varepsilon)}\right)^t
\longrightarrow (1+\xi^2)^{-t/2}.
$$

`ARGUED` The pole expansion $\zeta(1+z)=1/z+O(1)$ gives uniform convergence on each bounded frequency band. The limit is a characteristic function. Draw a gamma variable $G$ of shape $t/2$ and rate $1$, then draw a centered Gaussian displacement of conditional variance $2G$. Its characteristic function is $\mathbb E e^{-G\xi^2}=(1+\xi^2)^{-t/2}$. The continuity theorem for characteristic functions gives convergence in law. Direct and orthogonally broken routes still obey the same composition law because geometric time adds.

On $|\xi|\le B$ the limiting observation has inverse norm exactly $(1+B^2)^{t/2}$, which is unbounded across the entire frequency axis. At every fixed $\varepsilon>0$ the displacement rescaling preserves the range of the full-frequency multiplier. Its full-frequency inverse norm from the preceding calculation is asymptotic to $\zeta(2)^{-t}\varepsilon^{-2t}$ as $\varepsilon\downarrow0$. Thus the same prime-power observation passes from a bounded inverse at fixed weight to polynomial error amplification in the limit. This step uses the Euler product and the pole residue.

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

[Ray catalogues and mirror contrast](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md).

- <a id="ou-native-ternary-projective-reading"></a>[Signed and projective comparisons of order](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-ou-native-ternary-projective-reading)
- <a id="ou-ray-gram-cycle-signs"></a>[Which signs are missing from a catalogue of rays?](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-ou-ray-gram-cycle-signs)
- <a id="ou-ray-three-step-optimum"></a>[How much separation can one extra ternary operation give?](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-ou-ray-three-step-optimum)
- <a id="ou-mirror-joint-reachability"></a>[Joint closure of the two mirror outputs](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-ou-mirror-joint-reachability)
- <a id="ou-ray-congruence-obstruction"></a>[A rational ray with unattained unit contrast](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-ou-ray-congruence-obstruction)
- <a id="ou-norm30-mod-four"></a>[Can a hub of squared norm thirty attain unit contrast?](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-ou-norm30-mod-four)
- <a id="which-integer-hubs-can-only-approach-unit-contrast"></a>[Which integer hubs can only approach unit contrast?](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-integer-hub-height)
- <a id="what-does-it-cost-to-distinguish-mirrors-on-a-shrinking-arc"></a>[What does it cost to distinguish mirrors on a shrinking arc?](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-shrinking-arc-cost)
- <a id="can-a-hub-attaining-unit-contrast-in-finitely-many-operations-lie-arbitrarily-near-the-identity"></a>[Can a hub attaining unit contrast in finitely many operations lie arbitrarily near the identity?](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-finite-unit-contrast)
- <a id="ou-ray-rh-binary-transport"></a>[How much contrast survives a paired-zero readout of a perfect geometric test?](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-ou-ray-rh-binary-transport)
- <a id="ou-ray-native-joint-subgroup"></a>[Exact unit contrast at the native tetrahedral hub](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-ou-ray-native-joint-subgroup)
- <a id="ou-ray-ternary-depth-classification"></a>[Which four-dimensional ray catalogues require the second operation?](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-ou-ray-ternary-depth-classification)
- <a id="ou-ray-rh-biased-comparison"></a>[Can a paired-zero projection read a mirror sign?](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-ou-ray-rh-biased-comparison)
- <a id="ou-native-signed-spinor-reference"></a>[Native references for signed spinor comparisons](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-ou-native-signed-spinor-reference)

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
