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

**Can an observer identify a change in the order of two short arcs when their relative rotation is small?** `MODEL` Use two fixed one-spin channels $U,V$ in parallel, $N$ times each. They either implement the same projective rotation or have calibrated $|\operatorname{tr}(U^\dagger V)|/2=\cos\theta$, where $0<\theta\le\pi/2$ is half the relative spatial rotation angle. The axis is unknown. Preparation may entangle the two sets of inputs, and a joint measurement reads the outputs.

`ARGUED` Select a spin-$j$ representation within each group of $N$ spins and prepare the normalized singlet between these representations. The amplitude to return to that singlet is the normalized trace of the relative rotation,
$$
f_{2j}(\theta)=\frac{\sin((2j+1)\theta)}{(2j+1)\sin\theta}.
$$
Common rotations preserve the singlet and its one-sided marginal is $I/(2j+1)$. The formula uses the positive-trace representative. Changing the lift multiplies all the amplitudes at fixed $N$ by a common sign. Put $N=\lceil\pi/\theta\rceil-1$. If $(N+1)\theta=\pi$, the highest-spin singlet alone makes the two possibilities orthogonal. Otherwise $N\ge2$ and $f_N<0<f_{N-2}$. Coherently combine the spin-$N/2$ and spin-$(N-2)/2$ singlets, assigning the former probability weight $f_{N-2}/(f_{N-2}-f_N)$. Both subspaces are invariant. The relative-rotation amplitudes cancel in a projection back onto this preparation. Return is certain for equal gates and impossible at the specified angle.

This is the minimum per-slot count for a universal parallel comparator over all axes. Hold one slot at identity and use the other $k$ times, purifying the input and any references. Perfect discrimination requires zero overlap with the identity output at every alternative axis. Averaging the axis makes the overlap a convex combination of $f_k,f_{k-2},\ldots$, with the input probabilities of the spin sectors as weights. Each term is strictly positive if $(k+1)\theta<\pi$. Interchanging slots gives the same lower bound on the other side. For instance, two arcs of spatial angle $\pi/3$ about perpendicular axes give $\cos\theta=7/8$ when their orders are compared. The universal protocol uses six calls per slot with highest-spin weight $6832/10095$.

For axes at angle $\beta$ and small equal leg angles $t$, reversing the order gives $\theta=2\arcsin(\sin^2(t/2)|\sin\beta|)$. At fixed $|\sin\beta|>0$ this yields $N\sim2\pi/(t^2|\sin\beta|)$. On independently prepared Choi states of the forward and tested words, the probability of a swap-test flag for reversal is only $\sin^2\theta/2\sim t^4\sin^2\beta/8$. The comparison assumes the same word is available throughout a block of calls.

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

**Which prime powers are visible when two arc delays share one signed zero?** `MODEL` Fix the angle $\beta$ between the oriented axes and put $K=\sin^2\beta$. Each trial uses the same signed ordinate $\gamma$ on angles $s\gamma,t\gamma$ with the centered width-one Poisson law, $M(v)=\mathbb E\cos(v\gamma)$ and $Z=\sum_{\gamma>0}2/(1+\gamma^2)$ counting multiplicities. For the signed order overlap $r=\operatorname{tr}((AB)^\dagger BA)/2$, the quaternion product gives $1-r=2K\sin^2(s\gamma/2)\sin^2(t\gamma/2)$. Hence
$$
 R(s,t)=1-\mathbb E r=\frac K4\{2-2M(s)-2M(t)+M(s+t)+M(s-t)\}.
