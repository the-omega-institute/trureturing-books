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

- <a id="mirror-hexagram-coherent-pointer-half"></a> [Can coherent erasure at the endpoint recover the two-turn transport despite the mean-pointer discrepancy?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-coherent-pointer-half)
- <a id="mirror-hexagram-shared-control-spin-or-pointer"></a> [Can the same coherently erased paths serve either a pointer or a spin probe?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-shared-control-spin-or-pointer)
- <a id="mirror-hexagram-shared-path-tensor-witness"></a> [If a pointer and a spinor travel together, does the simulation of either probe reproduce every joint reading?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-shared-path-tensor-witness)
- <a id="mirror-hexagram-coherent-pointer-rh-delay"></a> [How can a clock mismatch be detected in the coherent smooth-path simulation?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-coherent-pointer-rh-delay)
- <a id="mirror-hexagram-rational-second-catalog-tensor"></a> [The joint probe distinguishes the original smooth routes. What changes if the same gate set can be operated at one additional rational orientation?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-rational-second-catalog-tensor)
- <a id="mirror-hexagram-rational-joint-success-supremum"></a> [With an additional rational orientation, how close can success get to one while the joint transport stays exact?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-rational-joint-success-supremum)
- <a id="mirror-hexagram-joint-choi-one-sided"></a> [When the pointer and spinor travel together, can a single endpoint measurement identify the two-turn target with zero false alarms on native smooth paths?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-joint-choi-one-sided)
- <a id="mirror-hexagram-uniform-address-joint-synthesis"></a> [What address resources does the exact synthesis with four rational directions require?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-uniform-address-joint-synthesis)
- <a id="mirror-hexagram-double-catalog-joint-optimum"></a> [Can the body-diagonal semicircles improve joint success when all routes in the two settings with cosine $3/5$ and sine $4/5$ are available?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-double-catalog-joint-optimum)
- <a id="mirror-hexagram-perfect-one-shot-shared-probe"></a> [Can changing the joint probe preparation raise the two-turn detection probability from one half to one?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-perfect-one-shot-shared-probe)
- <a id="mirror-hexagram-unknown-bisector-universal-port"></a> [If the laboratory axes are known but the two-turn bisector is unknown, how often can a joint probe detect the bends in one traversal?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-unknown-bisector-universal-port)
- <a id="mirror-hexagram-first-hit-pulse-reads-order"></a> [The routes through $i,j$ and $j,i$ share their bisector. Can one operation during travel reveal their order?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-first-hit-pulse-reads-order)
- <a id="mirror-hexagram-first-hit-rh-order-clock"></a> [With both paths synchronized in total proper time, can a first-equator pulse driven by the zero clock distinguish the waypoint order?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-first-hit-rh-order-clock)
- <a id="mirror-hexagram-first-hit-all-ordered-classes"></a> [How finely does a first-hit phase pulse resolve the twenty-four ordered waypoint pairs?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-first-hit-all-ordered-classes)
- <a id="mirror-hexagram-two-hit-echo-clock-sharing"></a> [If the zero-clock pulse is applied on entering and leaving the equator, does the second pulse strengthen or erase the order reading?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-two-hit-echo-clock-sharing)
- <a id="mirror-hexagram-six-bisector-rays"></a> [After the universal detector fires, can its remaining joint state identify the bisector line?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-six-bisector-rays)
- <a id="mirror-hexagram-k-successful-bisector-memories"></a> [If the same face-diagonal bisector is held fixed across $k$ independent successful probes, how can the observer pool the memories?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-k-successful-bisector-memories)
- <a id="mirror-hexagram-one-traversal-unambiguous-label-obstruction"></a> [Can a single joint traversal sometimes report a specific bisector with no false reports on any other bisector or smooth route?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-one-traversal-unambiguous-label-obstruction)

- <a id="mirror-hexagram-first-hit-quarter-phase-catalogue"></a> [Which equator pulse best distinguishes the twelve ordered-route classes in one traversal?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-first-hit-quarter-phase-catalogue)
- <a id="mirror-hexagram-all-inputs-first-hit-bound"></a> [The quarter-cycle pulse achieves $3/4$ correctness with a maximally entangled pointer. Can an arbitrary reference improve on this in one traversal?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-all-inputs-first-hit-bound)
- <a id="mirror-hexagram-two-traversals-exact-order-class"></a> [If the same unknown route can be used twice, can all twelve classes be decoded exactly beyond the one-traversal bound of $3/4$?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-two-traversals-exact-order-class)

- <a id="mirror-hexagram-two-quarter-pulse-rh-noise"></a> [When the two-traversal decoder sees two imperfect pulses driven by a common zero clock, which labels can be confused?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-two-quarter-pulse-rh-noise)
- <a id="mirror-hexagram-two-cut-required-input-correlations"></a> [Are the correlated input weights in the exact two-traversal readout necessary?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-two-cut-required-input-correlations)
- <a id="mirror-hexagram-neighbor-rejection-region"></a> [Which noise models can be checked from one gain setting in the two conjugate-pulse experiment?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-neighbor-rejection-region)
- <a id="mirror-hexagram-controlled-spin-lifts-common-reversal"></a> [The two pointer traversals identify twelve classes. How can the observer distinguish the two histories obtained by reversing both waypoints?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-controlled-spin-lifts-common-reversal)
- <a id="mirror-hexagram-only-rejection-recovers-zero-clock"></a> [Can the observer recover the zero clock using only the rejection flag of the two-traversal reader?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-only-rejection-recovers-zero-clock)

- <a id="mirror-hexagram-rejected-fraction-small-gain"></a> [At small gain the two-traversal reader rarely errs. Among the erroneous trials, does a fixed zero table give the same rejection share as the full zero clock?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-rejected-fraction-small-gain)

- <a id="mirror-arc-rational-clock-dispersion"></a> [The rational minimal-arc allocation has squared norm one at every instant. When do the two readings averaged over a whole route satisfy the same identity?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-rational-clock-dispersion)
- <a id="mirror-arc-four-rates-endpoint-clock-match"></a> [Can two schedules with completely different rational speeds share a guide, laboratory duration and final proper time?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-four-rates-endpoint-clock-match)
- <a id="mirror-arc-clock-spatial-signed-order-area"></a> [When endpoint time and distance agree, which recorded quantity can reveal the order of two segments?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-clock-spatial-signed-order-area)
- <a id="mirror-arc-two-segment-shared-zero-covariance"></a> [The two speed orders agree in total proper time at every frequency. What survives when the observer cuts the record at half a beat and shares one zero between segments?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-two-segment-shared-zero-covariance)
- <a id="mirror-arc-palindrome-clock-order-moment"></a> [If even the signed area in the time–distance plane agrees, what can a clock record during the trip?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-palindrome-clock-order-moment)
- <a id="mirror-arc-hurwitz-finite-path-clock-condition"></a> [To make every equal-depth route with common endpoints in the 64-gate family take equal time, must the observer inspect arbitrarily long histories?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-hurwitz-finite-path-clock-condition)
- <a id="mirror-arc-arbitrary-finite-clock-signature"></a> [Can the signed area and higher records determine every schedule up to some fixed order?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-arbitrary-finite-clock-signature)
- <a id="mirror-arc-hurwitz-finite-clock-stability"></a> [If two-step timing tests resolve a discrepancy only to $\epsilon$, how does it propagate to a longer route?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-hurwitz-finite-clock-stability)
- <a id="mirror-arc-native-unitary-flat-transport"></a> [Replace the two-step clock comparison by a comparison of full pointer or spin transport. Can short routes certify all equal-depth routes?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-native-unitary-flat-transport)
- <a id="mirror-arc-finite-gain-flat-clock-alias"></a> [Can near-dark readings at finitely many gains bound the magnitude of a two-step clock discrepancy $D$?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-finite-gain-flat-clock-alias)
- <a id="mirror-arc-minimum-native-clock-comparison-bank"></a> [How many two-step clock differences certify the equal-depth timing law on all native routes?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-minimum-native-clock-comparison-bank)

