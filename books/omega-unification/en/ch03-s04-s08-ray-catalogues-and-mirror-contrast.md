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

`ARGUED` The native hub $H=(1+i+j+k)/2$ permits an exact description of every output pair. In the ray group write $K=\{1,i,j,k\}$, identifying overall signs. This is the Klein four-group. The tetrahedral rotation group is $G=K\rtimes\langle H\rangle$, with cyclic quotient $G/K$ of order three. Each seed pair has inverse components in this quotient, so all output pairs lie in

$$
\{(g_1,g_2)\in G^2:\ g_1K=(g_2K)^{-1}\}.
$$

Conversely the seeds contain the diagonal pairs $(v,v)$ for $v\in K$. Conjugation by $(H,H^{-1})$ gives $(\sigma v,\sigma^{-1}v)$, where $\sigma$ cycles the three nonidentity elements. The latter subgroup meets the diagonal only at the identity since $\sigma v=\sigma^{-1}v$ requires $\sigma^2v=v$. Both lie in the abelian group $K\times K$, so they generate all $16$ pairs. Multiplying by the three powers of the hub pair gives all $48$ pairs in the displayed set. Each mirror separately has $12$ reachable outputs. The quotient condition specifies exactly which can be reached together by the same program.

`CERT` Starting at the same input $1$, the §38.18 addresses $(1,6,15,10,42)$ applied individually prepare the rays $1,i,j,k,H$, respectively. Exact quaternion traversal from these labeled rays and their mirrors gives the stated $48$ pairs. In particular every pair in $K\times K$ is exactly reachable and a scalar reference can separate outcomes one and zero.

## D.5.12 Which four-dimensional ray catalogues require the second operation? {#mirror-ou-ray-ternary-depth-classification}

`ARGUED` Fix a finite labeled set of rays and collapse repeated rays to single vertices. Compare this catalogue with its specified mirror by applying ternary operations to available preparations and testing the output against an original ray. If the span is four-dimensional and the mirrors belong to different oriented classes, one operation suffices except for **one hub incident to three or four mutually orthogonal leaves**. This exceptional shape requires exactly two operations. Incidence here means nonzero real inner product.

First suppose the graph is disconnected. Distinct mirror classes require every component to have even rank, so there must be two rank-two components. Choose two distinct adjacent rays from each. The pairs lie in orthogonal subspaces and together form a basis with the required matching, giving a one-operation test. Now consider a connected spanning graph. Take the two-plane spanned by the endpoints of each edge. Two planes with zero intersection again provide a basis with the required matching. Otherwise every two edge planes meet nontrivially.

Choose distinct edge planes. They meet in a line $L$ and span a three-space $E$. Since the edge planes together span four-space, some edge plane lies outside $E$. Its intersections with the two chosen planes must be the same line, since otherwise they would span it inside $E$. Its intersection with $E$ is thus exactly $L$. The same argument puts $L$ in every edge plane outside $E$. Each edge plane inside $E$ must intersect the one outside and therefore also contains $L$.

Group rays other than $L$ by the plane they span with $L$. Rays in different groups must be orthogonal, since an edge between them would span a plane containing $L$ and the groups would coincide. Full rank gives at least two groups, so connectedness requires $L$ itself to be a catalogue ray. If a group contained two distinct rays, they would span its entire plane including $L$. All other groups would then be orthogonal to $L$, contradicting connectedness. Thus every group is a single leaf nonorthogonal to $L$. Full rank requires three or four such leaves. Send any three to $1,i,j$ by an orientation-preserving map. The hub has nonzero components along these three directions. Full rank or its nonzero overlap with a fourth leaf gives a nonzero fourth component. The preceding two-operation conjugation test therefore has a positive separation. An oriented orthogonal change of four-dimensional coordinates acts by left and right unit rotors, preserving the heap and the projective readings.

`CERT` For a finite replay take all $12$ Hurwitz unit rays, four coordinate axes and eight half-integral units modulo overall sign. Among all their spanning subsets, $3410$ admit a one-operation test, $120$ require two operations, and $3$ are properly congruent to their mirrors.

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

<a id="mirror-s-arc-rational-clock-split"></a>

