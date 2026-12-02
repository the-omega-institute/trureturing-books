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

- <a id="mirror-orthogonal-signed-endpoint-law"></a> [Can one quadrant and two successive quadrants from the same point have identical signed endpoint distributions?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-orthogonal-signed-endpoint-law)
- <a id="mirror-native-signed-subdivision-recurrence"></a> [If spatial frames are uniform after every subdivision, how does the central sign evolve?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-native-signed-subdivision-recurrence)
- <a id="mirror-orthogonal-spin-unknown-endpoint"></a> [When one and two quadrants have the same signed endpoint distribution, how well can a spin identify the route on a single trial?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-orthogonal-spin-unknown-endpoint)
- <a id="mirror-orthogonal-literal-one-fixed-pointer"></a> [Can a single spatial pointer set before departure distinguish the one- and two-quadrant protocols at every endpoint?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-orthogonal-literal-one-fixed-pointer)

- <a id="mirror-arc-native-best-sign-section"></a> [Can a different sign convention for each tetrahedral rotation make one draw and two draws equivalent at the signed endpoint?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-arc-native-best-sign-section)
- <a id="mirror-arc-literal-pointer-prime-gains"></a> [Can the one- and two-quadrant experiment feed a zero clock and recover the initial pointer direction?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-arc-literal-pointer-prime-gains)
- <a id="mirror-orthogonal-spin-repeated-clocks"></a> [How far do $k$ independent trips improve the single-spin reading?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-orthogonal-spin-repeated-clocks)
- <a id="mirror-arc-native-unread-two-step-signs"></a> [How well can an observer recover the signed endpoint when some intermediate readings are missing?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-arc-native-unread-two-step-signs)

- <a id="mirror-minimal-arc-time-profile"></a> [How far apart can two clocks read if they start together, pass the midpoint of the same spatial arc together, and reunite at its endpoint?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-minimal-arc-time-profile)
- <a id="mirror-arc-omitted-midpoints-prime-corner"></a> [Can the first prime-power corner measure the sign bias after intermediate observations are lost?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-arc-omitted-midpoints-prime-corner)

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

- <a id="mirror-round-shell-one-two-orthogonal-same-clocks"></a> [Can one and two right-angle joins on the same compact three-sphere give equal lengths, equal clock readings and identical terminal vector transport?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-round-shell-one-two-orthogonal-same-clocks)
- <a id="mirror-round-shell-equal-route-aperture-cut"></a> [Can the latitude sweep in the equal-clock, one- and two-join example be reduced to half a turn?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-round-shell-equal-route-aperture-cut)
- <a id="mirror-antipodes-great-arc-right-join-classification"></a> [If the past and future poles are antipodes on $S^3$, how does the choice of admissible arcs affect the one- versus two-turn comparison?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-antipodes-great-arc-right-join-classification)
- <a id="mirror-antipodes-right-joins-bisector-spin"></a> [Which direct semicircle reproduces the terminal pointer transport for two orthogonal equatorial joins?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-antipodes-right-joins-bisector-spin)
- <a id="mirror-pole-clock-spin-circle-of-routes"></a> [Do the terminal pole-to-pole transport and a zero clock recover both equatorial waypoints?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-pole-clock-spin-circle-of-routes)
- <a id="mirror-pole-circle-four-coherent-memory-copies"></a> [How many directional memories distinguish preparations on the unresolved circle of pole-to-pole paths?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-pole-circle-four-coherent-memory-copies)
- <a id="mirror-pole-circle-memory-error-exponent"></a> [How does the error change when the four records of one waypoint direction are extended to any number $n$?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-pole-circle-memory-error-exponent)
- <a id="mirror-round-one-two-join-detuning-first-prime"></a> [How sensitively can a zero phase clock detect a departure from the equal-clock one- and two-turn itineraries?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-round-one-two-join-detuning-first-prime)

- <a id="mirror-poles-equal-clock-midpoint-transport"></a> [If two paths leave the same pole, meet at the equator and meet again at the antipode with equal proper-time phases at both events, what can still be measured in transit?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-poles-equal-clock-midpoint-transport)
- <a id="mirror-pole-midpoint-clock-speed-threshold"></a> [With a speed cap, how large a detour can still match both clocks at the equator and the antipode?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-pole-midpoint-clock-speed-threshold)
- <a id="mirror-pole-midpoint-pointer-reconstructs-waypoints"></a> [How much of the route can a single intermediate reading recover in the experiment with equal clocks at the equator and antipode?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-pole-midpoint-pointer-reconstructs-waypoints)
- <a id="mirror-pole-midpoint-pointer-angular-resolution"></a> [How does finite precision of the midpoint pointer affect the recovered waypoints?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-pole-midpoint-pointer-angular-resolution)
- <a id="mirror-pole-midpoint-spin-two-passes"></a> [If a spin replaces the oriented midpoint pointer, how well can one measurement identify opposite waypoint orders?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-pole-midpoint-spin-two-passes)
- <a id="mirror-pole-tilted-spin-four-way-record"></a> [How does a four-direction memory perform when spatial transport itself prepares the spin records?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-pole-tilted-spin-four-way-record)
- <a id="mirror-pole-midpoint-whichway-visibility"></a> [If an observer marks the spin at the shared equatorial clock event and both arms continue coherently to the antipode, what appears at the terminal port?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-pole-midpoint-whichway-visibility)
- <a id="mirror-pole-midpoint-detector-axis-knowledge"></a> [Can changing the direction of the memory measurement reveal more route information at the same terminal fringe visibility?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-pole-midpoint-detector-axis-knowledge)
- <a id="mirror-pole-marked-clock-two-calibrations"></a> [When both the midpoint marker and a clock delay affect port brightness, how can they be measured separately?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-pole-marked-clock-two-calibrations)
- <a id="mirror-pole-marker-random-axis-disclosure"></a> [When a midpoint analyzer axis can be randomized and logged, when should it lie in the transverse plane?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-pole-marker-random-axis-disclosure)
- <a id="mirror-pole-complex-marker-phase-disk"></a> [Can a terminal fringe change when the midpoint marker states differ only by phase and their record alone cannot identify the route?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-pole-complex-marker-phase-disk)
- <a id="mirror-pole-marker-optimal-finite-axis-catalogue"></a> [If a random transverse axis must come from $K$ settings, how much worst-case resolution remains?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-pole-marker-optimal-finite-axis-catalogue)
- <a id="mirror-pole-marking-hexagram-hours"></a> [When the 64 hexagram gates choose the midpoint spin analyzer, do one and two updates supply the same route information?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-pole-marking-hexagram-hours)
- <a id="mirror-pole-hexagram-minimum-axis-labels"></a> [Can the six signed outcomes of the hexagram-generated analyzer be compressed into fewer log labels?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-pole-hexagram-minimum-axis-labels)

- <a id="mirror-hexagram-coherent-path-sum"></a> [What endpoints do one and two rounds of the 64 gates give when the gate labels remain coherent and are then erased?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-hexagram-coherent-path-sum)
- <a id="mirror-hexagram-one-two-same-program-ray"></a> [Can one and two updates in the finite 64-gate path sum give exactly the same program ray?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-hexagram-one-two-same-program-ray)
- <a id="mirror-hexagram-signed-lift-parity"></a> [What remains of the coincident one- and two-step rays if the observer can compare separate labels for $q$ and $-q$ coherently?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-hexagram-signed-lift-parity)
- <a id="mirror-hexagram-one-two-rh-swap-prime"></a> [How can a zeta-zero clock reveal a phase error when the one- and two-step program rays coincide?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-hexagram-one-two-rh-swap-prime)
- <a id="mirror-hexagram-all-equal-one-two-phase-masks"></a> [Which phase choices for the uniformly controlled 64 gates give the same program ray after one and two steps?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-hexagram-all-equal-one-two-phase-masks)
- <a id="mirror-hexagram-signed-phase-fidelity-bound"></a> [Can retuning the three gate phases erase the step-count difference in the twenty-four-label program?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-hexagram-signed-phase-fidelity-bound)
- <a id="mirror-hexagram-discrete-haar-endpoint-test"></a> [How can an endpoint measurement test whether the 64-gate path sum reproduces a continuous rotor average?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-hexagram-discrete-haar-endpoint-test)
- <a id="mirror-hexagram-input-odd-weight-optimum"></a> [Which preparation of the two signs at the starting rotor best distinguishes one successful step from two?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-hexagram-input-odd-weight-optimum)

