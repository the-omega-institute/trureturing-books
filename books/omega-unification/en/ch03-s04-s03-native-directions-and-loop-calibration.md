# G.3 Native Directions and Loop Calibration

Which rotations can a finite gate family probe, and what can a closed path measure? The sections below connect the accessible directions and elapsed time to geometric phase, curvature and signed spectral readings.

## G.3.1 Which directions can the native gates test? {#calibration-ou-four-leg-native-axes}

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

`MODEL` Two transverse axes can test for memory in the gate sequence. Measure first along $i$ to obtain the sign $\sigma$. Conjugation by the right-trigram spinor $R$ then transports the polarization to $\sigma RiR^{-1}$. The left trigram contributes only to the gate address. Among the 64 addresses, each direction of $RiR^{-1}$ in $+j,-j,+k,-k$ occurs 16 times. Secretly remove one gate on the $j$ axis and one on the $k$ axis. In preparation A the two removed directions have equal signs, and in preparation B they have opposite signs. Each marginal sign is fair. Shuffle the remaining gates uniformly, prepare a fresh unbiased spin for each gate and use each gate once. If every second measurement uses $j$, the complete sign records of every length have identical laws in A and B. The same holds if every second measurement uses $k$. Now run just two trials, using $j$ for the second measurement in the first trial and $k$ in the next. Let $U$ be the product of the two measured signs within a trial. The two values of $\mathbb E[U_1U_2]$ are $\pm1/(62\cdot61)$. The sum over ordered pairs of distinct gates is the product of the signed inventories on the two axes, since a single gate has a nonzero component on only one axis. For legs of length $h$ and second sign $\tau$, each trial records the signed clock increment $Y=h(\sigma+\tau)$. The transforms of the two-trial total clock at an actual zeta ordinate $\gamma$ differ by $\sin^4(\gamma h)/1891$.

`ARGUED` If the second measurement can use any transverse axis, when will all future readings agree? Let $N_1,\dots,N_4$ be the remaining counts in the order $+j,-j,+k,-k$. Average over their hidden preparation to form $H(x,y,z)=\mathbb E[(x+y)^{N_1}(x-y)^{N_2}(x+z)^{N_3}(x-z)^{N_4}]$. Uniform shuffling gives a symmetric multilinear form with diagonal $H$. Polarization recovers its values for successive measurements along different axes. Conversely, the sign tests on $j$ and $k$ already span the three coordinate directions. With the remaining gate count known, two preparations therefore agree on every transverse-axis sequence exactly when their polynomials $H$ agree. The two preparations above agree at $y=0$ and at $z=0$. Switching axes reveals the mixed term that vanishes in either fixed-axis experiment. [Gate transport, transverse-axis equivalence and zeta-zero readings](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7282456722)

Suppose the number of secretly removed gates is known, with $1\le m\le16$, and each calibration run fixes one transverse axis. On each axis, use $3m$ distinct nonzero interpolation nodes $-\tan^2(\gamma h)$ at which the known common factor $(x^2-y^2)^{16-m}(x^2-z^2)^{16-m}$ can be divided out. Include the known normalization at the zero node. At $h=1/1024$, the first 48 positive zeta ordinates satisfy these conditions. The minimum number of axes needed to recover all experiments that switch axes is $m$ for odd $m$ and $m+1$ for even $m$. For example, after two gates have been removed, any two axes leave some preparations indistinguishable even across the entire frequency range. Three suitably chosen axes suffice. [Minimum number of axes and an indistinguishable pair on two oblique axes](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7282604604)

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

What do the two returns see when the equal-time semicircular route is refined? `MODEL / ARGUED` On the critical line the Cayley radius is $R=|(\rho-1)/\rho|=1$. Divide the diameter $[-1,1]$ into $n$ equal cells. Traverse a semicircle of radius $1/n$ in each cell and compare the resulting route with the upper outer semicircle. Both have length $\pi$. Write $c_j=-1+(2j+1)/n$ for the cell centers and $w_j$ for the positive connection flux through each half disk. The connection integral vanishes along the real axis, so the outer phase relative to the inner route is $\Phi_n=\pi/2-D_n$, where $D_n=\sum_j S_jw_j$ and $S_j=1,-1$ selects the upper or lower semicircle, respectively. [Critical-line input](lean:D5/S3/Zeros/GRH.riemannHypothesis)

First alternate the orientations, starting above. For even $n$ the partner half disk centered at $-c_j$ has equal flux and opposite sign, giving $\Phi_n=\pi/2$ exactly. For odd $n$ the curvature integral yields $w_j=\pi n^{-2}(1+c_j^2)^{-2}+O(n^{-4})$ uniformly in the cell. Leave the first sample unpaired and take successive differences of the others. Their sum tends to half the difference between the endpoint values of the sampled function, hence to zero. The first sample contributes the endpoint value $1/4$, giving $n^2D_n\to\pi/4$ along odd $n$. The normalized return at $6006$ multiplied by $n^2$ tends to $\pi/2$. Adding $1$ to the normalized return at $30030$ and multiplying by $n^4$ gives $\pi^2/8$ in the limit. The cosine is at an extremum at the limiting phase, while the sine retains first-order sensitivity. [Alternating refinements and the two returns](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7303322824)

The prime gates can also select each orientation. Sample a positive zero ordinate $\gamma$ uniformly with multiplicity in $[T,2T)$. At each cell draw six fresh signs independently conditional on the height, with respective means $\cos(\gamma\log p)$ at $p=2,3,5,7,11,13$. Use their product as $S_j$, and write $\mu(\gamma)=\prod_p\cos(\gamma\log p)$, $A_n=\sum_jw_j$ and $B_n=\sum_jw_j^2$. With one height shared across cells, the law of total variance gives $B_n(1-\mathbb E\mu^2)+A_n^2\operatorname{Var}(\mu)$. Drawing an independent height per cell gives variance $B_n[1-(\mathbb E\mu)^2]$. The half-disk flux Riemann sums give $nA_n\to K=\frac{\pi}{2}(\frac{\pi}{4}+\frac12)$ and $n^3B_n\to V=\frac{\pi^2}{2}\int_{-1}^1(1+t^2)^{-4}\,dt$. At fixed prime frequencies the height averages satisfy $\mathbb E\mu\to0$ and $\mathbb E\mu^2\to1/64$. Thus as $n,T$ tend jointly to infinity, a shared height gives $n^2\operatorname{Var}(D_n)\to K^2/64$, whereas independent heights give $n^3\operatorname{Var}(D_n)\to V$. [Conditional addresses and flux variance](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7303368955)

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

`ARGUED` Complementary S-arcs can separately probe spatial variation of transport curvature and clock rate. Center the disk at the origin, with $e$ along the ordered diameter and $n$ pointing toward the upper half within the plane. Set $r=pR,s=(1-p)R$. Draw an upper semicircle of radius $r$ on the left and a lower one of radius $s$ on the right. Suppose the signed unwrapped loop phase $P_p$ integrates a curvature density $k$ over the upper half-disk minus the upper left half-disk plus the lower right one. Let $C$ be the full disk flux. For a positive scalar clock density $w$, let $D_p$ be the outer semicircle's $\int w\,ds$ minus the two inner arc integrals. Write $D_p^\pi$ for the same measurement after a half turn about the center. Local phase transport and the scalar timing law are independently calibrated physical assumptions.

Put $m=1-p$ and form $Q=P_p+P_m-C$ and $W=(D_p+D_m-D_p^\pi-D_m^\pi)/2$. Suppose $k,w$ are three times continuously differentiable, with third derivative operator norms bounded over the disk by $M_k,M_w$. Then

$$
|Q-rsR(\pi\partial_e k+4\partial_n k)|\le\pi M_k R^5/15,\qquad
|W-4R^2\partial_n w|\le2\pi M_w R^4/3 .
$$

The derivatives are evaluated at the center. Central inversion takes one split's phase region to the disk complement of the other, so the integration weight for $Q$ is odd and bounded by one in magnitude. Either split has area first moment $rsR(\pi e/2+2n)$. For the clock, the signed arclength first moment of $D_p$ is $4sR\,n$. The half turn removes all even terms. Integrating the cubic Taylor remainder over the disk or the arcs gives the error bounds. If each phase and timing measurement has absolute error at most $\epsilon,\eta$ respectively, add $3\epsilon,2\eta$ to the respective bounds. A further quarter turn supplies the orthogonal directional measurements.

Take an equal split in the arc apparatus above, set $R=1/32$ in fixed length and time units, and average the forward and reverse traversal times for each route. Use two constructed timing densities per unit arclength, $F(y,\beta)=1+y(\cos 2\beta-1/2)$ and $w(y)=1-y/6$, where $y$ is the vertical coordinate measured from the disk center and $\beta$ is the angle of the tangent to the horizontal axis. At apparatus heading $\alpha$, let $D_\alpha$ be the mean time along the outer upper semicircle minus the mean time along the inner S-shaped route, and set $Y_\alpha=(D_\alpha-D_{\alpha+\pi})/(2R^2)$. Both densities give $Y_0=-1/3$ and $Y_{\pi/2}=0$. At headings $\alpha_j=j\pi/4$ for $j=0,1,2,3$, the third-harmonic reading $Z_3=\tfrac12\sum_{j=0}^3Y_{\alpha_j}(\cos3\alpha_j,\sin3\alpha_j)$ is $(-1/3,0)$ for $F$ and $(0,0)$ for $w$. If each $D_\alpha$ has absolute measurement error at most $R^2/100$, the measured $\widehat Z_3$ lies within Euclidean distance $1/75$ of its corresponding prediction, so a threshold of $1/6$ on $\|\widehat Z_3\|_2$ distinguishes the two settings.

`ARGUED` Can a positive clock density $w$ and a measured phase curvature density $k$ describe length and parallel transport for the same local metric? Requiring the clock to measure $w\,ds$ gives $g=w^2(dx^2+dy^2)$. Assume additionally that the phase measures Levi-Civita rotation of an oriented tangent frame, with calibrated sign and gain. Take the positive-loop rotation flux to equal Gaussian curvature times metric area. On a simply connected disk the loop readings are compatible exactly when

$$
k=-\Delta\log w .
$$