- <a id="mirror-hexagram-moving-zero-cutoff-crossover"></a> [Can the finite-table and full-spectrum rejection shares be joined by a computable limit as the zero table grows?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-moving-zero-cutoff-crossover)

- <a id="mirror-arc-native-address-clock-ranks"></a> [The 528 endpoint-clock comparisons pool gate addresses that follow the same edge. What if each address carries its own clock?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-native-address-clock-ranks)
- <a id="mirror-arc-bounded-switch-clock-moments"></a> [If a beat has at most $s$ speed changes, do finitely many clock moments identify the complete switching schedule?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-bounded-switch-clock-moments)
- <a id="mirror-arc-static-lapse-radar-through-clocks"></a> [If guided clocks at every constant speed agree at the far endpoint, do they determine the rate of a stationary clock inside?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-static-lapse-radar-through-clocks)
- <a id="mirror-arc-native-address-flat-phase-characters"></a> [If each of the sixty-four addresses supplies a register-independent unit phase, does equality along common-endpoint routes of equal depth force a common phase on every address?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-native-address-flat-phase-characters)
- <a id="mirror-arc-random-gain-flat-clock-certificate"></a> [How can fixed-gain recurrence be removed so that dark-port counts bound a true time difference?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-random-gain-flat-clock-certificate)
- <a id="mirror-arc-static-lapse-clock-cell-reconstruction"></a> [When clocks are read only at the far endpoint, how can the experiment locate the slower regions of the static strip?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-static-lapse-clock-cell-reconstruction)

- <a id="mirror-arc-native-character-optimal-erased-endpoint"></a> [When all equal-depth paths to a given endpoint agree in phase, which measurement can still identify the address phase setting?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-native-character-optimal-erased-endpoint)
- <a id="mirror-arc-antipodal-winding-dark-readout"></a> [When do opposite windings from a point on a circle to its antipode give a perfectly dark output?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-antipodal-winding-dark-readout)
- <a id="mirror-arc-static-balanced-observer-clock-isometry"></a> [How does a linear readout change the size of regional clock contrasts?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-static-balanced-observer-clock-isometry)

- <a id="mirror-arc-free-through-clock-lapse-histogram"></a> [If a clock crosses freely, can observers at the endpoints locate slower regions by varying its launch energy?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-free-through-clock-lapse-histogram)

- <a id="mirror-arc-free-clock-histogram-precision"></a> [How accurately do two precise free-clock crossing curves determine the distribution of squared lapse values?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-free-clock-histogram-precision)

- <a id="mirror-arc-return-clock-abel-location"></a> [The high-energy crossings measure a lapse distribution. Can free clocks that turn back locate those rates from the endpoints?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-return-clock-abel-location)

<a id="mirror-arc-hurwitz-minimum-interior-relabels"></a>

