# D.5 Ray Catalogues and Mirror Contrast

[Ternary comparisons on a rectangle](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-ternary-rectangle) motivate a more general question. Given a catalogue of rays, which signs can an observer recover, and how many operations are needed? The answer depends on the catalogue, the target contrast, and the reference used for the final reading.

## D.5.1 Signed and projective comparisons of order {#mirror-ou-native-ternary-projective-reading}

`MODEL` An instrument retaining only spinor rays can compare two endpoints by the projective overlap $P(U,V)=\langle U,V\rangle^2$. The ternary operation is well defined on rays since a change of any input sign can only change the overall output sign. Comparing the two ordered predictions with $C$ gives

$$
P_\pm=(S\pm D)^2,\qquad P_+-P_-=4SD,\qquad
S=G_{QA}G_{BC}+G_{QB}G_{AC}-G_{QC}G_{AB}.
$$

Changing the sign of any one representative changes the signs of both $S,D$, so both readings and their difference are independent of the representatives. This ordered projective test distinguishes the completions exactly when $SD\ne0$. For example take $Q=1,A=i,B=j,C=k$. The four spinors are pairwise orthogonal, with $D=1$ and $S=0$. The completions are $k,-k$. Their signed AXIOM-Ω readings are one and zero, while both projective readings are one. Order information can therefore be lost even at full rank.

On the native rectangle put $h=\sin^2a\sin^2b$. The absolute difference of the correct and reversed projective readings is $4h(1-h)$. This distinguishes the completions for every nondegenerate rectangle with strictly acute edges. At $a=b=\pi/2$ the limiting rectangle has four pairwise orthogonal vertices and the projective difference again vanishes. For two short edges the leading difference is $4a^2b^2$, giving the scale an order-sensitive reading must resolve.

## D.5.2 Which signs are missing from a catalogue of rays? {#mirror-ou-ray-gram-cycle-signs}

