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

### Can a coarse scale retain a height threshold? {#ou-gate-spread-rounded-grid}

`MODEL / ARGUED` To recover an individual height from a ray reading, sample a positive zeta zero ordinate uniformly among occurrences, counting multiplicity, in the six-prime Gaussian ray experiment. Write $U=\gamma/n$ at integer cutoff $n$, and measure the bin $\lfloor(S_b(\gamma)-D_n)/h_n\rfloor$. At cutoff $n$ the risk is the minimum expected squared error for predicting $U$ given the bin. The predictor knows the cutoff, the multiplicity-weighted catalogue, the width and the applicable offset law, and also observes the realized offset in the experiments that record it. The width $h_n$ tends to zero and $nh_n$ tends to infinity. With known origin $D_n=0$, the least possible limiting mean-square risk for recovering $U$, over such grids, is $1/12-24025/829952$. The largest is $1/12$. Both occur with $h_n\sim1/(5\sqrt n)$. [Gaussian spread and six-prime word frequencies](ch03-s04-s16-individual-gate-word-frequencies.md#ou-gate-selected-projective-spread)

`ARGUED` On each fixed high tail $U\ge\varepsilon>0$, the middle and high spreads satisfy $S_g=\ell_g-a_g/(nU)+O_\varepsilon(n^{-2})$ with $(\ell_m,a_m)=(4/125,22/125)$ and $(\ell_h,a_h)=(1/5,2/5)$. An edge at $\ell_g-d/n$ splits the asymptotically uniform group at $r_g=a_g/d$ when $d>a_g$. Each group occupies at most two adjacent bins on this tail. All intervening edges are far away on the $1/n$ scale. A split at $r$ reduces the within-group variance by $r(1-r)/4$. For origin zero, two surviving splits must have $r_m=11r_h/4$ because $25\ell_m=4\ell_h$ and $nh_n\to\infty$. Maximizing their gains with weights $26/64,6/64$ gives $r_h=310/1621$. The even spread $1/(1+4\gamma^2)$ occupies bin zero on the high tail. The discarded low tail has limiting mass $\varepsilon$, which can tend to zero. [Attaining grids and catalogue-level risk](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7344638181)

`ARGUED` Allow the common origin to move. For $K_n=25\lfloor\sqrt n/25\rfloor$ choose $h_n=(\ell_h-a_h/(nr_h))/K_n$ for large $n$ and the optimal $r_h$ above. Moving the origin from zero to $1/n^2$ leaves the two nonzero groups' limiting cuts in place and splits the even group at $U\to1/2$. Its gain is $1/32$, giving the sharp least limiting risk over all known deterministic origins and coarse widths. Indeed, a surviving even split forces the nearest edge to zero to lie at $c/n^2+o(n^{-2})$, $c>1/4$, along the chosen subsequence. It preserves the nonzero groups' threshold ratio when both split. The best pair of groups alone gains at most $58/(64\cdot16)$, which all three splits can exceed. If instead an independent uniform offset of half-width $a_n$ is drawn about any prescribed center and $na_n\to\infty$, the risk tends to $1/12$, even with the realized offset recorded. On the high tail, the probability that an edge separates a spread from its limiting atom is $O_\varepsilon((nh_n)^{-1}+(na_n)^{-1})$. [Sharp error with a moving origin and the law at scale $1/n$](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7344889876)

`MODEL / ARGUED` Bin frequencies alone can hide different joint height laws. Keep the tuned width, displace its origin by $v/n$, and withhold $v$. Write $v(r)=a_h/r_h-a_h/r$ using the optimal $r_h$ above. Compare fixed $v(1/2)$ with a draw from the known equal mixture of $v(1/3)$ and $v(2/3)$, independent of the sampled zero. In both models the high group uses its two bins equally in the limit, and each of the other groups uses a single common bin. The total variation distance between the two integer-bin laws tends to zero. Their limiting height risks are $119/1536$ and $17/216$. In the second model recording the displacement reduces the limiting risk to $5/64$. [Conditional means given the bin and the recorded-offset gain](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7345237780)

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

- <a id="mirror-native-third-turn-order-reference"></a> [When does the endpoint reveal that two native gates were concatenated in reverse order?](ch03-s04-norm-thirty-ray-contrast.md#hub-test-native-third-turn-order-reference)
- <a id="mirror-native-order-class-bit-reference"></a> [How much can one extra bit of observer memory improve detection of a reversed word?](ch03-s04-norm-thirty-ray-contrast.md#hub-test-native-order-class-bit-reference)

<a id="mirror-inverse-leg-calibrates-order"></a>

### Calibrating the effect of order with both axes hidden

[Derivation and measurement procedure](ch03-s04-s10-s01-small-arc-order-and-prime-clocks.md#short-order-inverse-leg-calibrates-order)

- <a id="mirror-inverse-leg-prime-diagonals"></a> [Which prime powers are visible when two arc delays share one signed zero?](ch03-s04-s04-prime-frequency-clock-filters.md#filter-two-delay-inverse-leg-prime-diagonals)
- <a id="mirror-two-delay-shifted-prime-crossing"></a> [Can the two diagonal contributions be measured separately at their crossing?](ch03-s04-s04-prime-frequency-clock-filters.md#filter-two-delay-two-delay-shifted-prime-crossing)
- <a id="mirror-two-delay-prime-noncancellation"></a> [Can the unshifted response cancel exactly at an interior prime-power crossing?](ch03-s04-s04-prime-frequency-clock-filters.md#filter-two-delay-two-delay-prime-noncancellation)
- <a id="mirror-two-delay-neighbor-prime-resolution"></a> [How close can two known prime-power locations be when only a finite zero catalogue is measured?](ch03-s04-s04-prime-frequency-clock-filters.md#filter-two-delay-two-delay-neighbor-prime-resolution)
- <a id="mirror-two-delay-primes-thirty-one-thirty-two"></a> [Can the finite catalogue distinguish the adjacent signals from $31$ and $32=2^5$?](ch03-s04-s04-prime-frequency-clock-filters.md#filter-two-delay-two-delay-primes-thirty-one-thirty-two)
- <a id="mirror-two-delay-common-reference-height"></a> [Can a shared reference lower the required cutoff?](ch03-s04-s04-prime-frequency-clock-filters.md#filter-two-delay-two-delay-common-reference-height)
- <a id="mirror-two-delay-unknown-prime-brackets"></a> [Where should two additional windows be centered when the prime-power locations are uncertain?](ch03-s04-s04-prime-frequency-clock-filters.md#filter-locate-two-delay-unknown-prime-brackets)
- <a id="mirror-two-delay-unknown-prime-grid"></a> [How can a row of windows locate both responses without knowing where the gap is?](ch03-s04-s04-prime-frequency-clock-filters.md#filter-locate-two-delay-unknown-prime-grid)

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

- <a id="mirror-short-order-calibration-noise"></a> [How precisely can endpoint counts predict a small order defect?](ch03-s04-norm-thirty-ray-contrast.md#hub-arc-short-order-calibration-noise)
- <a id="mirror-native-unknown-angle-minimax"></a> [How should an observer allocate spin weights if only a range of relative rotation angles is calibrated?](ch03-s04-norm-thirty-ray-contrast.md#hub-arc-native-unknown-angle-minimax)
- <a id="mirror-native-angle-band-chebyshev-threshold"></a> [When can a spin preparation attain the best polynomial error bound over a continuous band of rotation angles?](ch03-s04-norm-thirty-ray-contrast.md#hub-arc-native-angle-band-chebyshev-threshold)
- <a id="mirror-native-narrow-angle-confidence"></a> [How many parallel calls resolve short arcs when both the smallest angle and the tolerated miss probability shrink?](ch03-s04-norm-thirty-ray-contrast.md#hub-arc-native-narrow-angle-confidence)
- <a id="mirror-three-rational-clock-fringes"></a> [Can a full fringe scan tell the observer how much weight each equal-budget path carries?](ch03-s04-norm-thirty-ray-contrast.md#hub-arc-three-rational-clock-fringes)
- <a id="mirror-three-rational-clock-phase-inversion"></a> [Which single phase setting resolves all three path weights best?](ch03-s04-norm-thirty-ray-contrast.md#hub-arc-three-rational-clock-phase-inversion)
- <a id="mirror-three-clock-intensity-inverse"></a> [Which populations survive a return-intensity measurement?](ch03-s04-mirror-clock-resolution.md#reunion-phase-three-clock-intensity-inverse)
- <a id="mirror-three-clock-mean-and-fringe"></a> [Does the reunion fringe reveal the mean elapsed time?](ch03-s04-mirror-clock-resolution.md#reunion-phase-three-clock-mean-and-fringe)
- <a id="mirror-three-clock-cycle-inverse"></a> [Can the observer recover the three weights from evolved states at the endpoint?](ch03-s04-mirror-clock-resolution.md#reunion-phase-three-clock-cycle-inverse)
- <a id="mirror-three-clock-spectral-cycle"></a> [What can three arc states reveal at reunion when they share one zero clock?](ch03-s04-mirror-clock-resolution.md#reunion-phase-three-clock-spectral-cycle)
- <a id="mirror-orthogonal-boost-clock-and-frame"></a> [Do two perpendicular transformations agree with one direct transformation at a common final velocity?](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-reunion-orthogonal-boost-clock-and-frame)
- <a id="mirror-reunion-ordered-velocity-triangle"></a> [Can order leave a trace when both clocks actually reunite and their entire elapsed proper times are counted?](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-reunion-reunion-ordered-velocity-triangle)
- <a id="mirror-orthogonal-boost-inverse"></a> [Can the endpoint clock and a marked axis recover the rates of the two perpendicular boosts?](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-reunion-orthogonal-boost-inverse)
- <a id="mirror-two-boost-angle-from-reversal"></a> [If the axes may be oblique, can the observer separate their angle from the two elementary clock rates?](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-reunion-two-boost-angle-from-reversal)
- <a id="mirror-three-clock-two-cycle-settings"></a> [How many age configurations suffice when the observer can only swap two states and cycle three?](ch03-s04-mirror-clock-resolution.md#reunion-phase-three-clock-two-cycle-settings)

- <a id="mirror-smooth-reunion-velocity-triangle"></a> [Can two clocks still reunite with equal readings and different gyroscope directions under bounded acceleration?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-smooth-reunion-velocity-triangle)

- <a id="mirror-reunion-steering-time-infimum"></a> [With a thrust bound on every turn, how much proper time does the equal-clock reunion require?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-reunion-steering-time-infimum)

- <a id="mirror-reunion-path-field-gradient"></a> [If two clocks reunite with matching clock faces and gyroscopes, which local reading can still distinguish their routes?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-reunion-path-field-gradient)
- <a id="mirror-reunion-gradient-finite-resolution"></a> [With the endpoints fixed, how much contrast survives when the two routes are cut into finer legs?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-reunion-gradient-finite-resolution)
- <a id="mirror-monotone-path-moment-completeness"></a> [Given the endpoint and the move count in each direction, which fields identify the whole route?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-monotone-path-moment-completeness)
- <a id="mirror-reunion-zero-spectrum-field"></a> [Can equal-clock routes distinguish a full zero spectrum from a finite cutoff when the probe's spatial profile is calibrated by the zero clock?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-reunion-zero-spectrum-field)
- <a id="mirror-hexagram-path-concatenation-census"></a> [Do repeated exchanges of two perpendicular legs eventually give identical transport for the 64 hexagram gates?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-hexagram-path-concatenation-census)
- <a id="mirror-hexagram-executable-prefixes"></a> [When every step must pass an integer divisibility check, can the halt time reveal the order?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-hexagram-executable-prefixes)
- <a id="mirror-reunion-column-fourier-noise"></a> [With measurement error, when is the recovered path still unique?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-route-reunion-column-fourier-noise)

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

- <a id="mirror-native-register-axis-ambiguity"></a> [Does adding the exponents of each of the six address primes determine whether its axis returns after three steps?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-native-register-axis-ambiguity)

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

- <a id="mirror-quarter-hopf-fixed-resolution"></a> [With the reference rotor fixed at $1$, what angular resolution does a single Hopf axis require?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-quarter-hopf-fixed-resolution)

- <a id="mirror-quarter-hopf-two-station-resolution"></a> [With both stations free to move, how close can different components come in a single-axis reading?](appendix-a-hopf-fiber-clocks.md#hopf-probe-quarter-hopf-two-station-resolution)
- <a id="mirror-quarter-three-label-universal-probe"></a> [How can a spin oracle report its quadrant component when only its height cap is known and no binary candidate list is supplied?](appendix-a-hopf-fiber-clocks.md#hopf-probe-quarter-three-label-universal-probe)
- <a id="mirror-quarter-hopf-rational-orbits"></a> [When the initial direction of the apparatus changes, which rational slices can one rotor connect?](appendix-a-hopf-fiber-clocks.md#hopf-probe-quarter-hopf-rational-orbits)
- <a id="mirror-quarter-hopf-two-input-risk"></a> [With independently prepared spin outputs, how many repetitions can a second perpendicular input save?](appendix-a-hopf-fiber-clocks.md#hopf-probe-quarter-hopf-two-input-risk)
- <a id="mirror-quarter-hopf-spectrum-band"></a> [How much zero-clock bandwidth resolves a small Hopf-axis discrepancy encoded as a delay?](appendix-a-hopf-fiber-clocks.md#hopf-probe-quarter-hopf-spectrum-band)

- <a id="mirror-quarter-hopf-fixed-copy-instrument"></a> [Can spin outputs alone simulate the zero-clock dark port without an additional delay input?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-quarter-hopf-fixed-copy-instrument)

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

- <a id="mirror-native-subdivide-one-law"></a> [If a turn and a pair of turns use the same sampling rule, which observed distributions agree?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-native-subdivide-one-law)

- <a id="mirror-arc-equal-clock-spin-two-circuits"></a> [Can one and two circuits of the same equator give equal clock readings and different interference at reunion?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-arc-equal-clock-spin-two-circuits)

- <a id="mirror-native-subdivision-coherent-signed-register"></a> [When does cutting an evolution in two preserve its path amplitudes?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-native-subdivision-coherent-signed-register)

- <a id="mirror-free-shell-pell-calibration"></a> [How closely can two individually uniform drives approach the ideal calibration using rational speed parameters?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-free-shell-pell-calibration)
- <a id="mirror-free-shell-pell-paired-zero"></a> [How large is the same rational calibration error in a geometric pointer and in a paired-zero clock?](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-free-shell-pell-paired-zero)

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

[How far must the gain sweep to recover three squared pointer components using just the slope jumps of the [zero clock](#mirror-arc-literal-pointer-prime-gains)?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-zero-literal-pointer-finite-scan)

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

[Can the book's verified RH zero clock locate an observer cut between [two trips with reversed speed orders](#mirror-clock-stations-invisible-speed-orders)?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-zero-clock-cuts-first-prime-ratio)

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

- <a id="mirror-arc-hurwitz-minimum-interior-relabels"></a> [What is the fewest local changes needed to connect two $m$-step paths with the same endpoints on the twenty-four signed rotors?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-arc-hurwitz-minimum-interior-relabels)

- <a id="mirror-arc-rh-first-prime-regional-clock-distances"></a> [When two final clock readings drive a paired-zero probe, can the first prime corner identify the faster region?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-rh-first-prime-regional-clock-distances)

- <a id="mirror-arc-two-barrier-free-clock-blind-region"></a> [The single-peak return experiment recovers the entire profile. Can free clocks at two endpoints locate the rates between two equally high peaks?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-two-barrier-free-clock-blind-region)

- <a id="mirror-arc-rh-biased-window-signed-clock"></a> [The first prime corner measures an absolute delay. Can one phase scan also recover the sign of a clock difference?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-rh-biased-window-signed-clock)

- <a id="mirror-arc-antipodal-winding-observer-memory"></a> [If the observer remembers only the winding number modulo $d$, how much of the antipodal half-flux dark port survives?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-arc-antipodal-winding-observer-memory)

- <a id="mirror-arc-high-energy-clock-transport-resolution"></a> [How much of the high-energy clock resolution limit persists if distribution error measures the cost of moving lapse values?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-high-energy-clock-transport-resolution)

- <a id="mirror-arc-native-fractional-clock-gate-law"></a> [Can one uniform update of the sixty-four gates be divided into two half ticks with exactly the same endpoint readings?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-native-fractional-clock-gate-law)

- <a id="mirror-arc-half-tick-native-address-information"></a> [In the native half-tick refinement, how much dependence between the left and right trigram draws is required if both stay uniformly distributed?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-half-tick-native-address-information)

- <a id="mirror-arc-coherent-half-gates-memory-cut"></a> [When the two half ticks are implemented coherently, can a record made at their midpoint change the endpoint reading?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-coherent-half-gates-memory-cut)

- <a id="mirror-arc-coherent-half-gate-clock-input-sign"></a> [Does distinguishing the intermediate cosets of the two coherent half ticks always lower the final success count?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-coherent-half-gate-clock-input-sign)

- <a id="mirror-arc-frequent-marked-native-clock-paths"></a> [If one coherent tick is subdivided ever more finely and the coset is recorded after every part, how often do the retained paths move?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-frequent-marked-native-clock-paths)

- <a id="mirror-arc-native-clock-continuous-monitor-strength"></a> [If every recording step leaves only a weak mark, how does record strength enter the total count?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-native-clock-continuous-monitor-strength)

- <a id="mirror-arc-zero-clock-scale-for-weak-marks"></a> [How should a paired-zero clock triggering weak observations be calibrated as the tick is subdivided?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-zero-clock-scale-for-weak-marks)

- <a id="mirror-arc-shared-zero-clock-clustered-cuts"></a> [If one zero ordinate is shared across a whole tick, do records occur on the same fraction of runs?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-shared-zero-clock-clustered-cuts)

- <a id="mirror-arc-orthogonal-octant-clock-matching"></a> [When can one orthogonal great-circle step and a detour of two orthogonal steps on $S^3$ finish with matching clocks?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-orthogonal-octant-clock-matching)

- <a id="mirror-arc-orthogonal-projected-maurer-cartan-phase"></a> [On the clock-matched orthogonal arcs, can one transport agree perfectly while a phase readout distinguishes the azimuth?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-orthogonal-projected-maurer-cartan-phase)

- <a id="mirror-arc-orthogonal-four-native-detour-azimuths"></a> [When all two-step orthogonal detours have matched clocks, can endpoint pointers tell how many intermediate directions were available?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-orthogonal-four-native-detour-azimuths)

- <a id="mirror-arc-orthogonal-two-entangled-detour-probes"></a> [How strongly can a joint spin preparation distinguish the four native detours from the continuous circle, given the same intermediate direction on both probes?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-orthogonal-two-entangled-detour-probes)

- <a id="mirror-arc-octant-spin-connection-strength"></a> [On the same orthogonal arcs, how does a closed pointer reading change with the connection it follows?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-octant-spin-connection-strength)

- <a id="mirror-arc-orthogonal-repeated-turn-query-limit"></a> [With controls between repeated transports of one pointer, how soon can discrete detour azimuths be distinguished?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-orthogonal-repeated-turn-query-limit)

- <a id="mirror-arc-all-hurwitz-holonomy-alias-classes"></a> [Can all native spin loops certify continuum flatness for the same connection family?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-all-hurwitz-holonomy-alias-classes)

- <a id="mirror-arc-zero-clock-finite-memory-blocks"></a> [Between a fresh zero at each cut and one zero shared for the entire run, can the effective observation strength be calibrated from the memory length?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-arc-zero-clock-finite-memory-blocks)

- <a id="mirror-arc-shared-unknown-reference-two-detours"></a> [If the four native azimuths are misaligned with the laboratory, can repeated spin transport still reveal the grid?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-shared-unknown-reference-two-detours)

- <a id="mirror-arc-two-rational-triangles-exact-flatness"></a> [Can one extra rational waypoint remove the flatness aliases of the native loops?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-two-rational-triangles-exact-flatness)

- <a id="mirror-arc-rational-waypoint-random-spin-test"></a> [If the observer draws a test waypoint at random, can finite precision detect every native-flat alias uniformly?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-rational-waypoint-random-spin-test)

- <a id="mirror-arc-logarithmic-rational-waypoint-bank"></a> [With $1\le|k|\le K$ known in the random waypoint test, how many fixed waypoints guarantee a mean dark probability of at least $1/4$?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-logarithmic-rational-waypoint-bank)

- <a id="mirror-arc-three-rational-waypoints-thirty-six"></a> [Can the minimum number of fixed waypoints be determined exactly for $1\le |k|\le36$?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-three-rational-waypoints-thirty-six)

- <a id="mirror-arc-prime-throat-signed-octant-word"></a> [If the same generators are each used once, which observation can reveal their order?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-prime-throat-signed-octant-word)

- <a id="mirror-arc-klein-throat-prime-denominator-gap"></a> [Can arbitrary throat reversals replace a missing prime arc in the generability lab?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-klein-throat-prime-denominator-gap)

- <a id="mirror-arc-klein-spin-periodic-unfolding-control"></a> [Do a Klein seam and a $720^\circ$ spin return by themselves force a planar unfolding to lose its translational periods?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-klein-spin-periodic-unfolding-control)

- <a id="mirror-arc-klein-prime-eight-meridian-words"></a> [Can every placement of a single throat operation among seven prime rotations be identified in the prime-rotor order experiment?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-klein-prime-eight-meridian-words)

- <a id="mirror-arc-klein-word-growth-and-octree"></a> [Do two unfoldings that both count eight at the first level still count the same objects at the second?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-klein-word-growth-and-octree)

- <a id="mirror-arc-norm-five-dense-two-axis-approximation"></a> [How small a gap can a detector resolve when the norm-thirteen arc is missing?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-arc-norm-five-dense-two-axis-approximation)

- <a id="mirror-arc-identical-endpoint-midpoint-window"></a> [If two routes agree in every endpoint window, can the same equatorial window still reveal their order?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-arc-identical-endpoint-midpoint-window)

- <a id="mirror-arc-seven-rational-endpoint-windows"></a> [With all four coordinate squares retained, how many additional fixed directions distinguish every real quaternion endpoint ray?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-arc-seven-rational-endpoint-windows)

- <a id="mirror-arc-reflected-block-sampling"></a> [If both the midpoint and the endpoint agree, which samples recover the order of a four-step route?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-arc-reflected-block-sampling)

- <a id="mirror-arc-paired-zero-quarter-shift"></a> [Can shifting the observation center forward by one sample interval distinguish a time reflection using the same Riemann zeros?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-arc-paired-zero-quarter-shift)

- <a id="mirror-arc-calibrated-prime-window-smoothing"></a> [At fixed bandwidth, can smoothing remove the first-order calibration error in the prime contribution to the route reading?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-arc-calibrated-prime-window-smoothing)

- <a id="mirror-arc-native-hexagram-reflected-orders"></a> [Can the sixty-four native gates of §38.18 realize a time reflection with identical midpoint and endpoint on integer registers?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-arc-native-hexagram-reflected-orders)

- <a id="mirror-arc-quarter-shift-one-prime-weil"></a> [Can the quarter-shifted contrast select a single prime from the prime-power term in the explicit formula?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-arc-quarter-shift-one-prime-weil)

<a id="mirror-arc-full-zero-trace-symmetric-error"></a>

[Can a two-sided gain scan bound the error in the whole zero reading?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-zero-full-zero-trace-symmetric-error)

- <a id="mirror-arc-native-prime-tag-controller"></a> [How can one deterministic integer machine display the same rotor at the midpoint and still follow two different gate orders?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-arc-native-prime-tag-controller)

- <a id="mirror-arc-rational-clock-and-speed-square-match"></a> [Can a route twice as long match both the proper time and the first clock response at weak gain?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-arc-rational-clock-and-speed-square-match)

- <a id="mirror-arc-length-double-evades-finite-clock-gains"></a> [Can a predetermined finite collection of rate readings always distinguish the lengths of one and two orthogonal arcs?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-arc-length-double-evades-finite-clock-gains)

- <a id="mirror-arc-fixed-duration-finite-separator"></a> [If the duration is fixed before the instruments are chosen, can finitely many readings distinguish one arc from two?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-arc-fixed-duration-finite-separator)

- <a id="mirror-arc-regional-clocks-radar-and-volume"></a> [Clocks, radar echoes, and volume at three shell stations](ch03-s04-radar-clock-inversion.md#mirror-arc-regional-clocks-radar-and-volume)
- <a id="mirror-arc-shell-volume-from-grazing-returns"></a> [Measuring the whole shell volume from grazing returns](ch03-s04-radar-clock-inversion.md#mirror-arc-shell-volume-from-grazing-returns)
- <a id="mirror-arc-shell-volume-and-local-noise"></a> [Timing errors in volume and local-ruler recovery](ch03-s04-radar-clock-inversion.md#mirror-arc-shell-volume-and-local-noise)

- <a id="mirror-arc-relative-detour-finite-order-trigram"></a> [If two detours have identical speed histories, which rational midpoint alignments make their relative parallel transport return after finitely many repeats?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-arc-relative-detour-finite-order-trigram)

- <a id="mirror-arc-one-clock-complete-range-threshold"></a> [When does a single adjustable rate detector suffice to identify the detour at fixed duration and speed cap?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-arc-one-clock-complete-range-threshold)

- <a id="mirror-arc-finite-gain-speed-reconstruction-bound"></a> [At fixed duration, how can one choose finitely many gains and convert their reading errors into an arc-length error?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-arc-finite-gain-speed-reconstruction-bound)

<a id="mirror-arc-clock-optimal-single-gain-gap"></a>

[Which gain gives a single rate detector the largest margin against readout error?](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-zero-clock-optimal-single-gain-gap)

- <a id="mirror-arc-klein-prime-endpoint-history-multiplicity"></a> [When every instruction history is equally likely, how many histories reach a given projective endpoint?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-klein-prime-endpoint-history-multiplicity)
- <a id="mirror-arc-klein-prime-zero-pair-quadrature"></a> [Does a prime clock read at conjugate zeros retain the directional bias of the throat order?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-klein-prime-zero-pair-quadrature)
- <a id="mirror-arc-klein-three-history-phase-port"></a> [Can an endpoint go dark at one port when every history takes the same time?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-klein-three-history-phase-port)
- <a id="mirror-klein-two-primes-detect-every-nonreal-zero"></a> [Can two fixed prime clocks guarantee a directional reading on every nonreal zero pair?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-klein-two-primes-detect-every-nonreal-zero)
- <a id="mirror-arc-orthogonal-area-uniform-detour"></a> [Can a single fixed area reading identify the two-arc detour when its midpoint direction is unknown?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-orthogonal-area-uniform-detour)
- <a id="mirror-prime-two-offsets-gate-hand-zero-sign"></a> [Can the same observations distinguish reversing the gate handedness from conjugating the zero?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-prime-two-offsets-gate-hand-zero-sign)

- <a id="mirror-arc-area-midpoint-tolerance"></a> [How far may the intermediate direction depart from orthogonality while the endpoint-plane area still separates the routes?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-area-midpoint-tolerance)

- <a id="mirror-detour-area-sharp-midpoint-gap"></a> [How accurate must the area instrument be when both midpoint dot products have tolerance $d$?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-detour-area-sharp-midpoint-gap)

- <a id="mirror-orthogonal-snapshot-count-by-wait"></a> [How many intermediate observations ensure that an orthogonal detour cannot hide its entire transit between snapshots?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-orthogonal-snapshot-count-by-wait)

- <a id="mirror-orthogonal-equal-proper-time-hidden-gap"></a> [How long must an observation gap be to hide one and two orthogonal arcs when the clocks must also accumulate equal proper time?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-orthogonal-equal-proper-time-hidden-gap)

- <a id="mirror-arc-proper-time-prime-snapshot-probability"></a> [For fixed routes with equal proper time, how often does one zero schedule a snapshot that reveals the detour?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-proper-time-prime-snapshot-probability)

- <a id="mirror-arc-area-phase-optimal-coupling"></a> [If area is observed through a periodic phase, which coupling best distinguishes the routes?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-area-phase-optimal-coupling)

- <a id="mirror-orthogonal-single-scheduled-position-sample"></a> [If a single snapshot in the endpoint plane is allowed, when should it be taken to identify the detour?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-orthogonal-single-scheduled-position-sample)

- <a id="mirror-arc-finite-prime-catalogue-worst-start"></a> [How many rows in an existing finite ordinate table detect the hardest-to-observe detour?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-finite-prime-catalogue-worst-start)

- <a id="mirror-orthogonal-clock-matched-band-dwell"></a> [If snapshots only resolve positions well inside the endpoint circle, how long must a clock-matched detour be visible?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-orthogonal-clock-matched-band-dwell)

- <a id="mirror-arc-two-prime-shared-trigger"></a> [How much does sharing a shutter trigger help two prime clocks recognize the orthogonal detour?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-two-prime-shared-trigger)

- <a id="mirror-arc-all-starts-even-readout"></a> [Which fixed endpoint readings have the same mean after one and two orthogonal arcs at every start?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-all-starts-even-readout)

- <a id="mirror-arc-first-128-zero-shutter-jitter"></a> [How many of the first 128 zeros still reveal the detour with shutter timing error?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-first-128-zero-shutter-jitter)

- <a id="mirror-arc-two-moments-all-starts"></a> [If the same instrument records both mean and variance, can one and two orthogonal steps agree everywhere?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-two-moments-all-starts)

- <a id="mirror-arc-one-two-orthogonal-inverse-gain"></a> [When does orthogonal averaging suppress an error, and how much can reconstruction amplify it?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-one-two-orthogonal-inverse-gain)

- <a id="mirror-arc-native-tick-readout-law-gap"></a> [Which labels must an instrument retain to tell one native gate tick from two?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-native-tick-readout-law-gap)

- <a id="mirror-arc-two-blind-cuts-same-endpoint"></a> [Can two observers recover the tick count by matching readings from the same endpoint when neither can distinguish it alone?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-two-blind-cuts-same-endpoint)

- <a id="mirror-arc-prime-clocks-reused-trigram-returns"></a> [When one zeta zero drives two native gate ticks, what returns to its starting value if the trigrams swap sides?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-prime-clocks-reused-trigram-returns)

- <a id="mirror-arc-swapped-gates-dark-port"></a> [When every path takes two ticks, can all 64 addresses cancel at one detection port?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-swapped-gates-dark-port)

- <a id="mirror-arc-rotor-prime-power-height-contrast"></a> [Can two settings of the same bilateral gate read out the prime-power weight?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-rotor-prime-power-height-contrast)

- <a id="mirror-arc-prime-gram-joined-leg-defect"></a> [Does multiplying the real readings of two prime-clock legs reproduce the reading of the whole path?](ch03-s04-s08-s03-joint-probes-and-first-equator-pulses.md#joint-probe-arc-prime-gram-joined-leg-defect)

<a id="mirror-arc-zero-index-at-shutter-threshold"></a>

**How accurate must the shutters be to guarantee at least 100 detour detections in the first 128 zeros?** `MODEL` Use the [two prime-clock shutters](#mirror-arc-proper-time-prime-snapshot-probability) with time measured in runs. Write $b=5/9$ and $u_{n,p}=\{\gamma_n\log p/(2\pi)\}$ for $p=2,3$. Timing errors of size up to $e$ are allowed independently at each shutter on each row. A hit requires a reading in the open transit interval. The better shutter on row $n$ has signed clearance

$$
m_n(s)=\max_{p=2,3}\min\{u_{n,p}-s,\ s+b-u_{n,p}\}.
$$

Write $m_{(k)}(s)$ for the $k$-th largest value. Every start retains at least $k$ rows under all allowed errors exactly when $e<e_k$, where $e_k=\min_{0\le s\le1-b}m_{(k)}(s)$. A shutter that reaches the boundary can miss the interior, which explains the strict inequality.

`ARGUED` For the first 128 actual zeros both limiting rows occur at $s=0$. The threshold for retaining 101 rows is $e_{101}=b-u_{108,2}$, about $2.313516\%$ of a run. For 100 rows it is $e_{100}=b-u_{25,3}$, about $2.732009\%$. At the latter threshold the prime-three shutter for zero 25 can fire just as the detour ends. Its prime-two shutter is already outside the window.

The following finite comparisons certify the result. Each $m_n$ and each order statistic is piecewise one of the lines $u_i-s$ and $s+b-u_j$, where $i,j$ span the 256 phases. A minimum occurs at a domain endpoint or at a crossing $s=(u_i+u_j-b)/2$ in the domain. Lines with the same slope have no isolated crossing. Enclose the positive zeros with 128-bit interval arithmetic, certify $h_i=\lfloor10^{10}u_i\rfloor$ separately for each phase, and use $(h_i+1/2)/10^{10}$ as its midpoint. In units of $1/(36\cdot10^{10})$, each phase and each candidate start has midpoint error at most 18. The order statistic at a candidate has error at most 36 because minimum, maximum and order statistics are all 1-Lipschitz under uniform perturbations. Keep every candidate within 18 units of the domain. For both $k=101$ and $k=100$, all candidate midpoint readings other than that at the fixed start zero exceed its reading by at least $37354544$ units. The two midpoint readings at zero are $8328656522$ and $9835232690$ units respectively. Both are separated from their neighboring ranks by over $32000000$ units. Comparing the two shutters and the two boundaries on each limiting row yields the zero indices and right-boundary formulas above. [Zero enclosure routine](https://python-flint.readthedocs.io/en/latest/acb.html#flint.acb.zeta_zeros)

<a id="mirror-arc-two-native-address-negative-lift-bit-cost"></a>

**If two native ticks close projectively with a negative spinor sign, how many address bits must the second tick change?** `MODEL` Start at $q=1$, apply $(L,R)$, then $(A,B)$. Each trigram is $(1+u)/2$, where the three imaginary coordinates of $u$ are $\pm1$. Let $x$ count the differing bits of $A$ and $L$, and $y$ those of $B$ and $R$. The endpoint is $AL(BR)^{-1}$. To interpret the record as a continuous spin path, specify the short great-circle arc from $1$ to each unit trigram. During a tick apply the left and right arcs simultaneously through the bilateral action and begin the next tick at the previous endpoint.

`ARGUED` For two trigrams differing in $x$ bits, the real part of their product is $(1-(3-2x))/4=(x-1)/2$. A signed endpoint of $-1$ requires $AL=-BR$, hence $x+y=2$. An endpoint of $+1$ requires $AL=BR$, hence $x=y$. Both close in a projective readout. Two changed bits can realize the negative sign. For example, listing imaginary signs in $i,j,k$ order, choose $L=(---),R=(--+),A=(+--),B=(-++)$. Direct multiplication gives $AL=-BR$.

The multiplicities can be checked by enumerating eight choices for each of the four trigrams. When $AL=-BR$, counting by $(x,y)$ gives $24,96,24$ in classes $(0,2),(1,1),(2,0)$ respectively. For $AL=BR$ the classes $(0,0),(1,1),(2,2),(3,3)$ give $8,96,72,64$. Thus among uniformly weighted projectively closed records with $x=y=1$ the two signs are equally frequent. Under the specified continuous lift a word ending at $-1$ traces a nontrivial loop in $SO(3)$. Applying the word once more takes $-1$ back to $+1$ because the bilateral action commutes with an overall minus sign. This gives a six-bit address test for the spin closure discussed in the [projective throat experiment](#mirror-arc-klein-spin-periodic-unfolding-control).

<a id="mirror-arc-depth-four-missing-prime-exact-gap"></a>

**Without the norm-thirteen arc, how close can four norm-five rotors bring the Hopf direction to its target?** `MODEL` In the [missing-arc generation experiment](#mirror-arc-klein-throat-prime-denominator-gap) the target is $T=(3,4,12)/13=H(t)$ with $t=(2,2,-1,2)$ and $H(v)=vi\bar v/\|v\|^2$. Start at $1$ and use exactly $d$ native norm-five left multiplications. The prescribed throat gates and signed coordinate permutations may be inserted along the way and at the end. The integer quaternion $v$ still has squared norm $5^d$. Measure chordal distance from $H(v)$ to the target on the unit two-sphere.

`ARGUED` Write $\bar t v=(a,b,c,e)$ and $k=c^2+e^2$. Apply the inverse rotation of $t/\sqrt{13}$ to both directions, sending the target to $i$. The Hopf formula gives $1-2k/(13\cdot5^d)$ for the other direction’s $i$ component. The squared chordal distance is therefore exactly $4k/(13\cdot5^d)$, with $13\cdot5^d-k=a^2+b^2$. Reaching the target would require $13\mid5^d$, so $k>0$. For $d\equiv0,4\pmod6$, the residue of $13\cdot5^d-1$ modulo nine is three or six, respectively. If three divides a sum of two squares, it divides both bases and hence nine divides their squared sum. These depths exclude $k=1$.

At depth four we can find the exact minimum. Here $13\cdot5^4=8125$. The positive sums of two squares below eight are $1,2,4,5$. Subtracting $1$ or $4$ leaves $8124,8121$, each divisible by three exactly once. Subtracting $2$ leaves $8123\equiv3\pmod4$. Subtracting $5$ leaves $8120=7\cdot1160$ with $7\nmid1160$. Since $-1$ is not a square modulo seven, seven dividing a sum of two squares forces both bases to be multiples of seven. None of the four remainders can equal $a^2+b^2$. To attain eight, left multiply twice by $1-2i$, then twice by $1-2j$, reaching $(9,12,12,-16)$. An allowed signed coordinate permutation gives $v=(-12,16,12,9)$, for which $\bar t v=(14,89,-2,2)$ and $k=8$. The shortest depth-four chord is thus $4\sqrt{2}/(25\sqrt{13})$. This gives the finite-depth gap left by the missing generator on the same observation sphere.

<a id="mirror-arc-zero-catalogue-dephasing-invisible-total"></a>

**Can a fully dephased finite zero catalogue give exactly the same total click rate as its coherent preparation?** `MODEL` Use the [signed two-tick path sum](#mirror-arc-swapped-gates-dark-port) with the first 128 positive ordinates as equal-amplitude row labels. Assign each path the product of its six trigram signs. After preparation dephase only the address register: retain the state with probability $\eta$ and completely remove off-diagonal terms between different rows with probability $1-\eta$, where $0\le\eta\le1$. Project the address onto its uniform state. Record the success flag and optionally the spinor label on success.

`ARGUED` If $n_q$ rows reach an endpoint and their signs sum to $b_q$, the probability of both clicking and reading $q$ is $[(1-\eta)n_q+\eta b_q^2]/128^2$. In the fixed order $(1,+i,-i,+j,-j,+k,-k)$ the actual counts are $n=(24,16,25,21,18,9,15)$ and the squared sign sums are $b^2=(4,36,1,1,4,1,81)$. Both lists sum to 128. Recording only the success flag on this finite catalogue gives exactly the same click probability $1/128$ for every $\eta$.

A single endpoint bit on successful trials recovers the parameter from its probability. Light the bit when the spinor label lies in $\{+i,-k\}$. Its conditional probability is $(31+86\eta)/128$. These two labels are precisely the positive entries of $b_q^2-n_q$, so the difference $43/64$ between full dephasing and full coherence attains the total variation of the complete conditional endpoint distributions. With all trials in the denominator, the event of both success and a lit bit gives a difference of $43/8192$. Visibility here depends on which endpoint bit is retained and how successful trials are normalized. The equality of the total click rates is an exact arithmetic property of these 128 rows.

<a id="mirror-arc-smooth-gate-prime-square-bias"></a>

**Can the explicit formula predict a bias in spinor returns when the trigram signs are sampled smoothly?** `MODEL` Apply addresses $(L,R)$ and $(R,L)$ in that order. At ordinate $\gamma$, draw a sign $\pm1$ for prime $p$ with conditional mean $c_p=\cos(\gamma\log p)$, so its probability of a plus sign is $(1+c_p)/2$. This specifies a tunable randomized readout. Let $d_1,d_2,d_3$ be the three products of corresponding left and right signs. The endpoint returns to $+1$ exactly when all three products agree, since the imaginary vectors of the two rotors must be parallel. Its indicator is $(1+d_1d_2+d_1d_3+d_2d_3)/4$. The cosine readout is equal at conjugate ordinates. Write $N(T)$ for the count of positive ordinates through height $T$ with analytic multiplicity. Average the conditional return probabilities with equal weight per row.

`ARGUED` First assign $2,3,5$ to the left signs and $7,11,13$ to the right signs, making the six draws independent conditional on $\gamma$. Each nonconstant expectation term is a product of cosines at four distinct primes. Its exponential expansion uses frequencies $\lambda=\sum_{j=1}^4\pm\log p_j$. By unique factorization $\lambda\ne0$ and $x=\exp|\lambda|$ is not a prime power. Apply the [frozen classical RH result](lean:D5/S3/Zeros/GRH.riemannHypothesis) to divide the [Landau sum of Appendix C.1](appendix-c.md) by $\sqrt x$. At each fixed nonresonant $x$ the nearest prime power gives a bounded oscillatory integral and the remainder is $O_x(\log^2 T)$. Since $N(T)\sim T\log T/(2\pi)$, the mean return probability with six distinct primes is $1/4+O(\log T/T)$.

Changing the sign draws can expose a prime-square contribution. Let the first pair share its actual sign, giving $d_1=1$. For the second pair make two independent draws from the same prime phase with $p=2$. For the third use distinct primes $q=3,r=5$. These draws are independent conditional on $\gamma$. The conditional return probability becomes $(1+c_p^2)(1+c_qc_r)/4$. As $c_p^2=(1+\cos(2\gamma\log p))/2$, the only nonconstant prime-power resonance is $x=p^2$, with coefficient $1/8$. The average return probability in the second preparation is therefore

$$
\frac38-\frac{\log p}{16\pi p}\frac{T}{N(T)}
   +O\!\left(\frac{\log T}{T}\right).
$$

For $p=2$, 128-bit interval arithmetic on the first 128 positive ordinates puts the two mean conditional return probabilities in $(0.246910,0.246912)$ and $(0.368944,0.368946)$ respectively. The sample size counts zero rows. Randomness in the sign draws has already been averaged within each row.

<a id="mirror-arc-swapped-prime-conjugate-optimal-probe"></a>

**After the two addresses swap sides, which probe best resolves the directional difference between conjugate zeros?** `MODEL` In the [two-tick swapped-address experiment](#mirror-arc-prime-clocks-reused-trigram-returns), use the first six primes at one positive zero to encode $L,R$. Prepare separate runs with this zero and its conjugate. Suppose none of the values $\gamma\log(p)/\pi$ is integral. Replacing $\gamma$ by $-\gamma$ then flips every bit, conjugating each trigram rotor. Fix a signed quaternion frame. To distinguish a known pair of candidate outputs use just one real reading $\langle a,\operatorname{Im}q\rangle$, with the same unit direction $a$ for every address.

`ARGUED` The candidates are $C=RLR^{-1}L^{-1}$ and $C'=R^{-1}L^{-1}RL$. They are $(RL)(R^{-1}L^{-1})$ and the reversed product, hence conjugate, with equal real parts. Of the 64 ordered pairs $(L,R)$, 16 give identical outputs, 24 give opposite purely imaginary outputs, and 24 give distinct coordinate axes. To reproduce these counts, run the integer quaternion product above over the two independent choices of a sign triple. The nonzero imaginary differences are exactly $\pm2e_i$ and $\pm e_i\pm e_j$ ($i<j$). Each signed axial difference occurs four times and each signed two-axis difference twice. For the first 128 positive ordinates, interval arithmetic places all six prime phases strictly off their bit boundaries on every row. The three counts in this sample are $24,53,51$ respectively.

Sort the absolute coordinates of $a$ as $0\le x\le y\le z$. A gap of at least $d$ for every distinct pair requires $2x\ge d,\ y-x\ge d,\ z-y\ge d$. The complete difference list also makes these conditions sufficient. They imply $1\ge(1^2+3^2+5^2)d^2/4$. Taking $a=(1,3,5)/\sqrt{35}$ attains the optimum $d=2/\sqrt{35}$. An absolute error strictly less than $1/\sqrt{35}$ in a single scalar reading therefore distinguishes the sign for every distinct candidate pair. At the threshold the midpoint of a closest pair is ambiguous. This decoding uses the known candidate addresses and a signed reference.

<a id="mirror-arc-dark-port-best-memory-bit"></a>

**Which one bit of path memory makes the dark port of the 64 gates brightest?** `MODEL` In the [equal-duration two-tick dark-port experiment](#mirror-arc-swapped-gates-dark-port), prepare 64 equal-amplitude addresses and give each row the phase $w_j$ equal to the product of its six trigram signs. Endpoint $q$ has $n_q$ rows, half of each phase sign. Copy a deterministic address bit $m_j\in\{+1,-1\}$ to two orthogonal memory states, retaining all trials. With the memory unread, perform the original uniform projection on the address register. The copying operation adds no phase.

`ARGUED` Each endpoint originally has zero signed row sum. Put $t_q=\sum_{j\to q} w_jm_j$. The signed sums in the two memory branches are $t_q/2,-t_q/2$, giving total click probability

$$
P(m)=\frac{1}{2\cdot64^2}\sum_q t_q^2
 \ \le\ \frac{1}{2\cdot64^2}\sum_q n_q^2=\frac5{64}.
$$

Equality holds exactly when for each endpoint some sign $s_q$ gives $m_j=s_qw_j$ on all its rows. One bit can therefore attain the maximum. Copying the full six-bit address gives every row a distinct memory label and a total click probability of $1/64$. The two memory resolutions preserve different interference terms.

If the instrument can read the parity of a nonempty subset of address bits, there are 63 choices up to flipping the whole readout. Substituting the sign products in $t_q$, the probabilities $0,1/256,1/128,1/64,3/128,5/128,5/64$ occur $20,24,6,6,3,3,1$ times respectively. To reproduce the count, enumerate both triples of signs, group by the commutator $q=RLR^{-1}L^{-1}$, and add $w_jm_j$ for each mask. Recording any one of the six original bits keeps the port dark. The parity of all six is the unique maximizing parity readout.

<a id="mirror-arc-eight-octant-clock-metric"></a>

**Do a rest clock and eight octant rates determine proper time on every piecewise-constant-velocity route?** `MODEL` Fix laboratory coordinates and spatial rulers at one event. Use the signs of the three orthogonal cuts in Quantum Geometry §30.7 to calibrate eight velocities $v=s\epsilon$, with $\epsilon_i=\pm1$ and known $s>0$. Also read a clock at rest. Assume the local squared proper-time rate is given by a Lorentzian metric, $F(v)=(d\tau/dt)^2=A+2b\cdot v-v^\mathsf T C v$, with $A>0$ and $C$ symmetric positive definite. All probed velocities are timelike, so the positive clock rates determine their squares. This assumption gives the clock its physical interpretation. [§30.7 on the octant cuts](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md)

`ARGUED` Average the eight values $F(s\epsilon)$ with equal weights. The constant term is $A-s^2\operatorname{tr}C$. Weighting by $\epsilon_i$ gives $2s b_i$, and weighting by $\epsilon_i\epsilon_j$ ($i\ne j$) gives $-2s^2 C_{ij}$. Weighting by the product of all three signs gives zero, providing a consistency check. The rest clock gives $A$, leaving exactly the two-dimensional space of traceless diagonal perturbations invisible. Additional readings at $v=s e_1,s e_2$ give $C_{ii}=(A+2s b_i-F(s e_i))/s^2$ for $i=1,2$. The trace gives the third entry. Any single extra fixed velocity adds only one linear condition on the two missing degrees of freedom. A sufficiently small nonzero perturbation near a positive definite spatial matrix still preserves all measured values. Two extra velocity settings are therefore necessary and sufficient for recovery of the local metric components.

Constant coefficients turn this distinction into a test on paths with common endpoint events. Take $A=1,b=0,C=\operatorname{diag}(1+\delta,1-\delta,1)$, with $|\delta|<1$ and $0<s<1/\sqrt3$. The rest clock and each of the eight directional rates agree across this family. For routes using only the measured velocities, these constant coefficients give elapsed proper time by summing the measured rates times the known durations. Now choose velocities outside the original eight. Over laboratory duration $T$, one route travels at $s e_1$ for $T/2$ and returns at $-s e_1$ for $T/2$. The other makes the corresponding round trip on the $e_2$ axis. Their proper times are $T\sqrt{1-(1+\delta)s^2}$ and $T\sqrt{1-(1-\delta)s^2}$. These agree at $\delta=0$ and differ at every $\delta\ne0$. The endpoint events and total laboratory time already match. Changing the observation directions detects spatial anisotropy that all eight original rates missed.

<a id="mirror-arc-common-endpoint-clock-reconstruction"></a>

**Can terminal clocks recover when a direction slowed down along the way?** `MODEL` In the fixed laboratory frame of the [octant clock experiment](#mirror-arc-eight-octant-clock-metric), take a spatially uniform time-dependent metric with $A=1,b=0,C(t)=\operatorname{diag}(1+d(t),1-d(t),1)$. Assume $d$ is continuous and $T$-periodic with $|d|<1$, and take $0<s<1/\sqrt3$. In each run of duration $T$, travel at $s e_1$ during a movable half-period window and at $s e_2$ outside it. Start the window at $c$ on the time circle modulo $T$. A window crossing zero splits the first-axis travel between the beginning and end of that same run. All paths start at the origin and reach the same event $(T,sT/2,sT/2,0)$. Denote their elapsed proper time by $R(c)$. The experiment requires a repeatable metric history and calibrated laboratory switching times.

`ARGUED` Let $a=1-s^2$. The axial clock rates are $f_1(t)=\sqrt{a-s^2d(t)}$ and $f_2(t)=\sqrt{a+s^2d(t)}$, and put $r=f_1-f_2$. Then

$$
R(c)=\int_0^T f_2(t)\,dt+\int_c^{c+T/2}r(t)\,dt,\qquad
R'(c)=r(c+T/2)-r(c).
$$

If anisotropy reverses sign every half-period, $d(t+T/2)=-d(t)$, then $r(c)=-R'(c)/2$. The identities $f_1^2+f_2^2=2a$ and $f_1^2-f_2^2=-2s^2d$ give the explicit inverse

$$
d(c)=\frac{R'(c)}{2s^2}\sqrt{a-\frac{R'(c)^2}{16}}.
$$

The complete set of exact terminal readings $R(c)$ therefore recovers this sign-reversing history pointwise. Meanwhile all eight octant directions $s\epsilon$ have instantaneous squared rate $1-3s^2$ throughout, independent of $d$.

The half-period sign reversal matters. For any $0<d_0<1$, the two histories $d(t)=\pm d_0\sin(4\pi t/T)$ have period $T/2$. Every moving window covers a whole period of $r$, and the two histories differ only by a translation within that period. Thus they produce the same constant $R(c)$ for every start. Together the two cases specify which interior rates these common-endpoint clock comparisons can resolve.

<a id="mirror-arc-octant-clock-optimal-diagonal-recovery"></a>

**Which two extra clock directions minimize the error in the diagonal metric components?** `MODEL` In the [octant clock calibration](#mirror-arc-eight-octant-clock-metric), take the rest clock and eight original squared clock rates as exact. The remaining parameter is a perturbation $h=(h_1,h_2,h_3)$ of the spatial diagonal with $h_1+h_2+h_3=0$. Both additional velocities have fixed laboratory magnitude $s>0$. Allow every direction and take $s$ small enough that all are timelike. The vector of the two additional squared rates has Euclidean error at most $\epsilon$. Measure the reconstruction error in $h$ in Euclidean norm.

`ARGUED` For one unit direction $u$ put $\alpha_i=u_i^2$. The other gives $\beta_i$, so both rows are probability vectors. The reading perturbations are $-s^2(\alpha\cdot h,\beta\cdot h)$. The minimum gain on unit vectors in the traceless plane is at most $s^2/\sqrt3$. Each probability vector has at most one coordinate strictly greater than $2/3$, leaving an index $j$ for which both entries are at most $2/3$. For the unit traceless vector $h=(3e_j-\mathbf1)/\sqrt6$, each inner product has magnitude at most $1/\sqrt6$. Two distinct coordinate axes attain the bound. For example, for axes one and two the basis $(1,-1,0)/\sqrt2,(1,1,-2)/\sqrt6$ gives singular values $1,1/\sqrt3$ after removing the factor $s^2$.

Thus the best inverse error factor over all two-direction designs is $\sqrt3/s^2$. Using the axes and inverting guarantees error at most $\sqrt3\,\epsilon/s^2$. Two sufficiently small opposite metric perturbations along the least singular direction have error balls meeting at their reading midpoint, making the local bound sharp. Tilted optima also exist. Choose squared coordinates $(0,t,1-t)$ and $(0,1-t,t)$ with $0\le t\le1$. Their singular values on the traceless plane, in units of $s^2$, are $1/\sqrt3,|2t-1|$. They attain the same optimal accuracy whenever $|2t-1|\ge1/\sqrt3$.

<a id="mirror-arc-prime-clock-octant-design-frequency"></a>

**Do conjugate zeros and orthogonal directions supply the same information in a two-clock metric calibration?** `MODEL` In the [two extra directions for the octant clocks](#mirror-arc-octant-clock-optimal-diagonal-recovery), take the rest and eight original readings as exact and fix the magnitude $s$ of the two added velocities. Only the traceless part of the spatial diagonal remains unknown. For a positive nontrivial zero ordinate $\gamma$ and prime $p$ put $\theta=\gamma\log p$ and use the unit direction $u(\theta)=(0,\cos\theta,\sin\theta)$. Pairing it with $u(-\theta)$ from the conjugate ordinate leaves the squared coordinates identical, yielding at most one independent additional equation. Pairing it with the orthogonal direction $u(\theta+\pi/2)$ in the same plane interchanges the two squared coordinates.

`ARGUED` The orthogonal pair has singular values $s^2/\sqrt3$ and $s^2|\cos(2\theta)|$. It attains the best possible two-direction inverse error factor $\sqrt3/s^2$ exactly when $\cos^2(2\gamma\log p)\ge1/3$. Count positive ordinates with analytic multiplicity. The [book’s classical RH result](lean:D5/S3/Zeros/GRH.riemannHypothesis) and [fixed-frequency prime-clock equidistribution](#mirror-arc-proper-time-prime-snapshot-probability) give limiting optimal fraction $P=2\arccos(1/\sqrt3)/\pi$ for one fixed prime. Two distinct prime phases are jointly uniform and the angular boundary has zero measure. Choosing the better pair for primes two and three from the known ordinate before taking the readings still takes only two additional readings per row. Its limiting optimal fraction is $1-(1-P)^2$, about $0.84647$.

`CERT` At 128-bit working precision in python-flint, `acb.zeta_zeros(1, 129)` places exactly the first 128 positive ordinates below height 284. On those 128 rows and for $p=2,3$, enclose $\cos^2(2\gamma\log p)-1/3$. All 256 intervals are separated from zero by more than $0.00247$. Both primes give optimal pairs on 44 rows, only prime two on 32, only prime three on 36, and neither on 16. Thus 112 rows permit an optimal pair. The zero phase selects the directions while the local metric supplies the clock rates.

<a id="mirror-arc-all-half-route-clock-equivalence"></a>

**If the first-axis half of the run may be split into many pieces, what can all common-endpoint routes still miss?** `MODEL` Use the metric, velocities and endpoints of the [movable-window clock experiment](#mirror-arc-common-endpoint-clock-reconstruction), allowing any continuous $T$-periodic history with $|d(t)|<1$. Choose a finite union of intervals $S\subset[0,T]$ of total length $T/2$ for first-axis travel, and use the second axis on its complement. Write $r=f_1-f_2$ for the rate difference and $H=\int_0^T(f_1+f_2)\,dt$ for the integral of the rate sum. Each route has a complementary route $S^c$.

`ARGUED` For every such concatenation the exact terminal reading is

$$
R(S)=\frac H2+\int_0^T\left(\mathbf1_S(t)-\frac12\right)r(t)\,dt .
$$

Two histories agree on every such route exactly when their values of $H$ agree and their functions $r$ differ by a constant. Adding complementary readings recovers $H$. To compare times $t,u$, take small intervals $I,J$ of equal length at the two times. Choose a common finite union $E$ outside both so that $E\cup I$ and $E\cup J$ each has length $T/2$. Subtract the readings, divide by the small interval length and let it tend to zero. This gives $r(t)-r(u)$, with one-sided limits at endpoints by continuity. Conversely the weight in the integral has mean zero, proving sufficiency.

Even without an imposed half-period reversal, at most two complete metric histories remain possible. Fix $t_0$ and recover $r_0(t)=r(t)-r(t_0)$ by the interval exchanges. With $a=1-s^2$, an admissible constant $c$ must satisfy

$$
H=\int_0^T\sqrt{4a-(r_0(t)+c)^2}\,dt .
$$

Indeed $f_1^2+f_2^2=2a$ gives the displayed positive rate sum. Feasible values of $c$ lie in an interval on which the right side is strictly concave, so a given height has at most two solutions. Each solution gives a unique $d=-r\sqrt{a-r^2/4}/s^2$. Two possibilities can occur: constant histories $d=\delta$ and $d=-\delta$, for $0<\delta<1$, agree on every one of these terminal readings. One instantaneous first-axis clock rate at $t_0$ fixes $d(t_0)$ and hence $c$, recovering the entire history.

<a id="mirror-arc-clifford-common-endpoint-clock-carrier"></a>

**Can two-axis clock routes run on a Clifford torus and return to the same Hopf fibre?** `MODEL` On the unit sphere $S^3\subset\mathbb C^2$, take $q=(e^{i\alpha},e^{i\beta})/\sqrt2$ starting at $q_0=(1,1)/\sqrt2$. Fix $0<s<1/\sqrt3$. On the intervals $S\subset[0,T]$ use $(\dot\alpha,\dot\beta)=(\sqrt2s,0)$, and on the complement use $(0,\sqrt2s)$, each occupying half the run. Each leg is an arc of a coordinate circle of the torus. Take spacetime metric $-dt^2+h_t$, with $h_t$ the restriction of $(1+d(t))|dz_1|^2+(1-d(t))|dz_2|^2$ to the tangent space of the sphere, where $d$ is continuous and $|d|<1$. [Clifford and Hopf geometry in §38.18](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)

`ARGUED` Put $\theta=sT/\sqrt2$. Both phase angles increase by $\theta$ on every route, giving the identical spinor endpoint $e^{i\theta}q_0$. Under $H(q)=(2\Re(z_1\bar z_2),2\Im(z_1\bar z_2),|z_1|^2-|z_2|^2)$ the projection lies on the equator. Its phase $\alpha-\beta$ has zero net increment, so it closes with winding zero. The round Hopf connection $A_0=\Im(\bar z_1dz_1+\bar z_2dz_2)$ restricts to $(d\alpha+d\beta)/2$ on the torus. Thus $A_0(\dot q)=s/\sqrt2$ on every moving segment and its integral is $\theta$. The two circle directions have respective proper-time rates $\sqrt{1-s^2-s^2d(t)}$ and $\sqrt{1-s^2+s^2d(t)}$. Integrating on their assigned intervals gives the [clock records at a common endpoint](#mirror-arc-common-endpoint-clock-reconstruction).

The metric $h_t$ also specifies a different horizontal transport. For the fibre generator $V=(iz_1,iz_2)$ set $A_d=h_t(V,\cdot)/h_t(V,V)$ on spatial directions and prescribe $A_d(\partial_t)=0$ on laboratory time. On the torus $h_t(V,V)=1$, so along each route

$$
\int A_d=\theta+\frac{s}{\sqrt2}\int_0^T(2\mathbf1_S(t)-1)d(t)\,dt .
$$

The horizontal lift starting at $q_0$ over the same projected path ends at $e^{-i\int A_d}q(T)$. The model thus compares the spinor endpoint, projected winding, horizontal phase of the chosen connection and elapsed proper time on one surface. An experimental phase readout also requires a calibrated phase reference and a procedure for comparison with it.

<a id="mirror-arc-clifford-one-two-turns-clock-and-transport"></a>

**Can equal clock readings and equal transport each occur separately for routes with one and two right-angle turns?** `MODEL` On the [two families of coordinate circles on the Clifford torus](#mirror-arc-clifford-common-endpoint-clock-carrier), take the first-axis time sets $S_1=[0,T/2]$ and $S_2=[0,T/4]\cup[3T/4,T]$. The first route travels along axis one and then axis two. The second travels along axes one, two and one. The axes are orthogonal for the spatial metric $h_t$ at every time, so the piecewise smooth routes make one and two right-angle turns respectively inside the run. Both reach the same spinor at the same laboratory time, with the same integral of the round Hopf connection.

`ARGUED` The schedules differ only on $I=[T/4,T/2]$ and $J=[3T/4,T]$, both of length $h=T/4$. Put $a=1-s^2$ and $g(v)=\sqrt{a-s^2v}-\sqrt{a+s^2v}$. The first route minus the second has proper-time difference $\int_I g(d)-\int_J g(d)$ and metric-connection integral difference $\sqrt2s(\int_I d-\int_J d)$. Fix $0<c<1$ and $0<\eta<\min(c,1-c)$, and use the history $d(t)=c+\eta\sin(2\pi(t-3T/4)/h)$ on $J$.

First set $d=c$ on $I$ and throughout the remaining times. The mean of $d$ is $c$ on both intervals, so the metric connection gives identical horizontal endpoints. The function $g$ is strictly decreasing and strictly concave on $(0,1)$. The mean of $g(d)$ on $J$ is therefore strictly below $g(c)$. The two carried clocks give different readings.

Next keep the history on $J$ and use a constant $c_*$ on $I$ such that $g(c_*)$ equals the mean of $g(d)$ on $J$. Monotonicity and strict concavity give a unique $c<c_*<c+\eta$. On the two remaining time intervals interpolate continuously between $c$ and $c_*$ to obtain a $T$-periodic history. Now the proper times match exactly, while the connection integrals differ by $\sqrt2 s h(c_*-c)$. Taking $\sqrt2 s h\eta<2\pi$ makes the horizontal endpoints distinct even modulo $2\pi$. The pair of orthogonal-turn routes thus tests proper time and the specified transport as independent conditions.

<a id="mirror-arc-common-endpoint-phase-noise"></a>

**With finite phase precision, how accurately can exchanging two short arcs recover a local metric history?** `MODEL` In the [horizontal transport experiment on the Clifford torus](#mirror-arc-clifford-common-endpoint-clock-carrier), assume $d$ is $L$-Lipschitz on the periodic time circle, with $L>0$. One independent local clock calibration gives the exact value of $d(t_0)$. Each horizontal endpoint phase has circular error at most $\delta$ radians. Choose disjoint windows $I,J$ of length $h$ centered at $t,t_0$. Use two common-endpoint routes whose first-axis time sets differ only by exchanging $I$ and $J$, retaining total length $T/2$.

`ARGUED` With the sign of the subtraction calibrated, the true phase difference is $\sqrt2 s\int_I d-\sqrt2 s\int_J d$ modulo $2\pi$. Since $|d|<1$, the principal value retains the true small angle with error at most $2\delta$ when $2\sqrt2s h+2\delta<\pi$. Divide the difference by $\sqrt2 s h$ and add $d(t_0)$. A centered window mean differs from its center value by at most $Lh/4$. The resulting absolute error for $d(t)$ is therefore bounded by

$$
\frac{\sqrt2\,\delta}{s h}+\frac{Lh}{2}.
$$

If $h=(2\sqrt2\,\delta/(sL))^{1/2}$ meets the separation, size and unwrapping conditions, this gives $2^{3/4}\sqrt{L\delta/s}$. It applies at fixed distinct times for sufficiently small positive angular error.

A uniformly smaller order cannot replace the square-root rate for this measurement protocol. Compare the zero history with a triangular pulse away from $t_0$, of height $x$, side slopes of magnitude $L$, width $2x/L$ and area $x^2/L$. Every allowed route phase changes by at most $s x^2/(\sqrt2 L)$. Take $x=(2\sqrt2 L\delta/s)^{1/2}$ and choose $\delta$ small enough to fit the pulse and keep $x<1$. The two sets of phase readings differ by at most $2\delta$ on every route, admitting a common report at each angular midpoint. The histories have identical local calibration at $t_0$ but differ by $x$ at the peak. Any estimator incurs error at least $x/2$ in one of the two cases. The lower bound uses the data consisting of all horizontal endpoint phases and the single local clock calibration.

<a id="mirror-arc-joint-clock-hopf-phase-history"></a>

**Can a returning clock and horizontal transport on the same Hopf fibre together identify the full history?** `MODEL` Use the [two-circle routes on the Clifford torus](#mirror-arc-clifford-common-endpoint-clock-carrier). For every finite union $S$ of intervals of total length $T/2$, measure the terminal clock $R_d(S)$ and the horizontal endpoint phase $U_d(S)\in U(1)$ of the metric-defined connection. The phase is read modulo $2\pi$. Each preparation reproduces the laboratory history and the calibrated speed $s$. Put $\sigma_S=2\mathbf1_S-1$, $a=1-s^2$, and $g(x)=\sqrt{a-s^2x}-\sqrt{a+s^2x}$. The continuous history $d$ takes values in $(-1,1)$.

`ARGUED` If two histories give identical records of both types and either history is nonconstant, they coincide pointwise. To see this, exchange small intervals $I,J$ of equal length between two settings that otherwise agree. Compare the ratio of their horizontal phases for each history. The connection formula on the torus implies that equal data for $d,\tilde d$ require

$$
\sqrt2s\left(\int_I(d-\tilde d)\,dt-\int_J(d-\tilde d)\,dt\right)
 \ \in\ 2\pi\mathbb Z .
$$

As the intervals shrink the left side tends to zero, so for sufficiently short intervals it vanishes. Divide by the length and take the limit to get $\tilde d=d+k$ for a constant $k$. Subtracting terminal clock readings for the same two settings and exchanging the intervals likewise gives $g(\tilde d)-g(d)$ constant.

A nonconstant continuous $d$ ranges over an interval with nonempty interior. Consequently $g'(x+k)=g'(x)$ throughout its interior. Here $g'(x)=-s^2[(a-s^2x)^{-1/2}+(a+s^2x)^{-1/2}]/2$ is strictly decreasing as a function of $|x|$. Equality $|x+k|=|x|$ on an interval forces $k=0$. For constant $d$ the anisotropic transport contributions cancel between the two half runs. The clock depends on $\sqrt{a-s^2d}+\sqrt{a+s^2d}$, strictly decreasing with $|d|$. In this case the complete joint data allow $d$ and $-d$ and no other history. Identification requires varying the route and obtaining all the indicated exact readings. The interval-exchange argument includes phase wrapping in the angular readout.

<a id="mirror-arc-clifford-two-turn-algebraic-witness"></a>

**What are the calibrated clock and phase gaps for one and two right-angle turns?** `MODEL` Use the [pair of routes on the same Clifford torus](#mirror-arc-clifford-one-two-turns-clock-and-transport) and choose laboratory units with $T=4$ and reference speed $s=1/2$. The differing time windows are $I=[1,2]$ and $J=[3,4]$. On $J$, ramp $d$ from $1/2$ up to $3/4$, down to $1/4$, and back to $1/2$, using slopes of magnitude one. Its occupation density on $[1/4,3/4]$ is therefore two. Define $g(v)=(\sqrt{3-v}-\sqrt{3+v})/2$.

`ARGUED` Integrating on $J$ gives the mean clock-rate difference

$$
m=2\int_{1/4}^{3/4}g(v)\,dv
=\frac{11\sqrt{11}+13\sqrt{13}-27-15\sqrt{15}}{12}.
$$

Setting $d=1/2$ on $I$ gives zero difference of the metric-connection integrals and a first-minus-second clock difference $g(1/2)-m$. Setting $d=x_*=-2m\sqrt{3-m^2}$ there gives $g(x_*)=m$, exactly matching the clocks, and a connection-integral difference of $(x_*-1/2)/\sqrt2$ radians. In both preparations, linear ramps on $[0,1]$ and $[2,3]$ can make the metric history continuous with equal endpoint values. Those connecting portions contribute nothing to either difference between the routes.

`CERT` Evaluating the displayed radicals with 128-bit interval arithmetic gives $0.00013097<g(1/2)-m<0.00013099$, $0.50044893<x_*<0.50044896$, and $0.00031744<(x_*-1/2)/\sqrt2<0.00031747$. To classify the candidate routes in the first preparation, one calibrated absolute clock reading with error below half the clock gap suffices. In the second preparation a horizontal phase reading with a reference has the corresponding threshold of half the phase gap.

<a id="mirror-arc-finite-grid-three-turn-reconstruction"></a>

**With finitely many time bins, which terminal phases recover the average metric differences between bins?** `MODEL` In the [common-endpoint torus experiment](#mirror-arc-clifford-common-endpoint-clock-carrier), divide $T$ into $2N$ bins of length $\Delta=T/(2N)$, with $N\ge2$. Number them from zero and write $D_i$ for the average of $d(t)$ in bin $i$. All runs share an unknown phase origin, so the instrument reads differences between terminal phases. Orient the dial so that exchanging first-axis bin $i$ for bin $j$ changes its angle by $\sqrt2s\Delta(D_j-D_i)$. If each phase has angular error at most $\eta$ and $2\sqrt2s\Delta\max_i|D_i|+2\eta<\pi$, the principal value of each exchange selects the correct real branch.

`ARGUED` Use two sets of runs. Travel along the first axis in the specified bins and along the second axis elsewhere. First take sliding half-windows $W_k=\{k,\ldots,k+N-1\}$ for $0\le k\le N$. Passing from $W_i$ to $W_{i+1}$ measures $D_{i+N}-D_i$. For the second set use reference bin $r=N-1$. Take $Q_j=(W_0\setminus\{r\})\cup\{N+j\}$ for $0\le j<N-1$. Passing from $W_0$ to $Q_j$ measures $D_{N+j}-D_r$. Divide each angular difference by $\sqrt2s\Delta$. Together the two sets give $2N$ settings, each with at most three turns, the same spinor endpoint and the same total laboratory time.

Taking the bins as vertices, the $2N-1$ measured differences form a tree. Every second-half vertex is adjacent to $r$, including the last bin via the last sliding exchange. Every other first-half vertex is adjacent to its second-half partner. At most two edges from $r$ therefore recover each $D_i-D_r$, with absolute error at most $4\eta/(\sqrt2s\Delta)$ per bin. For this phase-difference instrument, $K$ settings give at most $K-1$ independent real contrasts. All bin differences have dimension $2N-1$, so at least $2N$ settings are needed on any open set where phases unwrap locally. Taking $N=32$ gives an explicit 64-bin design. The waveform inside each bin enters only through its average.

<a id="mirror-arc-clifford-clock-quadratic-invisibility"></a>

**Does exact identification from common-endpoint clocks and phases guarantee uniform accuracy with finite precision?** `MODEL` The preceding joint identification argument gives injectivity for continuous nonconstant histories. Opposite constant histories give the same data. In the [joint readings on a single Hopf fibre](#mirror-arc-joint-clock-hopf-phase-history), put $u(t)=\cos(2\pi t/T)$. Fix $0<c<1$ and compare two smooth nonconstant metric histories $d_\pm(t)=\pm c+\epsilon u(t)$, where $0<\epsilon<1-c$. As before, $S$ ranges over finite unions of intervals with first-axis travel totaling half a run. Put $a=1-s^2$ and $g(x)=\sqrt{a-s^2x}-\sqrt{a+s^2x}$. Use the supremum of the terminal clock differences over all routes.

`ARGUED` Every metric-connection endpoint phase agrees between the two preparations, since $\int_0^T(2\mathbf1_S-1)\,dt=0$ cancels the constant offset $2c$. The sum of the two axial rates is even in $d$. Since $u(t+T/2)=-u(t)$, its integral over a full period agrees exactly for both histories. Hence the clock difference on each route is $\int_0^T(\mathbf1_S-1/2)[g(c+\epsilon u)+g(c-\epsilon u)]\,dt$. For fixed $c,s,T$ and $\epsilon\downarrow0$ the bracket is uniformly $2g(c)+g''(c)\epsilon^2u^2+O(\epsilon^4)$. The weight removes the constant term. Since $u^2=(1+\cos(4\pi t/T))/2$, this gives

$$
\sup_{|S|=T/2}|R_{d_+}(S)-R_{d_-}(S)|
 =\frac{T|g''(c)|}{2\pi}\epsilon^2+O(\epsilon^4).
$$

Choosing the portions with $\cos(4\pi t/T)>0$ attains the largest magnitude of the quadratic term and uses an allowed finite union of intervals. For $c>0$ we have $g''(c)<0$, so the coefficient is nonzero. The two histories themselves differ by $2c$ throughout. Allowing nonconstant histories arbitrarily close to constants therefore precludes a uniform recovery error tending to zero with the data error. In this example the phase channel agrees exactly and the best terminal clock contrast appears only at second order in the modulation amplitude.

<a id="mirror-arc-three-turn-clock-and-phase-sufficiency"></a>

**How many right-angle turns must a common-endpoint experiment allow to identify every continuous nonconstant metric history?** `MODEL` In the [Clifford-torus clock and phase experiment](#mirror-arc-joint-clock-hopf-phase-history) each route takes laboratory time $T$ and spends $H=T/2$ on each of two orthogonal coordinate circles. Take $0<s<1/\sqrt2$ and continuous $|d(t)|<1$. Write $S$ for the times spent on the first axis. Count turns strictly between departure and arrival. The experimenter can vary their timing across repetitions and read both terminal proper time and horizontal transport with a common phase reference. Three is the smallest turn limit sufficient with exact readings.

`ARGUED` Suppose $d,\tilde d$ give identical readings. For phase use $f=\tilde d-d$, and for clocks use $f=g(\tilde d)-g(d)$ with $g(x)=\sqrt{1-s^2-s^2x}-\sqrt{1-s^2+s^2x}$. Subtracting readings for different settings in any continuously varying family shows that $\int_S f(t)\,dt$ is constant within that family. The phase coefficient has magnitude $\sqrt2s$. Reading modulo $2\pi$ suffices because a continuously varying integer winding is constant. Traveling on the first axis during $[b,b+H]$ takes at most two turns. Differentiating with respect to $0<b<H$ gives $f(b+H)=f(b)$. Thus every invisible difference has an $H$-periodic extension from the observation interval.

For $0<a<H$, consider the three-turn routes

$$
S(a,b)=[0,a]\cup[b,b+H-a],\qquad a<b<a+H .
$$

Differentiating in $b$ gives $f(b+H-a)=f(b)$. Here $b$ runs through an entire half-period. The periodic extension therefore also has period $H-a$ for every $0<a<H$, forcing the continuous function $f$ to be constant. Phase determines $\tilde d=d+k$, and clocks give $g(d+k)-g(d)$ constant. If $d$ is nonconstant its range contains an open interval on which $g'(x+k)=g'(x)$. Since $g'$ decreases strictly with $|x|$, this forces $k=0$. For constant histories the terminal clock determines the absolute value and leaves the sign ambiguity $d,-d$.

To see why two turns can fail, take $d_\pm(t)=\pm\epsilon\sin(4\pi t/T)$ with $0<\epsilon<1$. With at most two turns, either $S$ or its complement is a single interval of length $H$. Both phase corrections vanish, and both clocks agree because the two axial rates integrated over a whole half-period interchange under the sign change. On $S=[0,T/4]\cup[T/2,3T/4]$ the corrections to the metric connection integral are respectively $\pm\sqrt2s\epsilon T/\pi$. Taking $\epsilon$ small enough makes the difference visible in the circle-valued phase. The bound counts turns per route. Recovery of an arbitrary continuous history still uses a family of exact experiments.

<a id="mirror-arc-prime-square-one-two-turn-holonomy"></a>

**Can the horizontal phase difference between one and two right-angle turns identify prime-power frequencies in the height limit for each fixed integer frequency?** `MODEL` On the [common-endpoint Clifford routes](#mirror-arc-clifford-common-endpoint-clock-carrier), use $S_1=[0,T/2]$ and $S_2=[0,T/4]\cup[3T/4,T]$ respectively for first-axis travel, using the second axis on the complement. Keep the one-turn and two-turn schedules fixed across all rows. Use a known positive zero ordinate $\gamma$ and fixed integer $m\ge2$ to set the metric parameter

$$
d_\gamma(t)=\epsilon\cos(2\pi t/T-3\pi/4+2\gamma\log m),\qquad 0<\epsilon<1 .
$$

This is a family of experimental inputs selected by the zeros. Read the horizontal endpoint phases against a common reference, calibrating the sign as the first-minus-second difference of metric-connection integrals, denoted $\Delta_\gamma$.

`ARGUED` The two schedules exchange only $I=[T/4,T/2]$ and $J=I+T/2$. The modulation changes sign on $J$, and $I$ has midpoint $3T/8$. Direct integration gives

$$
\Delta_\gamma=\sqrt2s\left(\int_I d_\gamma-\int_J d_\gamma\right)
=\frac{2s\epsilon T}{\pi}\cos(2\gamma\log m).
$$

If $2s\epsilon T/\pi<\pi$, the principal phase reading gives this signed real value. Both routes reach the same spinor on each row and have zero difference in their round-connection phases.

Normalize by height $X$ and count $0<\gamma\le X$ with analytic multiplicity. Use the [book’s frozen classical RH result](lean:D5/S3/Zeros/GRH.riemannHypothesis) in the [explicit formula of Appendix C.1](appendix-c.md) at fixed $x=m^2$, divide by $m$, and take real parts. This yields

$$
\frac1X\sum_{0<\gamma\le X}\Delta_\gamma
=-\frac{s\epsilon T}{\pi^2m}\Lambda(m)
+O_{m,s,\epsilon,T}\!\left(\frac{\log^2 X}{X}\right).
$$

For a prime power $m$ the resonant integral equals $X$. If $m$ has at least two distinct prime factors the nearest prime power gives a bounded integral. Set $s=\epsilon=1/2$ and $T=2\pi$ so that the calibrated phase difference has amplitude one radian. Multiplying the [certified height-normalized gate contrast $D_m(284)$](#mirror-arc-rotor-prime-power-height-contrast) by $-4$, the height-normalized phase sum is about $-0.05526$ for $m=2$ and $0.00351$ for $m=6$. Their limits are $-\log2/(4\pi)$ and zero. The zeros select the calibrated metric schedules here. The resulting signal belongs to this specified transport experiment.

<a id="mirror-arc-three-turn-minimum-dwell-invisible-intervals"></a>

**If the probe must dwell on each axis before it can turn, which times still allow reconstruction of metric differences?** `MODEL` In the [common-endpoint experiment with at most three turns](#mirror-arc-three-turn-clock-and-phase-sufficiency), require every constant-direction leg, including the first and last, to last at least $h>0$. The total on each axis is still $H=T/2$, and $h<H/2$. For three turns starting on the first axis the leg durations are $a,c,H-a,H-c$, where $a,c$ vary independently in $[h,H-h]$. Starting on the other axis exchanges the labels.

`ARGUED` Suppose two continuous histories give the same terminal phases on all admissible routes, and let $f$ be their difference. The first-axis time set is $[0,a]\cup[a+c,H+c]$. As the parameters vary continuously across their rectangle, equality of the circle-valued phases makes the following function constant.

$$
F(a,c)=\int_0^a f(t)\,dt+\int_{a+c}^{H+c}f(t)\,dt .
$$

The two vanishing partial derivatives give $f(a)=f(a+c)=f(H+c)$. Independence of $a,c$ makes $f$ equal to one common constant on the entire set of possible turn times

$$
K_h=[h,H-h]\ \cup\ [2h,2H-2h]\ \cup\ [H+h,2H-h] .
$$

Continuity includes the endpoints. The two turns of a sliding half-window and the single midpoint turn already lie in this union. Thus phase determines all differences between metric values on $K_h$. When $h\le T/6$ the three intervals meet or overlap and give the entire interval $[h,T-h]$. When $T/6<h<T/4$ there are two further open gaps, $(H-h,2h)$ and $(2H-2h,H+h)$.

Every admissible route stays on the same axis throughout any one interval outside $K_h$. Place an asymmetric smooth pulse of compact support in such an open gap, reverse its time profile inside that gap and keep the rest of the history fixed. The two histories differ pointwise, yet the integral of $d$ and the separate integrals of both axial proper-time rates over the gap are preserved. Hence all phase readings and terminal clocks agree. Any positive minimum dwell time leaves this ambiguity near departure and arrival.

<a id="mirror-arc-three-turn-rational-band-calibration"></a>

**Which even harmonics can three right-angle turns reveal when their timings are rational?** `MODEL` In the [three-turn Clifford-torus experiment](#mirror-arc-three-turn-clock-and-phase-sufficiency), put $H=T/2$ and take the first-axis set $S=[0,a]\cup[a+c,H+c]$ with $0<a,c<H$. Drive the metric by $d(t)=\epsilon\cos(\omega_k t+\phi)$, where $\omega_k=2\pi k/H$ and $k$ is a positive integer. Compare the three-turn route to the one-turn route with first-axis set $[0,H]$ under the same input. Prepare $\phi=0$ and $\phi=\pi/2$, take the Euclidean norm of the two phase differences and divide by $\epsilon s/\sqrt2$ to define the response $G_k$. Use a sufficiently small known amplitude to unwrap the readout. Two input phases cover the case where one real component vanishes.

`ARGUED` The one-turn route gives zero correction at these frequencies. The complex integral on the three-turn route is $\int_S e^{i\omega_k t}dt=(e^{i\omega_k a}-1)(1-e^{i\omega_k c})/(i\omega_k)$. Subtracting the route readings doubles this integral, giving

$$
G_k=\frac{4H}{\pi k}\left|\sin(\pi k a/H)\sin(\pi k c/H)\right| .
$$

Any finite collection of rational timings has a common blind frequency. Taking $k$ to be a common multiple of their denominators makes every response zero. For a specified band $1\le k\le K$, however, a single rational schedule gives an explicit positive lower bound throughout the band. Put $\alpha=(\sqrt5-1)/2$, take the first Fibonacci number $q\ge4K$ and let $p$ be the preceding Fibonacci number. Set $a=c=Hp/q$. For example, $K=64$ uses a duration of $233/377$ of a half-run.

Let $m$ be a nearest integer to $k\alpha$, and let $\alpha'=(-1-\sqrt5)/2$ be its algebraic conjugate. Then $|(k\alpha-m)(k\alpha'-m)|=|m^2+km-k^2|\ge1$ and $|k\alpha'-m|\le\sqrt5 k+1/2<3k$. Hence $\|k\alpha\|\ge1/(3k)$, where $\|\cdot\|$ is distance to the nearest integer. Consecutive Fibonacci numbers satisfy $|\alpha-p/q|<1/q^2$, since for $q=F_n$ one has $|F_n\alpha-F_{n-1}|=\alpha^n<1/F_n$. For $k\le K$ it follows that $\|kp/q\|\ge1/(3k)-k/q^2>1/(4k)$. Using $|\sin(\pi x)|\ge2\|x\|$ gives $G_k\ge H/(\pi k^3)$. The laboratory timings are rational fractions of a half-run. Detectability near the top of the band still depends on the instrument's sensitivity at this gain.

<a id="mirror-arc-complement-recovers-missing-phase-bin"></a>

**When can a missing route record be recovered with its full terminal phase?** `MODEL` The [missing-arc question in §30.6](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s06-information-generability-and-missing-arc-gaps.md) has a test in the [finite-bin common-endpoint experiment](#mirror-arc-finite-grid-three-turn-reconstruction). Pair every allowed first-axis time set $S$ with its complement $S^c=[0,T]\setminus S$. Both routes turn at the same times and spend half the run on each axis, with the two axes interchanged. Write the circle-valued dial reading as $z_S=e^{ib}\exp(i\lambda\int_0^T(2\mathbf1_S-1)d(t)\,dt)$, with the same history $d$ on each repetition. Here $b$ is a common unknown phase origin and $\lambda$ includes the speed factor and the dial orientation.

`ARGUED` Complementing the time set reverses the sign of the integrand pointwise, so every pair satisfies $z_Sz_{S^c}=e^{2ib}$. If another complete pair $z_P,z_{P^c}$ and the missing route's partner $z_{S^c}$ survive, then

$$
z_S=z_Pz_{P^c}\,\overline{z_{S^c}} .
$$

This recovers the missing value directly on the circle even when phase wraps by a full turn. If each surviving record has angular error at most $\eta$, the triangle inequality for circle distance bounds the reconstructed error by $3\eta$. Measure each finite-bin setting and its complement. All original settings can then be recovered whenever at least one member of every pair and both members of at least one pair survive. Starting with the 64 settings of the 64-bin design gives at most 126 distinct settings because the first and last sliding half-windows already form a complementary pair. This reconstruction uses redundant observations with a single history and calibration. Removing a physical arc changes the evolution and requires checking the product identity for that new evolution.

<a id="mirror-arc-complementary-visibility-prime-frequency"></a>

**How can a prime-power signal survive after complementary routes erase the sign of each individual transport phase?** `MODEL` In the [experiment with route inputs selected by classical RH zeros](#mirror-arc-prime-square-one-two-turn-holonomy), fix an integer $m\ge2$ and put $\theta=2\gamma\log m$. Give equal weights to the first-axis set $S=[0,T/4]\cup[T/2,3T/4]$ and its complement. Under the drive $d(t)=\epsilon\sin(4\pi t/T+\theta+\phi)$, direct integration gives phases $\pm A\cos(\theta+\phi)$ relative to round transport, where $A=\sqrt2s\epsilon T/\pi$. Read the real part $V_\phi=\cos(A\cos(\theta+\phi))$ of the normalized coherent sum against the same reference. Use two preparations, $\phi=0,\pi/2$, for each positive zero ordinate.

`ARGUED` Put $Q_\gamma(A)=2(V_{\pi/2}-V_0)/A^2$. The second-order expansion of cosine at zero with remainder at most $|x|^4/24$ gives

$$
|Q_\gamma(A)-\cos(4\gamma\log m)|\le (A^2/12)(\sin^4\theta+\cos^4\theta)\le A^2/12 .
$$

Let $N(X)$ count $0<\gamma\le X$ with analytic multiplicity. The [book's frozen classical RH result](lean:D5/S3/Zeros/GRH.riemannHypothesis) identifies the real part of each normalized zero contribution with the critical-line cosine. At fixed $x=m^4$ in the [explicit formula of Appendix C.1](appendix-c.md), $\Lambda(m^4)=\Lambda(m)$ and $\sqrt{x}=m^2$. Thus

$$
\frac1X\sum_{0<\gamma\le X}Q_\gamma(A)=-\frac{\Lambda(m)}{2\pi m^2}
+O_m\!\left(\frac{\log^2 X}{X}\right)+E_X,\qquad |E_X|\le\frac{N(X)A^2}{12X}.
$$

Since $N(X)=O(X\log X)$, using $A=1/\log X$ gives the fixed-$m$ limit with a finite nonzero gain at each height. The limit is strictly negative for prime powers and zero for integers with at least two distinct prime factors. If each visibility reading has absolute error at most $\eta$, the additional per-row error in $Q_\gamma$ is at most $4\eta/A^2$. Lower gains therefore require more precise readout.

For height 284 and $A=1/4$, evaluate the first 129 positive zeros with 128-bit ball arithmetic and check that ordinates 128 and 129 bracket 284. Summing $Q_\gamma$ over the first 128 ordinates and dividing by 284 gives $-0.01186,-0.02936,-0.06213$ for $m=2,4,6$ respectively, rounded to five decimal places. At this height the two-prime integer $m=6$ gives the largest magnitude of the three, an explicit distinction between finite-height amplitude ranking and the prime-power limit criterion.

<a id="mirror-arc-four-route-fourth-order-prime-harmonic"></a>

**Can a change in route weights move the first angle-dependent prime-power signal from second to fourth order?** `MODEL` In the [coherent sum over complementary arcs](#mirror-arc-complementary-visibility-prime-frequency), put $H=T/2$, $\omega=2\pi/H$ and $\lambda=s/\sqrt2$. A three-turn route uses the first-axis set $S(a,c)=[0,a]\cup[a+c,H+c]$. For the drive $d(t)=\epsilon\sin(\omega t+\theta)$ its connection integral relative to round transport is $(2\lambda\epsilon/\omega)\operatorname{Re}(e^{i\theta} Z)$ with $Z=(1-e^{i\omega a})(1-e^{i\omega c})$. Take $(a,c)/H=(1/4,3/4)$ or $(1/4,1/4)$, giving $Z=2$ or $-2i$, respectively. Include the complementary route for each setting and weight all four equally. Every turn takes place at an integer multiple of one eighth of a run.

`ARGUED` Writing $B=4\lambda\epsilon/\omega$ for the gain, the normalized coherent sum is

$$
V(\theta)=\tfrac12[\cos(B\cos\theta)+\cos(B\sin\theta)] .
$$

Its quadratic term $-B^2/4$ is independent of $\theta$, and its quartic term is $B^4(3+\cos4\theta)/192$. Rotate the input angle by $\pi/4$ and take the difference to get

$$
\left|\frac{96[V(\theta)-V(\theta+\pi/4)]}{B^4}-\cos4\theta\right|\le\frac{2B^2}{15}.
$$

For this bound use the sixth-order remainder $|x|^6/720$ for each cosine and $\cos^6\theta+\sin^6\theta\le1$. An error of at most $\eta$ in each coherent-sum reading contributes at most $192\eta/B^4$ to the scaled difference.

Set $\theta=2\gamma\log m$ for a fixed integer $m\ge2$, counting $0<\gamma\le X$ with analytic multiplicity. With the [book's verified classical RH result](lean:D5/S3/Zeros/GRH.riemannHypothesis), the [explicit formula of Appendix C.1](appendix-c.md) at $x=m^8$ gives $-\Lambda(m)/(2\pi m^4)$ as the limit of the sum of $\cos4\theta$ divided by $X$. The additional height-normalized error of the four-route difference is at most $2N(X)B^2/(15X)$, which tends to zero for $B=1/\log X$. At $B=1/4$ and height 284, 128-bit ball arithmetic on the first 128 positive ordinates gives the summed scaled differences divided by 284 as $-0.02942,-0.05601,-0.00105$ for $m=2,4,6$ respectively, rounded to five decimal places. The same endpoint budget thus permits different leading angular harmonics according to the symmetry of the four-route preparation.

<a id="mirror-arc-native-gate-right-turn-clock-reunion"></a>

**Can native bilateral gates make one and two right-angle turns reunite with equal clocks after four ticks?** `MODEL` Use the [§38.18 gates](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md) whose two sides use the same trigram rotor $u_\sigma=(1+\sigma_1 i+\sigma_2 j+\sigma_3 k)/2$. Their action is $q\mapsto u_\sigma q\bar u_\sigma$. Start at $q_0=-k$ on the sphere of unit imaginary quaternions. Take $A=(1+i+j+k)/2$ and $B=(1-i+j+k)/2$. Run the four-tick words $AABB$ and $ABBA$ in a moving frame. If $P$ is the accumulated frame and $G=A$ or $B$ is next, update the frame by $P\gets PG$. The laboratory rotor is $PGP^{-1}$ evaluated before the update and acts on the current state by the usual left conjugation.

`ARGUED` Every laboratory rotor is again a native trigram, with the same sign triple on both sides. Multiplication gives the following gates and states.

| Moving-frame word | Laboratory trigrams in time order | Spherical states including departure |
| --- | --- | --- |
| $AABB$ | $(+++),(+++),(++-),(++-)$ | $-k,-i,-j,-i,k$ |
| $ABBA$ | $(+++),(+-+),(+-+),(+--)$ | $-k,-i,-k,j,k$ |

To test the arcs between ticks, assign duration $D$ to each tick and interpolate each trigram at constant generator rate along its principal one-parameter subgroup of unit quaternions. The generators are $i+j+k$ and $-i+j+k$ multiplied by $\pi/(3\sqrt3 D)$. At $q_0$ their commutators give tangent vectors proportional by the same factor to $-2i+2j$ and $-2i-2j$. They are perpendicular and have equal length. At each junction the current $P$ conjugates both initial tangents, so changing letters makes an exact right-angle turn and repeating a letter gives smooth continuation. Both routes have spherical speed $v=2\sqrt2\pi/(3\sqrt3 D)$. With spacetime metric $-dt^2+d\ell^2$ and $D$ chosen so that $v<1$, both clocks accumulate $4D\sqrt{1-v^2}$.

The final frames are $A^2B^2=-j$ and $AB^2A=-i$. Both send $-k$ to $k$. Carry an oriented tangent marker $i$ by the differential of each gate and it arrives as $-i$ on the first route and $i$ on the second. This supplies explicit endpoint, clock and frame readings. The interpolation and metric are additional choices in the experiment, and the four gate addresses on each route are prescribed.

<a id="mirror-arc-four-native-ticks-horizontal-hopf-phase"></a>

**What round Hopf-transport difference remains when the two four-tick native routes reunite?** `MODEL` In the [one-turn and two-turn native-gate experiment](#mirror-arc-native-gate-right-turn-clock-reunion), the spherical state moves from $q_0=-k$ to $k$. Use the Hopf projection $\pi(P)=Pq_0P^{-1}$ with right fibre group $\exp(q_0 u)$ over the round sphere. Orient the fibre by increasing $u$ and use the round connection $\mathcal A=\langle\operatorname{Im}(P^{-1}dP),q_0\rangle$. Both lifts begin at $P(0)=1$. The comparison concerns horizontal lifts of the spherical state routes in this principal bundle.

`ARGUED` Each tick has duration $D$. The two moving-frame generators are $(i+j+k)\pi/(3\sqrt3D)$ and $(-i+j+k)\pi/(3\sqrt3D)$. Their components along $q_0$ both equal $-\pi/(3\sqrt3D)$, so both four-tick connection integrals equal $-4\pi/(3\sqrt3)$. Right multiplication of $P(t)$ by $\exp(-q_0\int_0^t\mathcal A)$ gives the horizontal lift $\widehat P(t)$ with the same starting point. The original lifts end at $P_1=-j$ and $P_2=-i$. The common horizontal correction belongs to the same abelian fibre group, and $P_2^{-1}P_1=-k=q_0$, giving

$$
\widehat P_2(4D)^{-1}\widehat P_1(4D)=q_0=\exp(q_0\pi/2).
$$

With this orientation the first horizontal endpoint is a quarter-turn ahead of the second. Subtraction of the two raw connection integrals alone would omit the fibre displacement between the final frames.

One can also carry tangent arrows on the unit sphere. If $\widehat P^{-1}\dot{\widehat P}$ is perpendicular to $q_0$, the spatial angular velocity $2\widehat P(\widehat P^{-1}\dot{\widehat P})\widehat P^{-1}$ is perpendicular to the current point $q$. Its cross product with a carried tangent arrow is normal to the sphere, so the arrow has zero spherical covariant derivative. The horizontal lift therefore gives round-sphere parallel transport. Conjugation by the fibre element $\exp(q_0\pi/2)$ rotates every initial tangent through $\pi$. The same oriented arrow transported on the two routes points in opposite directions at reunion. This gives exact clock, spherical direction and phase-referenced fibre readings on one pair of routes.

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
