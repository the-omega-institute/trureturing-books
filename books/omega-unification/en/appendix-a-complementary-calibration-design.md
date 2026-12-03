# Choosing complementary calibration settings

The instrument reports the optimal box separation of the native Hopf probes. The first and second preparation centers have independent axial shift budgets $2v$ and $2u$, and $e$ bounds the common shift. Put $P=u+v$, $d=v-u$, $Q_+=e+2v$, and $Q_-=e+2u$. In the strict central balance branch, $\mathscr B(P,Q)$ is the optimal separation with the two minimizing center angles $Q$ and $\pi+Q-2P$ in the diagonal lab. The balanced preparations at $\pi/4$ and $3\pi/4$ yield $\mathscr B(P,Q_+)$ and $\mathscr B(P,Q_-)$, respectively. A central geodesic gap lies in $0<t_g<t_*$, and a central balance gap in $t_*<t_b\le\pi/4$. [Complementary preparation-angle inversion](https://github.com/the-omega-institute/trureturing-books/pull/5006)

## How do three native right-corner phases determine one Hopf axis? {#calibration-three-scale-corner-axis}

`MODEL` Use the same oriented unit axis $n$ in three independently prepared trials, with common quaternion coordinates $i,j,k$ fixed by left translation and a consistent phase sign. Give both legs of the right corner length $h$, $2h$ and $3h$ in the three respective trials. Start each trial at $q_t=(1+ti+tj+t^2k)/(1+t^2)$, where $t$ is the tangent of half that trial's leg length. The word endpoints of $W_i=(1,33)$ and $W_j=(1,65)$ specify the two short arcs. Close them with the reverse of the direct arc specified by $W_k=(1,14)$. Take the connection $\langle q^{-1}dq,n\rangle$. At leg length $s$ the signed phase integral is $J_n(s)=V(s)\cdot n$, where
$$
V(s)=(f-s\cos s,\ f\cos s-s,\ s\sin s),\qquad
f=\frac{\arccos(\cos^2 s)}{\sqrt{1+\cos^2 s}} .
$$
Even if the detector records only the complex phase $e^{-iJ_n}$, all three integrals lie in $(-\pi,\pi)$ for sufficiently small $h$, uniformly over unit axes. The principal argument then recovers the signed value with the specified convention. [Loop, connection and edge calculation](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-halfturn-spinor-corner)

`ARGUED` Form the matrix $A_h$ with rows $V(mh)^\mathsf{T}$ for $m=1,2,3$. The three readings are $A_h n$. Write $v_r=(1,2^r,3^r)^\mathsf{T}$. In the orthonormal basis $k,(2i-j)/\sqrt5,(i+2j)/\sqrt5$, the edge formula above gives the three columns
$$
h^2v_2+O(h^4),\qquad
\frac{\sqrt5}{3}h^3v_3+O(h^5),\qquad
-\frac{1}{5\sqrt5}h^5v_5+O(h^7).
$$
Since $v_2\times v_3=(36,-18,4)$ and $(v_2\times v_3)\cdot v_5=432$, the determinant satisfies $|\det A_h|\sim144h^{10}/5$. The cross product of the first two columns has order five, and both other column pairs have higher orders. The operator norm of the second exterior power, the product of the two largest singular values, is therefore asymptotic to $(\sqrt5/3)\|v_2\times v_3\|h^5$. Dividing the absolute determinant by that product gives
$$
\sigma_{\min}(A_h)\sim\frac{216}{5\sqrt{2045}}\,h^5 .
$$

Thus the three readings determine $n$ uniquely for every sufficiently small positive $h$. If the three phase integrals have a joint Euclidean error of at most $\varepsilon$, linear inversion has axis error at most $\varepsilon/\sigma_{\min}(A_h)$. Knowing that the axis has unit length still gives the same worst-case error order. Choose a right singular vector $v$ for the smallest singular value and a unit vector $w$ perpendicular to it. The two unit axes $\sqrt{1-r^2}\,w\pm rv$ have readings exactly $2r\sigma_{\min}(A_h)$ apart. At $r=\min(1,\varepsilon/\sigma_{\min}(A_h))$ both allow the same noisy record, giving every estimator a worst-case error of at least $r$. Uniform recovery as $h\to0$ therefore requires and is ensured by $\varepsilon=o(h^5)$. If only two scales $ah,bh$ are retained, their row cross product has leading term $(\sqrt5/3)a^2b^2(b-a)h^5(i+2j)/\sqrt5$. Thus they are independent for sufficiently small positive $h$. The two unit axes along $V(ah)\times V(bh)$ both give two zero readings. This line tends to the line through $i+2j$ as $h\to0$.

`MODEL` If the base scale has rational $t=\tan(h/2)$ with $0<t<2-\sqrt3$, the three preparations use $t$, $2t/(1-t^2)$ and $(3t-t^3)/(1-3t^2)$, all rational and in $(0,1)$. For example, $t=1/20$ gives $40/399$ and $1199/7940$ for the other two settings. This constructs the three initial states, gate endpoints and their inner products exactly. Each initial state is supplied by the preparation. The phase values come from the chosen connection and the signed readout along the arcs.

### Can squared phases from twelve native loops at one scale determine the axis line? {#calibration-tetrahedral-squared-phase-axis}

`MODEL` Keep the detector axis $n$ fixed and prepare twelve conjugates of the preceding right corner with the same leg length $h$. Address $30030$ cycles $i,j,k$. The words $W_i=(1,33)$ and $W_j=(1,65)$ give half-turns about the corresponding axes and generate the even coordinate sign changes. Write $P$ for one of the twelve resulting rotations. For the chosen native conjugation $q\mapsto u q\bar u$, prepare the conjugated initial state and word endpoints and traverse the conjugated short arcs. Conjugation is an isometry, so it preserves leg lengths, endpoint overlaps and logarithmic times. It sends $q^{-1}dq$ to $u(q^{-1}dq)\bar u$, so the loop integral vector becomes $PV(h)$. Rational initial coordinates give rational conjugated endpoints. The experiment rotates each loop with the detector calibration held fixed across trials. Rotating the detector axis along with the loop would preserve every inner product. [Native conjugations and edge convention](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-halfturn-spinor-corner)

Suppose the detector reports the square of the real phase integral, $y_P=(n\cdot PV)^2$, where $V=(a,b,c)=V(h)$. A calibrated cosine detector also yields this reading at small phase. With $x=J^2$, the response $2(1-\cos J)=2(1-\cos\sqrt{x})=x+O(x^2)$ has a smooth inverse near zero. These readings require the specified detector response. [Frame readout with seven fixed rays](ch03-s04-s06-periodic-probes-and-rotation-axes.md#periodic-ou-periodic-so3-extension)

`ARGUED` Give symmetric matrices the Frobenius norm and the twelve raw readings the Euclidean norm. Set $(\mathcal L_h D)_P=(PV)^\mathsf T D(PV)$. For each cyclic permutation, averaging over its four even sign changes applies one cyclic permutation of $(a^2,b^2,c^2)$ to the diagonal of $D$. If $C$ has these three rows, the map from the diagonal to all twelve readings has the singular values of $2C$. Since $a\sim2h^3/3$, $b\sim-h^3/3$ and $c\sim h^2$, the matrix $C/h^4$ tends to a permutation matrix. All three singular values of the diagonal map are therefore asymptotic to $2h^4$.

Across each group of four readings, the sign functions of the three cross terms are orthogonal to each other and to the constant. Write $E_{ij}$ for a matrix unit. Each off-diagonal basis direction $(E_{ij}+E_{ji})/\sqrt2$ has coefficient $\sqrt2(PV)_i(PV)_j$. Summing its square over the twelve readings gives each of the three off-diagonal columns the same length
$$
\lambda_h=\sqrt{8(a^2b^2+b^2c^2+c^2a^2)}
\sim \frac{2\sqrt{10}}{3}\,h^5 .
$$
These three columns are mutually orthogonal and orthogonal to all diagonal columns. For every sufficiently small $h>0$, the least singular value is therefore exactly $\lambda_h$. The twelve readings determine $nn^\mathsf T$. Its two signed unit representatives give identical data.

Actual axis lines attain this weakest gain. The lines through $(i+j)/\sqrt2$ and $(i-j)/\sqrt2$ have a purely off-diagonal projector difference of Frobenius length $\sqrt2$. Their readings are exactly $\sqrt2\lambda_h$ apart. More generally, the lines through $\cos\beta\,i\pm\sin\beta\,j$ have projector distance $\sqrt2|\sin(2\beta)|$ and reading distance exactly $\lambda_h$ times this value. At total measurement error at most $\varepsilon$, linear inversion estimates the projector with error at most $\varepsilon/\lambda_h$. Any two lines with reading distance at most $2\varepsilon$ allow the same midpoint record. Uniform recovery of the axis line as $h\to0$ is therefore possible precisely when $\varepsilon=o(h^5)$. This bound concerns absolute squared-phase errors on the twelve shrinking loops.

## Minimum number of scalar settings and smallest limiting gain {#ou-native-complementary-design}

`ARGUED` Two exact scalar settings from this calibrated family cannot locally identify all three budgets, even when a deterministic rule chooses the second setting from the first report. Inside an open sector of positive budgets, the first report is continuous and locally analytic after choosing its branch. If this report is constant on an open set, its level set contains a disk. Otherwise a regular level has a two-dimensional disk by the implicit function theorem. On any small circle in the disk the second chosen setting is fixed and its report is continuous. A nonconstant continuous real function on that circle takes every intermediate value on both arcs between a minimum and a maximum. Thus two distinct budget triples share both reports. The two complementary balanced records and one geodesic record attain the minimum count.

The largest limiting noise coefficient is $L_e$ in the strict-branch complementary protocol. For a balanced gap $t_b$, set $h=\sin(\pi/4-t_b)$, $B=\sqrt{(1-h)/2}$, $K=\sqrt{1-h^2}$, $r=\sqrt2$, and $\kappa=1+1/r$. Write $a=\sqrt{1+B^2+rh}-rB$, $S=1-B^2-a^2$, and $D_0=(K+2B^2-1+\kappa S)/r$. The axial derivative and the derivative in the combined budget $P$ are

$$
c_b=\frac{-H'(D_0-S)-L'D_0}{L'-H'},\qquad
p_b=-\frac{a}{r}\bigl[4B-2\kappa(B+a\,a_B)\bigr],
$$

where $L'=r(B-a)$, $H'=-r(B+a)-2a$, and $a_B=-(ra+B)/(rB+a)$. For the $P$ derivative set $u=P$ and $v=e=0$, so $Q=0$. The cap equation $b\cos P+a_+(b)\sin P=B$ gives $b_P=-a$ at zero, with the first cap and the azimuth fixed.

Put $z_g=1/(2\cos t_g)$. Since $p_b<0<c_b$, $L_e=(1-p_b/c_b)z_g+1/c_b$ exceeds the other rows. It is also the limiting coefficient when the three budgets are scored jointly by their largest absolute error. Each coordinate midpoint gives an upper bound and the $e$ coordinate supplies the lower bound.

Partition $0\le h\le996/4096$ into 996 equal cells. Exact rational interval arithmetic with outward 192-bit square-root endpoints bounds the derivatives of the displayed expressions on every cell. It gives $c_b'>0.46$, $p_b<-0.167$, and $\partial_h L_e<-0.11$. The derivative in $h$ is affine in $z_g$, so evaluate only $z_g=1/2$ and $z_g=1/(2\cos t_*)$. Obtain $y=\tan(t_*/2)$ as the positive root of $(\sqrt2+1)y^2+2(\sqrt2-1)y+1-\sqrt2=0$, and use $h_*=(1-y^2-2y)/[\sqrt2(1+y^2)]<996/4096$.

The largest gain increases strictly with each gap. Its infimum lies in $(3.34141,3.34142)$ and is approached by $t_g\downarrow0$ and $t_b\downarrow t_*$ from the balanced side. Each gain uses the small-budget limit for a fixed design. The strict geodesic and balanced conditions continue to restrict the budgets as the two gaps approach their respective endpoints.

## The best native laboratory frame across the entire quarter-turn allocation {#calibration-native-all-frame-quarter-turn}

`ARGUED` Fix $\alpha=\pi/4$ and the native transverse probes $j,k$. Take one rotation from each of the rotation-angle balls of radii $\pi/4-t$ and $3\pi/4-t$ about the identity and the half-turn about $i$. A laboratory frame reports both rotated probes in its three orthogonal coordinates. Minimize the maximum absolute difference of these six coordinates over the pair of rotations, then maximize this distance over frames. For every $0<t\le\pi/4$, the planar frame turned by $\pi/4$ about $i$ attains this maximum.

Write $h=\sin(\pi/4-t)$, $\beta=(1-h)/2$, $B=\sqrt\beta$, $m=\sqrt{1-h^2}-h$, and $\kappa=1+1/\sqrt2$. Put

$$
a_*=\sqrt{1+\beta+\sqrt2h}-\sqrt{2\beta},
\qquad S=1-\beta-a_*^2,\qquad F=\frac{m+\kappa S}{\sqrt2}.
$$

The maximum distance is $\min(2\sin t,F)$. The planar aligned calculation proves that this value is attained. The geodesic witnesses bound all frames by $2\sin t$. To bound them by $F$ above the finite threshold $t_*$, the certificate below covers $0\le h\le1/4$. Indeed, at $h=1/4$ the expression $\sqrt2\cos t-(\sqrt2-1)\sin t$ exceeds one because $\sqrt{15}>1+2\sqrt2$. Its strict monotonicity in $t$ gives $h_*=\sin(\pi/4-t_*)<1/4$. For $t\ge t_*$, the strict witness bounds off the aligned frame give uniqueness up to signs and coordinate permutations. Left multiplication by the half-turn exchanges the balls and transfers the result to $\alpha=3\pi/4$. [Exact aligned-frame distance](https://github.com/the-omega-institute/trureturing-books/pull/4873) · [Balanced-witness derivatives](https://github.com/the-omega-institute/trureturing-books/pull/4906)

### Reducing the space of frames {#calibration-native-frame-cover-chart}

A sign change makes a laboratory frame positively oriented while preserving the box norm. Relative to the aligned frame, lift its rotation to a unit quaternion. Among the proper signed laboratory coordinate permutations, choose one maximizing the absolute scalar part $q_0$ of that quaternion and choose its lift with $q_0>0$. Multiplication by signed quarter turns about each coordinate axis cannot increase $q_0$. Hence $|q_0\pm q_j|/\sqrt2\le q_0$ for each imaginary coordinate $q_j$. It follows that the chart

$$
q=\frac{(1,r_1,r_2,r_3)}{\sqrt{1+\|r\|^2}}
$$

satisfies $|r_j|\le\sqrt2-1$. Conjugating by a half-turn about $j$ or quarter turns about $i$ preserves both candidate balls and sends the two probes and the aligned laboratory axes to signed permutations of themselves. It rotates $r$ by the same spatial rotation. The half-turn lets us take $r_3\ge0$, and quarter turns put the first two components in the first quadrant. The replay covers the larger cube $0\le r_j\le27/64$.

### Interval witnesses away from the aligned frame {#calibration-native-frame-cover-outer}

Each accepted box in the four variables $h,r_1,r_2,r_3$ uses one witness family. The first rotor is an axial boundary rotation with a fixed sign. The second has axial component $B$ and real part $\xi\sqrt{1-\beta}$, with a stored binary fraction $\xi\in[-1,1]$. Its transverse radius is $\sqrt{(1-\beta)(1-\xi^2)}$, with direction given by the normalization of two stored binary fractions. These choices produce exact admissible lifts for every $h$ in the box.

Candidate discovery chooses the constants using ordinary floating-point arithmetic. Acceptance encloses the six report differences and $F$ with outward intervals. Each difference must stay strictly between minus the interval lower bound for $F$ and that lower bound. The report rotation in chart coordinates is exact as a rational function of $r$. For a canonical vector $v$ its coordinates in the perturbed frame are

$$
v+\frac{2[r\times(r\times v)-r\times v]}{1+\|r\|^2}.
$$

Bisection retains both closed halves. Every outer box is accepted by these tests or lies wholly inside the local cube $|r_j|\le1/512$.

### A derivative bound on the local cube {#calibration-native-frame-cover-local}

The positive balanced witness at $r=0$ has planar report difference $\left(\begin{smallmatrix}2S-F&-F\\ F&-F\end{smallmatrix}\right)$. Its two off-diagonal entries and its lower-right entry saturate the norm, with axial entries strictly slack. Let $L'$ be the common derivative of the two off-diagonal absolute entries in the second lift's real part, and $H'$ the derivative of the lower-right absolute entry. They have opposite signs, $L'>0>H'$. A change of the squared transverse phase gives opposite derivatives to the two off-diagonal entries, with magnitude $S>0$.

Use the linear changes in the real part and squared transverse phase that equalize the three active derivatives at zero. If the desired phase change is $\delta\theta$, the replay rotates the transverse lift by the exact complex factor $(1-\tau^2+2\mathrm{i}\tau)/(1+\tau^2)$ with $\tau=\delta\theta/4$. This has the prescribed first derivative for the squared phase and keeps the transverse factor unit. The three common gradients in chart coordinates are $2\ell$ at zero, where $\ell$ denotes the derivative in physical rotation-vector coordinates.

The conjugation orbit rotates $\ell_\perp$ through four quarter turns and can reverse $\ell_3$. Consequently for each $r$ there is an orbit copy for which the linear change is bounded above by $-2\min(\|\ell_\perp\|/\sqrt2,\ell_3)\|r\|$, using $\ell_3>0$ for the positive witness. The replay verifies this positive coefficient and bounds the Euclidean norm of the gradient error for each of the three active entries by a strictly smaller number on each of 1024 intervals in $h$. It also verifies positive transverse mass and strict slack for all three other entries throughout the local cube. Integrating the enclosed gradients along the segment from zero to the chosen chart point then gives a witness of distance at most $F$.

The replay uses binary64 round-to-nearest followed by outward `nextafter` on each arithmetic operation. The acceptance tests use no trigonometric library values beyond the stored constants that define feasible witness directions. The checked run has 446,554 accepted outer boxes, 9,081 inner boxes and an empty pending list. The local gradient comparison has margin above $0.1982$. Run from the repository root with a binary64 C++17 toolchain.

```sh
c++ -std=c++17 -O2 -fno-fast-math -ffp-contract=off \
  books/omega-unification/replay/native-quarter-turn-frame-certificate.cpp \
  -o /tmp/native-quarter-turn-frame-certificate
/tmp/native-quarter-turn-frame-certificate
```

## When does antipodal cap separation obey an exact sine law? {#frame-test-antipodal-exact-box}

[See the full derivation](appendix-g-spherical-cap-box-distance.md#ou-fiber-antipodal-exact-box)

### Sharp uniform threshold {#frame-test-antipodal-sine-sharp}

[See the full derivation](appendix-g-spherical-cap-box-distance.md#ou-fiber-antipodal-sine-sharp)

### Midpoint test for a finite angular gap {#frame-test-antipodal-midpoint-box}

[See the full derivation](appendix-g-spherical-cap-box-distance.md#ou-fiber-antipodal-midpoint-box)

### Axis and body-diagonal frames {#frame-test-antipodal-frame-comparison}

[See the full derivation](appendix-g-spherical-cap-box-distance.md#ou-fiber-antipodal-frame-comparison)

## Calibration on real spinor rays {#calibration-ou-return-real-spinor-ray-calibration}

`ARGUED` Which preparations can test the bilateral frame if the detector compares only real spinor rays $[q]=\{q,-q\}$? Use the [three mixed four-gate circuits](appendix-a-native-gate-calibration-and-clocks.md#ou-protocol-four-body-diagonals) and [the fourth body-diagonal circuit and bilateral inversion formula](appendix-a-native-frame-return-tests.md#ou-native-four-word-bilateral-bound). A single bilateral change of coordinates acts on every gate in the negative component, and the positive component keeps its reference calibration. Use three independently calibrated states

$$
x_1=1,\qquad x_2=(1+i+j+k)/2,\qquad x_3=(1+i-j-k)/2 .
$$

In the reference frame the last two are the images of $1$ under native addresses $165,10010$, respectively. Their relative rays must be known independently of the frame under test. The three vectors are linearly independent, and $\langle x_1,x_2\rangle=\langle x_1,x_3\rangle=1/2$. If the real action $T\in SO(4)$ of a mixed loop fixes each ray, write $Tx_j=s_jx_j$. Orthogonality forces all three signs $s_j$ to agree. On the complement of their three-dimensional span the sign must also agree because $\det T=1$. Thus $T=I$ or $T=-I$.

The negative identity is impossible for the four-gate commutators here. If $K_L q\overline{K_R}=-q$ for every $q$, then $q=1$ gives $K_L=-K_R$. Using all quaternions forces the factors to be real scalars of opposite sign. One has chord $2$ from $1$, exceeding the native commutator bound $3/2$. Hence passing one loop on all three projective preparations forces an identity return on every signed input. Passing the mixed loops about the three distinct body diagonals above then constrains both fixed frames by the preceding commutator criterion. In contrast, all four orthogonal basis rays $[1],[i],[j],[k]$ are insensitive to the sign reversals of the [native conjugation loop](appendix-a-native-frame-return-tests.md#ou-native-bilateral-conjugation-example) $q\mapsto jq\bar j$.

`ARGUED` Suppose the unknown loop itself is generated by the 64 native gates in the reference frame. Which actions can an absolute-trace detector distinguish after one appended instruction? Both spinor factors lie in the group $2T$ of 24 Hurwitz units. Identifying opposite signs independently in each factor gives $144$ ray actions in $(2T/\{\pm1\})^2$. For an appended trigram pair $(a_s,a_t)$ and an unknown action $(u,v)$, the reading is $4|\operatorname{Re}(a_su)|\,|\operatorname{Re}(a_tv)|$. On either side the four rays $1,\mathbf i,\mathbf j,\mathbf k$ give eight identical values of $1/2$. Each of the other eight rays has a unique peak of $1$ at its inverse trigram. Even after every appended instruction has been tried, one class of $16$ actions still gives a flat table. There are also $16$ classes of four and $64$ singletons. Every action in the flat class gives $1$ at every address.

`CERT` Use the first twelve primes in order to select both steps at the same positive zero. Interval sign checks at the third and sixth positive zeros give ray factors $(\mathbf j,\mathbf i)$ and $(\mathbf i,\mathbf k)$. Both actions belong to the flat class. Append the same two-step word of the third zero to each. Their absolute traces become $4$ and $0$.

`ARGUED` In this finite group, every projective inverse has a two-step native representation. Appending a candidate's inverse makes an absolute trace of $4$ unique to that candidate. Within the flat class, three row tests and three column tests identify the cell. A two-step setting can only mark one row, one column, one cell, or return a constant on this class. Any fixed five settings give at most $12$ distinct reports, so six additional settings are necessary here. [Two-step witnesses at actual zeros and integer replay of the ray classes](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7314670038)

At finite precision there is also a sign consistency test. Suppose each projective chord $\min_{s=\pm1}\|Tx_j-sx_j\|$ is at most $\eta<1/2$, and take the nearest signs. The triangle inequality for inner products of unit vectors gives $|\langle Tx_1,Tx_j\rangle-s_1s_j\langle x_1,x_j\rangle|\le2\eta$. For $j=2,3$, opposite signs would make the left side equal to $1$. Thus the three signs still agree inside this error window. This finite-error conclusion synchronizes the signs. Quantitative angle recovery also depends on the sizes of the measured returns.

`ARGUED` The same three projective inputs also give a quantitative signed return bound. Choose any one of these four mixed commutator words. Suppose the true projective chords of the three preparations on this word are all at most $\eta$. For noisy reports one can use the largest reported value plus the absolute error bound per reading as $\eta$. Write $\lambda=1-1/\sqrt2$ and $C=\sqrt{3/\lambda}$. If $\eta<\sqrt{7\lambda/12}$, then the return chord on every signed unit input is at most $C\eta$.

The Gram matrix of the three preparations has diagonal entries $1$. The first preparation has inner product $1/2$ with each of the others, which are mutually orthogonal. Its smallest eigenvalue is $\lambda$. The prescribed $\eta$ is below $1/2$, so the nearest signs have a common value $s$. Let $U$ be their span, $\Pi_U$ its orthogonal projection, and $A=T-sI$. Since $\sum_j x_jx_j^\mathsf T\ge\lambda\Pi_U$,

$$
3\eta^2\ge\sum_j\|Ax_j\|^2\ge\lambda\,\operatorname{tr}(\Pi_U A^\mathsf T A)\ge\lambda\|A\|_{\rm op}^2 .
$$

The last inequality follows from the two rotation planes in real dimension four. Since $sT$ preserves orientation, the largest singular value of $A$ occurs at least twice. Removing one direction still leaves at least its square in the trace. If $s=-1$, the real parts $a,b\in[-1/8,1]$ of the commutators give $\|T+I\|_{\rm op}^2\ge2(1+ab)\ge7/4$, where the middle expression is the mean squared chord on an orthonormal basis. This conflicts with $C^2\eta^2<7/4$. The three projective readings therefore select the positive sign and give the stated signed bound.

If all three projective probes on each of the four loops satisfy $\eta<\sqrt{2\lambda/9}$, then $C\eta<\sqrt{2/3}$. Using $C\eta$ as the upper bound for $D$ in the [bilateral angle formula](appendix-a-native-frame-return-tests.md#ou-native-four-word-bilateral-bound) constrains both frame angles. This uses $12$ projective readings and allows a detector that cannot distinguish the two signs on a ray. The finite-error thresholds are sufficient conditions.

`CERT` The same number of inputs allows a choice of native rays with a better error bound. Keep $x_1=1$ and $x_2=(1+i+j+k)/2$, and choose $x_3'=(1+i+j-k)/2$ as the third state. With an independent reference calibration, addresses $165$ and $3$ prepare the last two states from $1$, respectively. All pairwise inner products are $1/2$. The Gram eigenvalues are $2,1/2,1/2$, improving the preceding coefficient to $C=\sqrt6$. For any one of these four commutator words, if all three true projective chords are at most $\eta<1/3$, then $C\eta<\sqrt{2/3}$. Applying the same true error bound to the $12$ reports on four words therefore controls both angles by the preceding bilateral formula.

Among the $12$ real rays determined by the $24$ Hurwitz units, this choice maximizes the smallest Gram eigenvalue used in the three-input sign test. Here the edges joining nonorthogonal preparations must connect the three vertices. The absolute inner product of two different native rays is either $0$ or $1/2$, directly from the coordinate basis and the half-integral sign vectors. A connected triple contains a pair of absolute inner product $1/2$, whose two-dimensional Gram submatrix has smallest eigenvalue $1/2$. Extend a minimizing eigenvector on those two coordinates by zero and use its Rayleigh quotient in the full matrix to get $\lambda_{\min}\le1/2$. The stated triple attains the bound. This optimality concerns the Gram error estimate. The actual tolerance of a bilateral calibration also depends on the loop structure.

[Continue with gate actions that agree at one initial state.](appendix-a-rational-orthogonal-gates.md#sec-ou-gate-coincidences)

## A detector with common gain and bias {#ou-native-complementary-affine-detector}

`ARGUED` Allow every separation report to have the same unknown multiplicative gain $a>0$. Use two strict geodesic gaps $0<t_1<t_2<t_*$ and the complementary balance pair at $t_b$. With $W=\max(Q_+,Q_-)-P$, the measured values are $g_j=2a\sin(t_j-P)\cos W$ for $j=1,2$, and $b_\pm=a\mathscr B(P,Q_\pm)$. The ratio $g_1/g_2=\sin(t_1-P)/\sin(t_2-P)$ strictly decreases with $P$. Its derivative is $-\sin(t_2-t_1)/\sin^2(t_2-P)$.

With $P$ known, the smaller balanced report uses $M=\max(Q_+,Q_-)$ since $\mathscr B$ decreases in its second coordinate. The ratio $g_2/\min(b_+,b_-)$ is $2\sin(t_2-P)\cos(M-P)/\mathscr B(P,M)$. Its $M$ derivative at zero budgets is $2\sin t_2\,c_b/\mathscr B(0,0)^2>0$, so it determines $M$ for small budgets. Divide $g_2$ by $2\sin(t_2-P)\cos(M-P)$ to recover $a$. Then invert each labeled balance report divided by $a$ to recover $Q_+,Q_-$. The same decoder applies at $u=v$. For fixed gaps and gains in a compact positive interval, the denominators and monotonicity derivatives are bounded away from zero, giving a locally Lipschitz inverse.

An additional common additive bias is read by a fifth setting at $t=0$. The nominal balls have a common axial point. Choosing zero independent shifts and then applying any permitted common shift gives a feasible coincident pair. The clean separation is zero, so this setting reads the bias. Subtract that report from the four nonzero-gap reports and apply the gain decoder. A componentwise error of at most $\xi$ in the raw reports gives at most $2\xi$ in each corrected report. The null error cancels from the difference of the two balanced reports.

The same noisy zero-gap reading enters all four corrected reports. Its effect is included in the sharp local error coefficients by taking the absolute row sums in the raw coordinates. At the nominal gain $a_0$, write $B_0=\mathscr B(0,0)$, $s_j=\sin t_j$, $c_j=\cos t_j$, and $\Delta=\sin(t_2-t_1)$. For raw increments $z_0,z_1,z_2,z_+,z_-$ write $\widehat z_i=z_i-z_0$. The inverse linearization is

$$
\begin{aligned}
\Delta b&=z_0,\\
\Delta P&=\frac{s_1\widehat z_2-s_2\widehat z_1}{2a_0\Delta},&
\Delta a&=\frac{c_1\widehat z_2-c_2\widehat z_1}{2\Delta},\\
\Delta d&=\frac{z_--z_+}{2a_0c_b},\\
\Delta e&=(p_b/c_b-1)\Delta P+
\frac{B_0}{a_0c_b}\Delta a-\frac{\widehat z_++\widehat z_-}{2a_0c_b},\\
\Delta u&=(\Delta P-\Delta d)/2,&\Delta v&=(\Delta P+\Delta d)/2.
\end{aligned}
$$

In particular the raw error coefficients for $P,a,d$ are $s_2/(a_0\Delta)$, $c_1/\Delta$, and $1/(a_0c_b)$. If $R_1,R_2$ are the coefficients of $z_1,z_2$ in the $e$ row, its coefficient is $|R_1|+|R_2|+1/(a_0c_b)+|1/(a_0c_b)-R_1-R_2|$. The last term is the contribution of $z_0$. The forward and inverse remainders have relative Lipschitz size $O(\rho)$ in a parameter neighborhood of radius $\rho$. The compatible-range midpoint and opposite raw coordinate perturbations in the interior therefore give the matching minimax limit. This uses the same double-limit convention as the calibrated three-record comparison.

## Minimum count with an uncalibrated detector {#ou-native-affine-minimum-settings}

`ARGUED` Five scalar settings are necessary to recover the three positive budgets together with the detector gain and bias. Allow each next setting to be any deterministic function of the exact previous reports. Use the same native-probe box separation, with any fixed preparation angle and gap for which the rotation balls are defined. A fixed setting produces a semialgebraic scalar function of $\tan u,\tan v,\tan(e/2),a,b$. To see this, encode each axial rotation by its cosine and sine on the unit circle. The allowed offsets satisfy $\cos\delta_v\ge\cos(2v)$, $\cos\delta_u\ge\cos(2u)$ and $\cos\delta_e\ge\cos e$ on the short offset arcs. The three cosine thresholds are rational in the listed tangent coordinates. Unit quaternions, rotation balls with fixed radii, and orthonormal lab frames are semialgebraic. The box norm of the differences of the two probe columns uses a finite maximum of absolute values. Expressing the inner minimum and outer maximum by quantifiers over the compact sets preserves semialgebraicity by real quantifier elimination. The reported value applies the affine map $y\mapsto ay+b$ to this optimum.

Begin with a five-dimensional open region of positive budgets and gain. At any fixed transcript choose a relatively open differentiable cell of its surviving semialgebraic parameter manifold on which the next scalar report is differentiable. If the report is locally constant, an open patch survives with its full dimension. If it varies on a connected differentiable cell of full dimension, some point has a nonzero differential and a regular level locally lowers the dimension by one. Restrict that level to a sufficiently small semialgebraic neighborhood. The next chosen setting is the same throughout this surviving level. After at most four such readings there is still a positive-dimensional set with one transcript. This proves the lower bound even if the rule selecting settings is discontinuous. The five-setting decoder attains the count on its local strict branches.

## Best limiting budget gain for the five settings {#ou-native-affine-optimal-gaps}

`ARGUED` Score $u,v,e$ by their largest absolute error, with each raw reading having error at most $\xi$. Fix the nominal gain $a_0>0$. For one strict balanced gap $t_b$ and strict geodesic gaps $0<t_1<t_2<t_*$, put $A=1-p_b/c_b$, $m=B_0/c_b$, and $N(t)=m\cos t-A\sin t$. The worst limiting budget coefficient is the $e$ coefficient
$$
L_e=\frac1{a_0}\left[\frac2{c_b}+\frac{N(t_2)}{\sin(t_2-t_1)}\right].
$$

Indeed, the geodesic entries of its inverse row are $R_1=-N(t_2)/(2a_0\sin(t_2-t_1))$ and $R_2=N(t_1)/(2a_0\sin(t_2-t_1))$. For $\mu=(t_1+t_2)/2$ and $\nu=(t_2-t_1)/2$, their sum is $(A\cos\mu+m\sin\mu)/(2a_0\cos\nu)$. Using the expressions for $p_b,c_b$ above and $B_0=D_0$, the 996-cell rational enclosure gives
$$
m\cos t_*-(A+1/2)\sin t_*>0.5,\qquad
\frac1{c_b}-\frac{A+m\sin t_*}{2\cos(t_*/2)}>0.4.
$$

These bounds give $R_1<0<R_2$ and a positive coefficient of the zero-gap reading. Summing the absolute entries of the $e$ row gives the displayed $L_e$. The first bound also gives $N(t_2)>\sin t_2/2$, so $L_e$ exceeds the equal $u,v$ coefficients $\sin t_2/[2a_0\sin(t_2-t_1)]+1/(2a_0c_b)$. Taking the midpoint of each compatible coordinate range gives the joint upper bound, and the $e$ coordinate supplies the lower bound.

Since $N(t_2)>0$, this coefficient increases strictly in $t_1$. Its $t_2$ derivative is $-N(t_1)/(a_0\sin^2(t_2-t_1))<0$. For fixed $t_b$, the infimum is approached as $t_1\downarrow0$ and $t_2\uparrow t_*$, with value $a_0^{-1}[2/c_b+m\cot t_*-A]$. The same cells, with outward dyadic square-root bounds, give a strictly negative derivative of the bracket in $h=\sin(\pi/4-t_b)$. Thus its infimum is approached with $t_b\downarrow t_*$ from the balanced side and lies in $(6.00979,6.00980)/a_0$. The limiting noise coefficient is evaluated at each fixed strict design before the design gaps approach these endpoints.

## What changes if every gap is positive? {#ou-native-affine-positive-geodesic-gaps}

`ARGUED` Keep the two complementary strict balance settings, and replace the zero-gap setting by a third strict central geodesic gap. On positive geodesic gaps the linearized report is $\Delta b-2a_0\cos t\,\Delta P+2\sin t\,\Delta a$. Three distinct gaps identify these three increments, because a line intersects the unit circle at most twice. The $e$ inverse row assigns the two balance weights $-1/(2a_0c_b)$. Its three geodesic weights $W_j$ in units of $1/a_0$ must obey
$$
\sum_j W_j=1/c_b,\qquad
\sum_j W_j\cos t_j=A/2,\qquad
\sum_j W_j\sin t_j=m/2.
$$

Put $s=t_*/2$, $C=\cos s$, $S_s=\sin s$, $X=(AC+mS_s)/2$, and $Y=(-AS_s+mC)/2$. The function $[1+C-2\cos(t-s)]/(1-C)$ has absolute value at most one on $[0,t_*]$. Multiplying each weight by that function and summing gives a lower bound on $\sum_j|W_j|$. Adding the two balance magnitudes gives
$$
a_0 L_e\ge\frac{2(1/c_b-X)}{1-C}.
$$

The same lower bound holds with any fixed number of positive geodesic settings. In the tangent model choose $\Delta b=(1+C)/(1-C)$, $\Delta P=C/[a_0(1-C)]$, $\Delta a=-S_s/(1-C)$ and $\Delta d=0$. Then each geodesic increment is the test function above. Set $\Delta e=2(1/c_b-X)/[a_0(1-C)]$ to make both balance increments equal to $-1$. Opposite perturbations in this direction can share a noisy report, giving the lower bound even if the inverse is nonlinear.

The bound is attained in the limit with geodesic gaps approaching $0,s,t_*$. The two endpoint weights have sum $(1/c_b-X)/(1-C)$ and difference $Y/S_s$, with the right endpoint weight taken first in the difference. The middle weight is $(X-C/c_b)/(1-C)$. The same rational cells give two positive endpoint weights and a negative middle weight, matching the signs of the test function. At these limiting geodesic nodes the equal $u,v$ coefficients multiplied by $a_0$ are $C/[2(1-C)]+1/(2c_b)$, below the $e$ coefficient. The derivative of the bound in $h$ is strictly negative on the 996 cells. After optimizing the balanced gap too, the infimum lies in $(46.15693,46.15694)/a_0$.

For each fixed positive geodesic gap the indicated $P$ derivative tends to $-2a_0$ as the gap tends to zero. The true zero-gap setting has derivative zero in all three budgets, since its feasible sets already intersect. This accounts for the different limiting gains.

## Prerequisites for the observation axes and gate readings

<a id="mirror-pole-marking-hexagram-hours"></a>

**When the 64 hexagram gates choose the midpoint spin analyzer, do one and two updates supply the same route information?** `MODEL` Set $w=i,\ q_0=1$. At each step independently draw left and right trigrams $l,r$ uniformly from $\{(1\pm i\pm j\pm k)/2\}$. Update $q\mapsto l q r^{-1}$ and use $n=q i q^{-1}$ as the signed marking axis. The decoder retains the axis label and learns $h=h_jj+h_kk$ after marking. [Bilateral gates in *Quantum Geometry*, §38.18](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)

`ARGUED` Of the 64 first-step choices, 16 give each of $+i,-i$ and eight give each of $+j,-j,+k,-k$. On unoriented coordinate lines every trigram shifts cyclically by one, with four choices for each direction. The difference of left and right exponents has expectation $1/4$ under either nontrivial character of the cyclic group of order three. After $m$ independent updates the line probabilities are $P_i=(1+2\cdot4^{-m})/3$ and $P_j=P_k=(1-4^{-m})/3$. For $m\ge1$ both signs on each line are equiprobable. Within either cyclic class the four rotations cover all four orientation-preserving diagonal sign changes, and multiplication by independent rotations preserves uniformity within the resulting class.

<a id="mirror-arc-octant-positive-angular-two-nulls"></a>

**How much angular resolution removes the first two pairs of poles while keeping every direction positive?** `ARGUED` For the [mean-one angular weights](appendix-a-native-transverse-probe-resolution.md#mirror-arc-octant-positive-angular-first-null), the minimum degree increases from three to eight. Put $\theta=4\alpha$ and collect the complex residues of harmonic $k$ at $s_j=\rho_j/2$ for the first two zeta zeros ordered by positive imaginary part into a real column

$$
M_k=(\Re R_{1,k},\Im R_{1,k},\Re R_{2,k},\Im R_{2,k})^{\mathsf T}.
$$

Set $c_0=1$. Cancellation of the two conjugate pairs amounts to $\sum_{k=0}^d c_k M_k=0$. Extend the [lattice-shell calculation](appendix-a-native-transverse-probe-resolution.md#mirror-arc-octant-angular-first-zero) to $1\le k\le8,\ 1\le j\le3$, retaining the unweighted numerator for $k=0$. For each $k$ truncate at integer norm $N=30+8k$, with the [first-pair tail bound](appendix-a-native-transverse-probe-resolution.md#mirror-arc-octant-positive-angular-first-null) and the two upper incomplete gamma terms of orders $s_j+4k,1-s_j+4k$. At 200 bits FLINT's `acb.zeta_zero(j)` encloses the zero and the linear Taylor coefficient of $\zeta(\rho_j+t)$ encloses its derivative. In particular $25.01085758<\operatorname{Im}\rho_3<25.01085759$ and $1.37172<|\zeta'(\rho_3)|<1.37173$.

First consider degree at most seven. Take four rational nodes $x=(1/2,3/5,-1,-9/10)$ and write $T_k(\cos\theta)=\cos(k\theta)$. Determine four weights $b_i$ and a real four-vector $y$ from eight linear equations,

$$
\sum_i b_i=1,\qquad \sum_i b_iT_k(x_i)=y^{\mathsf T}M_k\quad(1\le k\le7).
$$

Use $T_0=1$, $T_1=x$ and $T_{k+1}=2xT_k-T_{k-1}$ to fill the matrix. Interval elimination places the four weights in $(.639,.641),(.179,.181),(.105,.107),(.073,.075)$, respectively. If both pairs vanish, the weighted mean at these four directions must be

$$
\sum_i b_i w(\arccos x_i)=1-y^{\mathsf T}M_0\in(-.155,-.154).
$$

A negative mean with positive coefficients rules out every nonnegative degree-seven weight. Padding the coefficient list with zeros covers all lower degrees.

With the normalization row first and harmonic rows in increasing order, put the four node weights before the four coordinates of $y$ and move the right side of the harmonic equations to the left. The resulting eight-by-eight determinant lies in $(0.0000499028,0.0000499029)$. The matrix with columns $M_1,\ldots,M_4$ in order has determinant in $(-0.0000120205,-0.0000120204)$.

For degree eight, take $(c_5,c_6,c_7,c_8)=(-1/4,-1/16,1/3,1/3)$. Solve $\begin{pmatrix}M_1&M_2&M_3&M_4\end{pmatrix}\,(c_1,c_2,c_3,c_4)^{\mathsf T}=-M_0-\sum_{k=5}^8c_kM_k$ for the unique initial coefficients, approximately $(.534854,.032539,-.378016,-.670774)$. The exact solution enforces cancellation. Evaluate with interval coefficients at every node $\theta=j\pi/512$, $0\le j\le512$. The minimum exceeds $0.2884$. Also $|w'|\le\sum k|c_k|<11.043$. By evenness and periodicity every angle reduces to $[0,\pi]$, within $\pi/1024$ of a grid point. The weight therefore exceeds $0.254$ everywhere. The third pair played no role in the design. Interval computation certifies a surviving pole at $s_3=\rho_3/2$, with residue magnitude in $(0.15217869067,0.15217869070)$.

<a id="mirror-arc-directional-quarter-clock-blindness"></a>

**If a clock responds to its direction of travel, which variations survive every orthogonal-frame test?** `MODEL` In the [orthogonal comparison for a scalar clock](appendix-a-native-transverse-probe-resolution.md#mirror-arc-all-orthogonal-clock-triads), attach a unit tangent $u$ to a point $x$ on the sphere. Let the reading per unit of angular length be a continuous positive function $W(x,u)$. Assume reversal preserves the reading on an infinitesimal segment, so $W(x,u)=W(x,-u)$. After an angle $t$ along a great circle, the position and tangent are $G_t(x,u)=(x\cos t+u\sin t,-x\sin t+u\cos t)$. The instrument integrates with respect to angular length and compares the direct arc with half the total along the two legs of the detour.

`ARGUED` Every signed orthogonal frame and every choice of direct edge report equality exactly when there is a single constant $c$ such that, along each great-circle trajectory, $W-c$ has period $\pi/2$ and mean zero over that period. To see necessity, cycle the choice of direct edge around an orthogonal triangle. Its three readings agree. Reversibility allows either orientation of an edge. Two adjacent quadrants can each be completed to a triangle using the same perpendicular axis. The shared edge gives equal readings on those quadrants. Starting anywhere on a great circle, each successive quarter therefore accounts for one fourth of the full-circle reading. Differentiating the moving integral gives $W(G_{\pi/2}(x,u))=W(x,u)$. The quarter reading now depends only on the unoriented normal axis of the circle. Two circles with perpendicular normals supply two edge planes of one orthogonal triangle and hence have the same reading. Any two normal axes have a common perpendicular, so every quarter reading equals a single value $c\pi/2$. Conversely, the stated period and mean give equality in every comparison.

For a unit vector $a$ and $0<|\eta|<1$, set $W(x,u)=1+\eta\,\operatorname{Re}[(a\cdot x+i\,a\cdot u)^4]$. The complex number in brackets has modulus at most one, and reversing travel conjugates it. Travel through angle $t$ multiplies it by $e^{-it}$, so the perturbation integrates to zero on every quarter. Set $a=x=e_1,u=e_2$ and stop early at the rational endpoint $(3/5,4/5,0)$. Writing $\alpha$ for this angle, the signed difference from the uniform clock is $\eta\sin(4\alpha)/4=-84\eta/625$.

The same short arc tests the entire invisible family. Retain the quarter measurements and add one fixed angle $\alpha=\arccos(3/5)$ at every starting point and tangent. If every added measurement reads $c\alpha$, differentiating the moving integral shows that $\alpha$ is also a period along each trajectory. If $\alpha/\pi$ were rational, $e^{i\alpha}$ would be a root of unity and $2\cos\alpha$ an algebraic integer. Its value $6/5$ is a nonintegral rational. The angles generated by $\alpha$ and $\pi/2$ are therefore dense modulo a full turn. Continuity makes the reading along each trajectory constant at its common mean $c$. Applying this test to a physical clock requires a law for its motion and readout.

<a id="mirror-arc-directional-clock-minimum-angular-degree"></a>

**Can a reversible clock with only quadratic directional anisotropy evade all the orthogonal arcs?** `MODEL` In the [reversible directional-clock experiment](appendix-a-complementary-calibration-design.md#mirror-arc-directional-quarter-clock-blindness), fix the position $x$ and rotate the unit tangent $u$ within its tangent plane. Measure directional dependence by the largest Fourier degree in that angle, allowing the coefficients to vary continuously with position. Reversibility leaves only even degrees.

`ARGUED` Four is the minimum directional degree of a nonuniform positive clock passing all orthogonal comparisons. The earlier quartic clock gives the upper bound. At $x\perp a$ its angle-dependent term is proportional to $(a\cdot u)^4$ and has a fourth harmonic. For the lower bound subtract the common mean from the clock, writing $F$ for the difference. The oriented frame $(x,u,x\times u)$ identifies $F$ with a continuous function on $SO(3)$. Rotation about the first body axis changes the tangent. Rotation about the third advances along a great circle. At directional degree at most two the first axis allows only weights $-2,0,2$. Quarter periodicity and zero mean along each great-circle trajectory allow only nonzero multiples of four for the third axis.

Use the Peter–Weyl decomposition and consider each integer-spin $\ell$ component for right rotations. A quarter turn about the third axis fixes this component and takes the first axis to the second, so the angular momentum operators obey $\|J_xv\|,\|J_yv\|\le2\|v\|$. Also $\|J_zv\|\le\ell\|v\|$. The sum of the three squared operators is $\ell(\ell+1)$ times the identity. A nonzero component must therefore satisfy $\ell(\ell+1)\le8+\ell^2$. A nonzero weight divisible by four requires $\ell\ge4$, leaving five finite calculations. [Peter–Weyl decomposition](https://www.math.columbia.edu/~woit/notes14.pdf) · [Homogeneous polynomial representations of rotations, chapter 8](https://www.math.columbia.edu/~woit/QMbook/qmbook.pdf)

Index the degree-$2\ell$ monomials in two variables by $j=0,\ldots,2\ell$, with third-axis weight $j-\ell$. For $M=2J_x$ the only possible nonzero entries are $M_{j+1,j}=2\ell-j,\ M_{j-1,j}=j$, omitting indices outside the range. The first-axis condition gives $Tv=0$ for $T=M(M^2-16I)$. Retain all columns allowed by the third axis. The following minors use weights to index their rows and columns.

| $\ell$ | Columns | Rows | Minor |
| --- | --- | --- | ---: |
| 4 | $-4,4$ | $-3,1$ | 16128 |
| 5 | $-4,4$ | $-5,1$ | 6048 |
| 6 | $-4,4$ | $-5,1$ | 69120 |
| 7 | $-4,4$ | $-7,1$ | 5940 |
| 8 | $-8,-4,4,8$ | $-7,-5,1,5$ | 817496064000 |

The nonzero minors give independence of every retained set of columns. Thus all components vanish, and continuity gives $F=0$ everywhere. In particular the orthogonal budgets determine uniformity when the reading per unit angle is itself a quadratic form in the tangent. Taking the square root of a quadratic form changes its directional Fourier content and calls for a separate test.

<a id="mirror-arc-riemannian-quarter-clock-rigidity"></a>

**If a clock measures the length of fixed tracks in an unknown positive metric, do all orthogonal comparisons determine the metric?** `MODEL` Fix the tracks to be great circles of the unit round sphere. For a round-unit tangent $u$, the reading per unit of round angular length is $W(x,u)=\sqrt{g_x(u,u)}$, where $g$ is a continuous positive Riemannian metric. Compare each quarter arc with the average length of two quarter arcs. The tracks in this experiment are specified using the round metric.

`ARGUED` Equality in all comparisons forces $g=c^2g_{\rm round}$, where $c>0$ is the common mean reading. The [directional-clock criterion](appendix-a-complementary-calibration-design.md#mirror-arc-directional-quarter-clock-blindness) gives quarter periodicity and mean $c$ along every great-circle trajectory. Consider $h=W^2$. Its first-body-axis weights lie in $-2,0,2$. Its third-axis weights are multiples of four, now including zero. The angular momentum bound in the [directional degree calculation](appendix-a-complementary-calibration-design.md#mirror-arc-directional-clock-minimum-angular-degree) again gives $\ell\le8$. Only $\ell=8$ could contribute weights $\pm8$. For the matrix $T=M(M^2-16I)$ there, the minor with columns $-8,-4,0,4,8$ and rows $-7,-5,-3,1,5$ is $274678677504000$, eliminating that entire degree. Along the great circle from each initial frame $b$ we thus have

$$
h_b(t)=A+P\cos(4t)+Q\sin(4t).
$$

The coefficients $A,P,Q$ are restrictions of polynomials in the rotation matrix entries. The finitely many surviving integer-spin matrix coefficients occur in tensor powers of the standard three-dimensional representation, and extracting the three harmonics is linear. Positivity gives $A>\sqrt{P^2+Q^2}$.

Put $v=(P^2+Q^2)/A^2$. The common orbit mean gives $\sqrt A\,F(v)=c$, where

$$
F(v)=\frac1{2\pi}\int_0^{2\pi}\sqrt{1+\sqrt v\cos t}\,dt,\qquad 0\le v<1.
$$

This function is analytic on $0<v<1$ and satisfies no nonzero polynomial relation $H(v,F(v))=0$. Indeed, as $v\uparrow1$, the size of $-F'(v)$ grows on the order of $\log(1/(1-v))$. After differentiation, near $t=\pi$ the integrand for the negative derivative is bounded above and below by positive constants times $1/\sqrt{1-v+(t-\pi)^2}$, and the contribution away from this neighborhood stays bounded. The derivative of an algebraic function is algebraic by implicit differentiation of its minimal polynomial. A function $Y$ diverging more slowly than every negative power of $1-v$ cannot satisfy a polynomial relation. In $\sum a_j(v)Y^j=0$, factor out the smallest order of vanishing of the coefficients at $v=1$, then divide by the largest power of $Y$ among terms of that order. Exactly one term has a nonzero limit as $v\uparrow1$.

If $v$ varies, take a line in the dense rational Cayley chart of the rotation group on which $v=v(s)$ is a nonconstant rational function. The coefficient $A$ is rational in $s$ as well. The parameter $s$ is algebraic over $\mathbb C(v)$, so $F(v(s))=c/\sqrt{A(s)}$ is algebraic over that field. Such a relation on an open interval extends by analyticity throughout $0<v<1$, contradicting the preceding argument. Thus $v$ is constant, and so is $A$.

If the constant $v$ were positive, $(P+iQ)/|P+iQ|$ would define a continuous map from $SO(3)$ to the unit circle. One full turn about the third axis shifts the initial phase of the trajectory, so its image winds four times, with sign set by orientation. Two full turns give a contractible loop in $SO(3)$ whose image would have winding number $\pm8$, an impossibility. This is where the $720^\circ$ closure of §30.8 enters the measurement. It follows that $P=Q=0$ and $h=c^2$. Polarization in each tangent plane gives the claimed metric. The measurement calibrates lengths along specified tracks on a two-dimensional space. Proper times of moving clocks require a spacetime model.

<a id="mirror-arc-octant-all-frame-holonomy"></a>

**If one and two orthogonal steps have identical phase transport in every frame, what curvature can remain?** `MODEL` Independently of the [local clock weight](appendix-a-native-transverse-probe-resolution.md#mirror-arc-all-orthogonal-clock-triads), put a smooth $U(1)$ connection on the oriented unit sphere. Write its curvature in real units as $B\,dS$, with loop phase $\exp(i\int B\,dS)$. Compare direct transport from $x$ to $y$ with transport via $z$. The three endpoints are orthogonal, and the short great-circle edges bound an octant of area $\pi/2$. Reversing the orientation conjugates the phase. The comparison allows every continuous rotation of the test triangle. The readout is the relative geometric phase of parallel transport along the two spatial routes. The scalar clock experiment above synchronizes arrival using two constant angular speeds and no stops. If another timing protocol inserts a stationary wait, the spatial tangent vanishes during the wait and transport on that segment is the identity. A physical measurement of this geometric phase must cancel any dynamical phase accumulated while moving or waiting.

`ARGUED` Real-valued flux readings on all rotated octants determine $B$ uniquely. To see this, suppose a continuous difference field integrates to zero on every octant. Linear combinations of the eight signed octant indicators give the constant function, $\operatorname{sgn}z$ and $\operatorname{sgn}x\,\operatorname{sgn}y$, up to sets of area zero. The field is orthogonal to all their rotations. The constant tests degree zero. In every odd degree $\ell$, the pairing of $\operatorname{sgn}z$ with the zonal harmonic $P_\ell(z)$ is nonzero because

$$
\int_0^1 P_\ell(t)\,dt=\frac{P_{\ell-1}(0)-P_{\ell+1}(0)}{2\ell+1}\ne0
$$

by the alternating signs of consecutive even Legendre values at zero. For each even $\ell\ge2$, $\operatorname{sgn}x\,\operatorname{sgn}y=\operatorname{sgn}(\sin2\phi)$ pairs nontrivially with the real harmonic $P_\ell^2(z)\sin2\phi$. The azimuthal integral is four, and

$$
\int_{-1}^1P_\ell^2(t)\,dt=\int_{-1}^1(1-t^2)P_\ell''(t)\,dt=4
$$

by integration by parts, $P_\ell(\pm1)=1$ and $\int_{-1}^1P_\ell=0$. The superscript denotes associated Legendre order two. Each harmonic degree is irreducible under rotations and occurs once on the sphere. The closed linear span of the rotations therefore contains every degree, forcing the difference field to vanish. [Spherical harmonics and rotation representations, §8.3](https://www.math.columbia.edu/~woit/QMbook/qmbook.pdf)

If the instrument records just the unit complex phase, every octant loop reads one exactly when $B$ is a constant $4m$ for some $m\in\mathbb Z$. The real flux varies continuously with rotation but takes values in $2\pi\mathbb Z$, hence is constant at $2\pi m$ on the connected rotation group. Subtracting the field $4m$ makes all real octant integrals zero, so uniqueness gives the claim. Substitution proves the converse. The total flux divided by $2\pi$ gives first Chern number $8m$. For a globally defined potential one-form, Stokes' formula gives zero total flux, leaving only $m=0$.

One additional rational preparation excludes all $m\ne0$ with exact phase readings. Take the endpoints $e_1,e_2$ and pivot $(2,2,1)/3$. The short-arc triangle has area $\Omega$ with $\tan(\Omega/2)=1/7$, so $\cos\Omega=24/25$. If $\Omega/\pi$ were rational, $e^{i\Omega}$ would be a root of unity and the rational algebraic integer $2\cos\Omega=48/25$ would have to be an integer. Thus the extra phase $\exp(4im\Omega)$ equals one exactly at $m=0$. A uniform threshold for noisy phase readings additionally needs a bound on the candidate Chern numbers.

<a id="mirror-arc-orthogonal-clock-synchronization-drift"></a>

**If reversing travel can change the clock rate, how can one distinguish a drift from the synchronization assigned to the endpoints?** `MODEL` On the unit sphere take a continuous scalar $L(x)$ and a smooth real one-form $\alpha$. Per unit of angular length the clock reads $W(x,u)=L(x)+\alpha_x(u)>0$ in the unit tangent direction $u$. It accumulates only while moving. Write $J(x,y)=\int_x^y\alpha$ for the drift on the directed edge, which changes sign on reversal. Use the [all-frame comparison with half the detour total](appendix-a-native-transverse-probe-resolution.md#mirror-arc-all-orthogonal-clock-triads), recording all choices of direct edge in both travel directions.

`ARGUED` If each direct reading equals half the total on its two-leg detour, then $L$ is constant and $\alpha=0$. Adding a comparison to the one with both routes reversed gives the original all-frame scalar criterion, forcing $L$ to be constant. Subtracting isolates the drift. Write $a,b,c$ for its three readings oriented cyclically around one triangle. Cycling the direct edge gives $2a=-b-c,\ 2b=-c-a,\ 2c=-a-b$, so all three vanish. Every rotated octant therefore has zero real circulation around its boundary. Stokes' formula and [uniqueness from real flux on all rotated octants](appendix-a-complementary-calibration-design.md#mirror-arc-octant-all-frame-holonomy) imply $d\alpha=0$. The sphere is simply connected, so $\alpha=df$. For any perpendicular $x,y$, we have $0=J(x,y)=f(y)-f(x)$. A common perpendicular compares any two points, forcing $f$ to be constant.

The same instrument can retain the cumulative readings on both routes, isolate the drift by reversing travel, and subtract the full detour total from the full direct total. Under this convention all frame differences vanish exactly when $\alpha=df$. The loop integral measures the octant flux of $d\alpha$, and every endpoint synchronization offset $f(y)-f(x)$ cancels from that difference. Returning to half the detour total leaves $(f(y)-f(x))/2$ from a pure synchronization offset in each comparison. For example, $f(x)=h x_1$ contributes $-h/2$ from $e_1$ to $e_2$. If the magnitude of every half-weight comparison of this pure drift is at most $\epsilon$, perpendicular endpoints have $f$ values within $2\epsilon$, so globally $\sup f-\inf f\le4\epsilon$. The choice of comparison determines whether the synchronization offset itself is observable.

<a id="mirror-arc-orthogonal-light-conformal-clock-rates"></a>

**Can clocks at different places run at different rates in a spacetime where the normalized orthogonal light budgets agree in every frame?** `MODEL` On $\mathbb R\times S^2$ take the stationary spacetime metric

$$
ds^2=-V(x)^2(dt-\omega_x(dx))^2+h_x(dx,dx).
$$

Here $V$ is smooth and positive, $h$ is a positive spatial quadratic form, and $\omega$ is a smooth real one-form. Fix the synchronization coordinate $t$ and assume $\|\omega\|_{h/V^2}<1$, giving positive coordinate travel time for future-directed light in every spatial direction. Guide light pulses along the designated round great-circle edges and take zero delay at a turn. Light traverses both the single direct edge and the two-leg detour at its physical speed. Divide the recorded detour time by two in the data analysis to obtain its per-leg budget. [Optical geometry of stationary spacetimes](https://arxiv.org/abs/0811.2877)

`ARGUED` Every directed orthogonal comparison agrees exactly when, in the specified synchronization, the metric has the form

$$
ds^2=V(x)^2\bigl(-dt^2+c^2\,d\Omega^2\bigr),\qquad c>0 .
$$

Setting $ds^2=0$ and taking the future branch gives $dt=\sqrt{h(dx,dx)}/V+\omega(dx)$. Adding a comparison and the one obtained by reversing both routes tests the positive optical metric $h/V^2$ in all frames. The [metric result for fixed round tracks](appendix-a-complementary-calibration-design.md#mirror-arc-riemannian-quarter-clock-rigidity) gives $h/V^2=c^2g_{\rm round}$. Subtraction isolates the directed drift. The [orthogonal comparison for a one-form](appendix-a-complementary-calibration-design.md#mirror-arc-orthogonal-clock-synchronization-drift) gives $\omega=0$. Conversely, substitution gives coordinate travel times $c\pi/2$ and $c\pi$ and identical normalized budgets. Every smooth positive $V$ gives the same readings. The actual arrival times for a common departure differ by $c\pi/2$.

An ideal clock at rest at $x$ satisfies $d\tau_x=V(x)\,dt$. For example take $V(x)=(5+x_3)/5$. Send two successive pulses from the south pole to the north pole along the same fixed route. Stationarity makes the coordinate intervals at emission and reception equal. On the local clocks the received period divided by the emitted period is $(6/5)/(4/5)=3/2$, and the frequency ratio is $2/3$. Choosing $V\equiv1$ gives identical orthogonal light budgets and a polar period ratio of one. Orthogonal light propagation calibrates the optical geometry. A comparison of clocks or pulse periods supplies the additional observable for local proper rates. The example specifies a measurable freedom without prescribing matter or gravitational field equations.

<a id="mirror-arc-prime-throat-signed-octant-word"></a>

**If the same generators are each used once, which observation can reveal their order?** `MODEL` Take the norm-five prime rotor $1+2i$ from the information-generability lab. Here it acts by left multiplication $A(q)=(1+2i)q$ on a quaternion register. The source lab acts on spatial directions by rotor conjugation. Use the signs from three orthogonal cuts to label the spatial octant and also record the four normalized coordinate squares. Choose the output representative with $w>0$ to fix its overall sign. [§30.6](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s06-information-generability-and-missing-arc-gaps.md) · [lab source](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/arc-completeness-missing-gap-sandbox/main.js) · [§30.7](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md) · [lab source](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/octant-taiji-sphere-nesting-sandbox/main.js)

Use the throat operation $J(q)=\bar q i$, namely $J(w,x,y,z)=(x,w,-z,y)$. Starting at $q=(0,1,1,1)$, integer arithmetic gives
$$
A(Jq)=(1,2,-3,-1),\qquad J(Aq)=(1,-2,-3,-1).
$$
`ARGUED` Both outputs have squared norm $15$ and all four squared coordinate shares agree at $(1,4,9,1)/15$. Their spatial octants are $(+,-,-)$ and $(-,-,-)$. The squared projection $(w+x)^2/(2\|q\|^2)$ onto the common waist ray $(1,1,0,0)$ gives $3/10$ and $1/30$. Adding this one rational reading reveals an order contrast of $4/15$. [§30.8](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md) · [lab source](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/taiji-klein-mobius-reflux-sandbox/main.js)

Append six identical $A$ steps to each instruction sequence. Both now use seven $A$ operations and one $J$. Inverting their known common rotation for calibration recovers the same contrast. This borrows the seven-to-one counts of the first Spectre/Mystic substitution column as a controlled word inventory. The seven outer chairs and central chair of Chair44 specify a spatial assembly. Its legality and the aperiodicity question require the respective tile matching rules. The experiment here measures how much order information survives in counts. [§30.9](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md) · [lab source](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/spectre-chair44-taiji-klein-sandbox/main.js)