**What is the fewest local changes needed to connect two $m$-step paths with the same endpoints on the [twenty-four signed rotors](#mirror-arc-hurwitz-finite-path-clock-condition)?** `MODEL` Each change replaces one interior vertex, keeping both adjacent steps executable. Put $c_i=(-1)^i x_i$. The native rule $x_{i+1}\ne-x_i$ becomes the requirement that neighboring colors differ. Let $a,b$ be the two color sequences and $D$ their set of differing interior sites. Insert a swap edge between adjacent sites if their colors exchange places, so $a_i=b_{i+1}$ and $a_{i+1}=b_i$. Write $\nu$ for the smallest number of sites meeting every swap edge.

`ARGUED` The minimum number of changes is $|D|+\nu$. Every differing site must change. In an initially swapped pair the first site to move cannot go straight to its target, so at least one endpoint needs a temporary color. The sites making extra moves cover all swap edges. To attain the bound, give each site of a minimum cover a temporary color, avoiding its own initial and target colors and the initial, target and current colors of both neighbors. Twenty-four colors suffice. Next require any neighbor whose current color blocks a site's target to move before that site. On a line a directed cycle of such dependencies could only join two adjacent sites waiting on each other. The temporary colors broke each original mutual dependency and introduced none. Recolor in the remaining precedence order to reach the target.

For $m-1$ interior sites the worst case takes $(m-1)+\lfloor(m-1)/2\rfloor$ changes. Even-indexed interior sites cover every swap edge. Alternating two colors absent at the endpoints, and swapping them throughout the interior, attains the count. If each legal two-step replacement changes the total clock reading by at most $\epsilon$, the discrepancy between the two specified paths is at most $(|D|+\nu)\epsilon$. The move count is exact. Attaining the time bound from the triangle inequality additionally requires compatible local errors.

- <a id="mirror-arc-rh-first-prime-regional-clock-distances"></a> [When two final clock readings drive a paired-zero probe, can the first prime corner identify the faster region?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-rh-first-prime-regional-clock-distances)

- <a id="mirror-arc-two-barrier-free-clock-blind-region"></a> [The single-peak return experiment recovers the entire profile. Can free clocks at two endpoints locate the rates between two equally high peaks?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-two-barrier-free-clock-blind-region)

- <a id="mirror-arc-rh-biased-window-signed-clock"></a> [The first prime corner measures an absolute delay. Can one phase scan also recover the sign of a clock difference?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-rh-biased-window-signed-clock)

<a id="mirror-arc-antipodal-winding-observer-memory"></a>

**If the observer remembers only the winding number modulo $d$, how much of the [antipodal half-flux dark port](#mirror-arc-antipodal-winding-dark-readout) survives?** `MODEL` Write $p_k=h_k/\sum_l h_l$. Reversibly copy $k\bmod d$ to $d$ orthogonal memory states, imprint the phase at $\alpha=\pi$, project the winding register back onto its prepared state, and ignore the memory. Amplitudes add within a residue class, and probabilities add across classes.

`ARGUED` Summing within each class and applying finite Fourier orthogonality gives the return probability
$$
P_d=\sum_{r=0}^{d-1}\left|\sum_{k\equiv r\bmod d}p_k e^{i\pi(k+1/2)}\right|^2
=\frac1d\sum_{j=0}^{d-1}|A_s(\pi+2\pi j/d)|^2 .
$$
Thus $P_1=0$, while recording parity gives $P_2=1/2$ at every heat time $s$. For any even $d$ the sum contains one angle equal to zero modulo $2\pi$, with squared amplitude one, so $P_d\ge1/d$. As $s\downarrow0$ the two shortest lifts $k=0,-1$ have limiting weights one half each. For every $d\ge2$ the return probability then tends to $1/2$.

As $s\to\infty$, even $d$ gives the limit $1/d$, while for fixed odd $d\ge3$, $P_d\sim(2/d)e^{-s/(2d^2)}$. Indeed, Gaussian Poisson summation gives
$$
A_s(\alpha)=
\frac{\sum_{n\in\mathbb Z}(-1)^n e^{-s(\alpha-2\pi n)^2/(4\pi^2)}}
{\sum_{n\in\mathbb Z}(-1)^n e^{-sn^2}} .
$$
For odd $d\ge3$ exactly two sampled angles lie at distance $\pi/d$ from the nearest multiple of $2\pi$, and the others are farther away. The specified observer memory is an orthogonal register entangled with the winding label. Each probability refers to the same final projection.

- <a id="mirror-arc-high-energy-clock-transport-resolution"></a> [How much of the high-energy clock resolution limit persists if distribution error measures the cost of moving lapse values?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-high-energy-clock-transport-resolution)

- <a id="mirror-arc-native-fractional-clock-gate-law"></a> [Can one uniform update of the sixty-four gates be divided into two half ticks with exactly the same endpoint readings?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-native-fractional-clock-gate-law)

- <a id="mirror-arc-half-tick-native-address-information"></a> [In the native half-tick refinement, how much dependence between the left and right trigram draws is required if both stay uniformly distributed?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-half-tick-native-address-information)

- <a id="mirror-arc-coherent-half-gates-memory-cut"></a> [When the two half ticks are implemented coherently, can a record made at their midpoint change the endpoint reading?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-coherent-half-gates-memory-cut)

- <a id="mirror-arc-coherent-half-gate-clock-input-sign"></a> [Does distinguishing the intermediate cosets of the two coherent half ticks always lower the final success count?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-coherent-half-gate-clock-input-sign)

- <a id="mirror-arc-frequent-marked-native-clock-paths"></a> [If one coherent tick is subdivided ever more finely and the coset is recorded after every part, how often do the retained paths move?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-frequent-marked-native-clock-paths)

- <a id="mirror-arc-native-clock-continuous-monitor-strength"></a> [If every recording step leaves only a weak mark, how does record strength enter the total count?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-native-clock-continuous-monitor-strength)

- <a id="mirror-arc-zero-clock-scale-for-weak-marks"></a> [How should a paired-zero clock triggering weak observations be calibrated as the tick is subdivided?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-zero-clock-scale-for-weak-marks)

- <a id="mirror-arc-shared-zero-clock-clustered-cuts"></a> [If one zero ordinate is shared across a whole tick, do records occur on the same fraction of runs?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-shared-zero-clock-clustered-cuts)

<a id="mirror-arc-orthogonal-octant-clock-matching"></a>

**When can one orthogonal great-circle step and a detour of two orthogonal steps on $S^3$ finish with matching clocks?** `MODEL` Take the ultrastatic metric $ds^2=-dt^2+R^2d\Omega_3^2$ with unit light speed. In unit rotor coordinates put $p=1$, $q=i$ and $m=j$. Compare $p\to q$ with $p\to m\to q$ along minor great-circle arcs. Each leg joins orthogonal endpoints and has length $L=\pi R/2$. The two detour tangents at $m$ are also perpendicular. The common endpoints here are orthogonal to one another. The clocks leave the same event and arrive at $q$ at coordinate time $T$. Allow waiting and ideal speed changes, with forward travel along the guides and speed cap $0<w\le1$.

`ARGUED` Set $f(v)=v/(1+\sqrt{1-v^2})$, with $f(0)=0$. For a route of length $\ell$ and $T\ge\ell/w$, concavity gives the largest proper time $T\sqrt{1-(\ell/T)^2}$, attained at constant speed. The clock loss is $\int f(v)\,ds$, so the smallest proper time is $T-\ell f(w)$, attained at the cap with a wait for the remaining time. Varying the cruising speed continuously from the mean speed to the cap and filling the remaining time with a wait realizes every intermediate reading. Thus, provided the detour is feasible, $T\ge2L/w$, the clocks can match exactly when
$$
2 f(2L/T)\le f(w).
$$
The greatest possible direct-route loss must cover the least detour loss. With lightlike segments allowed and $w=1$, the threshold is $T\ge5L/2$. At equality the direct route requires a lightlike segment with zero proper time.

For a strictly timelike example take $T=10L/3$ and $w=12/13$. The detour cruises at $3/5$, while the direct route waits $9L/4$ and then travels at $12/13$. Both clocks read $8L/3$. Separately parallel transport a spatial unit vector for the round metric. Starting along $i$, it finishes along $-1$ on the direct leg and along $-j$ after traveling via $j$. These final pointers have Euclidean separation $\sqrt2$. A pointer starting along $k$ stays along $k$ on both paths. Thus a choice of measured direction decides whether the routes are distinguishable even with the same endpoint events and proper time.

<a id="mirror-arc-orthogonal-projected-maurer-cartan-phase"></a>

**On the [clock-matched orthogonal arcs](#mirror-arc-orthogonal-octant-clock-matching), can one transport agree perfectly while a phase readout distinguishes the azimuth?** `MODEL` Fix a left-invariant frame on $S^3=SU(2)$ and put $\omega=x^{-1}dx$. Transport a matrix pointer by $dU=-\omega U$. A separately calibrated scalar phase probe integrates the real one-form $\alpha_a=\langle a,\omega\rangle$ along a chosen frame direction $a$. Every route from $p=1$ to $q=i$ gives the same first transport $q^{-1}p=-i$, by direct differentiation of $x^{-1}p$.

`ARGUED` On a great circle $x=x_0\exp(un)$ one has $\omega=n\,du$. The direct leg has generator $i$, while the two legs via $m=j\cos\phi+k\sin\phi$ have generators $m$ and $-mi$. Each leg has parameter length $\pi/2$. Going forward along the detour and back along the direct leg gives the vector of component integrals
$$
V=\oint\omega=\frac{\pi}{2}\bigl[-i+(\cos\phi-\sin\phi)j+(\sin\phi+\cos\phi)k\bigr].
$$
The $i$ component is always $-\pi/2$. Read the scalar phases $e^{i\lambda V_j}$ and $e^{i\lambda V_k}$ in the $j,k$ directions. For $0<\lambda<\sqrt2$ both can be unwrapped using the principal arguments. The midpoint follows from $\cos\phi=(V_j+V_k)/\pi$ and $\sin\phi=(V_k-V_j)/\pi$.

The full connection satisfies $d\omega+\omega\wedge\omega=0$. For left-invariant vector fields $X,Y$ its scalar component has $d\alpha_a(X,Y)=-\langle a,[X,Y]\rangle$, using the bracket in the chosen frame. Selecting this frame and measuring the scalar connection is an independently specified operation. Its predicted phase and the final matrix transport are separately testable.

<a id="mirror-arc-orthogonal-four-native-detour-azimuths"></a>

**When all [two-step orthogonal detours](#mirror-arc-orthogonal-octant-clock-matching) have matched clocks, can endpoint pointers tell how many intermediate directions were available?** `MODEL` Fix $p=1,q=i$ and take $m(\phi)=j\cos\phi+k\sin\phi$ on their common orthogonal circle. Among the twenty-four signed Hurwitz labels this circle contains exactly $\pm j,\pm k$. Compare a uniform choice of these four midpoints with a uniform choice on the circle. Choose the midpoint once per run and transport several spin pointers along that same detour, each initially polarized along $i$. Calibrate the endpoint by the inverse direct transport. The resulting Bloch vector is $-m(\phi)$, an equatorial pure state of azimuth $\phi+\pi$ in a basis with polar axis $i$.

`ARGUED` For $h$ such pointers the density matrix element indexed by bit strings $a,b$ contains a phase $e^{i(|a|-|b|)(\phi+\pi)}$, where $|a|$ counts the ones. Both preparations have vanishing Fourier harmonics of orders one through three. Every joint endpoint measurement therefore has identical outcome laws for $h\le3$. For $h=4$ the difference of the averaged states is
$$
\rho_{\rm native}-\rho_{\rm circle}
=\frac{|0000\rangle\langle1111|+|1111\rangle\langle0000|}{16}.
$$
Their trace distance is $1/16$. The optimal success probability for a single equal-prior decision is $17/32$, attained by resolving the symmetric and antisymmetric superpositions of these two strings. If the directions are redrawn independently for the pointers, both preparations yield tensor powers of the same one-pointer average at any copy count. The four-pointer threshold refers to the shared direction and fixed initial polarization specified here.

<a id="mirror-arc-orthogonal-two-entangled-detour-probes"></a>

**How strongly can a joint spin preparation distinguish the four native detours from the continuous circle, given the same intermediate direction on both probes?** `MODEL` Keep the inverse direct transport for calibration as in the [fixed-polarization experiment](#mirror-arc-orthogonal-four-native-detour-azimuths). Relative transport makes a quarter turn of the Bloch sphere about an equatorial axis. Its azimuth $\theta$ differs by a fixed quarter turn from that of the midpoint. Choose the basis so $e^{4i\theta}=1$ at the four native axes. A spin lift is
$$
U_\theta=\frac{I-i(e^{-i\theta}|0\rangle\langle1|+e^{i\theta}|1\rangle\langle0|)}{\sqrt2}.
$$
Both probes undergo this transport in parallel with the same unknown midpoint. An external reference is allowed. An overall sign on the lift leaves each unitary conjugation unchanged.

`ARGUED` A single use on any input has conjugation harmonics of order at most two, so the two averages agree. With two uses only the positive and negative fourth harmonics contribute to their difference. Write $A=|00\rangle\langle11|$. Native minus circular averaging gives the channel difference $\Delta(X)=(AXA+A^\dagger X A^\dagger)/4$, with identities on the reference if present. In input blocks labeled by the two spins, the trace norm of the output difference is $\|X_{11,00}\|_1/2$. Input positivity bounds $\|X_{11,00}\|_1\le\sqrt{p_{11}p_{00}}\le1/2$, where $p_{aa}=\operatorname{tr}X_{aa,aa}$. Thus the greatest trace distance is $1/8$, giving optimal equal-prior success $9/16$. The probe input $(|00\rangle+|11\rangle)/\sqrt2$ attains it. This threshold concerns two parallel transports with a freely chosen input and a joint endpoint measurement.

<a id="mirror-arc-octant-spin-connection-strength"></a>

**On the same [orthogonal arcs](#mirror-arc-orthogonal-projected-maurer-cartan-phase), how does a closed pointer reading change with the connection it follows?** `MODEL` Put $\omega=x^{-1}dx$ in a fixed left-invariant frame and take spin connection $A_t=t\omega$ for a calibrated real parameter $t$. Its curvature is $t(t-1)\omega\wedge\omega$. In the adjoint representation on tangent vectors, left-invariant fields obey $\nabla_XY=t[X,Y]$. Thus $t=1/2$ gives the Levi–Civita connection of the bi-invariant round metric.

`ARGUED` Compare $1\to i$ with $1\to j\to i$, calibrating the latter by the inverse direct transport. The three forward leg generators are $i,j,k$, each with arc parameter length $\pi/2$. Write $c=\cos(\pi t/2)$ and $s=\sin(\pi t/2)$. The spin loop and its half-trace are
$$
W_t=(c+si)(c-sk)(c-sj),\qquad \tfrac12\operatorname{tr}W_t=c^3+s^3.
$$
Rotating the intermediate direction about the $i$ axis conjugates the loop and preserves this trace. On $0\le t\le1$ the values at $t$ and $1-t$ agree. The unique minimum $1/\sqrt2$ occurs at $t=1/2$, giving a $\pi/2$ turn of the vector pointer.

A vector return requires $|c^3+s^3|=1$. Since $|c|^3+|s|^3\le1$ with equality only for $cs=0$, this occurs exactly at integer $t$. The spin loop is $W_t=+1$ for $t\equiv0,1\pmod4$ and $W_t=-1$ for $t\equiv2,3\pmod4$. At $t=4$, for example, the spin loop returns to $+1$ for every rotated octant, yet the curvature is nonzero. The shapes of the loops available to the measurement matter when inferring the geometry.

<a id="mirror-arc-orthogonal-repeated-turn-query-limit"></a>

**With controls between repeated transports of one pointer, how soon can discrete detour azimuths be distinguished?** `MODEL` Use the [spin operator of the orthogonal detours](#mirror-arc-orthogonal-two-entangled-detour-probes) with the same $\theta$ throughout a run. Compare a reference-aligned uniform grid of $2r$ azimuths with a uniform circle, for $r\ge1$. The four native directions have $r=2$. Each use applies the ordinary forward transport. Ancillas, intermediate measurements and controls conditioned on recorded outcomes are allowed, with no independent access to the unknown angle.

`ARGUED` Preserve intermediate measurements coherently in auxiliary registers until the end. After $k$ uses the amplitude has Fourier degree at most $k$ in the azimuth, and the output density matrix has degree at most $2k$. For $k<r$ the two averages agree on every accessible harmonic. At $k=r$ only orders $\pm2r$ distinguish the laws. They pair the two extreme amplitude histories that select the raising term at every use or the lowering term at every use. Factor their common amplitude $(-i)^r2^{-r/2}$ out of the resulting vectors and call the remaining vectors $u_+,u_-$. Their squared norms are bounded by the opposite initial polarization probabilities at the first use, since later operations are contractions. The difference of the averaged outputs is $2^{-r}(|u_+\rangle\langle u_-|+|u_-\rangle\langle u_+|)$, giving trace distance at most $2^{-r-1}$.

Start with $|+\rangle=(|0\rangle+|1\rangle)/\sqrt2$ and flip the bit between successive uses. The extreme histories each have norm $1/\sqrt2$ after factoring and end in orthogonal states. This attains the bound, giving optimal equal-prior success $1/2+2^{-r-2}$. With the four Hurwitz midpoints, two transports and one intervening flip attain $9/16$, matching the parallel two-pointer experiment.

<a id="mirror-arc-all-hurwitz-holonomy-alias-classes"></a>

**Can all native spin loops certify continuum flatness for the [same connection family](#mirror-arc-octant-spin-connection-strength)?** `MODEL` Use the group $G$ of twenty-four signed Hurwitz rotors. Each step follows a minor great-circle arc from $x$ to any $y\ne-x$. With $h=x^{-1}y$ the edge transport is $h^{-t}$, taking the power along that arc. Use a calibrated reference distinguishing the spin returns $+1$ and $-1$.

`ARGUED` Every native loop returns to $+1$ exactly when
$$
t\equiv0\quad\text{or}\quad t\equiv1\pmod{12}.
$$
The octant loop first forces integer $t$ congruent to zero or one modulo four. Invert the transports and multiply them in path order, giving ordinary integer powers $h^t$ of the successive increments. If every loop is trivial, products along paths from the identity define a homomorphism. Left translation preserves the increments, so concatenation of translated paths gives the group law. For the excluded single increment $-1$, a path using $i^2$ gives the image $(-1)^t$ as well.

For $t\equiv0\pmod4$ the quaternion subgroup $Q_8$ maps to the identity. Then $h$ and $uhu^{-1}$ have the same image for each $u\in Q_8$, while $(uhu^{-1})^t=uh^tu^{-1}$. Thus $h^t$ commutes with $Q_8$ and lies in $\{\pm1\}$. Taking the order-six element $h=(1+i+j+k)/2$ gives $3\mid t$. For $t\equiv1\pmod4$ the homomorphism fixes $Q_8$. Now $h^t$ and $h$ induce the same conjugation on $Q_8$, so $h^{t-1}\in\{\pm1\}$ and $3\mid(t-1)$. Conversely every element order in $G$ divides twelve. The two displayed classes reproduce the transports at $t=0$ or $t=1$ on every native edge. Thus at $t=12$ all native spin loops close trivially even though the continuum connection has nonzero curvature.

<a id="mirror-arc-zero-clock-finite-memory-blocks"></a>

**Between a fresh zero at each cut and [one zero shared for the entire run](#mirror-arc-shared-zero-clock-clustered-cuts), can the effective observation strength be calibrated from the memory length?** `MODEL` Group the $n$ segments into blocks of a fixed size $m$ dividing $n$. Draw an independent full-spectrum zero ordinate for each block. Conditional on its ordinate, the triggers within a block are independent. Use $g_n=b/(n\log n)$ and make the same orthogonal coset mark on every trigger, ignoring its record. Observe the accepted address-projection branch on the three-coset space.

`ARGUED` For $S_m$ a sum of $2m$ fair steps of size $\pm1/2$, the probability of at least one trigger in a block is $p_m=\mathbb E[1-F(g_n S_m)]$. At fixed $m$, the full-spectrum cusp and binomial law give
$$
n p_m\longrightarrow cb\,\mathbb E|S_m|,\qquad
\mathbb E|S_m|=m\binom{2m}{m}4^{-m}.
$$
For the second identity use symmetry of the binomial sum, express $j\binom{2m}{m+j}$ as a scaled difference of neighboring binomial coefficients, and telescope. The number of activated blocks in a full tick tends to a Poisson law of mean $\kappa_m=cb\binom{2m}{m}4^{-m}$, even as the mean number of all trigger signals tends to $cb/2$.

Within an activated block, dropping the $O(m/n)$ gate evolution leaves just one dephasing operation $\mathcal D$, since $\mathcal D^2=\mathcal D$. Activation has probability $O(1/n)$, making the resulting error in the mean block operation $O(n^{-2})$ with constants depending on fixed $m$. Unmarked blocks apply the coherent gate for time $m/n$, so the continuous monitoring equation has strength precisely $\kappa_m$. Taking the subdivision limit for each fixed $m$ first, then increasing $m$, gives $\kappa_m\sim cb/\sqrt{\pi m}$. Longer persistence of the clock ordinate makes independently effective marks less frequent.

<a id="mirror-arc-shared-unknown-reference-two-detours"></a>

**If the four native azimuths are misaligned with the laboratory, can [repeated spin transport](#mirror-arc-orthogonal-repeated-turn-query-limit) still reveal the grid?** `MODEL` In each run the entire grid has a uniform offset $\theta_0$. Two routes independently select one of the four points but share this offset. The alternative assigns independent uniform continuous azimuths to the two routes. Repeated uses of one route apply its fixed transport. The sequence of routes to be queried is specified in advance. Either individual route has a uniform circular marginal under both preparations.

`ARGUED` For a harmonic $e^{i(k\theta_1+l\theta_2)}$, grid averaging requires each of $k,l$ to be a multiple of four, while averaging the common offset requires $k+l=0$. The first distinguishing modes are $(4,-4)$ and $(-4,4)$. With initially aligned pointers polarized along $i$, at least four copies on each route are needed. At exactly four each, the difference of the joint states is $(|1111,0000\rangle\langle0000,1111|+\text{its Hermitian conjugate})/256$, with trace distance $1/256$.

With freely chosen inputs and intermediate controls, each forward use adds at most two to the density-matrix degree for that route. At least two uses per route are necessary. With exactly two each, the distinguishing harmonic comes only from pairing the two amplitude histories that raise on every use of one route and lower on every use of the other. The common coefficient on the cross terms is $1/16$. The two vectors remaining after extracting the amplitude factors have norm product at most $1/2$, bounded by the polarization probabilities at the first use. The final trace distance is therefore at most $1/32$. Start one spin in $|+\rangle$ and use the first route twice, then the second twice. Flip the spin between the two uses within each route and carry it straight across the change of route. The extreme histories have equal norm and orthogonal outputs, attaining optimal equal-prior success $33/64$. The two routes supply a common angular frame without having to calibrate its origin.

<a id="mirror-arc-two-rational-triangles-exact-flatness"></a>

**Can one extra rational waypoint remove the [flatness aliases of the native loops](#mirror-arc-all-hurwitz-holonomy-alias-classes)?** `MODEL` Keep the specified family $A_t=t\omega$. First compare the spin transport along $1\to j\to i$ with the direct arc $1\to i$. Add the rational midpoint $m=(3+4j)/5=\exp(j\alpha)$ outside the native catalog, and compare $1\to m\to i$ to the same reference. Here $\cos\alpha=3/5$ and $\alpha/\pi$ is irrational. Otherwise $e^{i\alpha}$ would be a root of unity and its sum with its inverse, $2\cos\alpha=6/5$, would be a rational algebraic integer.

`ARGUED` An exact $+1$ on the first loop forces integer $t$ congruent to zero or one modulo four. The last leg of the second detour has length $\pi/2$ and generator $m^{-1}i=i\cos\alpha+k\sin\alpha$. For $t\equiv0\pmod4$ both the direct and last-leg transports are the identity, giving loop $\exp(-jt\alpha)$. For $t\equiv1\pmod4$ the inverse direct transport times the last-leg transport equals $m$, giving $\exp[-j(t-1)\alpha]$. Irrationality of $\alpha/\pi$ makes simultaneous exact $+1$ returns equivalent to $t=0$ or $t=1$. These are precisely the zero-curvature members of this family.

Finite precision gives a different inference. For convergent denominators $q$ of $6\alpha/\pi$ take $t=12q$. Every native path reading agrees with $t=0$, and the quaternion distance from the second loop to the identity can be at most $2\pi/q$, since $12q\alpha$ lies within $2\pi/q$ of a multiple of $2\pi$. The curvature coefficient $t(t-1)$ grows without bound along these denominators. The two rational triangles give exact identification. Turning instrumental tolerance into a curvature bound requires control of the parameter range or further measurements.

<a id="mirror-arc-rational-waypoint-random-spin-test"></a>

**If the observer draws a [test waypoint](#mirror-arc-two-rational-triangles-exact-flatness) at random, can finite precision detect every native-flat alias uniformly?** `MODEL` Assume all native spin returns are exactly trivial, so $t=12k$ or $t=1+12k$ with integer $k$. Relative to the direct route, the detour via $m=\exp(j\alpha)$ has loop $\exp(-12kj\alpha)$ in either class. Coherent comparison against its calibrated reference gives dark-port probability $p(\alpha)=[1-\cos(12k\alpha)]/2$.

`ARGUED` Uniform continuous sampling on $(0,\pi/6)$ gives a permanently dark port for $k=0$ and mean dark probability $1/2$ for every nonzero $k$, since the integral covers an integer number of cosine periods. For any fixed countably supported law, including one supported on rational-coordinate waypoints, arbitrarily large $k$ make the mean dark probability arbitrarily small. Retain finitely many waypoints with omitted mass less than $\delta$. Simultaneous approximation on their finite-dimensional torus makes all retained phases $12k\alpha$ approach multiples of $2\pi$ for arbitrarily large $k$. If they have an exact common period, its multiples suffice. The omitted points add at most $\delta$ to the mean.

With a known bound $|k|\le K$ for an integer $K\ge1$, finite rational calibration is possible. Take $M=K+1$ target angles $\alpha_r=(r+1/2)\pi/(6M)$ for $0\le r<M$, with equal weights. Summing roots of unity gives mean dark probability $1/2$ for every $1\le|k|\le K$. Replace each target by a rational-coordinate waypoint on the same arc within angular error $\varepsilon$. The mean probability changes by at most $6K\varepsilon$. Thus $\varepsilon\le1/(24K)$ guarantees dark probability at least $1/4$ for all these nonzero parameters.

<a id="mirror-arc-logarithmic-rational-waypoint-bank"></a>

**With $1\le|k|\le K$ known in the [random waypoint test](#mirror-arc-rational-waypoint-random-spin-test), how many fixed waypoints guarantee a mean dark probability of at least $1/4$?** `MODEL` Choose fixed angles $\alpha_l$ and nonnegative normalized weights. The readings are $p_k(\alpha_l)=[1-\cos(12k\alpha_l)]/2$ for an integer bound $K\ge1$.

`ARGUED` For $m$ waypoints divide each phase circle into six equal half-open intervals. The $K+1$ vectors $(12j\alpha_l\bmod 2\pi)_l$, $j=0,\ldots,K$, then occupy $6^m$ boxes. If $K+1>6^m$, two share a box. Their index difference gives some $1\le k\le K$ for which every phase has distance less than $\pi/3$ from zero. Every port probability for this $k$ is below $1/4$. Thus at least $\log_6(K+1)$ settings are needed.

Conversely take $m=\lceil32\log(2K)\rceil$ independent uniform angles in $(0,\pi/6)$ with equal weights. For each positive $k\le K$ the mean is $1/2$. Hoeffding's inequality bounds the probability of an empirical mean below $3/8$ by $e^{-m/32}$. The union bound for all $K$ positive indices gives failure probability at most $1/2$. Choose a successful sample and approximate each angle by a rational circle point within $1/(48K)$, changing the mean readings by at most $1/8$. The optimal order of the number of fixed rational settings is therefore $\log(K+1)$. Each certificate for rational circle points can be checked from the real parts of rational complex powers.

<a id="mirror-arc-three-rational-waypoints-thirty-six"></a>

**Can the [minimum number of fixed waypoints](#mirror-arc-logarithmic-rational-waypoint-bank) be determined exactly for $1\le |k|\le36$?** `ARGUED` Use the arguments of the three equally weighted rational circle points
$$
z_1=(35+12i)/37,\qquad z_2=(40+9i)/41,\qquad z_3=(285+68i)/293 .
$$
The mean dark-port probability is $p_k=(3-\sum_l\operatorname{Re}z_l^{12k})/6$. The certificate can be reproduced entirely in rational arithmetic. For each $z_l$ initialize $C_0=1$, $C_1=\operatorname{Re}z_l^{12}$ and iterate $C_{j+1}=2C_1C_j-C_{j-1}$ through index $36$. Combine the three entries at each index to obtain $p_j$. The unique minimum among positive indices occurs at $j=16$ and satisfies $255/1000<p_{16}<256/1000$, putting every tested index above $1/4$. For two waypoints, $37>6^2$ guarantees some positive index at which both readings fall below $1/4$. Thus this weighted-port experiment requires exactly three settings.

<a id="mirror-arc-prime-throat-signed-octant-word"></a>

**If the same generators are each used once, which observation can reveal their order?** `MODEL` Take the norm-five prime rotor $1+2i$ from the information-generability lab. Here it acts by left multiplication $A(q)=(1+2i)q$ on a quaternion register. The source lab acts on spatial directions by rotor conjugation. Use the signs from three orthogonal cuts to label the spatial octant and also record the four normalized coordinate squares. Choose the output representative with $w>0$ to fix its overall sign. [§30.6](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s06-information-generability-and-missing-arc-gaps.md) · [lab source](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/arc-completeness-missing-gap-sandbox/main.js) · [§30.7](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md) · [lab source](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/octant-taiji-sphere-nesting-sandbox/main.js)

Use the throat operation $J(q)=\bar q i$, namely $J(w,x,y,z)=(x,w,-z,y)$. Starting at $q=(0,1,1,1)$, integer arithmetic gives
$$
A(Jq)=(1,2,-3,-1),\qquad J(Aq)=(1,-2,-3,-1).
$$
`ARGUED` Both outputs have squared norm $15$ and all four squared coordinate shares agree at $(1,4,9,1)/15$. Their spatial octants are $(+,-,-)$ and $(-,-,-)$. The squared projection $(w+x)^2/(2\|q\|^2)$ onto the common waist ray $(1,1,0,0)$ gives $3/10$ and $1/30$. Adding this one rational reading reveals an order contrast of $4/15$. [§30.8](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md) · [lab source](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/taiji-klein-mobius-reflux-sandbox/main.js)

Append six identical $A$ steps to each instruction sequence. Both now use seven $A$ operations and one $J$. Inverting their known common rotation for calibration recovers the same contrast. This borrows the seven-to-one counts of the first Spectre/Mystic substitution column as a controlled word inventory. The seven outer chairs and central chair of Chair44 specify a spatial assembly. Its legality and the aperiodicity question require the respective tile matching rules. The experiment here measures how much order information survives in counts. [§30.9](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md) · [lab source](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/spectre-chair44-taiji-klein-sandbox/main.js)

<a id="mirror-arc-klein-throat-prime-denominator-gap"></a>

**Can arbitrary [throat reversals](#mirror-arc-prime-throat-signed-octant-word) replace a missing prime arc in the generability lab?** `MODEL` Start at the integer quaternion $q=1$. Each prime step left-multiplies by one of the six norm-five rotors of §30.6. Other steps may apply $J(q)=\bar q i$ or an integer signed coordinate permutation. Read the endpoint by its Hopf direction $H(q)=qi\bar q/\|q\|^2$. The target is the lab's $T=(3,4,12)/13$. [Section 30.6](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s06-information-generability-and-missing-arc-gaps.md) · [Lab source for the prime rotors and target](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/arc-completeness-missing-gap-sandbox/main.js)

`ARGUED` After $d$ prime steps, $q=(w,x,y,z)$ still has integer coordinates and squared norm $n=5^d$ regardless of the intervening reversals and their order. Thus $H(q)=(A,B,C)/n$, where
$$
A=w^2+x^2-y^2-z^2,\qquad B=2(xy+wz),\qquad C=2(xz-wy).
$$
Since $13\nmid n$, the target cannot be attained exactly. For a quantitative test, $A$ is odd and $B,C$ are even. The positive integer $13n-3A-4B-12C$ is therefore at least two. Both directions are unit vectors, so
$$
\|H(q)-T\|\ge\frac{2}{\sqrt{13\cdot5^d}} .
$$
This fixed-depth chord-distance bound tends to zero as the number of prime steps grows. If both candidate readings have Euclidean error at most $\varepsilon<1/\sqrt{13\cdot5^d}$, their error balls are disjoint. Adding the norm-thirteen rotor $(2,2,-1,2)$ gives $H=T$ in a single step from the start. The chosen target thus distinguishes changing the intermediate signs from extending the prime generator set.

<a id="mirror-arc-klein-spin-periodic-unfolding-control"></a>

**Do a Klein seam and a $720^\circ$ spin return by themselves force a planar unfolding to lose its translational periods?** `MODEL` On a unit-square tiling put $a(x,y)=(x+1,y)$ and $b(x,y)=(-x,y+1)$. Identifying under $a,b$ gives a compact flat Klein bottle, with $bab^{-1}=a^{-1}$ and $b^2$ a vertical translation by two. Attach two independent marks to the cells in row $r$. The first is the throat label $J^r(1,2,3,4)$ from [§30.8](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md). The second is an internal spin reference $i^r$, the continuous lift of successive half turns about one axis. A horizontal step preserves both labels. The row glide advances both by one step.

`ARGUED` After two steps the transverse throat coordinates reverse and the spin label changes sign. After four steps both return. The fully decorated planar covering still has two independent translation periods $(1,0),(0,4)$. Attaching the same local octant labels to each square and transporting them under the row reversal also preserves the four-row period. The spin reference is an internal mark carried by the cell with its transformation specified independently.

The Spectre and Chair44 examples in [§30.9](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md) therefore raise a further testable question in their respective dimensions: which global translations do their boundary or contact rules exclude? The periodic example above uses the square matching rule. It supplies a control for those unfoldings even when both orientation reversal and spin return are recorded.

<a id="mirror-arc-klein-prime-eight-meridian-words"></a>

**Can every placement of a single throat operation among seven prime rotations be identified in the [prime-rotor order experiment](#mirror-arc-prime-throat-signed-octant-word)?** `MODEL` Restrict the register to the meridian $z=w+ix$. Normalize the rotation to $A(z)=e^{i\theta}z$ with $\tan\theta=2$ and $0<\theta<\pi/2$. The throat is $J(z)=i\bar z$. Start at $1$, apply $h$ rotations, one throat, and the remaining $7-h$ rotations, allowing all $0\le h\le7$ as abstract gate schedules. [§30.8](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md) · [lab source](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/taiji-klein-mobius-reflux-sandbox/main.js) · [§30.9](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md) · [lab source](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/spectre-chair44-taiji-klein-sandbox/main.js)

`ARGUED` On the meridian $J^2=1$ and $JAJ=A^{-1}$, giving endpoint $z_h=i e^{i(7-2h)\theta}$. Since $\cos(2\theta)=-3/5$, the ratio $\theta/\pi$ is irrational. Otherwise the sum of a root of unity and its inverse, $2\cos(2\theta)=-6/5$, would be a rational algebraic integer. Even as projective rays the eight endpoints are distinct. Reading only the two coordinate squares pairs precisely $h$ with $7-h$, leaving four outcomes, since $\sin^2(u\theta)=\sin^2(v\theta)$ for integer exponents requires $u=\pm v$. The common waist projection is $[1-\sin(2(7-2h)\theta)]/2$, strictly different on the two members of each pair. A sign record relative to the axes or a waist reading can therefore recover the handedness lost by squared coordinates.

<a id="mirror-arc-klein-word-growth-and-octree"></a>

**Do two unfoldings that both count eight at the first level still count the same objects at the second?** `MODEL` Take the [substitution counts of §30.9](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md), $(S_d,M_d)^\mathsf T=\left(\begin{smallmatrix}7&6\\1&1\end{smallmatrix}\right)^d(1,0)^\mathsf T$. Use them as inventories of rotations and throat operations in the [meridian experiment](#mirror-arc-klein-prime-eight-meridian-words), allowing all orders with the same counts. Start each word on the coordinate-axis ray $[1:0:0:0]$. On the meridian, read $(w^2,x^2)/(w^2+x^2)$ and use the diagonal window $[1:1:0:0]$ for the additional reading $(w+x)^2/[2(w^2+x^2)]$. For the growth comparison, extend the branching rule of [§30.7](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md) formally to every depth. This gives $8^d$ spatial octree addresses at depth $d$. The source lab stops at its finite cutoff $L_{\max}$.

`ARGUED` Since $J^2=1$ and $JA=A^{-1}J$, each word reduces to $A^eJ^{M_d\bmod2}$ with $e$ among $-S_d,-S_d+2,\ldots,S_d$. At depth $d\ge1$ there is at least one throat. Placing one between two groups of rotations and the rest at a common end realizes every exponent. The irrational rotation angle in units of $\pi$ gives $S_d+1$ distinct projective rays. The coordinate squares determine only $|e|$, giving $\lfloor S_d/2\rfloor+1$ outcomes. For each nonzero pair of opposite exponents, $wx$ changes sign and the diagonal window distinguishes the pair. At the first level $(7,1)$ gives eight rays and four square readings. At the second $(55,8)$ gives fifty-six rays and twenty-eight square readings, while the octree has sixty-four addresses. The substitution matrix has dominant eigenvalue $4+\sqrt{15}<8$, so $(S_d+1)/8^d\to0$.

These counts refer to instruction endpoints and spatial addresses, respectively. The meridian throat returns after two operations. Off the meridian, $J^2(w,x,y,z)=(w,x,-y,-z)$. Testing a $720^\circ$ spinor return additionally tracks a continuous spin lift and its central sign. Substitution counts alone do not determine the translational periods of Spectre or Chair44 assemblies.

<a id="mirror-arc-norm-five-dense-two-axis-approximation"></a>

**How small a gap can a detector resolve when the norm-thirteen arc is missing?** `MODEL` Keep the [denominator-thirteen target](#mirror-arc-klein-throat-prime-denominator-gap) $T=(3,4,12)/13$. On Hopf directions the norm-five rotors $1+2i$ and $1+2k$ of §30.6 give axial rotations $R_x(\alpha),R_z(\alpha)$ with $\cos\alpha=-3/5,\ \sin\alpha=4/5$. The lab includes their inverses. Start at $e_x$. [The six rotors in the §30.6 lab](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/arc-completeness-missing-gap-sandbox/main.js#L188)

`ARGUED` If $\alpha/(2\pi)$ were rational, $2\cos\alpha=-6/5$ would be a rational algebraic integer. Hence the integer multiples of $\alpha$ are dense on the circle. Using just the two blocks $R_x(m\alpha)R_z(n\alpha)e_x$ allows the two angles to approximate any prescribed pair independently. The continuous map $(a,b)\mapsto(\cos b,\sin b\cos a,\sin b\sin a)$ covers the unit sphere, so these two-block endpoints are dense on the sphere. For this target take $\cos b=3/13,\ \sin b>0$ and $\tan a=3,\ 0<a<\pi/2$.

The exact denominator obstruction persists at every finite depth. For example, successive left multiplications by $1+2j,1+2j,1-2k$ give $q=(-3,8,4,6)$ and Hopf direction $(21,28,120)/125$ with squared chord distance $4/325$ from the target. For every positive tolerance some finite norm-five word lands closer than that tolerance. Every such word still has strictly positive distance. Introducing the norm-thirteen rotor reaches distance zero in one step. Density establishes existence. Finding the shortest word for each tolerance is a separate quantitative problem.

<a id="mirror-arc-identical-endpoint-midpoint-window"></a>

**If two routes agree in every endpoint window, can the same equatorial window still reveal their order?** `MODEL` Use the [meridian instructions](#mirror-arc-klein-prime-eight-meridian-words) with initial state $z=1$, $A(z)=(1+2i)z/\sqrt5$, and $J(z)=i\bar z$. Give each of four instructions one quarter of the global comparison budget. Compare the chronological schedules $J,J,A,A$ and $A,A,J,J$. At budget $1/2$ take a single additional reading $I(z)=(\operatorname{Re}z)^2/|z|^2$. This model calibrates its budget by instruction count.

`ARGUED` On this meridian $J^2=1$. Both routes end at the very same signed unit rotor $A^2(1)=(-3+4i)/5$ with total budget $1$. Every instrument depending only on this endpoint therefore gives identical readings. Halfway through, the first route has returned to $1$ and the second has reached $(-3+4i)/5$. The common window reads $1$ and $9/25$, with gap $16/25$. If each reading has absolute error strictly below $8/25$, the two possible midpoint intervals remain disjoint. This experiment gives independent tests of equal global budgets, identical signed endpoints, and distinguishable records when the observer retains a midway cut. Relating the budget to physical proper time requires a further clock law along each path.

<a id="mirror-arc-seven-rational-endpoint-windows"></a>

**With all four coordinate squares retained, how many additional fixed directions distinguish every real quaternion endpoint ray?** `MODEL` For the [prime-rotor and throat experiment](#mirror-arc-prime-throat-signed-octant-word), let a nonzero window $v$ read $I_v(q)=(v\cdot q)^2/(\|v\|^2\|q\|^2)$ on a nonzero quaternion $q$. Keep the four coordinate windows and add the three integer windows $v_t=(1,t,t^2,t^3)$ for $t=1,2,3$. These extra directions are calibrated endpoint projections on the register. The aim is to cover the entire space of real quaternion endpoint rays, $\mathbb{RP}^3$, including endpoint rays with zero coordinates. One diagonal projection suffices for the particular pair in the order experiment.

`ARGUED` Any four of the seven windows span $\mathbb R^4$. If the selection includes $k$ diagonal windows, a vector orthogonal to its $4-k$ coordinate windows has at most $k$ nonzero entries. Use its four entries as the coefficients of a polynomial of degree at most three. Orthogonality to the selected diagonal windows gives $k$ distinct positive roots. For $k>0$, a nonzero polynomial with at most $k$ terms has at most $k-1$ sign changes. Descartes' rule of signs therefore excludes $k$ distinct positive roots. For $k=0$ the coordinate windows already span. If two unit representatives give identical readings, each window is orthogonal to their difference or their sum. At least four windows annihilate the same vector, so the representatives agree up to their overall sign.

Any two additional fixed windows still miss a pair of rays. Partition the six windows into two triples and take nonzero vectors $u,v$ orthogonal to the respective triples. Every coordinate window belongs to one triple, so $u$ and $v$ have disjoint coordinate supports. Thus $u+v$ and $u-v$ have equal norms and define distinct rays, yet all six windows give equal readings. This bound applies to fixed squared projections that retain the four axes. The three extra windows distinguish all endpoint rays. Distinguishing histories ending on the same ray requires additional path-sensitive information. For example, the [half-budget window](#mirror-arc-identical-endpoint-midpoint-window) distinguishes routes that give different readings there. Every terminal projection satisfies $I_v(q)=I_v(-q)$. A sign-sensitive endpoint comparison can use coherent interference with a calibrated reference arm. A known initial spinor and a continuously tracked projective path also determine the final sign by uniqueness of the path lift. [Balan, Casazza and Edidin, Proposition 2.5 and Corollary 2.6](https://math.umd.edu/~rvbalan/PAPERS/MyPapers/AbsValFrame_ACHAarticle.pdf#page=7)

<a id="mirror-arc-regional-clocks-radar-and-volume"></a>

[Clocks, radar echoes, and volume at three shell stations](ch03-s04-radar-clock-inversion.md#mirror-arc-regional-clocks-radar-and-volume)

<a id="mirror-arc-shell-volume-from-grazing-returns"></a>

[Measuring the whole shell volume from grazing returns](ch03-s04-radar-clock-inversion.md#mirror-arc-shell-volume-from-grazing-returns)

<a id="mirror-arc-shell-volume-and-local-noise"></a>

[Timing errors in volume and local-ruler recovery](ch03-s04-radar-clock-inversion.md#mirror-arc-shell-volume-and-local-noise)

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