[Which signs are missing from a catalogue of rays?](ch03-s04-s01-finite-signed-hopf-grid.md#hopf-ray-ou-ray-gram-cycle-signs)

## D.5.3 How much separation can one extra ternary operation give? {#mirror-ou-ray-three-step-optimum}

[How much separation can one extra ternary operation give?](ch03-s04-s01-finite-signed-hopf-grid.md#hopf-ray-ou-ray-three-step-optimum)

## D.5.4 Joint closure of the two mirror outputs {#mirror-ou-mirror-joint-reachability}

[Joint closure of the two mirror outputs](ch03-s04-s01-finite-signed-hopf-grid.md#hopf-ray-ou-mirror-joint-reachability)

## D.5.5 A rational ray with unattained unit contrast {#mirror-ou-ray-congruence-obstruction}

[A rational ray with unattained unit contrast](ch03-s04-norm-thirty-ray-contrast.md#hub-ou-ray-congruence-obstruction).

## D.5.6 Can a hub of squared norm thirty attain unit contrast? {#mirror-ou-norm30-mod-four}

[Can a hub of squared norm thirty attain unit contrast?](ch03-s04-norm-thirty-ray-contrast.md#hub-ou-norm30-mod-four).

## D.5.7 Which integer hubs can only approach unit contrast? {#mirror-integer-hub-height}

[Which integer hubs can only approach unit contrast?](ch03-s04-norm-thirty-ray-contrast.md#hub-integer-hub-height).

## D.5.8 What does it cost to distinguish mirrors on a shrinking arc? {#mirror-shrinking-arc-cost}

[What does it cost to distinguish mirrors on a shrinking arc?](ch03-s04-norm-thirty-ray-contrast.md#hub-shrinking-arc-cost).

## D.5.9 Can a hub attaining unit contrast in finitely many operations lie arbitrarily near the identity? {#mirror-finite-unit-contrast}

[Can a hub attaining unit contrast in finitely many operations lie arbitrarily near the identity?](ch03-s04-norm-thirty-ray-contrast.md#hub-finite-unit-contrast).

## D.5.10 How much contrast survives a paired-zero readout of a perfect geometric test? {#mirror-ou-ray-rh-binary-transport}

`MODEL` Let the ordered spinor comparison first generate a classical bit $X$, with click probabilities $P_+,P_-$ on the mirrors. Use the same gain $g>0$ to convert this bit to a clock lag $gX$, then independently draw a signed ordinate $\Gamma$ from the full centered Poisson spectrum. Let the probe click, $Y=1$, with probability $(1-\cos(gX\Gamma))/2$. Observing only this probe gives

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

A different order of observation changes the cost. Use the [biased spectral comparison](#mirror-ou-ray-rh-biased-comparison) below to convert the predicted geometric probabilities to lags before probing the zeros. Let the geometric gap be $\Delta>0$ and fix gain $g>0$. Centering at the mean of the two predictions and adding a known bias gives candidate lags $0,2\lambda$, where $\lambda=g\Delta/2$. The zero lag never clicks. On the other candidate each independent readout clicks with probability $u=(1-F(2\lambda))/2$. For $0<u<1$ the minimum number of readouts needed for a miss probability at most $\alpha\in(0,1)$ is $\lceil\log(\alpha)/\log(1-u)\rceil$.

`ARGUED` For the prime hubs $h_p$ above, the two-operation conjugation test gives $\Delta=16p/(p^2+3)^2$, so $\lambda\sim8g/p^3$. The full centered Poisson spectrum satisfies $1-F_\eta(t)\sim c_\eta|t|\log(1/|t|)$. Alternatively truncate to a fixed bandwidth $B$ containing positive mass and renormalize the spectrum. Write $V_B>0$ for its second moment. The finite spectrum gives $1-F_B(t)=V_Bt^2/2+O(t^4)$. At fixed allowed miss probability the independent readout counts then satisfy

$$
M_{\rm full}\sim \frac{\log(1/\alpha)}{24g c_\eta}\frac{p^3}{\log p},
\qquad
M_B\sim\frac{\log(1/\alpha)}{64g^2 V_B}\,p^6 .
$$

If the powered test above is run first, using $O(\log p)$ ternary operations with reusable preparations, then $\Delta\to1$ and the full-band click probability tends to $(1-F_\eta(g))/2>0$. A uniformly bounded number of independent readings suffices as $p$ grows. The same holds for a bounded spectrum satisfying $F_B(g)<1$. This calculation assumes an instrument with the stated gain and prediction-dependent bias. It counts independent readings. Elapsed time also depends on preparation, calibration, and the duration of each reading.

## D.5.11 Exact unit contrast at the native tetrahedral hub {#mirror-ou-ray-native-joint-subgroup}

[Exact unit contrast at the native tetrahedral hub](ch03-s04-s01-finite-signed-hopf-grid.md#hopf-ray-ou-ray-native-joint-subgroup)

## D.5.12 Which four-dimensional ray catalogues require the second operation? {#mirror-ou-ray-ternary-depth-classification}

[Which four-dimensional ray catalogues require the second operation?](ch03-s04-s01-finite-signed-hopf-grid.md#hopf-ray-ou-ray-ternary-depth-classification)

## D.5.13 Can a paired-zero projection read a mirror sign? {#mirror-ou-ray-rh-biased-comparison}

`MODEL` Use the critical-line theorem [@thm-ou-ch03-imported-rh]. Use this chapter's full, zero-centered signed Poisson spectrum, $F_\eta(t)=\mathbb E\cos(t\Gamma)$. On the star catalogue suppose an interface directly converts the ordered projective reading's displacement from the mean of the two predictions into a signed lag. With gain $g>0$ the mirrors give opposite lags $\pm\lambda$, where $\lambda=8g|wxyz|$. Pairing the zeros makes $F_\eta$ even, so this spectral reading at zero bias agrees exactly on the two signs.

If the instrument can add the same known bias $b=\lambda>0$ before projection, the two tested lags become $0,2\lambda$. The click probability $(1-F_\eta(t))/2$ then vanishes at zero and is positive on the other mirror. Indeed every signed zero ordinate carries positive mass. Equality $F_\eta(2\lambda)=1$ would require $2\lambda\gamma\in2\pi\mathbb Z$ for every positive ordinate. Equidistribution of their phases on the circle for every fixed nonzero $\lambda$ rules this out. [Ford & Zaharescu](https://www.ford126.web.illinois.edu/wwwpapers/fz.pdf)

As $\lambda\downarrow0$ the single-trial click probability on the other mirror satisfies $p\sim c_\eta\lambda\log(1/\lambda)$, where $1-F_\eta(t)\sim c_\eta|t|\log(1/|t|)$. For $M$ independent trials the probability of no click is $(1-p)^M$. At fixed allowed miss probability $0<\alpha<1$, the least sufficient integer count is $\lceil\log\alpha/\log(1-p)\rceil$ for $0<p<1$. This requires the instrument to impose and calibrate the signed lag before the zero phase is drawn.

`ARGUED` If the instrument first reports a projective click $X\in\{0,1\}$ and runs the arithmetic program on that record, attainable sign discrimination has a further bound. Let the probability of $X=1$ be $P_+,P_-$ on the two mirrors. Given $X$, the downstream program may draw zero ordinates independently, select a bias, and generate a random output $Y$. Write $u=\Pr(Y=1\mid X=1)$ and $v=\Pr(Y=1\mid X=0)$ for its conditional click probabilities, using the same program on both mirrors. Total probability gives

$$
|\Pr_+(Y=1)-\Pr_-(Y=1)|
=|P_+-P_-|\,|u-v|\le |P_+-P_-|.
$$

On several independent inputs, the difference between the predictions of any subsequent test is likewise bounded by the total variation distance of the raw record laws, since the conditional probability of each output event lies between zero and one. This constraint uses only the passage of information between instruments and holds for any positive probability spectrum.

On the rectangular star $h=q_+$ and its mirror, $xy=wz$ gives single-trial probability $p=\sin^2a\sin^2b$ on one preparation and zero on the other. The total variation distance of $M$ raw clicks is exactly $1-(1-p)^M$. Every record except the all-zero record occurs only on the first preparation. If false positives on the second are forbidden, declaring a positive after any click attains the smallest possible miss probability $(1-p)^M$. Thus as $a=b$ shrinks, the sample size at fixed miss level grows as $a^{-4}$. The logarithmic factor from the Poisson probe in the preceding comparison uses direct control of a continuous lag. Its gain and precision are additional physical inputs.

<a id="mirror-octahedral-phase-readout"></a>

**How many oriented octahedral loops can paired zeros distinguish?** `MODEL / ARGUED` Take as vertices the six signed coordinate directions reachable from $1$ in §38.18. Join successive perpendicular vertices by their short great-circle arcs and lift each arc horizontally. Every integral edge cycle on this octahedral sphere bounds an integral sum of faces. Two such fillings differ by an integer multiple of the whole sphere. Each oriented face contributes area $\pm\pi/2$, so the area classes modulo $4\pi$ give exactly eight Hopf phases $e^{ik\pi/4}$, $0\le k<8$. Choose the orientation giving positive phase around one face. Repeating the vertex loop of register $42$ realizes every class. Covering all eight faces once with the sphere orientation returns phase $1$. This transport uses vertices prepared by the 64 gates and a separately implemented horizontal lift. [Six-axis orbit and register 42](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#ou-native-rh-area-hurwitz-orbit)

`CERT` Let the instrument convert the principal magnitude $d(\phi)=\arccos(\cos\phi)$ of the returned phase $e^{i\phi}$ to a real delay $gd(\phi)$ and read the mean cosine over a symmetric zero distribution. For any number of unbiased gains, $k$ and $-k$ have equal readings. With the first actual pair $\pm\gamma_1$ and gain $g=1/\gamma_1$, one mean takes five values $1,1/\sqrt2,0,-1/\sqrt2,-1$. To recover all eight classes, append two positively oriented face loops in a second preparation before taking the principal magnitude and reading the mean. The two preparations give $(\cos\phi,-\sin\phi)$. The eight vertices of this regular octagon have minimum distance $1/\sqrt2$ in the maximum norm. An absolute error below $1/(2\sqrt2)$ per coordinate identifies the class, and at equality the midpoint of a closest pair fits both. If the gain uses the reciprocal of the table value $\widehat\gamma_1=14.134725142$, the additional coordinate error is at most $\pi(3\times10^{-9})/\widehat\gamma_1<6.7\times10^{-10}$. The frozen critical-line declaration gives the real part. The ordinate and its precision come from the zero table. [Frozen critical-line declaration](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1) · [Odlyzko's zero table](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

For the full centered Poisson spectrum of width one, use the same geometric reference with $g=0.1/\pi$. Put $d_k=\min(k\bmod8,(-k)\bmod8)$. The real delay pair is $(d_k,d_{k+2})/40$. The eight integer pairs in order are $(0,2),(1,3),(2,4),(3,3),(4,2),(3,1),(2,0),(1,1)$. Two different classes differ by at least $1/40$ in one delay, and all delays lie in $[0,0.10]$. The slope bound on that interval puts the two normalized means at maximum-norm separation greater than $1.34/40$. Absolute error below $1.34/80$ per coordinate suffices. [Full-spectrum slope certificate from finite ordinates and the spectral tail](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#ou-native-rh-area-cosine-inversion)

<a id="mirror-s-arc-octant-clock-grid"></a>

**Can a constant-speed S-arc reproduce the phase of one octant?** `MODEL / ARGUED` Use complex coordinates centered on the outer circle in the §38.18 planar section. The outer semicircle has radius $R$ and the two arms of the inner S-arc have radii $pR,(1-p)R$. At the same planar arclength speed $v$, both routes take time $\pi R/v$, with fraction $p$ spent on the first arm of the S-arc. Read the principal phase magnitude of the horizontal lift of the S-arc relative to the outer arc. This measurement uses a specified Hopf connection and chart scale. At an equal split $p=1/2$, the flux formula gives $\Phi_R=\pi R^2/(1+R^2)$. The unit-diameter section at its original scale $R=1/2$ gives $\pi/5$. Calibrating the chart radius to $1/\sqrt3$ gives the octant magnitude $\pi/4$ exactly. The arrival times of the S-arc and its corresponding outer arc agree at each calibration. [Relative S-arc flux](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-s-arc-calibration) · [Horizontal lift of one octant](#mirror-octahedral-phase-readout)

Under the chapter's Cayley calibration the frozen critical-line declaration gives $R=|(\rho-1)/\rho|=1$. Write $x=2p-1$. The relative angle $\Phi_1(p)=(\pi/2)(1-\sqrt2\,x/\sqrt{1+x^2})$ decreases strictly on $0<p<1$. Thus the unique switch fraction giving $\pi/4$ is $p_*=(1+1/\sqrt7)/2$. This matches the fiber phase magnitudes of the two experiments. Constant planar speed specifies the clock for the S-arc experiment. [Frozen critical-line declaration](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1)

`ARGUED` Suppose the controller can switch only after $m$ of $N$ equal time intervals. Set the arm radii so that $p=m/N$. The two routes still take exactly the same total time. Put $e_N=\min_{1\le m<N}|\Phi_1(m/N)-\pi/4|$. Every finite $N\ge2$ gives $e_N>0$, and $\liminf_{N\to\infty}N^2e_N=7\pi/32$. Indeed $j=2m-N$ has the parity of $N$. For odd $N,j$ one has $N^2-7j^2\equiv2\pmod8$. For even $N,j$ their squared difference with coefficient seven is divisible by four, and irrationality rules out zero. Along sequences with $m/N\to p_*$,
$$
N^2|m/N-p_*|=\frac{|N^2-7j^2|}{2\sqrt7\,|1+\sqrt7 j/N|},\qquad |\Phi'_1(p_*)|=\frac{7\sqrt7\pi}{16}.
$$
On any subsequence with bounded $N^2e_N$ the optimizing fractions must tend to $p_*$. The numerator is at least two, giving the lower bound. For $N+j\sqrt7=(3+\sqrt7)(8+3\sqrt7)^k$ the norm stays two, both coefficients are odd, and $j/N\to1/\sqrt7$. These switches attain the limiting bound. `CERT` Switching after $31$ of $45$ ticks gives an error of approximately $0.000339485$ radians. The quadratic rate describes an optimal subsequence of tick counts.

- <a id="mirror-s-arc-rational-clock-split"></a>[Which travelling-clock readings are possible at the same arc spread, endpoints and total laboratory time?](ch03-s04-mirror-clock-resolution.md#clock-field-rational-clock-split)
- <a id="mirror-s-arc-fixed-clock-field"></a>[Which clock fields can S-arcs between one pair of endpoints measure?](ch03-s04-mirror-clock-resolution.md#clock-field-fixed-clock-field)
- <a id="mirror-s-arc-translated-clock-field"></a>[Can translations of one arc pair identify a spatial clock field with the split, radius and orientation fixed?](ch03-s04-mirror-clock-resolution.md#clock-field-translated-clock-field)
- <a id="mirror-s-arc-translated-orthogonal-response"></a>[Which clock-field readings improve when the translated apparatus is also turned through a right angle?](ch03-s04-mirror-clock-resolution.md#clock-field-translated-orthogonal-response)
- <a id="mirror-s-arc-reunion-gyroscope"></a>[Can two clocks on different Taiji arcs reunite with the same velocity and elapsed time, carrying gyroscopes a quarter-turn apart?](ch03-s04-mirror-clock-resolution.md#clock-field-reunion-gyroscope)
- <a id="mirror-s-arc-proper-speed-budget"></a>[How tightly does speed variance determine the proper-time deficit on a Taiji loop?](ch03-s04-mirror-clock-resolution.md#clock-field-proper-speed-budget)
- <a id="mirror-s-arc-reunion-clock-field"></a>[Which regional rate difference disappears when only the clock at reunion is read?](ch03-s04-mirror-clock-resolution.md#clock-field-reunion-clock-field)
- <a id="mirror-s-arc-rindler-reunion"></a>[When do the two clocks disagree in an accelerated laboratory?](ch03-s04-mirror-clock-resolution.md#clock-field-rindler-reunion)
- <a id="mirror-s-arc-local-speed-reunion"></a>[How can clocks regulated at constant local speed meet at one event?](ch03-s04-mirror-clock-resolution.md#clock-field-local-speed-reunion)
- <a id="mirror-s-arc-two-speed-curvature"></a>[Can two speed settings on the same arc guides distinguish laboratory acceleration from tidal curvature?](ch03-s04-mirror-clock-resolution.md#clock-field-two-speed-curvature)
- <a id="mirror-s-arc-planar-tidal-clock"></a>[With only one speed setting, can rotated guides and an intermediate clock reading recover tidal curvature?](ch03-s04-mirror-clock-resolution.md#clock-field-planar-tidal-clock)
- <a id="mirror-s-arc-two-speed-all-radii"></a>[If both paths keep reporting equal times as the apparatus shrinks, when does this force a uniform rate throughout the section?](ch03-s04-mirror-clock-resolution.md#clock-field-two-speed-all-radii)
- <a id="mirror-s-arc-finite-radii-rms"></a>[Can a finite set of shrinking arcs constrain the regional rate when every clock reading has an error allowance?](ch03-s04-mirror-clock-resolution.md#clock-field-finite-radii-rms)
- <a id="mirror-s-arc-finite-radii-hidden-lapse"></a>[Can exact two-speed agreement on an arbitrary finite list of radii exclude a smooth, nonuniform lapse?](ch03-s04-mirror-clock-resolution.md#clock-field-finite-radii-hidden-lapse)
- <a id="mirror-s-arc-absolute-ring-lapse"></a>[If two absolute clock readings are retained, is a whole sequence of radii needed?](ch03-s04-mirror-clock-resolution.md#clock-field-absolute-ring-lapse)
- <a id="mirror-s-arc-null-speed"></a>[Can one find the speed that makes the clocks agree using a single guide radius?](ch03-s04-mirror-clock-resolution.md#clock-field-null-speed)
- <a id="mirror-s-arc-rational-equatorial-budget"></a>[When does a travelling clock realize the rational time–space allocation of the minimal arc body?](ch03-s04-mirror-clock-resolution.md#clock-field-rational-equatorial-budget)
- <a id="mirror-s-arc-unmatched-clock-laws"></a>[Can unpaired arc spreads and clock rates test whether they describe the same routes?](ch03-s04-mirror-clock-resolution.md#clock-field-unmatched-clock-laws)
- <a id="mirror-s-arc-sharp-velocity-dispersion"></a>[How much velocity variation does a paired clock record require?](ch03-s04-mirror-clock-resolution.md#clock-field-sharp-velocity-dispersion)
- <a id="mirror-s-arc-unpaired-clock-confidence"></a>[How reliably do unequal samples detect incompatibility when the clocks have measurement error?](ch03-s04-mirror-clock-resolution.md#clock-field-unpaired-clock-confidence)
- <a id="mirror-s-arc-three-preparation-measures"></a>[Does a common arrival time determine the clock-rate distribution an observer reads?](ch03-s04-mirror-clock-resolution.md#clock-field-three-preparation-measures)
- <a id="mirror-s-arc-preparation-threshold-spacing"></a>[Do any two distinct clock thresholds distinguish the three preparations, and which errors depend on their spacing?](ch03-s04-mirror-clock-resolution.md#clock-field-preparation-threshold-spacing)
- <a id="mirror-s-arc-observer-window-lune"></a>[Which reading changes when the memory window rotates, the spherical lune reverses or the path is marked?](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-observer-window-lune)
- <a id="mirror-s-arc-lune-gram-width"></a>[Can the real Gram determinant and handedness still leave the width of a lune ambiguous?](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-lune-gram-width)
- <a id="ou-memory-lune-assisted-fringes"></a>[Can the lune phase be read using only the markers inside the memory window?](ch03-s04-mirror-clock-resolution.md#clock-cut-memory-lune-assisted-fringes)
- <a id="mirror-s-arc-stationary-meridian-pin"></a>[Do a common arrival time and stationary action select a unique meridian?](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-stationary-meridian-pin)
- <a id="mirror-s-arc-unread-cut"></a>[When does an extra orthogonal path record preserve an endpoint reading?](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-unread-cut)
- <a id="mirror-s-arc-ordered-luders-cuts"></a>[Can an endpoint detector tell the order of two cuts along different axes?](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-ordered-luders-cuts)
- <a id="mirror-s-arc-retained-clock-angle"></a>[Can an observer calibrate the arc parameter by retaining both outcomes?](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-retained-clock-angle)
- <a id="mirror-s-arc-two-cut-transport"></a>[Which records distinguish the direction of an unknown transport between cuts?](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-two-cut-transport)
- <a id="mirror-s-arc-two-cut-affine-transport"></a>[How can two cuts distinguish transported information from a device that resets the state?](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-two-cut-affine-transport)
- <a id="mirror-s-arc-fractran-click-memory"></a>[A divisibility rule can reproduce a click rate. What correlations would two clicks reveal?](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-fractran-click-memory)
- <a id="mirror-s-arc-hexagram-click-memory"></a>[How much memory do the 64 hexagram gates need to generate nine clicks in a 25-tick cycle?](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-hexagram-click-memory)
- <a id="mirror-s-arc-rotor-finite-click-test"></a>[How many ticks rule out a rotor that generates the record from its current state alone?](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-rotor-finite-click-test)
- <a id="mirror-s-arc-click-bit-errors"></a>[How long must the observer read if one recorded bit can be wrong?](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-click-bit-errors)
- <a id="mirror-s-arc-reunion-spin-fringe"></a>[How much interference can two routes with the same proper time produce?](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-reunion-spin-fringe)
- <a id="mirror-s-arc-speed-permutation-spin"></a>[Can two speed assignments on the same S guide agree on both clocks and vector gyroscopes?](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-speed-permutation-spin)
- <a id="mirror-native-cyclic-spin-clock"></a>[Does the choice of starting tick affect what an interferometer can read about transport order?](ch03-s04-mirror-clock-resolution.md#clock-cut-native-cyclic-spin-clock)
- <a id="mirror-native-three-axis-clock-semigroup"></a>[Which continuous three-axis readings compose when one arc and two arcs have different lengths?](ch03-s04-mirror-clock-resolution.md#clock-cut-native-three-axis-clock-semigroup)
- <a id="mirror-native-cyclic-corner-time"></a>[If two words give the same endpoint map on every input, can the intermediate point on the longer route also be a finite-clock right corner?](ch03-s04-mirror-clock-resolution.md#clock-cut-native-cyclic-corner-time)
- <a id="mirror-native-correlated-step-directions"></a>[When can two gates with correlated directions give the one-gate reading in the same frame?](ch03-s04-mirror-clock-resolution.md#clock-cut-native-correlated-step-directions)
- <a id="mirror-native-one-two-random-frames"></a>[Can one transported axis distinguish one gate from two when a recorded endpoint agrees?](ch03-s04-mirror-clock-resolution.md#clock-cut-native-one-two-random-frames)
- <a id="mirror-native-one-two-chiral-readout"></a>[Which phase measurement distinguishes one gate from a two-gate realization of the same bilateral transport?](ch03-s04-mirror-clock-resolution.md#clock-cut-native-one-two-chiral-readout)
- <a id="mirror-native-three-axis-coherent-cut"></a>[If two orthogonal arcs have the clock time of the direct arc, can reading the path label at the junction change the final probability?](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-three-axis-coherent-cut)
- <a id="mirror-native-three-mode-prime-visibility"></a>[Can a prime echo separate spectral phase averaging from a midpoint record?](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-three-mode-prime-visibility)
- <a id="mirror-native-three-mode-joint-phase"></a>[Can two probes in the same trial determine the remaining three-way sharing fraction?](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-three-mode-joint-phase)
- <a id="mirror-native-three-mode-partition-visibility"></a>[How many probes identify sharing fractions if each partition has its own unknown visibility?](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-three-mode-partition-visibility)
- <a id="mirror-native-three-mode-dictionary-tags"></a>[If different draws can be correlated, can an observed coincidence establish shared sampling?](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-three-mode-dictionary-tags)
- <a id="mirror-native-paired-heights-at-log-four"></a>[How many zero pairs keep the sharing measurement identifiable at a prime-power delay?](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-paired-heights-at-log-four)
- <a id="mirror-native-prime-four-independent-drift"></a>[Can the two laboratories use different cutoffs and still apply a single probability threshold?](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-prime-four-independent-drift)
- <a id="mirror-native-two-delay-prime-four"></a>[Does a change of observation slice separate two prime-power echoes at the same setting?](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-two-delay-prime-four)
- <a id="mirror-native-prime-four-square-readout"></a>[Can finite delay settings detect the isolated echo?](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-prime-four-square-readout)
- <a id="mirror-native-fixed-budget-sharing"></a>[Which shared labels can be read at a fixed total delay?](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-fixed-budget-sharing)
- <a id="mirror-native-fixed-budget-visibility"></a>[Can the same total delay calibrate an unknown visibility?](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-fixed-budget-visibility)
- <a id="mirror-native-unordered-delay-splits"></a>[How often must the clock split change if the source labels can be addressed in any order?](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-unordered-delay-splits)
- <a id="mirror-native-cutoff-mixture-collision"></a>[Can the four fixed-budget probabilities distinguish a change in spectral cutoff from a change in sharing?](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-cutoff-mixture-collision)
- <a id="mirror-native-cutoff-swap-calibration"></a>[Which asymmetry survives an unknown cutoff and unknown visibility?](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-cutoff-swap-calibration)
- <a id="mirror-native-adjacent-cutoff-resolution"></a>[How expensive is it to resolve two adjacent high cutoffs?](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-adjacent-cutoff-resolution)
- <a id="mirror-native-randomized-cutoff-drift"></a>[Can a drifting detector distinguish the seven- and eight-pair cutoffs?](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-randomized-cutoff-drift)
- <a id="mirror-native-sequential-cutoff-stopping"></a>[When can the randomized cutoff test stop early?](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-sequential-cutoff-stopping)
- <a id="mirror-native-three-record-phase-mixtures"></a>[If all overlaps of three path records are known, can a single use of the junction identify the mechanism that produced them?](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-three-record-phase-mixtures)
- <a id="mirror-native-three-axis-record-tomography"></a>[Does a probability of $11/27$ for returning to the original port after two intervals establish that the observer stored a path label at the midpoint?](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-three-axis-record-tomography)
- <a id="mirror-equator-acceleration-limited-clock"></a>[If the clock must stop at the equator before returning, how far can it travel and how much proper time can it accumulate?](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-comparison-equator-acceleration-limited-clock)
- <a id="mirror-equator-bounded-clock-range"></a>[Which proper times can a traveling clock attain under the same acceleration cap and equatorial budget?](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-comparison-equator-bounded-clock-range)
- <a id="mirror-right-rail-equal-clock-threshold"></a>[How soon can a clock on a diagonal rail and one on a right-angle rail arrive together with equal readings?](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-comparison-right-rail-equal-clock-threshold)
- <a id="mirror-right-rail-midtime-clock-rate"></a>[When the diagonal and bent rails first allow equal endpoint readings, can a further clock reading distinguish the paths?](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-comparison-right-rail-midtime-clock-rate)
### D.5.13.1 Tetrahedral path records and their discrimination {#mirror-tetrahedral-path-discrimination}

Start with the [four-path witness](#mirror-native-four-path-phase-witness). Its [three-phase visibility threshold](#mirror-tetra-three-phase-threshold) and [admissible mixtures](#mirror-tetra-native-mask-weights) describe which scalar phase preparations can reproduce the records. To distinguish preparations experimentally, compare the [single passage](#mirror-tetra-single-use-distance) with the [repeated binary reading](#mirror-tetra-repeated-binary-readout).

- <a id="mirror-native-tetra-record-phase-threshold"></a>[How much uniform loss of coherence lets scalar phase noise explain four tetrahedral records?](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-tetra-record-phase-threshold)
- <a id="mirror-native-four-path-phase-witness"></a>[Can a fourth coherent reference path rule out all random scalar phases with a finite error margin?](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-four-path-phase-witness)
- <a id="mirror-tetra-three-phase-threshold"></a>[At what visibility can three equally spaced phase settings reproduce four tetrahedral path records?](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-tetra-three-phase-threshold)
- <a id="mirror-native-fiber-slice-phase-threshold"></a>[Which phase circle cut from the same rotor orbit can reproduce higher four-path visibility?](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-fiber-slice-phase-threshold)
- <a id="mirror-tetra-native-mask-weights"></a>[When four matched paths attain the scalar phase bound, which mixtures remain possible?](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-tetra-native-mask-weights)
- <a id="mirror-tetra-single-use-distance"></a>[How reliably can one identify tetrahedral records after one passage through the junction?](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-tetra-single-use-distance)
- <a id="mirror-tetra-repeated-binary-readout"></a>[If one passage gives only a small discrimination advantage, how many are needed for a mean error below one percent?](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-tetra-repeated-binary-readout)

### D.5.13.2 Observer windows and six-beat transport {#mirror-observer-window-and-six-beat-transport}

The [first overlap of two native directions](#mirror-native-first-overlapping-slices) concerns the width of the observer’s window. Once that window is fixed, compare [applying a cut on each beat](#mirror-native-sixfold-projection-transport) with [retaining every trial and discarding the intermediate record](#mirror-native-sixbeat-unread-all-trials).

- <a id="mirror-native-first-overlapping-slices"></a>[What perpendicular tolerance first lets two native directions enter the same memory window?](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-first-overlapping-slices)
- <a id="mirror-native-sixfold-projection-transport"></a>[When a native gate sequence returns to the identity, does cutting with the memory window on every beat return the same direction?](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-native-sixfold-projection-transport)
- <a id="mirror-native-sixbeat-unread-all-trials"></a>[If the intermediate cuts are measured but all trials are kept and their records are ignored, can the final port still distinguish the schedules?](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-native-sixbeat-unread-all-trials)
- <a id="mirror-native-one-two-cut-transport"></a>[How can one decide whether one or two intermediate orthogonal cuts of a closed gate word are equivalent?](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-native-one-two-cut-transport)
- <a id="mirror-sixbeat-one-bit-memory"></a>[If the observer may retain only one bit before the final segment starts, what should it record?](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-sixbeat-one-bit-memory)
- <a id="mirror-native-luders-gate-process-test"></a>[Can random native words reproduce an unread memory cut?](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-native-luders-gate-process-test)
- <a id="mirror-sixbeat-infer-hidden-cuts"></a>[If either intermediate measurement can be disabled, do the terminal counts recover the joint switching law?](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-sixbeat-infer-hidden-cuts)
- <a id="mirror-native-cut-most-sensitive-axis"></a>[Which memory axis makes an unread cut easiest to distinguish from random native words in the three-port experiment?](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-native-cut-most-sensitive-axis)
- <a id="mirror-sixbeat-optimal-final-port"></a>[Could a more elaborate final detector distinguish the two six-beat schedules more reliably?](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-sixbeat-optimal-final-port)
- <a id="mirror-minimal-arc-clock-transverse-excursion"></a>[How far off the direct line could the outward clock have travelled if only its reunion reading is known?](ch03-s04-norm-thirty-ray-contrast.md#hub-scale-minimal-arc-clock-transverse-excursion)
- <a id="mirror-sixbeat-minimal-quantum-memory"></a>[Can a qubit in arbitrary orientations carry more six-beat schedule information than one intermediate classical bit?](ch03-s04-norm-thirty-ray-contrast.md#hub-sequence-sixbeat-minimal-quantum-memory)
- <a id="mirror-sixbeat-loss-reveals-qubit-advantage"></a>[If the terminal device frequently misses outside signals, do one classical bit and a qubit still perform equally well?](ch03-s04-norm-thirty-ray-contrast.md#hub-sequence-sixbeat-loss-reveals-qubit-advantage)
- <a id="mirror-minimal-arc-composable-camera-slices"></a>[Can two photographs, each compatible with an endpoint clock, come from one route?](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-minimal-arc-composable-camera-slices)
- <a id="mirror-minimal-arc-simultaneous-peak-radii"></a>[Can one route attain the largest possible excursion at each of two observation times?](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-minimal-arc-simultaneous-peak-radii)
- <a id="mirror-minimal-arc-camera-quarter-power"></a>[How far can a small camera-position error move the inferred clock ceiling?](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-minimal-arc-camera-quarter-power)
- <a id="mirror-minimal-arc-clock-compatibility-overlap"></a>[If two directions are compatible with a common clock budget, can their coherent overlap be assigned the value one?](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-minimal-arc-clock-compatibility-overlap)
- <a id="mirror-minimal-arc-sampled-right-turn-defect"></a>[How does replacing two orthogonal displacements by one direct link change the range of possible reunion clocks?](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-minimal-arc-sampled-right-turn-defect)
- <a id="mirror-minimal-arc-camera-radius-exclusion"></a>[How precise must localization be to establish a conflict between two photographs and the reunion clock?](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-minimal-arc-camera-radius-exclusion)
- <a id="mirror-minimal-arc-four-marker-loop-phase"></a>[Can four adjacent fringe measurements put a lower bound on a loop phase?](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-comparison-minimal-arc-four-marker-loop-phase)
- <a id="mirror-minimal-arc-rh-spectral-marker-loop"></a>[Can changing the observation delays reverse a loop phase when all four directions carry the same zero spectrum?](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-comparison-minimal-arc-rh-spectral-marker-loop)
- <a id="mirror-minimal-arc-rh-spectral-loop-errors"></a>[Can the two loops be distinguished when each delay drifts and a small part of the spectrum has asymmetric frequencies?](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-comparison-minimal-arc-rh-spectral-loop-errors)
- <a id="mirror-minimal-arc-sharp-spectral-staircase"></a>[How large a positive loop reading can an arbitrary common frequency spectrum produce with the four direction markers calibrated?](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-comparison-minimal-arc-sharp-spectral-staircase)
- <a id="mirror-minimal-arc-closed-lag-moment-disk"></a>[Can an additional triangular loop determine whether several lag readings fit one spectrum?](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-comparison-minimal-arc-closed-lag-moment-disk)
- <a id="mirror-minimal-arc-rh-clock-rank-resolution"></a>[Can one sampling interval show the loop sign reversal and resolve four linearly independent clock states?](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-comparison-minimal-arc-rh-clock-rank-resolution)
- <a id="mirror-native-one-two-random-channel"></a>[Which observations can tell one random hexagram gate from two independent ones?](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-one-two-random-channel)
- <a id="mirror-native-one-two-fixed-word-two-probes"></a>[Can two uses of the same hidden word reveal how many instructions it contains?](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-one-two-fixed-word-two-probes)
- <a id="mirror-native-optimal-two-query-word-length"></a>[Can a joint choice of the two inputs extract all the information about the hidden word length?](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-optimal-two-query-word-length)
- <a id="mirror-native-three-uses-projective-rotation"></a>[How many uses are needed to identify the entire projective rotation implemented by a hidden word?](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-three-uses-projective-rotation)
- <a id="mirror-native-estimate-word-reuse"></a>[If the device sometimes redraws its word, can one measure reuse frequency separately from the word-length mixture?](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-estimate-word-reuse)
- <a id="mirror-native-singlet-redraw-comparison"></a>[How reliably can a change of rotation be detected when two gate draws may be arbitrarily correlated?](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-singlet-redraw-comparison)
- <a id="mirror-native-indistinguishable-redraw-populations"></a>[If every single-use readout is available, how much narrower can the interval for the change probability become?](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-indistinguishable-redraw-populations)
- <a id="mirror-native-unbiased-equal-rotation-rate"></a>[Can the fraction of equal rotations be measured without a prior model for the gate draws?](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-unbiased-equal-rotation-rate)
- <a id="mirror-native-six-uses-certain-equality"></a>[How many calls certify that two fixed words implement the same rotation on this trial?](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-six-uses-certain-equality)
- <a id="mirror-native-rh-spectral-gate-score"></a>[Can two harmonic readouts of a paired-zero clock test whether a phase path fits the native rotation overlaps?](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-rh-spectral-gate-score)
- <a id="mirror-native-four-uses-overlap-alphabet"></a>[How can one decide whether an unknown population of phase paths uses only the three native overlap values?](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-four-uses-overlap-alphabet)
- <a id="mirror-native-body-axis-shared-frame"></a>[When can several third-turn paths seen from different directions all belong to one native gate frame?](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-body-axis-shared-frame)
- <a id="mirror-native-three-uses-hurwitz-membership"></a>[In a calibrated rotor frame, how can one test whether an unknown transport belongs to the native set?](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-three-uses-hurwitz-membership)
- <a id="mirror-native-choi-prime-harmonics"></a>[Where do the prime powers enter a three-use rotor flag?](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-choi-prime-harmonics)
- <a id="mirror-native-choi-selecting-harmonics"></a>[Which harmonics can an axis suppress, and how can one read the fundamental?](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-choi-selecting-harmonics)
- <a id="mirror-native-choi-fixed-delay-optimum"></a>[What is the smallest worst-case error for a linear recovery at the same delay?](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-choi-fixed-delay-optimum)
- <a id="mirror-native-complete-common-frame"></a>[Can both hands use one observation frame when a record contains half-turns and third-turns?](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-complete-common-frame)
- <a id="mirror-native-acute-triple-frame-distance"></a>[How far must the three pairwise compatible axes move to fit one native frame?](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-acute-triple-frame-distance)
- <a id="mirror-native-cyclic-test-three-path-frames"></a>[Can an observer read the obstruction to a shared frame without an absolute direction reference?](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-cyclic-test-three-path-frames)
- <a id="mirror-three-axis-helstrom"></a>[With the three probes fixed, which joint readout best distinguishes the signs of the axis cycle in three calls?](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-three-axis-helstrom)
- <a id="mirror-native-redrawn-frame-three-path-law"></a>[Can a three-path readout identify the intrinsic axis cycle if the paths sometimes use different observation frames?](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-redrawn-frame-three-path-law)
- <a id="mirror-three-axis-serial-bell-return"></a>[Can an observer read the common-frame relation at the endpoint of a spin transported along all three paths?](ch03-s04-norm-thirty-ray-contrast.md#hub-protocol-three-axis-serial-bell-return)
- <a id="mirror-three-axis-adaptive-success"></a>[How much can controls between the three gates improve the serial spin measurement?](ch03-s04-norm-thirty-ray-contrast.md#hub-protocol-three-axis-adaptive-success)
- <a id="mirror-three-axis-parallel-success"></a>[Can entangling the three parallel inputs reproduce the serial advantage?](ch03-s04-norm-thirty-ray-contrast.md#hub-protocol-three-axis-parallel-success)
- <a id="mirror-three-axis-two-stages"></a>[With one opportunity to act between calls, should the parallel pair go first or last?](ch03-s04-norm-thirty-ray-contrast.md#hub-protocol-three-axis-two-stages)
- <a id="mirror-serial-bell-prime-aliases"></a>[Can overlapping prime powers erase or reverse the slope of the serial Bell contrast?](ch03-s04-norm-thirty-ray-contrast.md#hub-protocol-serial-bell-prime-aliases)
- <a id="mirror-serial-bell-spectrum-inversion"></a>[Does the serial Bell contrast determine the original zero cosine mean?](ch03-s04-norm-thirty-ray-contrast.md#hub-protocol-serial-bell-spectrum-inversion)
- <a id="mirror-serial-bell-three-prime-readings"></a>[Can finite-delay measurements separate an upward, downward and absent jump?](ch03-s04-norm-thirty-ray-contrast.md#hub-protocol-serial-bell-three-prime-readings)
- <a id="mirror-three-axis-four-call-frame-calibration"></a>[Can the sample itself reveal how often three paths share an observation frame?](ch03-s04-norm-thirty-ray-contrast.md#hub-protocol-three-axis-four-call-frame-calibration)
- <a id="mirror-three-axis-rare-frame-sample-cost"></a>[How many trials distinguish the intrinsic three-axis cycles when a shared frame is rare?](ch03-s04-norm-thirty-ray-contrast.md#hub-protocol-three-axis-rare-frame-sample-cost)
- <a id="mirror-three-axis-fixed-trial-frame-sign"></a>[How should a fixed trial budget be divided among the three settings for the frame-sign decision?](ch03-s04-norm-thirty-ray-contrast.md#hub-protocol-three-axis-fixed-trial-frame-sign)
- <a id="mirror-native-parallel-angle-comparator"></a>[Can an observer identify a change in the order of two short arcs when their relative rotation is small?](ch03-s04-norm-thirty-ray-contrast.md#hub-sequence-native-parallel-angle-comparator)
- <a id="mirror-singlet-fejer-harmonic-difference"></a>[Which single spectral harmonic can adjacent singlet spin orders recover at the same delay?](ch03-s04-norm-thirty-ray-contrast.md#hub-test-singlet-fejer-harmonic-difference)
- <a id="mirror-singlet-positive-law-minimax"></a>[Can positivity of an unknown phase law or nonlinear processing improve the same-delay error bound?](ch03-s04-norm-thirty-ray-contrast.md#hub-test-singlet-positive-law-minimax)
- <a id="mirror-singlet-fejer-prime-scaling"></a>[What happens to the prime-power corners when the per-call delay shrinks as the spin order grows?](ch03-s04-norm-thirty-ray-contrast.md#hub-test-singlet-fejer-prime-scaling)

<a id="mirror-singlet-first-zero-resonance"></a>

**Can a high-order singlet resolve a zero resonance without assumptions on ratios of ordinates?** `ARGUED` Put $d=N+1$. For a fixed nonzero delay $s_*$, center a scan at $s=s_*+x/d$. The single-ordinate return is $\{\sin(d s\gamma/2)/(d\sin(s\gamma/2))\}^2$, with continuous values at removable zeros. If $s_*\gamma\notin2\pi\mathbb Z$ it tends to zero. If $s_*\gamma\in2\pi\mathbb Z$ it tends to $\operatorname{sinc}^2(x\gamma/2)$, where $\operatorname{sinc}(t)=\sin(t)/t$ and $\operatorname{sinc}(0)=1$. The probability is bounded by one, so its population limit is the integral of this latter profile over all resonant ordinates. At $s_*=2\pi/\gamma_1$, the center $x=0$ captures at least the mass of the first signed pair. At $x=s_*$ every resonant ordinate has zero limiting return because all are nonzero integer multiples of $\gamma_1$. This comparison allows further resonant heights in the tail. [Singlet return and weights](#mirror-singlet-fejer-harmonic-difference)

`CERT` A finite pair of settings can use the table value $\widehat\gamma_1=14.134725142$. Take $N=4095$, $s_0=2\pi/\widehat\gamma_1$ and $s_1=(1+1/4096)s_0$. For the complete Poisson law the center return exceeds $0.21587$ and the second return is below $0.00592$. These population bounds assume the indicated delays. To reproduce them, enclose each of the first $10142$ positive heights to $3\cdot10^{-9}$ and use $\inf Z_{10142}\le Z<0.04614$. At the center use only the first pair with $y=\pi(\gamma_1/\widehat\gamma_1-1)$. Its conditional return is at least $(1-(dy)^2/6)^2$ by the small-argument sine bound. At the shifted setting its return is exactly $\{\sin((d+1)y)/(d\sin(\pi/d+(1+1/d)y))\}^2$. For each other tabulated pair use the upper bound $\min\{1,1/(d^2\sin^2(s_1\gamma/2))\}$, taking one if the denominator interval meets zero. Weight and sum, add $0.04614-\inf Z_{10142}$ for the omitted numerator, and divide by $\inf Z_{10142}$. No asymptotic tuning beyond the tabulated calibration is needed for this finite comparison. [Height table](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/) · [Complete mass bound](#mirror-native-paired-heights-at-log-four)

<a id="mirror-native-third-turn-order-reference"></a>

[When does the endpoint reveal that two native gates were concatenated in reverse order?](ch03-s04-norm-thirty-ray-contrast.md#hub-test-native-third-turn-order-reference)

<a id="mirror-native-order-class-bit-reference"></a>

[How much can one extra bit of observer memory improve detection of a reversed word?](ch03-s04-norm-thirty-ray-contrast.md#hub-test-native-order-class-bit-reference)

<a id="mirror-inverse-leg-calibrates-order"></a>

### Calibrating the effect of order with both axes hidden

[Derivation and measurement procedure](ch03-s04-s10-s01-small-arc-order-and-prime-clocks.md#short-order-inverse-leg-calibrates-order)

<a id="mirror-inverse-leg-prime-diagonals"></a>

[Which prime powers are visible when two arc delays share one signed zero?](ch03-s04-s04-prime-frequency-clock-filters.md#filter-two-delay-inverse-leg-prime-diagonals)

<a id="mirror-two-delay-shifted-prime-crossing"></a>

[Can the two diagonal contributions be measured separately at their crossing?](ch03-s04-s04-prime-frequency-clock-filters.md#filter-two-delay-two-delay-shifted-prime-crossing)

<a id="mirror-two-delay-prime-noncancellation"></a>

[Can the unshifted response cancel exactly at an interior prime-power crossing?](ch03-s04-s04-prime-frequency-clock-filters.md#filter-two-delay-two-delay-prime-noncancellation)

<a id="mirror-two-delay-neighbor-prime-resolution"></a>

[How close can two known prime-power locations be when only a finite zero catalogue is measured?](ch03-s04-s04-prime-frequency-clock-filters.md#filter-two-delay-two-delay-neighbor-prime-resolution)

<a id="mirror-two-delay-primes-thirty-one-thirty-two"></a>

[Can the finite catalogue distinguish the adjacent signals from $31$ and $32=2^5$?](ch03-s04-s04-prime-frequency-clock-filters.md#filter-two-delay-two-delay-primes-thirty-one-thirty-two)

<a id="mirror-two-delay-common-reference-height"></a>

[Can a shared reference lower the required cutoff?](ch03-s04-s04-prime-frequency-clock-filters.md#filter-two-delay-two-delay-common-reference-height)

<a id="mirror-two-delay-unknown-prime-brackets"></a>

[Where should two additional windows be centered when the prime-power locations are uncertain?](ch03-s04-s04-prime-frequency-clock-filters.md#filter-locate-two-delay-unknown-prime-brackets)

<a id="mirror-two-delay-unknown-prime-grid"></a>

[How can a row of windows locate both responses without knowing where the gap is?](ch03-s04-s04-prime-frequency-clock-filters.md#filter-locate-two-delay-unknown-prime-grid)

<a id="mirror-two-delay-single-arithmetic-window"></a>

**Can one window identify the active subset when the arithmetic strengths are calibrated?** `ARGUED` Take a finite dictionary with at most one copy of each $n=p^k$. When present, its strength is $\log p/\sqrt n$. Subtract other known terms from the net signal. For this dictionary, assume the available scan range admits a center $c<\min\log n$, a half-width $h>0$, and an integer $L>\max n^2$ with $e^{2(c+h)}=L+\sqrt[3]{2}=:D$. The full signal window and every required empty reference band must be accessible and satisfy the [timing conditions](#mirror-two-delay-neighbor-prime-resolution). Then $c<\log n<c+h$ for every candidate. Multiplying one corrected reading by the known factor $2e^{c+h}\sinh h$ gives
$$
 \sum_{n=p^k\ {\rm on}} \log p\, (D n^{-3/2}-n^{1/2}).
$$
The real logarithms of distinct primes are rationally independent. Baker's theorem gives their linear independence over the algebraic numbers. If two active sets give the same reading, each prime therefore satisfies $D\sum_k s_k p^{-3k/2}=\sum_k s_k p^{k/2}$ with difference coefficients $s_k\in\{-1,0,1\}$. Both sums before multiplication by $D$ belong to $\mathbb Q(\sqrt p)$. The cubic number $D$ lies outside that field, forcing both sums to vanish. Separate even and odd indices on the right using the rational independence of $1,\sqrt p$. In each group the largest power of $p$ with a nonzero coefficient exceeds the sum of all lower powers, so every $s_k$ vanishes. This gives exact identification for the finite dictionary with one window setting. The setting requires all raw probabilities used in its corrected reading. [Baker, *Linear forms in the logarithms of algebraic numbers II*](https://www.cambridge.org/core/journals/mathematika/article/abs/linear-forms-in-the-logarithms-of-algebraic-numbers-ii/123780AC339E1DAD5460D936F2C863CE)

`CERT` Take $c=\log28$, $D=1400+\sqrt[3]2$, $h=\tfrac12\log D-c$ and reference $v=0.36$. Suppose exactly two of $29,31,32,37$ are active. Sort the six predicted net readings, using the individual contributions $\log p\,(D/n-n)/(\sqrt n\,(D/28-28))$. The minimum spacing lies in $(0.04205024,0.04205026)$. An absolute error below $0.02102512$ in the corrected reading suffices for nearest-value decoding. This margin applies to this dictionary and setting. Unknown individual gains introduce the [exterior-scan ambiguity](#mirror-two-delay-unknown-prime-brackets).

<a id="mirror-unknown-axis-short-order-budget"></a>

### How many observations resolve the order of two short arcs?

[Derivation and measurement procedure](ch03-s04-s10-s01-small-arc-order-and-prime-clocks.md#short-order-unknown-axis-short-order-budget)

<a id="mirror-short-order-calibration-noise"></a>

[How precisely can endpoint counts predict a small order defect?](ch03-s04-norm-thirty-ray-contrast.md#hub-arc-short-order-calibration-noise)

<a id="mirror-native-unknown-angle-minimax"></a>

[How should an observer allocate spin weights if only a range of relative rotation angles is calibrated?](ch03-s04-norm-thirty-ray-contrast.md#hub-arc-native-unknown-angle-minimax)

<a id="mirror-native-angle-band-chebyshev-threshold"></a>

[When can a spin preparation attain the best polynomial error bound over a continuous band of rotation angles?](ch03-s04-norm-thirty-ray-contrast.md#hub-arc-native-angle-band-chebyshev-threshold)

<a id="mirror-native-narrow-angle-confidence"></a>

[How many parallel calls resolve short arcs when both the smallest angle and the tolerated miss probability shrink?](ch03-s04-norm-thirty-ray-contrast.md#hub-arc-native-narrow-angle-confidence)

<a id="mirror-three-rational-clock-fringes"></a>

[Can a full fringe scan tell the observer how much weight each equal-budget path carries?](ch03-s04-norm-thirty-ray-contrast.md#hub-arc-three-rational-clock-fringes)

<a id="mirror-three-rational-clock-phase-inversion"></a>

[Which single phase setting resolves all three path weights best?](ch03-s04-norm-thirty-ray-contrast.md#hub-arc-three-rational-clock-phase-inversion)

<a id="mirror-three-clock-intensity-inverse"></a>

[Which populations survive a return-intensity measurement?](ch03-s04-mirror-clock-resolution.md#reunion-phase-three-clock-intensity-inverse)

<a id="mirror-three-clock-mean-and-fringe"></a>

[Does the reunion fringe reveal the mean elapsed time?](ch03-s04-mirror-clock-resolution.md#reunion-phase-three-clock-mean-and-fringe)

<a id="mirror-three-clock-cycle-inverse"></a>

[Can the observer recover the three weights from evolved states at the endpoint?](ch03-s04-mirror-clock-resolution.md#reunion-phase-three-clock-cycle-inverse)

<a id="mirror-three-clock-spectral-cycle"></a>

[What can three arc states reveal at reunion when they share one zero clock?](ch03-s04-mirror-clock-resolution.md#reunion-phase-three-clock-spectral-cycle)

<a id="mirror-orthogonal-boost-clock-and-frame"></a>

[Do two perpendicular transformations agree with one direct transformation at a common final velocity?](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-reunion-orthogonal-boost-clock-and-frame)

<a id="mirror-reunion-ordered-velocity-triangle"></a>

[Can order leave a trace when both clocks actually reunite and their entire elapsed proper times are counted?](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-reunion-reunion-ordered-velocity-triangle)

<a id="mirror-orthogonal-boost-inverse"></a>

[Can the endpoint clock and a marked axis recover the rates of the two perpendicular boosts?](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-reunion-orthogonal-boost-inverse)

<a id="mirror-two-boost-angle-from-reversal"></a>

[If the axes may be oblique, can the observer separate their angle from the two elementary clock rates?](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-reunion-two-boost-angle-from-reversal)

<a id="mirror-three-clock-two-cycle-settings"></a>

[How many age configurations suffice when the observer can only swap two states and cycle three?](ch03-s04-mirror-clock-resolution.md#reunion-phase-three-clock-two-cycle-settings)

<a id="mirror-smooth-reunion-velocity-triangle"></a>

**Can two clocks still reunite with equal readings and different gyroscope directions under bounded acceleration?** `MODEL` Use the three future unit four-velocities $T,U,V$ of the [velocity triangle](#mirror-reunion-ordered-velocity-triangle). Fix a proper-acceleration cap $A>0$. Replace each change from $u$ to $v$ by a smooth interval of proper duration $d$. On the unit velocity hyperboloid put $\eta=\operatorname{arcosh}\langle u,v\rangle$. Choose a smooth increasing $f:[0,1]\to[0,1]$ with $f(0)=0,\ f(1)=1$ and all positive-order derivatives zero at the endpoints. Integrating $\exp[-1/(z(1-z))]$ on $(0,1)$ and normalizing gives one example. Set $\sigma=f(\tau/d)$ and prescribe the four-velocity

$$
w(\tau)=\frac{\sinh((1-\sigma)\eta)\,u+\sinh(\sigma\eta)\,v}{\sinh\eta}.
$$

`ARGUED` Along this velocity geodesic the proper acceleration magnitude is $\eta|f'(\tau/d)|/d$. Taking $d\ge\|f'\|_\infty\max\eta/A$ enforces the cap on all three ramps. The first clock visits $T,U,V,T$ with inertial dwells of proper durations $3h/5,4h/5$ at $U,V$. Its total proper time is $P=3d+7h/5$. Prescribe $w_2(\tau)=w_1(P-\tau)$ for the second clock. All velocities remain future directed, and both clocks start and finish at rest. Substitution gives $\int_0^P w_2\,d\tau=\int_0^P w_1\,d\tau$. The clocks reunite at one spacetime event and both read $P$. The common endpoint includes the displacement during the ramps.

Along each velocity geodesic Fermi–Walker transport is exactly the [boost in the plane of the two velocities](#mirror-reunion-ordered-velocity-triangle). A rest mark $E$ orthogonal to $w$ satisfies $\dot E=-\langle\dot w,E\rangle w$ in signature $(+,-,-)$. The unit tangent mark in the boost plane satisfies this equation by differentiation in rapidity. A mark normal to the entire plane stays fixed and also satisfies it. Thus changing the ramp duration or speed profile preserves the endpoint action on the marks. The velocity triangles have opposite orientations. At reunion the gyroscopes still have angle cosine $1081/1369$ and oriented sine $840/1369$. Reversing the velocity schedule gives equal elapsed times and the common endpoint. Composing the segment transports gives the direction reading.

<a id="mirror-reunion-steering-time-infimum"></a>

**With a thrust bound on every turn, how much proper time does the equal-clock reunion require?** `MODEL` In the [bounded-acceleration reunion](#mirror-smooth-reunion-velocity-triangle), the two clocks must visit $U,V$ in opposite orders, starting and ending at rest. At $U,V$ impose inertial dwells of proper durations $3h/5,4h/5$, with $h>0$. Fix a proper-acceleration cap $A>0$ and allow the location and laboratory time of reunion to depend on the schedule. The sharp lower bound for the common clock reading is

$$
P_{\inf}=\frac{7h}{5}+\frac1A\log\frac{25+\sqrt{481}}2 .
$$

[Sharp proper-time bound at bounded thrust](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md).

<a id="mirror-reunion-path-field-gradient"></a>

[If two clocks reunite with matching clock faces and gyroscopes, which local reading can still distinguish their routes?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-reunion-path-field-gradient)

<a id="mirror-reunion-gradient-finite-resolution"></a>

[With the endpoints fixed, how much contrast survives when the two routes are cut into finer legs?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-reunion-gradient-finite-resolution)

<a id="mirror-monotone-path-moment-completeness"></a>

[Given the endpoint and the move count in each direction, which fields identify the whole route?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-monotone-path-moment-completeness)

<a id="mirror-reunion-zero-spectrum-field"></a>

[Can equal-clock routes distinguish a full zero spectrum from a finite cutoff when the probe's spatial profile is calibrated by the zero clock?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-reunion-zero-spectrum-field)

<a id="mirror-hexagram-path-concatenation-census"></a>

[Do repeated exchanges of two perpendicular legs eventually give identical transport for the 64 hexagram gates?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-hexagram-path-concatenation-census)

<a id="mirror-hexagram-executable-prefixes"></a>

[When every step must pass an integer divisibility check, can the halt time reveal the order?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-hexagram-executable-prefixes)

<a id="mirror-reunion-column-fourier-noise"></a>

[With measurement error, when is the recovered path still unique?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-reunion-column-fourier-noise)

- <a id="mirror-reunion-four-strip-zero-sign-test"></a> [Is the sign difference resolvable at a specific delay and finite reading precision?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-reunion-four-strip-zero-sign-test)
- <a id="mirror-reunion-raw-frequency-radius"></a> [How far apart are the closest routes when the noise bound is on the raw instrument readings?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-reunion-raw-frequency-radius)

- <a id="mirror-four-leg-linear-lapse-clock"></a> [If the laboratory's stationary clocks run at different rates, do the four exchanged legs still give equal proper times?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-four-leg-linear-lapse-clock)
- <a id="mirror-three-station-first-prime-inverse"></a> [Which unknown clock rate does the first prime corner identify at three stations?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-three-station-first-prime-inverse)
- <a id="mirror-three-station-origin-and-anchor"></a> [Can an origin reading replace a corner scan, and which station needs a label?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-three-station-origin-and-anchor)
- <a id="mirror-three-station-common-drift-resolution"></a> [How can two or three dwell clocks remove instrument drift at three finite delays?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-three-station-common-drift-resolution)
- <a id="mirror-three-station-prime-drift-margin"></a> [Can three finite delays reliably label a fast and a slow clock channel?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-three-station-prime-drift-margin)
- <a id="mirror-three-station-drift-channel-bounds"></a> [How can a candidate rate assignment be tested when exposure errors and drift curvature vary by channel?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-three-station-drift-channel-bounds)

- <a id="mirror-resonant-clock-inverse-pair-trace"></a> [Which equal-clock continuations of the zero detector preserve the conjugacy class of the input?](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-phase-resonant-clock-inverse-pair-trace)
- <a id="mirror-resonant-clock-order-k-sign"></a> [How can equal-clock controls read opposite spinor components of two actual paths with identical trace?](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-phase-resonant-clock-order-k-sign)
- <a id="mirror-resonant-clock-shortest-positive-control"></a> [How many forward triangles are necessary for the specified raw-noise margin?](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-phase-resonant-clock-shortest-positive-control)

<a id="mirror-resonant-clock-one-calibrated-control"></a>

**Can 32 triangles still attain the target margin when the two continuations are charged in total?** `CERT` Keep the decision between $a=LR$ and $b=RL$. With calibrated detector offset and gain, one raw real report using $C=L^{16}R^{16}$ suffices. Exact quaternion products give $\operatorname{Re}(Ca)\in(-0.199953115,-0.199953114)$ and $\operatorname{Re}(Cb)\in(-0.181028980,-0.181028978)$. To obtain a fixed decision threshold, use the certified normalized crossed response on meshes $35,70$, $B\in(0.13284409178549,0.13284409178551)$. The raw gain is $\beta=B\log(35)/\sqrt{35}$. Multiplying by this gain interval places the raw reports in $(-0.015963148,-0.015963146)$ and $(-0.014452351,-0.014452348)$, respectively. For absolute raw error below $0.00075539$, the fixed threshold $-0.015207748$ separates the two inputs. [Mesh and normalization certificate](https://github.com/the-omega-institute/trureturing-books/blob/d6f073486c8b5579a60c1b9c2db3288576d645b9/books/omega-unification/en/appendix-h-actual-guarded-intrinsic-epoch.md#ou-actual-rh-resonance-crossed)

Thus 32 is also the minimum **total number of continuation triangles** for the $0.00075507$ margin under these calibrations. With any smaller total, every continuation lies within the [bound for at most 31 triangles](#mirror-resonant-clock-shortest-positive-control). This cost counts continuation triangles per setting and assumes that a calibrated raw report is available at the stated precision. Input preparation, statistical repetitions and gain calibration are separate resources. With an arbitrary unknown common additive offset in the real report, a single reading fits either input by adjusting that offset. The earlier pair of opposite-order readings cancels it by subtraction and uses 64 continuation triangles in total.

If the same unknown constant is added to every report and only these continuation reports are available, 64 is also the minimum total cost for the target. Let $k_i$ denote control $i$’s $k$ coordinate. The two templates differ by $\pm2\beta d k_i$ with one consistent sign. After fitting a common offset, their maximum-norm distance is $\beta d(\max k_i-\min k_i)$, half the range of the template difference. The two error vectors can share that distance, giving raw margin $\beta d(\max k_i-\min k_i)/2$. For adaptively chosen controls, return the midpoint of the two unshifted predictions at each query. Once the sequence is known, opposite constant offsets can center the extreme errors and realize that transcript under both candidates whenever their error boxes overlap.

With total length at most 63, two distinct controls attaining the extreme $k_i$ values have combined length at most 63. Extend the preceding exact integer search through length 34. If one word has length at least 35, the other has length at most 28 and the range is bounded by $1+0.94917$. If both lengths are at most 34, comparing all pairs of lengths with sum at most 63 gives a maximum attainable range in $(1.95671784,1.95671785)$. Lengths $31,32$ with opposite $k$ signs attain it. Multiplication by $\beta d/2$ and $\beta<0.0799$ give a margin below $0.00075491$ in both cases. The pair of reflected orderings with total length 64 attains the target. This lower bound allows empty controls, shorter references and unequal route lengths, so it applies also to pairs with matching leg clocks.

- <a id="mirror-reunion-redshift-acceleration-curvature"></a> [A four-leg reunion can show a clock difference in a flat accelerated laboratory. Which additional reading tests tidal curvature?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-reunion-redshift-acceleration-curvature)
- <a id="mirror-static-hidden-rate-bound"></a> [If both endpoint clocks and accelerometers agree with an accelerated flat laboratory, how far can an interior clock depart from the prediction?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-static-hidden-rate-bound)
- <a id="mirror-three-column-finite-clock-inverse"></a> [What can two reunion readings tell us about the clocks at the outer stations?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-three-column-finite-clock-inverse)

- <a id="mirror-octant-route-accelerometers"></a> [What agrees between one quarter-circle and a pair of perpendicular quarter-circles when the stations carry clocks and accelerometers?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-octant-route-accelerometers)
- <a id="mirror-two-orthogonal-clock-tidal-vector"></a> [Which readings agree for a direct comparison and for two comparisons along perpendicular legs?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-two-orthogonal-clock-tidal-vector)
- <a id="mirror-quarter-hop-finite-aperture"></a> [What fraction of two orthogonal hops enters a finite window about the one-hop equator?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-quarter-hop-finite-aperture)
- <a id="mirror-three-clock-affine-spectral-sign"></a> [Three equally spaced stationary clocks have rates in arithmetic progression. Do their readings from a probe tuned to zeta-zero ordinates also form an arithmetic progression?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-three-clock-affine-spectral-sign)
- <a id="mirror-four-ray-random-hop-test"></a> [Can a return measurement against the starting ray distinguish four native rays from the full quaternion sphere?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-four-ray-random-hop-test)

- <a id="mirror-right-turn-midpoint-vector"></a> [Can one direction marker reveal which midpoint a path visited?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-right-turn-midpoint-vector)
- <a id="mirror-coherent-midpoint-fourier-modes"></a> [Which phases can be read when paths through different midpoints recombine coherently?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-coherent-midpoint-fourier-modes)
- <a id="mirror-midpoint-winding-one-shot"></a> [How many trials does it take to read the winding of a coherent midpoint preparation?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-midpoint-winding-one-shot)

- <a id="mirror-midpoint-rh-parity-clock"></a> [How can a binary measurement couple a zero clock to the coherent right-turn experiment?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-midpoint-rh-parity-clock)
- <a id="mirror-midpoint-aperture-winding-overlap"></a> [How much winding information survives if the observer accepts a fixed fraction of midpoint paths?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-midpoint-aperture-winding-overlap)
- <a id="mirror-rh-midpoint-mode-tail"></a> [What fraction of a full-spectrum zero-clock preparation escapes a finite window of angular modes?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-rh-midpoint-mode-tail)
- <a id="mirror-midpoint-parity-prime-abel"></a> [What becomes of a prime-power signal after averaging over the midpoint circle, and what does a scan recover?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-midpoint-parity-prime-abel)

- <a id="mirror-finite-aperture-right-turn-continuation"></a> [Can one more turn distinguish paths that display the same projected direction inside the observer's window?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-finite-aperture-right-turn-continuation)
- <a id="mirror-rh-midpoint-fifty-two-trials"></a> [How many independent trials suffice to distinguish the first zero pair from the full spectrum by mode parity?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-rh-midpoint-fifty-two-trials)
- <a id="mirror-midpoint-prime-three-sample-noise"></a> [Can three measurements at finite precision detect a prescribed prime-power response?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-midpoint-prime-three-sample-noise)
- <a id="mirror-four-midpoint-prime-corners"></a> [How do prime corners appear when the midpoint circle is replaced by four directions?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-four-midpoint-prime-corners)
- <a id="mirror-four-angle-clock-inverse"></a> [Can a continuous scan at one fixed four-direction orientation untangle the two delays?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-four-angle-clock-inverse)
- <a id="mirror-midpoint-rotated-grid-mode-error"></a> [How closely does a finite grid with a fresh random orientation reproduce the continuous midpoint circle?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-midpoint-rotated-grid-mode-error)

- <a id="mirror-native-fixed-endpoint-midpoint-circle"></a> [Which orientations of the midpoint window can the 64 addresses of §38.18 reach while keeping both endpoints fixed?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-native-fixed-endpoint-midpoint-circle)
- <a id="mirror-hurwitz-hub-midpoint-rationality"></a> [If both stations are rational unit spinors, can two great-circle quadrants always meet at a rational unit midpoint?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-hurwitz-hub-midpoint-rationality)
- <a id="mirror-midpoint-exchanging-endpoints"></a> [If the instrument permits the endpoints to exchange places, can native gates carry the midpoint $j$ to $k$?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-midpoint-exchanging-endpoints)
- <a id="mirror-hurwitz-hub-midpoint-height"></a> [How large a denominator is needed to approach a second quadrant with a rational unit midpoint?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-hurwitz-hub-midpoint-height)

- <a id="mirror-hurwitz-pell-zero-dark-samples"></a> [How does denominator growth change the number of zero-clock records needed for a Pell midpoint?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-hurwitz-pell-zero-dark-samples)
- <a id="mirror-hurwitz-pell-neighbor-counts"></a> [How many dark-port records distinguish two preparable rational midpoints?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-hurwitz-pell-neighbor-counts)
- <a id="mirror-hurwitz-pell-full-spectrum-sample-bracket"></a> [How can the full-spectrum sample requirement be certified at a small squared delay?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-hurwitz-pell-full-spectrum-sample-bracket)

<a id="mirror-native-register-axis-ambiguity"></a>

**Does adding the exponents of each of the six address primes determine whether its axis returns after three steps?** `MODEL` Use the §38.18 squarefree address $N\mid30030$ for each selected bilateral rotor. Read the three unoriented axes of $i,j,k$. The right factor induces one of two opposite three-cycles on these axes. Write $\chi(N)=(N\mid71)$ for the Legendre symbol modulo 71. Its values on the address primes $2,3,5,7,11,13$ are $+,+,+,-,-,-$, respectively. For right-trigram signs $\beta_l$ this gives $\chi(N)=-\beta_1\beta_2\beta_3$. Direct conjugation of $i$ takes it to the $j$ axis precisely when $\beta_1\beta_2\beta_3=1$. After choosing which three-cycle to call positive, the steps are thus $\chi(N)$ up to a common sign. The final axis returns exactly when their sum vanishes modulo three.

`ARGUED` Compare the addresses in chronological order $(1,462,1)$ and $(14,33,1)$. Each address has the same left and right trigram, so the signed starting station $1$ stays fixed throughout. Both address products are $462$, giving identical aggregate exponents in all six prime registers. The first word has characters $(+,+,+)$ and conjugation takes $i$ to $-i$. The second has characters $(-,-,+)$ and takes $i$ to $j$. Only the first returns to $[i]$. There is no return at depth one. At depth two the axis returns precisely for opposite characters, which the character of the address product determines. Therefore three is the smallest fixed depth at which equal aggregate ledgers can mask different returns. This comparison uses the rotor actions of selected addresses. Running a first-divisible-fraction priority program additionally depends on the input registers.

- <a id="mirror-rational-quarter-midpoint-criterion"></a> [For two arbitrary rational unit endpoints, when is an exact rational two-quadrant path possible?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-rational-quarter-midpoint-criterion)
- <a id="mirror-native-quarter-midpoint-census"></a> [Which native endpoints of §38.18 can be joined by two rational great-circle quadrants?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-native-quarter-midpoint-census)
- <a id="mirror-rational-quarter-path-denominator"></a> [If two rational endpoints have no exact rational two-quadrant path, can more quadrants always connect them?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-rational-quarter-path-denominator)
- <a id="mirror-hurwitz-hub-station-error"></a> [How accurately must the endpoint direction be calibrated to detect the rational quadrant obstruction?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-hurwitz-hub-station-error)
- <a id="mirror-two-leg-joint-denominator-bound"></a> [Can sharing the orthogonality error between the two legs improve the bound at a fixed denominator height?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-two-leg-joint-denominator-bound)
- <a id="mirror-rational-quarter-path-three-classes"></a> [Is there a label at every starting station that must survive every rational quadrant?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-rational-quarter-path-three-classes)
- <a id="mirror-hub-two-paths-same-transport"></a> [Can a traveling clock distinguish two routes when the endpoints and the entire directional transport already agree?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-hub-two-paths-same-transport)
- <a id="mirror-rational-quarter-components"></a> [Does a common label guarantee a finite path of rational quadrants between two stations?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-rational-quarter-components)
- <a id="mirror-hub-full-transport-mates"></a> [How many intermediate stations are compatible with the transport of the entire frame?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-hub-full-transport-mates)

- <a id="mirror-quarter-native-bridge-observation"></a> [During a fixed travel time, does recording the quadrant component halfway through change the reunion probability?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-bridge-quarter-native-bridge-observation)
- <a id="mirror-quarter-native-zero-clock-three-returns"></a> [Can a single time setting distinguish an intermediate observation from an ordinate redraw?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-bridge-quarter-native-zero-clock-three-returns)
- <a id="mirror-quarter-bridge-mixture-two-times"></a> [How can terminal-component returns estimate the fractions of all three preparations?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-bridge-quarter-bridge-mixture-two-times)
- <a id="mirror-native-bridge-signed-revival"></a> [Can the endpoint distinguish two evolutions that agree on every sequence of component records?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-bridge-native-bridge-signed-revival)
- <a id="mirror-quarter-zero-clock-frequent-observation"></a> [With increasingly frequent component readings at fixed duration, do both zero clocks return to the starting component?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-bridge-quarter-zero-clock-frequent-observation)
- <a id="mirror-quarter-zero-clock-memory-scale"></a> [As readings become more frequent, for how many intervals must the clock retain one zero draw to leave a trace at reunion?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-bridge-quarter-zero-clock-memory-scale)
- <a id="mirror-quarter-zero-clock-height-scale"></a> [Why can an independently redrawn finite zero table and the full spectrum give different return probabilities?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-bridge-quarter-zero-clock-height-scale)

- <a id="mirror-quarter-class-finite-resolution"></a> [Can an angular reading of finite precision resolve the three rational quadrant components?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-bridge-quarter-class-finite-resolution)
- <a id="mirror-quarter-class-two-station-distance"></a> [When both rational stations can move, how close can two different quadrant components come?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-bridge-quarter-class-two-station-distance)
- <a id="mirror-quarter-zero-clock-joint-resolution"></a> [Both a narrower spectrum and reusing an ordinate across intervals can raise the return rate. How can frequent component observations distinguish them?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-bridge-quarter-zero-clock-joint-resolution)
- <a id="mirror-quarter-zero-clock-calibration-corners"></a> [With unknown visibility, which prime-power readings distinguish what happened halfway?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-bridge-quarter-zero-clock-calibration-corners)
- <a id="mirror-quarter-class-local-resolution"></a> [Can restricting the apparatus to a particular neighborhood of real directions improve its worst intercomponent separation?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-bridge-quarter-class-local-resolution)

- <a id="mirror-quarter-class-coherent-query-count"></a> [How many spin-gate calls distinguish two calibrated candidate stations?](appendix-a-hopf-fiber-clocks.md#hopf-probe-quarter-class-coherent-query-count)
- <a id="mirror-quarter-hopf-axis-parity"></a> [If the fiber phase is discarded and only the image of $i$ is read, does the quadrant component survive?](appendix-a-hopf-fiber-clocks.md#hopf-probe-quarter-hopf-axis-parity)
- <a id="mirror-quarter-hopf-dark-zero-budget"></a> [How many dark-port trials resolve a small change in the Hopf axis?](appendix-a-hopf-fiber-clocks.md#hopf-probe-quarter-hopf-dark-zero-budget)

<a id="mirror-quarter-hopf-fixed-resolution"></a>

**With the reference rotor fixed at $1$, what angular resolution does a single Hopf axis require?** `ARGUED` Compare the lines through $i$ and $q i\bar q$ for $q=(a+bi+cj+fk)/D$ in either other quadrant component, with reduced denominator $D\le B$ and $B\ge2$. All four numerators are odd. The smaller angle between the unoriented lines, $\theta\in[0,\pi/2]$, satisfies
$$
\sin^2(\theta/2)=\frac{\min(a^2+b^2,c^2+f^2)}{D^2}.
$$
Indeed, the oriented output has dot product $(a^2+b^2-c^2-f^2)/D^2$ with $i$. The numerator of the minimum can equal two, and its next possible value is at least ten.

Let $D_*$ be the largest $D$ under the cap with $D\equiv2\bmod4$ and $D^2-2$ a sum of two integer squares. The least angle is exactly $2\arcsin(\sqrt2/D_*)$. A representation $D^2-2=a^2+b^2$ with $c=f=1$ gives a primitive solution, and conjugation supplies the other component. To check that all numerators of at least ten give a larger angle, use $F_t=2(t^2+t+1)$ for integers $t\ge0$. Then $(F_t-1)^2+(2t+1)^2+2=F_t^2$. If $T$ is the greatest allowed denominator equal to two modulo four and $F_t\le T<F_{t+1}$, then $T\le F_t+4t\le5F_t/3$. Consequently $10/T^2>2/F_t^2$. Every minimizing numerator equals two, and the largest admissible denominator $D_*$ attains the minimum. [Component and two-square tests](#mirror-quarter-hopf-axis-parity)

Since $F_{t+1}-F_t=O(\sqrt{F_t})$, the minimum angle is $\sqrt8/B+O(B^{-3/2})$. At the same fixed reference the [full rotor angle](#mirror-quarter-class-finite-resolution) has scale $B^{-1/2}$. Both readings encode the exact class, while the single-axis projection places different components closer in real angular distance.

- <a id="mirror-quarter-hopf-two-station-resolution"></a> [With both stations free to move, how close can different components come in a single-axis reading?](appendix-a-hopf-fiber-clocks.md#hopf-probe-quarter-hopf-two-station-resolution)
- <a id="mirror-quarter-three-label-universal-probe"></a> [How can a spin oracle report its quadrant component when only its height cap is known and no binary candidate list is supplied?](appendix-a-hopf-fiber-clocks.md#hopf-probe-quarter-three-label-universal-probe)
- <a id="mirror-quarter-hopf-rational-orbits"></a> [When the initial direction of the apparatus changes, which rational slices can one rotor connect?](appendix-a-hopf-fiber-clocks.md#hopf-probe-quarter-hopf-rational-orbits)
- <a id="mirror-quarter-hopf-two-input-risk"></a> [With independently prepared spin outputs, how many repetitions can a second perpendicular input save?](appendix-a-hopf-fiber-clocks.md#hopf-probe-quarter-hopf-two-input-risk)
- <a id="mirror-quarter-hopf-spectrum-band"></a> [How much zero-clock bandwidth resolves a small Hopf-axis discrepancy encoded as a delay?](appendix-a-hopf-fiber-clocks.md#hopf-probe-quarter-hopf-spectrum-band)

<a id="mirror-quarter-hopf-fixed-copy-instrument"></a>

**Can spin outputs alone simulate the [zero-clock dark port](#mirror-quarter-hopf-dark-zero-budget) without an additional delay input?** `MODEL` Give the instrument $m$ copies of the same pure spin state. Let $u$ be its squared-overlap loss against the bright reference. Require zero false positives on the reference and an azimuth-independent response. For a single calibrated alternative $u>0$, the maximum dark probability is $1-(1-u)^m$. The dark effect annihilates the all-bright tensor and is bounded by its orthogonal complement projector, which attains the bound. For $0<u<1$, the minimum number of copies for target probability $0<p(u)<1$ is $\lceil\log(1-p(u))/\log(1-u)\rceil$. Randomly retaining a calibrated fraction of the clicks gives the desired probability. The full zero-clock cusp gives $m\sim\log(1/u)/(4Z)$.

`ARGUED` For one instrument operating at unknown $u$, average its effect over the reference-axis azimuth. On the symmetric subspace the measurement becomes diagonal in excitation number. The attainable responses are exactly
$$
h(u)=\sum_{k=0}^m e_k{m\choose k}u^k(1-u)^{m-k},\quad
0\le e_k\le1,\quad e_0=0.
$$
Conversely, measure the number $k$ and issue a dark click with probability $e_k$. At fixed $m$, the ratio $h(u)/u$ stays bounded near zero, whereas the complete zero clock has $p(u)/u$ growing as $\log(1/u)$. Thus no fixed copy count reproduces its response exactly along a sequence of positive losses tending to zero.

For a known finite list of distinct $u_1,\dots,u_r\in(0,1)$ with targets $p_j\in(0,1)$, a common instrument can match all entries exactly. Let $\Delta$ be the smallest separation in $\{0,1,u_1,\dots,u_r\}$ and $s=\min_j\min(p_j,1-p_j)$. It suffices that $m\ge(2/\Delta^2)\log(4/s)$. Use disjoint count bins $|k/m-u_j|<\Delta/2$ and let $A_{ij}$ be the probability of bin $j$ under the binomial law at $u_i$. Hoeffding gives $1-A_{ii}\le\eta=2e^{-m\Delta^2/2}\le s/2$, hence $\|I-A\|_\infty\le2\eta$. Assign dark probability zero outside the bins and $c_j$ inside bin $j$. Solving $Ac=p$ gives $\|c-p\|_\infty\le\eta/(1-2\eta)\le s$, so every $c_j$ lies in $[0,1]$. The same instrument matches the full catalogue with zero false positives at the reference.

- <a id="mirror-quarter-equal-clock-onboard-turn"></a> [One quadrant and two quadrants can reunite at the same place and laboratory time with equal clock readings. Where does the same next instruction take them?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-quarter-equal-clock-onboard-turn)
- <a id="mirror-quarter-rest-to-rest-gyro"></a> [When the travelers stop before changing direction, can torque-free gyroscopes still disagree at an equal-clock reunion?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-quarter-rest-to-rest-gyro)
- <a id="mirror-quarter-equal-clock-thrust-threshold"></a> [How early can equal proper times be achieved if both routes obey the same thrust cap?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-quarter-equal-clock-thrust-threshold)
- <a id="mirror-quarter-signed-midpoint-and-two-probes"></a> [Can the continuation locate an unknown waypoint on the two equal-clock routes?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-quarter-signed-midpoint-and-two-probes)
- <a id="mirror-quarter-midpoint-three-first-arrivals"></a> [Can receivers locate the side of the equator visited by the broken route using a single flash?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-quarter-midpoint-three-first-arrivals)
- <a id="mirror-quarter-receiver-first-prime"></a> [How can a measurable route difference after equal-clock reunion be coupled to the prime spectrum?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-quarter-receiver-first-prime)
- <a id="mirror-arc-same-path-memory-different-clocks"></a> [Do the same equatorial displacement, path records and fringes fix the elapsed time on a moving clock?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-arc-same-path-memory-different-clocks)

- <a id="mirror-arc-regional-clocks-radar-and-volume"></a> [If stationary clocks and radar echoes agree at three spherical stations, do the enclosed shells have equal proper volumes?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-arc-regional-clocks-radar-and-volume)
- <a id="mirror-arc-shell-volume-from-grazing-returns"></a> [Can stations confined to the outer sphere measure the difference in shell volumes?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-arc-shell-volume-from-grazing-returns)
- <a id="mirror-arc-shell-volume-and-local-noise"></a> [How does the same timing error affect shell volume and the local radial ruler?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-arc-shell-volume-and-local-noise)
- <a id="mirror-arc-shell-finite-ray-volume"></a> [Do any finitely many grazing rays added to the radial stations determine shell volume exactly?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-arc-shell-finite-ray-volume)
- <a id="mirror-arc-shell-positive-energy"></a> [Which boundary data determine the interior of the equal-clock shell when gravitational field equations are imposed?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-arc-shell-positive-energy)
- <a id="mirror-arc-shell-return-order-125"></a> [If stationary clocks and radial echoes agree at three stations, can one circuit of an interior equator distinguish the two geometries?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-arc-shell-return-order-125)
- <a id="mirror-arc-shell-positive-density-equal-echoes"></a> [Can the shell volume still differ when three stationary clocks and radial echo times match flat space and the density must be positive?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-arc-shell-positive-density-equal-echoes)
- <a id="mirror-arc-shell-rh-rotation-period"></a> [Can the paired-zero clock give an exact return signal for a nonzero equatorial turn?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-arc-shell-rh-rotation-period)
- <a id="mirror-arc-shell-native-best-turn"></a> [How closely can native gates approximate the order-125 shell rotation if the controller can read the lap count?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-arc-shell-native-best-turn)

- <a id="mirror-arc-free-gyro-two-equatorial-laps"></a> [What turn does a torque-free gyroscope register on one and two circuits of the same equator?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-arc-free-gyro-two-equatorial-laps)
- <a id="mirror-arc-free-spin-flat-calibration"></a> [How can a one-lap and a two-lap free gyroscope be calibrated to spin identity on a flat reference?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-arc-free-spin-flat-calibration)
- <a id="mirror-arc-free-spin-rational-two-speeds"></a> [Can two rational cruising speeds fix both the clock and spin readings for one versus two circuits?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-arc-free-spin-rational-two-speeds)
- <a id="mirror-arc-free-gyro-bounded-refocus"></a> [Can equal-clock arms finish with coincident vector frames and opposite spin signs using finite acceleration?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-arc-free-gyro-bounded-refocus)

<a id="mirror-native-subdivide-one-law"></a>

**If a turn and a pair of turns use the same sampling rule, which observed distributions agree?** `MODEL` Use the group $G$ of 24 signed Hurwitz units from the native rotors of §38.18. A single operation draws $g\sim\mu$. Two independent operations give $g_2g_1$ with law $\mu*\mu$. These are classical independent draws. A coherent path sum requires its own amplitudes.

`ARGUED` With the entire group element recorded, the one-step and two-step laws agree exactly when $\mu$ is uniform on a subgroup. Indeed its positive support $H$ must obey $HH=H$, so finiteness makes it a subgroup. At a point $x$ of maximum probability, $\mu(x)=\sum_{h\in H}\mu(h)\mu(h^{-1}x)$ is an average attaining the maximum. Every $h^{-1}x$ must attain it as well. These points exhaust $H$, proving uniformity. Conversely, group multiplication permutes a uniform subgroup.

For an explicit test, select from each pair $g,-g$ the element with first nonzero coordinate positive in the ordered basis $1,i,j,k$. This gives a set $S$ of 12 representatives. Draw uniformly from $S$. The spatial frame, which drops the central sign, is uniform on the 12 tetrahedral rotations after either one or two steps. A signed record can check membership in $-S$. Its probability is zero after one draw and $50/144=25/72$ after two. To reproduce the count, use doubled coordinates. The four positive axes with nonzero entry $2$ and the eight tuples $(1,\pm1,\pm1,\pm1)$ form $S$. Multiply each ordered pair as quaternions and divide by $2$ to obtain doubled coordinates for the product. The counts of opposite outputs sum to $12$ for each pair, so the probability of $-S$ also equals the total variation distance between the laws. Reading the sign requires a signed rotor record or a coherent reference.

<a id="mirror-arc-equal-clock-spin-two-circuits"></a>

**Can one and two circuits of the same equator give equal clock readings and different interference at reunion?** `MODEL` At $r=3/2$ in the [shell equator experiment](#mirror-arc-shell-return-order-125), let $L$ be the circumference and set $c=1$. The first arm waits at rest for $9L/4$ and then travels one circuit at speed $12/13$. The second travels two circuits at speed $3/5$. Both return at laboratory time $10L/3$ and record proper time $8L/3$. Allow ideal instantaneous speed changes when starting or stopping. Bring both arms to rest in the same laboratory frame and match their terminal momenta. If the actual free spin transport in arm $j$ is $F_j$ and the target continuous lift of spatial parallel transport is $H_j$, a controller referenced to the stationary frames applies $H_j F_j^{-1}$. For each repetition count use a matched reference with known relative spin action to set zero bias. Include in $\phi$ the accumulated relative scalar phases of guides, waits, impulses, compensation and any successful heralds. The accepted arms have equal amplitudes and a common terminal record state. Along the accelerated circular path a freely carried gyroscope would require a separate calibration for motion-induced rotation.

`ARGUED` Write $\beta=3\pi/125$ and use the flat reference to fix the lift sign. Repeat the complete histories $N$ times and recombine equal-amplitude arms with matched spatial modes and calibrated guide phases. Let $s\in[-1,1]$ be the initial polarization along the rotation axis. Choose its orientation to write the relative spin amplitude as $C_N=\cos(N\beta)+i s\sin(N\beta)$. With external phase $\phi$ the output probability is $P_+(\phi)=[1+\operatorname{Re}(e^{i\phi}C_N)]/2$. At zero bias the reading is independent of polarization. At $N=125$ the two vector frames first agree again and the relative spin action is $-1$, making the initially bright port completely dark. At $N=250$ the original port is restored.

The unpolarized fringe visibility is $|\cos(3\pi N/125)|$. The odd denominator prevents an exact zero at integer counts. The minimum is $\sin(\pi/250)$ and first occurs at $N=21$, since $3\cdot21=63$ is one of the nearest integers to $125/2$. The laboratory and proper times agree at every reunion. The central sign is observable using the specified spin transport and coherent reference.

<a id="mirror-native-subdivision-coherent-signed-register"></a>

**When does cutting an evolution in two preserve its path amplitudes?** `MODEL` Use the bilateral rotor gates of §38.18. In execution order the address word $(2,455,429)$ acts on the signed register as $I$, and $(2,286,154)$ acts as $J:g\mapsto-g$. Multiplying the left and right factors of the addresses in each word verifies the two actions. From $+1$ or $-1$ the neighboring unit rotors in both words have dot product $1/2$ at every step, so both cost $3\kappa\log2$ on the clock $-\kappa\log(\text{overlap})$. Represent $|+1\rangle,|-1\rangle$ as distinct register states and separately prepare coherent coefficients for the two words. A spatial rotation readout at the initial, midpoint and terminal cuts identifies $+1$ and $-1$.

`ARGUED` Set $P_\pm=(I\pm J)/2$ and $U(t)=P_++e^{-i\omega t}P_-$. This gives the exact composition law $U(T/2)^2=U(T)$. With $T=6\kappa\log2$ each half has the three-gate clock cost. Starting at $|+1\rangle$, the probability of finding $|-1\rangle$ at the end is $\sin^2(\omega T/2)$. Now let the two midpoint signs leave normalized records $e_+,e_-$ that are subsequently ignored. Put $c=\langle e_-,e_+\rangle$. The two histories ending in a flip pass through opposite midpoint signs and each has coefficient $(1-e^{-i\omega T})/4$. Adding them with their records gives
$$
P_{\rm flip}=\tfrac12(1+\operatorname{Re}c)\sin^2(\omega T/2).
$$
At $\omega T=\pi$, identical records give a certain flip, while orthogonal records give probability $1/2$. Both settings use the same words, elapsed half times and endpoint projections. The midpoint record controls the interference term.

<a id="mirror-free-shell-pell-calibration"></a>

**How closely can two individually uniform drives approach the ideal calibration using rational speed parameters?** `MODEL` In the equal-clock circular protocol take the two-lap parameter in lowest terms, $w=p/q\in(0,1/2)$, and the one-lap parameter $2w$. Set $\gamma(w)=(1+w^2)/(1-w^2)$ and $\Delta=2\gamma(w)-\gamma(2w)$. The exact error relative to $\Delta=-1$ is
$$
s_q=\Delta+1=\frac{2(1-7w^2)}{(1-w^2)(1-4w^2)} .
$$
The integer $q^2-7p^2$ cannot vanish at a finite denominator. Along any sequence of growing denominators with $s_q\to0$, one must have $w\to1/\sqrt7$. Consequently the lower limit of $q^2|s_q|$ is at least $49/9$. The absolute numerator contains the nonzero integer $|q^2-7p^2|\ge1$, and the denominator tends to $18/49$.

`ARGUED` Expand $(8+3\sqrt7)^j=q_j+p_j\sqrt7$. Each positive pair satisfies $q_j^2-7p_j^2=1$ and is coprime, with $p_j/q_j$ approaching $1/\sqrt7$ from below. Along this sequence $q_j^2s_{q_j}\to49/9$, attaining the lower bound. The first three parameters are $3/8,\ 48/127,\ 765/2024$. On a shell with fixed radial coefficient $A$, the unwrapped spin half-angle error per reunion is $-\pi s_q/A$. Over $N$ repetitions the accumulated error is $-N\pi s_q/A$. This denominator bound uses the single-speed constraint on each moving arm. Changing speed within a circuit changes the available calibrations.

<a id="mirror-free-shell-pell-paired-zero"></a>

**How large is the same rational calibration error in a geometric pointer and in a paired-zero clock?** `MODEL` Use the [Pell calibration](#mirror-free-shell-pell-calibration) with $q^2-7p^2=1$. On the equator with $A=125/128$, repeat the one-lap versus two-lap protocol $125$ times. Under ideal calibration the full vector frame returns. For $w=p/q$ write $s_q=\Delta+1$. For sufficiently large $q$ the principal angle from the ideal frame is $\theta_q=256\pi s_q$, since each spin half-angle shifts by $-\pi s_q/A$ and the vector angle is twice the half-angle. Thus
$$
q^2\theta_q\longrightarrow C=\frac{12544\pi}{9}.
$$

`ARGUED` Prepare a pure spin perpendicular to the rotation axis and measure its orthogonal output. The geometric dark probability is $P_{\rm geom}=\sin^2(\theta_q/2)\sim C^2/(4q^4)$. A second scheme measures the same principal vector angle and sends it at unit gain to the [shared-ordinate combiner](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes). Use the signed ordinates from the book's [classical critical-line result](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh). Give each entry, counted with multiplicity, probability $(1+\gamma^2)^{-1}/Z$. Write $F(u)=\mathbb E\cos(\Gamma u)$. From the full paired-spectrum cusp $1-F(u)\sim |u|\log(1/|u|)/(2Z)$ the dark probability satisfies
$$
P_{\rm zero}=\frac{1-F(\theta_q)}2\sim\frac{C}{2Z}\,\frac{\log q}{q^2}.
$$
In a background-free model with independent preparations and a record on every trial, the mean trials to the first dark event are $1/P_{\rm geom}$ and $1/P_{\rm zero}$, respectively. With a fixed finite zero table the cosine sum has a finite second derivative at the origin and the probability returns to order $q^{-4}$. The readouts depend on bandwidth and preparation. The underlying geometric error is the same.

<a id="mirror-orthogonal-signed-endpoint-law"></a>

**Can one quadrant and two successive quadrants from the same point have identical signed endpoint distributions?** `MODEL` Start at $1$ on the unit quaternion sphere, with $D=\{\pm i,\pm j,\pm k\}$. The single-step protocol draws $u\in D$ uniformly and follows the shortest great-circle arc to $u$. The two-step protocol first draws $m$ uniformly from $D$, then draws $h$ uniformly from the four directions on axes different from that of $m$. Follow $1\to m\to mh$, using right multiplication. Each leg is a quadrant. At $m$ the incoming tangent is $-1$ and the outgoing tangent is $mh$, so the corner is a right angle.

`ARGUED` Each signed endpoint occurs in four of the $24$ ordered choices. Indeed, once $u$ is fixed, $m$ can be any of the four signed axes perpendicular to $u$ and $h=-mu$ is determined. Both protocols therefore put probability $1/6$ on exactly the same six signed endpoints. With the speeds and stationary wait of the equal-clock experiment they can also share the arrival time and elapsed proper time. Their geometric lengths remain one and two quadrants, respectively. If the second step is drawn independently from all of $D$, then $+1,-1$ each have probability $1/6$ and each of the six directions has probability $1/9$. The total variation distance from the single-step law becomes $1/3$.

Uniformity of the axes is necessary under an additional common-marginal requirement. Suppose the first axis, second axis and endpoint axis of the right-angle protocol all have the same unoriented marginal $p$. On every trial the three axes are a permutation of $i,j,k$. Counting each axis and taking expectations gives $3p_i=3p_j=3p_k=1$. This condition concerns the axes. The joint choice of signs remains part of the protocol.

<a id="mirror-native-signed-subdivision-recurrence"></a>

**If spatial frames are uniform after every subdivision, how does the central sign evolve?** `MODEL` At each step draw independently and uniformly from the [twelve positive representatives](#mirror-native-subdivide-one-law). The quotient frame is uniform from the first step on. Let $B_n$ be the excess of positive over negative endpoints among the $12^n$ ordered words. The probability of a positive representative is $1/2+B_n/(2\cdot12^n)$, with $B_0=1$ for the empty word.

`ARGUED` The recurrence can be checked with integers. Order the representatives as $1,i,j,k$, followed by the eight half-integral units with positive real part in lexicographic order of the remaining signs from $(-,-,-)$ to $(+,+,+)$. For each representative $h$, let $d_n(h)$ count endpoints $h$ minus endpoints $-h$. Initially $d_0$ is one at the identity and zero elsewhere. For every right multiplication $hs=\varepsilon t$, add $\varepsilon d_n(h)$ to $d_{n+1}(t)$. Four updates give
$$
\begin{aligned}
d_1&=(1,1,1,1,1,1,1,1,1,1,1,1),\\
d_2&=(6,2,2,2,-2,2,2,6,2,6,6,10),\\
d_3&=(32,24,24,24,-24,0,0,24,0,24,24,48),\\
d_4&=8d_3-12d_2-16d_1-112d_0 .
\end{aligned}
$$
Applying the same linear update to the last identity propagates the recurrence to all subsequent steps. Summing components gives $B_n$, starting with $1,12,44,200$. At step six $B_6=-3776$, the first time the positive probability falls below one half. The characteristic polynomial is $(x^2-10x+28)(x^2+2x+4)$. The initial values do not obey the recurrence of the second quadratic alone, so the conjugate pair of modulus $\sqrt{28}$ contributes. Thus the upper limit of $|B_n/(2\cdot12^n)|^{1/n}$ is $\sqrt7/6$, the sharp asymptotic exponential rate for this signed readout under independent subdivision.

<a id="mirror-orthogonal-spin-unknown-endpoint"></a>

**When [one and two quadrants](#mirror-orthogonal-signed-endpoint-law) have the same signed endpoint distribution, how well can a spin identify the route on a single trial?** `MODEL` Give each protocol prior probability one half. Prepare the spin before departure and disclose the endpoint $u$ after arrival, keeping the waypoint hidden. For each disclosed $u$, calibrate the terminal frame by the inverse direct transport. Use the spin lift of spatial parallel transport. Conditional on $u=i$, the four equally probable waypoints give relative quarter-turns around $\pm j,\pm k$. Averaging their spin actions gives
$$
\mathcal E_i(\rho)=\tfrac12\rho+\tfrac14\sigma_j\rho\sigma_j+\tfrac14\sigma_k\rho\sigma_k .
$$
The direct route gives the identity channel. Coordinate permutations give the channels for the other endpoint axes.

`ARGUED` With a single spin choose a pure input with unit Bloch vector $r$. For $u=i$ the broken route maps it to $(0,r_j/2,r_k/2)$. Optimal binary discrimination succeeds with probability $1/2+\sqrt{1+3r_i^2}/8$. Average over the three endpoint axes. Concavity of the square root and $r_i^2+r_j^2+r_k^2=1$ give the optimal mean success $1/2+\sqrt2/8$, attained on a body diagonal. A mixed input cannot improve the bound.

If a reference qubit can be retained off the route, prepare a maximally entangled pair. After direct transport and its calibration the original Bell state remains. Half of the broken-route channel is identity, while each nonidentity Pauli component takes the pair to an orthogonal Bell state. Projecting onto the original Bell state and its orthogonal complement gives success $3/4$ for equal priors. The shared identity component bounds every preparation by the same success rate, making it optimal. The difference between the two rates comes from retaining a quantum reference when the endpoint is disclosed only after preparation.

<a id="mirror-orthogonal-literal-one-fixed-pointer"></a>

**Can a single spatial pointer set before departure distinguish the [one- and two-quadrant protocols](#mirror-orthogonal-signed-endpoint-law) at every endpoint?** `MODEL` Choose a unit pointer $a=(a_i,a_j,a_k)$ and parallel transport it with the round Levi-Civita connection. On arrival disclose the signed endpoint $u$ and use the pointer from direct transport to $u$ as the reference. For a route through the hidden waypoint $m$, the relative transport is a quarter-turn around $n=u\times m$. The dot product with the reference is $(a\cdot n)^2$. Direct transport always gives one.

`ARGUED` Over the possible $u,m$ the axes $n$ cover all three coordinate lines. The smallest pointer angle between broken and direct transport is therefore $\arccos(\max_\ell a_\ell^2)$. Since the three component squares sum to one, their maximum is at least $1/3$. A body diagonal attains the largest guaranteed angle $\arccos(1/3)$. With absolute dot-product error at most $\eta$, a body-diagonal pointer yields disjoint direct and broken intervals for all endpoints exactly when $\eta<1/3$. At equality the intervals share the midpoint $2/3$. For a coordinate-axis pointer a random broken route has probability $1/3$ of rotating around the pointer itself and reproducing the direct reading.

If the instrument requires a unit vector with rational coordinates, $(1,2,2)/3$ guarantees a broken-route dot product at most $4/9$. Attaining the real-unit optimum requires all three coordinates to have absolute value $1/\sqrt3$, a direction that rational unit vectors can approach. An instrument registering only a line can specify the optimal direction exactly with integer coordinates $[1:1:1]$.

<a id="mirror-arc-native-best-sign-section"></a>

**Can a different sign convention for each tetrahedral rotation make one draw and two draws equivalent at the signed endpoint?** `MODEL` In the double cover $G=2T$ of $A_4$, select one signed lift for each of the twelve spatial rotations and require the identity representative to be $+1$. Draw independently and uniformly from the selected lifts at each step. The two-step spatial endpoint is uniform. Let $D$ count the ordered products outside the section among the $144$ pairs. At most twelve pairs have any specified signed output, so the total variation distance between one and two signed draws equals $D/144$.

`ARGUED` Use $1,i,j,k$ followed by the eight half-integral units with positive real part as initial representatives $q_0,\dots,q_{11}$, ordering the remaining coordinates lexicographically by sign. Record $q_iq_j=(-1)^{c_{ij}}q_{t_{ij}}$ by quaternion multiplication. Any normalized choice is $(-1)^{e_i}q_i$ with $e_0=0$. Thus
$$
D(e)=\sum_{i,j}\big[(e_i+e_j+e_{t_{ij}}+c_{ij})\bmod 2\big].
$$
For each integer from $0$ to $2047$, set $e_1,\ldots,e_{11}$ to its eleven binary digits. The full count is
$$
\begin{array}{c|rrrrrrr}
D&50&54&58&62&66&70&74\\\hline
\text{number of sections}&40&168&312&848&600&72&8
\end{array}
$$
The minimum total variation distance is $25/72$ and the maximum is $37/72$. Setting every $e_i=0$ attains the minimum. Even with independent sign choices for the spatial directions, this normalized independent-draw experiment retains a positive signed discrepancy.

<a id="mirror-arc-literal-pointer-prime-gains"></a>

**Can the [one- and two-quadrant experiment](#mirror-orthogonal-signed-endpoint-law) feed a zero clock and recover the initial pointer direction?** `MODEL` Start with a unit pointer $r$ and compare its terminal reading with the known direct reference. On the broken route the relative rotation axis is uniform on the three coordinate lines. Let $d_a=1-r_a^2$ be the deficit of the terminal dot product from one when the axis is $a$. Send this measured deficit to a detector. Draw a signed ordinate $\Gamma$ from the book's [classical critical-line result](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh), with weight $(1+\gamma^2)^{-1}/Z$ per entry counted with multiplicity. Let $F(t)=\mathbb E\cos(\Gamma t)$ and use the same draw for both coherent channels. At gain $g$ the ideal broken-route dark probability is
$$
P(g)=\tfrac16\sum_{a=i,j,k}[1-F(gd_a)] .
$$
The direct route has $d=0$ and therefore zero dark probability. The apparatus supplies the phase coupling.

`ARGUED` Let $d_{\max}$ be the largest nonzero deficit and $s$ its multiplicity. The first positive-gain corner is at $g_*=\log2/d_{\max}$. Each nonzero channel has its [first prime-power corner](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) at prime two, and the slope jumps have the same sign. Hence
$$
P'(g_*+)-P'(g_*-)
=-\frac{s\,d_{\max}\log2}{6Z\sqrt2}.
$$
Its position gives $d_{\max}$ and its height gives $s$. Subtract the entire known contribution of those channels, including all later prime-power corners, then repeat on the residual. Fill in zero deficits using the known total of three channels. This recovers the unlabeled multiset of squared components $r_a^2$.

When endpoint axis labels are retained, the broken route conditioned on $u=i$ turns relative to the direct route about either of the other two axes with equal probability. The same applies to the other two conditional curves. Adding two labelled curves and subtracting the third isolates an individual axis channel. This retains the axis labels. Squaring removes each component's sign. A finite zero table smooths the corners, so an experimental inversion also requires control of spectral truncation and slope errors.

<a id="mirror-orthogonal-spin-repeated-clocks"></a>

**How far do $k$ independent trips improve the [single-spin reading](#mirror-orthogonal-spin-unknown-endpoint)?** `MODEL` The same direct or broken protocol is used for the whole experiment, with equal prior probabilities. Each trip draws a fresh uniform signed endpoint and, for the broken route, a fresh waypoint. Prepare the probe before learning the endpoint. On arrival use the disclosed endpoint to undo the direct transport.

`ARGUED` Send one member of a fresh Bell pair on each trip and retain the other. The broken channel preserves the Bell state with weight $1/2$. Its other two Pauli components both produce orthogonal states. Call the route broken at the first mismatch and direct if all pairs match. The success probability is $1-2^{-(k+1)}$. An arbitrary adaptive quantum strategy obeys the same upper bound. On each trip the broken channel includes the entire direct channel, endpoint record included, with weight $1/2$. Drawing that component on all $k$ trips reproduces the full direct record.

Suppose instead that each trip uses a fresh single spin, with only classical memory between trips, and a direct route must never raise a false alarm. The greatest probability of flagging a broken protocol is then $1-(2/3)^k$. For a pure input with Bloch vector $r$ and disclosed endpoint axis $a$, projection onto the state orthogonal to the direct output detects the broken route with probability $(1+r_a^2)/4$. The fresh endpoint average is $1/3$. Every measurement effect with zero probability on the direct output is bounded by this projection. Applying this bound at every history still possible under the direct protocol leaves a miss probability of at least $(2/3)^k$. Repeating the projection attains equality.

<a id="mirror-arc-native-unread-two-step-signs"></a>

**How well can an observer recover the signed endpoint when some intermediate readings are missing?** `MODEL` Draw each step independently and uniformly from the [twelve positive representatives](#mirror-native-subdivide-one-law), multiply on the right in travel order and start at $1$. A frame measurement identifies $g$ and $-g$. If every intermediate frame is saved, consecutive readings $a,b$ give the quotient increment $a^{-1}b$. Its prescribed positive representative is unique, so multiplying these representatives recovers the full sign.

`ARGUED` Now omit one frame between two steps, retaining the boundary frames of the pair. Given the quotient product $h$, there are $12$ equally probable increment pairs. Let $c_h$ count the pairs multiplying to the positive representative of $h$. Quaternion multiplication gives the following multiplicities:
$$
\begin{array}{c|rrrr}c_h&5&7&9&11\\\hline
\#\{h\}&1&6&4&1
\end{array}
$$
All $h$ are equally probable. The optimal sign guess therefore succeeds with probability $\sum_h\max(c_h,12-c_h)/144=2/3$. A missing midpoint already leaves the terminal sign ambiguous on individual trials.

Suppose $k$ disjoint two-step blocks each lose their midpoint and every other boundary is recorded. Given the quotient increments $h_j$, the block signs are conditionally independent. Relative to the product of the selected positive representatives, the conditional mean of the final sign is $\prod_{j=1}^{k}\frac{2c_{h_j}-12}{12}$. The table gives a mean absolute conditional bias of $1/3$ for one block, and quotient increments on disjoint blocks are independent. The optimal endpoint sign guess thus succeeds with probability exactly $(1+3^{-k})/2$. The sampling rule is known. The loss quantified here comes solely from the deleted midpoint records.

<a id="mirror-minimal-arc-time-profile"></a>

**How far apart can two clocks read if they start together, pass the midpoint of the same spatial arc together, and reunite at its endpoint?** `MODEL` Set $c=1$ in a static product spacetime and choose an oriented arc of length one on a compact round sphere. Both clocks have coordinate duration $T=5/3$. Clock A travels throughout at speed $3/5$. Clock B moves at speed $4/5$ and pauses for $5/24$ at each of the quarter and three-quarter marks along the arc. Both cross its midpoint at $t=5/6$ and first reach the endpoint at $t=5/3$, where they compare readings.

`ARGUED` Integrating $d\tau=dt\sqrt{1-v^2}$ gives $(5/3)(4/5)=4/3$ for A and $5/12+(5/4)(3/5)=7/6$ for B. The difference is $1/6$ although the spatial trace, its maximum transverse radius and the three common events were fixed. More generally fix a duration $T$ and a length $L<T$ traversed without backtracking. Strict concavity of $v\mapsto\sqrt{1-v^2}$ gives
$$
\int_0^T\sqrt{1-v(t)^2}\,dt\ \le\ \sqrt{T^2-L^2}.
$$
Equality requires almost everywhere constant speed. Using a transverse radius $R(\nu)$ in a unit-circle identity for the clock rate requires a physical law relating that radius to speed relative to the chosen observer. Coupling phase to proper time further requires a coupling constant and an interference readout.

<a id="mirror-arc-omitted-midpoints-prime-corner"></a>

**Can the first prime-power corner measure the sign bias after intermediate observations are lost?** `MODEL` In the [missing-midpoint experiment](#mirror-arc-native-unread-two-step-signs), fix the boundary increments of $k\ge1$ blocks. Relative to the known ordered product of positive representatives, let $B$ be the mean of the actual endpoint sign. Its negative probability is $(1-B)/2$. On each trial use a retained signed register to select zero delay for a positive result and a calibrated delay $d>0$ for a negative one. Read the delay with an independent zero ordinate shared by the two arms. Use the book's [classical critical-line result](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) and weight each signed ordinate $\gamma$, with multiplicity, by $1/[Z(1+\gamma^2)]$. Put $F(u)=\mathbb E\cos(\Gamma u)$. At gain $t$ the balanced combiner has dark probability
$$
D(t)=\tfrac14(1-B)[1-F(dt)] .
$$

`ARGUED` The [prime-power derivative jump](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) places the first positive corner at $t=\log2/d$. Write $\beta=d\log2/(2Z\sqrt2)$. The right-minus-left slope jump is $J=-\beta(1-B)/2$. The corner position calibrates the delay, and its height gives $B=1+2J/\beta$. This bias is relative to the specified oriented reference. The signed register controls the delay selection.

The conditional mean for one block belongs to $\{-1/6,1/6,3/6,5/6\}$, and $B$ is a product of $k$ such numbers. Distinct biases have distinct odd integer numerators over $6^k$, hence differ by at least $2/6^k$. The biases $\pm1/6^k$ attain the bound. To identify every possible conditional bias uniformly from a single noisy estimate of the jump height, its absolute error bound must be strictly smaller than $\beta/(2\cdot6^k)$. At equality, the error intervals for two adjacent heights contain a common midpoint.

<a id="mirror-arc-literal-pointer-finite-scan"></a>

**How far must the gain sweep to recover three squared pointer components using just the slope jumps of the [zero clock](#mirror-arc-literal-pointer-prime-gains)?** `MODEL` Use the full signed zero spectrum with multiplicities and ideal measurements of corner locations and signed heights. Order the deficits as $d_1\ge d_2\ge d_3$. Each lies in $[0,1]$ and their sum is two. Consequently $d_1\ge2/3$ and, since $d_1\le1$, also $d_2\ge1/2$.

`ARGUED` The open interval $0<g<2\log2$ suffices. Its first jump gives the largest deficit and its multiplicity. Subtract every jump contributed by those channels, including jumps at higher prime powers. If the largest occurs once and $d_2>1/2$, the first jump from the second deficit lies inside the interval. The sum then determines the third. If neither remaining channel has a jump inside, each deficit is at most $1/2$. The sum forces $(1,1/2,1/2)$. This covers the boundary case without measuring the right endpoint.

For every $0<G<2\log2$, choose $0<\epsilon<1/2$ so that $(1/2+\epsilon)G<\log2$. Both $(1,1/2,1/2)$ and $(1,1/2+\epsilon,1/2-\epsilon)$ come from unit pointers. Throughout $0<g<G$, only their shared unit-deficit channel can contribute jumps. Their jump records therefore agree exactly. This lower bound applies to an instrument recording jump locations and heights. Values of the curve on smooth intervals supply different data.

- <a id="mirror-arc-rational-travelling-clock-range"></a> [Which clock readings occur in the two-clock experiment on a single spatial arc?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-arc-rational-travelling-clock-range)
- <a id="mirror-arc-clock-delay-and-memory-fringes"></a> [How can interference measure the clock difference for the two trips along the same arc?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-arc-clock-delay-and-memory-fringes)
- <a id="mirror-clock-stations-invisible-speed-orders"></a> [Can an observer recover travel order by cutting the same arc repeatedly and recording coordinate and proper time at each station?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-clock-stations-invisible-speed-orders)

<a id="mirror-compact-round-shell-heat-resolution"></a>

**Does restricting paths to a compact three-sphere remove contributions at arbitrarily fine resolution?** `MODEL` Choose the unit round sphere $S^3$ and weight paths by scalar diffusion at Euclidean time $s>0$. The heat trace $H(s)=\operatorname{Tr}e^{-s\Delta}$ integrates the return kernel over the starting point, with the nonnegative Laplacian convention. Homogeneous harmonic polynomials of degree $\ell$ in four variables restrict to spherical eigenfunctions of eigenvalue $\ell(\ell+2)$ and dimension $\binom{\ell+3}{3}-\binom{\ell+1}{3}=(\ell+1)^2$. These spherical harmonics exhaust the scalar spectrum. [Sphere heat kernels and scalar spectra, Table 4](https://doi.org/10.1140/epjc/s10052-020-7784-2)

`ARGUED` Set $n=\ell+1$. Then
$$
H(s)=e^s\sum_{n\ge1}n^2 e^{-sn^2},\qquad
\lim_{s\downarrow0}s^{3/2}H(s)=\int_0^\infty x^2e^{-x^2}dx=\frac{\sqrt\pi}{4}.
$$
The series converges for each $s>0$. The limit follows from a Riemann sum of mesh $\sqrt s$. Keeping only fields with equal values at antipodes $u,-u$ selects even $\ell$, hence odd $n$, and halves the leading trace coefficient. The antipodal quotient $\mathbb{RP}^3$ also halves the original volume $2\pi^2$. Both spaces are homogeneous, so dividing the trace by volume gives the diagonal heat kernel. In both cases it is asymptotic to $(4\pi s)^{-3/2}$ as $s\downarrow0$. Finite volume thus permits arbitrarily small diffusion scales. Interpreting a finite sum over rational gates as a continuum path integral requires a choice of weights, refinements and sense of convergence.

- <a id="mirror-arc-clock-reconstruct-speed-resolution"></a> [What limits local speed recovery from finitely many clock stations?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-arc-clock-reconstruct-speed-resolution)
- <a id="mirror-arc-clock-schedule-hexagram-parity"></a> [If both clocks agree at every station, how can the apparatus record the order of the two speeds?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-arc-clock-schedule-hexagram-parity)
- <a id="mirror-arc-clock-schedule-spin-lift"></a> [When the bilateral pointer reports the parity of the speed order, how well can one infer the sign of a spin lift?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-arc-clock-schedule-spin-lift)

- <a id="mirror-arc-shell-static-clocks-radar"></a> [If the rational clock law of the minimal arc body is prescribed as a gravitational redshift, how can its spatial geometry be tested?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-arc-shell-static-clocks-radar)

<a id="mirror-arc-clock-cuts-first-prime-ratio"></a>

**Can the book's verified RH zero clock locate an observer cut between [two trips with reversed speed orders](#mirror-clock-stations-invisible-speed-orders)?** `MODEL` For a block of length $L$ and an interior station at arclength $0<x<L$, write $m=\min(x,L-x)$. The first-arrival differences are $d_t=5m/12$ for coordinate time and $d_\tau=7m/12$ for proper time. Feed either difference to a balanced coherent dark port with a shared zero draw and indistinguishable path records. The apparatus stores the first-arrival readings coherently, compensates the arrival lag and recombines at one event. Both channels use the same gain units and are calibrated dark at zero gain. Use the full signed zero spectrum counted with multiplicity, with weights $1/[Z(1+\gamma^2)]$, and let $F(s)=\mathbb E\cos(\gamma s)$. Each clock gives $P_X(g)=[1-F(gd_X)]/2$. The coupling uses the critical-line spectrum from the [frozen classical RH result](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh). [Upstream frozen entry for GRH.riemannHypothesis](https://github.com/the-omega-institute/trureturing/blob/074c85a26518083daac921bba2e56bbcc98d66e4/Golden/Frozen/state/D5/S3/Zeros/GRH.lean.json)

`ARGUED` The [prime-power corners in the explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) give the location and signed slope jump at the first positive gain:
$$
g_X=\frac{\log2}{d_X},\qquad J_X=-\frac{d_X\log2}{2Z\sqrt2}.
$$
Thus $g_t/g_\tau=J_\tau/J_t=7/5$ and both channels satisfy $g_XJ_X=-(\log2)^2/(2Z\sqrt2)$. The proper-time channel gives $m=12\log2/(7g_\tau)$, leaving the reflected station locations $x,L-x$ indistinguishable. An instrument recording corners only in the open interval $0<g<G$ sees this prime precisely when $m>12\log2/(7G)$. The midpoint permits the earliest detection, which requires $G>24\log2/(7L)$. A finite zero cutoff gives a smooth curve and calls for a separate finite-precision detection rule.

- <a id="mirror-shell-finite-echo-volume-blindness"></a> [What spatial changes can remain between finitely many stations measuring stationary shell clocks and radial light echoes?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-shell-finite-echo-volume-blindness)
- <a id="mirror-shell-radial-angular-sector-holonomy"></a> [Starting and ending at the same points, does going radially and then around an arc give the same pointer direction as taking the arc first?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-shell-radial-angular-sector-holonomy)
- <a id="mirror-shell-echo-distance-volume-region"></a> [How tightly do a fixed echo duration and a measured radial thickness bound shell volume?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-shell-echo-distance-volume-region)
- <a id="mirror-shell-quarter-and-rational-oblique-sector"></a> [Does enlarging the orthogonal sector from a quarter turn to two quarter turns read out the entire transport coefficient?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-shell-quarter-and-rational-oblique-sector)

<a id="mirror-round-shell-one-two-orthogonal-same-clocks"></a>

**Can one and two right-angle joins on the same compact three-sphere give equal lengths, equal clock readings and identical terminal vector transport?** `MODEL` Use a totally geodesic unit $S^2$ in the unit $S^3$, with colatitude $\chi$ and longitude $\phi$. Allow meridians and latitude-circle arcs, with continuous spatial parallel transport at each join. Take
$$
c=\arcsin(3/5),\qquad b=\pi-\arcsin(4/5),\qquad a=c+\pi/7,\qquad \theta=10\pi/7 .
$$
Then $0<c<a<b<\pi$. Both routes start at $(a,0)$ and end at $(b,\theta)$. Route A follows the meridian to $b$, then sweeps $\theta$ along that latitude, making one right-angle join. Route B first travels the other way along the meridian to $c$, sweeps $\theta$ there, then follows a meridian to $b$, making two right-angle joins. Their initial velocity directions distinguish them.

`ARGUED` Route A has length $b-a+(4/5)\theta$ and B has length $a-c+(3/5)\theta+b-c$. Both equal $L=b-c+\pi$. In the ultrastatic product of time with the round spatial sphere, at common speed $3/5$ and light speed one, both clocks arrive at $T=5L/3$ and accumulate proper time $4L/3$. Any identical zero phase coupled only to this proper time also agrees.

Relative to the polar orthonormal frame, a parallel pointer accumulates zero angle on a meridian and $-\cos\chi\,d\phi$ along a latitude. The accumulated difference A minus B is $\theta(\cos c-\cos b)=2\pi$, so the entire terminal vector transport agrees. The unit normal to this $S^2$ inside $S^3$ is parallel along both routes as well. Lifting the transport continuously in a common polar patch gives the relative spin sign $-1$ for the extra full turn. A coherent path reference can measure it. The admissible arcs, common speed, absence of additional pointer rotation at corners and spin readout specify the extent of this observational equivalence.

<a id="mirror-round-shell-equal-route-aperture-cut"></a>

**Can the latitude sweep in the [equal-clock, one- and two-join example](#mirror-round-shell-one-two-orthogonal-same-clocks) be reduced to half a turn?** `MODEL` Keep the same itineraries and take the two colatitudes $c,b$ with $0<c<b<\pi$ and $c+b<\pi$, so $\sin b>\sin c$. Start at $a\in(c,b)$ and use a positive latitude sweep $\theta$. `ARGUED` Equality of lengths and equality of terminal oriented vector transport respectively require
$$
2(a-c)=\theta(\sin b-\sin c),\qquad
\theta(\cos c-\cos b)=2\pi k .
$$
Since $\theta>0$ and $\cos c>\cos b$, the integer $k$ is positive. The equations fix $\theta_k=2\pi k/(\cos c-\cos b)$ and $a_k=c+\pi k\cot((b+c)/2)$. Hence nondegenerate routes exist exactly for $k<(b-c)\tan((b+c)/2)/\pi$. A common speed also matches the clocks, and the relative sign of the continuous spin lifts is $(-1)^k$.

A sweep shorter than one full turn additionally requires $k<\cos c-\cos b<2$. Only $k=1$ is possible, and the two latitudes must lie on opposite sides of the equator. With the stronger restriction $\theta\le\pi$ every admissible pair of colatitudes has $\theta(\cos c-\cos b)<2\pi$, so equal lengths and identical vector transport cannot coexist in this family. Allowing arbitrarily many turns and moving $b+c$ up to $\pi$ from below at fixed $b-c$ makes the number of attainable integers $k$ unbounded.

<a id="mirror-antipodes-great-arc-right-join-classification"></a>

**If the past and future poles are antipodes on $S^3$, how does the choice of admissible arcs affect the [one- versus two-turn comparison](#mirror-round-shell-one-two-orthogonal-same-clocks)?** `MODEL` Take poles $p,-p$ and require each leg to be a minor great-circle arc with length strictly between zero and $\pi$. An orthogonal join means perpendicular tangent lines at the joining point. A smooth great semicircle serves separately as a reference route.

`ARGUED` There is no pole-to-pole route $p\to u\to-p$ with one right-angle join. Its two legs lie on the same great circle in the plane spanned by $p,u$, so their tangent lines coincide at $u$. For two right-angle joins write the route as $p\to u\to v\to-p$ and set $x=p\cdot u,\ y=u\cdot v,\ z=p\cdot v$. At $u$, projecting $p,v$ onto the tangent space and imposing perpendicularity gives $z=xy$. At $v$ the other join gives $x=yz$. The nondegenerate middle leg has $|y|<1$, forcing $x=z=0$. Conversely, any two distinct, nonantipodal waypoints $u,v$ on the equator $p^\perp\cap S^3$ give two right angles. The outer legs both have length $\pi/2$, and the full length is $\pi+\arccos(u\cdot v)$. A pole-to-pole comparison therefore depends on the allowed arcs and on whether an orthogonal operation denotes travelling a quadrant or turning at a join.

<a id="mirror-antipodes-right-joins-bisector-spin"></a>

**Which direct semicircle reproduces the terminal pointer transport for [two orthogonal equatorial joins](#mirror-antipodes-great-arc-right-join-classification)?** `MODEL` On the route $p\to u\to v\to-p$, put $w=(u+v)/\|u+v\|$. In ambient four-dimensional coordinates both endpoint tangent spaces are $p^\perp$. The direct semicircle through $w$ sends $w$ to $-w$ and fixes the tangent vectors perpendicular to it, giving the transport $H_w x=x-2(w\cdot x)w$.

`ARGUED` The broken route sends the initial tangent $u$ first to $-p$, keeps $-p$ fixed on the middle equatorial arc, and finally sends it to $-v$. Put $y=u\cdot v$. The tangent $(v-yu)/\sqrt{1-y^2}$ follows the middle arc to $(yv-u)/\sqrt{1-y^2}$ and stays fixed on the outer legs. A vector normal to $\operatorname{span}(p,u,v)$ also stays parallel throughout. In the common ambient coordinates, each route's transport has determinant $-1$ because the poles have opposite outward normals and intrinsic transport preserves orientation. On $\operatorname{span}(u,v)$ the broken route thus gives the reflection sending $u$ to $-v$, which is precisely $H_w$. The terminal vector frame identifies the direct semicircle up to the two choices $w,-w$.

For a coherent signed spin reference, continuously shrink the middle arc to $v=u$. The broken route then coincides with the direct route through $w=u$. The vector transports agree throughout the deformation, so the relative spin sign stays $+1$. The direct reference through $-w$ gives relative sign $-1$. To check this in the unit-quaternion left translation frame, take $p=1$. Along $\exp(tw)$ the relative tangent rotation about $w$ has angle $-t$. The semicircle's spin factor is $\exp(-\pi w/2)$, whose sign reverses on replacing $w$ by $-w$. For example $u=i$ and $v=(7i+24j)/25$ have rational positive bisector $w=(4i+3j)/5$. These pointer comparisons coexist with a broken path exceeding the direct semicircle in length by the middle equatorial arc.

<a id="mirror-pole-clock-spin-circle-of-routes"></a>

**Do the [terminal pole-to-pole transport](#mirror-antipodes-right-joins-bisector-spin) and a zero clock recover both equatorial waypoints?** `MODEL` First read the terminal vector frame to determine the bisector axis $\{\pm w\}$. Choose one end $w_0$ for the direct reference semicircle. Let $\sigma=+1$ if the true oriented bisector is $w_0$, and $\sigma=-1$ for the other end. At common speed $3/5$ in the ultrastatic product, the broken route adds the middle arc length $\beta\in(0,\pi)$, giving a proper-time difference $D=4\beta/3$ at first arrival. Coherently store the two readings, compensate the arrival lag and recombine the signed spin and phase branches. Each trial uses one shared ordinate $\gamma$, drawn from the signed zeros with multiplicity and weights $1/[Z(1+\gamma^2)]$. Put $F(t)=\mathbb E\cos(\gamma t)$. [Upstream frozen classical RH declaration](https://github.com/the-omega-institute/trureturing/blob/074c85a26518083daac921bba2e56bbcc98d66e4/Golden/Frozen/state/D5/S3/Zeros/GRH.lean.json)

`ARGUED` The dark port gives $P(g)=[1-\sigma F(gD)]/2$. Its zero-gain reading determines $\sigma$ and thus the oriented $w$. The [first prime corner of the explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) puts the first positive-gain corner of the full spectrum at $g_*=3\log2/(4\beta)$, with slope jump $-\sigma\,2\beta\log2/(3Z\sqrt2)$. This location determines $\beta$. The ordered waypoint pairs giving all these terminal readings are precisely
$$
u=\cos(\beta/2)w+\sin(\beta/2)h,\qquad
v=\cos(\beta/2)w-\sin(\beta/2)h,\qquad h\in p^\perp\cap w^\perp,\quad \|h\|=1 .
$$
The unit circle in this plane is the remaining freedom. Measuring the components of $u$ along two calibrated orthogonal directions in the plane recovers $h$. Measuring one component generally leaves two reflected routes. A finite zero table smooths the corner used by this inversion.

<a id="mirror-pole-circle-four-coherent-memory-copies"></a>

**How many directional memories distinguish preparations on the [unresolved circle of pole-to-pole paths](#mirror-pole-clock-spin-circle-of-routes)?** `MODEL` Take $p=1,\ w=i$ and set $u=(4i+3h)/5,\ v=(4i-3h)/5$, with $h=(\cos\phi)j+(\sin\phi)k$. The first preparation chooses uniformly from $\phi=0,\pi/2,\pi,3\pi/2$. The second rotates all four choices through $\theta$ with $(\cos\theta,\sin\theta)=(3/5,4/5)$. All eight directions are distinct and rational. Terminal transport, proper time and any zero clock coupled only to proper time agree. From one selected classical direction prepare $n$ fresh memories, each in $|\phi\rangle=(|0\rangle+e^{i\phi}|1\rangle)/\sqrt2$. Give the two preparations equal prior probabilities.

`ARGUED` A computational-basis matrix element of the $n$-memory state carries the factor $e^{i(k-\ell)\phi}$, where $k,\ell$ are the excitation counts of its basis vectors. The four directions leave only terms with $4\mid k-\ell$. With $n\le3$ this requires $k=\ell$, so the two density matrices agree. With $n=4$ their difference contains only $|0000\rangle\langle1111|$ and its adjoint, with single coefficient of modulus $|1-e^{4i\theta}|/16$. The Hermitian two-state block has opposite eigenvalues. Its optimal equal-prior binary measurement gives success
$$
\frac12+\frac{|1-e^{4i\theta}|}{32}=\frac{14}{25}.
$$
If each new memory instead uses an independent fresh direction draw, both models produce $(I/2)^{\otimes n}$ and the best success is one half for every $n$. The four-memory difference comes from retaining the same route choice across the four preparations.

<a id="mirror-pole-circle-memory-error-exponent"></a>

**How does the error change when the [four records of one waypoint direction](#mirror-pole-circle-four-coherent-memory-copies) are extended to any number $n$?** `MODEL` Compare the same two four-direction preparations at relative angle $\theta$. Share one direction draw across all records and permit a joint measurement. Group excitation counts $k$ by their residue modulo four and write
$$
p_r=2^{-n}\sum_{k\equiv r(4)}\binom nk,\qquad
b_r=2^{-n}\sum_{k\equiv r(4)}\binom nk e^{ik\theta},\qquad 0\le r<4,
$$
with $0\le k\le n$ in each sum. `ARGUED` Each preparation has a positive operator of rank at most one in each block. Its vector has squared norm $p_r$, and the two vectors have inner product $b_r$ up to conjugation. Their difference of outer products has trace norm $2\sqrt{p_r^2-|b_r|^2}$. Thus optimal equal-prior success is $P_n=1/2+(1/2)\sum_r\sqrt{p_r^2-|b_r|^2}$.

The fourth-root filter gives $b_r=(1/4)\sum_{\ell=0}^3 i^{-r\ell}[(1+i^\ell e^{i\theta})/2]^n$. The four squared moduli in brackets are $4/5,1/10,1/5,9/10$, respectively. The unique largest term gives $|b_r|\sim(1/4)(9/10)^{n/2}$, and $p_r\to1/4$. Rationalizing $p_r-\sqrt{p_r^2-|b_r|^2}$ as $|b_r|^2/(p_r+\sqrt{p_r^2-|b_r|^2})$ before summing yields
$$
1-P_n\sim\tfrac14(9/10)^n .
$$
Here the growing resource is the number of memories prepared from one chosen itinerary. The terminal position and both travel clock readings agree under the two direction preparations.

<a id="mirror-round-one-two-join-detuning-first-prime"></a>

**How sensitively can a zero phase clock detect a departure from the [equal-clock one- and two-turn itineraries](#mirror-round-shell-one-two-orthogonal-same-clocks)?** `MODEL` Fix the latitudes $c=\arcsin(3/5)$ and $b=\pi-\arcsin(4/5)$ and the sweep $10\pi/7$. The inverse sines are complementary, giving $b-c=\pi/2$. At initial colatitude $a_0=c+\pi/7$ both path lengths are $3\pi/2$. At common speed $3/5$ they arrive at $5\pi/2$ with proper time $2\pi$. Move the shared starting point to $a=a_0+\xi$, keeping $c<a<b$. The two routes still have the same start and end in each run.

`ARGUED` The length difference A minus B is $-2\xi$, so the proper-time difference is $-8\xi/3$. The latitudes and their sweep stay fixed, leaving equal vector transport and relative spin sign $-1$. Coherently store the first-arrival readings and compensate their arrival lag. With one shared weighted signed zero draw in each trial and other phases calibrated, put $F(t)=\mathbb E\cos(\gamma t)$ and $D=8|\xi|/3$. The port dark for the positive reference now gives $P(g)=[1+F(gD)]/2$. At exact tuning this port is bright at every gain. For $\xi\ne0$ the [first prime corner in the explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) gives
$$
g_*=\frac{3\log2}{8|\xi|},\qquad P'(g_*+)-P'(g_*-)=\frac{4|\xi|\log2}{3Z\sqrt2}.
$$
A corner search on the open interval $0<g<G$ thus misses the first prime jump whenever $|\xi|\le3\log2/(8G)$. This bound describes full-spectrum corner observations. Evaluating a finite-precision experiment also requires spectral truncation and gain-resolution errors.

<a id="mirror-poles-equal-clock-midpoint-transport"></a>

**If two paths leave the same pole, meet at the equator and meet again at the antipode with equal proper-time phases at both events, what can still be measured in transit?** `MODEL` In the ultrastatic time product with the unit $S^3$, take $p=1,\ u=i,\ v=j,\ w=(i+j)/\sqrt2$. The broken route $p\to u\to v\to-p$ travels three great-circle quadrants at constant speed $3/5$, making two right-angle joins. The direct route follows the smooth great semicircle through $w$, moving at $4/5$ and waiting $5\pi/8$ at each of the arclengths $\pi/4$ and $3\pi/4$. Light speed is one. Pointers undergo spatial parallel transport with no extra rotation during waits or at corners.

`ARGUED` The central equatorial arc of the broken route has midpoint $w$. Both clocks first reach $w$ at $t=5\pi/4$ with proper time $\pi$. The broken clock runs at $4/5$, while the direct clock accumulates $3\pi/8+5\pi/8$ on its first half. Both first reach $-p$ at $t=5\pi/2$ with proper time $2\pi$. Any zero clock coupled only to proper time therefore agrees entry by entry at both common events. Every terminal oriented pointer and coherently referenced spin also agrees because $w$ is the [positive bisector](#mirror-antipodes-right-joins-bisector-spin).

At the common equatorial event $w$, however, the two first halves enclose the spherical triangle $p,u,w$. Its angles are $\pi/4,\pi/2,\pi/2$, so parallel transport on the unit sphere differs by $\pi/4$. A pointer in the triangle's tangent plane distinguishes the routes at the exact event where the clocks agree. The second halves cancel this angular difference at the antipode.

<a id="mirror-pole-midpoint-clock-speed-threshold"></a>

**With a speed cap, how large a detour can still [match both clocks at the equator and the antipode](#mirror-poles-equal-clock-midpoint-transport)?** `MODEL` Let the broken route have length $L=\pi+\beta$ with $0<\beta<\pi$ and constant speed $3/5$. The direct semicircle has length $\pi$ and permits forward travel and waits with maximum speed $V<1$. On the broken route, coordinate duration minus proper time equals $L/3$. With $q(v)=v/(1+\sqrt{1-v^2})$, the direct-route deficit is $\int q(v)\,d\ell$, bounded above by $\pi q(V)$.

`ARGUED` The necessary condition $q(V)\ge L/(3\pi)$ also suffices for the clocks to first reach $w$ and the antipode together and to show equal proper time at both events. Put $x=L/\pi$ and $q=x/3$. Move the direct clock at constant speed $v_q=2q/(1+q^2)$ whenever it is travelling. The broken route takes coordinate time $5L/3$. Divide the following waiting time equally between the quarter and three-quarter marks on the direct route:
$$
W=\frac{5L}{3}-\frac{\pi}{v_q}=\frac{3\pi}{2}(x-x^{-1}) .
$$
Symmetry gives the same first-arrival time for each half and a clock deficit of $L/6$ on each half. Proper times therefore match at both events. The minimum cap is exactly $v_q$. A cap of $4/5$ admits precisely $\beta\le\pi/2$, including equality. Admitting every $0<\beta<\pi$ requires $V\ge12/13$. These bounds use the prescribed broken-route speed and the permission for the direct clock to wait.

<a id="mirror-pole-midpoint-pointer-reconstructs-waypoints"></a>

**How much of the route can a single intermediate reading recover in the [experiment with equal clocks at the equator and antipode](#mirror-poles-equal-clock-midpoint-transport)?** `MODEL` On the unit three-sphere let $\alpha=\beta/2\in(0,\pi/2)$ and take orthonormal $w,h\in p^\perp$. The two equatorial waypoints are $u=\cos\alpha\,w+\sin\alpha\,h$ and $v=\cos\alpha\,w-\sin\alpha\,h$. The broken route runs from $p$ through $u$ to the midpoint $w$ of its equatorial segment, then goes through $v$ to $-p$. Write $B$ for spatial parallel transport on $p\to u\to w$ and $D$ for transport on the direct arc $p\to w$. Use the known direct reference to express the midpoint output in the starting frame, measuring $R=D^{-1}B$.

`ARGUED` An initial vector pointing along $u$ reaches $-p$ after the first quadrant and stays at $-p$ on the equator, so $Bu=-p=Dw$. The map $R$ fixes the normal to $w,h$ and preserves orientation. It therefore rotates exactly by $-\alpha$ in the ordered plane $(w,h)$. Prepare a single directed pointer along $w$. Its calibrated reading is precisely the second waypoint:
$$
y=Rw=\cos\alpha\,w-\sin\alpha\,h=v,\qquad
u=2(w\cdot y)w-y,\qquad \beta=2\arccos(w\cdot y).
$$
The arc angle $\beta$ may be unknown. This three-component midpoint observation determines the full ordered pair of waypoints. Waiting until the antipode to compare frames loses the intervening equatorial direction. The derivation uses a readable classical pointer and a calibrated oriented bisector $w$.

<a id="mirror-pole-midpoint-pointer-angular-resolution"></a>

**How does finite precision of the [midpoint pointer](#mirror-pole-midpoint-pointer-reconstructs-waypoints) affect the recovered waypoints?** `MODEL` Calibrate $w$ and first fix $\alpha=\beta/2\in(0,\pi/2)$. Prepare a unit pointer along $w$. Allow ambient Euclidean error at most $\epsilon$ in its calibrated reading $y$, so the reported three components may lie off the unit sphere. Estimate the second waypoint by the reported vector and the first by $2(w\cdot y)w-y$. The latter is an orthogonal linear map, so each waypoint estimate has error at most $\epsilon$.

`ARGUED` For the unit transverse direction $h$, routes separated by azimuth $\delta\in[0,\pi]$ have pointer chord distance $2\sin\alpha\sin(\delta/2)$. Two closed error balls of radius $\epsilon$ intersect exactly when this distance is at most $2\epsilon$. The greatest angular separation compatible with a common report is therefore $2\arcsin(\min\{1,\epsilon/\sin\alpha\})$. As the detour angle shrinks, the waypoint estimates keep their absolute precision while the unit transverse direction becomes harder to resolve.

One can also optimize the preparation before the direction is known. For opposite orders $h,-h$, any initial unit pointer $r$ yields midpoint outputs separated by $2\sin\alpha\sqrt{(r\cdot w)^2+(r\cdot h)^2}$. In the transverse plane one may choose $h$ perpendicular to the transverse projection of $r$, giving worst-case separation $2\sin\alpha|r\cdot w|$. Only $r=\pm w$ achieves the guarantee $2\sin\alpha$.

<a id="mirror-pole-midpoint-spin-two-passes"></a>

**If a spin replaces the [oriented midpoint pointer](#mirror-pole-midpoint-pointer-reconstructs-waypoints), how well can one measurement identify opposite waypoint orders?** `MODEL` The two equally likely preparations choose $h$ and $-h$, with the labelled direction $h$ defining the possible answers. This label is available to the measurement. Preparation only needs $w$. The two midpoint transports calibrated against the direct reference are inverses, rotating by $\mp\alpha$ in the plane $(w,h)$, where $\alpha=\beta/2$.

`ARGUED` Prepare a pure spin with Bloch vector $w$. The two output Bloch vectors are separated by $2\alpha$, so the pure-state overlap has modulus $\cos\alpha$ and optimal equal-prior success is $(1+\sin\alpha)/2$. The relative unitary has eigenvalues $e^{\pm i\alpha}$. For any input and retained quantum reference, purify the input. The overlap of the outputs is a convex combination of the two eigenvalues and has modulus at least $\cos\alpha$. This bounds single-use performance even with an ancilla.

For $\beta=\pi/2$ one has $\alpha=\pi/4$, giving single-use success $(2+\sqrt2)/4$. Keep the selected itinerary fixed over two calls. Coherently return the calibrated spin to its input frame and apply the same midpoint transport a second time. The successive rotations now turn by $\mp2\alpha$. The output Bloch vectors are the antipodal $h$ and $-h$, which a single final measurement distinguishes perfectly. The two calls share the route label and a reusable frame calibration.

<a id="mirror-pole-tilted-spin-four-way-record"></a>

**How does a [four-direction memory](#mirror-pole-circle-four-coherent-memory-copies) perform when spatial transport itself prepares the spin records?** `MODEL` Take $w=i$ and $h=(\cos\phi)j+(\sin\phi)k$. Compare four equally spaced, equiprobable azimuths with a second square rotated by $\theta$, where $(\cos\theta,\sin\theta)=(3/5,4/5)$. Each route preparation draws $\phi$ once. Prepare each spin with Bloch vector $w$, apply the same midpoint transport and calibrate against the direct frame. For $\alpha=\beta/2$, each output Bloch vector is $\cos\alpha\,w-\sin\alpha\,h$. In the $w$ eigenbasis the state can be written as $\cos(\alpha/2)|0\rangle-e^{i\phi}\sin(\alpha/2)|1\rangle$.

`ARGUED` The four azimuths leave only matrix elements whose excitation counts differ by a multiple of four. Up to three spins give the same averaged state. With four spins only $|0000\rangle\langle1111|$ and its adjoint differ. Each coefficient difference has modulus $(\sin\alpha)^4|1-e^{4i\theta}|/16$. The optimal joint measurement of these four spins has equal-prior success
$$
P_4=\tfrac12+\frac{(\sin\alpha)^4|1-e^{4i\theta}|}{32}
=\tfrac12+\tfrac3{50}\sin^4\alpha .
$$
For instance $\beta=\pi/2$ gives $103/200$. Changing the detour angle changes the transverse radius of the spin's Bloch circle and thus the contrast in this fourth-order reading. The rate applies to the specified $w$ inputs and shared direction draw.

<a id="mirror-pole-midpoint-whichway-visibility"></a>

**If an observer marks the spin at the [shared equatorial clock event](#mirror-poles-equal-clock-midpoint-transport) and both arms continue coherently to the antipode, what appears at the terminal port?** `MODEL` Calibrate the midpoint frame against the direct route. The direct and broken midpoint spin transports are $I,R$, with relative rotation $-\alpha$ in the Bloch plane $(w,h)$. The two routes originally have equal signed total transport. Prepare a pure spin along $w$ and apply the same marker to both arms at the midpoint, with $M|\pm w\rangle=|\pm w\rangle|m_\pm\rangle$. The normalized records have calibrated real overlap $\kappa\in[0,1]$. Balance the path weights, compensate other phases and align the final modes.

`ARGUED` After undoing the common total transport, the two joint states are obtained by applying $M$ and $(R^\dagger\otimes I)MR$ to $|+w\rangle$. Write $p=(1-\cos\alpha)/2$. The direct arm leaves record $m_+$. The reduced broken-arm marker is a mixture of $m_+,m_-$ with weights $1-p,p$. Their marker-only trace distance is $D_{\rm mem}=p\sqrt{1-\kappa^2}$. The joint branch overlap is $V=1-p(1-\kappa)$: on projecting onto the original spin and $m_+$, the two broken-arm projections contribute $1-p$ and $p\kappa$. The calibrated dark-port probability is $P_{\rm dark}=(1-V)/2$, giving
$$
\left(1-\frac{2P_{\rm dark}}{p}\right)^2+\left(\frac{D_{\rm mem}}{p}\right)^2=1 .
$$
At $\alpha=\pi/4$ with orthogonal records, $P_{\rm dark}=(1-1/\sqrt2)/4$. Marking the spin changes the terminal reading even though the clock times and the unmarked terminal transports were separately matched.

<a id="mirror-pole-midpoint-detector-axis-knowledge"></a>

**Can changing the direction of the memory measurement reveal more route information at the same [terminal fringe visibility](#mirror-pole-midpoint-whichway-visibility)?** `MODEL` Prepare a pure spin along $w$. At the midpoint the direct and broken Bloch vectors are $w$ and $v=\cos\alpha\,w-\sin\alpha\,h$. Record the two spin eigenstates along a unit axis $n$ in two marker states with fixed overlap $\kappa\in[0,1)$. The reduced marker mixtures differ only in their weights, so their trace distance is
$$
D_n=\tfrac12 |n\cdot(w-v)|\sqrt{1-\kappa^2}.
$$

`ARGUED` If $h$ is calibrated, choose $n$ parallel to $w-v$ to attain the maximum $\sin(\alpha/2)\sqrt{1-\kappa^2}$. If one deterministic axis must be chosen before $h$ is known, write $n_\parallel=n\cdot w$ and $n_\perp=n-n_\parallel w$. Over the transverse circle the minimum of $|n\cdot(w-v)|$ is $\max\{0,(1-\cos\alpha)|n_\parallel|-\sin\alpha\|n_\perp\|\}$. Only $n=\pm w$ maximizes the worst-case distance, at $\sin^2(\alpha/2)\sqrt{1-\kappa^2}$.

In the same experiment at a given $h$, both specified axes lie in the plane $(w,h)$. Write the marker as a sum-record component multiplying $I$ and a difference-record component multiplying the Pauli operator $\sigma_n$. The two record components are orthogonal because $\kappa$ is real. The branch overlap is $\big[(1+\kappa)+(1-\kappa)\cos\alpha\big]/2$. The axis and its inverse-rotated image differ by $\alpha$, and their cross product is perpendicular to the initial Bloch vector $w$. The two axis choices therefore give the same terminal fringe while leaving different amounts of route information in the marker. For example, with $\cos\alpha=3/5$, $\sin\alpha=4/5$ and $\kappa=3/5$, the calibrated-direction and fixed longitudinal markers give distances $4/(5\sqrt5)$ and $4/25$, respectively, at the same visibility $23/25$.

<a id="mirror-pole-marked-clock-two-calibrations"></a>

**When both the [midpoint marker](#mirror-pole-midpoint-whichway-visibility) and a clock delay affect port brightness, how can they be measured separately?** `MODEL` Fix a known detour angle $\alpha$ and mark spin only along $w$. Write $p=(1-\cos\alpha)/2$, giving branch visibility $V=1-p(1-\kappa)>0$. Introduce a scalar phase delay $d$ independent of the spin and record. Recombine at one event with storage states matched and other phases calibrated. For example, for equatorial detour $\beta=\pi/2$ retain the first half and its marker. Move the direct clock at speed $v$ along its remaining $\pi/2$ and wait $5\pi/4-\pi/(2v)$ inside this half. First arrivals still agree. The direct-minus-broken proper-time difference is $d=\pi/4-(\pi/2)q(v)$, where $q(v)=v/(1+\sqrt{1-v^2})$. The speeds $3/5,4/5,12/13$ give $+\pi/12,0,-\pi/12$, respectively. The two arms share one critical-line zero draw. Use the full signed spectrum with multiplicity and weights $1/[Z(1+\gamma^2)]$, and set $F(t)=\mathbb E\cos(\gamma t)$. At controlled gain $g$ the dark-port reading is $P(g)=[1-VF(gd)]/2$. [Upstream frozen classical RH declaration](https://github.com/the-omega-institute/trureturing/blob/074c85a26518083daac921bba2e56bbcc98d66e4/Golden/Frozen/state/D5/S3/Zeros/GRH.lean.json)

`ARGUED` Measuring zero gain gives $V=1-2P(0)$ and $\kappa=1-2P(0)/p$. For $d\ne0$, the [first prime corner in the explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) gives $g_*=\log2/|d|$ with slope jump $J=-V|d|\log2/(2Z\sqrt2)$. The two measurements must satisfy
$$
\frac{g_*J}{1-2P(0)}=-\frac{(\log2)^2}{2Z\sqrt2}.
$$
The readings recover the marker overlap and the magnitude of the delay separately. The symmetric zero spectrum gives identical curves for $d$ and $-d$. A scan restricted to $0<g<G$ contains the first corner only when $|d|>\log2/G$. At $d=0$ the curve is constant. Absolute error $\epsilon$ in zero-gain brightness gives at most $2\epsilon/p$ absolute error in $\kappa$, reducing overlap resolution for a small detour angle. With an exact continuous trace at arbitrarily small gains, the short-delay law $ZF(t)=Z+(|t|/2)\log|t|+O(|t|)$ gives $\lim_{g\downarrow0}[P(g)-P(0)]/[g\log(1/g)]=V|d|/(4Z)$. This distinguishes what can be resolved from the whole trace and from its prime corners alone. A finite zero table has a smooth response and requires a separate calibration. [Short-delay derivation](https://github.com/the-omega-institute/trureturing-books/blob/eb0754d540818334186b8b7bf522c16d4735b32f/books/omega-unification/en/ch03-s04-s09-prime-power-local-recovery.md#prime-local-clock-law-local-logarithm)

<a id="mirror-pole-marker-random-axis-disclosure"></a>

**When a [midpoint analyzer axis](#mirror-pole-midpoint-detector-axis-knowledge) can be randomized and logged, when should it lie in the transverse plane?** `MODEL` Fix the unknown route direction $h$ first. Independently draw an axis $n$ and retain its label. After marking, disclose $h$ to the decoder for equal-prior discrimination of the direct and broken routes. Write $A=1-\cos\alpha$ and $B=\sin\alpha$. For a given $h$, marker trace distance with the axis log available is $\sqrt{1-\kappa^2}\,\mathbb E_n|n\cdot(Aw+Bh)|/2$.

`ARGUED` Randomly rotating the choice of axis about $w$ equalizes performance across $h$ at the original strategy's azimuthal average. It suffices to use a fixed polar angle $\delta\in[0,\pi/2]$ and uniform azimuth, then optimize that angle. Put $a=A\cos\delta,\ b=B\sin\delta$. The quantity to maximize is the uniform azimuthal mean of $|a+b\cos\phi|$. For $a\ge b$ it equals $a$. For $0\le t=a/b\le1$ the integral gives
$$
\frac{2AB}{\pi}\frac{\sqrt{1-t^2}+t\arcsin t}{\sqrt{A^2+B^2t^2}} .
$$
The derivative has the sign of $A^2\arcsin t-B^2t\sqrt{1-t^2}$. With $x=\arcsin t$, the ratio $t\sqrt{1-t^2}/\arcsin t=\sin(2x)/(2x)$ decreases strictly, so any interior critical point is a minimum. Comparing the longitudinal and transverse endpoints gives optimal worst-case trace distance $\sqrt{1-\kappa^2}\max\{A/2,B/\pi\}$. The crossover is $\tan(\alpha/2)=2/\pi$. Small detours favor uniform transverse axes.

If the decoder never receives $h$, a uniform direction prior bounds worst-case discrimination from above. The transverse component averages to zero. Every logged axis law then yields trace distance at most $\sqrt{1-\kappa^2}\,A/2$, attained for every $h$ by $n=w$. The disclosure time of the path label determines whether axis randomization improves the result.

<a id="mirror-pole-complex-marker-phase-disk"></a>

**Can a terminal fringe change when the midpoint marker states differ only by phase and their record alone cannot identify the route?** `MODEL` In the [midpoint spin marker on matched-clock routes](#mirror-pole-midpoint-whichway-visibility), now allow a complex overlap $\kappa=\langle m_+|m_-\rangle$, with $|\kappa|\le1$, in the marking isometry. The relative controlled phase is an apparatus calibration. Specifying the two marker rays alone leaves that phase undetermined. Put $p=(1-\cos\alpha)/2$ for $0<\alpha<\pi/2$.

`ARGUED` The joint branch overlap is $\zeta=1-p+p\kappa$, and the marker-only trace distance is $D_{\rm mem}=p\sqrt{1-|\kappa|^2}$. They satisfy
$$
D_{\rm mem}^2+|\zeta-(1-p)|^2=p^2 .
$$
A two-dimensional marker can realize every allowed $\kappa$. Thus $\zeta$ fills the disk of center $1-p$ and radius $p$, with $|\zeta|\ge\cos\alpha>0$. For example, $\kappa=-1$ gives the same marker ray and $D_{\rm mem}=0$, yet $\zeta=\cos\alpha$ and the dark-port probability at zero reference phase is $p$. The relative phase induced between the spin sectors is measurable at the terminal port.

With an [independent zero-clock delay](#mirror-pole-marked-clock-two-calibrations), vary the reference phase $\vartheta$ to obtain $P_\vartheta(g)=[1-\mathrm{Re}(e^{i\vartheta}\zeta)F(gd)]/2$. Then $(1-2P_0(g))+i(2P_{\pi/2}(g)-1)=\zeta F(gd)$. Its two components at zero gain measure $\zeta$. Dividing the complex reading at any gain by the zero-gain reading recovers $F(gd)$ independently of the marker phase.

<a id="mirror-pole-marker-optimal-finite-axis-catalogue"></a>

**If a [random transverse axis](#mirror-pole-marker-random-axis-disclosure) must come from $K$ settings, how much worst-case resolution remains?** `MODEL` Disclose $h$ after marking. Draw an unoriented transverse unit axis $n_j$ with probability $p_j$ and log its label. Choose both directions and weights freely, with at most $K\ge2$ settings. Worst-case trace distance with the log available is $\sin\alpha\sqrt{1-\kappa^2}/2$ times $\min_{\|h\|=1}\sum_j p_j|n_j\cdot h|$, with $h$ in the transverse plane.

`ARGUED` The last factor is the centered inradius of the planar segment sum $Z=\sum_j p_j[-n_j,n_j]$. Collinear axes give zero. Otherwise $Z$ has perimeter $4\sum_jp_j=4$ and at most $m\le2K$ sides, since each generating segment is traversed in each direction along the boundary. If $Z$ contains a disk of radius $r$, move all support lines inward until they touch the disk. Their polygon lies inside the original one. The angles $\delta_j$ between successive outward normals sum to $2\pi$, so its perimeter is $2r\sum_j\tan(\delta_j/2)\ge2mr\tan(\pi/m)$. The factor $m\tan(\pi/m)$ decreases for $m\ge3$, yielding
$$
r\le \frac1K\cot\!\left(\frac{\pi}{2K}\right).
$$
Equally spaced unoriented axes with equal probabilities give the regular $2K$-gon and attain the bound. For two orthogonal axes the worst-case distance is $\sin\alpha\sqrt{1-\kappa^2}/4$. As the number of settings grows, it tends to $\sin\alpha\sqrt{1-\kappa^2}/\pi$.

<a id="mirror-pole-marking-hexagram-hours"></a>

**When the 64 hexagram gates choose the midpoint spin analyzer, do one and two updates supply the same route information?** `MODEL` Set $w=i,\ q_0=1$. At each step independently draw left and right trigrams $l,r$ uniformly from $\{(1\pm i\pm j\pm k)/2\}$. Update $q\mapsto l q r^{-1}$ and use $n=q i q^{-1}$ as the signed marking axis. The decoder retains the axis label and learns $h=h_jj+h_kk$ after marking. [Bilateral gates in *Quantum Geometry*, §38.18](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)

`ARGUED` Of the 64 first-step choices, 16 give each of $+i,-i$ and eight give each of $+j,-j,+k,-k$. On unoriented coordinate lines every trigram shifts cyclically by one, with four choices for each direction. The difference of left and right exponents has expectation $1/4$ under either nontrivial character of the cyclic group of order three. After $m$ independent updates the line probabilities are $P_i=(1+2\cdot4^{-m})/3$ and $P_j=P_k=(1-4^{-m})/3$. For $m\ge1$ both signs on each line are equiprobable. Within either cyclic class the four rotations cover all four orientation-preserving diagonal sign changes, and multiplication by independent rotations preserves uniformity within the resulting class.

Put $A=1-\cos\alpha,\ B=\sin\alpha$. The [marker with logged axes](#mirror-pole-marker-random-axis-disclosure) gives trace distance $\sqrt{1-\kappa^2}[A P_i+B P_j(|h_j|+|h_k|)]/2$ at fixed $h$. The worst azimuth makes the sum of absolute components one. An extra step improves worst-case distance for $B>2A$ and lowers it for $B<2A$. At $\tan(\alpha/2)=1/2$ the pair $(\cos\alpha,\sin\alpha)$ equals $(3/5,4/5)$, and every step count has worst-case distance $\sqrt{1-\kappa^2}/5$. If the signed axis labels are discarded with the apparatus's original positive and negative marker labels left in place, sign symmetry gives identical memory mixtures on both routes for every $m\ge1$.

<a id="mirror-pole-hexagram-minimum-axis-labels"></a>

**Can the six signed outcomes of the [hexagram-generated analyzer](#mirror-pole-marking-hexagram-hours) be compressed into fewer log labels?** `MODEL` After at least one update, every $n\in\{\pm i,\pm j,\pm k\}$ has positive probability $\mu_n$. Allow deterministic processing of the classical axis label alone while preserving the already prepared marker state. Take $0\le\kappa<1$, $0<\alpha<\pi/2$, $A=1-\cos\alpha$ and $B=\sin\alpha$. Grouping axes into log classes $b$ gives the following marker trace distance at a disclosed $h$:
$$
\frac{\sqrt{1-\kappa^2}}2\sum_b\left|\sum_{n\in b}\mu_n\,n\cdot(Ai+Bh)\right|.
$$

`ARGUED` Preserving all six-label information for every previously unknown $h$ requires equality in the absolute-value triangle inequality within each class. The six signed terms are proportional to $\pm A,\ \pm B h_j,\ \pm B h_k$. For any two distinct labels one can choose a unit azimuth $h$ making their contributions strictly opposite in sign. Merging any two therefore loses distinction for some azimuth. The smallest log preserving the full distance in every direction has six labels.

If the particular $h$ is disclosed before compression, one bit suffices. Group the axes by the sign of $n\cdot(Ai+Bh)$, assigning zero terms arbitrarily. The triangle inequality is now an equality for this $h$. With no axis label retained the two marker mixtures agree by sign symmetry. The six-label and one-bit requirements correspond to different disclosure times.

<a id="mirror-hexagram-coherent-path-sum"></a>

**What endpoints do one and two rounds of the [64 gates](#mirror-pole-marking-hexagram-hours) give when the gate labels remain coherent and are then erased?** `MODEL` Use the 12 projective Hurwitz rotor classes, forming the tetrahedral group $A_4$, as an orthonormal program basis. Start at its identity. At each step prepare a fresh control in the uniform superposition of the 64 left and right trigram labels, apply the controlled update $q\mapsto lqr^{-1}$ and project that control back onto its initial superposition. Read the program conditioned on success at every projection. The unnormalized one-step operator is $K=(1/64)\sum_{l,r}U_{l,r}$.

`ARGUED` Let $H$ be the Klein four subgroup of $A_4$. The eight projective trigram rotors uniformly fill the two nonidentity cosets of $A_4/H$. For $m\ge1$ put $t=4^{-m}$. The sums of amplitudes in the three cosets are $\pi_0=(1+2t)/3$ and $\pi_1=\pi_2=(1-t)/3$. Amplitudes add over ordered gate histories. The one-step quotient increment has mean $1/4$ under either nontrivial character, and the four program labels within each coset have equal weight. Each actual label has amplitude $\pi_j/4$. The probability of successful erasure at every step is therefore
$$
S_m=\frac14\sum_j\pi_j^2=\frac{1+2\cdot16^{-m}}{12}.
$$
In the retained subensemble, the three Hopf coordinate-line probabilities are $\pi_j^2/\sum_k\pi_k^2$. One step gives $S_1=3/32$ and line probabilities $(2/3,1/6,1/6)$. Two steps give $S_2=43/512$ and probabilities $(18/43,25/86,25/86)$. Tracing out the gate labels without coherent projection gives a probability mixture of label histories with line probabilities $\pi_j$. The specified gate weights and control readout define this finite path sum.

<a id="mirror-hexagram-one-two-same-program-ray"></a>

**Can one and two updates in the [finite 64-gate path sum](#mirror-hexagram-coherent-path-sum) give exactly the same program ray?** `MODEL` Apply a calibrated phase to the controlled gate label. Use a minus sign when the left and right trigrams have the same image in $A_4/H$ and a plus sign otherwise. Keep the uniform control preparation and projection at every step. Starting from the identity program, the signed one-step amplitude sums in the three cosets are $(-1/2,1/4,1/4)$.

`ARGUED` This convolution kernel has eigenvalue zero on constants and $-3/4$ on each nontrivial character. For $m\ge1$ the coset amplitude sums therefore form the vector
$$
\frac{(-3/4)^m}{3}(2,-1,-1).
$$
Its amplitude in each coset is shared equally among four program labels. The probability of obtaining the uniform control output at every step is $S_m=(9/16)^m/6$. Conditional on those outcomes, the full normalized program changes only by a global sign, and its three line probabilities stay at $(2/3,1/6,1/6)$. Reading only the retained program therefore gives exact equivalence of one and two steps. Recording all success flags instead gives $S_2/S_1=9/16$. A coherent comparison of step counts with aligned reference arms, clocks and other phases can also read the relative minus sign supplied by the extra step.

<a id="mirror-hexagram-signed-lift-parity"></a>

**What remains of the [coincident one- and two-step rays](#mirror-hexagram-one-two-same-program-ray) if the observer can compare separate labels for $q$ and $-q$ coherently?** `MODEL` Use the twenty-four Hurwitz unit rotors as orthogonal program labels and start at $|+1\rangle$. Each of the 64 bilateral gates still receives a minus sign for quotient increment zero and a plus sign otherwise. Project every control back onto its uniform state. Measure the parity of central inversion $J|q\rangle=|-q\rangle$.

`ARGUED` The calculation uses quaternion multiplication. Write $T$ for the eight trigrams and $\epsilon_{lr}$ for the sign on a gate address. A step sends an amplitude array $f$ to $(Kf)(q)=\sum_{l,r\in T}\epsilon_{lr} f(l^{-1}qr)/64$. Take $f=K|+1\rangle$, $e=(f+Jf)/2$ and $o=(f-Jf)/2$. In order of $\operatorname{Re}q=-1,-1/2,0,1/2,1$, the values of $64e$ per label are $(-4,2,-4,2,-4)$, and those of $64o$ are $(4,-1,0,1,-4)$. Substitution in the same sum gives $Ke=-3e/4$ and $Ko=-3o/16$. At step $m\ge1$, the success probability and the conditional probability of odd parity are therefore
$$
S_m=\frac{(9/16)^m}{12}(1+4\,16^{-m}),\qquad
P_m(J=-1\mid\text{success})=\frac{4\,16^{-m}}{1+4\,16^{-m}}.
$$
Odd parity occurs in one fifth of accepted one-step trials and one in 65 accepted two-step trials. Preparing $(|+1\rangle+|-1\rangle)/\sqrt2$ instead keeps the evolution in the even subspace and recovers the twelve-label program. The step-count distinction depends on the signed information in the preparation.

<a id="mirror-hexagram-one-two-rh-swap-prime"></a>

**How can a zeta-zero clock reveal a phase error when the [one- and two-step program rays coincide](#mirror-hexagram-one-two-same-program-ray)?** `MODEL` Start two programs at the identity label. Apply one step to the first and two to the second. Each step gives quotient increment zero a phase $-e^{i\delta}$ and gives the other two increments a positive sign. Each program has fresh independent controls. The same $\delta$ applies to the whole pair. When all control erasures succeed, measure the swap of the two programs. Let $Q$ be the probability per attempted pair of both successful erasure and an antisymmetric outcome.

`ARGUED` The three Fourier coefficients are $x=(1-e^{i\delta})/2$ and $y=-(1+2e^{i\delta})/4$ with multiplicity two. Set $a=|x|^2=\sin^2(\delta/2)$ and $b=|y|^2=(9-8a)/16$. Including the normalization of the inverse Fourier transform and the four equal-amplitude labels per coset gives success probabilities $(a+2b)/12$ and $(a^2+2b^2)/12$ at one and two steps. The Gram determinant of the two unnormalized outputs is $2ab|x-y|^2/12^2$. The antisymmetric projection takes half this value. Since $x-y=3/4$,
$$
Q(\delta)=\frac{ab}{256}=\frac{3-\cos\delta-2\cos(2\delta)}{8192}.
$$
At the calibrated sign $\delta=0$, the accepted programs give zero antisymmetric outcomes. Now draw one signed ordinate $\gamma$ with the book's normalized Poisson weights and set $\delta=g\gamma$. The mean per attempt is $[3-F_\eta(g)-2F_\eta(2g)]/8192$. By the [classical RH zero clock and explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes), the first positive prime corner occurs at $g=(\log2)/2$. Only the doubled frequency reaches the prime two there. The right derivative minus the left is $-\eta\log2/(2048Z\sqrt2)$. This corner belongs to the full spectrum. A finite table gives a smooth cosine sum.

<a id="mirror-hexagram-all-equal-one-two-phase-masks"></a>

**Which phase choices for the [uniformly controlled 64 gates](#mirror-hexagram-one-two-same-program-ray) give the same program ray after one and two steps?** `MODEL` Start at the identity label and read the program when every control erasure has succeeded. The phase depends only on the gate's increment $r=0,1,2$ in the cyclic quotient of order three and is the same at every step. Write $a_r$ for the three complex amplitudes. Their magnitudes are $1/2,1/4,1/4$, in that order. The comparison uses the whole ray on the twelve projective program labels.

`ARGUED` Put $\omega=e^{2\pi i/3}$ and $\lambda_k=\sum_{r=0}^2 a_r\omega^{-kr}$. Amplitudes are uniform within each coset. The one- and two-step outputs thus define the same ray exactly when $\lambda_k^2=c\lambda_k$ for every $k$ and a common nonzero $c$. Every nonzero Fourier coefficient must equal $c$. A single nonzero coefficient gives three amplitudes of equal magnitude by Fourier inversion. Three nonzero coefficients give $a_1=a_2=0$. Both possibilities contradict the gate weights. Exactly one coefficient therefore vanishes. Calling its index $j$, inversion gives
$$
a_0=2c/3,\qquad a_r=-c\omega^{jr}/3\quad(r=1,2),\qquad |c|=3/4.
$$
Conversely every $j=0,1,2$ gives the required ray. Up to a common phase these are the three possible settings. In each one an additional step multiplies the success-branch amplitude by $c$, giving a two-to-one-step success probability ratio of $9/16$. Recording successes and failures distinguishes the step counts statistically.

<a id="mirror-hexagram-signed-phase-fidelity-bound"></a>

**Can retuning the three gate phases erase the step-count difference in the [twenty-four-label program](#mirror-hexagram-signed-lift-parity)?** `MODEL` Start at $|+1\rangle$. Allow arbitrary phases depending only on the increment in the quotient of order three and reuse the setting at each step. Let $F_{\rm s}$ and $F_{\rm p}$ denote the fidelities between the accepted one- and two-step states in the signed and projective programs, respectively. Fidelity is the squared modulus of the normalized inner product.

`ARGUED` The eight trigrams occupy two conjugacy classes of size four. Their class averages act as $\omega^{\pm j}$ in the quotient characters $\chi_j$ and as $\omega^{\pm j}/2$ in the defining two-dimensional rotor representation twisted by $\chi_j$. Each trigram has real part $1/2$, so its two-dimensional trace is one. Its trace in the three-dimensional rotation representation is zero. The three characters, three doublets and one triplet exhaust the irreducible representations of the binary tetrahedral group, with squared dimensions summing to twenty-four. Each step uses one left class average and one inverse right class average. Consequently a one-dimensional step coefficient $\lambda_j$ is paired with $\lambda_j/4$ in the corresponding doublet. The triplet coefficient vanishes.

Starting from the identity label gives each representation a norm weight equal to its squared dimension divided by the group order. Relative to the projective program, the squared unnormalized norm at step $m\ge1$ gains a factor $(1+4/16^m)/2$. The unnormalized overlap at steps one and two gains a factor $(1+4/64)/2$. Normalization gives
$$
F_{\rm s}=\frac{289}{325}\,F_{\rm p}\ \le\ \frac{289}{325}.
$$
Each of the [three projective phase settings](#mirror-hexagram-all-equal-one-two-phase-masks) attains the bound. Even at the optimum the trace distance between the two pure signed programs is $6/\sqrt{325}$. The bound is sharp over all three phases with the specified gate weights, input and success readout.

<a id="mirror-hexagram-discrete-haar-endpoint-test"></a>

**How can an endpoint measurement test whether the [64-gate path sum](#mirror-hexagram-coherent-path-sum) reproduces a continuous rotor average?** `MODEL` Start at $+1$ and write a unit quaternion as $q=(q_0,q_1,q_2,q_3)$. Take normalized round Haar measure on $S^3$ as the continuous benchmark. Read the program's endpoint label and evaluate
$$
A(q)=q_2^2(q_0^2-q_1^2)^2.
$$
The bilateral gates preserve the group of Hurwitz units. Its twenty-four points consist of eight signed coordinate vectors and sixteen points with all coordinates $\pm1/2$. In the first set either $q_2=0$ or $q_0=q_1=0$. In the second $q_0^2=q_1^2$. Every endpoint thus reads zero for any number of steps, gate weights or postselection on gate labels. The observable is invariant under $q\mapsto-q$, so it also works on projective labels.

`ARGUED` Under the round measure, distinct-coordinate moments give $\mathbb E(q_0^4q_2^2)=3/192$ and $\mathbb E(q_0^2q_1^2q_2^2)=1/192$. Expanding gives $\mathbb E A=1/48$. Six is the least degree of any polynomial vanishing at all gate endpoints with nonzero continuous mean. Indeed, coordinate sign symmetry makes every monomial with an odd exponent average to zero under the uniform gate distribution. At degrees two and four the remaining moments are $\mathbb E q_i^2=1/4$, $\mathbb E q_i^4=1/8$ and $\mathbb E q_i^2q_j^2=1/24$ for $i\ne j$, all equal to their round values. The test distinguishes the specified endpoint measures. An integral on whole paths also needs path weights and a readout.

<a id="mirror-hexagram-input-odd-weight-optimum"></a>

**Which preparation of the two signs at the starting rotor best distinguishes [one successful step from two](#mirror-hexagram-signed-lift-parity)?** `MODEL` Use the minus sign for quotient increment zero. Prepare a coherent superposition of the even state $(|+1\rangle+|-1\rangle)/\sqrt2$ and the odd state $(|+1\rangle-|-1\rangle)/\sqrt2$ with even probability $E$. Use the same relative preparation phase in the two runs. Compare each program conditional on its success.

`ARGUED` The surviving eigenvalues of the filter in the even and odd sectors are $-3/4$ and $-3/16$. The [two rational amplitude arrays](#mirror-hexagram-signed-lift-parity) give squared projections $1/6$ and $2/3$ from the pure even and odd inputs onto their respective surviving eigenspaces. Set $\rho=4(1-E)/E$. After $m$ successful steps the odd-to-even odds are $\rho/16^m$. The ray within either sector is fixed, so the pure-state trace distance between one and two steps is
$$
D=\frac{12\sqrt{\rho}}{\sqrt{(\rho+16)(\rho+256)}}.
$$
Differentiating $D^2$ gives the maximum at $\rho=64$, or $E=1/17$. The conditional odd probabilities are then $4/5$ and $1/5$. A parity measurement alone attains the maximum distance $D=3/5$. A pure parity input gives coincident accepted rays at the two depths. This comparison is per accepted preparation. The number of trials needed also depends on the erasure success rates.

<a id="mirror-hexagram-two-rotor-cuts-seventh-moments"></a>

**Can two readings of the same endpoints at different orientations remove the [sixth-degree discrepancy](#mirror-hexagram-discrete-haar-endpoint-test) from the continuous average?** `MODEL` Prepare $q$ uniformly on the twenty-four Hurwitz endpoints $G$. Add a calibrated reference rotation $h=(1+i)/\sqrt2$. With equal probability read $q$ or $hq$ and average in a common coordinate system. The uniform preparation and the extra reference rotation are experimental settings. Left multiplication by $h$ sends $G$ onto the twenty-four points with exactly two nonzero coordinates, each $\pm1/\sqrt2$.

`ARGUED` Each set is invariant under coordinate permutations and sign changes. Its second and fourth moments agree with the round measure. For distinct $i,j,k$, summing over the points gives the sixth moments below.

| Endpoint reading | $G$ | $hG$ | Equal mixture | Round Haar mean |
| --- | ---: | ---: | ---: | ---: |
| $q_i^6$ | $3/32$ | $1/16$ | $5/64$ | $5/64$ |
| $q_i^4q_j^2$ | $1/96$ | $1/48$ | $1/64$ | $1/64$ |
| $q_i^2q_j^2q_k^2$ | $1/96$ | $0$ | $1/192$ | $1/192$ |

Every polynomial endpoint average through degree seven is therefore exact. The first row also forces equal weights on the two settings to reproduce the round sixth moment. At degree eight the combined mean of $q_i^8$ is $15/256$ and the round mean is $7/128$, a difference of $1/256$. Two orientations of one endpoint set cancel a discrepancy of known degree, and the same coordinate reveals its next failure.

<a id="mirror-s-arc-reunion-spin-reference"></a>

[How can the spinor sign after a full rotation be read when the recombiner has an unknown common phase?](ch03-s04-norm-thirty-ray-contrast.md#hub-scale-s-arc-reunion-spin-reference)

**When can two candidate angles be distinguished if the scans have different phase drifts?** In the [spinor fringe model with two polarized scans and a control](ch03-s04-norm-thirty-ray-contrast.md#hub-scale-s-arc-reunion-spin-reference), let $\eta$ be a lower bound on the modulus of the common contrast. Each polarized scan allows phase drift up to $b$ radians and additive complex error of modulus at most $\epsilon$. The corresponding bounds for the control scan are $b_0,\epsilon_0$. The drift can vary within its bound separately in each scan. Write
$$
r=\min\{\pi,\,2b+2\arcsin\min(1,\epsilon/\eta)\},\qquad
r_0=\min\{\pi,\,2b_0+2\arcsin\min(1,\epsilon_0/\eta)\}.
$$
`ARGUED` Let $D\in[0,2\pi]$ be the distance between the candidate angles on the circle modulo $4\pi$, and put $\delta=D/2$. A single decision is correct for every allowed parameter under either candidate exactly when $r<\delta<2\pi-r-r_0$. The candidates can share a report precisely when their common contrast phase difference lies in three closed arcs. The polarized arcs are centered at $\pm\delta$ with half-width $r$, and the control arc is centered at zero with half-width $r_0$. Within the control arc the smallest possible maximum of the two polarized distances is $\min(\delta,2\pi-\delta-r_0)$, attained at zero or at the control arc boundary. In particular, opposite spinor signs are distinguishable exactly when $r+r_0<\pi$, with a shared report at equality. [Derivation and replay of the closed-arc criterion](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7341823643)

**Where should the control go when phase drifts linearly with scan time?** Use two polarized measurements and one control at equal time intervals. Within each experiment the phase drifts linearly, by at most $B$ in absolute value per interval. Compare two lifts with the same vector rotation and opposite spinor signs. Use $r,r_0$ from the preceding formula with $b=b_0=0$ for the additive errors, and set $X=2B$ and $p=\pi-r_0$. A common report is possible once $r$ reaches the threshold for the chosen order.
$$
m_{\mathrm{middle}}=\min\{\max(\pi-X,0),p\},\qquad
m_{\mathrm{end}}=\max\{p-X,p/3\}.
$$
`ARGUED` With a middle control, the slope difference $x\in[-X,X]$ shifts the two polarized phases in opposite directions. Fold $|x|$ to $[0,\pi]$ and put $\delta=\pi-|x|$. The minimum follows from the closed-arc criterion above. With an end control, the two polarized phase differences are $\theta+x-\pi$ and $\theta+2x-\pi$. The second minus twice the first equals $\pi-\theta$ modulo $2\pi$. Fitting both differences within half-width $r$ requires $3r\ge p$, and the first also requires $r\ge p-X$. Taking $\theta=r_0$ and $x=\min(X,2p/3)$ attains the threshold. With an exact control and an unrestricted slope, the middle control allows a shared report, while the end control guarantees separation for $\epsilon<\eta/2$. [Derivation and rational replay for both scan orders](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7342335009)

**How can the full signed angle be read in the presence of a common linear drift?** Put the control at time $0$ and the two polarized scans at times $1,2$, with polarization signs $s_1,s_2=\pm1$. The common contrast and the drift slope $\beta$ enter the coefficients as $C_0=A$ and $C_j=Ae^{i(j\beta+s_j\Delta/2)}$ for $j=1,2$. The ideal readings satisfy
$$
\frac{C_0 C_2}{C_1^2}=e^{i(s_2-2s_1)\Delta/2}.
$$
`ARGUED` Repeating one polarization gives the signed angle modulo $4\pi$. Opposite polarizations give the angle modulo $4\pi/3$. With an unrestricted slope, or an absolute per-interval bound $B\ge\pi/2$, two candidate angles are guaranteed to be distinguishable exactly when the circular distance from $(s_2-2s_1)(\Delta'-\Delta)/2$ to zero exceeds $r_0+3r$. Eliminating the difference in slopes makes this phase equal, modulo $2\pi$, to the control residual plus the second polarized residual minus twice the first. The three residuals range separately over intervals of half-widths $r_0,r,r$, giving the full interval $[-r_0-3r,r_0+3r]$ and a shared report at equality. [Phase elimination and rational replay](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7342924283)

<a id="mirror-octant-native-endpoint-length"></a>

**How many native gate instructions reproduce the endpoint of horizontal transport around an octant?** Start at spinor $1$ and traverse the [octant triangle](#mirror-octahedral-phase-readout) $m$ times. Choose the orientation giving return spinor $\exp(im\pi/4)$; reversal conjugates it. Compare the signed spinor output of a complete gate word on this input. The 64-gate orbit of §38.18 reaches exactly $\{1,i,-1,-i\}$ above the base point $i$. For odd $m$ no native word reaches the target exactly. For $m$ congruent to zero modulo eight the minimum length is zero. Residues two and six need one instruction, and residue four needs two. The 23 signed units reachable in one instruction from $1$ include $\pm i$ and omit $-1$, which is reachable in two instructions.

`ARGUED` Even when a full-loop endpoint is reachable, an individual horizontal edge can have a positive approximation error. On the short arc $i\to j$ the horizontal terminal spinor starting at $1$ is $r=(1+k)/\sqrt2$. The path $\exp(k\theta/2)$ conjugates $i$ into $\cos\theta\,i+\sin\theta\,j$, with generator perpendicular to the Hopf fiber. For the 24 reachable units $p$, their real four-dimensional overlap is $\langle p,r\rangle=(p_0+p_3)/\sqrt2\le1/\sqrt2$. The bound covers both the coordinate units and the half-integer units. The spinor $p=(1+i+j+k)/2$ attains it and projects to $j$. Thus the minimum angular error of a native word at this specified lifted vertex is $\pi/4$, with minimum chord distance $\sqrt{2-\sqrt2}$. A measurement restricted to the base direction $j$ misses this error entirely.

## D.5.14 Native references for signed spinor comparisons {#mirror-ou-native-signed-spinor-reference}

[Native references for signed spinor comparisons](ch03-s04-s01-finite-signed-hopf-grid.md#finite-hopf-native-signed-reference)

### D.5.14.1 Spinor Readout with Labeled Gates {#mirror-labeled-gate-spinor-readout}

[Spinor Readout with Labeled Gates](ch03-s04-s01-finite-signed-hopf-grid.md#finite-hopf-labeled-gate-spinor)

## D.5.15 Three Calibrated Frames for Squared Readings {#mirror-three-common-calibrations}

[Three Calibrated Frames for Squared Readings](ch03-s04-s01-finite-signed-hopf-grid.md#finite-hopf-three-frame-calibration)

### D.5.15.1 Error amplification near the identity {#mirror-common-frames-near-identity}

[Error amplification near the identity](ch03-s04-s01-finite-signed-hopf-grid.md#finite-hopf-calibration-near-identity)

## D.5.16 Identifying a gate action from four scalar readings {#mirror-four-projective-continuation-readings}

[Identifying a gate action from four scalar readings](ch03-s04-s01-finite-signed-hopf-grid.md#finite-hopf-four-scalar-gate)

[Clocked rectangles and observer readouts](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md).