[Which travelling-clock readings are possible at the same arc spread, endpoints and total laboratory time?](ch03-s04-mirror-clock-resolution.md#clock-field-rational-clock-split)

<a id="mirror-s-arc-fixed-clock-field"></a>

[Which clock fields can S-arcs between one pair of endpoints measure?](ch03-s04-mirror-clock-resolution.md#clock-field-fixed-clock-field)

<a id="mirror-s-arc-translated-clock-field"></a>

[Can translations of one arc pair identify a spatial clock field with the split, radius and orientation fixed?](ch03-s04-mirror-clock-resolution.md#clock-field-translated-clock-field)

<a id="mirror-s-arc-translated-orthogonal-response"></a>

[Which clock-field readings improve when the translated apparatus is also turned through a right angle?](ch03-s04-mirror-clock-resolution.md#clock-field-translated-orthogonal-response)

<a id="mirror-s-arc-reunion-gyroscope"></a>

[Can two clocks on different Taiji arcs reunite with the same velocity and elapsed time, carrying gyroscopes a quarter-turn apart?](ch03-s04-mirror-clock-resolution.md#clock-field-reunion-gyroscope)

<a id="mirror-s-arc-proper-speed-budget"></a>

[How tightly does speed variance determine the proper-time deficit on a Taiji loop?](ch03-s04-mirror-clock-resolution.md#clock-field-proper-speed-budget)

<a id="mirror-s-arc-reunion-clock-field"></a>

[Which regional rate difference disappears when only the clock at reunion is read?](ch03-s04-mirror-clock-resolution.md#clock-field-reunion-clock-field)

<a id="mirror-s-arc-rindler-reunion"></a>

[When do the two clocks disagree in an accelerated laboratory?](ch03-s04-mirror-clock-resolution.md#clock-field-rindler-reunion)

<a id="mirror-s-arc-local-speed-reunion"></a>

[How can clocks regulated at constant local speed meet at one event?](ch03-s04-mirror-clock-resolution.md#clock-field-local-speed-reunion)

<a id="mirror-s-arc-two-speed-curvature"></a>

[Can two speed settings on the same arc guides distinguish laboratory acceleration from tidal curvature?](ch03-s04-mirror-clock-resolution.md#clock-field-two-speed-curvature)

<a id="mirror-s-arc-planar-tidal-clock"></a>

[With only one speed setting, can rotated guides and an intermediate clock reading recover tidal curvature?](ch03-s04-mirror-clock-resolution.md#clock-field-planar-tidal-clock)

<a id="mirror-s-arc-two-speed-all-radii"></a>

[If both paths keep reporting equal times as the apparatus shrinks, when does this force a uniform rate throughout the section?](ch03-s04-mirror-clock-resolution.md#clock-field-two-speed-all-radii)

<a id="mirror-s-arc-finite-radii-rms"></a>

[Can a finite set of shrinking arcs constrain the regional rate when every clock reading has an error allowance?](ch03-s04-mirror-clock-resolution.md#clock-field-finite-radii-rms)

<a id="mirror-s-arc-finite-radii-hidden-lapse"></a>

[Can exact two-speed agreement on an arbitrary finite list of radii exclude a smooth, nonuniform lapse?](ch03-s04-mirror-clock-resolution.md#clock-field-finite-radii-hidden-lapse)

<a id="mirror-s-arc-absolute-ring-lapse"></a>

[If two absolute clock readings are retained, is a whole sequence of radii needed?](ch03-s04-mirror-clock-resolution.md#clock-field-absolute-ring-lapse)

<a id="mirror-s-arc-null-speed"></a>

[Can one find the speed that makes the clocks agree using a single guide radius?](ch03-s04-mirror-clock-resolution.md#clock-field-null-speed)

<a id="mirror-s-arc-rational-equatorial-budget"></a>

[When does a travelling clock realize the rational time–space allocation of the minimal arc body?](ch03-s04-mirror-clock-resolution.md#clock-field-rational-equatorial-budget)

<a id="mirror-s-arc-unmatched-clock-laws"></a>

[Can unpaired arc spreads and clock rates test whether they describe the same routes?](ch03-s04-mirror-clock-resolution.md#clock-field-unmatched-clock-laws)

<a id="mirror-s-arc-sharp-velocity-dispersion"></a>

[How much velocity variation does a paired clock record require?](ch03-s04-mirror-clock-resolution.md#clock-field-sharp-velocity-dispersion)

<a id="mirror-s-arc-unpaired-clock-confidence"></a>

[How reliably do unequal samples detect incompatibility when the clocks have measurement error?](ch03-s04-mirror-clock-resolution.md#clock-field-unpaired-clock-confidence)

<a id="mirror-s-arc-three-preparation-measures"></a>

[Does a common arrival time determine the clock-rate distribution an observer reads?](ch03-s04-mirror-clock-resolution.md#clock-field-three-preparation-measures)

<a id="mirror-s-arc-preparation-threshold-spacing"></a>

[Do any two distinct clock thresholds distinguish the three preparations, and which errors depend on their spacing?](ch03-s04-mirror-clock-resolution.md#clock-field-preparation-threshold-spacing)

<a id="mirror-s-arc-observer-window-lune"></a>

[Which reading changes when the memory window rotates, the spherical lune reverses or the path is marked?](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-observer-window-lune)

<a id="mirror-s-arc-lune-gram-width"></a>

[Can the real Gram determinant and handedness still leave the width of a lune ambiguous?](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-lune-gram-width)

<a id="ou-memory-lune-assisted-fringes"></a>

[Can the lune phase be read using only the markers inside the memory window?](ch03-s04-mirror-clock-resolution.md#clock-cut-memory-lune-assisted-fringes)

<a id="mirror-s-arc-stationary-meridian-pin"></a>

[Do a common arrival time and stationary action select a unique meridian?](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-stationary-meridian-pin)

<a id="mirror-s-arc-unread-cut"></a>

[When does an extra orthogonal path record preserve an endpoint reading?](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-unread-cut)

<a id="mirror-s-arc-ordered-luders-cuts"></a>

[Can an endpoint detector tell the order of two cuts along different axes?](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-ordered-luders-cuts)

<a id="mirror-s-arc-retained-clock-angle"></a>

[Can an observer calibrate the arc parameter by retaining both outcomes?](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-retained-clock-angle)

<a id="mirror-s-arc-two-cut-transport"></a>

[Which records distinguish the direction of an unknown transport between cuts?](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-two-cut-transport)

<a id="mirror-s-arc-two-cut-affine-transport"></a>

[How can two cuts distinguish transported information from a device that resets the state?](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-two-cut-affine-transport)

<a id="mirror-s-arc-fractran-click-memory"></a>

[A divisibility rule can reproduce a click rate. What correlations would two clicks reveal?](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-fractran-click-memory)

<a id="mirror-s-arc-hexagram-click-memory"></a>

[How much memory do the 64 hexagram gates need to generate nine clicks in a 25-tick cycle?](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-hexagram-click-memory)

<a id="mirror-s-arc-rotor-finite-click-test"></a>

[How many ticks rule out a rotor that generates the record from its current state alone?](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-rotor-finite-click-test)

<a id="mirror-s-arc-click-bit-errors"></a>

[How long must the observer read if one recorded bit can be wrong?](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-click-bit-errors)

<a id="mirror-s-arc-reunion-spin-fringe"></a>

[How much interference can two routes with the same proper time produce?](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-reunion-spin-fringe)

<a id="mirror-s-arc-speed-permutation-spin"></a>

[Can two speed assignments on the same S guide agree on both clocks and vector gyroscopes?](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-speed-permutation-spin)

<a id="mirror-native-cyclic-spin-clock"></a>

[Does the choice of starting tick affect what an interferometer can read about transport order?](ch03-s04-mirror-clock-resolution.md#clock-cut-native-cyclic-spin-clock)

<a id="mirror-native-three-axis-clock-semigroup"></a>

[Which continuous three-axis readings compose when one arc and two arcs have different lengths?](ch03-s04-mirror-clock-resolution.md#clock-cut-native-three-axis-clock-semigroup)

<a id="mirror-native-cyclic-corner-time"></a>

[If two words give the same endpoint map on every input, can the intermediate point on the longer route also be a finite-clock right corner?](ch03-s04-mirror-clock-resolution.md#clock-cut-native-cyclic-corner-time)

<a id="mirror-native-correlated-step-directions"></a>

[When can two gates with correlated directions give the one-gate reading in the same frame?](ch03-s04-mirror-clock-resolution.md#clock-cut-native-correlated-step-directions)

<a id="mirror-native-one-two-random-frames"></a>

[Can one transported axis distinguish one gate from two when a recorded endpoint agrees?](ch03-s04-mirror-clock-resolution.md#clock-cut-native-one-two-random-frames)

<a id="mirror-native-one-two-chiral-readout"></a>

[Which phase measurement distinguishes one gate from a two-gate realization of the same bilateral transport?](ch03-s04-mirror-clock-resolution.md#clock-cut-native-one-two-chiral-readout)

<a id="mirror-native-three-axis-coherent-cut"></a>

[If two orthogonal arcs have the clock time of the direct arc, can reading the path label at the junction change the final probability?](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-three-axis-coherent-cut)

<a id="mirror-native-three-mode-prime-visibility"></a>

[Can a prime echo separate spectral phase averaging from a midpoint record?](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-three-mode-prime-visibility)

<a id="mirror-native-three-mode-joint-phase"></a>

[Can two probes in the same trial determine the remaining three-way sharing fraction?](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-three-mode-joint-phase)

<a id="mirror-native-three-mode-partition-visibility"></a>

[How many probes identify sharing fractions if each partition has its own unknown visibility?](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-three-mode-partition-visibility)

<a id="mirror-native-three-mode-dictionary-tags"></a>

[If different draws can be correlated, can an observed coincidence establish shared sampling?](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-three-mode-dictionary-tags)

<a id="mirror-native-paired-heights-at-log-four"></a>

[How many zero pairs keep the sharing measurement identifiable at a prime-power delay?](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-paired-heights-at-log-four)

<a id="mirror-native-prime-four-independent-drift"></a>

[Can the two laboratories use different cutoffs and still apply a single probability threshold?](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-prime-four-independent-drift)

<a id="mirror-native-two-delay-prime-four"></a>

[Does a change of observation slice separate two prime-power echoes at the same setting?](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-two-delay-prime-four)

<a id="mirror-native-prime-four-square-readout"></a>

[Can finite delay settings detect the isolated echo?](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-prime-four-square-readout)

<a id="mirror-native-fixed-budget-sharing"></a>

[Which shared labels can be read at a fixed total delay?](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-fixed-budget-sharing)

<a id="mirror-native-fixed-budget-visibility"></a>

[Can the same total delay calibrate an unknown visibility?](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-fixed-budget-visibility)

<a id="mirror-native-unordered-delay-splits"></a>

[How often must the clock split change if the source labels can be addressed in any order?](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-unordered-delay-splits)

<a id="mirror-native-cutoff-mixture-collision"></a>

[Can the four fixed-budget probabilities distinguish a change in spectral cutoff from a change in sharing?](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-cutoff-mixture-collision)

<a id="mirror-native-cutoff-swap-calibration"></a>

[Which asymmetry survives an unknown cutoff and unknown visibility?](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-cutoff-swap-calibration)

<a id="mirror-native-adjacent-cutoff-resolution"></a>

[How expensive is it to resolve two adjacent high cutoffs?](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-adjacent-cutoff-resolution)

<a id="mirror-native-randomized-cutoff-drift"></a>

[Can a drifting detector distinguish the seven- and eight-pair cutoffs?](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-randomized-cutoff-drift)

<a id="mirror-native-sequential-cutoff-stopping"></a>

[When can the randomized cutoff test stop early?](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-sequential-cutoff-stopping)

<a id="mirror-native-three-record-phase-mixtures"></a>

[If all overlaps of three path records are known, can a single use of the junction identify the mechanism that produced them?](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-three-record-phase-mixtures)

<a id="mirror-native-three-axis-record-tomography"></a>

[Does a probability of $11/27$ for returning to the original port after two intervals establish that the observer stored a path label at the midpoint?](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-three-axis-record-tomography)

<a id="mirror-equator-acceleration-limited-clock"></a>

[If the clock must stop at the equator before returning, how far can it travel and how much proper time can it accumulate?](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-comparison-equator-acceleration-limited-clock)

<a id="mirror-equator-bounded-clock-range"></a>

[Which proper times can a traveling clock attain under the same acceleration cap and equatorial budget?](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-comparison-equator-bounded-clock-range)

<a id="mirror-right-rail-equal-clock-threshold"></a>

[How soon can a clock on a diagonal rail and one on a right-angle rail arrive together with equal readings?](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-comparison-right-rail-equal-clock-threshold)

<a id="mirror-right-rail-midtime-clock-rate"></a>

[When the diagonal and bent rails first allow equal endpoint readings, can a further clock reading distinguish the paths?](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-comparison-right-rail-midtime-clock-rate)

### D.5.13.1 Tetrahedral path records and their discrimination {#mirror-tetrahedral-path-discrimination}

Start with the [four-path witness](#mirror-native-four-path-phase-witness). Its [three-phase visibility threshold](#mirror-tetra-three-phase-threshold) and [admissible mixtures](#mirror-tetra-native-mask-weights) describe which scalar phase preparations can reproduce the records. To distinguish preparations experimentally, compare the [single passage](#mirror-tetra-single-use-distance) with the [repeated binary reading](#mirror-tetra-repeated-binary-readout).

<a id="mirror-native-tetra-record-phase-threshold"></a>

[How much uniform loss of coherence lets scalar phase noise explain four tetrahedral records?](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-tetra-record-phase-threshold)

<a id="mirror-native-four-path-phase-witness"></a>

[Can a fourth coherent reference path rule out all random scalar phases with a finite error margin?](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-four-path-phase-witness)

<a id="mirror-tetra-three-phase-threshold"></a>

[At what visibility can three equally spaced phase settings reproduce four tetrahedral path records?](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-tetra-three-phase-threshold)

<a id="mirror-native-fiber-slice-phase-threshold"></a>

[Which phase circle cut from the same rotor orbit can reproduce higher four-path visibility?](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-fiber-slice-phase-threshold)

<a id="mirror-tetra-native-mask-weights"></a>

[When four matched paths attain the scalar phase bound, which mixtures remain possible?](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-tetra-native-mask-weights)

<a id="mirror-tetra-single-use-distance"></a>

[How reliably can one identify tetrahedral records after one passage through the junction?](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-tetra-single-use-distance)

<a id="mirror-tetra-repeated-binary-readout"></a>

[If one passage gives only a small discrimination advantage, how many are needed for a mean error below one percent?](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-tetra-repeated-binary-readout)


### D.5.13.2 Observer windows and six-beat transport {#mirror-observer-window-and-six-beat-transport}

The [first overlap of two native directions](#mirror-native-first-overlapping-slices) concerns the width of the observer’s window. Once that window is fixed, compare [applying a cut on each beat](#mirror-native-sixfold-projection-transport) with [retaining every trial and discarding the intermediate record](#mirror-native-sixbeat-unread-all-trials).

<a id="mirror-native-first-overlapping-slices"></a>

[What perpendicular tolerance first lets two native directions enter the same memory window?](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-first-overlapping-slices)

<a id="mirror-native-sixfold-projection-transport"></a>

[When a native gate sequence returns to the identity, does cutting with the memory window on every beat return the same direction?](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-native-sixfold-projection-transport)

<a id="mirror-native-sixbeat-unread-all-trials"></a>

[If the intermediate cuts are measured but all trials are kept and their records are ignored, can the final port still distinguish the schedules?](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-native-sixbeat-unread-all-trials)

<a id="mirror-native-one-two-cut-transport"></a>

[How can one decide whether one or two intermediate orthogonal cuts of a closed gate word are equivalent?](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-native-one-two-cut-transport)

<a id="mirror-sixbeat-one-bit-memory"></a>

[If the observer may retain only one bit before the final segment starts, what should it record?](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-sixbeat-one-bit-memory)

<a id="mirror-native-luders-gate-process-test"></a>

[Can random native words reproduce an unread memory cut?](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-native-luders-gate-process-test)

<a id="mirror-sixbeat-infer-hidden-cuts"></a>

[If either intermediate measurement can be disabled, do the terminal counts recover the joint switching law?](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-sixbeat-infer-hidden-cuts)

<a id="mirror-native-cut-most-sensitive-axis"></a>

[Which memory axis makes an unread cut easiest to distinguish from random native words in the three-port experiment?](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-native-cut-most-sensitive-axis)

<a id="mirror-sixbeat-optimal-final-port"></a>

[Could a more elaborate final detector distinguish the two six-beat schedules more reliably?](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-sixbeat-optimal-final-port)

<a id="mirror-minimal-arc-clock-transverse-excursion"></a>

[How far off the direct line could the outward clock have travelled if only its reunion reading is known?](ch03-s04-norm-thirty-ray-contrast.md#hub-scale-minimal-arc-clock-transverse-excursion)

<a id="mirror-sixbeat-minimal-quantum-memory"></a>

[Can a qubit in arbitrary orientations carry more six-beat schedule information than one intermediate classical bit?](ch03-s04-norm-thirty-ray-contrast.md#hub-sequence-sixbeat-minimal-quantum-memory)

<a id="mirror-sixbeat-loss-reveals-qubit-advantage"></a>

[If the terminal device frequently misses outside signals, do one classical bit and a qubit still perform equally well?](ch03-s04-norm-thirty-ray-contrast.md#hub-sequence-sixbeat-loss-reveals-qubit-advantage)

<a id="mirror-minimal-arc-composable-camera-slices"></a>

[Can two photographs, each compatible with an endpoint clock, come from one route?](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-minimal-arc-composable-camera-slices)

<a id="mirror-minimal-arc-simultaneous-peak-radii"></a>

[Can one route attain the largest possible excursion at each of two observation times?](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-minimal-arc-simultaneous-peak-radii)

<a id="mirror-minimal-arc-camera-quarter-power"></a>

[How far can a small camera-position error move the inferred clock ceiling?](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-minimal-arc-camera-quarter-power)

<a id="mirror-minimal-arc-clock-compatibility-overlap"></a>

[If two directions are compatible with a common clock budget, can their coherent overlap be assigned the value one?](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-minimal-arc-clock-compatibility-overlap)

<a id="mirror-minimal-arc-sampled-right-turn-defect"></a>

[How does replacing two orthogonal displacements by one direct link change the range of possible reunion clocks?](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-minimal-arc-sampled-right-turn-defect)

<a id="mirror-minimal-arc-camera-radius-exclusion"></a>

[How precise must localization be to establish a conflict between two photographs and the reunion clock?](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-minimal-arc-camera-radius-exclusion)

<a id="mirror-minimal-arc-four-marker-loop-phase"></a>

[Can four adjacent fringe measurements put a lower bound on a loop phase?](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-comparison-minimal-arc-four-marker-loop-phase)

<a id="mirror-minimal-arc-rh-spectral-marker-loop"></a>

[Can changing the observation delays reverse a loop phase when all four directions carry the same zero spectrum?](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-comparison-minimal-arc-rh-spectral-marker-loop)

<a id="mirror-minimal-arc-rh-spectral-loop-errors"></a>

[Can the two loops be distinguished when each delay drifts and a small part of the spectrum has asymmetric frequencies?](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-comparison-minimal-arc-rh-spectral-loop-errors)

<a id="mirror-minimal-arc-sharp-spectral-staircase"></a>

[How large a positive loop reading can an arbitrary common frequency spectrum produce with the four direction markers calibrated?](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-comparison-minimal-arc-sharp-spectral-staircase)

<a id="mirror-minimal-arc-closed-lag-moment-disk"></a>

[Can an additional triangular loop determine whether several lag readings fit one spectrum?](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-comparison-minimal-arc-closed-lag-moment-disk)

<a id="mirror-minimal-arc-rh-clock-rank-resolution"></a>

[Can one sampling interval show the loop sign reversal and resolve four linearly independent clock states?](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-comparison-minimal-arc-rh-clock-rank-resolution)

<a id="mirror-native-one-two-random-channel"></a>

[Which observations can tell one random hexagram gate from two independent ones?](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-one-two-random-channel)

<a id="mirror-native-one-two-fixed-word-two-probes"></a>

[Can two uses of the same hidden word reveal how many instructions it contains?](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-one-two-fixed-word-two-probes)

<a id="mirror-native-optimal-two-query-word-length"></a>

[Can a joint choice of the two inputs extract all the information about the hidden word length?](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-optimal-two-query-word-length)

<a id="mirror-native-three-uses-projective-rotation"></a>

[How many uses are needed to identify the entire projective rotation implemented by a hidden word?](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-three-uses-projective-rotation)

<a id="mirror-native-estimate-word-reuse"></a>

[If the device sometimes redraws its word, can one measure reuse frequency separately from the word-length mixture?](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-estimate-word-reuse)

<a id="mirror-native-singlet-redraw-comparison"></a>

[How reliably can a change of rotation be detected when two gate draws may be arbitrarily correlated?](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-singlet-redraw-comparison)

<a id="mirror-native-indistinguishable-redraw-populations"></a>

[If every single-use readout is available, how much narrower can the interval for the change probability become?](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-indistinguishable-redraw-populations)

<a id="mirror-native-unbiased-equal-rotation-rate"></a>

[Can the fraction of equal rotations be measured without a prior model for the gate draws?](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-unbiased-equal-rotation-rate)

<a id="mirror-native-six-uses-certain-equality"></a>

[How many calls certify that two fixed words implement the same rotation on this trial?](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-six-uses-certain-equality)

<a id="mirror-native-rh-spectral-gate-score"></a>

[Can two harmonic readouts of a paired-zero clock test whether a phase path fits the native rotation overlaps?](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-rh-spectral-gate-score)

<a id="mirror-native-four-uses-overlap-alphabet"></a>

[How can one decide whether an unknown population of phase paths uses only the three native overlap values?](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-four-uses-overlap-alphabet)

<a id="mirror-native-body-axis-shared-frame"></a>

[When can several third-turn paths seen from different directions all belong to one native gate frame?](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-body-axis-shared-frame)

<a id="mirror-native-three-uses-hurwitz-membership"></a>

[In a calibrated rotor frame, how can one test whether an unknown transport belongs to the native set?](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-three-uses-hurwitz-membership)

<a id="mirror-native-choi-prime-harmonics"></a>

[Where do the prime powers enter a three-use rotor flag?](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-choi-prime-harmonics)

<a id="mirror-native-choi-selecting-harmonics"></a>

[Which harmonics can an axis suppress, and how can one read the fundamental?](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-choi-selecting-harmonics)

<a id="mirror-native-choi-fixed-delay-optimum"></a>

[What is the smallest worst-case error for a linear recovery at the same delay?](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-choi-fixed-delay-optimum)

<a id="mirror-native-complete-common-frame"></a>

[Can both hands use one observation frame when a record contains half-turns and third-turns?](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-complete-common-frame)

<a id="mirror-native-acute-triple-frame-distance"></a>

[How far must the three pairwise compatible axes move to fit one native frame?](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-acute-triple-frame-distance)

<a id="mirror-native-cyclic-test-three-path-frames"></a>

[Can an observer read the obstruction to a shared frame without an absolute direction reference?](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-cyclic-test-three-path-frames)

<a id="mirror-three-axis-helstrom"></a>

[With the three probes fixed, which joint readout best distinguishes the signs of the axis cycle in three calls?](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-three-axis-helstrom)

<a id="mirror-native-redrawn-frame-three-path-law"></a>

[Can a three-path readout identify the intrinsic axis cycle if the paths sometimes use different observation frames?](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-redrawn-frame-three-path-law)

<a id="mirror-three-axis-serial-bell-return"></a>

[Can an observer read the common-frame relation at the endpoint of a spin transported along all three paths?](ch03-s04-norm-thirty-ray-contrast.md#hub-protocol-three-axis-serial-bell-return)

<a id="mirror-three-axis-adaptive-success"></a>

[How much can controls between the three gates improve the serial spin measurement?](ch03-s04-norm-thirty-ray-contrast.md#hub-protocol-three-axis-adaptive-success)

<a id="mirror-three-axis-parallel-success"></a>

[Can entangling the three parallel inputs reproduce the serial advantage?](ch03-s04-norm-thirty-ray-contrast.md#hub-protocol-three-axis-parallel-success)

<a id="mirror-three-axis-two-stages"></a>

[With one opportunity to act between calls, should the parallel pair go first or last?](ch03-s04-norm-thirty-ray-contrast.md#hub-protocol-three-axis-two-stages)

<a id="mirror-serial-bell-prime-aliases"></a>

[Can overlapping prime powers erase or reverse the slope of the serial Bell contrast?](ch03-s04-norm-thirty-ray-contrast.md#hub-protocol-serial-bell-prime-aliases)

<a id="mirror-serial-bell-spectrum-inversion"></a>

[Does the serial Bell contrast determine the original zero cosine mean?](ch03-s04-norm-thirty-ray-contrast.md#hub-protocol-serial-bell-spectrum-inversion)

<a id="mirror-serial-bell-three-prime-readings"></a>

[Can finite-delay measurements separate an upward, downward and absent jump?](ch03-s04-norm-thirty-ray-contrast.md#hub-protocol-serial-bell-three-prime-readings)

<a id="mirror-three-axis-four-call-frame-calibration"></a>

[Can the sample itself reveal how often three paths share an observation frame?](ch03-s04-norm-thirty-ray-contrast.md#hub-protocol-three-axis-four-call-frame-calibration)

<a id="mirror-three-axis-rare-frame-sample-cost"></a>

[How many trials distinguish the intrinsic three-axis cycles when a shared frame is rare?](ch03-s04-norm-thirty-ray-contrast.md#hub-protocol-three-axis-rare-frame-sample-cost)

<a id="mirror-three-axis-fixed-trial-frame-sign"></a>

[How should a fixed trial budget be divided among the three settings for the frame-sign decision?](ch03-s04-norm-thirty-ray-contrast.md#hub-protocol-three-axis-fixed-trial-frame-sign)

<a id="mirror-native-parallel-angle-comparator"></a>

[Can an observer identify a change in the order of two short arcs when their relative rotation is small?](ch03-s04-norm-thirty-ray-contrast.md#hub-sequence-native-parallel-angle-comparator)

<a id="mirror-singlet-fejer-harmonic-difference"></a>

[Which single spectral harmonic can adjacent singlet spin orders recover at the same delay?](ch03-s04-norm-thirty-ray-contrast.md#hub-test-singlet-fejer-harmonic-difference)

<a id="mirror-singlet-positive-law-minimax"></a>

[Can positivity of an unknown phase law or nonlinear processing improve the same-delay error bound?](ch03-s04-norm-thirty-ray-contrast.md#hub-test-singlet-positive-law-minimax)

<a id="mirror-singlet-fejer-prime-scaling"></a>

[What happens to the prime-power corners when the per-call delay shrinks as the spin order grows?](ch03-s04-norm-thirty-ray-contrast.md#hub-test-singlet-fejer-prime-scaling)

<a id="mirror-singlet-first-zero-resonance"></a>

**Can a high-order singlet resolve a zero resonance without assumptions on ratios of ordinates?** `ARGUED` Put $d=N+1$. For a fixed nonzero delay $s_*$, center a scan at $s=s_*+x/d$. The single-ordinate return is $\{\sin(d s\gamma/2)/(d\sin(s\gamma/2))\}^2$, with continuous values at removable zeros. If $s_*\gamma\notin2\pi\mathbb Z$ it tends to zero. If $s_*\gamma\in2\pi\mathbb Z$ it tends to $\operatorname{sinc}^2(x\gamma/2)$, where $\operatorname{sinc}(t)=\sin(t)/t$ and $\operatorname{sinc}(0)=1$. The probability is bounded by one, so its population limit is the integral of this latter profile over all resonant ordinates. At $s_*=2\pi/\gamma_1$, the center $x=0$ captures at least the mass of the first signed pair. At $x=s_*$ every resonant ordinate has zero limiting return because all are nonzero integer multiples of $\gamma_1$. This comparison allows further resonant heights in the tail. [Singlet return and weights](#mirror-singlet-fejer-harmonic-difference)

`CERT` A finite pair of settings can use the table value $\widehat\gamma_1=14.134725142$. Take $N=4095$, $s_0=2\pi/\widehat\gamma_1$ and $s_1=(1+1/4096)s_0$. For the complete Poisson law the center return exceeds $0.21587$ and the second return is below $0.00592$. These population bounds assume the indicated delays. To reproduce them, enclose each of the first $10142$ positive heights to $3\cdot10^{-9}$ and use $\inf Z_{10142}\le Z<0.04614$. At the center use only the first pair with $y=\pi(\gamma_1/\widehat\gamma_1-1)$. Its conditional return is at least $(1-(dy)^2/6)^2$ by the small-argument sine bound. At the shifted setting its return is exactly $\{\sin((d+1)y)/(d\sin(\pi/d+(1+1/d)y))\}^2$. For each other tabulated pair use the upper bound $\min\{1,1/(d^2\sin^2(s_1\gamma/2))\}$, taking one if the denominator interval meets zero. Weight and sum, add $0.04614-\inf Z_{10142}$ for the omitted numerator, and divide by $\inf Z_{10142}$. No asymptotic tuning beyond the tabulated calibration is needed for this finite comparison. [Height table](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/) · [Complete mass bound](#mirror-native-paired-heights-at-log-four)

<a id="mirror-native-third-turn-order-reference"></a>

[When does the endpoint reveal that two native gates were concatenated in reverse order?](ch03-s04-norm-thirty-ray-contrast.md#hub-test-native-third-turn-order-reference)

<a id="mirror-native-order-class-bit-reference"></a>

[How much can one extra bit of observer memory improve detection of a reversed word?](ch03-s04-norm-thirty-ray-contrast.md#hub-test-native-order-class-bit-reference)

<a id="mirror-inverse-leg-calibrates-order"></a>

### Calibrating the effect of order with both axes hidden

`MODEL` The two fixed rotors $A,B$ have known spatial angles $t_1,t_2\in[0,\pi]$. The observer cannot see their axes $n,m$, but can repeatedly implement $AB$ and the word $AB^{-1}$ with the second leg reversed. Let $p_+,p_-$ be the probabilities of returning to the original Bell state after applying these operations to one half of a maximally entangled qubit pair. The same axes are required throughout. The two readings determine the signed overlap between the two forward orders:

$$
 r=\tfrac12\operatorname{tr}((AB)^\dagger BA)
   =p_++p_--\cos t_1\cos t_2 .
$$

Changing the sign of either elementary spin lift leaves $r$ invariant. For ordinary quantum channels the relative half-angle is $\theta=\arccos |r|$. Calibration predicts the separation of the orders. Identifying the order of an unknown sample also requires a reference carrying an order label.

`ARGUED` Set $C=\cos(t_1/2)\cos(t_2/2)$, $S=\sin(t_1/2)\sin(t_2/2)$ and $d=n\cdot m$. The scalar parts of the forward and reversed-leg words are $C-Sd$ and $C+Sd$. Their squares give $p_+,p_-$. Exchanging the legs changes the quaternion by $2S(n\times m)$ in its vector part, up to sign. The inner product of the two unit quaternions is therefore $1-2S^2(1-d^2)$. Eliminate $d^2$ using $2(C^2+S^2)=1+\cos t_1\cos t_2$ to obtain the identity.

If $t_1+t_2\le\pi$, the forward scalar $x$ belongs to $[l,u]=[\cos((t_1+t_2)/2),\cos((t_1-t_2)/2)]\subset[0,1]$. A forward reading alone gives $x=\sqrt{p_+}$ and hence $r=1-2(u-x)(x-l)$. When the interval straddles zero, one reading can give two different channel separations. For $t_1=t_2=2\pi/3$, both $x=1/4$ and $x=-1/4$ give $p_+=1/16$, with respective overlaps $-1/8$ and $3/8$. Here the admissible axes range continuously over the unit sphere.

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

**Where should two additional windows be centered when the prime-power locations are uncertain?** `MODEL` Use the empty reference band of the [two-delay measurement](#mirror-two-delay-neighbor-prime-resolution) and subtract other calibrated terms. For two unknown positive responses, the net reading at center $c$ is $g(c)=\sum_{j=1}^2 a_jW_h(x_j-c)/\sinh h$, with $x_1<x_2$ and measured strengths $a_j>0$. The full explicit formula prescribes $x_j=\log n_j$ and $a_j=\Lambda(n_j)/\sqrt{n_j}$. Unknown transmission or position calibration makes their separate estimation an inverse problem.

Let every window cover both locations. For centers to the left of both, the reading $g_L(c)$ satisfies
$$
 2\sinh h\,g_L(c)=e^{h+c}B-e^{-h-c}A,\qquad
 A=\sum_j a_je^{x_j},\quad B=\sum_j a_je^{-x_j}.
$$
Centers to the right also measure only $A,B$. Even a continuous exterior scan admits exact ambiguity. Consider the prime-power candidates $(m,n)=(29,37),(31,32)$, at the logarithms of these integers. For each pair put $b_m=(n^2-1000)/(n^2-m^2)$, $b_n=1-b_m$, and take strengths $(m b_m,n b_n)$. Both give $(A,B)=(1000,1)$ with positive strengths. This example compares two active responses. A common rescaling can bring every strength into the attenuation regime.

Two distinct left centers first determine $A,B$. If calibrated position ranges leave an open gap between the two sources, take two further readings at distinct centers inside the gap. Continuing the formula for $g_L$ into the gap gives
$$
 D(c)=\frac{g_L(c)-g(c)}{2\coth h}=a_1\sinh(c-x_1).
$$
Thus $2D(c)=e^c b-e^{-c}d$, where $b=a_1e^{-x_1},\ d=a_1e^{x_1}$. The two-row coefficient matrix has absolute determinant $2\sinh|c_2-c_1|$. This gives $x_1=\tfrac12\log(d/b)$ and $a_1=\sqrt{bd}$, and the remaining pair $(B-b,A-d)$ recovers the second response. With only one interior center, suppose both true positions lie strictly inside their continuous calibration ranges and the windows have positive margins to all side and support boundaries. A small variation of $x_1$ is then allowed. Set $a_1=D(c)/\sinh(c-x_1)$ and recover $x_2,a_2$ from the two remaining positive moments. Strict ordering and positivity persist under small perturbations, so these three readings admit a family of solutions.

For bounded error write the four net readings as $g=Mq$, with $q=(b_1,d_1,b_2,d_2)$, $b_j=a_je^{-x_j}$ and $d_j=a_je^{x_j}$. In each row of $2\sinh h\,M$, the coefficient pair is $(e^{h+c},-e^{-h-c})$ for a source to the right of the center and $(-e^{c-h},e^{h-c})$ for one to its left. If the absolute reading errors are bounded by $\eta_i$, the componentwise error of $\widehat q=M^{-1}\widehat g$ is at most $|M^{-1}|\eta$, taking entrywise absolute values. Include [truncation and probability errors](#mirror-two-delay-neighbor-prime-resolution) and background subtraction in $\eta_i$. A center error of $J_i$ adds at most $J_i\coth h\sum_j a_j$, using a calibrated upper bound on total strength. If the resulting intervals $b\in[b_-,b_+]$, $d\in[d_-,d_+]$ have positive lower endpoints, the position lies between $\tfrac12\log(d_-/b_+)$ and $\tfrac12\log(d_+/b_-)$, and the strength between $\sqrt{b_-d_-}$ and $\sqrt{b_+d_+}$. If the position interval intersected with its prior range covers exactly one candidate prime-power logarithm, the discrete position is identified.

<a id="mirror-two-delay-unknown-prime-grid"></a>

**How can a row of windows locate both responses without knowing where the gap is?** `ARGUED` Sample the [two-response signal](#mirror-two-delay-unknown-prime-brackets) on an equally spaced grid $c_j=c_0+j\delta$. Cover the nodes adjacent to both candidate locations and take one extra sample at each end. Require that the intervals $[c_j-\delta,c_j+\delta]$ used for differencing contain no outer kernel edge $x_i\pm h$. Form
$$
 L_j=\frac{2\cosh\delta\,g(c_j)-g(c_j-\delta)-g(c_j+\delta)}{2\coth h}.
$$
On each smooth branch the hyperbolic sine obeys a three-point recurrence. Across the kernel center the two branches differ by $2\coth h\,\sinh|c-x_i|$, so each source contributes exactly $a_i\sinh((\delta-|x_i-c_j|)_+)$ to $L_j$. If the locations are more than $3\delta$ apart, at least one zero node separates the two nonzero clusters. A single nonzero node marks a source on that node. For a source lying inside a cell at $x=c_j+r$, the adjacent positive readings satisfy $(L,R)=(L_j,L_{j+1})=a(\sinh(\delta-r),\sinh r)$. Thus
$$
 V_\pm=\frac{L+e^{\pm\delta}R}{\sinh\delta}=a e^{\pm r},\qquad
 r=\tfrac12\log(V_+/V_-),\quad a=\sqrt{V_+V_-}.
$$

If every net reading has absolute error at most $e$, each $L_j$ has error at most $b=(1+\cosh\delta)\tanh h\,e$. If every positive node has true value greater than $2b$, a threshold of $b$ finds the clusters. Given the correct cell and $a\ge a_{\min}>0$, put $q=e^\delta(1+e^\delta)b/(a_{\min}\sinh\delta)<1$. Both $V_\pm$ have relative error at most $q$, giving a location error at most $-\log(1-q)$ and relative strength error at most $q$. Include the [finite-spectrum and probability errors](#mirror-two-delay-neighbor-prime-resolution) in $e$. A center error of $J$ contributes at most a further $J\coth h\sum_i a_i$ to the calibrated two-source signal, since the translated normalized kernel is $\coth h$-Lipschitz.

`CERT` Take $h=0.06$ and read from $3.41$ to $3.49$ with spacing $\delta=0.01$, subtracting other known terms. With the arithmetic strengths at $31,32$, the positive nodes are $3.43,3.44$ and $3.46,3.47$. The smallest exceeds $0.000522$. If calibration achieves $e\le10^{-6}$ for every net reading, then $b<1.20\cdot10^{-7}$ and the location error above is below $0.000199$ in log coordinates. This precision is a measurement requirement. A common unknown shift of the centers and both locations leaves the net readings identical. Absolute locations require an external delay calibration.

<a id="mirror-unknown-axis-short-order-budget"></a>

### How many observations resolve the order of two short arcs?

`MODEL` Both legs have spatial angle $0<t\le\pi/3$, with angle $\beta$ between their axes. The gates and axes stay fixed throughout the experiment. The observer has a labelled $AB$ reference and repeated calls to a sample promised to be $AB$ or $BA$. Equal orders must give zero false alarms. The miss probability on exchanged orders must be at most a fixed $0<\delta<1$. Given $|\sin\beta|\ge b>0$, write $\theta_L=2\arcsin(b\sin^2(t/2))$. The number $k$ of calls to the unknown sample obeys

$$
 k\ge\frac{\arccos\sqrt{\delta}}{\theta_L},
 \qquad
 (k+1)\sin\theta_L\ge\delta^{-1/2}
 \ \Longrightarrow\ \text{a test exists with }k\text{ calls each to sample and reference.}
$$

At fixed $b,\delta$ both bounds scale as $t^{-2}$. If the axes are neither parallel nor antiparallel but $|\sin\beta|$ can approach zero, the supremum of the miss probability is one for every finite test with zero false alarms.

`ARGUED` The overlap of the two orders is $1-2\sin^4(t/2)\sin^2\beta$. Their relative half-angle $\theta=2\arcsin(\sin^2(t/2)|\sin\beta|)$ stays below $\pi/2$ in this short-arc range. The relative gate has eigenvalues $e^{\pm i\theta}$. Replacing one call to $AB$ by $BA$ moves any pure input, including its ancilla, by ray distance $\arccos|\langle\psi|\phi\rangle|\le\theta$, since the expectation of the relative gate lies on the segment between its eigenvalues. Purify all intermediate measurements together with their records and replace the calls one at a time. The triangle inequality bounds the final distance by $k\theta$. Zero false alarms require the equal-order acceptance effect to act as the identity on the null output. Acceptance of the other output with probability at most $\delta$ therefore requires distance at least $\arccos\sqrt\delta$. Taking the smallest allowed half-angle gives the lower bound, even with additional calibration operations independent of which order the sample uses.

For the upper bound, prepare two spin-$k/2$ systems in a singlet. Send one side through $k$ parallel reference calls and the other through $k$ parallel sample calls. Equal orders always return. For exchanged orders the return probability is the squared normalized character $[\sin((k+1)\theta)/((k+1)\sin\theta)]^2$, at most $[(k+1)\sin\theta_L]^{-2}$. The cost counts calls needed to witness the unknown transport order. Its conversion to clock time requires a physical duration per call and a specification of which calls can run concurrently.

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

`ARGUED` Proper acceleration magnitude is speed on the unit future velocity hyperboloid. Each change of velocity therefore takes at least the hyperbolic distance between its endpoints divided by $A$. Along $T,U,V,T$ the distances are $\operatorname{arcosh}(5/3),\operatorname{arcosh}(25/12),\operatorname{arcosh}(5/4)$. Their sum gives the logarithm in the bound. With piecewise continuous acceleration, follow each shortest geodesic at constant hyperbolic speed $A$ to attain all three bounds. The other clock takes the reversed velocity schedule, reuniting after the same proper time with the marked-direction difference already computed.

If the entire velocity history must be smooth, acceleration vanishes continuously at the boundary of every positive inertial dwell. The change of velocity therefore cannot attain the distance bound at constant speed $A$. Replace the ends of each constant-acceleration segment by progressively shorter smooth transitions below the cap, and adjust its duration so the integrated speed still equals the required distance. The total time then approaches the bound arbitrarily closely. The same value is a minimum for piecewise continuous acceleration and an infimum for smooth histories.

<a id="mirror-reunion-path-field-gradient"></a>

**If two clocks reunite with matching clock faces and gyroscopes, which local reading can still distinguish their routes?** `MODEL` Prescribe two moves $X,Y$ in a flat laboratory. They advance distances $a>0$ along the positive $x$ axis and $b>0$ along the positive $y$ axis, respectively. Each begins and ends at rest, with smooth acceleration and deceleration. Translate the same speed history to the next starting point. Each move uses only collinear velocities, so its Fermi–Walker frame returns to its original orientation at rest. Two words with the same counts of $X,Y$ reunite at the same spacetime event with equal accumulated proper time and aligned gyroscopes. [Reunion and frame transport](#mirror-smooth-reunion-velocity-triangle)

Add a passive phase probe for a prescribed static Abelian connection $\alpha$ with curvature $d\alpha=f(x)\,dx\wedge dy$. Assume the guide maintains the prescribed motion and the probe retains coherence. Start with $A_0=XY,\ B_0=YX$ and concatenate $A_{m+1}=A_m B_m,\ B_{m+1}=B_m A_m$, reading words from left to right. Write $L_m(f)$ for the difference of the integrals of $\alpha$ along $A_m,B_m$. Stokes' formula gives $L_0(f)=b\int_0^a f(x)\,dx$. At level $m$ the common spatial displacement is $(2^m a,2^m b)$. With $T_d f(x)=f(x+d)$, concatenation therefore gives $L_{m+1}(f)=L_m(f)-L_m(T_{2^m a}f)$.

`ARGUED` The four-leg routes $XYYX$ and $YXXY$ have equal readings for every constant $f$. With the linear gradient $f(x)=B_0+gx$, their integral difference is exactly $-g a^2b$. In general each finite difference lowers polynomial degree by one. Thus $L_m$ vanishes on every polynomial of degree below $m$, and the first visible power gives

$$
L_m(x^m)=(-1)^m m!\,2^{m(m-1)/2} a^{m+1}b .
$$

The instrument measures the phase modulo $2\pi$ after multiplication by the coupling. A calibrated gain in the small-phase range or continuous phase unwrapping during a gain scan can recover the signed integral difference. This specified probe tests which classes of fields give equal responses on two equal-clock routes.

<a id="mirror-reunion-gradient-finite-resolution"></a>

**With the endpoints fixed, how much contrast survives when the two routes are cut into finer legs?** In the [orthogonal concatenation](#mirror-reunion-path-field-gradient) fix the common spatial endpoint $(X,Y)$ and set $N=2^m,\ a=X/N,\ b=Y/N$. Each route makes $N$ horizontal and $N$ vertical moves. To specify the spatial resolution of the field, suppose $|f^{(m)}|\le M$ on $[0,X]$. In units of the full bounding rectangle's area the sharp bound is

$$
\frac{|L_m(f)|}{XY}\le M X^m\,2^{-m(m+5)/2}.
$$

`ARGUED` Write each difference $f(x)-f(x+d)$ as $-\int_0^d f'(x+y)\,dy$. Iteration gives an $m$-fold integral with shifts $a,2a,\ldots,2^{m-1}a$, in addition to the original integral over a cell of width $a$ and height $b$. Multiplying the lengths and substituting $a,b$ gives the bound, with equality for $f(x)=Mx^m/m!$. If one has only an amplitude bound $|f|\le C$, the signed sum over $N$ cells in distinct columns gives $|L_m|/(XY)\le C/N$. Smoothly approximate the appropriate sign times $C$ on each column interval, narrowing the transitions, to approach this amplitude bound.

A cosine field and a sine field can be applied separately to measure the complex response. For $f(x)=e^{i\kappa x}$ put $\operatorname{sinc}u=\sin(u)/u$ and $\operatorname{sinc}0=1$. Then

$$
\frac{|L_m(f)|}{XY}=\frac{1}{N^2}
\left|\operatorname{sinc}\frac{\kappa X}{2N}\right|
\prod_{\ell=0}^{m-1}2\left|\sin\frac{2^\ell\kappa X}{2N}\right|.
$$

The sinc factor integrates over one cell. Each exchange adds one sine factor. For example, for $m\ge1$ every integer multiple of $4\pi$ in $\kappa X$ makes the factor at the longest shift $X/2$ vanish. Both distinct routes then agree on this whole family of fields. Varying the spatial frequency tests whether a difference becomes visible again.

<a id="mirror-monotone-path-moment-completeness"></a>

**Given the endpoint and the move count in each direction, which fields identify the whole route?** `MODEL` Allow all monotone words in the [orthogonal moves](#mirror-reunion-path-field-gradient), each with $n$ horizontal steps of width $a$ and $m$ vertical steps of height $b$, where $n\ge2$. Counting columns from zero, the path crosses column $j$ at height $b h_j$, with integers $0\le h_0\le\cdots\le h_{n-1}\le m$. These heights determine every turn. Choose the connection $\alpha=-yf(x)\,dx$ and take the path with all horizontal moves first as reference. The relative integral is

$$
-b\sum_{j=0}^{n-1} h_j\int_{ja}^{(j+1)a}f(x)\,dx .
$$

`ARGUED` Apply the fields $f(x)=1,x,\ldots,x^{n-1}$. For the power $x^k$ the column integral is a degree-$k$ polynomial in $j$ with leading coefficient $a^{k+1}$. These polynomials form a basis, and evaluation on the $n$ distinct columns gives an invertible matrix. The unwrapped phase readings therefore recover every height.

If the highest measured degree is $n-2$, the vertical move budget determines whether all the readings can coincide on distinct paths. Their height difference must have the form $d_j=\lambda(-1)^j\binom{n-1}{j}$. This finite difference vector kills every lower degree, and the measurement matrix has a one-dimensional nullspace. A nonzero $\lambda=d_0$ is an integer. Append $d_{-1}=d_n=0$. The sum of positive increments cannot exceed the $m$ upward moves of a single path. Alternation gives this sum exactly as $\sum_j|d_j|=2^{n-1}|\lambda|$. Conversely assign the positive increments to the first path and the magnitudes of the negative increments to the second, adding any remaining common vertical moves after the final column. Thus an indistinguishable pair exists precisely when $m\ge2^{n-1}$. The next power $x^{n-1}$ gives an absolute integral difference $b|\lambda|a^n(n-1)!$. For example at $n=3,m=4$ the heights $(1,1,4)$ and $(0,3,3)$ have identical constant and linear field readings, while the quadratic field separates them by $2ba^3$.

<a id="mirror-reunion-zero-spectrum-field"></a>

**Can equal-clock routes distinguish a full zero spectrum from a finite cutoff when the probe's spatial profile is calibrated by the zero clock?** `MODEL` In the [fixed-endpoint field probe](#mirror-reunion-gradient-finite-resolution) make two concatenation exchanges. The four columns carry signs $+,-,-,+$. At calibrated $s>0$ prescribe the static curvature density $f(x)=M(sx/X)$, where $M(t)=\mathbb E\cos(\gamma t)$ is the normalized cosine reading of one centered zero preparation. Put $C(s)=L_2(f)/(XY)$ and $J(t)=\int_0^t M(v)\,dv$. Integration over the four columns gives

$$
4sC(s)=J(s)-2J(3s/4)+2J(s/4).
$$

`ARGUED` Write $r=x/X$ and use $\mathcal L(g)=\tfrac14\int_0^1 e(r)g(r)\,dr$ for the four column signs $e(r)$. This kills $1,r$ and gives $\mathcal L(r^2)=1/64$. For any fixed, nonempty finite zero cutoff, $C(s)=-\mathbb E(\gamma^2)s^2/128+O(s^4)$. For the width-one full spectrum with the book's classical RH input, the [local explicit formula](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm) has nonanalytic term $\sinh(t)\log t/(2Z)$, where $Z$ is the normalizing mass. At $t=sr$ the term $sr\log s$ also cancels, leaving

$$
C(s)=\frac{s}{128Z}\left(16\log2-9\log3\right)+O(s^2).
$$

The bracket is positive since $2^{16}>3^9$. For sufficiently small positive $s$ the full spectrum and each fixed finite cutoff therefore have opposite signs. The available range of $s$ depends on the cutoff. The full spectrum has a further identifiable feature at $s=\log2$. Only $J(s)$ reaches the first prime power there. Both $C$ and $C'$ are continuous, and the right limit minus the left limit of $C''$ is $1/(4Z\sqrt2)$. This signal uses the prescribed field profile and phase readout.

<a id="mirror-hexagram-path-concatenation-census"></a>

**Do repeated exchanges of two perpendicular legs eventually give identical transport for the 64 hexagram gates?** `MODEL` Attach a fixed [§38.18 bilateral gate](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-halfturn-spinor-corner) to each move $X,Y$ of the [field-probe experiment](#mirror-reunion-path-field-gradient). Each gate acts by $q\mapsto u_s q u_t^{-1}$, where $u_s=(1+s_1i+s_2j+s_3k)/2$ and the two sign triples are chosen independently from eight possibilities. This compares the rotor actions of selected gates. A priority-ordered divisibility program additionally requires input registers and eligibility rules. In operator product order set $P_0=XY,\ Q_0=YX$ and iterate $P_{m+1}=P_mQ_m,\ Q_{m+1}=Q_mP_m$. Equality in the table means equality on every input.

| Exchange level | Single-side equal, opposite, other (64 pairs) | Bilateral equality on signed rotors (4096 pairs) | Bilateral equality on rays (4096 pairs) |
| --- | --- | --- | --- |
| $0$ | $16,0,48$ | $256$ | $256$ |
| $1$ | $16,24,24$ | $832$ | $1600$ |
| $m\ge2$ | $40,0,24$ | $1600$ | $1600$ |

`ARGUED` The table admits an integer calculation. Enumerate the eight choices for each single-side factor. Store doubled coordinates $(r,v)=2u$ with a three-vector $v$, and use $((r w-v\cdot z),\,r z+w v+v\times z)/2$ for every multiplication. The output is again a doubled coordinate vector. For each pair start the iteration at $(u_su_t,u_tu_s)$. If the sign triples differ in zero or three positions the factors commute, giving $16$ pairs. For the $24$ pairs differing in one position the products are opposite at level $1$ and equal from level $2$. For the $24$ pairs differing in two positions the ordered products return to their initial values after four iterations, and neither sign gives equality at any of those four levels. Checking these four iterations verifies the counts for all levels. Bilateral equality on signed rotors requires the two sides to agree individually up to the same sign. On rays the signs are independent. These conditions give the last two columns.

For example choose $(1+i+j+k)/2$ and $(1+i-j-k)/2$ as the left factors of $X,Y$ and use the same right factor for both. At level $1$ the two left products are precisely the original second and first rotors, respectively. The identical right transport preserves their difference. As the level increases, every fixed low-degree static Abelian field reading can agree while the same pair of hexagram gates continues to distinguish the order.

<a id="mirror-hexagram-executable-prefixes"></a>

**When every step must pass an integer divisibility check, can the halt time reveal the order?** `MODEL` Read each [paired hexagram word](#mirror-hexagram-path-concatenation-census) in execution order, trying only its scheduled gate and recording the number of steps before the first failure. The words have the same counts of $X,Y$, and one begins with $XY$ while the other begins with $YX$ up to interchange of names. By the [coset criterion for integer gates](ch03-s04-s11-composable-smoothing-windows.md), inputs of even coordinate sum pass every step. On an odd-sum register a gate is executable precisely when its two trigrams are in the same coset modulo $Q_8$, and an accepted output still has odd coordinate sum. Exactly $32$ of the $64$ gates meet this condition.

`ARGUED` On odd-sum inputs, $1024$ of the $4096$ ordered gate pairs let both routes finish, and $1024$ halt both immediately. For the other $2048$, one route halts after one move and the other after zero. Among the $1024$ pairs that finish, compare endpoint transport. The two columns require equality on every odd-sum input, respectively as signed values and as real projective quaternion rays $[q]=\{q,-q\}$ at fixed norm.

| Exchange level | Equal signed outputs | Equal real projective outputs |
| --- | --- | --- |
| $0$ | $64$ | $64$ |
| $1$ | $352$ | $544$ |
| $m\ge2$ | $544$ | $544$ |

To reproduce the count, separate the two one-side trigrams by the parity of their Hamming distance. Of the $32$ even-distance pairs, $8$ give equal products and $24$ a noncentral difference at every level. The odd-distance counts start the same, become $8$ equal and $24$ opposite at level $1$, and are all equal from level $2$. Executability of both gates requires the same distance parity on the two sides and the same coset for their initial trigrams. Within a distance class the latter condition retains exactly half the pairs: flipping every sign in both triples on one side interchanges the two cosets and preserves the indicated counts. At level $1$ this gives $(8^2+8^2+24^2)/2=352$ signed equalities. Testing integer basis vectors and $e_i+2e_j$ forces a consistent projective sign across odd-sum inputs. These results use specified gate schedules. Running a list that instead selects the first divisible instruction requires the actual priority list.

<a id="mirror-reunion-column-fourier-noise"></a>

**With measurement error, when is the recovered path still unique?** In the [column reconstruction experiment](#mirror-monotone-path-moment-completeness) take an odd number $n\ge3$ of horizontal steps and at least one vertical step. Apply the real and imaginary parts of $e^{2\pi i kx/(na)}$ as fields, with $|k|\le(n-1)/2$. Divide the signed phase integral by $-abn$ and combine the two readings into $Z_k$. Integration within each cell of width $a$ gives exactly

$$
Z_k=e^{\pi ik/n}\operatorname{sinc}(\pi k/n)H_k,\qquad
H_k=\frac{1}{n}\sum_{j=0}^{n-1}h_j e^{2\pi ikj/n}.
$$

`ARGUED` Divide out the known complex factor. For conjugate-symmetric frequency errors, Parseval's identity gives $\|\Delta h\|_2/\sqrt n=\|\Delta H\|_2$. Raw frequency error $\|\Delta Z\|_2$ is thus amplified in root mean square height error by at most $1/\operatorname{sinc}(\pi(n-1)/(2n))<\pi/2$. For unrestricted real height perturbations, an error supported on the highest frequency pair attains the bound.

The path heights are integers. In the calibrated frequency readings the Euclidean distance between distinct paths is therefore at least $1/\sqrt n$. This is attained by the all-zero height vector and the vector with a single unit in its last column. If the total reading error satisfies $\|\Delta H\|_2<1/(2\sqrt n)$, the nearest feasible path uniquely recovers the true order. At equality the midpoint of the displayed pair is consistent with both routes. The norm includes all $n$ frequencies, with negative frequencies supplied by conjugation. The phase integrals use calibrated unwrapped readings.

<a id="mirror-s-arc-reunion-spin-reference"></a>

[How can the spinor sign after a full rotation be read when the recombiner has an unknown common phase?](ch03-s04-norm-thirty-ray-contrast.md#hub-scale-s-arc-reunion-spin-reference)

**When can two candidate angles be distinguished if the scans have different phase drifts?** In the model above, let $\eta$ be a lower bound on the modulus of the common contrast. Each polarized scan allows phase drift up to $b$ radians and additive complex error of modulus at most $\epsilon$. The corresponding bounds for the control scan are $b_0,\epsilon_0$. The drift can vary within its bound separately in each scan. Write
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
