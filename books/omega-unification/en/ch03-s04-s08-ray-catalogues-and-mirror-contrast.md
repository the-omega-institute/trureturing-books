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

For two labeled mirror catalogues in distinct oriented classes, the [one- and two-operation criterion](#mirror-ou-ray-ternary-depth-classification) gives the minimum operation count for a nonzero separation. The [finite congruence obstruction](#mirror-ou-ray-congruence-obstruction) addresses whether the separation can reach one.

`ARGUED` With only projective overlaps $P_{ab}=G_{ab}^2$, the signed Gram matrix used above needs additional information. Join labels whose overlap is nonzero. Changing a spinor representative's sign switches all adjacent edge signs, while the product around any cycle stays fixed. Choose a spanning forest and choose representatives along its trees to make all tree inner products positive. Each remaining edge sign then equals the sign of its fundamental cycle with the tree. Thus the pairwise magnitudes and these cycle signs determine the catalogue up to an overall orthogonal map and individual representative signs. For an actual catalogue of rank at most four this supplies a sufficient set of additional readings. [Chien & Waldron](https://arxiv.org/abs/1312.5393)

Pairwise projective data can genuinely miss a sign. Take three spinors with all three pairwise inner product magnitudes equal to $1/4$. The positive and negative cycle choices give Gram determinants $1-3/16+2/64$ and $1-3/16-2/64$. Both Gram matrices are positive definite and realizable in a real three-dimensional subspace, with identical projective overlaps.

If the recovered catalogue spans real four-space, one can also decide whether an orientation-preserving map identifies it with its mirror. An orthogonal map fixing each labeled ray must multiply each representative by a sign. Preservation of inner products makes that sign constant on each connected component of the nonzero-overlap graph. The component spans are mutually orthogonal. Negating a component of rank $r$ multiplies the ambient orientation by $(-1)^{r}$. Thus a component of odd rank lets an orientation-preserving map identify the mirror. If all ranks are even, one orthogonal equivalence class splits into two oriented classes. Below full rank, reflection in a direction perpendicular to the total span adjusts the orientation.

`ARGUED` On four linearly independent inputs, permuting the labeled operands sometimes suffices to detect orientation. Put $x=G_{12}G_{34},y=G_{13}G_{24},z=G_{14}G_{23}$. Under permutations the scalar $S$ in the preceding formula can take the values $x+y-z,x+z-y,y+z-x$. These three vanish together exactly when $x=y=z=0$. Thus two specified mirror catalogues admit a distinguishing test with one ternary operation and projective comparison to a catalogue ray exactly when four linearly independent inputs can be partitioned into two pairs, each with nonzero inner product. A repeated label gives $D=0$ and cannot witness the distinction in this test.

Take five native rays from §38.18, represented by $1,i,j,k,H$, where $H=(1+i+j+k)/2$. The nonzero-overlap graph joins the center $H$ to four mutually orthogonal rays. It is connected and the span has dimension four, so quaternion conjugation gives a labeled mirror in a different oriented class. No four labels can supply the two nonorthogonal pairs. Every one-operation test against a catalogue ray therefore agrees on the mirrors.

With two ternary operations form $U=[H,1,i]$ and then $V=[U,H,1]=Hi\bar H$. Compare the result projectively with $j$. Conjugation by $H$ cycles $i,j,k$, giving $V=j$ and reading one on the original catalogue. On the mirror, the same labeled program gives $\bar H(-i)H=-k$ and reads zero against the mirrored $-j$. Independent sign changes of the inputs preserve the ray at every step. Thus for this catalogue exactly two ternary operations suffice in a model that starts with catalogue preparations, uses the given heap operation, and compares the synthesized output with an original ray.

`ARGUED` Replace the central ray by any unit spinor $h=w+xi+yj+zk$, retaining the labeled rays $1,i,j,k$. The pairwise projective readings now give $w^2,x^2,y^2,z^2$. If all four are nonzero, any realization of the same data can only choose coordinate signs once the four coordinate rays are fixed. The product of the four sign changes determines the orientation of that transformation and is invariant under an overall sign change of $h$. The two oriented classes thus differ by the sign of $wxyz$. If a coordinate vanishes, its axis can be reflected while fixing the entire catalogue, placing the mirror in the same oriented class.

The same two-operation conjugation $hi\bar h$ compared projectively to $j$ gives the following readings on the original catalogue and its conjugate mirror,

$$
P_+=4(xy+wz)^2,\quad P_-=4(xy-wz)^2,\quad
P_+-P_-=16wxyz .
$$

since the $j$ component of $hi\bar h$ is $2(xy+wz)$, while for the inverse rotation it is $2(xy-wz)$. The known squared coordinates give the average prediction $4(x^2y^2+w^2z^2)$. The sign of a terminal reading's displacement from this average therefore determines the orientation. With all four coordinates nonzero, two ternary operations are necessary and sufficient. When any coordinate vanishes this catalogue has no distinct mirror class to resolve. By the arithmetic–geometric mean inequality, the full gap $|16wxyz|=1$ is attained exactly when all four coordinate magnitudes are $1/2$.

Using the orthogonal-rectangle input $h=q_\pm$ as the central ray gives gap magnitude $\sin^2a\sin^2b$, with leading term $a^2b^2$ for two short edges. With the other calibrations exact, absolute error strictly below $8|wxyz|$ suffices to separate the two specified mirrors using this single reading. At that value the midpoint becomes consistent with both.

`ARGUED` The star catalogue's labels are part of the observation. Let the four orthogonal leaf rays be $e_i$ and the nonzero hub coordinates be $h_i$. Their weights $h_i^2$ are available from projective overlap. Given a pair of mirror preparations, erasing some leaf labels permits exchanges only when the weights and all retained labels agree. An orthogonal map $T$ preserving the resulting catalogue and the hub ray is a signed permutation satisfying

$$
Te_i=\epsilon_i e_{\sigma(i)},\qquad
\epsilon_i=\delta\,h_{\sigma(i)}/h_i,\qquad
\det T=\operatorname{sgn}(\sigma).
$$

Here $Th=\delta h$ with $\delta=\pm1$. The product of the $\epsilon_i$ is one because the four coordinate ratios have product one. Conversely the formula realizes every allowed permutation by a choice of signs. The mirror catalogues therefore remain in distinct oriented classes precisely when every interchangeable equal-weight class is a singleton. For a three-leaf star, use the orthogonal complement as a fixed fourth coordinate line and the same argument applies.

For a class of $m$ previously indistinguishable equal-weight leaves, giving individual names to $m-1$ of them is both necessary and sufficient. Two unnamed equal-weight leaves still admit a transposition, which reverses orientation. At $H=(1+i+j+k)/2$ all four leaf weights equal $1/4$. At least three leaves must be identifiable to retain the mirror distinction tested by the two ternary operations. If all four weights are different, they already identify the leaves.

`MODEL` The two ternary operations above use the actually prepared hub as an operand. With externally oriented gate addresses from §38.18 one can specify a different experiment explicitly. Fix a laboratory frame and take the candidate inputs to be $h=w+xi+yj+zk$ and $\bar h$. Apply the same gate $p\mapsto Lp\bar R$ to both and compare with the laboratory scalar ray. Its projective reading is $\langle v,p\rangle^2$ with $v=\bar L R$. A coordinate ray $v$ gives identical readings. For $v=(1,\epsilon_x,\epsilon_y,\epsilon_z)/2$ the difference is $w(\epsilon_x x+\epsilon_y y+\epsilon_z z)$.

`CERT` Among the $64$ gates each of the eight half-integral rays appears as a reference $4$ times, and each of the four coordinate rays $8$ times. Thus the largest absolute gap for this calibrated scalar readout is $|w|(|x|+|y|+|z|)$. For the hub $H$ above, address $30$ implements $p\mapsto HpH$. The original candidate gives $H^3=-1$ and the mirror candidate gives $H\bar H H=H$. The projective readings are one and $1/4$, separated by $3/4$. This single-address experiment uses the same external rotors and scalar reference on both preparations. The intrinsic experiment assembles $hi\bar h$ from the actual input.

`ARGUED` The classification by a single sufficient operation is sensitive to exact orthogonality, and its precision requirement can be tracked continuously. Keep $1,i,k,H$ fixed in the five-ray example and replace the comparison leaf $j$ by $j_\theta=j\cos\theta+i\sin\theta$, with $0<\theta<\pi/4$. The only new edge between leaves is $i,j_\theta$. A matching for a one-operation mirror test must consist of this edge and an edge from $H$ to $1$ or $k$. On these quadruples $|S|=\sin\theta/2$ and $|D|=\cos\theta/2$, since the other two matching products vanish and only the $j$ component contributes to the determinant. The largest projective gap over all one-operation tests is therefore $\sin\theta\cos\theta$.

The two-operation conjugation $Hi\bar H$ compared with $j_\theta$ reads $\cos^2\theta$ on the original catalogue and zero on its conjugate mirror. Suppose each probability reading has absolute error bounded by $\delta$ with arbitrary sign. In the range

$$
\tfrac12\sin\theta\cos\theta\leq\delta<\tfrac12\cos^2\theta
$$

this nested test separates the two specified mirrors, while every one-operation catalogue comparison has overlapping error intervals. As $\theta$ decreases to zero the ratio of the optimum one-operation gap to this two-operation gap is $\tan\theta$. The allowed synthesis depth and the instrument's absolute resolution must therefore be specified together when testing observational equivalence near native orthogonality.

## D.5.3 How much separation can one extra ternary operation give? {#mirror-ou-ray-three-step-optimum}

`MODEL` Take the star catalogue with rational ray representative $h=(1+2i+3j+4k)/\sqrt{30}$ and the four coordinate rays. Each operation may take any three reproducible preparations already available, including repeated selections. Compare the final ray with an original catalogue ray. The two inputs are the catalogue and its quaternion conjugate. Count the total number of ternary operations, allowing a prepared intermediate ray to be reused in subsequent steps.

`CERT` At most two operations give a largest absolute projective gap of $32/75$. At most three raise it to $27008/28125$. One attaining program is

$$
U=[1,h,j],\qquad V=[k,h,U],\qquad W=[V,h,V],
$$

followed by comparison with $h$. Although two operations already distinguish the mirrors, the third raises the gap from about $0.427$ to about $0.960$ in this example.

To check optimality, record each available state as a pair of rays, one output of the same program on each mirror. A nonzero integer quaternion represents a ray, with common coordinate factors and the overall sign removed for exact deduplication. One operation produces $26$ new state pairs beyond the original five. Enumerating pairs of new states that can coexist after two operations gives $1051$ possibilities up to storage order. For each possibility use both states with the original catalogue and scan every triple of operands for the third operation and every terminal comparator. The numbers of distinct reachable output pairs within two and three operations are $200$ and $3364$. This enumeration retains whether two intermediates can be prepared jointly within the program budget.

## D.5.4 Joint closure of the two mirror outputs {#mirror-ou-mirror-joint-reachability}

`ARGUED` Allow reproducible exact inputs and any finite number of ternary operations. The joint closure of the outputs on both mirrors can then be determined. Based at the scalar ray, spinor rays form the rotation group $SO(3)$ with product and inverse realized by $[X,1,Y]$ and $[1,X,1]$. Regard the hub $h=\cos\theta+n\sin\theta$ as a spatial rotation $R$ of angle $2\theta$ about unit axis $n$. Suppose all three coordinates of $n$ are nonzero and $\theta/\pi$ is irrational. The group of output pairs attainable by the same program on the two mirrors has closure equal to the whole of $SO(3)\times SO(3)$.

Indeed, the seeds include pairs of identical coordinate half-turns and the hub pair $(R,R^{-1})$. Integer powers of the latter are dense in a one-parameter subgroup, so the Lie algebra of the closure contains an anti-diagonal direction. Under the usual identification of infinitesimal rotations with vectors one has

$$
(n,-n),\qquad
[(u,-u),(v,-v)]=(u\times v,u\times v)
$$

where the second expression gives diagonal directions from anti-diagonal brackets. Conjugating the first pair simultaneously by the coordinate half-turns negates any two coordinates of $n$. Since its three coordinates are nonzero, these vectors span three-space. This gives the full anti-diagonal subspace, and its brackets give the full diagonal algebra. Together they span the six-dimensional Lie algebra of the product. Connectedness of the product gives the claimed closure by the closed subgroup theorem. [MIT 18.755](https://live.ocw.mit.edu/courses/18-755-lie-groups-and-lie-algebras-ii-spring-2024/mit18_755_s24_lec_full.pdf)

For $h=(1+2i+3j+4k)/\sqrt{30}$ one has $2\cos(2\theta)=-28/15$. If $\theta/\pi$ were rational, this rational algebraic integer would have to be an integer, proving irrationality in this example. For each positive tolerance there is a finite program with outputs close to the scalar ray and to the $i$ ray, respectively. Its projective gap against the scalar reference approaches one. The required operation count and the existence of exact unit contrast require further analysis.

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

**Does a change of observation slice separate two prime-power echoes at the same setting?** `MODEL` In the equal superposition of the histories $|0,1\rangle$ and $|2,2\rangle$, use delay $s$ on the first probe and $t$ on the second. Their phase difference is $s\Gamma_0+t\Gamma_1-(s+t)\Gamma_2$. Use the two earlier unit-visibility preparations whose three pair rates are $1/4$ and whose all-shared fractions are respectively $1/4$ and zero. Let $P_+,P_0$ be their joint projection probabilities. Put $x=M(s)$, $y=M(t)$, $z=M(s+t)$ for the centered width-one signed Poisson law. Independent draws between partition blocks give
$$
 A(s,t)=8(P_+-P_0)=1-x^2-y^2-z^2+2xyz.
$$
Indeed the five partition contrasts are $1,z^2,y^2,x^2,xyz$ in the order (all, only $01$, only $02$, only $12$, independent). The same expression is the Gram determinant of $1,e^{is\Gamma},e^{i(s+t)\Gamma}$ in the spectral probability space. [Same-trial joint projection](#mirror-native-three-mode-joint-phase)

`ARGUED` Take the complete spectrum and put $r=\log2$, $a=M(r)$, $b=M(2r)$, $J_2=\log2/(\sqrt2 Z)$ and $J_4=\log2/(2Z)$. Let $D_+$ and $D_-$ be the right-minus-left slope jumps at $u=0$ along $(s,t)=(r+u,r+u)$ and $(r+u,r-u)$. Reversing the direction of a scalar argument preserves its slope-jump sign. The two terms from lag $r$ therefore agree on the two slices. The sum $s+t$ crosses $\log4$ at speed two on the first slice and stays fixed on the second. This gives
$$
 D_-=-4a(1-b)J_2,\qquad D_+-D_-=4(a^2-b)J_4.
$$
Enclose the first $10142$ zero pairs at $r,2r$ and bound the omitted numerator at each delay by $0.04614-Z_{10142}$ as in the earlier prime-power calculation. This yields $-0.38255<a<-0.36856$, $-0.05208<b<-0.04003$ and $5.28<D_+-D_-<6.00$. The subtraction isolates the response of the combined delay even while both individual delays encounter the first prime. [Tabulated heights and tail enclosure](#mirror-native-paired-heights-at-log-four)

<a id="mirror-native-prime-four-square-readout"></a>

**Can finite delay settings detect the isolated echo?** `CERT` Use the [two-delay probability contrast](#mirror-native-two-delay-prime-four) at $r=\log2$. Put $r_\pm=r\pm h$ and measure
$$
 R_h=\frac{A(r_+,r_+)+A(r_-,r_-)-2A(r_+,r_-)}{h}.
$$
Symmetry combines two opposite corners into one setting. The resulting mixed difference cancels each term that depends on only one of the two delays. At $h=1/20000$, measure both preparations at all three settings with absolute error at most $10^{-6}$ in each of the six probabilities. The measured $R_h$ exceeds $3$ for the full Poisson spectrum and is below $3$ when only the first two conjugate pairs are retained and renormalized. This comparison assumes the indicated phase settings and unit visibility.

To bound the finite-step error, use $a_\pm=M(r_\pm)$, $a=M(r)$, $b=M(2r)$ and $e_\pm=M(2r\pm2h)-b$. Direct expansion gives
$$
 hR_h=2(a^2-b)(e_++e_-)+2b(a_+-a_-)^2
 -(e_+^2+e_-^2)+2\sum_{\sigma=\pm}(a_\sigma^2-a^2)e_\sigma.
$$
For the full spectrum on the relevant arcs on either side of $r,2r$, the explicit formula gives $|M''|<100$. Indeed, away from the atoms and within $[0.58,1.51]$, its bound is $(Z+2\cosh(1.51/2)+(1-e^{-1.16})^{-1})/Z$. A one-sided secant of length $0.1$ taken away from the nearby atom stays in the same smooth interval and gives $|M'|\le2/0.1+100(0.1)/2=25$. Thus $|a_\pm-a|\le25h$, $|e_\pm|\le50h$ and $|(e_++e_-)-2hJ_4|\le100(2h)^2$. With $|a^2-b|<0.21$ and $|b|<0.053$, substitution in the expansion gives $|R_h-4(a^2-b)J_4|<16000h$. Using $A=8(P_+-P_0)$, the raw probability errors add at most $64\times10^{-6}/h=1.28$. Hence the measured full-spectrum result exceeds $5.28-0.8-1.28=3.20$.

For a cutoff at the second positive height $\gamma_2<22$, $|M'|\le22$ and $|M''|\le22^2$ everywhere. Differentiating the Gram polynomial gives $|\partial_s\partial_t A|\le12\cdot22^2$. Its integral over the square is $hR_h$, so the measured finite-spectrum result has magnitude at most $48\cdot22^2 h+1.28<2.45$. Higher cutoffs need their own finite-step bound. [First positive ordinates and precision](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

<a id="mirror-native-fixed-budget-sharing"></a>

**Which shared labels can be read at a fixed total delay?** `MODEL` Give the two distinguishable probes in the histories $|0,1\rangle$, $|2,2\rangle$ positive delays $s,t$ with $s+t=L=\log2$. Let $p_A,p_{01},p_{02},p_{12},p_I$ be the five partition probabilities (all labels shared, just the indicated pair shared, or all drawn independently). Use the same mixture for every setting, independent draws between partition blocks and unit visibility. With $M$ the centered width-one signed Poisson characteristic function, put $x=M(s)$, $y=M(t)$, $z=M(L)$. The return probability gives the contrast
$$
 C(s,t)=2P(s,t)-1=p_A+z^2p_{01}+y^2p_{02}+x^2p_{12}+zxy\,p_I.
$$
Swapping the two delays gives $C(s,t)-C(t,s)=(y^2-x^2)(p_{02}-p_{12})$. At $s=L/128$ the coefficient lies between $-0.502$ and $-0.466$. Thus errors of at most $\eta$ in each of the two probabilities change the inferred difference of fractions by at most $8.59\eta$ for calibrated spectral coefficients. The common budget refers to the sum of phase delays with equal gains on the two probes. [Two-probe histories and partition contrasts](#mirror-native-two-delay-prime-four)

`CERT` Four settings recover the complete mixture. Take $s=kL/128$ in the order $k=1,127,4,16$ and let $R$ have rows $(1,y_k^2,x_k^2,x_ky_k)$. Solve $R(\alpha,\beta,\chi,\omega)^\top=(C_k)_k$. Then $p_{02}=\beta$, $p_{12}=\chi$, $p_I=\omega/z$, $p_{01}=(1-\alpha-\beta-\chi-\omega/z)/(1-z^2)$ and $p_A=\alpha-z^2p_{01}$. Four is minimal for fixed scalar probability settings of this mixture. Each gives an affine functional on its four-dimensional simplex, and a nonzero kernel direction through the interior gives indistinguishable preparations.

For a reproducible rank check put $u_k=(y_k^2+x_k^2)/2$, $v_k=x_ky_k$ and $d_1=y_1^2-x_1^2$. The determinant is $-2d_1$ times the oriented two-dimensional determinant of the differences of $(u_4,v_4),(u_{16},v_{16})$ from $(u_1,v_1)$. Evaluate the same oriented area with cyclic choices of the base point and intersect the enclosures. Use interval cosines at the first $10142$ positive ordinates with radius $3\cdot10^{-9}$ and weights $2/(1+\gamma^2)$. Their weight sum $Z_H$ and the upper bound $Z<0.04614$ enclose the absolute omitted numerator by $0.04614-Z_H$. Division by $Z\in[Z_H,0.04614]$ gives $-0.383<z<-0.368$ and $-0.0161<\det R<-0.0037$ for the full spectrum. [Paired heights, normalization and tail bound](#mirror-native-paired-heights-at-log-four)

<a id="mirror-native-fixed-budget-visibility"></a>

**Can the same total delay calibrate an unknown visibility?** `MODEL` Suppose a common visibility $0<V\le1$ multiplies every contrast, so $C_{\rm obs}=2P_{\rm obs}-1=VC$. Write $q_\pi=Vp_\pi$. Applying the four-setting inversion to the observed contrasts gives $q_{02},q_{12},q_I$ and $\alpha=q_A+z^2q_{01}$. With $K=q_{02}+q_{12}+q_I$, the complete set of compatible visibilities for feasible data is
$$
 V\in[K+\alpha,\ K+\alpha/z^2]\cap(0,1].
$$
Indeed $0\le q_{01}\le\alpha/z^2$, $q_A=\alpha-z^2q_{01}$ and $V=K+\alpha+(1-z^2)q_{01}$. Every such choice gives the same contrast at *every* split of $L$ using the original histories. For example, an all-shared preparation of visibility $z^2$ and a preparation sharing only $01$ at visibility one both give $C_{\rm obs}=z^2$. [Fixed-budget readouts](#mirror-native-fixed-budget-sharing)

`CERT` Keep the source labels and their joint law fixed. At $s=127L/128$, $t=L/128$, switch the addressed histories from $|0,1\rangle,|2,2\rangle$ to $|0,2\rangle,|1,1\rangle$, using the same detector visibility. The phase difference now reads $s\Gamma_0+t\Gamma_2-L\Gamma_1$. The roles of the coefficients for $01$ and $02$ exchange. Subtracting the already measured contrast at this split gives
$$
 C'_{\rm obs}-C_{\rm obs}=(q_{01}-q_{02})\bigl(M(L/128)^2-z^2\bigr).
$$
The preceding interval calculation gives $0.7702<M(L/128)<0.7866$ and $|z|<0.383$, so the coefficient exceeds $0.44$. If each probability has absolute error at most $\eta$, the inferred difference $q_{01}-q_{02}$ has error at most $4\eta/0.44$ with calibrated spectral coefficients. This fifth setting recovers $q_{01}$, then $q_A$, $V=\sum q_\pi$ and $p_\pi=q_\pi/V$. Five settings are minimal for fixed scalar probabilities in this common-visibility model. The feasible $q_\pi$ have a five-dimensional interior and each contrast is linear in them. At $V=0$ every observed probability is $1/2$. A separate unknown visibility for the permuted histories would introduce another parameter.

<a id="mirror-native-unordered-delay-splits"></a>

**How often must the clock split change if the source labels can be addressed in any order?** `MODEL` Keep $L=\log2$ fixed. Count an unordered pair $\{s,t\}$ as one split. Changing the labels addressed by the histories leaves the source law fixed. Write $w=(z^2,y^2,x^2)$ for the three pair coefficients, $h=zxy$ and $\bar w=(w_1+w_2+w_3)/3$. At each split a permutation of the labels permutes only the entries of $w$. Write the visible pair weights as $q_{\rm pair}=S(1,1,1)/3+r$ with $\sum_i r_i=0$. Then all readings at this split consist of the same scalar $\mu=q_A+\bar w S+h q_I$ plus known linear functionals of the same two unknown coordinates in $r$. Consequently all readings at $m$ unordered splits have rank at most $m+2$, even when all six permutations are measured. The interior has dimension four at known positive visibility and five at unknown common visibility. Thus at least two or three distinct splits, respectively, are necessary.

`CERT` Both minima can be attained together with the minimum count of probabilities. For known visibility divide it out and use $q=p$. At $s=L/128$, measure the three cyclic permutations and subtract their mean. This determines $r$ because the cyclic coefficient matrix on the plane $\sum r_i=0$ has determinant $\tfrac12\sum_{i<j}(w_i-w_j)^2>0.208$ (choose the cyclic order giving a circulant matrix). At $s=16L/128$ a single reading suffices. Subtract its now known contribution from $r$ to obtain the second $\mu$. At both splits $p_A=1-S-p_I$ gives
$$
 \mu-1=(\bar w-1)S+(h-1)p_I.
$$
The full-spectrum intervals from the four-setting experiment enclose the determinant of these two rows, in the indicated order, between $-0.155$ and $-0.124$. This recovers every fraction from four probabilities at two unordered splits. For unknown visibility the five-setting construction already uses just the three splits represented by $s/L=1/128,4/128,16/128$. [Four-setting spectral bounds](#mirror-native-fixed-budget-sharing) · [Fifth visibility setting](#mirror-native-fixed-budget-visibility)

<a id="mirror-native-cutoff-mixture-collision"></a>

**Can the four fixed-budget probabilities distinguish a change in spectral cutoff from a change in sharing?** `CERT` Use unit visibility and the four delay splits $s=kL/128$ with $L=\log2$ and $k=1,127,4,16$. On retaining the first $n$ signed zero pairs, normalize their weights anew and denote the three cosine means at $s,L-s,L$ by $x,y,z$. Let $B_n$ have a first row of five ones and four contrast rows $(1,z^2,y^2,x^2,zxy)$. For the seven- and eight-pair cutoffs, both matrices have full rank. Nevertheless the seven-pair preparation $p=(1,1,1,1,1)^\top/5$ and the eight-pair preparation $p'=B_8^{-1}B_7p$ give exactly the same four probabilities. In the order (all, $01$, $02$, $12$, independent), the entries of $p'$ lie respectively within $0.00002$ of $0.17775,0.27632,0.24903,0.24903,0.04787$. They are all positive, and the first row gives their exact sum of one. [Fixed-budget partition contrasts](#mirror-native-fixed-budget-sharing)

To reproduce the certificate, give each of the first eight tabulated heights radius $3\cdot10^{-9}$ and weight $2/(1+\gamma^2)$. At each delay divide the weighted cosine sum by the matching partial weight sum. Interval determinant expansion gives $-0.0059570<\det B_7<-0.0059568$ and $-0.010345<\det B_8<-0.010344$. Replacing column $j$ of $B_8$ by $B_7p$ and dividing its determinant by $\det B_8$ encloses each entry of $p'$. For an instrument known to use one of these two cutoffs, add one pure $01$ reference preparation at either original split. Its return probability $(1+z^2)/2$ lies between $0.66381$ and $0.66382$ for seven pairs, and between $0.64608$ and $0.64609$ for eight. A threshold of $0.655$ identifies the cutoff with probability-estimation error at most $0.008$ and lets one select the corresponding inverse. Four-dimensional rank controls recovery after calibration. The exact collision concerns this particular four-reading design. [Tabulated positive ordinates and accuracy](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

<a id="mirror-native-cutoff-swap-calibration"></a>

**Which asymmetry survives an unknown cutoff and unknown visibility?** `MODEL` Keep the same nonempty signed-height prefix, or the full spectrum, and the same positive visibility $V$ across both preparations. Put $s=(\log2)/128$, $t=127s$. From the measured contrasts $2P-1$ form the difference $D$ between the settings $(s,t)$ and $(t,s)$. On the unknown mixture it equals $Vd_n a$, where $a=p_{02}-p_{12}$ and $d_n=M_n(t)^2-M_n(s)^2$. On a second preparation known to share only $02$, the corresponding difference is $D_{\rm ref}=Vd_n$. Thus $D/D_{\rm ref}=a$. The same two clock settings and four probabilities suffice for this directional fraction difference, even when the height prefix and the common visibility are both hidden. [Fixed-budget swap law](#mirror-native-fixed-budget-sharing)

`CERT` The first signed pair gives $-0.079310<d_1<-0.079308$. All prefixes of two or more pairs, and the full spectrum, give $-0.747<d_n<-0.419$. To check the range, enclose each of the first $10142$ tabulated positive ordinates within $3\cdot10^{-9}$. Accumulate both weighted cosine numerators and the common denominator after each pair. The smallest lower endpoint and greatest upper endpoint for $2\le n\le10142$ exceed $-0.746326$ and fall below $-0.419875$, respectively. For every longer prefix use the same omitted-weight allowance $0.04614-\inf Z_{10142}$ in both numerators and a denominator between $\inf Z_{10142}$ and $0.04614$. This encloses $d_n$ between $-0.502$ and $-0.466$. The sign of $D$ therefore already determines the opposite sign of $a$ at every allowed cutoff. [Full-spectrum and tail calibration](#mirror-native-paired-heights-at-log-four)

If every probability estimate has absolute error at most $\eta$, each contrast difference has error at most $4\eta$. For $V|d_n|>4\eta$ the ratio of the measured differences then has absolute error at most $8\eta/(V|d_n|-4\eta)$, using $|a|\le1$. One can use the observed $|\widehat D_{\rm ref}|$ directly as the denominator in the error bound $8\eta/|\widehat D_{\rm ref}|$ whenever it is nonzero. This last certificate uses only the observed reference and the stated probability error.

<a id="mirror-native-adjacent-cutoff-resolution"></a>

**How expensive is it to resolve two adjacent high cutoffs?** `MODEL` Keep the partition probabilities $p_\pi$ fixed. Compare the first $n$ signed height pairs with the first $n+1$, writing $\tau=w_{n+1}/Z_{n+1}$ for the weight of the added pair in the longer prefix. Suppose its ordinate is new. Under a partition $\pi$ with $b_\pi$ independent blocks, the longer-prefix law on triplets having only old heights is exactly $(1-\tau)^{b_\pi}$ times the shorter-prefix law for that partition. The longer law on the old support is therefore pointwise dominated by the shorter law, also after mixing. Its missing mass equals the probability of seeing a new height. The total variation distance of the entire signed triplets is exactly
$$
 \delta=\sum_\pi p_\pi\bigl(1-(1-\tau)^{b_\pi}\bigr),\qquad
 b_A=1,\quad b_{01}=b_{02}=b_{12}=2,\quad b_I=3.
$$
Every fixed-budget phase readout of these triplets changes its click probability by at most $\delta\le 1-(1-\tau)^3$. The bound also follows by coupling without any distinct-height assumption. As $\gamma_{n+1}$ grows, $\tau\to0$, so no fixed positive probability tolerance separates every pair of adjacent cutoffs, even with the partition law known. [Calibration with a bounded choice of cutoffs](#mirror-native-cutoff-mixture-collision)

`CERT` For $m$ independent trials and equal prior probabilities for the two cutoffs, the optimal error with access to the signed triplets is $(1-\delta)^m/2$. Indeed the product longer law is dominated on all-old records, and seeing any new ordinate identifies the longer prefix. Postprocessing into phase readings preserves this lower bound on error. Compare $n=10141$ and $n+1=10142$. Enclosing each tabulated height to $3\cdot10^{-9}$ and normalizing the pair weights $2/(1+\gamma^2)$ gives $4.36120743\cdot10^{-7}<\tau<4.36120744\cdot10^{-7}$. Three independent labels maximize $\delta$. In that case the minimum number of complete triplets for a mean error of at most $5\%$ is $\lceil\log(0.1)/(3\log(1-\tau))\rceil=1{,}759{,}899$. Every three-label phase experiment in this sampling model needs at least this many independent trials for these two cutoffs. [Tabulated heights and precision](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

<a id="mirror-native-randomized-cutoff-drift"></a>

**Can a drifting detector distinguish the seven- and eight-pair cutoffs?** `MODEL` Prepare only the partition $12$ and keep $s+t=L=\log2$ in each trial. Its ideal contrast is $M_n(s)^2$ for cutoff $n$. Choose between settings $s_+=483L/512$ and $s_-=100L/512$ by an independent fair sign $B$ on each trial. Allow either realized first delay to differ from its nominal setting by up to $0.0002$, with the second delay completing the same total. On these two bands the contrast difference $d_n=M_n(s_++e_+)^2-M_n(s_-+e_-)^2$ is bounded by
$$
 -0.04012<d_7<-0.03010,\qquad 0.03008<d_8<0.03952 .
$$
For verification give each of the first eight tabulated positive heights radius $3\cdot10^{-9}$. At each band evaluate interval cosines, average them with normalized weights $2/(1+\gamma^2)$ for the chosen prefix, and then square. The two errors $e_\pm$ may vary independently within their bands. [Seven- and eight-pair calibration](#mirror-native-cutoff-mixture-collision) · [Zero-table precision](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

Let a click be $X\in\{0,1\}$. Conditional on the past, allow a common additive contrast offset $b_j$ and common positive visibility $V_j$ to drift between trials. Both must be chosen before the fair setting, and the two conditional click probabilities must lie in $[0,1]$. Thus the conditional contrast at the realized setting is $b_j+V_j M_n(s)^2$. Score $Y_j=B_j(2X_j-1)$. Conditional averaging over the two possible settings cancels $b_j$ and yields a mean at most $-0.015V_j$ for seven pairs and at least $0.015V_j$ for eight. Random jitter within the stated bands obeys the same inequalities. A baseline allowed to follow the chosen address could cancel its entire contrast by setting $b_{j,B}=-V_jM_n(s)^2$ at zero jitter, producing a fair click at either cutoff.

`ARGUED` For a fixed $N$ use the sign of $\sum_jY_j$, with positive sign indicating eight pairs. If $\sum_{j\le N}V_j\ge vN$ almost surely for known $v>0$, the wrong-decision probability under either cutoff is at most $\exp(-N(0.015v)^2/2)$, including a tie in the error bound. Indeed a $[-1,1]$ score centered by its conditional mean satisfies the conditional Hoeffding exponential-moment bound $\exp(\lambda^2/2)$. Iteration and exponential Markov with $\lambda=0.015v$ give the stated one-sided probability. At $v=0.8$, $41{,}608$ trials suffice for a $5\%$ error bound under either cutoff.

<a id="mirror-native-sequential-cutoff-stopping"></a>

**When can the randomized cutoff test stop early?** `ARGUED` Suppose now that each trial has visibility $V_j\ge v>0$, with the same predictable-offset and delay-error conditions. Write $a=0.015v$, $r=(1+a)/(1-a)$ and $S_k=\sum_{j=1}^kY_j$. Start at zero and stop upon reaching either $+A$ (eight pairs) or $-A$ (seven pairs), for a positive integer $A$. Under either cutoff the mean stopping time is at most $A/a$, and the probability of choosing the wrong cutoff is at most $1/(1+r^A)$. [Randomized settings and score](#mirror-native-randomized-cutoff-drift)

To see this, take the signed score $W_k=S_k$ under eight pairs and $W_k=-S_k$ under seven. Each increment equals $+1$ or $-1$ and its conditional mean is at least $a$. If $\tau$ is the stopping time, summing the conditional drift through $\tau\wedge k$ gives $a\,\mathbb E(\tau\wedge k)\le\mathbb E W_{\tau\wedge k}\le A$. Passing to the limit proves the mean bound and almost sure termination. The conditional probability of a $+1$ step of $W$ is at least $(1+a)/2$, so $r^{-W_k}$ is a supermartingale. Its stopped values are bounded by $r^A$. If $q$ denotes the wrong-exit probability, taking the limit gives $qr^A+(1-q)r^{-A}\le1$, as claimed.

With $v=0.8$ one has $a=3/250$ and $r=253/247$. Choosing $A=123$ bounds the error by $0.049636$ and the expected number of trials by $10{,}250$. The trial count is random. These guarantees use the visibility floor at every trial so that measurements taken before stopping have the required conditional drift.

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

**How far off the direct line could the outward clock have travelled if only its reunion reading is known?** `MODEL` In the [three-event rational equatorial budget](#mirror-s-arc-rational-equatorial-budget), each leg lasts $D=T/2$ in the laboratory. The outward displacement along the axis is $rcD$, and the return leg ends at the origin. Take $0<r<1$, put $q=\sqrt{1-r^2}$, and let $BT$ be the reunion clock reading, with $0\le B\le q$. Allow piecewise causal motion, ideal turns and at least one transverse dimension. At outward time $uD$, $0<u<1$, let $ycD$ be the distance from the endpoint axis. The axial position at that instant is free.

`ARGUED` Write $p=\max(2B-q,0)$, $a=\sqrt{r^2+p^2}$ and $v=\min(u,1-u)$. The greatest attainable transverse distance is given by

$$
 y_{\max}(u)=
 \begin{cases}
 v, & a^2\le |1-2u|,\\[2pt]
 \dfrac{\sqrt{(1-a^2)\,[a^2-(1-2u)^2]}}{2a}, & a^2>|1-2u|.
 \end{cases}
$$

The return leg can contribute at most $qD$ proper time, so the outward leg must contribute at least $pD$. For a sample at transverse distance $y$, put $s_1=\sqrt{u^2-y^2}$ and $s_2=\sqrt{(1-u)^2-y^2}$. Write the two axial displacements in units of $cD$ as $x_1,x_2$, with sum $r$. The largest proper time in each segment is achieved by uniform straight motion and equals $D\sqrt{s_i^2-x_i^2}$. The two vectors $(x_i,\sqrt{s_i^2-x_i^2})$ have lengths $s_i$. Their triangle inequality bounds the outward proper time by $D\sqrt{(s_1+s_2)^2-r^2}$. Choosing $x_i=rs_i/(s_1+s_2)$ aligns the vectors and attains the bound. Thus $y$ is feasible exactly when $0\le y\le v$ and $s_1+s_2\ge a$. Every smaller nonnegative clock reading down to zero is attainable with these events fixed. On each straight segment, add opposite velocity increments perpendicular to the segment on two equal subintervals. This preserves the mean velocity and raises the common speed continuously from the direct speed to the speed of light.

The sum $s_1+s_2$ decreases with $y$ and equals $\sqrt{|1-2u|}$ at $y=v$. If this is below $a$, solving $s_1+s_2=a$ gives the second branch. Attaining the first branch requires lightlike motion in the shorter sampling interval. On the second branch with $p=0$, both outward segments are lightlike at the bound. For strictly timelike clocks at positive readings these boundary values are suprema. Zero proper time represents a piecewise lightlike limit. In particular, at laboratory time $T/4$ the bound reduces to $y_{\max}=\tfrac12\sqrt{q^2-p^2}$. For rational extent $\nu=1/3$ we have $r=3/5$ and $q=4/5$. A reunion reading of $3T/5$ allows at most $(\sqrt3/5)cD$ off axis at that instant, attained by an ideal polygonal route. At $4T/5$ the bound vanishes at every outward time. An endpoint clock and one time-stamped position reading can thus check one another.

<a id="mirror-sixbeat-minimal-quantum-memory"></a>

**Can a qubit in arbitrary orientations carry more six-beat schedule information than one intermediate classical bit?** `MODEL` Use the [four rows of intermediate records](#mirror-sixbeat-one-bit-memory). Once the same ideal projections have produced two classical outcomes, prepare a memory state $\rho_j$ for $j=00,01,10,11$. The encoding rule is common to both schedules. During the final segment the memory and route system evolve independently. At the endpoint allow any joint measurement of the memory and the four route modes. The receiver obtains the encoded memory with no side record or preshared entanglement.

`ARGUED` For $h=\sqrt{11}/1331$, the trace distance of the two outputs divided by $h$ is

$$
 \|80\rho_{00}-10\rho_{01}-10\rho_{10}+10\rho_{11}\|_1+35\|\rho_{00}-\rho_{11}\|_1 .
$$

In the angular basis of each terminal plane the difference has two identical off-diagonal blocks and zero diagonal blocks. Taking half the trace norm leaves the trace norm of one block. The objective is convex in the memory states, so some maximizing encoding uses pure states. For a two-dimensional memory, let $u,v$ be the unit Bloch vectors of $\rho_{00},\rho_{11}$ and set $x=|u-v|$. The trace norm of $(sI+w\cdot\sigma)/2$ is $\max(|s|,|w|)$. Taking both remaining vectors opposite to $80u+10v$ maximizes the first norm. The resulting sum is

$$
 20+\sqrt{8100-800x^2}+35x,\qquad 0\le x\le2 .
$$

The derivative is at least $35-1600/70>0$, so the maximum is $160$ at $u=-v$. This optimum assigns a distinct state to $00$ and one orthogonal state to the other three labels. Even with a joint final measurement, a two-dimensional memory has optimal single-trial success probability $(1+160h)/2$. Three orthogonal memory states for $00$, $11$ and $\{01,10\}$ attain the full-history distance $180h$. In this record-then-encode experiment, the least Hilbert-space dimension preserving all schedule discrimination is precisely three.

<a id="mirror-sixbeat-loss-reveals-qubit-advantage"></a>

**If the terminal device frequently misses outside signals, do one classical bit and a qubit still perform equally well?** `MODEL` In the [six-beat record-then-encode experiment](#mirror-sixbeat-minimal-quantum-memory), transmit every inside signal and independently transmit an outside signal with probability $k$. Count every lost signal as a common erasure flag. Each intermediate history assigns the same outside probability under both schedules, so the flag cancels in the difference even when read together with the memory. Every trial enters the statistics. Put $h=\sqrt{11}/1331$.

`ARGUED` The optimal binary classical trace distance in units of $h$ is $\max(110,90+70k)$. Putting $00,11$ in one group cancels the outside term. Grouping by the sign of the inside term attains $110$. Separating those labels yields outside contribution $70k$ and inside contribution at most $90$, attained by isolating $00$. For a qubit, let $x$ be the distance between the Bloch vectors for $00,11$. The outside contribution acquires a factor $k$, so the objective becomes $20+\sqrt{8100-800x^2}+35kx$. For $k\ge32/49$ the maximum remains at $x=2$. For $k<32/49$, substituting $z=\sqrt{800}\,x$ reduces the maximum to that of a linear functional on the circle of radius $90$, giving

$$
 \frac{D_{\rm qubit}(k)}{h}=
 \begin{cases}
 20+90\sqrt{1+1225k^2/800},&0\le k<32/49,\\
 90+70k,&32/49\le k\le1.
 \end{cases}
$$

The advantage is strict exactly for $0<k<32/49$, where the optimal $x$ lies in the interior. At $k=2/7$ the two optimal classical partitions tie at $110h$. A qubit gives $(20+135/\sqrt2)h$, with equal-prior success probability equal to one half of one plus the trace distance. Outside transmission therefore controls which parts of the intermediate record the final measurement can use.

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

**Which observations can tell one random hexagram gate from two independent ones?** `MODEL` In the [bilateral instructions of §38.18](#mirror-native-luders-gate-process-test), draw the two rotors $L,R$ independently and uniformly from $T=\{(1+\sigma_1 i+\sigma_2 j+\sigma_3 k)/2:\sigma_i=\pm1\}$. One instruction implements $U_{L,R}(x)=Lx\bar R$. Give equal priors to one instruction and a composition of two independent instructions. Prepare any input on the four complexified quaternion modes, with any reference. First, use one sampled complete word once and discard its address record.

`ARGUED` Both samplers induce the same channel $\rho\mapsto I_4\operatorname{tr}(\rho)/4$. Let $e_a$ range over $1,i,j,k$. The sixteen $U_{e_a,e_b}$ are an orthonormal matrix basis under $\operatorname{tr}(V^\dagger W)/4$. On a maximally entangled probe the Choi vector of a gate therefore has coordinates $L\otimes R$ in this basis. Independent signs give $\mathbb E[LL^{\mathsf T}]=I_4/4$, and likewise on the right. The Choi state is $I_{16}/16$, giving the completely depolarizing channel. Drawing an independent second gate composes that channel with itself.

If the observer receives the exact compiled rotation, the two distributions have total variation $27/32$. On one side the real part of a two-rotor product is $(1-\sum_i\sigma_i\tau_i)/4$. It takes values $-1/2,0,1/2,1$ with probabilities $1/8,3/8,3/8,1/8$. For the rotation to belong to the original $64$ gates, the two real parts must both be $1/2$ or both be $-1/2$, giving probability $(3/8)^2+(1/8)^2=5/32$. Each specific rotation has probability at most $1/64$ under the two-step sampler since fixing the first instruction and the product determines the second instruction. Total variation thus equals the two-step probability outside the one-step support. If the record identifies rotations differing by an overall sign, both real parts need only have magnitude $1/2$, an event of probability $1/4$. The same argument gives total variation $3/4$. A compiler record, a projective rotation record and a single process measurement thus give different operational meanings to equivalence.

<a id="mirror-native-one-two-fixed-word-two-probes"></a>

**Can two uses of the same hidden word reveal how many instructions it contains?** `MODEL` Use the two preparations from the [one- and two-instruction sampler](#mirror-native-one-two-random-channel). In each trial select a word length and draw one complete word, then apply it separately to two independently prepared four-level maximally entangled probes. Withhold the address record and allow the receiver any joint terminal measurement. Both probes in a trial share the same sampled word.

`ARGUED` The Choi coordinates are $L\otimes R$. Regrouping the two left copies and the two right copies gives the joint output density operator under each hypothesis as $\Sigma_j\otimes\Sigma_j$. Here $\Sigma_j$ is the one-sided average $\mathbb E[|q\otimes q\rangle\langle q\otimes q|]$ for two uses of rotor ray $q$. One instruction gives eight equally likely half-integral rays. Among the $64$ equiprobable ordered one-sided products, each half-integral ray occurs four times and each coordinate ray eight times. Quaternion multiplication and rotational symmetry of the three imaginary axes give the counts. Half the products have real part of magnitude $1/2$ and occupy the eight half-integral rays equally. Eight products have real part of magnitude one, and the remaining twenty-four split equally among the three imaginary axes.

Put $D=(\sum_{i=0}^3|ii\rangle)/2$. Split the symmetric subspace into the span of $D$, the six symmetric off-diagonal directions and the three diagonal directions orthogonal to $D$. Expanding $q\otimes q$ for half-integral rotors, distinct nonconstant sign monomials have zero averaged product. For the coordinate distribution simply average the four projectors onto $|ii\rangle$. This gives the eigenvalue on each direction in the table.

| Subspace | Dimension | One instruction $\Sigma_1$ | Two instructions $\Sigma_2$ |
| --- | ---: | ---: | ---: |
| Span of $D$ | $1$ | $1/4$ | $1/4$ |
| Symmetric off-diagonal | $6$ | $1/8$ | $1/16$ |
| Traceless diagonal | $3$ | $0$ | $1/8$ |

Both hypotheses give zero weight to the antisymmetric subspace. On the support of $\Sigma_1\otimes\Sigma_1$, each of its weights is at least the corresponding weight under $\Sigma_2\otimes\Sigma_2$. The two-instruction probability of staying in the one-instruction support on one side is $5/8$. Thus the trace distance between the complete outputs is $1-(5/8)^2=39/64$. Declare two instructions if either side clicks in its traceless diagonal subspace, and one otherwise. On these two fixed probes with equal priors, the optimal single-trial success is $103/128$, about $80.47\%$. Redrawing a complete word afresh for each probe sends the two inputs independently through the completely depolarizing channel and gives identical outputs again.

<a id="mirror-native-optimal-two-query-word-length"></a>

**Can a joint choice of the two inputs extract all the information about the hidden word length?** `MODEL` Reuse the [same sampled word twice](#mirror-native-one-two-fixed-word-two-probes) and assign equal priors to the two lengths. The four complexified quaternion modes can be represented by complex two-by-two matrices acted on by $X\mapsto LXR^\dagger$. Vectorization gives a spin-$1/2$ unitary factor on the left and a conjugate spin factor on the right. Write $C$ for the four coordinate quaternion rays and $T$ for the eight half-integral rays.

`ARGUED` On the two left spins from the two uses, select the symmetric three-dimensional subspace and maximally entangle it with a three-dimensional reference. Prepare the right spins and their reference the same way. For two rotors on one side, let $t$ be the real part of their relative rotor. The normalized trace of its symmetric-square representation is $(4t^2-1)/3$. Indeed, its spin eigenvalues are $e^{\pm i\theta}$ with $t=\cos\theta$, so its symmetric-square eigenvalues are $e^{2i\theta},1,e^{-2i\theta}$. A relative rotor between $C$ and $T$ has real part of magnitude $1/2$. The corresponding probe outputs have zero overlap. Their spans are orthogonal, so each side can resolve the coordinate and half-integral classes.

One instruction always gives $(T,T)$. Two instructions put each side in $T$ independently with probability $1/2$, giving $(T,T)$ on just $1/4$ of trials. Declaring one instruction on $(T,T)$ and two otherwise gives equal-prior success $7/8$. This attains the [projective rotation record bound](#mirror-native-one-two-random-channel). The rotation laws have total variation $3/4$, and conditional on a rotation all ordinary channel-query statistics depend only on that rotation. Thus further uses cannot improve on $(1+3/4)/2$. One use gives optimal success $1/2$, and two uses with triplet references recover all available word-length information.

<a id="mirror-native-three-uses-projective-rotation"></a>

**How many uses are needed to identify the entire projective rotation implemented by a hidden word?** `MODEL` In the [shared-word experiment](#mirror-native-one-two-random-channel), allow any rotation generated by the §38.18 instructions. Every use accesses the same ordinary four-mode unitary channel. Overall phase is unobservable. Each side admits twelve quaternion rays, yielding $144$ distinct channels.

`ARGUED` Three parallel uses suffice. Take three spin-$1/2$ factors on one side. The singlet of the first two spins tensored with the third spin supplies a spin-$1/2$ subspace, with normalized trace $t=\Re p$ for a relative rotor $p$. The symmetric cube has dimension four. For spin eigenvalues $e^{\pm i\theta}$ its eigenvalues are $e^{3i\theta},e^{i\theta},e^{-i\theta},e^{-3i\theta}$ and its normalized trace is $2t^3-t$. Prepare a maximally entangled probe on each of these orthogonal subspaces, attach orthogonal reference labels, and coherently superpose the branches with squared amplitudes $1/3,2/3$. The output inner product for two rotor candidates is

$$
 f(t)=\tfrac13 t+\tfrac23(2t^3-t)=\frac{t(4t^2-1)}{3}.
$$

Distinct one-sided Hurwitz rays have relative real part $0$ or $\pm1/2$, precisely the roots of $f$. Apply this preparation on both sides. The overlap for two bilateral candidates is the product of their two one-sided factors, so the $144$ outputs are mutually orthogonal and one joint measurement distinguishes them perfectly.

Two uses cannot achieve this goal. The two-copy representation on one side splits into a one-dimensional antisymmetric block and a three-dimensional symmetric block. Its matrices lie in a linear space of dimension at most $1^2+3^2=10$, giving at most $100$ bilaterally. Known operations and adaptive controls between calls can be dilated to known isometries with all records retained. The final pure state then depends by a fixed linear map on the entries of the unknown tensor $U\otimes U$. The candidate outputs span at most $100$ dimensions, which cannot accommodate $144$ orthogonal states. Three is therefore the minimum number of uses for complete projective-rotation readout.

<a id="mirror-native-estimate-word-reuse"></a>

**If the device sometimes redraws its word, can one measure reuse frequency separately from the word-length mixture?** `MODEL` Use the [two-use triplet probe](#mirror-native-optimal-two-query-word-length). With probability $a$ both calls share one sampled instruction. With probability $b$ they share a two-instruction word. With probability $f=1-a-b$ the calls redraw words independently. The fresh words use the uniform sampler for their respective lengths. Within each new word the two rotor factors of each instruction are independent and uniform. The instructions in a two-instruction word are independent. Conditional on the mechanism, the draws are independent of the input.

`ARGUED` Measure two disjoint events. Let $E$ mean that the two physical spins on at least one side land in the antisymmetric singlet, and $TT$ that both sides click in the triplet Choi subspace for half-integral rotors. A reused word preserves the physical triplet on each side, so $E$ comes solely from the redraw branch. Both calls on that branch are completely depolarizing. On each side the two physical spins and their reference end in $I_{12}/12$, independently across sides. Each side thus lands in its physical triplet with probability $3/4$, giving $\Pr(E)=7f/16$.

In a real rotation basis for the triplet, the four coordinate rotors have diagonal sign matrices spanning the three-dimensional diagonal space. The eight half-integral rotors have nonzero entries on one of two inverse three-cycles. The four sign patterns for either permutation span three dimensions. Their normalized Choi vectors thus span the six-dimensional off-diagonal space. The redraw probability of clicking there on one side is $6/12$. Both the redraw and the reused two-instruction branches give $TT$ with probability $1/4$. A reused single instruction always gives $TT$. The same measurement setting therefore yields

$$
 f=\frac{16}{7}\Pr(E),\qquad
 a=\frac{4\Pr(TT)-1}{3},\qquad b=1-a-f .
$$

The two readouts recover the weights of all three mechanisms. The two possible lengths within the redraw branch give identical outputs here. The information about length comes from correlations retained across calls.

<a id="mirror-native-singlet-redraw-comparison"></a>

**How reliably can a change of rotation be detected when two gate draws may be arbitrarily correlated?** `MODEL` Use the [left and right spins of the complexified four modes](#mirror-native-optimal-two-query-word-length). Two ordinary channel calls supply projective rotations $g,h$ from the group generated by §38.18. The pair may be correlated and its marginals biased. Prepare the left spins across the two slots in a singlet and do the same on the right. Check whether both pairs return to their respective singlets. Flag a change when either leaves its singlet.

`ARGUED` Let $t_L,t_R$ be the real parts of the one-sided relative quaternions, with signs depending on the lifts. A common spin rotation preserves the singlet, so the return amplitude on one side is the relative spin matrix's normalized trace $t$. The conjugate representation on the right gives the same return probability. Conditional on the gate pair the sides are independent, giving flag probability $1-t_L^2t_R^2$. Equal projective rotations have zero false-alarm probability. For unequal rotations at least one side has $|t|=0$ or $1/2$, so detection probability is at least $3/4$. If the population flag probability is $F$ and the actual projective rotations differ with probability $p$, then

$$
 F\le p\le\min(1,4F/3).
$$

The worst-case detection guarantee is optimal with one ordinary call per slot. Any zero-false-alarm test must handle an identity first slot and a second slot differing from identity only by a left half-integral rotor. Purify all auxiliary and intermediate operations and let $\rho$ be the reduced left-spin state just before the second slot. The overlap of the two output purifications before processing is $\operatorname{tr}(\rho U)$, with $U=tI+i\,v\cdot\sigma$ and $t=1/2$, so its modulus is at least $1/2$. A zero-false-alarm test can use only the component orthogonal to the identity output, giving detection probability at most $3/4$. Thus the singlet experiment attains the optimum. A zero population flag probability forces equality of the two implemented projective rotations almost surely. Multiple instruction histories can implement that rotation.

<a id="mirror-native-indistinguishable-redraw-populations"></a>

**If every single-use readout is available, how much narrower can the interval for the change probability become?** In the [singlet comparison](#mirror-native-singlet-redraw-comparison), let $F$ denote the flag probability and $p$ the probability that the projective rotations differ. `ARGUED` For each $F\in[0,1]$ there are realizable full single-use statistics compatible with every $p$ in $[F,\min(1,4F/3)]$.

Fix the first slot to identity and the right side of the second slot to identity as well. Draw the remaining left rotor uniformly from the four coordinate rays $C=\{1,i,j,k\}$ or uniformly from the eight half-integral rays $T$. Both single-use left channels send $\rho$ to $I_2\operatorname{tr}(\rho)/2$. For $C$ this is the average of the four Pauli conjugations. For $T$ it follows from the rotor-coefficient second moment $I_4/4$. With one call per slot these populations thus agree for every input, reference and readout. The coordinate population has equal slots on $1/4$ of trials. The half-integral population always gives different slots. Both flag with probability $3/4$.

For any lower $F$, mix each population with the same identity pair, giving the original population weight $4F/3$. The two mismatch rates become $F$ and $4F/3$. For $F>3/4$, instead mix each with the same always-flagged pair, for example identity against a pure imaginary coordinate rotation on the left. Give the always-flagged pair weight $4F-3$. The mismatch rates become $F$ and $1$. In either case, mixing the two observationally identical populations attains every intervening rate. The construction bounds what single-use data can guarantee in the worst case. Additional device calibrations may constrain a particular population further.

<a id="mirror-native-unbiased-equal-rotation-rate"></a>

**Can the fraction of equal rotations be measured without a prior model for the gate draws?** `MODEL` In each trial draw a possibly correlated pair of projective rotations $g,h$ and hold each fixed for that trial. Independently prepare two copies of the [cross-slot singlet comparison](#mirror-native-singlet-redraw-comparison). Each comparison calls $g,h$ once each and reads singlet return separately on the left and right. Conditional on the pair, the two return bits $S_1,S_2$ on one side are independent with probability $z=t^2\in\{0,1/4,1\}$, and the sides are conditionally independent as well.

`ARGUED` The two one-sided rotor rays agree exactly at $z=1$. On the three allowed values, the indicator equals $(4z^2-z)/3$. Give each side the score

$$
 W=\frac{4S_1S_2-(S_1+S_2)/2}{3}.
$$

Zero, one and two returns score $0,-1/6,1$, respectively. The conditional mean is exactly the indicator that this side agrees. Multiplying the scores gives $Y=W_LW_R$, whose population mean is the probability of equal projective rotations. An individual trial can have a negative score. For $n$ independent identically distributed trials the range is $[-1/6,1]$. Thus $n\ge49\log(2/\delta)/(72\epsilon^2)$ suffices for the sample mean to be within $\epsilon$ of the truth with probability at least $1-\delta$.

Three ordinary queries per trial cannot identify this population parameter in general if access order is selected classically. Fix the right side to identity. Use the [uniform distributions $C,T$](#mirror-native-indistinguishable-redraw-populations), and, given both slot types, draw the left rotors independently from their respective classes. One population chooses $(C,C)$ or $(T,T)$ with equal probability. The other equally chooses $(C,T)$ or $(T,C)$. Their joint law difference is $(C-T)\otimes(C-T)/2$. On every classical branch with at most three calls, at least one slot occurs at most once. Its one-use mean channel agrees for $C$ and $T$, so that branch has zero probability difference. Adaptive classical slot choices preserve this equality after summing the unnormalized branch probabilities. The equality rates are $(1/4+1/8)/2=3/16$ and zero. Four calls suffice for an unbiased estimate, whereas a cap of three calls on every trial prevents universal identification even with arbitrarily many independent trials.

<a id="mirror-native-six-uses-certain-equality"></a>

**How many calls certify that two fixed words implement the same rotation on this trial?** `MODEL` Each slot supplies a fixed bilateral Hurwitz rotation channel. A protocol may retain quantum references and select the next slot using classical records. Equality concerns projective rotations, so different words may qualify. Apply [three-call projective rotation identification](#mirror-native-three-uses-projective-rotation) to each slot and compare the labels. Six calls decide equality for every pair.

`ARGUED` With a cap of five calls, a device that never declares unequal rotations equal cannot declare equality even once with positive probability on two identity inputs. Group accepting records by their slot schedule. In each group some slot appears $k\le2$ times. Hold the other slot at identity, keep the right factor of the chosen slot at identity, and vary its left rotor $q$. In the Choi representation of the quantum network this group of records defines a positive tester operator $E$. Writing $u(q)$ for the vectorized $U(q)$, the acceptance probability of the group is $\|E^{1/2}u(q)^{\otimes k}\|^2$, with any normalization absorbed into $E$. This vector amplitude is homogeneous of degree $k$ in the four real coordinates of $q$. Zero acceptance probability makes the vector vanish. Intermediate measurements and feedback within the group are already included in $E$. [Quantum network testers](https://arxiv.org/abs/0904.4483)

For $k=2$, the uniform coordinate units $C=\{e_0,e_1,e_2,e_3\}$ and the uniform half-integral representatives $H=\{(1,\pm1,\pm1,\pm1)/2\}$ have the same second moment $I_4/4$. Thus the two averages of the accepting amplitude agree. Every term for $H$ vanishes, as does every term for $C$ except possibly the identity $e_0$. Its amplitude must vanish too. For $k=1$, $H$ spans the four-dimensional space. For $k=0$ the amplitude is constant. Summing the accepting groups proves the bound. Fixed representatives supply phase conventions in this calculation. Vanishing on a record of fixed degree $k$ is invariant under a change of representative sign.

This explains the negative scores in the [four-call population estimator](#mirror-native-unbiased-equal-rotation-rate). A nonnegative single-trial score unbiased for every population would vanish almost surely on each unequal input and would have to be positive with nonzero probability on two identities. Declaring equality whenever the score is positive would contradict the five-call bound.

<a id="mirror-native-rh-spectral-gate-score"></a>

**Can two harmonic readouts of a paired-zero clock test whether a phase path fits the native rotation overlaps?** `MODEL` Choose finitely many conjugate zero pairs on the critical line supplied by the [frozen classical RH declaration](lean:D5/S3/Zeros/GRH.riemannHypothesis), with symmetric probability weights on their signed ordinates $\gamma$. Couple one path clock difference $s$ to the rotation angle $s\gamma$. Take the reference rotation to be identity. The tested rotation has left rotor $\cos(s\gamma/2)+i\sin(s\gamma/2)$ and right rotor identity. Draw the ordinate once per trial. Use the same rotor in two independently prepared singlet comparisons. The coupling and the sampling weights specify the experiment.

`ARGUED` Write $M(s)=\mathbb E\cos(s\gamma)$. At fixed $\gamma$ the singlet return probability is $z=(1+\cos(s\gamma))/2$. The [signed score of two singlet returns](#mirror-native-unbiased-equal-rotation-rate) has conditional mean $P(z)=(4z^2-z)/3$. The double-angle formula gives
$$
m(s)=\mathbb E P(z)=\frac{2+3M(s)+M(2s)}6,\qquad P(z)=\frac43(z-1/8)^2-\frac1{48}.
$$
The three native Hurwitz overlap values $z=0,1/4,1$ contribute $0,0,1$, respectively. If the population mean is $m<0$, at least a fraction $-48m$ of the trials fall outside those three values. The coefficient is sharp. Use a single pair $\pm\gamma_0$ with $\gamma_0>0$ and set $s=\arccos(-3/4)/\gamma_0$. Every trial gives $z=1/8$ and the mean is $-1/48$. Mixing this setting with trials using a native rotor of overlap $z=0$ realizes equality in the fraction bound for every negative mean in the allowed range. An individual score can already be negative on native data. The test uses the population mean and concerns the compatibility of the specified phase coupling with the native overlap spectrum.

If the second measurement redraws the ordinate independently with the same weights, sharing the draw increases the mean by $\frac43\operatorname{Var}(z)$. Both signs of a single pair give the same $z$, so the two sampling schemes agree in that example. The fraction bound is sharp as the population of rotations varies. Attainability for a fixed catalogue and delay depends on the available overlaps. For instance, $q=1/2+i\sqrt3/2$ lies outside the discrete group and still has $z=1/4$. The two harmonics may also be measured at two separate delay settings with identical weights. The single-pair example defines its ideal delay using the exact ordinate.

<a id="mirror-native-four-uses-overlap-alphabet"></a>

**How can one decide whether an unknown population of phase paths uses only the three native overlap values?** `MODEL` Use identity as a known reference, keep the tested rotor fixed within a trial, and let $z\in[0,1]$ be its squared real part. The scalar alphabet of Hurwitz units is $A=\{0,1/4,1\}$. The target is the support of $z$ with unknown rotation axes. Independently prepare four [singlet comparisons with the same rotor](#mirror-native-rh-spectral-gate-score). Their return bits $X_1,\ldots,X_4$ each have probability $z$ conditional on that rotor.

`ARGUED` The population mean of $X_1(1-X_2)(X_3-1/4)(X_4-1/4)$ is
$$
G=\mathbb E\!\left[z(1-z)(z-1/4)^2\right].
$$
The integrand is nonnegative on $[0,1]$ and vanishes precisely on $A$. Thus the exact population mean is zero if and only if $z$ belongs to $A$ almost surely. A finite sample estimates this mean, and an individual score can be negative.

Two finite populations show what three calls can resolve. The first assigns weights $(21,56,1)/78$ to $0,1/4,1$, respectively. The second assigns weights $(64,14)/78$ to $1/8,1/2$. Substitution gives identical moments through degree three. The first population's fourth moment exceeds the second's by $7/1664$. Their respective values of $G$ are therefore $0$ and $7/1664$.

Even with reference systems and adaptive controls, the two populations can give identical data through three calls. Conditional on $z$, draw the rotor $q=\sqrt z\pm i\sqrt{1-z}$ with a fair sign and hold it fixed throughout the trial. The probability of a classical record with $k$ calls is homogeneous of degree $2k$ in the real rotor coordinates: its amplitude and conjugate amplitude each contain $k$ rotor factors. Averaging the sign removes terms of odd imaginary degree. Every surviving term is proportional to $z^{k-j}(1-z)^j$. When $k\le3$ the two populations consequently agree on every record probability. The lower bound concerns the scalar overlap alphabet. Identifying specific gate axes also requires directional information. Each call here applies the same unknown rotor once at the prescribed setting. The known identity reference costs no unknown call. Changing the delay of a phase clock supplies a different setting.

<a id="mirror-native-body-axis-shared-frame"></a>

**When can several third-turn paths seen from different directions all belong to one native gate frame?** `MODEL` For a one-sided projective rotor whose squared overlap with identity is $1/4$, choose the positive-real representative $q=(1+\sqrt3\,n)/2$ with $n$ a unit imaginary quaternion. The unoriented axes of the half-integral native units are the four body diagonals of a cube. Both senses of rotation are allowed on every line. One common change of frame is available for the entire list. A phase clock driven by a nonzero conjugate pair $\pm\gamma_0$, with $\gamma_0>0$ and ideal delay $s=\arccos(-1/2)/\gamma_0$, realizes the same angle class. Reversing the ordinate reverses the rotation and preserves the axis line. The ordinates lie on the critical line furnished by the [frozen classical RH declaration](lean:D5/S3/Zeros/GRH.riemannHypothesis). The drive and the choice of axis specify the preparation.

`ARGUED` Merge coincident lines and choose arbitrary unit representatives $n_j$. The entire list fits one frame exactly when every distinct pair satisfies $|n_i\cdot n_j|=1/3$ and every distinct triple satisfies
$$
(n_i\cdot n_j)(n_j\cdot n_k)(n_k\cdot n_i)=-1/27 .
$$
The vertex directions of a regular tetrahedron can all be oriented to have pairwise dot product $-1/3$, proving necessity. Conversely, orient each remaining line to have dot product $-1/3$ with the first. The triple condition then forces each remaining pair to have the negative sign too. For $m$ lines the Gram matrix is $(4I-J)/3$, where $J$ is the all-ones matrix. Positivity gives $m\le4$. An orthogonal map can take the representatives to $m$ of the tetrahedral directions. If it reverses orientation, negate all the target representatives to obtain a proper rotation of the same lines. The empty and single-line cases hold directly.

For example, three unit axes can have all three pairwise dot products $+1/3$: their Gram eigenvalues are $5/3,2/3,2/3$. Each pair fits some native frame, while the triple has no common frame. For the axis projections $P_j=n_jn_j^{\mathsf T}$, the three-axis readout $\operatorname{tr}(P_iP_jP_k)$ is the product above and is independent of sign conventions. The Gram determinants are $20/27$ for the positive product and $16/27$ for the negative one. Both give the same squared projection overlap $1/9$ on every pair.

<a id="mirror-native-three-uses-hurwitz-membership"></a>

**In a calibrated rotor frame, how can one test whether an unknown transport belongs to the native set?** `MODEL` Start with one rotor factor. The four coordinate rays and eight half-integral rays form the projective Hurwitz units $H$. Reuse the same unknown unit rotor $q$ three times on independent maximally entangled probes. In a fixed Pauli basis the joint normalized Choi vector is $q^{\otimes3}$. Measure its projection onto the orthogonal complement of the span of the twelve native cubes $h^{\otimes3}$.

`ARGUED` Write $x_j=q_j^2$. The probability of a flag from this projection is
$$
F(q)=\sum_j x_j\!\!\sum_{\substack{i<k\\i,k\ne j}}(x_i-x_k)^2
=5\sum_jx_j^2-4\sum_jx_j^3-1 .
$$
In the twenty-dimensional symmetric cube the coordinate units supply the four pure cubes. Remove the pure-cube components of the half-integral representatives $(1,\pm1,\pm1,\pm1)/2$. Their eight sign characters give eight independent directions. Four correspond to monomials with three distinct coordinates. Each of the other four combines with equal weight the three monomials $q_i^2q_j$ at a fixed $j$ and $i\ne j$. In the normalized symmetric basis their entries are $\sqrt3\,q_i^2q_j$. Subtracting each triple's mean and summing the squared residuals gives the first expression. Expanding with $\sum_jx_j=1$ gives the second. If two or three coordinates are nonzero, there is a positive $x_j$ for which the remaining triple contains both a positive entry and a zero. If all four are positive, vanishing forces all entries in every triple to agree, so all four equal $1/4$. Thus $F$ vanishes precisely on $H$. For example, $q=(1+\sqrt3\,i)/2$ has squared overlap $1/4$ with identity and still flags with probability $3/8$.

Two calls do not suffice to test the property for arbitrary populations. The uniform law on $H$ has second moment $I_4/4$. Its fourth moments are $\mathbb E q_i^4=1/8$, $\mathbb E q_i^2q_j^2=1/24$ for $i\ne j$, and zero for the remaining entries. These second and fourth moments equal those of the uniform sphere in $\mathbb R^4$. Multiplying the entire set on the left by $a=(3+4i)/5$ applies an orthogonal map and preserves the moments. The coset $aH$ is disjoint from $H$. On a fixed call schedule each outcome probability with its intermediate records is homogeneous of degree $2k$ in the coordinates after $k$ ordinary channel calls, with $k$ factors each from the amplitude and its conjugate. Thus every observation through two calls agrees for the two populations.

For a bilateral gate, project the left and right Choi factors in the same three calls and flag when either side flags. Even for correlated factors, zero population flag probability is equivalent to almost-sure membership in the native bilateral set. A finite sequence of trials without a flag still carries sampling uncertainty.

<a id="mirror-native-choi-prime-harmonics"></a>

**Where do the prime powers enter a three-use rotor flag?** `MODEL` Draw one signed zero ordinate $\gamma$ from the centered width-one Poisson law, with total pair weight $Z=\sum_{\gamma>0}2/(1+\gamma^2)$ counting multiplicities. At a calibrated unit imaginary axis $u$ use the same rotor $q=\cos(s\gamma/2)+u\sin(s\gamma/2)$ in all three Choi probes in a trial. With $M(t)=Z^{-1}\sum_{\gamma>0}2\cos(t\gamma)/(1+\gamma^2)$, the mean flag probabilities on a coordinate axis and on a body diagonal satisfy
$$
 P_i(s)=\frac{1-M(2s)}4,\qquad
 P_{(i+j+k)/\sqrt3}(s)=\frac{1-M(3s)}9.
$$
Indeed substitute the squared rotor coordinates in $F=5\sum q_j^4-4\sum q_j^6-1$. At angle $\theta=s\gamma$ this gives $(\sin^2\theta)/2$ on $i$ and $(1-\cos3\theta)/9$ on the body diagonal. The latter is the axis of the native factor $(1+i+j+k)/2$. The delay sweep assumes a source with a continuously adjustable angle about that calibrated axis. [Three-use Hurwitz flag](#mirror-native-three-uses-hurwitz-membership)

`ARGUED` For $k=2,3$ the corresponding curve is $(1-M(ks))/k^2$. The full-spectrum explicit formula gives a right-minus-left jump of $\Lambda(n)/(Z\sqrt n)$ in $M'$ at $\log n$ for each prime power $n$. Thus at $s=(\log n)/k$ the first derivative of the measured probability jumps **downward** by magnitude $\Lambda(n)/(kZ\sqrt n)$. Away from these points at positive delays the curve is smooth. In particular the first prime appears at $(\log2)/2$ on the coordinate axis and at $(\log2)/3$ on the body diagonal. Any finite catalogue gives a finite trigonometric polynomial with continuous derivative. The jump describes the full-spectrum population mean. [Explicit formula and derivative convention](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

<a id="mirror-native-complete-common-frame"></a>

**Can both hands use one observation frame when a record contains half-turns and third-turns?** `MODEL` Write each projective unit rotor in real and imaginary components. Squared overlap $z=(\operatorname{Re}q)^2=1$ gives identity. The remaining native candidates are half-turns at $z=0$ and third-turns at $z=1/4$. Put their unoriented axis lines into $C,D$, respectively, merging coincident lines within each type. The three coordinate axes are unlabeled.

`ARGUED` The whole record fits one Hurwitz frame under the following conditions. Distinct lines in $C$ are perpendicular. The collection $D$ passes the [pair and triple body-diagonal test](#mirror-native-body-axis-shared-frame). Each mixed pair $a\in C,\ b\in D$ satisfies $(a\cdot b)^2=1/3$ for unit representatives. A cube gives these necessary conditions directly.

Two coordinate axes fix their common perpendicular as the third. Each $b\in D$ has squared components $1/3$ along the first two and hence along the third. If two distinct body diagonals are available, orient representatives $b,c$ to have $b\cdot c=-1/3$. Take $u,v$ along the normalized sum and difference $b+c,b-c$, respectively, and put $w=u\times v$. Since $b=u/\sqrt3+\sqrt{2/3}\,v$ and $c=u/\sqrt3-\sqrt{2/3}\,v$, a unit line $a$ obeying both mixed constraints has $(a\cdot u)(a\cdot v)=0$. Substitution gives exactly the three lines
$$
u,\qquad (v+w)/\sqrt2,\qquad(v-w)/\sqrt2 .
$$
These are the coordinate axes of the cube fixed by those two diagonals. The triple test already puts all of $D$ into one tetrahedron, giving compatibility with the other diagonals. Finally, for just one mixed pair, project $b$ into $a^\perp$ and normalize the projection to $v$. The other two coordinate axes are $(v\pm a\times v)/\sqrt2$. With only one line, rotating the frame about it preserves the data. Thus any compatible pair of distinct lines already determines the full unlabeled coordinate triad.

For bilateral transport $LqR^{-1}$, separate left and right calibrations permit applying the criterion independently to each list. When the apparatus uses one spatial change of frame for both hands, apply it to the union. For example, let the left half-turn have axis $i$ and the right half-turn have axis $(i+j)/\sqrt2$. Each hand separately admits a native frame. Their two half-turn axes have squared dot product $1/2$, excluding a shared native frame.

<a id="mirror-native-acute-triple-frame-distance"></a>

**How far must the three pairwise compatible axes move to fit one native frame?** `MODEL` Put the unit representatives with all three pairwise dot products $+1/3$ from the [three-axis test](#mirror-native-body-axis-shared-frame) into the columns of $N$. Fit three unoriented body diagonals of a single rotated cube. Multiple axes may fit the same diagonal. Measure root mean square chord distance, minimizing over the sign of each representative. The minimum is
$$
\delta=\sqrt{2-\frac{2}{9}\left(2\sqrt2+\sqrt{21+4\sqrt{10}}\right)}
       \simeq0.287049 .
$$
This threshold uses chord distances between unit direction vectors.

`ARGUED` Fix the target columns and their signs in a matrix $D$. Expanding the squared distances reduces optimal alignment to maximizing the sum of three dot products. A singular value decomposition gives the orthogonal maximum $\|ND^{\mathsf T}\|_*$, the sum of its singular values. If the transformation reverses orientation, negating all three target representatives gives a proper rotation with the same score. Write $A=N^{\mathsf T}N=(2I+J)/3$ and $G=D^{\mathsf T}D$. The eigenvalues of $AG$ give the squared singular values.

For three distinct target lines, the three dot products are either all negative or have exactly one negative entry. With all signs negative the two Gram matrices share eigenvectors, giving singular-value sum $(\sqrt5+4\sqrt2)/3$. With one negative pair, the difference of its two index vectors gives eigenvalue $8/9$. The other two eigenvalues have sum $7/3$ and product $40/81$, since $\operatorname{tr}(AG)=29/9,\ \det A=20/27,\ \det G=16/27$. The singular-value sum is $S=(2\sqrt2+\sqrt{21+4\sqrt{10}})/3>2.876$. With exactly two coincident target lines the rank is at most two and $\operatorname{tr}(AG)\le37/9$, so the sum is at most $\sqrt{74}/3<2.868$. If all three coincide the sum is at most $\sqrt5$. Maximizing over these cases gives $\delta^2=2-2S/3$. If the instrument's RMS chord error is strictly below $\delta/2$, the error neighborhoods of this triple and of the entire common-native-frame family are disjoint.

<a id="mirror-native-cyclic-test-three-path-frames"></a>

**Can an observer read the obstruction to a shared frame without an absolute direction reference?** `MODEL` Compare the [two triples with squared pair overlaps $1/9$](#mirror-native-body-axis-shared-frame). The native triple has dot-product cycle $B=-1/27$ and the other has $B=+1/27$. In each trial apply the same uniformly random spatial rotation to all three axes. Choose each path's sense of rotation independently and fairly. Hold the frame and senses fixed within the trial and redraw them in the next trial. Each path acts on a spin through a third-turn.

`ARGUED` Access to two paths gives the same joint channel law in both models. The two unoriented axes have the same angle, so a proper rotation can map one pair of lines to the other. The uniform frame absorbs that rotation and the independent senses absorb any sign changes of the representatives. Thus even repeated measurements of the two chosen paths have identical outcome laws when every classical branch visits at most two distinct labels in a trial. The argument uses the refreshed frame protocol.

Use each path once on one of three maximally entangled spin pairs to produce three Choi states. In the scalar and imaginary quaternion basis state $j$ is $\frac12|0\rangle\pm\frac{\sqrt3}{2}|n_j\rangle$. Project each state onto the imaginary subspace. All three pass with probability $27/64$. The remaining product of pure axis states is insensitive to the separate representative signs. Let $V$ cyclically permute the three surviving qutrits and measure the projection $(I+V+V^{-1})/3$ onto its fixed subspace. Since $\langle V\rangle=B$, the joint probability of passing the filters and clicking in the fixed subspace is
$$
\frac{27}{64}\frac{1+2B}{3}=
\begin{cases}
25/192,& B=-1/27,\\
29/192,& B=+1/27 .
\end{cases}
$$
Only a known permutation of the three outputs is required for this readout. Independent repetitions distinguish the two proposed preparations through a click-rate gap of $1/48$. Keeping the frame fixed for calibration across trials would change what could be learned by observing two paths at a time.

<a id="mirror-three-axis-helstrom"></a>

**With the three probes fixed, which joint readout best distinguishes the signs of the axis cycle in three calls?** `MODEL` Keep the [cyclic-permutation experiment](#mirror-native-cyclic-test-three-path-frames). Both preparations have axes $a,b,c$ with pairwise absolute dots $1/3$. The cycles $B=(a\cdot b)(b\cdot c)(c\cdot a)=\pm1/27$ have equal priors. All three paths use one Haar-random spatial frame per trial, with an independent fair choice of rotation sense on each path. Each path acts once on a separately prepared maximally entangled spin pair. Averaging the senses removes the off-diagonal terms between the scalar and imaginary parts. All three Choi outputs pass their imaginary-subspace filters with probability $27/64$. Every other block contains at most two axes and has the same state under both hypotheses.

`ARGUED` On three passes, measure total angular momentum $J$ of the three spin-one axis states and their symmetry under permutations of the slots. Choose axis representatives so that all three dots equal $\operatorname{sgn}(B)/3$. Every slot permutation now corresponds to an orthogonal frame transformation, with a simultaneous axis reversal if its determinant is negative. Both averaged states therefore commute with $SO(3)$ rotations and $S_3$ permutations. Coupling three spin-one representations gives multiplicities $1,3,2,1$ at $J=0,1,2,3$. Symmetric cubic tensors contain $J=3$ and one $J=1$, and alternating tensors give $J=0$. Each remaining $J$ carries one two-dimensional standard representation of the permutations. Each of the five joint sectors occurs once, so each averaged state is scalar on each sector.

| Permutation symmetry | $J$ | Dimension | Sector probability given three passes |
|---|---:|---:|---|
| Symmetric | 3 | 7 | $1/5-B/15$ |
| Symmetric | 1 | 3 | $1/45+2B/5$ |
| Alternating | 0 | 1 | $1/9+B/3$ |
| Mixed | 1 | 6 | $1/9-B$ |
| Mixed | 2 | 10 | $5/9+B/3$ |

The symmetric and alternating averages of the six permutation expectations give the total weights $(1+1/3+2B)/6$ and $(1-1/3+2B)/6$. To separate the $J=1$ sectors write $v_1=(b\cdot c)a,\ v_2=(c\cdot a)b,\ v_3=(a\cdot b)c$. Pairing a vector with the metric tensor $\delta$ in the three possible slots gives three embeddings into $J=1$. Their Gram matrix on the slot index has diagonal entries three and off-diagonal entries one. Projection with its inverse $I/2-\mathbf1\mathbf1^\mathsf T/10$ gives total weight $\sum_i\|v_i\|^2/2-\|\sum_i v_i\|^2/10$, of which the symmetric part is $\|\sum_i v_i\|^2/15$. Substituting $\|\sum_i v_i\|^2=1/3+6B$ gives the table.

`CERT` The optimal click for $B>0$ requires all three passes and one of symmetric $J=1$, alternating $J=0$, or mixed $J=2$. These are exactly the sectors with larger weight under the positive-cycle hypothesis. A tie on an uninformative output can always be decided in favor of the negative cycle. The unconditional click rates for $B<0,B>0$ are $263/960,295/960$, giving equal-prior success **$31/60$**. The best decision from the previous cyclic projection gives $49/96$, a difference of $1/160$. Selecting the larger likelihood on each sector attains the Helstrom bound on these three fixed Choi outputs. A numerical check integrated over $7\times4\times7$ Euler rotation nodes and diagonalized the difference of the two $27$-dimensional axis states directly. In table order the eigenvalues were $-2/2835,4/405,2/81,-1/81,1/405$, with the displayed sector dimensions as multiplicities.

<a id="mirror-native-redrawn-frame-three-path-law"></a>

**Can a three-path readout identify the intrinsic axis cycle if the paths sometimes use different observation frames?** `MODEL` Randomly partition the three labels of the [cyclic experiment](#mirror-native-cyclic-test-three-path-frames). Draw independent uniform spatial rotations for the blocks and apply the same rotation to all paths within each block. The three rotation senses are independent and fair, and trials use fresh preparations. Before any frame changes the pairwise squared axis overlaps are $1/9$ and the intrinsic cycle is $b_0=\pm1/27$. Write $a$ for the probability of a single block, $r_{ij}$ for the probability that $i,j$ share a block, and $R=\sum_{i<j}r_{ij}$.

`ARGUED` Let $P_i$ project onto the rotated axis line. The pair overlap is $1/9$ in a shared frame and averages $1/3$ in independent frames, giving mean $1/3-2r_{ij}/9$. For a single block, exactly one shared pair, and three separate blocks, the conditional means entering $B=\mathbb E\operatorname{tr}(P_1P_2P_3)$ are $b_0,1/27,1/9$, respectively, since an independently uniform axis has $\mathbb E P_i=I/3$. The three weights are $a,R-3a,1-R+2a$. Thus
$$
27B-3+2R=(3+27b_0)a .
$$

An exact ambiguity follows. Take a native triple with $b_0=-1/27$ and put half the mass on a single block and half on three separate blocks. For the triple with $b_0=+1/27$, give the single block and each of the three partitions with one shared pair weight $1/4$. Both laws give $r_{ij}=1/2$ and $B=1/27$. In fact they agree on all joint data from one ordinary use per slot. Independent senses remove the scalar-to-imaginary cross terms from each Choi state. Blocks of the averaged joint Choi state then contain only fixed factors and the corresponding subset moments $\mathbb E\bigotimes_{i\in S}P_i$. Each moment is rotationally invariant and has an even number of real coordinate indices, making it reflection invariant too. Orthogonally invariant tensors are spanned by pairings of indices. For at most three projectors, contracting any pairing gives a constant, a pair overlap or a three-axis cycle, since each projector has two indices. The two moment tensors agree against every such pairing, hence the blocks coincide. [Orthogonal integration and pairings, Collins and Śniady](https://arxiv.org/abs/math-ph/0402073)

If the same partition law can be applied to a known native reference triple, it supplies $a=(27B_{\rm ref}-3+2R)/2$. For $a>0$ the sample gives $b_0=((27B-3+2R)/a-3)/27$. This calibration requires independent justification that the partition protocol transfers to the reference. Equal pair marginals alone leave $a$ undetermined. For $a=0$ every frame contains at most two of the three axes, and the full joint data of both reference and sample are independent of the intrinsic cycle.

<a id="mirror-s-arc-reunion-spin-reference"></a>

**How can the spinor sign after a full rotation be read when the recombiner has an unknown common phase?** `MODEL` In the [equal-time two-path experiment](#mirror-s-arc-reunion-spin-fringe), suppose the same complex contrast factor $A=\eta e^{i\varphi_0}$, $0<\eta\le1$, applies across preparations. Scan with a common phase reference and polarize the spin along the positive or negative normal to the loop plane. The two complex fringe coefficients are $C_+=A e^{-i\Delta/2}$ and $C_-=A e^{i\Delta/2}$. A transverse polarization gives their mean $(C_++C_-)/2$.

`ARGUED` The ratio $C_-/C_+=e^{i\Delta}$ cancels the common factor and identifies the vector angle modulo $2\pi$. The transformation $(\Delta,A)\mapsto(\Delta+2\pi,-A)$ preserves every reading above, leaving two possible spinor signs even with all three preparations. Add a control run that gives both arms the same spin evolution while retaining the same apparatus factor $A$. It reads $C_0=A$. Then $C_-/C_0=e^{i\Delta/2}$ determines the angle modulo $4\pi$ and distinguishes the gate endpoints $+1$ and $-1$.

If each polarized reading has absolute error at most $\epsilon<\eta$ in the complex plane, the phase estimate from $C_-/C_+$ has circle error at most $2\arcsin(\epsilon/\eta)$ modulo $2\pi$. The tangent from the origin to an error disk of radius $\epsilon$ centered at modulus $\eta$ subtends a half-angle $\arcsin(\epsilon/\eta)$. Deviations along opposite tangents attain the bound. If the control reading has an independent error allowance $\epsilon_0<\eta$, using $C_-/C_0$ recovers the angle with circle error at most $2[\arcsin(\epsilon/\eta)+\arcsin(\epsilon_0/\eta)]$ modulo $4\pi$. A bound strictly below $\pi$ guarantees a correct choice between two candidate lifts separated by $2\pi$. Phase drift between scans must be included in the errors or measured independently.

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