$$
This population quantity can be calibrated using only endpoint probabilities if inverse access and a parallel-axis reference are available. In each of the two preparations measure both Bell returns for $AB$ and $AB^{-1}$. Subtract the sum for angle $\beta$ from the sum for parallel axes. The term $\mathbb E[\cos(s\gamma)\cos(t\gamma)]$ cancels since the joint spectral law and delays match, and the parallel order overlap is one. [Inverse leg and the signed overlap](#mirror-inverse-leg-calibrates-order)

`ARGUED` Put $u=s+t$, $v=s-t$ and $D_hf(z)=f(z+h)-2f(z)+f(z-h)$. At four corners form $B_h=\sum_{i,j=\pm1}ijR(s+ih/2,t+jh/2)$. Exactly
$$
 B_h=\frac K4\{D_hM(u)-D_hM(v)\}.
$$
For $s,t>0$ and $v\ne0$, the limit of $4B_h/(Kh)$ at $K>0$ is $J(u)-J(v)$, where $J(z)=\Lambda(n)/(Z\sqrt n)$ at $|z|=\log n$ for a prime power $n$ and $J(z)=0$ at other nonzero arguments. Reflection gives the same right-minus-left derivative jump at negative arguments. Thus the two diagonal families have opposite signs in the mixed reading. At the crossing $u=\log4$, $v=\log2$ the result is $(1/2-1/\sqrt2)\log2/Z<0$. At $u=\log3$, $v=\log2$ it is positive since $\log3/\sqrt3>\log2/\sqrt2$. Only atoms in the two diagonal arguments survive this limit. The smooth pole and archimedean terms give zero after division by $h$ away from zero delay. At equal positive delays, $v=0$ and $D_hM(0)/h=Z^{-1}\log h+O(1)$. The shared-spectrum normalized reading then diverges to $+\infty$. For parallel axes $R$ vanishes. [Width-one explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

<a id="mirror-two-delay-shifted-prime-crossing"></a>

**Can the two diagonal contributions be measured separately at their crossing?** `ARGUED` Use the calibrated square $B_h(s,t)$ and $K>0$ from the [two-delay experiment](#mirror-inverse-leg-prime-diagonals). Start at interior delays $s,t>0$ with $u=s+t$, $v=s-t\ne0$. Center the first square at $(s+h,t-h)$, retaining $u$ and moving $v$ to $v+2h$. The window for the competing argument now lies on the single side $[v+h,v+3h]$. For small $h$ it contains no atom and the one-sided second derivative stays bounded there. Thus $4B_h(s+h,t-h)/(Kh)\to J(u)$. Centering the other square at $(s+h,t+h)$ instead moves $u$ to $u+2h$ while retaining $v$, giving $4B_h(s+h,t+h)/(Kh)\to-J(v)$. These two settings isolate both strengths when both original lines contain a prime power. For a mixture in which a fixed fraction $\lambda$ of trials share the ordinate and the rest draw the two ordinates independently from the same law, these limits acquire a factor $\lambda$. The independent response is $K(1-M(s))(1-M(t))/2$. Its four-corner product of first differences is $O(h^2)$ since $M$ is locally Lipschitz at positive $s,t$, also at a prime-power corner. Calibration uses the same mixture in the reference.

There is a different behavior at $s=t>0$. The full width-one spectrum gives $D_hM(0)/h=Z^{-1}\log h+O(1)$ as $h\downarrow0$, from $M(t)=1+|t|\log|t|/(2Z)+O(|t|)$. For the shared preparation the unshifted normalized square therefore diverges to $+\infty$. To read the finite jump at $u=2s$, use the center $(s+\sqrt h,t-\sqrt h)$, which is interior for small $h$. Now $v=2\sqrt h$ and the local explicit formula gives $M''(v)=O(1/v)$ on the positive side near zero. Consequently $|D_hM(2\sqrt h)|/h=O(\sqrt h)$ and the measured limit is $J(2s)$. If either physical delay is exactly zero then $R(s,0)=R(0,t)=0$. An interior four-corner protocol requires positive delays so both signs of the offsets are available. These limits are population statements. [Local logarithmic term](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm)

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

**How precisely can endpoint counts predict a small order defect?** Use the [forward and inverse-leg calibration](#mirror-inverse-leg-calibrates-order) with known equal short angles $t$ and an unknown fixed axis inner product $d\in(-1,1)$. Put $u=\sin^2(t/2),\ C=1-u$. The quantity to estimate is the separation $D=1-r=2u^2(1-d^2)$ between the two possible orders. Each group makes $n$ independent Bell measurements per setting. The frequencies $\hat p_\pm$ estimate $p_\pm=(C\mp ud)^2$.

`ARGUED` Direct substitution gives the unbiased estimate $1+\cos^2 t-\hat p_+-\hat p_-$. Its variance is $V/n$, where $V=p_+(1-p_+)+p_-(1-p_-)=4u+O(u^2)$. The quantity of interest is of order $u^2$. To maintain a fixed relative root mean square error, this estimator needs a number of shots per setting of order $u^{-3}$, or $t^{-6}$.

Alternatively, use the difference $Z=\hat p_--\hat p_+$. Its mean $\mu=4Cud$ carries the axis inner product, and its variance is again $V/n$. Take $Z_1,Z_2$ from two independent groups. Independence gives

$$
\widehat D=2u^2-\frac{Z_1Z_2}{8C^2},\qquad
\mathbb E\widehat D=D,\qquad
\operatorname{Var}(\widehat D)=\frac{2\mu^2 V/n+(V/n)^2}{64C^4}.
$$

For each fixed $|d|<1$, choosing $n$ to be a sufficiently large constant times $u^{-1}$ attains the specified relative root mean square precision. This costs order $t^{-2}$ shots as $t$ shrinks. Within this independent Bell measurement scheme the order is necessary if one estimator must attain relative root mean square error at most $1\%$ at both $d=0$ and $d=1/2$. The target values are $2u^2$ and $3u^2/2$. Thresholding at their midpoint discriminates them reliably by the second-moment bound. Yet if $nu\to0$, each shot fails to return with probability $O(u)$, and both settings yield the identical all-returns record with probability tending to one. These counts estimate a property of the two fixed gates. The [order test](#mirror-unknown-axis-short-order-budget) addresses the separate task of identifying the route taken by an unknown sample.

<a id="mirror-native-unknown-angle-minimax"></a>

**How should an observer allocate spin weights if only a range of relative rotation angles is calibrated?** `MODEL` Use the [parallel comparator](#mirror-native-parallel-angle-comparator) with $k$ ordinary calls per slot and zero false flags on every projectively equal pair. The alternative half-angle lies in $[\theta_0,\pi/2]$. Put $x=\cos\theta$ and $c=\cos\theta_0$. For the Chebyshev polynomial $U_\ell$ of the second kind, $f_\ell(x)=U_\ell(x)/(\ell+1)$ is the normalized spin character.

`ARGUED` With arbitrary parallel reference systems and endpoint measurements, the minimum worst-case miss probability is
$$
\min_{\substack{w_\ell\ge0,\ \sum w_\ell=1\\ \ell=k,k-2,\ldots}}
\ \max_{0\le x\le c}\left|\sum_\ell w_\ell f_\ell(x)\right|^2.
$$
Hold the first slot at identity and purify the input. Zero false flags give the miss effect eigenvalue one on the identity output. Its expectation on the alternative is at least the squared output overlap. Averaging over the unknown axis bounds the mean squared overlap below by the squared modulus of its mean. The latter amplitude is the character sum above, with weights equal to the input probabilities of the spin sectors. The same weights apply for every candidate angle. Conversely, coherently combine the corresponding cross-slot spin singlets with these weights and test for return to the input. For every axis and angle the return probability equals the squared character sum. The optimization thus supplies an attainable performance bound.

At $k=2$ the amplitude is $1-t(1-x^2)$, with $0\le t=4w_2/3\le4/3$. It is monotone in $x^2$, so the endpoints determine its largest absolute value. For $c^2\le1/2$, taking $t=2/(2-c^2)$ gives opposite endpoint values of equal magnitude and optimal miss probability $[c^2/(2-c^2)]^2$. For $c^2>1/2$, take $t=4/3$, giving $[(4c^2-1)/3]^2$. For a single nonzero half-angle with $(k+1)\theta<\pi$, all characters are positive and $\sin y/y$ decreases on $(0,\pi)$. The highest-spin singlet alone then minimizes misses.

<a id="mirror-native-angle-band-chebyshev-threshold"></a>

**When can a spin preparation attain the best polynomial error bound over a continuous band of rotation angles?** `MODEL` Use the [zero-false-flag parallel comparator](#mirror-native-unknown-angle-minimax) with $N\ge2$ calls per side and $c=\cos\theta_0\in(0,1)$. Let $T_N(\cos t)=\cos(Nt)$ be the first-kind Chebyshev polynomial. Among real polynomials of degree at most $N$ with $A(1)=1$, the unique minimizer of $\max_{[-c,c]}|A|$ is
$$
A_*(x)=\frac{T_N(x/c)}{T_N(1/c)} .
$$
Interpolate at the descending nodes $x_i=c\cos(i\pi/N)$. The sign of the $i$th Lagrange basis function at $1$ is $(-1)^i$. Interpolation of $A(1)$ together with $T_N(x_i/c)=(-1)^i$ gives $1\le\max|A|\,T_N(1/c)$. Equality fixes the value at every node and hence the whole polynomial. Spin amplitudes have parity $N$, so their maximum modulus is the same on $[0,c]$.

`ARGUED` A physical amplitude must also be a convex combination of the normalized characters $U_\ell(x)/(\ell+1)$. This holds for $A_*$ exactly when
$$
N(1-c^2)=N\sin^2\theta_0\ \ge1 .
$$
Write $\lambda=1/c$. At $\lambda=1$, the identity $T_N=(U_N-U_{N-2})/2$ leaves just the $U_{N-2}$ coefficient negative. Every character coefficient of $T_N(\lambda x)$ is nondecreasing in $\lambda\ge1$. Indeed the derivative is $NxU_{N-1}(\lambda x)$. To verify its coefficient signs expand the generating function $(1-2x\lambda t+t^2)^{-1}$ as
$$
\sum_{m\ge0}(\lambda^2-1)^m t^{2m}
\left(\sum_{\ell\ge0}U_\ell(x)(\lambda t)^\ell\right)^{m+1}.
$$
The product formula $U_iU_j=\sum_{r=0}^{\min(i,j)}U_{i+j-2r}$ preserves coefficient positivity, as does multiplication by $x=U_1/2$. Comparing the two highest powers in $T_N(\lambda x)$ gives the $U_{N-2}$ coefficient $\lambda^{N-2}((N-1)\lambda^2-N)/2$. Its nonnegativity is the stated threshold. Since $U_\ell(1)=\ell+1$, normalization at $1$ converts the nonnegative coefficients to probability weights.

At and above the threshold the optimal worst-case miss probability is exactly $\operatorname{sech}^2(N\operatorname{arcosh}(1/c))$. Below it the feasible weights form a compact set and the unique alternating polynomial is infeasible, so the optimal miss probability is strictly larger. For a fixed nondegenerate angle band this also gives the eventual exponential decay rate with the call count.

<a id="mirror-native-narrow-angle-confidence"></a>

**How many parallel calls resolve short arcs when both the smallest angle and the tolerated miss probability shrink?** `MODEL` Use the [angle-band comparator](#mirror-native-angle-band-chebyshev-threshold) on all relative half-angles $\theta\in[\theta_0,\pi/2]$, allowing zero false flags on equal gates. Put $c=\cos\theta_0\in(0,1)$, $\eta=\operatorname{arcosh}(1/c)$, and let $N_{\min}$ be the minimum per-slot parallel count for worst-case miss probability at most $\delta\in(0,1)$. The first-kind Chebyshev extremal bound gives $N_{\min}\eta\ge\operatorname{arcosh}(\delta^{-1/2})$.

`ARGUED` An alternative preparation available at every $N$ has amplitude $U_N(x/c)/U_N(1/c)$, since dilation preserves nonnegative character coefficients for the second-kind polynomial. On $0\le x\le c$ the largest modulus of $U_N(x/c)$ is $N+1$, attained at $x=c$. The worst-case miss probability of this preparation is therefore
$$
\left(\frac{(N+1)\sinh\eta}{\sinh((N+1)\eta)}\right)^2 .
$$
Write $L=\log(1/\sqrt\delta)$ and $y=(N+1)\eta$. For $\eta\le1,\ y\ge1$, the return amplitude is bounded by $6y e^{-y}$. For sufficiently large $L$, choosing $y\ge L+2\log L+4$ and rounding the call count up makes this at most $e^{-L}$. The lower bound and $\eta/\theta_0\to1$ then give, along every joint limit $\theta_0\downarrow0,\ \delta\downarrow0$,
$$
N_{\min}\sim\frac{\log(1/\sqrt\delta)}{\theta_0}.
$$
For instance, suppose both legs have small spatial angle $t$ and their axes stay at least a fixed $\beta_{\min}\in(0,\pi/2]$ away from both parallel and antiparallel alignment. A universal instrument for testing reversed order may use the half-angle floor $\theta_0=2\arcsin(\sin^2(t/2)\sin\beta_{\min})$. Covering the entire band from this floor to $\pi/2$ takes asymptotically $\log(1/\delta)/(t^2\sin\beta_{\min})$ calls on each side.

<a id="mirror-three-rational-clock-fringes"></a>

**Can a full fringe scan tell the observer how much weight each equal-budget path carries?** `MODEL` Choose three arcs $\nu=(1/2,1/3,0)$ with the same master beat. Their [rational equatorial clock readings](#mirror-s-arc-rational-equatorial-budget) are $q=(3/5,4/5,1)$. Prepare a pure state with probabilities $p_j$ on three orthogonal path labels, apply phases $\theta q_j$ and project back onto the prepared state. The return probability is $|A_p(\theta)|^2$, with $A_p(\theta)=\sum_jp_j e^{i\theta q_j}$. This specifies both the phase coupling and the output measurement.

`ARGUED` Compare the preparations $p=(1,5,6)/12$ and $w=(3,7,2)/12$. Set $z=e^{i\theta/5}$. Removing the common factor $e^{3i\theta/5}$ from the amplitudes leaves

$$
F(z)=\frac{(1+2z)(1+3z)}{12},\qquad
G(z)=\frac{(1+2z)(3+z)}{12}.
$$

On the unit circle $|1+3z|=|3+z|$, so the return probabilities coincide at **every** $\theta$. Yet the middle clock has respective weights $5/12$ and $7/12$. Reading the middle path directly at the equator on separately prepared trials resolves the ambiguity. An alternative endpoint test requires a calibrated coherent phase reference. Apply the identity on one arm of a control qubit and the phase evolution on the other. Its bright-port probability is $(1+\operatorname{Re}A)/2$. At $\theta=5\pi$ the original return probability is $1/36$ in both cases, while the reference gives bright-port probabilities $5/12$ and $7/12$. The local clocks and the global beat are the same throughout. The additional measurement distinguishes the path populations hidden behind the coincident fringes.

<a id="mirror-three-rational-clock-phase-inversion"></a>

**Which single phase setting resolves all three path weights best?** `MODEL` Keep the [three rational clocks](#mirror-three-rational-clock-fringes) and read two referenced quadratures at the same $\theta$. They give the complex amplitude $A=\sum_jp_jv_j$, where $v_j=e^{i\theta q_j}$. One real quadrature is an affine function on the probability triangle and leaves indistinguishable interior populations. The two quadratures together locate the weighted centroid of the three phase points $v_j$.

`ARGUED` At $\theta=10\pi/3$ the three phase points in order are $1,e^{2\pi i/3},e^{4\pi i/3}$. Inversion and error conversion then take the form

$$
p_j=\frac{1+2\operatorname{Re}(A\overline{v_j})}{3},
\qquad \|\Delta p\|_2=\sqrt{2/3}\,|\Delta A|.
$$

The design maximizes the smallest amplitude response $|\Delta A|/\|\Delta p\|_2$ over real zero-sum perturbations. To bound this response, subtract their mean $\bar v$ from the three phase columns. The two squared singular values of the resulting real map on the zero-sum plane sum to $\sum_j|v_j-\bar v|^2=3-|\sum_jv_j|^2/3\le3$. The smaller squared value is at most $3/2$. The equilateral setting attains $3/2$ in both directions, giving the stated conversion. Equality requires the three unit phases to have zero sum, so they form an equilateral triangle. All optimal settings therefore satisfy $\theta/5\equiv\pm2\pi/3\pmod{2\pi}$. This criterion concerns errors in calibrated complex amplitude. With finite quadrature counts their sampling variances must be propagated separately.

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
