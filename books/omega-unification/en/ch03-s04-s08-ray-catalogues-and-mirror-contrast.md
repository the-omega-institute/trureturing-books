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

<a id="mirror-native-fixed-endpoint-midpoint-circle"></a>

**Which orientations of the midpoint window can the 64 addresses of §38.18 reach while keeping both endpoints fixed?** `MODEL` Take signed endpoints $1,i$ and the [midpoint circle](#mirror-right-turn-midpoint-vector) $m=j\cos\theta+k\sin\theta$. Compare [native bilateral rotor](#mirror-ou-ray-native-joint-subgroup) addresses in a fixed external frame. Each step is $x\mapsto u_s x\bar u_t$, where $u_s=(1+s_1i+s_2j+s_3k)/2$ with each sign equal to $\pm1$. A word therefore acts as $x\mapsto Lx\bar R$ with both factors in the group of 24 Hurwitz units.

`ARGUED` Fixing $1$ requires $L=R$. Fixing $i$ further requires $Ri=iR$. The only units in $\operatorname{span}(1,i)$ are $\pm1,\pm i$. A signed midpoint consequently stays at $m$ or goes to $-m$. If both endpoints are preserved as labeled rays, $L=\pm R$ and $Ri\bar R=\pm i$. The anticommuting units lie in $\operatorname{span}(j,k)$ and are just $\pm j,\pm k$. The allowed $R$ thus belong to the quaternion group of order eight. On the $j,k$ plane the actions change the two coordinate signs separately. On midpoint rays, where $\theta$ is taken modulo $\pi$, only $\theta$ and $-\theta$ remain.

Legal addresses realize all these actions. Left multiplication by $u_{+++}$ sends $u_{+-+},u_{++-},u_{-++}$ to $i,j,k$, respectively. Choosing the same two factors on both sides implements each conjugation. A factor and its inverse implement the identity in two steps. A single address fixing $[1]$ must have equal factors because both real parts are positive. Conjugation by any such factor takes the $i$ axis to a different coordinate axis. Thus no single address preserves both labeled endpoint rays. Even with arbitrarily many steps, a word fixing the endpoints cannot move the midpoint $j$ onto $[k]$. An additional rotation of the observation window requires a calibrated operation that implements it.

<a id="mirror-hurwitz-hub-midpoint-rationality"></a>

**If both stations are rational unit spinors, can two great-circle quadrants always meet at a rational unit midpoint?** `MODEL` Take $p=1$ and the [native hub](#mirror-ou-ray-native-joint-subgroup) $H=(1+i+j+k)/2$. Requiring both legs to be quadrants forces the unit midpoint $m$ to be perpendicular to both $p$ and $H$. On the real sphere the solutions form a circle, including $(i-j)/\sqrt2$. The constraint here specifies the central angle of each leg. Since $p\cdot H=1/2$, the incoming and outgoing tangents have inner product $-1/2$ at the midpoint.

`ARGUED` Write a putative rational unit solution as $(Xi+Yj+Zk)/D$, with $D>0$ and no common integer factor. Its conditions give $X+Y+Z=0$ and $X^2+Y^2+Z^2=D^2$, hence $D^2=2(X^2+XY+Y^2)$. Thus $D$ is even and $X^2+XY+Y^2$ is even. Checking the two residues of each variable shows that $X,Y$ must both be even, and $Z=-X-Y$ is then even too, a contradiction. The rational ray $[i-j]$ requires a factor of $\sqrt2$ for unit normalization. An instrument that reads projective directions and one that requires rational unit preparations therefore have different feasibility conditions.

A native word preserving both signed endpoints acts by conjugation with a Hurwitz unit commuting with $H$. There are six such units, $\pm1,\pm H,\pm H^2$, since their imaginary parts must be parallel to $i+j+k$. Their action gives three rotations of the midpoint circle. Either nonidentity rotation is realized by a single legal address using equal left and right factors $H$ or $\bar H$.

<a id="mirror-midpoint-exchanging-endpoints"></a>

**If the instrument permits the endpoints to exchange places, can native gates carry the midpoint $j$ to $k$?** `MODEL` Use the [fixed-endpoint midpoint experiment](#mirror-native-fixed-endpoint-midpoint-circle) with $p=1,\ u=i$ and midpoints on the unit circle in the $j,k$ plane. First retain the endpoint signs and allow either pointwise preservation or interchange. Write the word as $T(x)=Lx\bar R$. If $T(1)=i$ and $T(i)=1$, then $L=iR$ and $Ri\bar R=-i$, so $R=\pm j,\pm k$. Taking $(L,R)=(k,j)$ gives $j\mapsto k,\ k\mapsto j$ by direct multiplication. Taking $R=k$ gives the negatives of both outputs. Together with pointwise preservation this gives exactly $I,-I,S,-S$ on the signed midpoint circle, where $S$ exchanges $j,k$.

`ARGUED` If only the unordered pair of endpoint rays is retained, their pointwise stabilizer allows independent coordinate signs. Adding the exchange $S$ gives all eight signed coordinate permutations in the plane. Reading the midpoint itself as a ray removes the common minus sign and leaves four actions. Each action takes at most two native addresses. Two octant factors can produce each of $1,i,j,k$ independently on the left and right. A negative axial unit can also be produced by inverting a two-factor decomposition of the positive unit. No single address preserves even the unordered endpoint rays. Whether the rays are fixed or exchanged, one needs $Ri\bar R=\pm i$, while each single-step right factor sends the $i$ axis to another coordinate axis. Thus two steps can take $j$ to $k$ when the ordered endpoint record is allowed to change.

<a id="mirror-hurwitz-hub-midpoint-height"></a>

**How large a denominator is needed to approach a second quadrant with a rational unit midpoint?** `MODEL` For the [native hub](#mirror-hurwitz-hub-midpoint-rationality) $H=(1+i+j+k)/2$, take the first leg from $1$ to $m=(Xi+Yj+Zk)/D$, exactly a great-circle quadrant. Assume $D>0$ with no common factor among the four integers. Unit norm gives $X^2+Y^2+Z^2=D^2$. If $D$ were even, reduction modulo four would force all three numerators to be even. Hence $D$ is odd and $X+Y+Z$ is odd. The overlap with the hub and the angular error of the second leg satisfy

$$
|\langle m,H\rangle|=\frac{|X+Y+Z|}{2D}\ge\frac1{2D},\qquad
\left|\arccos\langle m,H\rangle-\frac{\pi}{2}\right|\ge\arcsin\frac1{2D}.
$$

`ARGUED` Let $D_r+X_r\sqrt2=(3+2\sqrt2)^r$ for $r\ge1$. The Pell identity $D_r^2-2X_r^2=1$ makes $m_r=(X_ri-X_rj+k)/D_r$ a unit spinor. Its $k$ numerator is one, so the representation is reduced. Every term has $\langle m_r,H\rangle=1/(2D_r)$, with denominators beginning $3,17,99$ and increasing without bound. The midpoints converge to $(i-j)/\sqrt2$. The order $1/D$ is therefore optimal, with constant $1/2$ attained at infinitely many denominators. An instrument reading squared overlap instead has lower bound $1/(4D^2)$.

<a id="mirror-hurwitz-pell-zero-dark-samples"></a>

**How does denominator growth change the number of zero-clock records needed for a Pell midpoint?** `MODEL` For the [rational midpoint](#mirror-hurwitz-hub-midpoint-height) $m_r=(X_ri-X_rj+k)/D_r$, add a calibrated detector coupling that assigns phase delay $s=|\langle m_r,H\rangle|^j=(2D_r)^{-j}$ with $j=1$ or $2$. Independently draw an ordinate $\gamma$ from the width-one Poisson spectrum on each trial and retain only a balanced interferometer’s dark-port click, of conditional probability $\sin^2(\gamma s/2)$. Take unit gain and zero dark counts. Prepare the reference by setting its delay to zero. Both preparations can thus be performed, with zero delay supplied by the instrument. The conversion from overlap to phase delay is an additional experimental assumption.

For equal priors and a target risk $0<\alpha<1/2$, put $A=\log(1/(2\alpha))$. Substitution in the [optimal dark-port test](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-stopped-dark-port) gives the minimum independent record counts
$$
 N_{\rm full}\sim\frac{4ZA(2D_r)^j}{j\log(2D_r)},\qquad
 N_{\rm prefix}\sim\frac{4A(2D_r)^{2j}}{\mathbb E_n\gamma^2}.
$$
The first expression uses the full Poisson mass $Z$ and the logarithmic expansion before the first prime. The second holds for a fixed nonempty prefix normalized on that prefix. Changing from overlap to squared overlap multiplies the sample requirement by a factor asymptotic to $D_r$ for the complete spectrum and $4D_r^2$ for a fixed finite spectrum.

`CERT` Take $\alpha=0.05$ and the [first 10142 positive heights](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/) with their negative partners, enclosing each height within $3\cdot10^{-9}$ of its entry. The table gives the **exact minimum record counts** for this normalized finite spectrum. Sum $P_n=\sum_{\gamma>0}2\sin^2(s\gamma/2)/(1+\gamma^2)$ and $Z_n=\sum_{\gamma>0}2/(1+\gamma^2)$ by interval arithmetic. With $p=P_n/Z_n$ use $\lceil A/[-\log(1-p)]\rceil$ to check both sides of each integer threshold.

| Pell denominator $D_r$ | Overlap delay | Squared delay |
|---|---:|---:|
| 3 | 3 | 6 |
| 17 | 6 | 98 |
| 99 | 21 | 32,075 |

<a id="mirror-hurwitz-pell-neighbor-counts"></a>

**How many dark-port records distinguish two preparable rational midpoints?** `ARGUED` Compare adjacent Pell midpoints $m_r,m_{r+1}$ using the [calibrated phase delay](#mirror-hurwitz-pell-zero-dark-samples) $s_r=(2D_r)^{-j}$. Give the preparations equal prior probabilities and let $p_r$ be the dark probability of $m_r$. Since $D_{r+1}/D_r\to3+2\sqrt2$, write $v=3-2\sqrt2$. Then $p_{r+1}/p_r\to c$, with $c=v^j$ for the full spectrum and $c=v^{2j}$ for a fixed nonempty catalogue. These ratios follow from the leading terms $s\log(1/s)$ and $s^2$. Both preparations use the positive delay supplied by their geometrical residuals.

The total click count in $n$ independent one-bit records is sufficient for this binary decision. As $r\to\infty$ with $np_r\to\lambda>0$, the two binomial count distributions converge in total variation to Poisson laws of means $\lambda,c\lambda$. Individual count probabilities converge and bounded means control the tails. Put $k=\lceil\lambda(1-c)/\log(1/c)\rceil$. The Poisson likelihood ratio crosses one at this count. Hence the optimal risk tends to
$$
 R_c(\lambda)=\tfrac12\{\Pr_{\lambda}(K<k)+\Pr_{c\lambda}(K\ge k)\}.
$$
This function decreases continuously from $1/2$ to zero. At fixed $k$ its derivative is $(-\Pr_{\lambda}(K=k-1)+c\Pr_{c\lambda}(K=k-1))/2$, strictly negative within each threshold interval. Likelihood ties give continuity at integer thresholds. Concentration around the two distinct means gives the limit zero. Let $R_c(\lambda_c)=0.05$. Bracketing by fixed points on either side of $\lambda_c$ and using monotonicity of optimal risk with sample size gives $n_{\min}p_r\to\lambda_c$.

| Limiting ratio $c$ | Interval for $\lambda_c$ | Clicks $k$ needed to choose $m_r$ |
|---|---|---:|
| $v$ | $(7.5435,7.5436)$ | 4 |
| $v^2$ | $(3.9716,3.9717)$ | 2 |
| $v^4$ | $(2.3228,2.3230)$ | 1 |

Check each endpoint with $\Pr_\lambda(K<k)=e^{-\lambda}\sum_{a=0}^{k-1}\lambda^a/a!$. These are asymptotic constants scaled by $p_r$. For instance the full spectrum with overlap delay takes about $7.5435/p_r$ records at risk $5\%$, compared with $\log10/p_r$ for the zero-delay reference.

<a id="mirror-hurwitz-pell-full-spectrum-sample-bracket"></a>

**How can the full-spectrum sample requirement be certified at a small squared delay?** `ARGUED` For the [Pell midpoint dark-port experiment](#mirror-hurwitz-pell-zero-dark-samples), write $Y=ZM$ for the complete spectrum and $p=(1-M)/2$. Take $S=1/8$ and use the [explicit equation before the first prime](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm) on $0<s<S$. Write $V(x)=Y(x)-\tfrac12\sinh x\log x$. Then $V(0)=Z$ and $V''-V=f$ with
$$
 f(x)=-2\cosh(x/2)+\frac{e^{x/2}}{2\sinh x}
             -\frac{\cosh x}{x}+\frac{\sinh x}{2x^2}.
$$
On $(0,S]$ one has $-2<f<-3/2$. To bound the regular terms, first cancel $1/(2x)$, then use $x\le\sinh x\le x\cosh S$, $0\le\sinh x-x\le x^3\cosh S/6$, $0\le\cosh x-1\le x^2\cosh S/2$, and $x/2\le e^{x/2}-1\le x e^{S/2}/2$.

Put $r=\sinh s/\sinh S$ and $J=1-\cosh s+r(\cosh S-1)$. The zero-boundary Green kernel $G(s,x)$ of $-\partial_x^2+1$ on this interval is nonnegative and integrates in $x$ to $J$, since $J$ vanishes at both ends and $-J''+J=1$. Expressing the solution as the homogeneous interpolation of its boundary values minus $\int Gf$ yields
$$
 p(s)=\frac J2+rp(S)+
 \frac{\tfrac12\sinh s\log(S/s)+E}{2Z},
 \qquad -2J\le E=\int_0^S G(s,x)f(x)\,dx\le-3J/2 .
$$
One spectral calibration suffices at $S$. Use $Z_n,P_n(S)$ from the first 10142 positive ordinates and $Z<0.04614$. The omitted dark numerator lies in $[0,Z-Z_n]$, so $P_n(S)/0.04614\le p(S)\le1-(Z_n-P_n(S))/0.04614$. Outward rounding gives $0.59428546<p(S)<0.60015014$. [Complete mass bound](#mirror-native-paired-heights-at-log-four)

`CERT` With squared delay $s=1/(4D_r^2)$ and equal-prior risk $5\%$, insert $\inf Z_n\le Z\le0.04614$ into the displayed bounds. Convert probabilities to sample budgets using $\lceil\log10/[-\log(1-p)]\rceil$. For $D_r=17,99,577$ the full-spectrum minimum record counts belong respectively to the closed intervals $[85,87]$, $[1801,1824]$ and $[44231,44724]$. At $D_r=99$ the dark probability lies in $(0.00126161,0.00127822)$. The same finite catalogue normalized on its own requires 32,075 trials at that denominator. The interval calculation uses both the spectral mass and the explicit equation. It applies to a detector independently sampling the stated zero law.

<a id="mirror-native-register-axis-ambiguity"></a>

**Does adding the exponents of each of the six address primes determine whether its axis returns after three steps?** `MODEL` Use the §38.18 squarefree address $N\mid30030$ for each selected bilateral rotor. Read the three unoriented axes of $i,j,k$. The right factor induces one of two opposite three-cycles on these axes. Write $\chi(N)=(N\mid71)$ for the Legendre symbol modulo 71. Its values on the address primes $2,3,5,7,11,13$ are $+,+,+,-,-,-$, respectively. For right-trigram signs $\beta_l$ this gives $\chi(N)=-\beta_1\beta_2\beta_3$. Direct conjugation of $i$ takes it to the $j$ axis precisely when $\beta_1\beta_2\beta_3=1$. After choosing which three-cycle to call positive, the steps are thus $\chi(N)$ up to a common sign. The final axis returns exactly when their sum vanishes modulo three.

`ARGUED` Compare the addresses in chronological order $(1,462,1)$ and $(14,33,1)$. Each address has the same left and right trigram, so the signed starting station $1$ stays fixed throughout. Both address products are $462$, giving identical aggregate exponents in all six prime registers. The first word has characters $(+,+,+)$ and conjugation takes $i$ to $-i$. The second has characters $(-,-,+)$ and takes $i$ to $j$. Only the first returns to $[i]$. There is no return at depth one. At depth two the axis returns precisely for opposite characters, which the character of the address product determines. Therefore three is the smallest fixed depth at which equal aggregate ledgers can mask different returns. This comparison uses the rotor actions of selected addresses. Running a first-divisible-fraction priority program additionally depends on the input registers.

<a id="mirror-rational-quarter-midpoint-criterion"></a>

**For two arbitrary rational unit endpoints, when is an exact rational two-quadrant path possible?** `ARGUED` Given $p,q\in S^3(\mathbb Q)$, write $c=\langle p,q\rangle=A/B$ in lowest terms with $B>0$. For $|c|<1$, a rational unit midpoint of two great-circle quadrants exists exactly when every prime congruent to three modulo four occurs with even exponent in the positive integer $B^2-A^2$.

Left multiplication by $\bar p$ preserves rational coordinates, norms and inner products. It takes the endpoints to $1$ and $(c,v)$ with $v\in\mathbb Q^3$ satisfying $|v|^2=1-c^2$. A midpoint is now a rational unit vector perpendicular to $v$. If such a vector $m$ exists, a rational orthogonal reflection can take $m$ to $e_3$. The image of $v$ lies in the coordinate plane, so $1-c^2$ is a sum of two rational squares. Conversely, given $a^2+b^2=1-c^2$, reflect $(a,b,0)$ to $v$. The same reflection takes $e_3$ to the required midpoint. For equal-length rational vectors $u,v$ the reflection is $z\mapsto z-2\langle z,u-v\rangle(u-v)/|u-v|^2$, with the identity used when they coincide.

Finally $1-c^2=(B^2-A^2)/B^2$. If this is a sum of two rational squares, clearing denominators expresses a square multiple of $B^2-A^2$ as a sum of integer squares. A square multiple preserves the parity of every prime exponent. The [frozen classification of natural sums of two squares](lean:D5/S3/PrimeForms/SumTwoSquaresClassification.eq_sq_add_sq_iff_even_factorization) now gives the criterion and supplies the two-square representation in the converse direction. When $q=\pm p$, the quaternion product $p\,i$ is an immediate choice of midpoint. For $c=1/2$ the odd exponent of three gives the [native hub obstruction](#mirror-hurwitz-hub-midpoint-rationality). For $p=1,\ q=(2+i+2j)/3$ one has $B^2-A^2=5$ and $k$ is a rational unit midpoint.

<a id="mirror-native-quarter-midpoint-census"></a>

**Which native endpoints of §38.18 can be joined by two rational great-circle quadrants?** `ARGUED` Let $p,q$ belong to the 24 signed Hurwitz units. Left multiplication by $\bar p$ reduces the problem to endpoints $1,\bar p q$. For relative endpoint $\pm1$ there are six native midpoints, both signs of each imaginary coordinate axis. For a signed imaginary coordinate axis, there are four, both signs of the other two axes. The remaining 16 half-integral units are excluded by the [parity proof for the hub](#mirror-hurwitz-hub-midpoint-rationality), which is preserved by coordinate sign changes. Thus $24\cdot8=192$ of the $24^2=576$ ordered endpoint pairs allow a rational unit midpoint. On endpoint rays the count is $48$ of $12^2=144$.

`CERT` The 64 single addresses weight their endpoints differently. At $p=1$, eight output $1$, four output each signed imaginary axis, three output each unit with real part $+1/2$, and one outputs each unit with real part $-1/2$. Thus 32 single addresses have endpoints that can be connected by two rational quadrants. To reproduce the count, set $u_s=(1+s_1i+s_2j+s_3k)/2$ and tally the four doubled coordinates of $u_s p\bar u_t$ over the eight choices for each sign triple. The relative one-step distribution is the same for every native start because conjugation by a native unit permutes the eight one-sided factors.

Among two independently uniform addresses, 24 first steps trace a quadrant and 24 second steps do likewise, for $576$ of the $4096$ ordered words, a fraction $9/64$. Each allowed geometric midpoint and endpoint combination has $4\cdot4=16$ words. There are 96 words returning to $p$, 96 ending at $-p$, and 64 for each of the six orthogonal native endpoints. In these last $384$ words the incoming and outgoing tangents are also perpendicular at the midpoint, since their inner product is $-\langle p,q\rangle$.

<a id="mirror-rational-quarter-path-denominator"></a>

**If two rational endpoints have no exact rational two-quadrant path, can more quadrants always connect them?** `ARGUED` Require every station to be a rational unit spinor and every adjacent pair to have zero real inner product. For a step $x\to y$ the relative spinor $\bar x y$ is a rational pure imaginary unit. In reduced form its three squared numerators sum to the squared denominator. An even denominator would force all three numerators to be even modulo four, so the reduced denominator is odd. Along any finite path from $p$ to $q$, the relative spinors multiply in order to $\bar p q$. Quaternion multiplication has integer coefficients, and a product of odd denominators remains odd after reduction.

Starting at $1$, no finite path of this kind reaches $H=(1+i+j+k)/2$. This obstruction coexists with the [real circle of midpoints](#mirror-hurwitz-hub-midpoint-rationality) and rational approximations. Other pairs become exactly reachable with one extra step. Set $u=(3+4i)/5,\ w=(1+2j+2k)/3$. Their inner product is $1/5$, ruling out one quadrant. By the [two-square criterion](#mirror-rational-quarter-midpoint-criterion), two quadrants are also impossible because three has odd exponent in $5^2-1=24$. All three legs of $u\to j\to i\to w$ have exactly orthogonal adjacent endpoints. Thus the minimum number of rational quadrants for this pair is three.

<a id="mirror-hurwitz-hub-station-error"></a>

**How accurately must the endpoint direction be calibrated to detect the rational quadrant obstruction?** `MODEL` Fix the start at $1$ and nominal endpoint at $H=(1+i+j+k)/2$. Restrict midpoints to [rational pure units of denominator at most $B$](#mirror-hurwitz-hub-midpoint-height). For fixed $m$, the least angle through which the endpoint must move to a unit $H'$ perpendicular to $m$ is $\arcsin|\langle m,H\rangle|$. This is the spherical distance from $H$ to the unit section in $m^\perp$. Normalizing $H-\langle m,H\rangle m$ gives the closest real unit endpoint.

`ARGUED` Since $|\langle m,H\rangle|\ge1/(2B)$, an angular error smaller than $\delta_B=\arcsin(1/(2B))$ excludes every allowed midpoint. For a Pell denominator $B=3,17,99,\ldots$ the constructed midpoint has overlap exactly $1/(2B)$. With real unit endpoints, a shift of exactly $\delta_B$ therefore suffices to give two exact quadrants.

Requiring the actual endpoint to be a rational unit changes the boundary case. At these Pell denominators, attainment at the critical angle requires a projection normalization factor $2B/\sqrt{4B^2-1}$. The integer $4B^2-1$ lies strictly between consecutive squares $(2B-1)^2$ and $(2B)^2$, so normalizing the nonzero rational projection gives an irrational coordinate. The section $S^3\cap m^\perp$ contains the rational point $1$. A rational line through that point in the hyperplane has a rational second intersection with the sphere, and approximating real lines by rational ones shows density of rational points in the section. Thus at a Pell denominator an angular tolerance strictly larger than $\delta_B$ admits a rational endpoint within calibration.

<a id="mirror-two-leg-joint-denominator-bound"></a>

**Can sharing the orthogonality error between the two legs improve the bound at a fixed denominator height?** `MODEL` Keep endpoints $1,H=(1+i+j+k)/2$ and take a reduced rational unit midpoint $m=(W+Xi+Yj+Zk)/D$. Measure the larger absolute endpoint overlap of the two legs,

$$
E(m)=\max\left\{\frac{|W|}{D},\frac{|W+X+Y+Z|}{2D}\right\}.
$$

`ARGUED` The four squares sum to $D^2$. For odd $D$ the numerator sum is odd, forcing $E(m)\ge1/(2D)$. For even $D$, reduction modulo four and primitivity force all four numerators to be odd. Reduction modulo eight then shows $D$ is twice an odd number. Since $|W|\ge1$, this gives $E(m)\ge1/D$.

Both bounds are attained infinitely often. Let $D_0^2-2X^2=1$ come from the [pure midpoint family](#mirror-hurwitz-hub-midpoint-height), with $D_0$ odd. At denominator $D_0$ choose $m=(Xi-Xj+k)/D_0$. The first leg is exactly orthogonal and the second overlap is $1/(2D_0)$. The Euclidean reflection with normal $1-H$ interchanges the endpoints and takes this example to

$$
m'=\frac{1+(2X-1)i-(2X+1)j+k}{2D_0}.
$$

The second leg is now exactly orthogonal and the first overlap is $1/(2D_0)$. A numerator of one ensures the new denominator $2D_0$ is reduced. This reflection has determinant $-1$, while native bilateral gates have determinant $+1$. To carry the particular pure midpoint $m$ to $m'$, a single legal address $x\mapsto\bar H x\bar H$ suffices. Direct expansion on pure imaginary $x$ gives the same image as the reflection. The address takes $1$ to $-H$ and $H$ to $\bar H$.

<a id="mirror-rational-quarter-path-three-classes"></a>

**Is there a label at every starting station that must survive every rational quadrant?** `ARGUED` Let $\mathbb Z_{(2)}$ be the rationals writable with odd denominators. The unit quaternions with all coordinates in $\mathbb Z_{(2)}$ form a subgroup $K$ of $S^3(\mathbb Q)$. Multiplication and inversion by conjugation preserve this property. The [relative spinor of every rational quadrant](#mirror-rational-quarter-path-denominator) belongs to $K$.

Set $H=(1+i+j+k)/2$. Conjugation by $H$ cycles the three imaginary coordinates and preserves $K$. If a rational unit $x$ has even reduced denominator, the square residues modulo four and eight show that the denominator is twice an odd number and all four numerators are odd. Thus $2x=(a,b,c,d)$ has four odd coordinates in $\mathbb Z_{(2)}$. Compute residues modulo four using the inverse of each odd denominator. The scalar parts of $\bar H x$ and $H x$ are respectively

$$
\frac{a+b+c+d}{4},\qquad \frac{a-b-c-d}{4}.
$$

Both numerators are even and their sum is $2a\equiv2\bmod4$, so exactly one is divisible by four. Within each product the other coordinate numerators agree with its scalar numerator up to sign modulo four. The corresponding sign sums either differ in an even number of positions or do so after an overall sign change. Consequently exactly one of $\bar Hx,Hx$ lies in $K$. Since $H^3=-1\in K$ and $H,H^2\notin K$, there are three distinct cosets $K,HK,H^2K$. The element $H$ normalizes $K$, and the three cosets exhaust the group, so $K$ is normal with cyclic quotient of order three.

The relative spinor of each step belongs to $K$, so its coset label stays fixed along any path of rational quadrants. Among the 24 native units each class has eight elements. The relative spinor of a pair in one class then lies in the quaternion group of order eight, and at most two native quadrants connect them. For general rational units the argument gives equality of labels as a necessary condition.

<a id="mirror-hub-two-paths-same-transport"></a>

**Can a traveling clock distinguish two routes when the endpoints and the entire directional transport already agree?** `MODEL` On the unit round $S^3$ fix $p=1,\ q=H=(1+i+j+k)/2$. Use either $m=i$ or $m'=-(i+2j+2k)/3$ as midpoint and follow the shorter great-circle arc on each leg. Both first legs are quadrants. The second-leg endpoint overlaps are $1/2$ and $-5/6$, giving respective total lengths $L=\pi/2+\pi/3$ and $L'=\pi/2+\arccos(-5/6)$.

`ARGUED` For nonantipodal $x,y$, round parallel transport is $P_{xy}(v)=v-\langle v,y\rangle(x+y)/(1+\langle x,y\rangle)$ for $v\perp x$. Applying this formula first to the incoming and then to the outgoing leg gives the same matrix for both midpoints on the initial tangent basis $i,j,k$. In ambient coordinates ordered as $1,i,j,k$ its three columns are

$$
\frac16
\begin{pmatrix}
-5 &-1 &-1\\
3 &-3 &-3\\
1 &5 &-1\\
1 &-1 &5
\end{pmatrix}.
$$

Thus even a full frame carried from start to finish has the same transport on both routes. For a timing experiment choose the static product spacetime $dt^2-ds_{S^3}^2$. Prescribe common departure and reunion times with total laboratory duration $T>L'$, and traverse each route at its own constant spatial speed, allowing an instantaneous change of direction at the corner. The clocks accumulate $\sqrt{T^2-L^2}$ and $\sqrt{T^2-(L')^2}$ respectively, with the smaller reading on the longer route. This clock difference uses the specified metric, itinerary and speed protocol.

<a id="mirror-rational-quarter-components"></a>

**Does a common label guarantee a finite path of rational quadrants between two stations?** `ARGUED` Yes. The [three labels](#mirror-rational-quarter-path-three-classes) give the connected components when stations range over all signed rational unit quaternions. Write $G=S^3(\mathbb Q)$ and let $N$ be the subgroup generated by rational pure units. Starting at $1$, right multiplication by these generators gives exactly the stations reachable in finitely many quadrants, since $\langle p,q\rangle=\operatorname{Re}(p^{-1}q)$. Conjugation preserves real part and norm, so $N$ is normal. It contains $i$ and $j$ and is noncentral.

Let $G_2$ be the norm-one Hamilton group over $\mathbb Q_2$. Apply Margulis's normal subgroup theorem with the full group $G$ as its finite-index subgroup. The sole finite ramified prime is $2$. An isotropic four-square vector over $\mathbb Q_2$ could be scaled to integral coordinates including an odd one. Reduction modulo four would force all four odd, giving a sum of four modulo eight. At an odd prime $\ell$, the squares and the residues $-1-y^2$ each occupy $(\ell+1)/2$ classes and must intersect. A solution of $x^2+y^2=-1$ modulo $\ell$ has a nonzero partial derivative, so Hensel lifting supplies an isotropic vector and the algebra splits. Margulis's theorem therefore gives $N=G\cap W$ for an open subgroup $W$ of $G_2$. An open subgroup is closed, hence $N=G\cap\overline N$, with closure in $G_2$. [Margulis, Theorem 1](https://www.mathnet.ru/eng/dan43603)

To compute the closure, let $K_2$ be the norm-one subgroup with all four coordinates in $\mathbb Z_2$. Rational pure units have odd denominators, so $\overline N\subset K_2$. Any $x\in K_2$ has exactly one odd coordinate modulo four. Left multiplication by an element of $\{\pm1,\pm i,\pm j,\pm k\}\subset N$ can move it to the scalar position and make it $1\bmod4$. Reduction of the norm modulo eight leaves either zero or two imaginary coordinates equal to $2\bmod4$. The identity, $((i+2j+2k)/3)i$, and the conjugates of the latter by $H,H^2$ realize all four patterns. Thus $N$ reaches every residue of $K_2$ modulo four.

Given an approximation modulo $2^r$ for $r\ge2$, put $t=2^{r-1}$. For $e=i,j,k$ take

$$
C_e=\frac{1-t^2+2te}{1+t^2}\equiv 1+2^r e\pmod{2^{r+1}}.
$$

For a coordinate unit $f$ perpendicular to $e$, the element $f^{-1}C_e$ is pure of norm one, so $C_e\in N$. A residual factor $1+2^rz$ of norm one satisfies $\operatorname{Re}z=-2^{r-1}\lVert z\rVert^2$. Its next scalar bit is fixed, and products of the three $C_e$ correct any choice of the next imaginary bits. Induction gives $\overline N=K_2$. Intersecting with $G$ gives $N=G\cap K_2=K$. Thus equal labels imply a finite rational quadrant path. The successive approximations determine the closure, while the passage to a finite path also uses the normal subgroup theorem. This proof gives no upper bound on path length.

<a id="mirror-hub-full-transport-mates"></a>

**How many intermediate stations are compatible with the transport of the entire frame?** `ARGUED` In the [equal-transport experiment](#mirror-hub-two-paths-same-transport), fix $p=1$ and $q=H=1/2+h$, with $h=(i+j+k)/2$, and take the shorter great-circle arc on each leg. Write a pure rational unit station as $m=(4t/3)h+v$, where $t=m\cdot h$ and $v\perp h$. Append the common direct return from $q$ to $p$ to get a rotation $U$ on $T_pS^3$. In the ordered basis $i,j,k$, applying the preceding arc transport formula along the three edges gives the Cayley vector

$$
w=\frac{m\times h}{3/2+t},\qquad
U=(I+[w]_\times)(I-[w]_\times)^{-1},\qquad [w]_\times a=w\times a.
$$

Thus the full oriented transport determines $w$. Put $u=1+t>0$. Then $\lVert w\rVert^2=-1+3u/(u+1/2)^2$. Equal vectors have equal squared lengths, giving $u'=u$ or $uu'=1/4$. Once $u$ is known, $v=(4/3)(u+1/2)(h\times w)$ is unique. The other candidate station is therefore

$$
u'=\frac1{4u},\qquad v'=\frac v{2u},\qquad
m'=\frac{4(u'-1)}3 h+v'.
$$

The map preserves rationality. The identity $3/4-(u'-1)^2=(3/4-(u-1)^2)/(4u^2)$ gives unit norm for $m'$, and $u'+1/2=(u+1/2)/(2u)$ gives the same vector $w$. Applying the map twice restores $m$. Every attainable transport therefore has exactly two rational stations except on the fixed latitude $t=-1/2$, where it has one. The two real unit stations parallel to $h$ have coordinates involving $1/\sqrt3$ and lie outside the rational model.

The [Pell paths](#mirror-hurwitz-hub-midpoint-height) give a timing distinction. A route with $t=1/(2D)$ has a partner with $t'=-(3D+2)/(2(2D+1))$. As $D$ grows, the second leg of the first route approaches a quadrant, while its partner's second leg approaches $\arccos(-3/4)$, about $138.6^\circ$. Each pair transports the whole frame identically. A signed endpoint-overlap reading on the second leg or a calibrated arc-length reading distinguishes the routes.

<a id="mirror-quarter-native-bridge-observation"></a>

**During a fixed travel time, does recording the quadrant component halfway through change the reunion probability?** `MODEL` Lift the [three-mode coherent junction](#mirror-native-three-axis-coherent-cut) to a shell on which the bilateral gates execute. Take the 24 signed Hurwitz units as orthogonal quantum basis states, storing station $x$ as $2x$ in the integer register. Let $A$ connect stations whose real inner product vanishes. Its edges stay inside the [three quadrant components](#mirror-rational-quarter-path-three-classes). In the six-prime encoding of §38.18, address $1001=7\cdot11\cdot13$ has rotor pair $(\bar H,H)$ and address $30=2\cdot3\cdot5$ gives its inverse. The former acts on the normalized stations by $Vx=\bar Hx\bar H$, with $H=(1+i+j+k)/2$. Intermediate and final rotor products on doubled stations have integral coordinates because the Hurwitz units are closed under multiplication. Since $V^3=I$ and each application advances the component label by one, the 24 sites form eight three-cycles.

Choose a Hamiltonian $\mathsf H=aA+b(V+V^{-1})$ with real $a,b$ and $\hbar=1$. These hopping amplitudes and the detector specify a finite path sum. Start with any state supported in one component. Each class has eight modes. The adjacency $A$ preserves the components and commutes with the isometry $V$, so its evolution leaves component probabilities invariant. Write $B=V+V^{-1}$. Since $B^2=B+2I$, the coefficient of $I$ in $e^{-ibtB}$ is $(e^{-2ibt}+2e^{ibt})/3$, and the coefficients of $V,V^{-1}$ are both $(e^{-2ibt}-e^{ibt})/3$. The three images occupy different components. Each of the other components receives probability $c(t)=4\sin^2(3bt/2)/9$, and the starting component receives $1-2c(t)$, independently of the internal preparation.

`ARGUED` For $b\ne0$ read the component at $T=2\pi/(3|b|)$. With only the terminal detector the return probability is one. Add a projective component measurement at $T/2$ and discard its outcome. The halfway probabilities are $(1,4,4)/9$ in starting-component-first order. Every conditional state is supported in a single component, so the same transition law applies to the second half. The final return probability is $(1^2+4^2+4^2)/81=11/27$, and the others are $8/27$ each. More generally, over any total time $s$, measure after each of $n$ equal intervals, giving $n-1$ intermediate records and one final readout. The final return probability is

$$
P_n(s)=\frac{1+2\big[(1+2\cos(3bs/n))/3\big]^n}{3}.
$$

The single-interval transition matrix has eigenvalue one on constant vectors and $(1+2\cos(3bs/n))/3$ on the zero-sum subspace. At fixed $s$ this gives $1-P_n(s)=2b^2s^2/n+O(n^{-2})$. Observation here means a projective component record. It can preserve coherence among the eight stations within a component. The terminal fraction $11/27$ alone is also compatible with [other mechanisms of coherence loss](#mirror-native-three-axis-record-tomography).

<a id="mirror-quarter-native-zero-clock-three-returns"></a>

**Can a single time setting distinguish an intermediate observation from an ordinate redraw?** `MODEL` In the [bilateral gate component experiment](#mirror-quarter-native-bridge-observation), calibrate two equal durations $t$ and hopping amplitude $b=\gamma$. Draw from the width-one signed Poisson zero law independently on each trial and independently of the initial state and component measurement, keeping the preparation mechanism fixed. Write $F(u)=\mathbb E\cos(u\gamma)$, with total weight $2/((1+\gamma^2)Z)$ for each positive ordinate and its negative partner, counting multiplicities. The frozen classical RH declaration places the nontrivial zeros at real part $1/2$. The ordinates are their actual imaginary parts. Using an ordinate as a hopping amplitude is an additional preparation. Record whether the final component equals the initial one. [Frozen declaration](https://github.com/the-omega-institute/trureturing/blob/ff409e59b8acf5f6afc39e42e69426c07693a0bf/D5/S3/Zeros/GRH.lean#L18)

Put $f=F(3t),g=F(6t)$. Keeping one draw across both intervals and observing only at the end gives return probability $P_0=(5+4g)/9$. With a projective component measurement halfway through and its result discarded, each interval has transition eigenvalue $\lambda=(1+2\cos(3\gamma t))/3$ on the zero-sum subspace. Retaining the same ordinate gives $P_1=(1+2\mathbb E\lambda^2)/3$. Independently redrawing the second ordinate gives $P_2=(1+2(\mathbb E\lambda)^2)/3$. Consequently
$$
 P_0-P_1=\frac8{27}(g-f),\qquad
 P_1-P_2=\frac8{27}\operatorname{Var}(\cos(3\gamma t)).
$$
The second difference measures spectral correlation across the two projected intervals. The first compares the effect of a component measurement for a retained spectral draw. Its sign depends on the duration.

`CERT` Set $t=\log(2)/3$. Enclose the [first 10142 tabulated positive heights](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/) within $3\cdot10^{-9}$ of their entries and sum $Z_n=\sum w_\gamma$, $S_n(u)=\sum w_\gamma\cos(u\gamma)$ with $w_\gamma=2/(1+\gamma^2)$. At each of the two arguments the omitted numerator has magnitude at most $0.04614-\inf Z_n$. Divide the resulting numerator intervals by $Z\in[\inf Z_n,0.04614]$ and substitute in the return probabilities to obtain
$$
 0.53241<P_0<0.53777,\quad 0.43449<P_1<0.44042,\quad 0.33742<P_2<0.33846.
$$
At this one time setting, every pair of population return intervals is separated by more than $0.09198$. If the observed frequency differs from its true probability by less than $0.0459$, choosing the nearest interval identifies the preparation. Under ideal projection and independent repetitions, 880 return bits suffice for error probability below $5\%$, since $2\exp(-2\cdot880\cdot0.0459^2)<0.05$. This is a sufficient sample budget. [Complete spectral mass bound](#mirror-native-paired-heights-at-log-four)

<a id="mirror-quarter-bridge-mixture-two-times"></a>

**How can terminal-component returns estimate the fractions of all three preparations?** `MODEL` In each trial choose one of the [three preparations](#mirror-quarter-native-zero-clock-three-returns) with fixed probabilities $(w_0,w_1,w_2)$. In order these are terminal observation with a retained ordinate, midpoint projection with retention, and midpoint projection with a redraw. Use the same fractions at both durations and the preceding conditional calibrations for spectral draws and projections. For half-duration $t_q=\log(q)/3$ put $f=F(\log q),g=F(\log(q^2))$. The three pure terminal return rates are
$$
 P_{0q}=(5+4g)/9,\quad P_{1q}=(15+8f+4g)/27,\quad P_{2q}=(9+2(1+2f)^2)/27 .
$$
At one duration the reading leaves a free direction in the interior of the two-dimensional weight simplex. At two durations set $a_q=P_{0q}-P_{2q}$, $b_q=P_{1q}-P_{2q}$ and subtract the redraw reference from each measured return rate $y_q$ to obtain $z_q=y_q-P_{2q}$. Write the two rows $(a_q,b_q)$ as $(a,b),(c,d)$ and the corresponding centered readings as $z,z'$. For $D=ad-bc\ne0$ the inverse is
$$
 \widehat w_0=(dz-bz')/D,\quad \widehat w_1=(az'-cz)/D,\quad
 \widehat w_2=1-\widehat w_0-\widehat w_1.
$$
With exact spectral calibration and absolute error at most $\delta$ in each return rate, every weight has error at most $K\delta$. The exact maximum-norm gain of this linear error map is $K=\max\{|d|+|b|,|c|+|a|,|c-d|+|a-b|\}/|D|$, including the third weight obtained by normalization.

`CERT` Fix the first setting at $q=2$. For the complete width-one spectrum, choosing $q=3$ for the second row gives $-0.00772<D<-0.00296$ and $54.24<K<150.04$. Choosing $q=121=11^2$ gives second-row pure return rates in $(0.47437,0.48007)$, $(0.59452,0.60031)$ and $(0.48814,0.49382)$, respectively, with $0.02074<D<0.02402$ and $K<10.88$. Both settings independently sample the same mechanism mixture. The first duration separates the three pure mechanisms, and the second supplies the extra row needed to identify their fractions.

For replication, use the first 10142 positive heights with radius $3\cdot10^{-9}$ in the cosine numerators of $F$ and apply the preceding omitted-mass bound to each numerator. Evaluate $a_q=(4+12g-8f-8f^2)/27$, $b_q=(4+4g-8f^2)/27$ and $a_q-b_q=8(g-f)/27$ directly before enclosing the determinant and $K$. If only this prefix normalized on itself is used to calibrate the $(2,121)$ templates, its inverse gain is below $9.765$. Enclosing the differences between all six prefix and full-spectrum pure probabilities gives an absolute discrepancy below $0.00331$ for each. Nonnegative mixing carries that same bound to each return rate. Using the prefix inverse on full-spectrum data therefore gives weight errors at most $9.765(\delta+0.00331)$. The first term accounts for measurement error and the second for the finite calibration table. [Height table and full-spectrum tail bound](#mirror-quarter-native-zero-clock-three-returns)

<a id="mirror-native-bridge-signed-revival"></a>

**Can the endpoint distinguish two evolutions that agree on every sequence of component records?** `MODEL` Compare two actions on the [24 signed stations](#mirror-quarter-native-bridge-observation). The bilateral gate $Vx=\bar Hx\bar H$ satisfies $V^3=I$. Left multiplication $Sx=Hx$ satisfies $S^3=P$, where $P|x\rangle=|-x\rangle$ interchanges antipodes. Both advance the component label by one. For $Z=V,S$ choose the Hamiltonian $aA+b(Z+Z^{-1})$. Start within one component and initially allow only projective component readings.

`ARGUED` The antipode $P$ commutes with the component projections and both evolutions. On its even subspace, $S$ satisfies the same three-cycle identity as $V$. On the odd subspace, use $-S$, whose cube is again $I$, reversing the sign of the coupling $b$. Each component probability depends on $\sin^2(3bt/2)$ and component detection makes the cross terms between parity sectors vanish from the probabilities. Conditional on any recorded label the new state is again supported in one component. Thus the two evolutions agree on the joint distribution of component records at every prescribed sequence of reading times.

Now resolve the signed station at the endpoint. Take $a=0$, $b>0$, and evolve coherently for $\tau=2\pi/(3b)$. Set $\Pi_\pm=(I\pm P)/2$ and $\omega=e^{2\pi i/3}$. The bilateral gate evolves as $\omega I$, whereas left multiplication evolves as $\omega\Pi_++\bar\omega\Pi_-$. With input $|1\rangle$ the probability at $|-1\rangle$ is zero in the former experiment and $|\omega-\bar\omega|^2/4=3/4$ in the latter. The optimal one-use error with equal priors is $(2-\sqrt3)/4$. Indeed, the least possible absolute output overlap is $1/2$, attained by equal weights in the parity sectors, followed by the binary pure-state Helstrom measurement.

Two parallel uses can distinguish the evolutions perfectly. Write $|\pm\rangle=(|1\rangle\pm|-1\rangle)/\sqrt2$ and prepare $(|++\rangle+|+-\rangle+|--\rangle)/\sqrt3$. Both probes are localized in the same initial component. Up to a common phase, the relative phases on the three terms are $1,\omega,\omega^2$, so the output states are orthogonal. This test preserves coherence between antipodes and uses a joint terminal measurement.

<a id="mirror-quarter-zero-clock-frequent-observation"></a>

**With increasingly frequent component readings at fixed duration, do both zero clocks return to the starting component?** `MODEL` Use the [bilateral gate and zero clock](#mirror-quarter-native-zero-clock-three-returns) for a total duration $s\ne0$. Divide it into $n$ equal intervals and projectively read the component after each. Assign each positive ordinate and its negative partner combined probability $2/[Z(1+\gamma^2)]$, counting multiplicity, with $Z$ the sum of the unnormalized pair weights. Write $\lambda(x)=(1+2\cos x)/3$. For a given ordinate the transition matrix has eigenvalue $\lambda(3s\gamma/n)$ on the zero-sum subspace. Retaining one draw throughout and drawing independently on each interval give respective return probabilities

$$
P_{\rm keep}=\tfrac13+\tfrac23\mathbb E[\lambda(3s\gamma/n)^n],\qquad
P_{\rm draw}=\tfrac13+\tfrac23[\mathbb E\lambda(3s\gamma/n)]^n.
$$

`ARGUED` For the complete spectrum, retaining the ordinate gives $P_{\rm keep}\to1$, while independent redraws give $P_{\rm draw}\to1/3$. At fixed $s$ the rates are
$$
1-P_{\rm keep}\sim\frac{|s|}{Z\sqrt{3\pi}}\frac{\log n}{\sqrt n},
\qquad P_{\rm draw}-\tfrac13=n^{-|s|/Z+o(1)}.
$$

For the first formula set $L=\sqrt n$. The [positive ordinate count](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp) gives $N(T)\sim T\log T/(2\pi)$. On compact intervals $0<\varepsilon\le y\le R$, the measures $(L/\log L)\Pr(|\gamma|/L\in dy)$ converge weakly to $dy/(\pi Z y^2)$. At $y=|\gamma|/L$ the kernel $1-\lambda(3sy/L)^n$ converges locally uniformly to $1-e^{-3s^2y^2}$. The difference-of-powers identity and $|\lambda|\le1$ bound it globally by $\min(2,3s^2y^2)$. Partial summation with the same count bounds its two scaled tails by $O_s(\varepsilon)$ and $O((1+\log R)/R)$ respectively. Passing to the limit and using $\int_0^\infty(1-e^{-3s^2y^2})\,dy/y^2=|s|\sqrt{3\pi}$ gives the first rate. For independent draws, the same count applied to the central cosine kernel gives $1-\mathbb E\cos(u\gamma)\sim |u|\log(1/|u|)/(2Z)$, using $\int_0^\infty(1-\cos y)\,dy/y^2=\pi/2$. Substitute $u=3s/n$ and take the $n$th power. The measurement protocol is common to both experiments. Their different limits arise from the correlation of the ordinate across intervals.

<a id="mirror-quarter-zero-clock-memory-scale"></a>

**As readings become more frequent, for how many intervals must the clock retain one zero draw to leave a trace at reunion?** `MODEL` Keep the [component detector at every interval](#mirror-quarter-zero-clock-frequent-observation), the complete paired spectrum, and the fixed nonzero total duration $s$. Use one ordinate for each block of $k$ intervals, independently redrawing between blocks, with $k\mid n$. Put $\theta_{n,k}=\mathbb E[\lambda(3s\gamma/n)^k]$. Multiplication of the $n/k$ block transfer matrices on the zero-sum subspace gives return probability $(1+2\theta_{n,k}^{\,n/k})/3$.

`ARGUED` Write $C_s=|s|\sqrt{3/\pi}/Z$. When $k/(\log n)^2$ tends to zero, a positive finite $v$, or infinity, the return probability tends respectively to
$$
\frac13,\qquad \frac{1+2e^{-C_s/\sqrt v}}3,\qquad 1 .
$$
At a common observation frequency and total travel time, changing how many intervals share the sampled ordinate suffices to produce these three limits.

For $k\to\infty$ take $L=n/\sqrt k$. Writing the ordinate as $Ly$ gives single-block kernel $1-\lambda(3sy/\sqrt k)^k$. It converges locally uniformly to $1-e^{-3s^2y^2}$ and is bounded by $\min(2,3s^2y^2)$. The scaled count and tail bounds in the preceding experiment give $1-\theta_{n,k}\sim C_s\log(L)/L$. This deficit tends to zero. Raising the eigenvalue to the $n/k$ power gives leading logarithm $-C_s\log(n/\sqrt k)/\sqrt k$. At the critical scale $\log(n/\sqrt k)\sim\log n$. For fixed $k=K$, let $S_K$ be the sum of $K$ independent uniform draws from $\{-1,0,1\}$. Then $\lambda(x)^K=\mathbb E\cos(xS_K)$. Substituting the central cosine cusp gives $1-\theta_{n,K}\sim3|s|\mathbb E|S_K|\log n/(2Zn)$. Since $\mathbb E|S_K|>0$, bounded block lengths also yield the first limit.

<a id="mirror-quarter-zero-clock-height-scale"></a>

**Why can an independently redrawn finite zero table and the full spectrum give different return probabilities?** `MODEL` In the [frequent component detector](#mirror-quarter-zero-clock-frequent-observation), draw independently on every interval from the pairs with $0<\gamma\le H$, normalizing by their own weight sum $Z_H$. Denote this expectation by $\mathbb E_H$ and put $m_{n,H}=\mathbb E_H\lambda(3s\gamma/n)$. The terminal return probability is $(1+2m_{n,H}^{\,n})/3$ at fixed total duration $s\ne0$.

`ARGUED` Increase both the number of readings $n$ and the height cutoff $H$. If $H\log H/n\to v$ for $0\le v\le\infty$, then
$$
P_{n,H}\ \longrightarrow\ \frac{1+2\exp[-3s^2 v/(\pi Z)]}{3}.
$$
The exponential factor vanishes at the infinite endpoint. The critical height is of order $n/\log n$. Holding a nonempty catalogue fixed gives return probability tending to one.

Indeed, $\gamma^2/(1+\gamma^2)=1-1/(1+\gamma^2)$ gives $\mathbb E_H\gamma^2=2N(H)/Z_H-1\sim H\log H/(\pi Z)$. When $H=o(n)$, the quadratic cosine expansion is uniform over the catalogue, so $n(1-m_{n,H})\sim3s^2\mathbb E_H\gamma^2/n$. This proves the finite-$v$ limits. If $H\log H/n\to\infty$, keep only nonnegative losses at heights below $h=\min(H,n/\sqrt{\log n})$. Here $h=o(n)$ and $h\log h/n\to\infty$, so this contribution alone forces $n(1-m_{n,H})\to\infty$. Also $m_{n,H}\to1$ by first keeping a fixed low-frequency catalogue and bounding the full spectral tail above it. Hence $m_{n,H}^{\,n}\to0$. The calculation assumes an independent redraw after every component projection and makes detector bandwidth and observation frequency separately adjustable in the experiment.

<a id="mirror-quarter-class-finite-resolution"></a>

**Can an angular reading of finite precision resolve the three rational quadrant components?** `ARGUED` Calibrate angles from $p=1$. In the [rational quadrant graph](#mirror-rational-quarter-components), $K$ consists of stations with odd reduced common denominator. Each of the other two classes has denominator $2\bmod4$. Suppose the endpoint height is at most $B\ge2$, and let $T$ be the largest integer at most $B$ equal to two modulo four. The least angular distance from $1$ to either other component is exactly
$$
\arccos(1-1/T).
$$
Indeed, for any such endpoint $q=(a,x,y,z)/D$ one has $a\le D-1$, hence $\langle1,q\rangle\le1-1/T$. For each $D\equiv2\bmod4$, the number $2D-1\equiv3\bmod8$ is the sum of three odd squares. Use these three coordinates in $q=(D-1,x,y,z)/D$. Its norm is one and the first coordinate guarantees the reduced denominator. Quaternion conjugation interchanges the two nontrivial classes while preserving the scalar part. Taking $D=T$ proves attainment in each class. At $B=14$, for instance, $(13,5,1,1)/14$ and its conjugate attain the bound. [Formal proof of the three-square representation](https://isa-afp.org/entries/Three_Squares.html)

Without a denominator bound the exact discrete label cannot be read by a continuous function of direction. In the stereographic chart $((1-\lVert t\rVert^2),2t)/(1+\lVert t\rVert^2)$ use rational triples $t=(2u,2v,2w)/m$ with odd positive $m$. Their images have odd common denominator. Such triples are dense in $\mathbb R^3$, so $K$ is dense in the real unit sphere. Left multiplication by $H$ or $H^2$ makes each other component dense as well. A real scalar that is constant on every rational quadrant edge and extends continuously to the real sphere is constant on a dense component, hence everywhere. An experiment comparing two uncertain directions must also account for the angular errors on both readings.

<a id="mirror-quarter-class-two-station-distance"></a>

**When both rational stations can move, how close can two different quadrant components come?** `ARGUED` Write $C_0=K,C_1=HK,C_2=H^2K$. Fix $j\ne k$ and prescribe odd parts $d,e$ for the two common denominators. The denominator equals its odd part in $C_0$ and twice its odd part in $C_1,C_2$. For $p\in C_j,q\in C_k$ the least squared chord is exactly $1/(de)$. Indeed, $r=\bar p q$ has nontrivial class, so its reduced denominator has precisely one factor of two and its odd part divides $de$. Thus $\operatorname{Re}r<1$ and $1-\operatorname{Re}r\ge1/(2de)$. The squared chord is twice this difference.

For attainment put $M=2de$ and choose odd $x,y,z$ with $x^2+y^2+z^2=2M-1$ as in the [fixed-station construction](#mirror-quarter-class-finite-resolution). Use $r=(M-1,x,y,z)/M$, conjugating if necessary to put it in $C_{k-j}$ with subscripts modulo three. In the Hurwitz order $R=\mathbb Z^4\cup(\mathbb Z+1/2)^4$ the quaternion $\alpha=de\,r$ has norm $N(\alpha)=(de)^2$. Every odd prime $\ell\mid de$ fails to divide $\alpha$ because its doubled scalar coordinate $M-1$ is coprime to $\ell$.

We can write $\alpha=\beta\delta$ in $R$ with $N(\beta)=d^2$ and $N(\delta)=e^2$. To see this, the order admits Euclidean division for its norm. Rounding four quotient coordinates to integers leaves squared error at most one, and equality means that the quotient itself lies on the half-integer lattice and can be taken exactly. For $\ell\mid N(a)$ with $a\notin\ell R$, the right ideal $aR+\ell R=gR$ gives a common left divisor with $N(g)\mid\ell^2$. If $N(g)=1$, a relation $au+\ell v=1$ contradicts reduction of its norms modulo $\ell$. If $N(g)=\ell^2$, then $\ell$ is $g$ times a unit and $a\in\ell R$. Hence $N(g)=\ell$. Strip a left divisor for each prime factor of $d^2$ with multiplicity. Divisibility of a remaining factor by the central $\ell$ would imply divisibility of $\alpha$. This also handles common prime factors of $d$ and $e$.

Take $p_0=\bar\beta/d$ and $q_0=\delta/e$. Their relative element is $r$. Left multiplication by the same power of $H$ puts the endpoints into $C_j,C_k$. The odd parts of their heights divide $d,e$ respectively. The reduced relative scalar $(M-1)/M$ forces both divisibilities to be equalities. This proves attainment with precisely the prescribed heights.

If both heights are at most $B\ge2$, let $O$ be the greatest odd integer at most $B$ and $T$ the greatest integer at most $B$ equal to two modulo four. The minimum chord from $C_0$ to either other class is $\sqrt{2/(OT)}$, and between the two nontrivial classes it is $2/T$. At $B=14$, for example, $(12,5,0,0)/13$ and $(13,5,1,1)/14$ have squared chord $1/91$. Reversing the third coordinate of the latter station gives two height-14 stations with squared chord $1/49$. With both stations free, the minimum distance decreases on the scale $1/B$. The fixed calibration at $1$ instead has scale $1/\sqrt B$.

<a id="mirror-quarter-zero-clock-joint-resolution"></a>

**Both a narrower spectrum and reusing an ordinate across intervals can raise the return rate. How can frequent component observations distinguish them?** `MODEL` Vary the [detector height](#mirror-quarter-zero-clock-height-scale) and the [number of intervals sharing an ordinate](#mirror-quarter-zero-clock-memory-scale) together. Divide the total duration $s$ into $n$ intervals. Read the component after each interval, drawing independently from the spectrum through height $H$ once per block of $k$ intervals, with $k\mid n$. Consider $k\sim v(\log n)^2$ and $H\sim c\,n/\log n$ for positive finite $c,v$. For limiting return probability $P(s)$ the negative logarithm of the contrast is
$$
D(s)=-\log\frac{3P(s)-1}{2}
=\frac{I_s(c\sqrt v)}{\pi Z\sqrt v},\qquad
I_s(b)=\int_0^b\frac{1-e^{-3s^2y^2}}{y^2}\,dy.
$$

`ARGUED` In the block calculation put $L=n/\sqrt k$ and truncate at $y=H/L\to c\sqrt v$. The limiting scaled zero count has a continuous density, so the cutoff carries no atom, and $Z_H\to Z$. The single-block loss is asymptotic to $(\log L/L)I_s(c\sqrt v)/(\pi Z)$. Multiplying by $n/k$ gives the formula. At fixed $v$, letting $c$ increase without bound yields integral $|s|\sqrt{3\pi}$. At fixed $c$, letting $v\downarrow0$ gives $D(s)\to3cs^2/(\pi Z)$, recovering the two individual limits.

With known $Z$, two distinct nonzero absolute durations determine $c,v$. Take $0<s_1<s_2$ and measure $D(s_2)/D(s_1)=I_{s_2}(b)/I_{s_1}(b)$ at $b=c\sqrt v$. For $a_i=3s_i^2$, the function $(1-e^{-a_2z})/(1-e^{-a_1z})$ decreases strictly for $z>0$ since its logarithmic derivative is $a_2/(e^{a_2z}-1)-a_1/(e^{a_1z}-1)<0$. The ratio of integrals is a positive weighted average of the integrand ratio on $(0,b)$. It decreases strictly in $b$, with endpoint values $(s_2/s_1)^2$ and $s_2/s_1$. An interior measured ratio therefore fixes $b$ uniquely. Recover $\sqrt v=I_{s_1}(b)/(\pi ZD(s_1))$ and then $c=b/\sqrt v$. This inversion uses calibrated limiting return probabilities.

<a id="mirror-quarter-zero-clock-calibration-corners"></a>

**With unknown visibility, which prime-power readings distinguish what happened halfway?** `MODEL` Assign weights $w_0,w_1,w_2$ summing to one to the [three zero-clock preparations](#mirror-quarter-native-zero-clock-three-returns) in the order coherent retention, midpoint measurement with retention, and midpoint measurement with redraw. Scan $x=3t$, where $t$ is the duration of either half. The instrument reports $Y(x)=V\sum_iw_iP_i(x)+g(x)$ with fixed unknown visibility $V>0$ and continuously differentiable background $g$. Write $\Delta(x)$ for its right derivative minus its left derivative. At $x=\log m$ the explicit formula gives a jump $J_m=\Lambda(m)/(Z\sqrt m)$ for $F'$. [Full-spectrum prime-power slopes](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

`ARGUED` Put $C_i=Vw_i$ and $L=\log2$. At $L/2$ only $F(2x)$ has a corner. At $\log p$ for $p=2,4$, the slopes of $F(x)$ and $F(2x)$ jump by $J_p$ and $2J_{p^2}$ respectively. The background derivative is continuous. Hence
$$
A=\frac{27\Delta(L/2)}{8J_2}=3C_0+C_1,\qquad
B_p=\frac{27\Delta(\log p)}{8J_p}-\frac{J_{p^2}}{J_p}A
=C_1+[1+2F(\log p)]C_2.
$$
Subtracting the two $B$ readings yields $C_2=(B_2-B_4)/(2[F(L)-F(2L)])$. Back-substitution gives $C_1=B_2-[1+2F(L)]C_2$, $C_0=(A-C_1)/3$, $V=\sum_i C_i$, and $w_i=C_i/V$. The calibrated bounds give $0.31648<F(2L)-F(L)<0.34252$. The inversion includes mixtures with a vanishing weight. If $V$ is known, the first two scan positions suffice and $C_2=(3V-A-2B_2)/(1-4F(L))$. [Paired-zero cosine enclosures](#mirror-quarter-native-zero-clock-three-returns)

Every fixed finite zero catalogue gives a smooth cosine polynomial. These jumps belong to the full-spectrum population curve. When estimating a corner by a centered difference at half-width $h$, absolute errors $\epsilon$ in the sampled values contribute at most $4\epsilon/h$. Bounding the remaining bias also requires one-sided curvature bounds and control of how much the background derivative varies across the window.

<a id="mirror-quarter-class-local-resolution"></a>

**Can restricting the apparatus to a particular neighborhood of real directions improve its worst intercomponent separation?** `ARGUED` Fix a nonempty open set $U$ on the real station sphere. Require both endpoints to lie in $U$, with common height cap $B$. The leading constant of the [global minimum chord](#mirror-quarter-class-two-station-distance) remains attainable in this window. The local minimum between $C_0$ and either nontrivial class is $\sqrt2/B+O_U(B^{-3/2})$. Between the two nontrivial classes it is $2/B+O_U(B^{-3/2})$.

For positive odd $n$ put $D=(n^2+1)/2$ and take
$$
p=(D-1,n,0,0)/D,\qquad q_\pm=(D,n,\pm1,1)/(D+1).
$$
The three points occupy the three classes and approach $1$. Lift a primitive station $A/E$ to $X=(E,A)$. The bilinear form $\ell(X,Y)=E_XE_Y-A_X\cdot A_Y$ gives squared chord $2\ell(X,Y)/(E_XE_Y)$. The pairings from $p$ to either other station equal one, and the pairing between the remaining stations equals two.

Choose a rational direction in $U$ with primitive lift $u$. Write $P=(1,1,0,0,0)$ for the reference lift. If the direction of $P$ already lies in $U$, use the three points directly. Otherwise choose a nonzero integral $w=(0,\mathbf w)$ with $\ell(w,u)=0$ and put $d=-\ell(w,w)>0$. For $m\in4\mathbb Z$ set
$$
S_m X=X+m[\ell(X,u)w-\ell(X,w)u]+\tfrac12m^2d\,\ell(X,u)u .
$$
This is the reflection in $w$ followed by the reflection in $w+(md/2)u$ for the bilinear form, so it preserves $\ell$. Both $S_m$ and its inverse $S_{-m}$ are integral and congruent to the identity modulo four. They preserve primitivity, component residues, and the future null cone. Since $\ell(P,u)>0$, the direction of $S_mP$ approaches that of $u$ as $m\to\infty$. Fix an $m$ putting this direction in $U$.

Apply this one map to the three lifts. The three resulting directions all approach the direction of $S_mP$. Their heights have the same positive leading term $a n^2$ with errors $O_U(n)$. Thus for every sufficiently large $B$ one can choose an odd $n$ with all heights in $[B-O_U(\sqrt B),B]$. The pairings remain one, one and two. Substitution in the chord formula yields the claimed upper bound, and the global minimum gives the lower bound. The window is fixed here. The heights needed for the error estimate can depend on that window.

- <a id="mirror-reunion-study-station-spectrum"></a> [Three-station clock calibration and spectral drift](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-field-three-station-rate-inversion)
- <a id="mirror-reunion-study-tidal-shear"></a> [Static clock rates and tidal shear along a route](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-field-clock-rate-and-curvature)
- <a id="mirror-reunion-study-orthogonal-readouts"></a> [Orthogonal apertures, returns and transported directions](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-field-accelerometers-and-aperture)
- <a id="mirror-reunion-study-coherent-winding"></a> [Coherent midpoint amplitudes and winding](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-midpoint-direction-and-winding)
- <a id="mirror-reunion-study-parity-loss"></a> [Spectral parity, lost modes and finite-trial evidence](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-midpoint-zero-clock-spectrum)
- <a id="mirror-reunion-study-prime-responses"></a> [Prime-power signals on the circle and four directions](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-midpoint-window-and-sampling)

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