Indeed the Gaussian curvature is $-w^{-2}\Delta\log w$ and the area form is $w^2dx\,dy$. If the equality holds, the two connection forms differ by a closed form on the disk, hence by an exact differential, giving equal phase around every loop. Conversely, if fluxes agree on all sufficiently small disks, division by disk area and passage to the limit give pointwise equality. Open-path phases also require endpoint frames. [Conformal curvature equation](https://arxiv.org/pdf/0801.2866)

In the Hopf chart of §38.18, $k(z)=2/(1+|z|^2)^2$. A compatible clock is $w_*(z)=(1+|z|^2)^{-1/2}$. All compatible positive clock densities are $w_*e^h$ with $\Delta h=0$, since the logarithms of any two solutions differ by a harmonic function. If radial symmetry on a disk centered at the origin and smoothness at the center are also required, a radial harmonic function must be constant. Then $w(0)=1$ uniquely selects $w_*$. A constant planar clock density gives zero metric curvature, while the chart's Hopf flux is everywhere positive. Independently calibrated timing and phase transport can realize these two observations together.

For the radial solution $w_*$, compare an outer semicircle of radius $R$ centered at the origin with the inner pair. Fix $0<p<1$ and set $r=pR,s=(1-p)R$. The arclength integral of $|z|^2$ is $\pi R^3$ on the outer arc and $\pi R(r^2+s^2)$ on the inner pair. Integrating $w_*=1-|z|^2/2+O(|z|^4)$ gives outer time minus inner time equal to $-\pi p(1-p)R^3+O(R^5)$. This timing reading distinguishes the radial common metric from constant planar speed.

`ARGUED` Multiplying the local clock density by the exponential of a harmonic function preserves the curvature flux density $-\Delta\log w$. Can timing determine the phase gain without knowing this factor? Suppose $w>0$ is $C^3$ on a neighborhood of the closed disk $|z|\le\rho$ and satisfies $-\Delta\log w=2g/(1+|z|^2)^2$. At each boundary center $x$ take the outward unit normal $n$. Time the outward and inward semicircles of radius $r$ with the same scalar clock $w\,ds$, obtaining $T^+,T^-$. Both diameters run parallel to the boundary tangent there. Set

$$
G_r(x)=\frac{\pi(T^--T^+)}{2r(T^-+T^+)},\qquad
\lim_{r\downarrow0}\frac{1}{2\pi\rho}\int_{|x|=\rho}G_r(x)\,ds
=\frac{g\rho}{1+\rho^2}.
$$

Expand the density at paired points. Even powers cancel in the numerator, giving $(T^--T^+)/(4r^2)=-\partial_n w+O(r^2)$. The sum satisfies $(T^-+T^+)/(2\pi r)=w+O(r^2)$. Compactness and a positive lower bound make $G_r=-\partial_n\log w+O(r^2)$ uniform on the boundary. By the divergence theorem the integral of this limiting outward-normal reading is the phase curvature flux through the disk. Integrating the specified radial curvature density gives the displayed identity. A harmonic factor leaves this mean unchanged. For $g>0$ at least one boundary point $x$ therefore satisfies $\lim_{r\downarrow0}G_r(x)>0$. The unnormalized time difference itself tends to zero as $O(r^2)$. Whether a single physical clock obeys both the curvature equation and this arc-length timing rule requires experimental calibration.

`ARGUED` The complete circle of mirrored readings also determines the harmonic part of the clock in the disk. Put $G(\theta)=\lim_{r\downarrow0}G_r(\rho e^{i\theta})$ and write $\langle f\rangle$ for uniform angular average in $\theta$. Measure the absolute clock density $w(0)$ at the center. The boundary mean gives $g=(1+\rho^2)\langle G\rangle/\rho$. At radius $0<s<\rho$ and azimuth $\phi$,

$$
\log\frac{w(se^{i\phi})}{w(0)}
=-\frac g2\log(1+s^2)-2\rho\sum_{m\ge1}
\frac{(s/\rho)^m}{m}\,\langle G(\theta)\cos m(\theta-\phi)\rangle .
$$

The function $\log w+(g/2)\log(1+|z|^2)$ is harmonic. Its outward normal derivative on the boundary is $\langle G\rangle-G$. In the angular Fourier expansion, multiplying each nonconstant mode $m$ of this derivative by $(\rho/m)(s/\rho)^m$ gives the corresponding mode of the interior harmonic function. The center reading supplies the constant term.

Suppose the normalized root mean square error in $G$ is at most $\epsilon$ and the center calibration is exact. The largest pointwise error in the displayed log ratio is then $\epsilon$ times

$$
\sqrt{\left[\frac{1+\rho^2}{2\rho}\log(1+s^2)\right]^2+
2\rho^2\sum_{m\ge1}\frac{(s/\rho)^{2m}}{m^2}}.
$$

This is the norm of the linear functional taking boundary data to that point, by orthogonality of the constant and cosine modes. An error proportional to its integral kernel attains the bound. When only boundary differences are measured, an independent absolute reading supplies the overall timing scale.

What can one boundary circle determine when the curvature profile is unknown? Choose a smooth $\psi$ supported in a small patch in the interior, away from the center. Changing the density from $w$ to $we^\psi$ preserves the center calibration, an entire boundary collar and all sufficiently small mirrored semicircle readings there. The curvature flux density of the common metric changes from $k$ to $k-\Delta\psi$. If the original $k$ has a strictly positive lower bound on the patch, a small perturbation also preserves positivity.

`ARGUED` The same instrument can scan a family of concentric circles. Let $G(s,\theta)$ be the limiting normalized reading of a radially outward and inward pair of semicircles centered at $se^{i\theta}$ as their radius tends to zero. For every smooth positive scalar clock density, integrating $G=-\partial_s\log w$ along one ray gives

$$
\log\frac{w(re^{i\theta})}{w(0)}=-\int_0^rG(s,\theta)\,ds .
$$

If every reading has error at most $\epsilon$, the error in the log ratio at this point is at most $r\epsilon$. This bound is attained along the positive real axis by adding $\epsilon x$ to $\log w$. If transport additionally obeys the common metric law $k=-\Delta\log w$, the angular average of its curvature flux density at radius $r>0$ is

$$
\langle k(r,\cdot)\rangle=\frac1r\frac{d}{dr}\bigl(r\langle G(r,\cdot)\rangle\bigr).
$$

This follows by applying the divergence theorem and differentiating the disk flux with respect to its radius. Recovery of curvature is more sensitive to measurement error. Add the smooth radial perturbation $u_N(r)=\epsilon(1-\cos(Nr))/N$ to the log density, with $N$ a positive integer. Every limiting mirror reading changes by at most $\epsilon$, while the curvature flux density at the center changes by $-2\epsilon N$. Inferring precise local phase curvature from clock measurements therefore requires additional spatial resolution or regularity information.

`ARGUED` Can a semicircular probe of a single fixed radius recover a spatially varying clock rate? Assume the scalar timing law $w\,ds$, a known radius $r>0$, and scanning over the entire plane by changing the center $x$ and the outward direction $n$. Let $A(x,n)$ be the duration of the semicircle facing $n$, divided by $\pi r$. Average over uniformly distributed directions, retaining a scalar $C=\langle A\rangle_n$ and a vector $V=(\pi/2)\langle n A\rangle_n$. If $e$ denotes a unit radial direction on the circle, then $C=\langle w(x+re)\rangle_e$ and $V=\langle e\,w(x+re)\rangle_e$. Each point lies in half the orientations, and the integral of the orientation vector $n$ over those directions points along $e$.

Subtract a known constant background and suppose the density perturbation is square integrable. A plane wave at spatial frequency $\xi\ne0$ has multipliers $J_0(s)$ and $iJ_1(s)\xi/|\xi|$ in the two channels, where $s=r|\xi|$. The first is the circular mean of the complex exponential. Differentiating this mean along the wave direction yields the vector channel. With the sum of squared channel errors, the gain is $D(s)=\sqrt{J_0(s)^2+J_1(s)^2}$. At a frequency where the full-circle mean vanishes, the directional reading still responds. Indeed $J_0'=-J_1$, and uniqueness for the Bessel equation excludes a common positive zero. Thus the complete scan determines the density in this model. [Circular integral](https://dlmf.nist.gov/10.9.E1) · [Recurrence](https://dlmf.nist.gov/10.6.E2)

For a perturbation supported in $|\xi|\le B$ in frequency space, the optimal $L^2$ error amplification in inversion is exactly $1/D(rB)$. The identity $J_1'=J_0-J_1/s$ gives $(D^2)'=-2J_1^2/s$, so the weakest response occurs at the band edge. Concentrating a perturbation's spectrum near the edge approaches this constant. At large $rB$ the amplification is asymptotic to $\sqrt{\pi rB/2}$. This calculation uses absolute semicircle durations with their centers and orientations retained. The ratio of mirrored durations alone loses the overall scale. [Large-argument expansion](https://dlmf.nist.gov/10.17.E3)

`ARGUED` Can timings at finitely many chosen positions determine the center curvature? Take a radial timing density $w=w(x)$ on the unit disk, with $x=r^2$. At the symmetric split of §38.18 the outer semicircle time divided by its Euclidean length gives $w(R^2)$. The corresponding average on either inner semicircle is $\frac{2}{\pi}\int_0^{\pi/2}w(R^2\sin^2 t)\,dt$. Consider

$$
w(x)=1+\epsilon x(1-4x)(1-x)(1-1300x/129+1504x^2/129).
$$

At $R=1/2,1$ the absolute time on each inner and outer arc agrees exactly with that of the constant density $1$. The perturbation vanishes on the outer arcs. The inner average of the $k$th power is $R^{2k}\binom{2k}{k}/4^k$, and substitution gives zero average perturbation at both radii. The density takes the value $1$ at the center and is positive throughout the disk for sufficiently small $|\epsilon|$. Its conformal metric $w^2|dz|^2$ has center Gaussian curvature $-4\epsilon$.

For any finite list of prescribed rectifiable paths in the disk, even the absolute time of each path together with the center density leaves center curvature unbounded in both directions. For a radial polynomial $p(x)$ collect the path integrals $\int p(r^2)\,ds$ and the center value $p(0)$ into a vector $L(p)$. Choose fixed polynomials whose measurement vectors form a basis of the image of $L$. Use the coordinates of $L(p)$ in this basis as coefficients of a polynomial $Pp$ in the chosen polynomials. Then $L(Pp)=L(p)$. Take $b_n(x)=(1-x)^n$, so $0\le b_n\le1$. Each measurement is bounded by its path length or the bound on the center value. Consequently the coefficients of $Pb_n$ stay uniformly bounded.

The real analytic densities $w_n=1\pm(b_n-Pb_n)/\sqrt n$ converge uniformly to $1$, are eventually positive everywhere, and give identical absolute readings on every chosen path. Since $b_n'(0)=-n$ and $(Pb_n)'(0)$ stays bounded, the center curvature $-4w_n'(0)$ tends to positive and negative infinity in the respective families. Primes here denote derivatives in $x$. This includes finite arc experiments using the Riemann-zero Cayley calibration $R=1$. The fixed-radius reconstruction above uses a continuous scan of centers with oriented readings.

`ARGUED` An independent bound on how curvature varies across the disk makes a single radius informative about its center. Write $u(r)=\log(w(r)/w(0))$, now using radial distance $r$ as the argument. Assume a positive radial $C^2$ density and let $k=-\Delta u$ be the curvature flux density, with $|k(r)-k(0)|\le Lr$ for $0\le r\le R$. The center Gaussian curvature is $k(0)/w(0)^2$. Suppose $\widehat H$ reports the ratio of the combined inner times to the outer time at the symmetric split, with $|\log\widehat H-\log H|\le\delta$. Define

$$
F_\pm(z)=\frac{2}{\pi}\int_0^{\pi/2}
\exp\!\left[\frac{zR^2}{4}\cos^2t\ \pm\frac{LR^3}{9}(1-\sin^3t)\right]dt.
$$

The center flux densities compatible with this reading form exactly the interval

$$
F_+^{-1}(\widehat H e^{-\delta})\le k(0)\le F_-^{-1}(\widehat H e^\delta).
$$

Twice integrating $(ru')'=-rk$ with regularity at the center gives $|u(r)-u(R)-k(0)(R^2-r^2)/4|\le L(R^3-r^3)/9$. Put $r=R\sin t$ on the inner arc and take its length average to obtain $F_-(k(0))\le H\le F_+(k(0))$. Both functions increase strictly onto $(0,\infty)$. The profiles $w(r)=w(0)\exp[-zr^2/4-sLr^3/9]$ have $k(r)=z+sLr$. Varying $s$ over $[-1,1]$ and allowing the stated reporting error attains every value in the interval.

For the sphere clock $w(r)=1/(1+r^2)$, at the Cayley radius $R=1$ of the critical-line zeros the symmetric split gives $H=\sqrt2$, and the true center flux density is $4$. Imposing constant flux density in a fit, by putting $L=0$ in $F_\pm$, instead returns a value in $(2.56784,2.56785)$ from the very same exact reading. Expanding the exponential under the integral and using the even-power averages above brackets this value term by term. A timing ratio at a finite radius samples the whole radial profile. The precision at the center depends on the supplied bound on spatial variation.

`ARGUED` What happens if the probe center moves along the entire boundary and every individual semicircle is timed absolutely? Let the center run over $|z|=\rho$, set the probe radius to $\rho>0$, and rotate its diameter freely. On a plane region containing all probe arcs compare

$$
 w_1(z)=w_0,\qquad w_2(z)=w_0\left[1+\frac{8y^4-10y^2+2}{16}\right],
 \qquad y=\frac{|z|^2}{2\rho^2}-1,\qquad w_0>0 .
$$

Both densities read $w_0$ at the center, and $w_2\ge119w_0/128$. Measure the local angle $\theta$ on a probe circle from the outward radial direction at its center. On that circle $y=\cos\theta$. The perturbation is therefore proportional to $\cos(4\theta)-\cos(2\theta)$, whose integral vanishes on every angular interval of length $\pi$. Every center and every orientation gives exactly the same absolute time $\pi\rho w_0$ for both densities.

For $w_2$, however, the center flux density $-\Delta\log w_2(0)$ is $3/(2\rho^2)$ and its outward logarithmic derivative on the boundary is $3/(8\rho)$. By the divergence theorem the total curvature flux through the disk is $-3\pi/4$. The constant density gives zero for all three quantities. The two models agree on all these absolute timing records and differ on an independently calibrated signed flux measurement.

For any fixed probe radius $h\rho$, with $h>0$, use $y=(|z|^2/\rho^2-1-h^2)/(2h)$ and $y_0=-(1+h^2)/(2h)$. Write $T_j(\cos\theta)=\cos(j\theta)$. The perturbation $P(y)=T_4(y)-T_4(y_0)T_2(y)/T_2(y_0)$ vanishes at the disk center and averages to zero along each probe semicircle. Since $T_2(y_0)\ge1$ and $P'(y_0)=4y_0[2T_2(y_0)+1/T_2(y_0)]\ne0$, its amplitude changes the center curvature. A sufficiently small amplitude preserves positivity across the compact scanned region.

`ARGUED` Adding a second probe radius at the same boundary center removes the preceding ambiguity within radial polynomial clocks. Fix the center $z=\rho>0$, assume the density is $w(z)=p(|z|^2)$, and take known positive probe radii $a_1\ne a_2$. Measure the absolute semicircle time at every orientation. If $P$ is the difference polynomial of two candidate densities, put $A=\rho^2+a^2,\ B=2\rho a$ on the circle of probe radius $a$. After dividing out the known length factor $a$, the timing difference is

$$
S_a(\phi)=\int_\phi^{\phi+\pi}P(A+B\cos\theta)\,d\theta.
$$

If all times agree, differentiation in the starting angle gives $P(A-B\cos\phi)=P(A+B\cos\phi)$. Equality on an interval extends as a polynomial identity, so $P$ is invariant under reflection about $A$. The two radii give different reflection centers. Composing these reflections gives a nonzero period $2(a_2^2-a_1^2)\ne0$. A polynomial with a nonzero real period is constant, and agreement of any absolute timing forces that constant to vanish. This uses radial polynomial densities of arbitrary finite degree.

If the degree of $p$ is independently bounded by $m$, then $2m+1$ equally spaced starting angles at each probe radius suffice for exact identification. Indeed $P(A+B\cos\theta)$ is a trigonometric polynomial of degree at most $m$, and its moving semicircle integral obeys the same degree bound. The samples thus determine $S_a$. The precision with noisy data still depends on the probe radii. When the radii coincide, the preceding single-radius example again gives identical readings.

`ARGUED` Which probe radii identify an analytic radial clock with no degree bound? Fix the same boundary center and suppose the density has the form $w(z)=p(|z|^2)$, with $p$ real analytic on the entire positive half-line and continuous at zero. Put $A_j=\rho^2+a_j^2$. Three probe radii $a_1<a_2<a_3$ determine $p$ uniquely from exact absolute times at all orientations if

$$
\frac{a_3^2-a_1^2}{a_2^2-a_1^2}\notin\mathbb Q .
$$

In fixed length units one choice is $a_1^2=1,\ a_2^2=2,\ a_3^2=1+\sqrt2$.

Let $P$ be the difference of two densities. Agreement of times at each radius makes it symmetric about $A_j$ on an open interval. Real analyticity extends this identity to $0<x<2A_j$. For $j>1$, reflecting first about $A_1$ and then about $A_j$ gives $P(x)=P(x+2(A_j-A_1))$, first for $0<x<2A_1$ and then by continuation for $x>0$. Use the first positive period to extend the function to the real line. The integer combinations of the two periods are dense, so continuity forces $P$ to be constant. Any one absolute time fixes that constant.

Conversely, suppose the differences $A_j-A_1$ for a finite set of radii are all integer multiples of some $d>0$. Distinct positive analytic densities then give identical records even if the density at the disk center is also measured. For $k$ radii take the $k+2$ functions $\cos(n\pi(x-A_1)/d)$, $1\le n\le k+2$. They are linearly independent and symmetric about every $A_j$. Every linear combination has a moving semicircle integral independent of the starting angle at each radius. Setting each integral to zero and imposing $P(0)=0$ gives only $k+1$ homogeneous linear conditions, leaving a nonzero solution. The functions are bounded, so $1+\epsilon P(|z|^2)$ is everywhere positive for sufficiently small $|\epsilon|$. Every pair of distinct probe radii falls into this case. Uniqueness here uses exact readings and analyticity on the full half-line. Finite precision requires a separate stability estimate.

`ARGUED` Even with radii that satisfy the uniqueness criterion, can finite-precision timing stably recover the clock rate? In the same length units compare $w_*(z)=1$ with $w_n(z)=1+\tfrac12\sin(n|z|^2)$ for positive integers $n$. The center density is $1$ in both cases and both densities stay in $[1/2,3/2]$. Keep the boundary center at fixed distance $\rho>0$ from the origin. Allow every orientation and even a continuous choice of probe radius in any closed interval $0<a_-\le a\le a_+$. Write $T_n(a,\phi)$ for the absolute semicircle time with starting angle $\phi$. Whenever $2n\rho a_-\ge4$,

$$
\sup_{a,\phi}|T_n(a,\phi)-T_*(a,\phi)|
\le\frac{8a_+}{\sqrt{2n\rho a_-}} .
$$

Indeed, put $A=\rho^2+a^2,\ B=2\rho a,\ \lambda=nB$. The time difference is the imaginary part of $\frac a2 e^{inA}\int_\phi^{\phi+\pi} e^{i\lambda\cos\theta}\,d\theta$. Take $\eta=\lambda^{-1/2}\le1/2$. In any interval of length $\pi$, the part where $|\sin\theta|\le\eta$ has total length $2\arcsin\eta\le4\eta$. The remainder splits into at most three intervals on which $\sin\theta$ is monotone, of constant sign, and of magnitude at least $\eta$. On each write the oscillatory factor as its derivative divided by $-i\lambda\sin\theta$ and integrate by parts. The endpoint terms and the total variation of the reciprocal sine give a bound of $4/(\lambda\eta)$ per interval. Summation gives the claimed estimate.

As $n$ increases the times converge uniformly to the flat-clock times. Yet on any fixed disk of positive radius the supremum of the clock-rate difference eventually equals $1/2$, and the center curvature flux density is $-\Delta\log w_n(0)=-2n$. Thus small timing errors across even a continuous range of probe radii require control of the spatial oscillation scale before they can imply small clock-rate or curvature errors.

`ARGUED` If both spatial variation and instrument error have been calibrated, which outer semicircle radius gives the best estimate of center curvature? Let $w(r)$ be a positive radial $C^2$ density with $k=-\Delta\log w$ and $|k(r)-k(0)|\le Lr$ across the disk in use, with $L>0$. One outer semicircle has absolute time $T_R=\pi Rw(R)$. Calibrate against the center density of the same clock and put $\ell=\log[T_R/(\pi Rw(0))]$. Suppose the entire reported log ratio has known absolute error at most $\delta>0$, with the same bound over the candidate radii. For estimating $k(0)$ from one reported value $\widehat\ell$, the smallest possible worst-case absolute error is

$$
B(R)=\frac{4LR}{9}+\frac{4\delta}{R^2}.
$$

The estimator attaining it is $\widehat k=-4\widehat\ell/R^2$. The radial curvature equation gives $\ell=-\int_0^R t\log(R/t)k(t)\,dt$. The integral weight for constant flux is $R^2/4$, and integrating the linear envelope gives $LR^3/9$. Hence the true value is within $\widehat k\pm B(R)$. Both endpoints can produce the same report. Take $k_\pm(r)=\widehat k\pm B(R)\mp Lr$. Their positive densities are $w(0)\exp[-k_\pm(0)r^2/4\pm Lr^3/9]$. Opposite allowed reporting errors bring both readings to $\widehat\ell$. No estimator of this single observation can separate the two endpoints, giving the matching worst-case error $B(R)$.

If all required radii are available, the unique best radius and its error are

$$
R_*=(18\delta/L)^{1/3},\qquad B(R_*)=2LR_*/3 .
$$

This follows by differentiation. For a restricted closed interval with positive lower endpoint choose the admissible radius closest to $R_*$. If the center density is known exactly, dividing the flux error by $w(0)^2$ gives the center Gaussian curvature error.

`ARGUED` Four orientations can test the common metric even when the clock's harmonic factor is unknown. Fix $0<p<1$ and replay the experiment in four successive quarter-turn orientations about one center. Let $\overline D_R$ be the mean of the four outer-minus-inner durations. For a four-times continuously differentiable clock density $w$,

$$
B:=\lim_{R\downarrow0}\frac{2\overline D_R}{\pi p(1-p)R^3}=\Delta w .
$$

At each displacement $z$ the four Taylor expansions cancel their odd powers. Their average quadratic term is $|z|^2\Delta w/4$, independent of orientation. The preceding difference of arclength second moments is $2\pi p(1-p)R^3$, giving the formula. Integrating the fourth-order remainder along the arcs gives $O(R^5)$, leaving $O(R^2)$ bias in the scaled reading.

At the same center absolute timing gives $w_0=\lim_{R\downarrow0}T_{\rm outer}/(\pi R)>0$, and the preceding $W$ in two orthogonal orientations gives $g=\nabla w$. The timing prediction for the local curvature flux density is consequently

$$
k_{\rm clock}=\frac{|g|^2}{w_0^2}-\frac{B}{w_0}.
$$

It can be compared at the same point with the loop phase reading $k_{\rm phase}=\lim_{R\downarrow0}C/(\pi R^2)$. The squared gradient matters here. Even with $k_{\rm phase}>0$, a harmonic factor making $|g|^2>w_0^2k_{\rm phase}$ permits a positive mean timing difference. At the chart origin take $w=w_*e^{cx}$. Then $w_0=1$, $|g|^2=c^2$ and $B=c^2-2$, while phase curvature stays at $2$. The sign of the timing difference alone cannot decide common-metric compatibility. The combined timing readings give a pointwise test.

`ARGUED` On the entire Hopf base sphere, can unit fiber phase still be identified with unit tangent rotation? Add the point at infinity to the plane chart and require a smooth positive timing metric in the same conformal structure. Fix the orientation and suppose the tangent rotation on each small loop is a constant $g$ times its Hopf flux. With the chapter's calibration the Hopf flux on the disk of radius $R$ is $2\pi R^2/(1+R^2)$ and its total on the sphere is $2\pi$. Gauss–Bonnet gives total curvature $4\pi$ for a smooth metric on the sphere, forcing $g=2$. The signed fluxes can be unwrapped on small patches and summed so the winding is retained. [Gauss–Bonnet on the sphere](https://u.math.biu.ac.il/~katzmik/egreglong.pdf)

This gain is attainable. With $w(z)=c/(1+|z|^2)$ for $c>0$, one has $-\Delta\log w=4/(1+|z|^2)^2=2k$. In the chart $\zeta=1/z$ the length density is again $c/(1+|\zeta|^2)$, so the metric extends smoothly across the second pole. The ratio of any other compatible positive density to this one is a global smooth positive function whose logarithm is harmonic on the sphere and hence constant. The global assumptions leave only a time scale to calibrate. The earlier local unit-gain radial solution $w_*$ has length density asymptotic to $1/|\zeta|$ at the second pole, precluding a smooth extension there.

In this sphere model the tangent rotation has angle magnitude $2\Phi_R(p)$. Native addresses $30030,6006$ in this section already give the cosine and sine of this doubled angle, so the rotation modulo $2\pi$ can be read from two return probabilities. For the horizontal lift convention $e^{-i\Phi_R(p)}$ the corresponding oriented conjugation rotation is $-2\Phi_R(p)$, with direction fixed by frame convention. Identifying tangent rotation with physical timing or spacetime transport requires an additional physical calibration.

`ARGUED` Which readings agree for direct and orthogonally broken geodesics in the metric selected by global phase compatibility? The density $c/(1+|z|^2)$ gives the round sphere of radius $s=c/2$. Take an isosceles right spherical triangle with physical leg length $\ell$, and write $\alpha=\ell/s<\pi/2$. The direct side has length $d=s\arccos(\cos^2\alpha)$. Measuring time by $T(L)=-K\log\cos(L/s)$ with $K>0$ gives $T(d)=2T(\ell)$. At the same time, the angle magnitude through which the tangent frame rotates around the triangle is its spherical excess

$$
E=2\arctan\!\left(\tan^2(\alpha/2)\right)
=\frac{\ell^2}{2s^2}+O((\ell/s)^4).
$$

The formula follows from the spherical half-area formula or by taking the scalar triple product of the three unit vertex vectors divided by one plus their three pairwise inner products. This gives $\tan(E/2)=\sin^2\alpha/(1+\cos\alpha)^2$. Even when the logarithmic times agree exactly, the relative Hopf phase has magnitude $E/2$. At a common constant speed $v>0$, the sum of the leg times minus the direct time is $\delta=(2\ell-d)/v=(2-\sqrt2)\ell/v+O(\ell^3/(vs^2))$. Both comparisons use shortest geodesic arcs on the same sphere.

Feed this time difference, in fixed common units, to the chapter's full symmetric Poisson zero spectrum, retaining the same zero on both routes. With the short-delay expansion $1-\Re F(t)\sim(A/2)|t|\log(1/|t|)$ and fixed $s,v$, the constant-speed mean cosine loss obeys

$$
\lim_{\ell\downarrow0}
\frac{1-\Re F(\delta)}{\ell\log(s/\ell)}
=\frac{A(2-\sqrt2)}{2v}.
$$

The same instrument gives zero loss with the logarithmic timing above. Thus constant-speed timing and geometric frame phase have different observable scales as these arcs shrink. Identifying the readouts with one physical time requires an additional conversion law.

**Aligning reports from the same clock.** `MODEL / ARGUED` With logarithmic timing, equip the preparation with an oriented reference needle $m$ and record the signed initial rotor $p$. The direct arc and the two orthogonal legs each report $(p,q,m,T)$, where $q$ is the endpoint of the standard horizontal Hopf lift for that route. Allow a common left rotation and a right rephasing about the oriented body axis $i$. Use $p$ as the reference and split $\bar p q$ and $\bar p m p$ into axial coordinates $(a,b,t)$ and two complex coordinates $Z,N$ in the $(j,k)$ plane, with $\bar p q=a+bi+(\Re Z)j+(\Im Z)k$. The remaining frame freedom multiplies $w=(Z,N)^{\mathsf T}$ by a common unit phase. Two reports lie in the same orbit exactly when $T,a,b,t$ and $P=ww^*$ agree. A nonzero outer product fixes a complex line and the vector's norm. The remaining common phase is the allowed transformation. The report retains the signed comparison $(1+a)/2$, the two transverse magnitudes, and the relative product $Z\bar N$. At $w=0$ the entire remaining axial circle fixes the report. For this right triangle the direct report has $b=0$, and the report for the two legs has $b=\cos(d/(2s))\sin(\pm E/2)$. The signed reports therefore distinguish the two nondegenerate routes with the same clock reading.

If either $Z$ or $N$ can vanish as long as the other stays nonzero, two frame charts are needed. Take a sufficiently small fixed $R>0$, set $|Z|^2+|N|^2=R^2$, and take $a=\sqrt{1-|Z|^2}$ and $b=0$ in the direct report and $t=\sqrt{1-|N|^2}$ for the needle. The continuous isosceles family above realizes these reports, with $Z=0$ at the zero-length limit. The angular separation of the endpoints is $2\arcsin|Z|$. If its cosine is $c_0>0$, the unit turning point can have component $\sqrt{2c_0/(1+c_0)}$ along the unit bisector of the endpoints and the remaining component normal to their plane. Both leg overlaps are $\sqrt{c_0}$, making the legs orthogonal. The phase quotient of this family is the complex projective line. Make $Z$ or $N$ positive real in the two charts. On the circle where their moduli agree, the two representatives differ by a phase of absolute winding number one. If a global continuous representative existed, its phase relative to each of these charts would extend over a hemisphere, so both relative boundary windings would be zero. This contradicts the transition winding. At fixed positive arc length, the $Z$ chart suffices.

The matrix readings still give stable orbit distances. Measure matrix discrepancy in Frobenius norm. At radius $R$ put $d_\perp=\min_{|\lambda|=1}\|w-\lambda w'\|_2$. Expanding the two squares gives

$$
\|ww^*-w'w'^*\|_F^2=(R^2+|w^*w'|)\,d_\perp^2.
$$

The gain from matrix discrepancy to transverse orbit distance is at most $1/R$, attained by two orthogonal complex vectors. When the scales can tend to zero together, the matrix discrepancy for equal-length orthogonal vectors is quadratic in their orbit distance, so a uniform inverse estimate can have at best square-root order. By the [critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis), the Cayley image of a zero at positive height lies on the unit circle. Its phase supplies a separate calibration of the equal leg lengths. Each fixed height gives $Z\ne0$. The global obstruction uses the continuous real family of small arcs and its zero-length limit. [Cayley calibration by zeta zeros](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-right-frame-rh-clock)

`ARGUED` The globally compatible sphere clock also gives a direct test on the original planar S-arc and outer semicircle of §38.18. These prescribed chart curves have length measured by $c\,|dz|/(1+|z|^2)$. Set $r=pR,s=(1-p)R$ and denote the inner-pair to outer duration ratio by $H$. The outer duration is $\pi cR/(1+R^2)$. On an inner semicircle the denominator has the form $1+r^2+s^2\pm2rs\cos\theta$. Integrating its reciprocal over a half turn gives $\pi/\sqrt{(1+R^2)(1+(r-s)^2)}$ for either sign, by the substitution $\tan(\theta/2)$. Consequently

$$
H=\sqrt{\frac{1+R^2}{1+R^2x^2}},\qquad x=1-2p .
$$

Every interior split takes longer on the broken route. The symmetric split uniquely maximizes the ratio at $\sqrt{1+R^2}$, and the ratio tends to one toward either endpoint. A constant-speed planar clock gives ratio one at every split. For the symmetric split at $R=1$, fix the oriented endpoints and allow a single global rotation. The best maximum chord gap on the unit Hopf sphere is $\sqrt{2-\sqrt2}$ with order-preserving matching, and about $0.783349$ at equal clock times. `ARGUED` [Derivation and numerical replay](appendix-a-hopf-fiber-clocks.md#ou-s-arc-ordered-hopf-tracks)

Let $\xi=(P_p-P_{1-p})/(P_p+P_{1-p})$ with both oriented unwrapped fluxes measured at the same gain. Substituting the complementary flux formula above gives $\xi=xH$. This phase ratio and one duration ratio recover

$$
p=\frac{1-\xi/H}{2},\qquad R^2=\frac{H^2-1}{1-\xi^2}.
$$

For interior splits at $R>0$ one has $H>1$ and $|\xi|<1$, so the inverse is unique. Conversely every pair in this range gives an admissible radius and split. The flux ratio removes a common phase gain and the duration ratio removes $c$. An absolute outer duration then calibrates $c$ through its formula. At the degenerate endpoints, $H=1$ and $|\xi|=1$, and these two ratios lose the radius information.

`ARGUED` In the chapter's Cayley calibration $R=|(\rho-1)/\rho|$, the two observable ratios obey an elimination identity. Write $\rho=\beta+i\gamma$, exclude $\rho=0,1$, and use an interior split and the preceding spherical clock in the same native experiment. For every such spectral parameter,

$$
H^2+\xi^2-2=(R^2-1)(1-\xi^2)
=\frac{1-2\beta}{|\rho|^2}(1-\xi^2).
$$

The first equality follows from the radius inversion formula and the second from the difference of the two squared complex moduli. Classical RH therefore places the readings for every nontrivial zero on the arc $H^2+\xi^2=2$, $H>1$, for every interior split. Within the calibrated model, agreement with the circle at even one interior split for a given parameter implies $\beta=1/2$. This single-point criterion tests consistency of the selected parameter and observed ratios. The constant-speed planar clock gives $H=1$ and changes the test.

Write $\mathcal E=H^2+\xi^2-2$. At fixed $R$ the magnitude $|\mathcal E|$ is maximized by the symmetric split $p=1/2$, where $\xi=0$. For $R=1$ every split gives zero. If both ratios have absolute measurement error at most $\epsilon$, then $|\widehat{\mathcal E}-\mathcal E|\le 2\epsilon(H+|\xi|)+2\epsilon^2$. On the RH arc one has $H+|\xi|\le2$. For an artificially displaced off-line parameter the residual is suppressed by $|\rho|^{-2}$, so greater precision is needed at higher spectral frequencies to resolve the same horizontal displacement.

`MODEL / ARGUED` The same radius also controls whether the clocks can agree throughout the trip. Use the symmetric split, the standard Hopf connection, and a homogeneous Berger metric with horizontal and vertical scales $a,b>0$. Both paths use $s=vt\in[0,\pi]$ at coordinate time $t$, so their planar speed is $Rv$. Starting from the same signed spinor, give each path its own continuous right-fiber angular velocity. Use the outer horizontal lift $h_O$ as the common reference and divide each complex overlap with $h_O$ by its modulus to obtain the phase reading. Require equal phase readings and equal accrued proper time at every instant. A strictly timelike schedule at a common positive constant speed exists exactly for $0<R<\sqrt3$. For a specified admissible speed and initial phase the controls are unique. The midpoint Hopf positions still distinguish the paths.

Put $m=R^2$, $x=|\cos s|$, $B=1+m$, and $H_x=1+mx^2$. In the section $(1,z)/\sqrt{1+|z|^2}$, the phase $P$ between the two horizontal lifts is the argument of $1+\bar z_Oz_S$ plus the difference of the integrated connection terms. Write $X_r=-(b/a)\chi_r'$ for the rescaled derivative of the fiber angle $\chi_r$, $g=-(b/a)P'$, and $D=m(H_x^{-2}-B^{-2})$. Cancel the factor $(av)^2$ in the squared speeds. The two matching conditions then read $X_O-X_S=g$ and $g(X_O+X_S)=D$. For $g\ne0$ the controls are $X_O=(g+D/g)/2$ and $X_S=(-g+D/g)/2$. At fixed $g$, the error in the squared-speed deficit is amplified by exactly $1/(2|g|)$ in the maximum norm on the control pair.

On the first half $d=-P'=m(1-x^2)/(BH_x)$. On the second half $N=1+mx e^{2is}$ satisfies $N\ne0$, and $P'=\operatorname{Im}(N'/N)-m/B-mx^2/H_x$ gives
$$
d=\frac{m(1-x)Q_m(x)}{BH_x|N|^2},\qquad
Q_m(x)=1+5x+6x^2+2mx(1+x+x^2+x^3)-m^2x^2(1+x+2x^2).
$$
The polynomial $Q_m$ is concave in $m$, with $Q_0>0$ and $Q_3=(1-x)(1+12x+15x^2+12x^3)$. Thus for $0<m<3$, $d>0$ on the open arc and $D/d$ has endpoint limits $2m/(1+m)$ and $m/(3-m)$. The strict condition $av\sqrt{m/B^2+\max_s X_O^2}<1$ keeps the entire trip timelike. For $m>3$, $Q_m(0)=1$ while $Q_m(1)=4(3-m)(m+1)<0$, so the phase has a stationary point where $D>0$. At $m=3$ the open arc has no stationary point, but $(1-x)D/d\to6/5$. The required fiber angular velocity diverges on approach to the endpoint. The RH Cayley calibration gives $m=1$, inside the feasible range.

### How can we time the Hopf fiber? {#ou-native-fiber-clock-readouts}

The Hopf map $H(q)=qi\bar q$ projects a whole fiber circle to one point. Fix the standard horizontal distribution and a horizontal length scale $a$, so the base sphere has radius $a/2$. How can we measure the fiber scale $b$? Starting at $1$, apply addresses $(15,6,6,10)$. Join successive signed spinors by short round great-circle arcs and traverse them all at the same metric speed $v>0$. The first two steps pass through $j$ to $-1$, tracing one great circle on the base in time $T_H=\pi a/v$. The last two steps return through $-i$ to $1$ while the base reading stays at $i$. With a homogeneous Berger metric their duration divided by $T_H$ equals $b/a$. [Paths and timings for three four-gate circuits](appendix-a-hopf-fiber-clocks.md#ou-fiber-clock-circuits)

If the fiber scale varies over the base as a positive function $f$, the same mixed circuit measures $f(i)/a$. To test whether the metric is round everywhere, fix any one native gate and vary the starting spinor and the direction of a short arc. If the gate preserves all short-arc times at every input, then $f=a$ throughout the base. [Length distortion under a native gate](appendix-a-hopf-fiber-clocks.md#ou-fiber-clock-distortion)

To confine the experiment to a neighborhood of one pole, set $w=\sqrt{1-r^2}$ with $0<r<1$ and apply gate $30030$ three times starting at $w+ri$. All three arcs shrink as $r$ tends to zero. In units of the duration of a horizontal arc of the same angle, the circuit time tends to $1+\sqrt{2(1+\kappa_0^2)}$, where $\kappa_0=f(i)/a$. Local readings thus calibrate the fiber clock at the pole. [Three-gate timing and calibration at finite radius](appendix-a-hopf-fiber-clocks.md#ou-fiber-clock-shrinking)

Now prepare $w-ri$ over the same base point. For each preparation repeat gate $30030$ three times in one run and gate $910$ three times in another, using the same arc and speed calibration. If $\kappa=f/a$ is three times continuously differentiable, the time differences between the two preparations give directional derivatives along $j-k$ and $j+k$. Together they determine the gradient at the pole. The time differences are of order $r^2$, which sets the timing precision needed to resolve the gradient. [Gradient inversion and measurement error](appendix-a-hopf-fiber-clocks.md#ou-fiber-clock-gradient)

### What is preserved after repeated S-arcs? {#ou-s-arc-repeated-observations}

`ARGUED` Which equal-arrival S-arcs have the same labeled frame returns as the outer semicircle? Use the same endpoint calibration for both and compare their relative fiber multiplier $e^{-i\Phi_R(p)}$ with the identity. The complete labeled return data have root-mean-square difference $|\sin\Phi_R(p)|/\sqrt8$. In one traversal with $0<p<1$ the difference can vanish only at $\Phi_R=\pi$, since $0<\Phi_R<F_R<2\pi$. This occurs for exactly one fraction if $a=R^2>1$, namely

$$
p_*=\frac12\left[1-\frac1{\sqrt{a(a^2+a-1)}}\right].
$$

For $a\leq1$ the difference is positive at every interior split. The formula follows by inverting the unwrapped phase at $\pi$. At $a\downarrow1$ the unique fraction satisfies $p_*=a-1+O((a-1)^2)$. Thus the Cayley calibration of critical-line zeros gives equal traversal times and distinct projective transport for every nondegenerate single S-arc comparison.

**The split threshold for matching phases and clocks throughout the trip (hand derivation).** In the calibration $R=1$ above, let $r=1-p$ and use the common planar arc length $s\in[0,\pi]$. The outer route follows $z_O=-e^{-is}$. The S-arc follows $z_S=-r-pe^{-is/p}$ and then $z_S=p+re^{i(s-\pi)/r}$, joining at $s_j=\pi p$. Both routes travel at the same constant speed $v>0$. Add continuously differentiable right phases $\chi_O,\chi_S$ to their standard Hopf horizontal lifts, starting with the same signed phase. At each instant read the normalized complex overlap against the outer horizontal lift. Let $P$ be the unwrapped angle between the two readings before these phase adjustments. With $N=1-e^{is}z_S$ and $A_R=\operatorname{Im}(\bar z_R z'_R)/(1+|z_R|^2)$, we have $P=\arg N+\int_0^s(A_O-A_S)\,du$. Since $|z_S|<1$ in the interior, $N$ has positive real part there, and the phase extends continuously to the endpoints.

Use the [Berger calibration of the fiber clock](appendix-a-hopf-fiber-clocks.md#ou-fiber-clock-circuits) with horizontal scale $a$ and vertical scale $b$. Write $k=b/a$, $x_R=-k\chi_R'$, and $D=(1+|z_S|^2)^{-2}-1/4$. With metric $-dt^2+g_{a,b}$, two strictly timelike routes with matching phases and clocks at every instant satisfy
$$
g=-kP'=x_O-x_S,\qquad g(x_O+x_S)=D .
$$
The first equation uses the common coherent reference. The second follows by equating the proper clock rates and cancelling the common factor $(av)^2$. Since $D>0$ in the interior, one stationary point of the phase prevents a match. The derivative at the join has the sign of $f(p)=2\cos(\pi p)-1-(2p-1)^2$. The function $f$ has one root $p_c\approx0.304415514$ in $(0,1)$. For $p<p_c$ the derivative is positive at the join and negative near both endpoints. At $p=p_c$ it vanishes at the join.

To show that $p>p_c$ suffices, set $\theta=s/p$ on the first arc and $\theta=(\pi-s)/r$ on the second. On both arcs write $x=\theta/2$, $H=2-4pr\sin^2x$, and let $C_L=r\cos(p\theta)+p\cos(r\theta)$. Cancelling positive factors in $P'=\operatorname{Im}(N'/N)+A_O-A_S$ gives the respective signs of $-P'$ as the signs of
$$
\begin{aligned}
Q_L&=p+2rC_L/H-\sin((r-p)x)/\sin x,\\
Q_R&=rH/2+(1-p\sin^2x)\sin((1+2r)x)/\sin x-p\cos((1+2r)x)\cos x .
\end{aligned}
$$
Since $C_L\ge0$, we have $Q_L>0$ if $p\ge r$. For $p<r$, the ratio $C_L/H$ decreases and $\sin((r-p)x)/\sin x$ increases, so $Q_L$ is at least its positive value at the join. On the second arc, if $\cos((1+2r)x)>0$, then $Q_R\ge rH/2+r$. Otherwise $\sin((1+2r)x)/\sin x\ge\cos(\pi r)$ gives the affine lower bound $r(1-2pru)+(1-pu)\cos(\pi r)$ in $u=\sin^2x$. At $u=0,1$ its values are the positive $r+\cos(\pi r)$ and the positive value of $Q_R$ at the join, respectively. Thus $g$ is positive at every interior point.

The unique matching rates are $x_O=(g+D/g)/2$ and $x_S=(-g+D/g)/2$. The ratio $D/(-P')$ tends to $1$ at the start and $1/2$ at the finish, so both rates extend continuously. When the constant speed is selectable, a sufficiently low speed makes both routes timelike. For a given speed the exact condition is $v<1/[a\sqrt{1/4+\max_s x_O^2}]$. For example, at the join for $p=1/3$, $P'=-2/65$ and $D=14/25$. At fixed $g$, an absolute error in $D$ is amplified by $1/(2|g|)$ in the maximum norm of the control pair. This amplification at the join diverges as the split approaches the threshold. The comparison retains the common coordinate clock, the entire proper clock, the terminal base point, and the coherent phase. Intermediate positions on the base sphere can still distinguish the routes.

Allow a shared absolutely continuous, nondecreasing progress function $s(t)$, take both phases to be absolutely continuous in time, and impose the same spatial speed cap $0<w<1$. An interior stationary phase point still cannot be reached in finite time. Put $u_R=-k\,d\chi_R/dt$. Phase matching gives $u_O-u_S=g\dot s$, and clock matching gives $(u_O-u_S)(u_O+u_S)=D\dot s^2$. Hence $D\dot s\le 2w|g|/a$, including during a pause. At an interior stationary point $D>0$ and $g$ is locally Lipschitz, so the remaining distance can decay at most exponentially.

At the critical split $p=p_c$, approach $s_j$ from the left. Put $D_c=D(s_j)$ and $\alpha=P''(s_j^-)>0$. Differentiating the two complex arcs gives $-P'(s)=\alpha(s_j-s)+O((s_j-s)^2)$. The shared spatial length per unit of planar progress is $F=a\sqrt{1/4+x_O^2}$. Every schedule satisfies $F\dot s\le w$, and the fastest schedule reaches equality throughout. Its first arrival at $s_j-\varepsilon$ takes $T_{\min}(\varepsilon)=\frac1w\int_0^{s_j-\varepsilon} F(s)\,ds=A\log(1/\varepsilon)+B+O(\varepsilon),\qquad A=\frac{aD_c}{2wk\alpha}$, with a finite constant $B$. Since $F=aD_c/[2k\alpha(s_j-s)]+O(1)$, the remaining distance along the fastest schedule is asymptotic to $e^{B/A}e^{-t/A}$. Both added fiber angles continue rotating at rates tending to $-w/b$. Each Hopf base point converges while the signed spinor has no limit. With $a=b=1$ and $w=3/5$, one obtains $A\approx0.254436314$.

`ARGUED` A shutter can distinguish paths during one traversal by comparing tangent lines. Normalize the constant-speed trip to unit time. The outer route is a semicircle, while the two legs of the S-arc have radii $pR$ and $(1-p)R$, $0<p<1$. Shutters at $s,t$ record the cosine of twice the relative angle of their unoriented tangents. The outer route gives $\cos(2\pi(t-s))$. On the S-arc replace $t-s$ by $F(t)-F(s)$, where $F(t)=t/p$ up to the join and $F(t)=(1-t)/(1-p)$ thereafter.

Take four shutters at $u,u+1/4,u+1/2,u+3/4$, where the unknown start lies in $[0,1/4]$. The three adjacent readings on the outer route vanish. Write $r=\min(p,1-p)$ and $q=1-r$. The smallest possible maximum absolute reading on the S-arc is $D(r)=-\cos(\pi/(2q))$. Reverse time if needed to place the short leg first. The last interval then lies on the long leg. At $u=r/2$ the first phase increment equals $1/(4q)$ and the other two equal $-1/(4q)$, so all three readings attain the bound together. With independently bounded additive errors of radius $\varepsilon$ on the scalar reports of either route, guaranteed separation holds exactly for $\varepsilon<D(r)/2$. At equality the midpoint is a common report. For splits satisfying $r\ge r_0>0$, monotonicity gives the uniform threshold $D(r_0)/2$.

Suppose any interior split $0<p<1$ is admissible and the shutter gaps are fixed in advance. Why can three shutters fail when their schedule leaves room for an unknown start? For three shutters write the two positive gaps as $a\le b$ after a possible reversal, with $a+b\le1$. Except at $a=b=1/2$, take $p=a/(1-a)$ and $u=p^2(1-a-b)$. The first phase increment is $1-a$, and the second is $-b$ because the join is $bp^2$ into that interval. Modulo one these increments match a reflected outer traversal, so even all three pairwise cosines coincide. The exceptional full-duration schedule fixes the shutters at $0,1/2,1$. Its adjacent outer readings are $-1$, whereas the S-arc gives $\cos(\pi/q)>-1$. [Sharp error threshold and exact schedule checks](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7289414986)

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

For a unit rotor $u$, write $C_u(q)=u q\bar u$.

- <a id="ou-native-orthogonal-turn-clock"></a>[One clock for two rotations about orthogonal axes](ch03-s04-s06-periodic-probes-and-rotation-axes.md#periodic-ou-native-orthogonal-turn-clock)
- <a id="ou-fixed-shell-log-clock-gap"></a>[Can the nineteen-site shell realize equal clock readings with shortest lifts?](ch03-s04-s06-periodic-probes-and-rotation-axes.md#periodic-ou-fixed-shell-log-clock-gap)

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

<a id="ou-native-corner-interior-return"></a>

**Which native gate readings distinguish the two paths before arrival?**

`MODEL` For the family $q_t$ above, fix the same logarithmic clock on both routes and reproduce the spinor at one chosen clock time on two independent trials. At that checkpoint read the real overlap $C_{LR}(q)=\langle q,u_Lq\bar u_R\rangle_{\mathbb R^4}$ for the two trigram addresses $(L,R)$ and $(R,L)$, where $L=(+,+,+)$ and $R=(+,+,-)$. This probe acts on copies of the intermediate state. The clock budget being compared is the clock of the original path. The real overlap is invariant under $q\mapsto-q$ and assumes a calibrated sign for the gate lift. [Bilateral gate convention in §38.18.3](https://github.com/the-omega-institute/trureturing-books/blob/b1cca0159ae799efc499b2e98d7ad55be6c1bb6e/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-3)

`ARGUED` Quaternion multiplication gives, for $q=w+xi+yj+zk$,
$$
 C_{LR}-C_{RL}=2w(x-y),\qquad C_{LR}+C_{RL}=w^2+(x+y)^2-z^2 .
$$
The entire direct arc lies in $x=y$. Along each open leg of the broken route $w>0$ and $x-y>0$, since the shorter geodesic uses positive linear combinations of its endpoint spinors. At the junction $x-y=2t/(1+t^2)$. Thus the signed difference is zero at the common endpoints and on the whole direct arc, and positive everywhere inside the broken route, also when traversed backward. This conclusion permits any strictly increasing interpolation of elapsed time within each leg. At half the common duration the broken route is at its junction, where the difference is $4t/(1+t^2)^2$. A detector recording only the squared real overlaps still gives a junction contrast of $4t(1-t^2)/(1+t^2)^3$. Both contrasts tend to zero as the exact corners shrink.

`CERT` At $t=1/2$ the junction gives the two real returns $47/50,-17/50$. Their difference is $32/25$, and the difference of their squares is $96/125$. If only the signed difference is retained and each raw return can have any absolute error up to $\delta$, the two possible difference intervals at half time are disjoint exactly for $\delta<8/25$.

Two addresses are necessary among affine combinations of these signed returns that vanish on **every** direct arc of the family and respond at a junction. For one address, a constant return on this family would have to be constant on the whole unit sphere in $x=y$. Indeed the direct arcs sweep an open subset of that sphere, with $0<z/w=t^2<1$ and $-t<x/w=y/w<t$, and each return is quadratic. For any two sign triples $\ell,r$ one has $4C_{\ell r}(q)=1+\ell\cdot(qr\bar q)$ at unit $q$, viewing $r$ as an imaginary vector. Comparing $q=1$ and $q=k$ forces $\ell_1 r_1+\ell_2 r_2=0$. Comparison with $q=(i+j)/\sqrt2$ then requires $\ell_1r_2+\ell_2r_1=2\ell_3r_3$. The first equality makes the two signs on the left of the second opposite. This proves minimality for a fixed linear readout with a common baseline across this family.

<a id="ou-native-corner-shutter"></a>

**How much of the corner signal survives a finite exposure?** `MODEL` Use the preceding two gate addresses. Both replicas share the same opening and closing times and the detector averages their signed difference $R=2w(x-y)$ uniformly over the actual interval. Let $t$ be the half-angle parameter, $\ell=2\arctan t$ the leg length, and $T=-2K\log\cos\ell$ the total duration. Write the shutter interval as $T[1/2-a,1/2+b]$. For a concrete timing tolerance, give the nominal shutter $[T/4,3T/4]$ independent edge errors of at most $T/8$. Thus $a,b\in[1/8,3/8]$. The direct-route average is zero for every such interval. Separate shutters for the two addresses would require a further synchronization estimate.

`ARGUED` Specifying only the elapsed time of each leg gives **zero infimum** for the broken-route mean, even at fixed $t>0$ with the junction inside the shutter. Let $v\in[0,1]$ be elapsed time as a fraction of one leg. The strictly increasing angular fractions $v^n$ on the first leg and $1-(1-v)^n$ on the second concentrate the positive signal near the junction. Elsewhere the spinors converge to the two endpoints and $R$ tends to zero. Bounded convergence applies to the shutter average. Every individual run still has positive mean.

To quantify the effect of calibration, suppose a leg has progressed through an angle $h=f(v)\ell$. In spherical interpolation the starting and ending spinors have coefficients $p=\sin(\ell-h)/\sin\ell$ and $q=\sin h/\sin\ell$. The common scalar vertex coordinate is $1/(1+t^2)$, and the coordinate difference $x-y$ at the junction is $2t/(1+t^2)$. On the first leg $R/(4t)=q(p+q)/(1+t^2)^2=f(v)+O(t^2)$, uniformly in $v$. On the second leg $q$ in the numerator is replaced by $p$, giving $1-f(v)+O(t^2)$.

At constant angular speed within each allotted leg duration, $f(v)=v$. The leading shutter average divided by $4t$ is $1-(a^2+b^2)/(a+b)$, with minimum $5/8$ at $a=b=3/8$. A different calibration resets the elapsed-time law $-K\log\cos h$ at the start of **each** leg. Then $\cos h=(\cos\ell)^v$. The expansion $-\log\cos h=(h^2/2)(1+O(\ell^2))$ yields $f(v)=\sqrt v(1+O(t^2))$ uniformly up to $v=0$. Integration now gives the leading coefficient
$$
 \frac{1-(1-2a)^{3/2}+3b-2\sqrt2\,b^{3/2}}{3(a+b)} .
$$
The numerator is concave in each variable. Holding the other fixed, its ratio to the positive affine denominator is at least the smaller endpoint ratio, by concavity. Checking the four corners gives the minimum $17/12-\sqrt3/2$ at $(a,b)=(1/8,3/8)$. In either calibration the worst mean equals $4t$ times the corresponding minimum plus $O(t^3)$. These angular schedules keep the logarithmic leg budgets above. The constant planar arclength speed in the S-arc experiment specifies its own physical clock. [S-arc clock in §38.18.2](https://github.com/the-omega-institute/trureturing-books/blob/b1cca0159ae799efc499b2e98d7ad55be6c1bb6e/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-2)

A shutter of **fixed physical width** gives a different order. Center its nominal width $W>0$ at $T/2$, with each edge independently uncertain by at most $e<W/2$. Hold the endpoint spinor stationary before departure and after arrival. Every allowed shutter covers the entire run exactly when $T\le W-2e$, which holds for sufficiently small $t$. In this case, equal actual widths suffice for direct-route cancellation even if the openings differ, because the two raw returns agree along the direct arc, and their common value at both parked endpoints is the same. In either calibrated schedule the mean over the run is $2t+O(t^3)$, since the two leading profiles $f(v)$ and $1-f(v)$ integrate to one together. The total duration is $T=4Kt^2+O(t^6)$. The smallest mean uses the longest shutter and is $8Kt^3/(W+2e)+O(t^5)$.

<a id="ou-native-right-trace-distance"></a>

**How far apart do the routes stay if their clocks can be relabelled?** `MODEL` Record the entire spinor trace in a common frame and keep its order. Allow arbitrary continuous, monotone matching of the two runs from beginning to end. The smallest possible maximum angular separation in such a matching is their Fréchet distance. The Hausdorff distance uses only the sets of visited points. These measurements require spatial data along the route. [Native spinor right corner](#ou-native-halfturn-spinor-corner)

`ARGUED` Write $A,B,C$ for the initial, corner and final unit spinors. Allow unequal acute legs, with overlaps $a=A\cdot B$, $b=B\cdot C$ in $(0,1)$ and $A\cdot C=ab$. The two distances between the broken route and the direct arc are both the altitude $h$ from $B$ to the direct arc, where
$$
\sin^2 h=\frac{(1-a^2)(1-b^2)}{1-a^2b^2},\qquad 0<h<\frac{\pi}{2}.
$$
Indeed, the orthogonal projection of $B$ onto the plane of $A,C$ is $\big[a(1-b^2)A+b(1-a^2)C\big]/(1-a^2b^2)$. Both coefficients are positive, so normalizing gives the nearest point inside the direct arc. Subtracting the squared projection norm from one gives the formula. The corner alone forces a separation of at least $h$.

Project every point of the broken route onto the same plane and normalize. On the first leg, at angle $u$ from $A$, the component perpendicular to the plane has norm $\sin h\,\sin u/\sin(\arccos a)$. This increases up to the corner. On the second leg the same formula with $C,b$ applies in reverse. The projected directions sweep the direct arc in order. On the first leg the coefficient ratio for $B$ versus $A$ in spherical interpolation is $\sin u/\sin(\arccos a-u)$, which increases from zero to infinity. Projection sends $B$ to a positive multiple of its foot, preserving this order, and the second leg covers the rest. This matching attains $h$ and also covers both traces as sets. All inner products between the two traces are positive by interpolation from the vertices, so identifying the two signs of a spinor gives the same distances.

For the equal native legs $\ell=2\arctan t$, one gets $\tan h=\tan\ell/\sqrt2$. Thus $h=\sqrt2\,t+O(t^3)$, and at $t=1/2$ one has $\sin^2h=8/17$. If a reported continuous trace may deviate from its true route by at most $e$ in Fréchet distance, the first ambiguous radius is exactly $h/2$. Below it the triangle inequality separates the possibilities. At equality, the pointwise shortest-arc midpoints of the optimal matching form one continuous report within $h/2$ of both, even with the endpoints held exact. This radius allows free monotone matching. A detector that retains the original time stamps specifies a different comparison.

**How short an arc can clock drift hide? (Model, hand derivation, ARGUED.)** In the equal-leg right corner above, write $u$ for the length of each leg. Vary it continuously from zero to $A<\pi/2$. The direct arc has length $2\arcsin(\sin u/\sqrt2)$. Put $x(u)=2u-2\arcsin(\sin u/\sqrt2)$. An angular clock taking time $\alpha>0$ per radian gives a route gap of $\alpha x(u)$ before drift. The logarithmic clock gives equal route times. Suppose we observe the absolute time gap. Allow each clock its own arbitrary constant offset and a gap error with Lipschitz constant $\kappa$ in $u$, measured in time per radian. Assume the allowed time interval accommodates the extremizing profiles.

The closest the two models can come over the scan, in maximum absolute difference between their gap readings, is $D=\tfrac14\int_0^A(\alpha x'(u)-2\kappa)_+\,du$. Since $x'$ increases, the positive contribution comes from a final interval. Read at its start, where half its integral has accumulated, and at its end. Two of the three signed angular gaps have the same weak sign. The excess change between them forces a difference of at least $D$ at one reading. Splitting the angular slope equally while it is below the combined drift limit, then using the full drift allowance on each side and choosing offsets at the halfway point, attains the bound. At the critical drift $\kappa=\alpha(2-\sqrt2)/2$ the linear term vanishes, leaving $D=\alpha\sqrt2 A^3/48+O(\alpha A^5)$. Independently bounded errors in each absolute gap must be strictly below $D/2$ to guarantee separation.

For example, take $\alpha=1/2$ and $A=0.01$ radians. The critical per-reading error threshold is approximately $7.366\times10^{-9}$. At each aperture each route has one fixed shift, $u_1$ or $u_2$. Both lie in the known positive interval $[b-H,b]$ with $H=0.012$, and they may coincide. Use the same law $U\sim p\delta_{u_1}+(1-p)\delta_{u_2}$ for all three window readings at that aperture, with $p\in[1/4,3/4]$. A smoothed prime-power window of half-width $e=1/10$ and taper parameter $d=1/25$, centered at $s(t)=\log2-e-d+t$, isolates the prime $2$. Let $Y(s)$ be the population mean of the original window, $w_2=\log2/\sqrt2$ and $C_d=1-\cos(2d)$. The normalized reading satisfies $Q(t)=C_dY(s(t))/w_2=\mathbb E\sin^2((t-U)_+)$. The settings $t=b+d/3,b+2d/3$ determine $m=\mathbb E e^{2iU}$. The third setting uses the representative of its half-argument in the known interval. With truncated data, choose the half-argument representative modulo $\pi$ nearest the interval midpoint, then project back to the interval and include this center displacement in the error. When $0<H<d/3$, three exact adaptive readings also recover both the support and the weights of any law with at most two atoms. Every finite list of preset centers admits two distinct two-point laws with identical readings. [Inversion and the preset-center counterexample](appendix-g-finite-clock-calibration.md#sec-ou-appc-adaptive-prime-centers)

Take the smooth population terms and retained oscillatory factors as exact. The taper transform is $8\sin(et)(\cos(dt)-\cos(2d))/(C_d\,t(4-t^2))$, with removable values filled in by continuity. The RH resolvent gives $\sum_{\gamma>T}\gamma^{-2}\le2\sum_{\gamma>0}(\gamma^2+T^2)^{-1}\le(3/T+\tfrac12\log T)/T$ at the stated height, counting multiplicities. Applying the factor $C_d/w_2$ to the paired Fourier tail gives the single-reading bound $32(3/T+\tfrac12\log T)/(w_2(T^2-4))$. Propagate this bound through the first two readings and the third center, then use a mass estimate clipped to $[1/4,3/4]$ to recover the difference of the two shifts. The [uniform gap error bound](appendix-g-finite-clock-calibration.md#sec-ou-appc-adaptive-prime-centers) includes colliding support points. Coincident shifts have gap zero. At $T=44\,398\,609\,235$ the uniform bound on the recovered gap error, including collisions, is below $7.3658245380\times10^{-9}$. The exact tolerance exceeds $7.3658245381\times10^{-9}$. [Drift bound and attaining clocks](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7284854134) · [Window readings and adaptive center](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7277659524) · [Propagation of mass and gap errors](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7278061574) · [Interval calculation of the spectral tail](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7284878225)

The third reading uses a center chosen from the first two. How dense would a grid fixed in advance have to be? Use exact population means, and require every setting to isolate prime $2$ and obey the leading-edge formula for $Q(t)$ over the whole interval $I=[b-H,b]$. Let $\Delta\ge H/(m+1)$ be the largest gap between the endpoints and $m$ distinct interior settings. Place four shifts $\ell,\ell+h,\ell+8h,\ell+10h$ in one such gap, with $10h=\Delta$. Under $u\mapsto e^{2iu}$ the diagonals of the resulting cyclic quadrilateral intersect. The intersection supplies two laws with the same complex moment, one on the first and third shifts and the other on the second and fourth. The odds $p/(1-p)$ for the left atom of the first law and the right atom of the second are $\sin(7h)\sin(2h)/[\sin h\sin(10h)]$ and $\sin h\sin(7h)/[\sin(10h)\sin(2h)]$, respectively. Since $10h\le H<d/3$, each atom has probability in $[1/4,3/4]$. All settings to the left of the gap report zero, and those to the right depend only on the common moment. Continuity covers both boundary points. The shift separations are $8h$ and $9h$, so any estimate from the preset readings has worst-case absolute error at least $\Delta/20$.

One preset center strictly between the shifts even recovers both shifts from exact means. Use the two outer settings to obtain the complex moment $z$, and put $F=[1-\Re(e^{-2it}z)]/2$ at each interior setting. The test $0<Q(t)<F$ detects a center strictly between the shifts. Reweight by $\sin^2(U-t)/F$. The variable $X=\cot(U-t)$ then has one negative and one positive atom, with mass $Q(t)/F$ on the negative one. Its first two moments are $\Im(e^{-2it}z)/(2F)$ and $(1-F)/F$. The masses, mean and variance determine the ordered atoms and hence both shifts. If every center misses the open interval between the shifts, both lie within one closed grid cell, so their separation $D$ is at most $\Delta$. Write $s=\sqrt{1-|z|^2}=2\sqrt{p(1-p)}\sin D$. The weight bound $1/4\le p\le3/4$ brackets $D$ between $\arcsin s$ and $\min\{\Delta,\arcsin(2s/\sqrt3)\}$. Take the midpoint as the estimate. Uniform spacing gives $\Delta=H/(m+1)$. At $H=0.012$, a preset design needs at least $81\,457$ interior settings to guarantee a separation error at most $7.3658245380\times10^{-9}$. A uniform grid of $109\,132$ interior settings plus the two outer settings guarantees this accuracy. [Gap lower bound and weights](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7314241780) · [Interior reconstruction and upper bound](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7314446858)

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

`MODEL / ARGUED` Can three experiments of the same size recover a fixed unknown fiber direction $n$? Assume each detector supplies the calibrated signed phase integral, or its principal phase at sufficiently small $\ell$. Measure the native triangle and its two cyclic relabelings $i\mapsto j\mapsto k\mapsto i$, while keeping the observer axis fixed. With $h=(1+i+j+k)/2$, conjugating every vertex by $h$ realizes this relabeling, preserves both route times, and rotates $q^{-1}dq$ by the corresponding three-dimensional rotation $P$. A rational preparation $q_t$ gives rational coordinates in all three settings. Each setting compares its own direct and broken routes.

Write $V=(a,b,c)$ for the phase vector above. The three measurements form $y=Mn$, with rows $V,PV,P^2V$. The matrix $M^\mathsf{T}M$ has diagonal $a^2+b^2+c^2$ and off-diagonal $ab+bc+ca$. The singular values are therefore $|a+b+c|$ along $(1,1,1)$ and $\sqrt{a^2+b^2+c^2-ab-bc-ca}$ on its orthogonal plane. Since $a,b=O(\ell^3)$ and $c=\ell^2+O(\ell^4)$, each singular value is $\ell^2(1+O(\ell))$. Thus $M$ is invertible for sufficiently small positive $\ell$, its condition number tends to one, and an absolute Euclidean error $\epsilon$ in the phase vector gives an error at most $\epsilon/\sigma_{\min}(M)$ in the reconstructed axis.

For every unit $n$ at least one of the three phase magnitudes is at least $\sigma_{\min}(M)/\sqrt3$. This lower bound has sharp leading term $\ell^2/\sqrt3$, since $n=(1,1,1)/\sqrt3$ gives three equal readings. Any two orientations at a fixed scale admit a unit direction perpendicular to both measured vectors. The third orientation therefore supplies the measurement needed to detect every fixed axis with a signal of order $\ell^2$. This comparison assumes the three preparations can be relabeled in a common observer frame.

**Keeping the magnitude of each individual reading (model, hand derivation).** Use the round metric and a calibrated quaternion frame. Take the actual ordinate $\gamma$ in the [first positive zero enclosure](appendix-a-transfer-spectrum.md#sec-ou-appa-finite-spectral-readings). The classical RH theorem gives the zero’s real part, and the enclosure separately bounds its ordinate. Give the signs $\epsilon=\pm1$ equal probabilities and put $a=2\arctan(1/(2\gamma))$, $C=\cos a$, $S=\sin a$. Starting at the unit spinor, the broken route passes through $C+\epsilon iS$ and turns at a right angle to reach $B=(C+\epsilon iS)(C+\epsilon jS)$. The direct shortest arc runs from the unit spinor to $D=B\exp(-2\epsilon ia)$. Both endpoints have real part $C^2$ and the same $H_i(q)=qi\bar q$. The logarithmic clock $T(L)=-\log\cos L$ gives equal elapsed times. At unit angular speed the length gap $2a-\arccos(C^2)$ lies in $(0.0414674,0.0414677)$.

Can one extra scalar reading distinguish these routes? Fix the output axis $k$ and use a unit probe $n=xi+yj$ to measure the analogue quantity $|k\cdot H_n(q)|$ on each preparation, where $H_n(q)=qn\bar q$. Write $u=\sin(2a)$, $v=\cos(2a)$ and $\tau=2v^2(1-v)-1$. The third rows of the rotation matrices give signed readings $\epsilon u(-vx+y)$ on the broken route and $\epsilon u(-vx+\tau y)$ on the direct route. Taking the magnitude eliminates the hidden sign. The distance divided by $u$ is $\min(|(1-\tau)y|,|-2vx+(1+\tau)y|)$. At the first modulus’s stationary maximum the second is $1+\tau<1-\tau$. At the second modulus’s stationary maximum the first is smaller since $(1-\tau)(1+\tau)<4v^2+(1+\tau)^2$. Both inequalities hold throughout the ordinate enclosure, where $v>0.98$ and $-1<\tau<-0.97$. Hence the maximum of their minimum occurs where the two moduli agree. Comparing the two resulting directions using $|\tau|<1$ gives the optimal planar probe $n=(\tau i+vj)/\sqrt{\tau^2+v^2}$. The direct reading vanishes and the broken reading is $g=uv(1-\tau)/\sqrt{v^2+\tau^2}\in(0.1983623,0.1983625)$. With independent bounded absolute errors on the analogue readings, separation is guaranteed exactly when the error radius is strictly below $g/2$, approximately $0.0991812$. At equality the two error intervals touch. The fixed diagonal $(-i+j)/\sqrt2$ needs no tuning to the ordinate and still gives a gap in $(0.1973,0.1975)$.

For short arcs $g=2\sqrt2\,a+O(a^3)$. Averaging the signed reading $i\cdot H_j$ over the conjugate preparations instead gives separation $2u^2v=8a^2+O(a^4)$, here between $0.0393456$ and $0.0393458$. The first experiment obtains a real value on each preparation before taking its magnitude. A detector returning only one signed binary outcome with conditional mean $k\cdot H_n$ has zero mean after mixing the two signs. [Rotation calculation and interval enclosures](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7285926663)

Suppose the laboratory input and detector are both fixed at $i$. Before taking one signed analogue reading, apply a known native gate word $F(q)=Lq\bar R$. The effective detector and input in $i\cdot H_i(F(q))$ are then $\bar L iL$ and $\bar R iR$, respectively. With no gate the routes coincide in this reading. One gate sends each axis independently to a signed $j$ or $k$. Ignoring the overall sign of each axis, the four ordered pairs each occur at 16 addresses. Two gates reach all nine ordered coordinate-axis pairs. Further gates still permute these same axes.

Measure separation by the minimum distance between the two sets of possible readings. Set $G=2u^2v$ and $J=2uv^2(1-v)$ for $0<a<\pi/4$. Substituting the two endpoints into $m\cdot H_n(q)$ gives $(1-v)G$ for each same-axis setting reachable with one gate and $J$ for each cross-axis setting. With two gates, detector $i$ and input $j$ attain $G$. The other newly accessible settings give either zero or $2u\min(u^2,v^2)\le G$. At the first positive zero enclosure the optimal one-gate gap lies in $(0.00275927,0.00275928)$, and the optimal two-gate gap in $(0.0393456,0.0393458)$. An absolute error strictly below half the corresponding gap guarantees separation. At half the gap the two error intervals touch. [Coordinate census and interval replay](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7286187348)

If the gates applied on each route are unknown, one can compare the full endpoints in the laboratory frame. Put $x=\tan a$ and $A=1+x^2$, and let the hidden signs $s,r$ range independently over $\pm1$. In coordinates $(1,i,j,k)$ the broken endpoint is $(1,sx,sx,x^2)/A$ and the direct endpoint is $(A,-rxA,rx(1-3x^2),x^2(3-x^2))/A^2$. Each native gate sends $q$ to $L q\bar R$, with $L,R$ independently chosen among the eight units whose real coordinate is $1/2$ and whose three imaginary coordinates are $\pm1/2$.

::: {.theorem #thm-ou-hurwitz-endpoint-coincidence title="Unique interior angle of endpoint coincidence under native gates" lean="D5/S3/Geometry/UnitQuaternions/HurwitzEndpointMoment.native_coincidence_iff"}
Let $0<a<\pi/4$. Allow each route to choose its hidden sign and a finite word of native gates. The word lengths may be unrestricted, or both words may be required to have any prescribed positive length. Under either convention, the two sets of quaternion endpoints intersect if and only if $a=\pi/8$.
:::

::: {.proof}
The sixth moment gives a necessary condition. Project the endpoint onto the twenty-four doubled Hurwitz units and sum the sixth powers of the projections. Every native gate preserves this sum. Equality of the route moments at an interior angle forces $x^2+2x-1=0$. At that angle one gate on each route suffices to match the quaternions. Appending the same tail of gates to both words realizes any prescribed positive length. The full proof is checked by the Lean kernel.
:::

Can a pair of oblique axes improve the separation? Return to the original ungated endpoints $B$ and $D$, allowing only the hidden signs to vary. Allow any calibrated unit input $n$ and detector $m$, and keep one signed analogue value $m\cdot H_n(q)$ from a preparation. Write $u=\sin(2a)$, $v=\cos(2a)$ and $\tau=2v^2(1-v)-1$. For $0<a<\pi/4$ the largest possible minimum distance between the two routes' sets of readings is
$$\max\!\left\{\frac{uv(1-\tau)}{\sqrt{v^2+\tau^2}},\,2u^2v\sqrt{1+(1-v)^2}\right\}.$$
The first gap is attained by the planar input above with detector $k$. The second is attained with input $j$ and detector parallel to $i+(1-v)j$. In the latter setting each route gives the same signed value for either hidden sign. The two optimal settings exchange roles once, at $0.495928<v_*<0.495930$. For $v>v_*$ the planar input wins, as it does at the first positive ordinate. Its half-gap is about $0.0991812$.

To see why the two settings suffice, write the two sets as $b_0\pm b_1$ and $d_0\pm d_1$. Picking the closer signs bounds the gap by $\max(|b_0-d_0|,\big||b_1|-|d_1|\big|)$. The norm of the difference of the sign-even rotation parts gives the second displayed value. For the sign-odd parts, divide out $u$. Their horizontal-to-vertical rows are $w=(-v,1)$ and $z=(-v,\tau)$. At $\lambda=-w\cdot z/\|z\|^2\in[0,1]$ the row $w+\lambda z$ has minimal norm $|\det(w,z)|/\|z\|$. The other block of the same rotation combination has no larger norm. Interchanging the routes gives denominator $\|w\|\ge\|z\|$, so the first displayed value bounds the absolute difference of the odd magnitudes. [Block norms and the unique crossover](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7286210977)

### Can one calibrated return make the direct and broken arcs easier to distinguish? {#ou-direct-broken-biased-trace}

`MODEL` Use the [half-turn corner](#ou-native-halfturn-spinor-corner) at $p=(1,t,t,t^2)/(1+t^2)$, $0<t<1$. The direct route uses the endpoint of $W_k=(1,14)$. The broken route uses the endpoints of $W_i=(1,33)$ and then $W_j=(1,65)$. In this experiment each complete word supplies the endpoint of one short geodesic leg. Both routes reach $C_k p$ in the same logarithmic clock time. Carry a tangent frame by round Levi–Civita transport and append the same reverse direct arc to both routes. The open transports map between two tangent spaces. The common return identifies the endpoint tangent space with the initial one before a trace is taken. The direct route now gives the identity and the broken route gives the triangle holonomy $H_t$.

In the oriented left frame $(pi,pj,pk)$ the vector $pk=(-t^2,t,-t,1)/(1+t^2)$ is perpendicular to the three vertices. The projections of the first and last legs into the triangle's tangent plane at $p$ enclose the negative orientation about $pk$ in the order $p,C_i p,C_k p$. Indeed their leading transverse coordinates as $t\to0$ are $(0,-2t)$ and $(-2t,-2t)$ in $(pi,pj)$, and the triangle stays nondegenerate on $0<t<1$. Its spherical excess is $\theta=2\arctan(t^2)$. Thus $H_t$ rotates about the third frame axis through $-\theta$. The trace difference without a further probe has magnitude $3-\operatorname{tr}H_t=4t^4/(1+t^4)$.

`ARGUED` Now run native address $2$ three times on each returned frame, reading only its final rotation trace. Each of the three probe gates supplies one geodesic edge. The gate acts by $x\mapsto Lx\bar R$, where $L=(1+i-j-k)/2$ and $R=(1-i-j-k)/2$. Since $L^3=R^3=-1$, the probe returns to $p$. Write $P_t$ for its frame transport. At $t=0$ the successive vertices are $1,(1+i-j+k)/2,(1-i-j+k)/2,1$. Transport on an edge from $a$ to $b$ sends $v$ to $v-(v\cdot b)(a+b)/(1+a\cdot b)$. Composing the three edge maps gives
$$
P_0=\frac1{27}\begin{pmatrix}23&10&-10\\-10&25&2\\10&2&25\end{pmatrix}.
$$
Let $J$ send the first frame axis to the second and the second to minus the first, and kill the third. Then $H_t=I-2t^2J+O(t^4)$. For any probe $P_t$, multiplying by the rotation through $-\theta$ gives the exact signed difference $-2t^2[(P_t)_{12}-(P_t)_{21}+t^2((P_t)_{11}+(P_t)_{22})]/(1+t^4)$. For a smoothly varying probe the signed trace gap is $-2t^2\operatorname{tr}(P_0J)+O(t^3)$. In particular a nonzero quadratic gap occurs exactly when $(P_0)_{12}\ne(P_0)_{21}$. The specified native probe satisfies this condition and gives
$$
\operatorname{tr}(P_tH_t)-\operatorname{tr}(P_t)=-\frac{40}{27}t^2+O(t^3).
$$
The three probe edges have common overlap $b=1/2-t(1-t^2)/(1+t^2)^2$, with $1/4\le b<1/2$ since $(1+t^2)^2-4t(1-t^2)=(t^2+2t-1)^2$. Their extra clock time $-3K\log b$ tends to $3K\log 2$. At $t=1/2$ their common overlap is $13/50$. The same edge formula gives the exact signed gap $-22431424/106269975$. For these two known routes a single trace reading with absolute error at most $\varepsilon$ distinguishes them in every case exactly when twice that error is smaller than the absolute gap. The reference loop thus gives quadratic sensitivity at a finite clock cost as the tested right corner shrinks.

`MODEL / ARGUED` How many independent one-bit records distinguish the same two routes? Let a transport $R\in SO(3)$ give a success with probability $(1+\operatorname{tr}R)/4$. This is the squared modulus of the normalized trace of either spin lift. With no probe, the direct return succeeds with certainty. The broken return fails with probability $\delta=t^4/(1+t^4)$. With equal priors, a single failure identifies the broken route, and an all-success record favors the direct one. For $n$ records the optimal average error is $(1-\delta)^n/2$. With the address-$2$ reference, the success probability of the direct route tends to $25/27$ and that of the broken route differs from it by $-10t^2/27+O(t^3)$. If $nt^4\to C\in(0,\infty)$, the two optimal errors therefore tend to
$$
 \tfrac12 e^{-C}\quad\text{and}\quad \Phi(-\sqrt{C/2}),
$$
respectively, with $\Phi$ the standard normal distribution function. For the second limit, the binomial log likelihood has asymptotic variance $n(p_{\rm broken}-p_{\rm direct})^2/[p_{\rm direct}(1-p_{\rm direct})]\to2C$ and means tending to $\pm C$. Both experiments require $nt^4\to\infty$ for their errors to vanish. A rare failure carries the evidence in the first experiment.

`MODEL / ARGUED` Allow the detector to flip each bit independently with a known probability $0\le\beta_t\le\beta_{\max}<1/2$. Without the reference the two failure probabilities are $\beta_t$ and $\beta_t+(1-2\beta_t)\delta$. The squared difference of their square roots is of order $\delta^2/(\beta_t+\delta)$, and the complementary outcome contributes at most a constant times $\delta^2$. Multiplying the one-record affinities for independent repetitions gives the necessary and sufficient vanishing-error condition $nt^8/(\beta_t+t^4)\to\infty$. With the reference, both probabilities stay separated from zero and one, and the condition remains $nt^4\to\infty$. Count only the scalar clock time $L$ spent traversing the specified paths. Each route with its direct return takes $-4K\log a\sim8Kt^2$, and the reference adds $3K\log2+o(1)$ per record. Thus the respective consistency conditions in total clock time are
$$
 \frac{Lt^6}{\beta_t+t^4}\longrightarrow\infty,\qquad Lt^4\longrightarrow\infty .
$$
Their required clock scales cross when the bit-flip probability is of order $t^2$. This comparison uses the stipulated one-bit law and excludes preparation and detector time.

### How much reference time buys the largest trace gap using only the three shrinking arcs? {#ou-direct-broken-small-reference-clock}

`MODEL` Keep the direct and broken routes at $p$ above, including their common reverse direct arc. Each candidate is traversed once. For the common reference, use only the three sides of the same triangle in either direction, with elapsed time $-K\log(\text{overlap})$ charged for each whole side. The frame passes continuously across the repetitions. One turn of the triangle has transport $H$ through angle $\theta=2\arctan(t^2)$ in magnitude and costs
$$
\tau=-4K\log a=8K\operatorname{artanh}(t^2),\qquad a=(1-t^2)/(1+t^2).
$$
Any based walk on these three sides reduces to $n$ turns after deleting adjacent backtracks. Each deletion preserves transport and removes positive time. The least reference time for winding $n$ is therefore $|n|\tau$, attained by repeating a turn in the indicated direction.

`ARGUED` With reference $H^n$, the two final transports are $H^n$ and $H^{n+1}$. For a reference budget $S$ the largest absolute trace gap is exactly
$$
G_t(S)=4\sin(\theta/2)\max_{0\le n\le\lfloor S/\tau\rfloor}
                 |\sin((n+\tfrac12)\theta)|.
$$
This follows by subtracting the two traces $1+2\cos(n\theta)$ and $1+2\cos((n+1)\theta)$. A negative winding has the same gap as the nonnegative winding $-n-1$, which costs less. The prefactor $4\sin(\theta/2)$ is also the ceiling for any common $SO(3)$ reference. In unit quaternion coordinates a trace is four times a squared inner product minus one. The difference of the two rank-one projectors for lifts of $I,H$ has nonzero eigenvalues $\pm\sin(\theta/2)$, as follows by restricting to their span. For $t=1/2$, three replay turns give the exact gap $80188/83521$, compared with $4/17$ at zero turns.

For fixed $S\ge0$, the mesh $\theta$ tends to zero and $\theta/\tau\to1/(4K)$. The sampled phases fill the limiting interval $[0,S/(4K)]$, giving
$$
\lim_{t\to0}\frac{G_t(S)}{4\sin(\theta/2)}
=\sin\!\left(\min\{S/(4K),\pi/2\}\right).
$$
The least limiting reference time for a fraction $0<f<1$ of the ceiling is $4K\arcsin f$. For all sufficiently small $t$, the first winding achieving that fraction is $\max(0,\lceil\arcsin(f)/\theta-1/2\rceil)$. The first quarter turn asymptotically costs $2\pi K$ and takes about $\pi/(4t^2)$ replays. Finite-scale attainment of the exact ceiling requires an integer $n$ with $(n+1/2)\theta=\pi/2\bmod\pi$. An arbitrary replay schedule retains a positive fraction along all sufficiently small scales precisely when its phases stay a positive distance from $\pi\mathbb Z$.

At fixed replay count $n\ge0$ the gap is asymptotic to $4(2n+1)t^4$. If $S(t)\to0$ and $S(t)/(Kt^2)\to\infty$, the optimal gap is asymptotic to $S(t)t^2/K$. A positive fixed budget yields a gap of order $t^2$ and the absolute trace error must still be less than half the actual gap for guaranteed discrimination. Counting whole sides matters to the clock bound. If arbitrary intermediate preparations are allowed and the clock restarts at each subdivision, splitting an arc of length $\ell$ into $M$ equal parts charges $-KM\log\cos(\ell/M)\to0$ while its total parallel transport stays the same.

### What does a fixed number of calls to the unknown route resolve? {#ou-unknown-route-call-budget}

`MODEL / ARGUED` Suppose each call traverses the same unknown route and closes it by the common direct return. A call costs $\tau$ and implements either $I$ or $H$. Keep the frame through $m$ successive calls, read one bit and reset before the next record. The direct route always succeeds and the broken route succeeds with probability $\cos^2(m\theta/2)$. For predetermined record lengths $m_i$ using at most $B$ calls, the optimal equal-prior error is exactly $\tfrac12\prod_i\cos^2(m_i\theta/2)$. When $B\theta\le\pi$, one record using the whole budget is optimal. Indeed $0\le\cos(x+y)\le\cos x\cos y$ for $x,y\ge0$ and $x+y\le\pi/2$, so successive records can be combined.

If $t\to0$ with available scalar time $B\tau\to S<\infty$, the optimal average error tends to
$$
 \frac12\cos^2\!\left(\min\!\left\{\frac{S}{8K},\frac{\pi}{2}\right\}\right).
$$
Since $\tau/\theta\to4K$, for $S\ge4\pi K$ the integer in $\{1,\ldots,B\}$ nearest $\pi/\theta$ yields a single record with error tending to zero. This is the critical scalar time for the ideal detector. At a finite rational preparation $0<t<1$, we have $e^{i\theta}=(1+it^2)/(1-it^2)\in\mathbb Q(i)$ and $0<\theta<\pi/2$. The only roots of unity in this field are $\pm1,\pm i$, so an exact half-turn is unattainable in any finite number of calls. The threshold describes the small-arc limit.

`MODEL / ARGUED` If each recorded bit flips independently with a fixed probability $0<\beta<1/2$, vanishing error requires and suffices that $B\tau\to\infty$. The direct failure probability is $\beta$, and the broken failure probability for a record of length $m$ is $\beta+(1-2\beta)\sin^2(m\theta/2)$. The relative entropy of the latter bit against the former is at most $(1-2\beta)^2\sin^4(m\theta/2)/[\beta(1-\beta)]$. Since $\sin^4 u\le u$ for $u\ge0$, the total relative entropy under any allocation is at most a constant times $B\theta$. Bounded scalar time thus precludes vanishing error. With diverging time, use the integer nearest $\pi/\theta$ for every record. Each costs asymptotically $4\pi K$ and their number can tend to infinity. The failure probabilities tend to $\beta$ and $1-\beta$, so the sample mean distinguishes the routes. These clock costs count traversal of the whole sides.

`MODEL / ARGUED` Another observation is possible if the same hidden route acts on $B$ jointly prepared two-level systems and their outputs can be measured together. Model one route by the identity channel and the other by conjugation with a spin lift $U$ of eigenphases $\pm\theta/2$. Changing the overall sign of the lift gives the same channel. Assume joint preparation in a calibrated eigenbasis and an optimal binary measurement. The cumulative transport time summed over the individual calls is $B\tau$. This specializes the unitary-channel discrimination result to the native corner angle. [Acín on distinguishing unitary operators](https://arxiv.org/abs/quant-ph/0102064)

Take equal priors. When $B\theta<\pi$, the eigenphases of $U^{\otimes B}$ lie in $[-B\theta/2,B\theta/2]$. The overlap of the two candidate pure outputs is a convex combination of these unit phases, so its modulus is at least $\cos(B\theta/2)$. An equal superposition of the two extreme eigenvectors attains the bound. For two pure outputs of overlap modulus $c$, the difference of their density matrices has nonzero eigenvalues $\pm\sqrt{1-c^2}$ when $c<1$. Their optimal average error is $(1-\sqrt{1-c^2})/2$. The optimal error for $B\theta<\pi$ is therefore $(1-\sin(B\theta/2))/2$.

Exactly orthogonal outputs become possible at $B_0=\lceil\pi/\theta\rceil$ calls. Put $v=B_0\theta/2$. The average of the two extreme unit phases is $\cos v\le0$. For even $B_0$ the central phase is zero and contributes $1$. For odd $B_0$ the two central phases $\pm\theta/2$ average to $\cos(\theta/2)>0$. Denote this positive contribution by $c_0$. Split a total weight $c_0/(c_0-\cos v)$ equally between the extreme phases, and assign the rest to the central terms. The weighted sum vanishes. Preparing the corresponding eigenvectors with amplitudes equal to the square roots of their weights realizes that sum as the overlap. A larger budget can use just these $B_0$ calls. For $t=1/2$, the angle is $2\arctan(1/4)$ and the minimum is seven calls. The cumulative clock cost $B_0\tau$ tends to $4\pi K$ in the small-arc limit.

`MODEL / ARGUED` How much time is required when the axis is known but angular calibration specifies an interval? Let the actual spin rotation per call be $a\theta$. Allow $a\in[-\lambda,\lambda]$ for the direct route and $a\in[1-\lambda,1+\lambda]$ for the broken route. The coefficient stays fixed throughout an experiment, and the discriminator knows the two intervals. When $\lambda\ge1/2$, the two intervals contain a common channel. For $0<\lambda<1/2$, both worst-case error probabilities tend to zero in the parallel joint measurement model exactly when $B\tau\to\infty$.

For sufficiency take the integer $m$ nearest $\pi/\theta$ as the number of calls per group. Prepare an equal superposition of the two extreme eigenvectors and project back onto the input. The failure probability is $\sin^2(ma\theta/2)$. As $t\to0$, the largest direct failure probability tends to $\sin^2(\pi\lambda/2)$ and the smallest broken failure probability to $\cos^2(\pi\lambda/2)$. They remain separated. Each group costs asymptotically $4\pi K$, so a diverging budget permits an increasing number of independent groups and a decision based on their sample frequency.

Conversely, assume $B\tau$ stays bounded on a subsequence. Purify the joint input, allowing an auxiliary system, and decompose it into eigenspaces of total spin along the known axis. Comparing the direct value $a=0$ to any broken value $a$, the overlap of the pure outputs takes the form
$$
 \chi_t(a)=\sum_{k=0}^B w_k e^{ia\theta(k-B/2)},\qquad w_k\ge0,\quad\sum_k w_k=1 .
$$
All frequencies lie in a fixed compact interval because $B\theta$ is bounded. Along a further subsequence their probability measures converge weakly to a probability measure with characteristic function $\chi$. It extends to an entire function and satisfies $\chi(0)=1$. If both worst-case errors vanished, the pure-state discrimination bound would force $\chi(a)=0$ throughout $[1-\lambda,1+\lambda]$. The identity theorem excludes this for a positive-length interval. The fixed width of the calibration range is essential to the diverging clock requirement.

`MODEL / ARGUED` Suppose the corner angle is known exactly but the observer has no calibrated axis. The direct return acts as the identity. The broken return rotates by the same angle $\theta$ about the same unknown oriented axis $n$ on every call. Allow at most $B$ parallel spin probes, an auxiliary system that bypasses the route, and a joint measurement. Require the instrument to report the direct route correctly with certainty. In this model the smallest worst-case probability of missing the broken route is
$$
 \begin{cases}
 \left[\dfrac{\sin((B+1)\theta/2)}{(B+1)\sin(\theta/2)}\right]^2, & B<B_* ,\\
 0, & B\ge B_* ,
 \end{cases}
 \qquad B_*=\left\lceil\frac{2\pi}{\theta}\right\rceil-1 .
$$

To see what information an arbitrary probe can carry, purify its state using the auxiliary system and let $\rho$ be its reduced state on the probes. The overlap between the two possible outputs is $z(n)=\operatorname{tr}(\rho U_n^{\otimes B})$. Any measurement accepting the input with certainty accepts the rotated output with probability at least $|z(n)|^2$. Average $z(n)$ over the unit sphere. In each spin-$j$ sector the averaged rotation is a scalar by rotational invariance. Its scalar is the normalized trace of the rotation,
$$
 f_j=\frac{1}{2j+1}\sum_{m=-j}^j e^{im\theta}
     =\frac{\sin((2j+1)\theta/2)}{(2j+1)\sin(\theta/2)} .
$$
The mean overlap is a convex combination of these scalars with weights equal to the probe's sector probabilities. For $B<B_*$ they are positive and decrease up to $j=B/2$, since $\sin x/x$ decreases on $(0,\pi)$. Some axis thus gives a miss probability at least $f_{B/2}^2$. A purification of the maximally mixed state in the largest spin sector has overlap $f_{B/2}$ for every axis. Projecting onto that input attains the bound.

At $B_*$ the largest spin sector has $f_{B_*/2}\le0$, while the smallest sector, of spin zero or one half, has $f_j>0$. Choose a mixture of their normalized identity states with weighted trace zero and purify it. The same input projection distinguishes the routes perfectly for every axis. Additional calls may be omitted. For $t=1/2$ the threshold is twelve calls. For $t\to0$ and $B\tau\to S$, the worst-case miss tends to $[\sin x/x]^2$ with $x=\min\{S/(8K),\pi\}$ and value one at $x=0$. A calibrated axis gives a limiting cumulative cost of $4\pi K$ for perfect discrimination. Uniform discrimination over all axes costs $8\pi K$ under the stated measurement assumptions.

`MODEL / ARGUED` Can the probes themselves supply the reference if every prepared spin must pass through the route? Keep the unknown common axis and the requirement that the direct route never gives a false alarm. Write $e_R(B)$ for the worst-case miss optimized with an auxiliary system, as above, and $e_P(B)$ for the optimum with only a pure joint input on the probes and a joint readout. For $B\ge2$,
$$
 e_R(B)\le e_P(B)\le e_R(B-2).
$$
The first inequality follows because a probe-only measurement is available in both experiments. For the second, take $k=\min\{B-2,B_*\}$ and use $N=k+2$ spins. The common rotation acts on each irreducible spin space and leaves its copy index fixed. Spin $j=N/2-r$ has multiplicity
$$
 M_N(j)=\binom Nr-\binom N{r-1}
       =\frac{2j+1}{N-r+1}\binom Nr .
$$
The difference counts states of spin projection $j$ after subtracting those already contributed by larger spins. Every spin sector needed for $k$ probes also occurs for $N$ probes with $1\le r\le\lfloor N/2\rfloor$. Here $\binom Nr\ge N$, so there are at least $2j+1$ copies. Within each such sector choose a pure state that pairs each of its $2j+1$ spin basis vectors with a different copy index, all with equal amplitude. For every axis its overlap after transport is the normalized trace $f_j$. A superposition of these states across sectors, with squared amplitudes equal to the optimal sector weights for $k$ probes, has the required weighted overlap. Projecting onto this input gives the upper bound.

Thus the first perfect probe-only experiment needs between $B_*$ and $B_*+2$ calls. At $t=1/2$ this gives twelve to fourteen calls. In the small-arc limit the extra two calls cost $2\tau\to0$. Squeezing between the two error curves gives the same limiting worst-case miss and the same $8\pi K$ cumulative transport threshold even when every spin traverses the route. Joint preparation and measurement of the spin and copy degrees of freedom are part of this model.

`MODEL / ARGUED` Now let the same hidden route act successively on a chosen spin. Allow known unitary controls between calls, an auxiliary system and a final joint measurement. The unknown axis stays fixed, the angle is known, and the direct route must be reported correctly with certainty. For $B\theta<\pi$ the optimal worst-case miss is $\cos^2(B\theta/2)$. It is zero starting at $m=\lceil\pi/\theta\rceil$ calls.

For the lower bound, compare the two pure circuit states after each call using the angle $d(\psi,\phi)=\arccos|\langle\psi\mid\phi\rangle|$. One use of $U_n$ moves any joint state through an angle of at most $\theta/2$, since its overlap with that state is a convex combination of $e^{\pm i\theta/2}$. Common controls preserve $d$. The triangle inequality therefore bounds the final separation by $B\theta/2$. The direct-acceptance effect contains the projector onto the direct output, which gives the claimed lower bound on the miss. It is attained below the threshold by applying every call to the same member of a maximally entangled pair. The overlap is $\operatorname{tr}(U_n^B)/2=\cos(B\theta/2)$ for every axis.

At $m$ calls add a pair in the spin singlet and a control qubit. Apply the first $m-2$ calls to the original target. In one coherent branch aim both remaining calls at that target. In the other branch aim one at each member of the singlet. Controlled swaps before and after ordinary calls implement this routing. The singlet is invariant under $U_n\otimes U_n$, so the overlaps of the branches with their direct outputs are respectively $a=\cos(m\theta/2)\le0$ and $b=\cos((m-2)\theta/2)>0$. Give the first branch squared amplitude $b/(b-a)$ and the other the remaining weight. The overall overlap vanishes at every axis. Each branch uses the same number of calls, so changing the sign of the spin lift multiplies the whole state by a common phase. For $t=1/2$ this sequential instrument needs seven calls. Its small-arc cumulative transport threshold is $4\pi K$. Applying this result to a particular gate code requires a realization of the controlled swaps and the joint readout.

`MODEL / ARGUED` A common oriented axis on all calls is an experimental assumption. To test its role, keep the angle $\theta$ fixed and allow the broken route's axis $n_j$ to vary arbitrarily from one call to the next. A direct return still acts as the identity. With arbitrary auxiliary systems and adaptive controls, and with zero false alarms on a direct return, the optimal worst-case miss in $B$ calls is
$$
 e(B)=\cos^{2B}(\theta/2)=(1+t^4)^{-B}.
$$

For the lower bound, average over a family of admissible histories. On each call choose either orientation of one fixed axis independently with equal probability. Write $c=\cos(\theta/2)$, $s=\sin(\theta/2)$ and $P=n\cdot\boldsymbol\sigma$ for the Pauli operator along that axis. Averaging the two conjugations by $cI\pm isP$ cancels their cross terms. The resulting channel mixes identity with weight $c^2$ and conjugation by $P$ with weight $s^2$. Across $B$ calls this mixture gives the all-identity history weight $c^{2B}$, including in an adaptive experiment. Unused calls may be routed through a disposable probe. On the all-identity history the instrument must report direct. At least one admissible orientation history therefore has miss probability at least $c^{2B}$.

For the upper bound use a fresh maximally entangled pair on each call and send one of its spins through the route. Project each output onto its input pair and report broken if any projection fails. Every axis gives the same per-call acceptance $|\operatorname{tr}(U_{n_j})/2|^2=c^2$, so the product attains the bound on every history. To attain a fixed miss at most $0<\delta<1$, the minimum number of calls is $\lceil\log(1/\delta)/\log(1+t^4)\rceil$. Its cumulative cost is asymptotic to $8K\log(1/\delta)/t^2$. Thus an uncontrolled reversal of the spin axis between traversals can change the small-arc clock law even when each traversal has the prescribed angle and scalar time.

`MODEL / ARGUED` The effect of a finite persistence time can also be measured in a single record. Send the same member of a maximally entangled pair through $B$ successive returns and then project onto the input. On the broken route, let the initial orientation along one fixed axis line be equally likely to have either sign. At each transition reverse that sign independently with probability $p$. Write $\varepsilon_j\in\{-1,1\}$ for the orientation on call $j$. The miss probability averaged over this model is $(1+u_B)/2$, where $u_B=\mathbb E\cos(\theta\sum_{j=1}^B\varepsilon_j)$. The two orientations give the recursion
$$
 u_0=1,\qquad u_1=\cos\theta,\qquad
 u_{b+2}=2(1-p)\cos\theta\,u_{b+1}-(1-2p)u_b .
$$
Indeed, to update the two conditional phase amplitudes, switch the sign with probability $p$, then multiply by $e^{i\theta}$ or $e^{-i\theta}$ according to the new sign. The transfer matrix has trace $2(1-p)\cos\theta$ and determinant $1-2p$.

Let $p/\theta\to\lambda\ge0$ and $B\theta\to x$. The transfer matrix is $I+\theta A+o(\theta)$, with diagonal entries $-\lambda\pm i$ and off-diagonal entries $\lambda$ in $A$. Its powers converge to $e^{xA}$. The sum of the limiting phase amplitudes solves $u''+2\lambda u'+u=0$ with $u(0)=1$ and $u'(0)=0$. For $0\le\lambda<1$, its first minimum occurs at $x=\pi/\sqrt{1-\lambda^2}$ and has value $-\exp(-\lambda\pi/\sqrt{1-\lambda^2})$. Each later trough has absolute value no greater. For $\lambda\ge1$ the solution decreases to zero. At $\lambda=1$ it is $(1+x)e^{-x}$. A finite budget $S$ permits $0\le x\le S/(4K)$ in the small-arc limit. Stop at the first minimum if it lies within the budget, and use the full budget otherwise. With a positive reversal rate on this scale, the average miss stays positive even at the optimal stopping length of this single-record instrument.

### Which hexagram reference maximizes both spinor readings? {#ou-direct-broken-finite-spinor-kernels}

`MODEL` Append the same reverse direct arc to the direct arc and the orthogonally broken route. In the oriented frame $(pi,pj,pk)$ at their base point, the two closed transports are the identity and the rotation through $-2\arctan(t^2)$ about the third axis, with $0<t<1$. Suppose a register records a spin lift of the transported frame. Its two possible inputs are $1$ and $u=(1-t^2 k)/\sqrt{1+t^4}$. Both kernels below are independent of the lift sign. The spatial paths share an endpoint. Recording the frame transport requires the additional measurement specified here. [Native paths and orientation](#ou-direct-broken-biased-trace)

`CODE` For unit inputs, §38.18 of *Quantum Geometry* implements the quaternion projective kernel $K_Q(q,r)=\langle q,r\rangle^2$ and the ray kernel $K_i(q,r)=(1+h(q)\cdot h(r))/2$, where $h(q)=qi\bar q$. Hold a single reference $r$ fixed and let $(\Delta_Q,\Delta_i)$ be the absolute differences between the respective readings on the two inputs. Prepare the reference separately from $1$ using any word in the 64 hexagram gates. Each left and right gate factor is a Hurwitz unit, so a word of any length yields either a signed coordinate unit or a unit with all four coordinates equal to $\pm1/2$. [§38.18 gate and kernel implementation](https://github.com/the-omega-institute/trureturing-books/blob/00e5dc897eccde0c18ccdc234f680cee24283632/books/quantum-geometry/viz/taiji-clifford-hopf-hexagram-fractran-sandbox/main.js)

`ARGUED` Put $x=t^2/(1+t^4)$ and $y=t^4/(1+t^4)$. The gap pair for every reference is bounded coordinatewise by one of the following two rows. A single gate attains each row.

| Reference address | $r$ | $h(r)$ | $\Delta_Q$ | $\Delta_i$ |
| --- | --- | --- | ---: | ---: |
| $1$ | $1$ | $i$ | $y$ | $y$ |
| $11$ | $(1-i-j+k)/2$ | $j$ | $x/2$ | $x$ |

Indeed, $h(u)=(1-2y)i-2xj$. The signed coordinate units have Hopf image $\pm i$, giving ray gap $y$. Their quaternion gap is $y$ for $\pm1,\pm k$ and zero for $\pm i,\pm j$. The remaining units have Hopf image $\pm j$ or $\pm k$, giving ray gap $x$ or zero, respectively. Writing $r=(r_0,r_1,r_2,r_3)$ gives quaternion gap $\left| (r_0-t^2r_3)^2/(1+t^4)-r_0^2\right|$. For half-integer coordinates $r_0^2=r_3^2=1/4$, leaving only a cross term of absolute value $x/2$.

The two separate maxima are therefore $\max(y,x/2)$ and $x$. Address $11$ attains both exactly when $t^2\le1/2$. Above that threshold the quaternion gap is maximized at address $1$ and the ray gap at address $11$, with no common maximizer. For example, at $t=3/4$ the two rows give $(81,81)/337$ and $(72,144)/337$. For a known $t$ and either scalar kernel alone, worst-case discrimination is possible precisely when the absolute error bound is strictly below half that kernel's maximal gap.

If any unit spinor can serve as the reference, the maximal gap for each kernel is $\sqrt y$. For the quaternion kernel this is the spectral radius of $uu^\mathsf{T}-e_0e_0^\mathsf{T}$, with $e_0=(1,0,0,0)$. Its restriction to $\operatorname{span}(e_0,u)$ has trace zero and determinant $-y$. For the ray kernel the maximal gap is $|h(u)-i|/2=\sqrt y$, attained by choosing a Hopf image along the difference vector. The native ray reference thus retains a fraction $1/\sqrt{1+t^4}$ of the continuous optimum. For the quaternion kernel the fraction is $\max(t^2,1/2)/\sqrt{1+t^4}$. It decreases up to $t^2=1/2$ and then increases, giving a sharp minimum of $1/\sqrt5$.

### Closing the two orders into a right rectangle {#ou-native-halfturn-rectangle-flux}

The same four corners support three different measurements. Compare the [ordered ternary completion](#ou-native-ternary-rectangle), the [clock over repeated laps](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-fixed-time), and the [arithmetic scan](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes).

`ARGUED` Take $w,x,y>0$ and $|wz|=xy$. Set $u=\arctan(x/w)$ and $v=\arctan(y/w)$. The two unit inputs are exactly $q_+=e^{iu}e^{jv}$ and $q_-=e^{jv}e^{iu}$, differing only in the sign of the $k$ component. Put $a=2u,b=2v$ with $0<a,b<\pi/2$. For either input, $C_i$ reverses $v$ and $C_j$ reverses $u$. Compare the route beginning with $C_i$ to the route beginning with $C_j$ and return along the latter in reverse. This traces the parameter rectangle $(u,v),(u,-v),(-u,-v),(-u,v),(u,v)$. The four edges are short great-circle arcs of successive lengths $b,a,b,a$ and meet at right angles. Both inputs have the same edge lengths, diagonal lengths and logarithmic times for these arcs.

For the same unit fiber direction $n$, the integral of $\langle q^{-1}dq,n\rangle$ is $n\cdot V_\pm$, where

$$
V_+=2a\sin b\,k,\qquad V_-=2b\sin a\,k .
$$

On the first input the vector-valued form is $(i\cos(2v)+k\sin(2v))\,du+j\,dv$. On the second it is $i\,du+(j\cos(2u)-k\sin(2u))\,dv$. Summing along the four sides gives the formulas. For $a\ne b$, strict decrease of $\sin x/x$ on this interval makes the two readings distinct for every observer with $n_k\ne0$. At $a=b$ the vector integrals coincide. For any $a,b$, a fiber direction in the $i,j$ plane gives zero integral. These comparisons use lifted real integrals. A circle-valued phase identifies readings separated by a whole number of turns.

<a id="ou-native-invariant-frame-rectangle"></a>[Can the native rectangle distinguish the two transported frames?](appendix-a-cayley-label-information.md#ou-cayley-invariant-frame-rectangle).

### Timing a corner at native Hurwitz rays {#ou-clock-native-ray-corners}

`MODEL` Let each native gate endpoint be joined to the preceding endpoint by a shortest projective arc, traverse all legs at the same constant speed $v>0$, and start at any of the twelve Hurwitz rays. Compare a two-leg route with a single arc to its actual final ray. Every native endpoint can be reached in one gate. For example, starting at $[1]$, addresses 6 and 1 pass through $[i]$ and end at $[k]$, while address 10 reaches $[k]$ directly. Later gates applied to the common endpoint yield the same ray. The elapsed times are $\pi/v$ for the two legs and $\pi/(2v)$ for the direct arc. The standalone replay on the strict OmegaInit/OmegaMath backend at trureturing revision `3c2b40898227cb21e1bb59aaa3060dec83c488d8` checks the private integer statements `same_end` and `three_orthogonal` for these addresses. Both printed axiom closures are empty. [Quaternion identities and gate addresses](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7303217924)

`CERT` At every native start, 960 of the 4,096 ordered pairs of gate addresses have the same time as the direct arc. Each of these has a stationary leg. The twelve rays form three orthonormal bases, with absolute overlap $1/2$ between bases, so every positive leg has length at least $\pi/3$ while every shortest direct arc has length at most $\pi/2$. The smallest excess among routes with two positive legs is $\pi/(6v)$. Precisely 384 ordered pairs turn through a right angle; each has excess $\pi/(2v)$. Indeed, for signed unit lifts $a,b,c$, put $h=a\cdot b,k=b\cdot c,g=a\cdot c$. At a nonstationary junction the squared tangent cosine is $(g-hk)^2/((1-h^2)(1-k^2))$. If both legs have length $\pi/3$, then $|hk|=1/4$ and $g\in\{0,\pm1/2,\pm1\}$. If either is orthogonal, a right turn requires $g=0$, placing all three distinct rays in the same orthonormal basis. The possible squared tangent cosines are $0,1/9,1/3,1$. Thus an angle-only detector with equal bounded error on the two alternatives can distinguish every right and non-right corner for errors strictly below $\tfrac12\arcsin(1/3)$; at equality a midpoint report is shared.

`ARGUED` For two successive blocks of $d\ge1$ letters in the product Haar word law, time each complete block by its shortest endpoint arc. One gate assigns each ray in the starting basis probability $1/8$, and each ray outside it probability $1/16$. The basis transition matrix has diagonal $1/2$ and off-diagonal $1/4$, giving $A_d=(1+2\cdot4^{-d})/12$ at each individual ray in the starting basis. The right-corner probability is $6A_d^2$, and the equal-time probability is $2A_d-A_d^2$. For the six-prime word sampled uniformly from positive zeta ordinates $0<\gamma\le T$ with analytic multiplicity, take the two halves of the word at harmonics $2^0,\ldots,2^{2d-1}$. The imported critical-line theorem [@thm-ou-ch03-imported-rh] and the individual-word estimate give these probabilities with relative error $O(4^d/\log T)$ when $\log T\ge C4^d$. This calculation uses consecutive blocks in the sampled word. [Exact enumeration](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7303217924) · [Individual word frequencies](ch03-s04-s16-individual-gate-word-frequencies.md)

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

Suppose the observer can distinguish a single directed pointer only up to a native tetrahedral rotation. Can the two routes still be told apart? Keep the two equal orthogonal legs, and choose a positive zero ordinate $\gamma$. Put $n=2\gamma$ and $a=2\arctan(1/n)$. Take the increments $g=\cos a+i\sin a$ and $h=\cos a+j\sin a$. For Levi-Civita transport on the round sphere, the direct and broken frames at their common endpoint differ by a rotation through $\Phi=2\arctan(1/n^2)$. In left coordinates at the endpoint its axis lies along $h^{-1}k=-i\sin a+k\cos a$. Exactly 24 directed initial pointers land in the same native orbit along both routes. Choose the pointer that the direct arc sends to $j$. It is perpendicular to the rotation axis, and of its six native equivalents $j$ is still closest to the broken-route reading. Thus the greatest observable angular separation between orbits equals $\Phi$. At the first positive zero it is about $0.00250262$ radians, while the logarithmic clocks agree exactly. At finite angular resolution, a small cap of indistinguishable directions surrounds each exact coincidence. At the first zero, as the tolerance rises from zero to about $0.00017661$ radians, the caps from the identity frame and the half turn about $k$ are the first to touch. Together all the caps then cover about $0.24933\%$ of the sphere. [Cap areas and the first contact threshold](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7364269371) [Orbit criterion, count of 24 directions and reproducible examples](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7364169807)

At any fixed triangle in this family, finite resolution can still produce a false match. Take convergents $j/m$ to $d/a$ and put $\lambda=m\pi/a$. Transport on each leg now acts by a real quaternion in left coordinates, while the direct transport has trace defect $4\sin^2(m\pi d/a)\leq4\pi^2/m^2$. At every positive tolerance there are therefore connections with arbitrarily large curvature that pass this single-triangle test.

### Does finite testing determine flatness under all native gate symmetries? {#ou-native-finite-frame-symmetry}

The [finite-arc counterexample](appendix-a-native-gate-calibration-and-clocks.md#ou-app-native-finite-frame-symmetry) gives an analytic gate-invariant connection with arbitrarily large curvature.

### What do measurements throughout the sphere determine? {#ou-frame-spatial-curvature-control}

The [global curvature estimate](appendix-a-native-gate-calibration-and-clocks.md#ou-app-spatial-curvature-control) uses measurements of the in-plane response throughout the sphere.

### Recovering spatial variation from one calibrated plane {#ou-frame-horizontal-recovery}

The [signed recovery formula](appendix-a-native-gate-calibration-and-clocks.md#ou-app-horizontal-curvature-recovery) determines every nonconstant coefficient function from one calibrated plane at all basepoints.

[Zero-Spectrum Readouts and Prime Smoothing](ch03-s04-s09-zero-readouts-and-prime-smoothing.md).

- <a id="ou-native-right-frame-rh-clock"></a>[Can paired zeros detect transport on the rational triangle?](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-right-frame-rh-clock)
- <a id="ou-native-frame-phase-gram"></a>[What phase resolution survives as the arc shrinks?](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-frame-phase-gram)
- <a id="ou-index-covolume-route-comparison"></a>[Two-sided comparison of calibrated readings](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-index-covolume-route-comparison)
- <a id="ou-native-paired-harmonic-memory"></a>[Can separate clock readings tell whether two stages shared a zero ordinate?](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-paired-harmonic-memory)
- <a id="ou-native-proper-route-marginals"></a>[If every shorter subpath is calibrated, what freedom remains after concatenation?](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-proper-route-marginals)
- <a id="ou-rh-prime-smoothing-window"></a>[What does verified RH give for a smoothed prime remainder?](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-rh-prime-smoothing-window)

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

If the instrument keeps the label of each zero height, a question arises across scales. When a change of frame can match the readings at every sampled scale, can one calibration serve the whole interval? In this `MODEL`, the distinct positive zero heights give the scales $t_j=1/(2\gamma_j)$. The two arms share a phase reference. Within each batch, up to six copies of the relative spin rotation share a uniformly drawn tetrahedral right gate. Each probe can have its own spin polarization and recombination phase. At a single scale the collection of port distributions determines the spin rotation up to tetrahedral conjugation. Suppose the four coordinates of each preparation are real analytic on one open interval containing $0$ and every $t_j$. If all port distributions agree at each height, one of the twelve tetrahedral rotations must align the preparations at infinitely many distinct heights. Their scales tend to $0$, so the identity theorem for real analytic functions extends this one calibration throughout the interval. [Single-scale identification with six probes](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7274649547)

How much can the two preparations differ if the measured distributions are only approximately equal? The first two scales are about $0.03537$ and $0.02378$. Between them choose $c=0.03$, set $h(t)=(t/c)^2\epsilon^2/((t-c)^2+\epsilon^2)$, and prepare the unit spin rotation $(1-h^2,2h,0,0)/(1+h^2)$ about a fixed axis. Its value and first derivative at zero scale agree with those of the identity preparation. Every sampled scale satisfies $|t_j-c|>1/200$. With $\epsilon=10^{-8}$, the total variation distance between the two output laws is less than $1.3\times10^{-21}$ for any six preset probes at any sampled height. At $c$, however, the scalar part of the spin rotation vanishes. Calibrate all six recombination phases to the bright port of the identity preparation. It gives six bright outcomes with probability one, while the other preparation gives them with probability $1/64$. Even for rational responses of degree four, the common calibration obtained from exact data can thus be highly sensitive to sampling error. [Error bound across all zero heights and a reading inside the gap](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7275078292)

## G.3.2 Gate words and closed loops at fixed elapsed time {#calibration-ou-native-clock-loops}

`MODEL` Start at the signed unit spinor $1$. Join consecutive gate vertices by the shortest arcs of the round unit $S^3$, let each address take time $\tau>0$, and transport a tangent frame by the Levi-Civita connection along each arc. `ARGUED` Two words of two addresses already give the same final gate on every input and different transported frames at this preparation. In execution order take $W_+=(210,33)$ and $W_-=(39,14)$. Multiplying the left and right rotors in each word gives the same ordered pair $((1+i+j-k)/2,(1-i-j-k)/2)$, exactly the pair of address $6$. Their spinor vertices are $1\to k\to i$ and $1\to-k\to i$. Each path turns through a right angle, has length $\pi$, and takes $2\tau$. The endpoint overlap on each leg is zero, at which the logarithmic overlap clock diverges. For a single address with signs $\alpha,\beta$ the real part at this input is $(1+\alpha\cdot\beta)/4\ge-1/2$. Thus each single-address endpoint specifies a unique shortest arc, constant when the endpoint is $1$. Two is the shortest common word length exhibiting this transport ambiguity.

On a quarter circle from unit $x$ to perpendicular unit $y$, parallel transport sends $y$ to $-x$ and fixes tangent vectors perpendicular to both. For the input tangent basis $(i,j,k)$, the final frames along $W_+,W_-$ are therefore $(-k,j,-1)$ and $(k,j,1)$, where $1$ is a tangent direction at the endpoint $i$. The relative rotation at $i$ is a half-turn about $j$. Address $6$ alone transports the basis to $(-1,j,k)$. Waiting for $\tau$ at the start before executing $6$ matches the two instruction times with one moving arc. Its transported frame differs from each broken-route frame by a quarter turn.

For the Hopf map $H(q)=qi\bar q$, both words report $(i,-i,i)$ at the three gate vertices. At the midpoint of the first arc, $(1\pm k)/\sqrt2$ reports $\pm j$. At the midpoint of the second, $(i\pm k)/\sqrt2$ reports $\pm k$. Each projected route consists of two semicircles on the unit $S^2$. Along the first, spherical parallel transport sends $j$ to $-j$ and fixes $k$ for either sign. Along the second it fixes $j$ and sends $k$ to $-k$. The two closed Hopf routes consequently give the same half-turn on $T_iS^2$, even though the signed spinor paths give different maps on $T_1S^3$. [The bilateral gate alphabet and address convention](https://github.com/the-omega-institute/trureturing-books/blob/3e45b3cc242f0f2c425424298b18f21aeb958d8f/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-4)

A second pair lies inside the finite domain of the logarithmic clock. `ARGUED` Execute $(7,66)$ or $(13,42)$ from $1$. Both implement address $3$ on all inputs. In coordinates $(1,i,j,k)$ the two middle vertices are $(1,-1,1,-1)/2$ and $(1,1,-1,-1)/2$, and the common endpoint is $(1,1,1,-1)/2$. In each triangle all three pairwise inner products are $1/2$. Each moving route has length $2\pi/3$ and elapsed logarithmic time $2K\log 2$, and each interior corner has cosine $1/3$ by the spherical cosine rule. For each successive pair of vertices $x,y$, parallel transport of a tangent vector $v$ is $P_{xy}v=v-(v\cdot y)(x+y)/(1+x\cdot y)$. Applying the formula twice sends $i$ to $(-1,15,-7,7)/18$ and $(-11,13,3,5)/18$, respectively. Extending the calculation to $(i,j,k)$ gives $\sum_{v=i,j,k} P_+v\cdot P_-v=175/81$, so the relative rotation has cosine $47/81$. This equal-time example has acute sides and an explicitly nonorthogonal corner.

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

## G.3.3 Right-angle continuity at the joins {#calibration-ou-native-right-junctions}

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

## G.3.4 Geometric phase under changes of orientation {#calibration-ou-right-loop-orientations}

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

Here the placements include changes of the basepoint and of the tangent frame. Thus equality of one observed phase is possible for every such connection, while some placement has a detectable relative phase at the very same positive leg lengths and elapsed time. With only two calibrated frames available, the reading also depends on how the projected vertices are joined.

Hand derivation. An instrument that saves only the three Hopf vertices changes the phase if it reconnects them by shortest arcs on the base sphere. Prepare a right-corner loop on the spinor sphere using the bilateral hexagram gates in Section 38.18.3 of Quantum Geometry. Take $99/100\le s<1$, with $A>B>0$, $A^2+B^2=1$, $AB=s/(2+s)$, $r^2=(1-s)(2+s)/2$, and $w=\sqrt{1-r^2}$. Start at $w+r(Ai+Bj)$. Gates $30030,14,33$ take it to $w+r(Aj+Bk)$ and $w+r(-Bi+Ak)$, then back to the start. Use short great-circle arcs between successive vertices. The endpoint inner products are $s,s,s^2$, so the first two edges meet at a right angle, and the three lengths are $a,a,c$, with $a=\arccos s$ and $c=\arccos(s^2)$.

Right multiply the whole loop by $g=(1+i+j+k)/2$ or $\bar g$. The fixed laboratory map $H_i(q)=qi\bar q$ then sees the original loop through $H_j(q)=qj\bar q$ or $H_k(q)=qk\bar q$, respectively. Right multiplication preserves round arclength. In the static product spacetime $-dt^2+g_{\rm round}$ with light speed one, a common constant speed $0<v<1$ gives both preparations coordinate time $T=(2a+c)/v$ and proper time $T\sqrt{1-v^2}$. Base-sphere angles are a separate reading. For $s=0.99$, the endpoints of the first edge subtend about $0.238918$ and $0.276611$ radians in the respective projections.

On a spinor edge from $x$ to $y$ of length $\theta$, put $b=n\cdot\operatorname{Im}(\bar x y)/\sin\theta$, with $n=j$ or $k$. The standard Hopf connection has constant body component $b$ there, so the horizontal lift of the actual projection arrives at $y$ with additional phase $-b\theta$. For a short arc on the base, right multiply $\bar x y$ by $\exp(-n\eta)$, where $\eta=\arctan(b\tan\theta)$. This removes its $n$ component. The resulting short spinor arc is horizontal and projects to the short arc on the base. The fiber spinors for the actual and reconnected loops are $e^{i\phi_n}$ and $e^{i\widehat\phi_n}$, with phase difference

$$
C_n=\phi_n-\widehat\phi_n
=\sum_{\rm edges}\bigl[\arctan(b\tan\theta)-b\theta\bigr].
$$

Each edge contributes $(b-b^3)\theta^3/3$ to leading order. The derivative with respect to $\theta$ is $b(1-b^2)\tan^2\theta/(1+b^2\tan^2\theta)$, yielding $|C_n|\le (2/(9\sqrt3))\sum_{\rm edges}\theta^3(\tan\theta/\theta)^2$. For this three-gate circuit, $C_k-C_j=-(\sqrt5/6)a^3+O(a^4)$. The three first-order body displacements projected onto $j$ and $k$ give cyclic permutations of the same entries, so their sums of cubes cancel. The longer return edge leaves this cubic term in the weighted linear sum.

At $s=0.99$ and $v=3/5$, the coordinate and proper times are about $0.804851$ and $0.643881$. The actual phases are about $0.006173451$ and $0.016579194$. The reconnected phases are about $0.005693099$ and $0.017071592$. Reconnecting the vertices overestimates the phase gap by about $0.000972750$ radians. Either phase reading separates the specified two preparations. With exact edge lengths and absolute errors of at most $\epsilon$ in the edge components $b$, the actual phase error is at most $(2a+c)\epsilon$. If each unit spinor vertex has chord error at most $\epsilon$, each complex overlap $\cos\theta+ib\sin\theta$ changes by at most $2\epsilon$, since unit quaternion multiplication preserves norm and the complex projection has norm one. Its modulus is at least $s^2$, so for $2\epsilon<s^2$ the reconnected phase error on the three edges is at most $3\arcsin(2\epsilon/s^2)$. The phase is invariant under frame changes preserving the connection and the orientation of the principal circle, so such passive changes cannot align the records. When the observation axis and connection are transported with the coordinates, right multiplication itself provides the alignment. With classical RH [@thm-ou-ch03-imported-rh] as input, a positive zero ordinate $\gamma\ge8$ can set the common scale through $a=2\arctan(1/(2\gamma))$. This fixes the leg angle, with the speed and connection specified by the experiment.

`ARGUED` A single small native loop can compare right trigram preparations by changing only the axis of the Hopf observation. Take the first three vertices $q_x=w+rx$ of the [native right-angle route](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-four-leg-native-gates), with $p=(A,B,0)$, $u=(0,A,B)$, $z=(-B,0,A)$ and $w=\sqrt{1-r^2}$. Take $A>B>0$, $A^2+B^2=1$, $AB=s/(2+s)$ and $r^2=(1-s)(2+s)/2$, where $s=\cos a$. Apply gates $30030,14,33$ in order to visit $p,u,z,p$. The three conjugating spinors multiply to $1$. The first two legs meet at a right angle at $q_u$ and have length $a$, and the short return arc has length $c=\arccos(\cos^2 a)$. Take a right trigram spinor $B_0$. Right multiplication of the path by $B_0$ still allows a native gate on each leg. Replace its right factor $R$ by $B_0^{-1}RB_0$. Leg lengths and the right angle are preserved. In the spacetime model $-dt^2+g_{\rm round}$ with light speed one and a common spatial speed $0<v<1$, every frame has coordinate time $(2a+c)/v$ and proper time $\sqrt{1-v^2}(2a+c)/v$.

The fixed-axis $i$ Hopf observation on the right-translated path agrees with observation along $n=B_0 i\bar B_0$ on the original path. The eight right trigrams give $n=\pm j,\pm k$, two per axis. Put $V=\oint\operatorname{Im}(\bar q\,dq)$. With the standard connection and a common complex phase reference, the fiber rotor is reported as $U_n=\exp(-i\,n\cdot V)$. On this loop, let $h_\theta=\theta/\sin\theta$. Each leg contributes $h_\theta\operatorname{Im}(\bar q_{\rm start}q_{\rm end})$ in body coordinates. The sum is

$$
V=wr(h_c-h_a)(p-z)-r^2\bigl[h_a(p\times u+u\times z)+h_c(z\times p)\bigr].
$$

For $99/100\le\cos a<1$, we have $V_k<V_j<0$. Write $\mu=AB$. The positive linear term of $V_j/r^2$ is at most $3/20$, using $h_c-h_a\le(\cos a)^{-2}-1\le3(1-\cos a)$, $r^2\ge1-\cos a$ and $B<1/2$. The remaining terms are at most $(11/10)(1/3+1/5)-4/5$, using $1\le h_a\le h_c<11/10$, $B^2<1/5$ and $A^2>4/5$. The component difference is $wr(h_c-h_a)(A+B)+r^2[h_a(1+2\mu)-h_c]>0$ because $\mu\ge99/299$. Also $|V|\le 2a+c<7/12$, so the four phases are distinct. Their minimum chord distance is $2\sin(\delta/2)$, where $\delta=\min(2|V_j|,V_j-V_k)$. As the loop shrinks, $r^2/a^2\to3/4$, $A^2-B^2\to\sqrt5/3$ and $h_c-h_a=O(a^2)$. Thus $(V_j,V_k)/a^2$ tends to $-(\sqrt5-1,\sqrt5+1)/4$, and the minimum chord distance divided by $a^2$ tends to $1/2$. Complex readout error strictly below half the minimum distance guarantees identification of the observed axis. At half the distance, the midpoint between the closest phases can be produced by either preparation.

The two right trigrams for the same oriented axis differ by a constant rotation in the right fiber. The complex phase difference between distinct axes rules out a passive change of frame that preserves the connection and fiber orientation. A real-part reading identifies $n$ with $-n$, and a loop scanned over continuous axes still measures only one projection $n\cdot V$ per axis. With the first positive zero ordinate $\gamma_1$ setting $a=2\arctan(1/(2\gamma_1))$, the coordinate and proper times at $v=3/5$ are about $0.40234$ and $0.32187$, and the minimum phase chord distance is about $0.002558$. The classical critical-line theorem gives real part $1/2$ for each nontrivial zero, so the centered spectral exponential is a unit phase. Reading at real delay $-(n\cdot V)/\gamma_1$ on the paired ordinates $\pm\gamma_1$ gives $U_n$ and its conjugate. This calibration from geometric phase to delay is part of the model. [@thm-ou-ch03-imported-rh]

## G.3.5 Curvature from circular paths {#calibration-ou-hat-curvature-inversion}

`ARGUED` A finite loop can also test which spatial variations of a Hopf connection an observer can identify. Allow the gate-$30$ circuit at input $1$ and continuously adjustable left frame translations. Its great circle is $q(u)=e^{u v}$ with $v=(i+j+k)/\sqrt3$ and $0\leq u\leq2\pi$. The projected direction rotates about $v$ through angle $2u$ at constant height $c=1/\sqrt3$. It traces the positively oriented boundary of the cap twice. For curvature $-\kappa\omega/2$, the horizontal phase is therefore $\exp(iM_c\kappa(p))$, where the cap center is $p$ and $M_c\kappa(p)=\int_{p\cdot n\geq c}\kappa(n)\,d\omega(n)$. For the reference connection the directly computed lift integral $2\pi/\sqrt3$ and the double-cap flux $-2\pi(1-1/\sqrt3)$ differ by one full turn. If the circle phase is known continuously over all cap centers, its real lift is unique after fixing its mean to $2\pi(1-c)$, since the center sphere is simply connected and the curvature multiplier has mean one.

More generally take a double traversal of a circular latitude with a prescribed $-1<c<1$ and scan its center. On a spherical harmonic of degree $\ell$, the cap integral multiplies that component by $2\pi\int_c^1P_\ell(u)\,du$; this follows by rotation symmetry and evaluating a zonal harmonic about its pole. Here $P_\ell$ is the Legendre polynomial. For $\ell\geq1$ integration of its differential equation gives $(1-c^2)P'_\ell(c)/[\ell(\ell+1)]$ for the integral without $2\pi$. Consequently a harmonic is invisible precisely when $P'_\ell(c)=0$. At a hemisphere all positive even degrees disappear: an arbitrarily small multiple of $P_2(n\cdot i)$ added to the unit multiplier gives the same phases at every center. The native height $1/\sqrt3$ sees this mode. Outside a countable set of heights all degree multipliers are nonzero, so one exact continuous scan determines a smooth curvature and hence the connection up to gauge. This statement uses additional frame and latitude controls for the general scan. [NIST spherical harmonic addition formula](https://dlmf.nist.gov/14.30#E9)

Use the native cap height $h=1/\sqrt3$ and the cap-phase formula above at four centers $e_3,e_1,u_+,u_-$, where $e_1,e_3$ are orthogonal unit vectors and $u_\pm=(5e_3\pm2e_1)/\sqrt{29}$. For this example take the curvature multiplier to be $\kappa(n)=1+Q(n)+aP_4(n\cdot e_3)$, with an unknown degree-two spherical harmonic $Q$ and $a$ equal to $0$ or $1/4$. Write the directly observed circle phase as $Z(p)=\exp(iM_h\kappa(p))$. The product $Z(e_3)^{50}Z(e_1)^8/[Z(u_+)Z(u_-)]^{29}$ cancels the constant and quadratic terms. Its principal arguments for the two preparations are $0$ and $-875\pi/(1044\sqrt3)$, respectively. If each of the four readings has angular error at most $\varepsilon$ radians along the shortest arc, the product has angular error at most $116\varepsilon$. The product error arcs for the two preparations are disjoint when $\varepsilon<875\pi/(242208\sqrt3)$. [NIST spherical harmonic addition formula](https://dlmf.nist.gov/14.30#E9)

Exact recovery from a cap scan has a measurable noise cost. Subtract the known mean-curvature signal and write $f=\kappa-1$. Allow all cap heights as well as all centers and observe the real lifts $M_cf$. On scan data use squared norm $\int_{-1}^1\|M_cf\|_{L^2(S^2)}^2\,dc/(1-c^2)$. It is finite for smooth mean-zero curvature because both limiting caps have zero signal. On each harmonic degree $\ell\geq1$ the scan multiplies the input norm by the exact factor

$$
\sigma_\ell=2\pi\sqrt{\frac{2}{\ell(\ell+1)(2\ell+1)}}.
$$

To obtain it, square the preceding cap multiplier and integrate in $c$. Integration by parts in the Legendre equation gives $\int_{-1}^1(1-c^2)P'_\ell(c)^2dc=2\ell(\ell+1)/(2\ell+1)$. Thus the inverse on degrees up to $D\geq1$ has sharp norm $1/\sigma_D$, growing as $D^{3/2}$. This amplification concerns recovery from additive errors in the lifted, weighted scan data.

There is also a finite-band distinction between one latitude and two. A hemisphere sees every odd degree because $P'_\ell(0)\ne0$ for odd $\ell$. For each positive even degree the derivative at $c=0$ of the multiplier $2\pi\int_c^1P_\ell$ equals $-2\pi P_\ell(0)\ne0$. Consequently for any fixed cutoff $D\geq2$, adding a second height $c=\epsilon$ with sufficiently small $|\epsilon|>0$ identifies every degree up to $D$. With the two lifted scans given equal weight, the inverse norm is of order $1/|\epsilon|$ as $\epsilon\to0$ for fixed $D$. Resolving the degeneracy by moving the latitude only slightly makes the new information correspondingly sensitive to error.

<a id="calibration-ou-right-spectral-orientations"></a>[Signed zero readings under frame rotation](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-calibration-ou-right-spectral-orientations)

Continue with [the spherical clock law](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-positive-right-clock).

- <a id="ou-labeled-gate-spinor-readout"></a>[Spinor Readout with Labeled Gates](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-labeled-gate-spinor-readout)
- <a id="ou-three-common-calibrations"></a>[Three Calibrated Frames for Squared Readings](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-three-common-calibrations)
- <a id="ou-three-common-frames-near-identity"></a>[Error amplification near the identity](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-common-frames-near-identity)