- <a id="mirror-hexagram-two-rotor-cuts-seventh-moments"></a> [Can two readings of the same endpoints at different orientations remove the sixth-degree discrepancy from the continuous average?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-hexagram-two-rotor-cuts-seventh-moments)
- <a id="mirror-hexagram-uniform-two-step-source"></a> [The two-orientation endpoint average needs a uniform rotor input. How many native gate steps suffice?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-hexagram-uniform-two-step-source)
- <a id="mirror-hexagram-rational-cut-signed-error"></a> [If a rational unit rotor approximates the second reading orientation, how large does the angular error look to an observer?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-hexagram-rational-cut-signed-error)
- <a id="mirror-hexagram-rotor-readout-paired-zero-corners"></a> [If a zeta-zero clock turns the observer's cut, how do the axial and mixed moments locate the reference orientation?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-hexagram-rotor-readout-paired-zero-corners)
- <a id="mirror-hexagram-heat-endpoint-positive-time"></a> [Starting at the same unit rotor, how soon can an endpoint distinguish the finite gate paths from continuous diffusion?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-hexagram-heat-endpoint-positive-time)

- <a id="mirror-hexagram-first-equator-26"></a> [With both poles fixed, can a first equator crossing identify the 64-gate paths?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-hexagram-first-equator-26)
- <a id="mirror-hexagram-first-equator-least-degree"></a> [Does the first equator crossing really need an eighth-degree measurement?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-hexagram-first-equator-least-degree)
- <a id="mirror-hexagram-antipodal-bridge-first-hit-counts"></a> [How does the actual first-hit distribution for uniform addresses compare with the weights matching seven degrees of moments?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-hexagram-antipodal-bridge-first-hit-counts)
- <a id="mirror-hexagram-antipodal-two-right-count"></a> [How many three-step antipodal bridges actually make two right turns?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-hexagram-antipodal-two-right-count)
- <a id="mirror-hexagram-native-semicircle-pointer-gap"></a> [A smooth semicircle can reproduce the endpoint pointer of a twice-orthogonal gate path. Can native gates trace that semicircle?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-hexagram-native-semicircle-pointer-gap)
- <a id="mirror-hexagram-native-semicircle-mixture-gap"></a> [Can an observer reproduce the two right turns by randomly choosing an available smooth semicircle and reading the mean pointer?](ch03-s04-s08-s02-equal-clock-routes-and-radial-shells.md#route-shell-hexagram-native-semicircle-mixture-gap)

<a id="mirror-hexagram-coherent-pointer-half"></a>

**Can coherent erasure at the endpoint recover the two-turn transport despite the [mean-pointer discrepancy](#mirror-hexagram-native-semicircle-mixture-gap)?** `MODEL` Encode the pointer as a coherent three-dimensional state. Use common endpoint frames and align branch clocks, phases and auxiliary records. A control selects one native smooth semicircle. Normalized control preparation and a rank-one success projection give a successful operation $K=\sum_n z_n H_n$, with $\sum_n|z_n|\le1$ by Cauchy–Schwarz.

`ARGUED` Put $w=(i+j)/\sqrt2$ and $n_\pm=(i+j\pm k)/\sqrt3$. Substitution in $H_n=I-2nn^\mathsf T$ gives
$$
H_w=\tfrac34(H_{n_+}+H_{n_-})-\tfrac12 H_k.
$$
Prepare the three paths with amplitudes equal to the square roots of $3/8,3/8,1/4$, apply a minus sign on the $k$ branch and project back onto the prepared control. Then $K=H_w/2$ and the success probability is $1/4$ on every pointer input. Upon success the transport agrees with the two-turn target, including its action on a pointer entangled with a reference.

Two matrix elements bound the success rate directly. Put $L(X)=X_{kk}-X_{ij}$. Every native axis or body-diagonal semicircle has $|L(H_n)|\le1$, while $L(H_w)=2$. If $K=cH_w$, it follows that $2|c|\le\sum_n|z_n|\le1$. Thus $1/4$ is optimal for one controlled route choice and one rank-one success projection. Recording the success flags still identifies the preparation statistically.

<a id="mirror-hexagram-shared-control-spin-or-pointer"></a>

**Can the same [coherently erased paths](#mirror-hexagram-coherent-pointer-half) serve either a pointer or a spin probe?** `MODEL` Fix the book's [left-invariant spin reference](#mirror-antipodes-right-joins-bisector-spin). An oriented semicircle has spin transport $S_n=-n$, which changes sign on reversing $n$. The probe belongs to the direct sum of distinguishable pointer and spinor sectors. The target acts as $H_w$ and $S_w$ on these sectors, with calibrated relative phases.

`ARGUED` For a spinor alone, equally weighted preparation and erasure on $n_\pm=(i+j\pm k)/\sqrt3$ give $(S_{n_+}+S_{n_-})/2=\sqrt{2/3}\,S_w$. Every allowed semicircle obeys $|n\cdot w|\le\sqrt{2/3}$. Projecting the successful operator's spin coefficient onto $w$ therefore bounds the success probability by $2/3$, which this choice attains.

Now require one control to give the same success amplitude in both sectors. Keep the [pointer experiment's](#mirror-hexagram-coherent-pointer-half) line probabilities $3/8,3/8,1/4$ and its minus sign on the third line. On each body-diagonal line choose the two orientations with conditional probability difference $\sqrt{2/3}$. Balance the two orientations on the $k$ line. Orientation reversal preserves the pointer transport. The $k$ spin contributions cancel and the body diagonals give $(3/8)\sqrt{2/3}(S_{n_+}+S_{n_-})=S_w/2$. The common success operation is $(H_w\oplus S_w)/2$, with probability $1/4$ on every superposition of sectors. The pointer sector already enforces the matching upper bound.

<a id="mirror-hexagram-shared-path-tensor-witness"></a>

**If a pointer and a spinor travel together, does the [simulation of either probe](#mirror-hexagram-shared-control-spin-or-pointer) reproduce every joint reading?** `MODEL` Carry both probes on the selected smooth route, which applies $H_n\otimes S_n$. Compare process amplitudes coherently at the endpoint. One controlled route choice followed by erasure gives an operator in the complex linear span of these tensor products. Keep $w=(i+j)/\sqrt2$.

`ARGUED` For a pointer operator $A$ take $h(A)=A_{kk}-A_{ii}$. For a spin operator $B$ take $s(B)$ to be minus its quaternion $j$ coefficient, extended complex linearly. A calibrated process reference can read the linear functional $h\otimes s$. On a single semicircle its value is
$$
h(H_n)s(S_n)=2(n_i^2-n_k^2)n_j.
$$
It vanishes for every native axis. Every body diagonal satisfies $n_i^2=n_k^2$, so it also vanishes there. Every coherent sum preserves this zero. The two-turn target $H_w\otimes S_w$ gives $1/\sqrt2$. Hence a shared smooth-route address permits no nonzero success amplitude that reproduces the entire joint transport.

With independent route controls on the two probes, [pointer success](#mirror-hexagram-coherent-pointer-half) at $1/4$ and [spin success](#mirror-hexagram-shared-control-spin-or-pointer) at $2/3$ give joint success probability $1/6$. Whether the two probes are required to travel together changes the observable result.

<a id="mirror-hexagram-coherent-pointer-rh-delay"></a>

**How can a clock mismatch be detected in the [coherent smooth-path simulation](#mirror-hexagram-coherent-pointer-half)?** `MODEL` Use the ultrastatic product of the unit sphere and time, in units with light speed one. The two-turn path has length $3\pi/2$, travels at $3/5$ and arrives at $T=5\pi/2$ with proper time $2\pi$. Each body-diagonal semicircle travels at $4/5$ and waits $5\pi/4$ before arrival, matching both clocks. The third semicircle, through $k$, travels at $3/5$ and waits $5\pi/6$. It arrives simultaneously with proper time $13\pi/6$. Its excess proper time is $D=\pi/6$. Erase all other distinguishing records and use a common zero clock so this arm retains the phase $e^{i\delta}$, where $\delta=g\gamma D$.

`ARGUED` The success operation becomes $K(\delta)=H_w/2+(1-e^{i\delta})H_k/4$. In separate preparations aim the pointer along $w=(i+j)/\sqrt2$ and $v=(i-j)/\sqrt2$. Averaging over the [normalized paired-zero clock](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) gives the per-attempt success probabilities
$$
P_w=\frac{1+F_\eta(gD)}8,\qquad
P_v=\frac{5-3F_\eta(gD)}8,\qquad
P_v-P_w=\frac{1-F_\eta(gD)}2.
$$
At zero gain both preparations give $1/4$. In the full-spectrum explicit formula the difference meets its first positive prime corner at $g=6\log2/\pi$, with right-minus-left derivative jump $-\pi\eta\log2/(12Z\sqrt2)$. Counting the successes and failures separately for the two input preparations gives this readout.

<a id="mirror-hexagram-rational-second-catalog-tensor"></a>

**The [joint probe](#mirror-hexagram-shared-path-tensor-witness) distinguishes the original smooth routes. What changes if the same gate set can be operated at one additional rational orientation?** `MODEL` Fix the target and observation frame. Add a gate setting physically rotated about $k$ with cosine $3/5$ and sine $4/5$. Together the original and rotated settings supply smooth semicircles with directions
$$
n_1=i,\quad n_2=j,\quad n_3=(3i+4j)/5,\quad n_4=(-4i+3j)/5 .
$$
Both probes travel on the same route in each arm. Erase coherently using a common calibrated endpoint frame.

`ARGUED` Set $a=(7,-7,35,5)/(24\sqrt2)$. Expanding the four independent planar cubic coefficients gives $\sum_r a_r n_r^{\otimes3}=w^{\otimes3}$ for $w=(i+j)/\sqrt2$. Contracting two indices gives $\sum_r a_r n_r=w$ as well. With $H_n=I-2nn^\mathsf T$ and $S_n=-n$, the two identities imply $\sum_r a_r H_{n_r}\otimes S_{n_r}=H_w\otimes S_w$. Write $L=\sum_r|a_r|=9/(4\sqrt2)$. Preparing and projecting with amplitudes $\sqrt{|a_r|/L}$ and applying the sign of $a_r$ on each branch gives state-independent success probability $1/L^2=32/81$.

A single route still faces an arithmetic restriction. A rational orthogonal map taking an axis or a body diagonal to the line of $w$ would send its integer direction vector to $(\lambda,\lambda,0)$ for a rational $\lambda$. Norm preservation forces $2\lambda^2=1$ or $3$, neither of which has a rational solution. The four rationally oriented amplitudes nevertheless give the exact joint transport.

<a id="mirror-hexagram-rational-joint-success-supremum"></a>

**With [an additional rational orientation](#mirror-hexagram-rational-second-catalog-tensor), how close can success get to one while the joint transport stays exact?** `MODEL` Fix $w=(i+j)/\sqrt2$ and allow finitely many rational spatial rotations of the available gates. The control selects a single route and the endpoint erasure has one coherent success port. First use the four directions $i,j,ci+sj,-si+cj$ with positive rational $c,s$ satisfying $c^2+s^2=1$.

`ARGUED` Expanding the four cubic tensors gives a decomposition of $w^{\otimes3}$ with coefficients
$$
(a_1,a_2,a_3,a_4)=\frac{(s^2-c^2,\ c^2-s^2,\ c+s,\ s-c)}{2\sqrt2\,cs}.
$$
The preceding joint pointer–spin construction succeeds with probability $L^{-2}$, where $L=\sum_r|a_r|=(\max(c,s)+|s^2-c^2|)/(\sqrt2\,cs)$. Take rational $r$ tending to $\sqrt2-1$ and set $c=(1-r^2)/(1+r^2)$, $s=2r/(1+r^2)$. Then $L\to1$. Every accepted transformation is already exact. Its probability approaches one.

Suppose a finite setting succeeded with probability one. Write $U_n=H_n\otimes S_n$ for the joint unitary on each arm and $z_n$ for its coefficient. All $U_n$ have the same Hilbert–Schmidt norm and $\sum|z_n|\le1$. Equality in the triangle inequality forces each contributing $U_n$ to be proportional to $U_w$ by a phase. Equality of simple tensors then makes the pointer reflections proportional. Their traces are one, so the reflections coincide and $n=\pm w$. The [rational norm constraint](#mirror-hexagram-rational-second-catalog-tensor) excludes such an individual route. One is thus the supremum for these exact simulations, and every finite rational setting has success probability strictly below one.

<a id="mirror-hexagram-joint-choi-one-sided"></a>

**When the [pointer and spinor travel together](#mirror-hexagram-shared-path-tensor-witness), can a single endpoint measurement identify the two-turn target with zero false alarms on native smooth paths?** `MODEL` Prepare the six-dimensional joint probe maximally entangled with a six-dimensional reference. Transport along $n$ produces the normalized process vector $v_n=\operatorname{vec}(H_n\otimes S_n)/\sqrt6$. At the endpoint measure the projector onto the orthogonal complement of the span of the native smooth process vectors. Every native smooth route and every coherent combination gives zero counts in that port.

`ARGUED` Put $d=m\cdot n$. The process-vector inner product is $d(4d^2-1)/3$, since the trace of the pointer matrix product is $4d^2-1$ and the spin matrix inner product is $2d$. For integer-direction calculations set $V_a=\|a\|^3 v_{a/\|a\|}$. Its Gram inner product is
$$
G(a,b)=\frac{4(a\cdot b)^3-(a\cdot b)\|a\|^2\|b\|^2}{3}.
$$
Take $a=i+j$, so $\|V_a\|^2=8$, and let $b_\pm=i+j\pm k$. Compare
$$
B=(V_i+V_j)/2+(V_{b_+}+V_{b_-})/4
$$
with $V_a$ by taking inner products against the three axes and four representatives of the body-diagonal lines. The formula gives matching entries throughout: $2/3$ on each of $i,j$, $20/3$ on each of $b_+,b_-$, and zero on the remaining directions. Thus $B$ is the orthogonal projection and $\|B\|^2=4$. The target clicks in the selected port with probability $(8-4)/8=1/2$. Any positive measurement effect with zero false alarms on all smooth routes must annihilate their whole span. On this fixed preparation its detection probability is therefore at most $1/2$.

<a id="mirror-hexagram-uniform-address-joint-synthesis"></a>

**What address resources does the [exact synthesis with four rational directions](#mirror-hexagram-rational-second-catalog-tensor) require?** `MODEL` Prepare and erase the uniform state on $N=64^m$ address strings, $m\ge1$. Decode each address to one of the four semicircles and one sign $+1$ or $-1$. The radix is 64 and the routing table is part of the experiment. Let $d_j$ be the excess of positive over negative addresses for route $j$. The success operator is $N^{-1}\sum_j d_jU_j$, with $U_j=H_{n_j}\otimes S_{n_j}$.

`ARGUED` The four $U_j$ are linearly independent. Taking the pointer partial trace recovers the linear coefficient because $\operatorname{tr}H_n=1$. Removing the linear term from the original matrix elements then recovers $n^{\otimes3}$. The four planar cubic tensors are independent by the homogeneous Vandermonde determinant for four distinct projective directions. Exact synthesis therefore forces the net address counts to be a multiple of $(7,-7,35,5)$. Its entries have greatest common divisor one, so the multiplier is an integer. Each positive multiple costs at least $54$ addresses, giving the maximum $t=\lfloor N/54\rfloor$. The remaining $N-54t$ addresses come in pairs and can cancel with opposite signs on the same route. Thus the optimal success probability is
$$
P_m=\frac{1152}{N^2}\left\lfloor\frac{N}{54}\right\rfloor^2 .
$$
One layer of 64 addresses gives $P_1=9/32$. Increasing the control depth brings $P_m$ to the limit $32/81$. Since three divides $54$, no finite $64^m$ removes the remainder.

<a id="mirror-hexagram-double-catalog-joint-optimum"></a>

**Can the body-diagonal semicircles improve joint success when all routes in the [two settings with cosine $3/5$ and sine $4/5$](#mirror-hexagram-rational-second-catalog-tensor) are available?** `MODEL` One control can choose any smooth axis or body-diagonal semicircle in either setting. The pointer and spinor travel together. A single coherent success port must implement $U_w=H_w\otimes S_w$ exactly on every input.

`ARGUED` For $n=(x,y,z)$ take the cubic
$$
f(n)=x^3+\tfrac92x^2y-y^3.
$$
It is a linear reading of the joint process amplitude. The pointer partial trace gives the linear spin coefficient. Removing the linear term from the joint matrix entries gives every component of $n^{\otimes3}$. On the four planar directions $i,j,(3i+4j)/5,(-4i+3j)/5$, the values of $f$ are $1,-1,1,1$. On $k$ it vanishes. Insert the unnormalized body-diagonal planar coordinates $(\pm1,\pm1)$ or their rotated images into the cubic. The values are $\pm9/2$ or $\pm5/2$. Normalizing divides by $3\sqrt3$, giving absolute value at most $\sqrt3/2$. Reversing a direction changes the sign.

Every available semicircle thus has $|f(n)|\le1$, while $f(w)=9/(4\sqrt2)$. If $cU_w=\sum_n z_nU_n$ is the success operation, then $|c| f(w)\le\sum_n|z_n|\le1$. The success probability is at most $32/81$, attained by the [four-axis construction](#mirror-hexagram-rational-second-catalog-tensor). Saturation forces every body-diagonal contribution to have zero weight.

<a id="mirror-hexagram-perfect-one-shot-shared-probe"></a>

**Can changing the [joint probe preparation](#mirror-hexagram-joint-choi-one-sided) raise the two-turn detection probability from one half to one?** `MODEL` Take the calibrated oriented target bisector $w=(i+j)/\sqrt2$ and set $t=(i-j)/\sqrt2$. Prepare a spin-one coherent pointer and a spin-half probe polarized along the same direction $d$. Use the four directions $+k,-k,+t,-t$ with weights $1/6,1/6,1/3,1/3$. Keep a coherent purification using four orthogonal reference labels and denote the full input by $\Psi$. At the endpoint project onto the known target output $(U_w\otimes I)\Psi$.

`ARGUED` Put $a=w\cdot n$. The relative spin rotor is $g=(-w)^\dagger(-n)=-wn=a-w\times n$. Its spatial rotation $R(g)$ gives the relative pointer transport, since $R(-n)=-H_n$. The joint relative transport is therefore $R(g)\otimes g$. A spin-one coherent state is the symmetric product of two aligned spin-half states. For three aligned factors the matrix element is the cube of $a\pm i(w\times n)\cdot d$, with the sign depending on the spin convention. Pairing opposite polarizations cancels the imaginary part. With $b=t\cdot n$ and $c=k\cdot n$, the overlap between the target output and the candidate output reduces to
$$
\langle\Psi|(U_w^\dagger U_n\otimes I)|\Psi\rangle
=a(a^2-b^2-2c^2).
$$
For axes $i,j$ we have $a^2=b^2,c=0$. On the $k$ axis $a=0$. A body diagonal has either $a=0$ or $b=0$ and $a^2=2c^2$. Every native smooth semicircle therefore has zero overlap, as does every coherent combination. The two-turn target has overlap one. This ideal endpoint measurement distinguishes the specified target from these smooth routes in one traversal. It uses a known bisector, shared transport and a reference kept coherent through readout.

<a id="mirror-hexagram-unknown-bisector-universal-port"></a>

**If the laboratory axes are known but the two-turn bisector is unknown, how often can a [joint probe](#mirror-hexagram-joint-choi-one-sided) detect the bends in one traversal?** `MODEL` Any of the six unoriented face-diagonal lines may be the target. Send the pointer and spinor together once and allow a retained reference. Require one success port with zero false alarms for every native smooth semicircle. Score the least detection probability over the six targets.

`ARGUED` Cube rotations permute the six targets transitively. Average any strategy over these rotations and retain the setting label. Each target now has the original average detection probability. The input can be purified. The six-dimensional probe splits into spin $3/2$ and spin $1/2$ sectors, still inequivalent and irreducible on the binary octahedral group. For the identity, six quarter turns, eight third turns and nine half turns, the spin-$3/2$ character magnitudes are $4,0,1,0$ and the spin-$1/2$ magnitudes are $2,\sqrt2,1,0$. The two characters have zero inner product. The symmetrized probe density is therefore uniform in each sector with weight $p$ on spin $3/2$.

Put $d=m\cdot n$. The two sectors give normalized output overlaps $2d^3-d$ and $d$, respectively, hence $G_p(d)=2p\,d^3+(1-2p)d$. Write $v_n$ for the output at unit direction $n$ and $V_a=\|a\|^3 v_{a/\|a\|}$. For $a=i+j$, the [projection onto the native smooth span](#mirror-hexagram-joint-choi-one-sided) is again $B=(V_i+V_j)/2+(V_{i+j+k}+V_{i+j-k})/4$, as one checks by taking the seven inner products using $G_p$. The squared residual is $6p$ out of $\|V_a\|^2=8$. Every zero-false-alarm port annihilates the smooth span, giving the bound $3p/4$. A purification of the uniform spin-$3/2$ input and projection onto that span's orthogonal complement attain **$3/4$** on all six lines with a single port.

<a id="mirror-hexagram-first-hit-pulse-reads-order"></a>

**The routes through $i,j$ and $j,i$ share their bisector. Can one operation during travel reveal their order?** `MODEL` Both paths run from $p=1$ to $-p$ along three quarter circles at speed $3/5$, taking coordinate time $5\pi/2$ and proper time $2\pi$. Their endpoint pointer, spin and zero clocks coupled only to total proper time agree. Trigger an ideal pulse on the first equator hit that reverses the phase of the pointer component along $p$, acting as $I-2pp^\mathsf T$. At each equator point $p$ is a unit tangent, so the pulse requires no prior identification of the first waypoint.

`ARGUED` Let $u$ be that first waypoint and $P_u$ the transport from the north pole to $u$. The first leg sends $P_uu=-p$, so the pulse pulled back to the input frame is $P_u^{-1}(I-2pp^\mathsf T)P_u=I-2uu^\mathsf T$. Removing the common known transport $H_w$ at the endpoint leaves exactly this operation. Prepare $x=(i+k)/\sqrt2$. A first hit at $i$ gives $(-i+k)/\sqrt2$ and a first hit at $j$ gives $(i+k)/\sqrt2$. These states are orthogonal, permitting a single ideal readout to distinguish the two orders. The additional observable comes from the pulse at first passage. On the real tangent space the pulse has determinant minus one. Its negative is a spatial half-turn about the polar tangent, producing the same two orthogonal final rays.

<a id="mirror-hexagram-first-hit-rh-order-clock"></a>

**With both paths synchronized in total proper time, can a [first-equator pulse](#mirror-hexagram-first-hit-pulse-reads-order) driven by the zero clock distinguish the waypoint order?** `MODEL` Compare first $i$ then $j$ with first $j$ then $i$. Set $\delta=g\gamma$, drawing a signed ordinate with the [zero clock using the frozen classical RH](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) and normalized characteristic function $F_\eta$. At first passage multiply the polar component of the pointer by $e^{i\delta}$. Path lengths, speeds, total proper times and endpoint calibration agree. Prepare $x=(i+k)/\sqrt2$ and detect $y=(-i+k)/\sqrt2$ in the calibrated output.

`ARGUED` A first hit at $i$ gives $(e^{i\delta}i+k)/\sqrt2$ after calibration. A first hit at $j$ always gives $x$. Pairing makes $F_\eta(g)$ real. Averaging over the hidden ordinate makes the first output diagonal in $x,y$ with weights $(1+F_\eta(g))/2,(1-F_\eta(g))/2$. The $y$ port therefore never falsely reports first $i$ on the other order, and detects first $i$ with probability $[1-F_\eta(g)]/2$. This is the best such rate for the specified input since a zero-false-alarm effect must annihilate $x$. For equally likely orders with a guess required every time, the optimal correctness is $(3-F_\eta(g))/4$. The full-spectrum port probability has its first positive prime corner at $g=\log2$, with right-minus-left derivative jump $-\eta\log2/(2Z\sqrt2)$. The location of the pulse produces the distinction although the total clock difference vanishes.

<a id="mirror-hexagram-first-hit-all-ordered-classes"></a>

**How finely does a [first-hit phase pulse](#mirror-hexagram-first-hit-pulse-reads-order) resolve the twenty-four ordered waypoint pairs?** `MODEL` Multiply the polar component by a known $z=e^{i\delta}$ on first passage. Repeat the same unknown route and reconstruct its full three-dimensional endpoint pointer operation up to a common phase. In the $i,j$ plane let $s=\pm1$ be the product of the two waypoint coordinate signs. The spectator axis $k$ stays fixed.

`ARGUED` The endpoint operation is $H_w[I+(z-1)uu^\mathsf T]$, where $u$ is the first waypoint. Fix the common phase using the spectator component. In the $i,j$ plane the orders starting on the $i$ and $j$ axes give respectively
$$
-s\begin{pmatrix}0&1\\z&0\end{pmatrix},\qquad
-s\begin{pmatrix}0&z\\1&0\end{pmatrix}.
$$
The unique nonzero diagonal entry identifies the spectator and separates the three coordinate planes. Within a plane, for $z\ne\pm1$ the two off-diagonal entries identify both $s$ and the first axis. This gives twelve distinct processes, each retaining only the ambiguity of reversing both waypoints. For $z=1$ only the sign product is visible within a plane. For $z=-1$, reversing that product and swapping the order leave the matrix unchanged. Both cases give six processes. The half-cycle phase that cleanly separates a known pair of orders thus merges other routes in the full catalogue.

<a id="mirror-hexagram-two-hit-echo-clock-sharing"></a>

**If the [zero-clock pulse](#mirror-hexagram-first-hit-rh-order-clock) is applied on entering and leaving the equator, does the second pulse strengthen or erase the order reading?** `MODEL` The route first hits the equator at $u$ and starts leaving it at $v$. Both events add a phase to the polar component $p$. Throughout the equatorial leg from $u$ to $v$, $p$ is the same parallel tangent vector. Pulling the two pulses back to the initial frame makes both act on $u$, so their phases add. Continue reading the $y$ port on the first-$i$ route. The corresponding first-$j$ port stays dark.

`ARGUED` With a common $\gamma$ and gains of the same sign, the port probability is $[1-F_\eta(2g)]/2$. Opposite gains on the same draw cancel the phase in every trial. Independent draws give $[1-F_\eta(g)^2]/2$ with either sign choice. Let $\alpha$ be the fraction of common-clock same-sign trials, $\beta$ the fraction of common-clock opposite-sign trials and $q=1-\alpha-\beta$ the independent fraction. Then
$$
P(g)=\frac{1-\alpha F_\eta(2g)-\beta-qF_\eta(g)^2}{2}.
$$
The right-minus-left derivative jump of the full-spectrum curve at $g=(\log2)/2$ is $-\alpha\eta\log2/(Z\sqrt2)$ because the independent term is smooth there. This jump fixes $\alpha$. At any gain with $F_\eta(g)^2\ne1$, divide the measured $2P(g)-\alpha[1-F_\eta(2g)]$ by $1-F_\eta(g)^2$ to obtain $q$, hence all three fractions. The comparison uses a known first-$i$ route and the specified phase intervention at both waypoints.

<a id="mirror-hexagram-six-bisector-rays"></a>

**After the [universal detector](#mirror-hexagram-unknown-bisector-universal-port) fires, can its remaining joint state identify the bisector line?** `MODEL` Take six equally likely lines represented by $i+j,i-j,i+k,i-k,j+k,j-k$ and normalize their directions. Write $r_1,\ldots,r_6$ for the unit residual states in the success port of the spin-$3/2$ experiment. Every line has the same detection probability, so the prior stays uniform.

`ARGUED` Subtract the smooth projections from the preceding $G_1$ overlaps and normalize the residuals. Their Gram matrix is
$$
G=\frac12\begin{pmatrix}
2&0&-1&-1&-1&-1\\0&2&-1&-1&1&1\\-1&-1&2&0&-1&1\\-1&-1&0&2&1&-1\\-1&1&-1&1&2&0\\-1&1&1&-1&0&2
\end{pmatrix}.
$$
Multiplication gives $G^2=2G$ with trace six. The states span three dimensions and obey $\sum_a|r_a\rangle\langle r_a|=2I$ on their span. Use the six effects $|r_a\rangle\langle r_a|/2$. Each input then receives its correct label with probability $1/2$. For any measurement the mean correct-label probability is bounded by the sum of the effects' traces divided by six, namely $3/6$. This proves optimality conditional on the port firing. Counting both steps, each attempt confirms the bends and correctly guesses the line with probability $3/8$. Opposite waypoint orders still share a line.

<a id="mirror-hexagram-k-successful-bisector-memories"></a>

**If the [same face-diagonal bisector](#mirror-hexagram-six-bisector-rays) is held fixed across $k$ independent successful probes, how can the observer pool the memories?** `MODEL` The six lines are equally likely. Each success retains a copy of $r_a$. Put $t=2^{-k}$. The Gram matrix $G_k$ of the joint memories $r_a^{\otimes k}$ is the entrywise $k$th power of the single-copy matrix.

`ARGUED` For odd $k$ the off-diagonal signs persist and the eigenvalues are $1+2t,1-2t$, each threefold. For even $k$ only the three orthogonal pairs have zero overlap and every other off-diagonal entry is $t$. The adjacency matrix of the three pairs gives eigenvalues $1+4t,1-2t,1$, with multiplicities one, two and three. Let $X$ have the six inputs as columns. The square-root measurement uses columns $XG_k^{-1/2}$, taking the inverse on the support. Symmetry gives $\sqrt{G_k}$ a common diagonal $h=\operatorname{tr}\sqrt{G_k}/6$, so the correct-guess probability is $h^2$. For the matching bound use the dual operator $Y=h\sqrt{XX^\dagger}/6$ on the support. Each input $x$ has $\langle x|Y^{-1}|x\rangle=6$ and hence $Y\ge |x\rangle\langle x|/6$. Its trace is $h^2$.

Suppose the observer may report an inconclusive result but every direction label must be correct. Averaging over cube rotations gives equal conclusive probability $s$ on each line. Orthogonal labels on success require the failure Gram matrix $G_k-sI$ to be positive semidefinite. Conversely every such remainder gives an isometric implementation. The best conclusive probability is therefore $1-2^{1-k}$. One accepted record allows guessing, while two accepted records identify the direction without error half the time. These are conditional probabilities. For $k$ independent trials from the start the probability of obtaining all $k$ accepted records is $(3/4)^k$.

<a id="mirror-hexagram-one-traversal-unambiguous-label-obstruction"></a>

**Can a single joint traversal sometimes report a specific bisector with no false reports on any other bisector or smooth route?** `MODEL` The unknown route is one of the [six face diagonals](#mirror-hexagram-six-bisector-rays) or a native smooth semicircle. Allow any preparation, reference and endpoint measurement. Carry the pointer and spinor on the route only once.

`ARGUED` First use a maximally entangled input on the full six-dimensional probe to vectorize the process. This representation is injective. Subtract the smooth-span projection for each face diagonal. The normalized residuals still have the [six-line Gram matrix](#mirror-hexagram-six-bisector-rays): taking $p=2/3$ in $G_p(d)$ multiplies all residual inner products by the same factor before normalization. Hence $\sum_b |r_b\rangle\langle r_b|=2I$. Apply the identity to $r_a$ and remove its own term to obtain $r_a=\sum_{b\ne a}r_b\langle r_b|r_a\rangle$. Each target **process operator** is thus in the linear span of the five other targets and the smooth processes. This relation survives every choice of input and reference. An endpoint effect annihilating the other outputs must also annihilate the target it would label.

When the same route may be used twice, [two accepted memories](#mirror-hexagram-k-successful-bisector-memories) give a concrete procedure. Each bend detector succeeds with probability $3/4$. Given two successes, an error-free direction label is possible with conditional probability $1/2$. Each target therefore yields its correct bisector with probability $9/32$ per attempted pair, with no false reports on smooth paths or other directions.

<a id="mirror-hexagram-first-hit-quarter-phase-catalogue"></a>

**Which equator pulse best distinguishes the [twelve ordered-route classes](#mirror-hexagram-first-hit-all-ordered-classes) in one traversal?** `MODEL` Use a uniform prior and a pointer maximally entangled with a three-dimensional reference. Apply $z=e^{i\delta}$ on the first equator hit. Different coordinate planes have disjoint matrix-entry support, so the plane can be identified exactly. The four normalized process vectors for one plane are $(1,-s,-sz)/\sqrt3$ and $(1,-sz,-s)/\sqrt3$ with $s=\pm1$.

`ARGUED` Put $c=\cos\delta$. Distinct outputs have overlap magnitudes within a plane of $1/3,|1+2c|/3$ or $|1-2c|/3$. Taking $c=0$ minimizes the largest overlap. Every within-plane pair then has trace distance $2\sqrt2/3$. The frame operator, the sum of the four state projectors, has eigenvalues $4/3,4(1+c)/3,4(1-c)/3$. Swapping the off-diagonal coordinates and flipping their signs together permute the inputs transitively. The [symmetric square-root measurement](#mirror-hexagram-k-successful-bisector-memories) therefore attains the best guessing probability
$$
P(\delta)=\frac{\bigl(1+\sqrt{1+c}+\sqrt{1-c}\bigr)^2}{12}.
$$
A quarter-cycle pulse $z=\pm i$ gives $P=3/4$. The four process states in each three-dimensional plane subspace form an equiangular tight frame. The information about waypoint order changes with the phase applied at the same cut. At $z=1$ or $z=-1$ there are six distinct processes for twelve equally likely route labels. The formula includes the ambiguity between labels sharing a process.

<a id="mirror-hexagram-all-inputs-first-hit-bound"></a>

**The [quarter-cycle pulse](#mirror-hexagram-first-hit-quarter-phase-catalogue) achieves $3/4$ correctness with a maximally entangled pointer. Can an arbitrary reference improve on this in one traversal?** `MODEL` The sole trigger is still the first equator hit, with one preset phase applied to the polar component. The twelve route classes are equally likely. The observer must guess one full class label and may prepare any joint pointer–reference state.

`ARGUED` Even if the plane is supplied in advance, its four full process matrices belong to one three-dimensional operator space. One matrix entry is the spectator diagonal and the other two are the opposite transfers within the plane. Acting on any one purified input produces four states spanning at most three dimensions. Their average correct-label probability is bounded by the sum of the four measurement effects' traces on that space divided by four, hence by $3/4$. Increasing the reference dimension leaves the bound unchanged. The [constructed readout](#mirror-hexagram-first-hit-quarter-phase-catalogue) attains $3/4$ on every class and therefore also maximizes worst-case correctness. Reversing both waypoints still gives the same process label.

<a id="mirror-hexagram-two-traversals-exact-order-class"></a>

**If the same unknown route can be used twice, can all twelve classes be decoded exactly beyond the [one-traversal bound of $3/4$](#mirror-hexagram-all-inputs-first-hit-bound)?** `MODEL` Send one three-dimensional pointer on each traversal. Apply the first-equator phases $+\mathrm i$ and $-\mathrm i$, where $\mathrm i$ denotes the imaginary unit. Prepare the two inputs and a reference as $\sum_{a,b}\sqrt{W_{ab}}\,|a,b\rangle|a,b\rangle_R$, indexed by the three coordinate axes. Give every diagonal pair $W_{aa}=1/12$ and each of the six off-diagonal pairs weight $1/8$. The weights sum to one. Keep the reference until the joint endpoint measurement.

`ARGUED` Within a plane give the two plane axes values $e=1,-1$ and the spectator value zero. By the [two order matrices](#mirror-hexagram-first-hit-all-ordered-classes), the four classes relative to one fixed class have input phases $\mathrm i^{m e(a)}$ for $m=0,1,2,3$. The second pulse is conjugated, so the two uses together give $\mathrm i^{m(e(a)-e(b))}$. The difference is uniform modulo four: the three diagonal cells give residue zero total weight $1/4$, the two ordered cells between the plane axes give residue two weight $1/4$, and the remaining four cells give residues one and three weight $1/4$ each. The four characters are orthogonal, so the four joint outputs in a plane are pairwise orthogonal.

Different coordinate planes implement different transpositions. Their output labels differ on every common input basis vector, and retaining the reference makes the corresponding joint states orthogonal as well. Thus one endpoint projection decodes all twelve classes when the same unknown class is used twice with calibrated phases and reference. Simultaneous reversal of the two waypoints still belongs to the same class.

<a id="mirror-hexagram-two-quarter-pulse-rh-noise"></a>

**When the [two-traversal decoder](#mirror-hexagram-two-traversals-exact-order-class) sees two imperfect pulses driven by a common zero clock, which labels can be confused?** `MODEL` Keep the ideal weights and endpoint projections, and apply the conjugate pulses $\mathrm i e^{i\delta}$ and $-\mathrm i e^{-i\delta}$ with $\delta=g\gamma$. Draw a signed zero with the [full-spectrum Poisson weights](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes). Phases preserve each plane's support, so no event moves to a different plane.

`ARGUED` Take the route starting on the $i$ axis. Group the nine input cells by $e(a)-e(b)$ modulo four. Their noise-weighted amplitude sums are
$$
\frac14,\qquad \frac{1+e^{i\delta}}8,\qquad \frac{\cos\delta}4,\qquad \frac{1+e^{-i\delta}}8 .
$$
The four in-plane readout amplitudes are the discrete Fourier transform of these entries. The label two positions from the true one has zero amplitude in every trial because the even and odd groups have equal sums. Pairing positive and negative zeros makes the two neighbors equiprobable. Put $F_1=F_\eta(g),F_2=F_\eta(2g)$. The per-trial probabilities are
$$
P_{\rm correct}=(3+4F_1+F_2)/8,\quad
P_{\rm each\ neighbor}=(1-F_1)/8,\quad
P_{\rm opposite}=0,\quad P_{\rm reject}=(3-2F_1-F_2)/8 .
$$
They sum to one. The correct and rejection probabilities meet their first positive prime corner at $g=(\log2)/2$, with derivative jumps $+\eta\log2/(4Z\sqrt2)$ and its negative. The neighboring labels first meet a positive corner at $\log2$. These gain locations use the full-spectrum explicit formula. A finite zero table gives smooth readings.

<a id="mirror-hexagram-two-cut-required-input-correlations"></a>

**Are the correlated input weights in the [exact two-traversal readout](#mirror-hexagram-two-traversals-exact-order-class) necessary?** `MODEL` Keep the conjugate quarter-cycle pulses at first equator passage and allow a general parallel input. Purify it with a reference. Let $W_{ab}$ be the joint probabilities of the two pointers' coordinate labels. Perfect decoding of all twelve classes requires four mutually orthogonal joint outputs within each plane.

`ARGUED` Within a plane every relative process is diagonal in the input basis, so orthogonality depends only on $W$. Vanishing of the nonconstant Fourier coefficients is equivalent to uniformity of $e(a)-e(b)$ modulo four. For plane axes $i,j$ and spectator $k$, residue zero gives $\sum_a W_{aa}=1/4$, residue two gives $W_{ij}+W_{ji}=1/4$, and residue one gives $W_{ik}+W_{kj}=1/4$. Apply these equations in all three planes. Put $D_{ab}=W_{ab}-1/8$ for $a\ne b$. Then $D_{ab}=-D_{ba}$, and the remaining equations give $D_{ik}=D_{jk}$, $D_{ij}=-D_{jk}$ and $D_{ij}=D_{ik}$. Every off-diagonal cell is thus exactly $1/8$. The diagonal cells may be nonnegative with total $1/4$. These weights suffice when orthogonal reference labels record the input pair coherently.

Independent preparations would give $W_{ab}=p_aq_b$. Equal positive values for all off-diagonal cells force both marginals to be uniform, giving $1/9$ in each cell, incompatible with $1/8$. This proves a cross-traversal correlation requirement for this parallel readout.

<a id="mirror-hexagram-neighbor-rejection-region"></a>

**Which noise models can be checked from one gain setting in the [two conjugate-pulse experiment](#mirror-hexagram-two-quarter-pulse-rh-noise)?** `MODEL` Allow an arbitrary symmetric calibration phase $\delta$. Write $N$ for the summed probability of the two neighbors, $R$ for rejection and $X=1-\cos\delta\in[0,2]$. The port formulas give
$$
\mathbb E X=4N,\qquad \mathbb E X^2=4(3N-R).
$$

`ARGUED` The moment bounds $(\mathbb EX)^2\le\mathbb EX^2\le2\mathbb EX$ place every readout in
$$
0\le N\le\tfrac12,\qquad N\le R\le3N-4N^2 .
$$
Both boundaries are attainable. For the lower boundary take phases zero and $\pi$ with probability $2N$ on $\pi$. For the upper boundary keep the cosine equal to $1-4N$ and choose opposite phases symmetrically. Mixing the two laws at the same $N$ fills the entire interval between the boundaries. The ports therefore measure the cosine-deficit variance $4(3N-R-4N^2)$, although multiple phase laws can give the same interior probability pair. The paired zero clock obeys this feasibility test at every gain.

<a id="mirror-hexagram-controlled-spin-lifts-common-reversal"></a>

**The [two pointer traversals](#mirror-hexagram-two-traversals-exact-order-class) identify twelve classes. How can the observer distinguish the two histories obtained by reversing both waypoints?** `MODEL` Common reversal preserves the pulsed pointer transport and sends the oriented bisector $w$ to $-w$. In a fixed spin frame the spin operations $S_w=-w$ and $S_{-w}=-S_w$ differ by an overall sign. If only the endpoint channel is available, every fixed number of channel calls with an auxiliary system gives identical statistics, since a channel is insensitive to the operator's common phase.

`ARGUED` Add a calibrated spin bypass during the first traversal. For control zero, send the spin through an identity reference arm. For control one, transport it along the unknown route. In both arms the pointer traverses the prescribed route and receives its pulse. Start the control in equal superposition and align the branch clocks and auxiliary records. For spin input $\psi$ the additional state at the end is $(|0\rangle\psi+|1\rangle S_w\psi)/\sqrt2$ and can be held alongside the pointer outputs. Once the twelve-class label has been decoded, select a representative orientation $w_0$ and apply $S_{w_0}^\dagger$ on control one. The control then reads plus for the representative and minus for common reversal. The two outcomes are orthogonal, resolving all twenty-four signed histories within the same two traversals in this reference setting. An unknown fixed bypass phase can absorb a change of orientation by shifting by $\pi$, so the result requires phase calibration.

<a id="mirror-hexagram-only-rejection-recovers-zero-clock"></a>

**Can the observer recover the zero clock using only the rejection flag of the [two-traversal reader](#mirror-hexagram-two-quarter-pulse-rh-noise)?** `MODEL` Keep the same symmetric frequency law at every gain and set $D(g)=1-F(g)$. The rejection probability $R(g)=[2D(g)+D(2g)]/8$ is common to all twelve true route labels. The identity of a wrong neighboring label may be discarded.

`ARGUED` Solve for $D(g)=4R(g)-D(2g)/2$ and iterate to obtain
$$
D(g)=4\sum_{j=0}^{m-1}(-1/2)^j R(2^jg)+(-1/2)^m D(2^m g).
$$
The last term has magnitude at most $2^{1-m}$. With absolute error at most $\epsilon$ on every measured rejection probability, omitting the last term gives error at most $8(1-2^{-m})\epsilon+2^{1-m}$ and requires gains through $2^{m-1}g$. Exact rejection probabilities at all positive gains recover $F$. A symmetric probability law is uniquely determined by its characteristic function.

For the [full-spectrum Poisson zero clock](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes), take an integer $n\ge2$. At $g=\log n$ the fundamental and doubled frequencies sample $n$ and $n^2$. The rejection curve's right-minus-left derivative jump is $-\eta[\Lambda(n)/\sqrt n+\Lambda(n^2)/n]/(4Z)$. Both terms can be checked with the same arithmetic function. If $n$ is not a prime power the derivative is continuous there.

<a id="mirror-hexagram-rejected-fraction-small-gain"></a>

**At small gain the [two-traversal reader](#mirror-hexagram-two-quarter-pulse-rh-noise) rarely errs. Among the erroneous trials, does a fixed zero table give the same rejection share as the full zero clock?** `MODEL` Let $N$ be the total probability of either neighboring label and $R$ the rejection probability. Put $D(g)=1-F(g)$. The port probabilities give $N=D(g)/4$ and $R=[2D(g)+D(2g)]/8$. Wherever $D(g)>0$, the rejection share among errors is
$$
\frac{R}{R+N}=\frac{2+r}{4+r},\qquad r=\frac{D(2g)}{D(g)} .
$$

`ARGUED` For any symmetric phase sampling, $1-\cos(2x)=2(1-\cos x)(1+\cos x)$ implies $0\le r<4$. The upper bound is strict when $D(g)>0$ since every sample contributing positive weight has $\cos x<1$. For a fixed finite table with positive second moment $V$, $D(g)=Vg^2/2+O(g^4)$, so the rejection share tends to $3/4$ as the gain vanishes. The full Poisson-weighted paired spectrum has the small-gain cusp $D(g)\sim c_\eta |g|\log(1/|g|)$, giving $r\to2$ and a rejection share of $2/3$. The total error probabilities vanish in both cases while their internal proportions retain the effect of truncation.

<a id="mirror-arc-rational-clock-dispersion"></a>

**The [rational minimal-arc allocation](#mirror-s-arc-rational-equatorial-budget) has squared norm one at every instant. When do the two readings averaged over a whole route satisfy the same identity?** `MODEL` Use the book's moving-clock calibration and set light speed to one. Take spatial speed along the guide to be $r=2\nu/(1+\nu^2)$ and clock rate to be $q=(1-\nu^2)/(1+\nu^2)$, with $0\le\nu\le1$. Sample uniformly in laboratory time $T$. The accumulated proper time and arclength give $M=(Q,R)=(\tau/T,\ell/T)=\mathbb E(q,r)$.

`ARGUED` Read parameters $u,v$ at two independent uniform times. Substitution of the rational coordinates gives
$$
\Delta=1-Q^2-R^2
=2\,\mathbb E\frac{(u-v)^2}{(1+u^2)(1+v^2)}.
$$
This is half the mean squared chord length between the two unit-circle readings. The mean lies on the circle precisely for an almost everywhere constant allocation. Also $\operatorname{Var}(\nu)\le\Delta\le4\operatorname{Var}(\nu)$ since the denominator lies between one and four and the mean squared difference of independent draws is twice the variance. Two distinct rational levels localized near one or zero approach the respective limiting factors.

Concatenate two segments of duration fractions $p,1-p$, with means $M_j$ and deficits $\Delta_j$. The result has
$$
\Delta=p\Delta_1+(1-p)\Delta_2+p(1-p)\|M_1-M_2\|^2 .
$$
The last term is accessible from the two segment clocks and arclengths. It quantifies the effect of replacing the two segment means by a single allocation.

<a id="mirror-arc-four-rates-endpoint-clock-match"></a>

**Can two schedules with completely different [rational speeds](#mirror-s-arc-rational-equatorial-budget) share a guide, laboratory duration and final proper time?** `MODEL` In a flat inertial laboratory, set duration and light speed to one. Fix the two endpoint events and let each schedule determine its intermediate arrival times. Both clocks travel forward from the same point on the guide. Each instantaneous pair $(r,q)$ consists of spatial speed and proper-time rate with $r^2+q^2=1$. The duration fractions below use laboratory time.

| Route | First $(r,q)$ and time fraction | Second $(r,q)$ and time fraction |
| --- | --- | --- |
| A | $(5/13,12/13)$, $13/48$ | $(4/5,3/5)$, $35/48$ |
| B | $(3/5,4/5)$, $35/48$ | $(12/13,5/13)$, $13/48$ |

`ARGUED` Taking the two weighted sums in either row gives arclength and proper time both equal to $11/16$. The clocks reach the same point on the guide simultaneously. Coupling the same zero frequency solely to total proper time gives identical endpoint phase at every frequency. The time average of squared speed, however, is larger on A by $7/520$, separating the speed distributions.

Why do four available speeds suffice? If at most three speeds are specified in advance, three distinct points on a circle are noncollinear. Duration, arclength and proper time uniquely determine their time fractions. For four distinct circle points these give three independent linear constraints and one direction of ambiguity. The two rows exhibit normalized nonnegative solutions with disjoint supports along this direction. Time fractions themselves allow arbitrary reordering of the segments.

<a id="mirror-arc-clock-spatial-signed-order-area"></a>

**When [endpoint time and distance](#mirror-arc-four-rates-endpoint-clock-match) agree, which recorded quantity can reveal the order of two segments?** `MODEL` Log cumulative arclength $X$ and proper time $\Theta$ along the same guide, both starting at zero. In the $(X,\Theta)$ readout plane record the signed area $A=\tfrac12\int(X\,d\Theta-\Theta\,dX)$. Closing by the chord back to the origin adds zero to this integral. The experiment needs time-resolved records of both readings.

`ARGUED` If $P$ ends with record vector $D_P$, appending $Q$ translates its record by $D_P$. Hence
$$
A(PQ)=A(P)+A(Q)+\tfrac12\det(D_P,D_Q).
$$
Each constant segment has zero area by itself. Exchanging two such segments preserves total distance and proper time and reverses the signed area. For half a beat each at $(r,q)=(3/5,4/5),(4/5,3/5)$, both orders end at $(7/10,7/10)$. Slow then fast gives $-7/200$ and fast then slow gives $7/200$. Replacing path concatenation by addition of the endpoints discards this signed determinant term.

<a id="mirror-arc-two-segment-shared-zero-covariance"></a>

**The [two speed orders](#mirror-arc-clock-spatial-signed-order-area) agree in total proper time at every frequency. What survives when the observer cuts the record at half a beat and shares one zero between segments?** `MODEL` The clock rates on the two half beats are $4/5$ and $3/5$ in opposite orders on the two routes. Subtracting route B from A gives segment delays $D_1=1/10$ and $D_2=-1/10$. Use the same signed ordinate $\gamma$ in separate referenced phase measurements of the two delays. The quadrature result $Y_j$ is $\pm1$, with conditional mean $\sin(g\gamma D_j)$. Prepare the two probes independently given $\gamma$. The whole-route relative phase is always one because total proper time agrees.

`ARGUED` Zero pairing makes each individual mean vanish. Sharing the ordinate gives the product mean
$$
\mathbb E(Y_1Y_2)=-\mathbb E\sin^2(g\gamma/10)
=-\frac{1-F_\eta(g/5)}2 .
$$
Independent zero draws on the two segments give zero mean product. By the [full-spectrum explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes), the shared-clock covariance meets its first positive prime corner at $g=5\log2$, with right-minus-left derivative jump $\eta\log2/(10Z\sqrt2)$. This test uses paired records from each trial. Averaging the two segments separately discards their correlation.

<a id="mirror-arc-palindrome-clock-order-moment"></a>

**If even the [signed area in the time–distance plane](#mirror-arc-clock-spatial-signed-order-area) agrees, what can a clock record during the trip?** `MODEL` Take a unit laboratory beat and two settings $a=(r,q)=(3/5,4/5)$ and $b=(4/5,3/5)$. Schedule A uses $a$ for a quarter beat, $b$ for half a beat and $a$ for the last quarter. Schedule B interchanges $a$ and $b$. Both spend half a beat at each setting and end at $(X,\Theta)=(7/10,7/10)$. Both schedules are symmetric about half time. Each term in the signed-area composition sum has a partner of opposite order, giving zero area for both.

`ARGUED` Set $U(t)=5[X(t)-\Theta(t)]$. The readings also recover laboratory time as $t=5[X(t)+\Theta(t)]/7$. On A the three values of $U'$ are $-1,+1,-1$, and on B their signs reverse. Accumulate the time-weighted reading $C=\int_0^1t\,U(t)\,dt$. Since $U(0)=U(1)=0$, integration by parts gives
$$
C=-\tfrac12\int_0^1t^2 U'(t)\,dt.
$$
This gives $C=1/32$ on A and $-1/32$ on B. A time-resolved weighted reading thus separates two schedules that agree in total arclength, total proper time, time spent at each speed and signed area.

<a id="mirror-arc-hurwitz-finite-path-clock-condition"></a>

**To make every equal-depth route with common endpoints in the [64-gate family](#mirror-hexagram-uniform-two-step-source) take equal time, must the observer inspect arbitrarily long histories?** `MODEL` The twenty-four signed Hurwitz rotors are vertices. A step from $x$ can reach every vertex except $-x$, including a wait at $x$. Give each step an additive clock increment $W(x,y)$ depending only on its endpoint labels. Require equal total readings for any two admissible two-step paths with common endpoints.

`ARGUED` Comparing $x,x,y$ with $x,y,y$ gives a common wait cost $c$. Subtract this from every increment to obtain $d$. A wait pair compared with a backtrack gives $d(x,y)=-d(y,x)$. When $x\to z$ is available, compare a route through $y$ with a wait and the direct edge to get $d(x,y)+d(y,z)=d(x,z)$. Fix a north pole $p$ and put $\phi(x)=d(p,x)$ for $x\ne-p$. Set $\phi(-p)=d(p,t)+d(t,-p)$ for any $t\ne\pm p$. The two-step test makes this independent of $t$. The triangle identity fixes edges away from the south pole, and the definition and antisymmetry cover its incident edges. Thus every admissible edge has
$$
W(x,y)=c+\phi(y)-\phi(x).
$$
Conversely any $m$-step route then takes time $mc+\phi(\mathrm{end})-\phi(\mathrm{start})$. This proves both directions of the two-step criterion. Requiring reciprocal edge times in addition makes the vertex potential constant and all steps equally long. If inserting one wait must also preserve the duration, then $c=0$. With nonnegative costs in both directions every step would then have zero cost. Applying this test to one versus two orthogonal turns requires specifying the duration of a turn and its relation to a gate step.

<a id="mirror-arc-arbitrary-finite-clock-signature"></a>

**Can the [signed area and higher records](#mirror-arc-palindrome-clock-order-moment) determine every schedule up to some fixed order?** `MODEL` Use a beat of duration one and the constant settings $a=(3/5,4/5)$ and $b=(4/5,3/5)$ for $(r,q)$. Start with $P_0,Q_0$ using $a,b$ respectively. To make the next pair, fit each old schedule into half a beat at the original speeds and concatenate in the orders $P_m Q_m$ and $Q_m P_m$. Record the time-ordered iterated integrals of $dX,d\Theta$, with degree-zero component one.

`ARGUED` Splitting the ordered integration domain shows that the integral series multiply under concatenation. Half-beat compression scales each degree-$j$ component by $2^{-j}$. If two series $S,T$ agree through degree $m$, their commutator $ST-TS=(S-T)(T-1)-(T-1)(S-T)$ vanishes through degree $m+1$. Induction gives equality of all readings of order at most $m$ for $P_m,Q_m$.

For a separating reading put $u=5(r-q)$. On cell $j$ of $P_m$ its value is $-(-1)^{b(j)}$, where $b(j)$ counts the ones in the binary expansion. The identity $\sum_{j<2^m}(-1)^{b(j)}z^j=\prod_{k=0}^{m-1}(1-z^{2^k})$ has a zero of order $m$ at one. Integrating cell by cell gives
$$
\int_0^1 t^m u_{P_m}(t)\,dt=(-1)^{m+1}m!\,2^{-m(m+3)/2}.
$$
For $Q_m$ the sign reverses. Since $dt=5(dX+d\Theta)/7$ and $u\,dt=5(dX-d\Theta)$, this is a linear combination of readings of degree $m+1$. For every prescribed finite order one can therefore construct two different schedules agreeing through that order with rational speeds and dyadic switching times.

<a id="mirror-arc-hurwitz-finite-clock-stability"></a>

**If [two-step timing tests](#mirror-arc-hurwitz-finite-path-clock-condition) resolve a discrepancy only to $\epsilon$, how does it propagate to a longer route?** `MODEL` Assume the true time totals on any two two-step paths with common endpoints differ by at most $\epsilon$. Fix $p$ and a vertex $t\ne\pm p$. Set $c=W(p,p)$, $\phi(x)=W(p,x)-c$ for $x\ne-p$, and $\phi(-p)=W(p,t)+W(t,-p)-2c$.

`ARGUED` On an edge away from the south pole, compare $p,x,y$ with $p,p,y$ to obtain $|W(x,y)-c-\phi(y)+\phi(x)|\le\epsilon$. For a non-wait edge into the south pole compare $p,x,-p$ with $p,t,-p$, again giving $\epsilon$. For a non-wait edge out of the south pole compare $t,-p,y$ with $t,p,y$ and use $|W(p,t)+W(t,p)-2c|\le\epsilon$, giving $2\epsilon$. Compare the waits at $p,t$ and then at $t,-p$ along their common edges to bound the south-pole wait error by $2\epsilon$. Every edge therefore satisfies
$$
|W(x,y)-c-\phi(y)+\phi(x)|\le2\epsilon .
$$
Summing along a path cancels the intermediate potential values. An $m$-step clock differs from $mc+\phi(\mathrm{end})-\phi(\mathrm{start})$ by at most $2m\epsilon$. Two routes of the same depth and endpoints then differ by at most $4m\epsilon$. These bounds use the measured two-step tolerance directly.

<a id="mirror-arc-native-unitary-flat-transport"></a>

**Replace the [two-step clock comparison](#mirror-arc-hurwitz-finite-path-clock-condition) by a comparison of full pointer or spin transport. Can short routes certify all equal-depth routes?** `MODEL` Use probe spaces of the same dimension at every vertex and give each native edge a unitary $U_{xy}$. Compare complete products with calibrated reference phases. The route from $x$ through $y$ to $z$ gives $U_{yz}U_{xy}$. Include waits.

`ARGUED` At a reference vertex $p$ put $C=U_{pp}$ and take $G_x=U_{px}C^\dagger$ for $x\ne-p$, so $G_p=I$. For the south pole use $G_{-p}=U_{t,-p}U_{pt}(C^\dagger)^2$ with $t\ne\pm p$. Two-step equality makes this independent of $t$. Comparing $p,x,y$ with $p,p,y$ gives $U_{xy}=G_y C G_x^\dagger$ on edges away from the south pole. Edges into the south pole follow from its definition. For an edge leaving it, compare $t,-p,y$ with $t,p,y$ and use $U_{tp}U_{pt}=C^2$. The south-pole wait follows by comparing $-p,-p,t$ with $-p,t,t$.

Multiplication along a route cancels every intermediate $G_x^\dagger G_x$. The transport from $x$ to $y$ in $m$ steps is consequently $G_y C^m G_x^\dagger$ for every such route. Conversely this form passes all two-step tests. The criterion concerns the full operator being compared. A spin sign invisible to an ordinary pointer requires a coherent reference to be read.

<a id="mirror-arc-finite-gain-flat-clock-alias"></a>

**Can near-dark readings at finitely many gains bound the magnitude of a [two-step clock discrepancy](#mirror-arc-hurwitz-finite-path-clock-condition) $D$?** `MODEL` Use the paired Poisson zero clock with port probability $p_g(D)=[1-F_\eta(gD)]/2$. Every zero has positive mass. Exact darkness at one nonzero gain requires every $\gamma gD$ to be a whole cycle. For nonzero $gD$ the zero phases counted by height are equidistributed on the circle, so exact darkness forces $D=0$.

`ARGUED` Now prescribe finitely many gains $g_1,\ldots,g_k$ and any positive tolerance. Keep finitely many zeros whose remaining probability mass is less than half the tolerance. Simultaneous integer approximation to the retained $g_j\gamma/(2\pi)$ gives arbitrarily large integers $D$ returning all phases close to whole cycles. A common exact period can be multiplied arbitrarily. Otherwise simultaneous approximation gives an unbounded recurrence sequence. Each retained contribution can be made arbitrarily small and every omitted contribution to each port is bounded by the omitted mass.

This also occurs in a gate graph with positive clocks. Increase one native edge time by $D$ above a common positive beat. Two-step differences have values among $0,\pm D,\pm2D$. Include the original gains and their doubles in the simultaneous approximation. Every tested dark port can then be below tolerance while a true two-step discrepancy reaches $D$. An inference from finite-precision fixed-gain data therefore needs a delay bound or additional gain sampling.

<a id="mirror-arc-minimum-native-clock-comparison-bank"></a>

**How many two-step clock differences certify the [equal-depth timing law](#mirror-arc-hurwitz-finite-path-clock-condition) on all native routes?** `MODEL` Assign one unknown real time to each directed edge, including waits. A comparison returns one scalar difference between two two-step paths with common endpoints. Each of twenty-four rotors has twenty-three outgoing edges, for $552$ unknowns.

`ARGUED` The equal-time model has one beat duration and twenty-four vertex potentials modulo a common additive constant, hence dimension $24$. Specifying this subspace by linear comparisons requires at least $552-24=528$ independent differences. Nonnegative edge times give the same lower bound since a strictly positive constant clock admits small perturbations in any undetected direction.

Exactly $528$ suffice. Fix poles $p,S=-p$ and a third point $t$. The twenty-three edges out of $p$ and the edge $t\to S$ are free. Use one common-endpoint comparison for each remaining edge:

| Edge being determined | First two-step route | Second two-step route |
| --- | --- | --- |
| $x\to y$ away from $S$, $x\ne p$ | $p,x,y$ | $p,p,y$ |
| $x\to S$, $x\notin\{p,t,S\}$ | $p,x,S$ | $p,t,S$ |
| $S\to y$, $y\notin\{p,S\}$ | $t,S,y$ | $t,p,y$ |
| $S\to S$ | $S,S,t$ | $S,t,t$ |

In table order each equality fixes a new edge. Passing all comparisons forces the vertex-potential formula and attains the lower bound. With tolerance $\epsilon$ per comparison, the [edgewise estimates](#mirror-arc-hurwitz-finite-clock-stability) give a discrepancy at most $4m\epsilon$ between two $m$-step paths with common endpoints.

<a id="mirror-hexagram-moving-zero-cutoff-crossover"></a>

**Can the [finite-table and full-spectrum rejection shares](#mirror-hexagram-rejected-fraction-small-gain) be joined by a computable limit as the zero table grows?** `MODEL` Keep signed ordinates through height $H$, normalize by their total mass $Z_H$, and fix the Poisson width $\eta>0$. Take $g\downarrow0$ with $gH\to a$ for $0<a<\infty$. Compare $g$ and $2g$ using the same table. Define
$$
J(a)=\int_0^a\frac{1-\cos u}{u^2}\,du .
$$

`ARGUED` Pairing gives $D_H(g)=1-F_{\eta,H}(g)$ as $2\eta/Z_H$ times the positive-ordinate sum $\sum_{\gamma\le H}(1-\cos(g\gamma))/(\eta^2+\gamma^2)$. The leading Riemann–von Mangoldt count is $T\log T/(2\pi)$. Restrict $u=g\gamma$ to $[\epsilon,a]$. The rescaled counting measure $g\,dN(u/g)/\log(1/g)$ converges weakly there to $du/(2\pi)$. Near zero, $1-\cos(g\gamma)\le g^2\gamma^2/2$ bounds the omitted part by $O(\epsilon)$ in the upper limit after division by $g\log(1/g)$. Take $g$ to zero and then $\epsilon$ to zero, using $Z_H\to Z$. Thus
$$
\frac{D_H(g)}{g\log(1/g)}\ \longrightarrow\ \frac{\eta}{\pi Z}J(a),\qquad
\frac{D_H(2g)}{D_H(g)}\ \longrightarrow\ r(a)=\frac{2J(2a)}{J(a)} .
$$
The rejection share among errors tends to $(2+r(a))/(4+r(a))$. As $a\downarrow0$, $J(a)\sim a/2$ gives the limit $3/4$. As $a\to\infty$, $J(\infty)=\pi/2$ gives $2/3$. Each finite positive $a$ yields a share strictly between them.

<a id="mirror-arc-native-address-clock-ranks"></a>

**The [528 endpoint-clock comparisons](#mirror-arc-minimum-native-clock-comparison-bank) pool gate addresses that follow the same edge. What if each address carries its own clock?** `MODEL` Record the signed initial rotor $x$ and the gate address $g=(l,r)$, with destination $T_gx=l x r^{-1}$. There are $64$ addresses at each of $24$ registers, giving $1536$ local durations. Require equality of all address histories with the same depth and endpoints.

`ARGUED` Select a representative address on each directed edge and compare it with every other address reaching the same endpoint from that source. If the comparison must use two steps, append the same wait address to both alternatives. Pooling clocks on each edge takes $1536-552=984$ independent differences. The additional $528$ endpoint comparisons give $1512$ in total. The flat clock model still has dimension $24$, so this count is minimal for scalar linear comparisons.

A different instrument assigns a time $w_g$ to each address independently of the register. Passing all the route comparisons requires $w_g=c+\phi(T_gx)-\phi(x)$. Each $T_g$ permutes a finite set. Summing around one full cycle of that permutation gives $w_g=c$. The converse follows immediately, so all sixty-four addresses must take equal time for this instrument. Restricted to its $64$-dimensional parameter space the comparisons have a one-dimensional nullspace. A basis of $63$ independent comparisons can therefore be selected. The counts depend on which variables the clock actually registers.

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
