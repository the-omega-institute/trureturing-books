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

**Which reading changes when the memory window rotates, the spherical lune reverses or the path is marked?** `MODEL` At $\nu=1/2$ the [rational budget](#mirror-s-arc-rational-equatorial-budget) gives the unit vector $u=(3/5,4/5)$. Use the line spanned by a unit vector $m$ as a Euclidean memory window and record the squared projection $|\langle u,m\rangle|^2$ and the squared orthogonal remainder. The window $m=(1,0)$ gives $(9/25,16/25)$, while $m=(4/5,3/5)$ gives $(576/625,49/625)$. Both pairs sum to one. Rotating this readout leaves the proper time of the same worldline unchanged. A clock interpretation of the projection calls for a physical calibration such as the preceding protocol.

`ARGUED` In a separate angular experiment, take the north pole $p$ of the unit Bloch sphere and equatorial points $a=(1,0,0)$ and $b=(\cos\phi,\sin\phi,0)$. For $-\pi<\phi<\pi$ their real Gram determinant is $\sin^2\phi$. With $P_s=(I+s\cdot\sigma)/2$, the ordered Bargmann product $\operatorname{tr}(P_pP_aP_b)=(1+\cos\phi+i\sin\phi)/4$ has argument $\phi/2$. Travel north to south on the meridian through $a$ and return north through $b$. The oriented solid angle of this two-meridian lune is $2\phi$, giving Berry phase $-\phi$ modulo $2\pi$ for adiabatic transport of the positive eigenstate aligned with its field. At $\phi=\pm\pi/2$ both real Gram determinants equal one, yet the two oriented lune phases have opposite signs. The Bargmann product above compares three projectors, while the closed lune follows two meridians through distinct equatorial points. [Berry's original paper](https://doi.org/10.1098/rspa.1984.0023)

<a id="mirror-s-arc-lune-gram-width"></a>

**Can the real Gram determinant and handedness still leave the width of a lune ambiguous?** `MODEL / ARGUED` For the [two-meridian lune](#mirror-s-arc-observer-window-lune) take the north pole $p=(0,0,1)$ and the two equatorial marks $a=(1,0,0)$ and $b=(\cos\phi,\sin\phi,0)$. The real Gram determinant of these three vectors is $g=\sin^2\phi$. Even with the handedness $\chi=\operatorname{sgn}[p\cdot(a\times b)]$, two widths remain for $0<g<1$. Retaining the signed entry $c=a\cdot b$ of the real Gram matrix gives the principal angle $\phi=\operatorname{atan2}(\chi\sqrt g,c)$ and oriented solid angle $2\phi$. With $P_s=(I+s\cdot\sigma)/2$, the four-point Bargmann product in the order $p,a,-p,b$ is $\operatorname{tr}(P_pP_aP_{-p}P_b)=(\cos\phi+i\sin\phi)/4$. A three-point trace containing both poles vanishes by cyclicity and $P_pP_{-p}=0$. The phase of this four-point trace is $+\phi$. Adiabatic transport of the positive eigenstate along the oriented loop gives Berry phase $-\phi\bmod 2\pi$. [Berry’s adiabatic geometric phase](https://doi.org/10.1098/rspa.1984.0023)

`CERT` Choose $b_\pm=(\pm3/5,4/5,0)$. Both have $g=16/25$ and positive handedness, with widths $\arctan(4/3)$ and $\pi-\arctan(4/3)$. If the equatorial marker can be prepared in its pure state $P_{b_\pm}$, a single binary measurement setting along $a$ gives a $P_a$ click probability of $4/5$ or $1/5$. An absolute probability error bound $e<3/10$ separates the hypotheses for every allowed error. At $e=3/10$ the reported probability $1/2$ is compatible with both.

Suppose the unknown marker is chosen once with equal priors and supplied in $N$ identical pure-state copies. Their single-copy squared overlap is $\operatorname{tr}(P_{b_+}P_{b_-})=16/25$. With arbitrary measurements, diagonalizing the equally weighted density-matrix difference on the span of the two product states gives minimum average error $[1-\sqrt{1-(16/25)^N}]/2$. The error is about $0.011119$ for $N=7$ and $0.007087$ for $N=8$, so eight copies first reach a $1\%$ error target. Measuring the fixed $a$ axis on every copy and taking a majority vote with fair tie breaking gives the upper binomial tail at individual error probability $1/5$, plus half the tie probability. The error is about $0.011654$ for $N=11,12$ and first falls below $0.01$ at $N=13$. These budgets concern identification from the equatorial marker states. [Acín et al., multiple-copy pure-state discrimination](https://doi.org/10.1103/PhysRevA.71.032338)

For two equal-amplitude arms coupled to normalized marker states $m_1,m_2$, put $d=\langle m_1|m_2\rangle$ and include a tunable reference in the relative phase $\Delta$. A balanced recombiner gives port probabilities $(1\pm\operatorname{Re}(d e^{i\Delta}))/2$. Ignoring orthogonal markers gives half the counts at either port. Identical markers permit a full fringe scan. Removing the final recombiner makes the detectors read the separate arm populations, also one half each at balanced input. Choosing a readout basis, recording an arm and selecting the first executable gate in a classical rule list are independently specifiable operations. [Experimental realization of Wheeler's delayed choice](https://arxiv.org/abs/quant-ph/0610241)

<a id="ou-memory-lune-assisted-fringes"></a>

**Can the lune phase be read using only the markers inside the memory window?** `MODEL` Give the two arms of the [lune interferometer](#mirror-s-arc-observer-window-lune) equal clock budgets and equal amplitudes. Prepare a normalized pure marker $\psi_j$ on path $j=0,1$, shared between a measurable memory $M$ and an inaccessible environment $E$, both finite dimensional. Scanning the reference phase directly gives visibility $V_0=|\langle\psi_0|\psi_1\rangle|$. In a path discrimination experiment with equal priors, the best single-copy guess using the entire marker succeeds with probability $(1+\sqrt{1-V_0^2})/2$. Measuring the sign of the difference of the marker projections attains it. [Frozen identity for pure-marker overlap and distinguishability](lean:D5/S3/Quantum/PureState/RecordCoherenceComplementarity.pure_record_distinguishability_coherence_complementarity) · [Watrous, Chapter 3](https://cs.uwaterloo.ca/~watrous/TQI/)

`ARGUED` First take unit local states $m_j,e_j$ and product markers $\psi_j=m_j\otimes e_j$. Measure $M$, align the reference phase for each outcome, and pool all counts. The largest recoverable visibility is $|\langle e_0|e_1\rangle|$. For any measurement effect $F_k$, the outcome probability times its visibility is $|\langle e_0|e_1\rangle|\,|\langle m_0|F_k|m_1\rangle|$. Cauchy–Schwarz and $\sum_kF_k=I$ bound the sum of the second factors by one. In the two-dimensional span of the memory markers, take an orthonormal eigenbasis $u,v$ for the difference of their projections and measure in $(u\pm v)/\sqrt2$. Each outcome is equally probable on the two paths, attaining the bound. For collinear memory markers the direct scan already attains it.

Take orthogonal $m_0,m_1$ and $e_0=(1,0)$, $e_1=(3/5,4/5)$. Ignoring the memory gives probability one half at each port. Transport the positive spin eigenstate adiabatically, compensate relative dynamical and instrumental phases, and coherently recombine the balanced arms. Apply the same outcome-dependent marker phase correction for both orientations. Setting the reference phase to $\pi/2$ then gives relative phase $\pi/2-\phi$. The ideal positive-port probabilities are $4/5$ and $1/5$ for lune orientations $\phi=+\pi/2$ and $-\pi/2$, respectively. Orthogonal inaccessible markers suppress the contrast for every memory outcome.

For entangled markers let $X=\operatorname{Tr}_E|\psi_1\rangle\langle\psi_0|$ and $\rho_j^E=\operatorname{Tr}_M|\psi_j\rangle\langle\psi_j|$. The optimal average visibility of the same experiment is $\|X\|_1=\|\sqrt{\rho_0^E}\sqrt{\rho_1^E}\|_1$, the unsquared fidelity. After assigning a phase $|z_k|=1$ to each outcome, $\sum_k z_kF_k$ has operator norm at most one by Cauchy–Schwarz for the measurement effects. The corrected contrast is therefore at most $\|X\|_1$. Choose a unitary $U$ attaining $|\operatorname{tr}(UX)|=\|X\|_1$. Its spectral projections give a measurement attaining the bound. Uhlmann’s theorem identifies this optimal unitary overlap with the fidelity of the inaccessible marker states. [Miatto et al., Eqs. (3)–(6)](https://doi.org/10.1103/PhysRevA.92.062331) · [Watrous, Theorem 3.22](https://cs.uwaterloo.ca/~watrous/TQI/)

<a id="mirror-s-arc-stationary-meridian-pin"></a>

**Do a common arrival time and stationary action select a unique meridian?** `MODEL` Take the unit sphere, a fixed duration $T>0$, moment of inertia $I>0$, and action $S[n]=(I/2)\int_0^T|\dot n|^2dt$. For a north-to-south traversal put $a=m\pi/T$ with $m$ a positive odd integer. At each azimuth $\phi$ the great-circle path $n_\phi(t)=(\sin(at)\cos\phi,\sin(at)\sin\phi,\cos(at))$ satisfies $\ddot n_\phi=-a^2 n_\phi$. Its first action variation vanishes for tangent variations with fixed endpoints. Its action is $S_m=I m^2\pi^2/(2T)$. All azimuths have the same action at fixed $m$. The same arrival time also admits a stationary $m=3$ path with nine times the shortest-arc action.

`ARGUED` Set $e_\phi=(-\sin\phi,\cos\phi,0)$. For $f(0)=f(T)=0$ take the transverse spherical perturbation $n_\epsilon=\cos(\epsilon f)n_\phi+\sin(\epsilon f)e_\phi$. Direct differentiation gives $|\dot n_\epsilon|^2=a^2\cos^2(\epsilon f)+\epsilon^2\dot f^2$. The second variation and its eigenvalues for the sine modes $f_k(t)=\sin(k\pi t/T)$ are
$$
S''(0)=I\int_0^T(\dot f^2-a^2f^2)\,dt,\qquad
\lambda_k=I\pi^2(k^2-m^2)/T^2,\quad k=1,2,\ldots .
$$
On the shortest arc, $m=1$, changing the azimuth produces the nonzero Jacobi field $\partial_\phi n_\phi=\sin(\pi t/T)e_\phi$ with eigenvalue zero. Every meridian crosses the equator at $T/2$, so recording only whether the equator was reached preserves this degeneracy. Prescribing one particular equatorial point at $T/2$ imposes $f(T/2)=0$. Expanding in Dirichlet sine modes on each half raises the lowest transverse eigenvalue to $3I\pi^2/T^2$. On the $m=3$ path, the $k=2$ mode still obeys the midpoint constraint and has eigenvalue $-5I\pi^2/T^2$. This perturbation lowers the action while preserving all three events. [Second variation of geodesic energy, §3.5](https://loeh.app.uni-regensburg.de/teaching/diffgeo_ws2021/lecture_notes.pdf)

Coherently summing stationary paths requires an azimuthal integration measure, path amplitudes and a detector model. Transporting a spin eigenstate aligned with the Bloch-sphere direction adds a geometric phase for the lune enclosed by two meridians under that spin-transport protocol. [Meridian lune, Berry phase and recombination](#mirror-s-arc-observer-window-lune)

<a id="mirror-s-arc-unread-cut"></a>

**When does an extra orthogonal path record preserve an endpoint reading?** `MODEL` In the two-dimensional slice of the [memory-window experiment](#mirror-s-arc-observer-window-lune), let the endpoint detector project onto the unit vector $(3/5,4/5)$. Inputs $(1,1)/\sqrt2$ and $(1,-1)/\sqrt2$ give click probabilities $49/50$ and $1/50$, respectively. Now couple the two coordinate directions to orthogonal marker states halfway through and sum over the marker outcomes at the endpoint. Both inputs give $(9/25+16/25)/2=1/2$. Repeating this same sharp record within each coordinate branch preserves the weights of the two branches.

`ARGUED` In a finite-dimensional complex inner-product space, let $P$ and $F=I-P$ project onto the two intermediate alternatives. Include the common evolution from the midpoint to the detector in the endpoint effect $0\le E\le I$, so a midpoint preparation $\rho$ gives a direct click probability $\operatorname{tr}(\rho E)$. Couple the alternatives to unit marker states $a,b$ by $V\psi=P\psi\otimes a+F\psi\otimes b$, and put $d=\langle a|b\rangle$. From this point the detector acts on the system alone. Summing over the marker outcomes gives the effective detector
$$
E_d=V^*(E\otimes I)V=PEP+FEF+dPEF+\bar d FEP.
$$
The largest change in click probability over all preparations is
$$
\max_{\rho}\big|\operatorname{tr}\rho(E-E_d)\big|=|1-d|\,\|PEF\|_{\rm op}.
$$
The left side is the operator norm of a self-adjoint difference. In the two-branch decomposition its diagonal blocks vanish. Its upper-right block is $C=(1-d)PEF$ and its lower-left block is $C^*$. Squaring gives diagonal blocks $CC^*$ and $C^*C$, yielding the stated norm. For $d=0$, ignoring the record updates the system state by $\rho\mapsto P\rho P+F\rho F$. Thus for $d\ne1$ the readings agree on every input exactly when $PE=EP$. In the example $\|PEF\|_{\rm op}=12/25$. With $b=-a$ the marker states occupy the same ray. The coupling introduces a relative minus sign. Scanning the input phase retains the original fringe visibility $24/25$, and the maximum change in click probability at a fixed setting is also $24/25$. The criterion tests a specified marker coupling and endpoint detector. Applying it to the first eligible Ω-FRACTRAN gate requires a physical coupling between the gate and its marker. [Lüders on the state change in a measurement](https://arxiv.org/abs/quant-ph/0403007)

<a id="mirror-s-arc-ordered-luders-cuts"></a>

**Can an endpoint detector tell the order of two cuts along different axes?** `MODEL` Perform an ideal binary projective measurement of a qubit along the unit Bloch axis $n$, then discard the record. For input Bloch vector $r$, the operation retains its component along the axis, $D_n(r)=(r\cdot n)n$. Use a fresh marker along $m$ for the second measurement, take the evolution between measurements to be the identity, and compare orders with the same input and binary endpoint detector. Put $c=n\cdot m$. Applying $n$ first and $m$ second gives $c(r\cdot n)m$, while reversing them gives $c(r\cdot m)n$. [A single marker and its detector](#mirror-s-arc-unread-cut)

`ARGUED` If the two output Bloch vectors differ by $v$, measuring along $v$ gives the maximum click-probability gap $|v|/2$ among binary detectors. The difference between the two orders is $c(n\times m)\times r$. Taking a pure input perpendicular to $n\times m$ gives the maximum order-dependent gap $|c|\sqrt{1-c^2}/2$. Comparing a single $n$ cut with $n$ followed by $m$ gives the output difference $(r\cdot n)(n-cm)$ and maximum gap $\sqrt{1-c^2}/2$. Perpendicular axes give the completely mixed state in both orders, while omitting the second cut can change the click probability by $1/2$. With $n=(1,0,0)$ and $m=(3/5,4/5,0)$ the two maxima are $6/25$ and $2/5$. The former is attained with input $r=n$ and a detector along the second coordinate.

Suppose the readout axis is oriented exclusively by the signed units $h$ reachable from $1$ in §38.18, by taking $h\mathbf i\bar h$. The $24$ units give only three unoriented coordinate axes. Conjugation preserves real part and the Hurwitz units, whose purely imaginary members are $\pm\mathbf i,\pm\mathbf j,\pm\mathbf k$. All six belong to the orbit. Reversing cuts in these bases always gives zero endpoint contrast. The additional calibrated oblique axis in the example gives a detectable contrast. Now insert the same positive $90^\circ$ rotation about the third axis between the two measurements. With $n$ along the first axis, $m$ along the second and input $r=n$, measuring $n$ first leaves $m$ at the endpoint, while the reverse order leaves the zero vector. A detector along $m$ gives $1$ and $1/2$, respectively. The intervening evolution therefore also requires calibration. [Signed orbit of the native gates](#mirror-octant-native-endpoint-length)

<a id="mirror-s-arc-retained-clock-angle"></a>

**Can an observer calibrate the arc parameter by retaining both outcomes?** `MODEL` In the [two-axis readout](#mirror-s-arc-ordered-luders-cuts), retain the sign from each ideal projective measurement, with identity evolution between them and a calibrated positive direction for each detector. Use the [arc parameter](#mirror-s-arc-rational-equatorial-budget) to specify the angle between the Bloch axes, setting $q=n\cdot m=(1-\nu^2)/(1+\nu^2)$ and $r=|n\times m|=2\nu/(1+\nu^2)$ for $0\le\nu\le1$.

`ARGUED` Write $u$ for the input Bloch vector. The first sign $s\in\{-1,+1\}$ occurs with probability $(1+s\,n\cdot u)/2$ and leaves the conditional Bloch vector $sn$. The conditional probability for the second sign $t$ is $(1+stq)/2$. Multiplication and summation over unequal signs give a disagreement probability independent of the input,
$$
p=\Pr(s\ne t)=\frac{1-q}{2}=\frac{\nu^2}{1+\nu^2}.
$$
Measuring the same oriented axis twice gives $p=0$. At $\nu=1/3$ one has $p=1/10$. Reset independently for $N$ pairs, retain both signs from each pair, and use the first disagreement to detect the changed axis. The miss probability is $(9/10)^N$, about $0.05233$ after $28$ pairs and $0.04710$ after $29$. This calculation assumes accurate records.

The disagreement rate also predicts the endpoint gaps from the preceding experiment with unread markers. Since $q=1-2p$ and $r=2\sqrt{p(1-p)}$, the maximum probability change from omitting the second mark is $\sqrt{p(1-p)}$. Exchanging the marks gives $(1-2p)\sqrt{p(1-p)}$. Separate preparations with both signs retained and with only the endpoint read can test these predictions against one another. Here $q$ directly measures the cosine of an angle between axes. A clock calibration additionally requires a specified trajectory and speed.

<a id="mirror-s-arc-two-cut-transport"></a>

**Which records distinguish the direction of an unknown transport between cuts?** `MODEL` Place the same unknown qubit unitary between the two ideal measurements in the [signed-outcome experiment](#mirror-s-arc-retained-clock-angle), and let $R\in\mathrm{SO}(3)$ denote its Bloch rotation. Choose the first axis $e_i$ and the second axis $e_j$ from three Cartesian axes with calibrated signs. Record $s,t\in\{-1,1\}$ at the two detectors. After the first sign $s$ the state points along $se_i$, and it reaches the second detector along $sRe_i$. Hence
$$
\mathbb E[st]=e_j\cdot R e_i=R_{ji}.
$$
This correlation is independent of the first detector's input. Use the first and second coordinate axes as initial settings, each followed by the three possible final settings. The six correlations give all entries of the first two columns $a,b$. The third column of a positively oriented orthonormal frame is $a\times b$. If each correlation estimate has absolute error at most $\epsilon$, the two estimated columns each have Euclidean error at most $\sqrt3\epsilon$. Expanding their cross product gives a third-column error at most $2\sqrt3\epsilon+3\epsilon^2$ for this direct reconstruction.

`ARGUED` Discarding both signs and only asking for the largest click difference at a further terminal detector after [reversing the two cuts](#mirror-s-arc-ordered-luders-cuts) loses directional information. For $i\ne j$, the two output Bloch vectors are $R_{ji}r_i e_j$ and $R_{ij}r_j e_i$ for input $r$. Measuring along their difference and maximizing over $|r|\le1$ gives $\max(|R_{ji}|,|R_{ij}|)/2$. All such peak contrasts are invariant under replacing $R$ by $R^{\mathsf T}$. Positive and negative $90^\circ$ rotations about the third axis both give peak contrast $1/2$ for the first and second axes. With both signs retained and the first axis followed by the second, their products $st$ are always $+1$ and $-1$, respectively. One pair distinguishes these two specified transports in an ideal apparatus.

<a id="mirror-s-arc-two-cut-affine-transport"></a>

**How can two cuts distinguish transported information from a device that resets the state?** `MODEL` Extend the [rotation between readouts](#mirror-s-arc-two-cut-transport) to a fixed qubit channel with Bloch action $v\mapsto Av+b$. The first detector's label affects this channel only through the conditional state it prepares. Perform ideal measurements along $n,m$, keeping both signs $s,t\in\{-1,1\}$. Write $h=n\cdot u$ for the known input polarization, $a=m\cdot An$ for the transfer component, and $d=m\cdot b$ for the offset along the detector axis. For each sign $s$ that occurs, $\mathbb E[t\mid s]=sa+d$, while $\mathbb E[s]=h$. The endpoint mean $M=\mathbb E[t]$ and the sign correlation $C=\mathbb E[st]$ therefore satisfy
$$
M=ha+d,\qquad C=a+hd.
$$
`ARGUED` For $|h|<1$ the readings give $a=(C-hM)/(1-h^2)$ and $d=(M-hC)/(1-h^2)$. If each measured input to the inversion has absolute error at most $\epsilon$ and $h$ is calibrated exactly, each reconstructed component has error at most $\epsilon/(1-|h|)$. A maximally mixed input sets $h=0$, giving $C=a$ and $M=d$ directly. Nine ordered pairs of signed Cartesian axes then give the nine entries of $A$ and the three components of $b$.

A fully polarized preparation can obscure a reset. Start on the positive third axis and measure that axis first. Identity transmission and a device that always resets to the positive third axis give the same final state for this preparation, for every endpoint direction. Start instead with a maximally mixed state and measure the third axis at both detectors. Identity transmission gives $(C,M)=(1,0)$, and the reset gives $(0,1)$. The preparation used to compare the two paths determines which distinction can be observed.

<a id="mirror-s-arc-fractran-click-memory"></a>

**A divisibility rule can reproduce a click rate. What correlations would two clicks reveal?** `MODEL` Take the rational unit vector $(3/5,4/5)$ and prescribe its first squared coordinate $9/25$ as the click rate. A scalar controller adds $9$ to its residue each tick. On reaching $25$ it subtracts $25$ and records a click. Any block of $25$ ticks contains nine clicks, whatever the initial residue. A click leaves a residue of at most $8$, which reaches at most $17$ on the next tick, so adjacent ticks never both click.

`ARGUED` Take a reduced fraction $p=m/q$ with $0<m<q$. Assign distinct primes $s_j$ to the residues $j=0,\ldots,q-1$ and another prime $o$ to the click count. Start with $N=s_j$. Include one scalar FRACTRAN fraction per residue,
$$
f_j=\frac{o^{b_j}s_{(j+m)\bmod q}}{s_j},\qquad b_j=\left\lfloor\frac{j+m}{q}\right\rfloor .
$$
Exactly one fraction, $f_j$, is eligible on the integer $o^c s_j$, since the state prime in its numerator differs from the denominator. Each crossing of a multiple of $q$ writes one factor of $o$. After $n$ ticks its exponent is $C_n=\lfloor(j+nm)/q\rfloor$, giving $|C_n-np|<1$. If the initial residue is uniform, the click probability at every tick is $p$. Bits $q$ ticks apart agree identically, so their joint click probability is $p$. Independent preparations give $p^2$. At $9/25$ the difference is $144/625$. [Conway's definition of a fraction program](https://doi.org/10.1007/978-1-4612-4808-8_2)

A deterministic finite controller emitting one bit per tick, with a write-only count that never feeds back, eventually follows a cycle of length $L$ on each infinite run. If that run has limiting frequency $m/q$, its integer number of clicks per cycle is $Lm/q$, so $q$ divides $L$. The residue construction attains this lower bound with $q$ control states. It supplies a reproducible classical record for comparisons between paths. An implementation with the 64 fixed bilateral rotors of §38.18 would require a decomposition of these fractions into those gates.

<a id="mirror-s-arc-hexagram-click-memory"></a>

**How much memory do the 64 hexagram gates need to generate nine clicks in a 25-tick cycle?** `MODEL` Start from the signed rotor $x=1$. On each tick the controller uses the current rotor and its auxiliary memory to choose one gate $x\mapsto Lx\bar R$ from §38.18, emit a bit, and update the auxiliary memory. It uses the same rule at every tick, with a lookup on the full current state and a write-only output. The [scalar fraction program](#mirror-s-arc-fractran-click-memory) specifies the desired click record.

Each factor $L,R$ is one of the eight Hurwitz units with real part $1/2$. Write $H$ for the full set of $24$ signed units. One step from $1$ reaches the $23$ units other than $-1$. For any $x\in H$, conjugation $R\mapsto xR\bar x$ preserves $H$ and the real part, so it permutes the eight gate factors. Right multiplication of $Lx\bar R$ by $\bar x$ gives $L\overline{xR\bar x}$. Thus the successors of $x$ are precisely $H\setminus\{-x\}$, including $x$ itself. [Gate orbit of the signed units](#mirror-octant-native-endpoint-length)

`ARGUED` Since $9/25$ is in lowest terms, a time-homogeneous deterministic finite controller attaining that frequency on one infinite run must eventually have a cycle of length divisible by $25$. The $24$ rotor states alone cannot hold it. **One auxiliary bit suffices.** Choose representatives $h_1=1,h_2,\ldots,h_{12}$ of the twelve antipodal pairs. With the bit at zero, visit $h_1,\ldots,h_{12},-h_1,\ldots,-h_{12}$ in order. Move next to $(h_1,1)$ and choose $L=R$ to fix the rotor $1$ while resetting the bit and returning to $(h_1,0)$. Each pair of successive rotors is connected by a single native gate. Assign to the $n$th joint state the output $\lfloor9(n+1)/25\rfloor-\lfloor9n/25\rfloor$, where $n=0,\ldots,24$ labels a row of the state table. The cycle visits $25$ distinct joint states and reads a single row per tick.

An observer who retains just the ray $\{x,-x\}$ and selects the next operation from that ray and the auxiliary symbol has only twelve distinguishable positions per symbol. The same period requires at least three symbols. Every ray has a one-step transition to every ray, since at most one of the two destination lifts is antipodal to the input. Use all twelve rays with each of the first two symbols and a single ray with the third, then link the $25$ joint states in cyclic order. The memory counted here can be rewritten each tick. The controller table specifies both the output and the memory update.

<a id="mirror-s-arc-rotor-finite-click-test"></a>

**How many ticks rule out a rotor that generates the record from its current state alone?** `MODEL` Read the exact bit sequence from the [25-tick counter](#mirror-s-arc-hexagram-click-memory). Its initial residue $j$ may be unknown. Bit $n$, starting at $n=0$, is $w_n(j)=\lfloor(j+9(n+1))/25\rfloor-\lfloor(j+9n)/25\rfloor$. The competing controller has $S$ states and uses the same deterministic state-dependent rule at every tick.

`ARGUED` An infinite run passes through $t$ transient states and then repeats with period $p$, where $t+p\le S$. If the first $L$ bits agree with the counter, the common suffix after the transient has periods $25$ and $p$. Put $g=\gcd(25,p)$. The Fine–Wilf periodicity theorem gives this suffix period $g$ once its length reaches $25+p-g$. For $S<25$ and $L=S+24$ this condition holds, and the suffix contains at least $25$ bits. Any $25$ consecutive bits within it repeat a block of length $g$, so their number of clicks is divisible by $25/g$. The true count is nine, which is coprime to $25$, whereas $g<25$. This contradiction rules out the proposed run. [Fine and Wilf's periodicity theorem](https://doi.org/10.1090/S0002-9939-1965-0174934-9)

The worst case can be checked for each of the two readouts. For a signed rotor $S=24$ and **48 ticks suffice**. With $j=17$, copying the first $13$ bits and looping over the next $11$ matches the first $47$ bits. Assign the first $24$ bits in order to the [preceding list of rotors](#mirror-s-arc-hexagram-click-memory) and let the last state $-h_{12}$ jump back to $-h_2$, an available gate transition. For the ray readout $S=12$ and **36 ticks suffice**. With $j=0$, copying the first bit and looping over the next $11$ matches the first $35$. The complete transition graph on twelve rays admits this path. Substitution into $w_n$ gives the first differing bit in each case. Both minimum lengths are uniform over initial phases and assume exact bitwise observation.

<a id="mirror-s-arc-click-bit-errors"></a>

**How long must the observer read if one recorded bit can be wrong?** `MODEL` Continue the [25-tick experiment](#mirror-s-arc-rotor-finite-click-test). Tick positions are known. Under either candidate mechanism, up to $e$ bits in the entire length-$L$ record may be flipped. Guaranteed discrimination requires every pair of error-free records from different mechanisms to have Hamming distance greater than $2e$. If their distance is at most $2e$, divide the mismatching positions into two sets of size at most $e$ to obtain a record compatible with both.

`ARGUED` For a deterministic controller with $S$ states and eventual period $p\le S$, allow the first $t=S-p$ bits to be chosen freely. This includes any sequence that starts repeating earlier. For target phase $j$, group the later ticks by $(n-t)\bmod p$. Write $z_k,u_k$ for the numbers of zeros and ones in group $k$. Choosing each periodic bit by majority yields the smallest mismatch count $\sum_k\min(z_k,u_k)$. Minimizing over all $25$ initial phases and all $p$ gives the distance from the target family to these finite-state outputs. The minimum distance is nondecreasing in record length because truncating a longer candidate gives another candidate.

| Bit flips permitted in the entire record $e$ | Shortest record for twelve rays | Shortest record for 24 signed rotors |
|---:|---:|---:|
| 0 | 36 | 48 |
| 1 | 47 | 62 |
| 2 | 58 | 76 |
| 3 | 69 | 87 |

`CERT` Substitution of $w_n(j)$ from the previous experiment gives minimum distance $2e+1$ at each tabulated length and $2e$ one tick earlier. Native gate tables attain the shorter-record examples. For the ray case use initial residues $0,0,0,1$ in the four rows, with $t=1,p=11$. For the signed case take $j=17$ throughout, with $t=13,p=11$ for $e=0$ and $t=10,p=14$ in the remaining rows. Follow the preceding ordering of the $24$ signed states and send the last state back to $-h_2$ or $h_{11}$, respectively. Both transitions are available. The majority bit in each cycle position supplies the example's output table. Allowing one recording error under either account therefore costs another $11$ ticks beyond the original $36$ for rays, or another $14$ beyond $48$ for signed rotors.

<a id="mirror-s-arc-reunion-spin-fringe"></a>

**How much interference can two routes with the same proper time produce?** `MODEL` Equip the [Taiji reunion experiment](#mirror-s-arc-reunion-gyroscope) with ideal coherent control of the two arms. Prepare equal path amplitudes and calibrate phases introduced by splitting, driving and recombining them. For equal masses the free-particle term $-mc^2\tau$ in the action is equal on both routes. Choose the normal to the plane as the $z$-axis. Assume that the only path-dependent internal evolution is the continuous spin-$1/2$ lift of the Fermi–Walker rotation starting at the identity. The relative operator is $U=\exp(-i\Delta\sigma_z/2)$ for the unwrapped angle $\Delta=2\pi(\gamma-1)$.

`ARGUED` With spin density matrix $\rho=(I+\boldsymbol r\cdot\boldsymbol\sigma)/2$, scan a controlled phase $\varphi$. One output probability is $(1+\operatorname{Re}(e^{i\varphi}C))/2$, where
$$
C=\operatorname{tr}(\rho U)=\cos(\Delta/2)-i r_z\sin(\Delta/2).
$$
The visibility is $|C|$. At $\gamma=5/4$ it ranges from $1/\sqrt2$ to $1$ as the spin preparation varies. At $\gamma=3/2$, a preparation with $r_z=0$ extinguishes the fringe while the two proper times are equal. At $\gamma=2$ the vector gyroscopes align again and the lift is $-I$. Every spin preparation then has full visibility, with the fringe shifted by $\pi$ relative to the calibrated reference.

Align $z$ with the quaternion axis $\mathbf i$ by representing $\mathbf i$ as $-i\sigma_z$. Starting at $1$, the §38.18 gate words would have to reach the three **endpoints** $\exp(\mathbf i\pi/4),\mathbf i,-1$, respectively. In the [signed 64-gate orbit](#mirror-octant-native-endpoint-length) the first target is inaccessible and the last two require at least one and two instructions, respectively, with both minima attained. The continuous paths supply the relative angle, the gate words compare endpoints on the specified input, and the fringe reading requires coherent arms.

<a id="mirror-s-arc-speed-permutation-spin"></a>

**Can two speed assignments on the same S guide agree on both clocks and vector gyroscopes?** `MODEL` Use the flat laboratory, equal-split S guide and reflected return of the [Taiji reunion experiment](#mirror-s-arc-reunion-gyroscope). Divide each closed guide into eight arcs of length $d=\pi R/4$. On the outer circle the velocity turns by $-\pi/4$ on every segment. On the S guide the successive turns are $(\pi/2)(-1,-1,+1,+1,+1,+1,-1,-1)$. Compare two preparations that depart and reunite at the same slow velocity. Transport a torque-free gyroscope by the Fermi–Walker law and measure its angle in instantaneous rest axes obtained by a standard rotation-free boost of the laboratory axes. Allow ideal longitudinal speed pulses at joins with a common tangent.

`ARGUED` Put $\beta_j=v_j/c$, $\gamma_j=(1-\beta_j^2)^{-1/2}$ and let $\Delta\theta_j$ be the signed turn on segment $j$. The laboratory time $T$, proper time $\tau$, and continuously tracked gyroscope angle $\Psi$ obey
$$
\frac{cT}{d}=\sum_{j=1}^8\frac1{\beta_j},\qquad
\frac{c\tau}{d}=\sum_{j=1}^8\frac1{\gamma_j\beta_j},\qquad
\Psi=-\sum_{j=1}^8(\gamma_j-1)\Delta\theta_j.
$$
The last expression integrates Thomas–Wigner precession on each constant-speed arc. The boosts across a longitudinal pulse are collinear and add zero rotation. The two clock readings depend only on how many segments use each speed, while the gyroscope angle also depends on which turn is taken at high speed.

`CERT` Take seven segments at $5c/13$ and one at $35c/37$, with respective Lorentz factors $13/12,37/12$. Put the fast segment at position 2 in one run and position 3 in the other. Both give $cT/d=674/35$ and $c\tau/d=120/7$, hence $\tau/T=300/337$. The second schedule reaches the center at the end of segment 2 later by $54d/(35c)$, having accumulated $72d/(35c)$ more proper time. At the end of segment 3 both cumulative times agree again. The signed turns cancel on the all-slow S path. With one fast segment the gyroscope angles are respectively $+\pi$ and $-\pi$, which produce the same vector rotation. Use the two transports as coherently controlled arms with a common initial spin frame. With $z$ normal to the plane, their continuous spin-$1/2$ lifts are $\exp(-i\Psi\sigma_z/2)$. Their relative lift is $-I$, shifting the balanced-port interference fringe by $\pi$ after calibration of driving and recombination phases. On the outer circle the same speed exchange gives $\Psi=2\pi/3$ in both runs and relative lift $I$. Both guides use the same spacetime Fermi–Walker law. A coherent reference reads the relative sign. [Spin lift and reunion-port readout](#mirror-s-arc-reunion-spin-fringe)

<a id="mirror-native-cyclic-spin-clock"></a>

**Does the choice of starting tick affect what an interferometer can read about transport order?** `MODEL` Use three §38.18 bilateral gates $G_u(q)=u q\bar b$ with common right rotor $b=(1+i+j+k)/2$. Their left rotors are $a_A=b$, $a_B=(1+i-j-k)/2$ and $a_C=(1-i-j+k)/2$, at addresses $30030,2002,5005$ respectively. Use each gate once per period, with a fixed duration per address. Drawing a starting tick uniformly on each periodic word gives the same one-step law at every tick for the forward and reverse orders, and the same total time. The reverse order still applies each gate in its forward direction.

`CERT` The common right factor is $\bar b^3=-1$, so the complete three-gate action on every input is left multiplication by one signed unit quaternion $U$. Direct multiplication in chronological execution order gives

| Execution order | $ABC$ | $BCA$ | $CAB$ | $ACB,\ CBA,\ BAC$ |
|---|---:|---:|---:|---:|
| Total transport $U$ | $-k$ | $-i$ | $+j$ | $-1$ |

For example, $U_{ABC}=-a_Ca_Ba_A=-k$. Moving the first gate to the end takes the composite $M$ to $G_1 M G_1^{-1}$. Changing the starting tick thus stays within one conjugacy class. Three ticks is the minimum length for this test of order with an unknown starting tick, since reversing a two-tick word already gives a cyclic shift.

`ARGUED` Implement the total left rotor by $(i,j,k)\mapsto-i(\sigma_x,\sigma_y,\sigma_z)$. Compare its signed coherent implementation against an identity arm, calibrating the instrumental phase $\delta$. A balanced port gives $p_\delta=(1+\operatorname{Re}[e^{i\delta}\operatorname{tr}(\rho U)])/2$. An unpolarized input $\rho=I/2$ reads the normalized trace. At $\delta=0$ all three forward starts give probability $1/2$ and all three reverse starts give zero. A reference-phase scan yields visibilities zero and one respectively, distinguishing the direction even with the starting tick hidden. This readout requires preserving each transport’s sign relative to the reference arm. [Spin-interferometer readout convention](#mirror-s-arc-reunion-spin-fringe)

For a repeatably prepared starting tick, fix the input Bloch vector to $(0,3/5,4/5)$ in laboratory coordinates and set $\delta=-\pi/2$. The three forward starts then have click probabilities $9/10,1/2,1/5$. Absolute probability errors below $3/20$ distinguish all three. Conjugating the probe along with the transport as the starting tick changes leaves $\operatorname{tr}(\rho U)$ invariant. If the start is redrawn uniformly for each trial and its label is discarded, the port reports the average of the corresponding probabilities.

<a id="mirror-native-three-axis-clock-semigroup"></a>

**Which continuous three-axis readings compose when one arc and two arcs have different lengths?** `MODEL` Let short arcs of angles $a,b$ meet at a right angle, with direct arc angle $c$, all below $\pi/2$. Set $T(a)=-K\log\cos a$ for $K>0$. The spherical identity $\cos c=\cos a\cos b$ gives $T(c)=T(a)+T(b)$. Read the unoriented axis by conjugation with the left rotor, with $i\to j\to k\to i$ as the forward direction. Label no net change, one forward change, and one reverse change by $0,1,2$ modulo three. Assume independent increments over disjoint clock intervals, a law depending only on elapsed time, and probability tending to one of retaining the initial axis as $t\downarrow0$. [Orthogonal short arcs and the logarithmic clock](ch03-s04-s03-native-directions-and-loop-calibration.md#calibration-ou-right-loop-orientations)

`ARGUED` Write $p_j(t)$ for these probabilities, put $\omega=e^{2\pi i/3}$ and let $z(t)=\sum_{j=0}^2p_j(t)\omega^j$. Composition gives $z(t+s)=z(t)z(s)$. A zero would persist under repeated halving, contradicting continuity at zero and $z(0)=1$. A continuous logarithm near zero is additive there, giving $z(t)=e^{\kappa t}$ for a complex constant $\kappa$ and then for all nonnegative times by composition. Fourier inversion yields $p_j=(1+2\operatorname{Re}(z\omega^{-j}))/3$. In particular, all three probabilities are right differentiable at zero. The rates $\lambda_+=p_1'(0+)$ and $\lambda_-=p_2'(0+)$ are nonnegative because the two probabilities start at zero. Differentiating gives

$$
z(t)=\exp\!\left(\left[-\frac32(\lambda_++\lambda_-)+i\frac{\sqrt3}{2}(\lambda_+-\lambda_-)\right]t\right).
$$

Conversely, take independent forward and reverse Poisson counts with these rates, and reduce their difference modulo three. This realizes every law in the formula. The distribution of the final axis on the direct arc equals the distribution obtained by composing the increments on the two orthogonal arcs.

An interval can contain no gate event, with probability $e^{-(\lambda_++\lambda_-)t}$. Requiring exactly one native gate in every shortened interval would always move the unoriented axis. For two independent half-steps to have the same law as one such full step, the forward half-step probability $r$ must satisfy $2r(1-r)=0$, the probability of returning to the starting axis. The directions would then be deterministic and alternate across successive dyadic levels. A change of axis at arbitrarily small positive times precludes continuity at zero. This equality concerns the probabilities of the specified observations. A coherent path-amplitude model also requires phases and a recombination rule.

<a id="mirror-native-cyclic-corner-time"></a>

**If two words give the same endpoint map on every input, can the intermediate point on the longer route also be a finite-clock right corner?** `MODEL` Take $C(q)=bq\bar b$ with $b=(1+i+j+k)/2$. A single $C$ and two applications of $C^{-1}$ agree on every input. For a real unit quaternion $q=(w,x,y,z)$ let $m=C^{-1}q$ be the intermediate point and $d=Cq$ the endpoint. Connect successive points by short great-circle arcs in the unit three-sphere. For each arc with positive endpoint inner product $u$, use the clock $-K\log u$, $K>0$.

`ARGUED` The action of $C$ cycles the three imaginary coordinates. Every off-diagonal entry of the Gram matrix of $q,m,d$ equals $u=w^2+xy+yz+zx$. For $0<u<1$, the two unit tangents from $m$ towards $q,d$ are $(q-um)/\sqrt{1-u^2}$ and $(d-um)/\sqrt{1-u^2}$. Their angle $\beta$ satisfies

$$
\epsilon=\cos\beta=\frac{u-u^2}{1-u^2}=\frac{u}{1+u},\qquad
T_{\rm two}-T_{\rm one}=-K\log u=K\log\frac{1-\epsilon}{\epsilon}.
$$

All three candidate arcs carry the same clock cost. Every $0<u<1$ is realized by $q=(\sqrt u,\sqrt{1-u},0,0)$. As this gate orbit approaches a right corner, the excess clock time diverges at the displayed rate. At $u=0$, for example $q=i$, all three ordinary arc lengths are $\pi/2$ and the tangents at the intermediate point are perpendicular. Both logarithmic times diverge there. The excess time is defined on $u>0$ and has the one-sided limit just derived. At $u=1$ all three points coincide, so the corner angle is undefined there and tends to $\pi/3$ from within the domain. The full endpoint maps agree throughout this example, with a distinct, measurable time difference once the arc clock is specified.

<a id="mirror-native-correlated-step-directions"></a>

**When can two gates with correlated directions give the one-gate reading in the same frame?** `MODEL` Keep the [one-step axis measurement](#mirror-native-one-two-random-frames) on $(i,j,k)$. Each of the two steps has forward-cycle probability $p$, as does the single step, and their joint law is now part of the preparation. Let $e$ be the probability that their directions differ. Equal marginals force each of the two opposite-direction orders to have probability $e/2$. The composed axis thus has distribution $(e,1-p-e/2,p-e/2)$.

`ARGUED` In comparison with the one-step law $(0,p,1-p)$, the differences on the two noninitial axes are $e/2\pm(2p-1)$. The total variation distance is

$$
d_{\rm TV}=\frac e2+\max\left\{\frac e2,|2p-1|\right\}.
$$

The axis laws coincide exactly when the directions are fair and the two steps always take the same direction. This condition suffices for the axis measurement. To compare the entire gates one must also specify the bilateral rotors.

Let $b=(1+i+j+k)/2$ and use $G_+(q)=bq\bar b$ and $G_-(q)=\bar bqb$. Since $b^3=-1$, we have $G_+^2=G_-$ and $G_-^2=G_+$. Draw a fair sign $S$. Execute $G_S$ once in one arm and $G_{-S}$ twice in the other. In each paired realization the two arms give the same output for every input quaternion. On axis $i$ with $S=+$, the first arm follows $i\to j$ and the second follows $i\to k\to j$. Consecutive axes are perpendicular on each leg. Recording the intermediate $k$ distinguishes the second route. The composition specifies the endpoint map. A clock comparison also requires a timing law for the segments in each arm.

<a id="mirror-native-one-two-random-frames"></a>

**Can one transported axis distinguish one gate from two when a recorded endpoint agrees?** `MODEL` A native §38.18 gate acts by $T(q)=Lq\bar R$. Either factor can be any of the eight rotors $(1\pm i\pm j\pm k)/2$. The two factors within a draw may be dependent. Draw the single gate from a fixed distribution and draw both gates in the two-step word independently from that same distribution. The observer has calibrated unoriented axes $i,j,k$ and can evaluate the same realized gate or word on inputs $1,i$. Their relative orientation is $T(i)\overline{T(1)}=Li\bar L$, with the total left rotor for a word. If the preparations use $R=L$ throughout, the endpoint from input $1$ is always $1$ in both experiments.

`ARGUED` Each left rotor acts on the three unoriented axes by a forward or reverse three-cycle. Every diagonal entry of the conjugation rotation matrix is the sum of two squared coordinates minus the other two, hence zero. The other entries are in $\{0,\pm1\}$, and each column is a unit vector. The resulting axis permutation has no fixed point and must be a three-cycle. Let $p$ be the probability of the forward cycle sending $i$ to $j$. Adding the steps modulo three gives the one-gate and two-gate distributions on axes $(i,j,k)$,

$$
u=(0,p,1-p),\qquad v=(2p(1-p),(1-p)^2,p^2).
$$

Returning to $i$ takes opposite directions on the two steps. For total variation $\tfrac12\sum_a|u_a-v_a|$, symmetry reduces the calculation to $p\ge1/2$. With $p_*=(\sqrt5-1)/2$, the distance is $2p(1-p)$ on $[1/2,p_*]$ and $p-(1-p)^2$ on $[p_*,1]$. The first expression decreases and the second increases, giving the sharp bound

$$
d_{\rm TV}(u,v)\ge 2(\sqrt5-2).
$$

For $b=(1+i+j+k)/2$, choose $L=R=b$ with probability $p_*$ and $L=R=\bar b$ otherwise. This attains the bound while fixing the recorded endpoint. Retaining the transported axis separates the two predicted distributions by at least about $0.4721$ in total variation. The comparison uses independent steps and a common calibrated frame. Matching the external duration of the two routes requires an additional segment-time calibration. [Gate order and spin transport](#mirror-native-cyclic-spin-clock)

<a id="mirror-native-one-two-chiral-readout"></a>

**Which phase measurement distinguishes one gate from a two-gate realization of the same bilateral transport?** `MODEL` Native address $30030$ has rotor pair $(b,b)$ with $b=(1+i+j+k)/2$, and address $1$ has the inverse pair $(\bar b,\bar b)$. Execute $30030$ once in one arm and $1$ twice in the other in a common frame. Since $b^3=-1$, the second word has rotor pair $(-b,-b)$. For every quaternion $q$ we have $(-b)q\overline{(-b)}=bq\bar b$. Even the full four real coordinates give the same endpoint transport. For $q=i$ the two routes are $i\to j$ and $i\to k\to j$. Interpolating by short great-circle arcs between successive axes gives total lengths $\pi/2$ and $\pi$. At the same angular speed they take different times. [Single-sided signs of native half-turn words](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-halfturn-spinor-corner)

`ARGUED` The relative element for these words in the cover $\operatorname{Spin}(4)=\mathrm{SU}(2)_L\times\mathrm{SU}(2)_R$ of four-dimensional rotations is the central pair $(-1,-1)$. Suppose an instrument can coherently apply the **specified signed left rotor in each arm** to the same normalized chiral spinor $\psi$, with calibrated relative scalar phase. The outputs are $b\psi$ and $-b\psi$, giving bright-port probability $\|(b\psi-b\psi)/2\|^2=0$ at zero recombination phase. A control using the same lift in both arms gives probability $1$. An implementation of only the bilateral quaternion map specifies the rotation. The chiral reading additionally requires implementing its chosen lift and preserving the relative sign.

<a id="mirror-native-three-axis-coherent-cut"></a>

**If two orthogonal arcs have the clock time of the direct arc, can reading the path label at the junction change the final probability?** `MODEL` Use the [logarithmic arc clock on three axis labels](#mirror-native-three-axis-clock-semigroup). Two equal acute arcs meet at a right angle, so the direct arc satisfies $\cos c=\cos^2a$ and $T(c)=2T(a)$. Supply three orthogonal coherent modes for the axis labels $0,1,2$. Let $S$ shift the label forward and $S^{-1}=S^2$ shift it backward. A step $uS+vS^{-1}$ with complex amplitudes for the two shifts is unitary only if $u\bar v=0$ and $|u|^2+|v|^2=1$. This follows by expanding its adjoint product in the linearly independent matrices $I,S,S^2$. An amplitude for retaining the label allows both directions to occur in a coherent step on these three modes.

`ARGUED` The equal-mode projector is $\Pi=(I+S+S^2)/3$. Choose a coupling frequency $\omega>0$ and propagator $U(t)=I+(e^{-i\omega t}-1)\Pi$. Taking $\cos a=e^{-\pi/(K\omega)}$ gives each leg clock time $T(a)=-K\log\cos a=\pi/\omega$. The half-time propagator is the rational matrix $I-2\Pi$, and the full propagator is the identity. Starting in mode $0$, the amplitudes at the junction are $1/3,-2/3,-2/3$. With coherence preserved, the three contributions to the return amplitude sum to one. If an ideal label measurement is made and its result discarded at the junction, the conditional probability of returning from each label on the second leg equals its probability of arrival on the first leg. The final return probability is

$$
\left(\frac19\right)^2+2\left(\frac49\right)^2=\frac{11}{27}.
$$

A junction channel $\rho\mapsto\lambda\rho+(1-\lambda)\operatorname{diag}\rho$, $0\le\lambda\le1$, gives return probability $(11+16\lambda)/27$. The clock time, both propagators, and endpoint probes are fixed throughout. This finite sum of path amplitudes uses the specified three-mode coupler and junction operation. The native gates supply the cyclic labels.

<a id="mirror-native-three-mode-prime-visibility"></a>

**Can a prime echo separate spectral phase averaging from a midpoint record?** `MODEL` Use the equal-time three-mode coupler above. Its return-amplitude weights are $w=(1,4,4)/9$. At the junction phase mode $j$ by $e^{id_j\Gamma_j}$, with signed ordinates drawn from the centered width-one Poisson law. Write $M(s)=\mathbb E\cos(s\Gamma)=Y(s)/Z$. Within each trial the randomly chosen sharing partition assigns one draw to each block, independently between blocks. Let $c_{ij}$ be the probability that modes $i,j$ share a draw. An additional unread label measurement occurs independently with probability $1-\lambda$. Take $(d_0,d_1,d_2)=(0,s,-s)$, keeping the geometric clock fixed while scanning the phase gain. The midpoint channel multiplies each off-diagonal entry by $\lambda\mathbb E e^{i(d_i\Gamma_i-d_j\Gamma_j)}$. Thus the return probability is
$$
 P(s)=\frac{11}{27}+\frac{\lambda}{81}
 \left(16M(s)+32\bigl(c_{12}M(2s)+(1-c_{12})M(s)^2\bigr)\right).
$$
The value $P(0)=(11+16\lambda)/27$ calibrates the residual visibility. If the apparatus retains the actual draws, applying the inverse phases within that trial before the second leg restores this value at every delay. A fully recorded and discarded label gives $11/27$ even after this phase reversal. [Equal-time coupler and junction measurement](#mirror-native-three-axis-coherent-cut)

`ARGUED` At $s_*=\log(2)/2$, only the shared-pair term reaches the first prime. The right-minus-left slope jump is $(64/81)\lambda c_{12}J$, where $J=\log(2)/(\sqrt2 Z)$. More generally, phase modes $i,j$ oppositely and leave the third unphased. The jump is $4\lambda w_iw_j c_{ij}J$. Three choices recover all three pairwise sharing rates for $\lambda>0$. Draws that coincide by chance contribute to the independent term. [Paired-zero explicit formula and its slope jumps](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

`CERT` For modes $1,2$, take $d=10^{-3}$ and estimate the jump by $(P(s_*+d)-2P(s_*)+P(s_*-d))/d$. If each probability has absolute error at most $10^{-4}$, the jump error is below $0.93$. In fact $0.04586<Z<0.04614$ and the explicit formula gives $|M''|<110$ away from the prime on $[0.28,0.73]$, using $(Z+2\cosh(0.365)+(1-e^{-0.56})^{-1})/Z$. Within $0.01$ of $s_*$, a centered secant of half-width $0.05$ and $|M|\le1$ give $|M'|\le20+110(0.05)/2<23$. The formula for $P$ then gives $|P''|<527$ on either side of $s_*$ in this neighborhood. The three-point jump error is bounded by $527d+4\times10^{-4}/d$. At $\lambda=1$ the jump is zero for $c_{12}=0$ and exceeds $8$ for $c_{12}=1$, so a threshold of $4$ distinguishes these two models. [Full-spectrum normalization bounds](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-prime-fractions-rational-certificate)

A single application of this diagonal phase channel on one three-mode input depends only on the pairwise rates, even if all delays and output measurements are varied. When $\lambda=0$, the averaged channel completely dephases the mode for every partition mixture. From this channel alone the three-way sharing fraction $q$ can be anywhere in $[0,1]$. At positive visibility the channel determines the pairwise rates. For fixed feasible pairwise rates the exact compatible interval is
$$
\max\!\left(0,\frac{c_{01}+c_{02}+c_{12}-1}{2}\right)\le q\le\min_{i<j}c_{ij}.
$$
Indeed, the three pair-only fractions are $c_{ij}-q$, and the independent fraction is $1-\sum_{i<j}c_{ij}+2q$. For instance, $1/4$ all shared and $3/4$ independent gives the same entire channel as assigning $1/4$ to each of the three pair-only partitions and $1/4$ to the independent one. This ambiguity concerns one use of the phase channel. The [three-detector experiment](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-triple-prime-fractions) also measures a joint three-click probability.

<a id="mirror-native-three-mode-joint-phase"></a>

**Can two probes in the same trial determine the remaining three-way sharing fraction?** `MODEL` Prepare two distinguishable three-mode probes in $(|0,1\rangle+|2,2\rangle)/\sqrt2$. Apply the same diagonal phase unitary to each probe, with phase $s\Gamma_j$ on mode $j$ and with the **same realized triplet** $(\Gamma_0,\Gamma_1,\Gamma_2)$ throughout that trial. A projection back onto the prepared superposition has probability $(1+C)/2$, where $C=\mathbb E\cos(s(\Gamma_0+\Gamma_1-2\Gamma_2))$. This requires coherent preparation and joint readout. If the two-history coherence has a known constant visibility $v>0$, the observed contrast is $vC$ and zero delay calibrates $v$.

`ARGUED` Put $a=M(s)$ and $b=M(2s)$. The five partitions (all shared, only $01$, only $02$, only $12$, independent) have contrasts $1,b^2,a^2,a^2,a^2b$. Using the [pairwise sharing rates](#mirror-native-three-mode-prime-visibility), we obtain
$$
 C=a^2b+c_{01}(b^2-a^2b)+(c_{02}+c_{12})(a^2-a^2b)+qA,\qquad
 A=(1-b)(1+b-2a^2).
$$
Because $1+b=2\mathbb E\cos^2(s\Gamma)$, the coefficient is $2(1-b)\operatorname{Var}(\cos(s\Gamma))$. This formula gives the exact nondegeneracy condition for this probe. Redrawing the whole triplet independently for the second probe gives a product of one-use channels, which preserves the one-use ambiguity.

`CERT` At $s=1/20$ the [full-spectrum interpolation](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-prime-fractions-rational-certificate) yields $0.0892<a<0.1021$ and $-0.1566<b<-0.1440$. Use $h=1/10$ and evaluate the stated bound for $1-M$ at $h/2,h$, with the same calibrated $Z$ and $Y(h)$ intervals. Endpoint substitution gives $0.94<A<0.98$. For exact pairwise rates and spectral calibration, an absolute error $\eta$ in $C$ gives an error at most $\eta/0.94$ in $q$. The two preparations with $c_{01}=c_{02}=c_{12}=1/4$ and $q=1/4$ or $0$ differ in joint projection probability by $vA/8>0.1175v$. Together with the three pair rates, this one joint setting determines the weights of all five partitions.

<a id="mirror-native-three-mode-partition-visibility"></a>

**How many probes identify sharing fractions if each partition has its own unknown visibility?** `MODEL` In each trial draw the partition $\pi$ with probability $p_\pi$ and its three signed ordinates as above. All probes in that trial use the same triplet. Given $\pi$, each probe retains its coherence with probability $v_\pi$ and otherwise its mode is fully dephased. These events are independent between probes and independent of the ordinates given $\pi$. The visibility is the same for every mode pair and every delay, including zero. For two mode histories differing on exactly $r$ probes, their off-diagonal entry is multiplied by the sum of the partition phase factors weighted by $p_\pi v_\pi^r$. A single surviving off-diagonal factor is required on each differing probe.

`CERT` Even strictly positive visibilities allow two preparations to agree on **every** experiment with at most two parallel probes. In the order (all shared, only $01$, only $02$, only $12$, independent) choose either $m=(4,2,2,2,5)$ or $m=(2,4,4,4,1)$, and set
$$
p_\pi=m_\pi^2/53,\qquad v_\pi=1/m_\pi.
$$
For $r=1$ the weight sum is $15/53$, and the weight on partitions sharing any specified pair is $6/53$ in both models. These numbers fix every one-coordinate coherence for arbitrary delays. For $r=2$ every partition has weight $1/53$ in both models. The diagonal entries agree as well, so arbitrary parallel input states and output measurements give identical results. At zero delays take the three-probe superposition $(|0,0,0\rangle+|1,1,1\rangle)/\sqrt2$ and project back onto it. Its contrast is $\sum_\pi p_\pi v_\pi^3$. The two projection probabilities now differ by exactly $3/1060$.

`ARGUED` Three parallel probes also suffice in general for positive visibilities. For each $r=2,3$ reconstruct the five weights $x_\pi=p_\pi v_\pi^r$ using five settings. Use an equal superposition of two histories differing on **all** $r$ probes. To extend a shorter phase test, append a distinct pair of mode labels at zero delay on each additional probe. Those probes still undergo dephasing. Zero delays throughout give the total $X=\sum x_\pi$ from the contrast $2P-1$. For each of the three mode pairs put opposite delays $s,-s$ on the first probe's two labels and zero delays on the others. With $a=M(s)$, $b=M(2s)$ and $B_{ij}=\sum_{\pi:i\sim_\pi j}x_\pi$, the contrast is $a^2X+(b-a^2)B_{ij}$. Finally apply the [two-history setting](#mirror-native-three-mode-joint-phase) to two probes, using zero delay on any remaining probe. Its contrast is
$$
 a^2bX+B_{01}(b^2-a^2b)+(B_{02}+B_{12})(a^2-a^2b)
       +(1-b)(1+b-2a^2)x_{\rm all}.
$$
At $s=1/20$ the full-spectrum bounds give $|b-a^2|>0.15$ and $(1-b)(1+b-2a^2)>0.94$. The three pair totals and $x_{\rm all}$ determine all five weights by subtraction. For the resulting $y_\pi=p_\pi v_\pi^2$ and $z_\pi=p_\pi v_\pi^3$, each positive $y_\pi$ yields $v_\pi=z_\pi/y_\pi$ and $p_\pi=y_\pi^3/z_\pi^2$. With all visibilities positive the ten settings determine every partition probability and each populated partition’s visibility. For $y_\pi=0$ the probability then vanishes and the data allow any positive visibility for that unpopulated partition. If zero visibility is allowed, the residual mass $1-\sum_{y_\pi>0}p_\pi$ can be distributed arbitrarily over the classes with $y_\pi=0$. Each such class receiving positive mass must have zero visibility.

<a id="mirror-native-three-mode-dictionary-tags"></a>

**If different draws can be correlated, can an observed coincidence establish shared sampling?** `MODEL` Take a finite dictionary of signed ordinates with common marginal $\mu(g)>0$, and suppose the entire triplet law $P$ is known. A fraction $q$ uses one draw from $\mu$ for all three modes. In the remaining trials three separately assigned draws may have any coupling with those marginals. The exact compatible interval is
$$
 0\le q\le\min_g P(g,g,g)/\mu(g).
$$
Subtracting $q\mu(g)$ from each diagonal atom must leave a nonnegative measure. Conversely, for $q<1$ divide the residual by $1-q$ to obtain a coupling with the required marginals. At $q=1$ the diagonal law is forced. For a concrete spectral example condition the signed Poisson law on the first pair $\pm\gamma_1$. Three independent fair signs give the same triplet law as sharing a fair sign in $1/4$ of trials and otherwise drawing uniformly from the six nonconstant sign triples. The compatible interval is $[0,1/4]$. Any number of phase probes using that triplet and responding only to its values has identical statistics in the two preparations.

`ARGUED` A source calibration can identify all five sharing fractions even when the numerical ordinates assigned to distinct blocks are correlated. Give each actual draw a fresh independent Bernoulli tag of known bias $p$, independent of the ordinates and of the sharing partition. Copy the tag to every mode assigned to that draw. On every calibration trial record all three source tags $T_i$, without selecting trials on spectral or port outcomes. Put $X_i=T_i-p$. If modes $i,j$ use one draw with probability $c_{ij}$ and all three use one draw with probability $q$, then
$$
 \mathbb E(X_iX_j)=p(1-p)c_{ij},\qquad
 \mathbb E(X_0X_1X_2)=p(1-p)(1-2p)q.
$$
In a pair-only or all-separate partition the triple product contains an independent centered singleton. In the all-shared partition it has the third central moment of a Bernoulli variable. Taking the logical AND of two fresh fair bits per draw implements $p=1/4$, with coefficients $3/16$ and $3/32$. The three pair-only fractions are $c_{ij}-q$, and the all-separate fraction is $1-\sum_{i<j}c_{ij}+2q$. This calibration requires access to the draw assignment at the source and works without measuring the occupied mode on the coherent path.

For a fair tag, set $S_i=2T_i-1$. Simultaneous sign reversal preserves the entire tag law, giving
$$
 \Pr(S=s)=\frac18\left(1+\sum_{i<j}c_{ij}s_i s_j\right),\qquad s_i\in\{-1,1\}.
$$
Thus fair tags with the same pairwise sharing rates also have identical three-tag records. Bias supplies the missing third moment. [Single-use ambiguity at fixed pair rates](#mirror-native-three-mode-prime-visibility)

<a id="mirror-native-tetra-record-phase-threshold"></a>

**How much uniform loss of coherence lets scalar phase noise explain four tetrahedral records?** `MODEL` Four paths with matched clocks leave records $e_1=(1,0)$ and $e_{2+k}=(1/\sqrt3,\sqrt{2/3}\,e^{2\pi ik/3})$ for $k=0,1,2$ in the same two-level environment. Write $G_{ij}=e_i^*e_j$. Mixing this preparation with complete dephasing gives $C(p)=pG+(1-p)I$ for $0\le p\le1$. Measure the pairwise complex overlaps in a common phase reference with normalized diagonal. Tetrahedral records in phase damping are studied by [Kayser, Luoma and Strunz](https://doi.org/10.1103/PhysRevA.92.052117).

`ARGUED` Direct calculation gives $\sum_j e_je_j^*=2I_2$, hence $G^2=2G$, and $|G_{ij}|=1/\sqrt3$ for $i\ne j$. Put $P=G/2$ and measure $F(C)=\operatorname{tr}(PC)/4$. Then $P$ is a projector and $F(C(p))=(1+p)/2$. Maximizing over unit scalar phases $z_j$ aligns the four summands for each two-level unit vector $\psi$, giving

$$
\max_{|z_j|=1}F(zz^*)=\frac18\left(\max_{\|\psi\|=1}\sum_j|e_j^*\psi|\right)^2
=\frac{2+\sqrt3}{4}.
$$

To evaluate the last maximum let $x_j=|e_j^*\psi|^2$. The four unit Bloch vectors $n_j$ are vertices of a regular tetrahedron, so $\sum n_j=0$ and $\sum n_j n_j^\top=4I_3/3$. Writing $u$ for the unit Bloch vector of $\psi$ gives $x_j=(1+n_j\cdot u)/2$, hence $\sum x_j=2$ and $\sum x_j^2=4/3$. If one entry is zero or one, the other three must be equal. At any constrained extremum with $0<x_j<1$, $1/(2\sqrt{x_j})$ is affine in $x_j$. Strict convexity allows at most two distinct values. If one value occurs only once, the two constraints put that entry on the boundary. In the remaining interior case the values $(1\pm1/\sqrt3)/2$ each occur twice. Here $\bigl(\sum\sqrt{x_j}\bigr)^2=4+4\sqrt{2/3}$. The two boundary cases give $6$ and $4+2\sqrt3$. The maximum is attained at $\psi=e_1$.

Conversely let $A=\sqrt3G+(1-\sqrt3)I$. All entries of its four columns have modulus one. Sampling those columns equally gives $AA^*/4=C(\sqrt3/2)$. Independent fair signs have correlation matrix $I$, and mixing with them covers all $0\le p\le\sqrt3/2$. Thus precisely those $p$ admit a mixture of arbitrarily correlated scalar phases in this family. If every complex off-diagonal overlap has absolute error at most $\epsilon$, their twelve contributions to $F$ give total error at most $\sqrt3\,\epsilon/2$. An observed value above $(2+\sqrt3)/4$ by more than that margin excludes the entire scalar phase model.

<a id="mirror-native-three-record-phase-mixtures"></a>

**If all overlaps of three path records are known, can a single use of the junction identify the mechanism that produced them?** `MODEL` At the [equal-clock three-mode junction](#mirror-native-three-axis-coherent-cut), label $j$ is retained while the environment enters a unit state $e_j$. The path may be prepared and measured arbitrarily, and the environment is discarded after that use. For $G_{jk}=\langle e_j,e_k\rangle$ linear in its second argument, the $jk$ entry of the path density matrix is multiplied by $G_{kj}$. Applying random scalar phases $z_j$ of unit magnitude to the paths and averaging also gives this form, with $G_{jk}=\mathbb E(\bar z_j z_k)$.

`ARGUED` Every positive semidefinite complex correlation matrix with three labels and unit diagonal admits a probability mixture of unit phases. Take the decomposition given earlier. On each matrix unit $|j\rangle\langle k|$ the random phase channel and the environment model both act by multiplying by $G_{kj}$. These matrix units span the full operator space. Tensoring the identical maps with an identity channel also preserves equality for arbitrary ancillary inputs. [Three-label phase decomposition](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-native-omega-phase-correlation)

Consequently a suitable random phase model reproduces every path experiment using this junction once, including a probe entangled with an auxiliary system. Measured overlaps can still rule out a particular specified phase distribution. Reusing the same environment introduces correlations across uses that require separate observations. [Li and Tam on extreme correlation matrices](https://doi.org/10.1137/S0895479892240683) · [Buscemi et al. on low-dimensional decoherence channels](https://doi.org/10.1103/PhysRevLett.95.090501)

<a id="mirror-equator-acceleration-limited-clock"></a>

**If the clock must stop at the equator before returning, how far can it travel and how much proper time can it accumulate?** `MODEL` Use the [rational equatorial budget](#mirror-s-arc-rational-equatorial-budget). In an inertial laboratory in flat spacetime a clock is at rest at times $0,T/2,T$, at positions $0,d,0$. Its motion is confined to a line. Its proper acceleration has magnitude at most $a>0$ almost everywhere, with momentum absolutely continuous in laboratory time and instantaneous switches of acceleration allowed. Take $T>0$ and set $H=T/2$, $r=d/(cH)$ and $A=aT/(4c)$. With an instantaneous unrestricted turnaround the greatest proper-time ratio is $q=\sqrt{1-r^2}$.

`ARGUED` Reset laboratory time to zero on each half, take the positive direction toward that leg's destination and put $u=\gamma v/c$. Then $v/c=u/\sqrt{1+u^2}$ and $|\dot u|\le a/c$. Rest at both ends gives the pointwise upper bound $|u(t)|\le b(t)=(a/c)\min(t,H-t)$. For $0\le h\le A$ put $u_h(t)=\min(h,b(t))$. Integration over the acceleration, cruise and deceleration intervals gives the normalized displacement and proper-time ratio on each leg,

$$
r(h)=\frac{h}{\sqrt{1+h^2}}+\frac{1/\sqrt{1+h^2}-1}{A},
\qquad Q(h)=\frac{\operatorname{arsinh}h}{A}+\frac{1-h/A}{\sqrt{1+h^2}}.
$$

The peak $h$ corresponds to speed $ch/\sqrt{1+h^2}$. Since $r'(h)=(1-h/A)/(1+h^2)^{3/2}$, the function $r(h)$ increases strictly from zero to $r(A)=(\sqrt{1+A^2}-1)/A$. This is also the farthest reachable equator since $u_A=b$ gives the largest forward velocity at every time. The [earliest rest-to-rest arrival](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-proper-time-spacetime-routes) gives the same feasible range $0\le r\le r(A)<1$. For feasible $r$, choose the unique $h$ with $r(h)=r$. At each time the maximum of $(1+hu)/\sqrt{1+u^2}$ over $u\le b(t)$ is attained at $u_h(t)$. Its integral is proper time plus $h$ times displacement divided by $c$. The displacement is fixed. Reversing this motion on the return leg therefore attains the greatest round-trip proper-time ratio $Q_a(r)=Q(h)$, giving elapsed proper time $TQ_a(r)$.

Take $\nu=1/3$, so $r=3/5$. The smallest acceleration limit permitting this excursion satisfies $aT/c=8r/(1-r^2)=15/2$, giving $h=A=15/8$. The maximum proper-time ratio is $8\log(4)/15\simeq0.73936$. The ideal instantaneous reversal gives $4/5$. This difference can be tested with a traveling clock while the laboratory time budget and the midpoint event are held fixed.

<a id="mirror-equator-bounded-clock-range"></a>

**Which proper times can a traveling clock attain under the same acceleration cap and equatorial budget?** `MODEL` Keep the [three rest events](#mirror-equator-acceleration-limited-clock) and require monotone motion toward the destination on each straight half-trip, allowing time at rest. Write $H=T/2$, $A=aH/(2c)>0$, $r=d/(cH)$ and $B(s)=s/\sqrt{1+s^2}$. Accelerating from rest to momentum parameter $s$ at the allowed limit and decelerating to rest at the opposite limit consumes a fraction $s/A$ of the leg. The two ramps contribute normalized displacement $D(s)=(\sqrt{1+s^2}-1)/A$ and fractional proper-time loss $F(s)=(s-\operatorname{arsinh}s)/A$ relative to laboratory time on the leg.

`ARGUED` For $0<r\le D(A)$ put $h=\sqrt{(1+Ar)^2-1}$. Let $p$ be the cruise parameter of the preceding maximum-time schedule, determined by $D(p)+(1-p/A)B(p)=r$. The attainable round-trip proper-time ratios fill the closed interval
$$
1-F(h)\ \le\ \frac{\tau}{T}\ \le\ Q(p)
=\frac{\operatorname{arsinh}p}{A}+\frac{1-p/A}{\sqrt{1+p^2}} .
$$
For the lower bound, let $k$ be the peak momentum parameter on one leg. For any continuous nonnegative $f$ on $[0,k]$, split at the first time the peak is reached. On each portion, $\int f(u)|\dot u|\,dt\ge\int_0^k f(s)\,ds$. The bound $|\dot u|\le2A/H$ thus gives the leg average $\langle f(u)\rangle\ge A^{-1}\int_0^k f(s)\,ds$. Taking $f=B$ yields $D(k)\le r$ and hence $k\le h$. Set $g(s)=s/(\sqrt{1+s^2}+1)$, so $gB=1-1/\sqrt{1+s^2}$ is the instantaneous clock loss. Taking $f(s)=[g(k)-g(s)]B(s)$ bounds the average loss above by $F(k)+(r-D(k))g(k)$. Its derivative with respect to $k$ is $(r-D(k))g'(k)\ge0$, so the loss is at most $F(h)$.

For each $p\le k\le h$, use the two saturated ramps, cruise at their peak $k$ for a fraction $C=(r-D(k))/B(k)$ of the leg, and spend the remaining time at rest. Since $D(k)\le r$ and $D(k)+(1-k/A)B(k)$ increases with $k$, the cruise fraction satisfies $0\le C\le1-k/A$. The resulting clock ratio varies continuously from $Q(p)$ to $1-F(h)$. Repeating the schedule on the return gives every value in the interval. At $r=0$ the clock stays at rest. At $r=D(A)$ the endpoints coincide and both saturated ramps occupy the whole leg.

`CERT` Take $A=13/9$ and $r=6/13$. The maximum- and minimum-time legs reach peak speeds $3c/5$ and $4c/5$, corresponding to $p=3/4$ and $h=4/3$. Their respective clock ratios are $(5+9\log2)/13$ and $(1+9\log3)/13$. Send two clocks on the same trip. Give one the maximum-time leg outbound and the minimum-time leg home, and interchange the schedules for the other. Place the rest interval of each minimum-time leg before departure so both clocks arrive at rest at the equator at the stated event. At the final reunion they both read $T(6+9\log6)/26$. At the equatorial meeting they differ by $T[4-9\log(3/2)]/26\simeq0.013493T$.

<a id="mirror-right-rail-equal-clock-threshold"></a>

**How soon can a clock on a diagonal rail and one on a right-angle rail arrive together with equal readings?** `MODEL` In an inertial laboratory in flat spacetime the diagonal rail has length $\sqrt2\,\ell$, and the other rail consists of two perpendicular straight legs, each of length $\ell>0$. Both clocks depart at rest at the same event and reunite at rest at the same endpoint at laboratory time $T$. Their proper acceleration has magnitude at most $a$. Motion is monotone on each leg and time at rest is allowed. The clock on the bent rail must stop at the corner, with its corner arrival time free. [Attainable clock interval on one leg](#mirror-equator-bounded-clock-range)

`ARGUED` For a leg of length $\ell$ and duration $H$, write $x=a\ell/(2c^2)$ and $S=aH/c$. Measure clock loss $H-\tau$ in units of $2c/a$. Its maximum is $F(x)=\sqrt{x(x+2)}-\operatorname{arsinh}\sqrt{x(x+2)}$. For the minimum let $z$ be the hyperbolic tangent of half the peak cruise rapidity. Expressing the acceleration, cruise and deceleration solution in this parameter gives
$$
S_x(z)=\frac{x}{z}+(x+2)z,\qquad J_x(z)=(x+2)z-2\operatorname{artanh}z,\qquad
0<z\le z_0=\sqrt{\frac{x}{x+2}} .
$$
Here $J_x$ is the minimum loss. As the available duration $S$ grows, $z$ decreases and $dJ_x/dS=-z^2/(1-z^2)$ strictly increases. The loss is strictly convex in duration. Since the two legs have equal lengths, giving each $T/2$ uniquely maximizes the proper time on the bent rail.

Put $S=aT/(2c)$ and take $S=S_x(z)$. Both routes are feasible for $S\ge S_{\min}=2\sqrt{x(x+2)}$. The diagonal needs only $2\sqrt{\sqrt2 x(\sqrt2 x+2)}<2S_{\min}$ units of $c/a$. The loss interval on the bent rail is $[2J_x(z),2F(x)]$, all of it attainable with the equal split. The largest loss on the diagonal is $F(\sqrt2 x)<2F(x)$, since $F'(x)=\sqrt{x/(2+x)}$ gives $F(kx)<k^{3/2}F(x)$ for $k>1$. The diagonal can attain its largest loss at every feasible duration by adding rest time. Once the lower end of the bent-rail interval falls to or below that loss, the bent rail can attain the very same value. Thus equal readings are possible exactly when $2J_x(z)\le F(\sqrt2 x)$. The equality defines a unique $z_*$ because $J_x$ increases from zero to $F(x)$. Throughout $S_{\min}\le S<S_x(z_*)$ both clocks can reach the reunion event, yet even the largest reading on the bent rail falls below the smallest one on the diagonal.

`CERT` At $x=1/4$, $S_{\min}=1.5$ and $1.64220<S_x(z_*)<1.64221$. The critical equation brackets $z_*$ between $0.21638873$ and $0.21638875$.

`ARGUED` Shortening the rails leaves a relative time gap. As $x\downarrow0$, expanding at $z=yz_0$ gives $2J_x(yz_0)/F(x)\to3y-y^3$ uniformly on $0\le y\le1$, while $F(\sqrt2 x)/F(x)\to2^{3/4}$. Let $y_*\in(0,1)$ be the unique solution to $3y_*-y_*^3=2^{3/4}$. The earliest possible equal reading $T_*$ divided by the earliest feasible arrival $T_{\min}$ on the bent rail tends to $(y_*+1/y_*)/2\simeq1.09171347$. This ratio applies to straight rails with a finite proper acceleration bound and mandatory rest at the corner.

<a id="mirror-native-four-path-phase-witness"></a>

**Can a fourth coherent reference path rule out all random scalar phases with a finite error margin?** `MODEL` Prepare four modes with matched timing at the junction. Measure pairwise fringes in a common phase reference to obtain the complex overlaps of four unit environment records, using $G_{jk}$ linear in the second argument. The fourth mode and its phase calibration are additional instrument requirements. Combine the overlaps into

$$
W=\left\|e_3-\frac{e_1+e_2}{\sqrt2}\right\|^2+
  \left\|e_4-\frac{e_1+i e_2}{\sqrt2}\right\|^2 .
$$

Choose $e_1,e_2$ orthonormal in a two-level environment and prepare $e_3,e_4$ as the two indicated superpositions. This four-path coupling gives $W=0$. [Four-state example of Buscemi et al.](https://doi.org/10.1103/PhysRevLett.95.090501)

`ARGUED` Here $W$ is half the four-path witness derived earlier. Every mixture of correlated scalar phases therefore obeys $W\ge 3-2\sqrt2$, with equality attainable. With the diagonal normalized and absolute complex error at most $\epsilon$ per overlap, the first squared norm has error contributions of at most $\epsilon,\sqrt2\epsilon,\sqrt2\epsilon$ from the real parts of $G_{12},G_{31},G_{32}$. The second norm uses the other quadrature of $G_{12}$. Its combined error coefficient therefore has modulus $\sqrt2$, as does each of the four remaining overlap coefficients. A reading $\widehat W+5\sqrt2\,\epsilon<3-2\sqrt2$ excludes every scalar phase mixture at this precision. Other noise mechanisms require separate controls. [Derivation of the four-path phase bound](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-native-four-path-psd-obstruction)

<a id="mirror-native-three-axis-record-tomography"></a>

**Does a return probability of $11/27$ establish that the observer stored a path label at the junction?** `MODEL` At the [equal-clock three-mode junction](#mirror-native-three-axis-coherent-cut), let mode $j$ leave a unit environment record $e_j$ while retaining its label. The three contributions to the return port have positive amplitudes $w=(1,4,4)/9$. Use an inner product linear in its second argument and set $G_{jk}=\langle e_j,e_k\rangle$. Orthogonal records give return probability $11/27$. An alternative preparation takes $e_0=e_1=e$ and $e_2=e^{i\phi}e$, with $\cos\phi=-1/5$. Its return probability is also $|5+4e^{i\phi}|^2/81=11/27$. All three environment states in the latter preparation occupy one ray, and correcting the third-arm phase restores unit return.

`ARGUED` Add calibrated phase plates applying $0,t,3t$ to the three labels, and repeat with the same record preparation. Put $m=(0,1,3)$. The return probability becomes

$$
P(t)=\left\|\sum_{j=0}^2 w_j e^{im_jt}e_j\right\|^2
=\frac{11}{27}+2\operatorname{Re}\sum_{j<k}w_jw_kG_{jk}e^{i(m_k-m_j)t}.
$$

The positive difference frequencies $1,2,3$ each occur once. Set $t_r=2\pi r/7$. Measure the settings $r=1,\ldots,6$ and supply the missing value using $P(0)=7(11/27)-\sum_{r=1}^6P(t_r)$. The discrete Fourier average at frequency $m_k-m_j$, divided by $w_jw_k$, then yields the complex entry $G_{jk}$. If each measured probability has absolute error at most $\eta$, substitution of the missing value gives error coefficients $(e^{-i(m_k-m_j)t_r}-1)/(7w_jw_k)$. Each complex entry therefore has error at most $12\eta/(7w_jw_k)$.

Six preset scalar readings are necessary to identify an arbitrary three-record matrix in this class. Its three off-diagonal complex entries have six real coordinates. All sufficiently small Hermitian zero-diagonal perturbations of the identity remain positive definite correlation matrices. Each setting reads an affine function of these six coordinates. With fewer than six rows, small displacements along the common kernel give distinct record matrices with identical readings.

<a id="mirror-tetra-three-phase-threshold"></a>

**At what visibility can three equally spaced phase settings reproduce four tetrahedral path records?** `MODEL` In the [tetrahedral record coordinates](#mirror-native-tetra-record-phase-threshold) restrict the scalar phase on each path to $1,\omega,\omega^2$, with $\omega=e^{2\pi i/3}$. The three-setting switch is an additional instrument calibration. Let $C_{jk}=\mathbb E(\bar z_jz_k)$ and remove the common phase so that $z_1=1$. The target $C(p)=(1-p)I+pG$ has three off-diagonal first-row entries equal to $t=p/\sqrt3$. Its directed correlations $23,34,42$ all equal $it$. Define two averages on each draw,

$$
X=(z_2+z_3+z_4)/3,\qquad D=(\bar z_2z_3+\bar z_3z_4+\bar z_4z_2)/3.
$$

`ARGUED` Every three-phase preparation satisfies $L=2\operatorname{Re}X+\operatorname{Im}D/\sqrt3-\operatorname{Re}D\le1$. If the last three phases are equal then $D=1$ and $\operatorname{Re}X\le1$. If exactly two coincide then $D=0$ and $\operatorname{Re}X\le1/2$. If all differ then $X=0$ and $D$ is $\omega$ or $\omega^2$. Substitution proves the bound in each case. Averaging and inserting the target matrix gives $(2+1/\sqrt3)t\le1$, or $p\le p_3=3/(1+2\sqrt3)$.

To attain the bound put $b=1/(1+2\sqrt3)$. With probability $b$ use $(z_2,z_3,z_4)=(1,1,1)$. With probability $1-3b$ sample uniformly from the cyclic shifts of $(1,1,\omega)$ and their conjugates. With probability $2b$ sample uniformly from the three cyclic shifts of $(1,\omega,\omega^2)$. Cyclic symmetry gives each first-row correlation as $\mathbb E X=(1-b)/2$ and each oriented edge correlation as $\mathbb E D=b+2b\omega=i\sqrt3 b$. Since $(1-b)/2=\sqrt3 b$, this attains the entire target matrix. Mixing with $I$, generated by independent uniform phases from the same three settings, covers $[0,p_3]$. Numerically $p_3\simeq0.67203$. If each of the six complex correlations has absolute error at most $\epsilon$, the error of $\mathbb E L$ is at most $(2+2/\sqrt3)\epsilon$. A measured value above one after subtracting this margin excludes the three-phase model.

<a id="mirror-tetra-single-use-distance"></a>

**How reliably can one identify tetrahedral records after one passage through the junction?** `MODEL` For the [tetrahedral record preparation](#mirror-native-tetra-record-phase-threshold) put $C(p)=(1-p)I+pG$, $P=G/2$ and $p_*=\sqrt3/2$. Fix the phases of the arms so that the path matrix unit $|j\rangle\langle k|$ acquires the factor $C_{jk}$. Conjugate the measurement projector as well if the wiring reads the conjugate matrix. Assign equal prior probabilities to the specified preparation at $p$ and an alternative allowing any mixture of correlated scalar phases. The input probe is initially independent of the apparatus.

`ARGUED` Prepare the four arms with equal amplitudes and phases and measure $\{P,I-P\}$ at the output. The target gives probability $(1+p)/2$ at the first port, while scalar phases give at most $(1+p_*)/2$. For $p>p_*$ this gives worst-case success probability $1/2+(p-p_*)/4$. It is optimal even with an auxiliary system. Take the boundary preparation $C(p_*)$ as an admissible scalar phase alternative. Write any pure joint input as $\sum_j\sqrt{d_j}|j\rangle|u_j\rangle$, where $\sum d_j=1$ and each occupied $u_j$ is normalized. The vectors $|j\rangle|u_j\rangle$ are orthogonal, so on their span the output difference is $(p-p_*)D^{1/2}(G-I)D^{1/2}$ with $D=\operatorname{diag}(d_j)$. Since $G^2=2G$, $G-I$ is unitary. The Hilbert–Schmidt inequality gives

$$
\|D^{1/2}(G-I)D^{1/2}\|_1\le \|D^{1/2}\|_2\,\|(G-I)D^{1/2}\|_2=1 .
$$

Convexity extends the bound to mixed inputs. Optimal binary discrimination with equal priors succeeds with probability one half plus one quarter of the trace norm of the output difference. This bounds every single-use test by the success probability of the stated two-port measurement. For $p\le p_*$ scalar phases reproduce the entire channel, giving worst-case success probability $1/2$. Even at $p=1$ the optimum is about $53.35\%$. Estimating a port probability across many preparations is a separate statistical task. [Watrous, state and channel discrimination, Chapter 3](https://cs.uwaterloo.ca/~watrous/TQI/)

<a id="mirror-tetra-native-mask-weights"></a>

**When four matched paths attain the scalar phase bound, which mixtures remain possible?** `ARGUED` Use the [tetrahedral scalar phase bound](#mirror-native-tetra-record-phase-threshold), put $P=G/2$ and $A=\sqrt3G+(1-\sqrt3)I$, and denote its columns by $a_k$. Use the matrix convention $\rho=zz^*/4$, conjugating the mask vector if the apparatus stores correlations $\bar z_j z_k$. The scalar mixtures attaining $\operatorname{tr}(P\rho)=(2+\sqrt3)/4$ are exactly the mixtures of the four pure states $R_k=a_ka_k^*/4$. In the preceding maximization the two-pair interior case and the boundary with a zero overlap both fall strictly below the maximum. Equality therefore forces $|e_k^*\psi|=1$ for some $k$, making $\psi$ parallel to $e_k$. All four overlaps are nonzero, and equality in phase alignment fixes the relative phases to $a_k$. A mixture attains the bound only if its components attain it with probability one.

Measure one binary projector $R_k$ per setting, obtaining click probability $s_k=\operatorname{tr}(R_k\rho)$. For a scalar mixture known to attain the bound, the four probabilities recover its mask weights uniquely. Indeed $A^*A/4=(\sqrt3/2)G+(1-\sqrt3/2)I$, so $\operatorname{tr}(R_jR_k)=1/4$ for $j\ne k$. For $\rho=\sum_k w_kR_k$ this gives $w_k=(4s_k-1)/3$. At the symmetric boundary $C(\sqrt3/2)/4$ every weight is $1/4$. [Tetrahedral phase-damping preparation](https://doi.org/10.1103/PhysRevA.92.052117)

`MODEL` In the specified tetrahedral coordinates $G_{23}=G_{34}=G_{42}=i/\sqrt3$ and $G_{1j}=1/\sqrt3$ for $j=2,3,4$. Thus the four masks use only $1,i,-i$. The §38.18 gate word $(1,330)$ supplies the fiber reference for right multiplication by $i$, and three repetitions give $-i$. An instrument that can additionally coherently control these rotations on the labeled paths in a common phase reference can synthesize the boundary masks. Random real signs, even with arbitrary fixed path-dependent calibration phases, cannot reproduce $C(p)$ for any $p>0$. The cyclic product of three pair correlations for real signs is real, and the fixed phases cancel on the cycle, while $C_{12}C_{23}C_{31}=i(p/\sqrt3)^3$. [Native reference preparation](appendix-a-hopf-fiber-clocks.md#ou-fiber-right-corner-two-lifts)

<a id="mirror-native-first-overlapping-slices"></a>

**What perpendicular tolerance first lets two native directions enter the same memory window?** `MODEL` Take the [24 signed native units](#mirror-octant-native-endpoint-length) of §38.18. An unoriented pure unit axis $n$ defines the plane $V_n=\operatorname{span}_{\mathbb R}(1,n)$, with Euclidean orthogonal projector $P_n$. Admit reference states satisfying $\|q-P_nq\|\le\epsilon$. Both real units lie in every window, so consider the distinct imaginary axes of the nonreal units.

`ARGUED` For $q=a+v$ the residual is $|v|\sin\beta$, where $\beta\in[0,\pi/2]$ is the angle of the unoriented lines through $v$ and $n$. Coordinate-axis units have $|v|=1$ and body-diagonal units have $|v|=\sqrt3/2$. For two lines at distance $\theta$, their angles $x,y$ from the window satisfy $x+y\ge\theta$. A window on the shortest projective arc can attain $x+y=\theta$. The smallest possible maximum of the two residuals therefore occurs on this arc with both residuals equal. Two coordinate axes are separated by $\pi/2$, giving minimum $1/\sqrt2$. Distinct body diagonals are separated by $\arccos(1/3)$, giving $1/2$. A coordinate axis and a body diagonal have separation $\theta=\arccos(1/\sqrt3)$. The optimal angle from the coordinate axis satisfies

$$
\sin x=\frac{\sqrt3}{2}\sin(\theta-x),\qquad
\tan x=\frac{\sqrt2}{3},\qquad \epsilon_*=\sqrt{2/11}.
$$

Every window with $\epsilon<\epsilon_*$ thus admits at most one nonreal axis family. At first contact take $n=(3i+j+k)/\sqrt{11}$. The native references $i$ and $(1+i+j+k)/2$ each have perpendicular residual $\sqrt{2/11}$. If the detector measures the plane projector and uses squared norms for probabilities, both references have probability $2/11$ outside the window. The tolerance is an amplitude and must be squared for this probability comparison.

<a id="mirror-tetra-repeated-binary-readout"></a>

**If one passage gives only a small discrimination advantage, how many are needed for a mean error below one percent?** `MODEL` In the [tetrahedral record experiment](#mirror-native-tetra-record-phase-threshold) put $p_*=\sqrt3/2$, $p>p_*$, $q=(1+p)/2$ and $q_*=(1+p_*)/2$. The target implements its channel independently on each use. The alternative applies a scalar phase mask to the four paths on each use, allowing classical correlations across uses. The alternatives have equal priors. Use the preceding phase and projector conventions. Each round sends a fresh equal-amplitude probe and records a binary click at $P=G/2$.

`ARGUED` Both $G$ and $2I-G$ are positive semidefinite with unit diagonal, so each defines a channel by entrywise multiplication of the path density matrix. Since $G^2=2G$, their equal-amplitude outputs $G/4$ and $(2I-G)/4$ have orthogonal supports. For every $p$ the target matrix is exactly $C(p)=qG+(1-q)(2I-G)$. A bit equal to one with probability $q$ can thus select the channel component in a round, and the port projection reads that bit exactly.

Write $B_{n,x}(k)=\binom nk x^k(1-x)^{n-k}$. After $n$ rounds with $k$ clicks, choose the target if $B_{n,q}(k)>B_{n,q_*}(k)$ and resolve ties arbitrarily. The rule chooses the target at the upper end of the click count. Every scalar mask gives click probability at most $q_*$ on every round. Even with correlated masks, the next fresh probe has click probability at most $q_*$ conditional on the previous outcomes. Generating each click and a coin of bias $q_*$ from the same fresh uniform random number keeps the total clicks below or equal to the coin count. An alternative repeating the boundary channel $C(p_*)$ independently attains the binomial law $B_{n,q_*}$. Thus the rule's worst-case mean error with equal priors is

$$
e_n=\frac12\sum_{k=0}^{n}\min\{B_{n,q}(k),B_{n,q_*}(k)\}.
$$

Even adaptive operations and auxiliary systems cannot reduce this worst-case error. Against the boundary channel, conditioning on the full bit string leaves exactly the same sequence of component channels under either hypothesis. Anyone given the string could simulate the strategy. The displayed error is optimal even with the entire string. At $p=1$ the target always clicks, giving $e_n=q_*^n/2$. The errors at $56$ and $57$ rounds are about $0.0102961$ and $0.0096064$, so the first count below one percent is $57$.

<a id="mirror-native-fiber-slice-phase-threshold"></a>

**Which phase circle cut from the same rotor orbit can reproduce higher four-path visibility?** `MODEL` Take the $24$ signed Hurwitz units reachable from $1$ in §38.18. Fix a pure unit axis $n$ and retain the reference states on its circle $S^1_n=\{\cos\theta+n\sin\theta\}$. Identify $n$ with the positive imaginary direction of a common complex analyzer, keep the four arms' phase offsets fixed, and allow independent application of the selected phases to the labeled paths. This uses the states preparable from $1$ together with an additional path control. [Signed native endpoint orbit](#mirror-octant-native-endpoint-length)

`ARGUED` The orbit consists of $\{\pm1,\pm i,\pm j,\pm k\}$ and the sixteen units $(\pm1\pm i\pm j\pm k)/2$. Its intersection with a coordinate-axis circle gives the fourth roots of unity on each of three unoriented lines. Each of the four body diagonals gives the sixth roots. Every other line gives only real signs. For the [tetrahedral target](#mirror-native-tetra-record-phase-threshold) $C(p)$, the first row's three off-diagonal entries equal $t=p/\sqrt3$ and the three directed correlations $23,34,42$ equal $it$. The four-phase palette realizes the four boundary masks above, so its highest $p$ is $\sqrt3/2$. Real signs have real correlations and reach only $p=0$.

The six-phase threshold is $p_6=3/(2+\sqrt3)\simeq0.80385$. Remove the common phase and write the last three as $\zeta^{a_1},\zeta^{a_2},\zeta^{a_3}$ for $\zeta=(1+i\sqrt3)/2$. Let $X$ be their mean and let $D$ be the mean of the directed edges $\bar z_2z_3,\bar z_3z_4,\bar z_4z_2$. Each mask satisfies $\operatorname{Re}X+2\operatorname{Im}D/\sqrt3\le1$. The enumeration below uses integers. With zero-based arrays $c=(2,1,-1,-2,-1,1)$ and $s=(0,1,1,0,-1,-1)$, take $a_1,a_2,a_3=0,\ldots,5$ and compute $m=\sum_j c_{a_j}=6\operatorname{Re}X$ and $k=\sum_j s_{(a_{j+1}-a_j)\bmod6}=6\operatorname{Im}D/\sqrt3$, where $a_4=a_1$.

| $k$ | $-3$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Number of triples | 6 | 36 | 18 | 96 | 18 | 36 | 6 |
| Maximum $m$ | 0 | 2 | 4 | 6 | 4 | 2 | 0 |

Thus $m+2k\le6$. Averaging on the target gives $t(1+2/\sqrt3)\le1$. To attain the bound set $b=2-\sqrt3$, select exponent triples $(0,0,0),(0,1,4),(0,2,4)$ with probabilities $b,\ 3-9b,\ 8b-2$, and apply a uniform cyclic shift. Their triples $(6\operatorname{Re}X,6\operatorname{Re}D,k)$ are $(6,6,0),(2,-2,2),(0,-3,3)$, respectively, with $X$ real in each case. All first-row correlations therefore equal $\sqrt3 b$ and all directed edges equal $i\sqrt3 b$, attaining $p=3b=p_6$. Mixing with independent uniform six-phase masks covers all lower $p$. For example, $p=5/6$ is achievable on a coordinate-axis slice and exceeds the body-diagonal bound.

<a id="mirror-native-sixfold-projection-transport"></a>

**When a native gate sequence returns to the identity, does cutting with the memory window on every beat return the same direction?** `MODEL` Let $q=(1+i+j+k)/2$ in §38.18. Start at $1$ and multiply on the right by $q$ each beat. Address $7$ followed by $330$ implements this operation. Their left and right factors are $\bar q,(1+i-j-k)/2$ and $q,(1-i+j-k)/2$, respectively. In the composed action $x\mapsto Lx\bar R$, the left factors multiply to one and the right factors to $\bar q$. Allow a binary projective measurement on the real four-dimensional amplitudes embedded in a complex four-dimensional Hilbert space. Its retained real plane is $V=\operatorname{span}_{\mathbb R}(1,n)$, where $n=(3i+j+k)/\sqrt{11}$. Write $P$ for its orthogonal projection and use squared norms for probabilities. Assign equal gate times in both experiments and switch the projection on at the specified instants.

`ARGUED` Left multiplication by an element of $V$ preserves both $V$ and $V^\perp$, so $P(xq)=xP(q)$ for $x\in V$. On each projected beat,

$$
P(q)=\frac12+\frac{5n}{2\sqrt{11}},\qquad
s=\|P(q)\|^2=\frac9{11},\qquad z=\frac{P(q)}{\sqrt s}=\frac{\sqrt{11}+5n}{6}.
$$

Since $q^3=-1$, projection only at the end of six beats accepts with certainty and leaves the state $1$. With projection on every beat, all six accept with probability $(9/11)^6$ and the conditional output is $z^6=(679-80\sqrt{11}\,n)/729$. Even a final measurement of just the initial ray gives return probability $(679/729)^2$ among the fully retained runs. The six gate beats are identical. Their different observation schedules yield separate predictions for the number of retained runs and their endpoint counts.

Conditioning on $m$ acceptances gives $z^m$. These conditional states are dense on the phase circle. If $z$ were a root of unity then $(z+\bar z)^2$ would be an algebraic integer. Its value here is the rational noninteger $11/9$, so the angle is an irrational multiple of a turn. The probability of obtaining the $m$th conditional state is $(9/11)^m$, giving the sample cost alongside phase reachability.

<a id="mirror-native-sixbeat-unread-all-trials"></a>

**If the intermediate cuts are measured but all trials are kept and their records are ignored, can the final port still distinguish the schedules?** `MODEL` Start at $1$, multiply on the right by $q=(1+i+j+k)/2$ in each of six beats, and compare the segment lengths $(1,1,4)$ and $(2,2,2)$. At each segment end perform an ideal projective measurement of the same plane $V=\operatorname{span}_{\mathbb R}(1,n)$ and its orthogonal complement, $n=(3i+j+k)/\sqrt{11}$. Include both outcomes in the total sample. Detect the fixed final ray $(1+n)/\sqrt2$, a refinement compatible with the last plane measurement.

`ARGUED` Choose the pure unit $m$ along the imaginary component of $q$ perpendicular to $n$. Write $q=A+B m$, where $s=9/11$, $z=(\sqrt{11}+5n)/6$, $A=\sqrt s\,z$ and $B=\sqrt{1-s}$. For $a,b\in V$, right multiplication of $a+bm$ by $q$ sends the two components to $(aA-bB,\ aB+b\bar A)$. From either plane the probability of staying in it is $s$. A segment whose length is divisible by three multiplies by a real sign and stays with certainty. All other segments have stay probability $s$. For $R$ segments of length not divisible by three, the difference between in-plane and out-of-plane probabilities is multiplied by $2s-1$ each time, giving final in-plane probability $[1+(2s-1)^R]/2$. Both schedules here give $837/1331$.

Since $q^4=-q$, the first schedule acts on density matrices like three applications of right multiplication by $q$, each followed by a measurement. The second acts like three applications of right multiplication by $q^{-1}$ since $q^2=-q^{-1}$. In the first schedule, staying inside for all three segments has weight $s^3$ and endpoint ray $z^3$. Three more histories leave the plane and return, each with weight $w=s(1-s)^2$. Switching planes after segments $1,2$ or $1,3$ or $2,3$ gives the rays $z,\bar z,z$, respectively. The inverse operations give the conjugate rays. The detector clicks with probability $(1+\sin2\theta)/2$ on a ray $e^{n\theta}$. Adding up all trials gives the two final click probabilities

$$
p_{(1,1,4)}=\frac{837-70\sqrt{11}}{2662},\qquad
p_{(2,2,2)}=\frac{837+70\sqrt{11}}{2662}.
$$

Their difference is $70\sqrt{11}/1331$. Every history returning to the plane contributes to this port calculation. Trials ending outside give zero clicks at that port and count toward the total.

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
