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

<a id="mirror-resonant-clock-inverse-pair-trace"></a>

**Which equal-clock continuations of the zero detector preserve the conjugacy class of the input?** `MODEL` On the four-vertex rational graph let $q=w+\boldsymbol v$ be a registered unit spinor and $C=c+\boldsymbol u$ the continuation control. At the rational tuning near the first ordinate and crossed mesh $N=35$, the raw real root report is $Y_C=\beta\operatorname{Re}(Cq)$ with $0.0798<\beta<0.0799$. This scalar response is calibrated on that graph. [Forward and reversed triangle paths](https://github.com/the-omega-institute/trureturing-books/blob/d6f073486c8b5579a60c1b9c2db3288576d645b9/books/omega-unification/replay/rational-spin-shared-triangles.py) · [Detector calibration and equal-clock transports](https://github.com/the-omega-institute/trureturing-books/blob/d6f073486c8b5579a60c1b9c2db3288576d645b9/books/omega-unification/en/appendix-h-actual-guarded-intrinsic-epoch.md#ou-actual-equal-clock-trace-basis)

`ARGUED` Choose calibrated equal-clock continuations with known probabilities and retain the arithmetic mean of the raw reports. Writing $\mathbb EC=\bar c+\bar{\boldsymbol u}$ gives the population report $\beta(\bar c w-\bar{\boldsymbol u}\cdot\boldsymbol v)$. On the whole unit sphere it is constant on every input conjugacy class exactly when $\bar{\boldsymbol u}=0$. If the mean vector is nonzero, the two pure unit spinors along its opposite directions are conjugate and give different reports. If the mean vector vanishes and $\bar c\ne0$, one population mean determines the class because $2w$ is the $\mathrm{SU}(2)$ trace and $w$ indexes the conjugacy classes. If both means vanish the report is identically zero. The controls are fixed in the instrument frame while the input is conjugated.

Number the root, shared vertex, left tip and right tip $0,1,2,3$. Use the six-edge walk $0120310$ and its reverse $0130210$. Reflection exchanging $2$ and $3$ takes each edge of the first walk to the corresponding edge of the second, preserving physical lengths and normal overlaps. Their leg durations therefore match at a common constant physical speed. For the forward triangle returns $L,R$, these controls give $C=R^{-1}L$ and $C^{-1}=L^{-1}R$. Their scalar part is $L\cdot R=2009/2025$. Retain the half sum of their two reports. The half sum is $\beta(2009/2025)w$. If every raw error has magnitude at most $\epsilon$, the half sum also has error at most $\epsilon$. With an independently measured $\widehat\beta$ such that $|\widehat\beta-\beta|\le\eta<0.0798$, the estimator $\widehat w=(Y_C+Y_{C^{-1}})/(2\widehat\beta\,(2009/2025))$ using the measured reports satisfies
$$
 |\widehat w-w|\le\frac{2025\epsilon/2009+\eta}{0.0798-\eta}.
$$
If a known pair $q,-q$ is tested and $w\ne0$, a positive gain suffices to read the central sign. The half sum has the correct sign when $\epsilon<0.0798(2009/2025)|w|$. For $w=0$ the two spinors are themselves conjugate and any measurement retaining only the input class assigns them the same value.

<a id="mirror-resonant-clock-order-k-sign"></a>

**How can equal-clock controls read opposite spinor components of two actual paths with identical trace?** `CERT` On the [four-vertex graph with forward triangles](https://github.com/the-omega-institute/trureturing-books/blob/d6f073486c8b5579a60c1b9c2db3288576d645b9/books/omega-unification/replay/rational-spin-shared-triangles.py), take $L=(403,40,-4,0)/405$ and $R=(403,4,-40,0)/405$ with the right factor acting first. The inputs $a=LR$ and $b=RL$ are conjugate, with respective registered $k$ coordinates $-1584/164025$ and $+1584/164025$. Test two continuations $C=L^n R^n$ and $D=R^n L^n$ for a positive integer $n$. Both consist of $2n$ forward triangles. The triangle types have identical edge lengths and clocks at each leg position. Use the [same tuning and root gain](#mirror-resonant-clock-inverse-pair-trace) for both readings, $Y_C=\beta\operatorname{Re}(Cq)$.

Put $\theta=\arccos(403/405)$. The two unit axes have cross product $-(99/101)\boldsymbol k$. Reversing the order of the two blocks changes only the $k$ coordinate of their product, so every input $q$ satisfies
$$
 \frac{Y_C-Y_D}{2}=\beta\,\kappa_n q_k,
 \qquad \kappa_n=\frac{99}{101}\sin^2(n\theta).
$$
For the decision between $a$ and $b$, the inputs interchange the two labeled raw reports. With raw errors of magnitude at most $\epsilon$, the sign of the half difference guarantees identification exactly when $\epsilon<\beta\kappa_n(1584/164025)$. At equality the componentwise midpoint fits both inputs. Discard the two control labels and the inputs give the same unordered pair of reports even at zero error.

Take $n=16$. The rational recurrence $x_0=403/405,\ x_{j+1}=2x_j^2-1$ gives $\kappa_{16}=(99/101)(1-x_4^2)\in(0.97980,0.97982)$. The certified gain $\beta>0.0798$ gives a sufficient raw error bound $\epsilon<0.00075507$. The margin increases by a factor exceeding $101.46$ relative to this pair of controls with each triangle used once, while the cost per continuation rises from two to thirty-two triangles. The reading resolves the $k$ coordinate in the registered frame. Both inputs retain the same intrinsic trace.

<a id="mirror-resonant-clock-shortest-positive-control"></a>

**How many forward triangles are necessary for the specified raw-noise margin?** `CERT` Use the [order probe](#mirror-resonant-clock-order-k-sign) with candidates $a=LR,b=RL$ and put $d=1584/164025$. Each control $C$ uses only forward $L,R$, and each raw real report has a separately bounded error of at most $\epsilon$. Words of equal length have equal physical clocks leg by leg. The two noiseless reports differ in magnitude by exactly $2\beta d|C_k|$, since $a,b$ differ only in their $k$ coordinates. For any set of labeled controls with known gain the exact discrimination threshold is $\epsilon<\beta d\max_C |C_k|$. At or above that boundary, the componentwise midpoint of the two predictions is a shared record. The same midpoint can be returned at every stage of an adaptive choice of controls.

A finite integer search covered each length $0\le n\le32$. At every such length a two-block word $L^{\lfloor n/2\rfloor}R^{\lceil n/2\rceil}$ attains the maximum of $|C_k|$. To reproduce the certificate, start with the integer quaternion generators $A=(403,40,-4,0),B=(403,4,-40,0)$. Generate $P_0=\{1\},\ P_{j+1}=\{pA,pB:p\in P_j\}$, storing four integers per word. Set $m=\lfloor n/2\rfloor$. For each suffix $q=(w,x,y,z)\in P_{n-m}$ set $t=(z,y,-x,w)$ and maximize $p\cdot t$ over $P_m$. This is the unnormalized product’s $k$ coordinate. Word reversal flips only $k$, since reflection of $k$ is an antiautomorphism fixing $A,B$, so maximizing the positive value suffices. To accelerate the search, repeatedly sort each prefix cluster on the coordinate of widest span and bisect it at its median. For coordinate endpoints $l_j,u_j$, the integer upper bound is $\sum_j\max(t_j l_j,t_j u_j)$. Start with the absolute two-block value as a lower bound, prune only clusters whose upper bound does not exceed it, and compare directly inside surviving clusters of at most eight points. Finally divide by $405^n$. Every prefix–suffix pair is covered and all pruning comparisons use integers.

For $n\le31$ the maximum occurs at $15+16$ triangles and lies in $(0.97690995,0.97690996)$. Even using the upper gain bound $\beta<0.0799$, the raw-error margin is below $0.00075379$. At $n=32$, the $16+16$ word and $\beta>0.0798$ give a margin above $0.00075507$. Thus **32 forward triangles is the minimum worst-case length per continuation** to handle every $\epsilon<0.00075507$ in this two-candidate experiment. The two-block maximum has been checked length by length through 32. Larger budgets and other control alphabets require separate analysis.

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

<a id="mirror-quarter-class-coherent-query-count"></a>

**How many spin-gate calls distinguish two calibrated candidate stations?** `MODEL` Represent the noiseless unit quaternions $p,q$ by the standard two-dimensional unitaries. The two candidates are known, and the oracle implements one of them. A global sign leaves a channel invariant, so put $\delta=\arccos|\langle p,q\rangle|\in(0,\pi/2]$. The relative eigenphases can be chosen as $\pm\delta$. Allow coherent probes, noiseless controls and a joint final measurement.

`ARGUED` The least number of calls for perfect discrimination is $N_*=\lceil\pi/(2\delta)\rceil$. Below this threshold the optimal equal-prior error is $(1-\sin(N\delta))/2$. For a single input, even with an auxiliary system, the angle between the two pure outputs is at most $\delta$. Indeed, the relative-gate expectation lies on the segment from $e^{-i\delta}$ to $e^{i\delta}$ and has modulus at least $\cos\delta$. Replace the oracle calls one at a time in any adaptive circuit, purify its measurements, and use the triangle inequality for the projective angle. The output angle is at most $N\delta$. For parallel calls, equal weights on the all-positive and all-negative eigenvectors attain overlap $\cos(N\delta)$. At the threshold $\pi/2\le N_*\delta<\pi$, with a single call when $\delta=\pi/2$. Averaging the two extreme eigenphases now gives a nonpositive real value. The middle phase for even $N_*$ is zero, and the middle pair for odd $N_*$ is $\pm\delta$, giving a nonnegative real average. Mixing the eigenvector weights can therefore make the overlap zero.

For [cross-component candidates of height at most $B$](#mirror-quarter-class-two-station-distance), let $O$ be the greatest odd integer under the cap and $T$ the greatest integer under the cap equal to two modulo four. Replacing a station by its antipode preserves its class and height. Thus the least projective angle is $\delta_B=\arccos(1-1/(OT))$. The worst calibrated binary problem requires $\lceil\pi/(2\delta_B)\rceil\sim\pi B/(2\sqrt2)$ calls for perfect discrimination. At $B=14$ one has $\cos\delta_B=181/182$, and 15 coherent calls suffice. If each probe is prepared independently in an optimal single-use pure state, the overlap of the $N$ outputs is $(181/182)^N$. Even with a joint terminal measurement this requires 151 calls to reach an equal-prior error of $5\%$. These budgets apply to a specified pair of candidates.

<a id="mirror-quarter-hopf-axis-parity"></a>

**If the fiber phase is discarded and only the image of $i$ is read, does the quadrant component survive?** `ARGUED` For a signed rational unit quaternion $q$, observe $v=q i\bar q$. Reduce the common positive denominator of the pure unit $v=(A i+B j+C k)/D$. Then $D$ is odd and exactly one of $A,B,C$ is odd. Indeed, three squares including an odd square cannot sum to zero modulo four. With odd denominator, the unit norm then forces exactly one odd numerator. Its position on $i,j,k$ identifies the [three quadrant components](#mirror-rational-quarter-components) of $q$ as $K,HK,H^2K$ respectively. For $q\in K$ the quaternion reduces to a coordinate unit modulo two and conjugation fixes $i\bmod2$. Left multiplication by $H=(1+i+j+k)/2$ cycles the output coordinates $i\to j\to k\to i$. Reversing the direction leaves the test invariant. This reading uses exact rational coordinates.

Which directions can the apparatus reach? Write $v=x i+y j+z k$. For $v\ne-i$, set $g=(1-v i)/2$. Then $g i=v g$ and $N(g)=(1+x)/2$. All nonzero rational solutions of $q i=vq$ are $g c$, where $c$ is a nonzero rational complex number commuting with $i$. A norm-one solution exists precisely when $(1+x)/2$ is a sum of two rational squares, since the group of nonzero Gaussian rational norms is closed under inversion. A positive rational satisfies this test exactly when its valuation at every prime congruent to three modulo four is even, by clearing denominators and applying the integer two-square classification. For $v=-i$ take $q=j$. For example, $v=(i+2j+2k)/3$ is a rational unit direction, but $(1+x)/2=2/3$ has odd valuation at three, excluding a rational unit lift from $i$. [Frozen classification of sums of two squares](lean:D5/S3/PrimeForms/SumTwoSquaresClassification.eq_sq_add_sq_iff_even_factorization)

<a id="mirror-quarter-hopf-dark-zero-budget"></a>

**How many dark-port trials resolve a small change in the Hopf axis?** `MODEL` Take the reference spinor $1$ and an alternative $q=(D-1+b i+j+k)/D$ with $D=(b^2+3)/2$ and odd positive $b$. Its norm is one. Measuring the qubit with Bloch direction $v=q i\bar q$ along $i$ gives dark probability $u=(1-v\cdot i)/2=2/D^2$. A second apparatus uses a separately calibrated delay input, zero for the reference and $u$ for the alternative. On each independent trial it redraws a signed ordinate from its specified width-one Poisson spectrum. Its dark probability is $P=(1-F(u))/2$, with cosine mean $F$. In either experiment the ideal reference always gives a bright outcome. With equal prior probabilities the optimal decision selects the alternative as soon as a dark outcome occurs. For dark probability $p>0$ the mean error after $m$ fixed trials is $(1-p)^m/2$. [Single-axis observation](#mirror-quarter-hopf-axis-parity)

`CERT` The table gives the minimum number of trials for mean error at most $5\%$, or an inclusive enclosure for that minimum. The catalogue normalizes the first 10,142 zero pairs on their own.

| Preparation | Direct axis | Catalogue delay | Full-spectrum delay |
|---|---:|---:|---:|
| $b=5$, $D=14$, $u=1/98$ | 225 | 13 | 12 |
| $b=49$, $D=1202$, $u=1/722402$ | 1,663,391 | 10,869,425 | 25,263–25,451 |

Enclose each listed positive ordinate to radius $3\cdot10^{-9}$, sum $w_\gamma\sin^2(\gamma u/2)$ with $w_\gamma=2/(1+\gamma^2)$ and divide by the prefix mass. For the full spectrum use the endpoint calibration at $S=1/8$ and the existing positive Green kernel. Writing $C=\cosh S$, the same elementary bounds on its regular source $f$ give
$$
-1.84<-2\cosh(S/2)+\frac1{4C}-\frac{7SC}{12}
\le f(x)\le-2+\frac{e^{S/2}}4+\frac{SC}{12}<-1.72 .
$$
The kernel integral therefore lies between $-1.84J$ and $-1.72J$, where $J$ is its integral against one. Substitution bounds the full dark probability in $(0.1755479,0.1775390)$ and $(0.00009047057,0.00009114311)$ respectively. Apply $\lceil\log10/[-\log(1-p)]\rceil$ before rounding probability endpoints for display. [Green kernel and endpoint calibration](#mirror-hurwitz-pell-full-spectrum-sample-bracket)

`ARGUED` Could a fixed detector produce this gain from a single unknown output qubit alone? Let $E$ be its dark-outcome effect and $\lvert+i\rangle$ the bright reference. Zero dark probability on the reference implies $E\lvert+i\rangle=0$ by positivity. Since $0\le E\le I$, it follows that $E\le I-\lvert+i\rangle\langle+i\rvert$. Thus the maximum dark probability on this qubit is exactly $u$, attained by the direct axis measurement. At $D=14$ the full-spectrum probability exceeds $0.175$ for the same loss $1/98$. Its trial count assumes the extra delay input from the preparation.

<a id="mirror-quarter-hopf-fixed-resolution"></a>

**With the reference rotor fixed at $1$, what angular resolution does a single Hopf axis require?** `ARGUED` Compare the lines through $i$ and $q i\bar q$ for $q=(a+bi+cj+fk)/D$ in either other quadrant component, with reduced denominator $D\le B$ and $B\ge2$. All four numerators are odd. The smaller angle between the unoriented lines, $\theta\in[0,\pi/2]$, satisfies
$$
\sin^2(\theta/2)=\frac{\min(a^2+b^2,c^2+f^2)}{D^2}.
$$
Indeed, the oriented output has dot product $(a^2+b^2-c^2-f^2)/D^2$ with $i$. The numerator of the minimum can equal two, and its next possible value is at least ten.

Let $D_*$ be the largest $D$ under the cap with $D\equiv2\bmod4$ and $D^2-2$ a sum of two integer squares. The least angle is exactly $2\arcsin(\sqrt2/D_*)$. A representation $D^2-2=a^2+b^2$ with $c=f=1$ gives a primitive solution, and conjugation supplies the other component. To check that all numerators of at least ten give a larger angle, use $F_t=2(t^2+t+1)$ for integers $t\ge0$. Then $(F_t-1)^2+(2t+1)^2+2=F_t^2$. If $T$ is the greatest allowed denominator equal to two modulo four and $F_t\le T<F_{t+1}$, then $T\le F_t+4t\le5F_t/3$. Consequently $10/T^2>2/F_t^2$. Every minimizing numerator equals two, and the largest admissible denominator $D_*$ attains the minimum. [Component and two-square tests](#mirror-quarter-hopf-axis-parity)

Since $F_{t+1}-F_t=O(\sqrt{F_t})$, the minimum angle is $\sqrt8/B+O(B^{-3/2})$. At the same fixed reference the [full rotor angle](#mirror-quarter-class-finite-resolution) has scale $B^{-1/2}$. Both readings encode the exact class, while the single-axis projection places different components closer in real angular distance.

<a id="mirror-quarter-hopf-two-station-resolution"></a>

**With both stations free to move, how close can different components come in a single-axis reading?** `ARGUED` In the [single-axis angle formula](#mirror-quarter-hopf-fixed-resolution) use the relative rotor $r=\bar p q=(a+bi+cj+fk)/m$. If $d,e$ are the odd parts of the two heights, then $m\mid M=2de$. All four numerators are odd, so the shorter chord between the two unoriented axes is at least $\sqrt8/M$. With both heights at most $B$, the least axis angle from $C_0$ to either nontrivial class is $(\sqrt8+o(1))/B^2$. Between the two nontrivial classes it is $(2\sqrt8+o(1))/B^2$.

For attainment of the leading terms, choose $b^2+3=4de$. Then $r=(M-1+bi+j+k)/M$ has norm one and angle $2\arcsin(\sqrt2/M)$. Its scalar part has full denominator $M$. The [Hurwitz factor construction](#mirror-quarter-class-two-station-distance) therefore splits it between the prescribed station heights, with conjugation interchanging the nontrivial relative classes. For the pair of nontrivial classes take $d=n^2+n+1,\ e=n^2-n+1,\ b=2n^2+1$. Use the largest $n$ with $2d\le B$. Both heights are $B-O(\sqrt B)$, giving $M\sim B^2/2$.

For an odd-height and an even-height station, take positive odd solutions of $u^2-2v^2=-1$ with $v$ of order $B^{1/6}$. Starting at $(1,1)$, the recurrence $(u,v)\mapsto(3u+4v,2u+3v)$ supplies these at bounded ratios. Since $u,v$ are coprime, $xv-yu=2$ has odd solutions recurring at step $(2u,2v)$. Put
$$
d=(x^2+3u^2)/4,\qquad e=(y^2+3v^2)/4,\qquad b=(xy+3uv)/2.
$$
Then $4de-b^2=3$ and $d,e$ are odd. Along the progression take the largest positive $x$ keeping both $d,2e$ at most $B$. From $y=(vx-2)/u$ and $u^2=2v^2-1$ the two heights differ by $O(B/v^2+\sqrt B/v+1)$. One step increases each height by $O(v\sqrt B)$, so both are $B-O(B^{2/3})$. This gives $M\sim B^2$. The chord divided by its small angle tends to one, yielding the claimed constants. For example, $p=(6-2j+3k)/7$ and $q=(5+i-j+3k)/6$ give $r=(41+9i+j+k)/42$ with oriented axis dot product $440/441$.

<a id="mirror-quarter-three-label-universal-probe"></a>

**How can a spin oracle report its quadrant component when only its height cap is known and no binary candidate list is supplied?** `MODEL` The oracle implements the same noiseless $SU(2)$ gate on every call. Its quaternion has denominator at most $B\ge2$. A known $B$ permits a finite catalogue, and antipodes share a class. Write $\delta_B$ for the [least projective angle between different components](#mirror-quarter-class-coherent-query-count). Estimate the gate direction and return the class of a nearest catalogue station. An angular error below $r=\delta_B/2$ guarantees a correct class.

`ARGUED` Use $2m$ parallel calls per trial, supplying each integer spin $j=0,\ldots,m$. Choose one copy of each irreducible representation and an auxiliary space of the same dimension $d_j=2j+1$. Let $\Phi_j$ be their normalized maximally entangled state and prepare the equal-amplitude coherent sum over these states. Use a covariant readout with Haar probability measure on $SU(2)$ and seed vector $\sum_j d_j\Phi_j$. Group averaging removes cross terms between distinct spins and gives the identity on each selected representation times its auxiliary space, so this is a normalized measurement on the chosen subspace. The density of the estimated gate relative to the true one is $|\sum_{j=0}^m\chi_j(\theta)|^2/(m+1)$, with character $\chi_j(\theta)=\sin((2j+1)\theta)/\sin\theta$. The radial Haar density is $2\sin^2\theta/\pi$. Folding to projective angle $\delta=\min(\theta,\pi-\theta)$ and summing the odd-frequency sines gives the exact density
$$
\frac{4\sin^4((m+1)\delta)}{\pi(m+1)\sin^2\delta},\qquad 0<\delta<\pi/2 .
$$
Thus $\Pr(\delta\ge r)\le4\cot r/[\pi(m+1)]$ for every input. Choosing $m+1\ge16\cot r/\pi$ bounds the one-trial error by $1/4$. Taking a majority over $K$ independent trials gives failure probability at most $e^{-K/8}$. For fixed target error $0<\varepsilon<1/2$ the upper query bound grows linearly in $B$. Allowing the error to vary gives $O(B\log(1/\varepsilon))$. Conversely, a three-class test must distinguish the closest known cross-class pair in the catalogue. The adaptive binary angle bound gives an $\Omega(B)$ lower bound at fixed error. These bounds count oracle calls. Enumerating the catalogue and implementing the covariant detector use additional resources.

<a id="mirror-quarter-hopf-rational-orbits"></a>

**When the initial direction of the apparatus changes, which rational slices can one rotor connect?** `ARGUED` For a rational pure unit $w\ne-i$ set $g_w=(1-wi)/2$ and $\sigma(w)=N(g_w)=(1+w_i)/2$. Use $g_{-i}=j$ and $\sigma(-i)=1$. Here $N$ is the sum of the four squared coordinates. Let $L(w)$ be the set of primes congruent to three modulo four at which $\sigma(w)$ has odd valuation. A rational unit $q$ sends input $n$ to $v=q n\bar q$ precisely when $L(n)=L(v)$. Indeed, $g_w i=w g_w$, so all nonzero rational transporters are $g_v z g_n^{-1}$ with $z\in\mathbb Q(i)^\times$. Unit norm requires $\sigma(n)/\sigma(v)$ to be a Gaussian rational norm, which is the [two-square test](#mirror-quarter-hopf-axis-parity). For an existing transporter, the difference of the odd-coordinate positions modulo three gives its component. Each prime-labeled orbit contains all three odd-coordinate positions because $H$ cycles the coordinates.

Every finite subset of the primes congruent to three modulo four occurs. Let $M$ be their product and choose a rational quaternion $a$ with $N(a)=M$ using the four-rational-squares representation. Then $w=a i a^{-1}$ is a rational pure unit, and $g_w^{-1}a$ commutes with $i$. Hence $\sigma(w)$ differs from $M$ by a Gaussian rational norm factor. For example, both $(i+2j+2k)/3$ and $(-i+2j+2k)/3$ have label $\{3\}$. The rational unit $(2+j+2k)/3$ carries the former to the latter. [Frozen four-rational-squares representation](lean:D5/S3/Quantum/Entanglement/Marginals/RationalQubitMixedEndpoint.four_rational_squares)

Matching two nonparallel input-output pairs $(n_1,v_1),(n_2,v_2)$ imposes one more square test. Require equality of their Gram matrices and solve $a n_r=v_r a$ for $r=1,2$ over the rationals. The Gram condition gives a proper real rotation, hence a nonzero real solution. Only real scalars commute with both nonparallel imaginary quaternions, so the solution space is one-dimensional. Rational row reduction gives a nonzero rational generator $a$. A common rational unit lift exists precisely when $N(a)$ is a rational square, giving the two solutions $\pm a/\sqrt{N(a)}$. For instance, $i\mapsto i$ and $j\mapsto(-3j+4k)/5$ are individually attainable and agree on both their Gram matrix and parity shift. Their common generator is $1+2i$ of norm five, excluding a common rational unit rotor.

<a id="mirror-quarter-hopf-two-input-risk"></a>

**With independently prepared spin outputs, how many repetitions can a second perpendicular input save?** `MODEL` Take two known cross-component candidates $p,q$ with equal priors. Each use sends a prescribed positive spin state into the unknown gate. The outputs can be stored for a joint measurement. Write the reduced relative rotor as $r=(a+bi+cj+fk)/m$. For input $+i$ the two pure outputs have squared overlap $F_i=1-(c^2+f^2)/m^2$. For input $+j$ it is $F_j=1-(b^2+f^2)/m^2$. For $N$ independent identical probe units of squared overlap $F$, the optimal equal-prior error is $(1-\sqrt{1-F^N})/2$.

`ARGUED` With only $+i$ inputs the hardest height-capped pair requires $\Theta(B^4)$ output copies at any fixed target error $0<\varepsilon<1/2$. The [two-station single-axis construction](#mirror-quarter-hopf-two-station-resolution) realizes $1-F_i$ of order $B^{-4}$, and every cross-component pair satisfies $c^2+f^2\ge2$ and $m\le B^2$. Now use one independently prepared $+i$ and one $+j$ in each round. The pair has squared overlap $F_iF_j$. Since $|a|\le m-1$,
$$
1-F_iF_j\ \ge\ \tfrac12[(1-F_i)+(1-F_j)]
\ \ge\ \frac{b^2+c^2+f^2}{2m^2}
\ \ge\ \frac{2m-1}{2m^2}.
$$
Thus $O(B^2)$ rounds suffice. Conversely take an [extremizing full-rotor pair](#mirror-quarter-class-two-station-distance) with $a=m-1$ and $m$ of order $B^2$. It satisfies $1-F_iF_j\le(1-F_i)+(1-F_j)\le2(2m-1)/m^2$. The number of two-input rounds is therefore $\Theta(B^2)$, with two gate uses per round. Both scalings use the specified fixed input preparations.

<a id="mirror-quarter-hopf-spectrum-band"></a>

**How much zero-clock bandwidth resolves a small Hopf-axis discrepancy encoded as a delay?** `MODEL` Compare two known preparations against a zero-false-positive baseline. For the [two-station one-axis construction](#mirror-quarter-hopf-two-station-resolution), let $u$ be the loss at the positive-spin reference port. Direct axis measurement gives dark probability $u$. In a second experiment the source independently calibrates this loss as a delay $u$ and sends the [central paired-zero clock](#mirror-quarter-zero-clock-frequent-observation) through a balanced interferometer. The dark probability against zero delay is $p(u)=[1-F(u)]/2$. Redraw the ordinate independently on each trial and assume ideal extinction at zero delay. The optimal equal-prior error in $N$ trials is $(1-p)^N/2$.

`ARGUED` For the full spectrum $p(u)\sim u\log(1/u)/(4Z)$, where $Z=\sum_{\gamma>0}2/(1+\gamma^2)$ counts multiplicities. At a fixed nonempty cutoff, normalized within the catalogue, $p_H(u)\sim u^2\mathbb E_H\gamma^2/4$. With both endpoints movable, realizable losses $u$ have order $B^{-4}$. On this family the trials required at fixed error have orders $\Theta(B^4/\log B)$ for the complete spectral instrument, $\Theta(B^8)$ for a fixed catalogue, and $\Theta(B^4)$ for direct axis measurement.

Now increase the height cutoff as $u\downarrow0$. If $Hu\to0$, the cosine expansion holds uniformly over the catalogue. The moment $\mathbb E_H\gamma^2\sim H\log H/(\pi Z)$ gives $p_H(u)/u\sim uH\log H/(4\pi Z)$. Thus if $uH\log H\to v$, the ratio tends to $v/(4\pi Z)$ in this regime. If instead $Hu$ tends to a positive number or infinity, choose $0<\alpha<\min(1,\liminf Hu)$ and keep only $\alpha/(2u)<\gamma<\alpha/u$. The number of these zeros has order $\log(1/u)/u$, each weight has order $u^2$, and $1-\cos(u\gamma)$ is bounded below by a positive constant. Hence $p_H(u)/u$ tends to infinity. The clock experiment uses a delay supplied by the source, whereas the direct axis instrument receives the spin output.

<a id="mirror-quarter-hopf-fixed-copy-instrument"></a>

**Can spin outputs alone simulate the [zero-clock dark port](#mirror-quarter-hopf-dark-zero-budget) without an additional delay input?** `MODEL` Give the instrument $m$ copies of the same pure spin state. Let $u$ be its squared-overlap loss against the bright reference. Require zero false positives on the reference and an azimuth-independent response. For a single calibrated alternative $u>0$, the maximum dark probability is $1-(1-u)^m$. The dark effect annihilates the all-bright tensor and is bounded by its orthogonal complement projector, which attains the bound. For $0<u<1$, the minimum number of copies for target probability $0<p(u)<1$ is $\lceil\log(1-p(u))/\log(1-u)\rceil$. Randomly retaining a calibrated fraction of the clicks gives the desired probability. The full zero-clock cusp gives $m\sim\log(1/u)/(4Z)$.

`ARGUED` For one instrument operating at unknown $u$, average its effect over the reference-axis azimuth. On the symmetric subspace the measurement becomes diagonal in excitation number. The attainable responses are exactly
$$
h(u)=\sum_{k=0}^m e_k{m\choose k}u^k(1-u)^{m-k},\quad
0\le e_k\le1,\quad e_0=0.
$$
Conversely, measure the number $k$ and issue a dark click with probability $e_k$. At fixed $m$, the ratio $h(u)/u$ stays bounded near zero, whereas the complete zero clock has $p(u)/u$ growing as $\log(1/u)$. Thus no fixed copy count reproduces its response exactly along a sequence of positive losses tending to zero.

For a known finite list of distinct $u_1,\dots,u_r\in(0,1)$ with targets $p_j\in(0,1)$, a common instrument can match all entries exactly. Let $\Delta$ be the smallest separation in $\{0,1,u_1,\dots,u_r\}$ and $s=\min_j\min(p_j,1-p_j)$. It suffices that $m\ge(2/\Delta^2)\log(4/s)$. Use disjoint count bins $|k/m-u_j|<\Delta/2$ and let $A_{ij}$ be the probability of bin $j$ under the binomial law at $u_i$. Hoeffding gives $1-A_{ii}\le\eta=2e^{-m\Delta^2/2}\le s/2$, hence $\|I-A\|_\infty\le2\eta$. Assign dark probability zero outside the bins and $c_j$ inside bin $j$. Solving $Ac=p$ gives $\|c-p\|_\infty\le\eta/(1-2\eta)\le s$, so every $c_j$ lies in $[0,1]$. The same instrument matches the full catalogue with zero false positives at the reference.

<a id="mirror-quarter-equal-clock-onboard-turn"></a>

**One quadrant and two quadrants can reunite at the same place and laboratory time with equal clock readings. Where does the same next instruction take them?** `MODEL` Use the static product spacetime $dt^2-R^2ds^2_{S^3}$ with $c=1$ and $R=2/\pi$, so each great-circle quadrant has length one. Use the [two-route clock calibration](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-proper-time-spacetime-routes) to travel from $1$ to $i$. On the direct route wait at rest for $9/4$, then traverse one leg at speed $12/13$. On the broken route traverse two legs via $j$ at speed $3/5$, allowing an instantaneous change of direction at the corner. Both arrive at laboratory time $10/3$. The direct clock records $9/4+(13/12)(5/13)=8/3$ and the broken clock records $(10/3)(4/5)=8/3$. This calibration specifies the speeds and the wait.

`ARGUED` First use a directed pointer parallel transported by the spatial Levi-Civita connection. Along a quadrant $x\to y$, the initial tangent $y$ becomes $-x$, and directions perpendicular to both $x,y$ stay fixed. An initial pointer $j$ reaches $i$ as $j$ by the direct route. The first leg of the broken route sends it to $-1$, and the second keeps it there. From the reunion point $i$, direct each traveler along the carried pointer through the same central angle $\theta$. The endpoints are
$$
x_{\rm direct}=i\cos\theta+j\sin\theta,\qquad
x_{\rm via}=i\cos\theta-1\sin\theta .
$$
One further quadrant takes the travelers to $j$ and $-1$, two positions represented by orthogonal unit vectors. An external frame instructing both travelers to reach the same target $j$ takes both there. The reference frame of the command is an experimental choice.

More generally, an initial unit pointer $a i+b j+d k$ reaches $i$ as $-a+bj+dk$ and $-b-aj+dk$ on the two routes. Their dot product is $d^2$. After the common onboard command the terminal dot product is $\cos^2\theta+d^2\sin^2\theta$. For $\sin\theta=0$ every pointer gives the same position. At other angles exactly the two oriented pointers $+k,-k$ do so. The pointer $j$ gives the right angle above. This calculation uses round parallel transport. Whenever the two geometric endpoints differ, a deterministic controller that reproduces both must distinguish the two states at $i$, for example using the carried direction or a route bit. A fixed native gate word on $i$ gives one signed output. For the quadrant with initial pointer $j$, selecting native address $65$ on the direct branch and $10$ on the broken branch reproduces the signed endpoints $j$ and $-1$. From $i$, native words produce endpoints within the 24 signed Hurwitz units. The continuous arcs and their timing belong to the geometric model.

<a id="mirror-quarter-rest-to-rest-gyro"></a>

**When the travelers stop before changing direction, can torque-free gyroscopes still disagree at an equal-clock reunion?** `MODEL` In the [one-leg and two-leg experiment](#mirror-quarter-equal-clock-onboard-turn), apply longitudinal acceleration along each guided route, reaching rest at every change of direction. In the static spacetime let $e_0$ denote the unit time direction of the stationary observers and $e$ the great-circle tangent for unit spatial arclength. At rapidity $\eta$ the four-velocity and longitudinal comoving axis are
$$
U=\cosh\eta\,e_0+\sinh\eta\,e,\qquad
E=\sinh\eta\,e_0+\cosh\eta\,e.
$$
Since $e$ is parallel along the great circle, $\nabla_U U=\dot\eta E$ and $\nabla_U E=\dot\eta U$, with dots denoting proper-time derivatives. Transverse spatial axes parallel along the arc also undergo Fermi–Walker transport. When the leg begins and ends at rest, $E$ agrees with the local spatial tangent at each end. The torque-free gyroscope thus realizes spatial parallel transport between the two rest frames. Changing guides at zero velocity without an angular impulse on the gyroscope lets these rest-to-rest transfers compose.

`ARGUED` An equal-clock schedule exists with finite thrust. On each unit leg accelerate at constant proper acceleration $a$ up to rapidity $\eta>0$, then decelerate with the same magnitude to rest. Taking $a=2(\cosh\eta-1)$ gives length one. The laboratory duration is $\coth(\eta/2)$ and the proper duration is $2\eta/a$. Their difference is
$$
d(\eta)=\frac{\sinh\eta-\eta}{\cosh\eta-1}.
$$
It increases strictly since the sign of its derivative is that of $\eta-2\tanh(\eta/2)>0$. On each of the two broken-route legs use $\eta=\log2$. Each takes three units of laboratory time with $a=1/2$. On the direct route use the unique rapidity satisfying $d(\eta_*)=2d(\log2)$. It lies between $\log4$ and $\log5$, so the moving time is below $5/3$. Spend the remainder at rest. At $T=6$ both clocks read $8\log2$. All proper acceleration magnitudes stay below $16/5$, velocities are continuous, and accelerations can change discontinuously at switches. The initial axis $j$ arrives at $i$ as $j$ and $-1$ respectively, now comparable in the same rest frame.

<a id="mirror-quarter-equal-clock-thrust-threshold"></a>

**How early can equal proper times be achieved if both routes obey the same thrust cap?** `MODEL` In the [rest-to-rest great-circle experiment](#mirror-quarter-rest-to-rest-gyro), bound the proper acceleration magnitude by $A>0$, travel forward a unit distance on each leg and allow waiting. Put $b=1+4/A$ and $w_A=1/\sqrt b$. For $0<w\le w_A$, let $w$ be the hyperbolic tangent of half the cruise rapidity. A unit leg accelerating at $A$, cruising, and braking at $A$ has laboratory duration and clock loss
$$
t(w)=\tfrac12(w^{-1}+bw),\qquad L(w)=bw-(b-1)\operatorname{atanh}w.
$$
Write $D=L(w_A)$ and let $w_*$ be the unique solution of $L(w_*)=D/2$ in $(0,w_A)$. The earliest equal-clock reunion is $T_*=w_*^{-1}+bw_*$. For example, at $A=1/2$ the fastest two-leg trip takes $6$ laboratory units. Matching the clock on the single leg requires at least approximately $9.52780$.

`ARGUED` Parametrize a unit leg by arclength $x$. The rapidity obeys $|d\cosh\eta/dx|\le A$ and rest at both ends gives $\cosh\eta(x)\le1+A\min(x,1-x)$. Driving at this envelope minimizes moving time and maximizes clock loss, giving $\sqrt b$ and $D$. To minimize loss at prescribed duration set $g=1/v$. Moving time is $\int g\,dx$, and the loss is $\int h(g)\,dx$ with $h(g)=g-\sqrt{g^2-1}$ strictly convex and decreasing. For a positive multiplier $\lambda$, the pointwise minimum of $h(g)+\lambda g$ occurs at the larger of the reciprocal envelope speed and the constant reciprocal cruise speed. Choose the same multiplier for every leg so that motion uses all the allotted time. This achieves the global minimum. At cruise rapidity $\eta$ the ramps cover total length $2(\cosh\eta-1)/A$, taking laboratory time $2\sinh\eta/A$ and proper time $2\eta/A$. Adding the remaining cruise distance gives the displayed formulas.

At total time $T\ge n\sqrt b$, the minimum clock loss for $n$ legs is $nL(w)$ with $t(w)=T/n$. The maximum is $nD$. Increasing $w$ continuously to $w_A$ and spending the saved time at rest realizes all intermediate losses. The two-leg minimum decreases strictly from $2D$ to zero and first meets the single-leg interval at $D$. At the threshold the single leg takes maximum loss with waiting, and the two legs use identical minimum-loss cruises. At later times both routes may add the same wait.

<a id="mirror-quarter-signed-midpoint-and-two-probes"></a>

**Can the continuation locate an unknown waypoint on the two equal-clock routes?** `MODEL` In the [two-route clock calibration](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-proper-time-spacetime-routes), replace the waypoint $j$ by $m=bj+ck$, with $b^2+c^2=1$. Set the departure pointer to $+i$. From the reunion at $i$ follow each carried pointer through a quadrant. The direct path ends at $-1$ and the broken path at $-m$. Indeed $i$ stays fixed on $1\to m$ and turns from the starting tangent $i$ into $-m$ on $m\to i$. An oriented endpoint reading on the broken route recovers both signed coordinates.

`ARGUED` For an instrument reading only the dot product of the two terminal positions, let $n=i\times m=bk-cj$ and let $a$ be the initial unit pointer. The relative transport is a quarter-turn around $n$, so a continuation through angle $\theta$ gives
$$
D_a=\cos^2\theta+\sin^2\theta\,(a\cdot n)^2 .
$$
Every such reading agrees for $m$ and $-m$. In a registered $j,k$ plane, two planar probes suffice to recover the unoriented line. Write $n=j\cos\phi+k\sin\phi$. For $\sin\theta\ne0$ set $u_a=2(D_a-\cos^2\theta)/\sin^2\theta-1$. The probes $a=j$ and $q=(3j+4k)/5$ give
$$
\cos(2\phi)=u_j,\qquad \sin(2\phi)=(25u_q+7u_j)/24 .
$$
A single probe has a reflection ambiguity. A second perpendicular probe only changes the sign of the same doubled-angle cosine. The rational oblique probe measures the missing independent component.

- <a id="mirror-reunion-study-station-spectrum"></a> [Three-station clock calibration and spectral drift](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-field-three-station-rate-inversion)
- <a id="mirror-reunion-study-tidal-shear"></a> [Static clock rates and tidal shear along a route](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-field-clock-rate-and-curvature)
- <a id="mirror-reunion-study-orthogonal-readouts"></a> [Orthogonal apertures, returns and transported directions](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-field-accelerometers-and-aperture)
- <a id="mirror-reunion-study-coherent-winding"></a> [Coherent midpoint amplitudes and winding](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-midpoint-direction-and-winding)
- <a id="mirror-reunion-study-parity-loss"></a> [Spectral parity, lost modes and finite-trial evidence](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-midpoint-zero-clock-spectrum)
- <a id="mirror-reunion-study-prime-responses"></a> [Prime-power signals on the circle and four directions](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-midpoint-window-and-sampling)

<a id="mirror-quarter-midpoint-three-first-arrivals"></a>

**Can receivers locate the side of the equator visited by the broken route using a single flash?** `MODEL` Use the static round product spacetime of radius $R$, with $c=1$. Let the waypoint be $m=bj+ck$. Start with pointer $+i$, continue from the reunion at $i$ through a known angle $0<\theta\le\pi/2$, and emit a flash at $x=i\cos\theta-m\sin\theta$. Receivers at $j,-j,k$ share a clock origin. The emission time is unknown. The earliest light signal follows a shortest great-circle arc. Write $s=\sin\theta$ and let $t_0$ be the emission time plus $R\pi/2$. The three first arrivals are
$$
t_j=t_0+R\arcsin(bs),\quad t_{-j}=t_0-R\arcsin(bs),\quad t_k=t_0+R\arcsin(cs).
$$
The first pair averages to $t_0$, giving $b=\sin((t_j-t_0)/R)/s$ and $c=\sin((t_k-t_0)/R)/s$. The single flash determines the oriented waypoint.

`ARGUED` On the full real equatorial circle, an unknown common time shift leaves any two fixed receivers with one continuous time difference $D(m)$. The difference $D(m)-D(-m)$ changes sign after half a turn, so at least one antipodal pair gives the same data. The three receivers above attain the minimum. If each timestamp has absolute error at most $\eta$, the errors $u,v$ in the two baseline-corrected times satisfy $|u|\le\eta,\ |u|+|v|\le2\eta$. Indeed the sum of the absolute half-difference and absolute half-sum of the first two timestamp errors is at most $\eta$. Since sine is $1$-Lipschitz, the raw reconstruction has Euclidean error at most $2\eta/(R\sin\theta)$ in the $(b,c)$ plane. For a fixed timing resolution the directional uncertainty grows at small continuation angles.

<a id="mirror-quarter-receiver-first-prime"></a>

**How can a measurable route difference after equal-clock reunion be coupled to the prime spectrum?** `MODEL` Keep $R=2/\pi$. Follow the carried pointers $j,-1$ from $i$ through the same angle $\theta\in[0,\pi/2]$ and flash from both endpoints at the same laboratory time. A stationary receiver at $j$ lies at central angles $\pi/2-\theta$ and $\pi/2$ from the sources. Its first-arrival lag is $\delta=R\theta$. Store both timestamps, then use a shared phase reference to prepare two equal-amplitude coherent channels arriving together at a combiner. Convert the timestamp difference to a phase difference $\Gamma\delta$ with calibrated unit gain. The readout apparatus supplies this coupling.

`ARGUED` Use the signed ordinates $\gamma$ in the book's [classical critical-line result](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh). Draw $\Gamma$ independently in each trial and use the same draw in both channels. Give each entry, counted with multiplicity, probability $1/[Z(1+\gamma^2)]$, where $Z=\sum_\gamma(1+\gamma^2)^{-1}$. With $F(u)=\mathbb E\cos(\Gamma u)$, the balanced combiner gives dark-port probability $P(\theta)=(1-F(R\theta))/2$. The [slope jump in the explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) gives $F'(\log m+)-F'(\log m-)=\Lambda(m)/(Z\sqrt m)$. The scan covers $0\le R\theta\le1$ and $\log2<1<\log3$. Its unique interior prime-power corner satisfies
$$
\theta_0=\tfrac{\pi}{2}\log2,\qquad P'(\theta_0+)-P'(\theta_0-)=-\frac{R\log 2}{2Z\sqrt2}.
$$
Every finite zero table gives a smooth cosine sum. Inferring the corner from finite differences requires bounds on the omitted spectrum and the measurement errors.

<a id="mirror-arc-same-path-memory-different-clocks"></a>

**Do the same equatorial displacement, path records and fringes fix the elapsed time on a moving clock?** `MODEL` In a flat laboratory send two clocks from the same event along mirror-image routes. They must reach coordinates $\pm d$ at laboratory time $T/2$, with $d=(3/5)cT/2$, and return to the origin at $T$. Compare two speed schedules. In the first, travel out at $3c/5$ throughout the first half, then retrace the path. In the second, travel out at $4c/5$ for $7/8$ of the first half and back inward at that speed for the remaining $1/8$. Retrace this schedule in reverse order during the second half. Both reach the prescribed midpoints since $(7/8-1/8)(4/5)=3/5$. Allow ideal instantaneous turns. Within either schedule the two clocks agree. Compared with a stationary laboratory clock, their proper time is $4T/5$ in the first schedule and $3T/5$ in the second.

`ARGUED` Use a separate coherent preparation to read the path memory. In both settings assign equal path amplitudes and the pure record states $d_0=(1,0)$ and $d_1=(3/5,4/5)$. Match all other degrees of freedom and scan a calibrated relative phase $\phi$. The balanced bright-port probability is $(1+(3/5)\cos\phi)/2$ in both settings. With equal path priors, optimal discrimination using only the record has success probability $(1+\sqrt{1-|\langle d_0,d_1\rangle|^2})/2=9/10$. Within each setting any common phase proportional to elapsed proper time cancels from the arm difference. The laboratory clock comparison resolves the change of $T/5$ between settings. The fringe and the two record states give identical statistics. Clock comparison, path marking and final recombination are independently specified parts of this experiment.

<a id="mirror-arc-regional-clocks-radar-and-volume"></a>

**If stationary clocks and radar echoes agree at three spherical stations, do the enclosed shells have equal proper volumes?** `MODEL` On $1\le r\le3$ use the static metric $N(r)^2dt^2-A(r)^2dr^2-r^2d\Omega^2$, with $c=N(1)=1$. The sphere area $4\pi r^2$ calibrates the stations' positions. On slices orthogonal to the stationary observers the shell volume is $V=4\pi\int_1^3 A r^2\,dr$. The source clock at $r=1$ records the round-trip time $T(r)=2\int_1^r A/N\,dr$ for radial reflection. This kinematic comparison leaves the stress tensor and gravitational field equations unspecified.

`ARGUED` Set $p=(r-1)(r-2)(r-3)$, $P=p^2$ and $W=1+P'/8$. With $u=r-2$ we have $p=u^3-u$. On this shell $|p|\le1$, $|p'|\le2$ and $W\ge1/2$. Compare $(N,A)=(1,1)$ with $(1,W)$. All stationary clocks tick at unit rate. Their radar times differ by $P(r)/4$, which vanishes at all three stations $r=1,2,3$. At $r=3/2$ the two radar times are $1$ and $265/256$. Integration by parts gives the volume of the second shell minus the first as
$$
\tfrac{\pi}{2}\int_1^3 r^2P'(r)\,dr=-\pi\int_1^3 rP(r)\,dr=-32\pi/105 .
$$
A third choice, $(N,A)=(1+P,1+P)$, gives the original radar time $2(r-1)$ at every radius and a stationary clock rate of $73/64$ at $r=3/2$. A physical law relating the arc body's unit budget to regional clock rates and volume would require further conditions fixing $N,A$.

<a id="mirror-arc-shell-volume-from-grazing-returns"></a>

**Can stations confined to the outer sphere measure the difference in shell volumes?** `MODEL` Take the ultrastatic metric $dt^2-A(r)^2dr^2-r^2d\Omega^2$ with continuous $A>0$ and $a\le r\le B$, where $a>0$. Synchronize clocks on the outer sphere. Label an inward ray by the angle $\alpha$ to the inward radial direction at launch, giving impact parameter $b=B\sin\alpha$. Record its first return to the entire outer sphere, allowing a different station to receive it. Use $a\le b<B$. The turning radius is $r=b$. Conservation of angular momentum and the null condition give the time for both legs,
$$
T(b)=2\int_b^B\frac{A(r)r}{\sqrt{r^2-b^2}}\,dr .
$$
With $x=b^2$ and $y=r^2$ this is an Abel transform. Integrating once more with the same kernel gives
$$
Q(x)=\int_x^{B^2}\frac{T(\sqrt z)}{\sqrt{z-x}}\,dz
=\pi\int_x^{B^2} A(\sqrt y)\,dy ,
$$
since the product of the two square-root kernels integrates to $\pi$ over $x<z<y$.

`ARGUED` To measure shell volume, keep the reconstruction in integral form. Integrate $V=2\pi\int_{a^2}^{B^2}\sqrt{x}\,A(\sqrt x)\,dx$ by parts and interchange the integrations to obtain
$$
V=\int_a^B 4b\left[\frac{a}{\sqrt{b^2-a^2}}+\arccos(a/b)\right]T(b)\,db .
$$
The weight is positive and its inner-endpoint singularity is integrable. If the timing error is at most $\epsilon$ over the entire scan, the volume error is at most $[2B^2\arccos(a/B)+2a\sqrt{B^2-a^2}]\,\epsilon$. The coefficient is the integral of the weight. This experiment specifies the ultrastatic metric ansatz and launch angles. Finite radial echo measurements at selected stations give less information. [Abel transforms in spherical geometry](https://arxiv.org/abs/1702.07625)

<a id="mirror-arc-shell-volume-and-local-noise"></a>

**How does the same timing error affect shell volume and the local radial ruler?** `MODEL` In the [grazing return experiment](#mirror-arc-shell-volume-from-grazing-returns) take $1\le r\le3$, write $x=b^2$, $f(x)=A(\sqrt x)$ and denote the return curve by $Y(x)=T(\sqrt x)$. Assume absolute timing error at most $\epsilon$ at every $x\in[1,9]$. The shell volume applies an integrable positive weight to $Y$, giving error linear in $\epsilon$. The local ruler comes from differentiating $Q(x)=\int_x^9 Y(z)/\sqrt{z-x}\,dz$, with $f=-Q'/\pi$.

`ARGUED` Suppose $|f(x)-f(y)|\le M|x-y|^\alpha$, $0<\alpha\le1$. Estimate $f(x)$ on $[x,x+h]$ by $[Q(x)-Q(x+h)]/(\pi h)$, using a backward interval near the right endpoint. For $0<h\le4$ the total error is at most
$$
\frac{M h^\alpha}{\alpha+1}+\frac{4\epsilon}{\pi\sqrt h}.
$$
Averaging over the interval gives the first term. The positive part of the signed noise kernel integrates to $2\sqrt h$ on the initial interval of length $h$. Its negative part on the remaining interval has absolute integral at most $2\sqrt h$. Division by $\pi h$ gives the noise term. Taking $h=(\epsilon/M)^{1/(\alpha+1/2)}\le4$ gives the uniform error order $M^{1/(2\alpha+1)}\epsilon^{2\alpha/(2\alpha+1)}$.

This small-noise order is optimal over the stated class. Add the interior bump $Mh^\alpha(1-|x-x_0|/h)_+^\alpha$ to the constant ruler $f=1$. Positivity and the Hölder bound hold. Its timing perturbation is bounded by $2\sqrt{2h}\,Mh^\alpha$, by integrating the square-root kernel over an interval of length $2h$. Choose $h$ so that the bound equals $2\epsilon$. The midpoint of the two return curves is an admissible measurement for either ruler, while the rulers differ by $Mh^\alpha$ at $x_0$. Both reconstructions use linear operations. The observable determines their different sensitivities to timing errors.

<a id="mirror-arc-shell-finite-ray-volume"></a>

**Do any finitely many grazing rays added to the radial stations determine shell volume exactly?** `MODEL` Use the ultrastatic shell $1\le r\le3$. Measure return times at finitely many launch parameters $1\le b\le3$ and allow any finite set of radial reflector stations. Label each station by areal radius. All stationary clock rates are known to be one. The target is the volume for an arbitrary smooth positive ruler $A(r)$.

`ARGUED` Choose an open interval $I$ whose closure lies between $1$ and the smallest specified launch parameter or reflector radius strictly greater than $1$. Use $3$ as the upper limit if the list is empty. Perturb $A$ only on $I$. Every sampled grazing ray with $b>1$ turns before reaching $I$. The sampled radial returns see only the integral of the perturbation. Even if $b=1$ is included, its weight contributes just $w(r)=r/\sqrt{r^2-1}$ up to a known factor. Let $\chi$ be a smooth nonnegative function compactly supported inside $I$ and positive on an open subinterval. In the weight $\chi\,dr$ project $r^2$ orthogonally onto $\mathrm{span}(1,w)$ and call the residual $g$. The functions $1,w,r^2$ are linearly independent on each such interval. An identity would extend analytically to $r>1$, and the divergence as $r\downarrow1$ first forces the coefficient of $w$ to vanish. Hence
$$
\int \chi g\,dr=\int w\chi g\,dr=0,\qquad
\int r^2\chi g\,dr=\int \chi g^2\,dr>0 .
$$
Change $A=1$ to $1+\lambda\chi g$ for sufficiently small $\lambda>0$ to preserve positivity. Every measured travel time is identical, and the volume increases by $4\pi\lambda\int\chi g^2\,dr$. The finite measurements here give only the return times labelled by launch angle. Continuous angular scanning gives the [volume integral](#mirror-arc-shell-volume-from-grazing-returns).

<a id="mirror-arc-shell-positive-energy"></a>

**Which boundary data determine the interior of the [equal-clock shell](#mirror-arc-regional-clocks-radar-and-volume) when gravitational field equations are imposed?** `MODEL` Use a smooth static spherically symmetric metric with $G=c=1$ and zero cosmological constant. Let $\rho$ and $p_r$ denote energy density and radial pressure in the static orthonormal frame. With $m(r)=r(1-A^{-2})/2$, the Einstein equations give
$$
m'=4\pi r^2\rho,\qquad (\log(NA))'=4\pi r A^2(\rho+p_r).
$$
The second equation follows by differentiating $m$ to find $A'/A$ and adding $N'/N=A^2(m/r^2+4\pi r p_r)$. [Static spherical field equations](https://arxiv.org/abs/0905.3546)

`ARGUED` Let $a,B$ be the two boundary areal radii. Suppose local boundary measurements give $A(a)=A(B)=1$ and $\rho\ge0$ throughout the shell. Then $m$ is nondecreasing and vanishes at both endpoints. It follows that $m=0$ and $A=1$ throughout. If stationary clocks also give $N(a)=N(B)$ and the radial null energy condition $\rho+p_r\ge0$ holds, the second equation makes $\log(NA)$ nondecreasing with equal endpoint values. It is constant. Using the source clock to set units gives $N=1$. The static region is flat under these hypotheses.

The endpoint calibration of $A$ has independent observational content. Normalize $N(a)=1$. Neighboring reflectors with known areal radii measure the return-time derivative $T'(r)=2A(r)/N(r)$, and stationary clock ratios give $N(r)$. Return times at separated stations give interval integrals of $A/N$. The earlier polynomial examples have $A=1$ at both boundaries and $A\ne1$ inside. Interpreted through these field equations they must have $m'<0$ somewhere, even though the sampled station readings agree.

<a id="mirror-arc-shell-return-order-125"></a>

**If stationary clocks and radial echoes agree at three stations, can one circuit of an interior equator distinguish the two geometries?** `MODEL` Use the two $N=1$ metrics of the [three-station shell](#mirror-arc-regional-clocks-radar-and-volume). Parallel transport a spatial pointer along increasing $\phi$ on the equator at areal radius $r=3/2$. In the rotating unit frame $(e_r,e_\phi)$,
$$
\nabla_{\partial_\phi}e_r=A^{-1}e_\phi,\qquad
\nabla_{\partial_\phi}e_\phi=-A^{-1}e_r .
$$
The pointer angle in this frame changes by $-2\pi/A$ per circuit. The starting frame closes. In the flat model the pointer returns to its original direction. The second model has $p=3/8,\ p'=-1/4$ here, giving $A=1+pp'/4=125/128$. The signed principal turn relative to flat transport is $-6\pi/125$.

`ARGUED` For a readout of the whole tangent frame, $k$ and $\ell$ circuits are equivalent exactly when $125\mid(k-\ell)$, since $3$ and $125$ are coprime. Reading only the rotation axis gives the same direction after any number of circuits. For the spin lift, vary $A$ continuously from $1$ to $125/128$, using identity transport in the flat model to fix the sign. The lifted half-angle is $-3\pi/125$, giving $-1$ after $125$ circuits and $+1$ after $250$. Comparing the central sign requires a coherent reference. At the signed native endpoint $q=1$, the words generated by the 64 gates of §38.18 induce the tetrahedral tangent rotation group, whose elements have orders $1,2,3$. Every nonidentity full-circuit transport above therefore lies outside the exact tangent action of such a stabilizing gate word. This order test reads a frame. Reproducing a single position with a gate word specifies a different experiment.

<a id="mirror-arc-shell-positive-density-equal-echoes"></a>

**Can the shell volume still differ when three stationary clocks and radial echo times match flat space and the density must be positive?** `MODEL` Use the [static spherical Einstein equations](#mirror-arc-shell-positive-energy), requiring $\rho>0$ and the radial null energy condition. Set $A$ at $r=1,2,3$ to $17/16,5/4,2$ in that order. On each unit interval let $a,b$ denote consecutive values. Choose two smooth nondecreasing functions from $a$ to $b$. Let $A$ rise in the last $\delta=1/16$ of the interval and $H$ rise in the first $\delta$, with the corresponding constant values elsewhere. Match all derivatives of the rise to the constant portions at its ends. Then $H\ge A>1$.

`ARGUED` Put $K_\lambda=(1-\lambda)A+\lambda H$ and $N=K_\lambda/A$. Since $NA=K_\lambda$ is nondecreasing, the field equations give $\rho+p_r\ge0$. Also $2m'=1-A^{-2}+2rA'/A^3>0$, so $\rho>0$. The one-way radial travel time on each interval is $\int A^2/K_\lambda\,dr$. It exceeds one at $\lambda=0$. For $\lambda=1$, split the integral into the early ramp, central plateau and late ramp to bound it by
$$
\delta(a+b)+(1-2\delta)a^2/b .
$$
The two interval bounds are $2393/2560$ and $227/256$, respectively, both below one. By continuity choose a separate $0<\lambda<1$ on each interval to make its travel time exactly one. The joined $N,A$ are smooth. All three stations have $N=1$ and the source radar records round trips of $2,4$ to $r=2,3$. Somewhere between stations $N>1$, and $A>1$ makes the shell volume larger than the flat value. The boundary radial rulers differ from their flat values. The energy inequalities established here concern the density and radial pressure.

<a id="mirror-arc-shell-rh-rotation-period"></a>

**Can the paired-zero clock give an exact return signal for a nonzero equatorial turn?** `MODEL` For the [shell equator pointer](#mirror-arc-shell-return-order-125), let $m_k$ be the least nonnegative residue of $3k$ modulo $125$. After $k$ circuits the unsigned principal turn is $\theta_k=(2\pi/125)\min(m_k,125-m_k)$. Use the signed ordinates in the book’s [classical critical-line result](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh). The two arms share the same draw $\Gamma$ within each preparation. Give each entry, counted with multiplicity, probability $(1+\gamma^2)^{-1}/Z$, where $Z=\sum_\gamma(1+\gamma^2)^{-1}$. The instrument encodes the measured turn as a relative phase with gain $g$. Its dark-port probability is $D_k(g)=[1-F(g\theta_k)]/2$, where $F(x)=\mathbb E\cos(\Gamma x)$.

`ARGUED` If $F(u)=1$, every $\gamma u$ must be a multiple of $2\pi$, since all weights are strictly positive. Then $F(x+u)=F(x)$. At the origin, however, $1-F(x)\sim |x|\log(1/|x|)/(2Z)$. Near every positive $x$, the [explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) gives a smooth background and at most finitely many prime-power jumps of the derivative. Thus $F$ is locally Lipschitz there, and evenness gives the same property on the negative half-line. A nonzero period would transfer the unbounded difference quotient at the origin to such a point. Consequently, at any $g\ne0$ the exact dark-port probability vanishes if and only if $125\mid k$. The argument uses the full zero spectrum and the explicit formula.

For $\theta_k>0$, scan positive gain. The first prime-power corner occurs at $g=\log 2/\theta_k$, with right-minus-left slope jump $-\theta_k\log 2/(2Z\sqrt2)$. Its position recovers the unsigned principal turn. Counts $k$ and $-k$ have identical readouts. A finite run with no dark detections still admits a small positive probability, and a finite cosine table is smooth at the predicted corner.

<a id="mirror-arc-shell-native-best-turn"></a>

**How closely can native gates approximate the [order-125 shell rotation](#mirror-arc-shell-return-order-125) if the controller can read the lap count?** `MODEL` Fix the signed native endpoint $q=1$ and use words $q\mapsto aqb^{-1}$ in the native bilateral gates of §38.18. Closure requires $a=b$. The tangent actions $y\mapsto byb^{-1}$ form the tetrahedral rotation group. Measure error by the principal angle of the relative rotation. The external laboratory may calibrate the shell axis once relative to the tetrahedron. For each lap count $k$ the target is a rotation around the known axis, with signed angle running over $2\pi m/125$.

`ARGUED` Allow a gate word selected separately for each $k$. The smallest worst error is $124\pi/375$. Align the target with a threefold axis and round to the nearest of $0,\pm2\pi/3$. Since $3m$ runs over all residues modulo $125$, the worst rounding distance is $(2\pi/3)(62/125)$. Conversely, take a target with principal angle $42\pi/125$. Every tetrahedral element has distance from the identity in $\{0,2\pi/3,\pi\}$. The reverse triangle inequality puts its distance to the target at least $2\pi/3-42\pi/125=124\pi/375$ in every axis calibration.

If the controller must repeat one fixed gate word on every circuit, the smallest worst error rises to $124\pi/125$. The tangent order $d$ of the word is $1,2$ or $3$. At multiples of $d$ the gate action has returned to identity, and the target still visits all $125$ rotations because $\gcd(d,125)=1$. Repeating identity attains this bound over all counts. The two error levels measure the effect of access to lap count when selecting an instruction.

<a id="mirror-arc-free-gyro-two-equatorial-laps"></a>

**What turn does a torque-free gyroscope register on one and two circuits of the same equator?** `MODEL` Use the ultrastatic shell metric $dt^2-A(r)^2dr^2-r^2d\Omega^2$. Fix an equator of circumference $L=2\pi r$, and write $A$ for its local radial coefficient. A guide supplies centripetal force without torque. Depart and reunite at rest. Allow ideal longitudinal speed impulses at fixed positions with no additional axial rotation. The azimuth $\phi$ increases along the motion.

`ARGUED` Let $e_0,e_r,e_\phi$ be the stationary basis. Write $v$ for the laboratory speed and $\gamma=(1-v^2)^{-1/2}$. The four-velocity and comoving longitudinal axis are $U=\gamma(e_0+v e_\phi)$ and $E=\gamma(ve_0+e_\phi)$. Along the path $\nabla_U e_r=(\gamma v/rA)e_\phi$, with $e_\phi=\gamma(E-vU)$. The spatial rotation rate of $e_r$ is therefore $\gamma^2v/(rA)$, while $d\phi/d\tau=\gamma v/r$. The Fermi–Walker equation gives the torque-free pointer angle in $(e_r,E)$ as $d\alpha/d\phi=-\gamma/A$. Comparing frames after a complete circuit also accounts for one winding of the radial frame. With the spin lift fixed to identity in the flat slow limit, a circuit has signed half-angle $\pi(1-\overline{\gamma}/A)$, where the average is over azimuth. [Clock and Fermi–Walker effects on circular orbits](https://arxiv.org/abs/gr-qc/0202085)

Have the one-lap arm wait $9L/4$ before moving at $12/13$. The two-lap arm moves at $3/5$. Both use laboratory time $10L/3$ and proper time $8L/3$. Their Lorentz factors are $13/5$ and $5/4$, respectively. The relative vector turn of the two-lap arm against the one-lap arm is $\pi/(5A)$ modulo $2\pi$. Flat space already gives a kinematic turn of $\pi/5$. On the shell with $A=125/128$ the principal turn is $128\pi/625$, so the entire vector frame first returns after $625$ repetitions. This comparison uses the gyroscope's equation of motion. Uniform circular motion has centripetal acceleration.

<a id="mirror-arc-free-spin-flat-calibration"></a>

**How can a one-lap and a two-lap free gyroscope be calibrated to spin identity on a flat reference?** `MODEL` Use the [torque-free equatorial transport](#mirror-arc-free-gyro-two-equatorial-laps). Denote the two-lap half-rapidity parameter by $w=\tanh(\eta/2)$. The clock loss per unit length equals $w$, so at common laboratory duration the proper times match if the one-lap arm has parameter $2w$. Pad the earlier arrival with a wait at rest. Take $0<w<1/2$.

`ARGUED` Write $\gamma(w)=(1+w^2)/(1-w^2)$ and $\Delta=2\gamma(w)-\gamma(2w)$. If $A$ is the equatorial radial coefficient, the relative spin half-angle is $\pi(1-\Delta/A)$. Requiring $\Delta=-1$ makes the flat spin action identity and leaves the opposite orientation of the spatial turn on the curved shell. With $z=w^2$,
$$
\Delta+1=\frac{2(1-7z)}{(1-z)(1-4z)} .
$$
Thus the unique speed pair meeting this requirement has $w=1/\sqrt7$. The two-lap speed is $v_B=\sqrt7/4$, the one-lap speed $v_A=4\sqrt7/11$, and their Lorentz factors are $\gamma_B=4/3,\ \gamma_A=11/3$. Let the one-lap arm wait $21L/(4\sqrt7)$. Both laboratory times are $8L/\sqrt7$, and both proper times are $6L/\sqrt7$.

On the shell with $A=125/128$ the relative half-angle modulo $2\pi$ is $3\pi/125$. The vector frames return to the same orientation after $125$ repetitions, when the relative spin action is $-I$. If spin-independent path phases are calibrated and the paths recombine coherently, the central sign takes the initially bright port to darkness. Torque-free transport, ideal tangent speed impulses and coherent recombination are separate assumptions of this experiment.

<a id="mirror-arc-free-spin-rational-two-speeds"></a>

**Can two rational cruising speeds fix both the clock and spin readings for one versus two circuits?** `MODEL` Use an ultrastatic shell with equatorial circumference $L$. Write $w\in(0,1)$ for the hyperbolic tangent of half the rapidity, with $c=1$. Then $v=2w/(1+w^2)$ and $\gamma=(1+w^2)/(1-w^2)$. The difference of laboratory and proper time per unit distance is $(1-1/\gamma)/v=w$. Torque-free rotation depends on the distance average of $\gamma$. Both arms start and finish in the same stationary frame. Use ideal tangent impulses at speed changes.

On the two-lap arm set $w_B=3/11$ throughout, giving $v_B=33/65$ and $\gamma_B=65/56$. On the one-lap arm use $w_1=5/11$ for the first $4/5$ of the circuit and $w_2=10/11$ for the last $1/5$. The speeds are $55/73,\ 220/221$ and the Lorentz factors are $73/48,\ 221/21$. Distance weighting gives
$$
\overline w_A=6/11=2w_B,\qquad
\overline\gamma_A=93/28=2\gamma_B+1 .
$$
Let the one-lap arm wait $803L/300$ at departure. Both return at laboratory time $130L/33$ with proper time $112L/33$.

`ARGUED` Let $A$ be the radial coefficient at the equator. The signed spin half-angle per circuit is $\pi(1-\overline\gamma/A)$, with sign fixed by identity transport in the flat slow limit. The relative half-angle of two laps against one is $\pi[1-(2\gamma_B-\overline\gamma_A)/A]=\pi(1+1/A)$. It is $2\pi$ on a flat shell and $2\pi+3\pi/125$ for $A=125/128$. The travel fractions and both clocks admit exact rational calibration. After $125$ repetitions the spin lifts differ by the central sign $-1$. A coherent combiner with matched path modes and calibrated guide phases can read the sign.

<a id="mirror-arc-free-gyro-bounded-refocus"></a>

**Can equal-clock arms finish with coincident vector frames and opposite spin signs using finite acceleration?** `MODEL` In the [torque-free equator experiment](#mirror-arc-free-gyro-two-equatorial-laps) let $x\in[0,1]$ denote distance as a fraction of one circuit and set $h(x)=[4x(1-x)]^{2/3}$. The two-lap arm uses half-rapidity parameter $w_B=s h(x)$ on each lap. The one-lap arm uses $w_A=2s h(x)$, with $0<s<1/2$. Both clock losses equal $2Ls\int_0^1h(x)\,dx$. The integral of $1/h$ is finite, so each circuit has finite laboratory time. Add a stationary wait to the one-lap arm for simultaneous reunion. Their proper times then agree exactly.

`ARGUED` Write $\gamma(w)=(1+w^2)/(1-w^2)$ and set
$$
D(s)=\int_0^1[2\gamma(sh)-\gamma(2sh)]\,dx .
$$
It is continuous and strictly decreasing from $D(0)=1$, since $\gamma'$ is strictly increasing on the positive axis. The maximum of $h$ at its midpoint is quadratic. As $s\uparrow1/2$, the limiting integrand $\gamma(2sh)$ has a nonintegrable second-order pole there, while $\gamma(sh)$ remains uniformly bounded. Thus $D(s)\to-\infty$. The values $D=0,-1$ are each reached exactly once, at approximately $0.383749,\ 0.432756$, respectively. On a shell with radial ruler $A>0$ the relative spin half-angle is $\pi(1-D/A)$. For $D=0$ this equals $\pi$ for every such $A$. The relative vector transport is identity and the relative spin action is $-I$. The choice $D=-1$ restores sensitivity to $A$.

Both arms are at rest at the ends of each lap. In arclength $\ell=Lx$ the tangential proper acceleration is $d\gamma/d\ell$ and the normal component has magnitude $(\gamma^2-1)/(rA)$. Since $h h'$ tends to zero at both ends and all speeds stay strictly subluminal, both components are bounded and tend to zero at the stops. Motion and waiting can be joined at zero acceleration. Reading the spin sign also requires a coherent reference and calibrated path phases.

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
