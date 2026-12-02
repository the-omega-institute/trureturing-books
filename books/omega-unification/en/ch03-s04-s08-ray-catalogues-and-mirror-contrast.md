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

<a id="mirror-reunion-four-strip-zero-sign-test"></a>

**Is the sign difference resolvable at a specific delay and finite reading precision?** Set $s=3/20$ in the [four-column exchange probe](#mirror-reunion-zero-spectrum-field). With area normalization the signal for a single signed ordinate pair is

$$
K(t)=\frac{\sin t-2\sin(3t/4)+2\sin(t/4)}{4t},\qquad t=s|\gamma|.
$$

`CERT` At $\gamma_1=14.134725142\pm3\cdot10^{-9}$ the reading satisfies $-0.015994<K(s\gamma_1)<-0.015993$. At the same delay the full centered spectrum gives a reading in $(0.02240,0.02549)$. For a source promised to be one of these two preparations the intervals remain disjoint even with absolute measurement error at most $0.018$. A threshold of $0.003$ classifies the reading.

For replication, enclose each of the first $10142$ positive ordinates within $3\cdot10^{-9}$ of its tabulated value and accumulate $Z_n=\sum 2/(1+\gamma^2)$ and $N_n=\sum 2K(s\gamma)/(1+\gamma^2)$ with outward rounding. This gives $0.04586940495<Z_n<0.04586940499$ and $0.00110121561<N_n<0.00110121563$. The signed four-column integral of a cosine gives $|K|\le1/4$. Bound the absolute omitted numerator by $(0.04614-\inf Z_n)/4$, then divide the whole numerator interval by $Z\in[\inf Z_n,0.04614]$. [Full centered spectral mass bound](#mirror-native-paired-heights-at-log-four)

<a id="mirror-reunion-raw-frequency-radius"></a>

**How far apart are the closest routes when the noise bound is on the raw instrument readings?** Keep the unit probe amplitudes and normalization of the [frequency experiment](#mirror-reunion-column-fourier-noise). Set $n=2K+1\ge3,\ s_k=\operatorname{sinc}(\pi k/n)$ and include both conjugate frequencies in the error norm. In the readings $Z_k$ before correcting for the column width, the distance between the two closest distinct routes is

$$
d_1=\frac1n\sqrt{\sum_{k=-K}^K s_k^2}.
$$

`ARGUED` If just one column differs by one, each normalized Fourier coefficient difference has magnitude $1/n$, giving exactly $d_1$. Such a pair is feasible whenever at least one vertical move is available. Any other integer height difference with squared norm at least two has squared raw reading distance at least $2q/n$ by Parseval, with $q=s_K^2$.

To compare the bounds write $g(y)=\operatorname{sinc}^2(\sqrt y)=2\int_0^1(1-v)\cos(2v\sqrt y)\,dv$. For $0\le y\le(\pi K/n)^2$, the interior second derivative of the cosine term in $y$ has the sign of $\sin z-z\cos z$, with $z=2v\sqrt y\in[0,\pi]$. This expression starts at zero and has derivative $z\sin z\ge0$. Thus $g$ is convex and lies below its endpoint chord. Evaluate at $y=(\pi k/n)^2$ and average over the frequencies. This gives $\sum s_k^2/n\le1-(1-q)(K+1)/(3K)\le(2+q)/3<2q$, using $q>4/\pi^2>2/5$ at the last step. Every integer difference of squared norm at least two therefore gives a greater distance. A raw reading error below $d_1/2$ uniquely determines the path, and at equality the midpoint between two closest readings is ambiguous.

<a id="mirror-four-leg-linear-lapse-clock"></a>

**If the laboratory's stationary clocks run at different rates, do the four exchanged legs still give equal proper times?** `MODEL` Use the [four-leg reunion](#mirror-reunion-path-field-gradient) in the static metric $d\tau^2=N(x)^2dt^2-dx^2-dy^2$ with $c=1$ and $N(x)=1+gx>0$ across the apparatus. Fix the coordinate speed profile and duration of each type of move, keeping all legs timelike. The routes $XYYX$ and $YXXY$ still reunite at a single event, each crossing the same two horizontal column intervals once. Their horizontal contributions agree column by column since the metric is independent of $y,t$. The first route makes both vertical moves at $x=a$. The second makes them at $x=0,2a$.

`ARGUED` For a vertical move of coordinate duration $h$ and speed $v(t)$ write $W(N)=\int_0^h\sqrt{N^2-v(t)^2}\,dt$. The first clock minus the second reads $\Delta\tau=2W(1+ga)-W(1)-W(1+2ga)$. If the vertical move has nonzero displacement and $ga\ne0$, then $W''(N)=-\int_0^h v(t)^2/(N^2-v(t)^2)^{3/2}\,dt<0$, giving $\Delta\tau>0$. Expanding near zero gradient gives

$$
\Delta\tau=(ga)^2\int_0^h\frac{v(t)^2}{(1-v(t)^2)^{3/2}}\,dt+O((ga)^3).
$$

For an ideal move with instantaneous start and stop and speed $v=3/5$ in between, the quadratic coefficient is $45h/64$. The first-order terms cancel because the average position of the vertical legs is the same on both routes. Flat spacetime already realizes the clock experiment. For $g\ne0$ the inertial coordinates $T=(x+1/g)\sinh(gt),\ \xi=(x+1/g)\cosh(gt)-1/g$ put the metric in the form $dT^2-d\xi^2-dy^2$. The stationary observers and the worldlines they control change with the prescription. This single reunion clock difference leaves the spacetime curvature undetermined.

<a id="mirror-three-station-first-prime-inverse"></a>

**Which unknown clock rate does the first prime corner identify at three stations?** `MODEL` Let the two outer clocks and the central one have constant rates $N_-,N_+,N_c>0$ in a common calibrated delay unit. At each station separately measure the same centered width-one Poisson zero mean $M(sN)$, retaining the signed combination $C(s)=M(sN_-)+M(sN_+)-2M(sN_c)$. Here $M(t)=Z^{-1}\sum_{\gamma>0}2\cos(\gamma t)/(1+\gamma^2)$ counts zeros with multiplicity. The phase coupling to the dwell time and the absolute channel gains require calibration. The book’s frozen classical RH declaration places the zeros on the critical line. The spectral ordinates are their actual imaginary parts. [Frozen declaration](https://github.com/the-omega-institute/trureturing/blob/ff409e59b8acf5f6afc39e42e69426c07693a0bf/D5/S3/Zeros/GRH.lean#L18) · [Positive-delay jumps in the full explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

`ARGUED` Combine the weights at each distinct rate $r$, giving $w_r=\mathbf1_{N_-=r}+\mathbf1_{N_+=r}-2\mathbf1_{N_c=r}$. If any nonzero weight remains, let $R$ be its largest rate. The first positive slope jump occurs at $u=\log 2/R$ because every slower term still has argument below $\log2$. The right derivative minus the left derivative is $J=w_R R\log 2/(\sqrt2 Z)$. Its location gives $R$ and its signed height gives the integer $w_R$. Subtract the whole function $w_R M(sR)$ and read the first positive corner of the residual. One such record per nonzero weight recovers all visible rates. If the data consist only of the location and height of each successive first corner, three distinct rates need three records in the worst case. Fix the larger two rates and their weights. The third rate can vary continuously below them while the first two records stay fixed. A corner record requires a population delay scan resolving one-sided slopes. Every finite catalogue gives a smooth cosine sum.

For three distinct rates, weight $-2$ identifies the center and the two outer rates form an unordered pair. Equal outer rates distinct from the center give $+2,-2$. A center equal to one outer rate gives $-1,+1$, with $-1$ marking their common rate. If all three are equal, $C$ vanishes identically and every common positive rate fits. Other prime corners can cancel completely in the original curve. Take $N_-=N_+=2,\ N_c=4$. At $s=\log2$ the arguments reach $\log4$ and $\log16$. Since $2\Lambda(4)/\sqrt4=4\Lambda(16)/\sqrt{16}=\log2$, the total slope jump there vanishes. Successive subtraction still identifies the two rates at $\log2/4,\log2/2$.

<a id="mirror-three-station-origin-and-anchor"></a>

**Can an origin reading replace a corner scan, and which station needs a label?** `ARGUED` For the [three-station contrast](#mirror-three-station-first-prime-inverse), the full-spectrum expansion $M(t)=1+t\log t/(2Z)+O(t)$ at the origin gives a rate reading
$$
 S=2Z\lim_{s\downarrow0}\frac{C(s)}{s\log s}=N_-+N_+-2N_c=\sum_r w_r r .
$$
For three distinct rates, the first two residual corners give $(r_1,w_1),(r_2,w_2)$. The third weight is $w_3=-w_1-w_2$ and its rate is $(S-w_1r_1-w_2r_2)/w_3$. If the first two weights sum to zero, the three clocks have exhausted their weight pattern and no third rate is needed. If exactly two distinct rates are known to be present, the first corner and $S$ suffice. With three distinct rates, one corner and $S$ can still be ambiguous. With central rate $4$, take outer rates $1,3$ or $3/2,5/2$. Both configurations have the same first corner and $S=-4$. The counts here refer to features of a population curve, each requiring a set of delays. [Logarithmic expansion at the origin](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm)

The full $C$ is invariant under interchanging the outer stations. Retain a first corner $u_-$ of the labeled negative-side channel $M(sN_-)$ as well. It gives $N_-=\log2/u_-$ and assigns the two outer rates. When $C$ vanishes identically, this also supplies the three clocks’ common rate. Given a prior upper bound $N_-\le B$, even a single labeled population mean suffices. The analytic remainder in the local explicit formula gives $M'(t)=\log t/(2Z)+O(1)$, so $M$ decreases strictly on some $(0,t_0)$. Choose $0<s<t_0/B$ and invert $M(sN_-)$ on that known monotone interval. For two candidate outer rates $a,b$, an absolute error below $|M(sa)-M(sb)|/2$ in this reading suffices to distinguish them. If only $C$ is retained, no precision resolves the ordering of unequal outer rates.

Even absolute, labeled rates at all three stations leave freedom in the field between them. In static spatial arclength coordinates $x=-h,0,h$, the positive lapse functions $1+z/4$ and $1+z/4+z^2(1-z^2)/8$ with $z=x/h$ agree at the three stations. For the metric $-N^2dt^2+dx^2$, their central scalar curvatures are respectively zero and $-1/(2h^2)$, yet every spectral dwell mean and every corner here agrees. These data test the rates at the stations. Proper time along a route also depends on the intervening metric and the worldline. [Three stationary clocks and curvature](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-static-three-clock-curvature)

<a id="mirror-three-station-common-drift-resolution"></a>

**How can two or three dwell clocks remove instrument drift at three finite delays?** `MODEL` Sample every labeled channel $i$ synchronously at $s_j=u+jh$ for $j=-1,0,1$ and $u>h>0$. The raw record is $y_{ij}=M(N_i s_j)+d(s_j)+a_i+b_i s_j+e_{ij}$. The additive drift $d$ is common to all channels. Each channel has its own unknown offset and linear trend $a_i,b_i$, with raw errors $|e_{ij}|\le\epsilon$. Use the common gain calibration of the [three-station spectral means](#mirror-three-station-first-prime-inverse). Let $K_i=y_{i,-1}-2y_{i,0}+y_{i,1}$. Then $K_i-K_l$ cancels both the common drift and the channel-specific affine terms, with error at most $8\epsilon$. A smooth common drift can take arbitrary values at the three exposures by quadratic interpolation. If channel $i$ also has a remainder with second derivative bounded in magnitude by $L_i$, adding $(L_i+L_l)h^2$ to the difference error gives a sufficient bound.

`ARGUED` For two specified rate assignments let $F_{ij}$ be the difference of their theoretical net readings, $k_i=F_{i,-1}-2F_{i,0}+F_{i,1}$ and $W=\max_i k_i-\min_i k_i$. After allowing the common drift and channel-specific affine terms, the minimum distance between the two noiseless assignments in the raw maximum norm is exactly $W/8$. A difference of two rows followed by the three-point difference has absolute coefficient sum eight, giving the lower bound. Set $m=(\min k_i+\max k_i)/2$ and choose a common drift with second difference $m$. The remaining row $i$ has second difference $k_i-m$. Subtracting an affine function can leave precisely $(1,-1,1)(k_i-m)/4$, attaining the bound. Thus with separately bounded arbitrary raw errors, guaranteed discrimination holds exactly when $W>16\epsilon$. At equality the midpoint of two nearest noiseless records fits both assignments. One channel allows the drift to absorb any three sampled values. With just two delay settings, each channel’s affine adjustment absorbs any difference. This model therefore requires at least two channels and three synchronous settings for discrimination to be possible.

<a id="mirror-three-station-prime-drift-margin"></a>

**Can three finite delays reliably label a fast and a slow clock channel?** `CERT` Restrict the decision to the two candidate rates $1,2$. Set $u=\log2/2$, $h=1/8$ and use [three synchronous exposures](#mirror-three-station-common-drift-resolution) with the full width-one Poisson zero law. Write $Q_r=M(r(u-h))-2M(ru)+M(r(u+h))$ and $D=Q_2-Q_1$. The fast channel crosses $\log 2$ within its scan, with the next corner at $\log3$ outside. The slow channel stays below the first prime. The finite difference also contains the smooth contribution. It tests these two rate templates.

For the [first 10142 tabulated positive ordinates](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/), enclose each height within $3\cdot10^{-9}$ of its entry. Accumulate $Z_n=\sum w_\gamma$ and $P_n=\sum w_\gamma f(\gamma)$ with outward rounding, where $w_\gamma=2/(1+\gamma^2)$ and
$$
 f(\gamma)=-4\cos(2u\gamma)\sin^2(h\gamma)+4\cos(u\gamma)\sin^2(h\gamma/2).
$$
This gives $0.04586940495<Z_n<0.04586940499$ and $0.05441077<P_n<0.05441079$. Since $|f|\le8$, the omitted numerator has absolute value at most $8(0.04614-\inf Z_n)$. Dividing the full numerator interval by $Z\in[\inf Z_n,0.04614]$ gives $1.13233<D<1.23341$. The same prefix normalized on its own gives $1.18620<P_n/Z_n<1.18622$. [Complete spectral mass bound](#mirror-native-paired-heights-at-log-four)

If the two labeled rates are $(2,1)$ or $(1,2)$, the sign of $K_1-K_2$ identifies their order. Discrimination is guaranteed when every raw error satisfies $\epsilon<D/8$. This is the exact threshold under arbitrary common drift and separate affine channel drifts. With exactly one fast clock among three, choose the channel with largest $K_i$. The same $\epsilon<D/8$ guarantees the correct choice, and any two candidate positions admit a common record at the boundary. If the decision must also distinguish three slow clocks from a fast clock at a specified station, the exact threshold becomes $D/16$. Thus raw errors below $0.14154$ and $0.07077$, respectively, suffice for the full spectrum. These bounds apply to the two specified rates with synchronous readings and calibrated channel gains.

<a id="mirror-three-station-drift-channel-bounds"></a>

**How can a candidate rate assignment be tested when exposure errors and drift curvature vary by channel?** `ARGUED` Use the [synchronous differences](#mirror-three-station-common-drift-resolution). Each raw error ranges separately over $[-\epsilon_{ij},\epsilon_{ij}]$. Each channel has a smooth drift with $|d_i''|\le L_i$ and unrestricted offset and slope, together with an arbitrary common drift. For a candidate rate assignment $A$, compute its theoretical second differences $Q_i^A$. The full allowance for independent perturbations on channel $i$ is
$$
 t_i=\epsilon_{i,-1}+2\epsilon_{i,0}+\epsilon_{i,1}+L_i h^2 .
$$
The observed $K_i$ are compatible with $A$ exactly when the closed intervals $[K_i-Q_i^A-t_i,\ K_i-Q_i^A+t_i]$ have a common point. That point is the common drift’s second difference. The second difference integrates $d_i''$ against a triangle of area $h^2$. Constant second derivatives realize the whole interval $[-L_i h^2,L_i h^2]$, and the separate exposure errors likewise span their allowance. An affine term fits whatever remains in each row with zero second difference. This gives a compatibility test for all three original readings.

Put $k_i=Q_i^A-Q_i^B$. Two assignments admit a common record exactly when the intervals $[k_i-2t_i,k_i+2t_i]$ intersect jointly. A finite family of closed intervals on the real line has a common point precisely when every pair intersects. Guaranteed discrimination therefore requires and suffices that some pair $i,l$ satisfy $|k_i-k_l|>2(t_i+t_l)$. For example, use the [prime-two window](#mirror-three-station-prime-drift-margin) to test whether one specified channel has changed from slow to fast, keeping the other clocks as references. Take $t_i=0.30$ on that channel and $0.20,0.60$ on the two references. The first reference gives a threshold of $1.00$, below the certified $D>1.13233$. The other reference alone gives a threshold of $1.80$, above $D<1.23341$, and admits a shared record. The independent error calibration thus determines what an extra reference clock contributes.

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

<a id="mirror-reunion-redshift-acceleration-curvature"></a>

**A four-leg reunion can show a clock difference in a flat accelerated laboratory. Which additional reading tests tidal curvature?** `MODEL` In the [static four-leg experiment](#mirror-four-leg-linear-lapse-clock) let $x$ measure radial proper distance and use the metric $N(x)^2dt^2-dx^2-dy^2$ with positive twice continuously differentiable $N$. Take two clocks from $x_0$ to $x_1>x_0$ with the same horizontal speed history. One waits for coordinate duration $h$ before departure and the other waits for the same duration after arrival. They reunite at one event. The latter clock minus the former reads $h(N_1-N_0)$. Calibrating with the home station's stationary clock reading $hN_0$ gives the rate ratio $r=N_1/N_0$. Also measure the signed proper accelerations $g_i$ of the two stationary stations along the common positive $x$ axis.

`ARGUED` A stationary worldline has unit tangent $N^{-1}\partial_t$ and signed proper acceleration $g=N'/N$. In this metric define the radial tidal quantity $E=N''/N$, with the sign convention that two momentarily comoving free clocks have radial relative acceleration $-E$ times their infinitesimal separation. The fundamental theorem of calculus gives

$$
r g_1-g_0=\frac{N'(x_1)-N'(x_0)}{N_0}
=\int_{x_0}^{x_1}\frac{N(x)}{N_0}\,E(x)\,dx .
$$

A nonzero reading implies nonzero tidal curvature somewhere in the interval. Vanishing on every subinterval is equivalent to affine $N$, which gives flat spacetime here. If $E$ has a known constant sign on the interval, a single zero reading implies that it vanishes throughout. A single pair of endpoints can miss sign-changing curvature. For instance, replace $N=1+gx$ on $[0,L]$ by $1+gx+\varepsilon x^2(x-L)^2$, with nonzero $\varepsilon$ small enough to keep $N>0$. The endpoint rates and accelerations agree exactly with the affine case, while $E$ is nonzero at interior points.

<a id="mirror-static-hidden-rate-bound"></a>

**If both endpoint clocks and accelerometers agree with an accelerated flat laboratory, how far can an interior clock depart from the prediction?** `MODEL` Fix the rate normalization in the [endpoint clock experiment](#mirror-reunion-redshift-acceleration-curvature) and use radial proper distance $x\in[0,L]$. Let $b(x)$ be a positive affine reference rate. Suppose $N$ and $N'/N$ agree with the reference at both ends. An independent bound $|N''|\le K$ then gives

$$
\max_{0\le x\le L}|N(x)-b(x)|\le \frac{KL^2}{16}.
$$

`ARGUED` Put $u=N-b$. Both $u$ and $u'$ vanish at either end. At an interior maximum $z$ of $|u|$, the derivative vanishes too. On $[0,z]$ its magnitude is at most $K\min(x,z-x)$. Integrating gives $|u(z)|\le Kz^2/4$. Integrating back from the right gives $K(L-z)^2/4$. Taking the smaller bound proves the estimate. To attain it, take $u''=K$ on the first and last quarters and $u''=-K$ on the middle half. Integrating from $u(0)=u'(0)=0$ gives $u(L)=u'(L)=0$ and $u(L/2)=KL^2/16$. This profile has Lipschitz first derivative. Compress it into a slightly shorter interior interval, scale its height by the square of the length factor, extend by zero and smooth. The smooth profiles approach the bound while preserving the derivative bound and all four endpoint readings.

With clocks alone the parabolic envelopes give the sharp bound $KL^2/8$, attained by $u=Kx(L-x)/2$. Adding the two accelerometer readings halves the largest discrepancy that can be hidden. For a grid of stations matching the same affine reference, replace $L$ by the largest station spacing. If the prior is a tidal bound $|N''/N|\le\kappa$, a calibrated upper limit $N\le U$ supplies $K=U\kappa$.

<a id="mirror-three-column-finite-clock-inverse"></a>

**What can two reunion readings tell us about the clocks at the outer stations?** `MODEL` Use the routes of the [four-leg permutation experiment](#mirror-four-leg-linear-lapse-clock) with a general positive static lapse $N(x)$. Both routes reunite within each run. Their reunion events can differ between runs. Calibrate the central stationary rate $N_c$ against coordinate time. In one run each transverse leg lasts $T$ at constant coordinate speed $v>0$. In a second run replace both transverse legs with waits of the same duration. In each run subtract the clock reading with one leg at each outer station from the reading with both legs at the center. The radial contributions cancel within each run. Assume all three rates exceed $v$ and put $f(N)=\sqrt{N^2-v^2}$. The moving and waiting contrasts $\Delta_v,\Delta_0$ give two means directly,

$$
A=N_c-\frac{\Delta_0}{2T}=\frac{N_-+N_+}{2},\qquad
B=f(N_c)-\frac{\Delta_v}{2T}=\frac{f(N_-)+f(N_+)}{2}.
$$

`ARGUED` Write the larger outer rate as $A+d$ and the smaller as $A-d$. Set $B\pm e=f(A\pm d)$. Taking the sum and difference of the two squares gives $Be=Ad$ and $B^2+e^2=A^2+d^2-v^2$. Eliminating $e$ yields

$$
d^2=\frac{B^2(A^2-B^2-v^2)}{A^2-B^2}.
$$

Strict concavity gives $B\le f(A)$, so the denominator is at least $v^2$. For example, take $v=3/5,\ N_c=1$. Readings $\Delta_0/T=1/4,\ \Delta_v/T=7/20$ give $A=7/8,\ B=5/8,\ d=1/8$. The outer rates are $3/4$ and $1$. This example requires a nonaffine lapse on the equally spaced stations, since $N_c$ differs from the endpoint mean. Exchanging the outer stations preserves both readings. One labeled endpoint comparison fixes their order. Infinitely many rate profiles between stations still give these data.

<a id="mirror-octant-route-accelerometers"></a>

**What agrees between one quarter-circle and a pair of perpendicular quarter-circles when the stations carry clocks and accelerometers?** `MODEL` Use the round sphere of radius $R$ in the [octant triangle](#mirror-octahedral-phase-readout) for spatial rulers, with spacetime metric $N^2dt^2-R^2d\Omega^2$ and light speed one. Let $N=1+\lambda X$, where $X$ is the first coordinate of a point divided by $R$, and take $0<|\lambda|<1$. Label three stations by their unit radial vectors $p=e_z,\ q=e_x,\ u=e_y$. The direct route $p\to u$ follows a single great-circle quadrant. The route through $q$ follows two quadrants meeting at a right angle. Both give the same stationary endpoint clock-rate ratio $r=N(u)/N(p)=1$.

`ARGUED` An accelerometer records a tangent vector. Set $\mathbf g=\operatorname{grad}\log N$. Transport the final reading back along the specified route using spatial Levi-Civita parallel transport and compare $\mathbf T_\Gamma=rP_\Gamma^{-1}\mathbf g(u)-\mathbf g(p)$. In ambient coordinates $\mathbf g=\lambda e_x/R$ at both endpoints. Along the direct great circle in the $yz$ plane the constant vector $e_x$ stays tangent and returns as $e_x$. Transport by way of $q$ takes $e_x$ at $u$ to $-e_y$ at $q$, then preserves $-e_y$ along the great circle in the $xz$ plane. Hence

$$
\mathbf T_{\rm direct}=0,\qquad
\mathbf T_{\rm via}=-\frac{\lambda}{R}(e_x+e_y),\qquad
\|\mathbf T_{\rm via}-\mathbf T_{\rm direct}\|=\frac{\sqrt2\,|\lambda|}{R}.
$$

The routes specify the order of the rotations. Comparing only stationary endpoint rates makes the itineraries equivalent. Calibrating a direction along each route gives a measurable difference at the same stations. This calculation uses a static metric and the specified spatial parallel transport. Timing a traveler also requires the speed history.

<a id="mirror-two-orthogonal-clock-tidal-vector"></a>

**Which readings agree for a direct comparison and for two comparisons along perpendicular legs?** `MODEL` Extend the [radial station experiment](#mirror-reunion-redshift-acceleration-curvature) to a static metric with Euclidean spatial rulers, $ds^2=N(x,y)^2dt^2-dx^2-dy^2$, where $N$ is positive and twice continuously differentiable. Use units with light speed one. Each station records its stationary acceleration $\mathbf g=\nabla\log N$ in the same parallel spatial frame. From $p$ to $q$ measure the stationary clock-rate ratio $r_{pq}=N(q)/N(p)$. For light emitted at the starting station, the ratio of received to emitted frequency is $1/r_{pq}$. Multiply the final accelerometer reading by the stationary clock-rate ratio $r_{pq}$ and subtract the initial one, calling the difference $\mathbf T_{pq}$. For every piecewise smooth route $\Gamma$,

$$
\mathbf T_{pq}=r_{pq}\mathbf g(q)-\mathbf g(p)
=\frac{\nabla N(q)-\nabla N(p)}{N(p)}
=\frac{1}{N(p)}\int_{\Gamma}(\operatorname{Hess}N)\,d\mathbf x .
$$

`ARGUED` The two readings compose as $r_{pu}=r_{pq}r_{qu}$ and $\mathbf T_{pu}=\mathbf T_{pq}+r_{pq}\mathbf T_{qu}$. The weight converts the second comparison to the starting clock's scale. A direct route and two perpendicular legs give the same endpoint readings. In a square of side $h$ take $p=(0,0),\ q=(h,0),\ u=(h,h)$ and choose $N=1+\lambda xy$ positive throughout the square. The first acceleration difference is $(0,\lambda h)$ and the second is $(\lambda h,0)$, with $r_{pq}=1$. Their sum is exactly the direct reading $(\lambda h,\lambda h)$. Moving the station in the $x$ direction changes its $y$ component, revealing the mixed second derivative. With the convention $\operatorname{Hess}N/N$ for the tidal tensor, both diagonal entries vanish and the off-diagonal entry is $\lambda/N$. With this convention a pair of momentarily comoving free particles separated along $x$ has relative acceleration along $y$ equal to $-\lambda/N$ times its separation. Any nonzero $\lambda$ gives agreement of endpoint comparisons in the presence of local tidal shear. The composition rule concerns calibrated stationary readings. The proper time accumulated by a traveling clock requires integrating along its worldline.

<a id="mirror-quarter-hop-finite-aperture"></a>

**What fraction of two orthogonal hops enters a finite window about the one-hop equator?** `MODEL` Fix a start $p$ on the unit quaternion sphere $S^3$. Choose a midpoint $v$ uniformly on the unit two-sphere in $p^\perp$, then choose the endpoint $w$ uniformly on the unit two-sphere in $v^\perp$. Each leg is a great-circle quadrant. The rule makes adjacent stations orthogonal. Requiring the tangents of the arcs to meet at a right angle additionally gives the book's [right-turn preparation](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-isotropic-continuations).

Put $t=p\cdot w$ and normalize the projection onto the starting equator as $n=(w-tp)/\sqrt{1-t^2}$. Since $p\perp v$, conditional on $v$ the value $t$ is the coordinate along a unit axis of a point uniform on a two-sphere. It is uniform on $[-1,1]$. At fixed $t$ the rotations fixing $p$ still act transitively on its equator, so $n$ is uniform there and independent of $t$. The exceptional values $t=\pm1$ have probability zero.

`ARGUED` A window $|t|\le\varepsilon$, with $0<\varepsilon\le1$, accepts exactly a fraction $\varepsilon$ of trials. Recording just the projected direction $n$ among accepted trials reproduces the one-hop endpoint distribution at every positive aperture. Recording the original longitudinal component as well gives a conditional mean square of $\varepsilon^2/3$, compared with zero after one hop. At a generic fixed endpoint $w$, the midpoint $v$ remains uniform on the unit circle in $p^\perp\cap w^\perp$. Rotations fixing $p,w$ preserve the preparation and act transitively on that circle. Its conditional measure also gives a geometric interpretation of the zero-width slice. These paths carry positive probabilities. A coherent quantum path sum requires amplitudes and phases for the individual paths.

<a id="mirror-three-clock-affine-spectral-sign"></a>

**Three equally spaced stationary clocks have rates in arithmetic progression. Do their readings from a probe tuned to zeta-zero ordinates also form an arithmetic progression?** `MODEL` Take positive rates $A-d,A,A+d$ with $0<d<A$. At each station use the local stationary clock to set the delay for a calibrated cosine mean $M$ over the same coordinate duration $s$. Compare $C(s)=M(s(A-d))+M(s(A+d))-2M(sA)$. The zero ordinates specify the detector preparation. The three means can be measured in separate trials. For each nonempty fixed finite table of paired zeros with positive weights, the cosine expansion gives $C(s)=-\mathbb E(\gamma^2)d^2s^2+O(s^4)$.

`ARGUED` With the book's classical RH input, the width-one full paired spectrum has a [local explicit formula](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm). At positive delays, $ZM(t)=H(t)+\tfrac12\sinh(t)\log t$, where $H$ is analytic at zero and $Z$ is total spectral mass. The three-station contrast cancels the constant, linear and $s\log s$ terms, giving

$$
\lim_{s\downarrow0}\frac{2Z C(s)}{s}
=(A-d)\log(A-d)+(A+d)\log(A+d)-2A\log A>0 .
$$

The strict sign follows from strict convexity of $x\log x$. At sufficiently short positive delays each fixed finite table gives a negative reading, while the full spectrum gives a positive one. The first positive corner occurs at $s=(\log2)/(A+d)$. Only the fastest clock reaches the prime two there. Its right-minus-left derivative jump is $(A+d)\log2/(Z\sqrt2)$.

A fixed delay also allows a numerical comparison. Take $A=1,\ d=1/2,\ s=2/25$. Each ordinate $\gamma$ contributes $2\cos(s\gamma)(\cos(s\gamma/2)-1)$. The first pair gives $-0.1326<C<-0.1325$. Use the [first 10142 positive ordinates and total mass bound](#mirror-reunion-four-strip-zero-sign-test), enclosing each ordinate within $3\cdot10^{-9}$ of its tabulated value. Sum with weights $2/(1+\gamma^2)$ and outward rounding. The omitted numerator has magnitude at most four times the remaining mass. The full spectrum gives $0.1423<C<0.1906$. Absolute errors up to $0.03$ in each measured mean change the contrast by at most $0.12$, so its sign still distinguishes the first pair from the full spectrum.

<a id="mirror-four-ray-random-hop-test"></a>

**Can a return measurement against the starting ray distinguish four native rays from the full quaternion sphere?** `MODEL` Start at $p=1$. In the continuous preparation, draw each new station uniformly on the two-sphere perpendicular to the current one. In the discrete preparation, use the [four orthogonal rays accessible in §38.18](#mirror-ou-ray-native-joint-subgroup), $1,i,j,k$, and move uniformly to one of the other three rays. Let $w_n$ be the endpoint after $n$ hops and $Q_n=|p\cdot w_n|^2$ its projection success probability. Given the current point, the projection of $p$ onto its orthogonal space has squared length $1-Q_n$. Isotropy divides this equally among three orthogonal coordinates in expectation. In the discrete walk, leaving the start gives zero return probability for that step, and from any other ray one of the three choices returns to the start. Both preparations therefore give

$$
\mathbb E(Q_{n+1}\mid Q_n)=\frac{1-Q_n}{3},\qquad
\mathbb E Q_n=\frac14+\frac34(-1/3)^n .
$$

`ARGUED` After two hops a single preparation returns with probability $1/3$ in both models. Prepare two product copies of the same sampled endpoint and project each onto $p$. Both succeed with probability $\mathbb E Q_2^2$. On the continuous sphere $p\cdot w_2$ is uniform on $[-1,1]$, giving fourth moment $1/5$. On the discrete rays $Q_2$ is zero or one and its second moment is $1/3$. Sharing one endpoint gives a gap of $2/15$ in the double-success probability. Redrawing the endpoint independently gives $1/9$ in both cases. The instruments can stay fixed throughout this comparison. The joint preparation determines what they can distinguish.

<a id="mirror-right-turn-midpoint-vector"></a>

**Can one direction marker reveal which midpoint a path visited?** `MODEL` On the round unit quaternion sphere use signed endpoints $p=1$ and $u=i$. The direct arc is a great-circle quadrant. A route through $m$ consisting of two quadrants has $m\perp p,u$. Its midpoints range over the circle $m=j\cos\theta+k\sin\theta$, and the legs meet orthogonally. Parallel transport the same initial unit tangent vector $u$ along each route using the round Levi-Civita connection.

`ARGUED` The direct arc is $p\cos t+u\sin t$. Its unit tangent starts at $u$ and ends at $-p$. The first leg through $m$ lies in $\operatorname{span}(p,m)$, so the constant vector $u$ is perpendicular to its plane and reaches $m$ unchanged. The second leg is $m\cos t+u\sin t$. Its initial tangent $u$ ends at $-m$. Calling the final transported vector $V$, the direct arc gives $|\langle V,p\rangle|^2=1$ and every path through a midpoint gives zero. The vector gap is always $\sqrt2$. Recording the full oriented vector recovers the midpoint as $m=-V$. An instrument that records only the unoriented line recovers the midpoint ray. The endpoint position agrees across the entire family. The directional comparison requires carrying a reference along the route.

<a id="mirror-coherent-midpoint-fourier-modes"></a>

**Which phases can be read when paths through different midpoints recombine coherently?** `MODEL` Fix the [endpoints and transported marker of the right-turn paths](#mirror-right-turn-midpoint-vector). Give the midpoint circle the normalized measure $d\theta/(2\pi)$. Add a coherently controlled midpoint label. Its joint wave function with the direction marker is $\Psi_d(\theta)=-e^{\mathrm i d\theta}(j\cos\theta+k\sin\theta)$, where $d$ is a prescribed integer. Here $\mathrm i$ is the complex phase unit and $j,k$ are orthogonal unit vectors in the marker space. The joint state has norm one. Fix a common oriented $j,k$ frame and use integer $\ell$. Reading the label in the orthonormal modes $e^{\mathrm i\ell\theta}$ gives the unnormalized marker amplitude

$$
V_\ell=\int_0^{2\pi}e^{-\mathrm i\ell\theta}\Psi_d(\theta)\frac{d\theta}{2\pi}.
$$

`ARGUED` Expanding each sine and cosine into two exponentials gives $V_{d+1}=-(j-\mathrm i k)/2$ and $V_{d-1}=-(j+\mathrm i k)/2$, with all other amplitudes zero. The unconditional probability is $\|V_\ell\|^2$, giving one half for each mode. Reading the marker alone gives a reduced state with equal weight on $j$ and $k$, independent of $d$. The joint readout therefore detects a winding number hidden from the marker. If the midpoints are restricted to the four calibrated signed directions at $\theta=0,\pi/2,\pi,3\pi/2$, replacing the normalized integral by the four-sample mean $\tfrac14\sum$ gives a discrete Fourier readout retaining just the residue classes $d\pm1$ modulo four, each with probability one half. Adding four to $d$ preserves every amplitude in the four-point preparation and moves each mode of the continuous preparation by four. Four-point mode probabilities alone also coincide for $d$ and $d+2$. Each broken path has spatial length $\pi$. A comparison of proper times further requires a spacetime metric and specified motion. This path sum depends on the specified measure, phase and readout.

<a id="mirror-midpoint-winding-one-shot"></a>

**How many trials does it take to read the winding of a coherent midpoint preparation?** `MODEL` In the [coherent midpoint circle](#mirror-coherent-midpoint-fourier-modes) measure both the label's Fourier mode $\ell$ and the marker in its two circular polarizations $h_\pm=(j\mp\mathrm i k)/\sqrt2$. The two marker states are orthogonal in the complex inner product. Let the prepared winding be an integer $d$.

`ARGUED` The only joint outcomes are $(d+1,h_+)$ and $(d-1,h_-)$, each with probability one half. Subtracting one from $\ell$ for the positive polarization and adding one for the negative polarization recovers $d$ in one trial. On four equally spaced midpoints, the same rule gives $d\bmod4$. The preparation and polarization measurement supply the phase reference.

After discarding the direction marker, the continuous label is an equal mixture of the two modes adjacent to $d$. If $d$ and $d+2$ are equally likely alternatives, the common mode $d+1$ occurs with probability one half and only the other half of trials identifies the candidate. The optimal single-trial success probability is $3/4$. Both reduced states are diagonal in the mode basis, so the bound applies to every measurement on the label alone. On four midpoints the two candidates have identical pairs of modes and the label reveals only the parity of the winding. The four-point joint readout still distinguishes these two candidates exactly.

<a id="mirror-midpoint-rh-parity-clock"></a>

**How can a binary measurement couple a zero clock to the coherent right-turn experiment?** `MODEL` Fix an integer winding $d$ in the [joint midpoint preparation](#mirror-coherent-midpoint-fourier-modes). In each trial draw one signed zero ordinate $\gamma$ and use it for all coherent midpoint components. Program a delay $T+a\cos\theta$ at angle $\theta$, with $T\ge a>0$. The common phase $e^{\mathrm i\gamma T}$ drops out of the probabilities. If the observed mode is $\ell$ and the circular polarization sign is $\sigma=\pm1$, put $n=\ell-d-\sigma$. Removing the known shift leaves the squared Fourier coefficients of the unit phase function $e^{\mathrm i a\gamma\cos\theta}$ as the conditional law of $n$. These are the weights $J_n(a\gamma)^2$ from the [circular autocorrelation](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-four-leg-hopf-observer), where $J_n$ is the Bessel function of the first kind.

`ARGUED` A half-turn translation multiplies mode $n$ by $(-1)^n$. Taking the inner product of the translated phase function with itself at the original angle gives an odd-mode probability that can be counted directly. Writing $M(t)=\mathbb E\cos(\gamma t)$ gives

$$
P_{\rm odd}(a)=\frac12\left(1-\frac1{2\pi}\int_0^{2\pi}M(2a\cos\theta)\,d\theta\right).
$$

Each fixed nonempty finite zero table gives $P_{\rm odd}(a)=a^2\mathbb E(\gamma^2)/2+O(a^4)$. For the width-one full spectrum using the book's classical RH input, let $Z$ be the total normalizing mass. The [expansion at zero](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm) gives $M(t)=1+|t|\log|t|/(2Z)+O(|t|)$. Averaging $|\cos\theta|$, whose mean is $2/\pi$, gives $P_{\rm odd}(a)=a\log(1/a)/(\pi Z)+O(a)$. At a single frequency, Parseval's identity for the angular derivative gives $\mathbb E(n^2\mid\gamma)=a^2\gamma^2/2$. With pair weights proportional to $2/(1+\gamma^2)$ the full spectrum has $\mathbb E(n^2)=\infty$ at every $a>0$, while the parity probability remains defined.

<a id="mirror-midpoint-aperture-winding-overlap"></a>

**How much winding information survives if the observer accepts a fixed fraction of midpoint paths?** `MODEL` On the [coherent midpoint circle](#mirror-coherent-midpoint-fourier-modes) compare integer windings $d$ and $d+k$, with $k\ne0$. Let a window transmit each path coherently with real amplitude $\sqrt{w(\theta)}$, $0\le w\le1$. Record that the path passed and leave its position unresolved. Both preparations pass with probability $\alpha=\int w(\theta)\,d\theta/(2\pi)>0$. Since the direction marker has unit norm at every midpoint, the transmitted joint states have overlap

$$
F_k=\frac{1}{2\pi\alpha}\int_0^{2\pi}w(\theta)e^{\mathrm i k\theta}\,d\theta,\qquad
0\le |F_k|\le\frac{\sin(\pi\alpha)}{\pi\alpha}.
$$

`ARGUED` Rotate the complex plane to the direction of $F_k$. The objective is then the integral of $\cos(k\theta-\beta)$ at fixed total weight. Moving weight from a lower cosine value to a higher one increases the integral. Set $w=1$ where $\cos(k\theta-\beta)\ge\cos(\pi\alpha)$ and zero elsewhere. For any nonzero integer $k$ the phase covers the circle uniformly, giving the stated sine factor. The constant window $w=\alpha$ gives zero overlap. Convex combinations of these two windows realize every intermediate magnitude. For equal prior probabilities the optimal success probability conditional on passage is $(1+\sqrt{1-|F_k|^2})/2$.

Four equally spaced midpoints give an extreme example. Set $k=2$ and transmit two of the four midpoints. Adjacent points have opposite values of $e^{2\mathrm i\theta}$, so the normalized overlap is zero and discrimination is perfect. Opposite points have the same phase factor, giving unit overlap and optimal success probability $1/2$. Both windows transmit half the paths. The choice of directions accounts for the difference.

<a id="mirror-rh-midpoint-mode-tail"></a>

**What fraction of a full-spectrum zero-clock preparation escapes a finite window of angular modes?** `MODEL` Fix $0<2a<\log2$ in the [midpoint phase readout](#mirror-midpoint-rh-parity-clock). Write $p_n=\mathbb E J_n(a\gamma)^2$ for the mode probabilities of the width-one full paired spectrum. By [circular autocorrelation](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-four-leg-hopf-observer), $p_n$ is the $n$th Fourier coefficient of $H(\phi)=\mathbb E_\theta M(a x\cos\theta)$, where $x=2|\sin(\phi/2)|$ and $\theta$ is uniform.

`ARGUED` Let $Z$ be total spectral mass. The [analytic decomposition of the explicit formula at zero](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm) gives the first logarithmic term $[a/(\pi Z)]x\log x$ in $H$. Its coefficient uses $\mathbb E|\cos\theta|=2/\pi$. After this term is subtracted the first derivative has bounded variation. Indeed, near zero one can expand the analytic part in $x$ and average $\sinh(a x|\cos\theta|)\log(a x|\cos\theta|)$. The next logarithmic term is $O(x^3\log x)$ and a linear term contributes only a finite corner at zero. At the other angles all delays are below the first prime and the profile is smooth. The remainder therefore has Fourier coefficients $O(n^{-2})$. For $n\ge1$ the coefficient of $x^\alpha$ near $\alpha=1$ is

$$
-\frac{\Gamma(\alpha+1)\sin(\pi\alpha/2)}{\pi}\,
\frac{\Gamma(n-\alpha/2)}{\Gamma(n+1+\alpha/2)} .
$$

This follows from the beta integral for the cosine coefficient. Differentiating in $\alpha$ and using the gamma-ratio asymptotic gives $(\log n+O(1))/(\pi n^2)$ for the coefficient of $x\log x$. Thus, at fixed $a$ as the integer window size $B$ grows,

$$
p_n=\frac{a}{\pi^2Z}\frac{\log|n|}{n^2}+O(n^{-2}),\qquad
\Pr(|n|>B)\sim\frac{2a}{\pi^2Z}\frac{\log B}{B}.
$$

Summing over the two sides also gives $\mathbb E[|n|\mathbf1_{|n|\le B}]\sim a(\log B)^2/(\pi^2 Z)$. The positive absolute moment $\mathbb E|n|^r$ is finite precisely for $0<r<1$. These are full-spectrum asymptotics in the stated amplitude range.

<a id="mirror-midpoint-parity-prime-abel"></a>

**What becomes of a prime-power signal after averaging over the midpoint circle, and what does a scan recover?** `MODEL` Set $R=2a$ and use the [odd-mode population probability](#mirror-midpoint-rh-parity-clock) to define $G(R)=1-2P_{\rm odd}(R/2)$. Since $M$ is even, changing the angular cosine variable to the delay $t$ gives

$$
G(R)=\frac{2}{\pi}\int_0^R\frac{M(t)}{\sqrt{R^2-t^2}}\,dt,\qquad
\int_0^s\frac{R\,G(R)}{\sqrt{s^2-R^2}}\,dR=\int_0^s M(t)\,dt .
$$

`ARGUED` After exchanging the integrals, the inner integral is $\int_t^s R\,dR/\sqrt{(s^2-R^2)(R^2-t^2)}=\pi/2$, by substituting $R^2=t^2+(s^2-t^2)y$. Absolute integrability follows from $|M|\le1$. An exact continuous scan therefore recovers $M(s)$ after one differentiation. If the uniform error in $G$ is at most $\delta$, the recovered **integrated reading** $\int_0^s M$ has error at most $s\delta$. This bound applies before differentiation.

At $b=\log(p^k)>0$ the [full-spectrum explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) gives a derivative jump $J=\log(p)/(Z\sqrt{p^k})$ in $M$. After subtracting a smooth background, its new right-hand term begins with $J(t-b)$. Put $R=b+h$ and substitute $t=b+hy$. Since $\int_0^1 y/\sqrt{1-y}\,dy=4/3$, the new term in $G$ is

$$
\frac{8J}{3\pi\sqrt{2b}}\,h_+^{3/2}+O(h_+^{5/2}),\qquad h_+=\max(h,0).
$$

The contribution of delays bounded away below $b$ is smooth at $b$, including the integrable origin logarithm. The first derivative of $G$ stays continuous at the prime-power location. Its centered second difference divided by $h^{3/2}$ converges to the displayed coefficient. The first prime occurs at instrumental amplitude $a=(\log2)/2$.

<a id="mirror-finite-aperture-right-turn-continuation"></a>

**Can one more turn distinguish paths that display the same projected direction inside the observer's window?** `MODEL` Use the [finite-aperture midpoint experiment](#mirror-quarter-hop-finite-aperture). The two-hop path goes from $p$ through $v$ to $w$ and passes when $|t|\le\varepsilon$, where $t=p\cdot w$ and $0<\varepsilon\le1$. The instrument displays the normalized projection of $w$ into $p^\perp$ while the traveler remains at $w$. Continue from the actual endpoint by a great-circle quadrant whose initial tangent is perpendicular to the incoming tangent. Draw its endpoint $z$ uniformly on the unit circle in $v^\perp\cap w^\perp$. The direct path has predecessor $p$, so the same continuation rule gives $p\cdot z=0$.

`ARGUED` On the two-hop path $p\perp v$. Its projection into the continuation plane has length $\sqrt{1-t^2}$. With $\phi$ uniform on the circle, the conditional law of $p\cdot z$ at fixed $t$ is therefore $\sqrt{1-t^2}\cos\phi$. In the accepted population $t$ is uniform on $[-\varepsilon,\varepsilon]$, giving

$$
\mathbb E\!\left[(p\cdot z)^2\,\middle|\,|t|\le\varepsilon\right]
=\frac12\left(1-\frac{\varepsilon^2}{3}\right).
$$

The fully open window gives $1/3$. As the aperture shrinks to zero the acceptance probability tends to zero and the conditional reading tends to $1/2$. Thus the same projected direction law at every aperture can coexist with a detectable memory of the route after one common continuation. The actual endpoint and incoming path specify the plane for that continuation.

<a id="mirror-rh-midpoint-fifty-two-trials"></a>

**How many independent trials suffice to distinguish the first zero pair from the full spectrum by mode parity?** `MODEL` Set $a=1/40$ in the [midpoint zero-clock measurement](#mirror-midpoint-rh-parity-clock). In each independently prepared trial read one mode parity. Assume calibrated measurements and the two promised preparations, the first zero pair and the width-one full paired spectrum. For an ordinate $\gamma$ the odd-mode probability is $[1-J_0(\gamma/20)]/2$.

`ARGUED` The first pair has odd-mode probability below $0.06052$. The full-spectrum probability exceeds $0.21792$. For verification use the first 32 pairs from the [tabulated ordinates and total mass bound](#mirror-reunion-four-strip-zero-sign-test). Enclose each positive ordinate within $3\cdot10^{-9}$ of its tabulated value. Put $y=\gamma/20$ and sum $J_0(y)=\sum_{k\ge0}(-1)^k(y/2)^{2k}/(k!)^2$ through $k=40$ using interval arithmetic. These ordinates have $0<y<7$, so the absolute remainder is bounded by the magnitude of the term at $k=41$. Weight each odd probability by $2/(1+\gamma^2)$, sum and divide by the upper total mass bound $0.04614$. The resulting lower endpoint exceeds $0.2179254$. Every omitted pair makes a nonnegative contribution.

Run 52 trials. Classify the preparation as the full spectrum if at least seven outcomes are odd, and as the first pair otherwise. Under the first pair, the error probability is bounded by the upper tail $\Pr(X\ge7)<0.03639$ of $\operatorname{Bin}(52,0.06052)$. Under the full spectrum it is bounded by the lower tail $\Pr(X\le6)<0.04535$ of $\operatorname{Bin}(52,0.21792)$. Both bounds use finite binomial sums and their monotonicity in the success probability. They quantify sampling error under the specified independent preparation.

<a id="mirror-midpoint-prime-three-sample-noise"></a>

**Can three measurements at finite precision detect a prescribed prime-power response?** `MODEL` Use the [angular average](#mirror-midpoint-parity-prime-abel) $G=1-2P_{\rm odd}$ and measure at $b-h,b,b+h$, where $b=\log(p^k)$, $0<h<b$ and the window contains no other prime-power location. Compare two calibrated instrument models, one retaining the response of amplitude $J=\log(p)/(Z\sqrt{p^k})$ and one subtracting that known response. The local differential operator in the explicit formula is $\partial_t^2-1$, so a unit derivative jump contributes $\sinh(t-b)$ starting at $b$. Only the last of the three readings acquires the increment $JL_b(h)$, where

$$
L_b(h)=\frac2\pi\int_b^{b+h}\frac{\sinh(t-b)}{\sqrt{(b+h)^2-t^2}}\,dt
\ \ge\ \frac{8h^{3/2}}{3\pi\sqrt{2(b+h)}}.
$$

The lower bound uses $\sinh(t-b)\ge t-b$ and $b+h+t\le2(b+h)$. Each model can fit its own background $B$ with unknown offset and slope and an independently calibrated bound $|B''|\le K$. If each $G$ reading has absolute error at most $\epsilon$, uniform discrimination over this additive background and error model is possible exactly when

$$
J L_b(h)>2Kh^2+8\epsilon .
$$

`ARGUED` The second difference removes offset and slope. The background difference ranges over $[-Kh^2,Kh^2]$, all attained by quadratics. The errors contribute every value in $[-4\epsilon,4\epsilon]$. The sets of possible second differences are thus two such intervals displaced by the signal increment. If they overlap, take a common second difference. The two triples then differ by an affine function, which the backgrounds can absorb. Equality also permits a common record. For $p^k=2$ and $h=(\log3-\log2)/4$, the bound $Z<0.04614$ gives $JL_b(h)>0.230848$. With a calibrated $K\le10$ and absolute error at most $0.00316$ per $G$ reading, the three samples distinguish the models. For the raw odd-mode probabilities the corresponding sufficient error bound is $0.00158$ per reading.

<a id="mirror-four-midpoint-prime-corners"></a>

**How do prime corners appear when the midpoint circle is replaced by four directions?** `MODEL` In the [zero-clock parity measurement](#mirror-midpoint-rh-parity-clock), prepare four signed angles $\theta_j=\delta+j\pi/2$, $j=0,1,2,3$, in a uniform coherent superposition. Calibrate their delays $T+a\cos\theta_j$. Measure the four-point Fourier mode and circular polarization, then remove the known winding and polarization shifts. A residue modulo four determines the remaining mode's parity. Put $R=2a$, $c=\cos\delta,\ s=\sin\delta$ with $0\le\delta\le\pi/4$. A half-turn exchanges the two pairs of opposite labels, so

$$
G_{4,\delta}(R)=1-2P_{\rm odd}(R/2)=\tfrac12\bigl(M(cR)+M(sR)\bigr).
$$

`ARGUED` At orientation $\delta=0$ one has $M(R)=2G_{4,0}(R)-1$. At $\delta=\pi/4$ the reading is directly $M(R/\sqrt2)$. For $c>s>0$ the first prime corner is at $R=(\log2)/c$. Its right-minus-left derivative jump is $cJ_2/2$, with $J_2=\log2/(Z\sqrt2)$. The second location is the earlier of $(\log2)/s$ and $(\log3)/c$, with jumps added if they coincide. For instance, $c=4/5,\ s=3/5$ give the first two locations $5\log2/4$ and $5\log2/3$, both due to the prime two. The second jump is three quarters of the first. For equal rates the entire first jump is $cJ_2$. With the same zero input, the continuous circle gives a [three-halves power onset](#mirror-midpoint-parity-prime-abel) and the four directions retain a first-derivative jump. Changing the midpoint preparation tests the difference.

<a id="mirror-four-angle-clock-inverse"></a>

**Can a continuous scan at one fixed four-direction orientation untangle the two delays?** `MODEL` In the [four-midpoint preparation](#mirror-four-midpoint-prime-corners) take $0<s<c$, set $q=s/c$ and rescale the axis to $D(t)=G_{4,\delta}(t/c)=[M(t)+M(qt)]/2$. For $M$ continuous at zero with $M(0)=1$, repeated substitution gives

$$
M(t)-1=2\sum_{j=0}^{m-1}(-1)^j[D(q^jt)-1]+(-1)^m[M(q^mt)-1].
$$

`ARGUED` The remainder vanishes as $m\to\infty$, proving uniqueness from exact data. If $D$ has absolute error at most $\epsilon$ and a calibrated bound $|M(u)-1|\le\omega(u)$ is available, truncation at $m$ gives error at most $2m\epsilon+\omega(q^mt)$.

General positive spectra exhibit a concrete instability. Take $q=1/3$. In one preparation use the frequencies $3^j$ with even indices among $j=0,\ldots,2m-1$, and in the other use the odd indices. Give the $m$ frequencies equal weights in each preparation and sample either sign equally. The difference of means is $\Delta M(t)=m^{-1}\sum_j(-1)^j\cos(3^jt)$. At $t=\pi/4$ the cosines alternate between $\sqrt2/2$ and $-\sqrt2/2$, giving $\Delta M(\pi/4)=\sqrt2$. In the mixed reading the interior frequencies cancel, leaving $\Delta D(t)=[\cos(t/3)-\cos(3^{2m-1}t)]/(2m)$, bounded by $1/m$ on the entire axis. Thus over unrestricted finite even spectra, positivity alone supplies no frequency-independent stability modulus for this inverse. For the book's specified RH spectrum its origin expansion supplies additional information about $\omega$.

<a id="mirror-midpoint-rotated-grid-mode-error"></a>

**How closely does a finite grid with a fresh random orientation reproduce the continuous midpoint circle?** `MODEL` For the [midpoint zero clock](#mirror-midpoint-rh-parity-clock), use $N\ge3$ angles $\delta+2\pi j/N$, $0\le j<N$, in each trial. Draw the offset $\delta$ uniformly on $[0,2\pi/N)$ and independently of the trial frequency $\gamma$. Prepare and measure coherently on the selected grid with the discrete Fourier readout. Use the polarization reading to remove the shifts from winding and the direction marker. Let $b_k(\gamma)$ be the Fourier coefficients of the continuous phase $e^{\mathrm i a\gamma\cos\theta}$.

`ARGUED` At fixed $\gamma,\delta$ the probability of residue $r$ is $\big|\sum_j b_{r+jN}(\gamma)e^{\mathrm i(r+jN)\delta}\big|^2$, summed over integer $j$. This follows from orthogonality of exponentials on the finite grid. At fixed $\gamma$ the series converges absolutely. Averaging over $\delta$ removes every cross term between distinct $j$. Averaging the resulting nonnegative terms over frequency gives

$$
Q_r=\sum_{j\in\mathbb Z}p_{r+jN},\qquad p_k=\mathbb E|b_k(\gamma)|^2.
$$

For $N=2B+1$ report each residue as its representative in $[-B,B]$. Inside the window the reported mass at each point is at least $p_r$, and outside the window it is zero. Its total variation distance from the full mode law is therefore exactly $\sum_{|k|>B}p_k$. By the [full paired-spectrum window tail](#mirror-rh-midpoint-mode-tail), at fixed $0<2a<\log2$ this is asymptotic to $2a\log B/(\pi^2 ZB)$. This distance compares the distributions of the two measurements. Keeping the same grid orientation across trials retains coherent cross terms.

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

<a id="mirror-native-register-axis-ambiguity"></a>

**Does adding the exponents of each of the six address primes determine whether its axis returns after three steps?** `MODEL` Use the §38.18 squarefree address $N\mid30030$ for each selected bilateral rotor. Read the three unoriented axes of $i,j,k$. The right factor induces one of two opposite three-cycles on these axes. Write $\chi(N)=(N\mid71)$ for the Legendre symbol modulo 71. Its values on the address primes $2,3,5,7,11,13$ are $+,+,+,-,-,-$, respectively. For right-trigram signs $\beta_l$ this gives $\chi(N)=-\beta_1\beta_2\beta_3$. Direct conjugation of $i$ takes it to the $j$ axis precisely when $\beta_1\beta_2\beta_3=1$. After choosing which three-cycle to call positive, the steps are thus $\chi(N)$ up to a common sign. The final axis returns exactly when their sum vanishes modulo three.

`ARGUED` Compare the addresses in chronological order $(1,462,1)$ and $(14,33,1)$. Each address has the same left and right trigram, so the signed starting station $1$ stays fixed throughout. Both address products are $462$, giving identical aggregate exponents in all six prime registers. The first word has characters $(+,+,+)$ and conjugation takes $i$ to $-i$. The second has characters $(-,-,+)$ and takes $i$ to $j$. Only the first returns to $[i]$. There is no return at depth one. At depth two the axis returns precisely for opposite characters, which the character of the address product determines. Therefore three is the smallest fixed depth at which equal aggregate ledgers can mask different returns. This comparison uses the rotor actions of selected addresses. Running a first-divisible-fraction priority program additionally depends on the input registers.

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
