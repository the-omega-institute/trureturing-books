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

Take antipodal nominal directions $n,-n$ on the unit sphere and cap radii $\alpha-t,\pi-\alpha-t$, where $0<t\le\min(\alpha,\pi-\alpha)$. The angular gap is $2t$. Write $s=\sin\alpha$. In a fixed three-coordinate frame let $\sigma_i>0$ be the coordinate error units, giving the norm $\|x\|_{\infty,\sigma}=\max_i|x_i|/\sigma_i$. Define $B_\sigma=\prod_i[-\sigma_i,\sigma_i]$ and $S=\|\sigma\|_2$, and put

$$
h_*=\max\{n\cdot w:w\in B_\sigma,\ 0\le n\cdot w\le s\|w\|_2\}.
$$

### Sharp uniform threshold {#frame-test-antipodal-sine-sharp}

When $\sin t\le\min_i\sigma_i/S$, the full box distance is exactly $D=2s\sin t/h_*$. The threshold includes equality. Above it some admissible radius allocation and nominal direction violate the formula. For equal coordinate error units the threshold is $1/\sqrt3$.

Exchange the candidates if needed so that $\alpha\le\pi/2$. Write the two unit reports' difference as $2\sin\ell\,v$, with a unit direction $v$ of height $n\cdot v=\sin\beta>0$ and $\beta,\ell\in[0,\pi/2]$. The midpoint lies in $v^\perp$ and has length $\cos\ell$. Its attainable height interval meets the interval imposed by the caps exactly when $\sin\beta\sin\ell\ge s\sin t$ and $|\beta-\ell|\le\alpha-t$. If $\sin\beta\le s$, rescaling $v$ into $B_\sigma$ gives the box lower bound. If $\sin\beta>s$, rotate by $\delta=\beta-\alpha$ to reach height $s$. With $a=\min_i\sigma_i/S$, the ratio of box norms after and before rotation is at most $\cos\delta+\sqrt{a^{-2}-1}\sin\delta$ for $\delta\le\arccos a$. For larger rotations the bound $1/a$ follows from $\|v\|_{\infty,\sigma}\ge1/S$. Feasibility requires $\ell\ge t+\delta$. When $\sin t\le a$, the sine ratio $\sin(t+\delta)/\sin t$ dominates the corresponding box norm gain.

If $h_*<\sum_i|n_i|\sigma_i$, the cone constraint is tight at a maximizing box point. Its unit direction attains the distance with $\ell=t$. If the height reaches $\sum_i|n_i|\sigma_i$, use a highest box corner. Its unit height $r$ lies between $\sin t$ and $s$, so $\sin\ell=s\sin t/r$ attains the distance. Sharpness follows from a nominal axis near a box corner. The narrowest error coordinate gives first-order box norm gain $\sqrt{a^{-2}-1}$ under rotation. When $\cot t$ is smaller, a feasible difference whose direction has height just above $s$ improves on the cone formula. [Sharp weighted threshold](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7296135853) · [Equal-weight threshold and counterexample](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7295924532)

### Midpoint test for a finite angular gap {#frame-test-antipodal-midpoint-box}

Write the cap conditions as $n\cdot p\ge A$ and $n\cdot q\le B$, with $-1\le B<A\le1$. To test whether the box distance is at most $\tau>0$, take $p-q=\tau w$ and put $h=n\cdot w$, $R=\|w\|_2^2$. Only box slices with $h\ge(A-B)/\tau$ need consideration. If $R\le4/\tau^2$, the midpoint is perpendicular to $w$ and has squared length $1-\tau^2R/4$. Its largest attainable height in direction $n$ is

$$
P=\sqrt{(1-\tau^2R/4)(1-h^2/R)}.
$$

The cap constraints impose a midpoint height interval centered at $(A+B)/2$ with half-width $(\tau h-A+B)/2$. A pair of sphere reports exists exactly when the intervals meet. At fixed $h$, the squared lengths on the box slice fill a closed interval. After capping its upper endpoint at $4/\tau^2$, $P$ is largest at the allowed squared length closest to $2h/\tau$. The maximum squared length occurs at a box-slice vertex. The minimum uses coordinates $w_i=\operatorname{sgn}(n_i)\min(\sigma_i,\mu|n_i|)$ with $\mu\ge0$ determined by the height equation. For real algebraic data, squaring the positive height threshold leaves a polynomial sign test of degree at most four on each branch. [Exact midpoint test and maximum-length counterexample](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7295662701)

### Axis and body-diagonal frames {#frame-test-antipodal-frame-comparison}

For equal error units, exchange the candidates if needed to take $\alpha\le\pi/2$. Aligning the nominal axis with a coordinate axis gives full box distance $2\sin t\max(s,\cos\alpha/\sqrt2)$ over the entire angular range. For body-diagonal alignment define $\mu(s)=\sqrt{(1-3s^2)/2}$ for $s\le1/3$ and $\mu(s)=s/\sqrt3+\sqrt{1-s^2}/\sqrt6$ for $s\ge1/3$. When $s\le1/3$ the distance is $2\sin t\,\mu(s)$. When $s\ge1/3$ it is the smaller of $2\sin t\,\mu(s)$ and $2\cos(\alpha-t)/\sqrt3$. Log concavity along the allowed difference directions reduces this comparison to the direction of height $s$ and the nominal axis. [Full angular ranges for both frames](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7296041567)

At $s=1/2$ the body-diagonal frame increases the distance divided by $2\sin t$ from $\sqrt6/4$ to $(3\sqrt2+2\sqrt3)/12$, about $4.88\%$. The angular budgets coincide. The change comes from the box defined by the coordinate error units. [Crossover between frame coefficients](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7295654466)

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
