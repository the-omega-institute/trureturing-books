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

### Can the nineteen-site shell realize equal clock readings with shortest lifts? {#ou-fixed-shell-log-clock-gap}

Use the [nineteen-site shell of Chapter One](ch01-behrend-shell-and-frequencies.md#def-ou-ch01-behrend-shell), with squared radius $R=867$, retaining edges of squared chord length at most $804$. On each edge choose the shortest rotor generating the spherical rotation, take its spinor angle $\alpha$ to be half the central angle, and use the clock $T(\alpha)=-K\log\cos\alpha$ with $K>0$. For the direct route $AC$ and the broken route $ABC$ on a retained triangle, let $x,y,z$ be the squared chord lengths of $AB,BC,AC$ in that order. No triple gives equal clock readings under this prescription.

`ARGUED` The half-angle identity $\cos^2\alpha=1-x/(4R)$ gives

$$
\frac{T_{AB}+T_{BC}-T_{AC}}{K}=-\frac12\log r,\qquad
r=\frac{(4R-x)(4R-y)}{4R(4R-z)}.
$$

If $r=1$, then $4R(x+y-z)=xy$, so $3\cdot17^2$ divides $xy$. The only retained squared chords divisible by $17$ are $68,136,544$. Each contains a single factor of $17$ and none is divisible by $3$. Each chord would therefore have to supply one factor of $17$, leaving the product without a factor of $3$. The same divisibility obstruction rules out a right angle at $B$ on the spherical shell triangle, whose condition is $2R(x+y-z)=xy$.

`CERT` Exact comparison gives the size of the gap. Enumerate all triples of shell vertices and retain the $529$ whose three edges satisfy the chord bound. Taking each vertex as the middle site gives $1587$ comparisons. The least value of $\max(r,1/r)$ for the rational numbers above is $868/867$, attained in $6$ cases. The least absolute clock discrepancy is therefore $(K/2)\log(868/867)$. One witness is $A=(1,5,29), B=(13,13,23), C=(17,7,23)$ with $(x,y,z)=(244,52,296)$. This quantifies the restriction imposed by the fixed discrete shell, shortest lifts and the chosen timing law.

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

**How short an arc can clock drift hide? (Model, hand derivation, ARGUED.)** In the equal-leg right corner above, write $u$ for the length of each leg. Vary it continuously from zero to $A<\pi/2$. The direct arc has length $2\arcsin(\sin u/\sqrt2)$. Put $x(u)=2u-2\arcsin(\sin u/\sqrt2)$. An angular clock taking time $\alpha>0$ per radian gives a route gap of $\alpha x(u)$ before drift. The logarithmic clock gives equal route times. Suppose we observe the absolute time gap. Allow each clock its own arbitrary constant offset and a gap error with Lipschitz constant $\kappa$ in $u$, measured in time per radian. Assume the allowed time interval accommodates the extremizing profiles.

The closest the two models can come over the scan, in maximum absolute difference between their gap readings, is $D=\tfrac14\int_0^A(\alpha x'(u)-2\kappa)_+\,du$. Since $x'$ increases, the positive contribution comes from a final interval. Read at its start, where half its integral has accumulated, and at its end. Two of the three signed angular gaps have the same weak sign. The excess change between them forces a difference of at least $D$ at one reading. Splitting the angular slope equally while it is below the combined drift limit, then using the full drift allowance on each side and choosing offsets at the halfway point, attains the bound. At the critical drift $\kappa=\alpha(2-\sqrt2)/2$ the linear term vanishes, leaving $D=\alpha\sqrt2 A^3/48+O(\alpha A^5)$. Independently bounded errors in each absolute gap must be strictly below $D/2$ to guarantee separation.

For example, take $\alpha=1/2$ and $A=0.01$ radians. The critical per-reading error threshold is approximately $7.366\times10^{-9}$. At each aperture each route has one fixed shift, $u_1$ or $u_2$. Both lie in the known positive interval $[b-H,b]$ with $H=0.012$, and they may coincide. Use the same law $U\sim p\delta_{u_1}+(1-p)\delta_{u_2}$ for all three window readings at that aperture, with $p\in[1/4,3/4]$. A smoothed prime-power window of half-width $e=1/10$ and taper parameter $d=1/25$, centered at $s(t)=\log2-e-d+t$, isolates the prime $2$. Let $Y(s)$ be the population mean of the original window, $w_2=\log2/\sqrt2$ and $C_d=1-\cos(2d)$. The normalized reading satisfies $Q(t)=C_dY(s(t))/w_2=\mathbb E\sin^2((t-U)_+)$. The settings $t=b+d/3,b+2d/3$ determine $m=\mathbb E e^{2iU}$. The third setting uses the representative of its half-argument in the known interval. With truncated data, choose the half-argument representative modulo $\pi$ nearest the interval midpoint, then project back to the interval and include this center displacement in the error.

Take the smooth population terms and retained oscillatory factors as exact. The taper transform is $8\sin(et)(\cos(dt)-\cos(2d))/(C_d\,t(4-t^2))$, with removable values filled in by continuity. The RH resolvent gives $\sum_{\gamma>T}\gamma^{-2}\le2\sum_{\gamma>0}(\gamma^2+T^2)^{-1}\le(3/T+\tfrac12\log T)/T$ at the stated height, counting multiplicities. Applying the factor $C_d/w_2$ to the paired Fourier tail gives the single-reading bound $32(3/T+\tfrac12\log T)/(w_2(T^2-4))$. Propagate this bound through the first two readings and the third center, then use a mass estimate clipped to $[1/4,3/4]$ to recover the difference of the two shifts. Coincident shifts have gap zero. At $T=44\,398\,609\,235$ the uniform bound on the recovered gap error, including collisions, is below $7.3658245380\times10^{-9}$. The exact tolerance exceeds $7.3658245381\times10^{-9}$. [Drift bound and attaining clocks](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7284854134) · [Window readings and adaptive center](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7277659524) · [Propagation of mass and gap errors](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7278061574) · [Interval calculation of the spectral tail](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7284878225)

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

`ARGUED` When two arc lengths identify the connection parameter, what phase resolution does the instrument need? In the same unit-quaternion model, take a first arc of angular length $h$ along $i$, transport $j$ along it, then follow that direction through a fixed angle $0<b<\pi$. The endpoint is $e^{(1-\lambda)hi}e^{bj}e^{\lambda hi}$. Its signed $j,k$ components divided by $\sin b$ give the phase $(1-2\lambda)h$ modulo $2\pi$. Use first-leg lengths $h=a$ and $h=ra$, with $a,ra\in(0,\pi)$ and $r>0$. Allow an independent angular error of at most $\delta$ in each phase, measured by shortest circular distance.

For two candidate parameters put $x=a|\lambda-\lambda'|/\pi$. Fix an integer $N\ge1$ and consider gaps $1/2\le x\le N+1/2$. The first error radius at which two candidates in this gap band can give the same reported readings is
$$
\delta_N=\frac{\pi}{1+r}\min_{1\le n\le N}\|rn\|_{\mathbb Z},
$$
where $\|y\|_{\mathbb Z}$ is the distance to the nearest integer. The largest coordinate distance between the true phase records is $2\pi\max(\|x\|_{\mathbb Z},\|rx\|_{\mathbb Z})$. Choose nearest integers $n,m$ to $x,rx$, resolving endpoint ties so $1\le n\le N$. Then $|rn-m|\le(1+r)\max(\|x\|_{\mathbb Z},\|rx\|_{\mathbb Z})$. For equality, choose a minimizing $n$, take $m$ nearest to $rn$, and put $x=(n+m)/(1+r)$. The errors $x-n$ and $rx-m$ are opposites and $|x-n|\le1/[2(1+r)]$, so $x$ lies in the stated band. Each instrument can report the midpoint of the shorter arc between its two possible readings at exactly half the separation.

For $r=\sqrt2$ and $N=12$, checking $n=1,\ldots,12$ gives $n=12,m=17$. The radius is $\pi(17-12\sqrt2)/(1+\sqrt2)\approx0.0383064$ radians. Smaller errors distinguish every pair with a gap in this band. With no upper bound on the parameter gap, even an irrational ratio permits arbitrarily far apart parameters with arbitrarily close phase records. Among $0,r,\ldots,Nr$ modulo one, two of the $N+1$ points have circular spacing at most $1/(N+1)$. For irrational $r$, integer differences giving spacings tending to zero must be unbounded. This error model concerns phases read from signed frame components.

`MODEL` What can three readings resolve when they share an unmarked phase origin? Choose $0<h_1<h_2<h_3<\pi$ and read $(1-2\lambda)h_j+\chi$ modulo $2\pi$. The offset $\chi$ is fixed within one preparation. When fitting two candidate connections, each may have its own value of this unknown offset. Each reading also admits independent angular error up to $\delta$. Put $c=h_3-h_1$, $r=(h_2-h_1)/c$ and $x=c|\lambda-\lambda'|/\pi$. With only two settings, the same report can fit candidates whose phase differences across the baseline differ by a whole number of turns.

`ARGUED` With all three settings and $1/2\le x\le N+1/2$, the first error radius at which distinct candidates can produce identical reports is
$$
\delta_N=\frac{\pi}{2}\min_{1\le n\le N}\|rn\|_{\mathbb Z}.
$$
In turns, the three differences between the true records are $0,rx,x$ modulo one, up to a common translation. Let $W$ be the length in turns of the shortest circle arc covering those points. Centering this arc at zero gives maximum angular discrepancy $\pi W$, the smallest possible over common translations. Taking a midpoint between the two corresponding phases for each report gives single-reading error radius $\pi W/2$. If $W<1/2$, lift the covering arc to a real interval of length $W$ containing $0,x-n,rx-m$, with integers $n,m$ and $1\le n\le N$. The point $r(x-n)$ lies between $0$ and $x-n$, so $|rn-m|\le W$. For $W\ge1/2$ the same lower bound on $W$ by the minimum integer distance holds immediately. At a minimizing integer $x=n$, the differences at the outer settings coincide and the middle one lies exactly $\|rn\|_{\mathbb Z}$ turns away.

The prescribed gap band therefore determines how to choose the middle arc length. Among $0,r,\ldots,Nr$ on the unit circle the least pairwise distance is at most $1/(N+1)$, with equality exactly for equally spaced points. Taking $r=k/(N+1)$ with $1\le k\le N$ coprime to $N+1$ achieves the optimal radius $\pi/[2(N+1)]$, and accounts for every optimal choice. For $N=12$ and $r=5/13$ the radius is $\pi/26$. The first exact coincidence at a positive gap occurs outside the band at $x=13$. This bound uses one shared phase origin for all three settings in a preparation.

`MODEL` What can two opposite preparations at one arc length recover if the phase origin drifts with length? A forward preparation gives $(1-2\lambda)h+\chi(h)$. Even a drift $\chi(h)=\alpha+\beta h$ permits any change of $\lambda$ to be absorbed into the slope $\beta$. Keep the same $j,k$ analyzer axes and the same second-leg angle $0<b<\pi$, and take the first leg through angle $h$ along $+i$ or $-i$. The two preparations share $\chi(h)$, which can drift freely between arc lengths. The quaternion endpoint formula gives the signed phases $\chi(h)\pm(1-2\lambda)h$. Dividing the forward phase factor by the reversed one cancels the origin and gives $e^{2\mathrm i(1-2\lambda)h}$.

`ARGUED` With circular angular error at most $\delta$ on each raw phase, the quotient phase can have error $2\delta$. If two ideal quotient phases have angular separation $L\le\pi$, the first radius at which the same pair of raw reports can fit both candidates is exactly $L/4$. The quotient separation gives the lower bound. To attain it, target the midpoint of the shorter arc between the quotient phases. Split each candidate’s required correction equally and oppositely between its two raw phases, then align the pairs with their respective common origins. For the flat transports $\lambda=0,1$, both quotients equal $-1$ at $h=\pi/2$. At $h=\pi/4$ they are antipodal and the raw phase ambiguity radius reaches $\pi/4$. Include the Levi-Civita choice $\lambda=1/2$ and the three ideal quotients are $e^{2\mathrm ih},1,e^{-2\mathrm ih}$. The least pairwise separation of three points on a circle is at most $2\pi/3$. Taking $h=\pi/3$ or $2\pi/3$ spaces them equally. Raw angular errors strictly below $\pi/6$ then distinguish all three transports. At equality two candidates can produce identical reports.

`ARGUED` As both arcs shrink, how large a difference reaches an instrument that reads the signed $j,k$ components directly? Allow each reported two-component vector to lie within Euclidean distance $\varepsilon$ of its ideal value. At second-leg angle $b$ the ideal readings lie on a circle of radius $\sin b$. If two transports have quotient phases separated by $L\in[0,\pi]$, the larger of the two raw angular gaps is at least $L/2$ after fitting the common origins. Splitting the discrepancy symmetrically attains this value. The corresponding chord has length $2\sin b\sin(L/4)$. At first overlap each instrument can report the midpoint of its chord, so the least disk radius permitting identical reports is $\sin b\sin(L/4)$.

Give both arcs the same angular length $u$. For $0<u\le\pi/3$ the least pairwise separation among the three quotient phases for $\lambda=0,1/2,1$ is exactly $2u$. The critical uncertainty for distinguishing all three is therefore
$$
\varepsilon_3(u)=\sin u\sin(u/2)\sim u^2/2 .
$$
For the two flat transports alone, $L=4u$ on $0<u\le\pi/4$, raising the critical uncertainty to $\varepsilon_2(u)=\sin^2 u\sim u^2$. Instrument resolution can thus account for identical reported frame components on very small arcs. Distinguishing all three transports with this experiment requires a two-component uncertainty radius strictly below $\sin u\sin(u/2)$.

`MODEL` How can a transport difference be resolved if the instrument’s phase origin moves between the two reversed preparations? Write $\theta=(1-2\lambda)h$ for the phase at first-leg length $h$. Both signed planar readings have radius $\sin b$. Allow the phase origins in the two preparations to differ by at most $\kappa$, with unknown mean origin. `ARGUED` If $L$ is the shortest angular separation between the ideal quotient phases $2\theta$ of two candidates, their raw planar error disks first allow identical reports at
$$
\varepsilon_*=\sin b\,\sin\!\left(\frac{(L-2\kappa)_+}{4}\right),\qquad (y)_+=\max(y,0).
$$
The quotient of either candidate can move by up to $\kappa$. Moving the two toward each other attains separation $(L-2\kappa)_+$. Fitting the mean origins and reporting the corresponding chord midpoints then attains the bound. For equal arcs $h=b=u\le\pi/3$, the least $L$ for the two flat transports and the Levi-Civita transport is $2u$. If $\kappa=cu$ with $0\le c<1$, the critical disk radius is asymptotic to $(1-c)u^2/2$. If $\kappa\ge u$, two candidates already permit identical ideal vector readings.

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

## Spinor Readout with Labeled Gates {#ou-labeled-gate-spinor-readout}

A labeled gate can turn the Clifford-torus split of §38.18 of *Quantum Geometry* into a probe of the hidden spinor. For a unit quaternion $q$ let $R_q$ act on imaginary quaternions by conjugation. The signed imbalance between the two solid tori is $2\kappa_+(q)-1=i\cdot R_q i$. A setting $q\mapsto a q\bar b$ gives the reading $(R_a^{-1}i)\cdot R_q(R_b^{-1}i)$. For a single hexagram each of the two probe axes runs independently through $\pm j,\pm k$. All single-gate settings therefore give the four entries of the transverse submatrix of $R_q$, with known signs. These readings leave a real ambiguity. The trigrams $u_{+++}$ and $u_{+--}$ have the same transverse submatrix and are distinct even up to sign.

If each setting may apply two labeled gates to a fresh copy of the same input, either probe axis can be any of $\pm i,\pm j,\pm k$. This follows by composing the inverse trigram axis permutations twice, with independent choices on the two sides. The signed readings can now recover all nine matrix entries and hence $q$ up to sign. For the preceding ambiguous pair, applying code $30030$ followed by $2310$ gives imbalances $+1$ and $-1$. Two gates per setting are sufficient and one per setting is insufficient for this detector. This experiment requires known gate labels, preparation of repeat copies, and measurement of the signed continuous imbalance. A separate experiment uses a probe spin and draws a gate address $(a,b)$ uniformly. Only the right trigram acts on this spin, by conjugation $R_b$. Measure along $i$, transport by $R_b$, then measure along a transverse axis $n$, discarding both signs. If the input is rotated by $R_b^{-1}$ before the first measurement, the final state averaged over gate labels retains half the polarization along $n$. Omitting the input rotation gives zero mean polarization. [Unread states, gate labels and reference spins](appendix-a-native-gate-calibration-and-clocks.md#ou-unread-spin-input-registration)

**Six fixed coordinate readings suffice and five leave a collision.** Each setting here applies two labeled gates to a fresh copy of the same spinor and reads one signed imbalance. After correcting the known sign, each setting reads an entry of $R_q$. Read the two columns indexed by $j,k$. Their cross product gives the column indexed by $i$ because $R_q$ preserves orientation. For a lower bound, any five settings omit at least four cells. Among four cells there must be two in different rows and columns. Indeed, a set with every pair sharing a row or column is contained in one row or one column. Complete the two omitted cells to a permutation matrix and choose signs on its three nonzero entries for determinant $+1$. Reversing the signs in those two omitted cells preserves the determinant and every recorded entry. These are two distinct rotations and therefore two distinguishable spinors when compared up to sign.

How many right-trigram rotations remain distinguishable if every reading carries the same unknown offset? Take two arcs of equal length and make successive spin measurements along two fixed orthogonal axes. Prepare the spin so that the first sign is equally likely to be positive or negative, independently of the gate label. Between measurements the right trigram acts by conjugation $R$. Known gates before and after it select a signed coordinate entry $c_j(R)$ as the correlation of the two signs. Each setting reports a clock expectation with bounded absolute error, written as $b+Kc_j(R)+e_j$, where the offset $b$ is common to all settings, the gain $K$ is known, and $|e_j|\le\eta$ at each setting. For two candidates $R,S$ put $d_j=c_j(R)-c_j(S)$. They can produce the same record exactly when $|K|(\max_j d_j-\min_j d_j)\le4\eta$. The best common offset for the differences $Kd_j$ is the midpoint of their range, leaving a maximum residual of half that range.

The 12 rotations generated by the right trigrams have three cyclic permutation patterns, each with four possible sign assignments. With every coordinate available in both probe orientations, the range of the differences is $2$ for different permutations and $4$ for different signs on the same permutation. Take the symmetric prime-power trace $P_v$ with Gaussian variance $v=1/64$. Use the prime address $t=\log 2$ and convert each arc length to a clock budget $h$ at the common speed. In the unbiased preparation above, each of the total increments $+2h$ and $-2h$ has probability $(1+c_j(R))/4$, and the remaining probability is at zero. The expected heat trace then gives $K=[P_v(t+2h)+P_v(t-2h)-2P_v(t)]/4$. Fix $\eta=10^{-3}$. For step budgets $1/128,1/256,1/512$, the magnitudes $|K|$ are approximately $0.00569304,0.00142823,0.00035737$. The largest subsets that can be distinguished without error therefore contain 12, 4 and 1 rotations, respectively. Restricting to the eight right rotations represented by the 64 native gates gives 8, 4 and 1. [Probe settings, interval calculations and the short-arc bound](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7277817259)

`MODEL` How many tag values must the experimenter retain to find which short-arc split each gate favors? In this preparation model, $g$ runs over the 64 bilateral gates, with right rotor $q_g=(1+xi+yj+zk)/2$ and $x,y,z=\pm1$. Gate $g$ has known total duration $0<S_g\le1/32$. The absolute difference between the two leg durations is drawn from at least two distinct values $d_\ell$ shared by every gate, with $0\le d_\ell<\min_g S_g$. The unknowns are the joint probabilities $p_{g\ell}$ of gate and split. Each gate has a known positive marginal probability. Conditional on $(g,\ell)$, measure an unbiased spin along $i$, transport it, and measure along a transverse axis $n$. A known channel $K_{\tau g}$ generates a tag $\tau$ from the gate, independently of the split and spin conditional on the gate. Every setting uses the same preparation and channel.

`ARGUED` Write $u_g=q_g i\bar q_g$ and let $Y_n(t)$ be the direct-minus-broken reading in one trial at position $t$ on the symmetric prime-power heat trace. The tag frequency $\pi_\tau=\Pr(\tau)=\sum_g K_{\tau g}\sum_\ell p_{g\ell}$ is determined by the channel and the known gate marginals. For $\pi_\tau>0$, multiply the conditional mean for tag $\tau$ by its frequency to obtain the joint curve $G_{\tau,n}(t)=\pi_\tau\,\mathbb E[Y_n(t)\mid\tau]$. Set $G_{\tau,n}(t)=0$ when $\pi_\tau=0$. Uniqueness of the short-arc convolution recovers the mass at each inner endpoint magnitude $d_\ell$ from the full joint curve. Combine the masses at $\pm d_\ell$, counting zero once. Negating this inner mass for each $(\tau,n)$ gives the vector $A p_{\cdot\ell}$, with $A_{(\tau,n),g}=K_{\tau g}(1-n\cdot u_g)/2$. The outer endpoints $S_g$ are separated from every $d_\ell$. Full column rank then recovers the preparation one column at a time. If $Az=0$ for some $z\ne0$, add a sufficiently small $\delta z$ to one column of a strictly positive preparation and subtract it from another. Every gate marginal and every reading is preserved. [Uniqueness for the signed short-arc heat trace](https://github.com/the-omega-institute/trureturing-books/issues/1671#issuecomment-7284871034)

`ARGUED` The 64 gates send $i$ to $\pm j,\pm k$, with 16 gates per direction. Measuring only along $j$ gives no opposite signs for the 16 gates ending at $j$. Even their full labels leave their split probabilities undetermined. With settings $j,-j$, each tag contributes at most two independent equations, so at least 32 tags are needed. Pair each gate ending at $\pm k$ with one ending at $\pm j$ to attain 32. Adding setting $k$ lowers the minimum to 22. Three gates with distinct transported directions can share a tag. Their endpoints are noncollinear, and these settings read the total mass and its two coordinate moments. Omit each of the four directions in turn to form five triples per omission, then pair the four remaining gates. Even with more transverse settings, each tag contributes at most these three moments, so 21 tags cannot suffice. This count assumes exact ensemble readings. [Tag construction and exact rational ranks](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7285046989)

`ARGUED` What does the rank calculation imply for an instrument with finite precision? Give each gate two known inner endpoint magnitudes $d_0<d_1$, and let $x_g$ be the joint probability of gate $g$ and $d_1$. On the prime-power heat trace with variance $v=192^{-2}$, read just the center $t=\log2$. Divide the joint curve value $G_{\tau,n}(t)$ by the prime-two peak height $H=\log2/\sqrt{4\pi v}$ and write $F(d)=[P_v(t+d)+P_v(t-d)]/(2H)$. On the allowed short-arc range, $F$ is strictly decreasing, so $\Delta=F(d_0)-F(d_1)>0$. From the normalized joint reading, subtract the known baseline in which every gate takes $d_0$, then divide by $\Delta$. In the 22-tag construction above, each tag group $B$ then reads $\sum_{g\in B}(1-n\cdot u_g)x_g/2$. At $d_0=0,\ d_1=1/192$, Arb interval bounds on the Gaussian tails other than the centered prime-two term give $|\Delta-(1-e^{-1/2})|<2\cdot10^{-800}$ (`CERT`). [Bounds for the full prime-power peak](https://github.com/the-omega-institute/trureturing-books/issues/1671#issuecomment-7284548887)

`ARGUED` For the 22 groups above, write $z_g$ for the difference in $x_g$ between two preparation tables. In each group put $C=\sum z_g$ and $(J,K)=\sum z_g u_g$. The difference in calibrated readings for that group is $(C-n_jJ-n_kK)/2$. Let $D$ be the largest absolute reading difference across groups and settings. With settings $\pm j,\pm k$, each group's maximum is exactly $(|C|+\max(|J|,|K|))/2$. For instance, in the $+j,+k,-k$ group the probability differences are $J,(C-J+K)/2,(C-J-K)/2$, giving $|z_g|\le2D$ for each gate. Choosing these three differences in the ratio $1:-1/2:-1/2$ gives equality even with all transverse axes available. Keeping only $j,-j,k$ raises the worst ratio to 4, attained in the $+j,-j,+k$ group with differences proportional to $1:1:-4$. Let $\eta$ bound the absolute error in each peak-normalized joint reading $G_{\tau,n}(t)/H$ before baseline subtraction and division by $\Delta$. If the same peak normalization gives an error bound $\eta_{\rm cond}$ for the conditional mean within a tag, multiplying by the known $\pi_\tau$ gives a joint reading error of at most $\pi_\tau\eta_{\rm cond}$ for that tag. Two preparations compatible with the same report satisfy $D\le2\eta/\Delta$, so they can differ in one joint probability by at most $4\eta/\Delta$ and $8\eta/\Delta$, respectively. Both bounds can be attained for sufficiently small noise. As the inner endpoints approach one another, the peak separation $\Delta$ shrinks and the same reading precision allows a larger difference in split probability. [Single-center derivation, required settings and exact error bounds](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7285185754)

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

The [double-return gate experiment](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-right-route-variance) reads these tables by preparing $f_j^{-1}qf_j$ for each known frame lift $f_j$. When the two recorded cyclic shifts are zero, every retained word gives the corresponding squared entry as four times the square of the memory share's difference from $1/2$. If the measured and exact shares lie in $[0,1]$ and differ by at most $\eta$, the squared-entry error is at most $4\eta$. The ideal retention probability is at least $1/16$ at depth $d\geq2$. The six-prime gate law bounds the absolute difference between this ideal probability and the actual retained mass for zeros through height $T$ by $O((2^d+1)/\log T)$. The record identity is exact conditional on retention. This experiment assumes a fixed preparation at each known calibration and recorded gate shifts. An interpretation for general minimal circular arcs also requires a calibrated transport and clock.

A separate reference experiment uses the [hidden-gate preparations](ch03-s04-poisson-preparations-and-clock-readouts.md). Conjugation by the right-trigram spinor $R$ sends $i$ to $RiR^{-1}$. Each of the four directions $+j,-j,+k,-k$ occurs at 16 of the 64 addresses. Secretly remove one gate on the $j$ axis and one on the $k$ axis. The removed signs agree in preparation A and disagree in B, with fair marginals. Sample uniformly from all $62\cdot61$ ordered pairs of distinct remaining gates. For each gate prepare an independent unbiased spin and first measure along $i$. After the first result $a=\pm1$, the calibrated transport for the second measurement sends the signed axis $a i$ to $aRiR^{-1}$, so the conditional response is $\mathbb E[U\mid R,n]=n\mathbin{\cdot}(RiR^{-1})$ at second axis $n$. A known reference specimen supplies the doubled-angle correlation direction needed for classification and fixes the physical angle modulo $\pi$. Use a transverse laboratory direction $n$ as the second axis of the first gate and its quarter turn $Jn$ for the second gate. Let $U_1,U_2$ be the products of the two signs at each gate. At laboratory angle $\theta$, preparations A and B give $\mathbb E[U_1U_2]=\pm c\cos2\theta$, respectively, with $c=1/(62\cdot61)$. Turn both axes through $\pi/4$ and repeat to obtain $\mp c\sin2\theta$. If the two explanations can choose their own frame, a quarter turn interchanges them. If a known specimen of A and the unknown specimen share the same frame, their two-dimensional readings are either $(v,v)$ or $(v,-v)$ with $\|v\|_2=c$. At an actual zeta ordinate $\gamma$, setting both leg lengths to $h=\pi/(2\gamma)$ makes these correlations directly observable as expectations of the cosine of the phase associated with the total signed clock increment.

Divide the two correlations by $c$ and write them as a unit complex direction $z$. On the rational unit circle $S^1\cap\mathbb Q^2$, Laws I and II from the first chapter of *OMEGA MATH* can be verified. Take $[x,y,z]=x\bar y z$ and $\kappa(x,y)=(1+\Re(x\bar y))/2$. Common translation on either side preserves $\kappa$. Equal directions give one and opposite directions give zero. The Gram quadratic form is $((\sum_i t_i)^2+|\sum_i t_i z_i|^2)/2$, a nonnegative rational number for directions in this carrier and rational weights. Arbitrary physical angles use the same real-valued formula on the real unit circle, retaining translation invariance and Gram positive semidefiniteness. Binary classification remains possible with an unknown common angle. If the absolute error in each of the four reported coordinates is strictly below $1/7564$, the two preparations can always be distinguished. At this threshold their error boxes first touch. [Rational comparison kernel, common reference and sharp threshold](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7283095780)

If the physical frame can drift by at most $\delta$ between reference and specimen, the correlation direction can drift by up to $2\delta$. For $0\le\delta<\pi/4$, the absolute error bound on each of the four raw correlations must be strictly smaller than $c(\cos\delta-\sin\delta)/2$ to guarantee discrimination. The two explanations differ in relative phase by at least $\pi-4\delta$, so at least one of the two cross-model pairs, reference or specimen, spans half this angle or more. Equal-length difference vectors along the two coordinate diagonals attain the corresponding chord bound. At a drift allowance of $\pi/4$, the two explanations can rotate through $+\pi/4$ and $-\pi/4$ respectively and agree even on exact readings. [Sharp frame-drift angle and error threshold](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7283613489)

### Error amplification near the identity {#ou-three-common-frames-near-identity}

`ARGUED` In the same three frames, let $h$ be the maximum squared-entry discrepancy. Write the positive-scalar lifts as $q=(w,v)$ and $p=(t,z)$, and put $r=\max(\|v\|,\|z\|)$. For $0<r\leq1/2$, their distance modulo sign is at most $C h/r^2$. When $h < c r^3$ for a fixed $c>0$, it is at most $C' h/r$. Both constants are uniform over the preparations.

Every rotation diagonal in this range is at least $1/2$, so corresponding diagonal entries differ by at most $h$. In an orthonormal frame a squared spinor component is one quarter of one plus its matching rotation diagonal minus the other two diagonals. For each frame axis $a$ it follows that $|(a\cdot(v-z))(a\cdot(v+z))|\leq 3h/4$. Every triple chosen from the six axes of frames zero and one has absolute determinant at least $2/15$. The mixed triples use one of the inter-frame dot products above. By the cofactor bound, at most two of the six absolute projections of a unit direction can be less than $2/45$. Hence some axis has both projections of the two normalized vectors $v-z$ and $v+z$ at least $2/45$. Since the larger of those two vector norms is at least $r$, the smaller is at most $Kh/r$, where $K=6075/16$. A zero vector already satisfies this bound.

Suppose the smaller vector is $v+z$ and take $\|v\|=r$. In each frame take the axis with smallest absolute $v$ projection. The three chosen axes have determinant magnitude at least $4/171$, so the cofactor bound gives a frame where all three projections of $v$ have magnitude at least $\rho r$, with $\rho=4/513$. If $\|v+z\|\geq\rho r/2$, the bound just proved gives $h\geq(\rho/(2K))r^3$. Otherwise each component of $z$ has opposite sign from its counterpart in $v$. In that frame the oriented entry-square difference $R_{21}^2-R_{12}^2=16w v_1v_2v_3$ then has opposite signs for the two lifts. Since $w\geq\sqrt3/2$, this gives $h\geq4\sqrt3\rho^3r^3$. Thus below the smaller cubic threshold the close pair is $v,z$ in their actual orientation. Passing from imaginary coordinates to positive lifts costs at most a factor $2/\sqrt3$, by differentiating $\sqrt{1-\|v\|^2}$. If the opposite orientation occurs, the lift distance is at most $4r/\sqrt3$, giving the uniform $h/r^2$ estimate.

The weight $r^{-2}$ is sharp as $r$ tends to zero. Opposite vectors $z=-v$ have lift distance $2r$ and squared-entry gap of order $r^3$, with a lower bound from the selected frame and an upper bound from the cubic entry formula. If one endpoint is held at the identity, the gap instead satisfies $2r^2\leq h\leq4r^2$. For the lower bound choose a diagonal axis having $|a\cdot v|^2\leq r^2/3$ and use the factor $1+R_{ii}\geq3/2$. For the upper bound, the diagonal deficits satisfy $1-R_{ii}^2\leq4r^2$ and each off-diagonal square is at most its row's diagonal deficit. Thus the sharp fixed-identity inverse exponent is $1/2$.
