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
### Can a coarse scale retain a height threshold? {#ou-gate-spread-rounded-grid}

`MODEL / ARGUED` To recover an individual height from a ray reading, sample a positive zeta zero ordinate uniformly among occurrences, counting multiplicity, in the six-prime Gaussian ray experiment. Write $U=\gamma/n$ at integer cutoff $n$, and measure the bin $\lfloor(S_b(\gamma)-D_n)/h_n\rfloor$. At cutoff $n$ the risk is the minimum expected squared error for predicting $U$ given the bin. The predictor knows the cutoff, the multiplicity-weighted catalogue, the width and the applicable offset law, and also observes the realized offset in the experiments that record it. The width $h_n$ tends to zero and $nh_n$ tends to infinity. With known origin $D_n=0$, the least possible limiting mean-square risk for recovering $U$, over such grids, is $1/12-24025/829952$. The largest is $1/12$. Both occur with $h_n\sim1/(5\sqrt n)$. [Gaussian spread and six-prime word frequencies](ch03-s04-s16-individual-gate-word-frequencies.md#ou-gate-selected-projective-spread)

`ARGUED` On each fixed high tail $U\ge\varepsilon>0$, the middle and high spreads satisfy $S_g=\ell_g-a_g/(nU)+O_\varepsilon(n^{-2})$ with $(\ell_m,a_m)=(4/125,22/125)$ and $(\ell_h,a_h)=(1/5,2/5)$. An edge at $\ell_g-d/n$ splits the asymptotically uniform group at $r_g=a_g/d$ when $d>a_g$. Each group occupies at most two adjacent bins on this tail. All intervening edges are far away on the $1/n$ scale. A split at $r$ reduces the within-group variance by $r(1-r)/4$. For origin zero, two surviving splits must have $r_m=11r_h/4$ because $25\ell_m=4\ell_h$ and $nh_n\to\infty$. Maximizing their gains with weights $26/64,6/64$ gives $r_h=310/1621$. The even spread $1/(1+4\gamma^2)$ occupies bin zero on the high tail. The discarded low tail has limiting mass $\varepsilon$, which can tend to zero. [Attaining grids and catalogue-level risk](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7344638181)

`ARGUED` Allow the common origin to move. For $K_n=25\lfloor\sqrt n/25\rfloor$ choose $h_n=(\ell_h-a_h/(nr_h))/K_n$ for large $n$ and the optimal $r_h$ above. Moving the origin from zero to $1/n^2$ leaves the two nonzero groups' limiting cuts in place and splits the even group at $U\to1/2$. Its gain is $1/32$, giving the sharp least limiting risk over all known deterministic origins and coarse widths. Indeed, a surviving even split forces the nearest edge to zero to lie at $c/n^2+o(n^{-2})$, $c>1/4$, along the chosen subsequence. It preserves the nonzero groups' threshold ratio when both split. The best pair of groups alone gains at most $58/(64\cdot16)$, which all three splits can exceed. If instead an independent uniform offset of half-width $a_n$ is drawn about any prescribed center and $na_n\to\infty$, the risk tends to $1/12$, even with the realized offset recorded. On the high tail, the probability that an edge separates a spread from its limiting atom is $O_\varepsilon((nh_n)^{-1}+(na_n)^{-1})$. [Sharp error with a moving origin and the law at scale $1/n$](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7344889876)

`MODEL / ARGUED` Bin frequencies alone can hide different joint height laws. Keep the tuned width, displace its origin by $v/n$, and withhold $v$. Write $v(r)=a_h/r_h-a_h/r$ using the optimal $r_h$ above. Compare fixed $v(1/2)$ with a draw from the known equal mixture of $v(1/3)$ and $v(2/3)$, independent of the sampled zero. In both models the high group uses its two bins equally in the limit, and each of the other groups uses a single common bin. The total variation distance between the two integer-bin laws tends to zero. Their limiting height risks are $119/1536$ and $17/216$. In the second model recording the displacement reduces the limiting risk to $5/64$. [Conditional means given the bin and the recorded-offset gain](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7345237780)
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

<a id="mirror-arc-octant-equal-clock-phase-interval"></a>
**How much geometric phase can vary at fixed clock share in the spherical octant?** `MODEL` Fix endpoints $e_1,e_2$ in the closed spherical octant of *Quantum Geometry* §30.7. Extend the median pivot of §30.10 to any unit vector $w=(x,y,z)$ with nonnegative components. Follow the short great-circle arcs $e_1\to w\to e_2$ and return along the direct arc. The comparator records $\det G(e_1,w,e_2)=z^2$ and the model's floor clock share $1-z^2$. Converting that share to seconds on a carried clock requires a spacetime metric and a traversal schedule. [Octant definition](https://github.com/the-omega-institute/trureturing-books/blob/2c1bff7593f8085ff5ac9667624e4c8f0c0c2b7d/books/quantum-geometry/en/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md) · [Median-pivot experiment](https://github.com/the-omega-institute/trureturing-books/blob/2c1bff7593f8085ff5ac9667624e4c8f0c0c2b7d/books/quantum-geometry/en/ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md)

`ARGUED` Let $\Omega$ be the oriented solid angle of the loop, $t=\tan(|\Omega|/2)$ and $r=\sqrt{1-z^2}$. The spherical triangle formula gives $t=z/(1+x+y)$. The numerator is the absolute determinant of the three vertices, and the denominator is one plus the sum of their pairwise dot products. At fixed $0<z<1$ the attainable interval is

$$
\frac{z}{1+\sqrt2\,r}\ \le\ t\ \le\ \frac{z}{1+r}.
$$

Since $x^2+y^2=r^2$, the sum $x+y$ runs continuously through $[r,\sqrt2\,r]$ on the quarter-circle. The median $x=y$ minimizes the phase magnitude and the boundary $xy=0$ maximizes it. Conversely, $z,t$ determine the sum $s=x+y=z/t-1$ and the product $xy=(s^2-r^2)/2$. Thus these two readings recover the pivot up to exchanging $x$ and $y$.

The [ordered three-projector trace](appendix-a-native-transverse-probe-resolution.md#ou-octant-ordered-trace-experiment) gives the dark-port probabilities for these two routes at equal clock share.

<a id="mirror-arc-octant-recover-two-leg-lengths"></a>
**Which route can a clock and an interferometer identify together?** `MODEL` In the [octant pivot experiment](#mirror-arc-octant-equal-clock-phase-interval), travel from $e_1$ via $w=(x,y,z)$ to $e_2$. The two angular leg lengths are $a=\arccos x$ and $b=\arccos y$. Prescribe a known constant angular speed $\omega>0$ on both legs, with no holds en route or at either endpoint. The laboratory clock yields the total angle $\ell=\omega T=a+b$. A separate calibrated experiment with the loop and its reverse gives dark-port probability $P=\sin^2(\Omega/2)$.

`ARGUED` For a pivot off the floor, $z>0$, these two numbers recover the unordered pair $\{a,b\}$. Set

$$
A=\cos(\ell/2),\qquad B=\cos((a-b)/2),\qquad K=\sqrt{2(1-P)}.
$$

Since $z^2=1-x^2-y^2$ and $\tan(|\Omega|/2)=z/(1+x+y)$, we have $K=(1+x+y)/\sqrt{(1+x)(1+y)}=(1+2AB)/(A+B)$. For $z>0$ we have $\sin a\sin b>\cos a\cos b$, so $\ell>\pi/2$ and $K-2A=(1-2A^2)/(A+B)>0$. Thus $B=(1-KA)/(K-2A)$ and the lengths are $\ell/2\pm\arccos B$. Exchanging $x$ and $y$ gives the same clock and fringe readings. Recording the waypoint time $a/\omega$ also fixes the order. When $z=0$, every floor pivot gives $\ell=\pi/2$ and $P=0$. These two endpoint readings cannot locate a mark along the same direct arc traversed at constant speed.

<a id="mirror-arc-first-rational-same-duration-pair"></a>
**What is the first pair of different rational octant paths with the same endpoints, fixed speed and elapsed time?** `MODEL` In the [octant clock experiment](#mirror-arc-octant-recover-two-leg-lengths), use rational unit pivots $w=(x,y,z)$ with $z>0$ and identify shapes that exchange $x$ and $y$. Allow arbitrary rational preparations with no waiting on either leg. Measure the height of a pair by the larger of the least common denominators of its two pivots.

`ARGUED` The total angle $\ell$ gives $H=-\cos\ell>0$, satisfying $H^2+2xyH-z^2=0$. Subtract the equations for two rational pivots with the same $H$. If their products $xy$ differ, then $H$ is rational. If the products agree, their values of $z$ and $x^2+y^2$ also agree, fixing the unordered pair $\{x,y\}$. Thus different shapes can coincide only at rational $H$.

`CERT` The first coincidence has pair height $147$. The pivots are $(2,2,1)/3$ and $(22,142,31)/147$. Both have $H=1/9$, so the prescribed common angular speed gives exactly equal elapsed times. With matched dynamical phases in the forward and reverse loops, $\tan(|\Omega|/2)$ takes the respective values $1/7$ and $31/311$, giving dark-port probabilities $1/50$ and $961/97682$.

`CERT` An integer enumeration certifies the lower bound. Loop over $1\le d\le147$, $0\le i<d$ and $i\le j\le\lfloor\sqrt{d^2-i^2}\rfloor$. Keep $d^2-i^2-j^2=k^2$ only for positive integer $k$ with $\gcd(i,j,k,d)=1$. This gives all $2279$ off-floor rational pivots up to coordinate exchange in the stated range. Test whether $(ij)^2+(kd)^2$ is a perfect square $m^2$. Exactly $85$ rows pass and have rational $H$. Group these by the reduced fraction $(m-ij)/d^2$. The sole group with more than one row consists of the displayed pair with $H=1/9$. This finite check includes every smaller denominator.

`CERT` From the repository root, run `python3 books/omega-unification/replay/rational-octant-clock.py` to reproduce the enumeration. The program visits every pivot of least denominator at most 147, tests rationality of $H$ with integer squares and groups the results by reduced fractions. For each route in the sole matching pair it prints the half-solid-angle tangent and dark-port probability. [Replay source](https://github.com/the-omega-institute/trureturing-books/blob/72b151e25c7bfb763ea415c13cc71625b42df175/books/omega-unification/replay/rational-octant-clock.py)

<a id="mirror-arc-rational-isochrone-phase-reference"></a>
**How much readout amplitude should the reference receive when the phase origin is unknown?** `MODEL` Use the [isochronous pivots of denominators $3$ and $147$](#mirror-arc-first-rational-same-duration-pair). Choose the common loop orientation so that both fringe phases $\Omega_1,\Omega_2$ are positive. Take quadratures of a reference loop of known zero geometric phase and of the route to be identified, using the same phase origin. Subtract the DC terms and represent the cosine and sine readings in each pair by one complex number. For calibrated reference and target amplitudes $r,s>0$, the joint noiseless data are $e^{i\beta}(r,s e^{i\Omega_j})$. The unknown offset $\beta$ is shared within a reference–target observation. Bound the measurement error by $\eta$ in the Euclidean norm on $\mathbb C^2$.

`ARGUED` Put $z_j=e^{i\Omega_j}$. Substituting the half-angle tangents $1/7,31/311$ in $z=(1-t^2+2it)/(1+t^2)$ gives $|z_1-z_2|=94/1105$ and $\cos((\Omega_1-\Omega_2)/2)=1104/1105$. Each candidate permits every $\beta$. The shortest distance $D$ between their two data orbits satisfies

$$
D^2=2(r^2+s^2)-2\left|r^2+s^2 z_1\overline{z_2}\right|.
$$

In the squared distance, the cross term is the real part of the inner product times a free phase, so it can attain the magnitude of the inner product. For fixed $r^2+s^2$, the squared magnitude equals $(r^2+s^2)^2-r^2s^2|z_1-z_2|^2$. The unique optimal balance is therefore $r=s$. In units with $r^2+s^2=2$, this gives $D=2/\sqrt{1105}$. At the optimal balance, identification for every admissible offset and error is guaranteed exactly when $\eta<1/\sqrt{1105}$. At equality the midpoint of a closest pair fits both routes. With the reference turned off, $r=0$, the two data circles coincide.

- <a id="mirror-arc-octant-fixed-clock-elliptic-density"></a> [At the first rational clock coincidence, are there only two fringe probabilities?](appendix-a-native-transverse-probe-resolution.md#mirror-arc-octant-fixed-clock-elliptic-density)
- <a id="mirror-arc-octant-clock-inert-height"></a> [Which rational preparations can the total angular length alone exclude?](appendix-a-native-transverse-probe-resolution.md#mirror-arc-octant-clock-inert-height)
- <a id="mirror-arc-octant-rational-clock-farey-density"></a> [Rational octant preparation can approximate every clock setting. How frequent are exact hits when denominators are counted?](appendix-a-native-transverse-probe-resolution.md#mirror-arc-octant-rational-clock-farey-density)
- <a id="mirror-arc-two-rational-isochrones-read-primes"></a> [Which prime signal can port counts read by switching only between two exactly isochronous rational paths?](appendix-a-native-transverse-probe-resolution.md#mirror-arc-two-rational-isochrones-read-primes) · <a id="mirror-arc-pure-gate-one-sided-prime-rh"></a> [Can a one-sided calibration of a prime-power window still identify the critical line?](appendix-g-octant-gate-area.md#mirror-arc-pure-gate-one-sided-prime-rh) · <a id="mirror-arc-surviving-angle-spin-three-residues"></a> [If only the spherical direction and the current integer quaternion are recorded, can these identify the frame modulo three?](appendix-g-octant-gate-area.md#mirror-arc-surviving-angle-spin-three-residues) · <a id="mirror-arc-octant-spin-prime-three-character"></a> [Which prime powers reach the three final quaternion states of one gate history?](appendix-g-octant-gate-area.md#mirror-arc-octant-spin-prime-three-character) · <a id="mirror-arc-octant-frame-origin-area-residual"></a> [Can a change of frame origin turn the spherical area of a fixed gate history into an exact inverse square?](appendix-g-octant-gate-area.md#mirror-arc-octant-frame-origin-area-residual)
- <a id="mirror-arc-octant-swap-shutter-time"></a> [If the total clock and fringe leave the leg order ambiguous, when should a single position snapshot be taken?](appendix-a-native-transverse-probe-resolution.md#mirror-arc-octant-swap-shutter-time)

<a id="mirror-arc-octant-forbidden-clock-approximation"></a> [At bounded preparation height, how closely can the forbidden clock reading one third be approximated?](appendix-a-native-transverse-probe-resolution.md#mirror-arc-octant-forbidden-clock-approximation) · <a id="mirror-arc-octant-boundary-clock-denominators"></a> [Which primes can be exact clock denominators when the pivot lies on an octant boundary?](appendix-a-native-transverse-probe-resolution.md#mirror-arc-octant-boundary-clock-denominators) · <a id="mirror-arc-octant-boundary-clock-zero-poles"></a> [How can a count of rational boundary clock readings register Riemann zeros in its discrepancy?](appendix-a-native-transverse-probe-resolution.md#mirror-arc-octant-boundary-clock-zero-poles) · <a id="mirror-arc-octant-two-sided-first-zero-bound"></a> [How far does the first conjugate zero pair force the boundary clock count to fluctuate on each side of its line?](appendix-a-native-transverse-probe-resolution.md#mirror-arc-octant-two-sided-first-zero-bound) · <a id="mirror-arc-octant-window-zero-budget"></a> [Which zero frequencies of the rational clock inventory survive an observer's finite scale window?](appendix-a-native-transverse-probe-resolution.md#mirror-arc-octant-window-zero-budget)
<a id="mirror-arc-octant-optimal-one-frequency-window"></a> [To erase just one specified zero frequency, how far across phase must a positive memory window extend?](appendix-a-native-transverse-probe-resolution.md#mirror-arc-octant-optimal-one-frequency-window) · <a id="mirror-arc-octant-two-endpoint-clocks"></a> [Can a second destination identify the pivot from elapsed time alone?](appendix-a-native-transverse-probe-resolution.md#mirror-arc-octant-two-endpoint-clocks) · <a id="mirror-arc-octant-self-calibrating-clock-triad"></a> [How many journeys determine the pivot when the angular speed also needs calibration?](appendix-a-native-transverse-probe-resolution.md#mirror-arc-octant-self-calibrating-clock-triad) · <a id="mirror-arc-octant-best-clock-pair"></a> [If only two of the three journeys can be timed precisely, which pair resolves nearby pivots best?](appendix-a-native-transverse-probe-resolution.md#mirror-arc-octant-best-clock-pair) · <a id="mirror-arc-octant-clock-handedness"></a> [Can a gate sweep distinguish a mirror when the starting tick is unknown?](appendix-a-native-transverse-probe-resolution.md#mirror-arc-octant-clock-handedness)
<a id="mirror-arc-octant-unknown-common-offset"></a> [Can one direct run calibrate a common timing delay as well?](appendix-a-native-transverse-probe-resolution.md#mirror-arc-octant-unknown-common-offset) · <a id="mirror-arc-native-octahedron-clock-field"></a> [If all twelve orthogonal arcs give the same duration, which local clock fields can the observation exclude?](appendix-a-native-transverse-probe-resolution.md#mirror-arc-native-octahedron-clock-field) · <a id="mirror-arc-octahedron-cubic-clock-kernel"></a> [Which cubic clock fields escape all twelve native orthogonal arcs?](appendix-a-native-transverse-probe-resolution.md#mirror-arc-octahedron-cubic-clock-kernel) · <a id="mirror-arc-klein-clock-order-crossings"></a> [How many pairs of clock readings must meet along a loop with reversed endpoint labels?](appendix-a-native-transverse-probe-resolution.md#mirror-arc-klein-clock-order-crossings) · <a id="mirror-arc-all-orthogonal-clock-triads"></a> [How much can a local clock vary if one orthogonal step and two orthogonal steps have equal budgets?](appendix-a-native-transverse-probe-resolution.md#mirror-arc-all-orthogonal-clock-triads)
<a id="mirror-arc-polar-clocks-eleven-readings"></a> [If the clock can travel only between antipodal poles, how many pole settings reveal a nonuniform field?](appendix-a-native-transverse-probe-resolution.md#mirror-arc-polar-clocks-eleven-readings) · <a id="mirror-arc-octant-angular-clock-hecke"></a> [When the same rational clocks are weighted by direction, which Riemann frequencies can survive?](appendix-a-native-transverse-probe-resolution.md#mirror-arc-octant-angular-clock-hecke) · <a id="mirror-arc-octant-angular-first-zero"></a> [Does the four-angle channel retain the first pair of Riemann zeros?](appendix-a-native-transverse-probe-resolution.md#mirror-arc-octant-angular-first-zero) · <a id="mirror-arc-octant-positive-angular-first-null"></a> [Can every direction keep at least one percent weight while the first pair of poles disappears?](appendix-a-native-transverse-probe-resolution.md#mirror-arc-octant-positive-angular-first-null) · <a id="mirror-arc-positive-angular-first-zero-alignment"></a><a id="mirror-arc-positive-angular-frames-from-two-residues"></a><a id="mirror-arc-octant-positive-angular-two-nulls"></a> [Rotated frames and angular prime clocks](appendix-a-native-transverse-probe-resolution.md#mirror-arc-positive-angular-first-zero-alignment) · <a id="mirror-arc-octant-all-frame-holonomy"></a><a id="mirror-arc-directional-quarter-clock-blindness"></a><a id="mirror-arc-orthogonal-clock-synchronization-drift"></a><a id="mirror-arc-directional-clock-minimum-angular-degree"></a><a id="mirror-arc-directional-short-arc-noise"></a><a id="mirror-arc-riemannian-quarter-clock-rigidity"></a><a id="mirror-arc-bounded-charge-phase-readout"></a><a id="mirror-arc-directional-adaptive-rational-arc"></a><a id="mirror-arc-orthogonal-light-conformal-clock-rates"></a> [Directional clocks on orthogonal paths and observation precision](appendix-a-native-transverse-probe-resolution.md#mirror-arc-octant-all-frame-holonomy) · <a id="mirror-arc-antipodal-heat-bridge-observer-window"></a><a id="mirror-arc-heat-bridge-hopf-window-moments"></a><a id="mirror-arc-heat-bridge-rational-window-numbers"></a><a id="mirror-arc-heat-bridge-linear-sum-condition"></a><a id="mirror-arc-heat-bridge-tilted-endpoint-window"></a><a id="mirror-arc-heat-bridge-mesh-clock-and-length"></a> [Observation windows and path length on the antipodal heat bridge](appendix-g-fixed-clock-shutters.md#mirror-arc-antipodal-heat-bridge-observer-window) · <a id="mirror-arc-optical-lapse-null-curvature-support"></a><a id="mirror-arc-prime-rotor-hidden-lapse-variance"></a><a id="mirror-arc-octant-pulse-cycle-consistency"></a><a id="mirror-arc-two-prime-gate-zero-spectrum-angular-width"></a><a id="mirror-arc-prime-five-short-clock-arc"></a><a id="mirror-arc-prime-orbit-origin-residue"></a><a id="mirror-arc-prime-gate-orthogonal-gap-density"></a> [Clock calibration and angular readouts for native gates](appendix-g-native-clock-angles.md#mirror-arc-optical-lapse-null-curvature-support) · [Fixed shutters and observations of antipodal heat bridges](appendix-g-fixed-clock-shutters.md) · <a id="mirror-arc-heat-bridge-hopf-equator-charge"></a> [With the midpoint and its azimuth fixed on the equator, how much spinor coherence survives the passage from pole to equator and equator to opposite pole?](appendix-g-fixed-clock-shutters.md#mirror-arc-heat-bridge-hopf-equator-charge) · <a id="mirror-arc-klein-heat-loop-orientation-window"></a> [Can an observer distinguish odd from even glide parity on paths conditioned to close at a prescribed time?](appendix-g-fixed-clock-shutters.md#mirror-arc-klein-heat-loop-orientation-window) · <a id="mirror-arc-klein-orientation-two-clock-inverse"></a> [Can two observers recover the stripe dimensions and their relative position by reading only the orientation of returning frames at prescribed times?](appendix-g-fixed-clock-shutters.md#mirror-arc-klein-orientation-two-clock-inverse) · <a id="mirror-arc-heat-bridge-two-observer-cuts"></a> [If two octant azimuth windows open successively on one path, is the second cut equivalent to an independent draw?](appendix-g-fixed-clock-shutters.md#mirror-arc-heat-bridge-two-observer-cuts) · <a id="mirror-arc-heat-bridge-hopf-random-variance"></a> [Once the equatorial midpoint is fixed, can one variance describe the phase noise on both legs?](appendix-g-fixed-clock-shutters.md#mirror-arc-heat-bridge-hopf-random-variance) · <a id="mirror-arc-dyadic-central-observer-node-readout"></a> [Which value enters the middle elementary symmetric sum?](appendix-g-native-clock-angles.md#mirror-arc-dyadic-central-observer-node-readout) · <a id="mirror-arc-heat-bridge-hopf-zero-four-azimuths"></a> [If a zero fixes the equatorial midpoint azimuth, which prime signal survives four observation directions separated by right angles?](appendix-g-fixed-clock-shutters.md#mirror-arc-heat-bridge-hopf-zero-four-azimuths) · <a id="mirror-arc-prime-rotor-two-window-phase-inverse"></a> [Can a scan of the second window recover the angle traversed between two observations?](appendix-g-fixed-clock-shutters.md#mirror-arc-prime-rotor-two-window-phase-inverse) · <a id="mirror-arc-prime-zero-scan-window-overlap"></a> [When conjugate zero ordinates set the rotation of the second window, what prime signal do two cuts detect?](appendix-g-fixed-clock-shutters.md#mirror-arc-prime-zero-scan-window-overlap) · <a id="mirror-arc-heat-bridge-two-quarter-windows-replay"></a> [At finite time, how many paths do two identical quarter-azimuth windows pass together?](appendix-g-fixed-clock-shutters.md#mirror-arc-heat-bridge-two-quarter-windows-replay) · <a id="mirror-arc-one-prime-two-origin-path-law"></a> [Can conjugate zeros resolve the sign of a path turn using powers of a single prime $p$?](appendix-g-fixed-clock-shutters.md#mirror-arc-one-prime-two-origin-path-law) · <a id="mirror-arc-prime-aperture-connected-maximum"></a> [Which angular window reveals the largest prime-power signal at a prescribed throughput?](appendix-g-fixed-clock-shutters.md#mirror-arc-prime-aperture-connected-maximum) · <a id="mirror-arc-klein-octant-two-channel-minimality"></a> [Can one scalar phase represent both the transverse Klein cycle and oriented Berry transport on the octant?](appendix-g-klein-octant-loop-calibration.md#mirror-arc-klein-octant-two-channel-minimality) · <a id="mirror-arc-octant-attention-li-positive-readout"></a> [Which arm carries the self-referential phase offset when two orthogonal routes meet?](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-attention-li-positive-readout) · <a id="mirror-arc-octant-register-rotation-obstruction"></a> [Can an observer accept the same half of the gates after a one-third turn of the octant?](appendix-g-octant-gate-area.md#mirror-arc-octant-register-rotation-obstruction) · <a id="mirror-arc-interleaved-octant-gate-domain"></a> [What does an integer gate read on two mirror cells?](appendix-g-octant-gate-area.md#mirror-arc-interleaved-octant-gate-domain) · <a id="mirror-arc-octant-three-view-joint-law"></a> [How many integer gate readings must be recorded from three views of the same address?](appendix-g-octant-gate-area.md#mirror-arc-octant-three-view-joint-law) · <a id="mirror-arc-octant-address-integer-landau"></a> [How fast do integer-admissible paths grow with depth?](appendix-g-octant-gate-area.md#mirror-arc-octant-address-integer-landau) · <a id="mirror-arc-octant-area-weighted-landau-boundary"></a> [After the local level resets, how long does the parent-space Berry area remain visible?](appendix-g-octant-gate-area.md#mirror-arc-octant-area-weighted-landau-boundary) · <a id="mirror-arc-parent-berry-swapped-central-corner-blocks"></a> [Which observations retain the order of a corner block and a central block?](appendix-g-octant-gate-area.md#mirror-arc-parent-berry-swapped-central-corner-blocks) · <a id="mirror-arc-pell-landau-octant-spin-root"></a> [What can the counter record when reflux returns to the starting scale?](appendix-g-klein-octant-loop-calibration.md#mirror-arc-pell-landau-octant-spin-root) · <a id="mirror-arc-gate-round-address-Landau"></a> [How much of the original sphere do the executable gate histories occupy?](appendix-g-octant-gate-area.md#mirror-arc-gate-round-address-Landau) · <a id="mirror-arc-octant-reversed-loop-average"></a> [What can the detector recover by tracing the same cell boundary in both directions?](appendix-g-octant-gate-area.md#mirror-arc-octant-reversed-loop-average) · <a id="mirror-arc-parent-berry-alternating-block-poles"></a> [How far can the convergence boundary move when only the frequency of switching gates changes?](appendix-g-octant-gate-area.md#mirror-arc-parent-berry-alternating-block-poles) · <a id="mirror-arc-prime-corner-berry-two-shifts"></a> [What prime-power signal changes when the same corner loop is reversed?](appendix-g-octant-gate-area.md#mirror-arc-prime-corner-berry-two-shifts) · <a id="mirror-arc-octant-four-label-opposite-berry-loops"></a> [Which detector labels distinguish forward and reverse traversal of the same corner boundary?](appendix-g-octant-gate-area.md#mirror-arc-octant-four-label-opposite-berry-loops) · <a id="mirror-arc-octant-throat-address-reset"></a> [Can level three of one frame become level zero of the next?](appendix-g-octant-gate-area.md#mirror-arc-octant-throat-address-reset) · <a id="mirror-arc-octant-sphere-gate-lifetime"></a> [Sample one uniform direction on the root octant and follow its address. How long does the integer gate take to reject for the first time?](appendix-g-octant-gate-area.md#mirror-arc-octant-sphere-gate-lifetime) · <a id="mirror-arc-admissible-octant-area-stopping-moments"></a> [With parent-sphere area sampling, how many frames elapse before the first integer gate fails?](appendix-g-octant-gate-area.md#mirror-arc-admissible-octant-area-stopping-moments) · <a id="mirror-arc-spherical-gate-tail-coefficient"></a> [Which spherical vertices contribute the leading probability of a long accepted history?](appendix-g-octant-gate-area.md#mirror-arc-spherical-gate-tail-coefficient) · <a id="mirror-arc-conditioned-direction-atoms"></a> [What does a detector see when it records only directions that still pass the gates?](appendix-g-octant-gate-area.md#mirror-arc-conditioned-direction-atoms) · <a id="mirror-arc-gate-tail-prime-power-window-error"></a> [When the stopping tail is sampled at prime-power depths, is the geometric approximation precise enough for the prime-counting error bound?](appendix-g-octant-gate-area.md#mirror-arc-gate-tail-prime-power-window-error) · <a id="mirror-arc-octant-angular-clock-common-slope"></a><a id="mirror-arc-rational-angular-frame-averages"></a><a id="mirror-arc-rational-angular-all-degrees"></a> [Rational frame averages and angular readings of the Riemann zeros](appendix-g-finite-clock-calibration.md#mirror-arc-octant-angular-clock-common-slope) · <a id="mirror-arc-hexagram-prime-lapse-calibration"></a><a id="mirror-arc-two-prime-gate-lapse-tomography"></a><a id="mirror-arc-prime-gate-exact-denominator-depth"></a><a id="mirror-arc-two-prime-gate-positive-cubature"></a><a id="mirror-arc-two-prime-gate-landau-residual"></a><a id="mirror-arc-conformal-wave-propagation-and-cut"></a> [Finite gate preparations and spherical clock fields](appendix-g-finite-clock-calibration.md#mirror-arc-hexagram-prime-lapse-calibration) · <a id="mirror-arc-octant-observer-rms-universal-timing"></a> [How does a shared clock based on the observer's root-mean-square input speed change the ratio of the two universal route times?](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-observer-rms-universal-timing) · <a id="mirror-arc-octant-selector-calibration-all-depths"></a> [Can one observer phase calibration remove the Landau deficit at every throat depth?](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-selector-calibration-all-depths) · <a id="mirror-arc-octant-hopf-phase-pell-clock"></a> [When two routes reach the same signed endpoint and their arc-clock readings approach one another, must their Berry phases also approach one another?](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-hopf-phase-pell-clock) · <a id="mirror-arc-octant-four-rational-directions-clock"></a> [How closely can an observer using the fewest rational preparation directions bring the two route times together?](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-four-rational-directions-clock) · <a id="mirror-arc-octant-same-arcs-phase-clock"></a> [Can two routes approach equal duration while retaining a half-turn of phase separation when time and phase are read on exactly the same arcs?](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-same-arcs-phase-clock) · <a id="mirror-arc-octant-shortest-arc-transcendental-phase-match"></a> [At which shortest-arc input do the two Berry transports agree exactly, and can algebraic coordinates prepare it?](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-shortest-arc-transcendental-phase-match) · <a id="mirror-arc-octant-phase-reset-depth-pell"></a> [How do small timing differences and parallel transport accumulate when the output at level three becomes the next level-zero input?](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-phase-reset-depth-pell)

<a id="mirror-s-arc-rational-clock-split"></a> [Which travelling-clock readings are possible at the same arc spread, endpoints and total laboratory time?](ch03-s04-mirror-clock-resolution.md#clock-field-rational-clock-split)

<a id="mirror-s-arc-fixed-clock-field"></a> [Which clock fields can S-arcs between one pair of endpoints measure?](ch03-s04-mirror-clock-resolution.md#clock-field-fixed-clock-field)

<a id="mirror-s-arc-translated-clock-field"></a> [Can translations of one arc pair identify a spatial clock field with the split, radius and orientation fixed?](ch03-s04-mirror-clock-resolution.md#clock-field-translated-clock-field)

<a id="mirror-s-arc-translated-orthogonal-response"></a> [Which clock-field readings improve when the translated apparatus is also turned through a right angle?](ch03-s04-mirror-clock-resolution.md#clock-field-translated-orthogonal-response)

<a id="mirror-s-arc-reunion-gyroscope"></a> [Can two clocks on different Taiji arcs reunite with the same velocity and elapsed time, carrying gyroscopes a quarter-turn apart?](ch03-s04-mirror-clock-resolution.md#clock-field-reunion-gyroscope)

<a id="mirror-s-arc-proper-speed-budget"></a> [How tightly does speed variance determine the proper-time deficit on a Taiji loop?](ch03-s04-mirror-clock-resolution.md#clock-field-proper-speed-budget)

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

<a id="mirror-native-three-record-phase-mixtures"></a>
[If all overlaps of three path records are known, can a single use of the junction identify the mechanism that produced them?](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-three-record-phase-mixtures)

<a id="mirror-native-three-axis-record-tomography"></a>
[Does a probability of $11/27$ for returning to the original port after two intervals establish that the observer stored a path label at the midpoint?](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-three-axis-record-tomography)

<a id="mirror-quarter-equal-clock-onboard-turn"></a>
**One quadrant and two quadrants can reunite at the same place and laboratory time with equal clock readings. Where does the same next instruction take them?** `MODEL` Use the static product spacetime $dt^2-R^2ds^2_{S^3}$ with $c=1$ and $R=2/\pi$, so each great-circle quadrant has length one. Use the [two-route clock calibration](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-proper-time-spacetime-routes) to travel from $1$ to $i$. On the direct route wait at rest for $9/4$, then traverse one leg at speed $12/13$. On the broken route traverse two legs via $j$ at speed $3/5$, allowing an instantaneous change of direction at the corner. Both arrive at laboratory time $10/3$. The direct clock records $9/4+(13/12)(5/13)=8/3$ and the broken clock records $(10/3)(4/5)=8/3$. This calibration specifies the speeds and the wait.

`ARGUED` First use a directed pointer parallel transported by the spatial Levi-Civita connection. Along a quadrant $x\to y$, the initial tangent $y$ becomes $-x$, and directions perpendicular to both $x,y$ stay fixed. An initial pointer $j$ reaches $i$ as $j$ by the direct route. The first leg of the broken route sends it to $-1$, and the second keeps it there. From the reunion point $i$, direct each traveler along the carried pointer through the same central angle $\theta$. The endpoints are

$$
x_{\rm direct}=i\cos\theta+j\sin\theta,\qquad
x_{\rm via}=i\cos\theta-1\sin\theta .
$$

One further quadrant takes the travelers to $j$ and $-1$, two positions represented by orthogonal unit vectors. An external frame instructing both travelers to reach the same target $j$ takes both there. The reference frame of the command is an experimental choice.

More generally, an initial unit pointer $a i+b j+d k$ reaches $i$ as $-a+bj+dk$ and $-b-aj+dk$ on the two routes. Their dot product is $d^2$. After the common onboard command the terminal dot product is $\cos^2\theta+d^2\sin^2\theta$. For $\sin\theta=0$ every pointer gives the same position. At other angles exactly the two oriented pointers $+k,-k$ do so. The pointer $j$ gives the right angle above. This calculation uses round parallel transport. Whenever the two geometric endpoints differ, a deterministic controller that reproduces both must distinguish the two states at $i$, for example using the carried direction or a route bit. A fixed native gate word on $i$ gives one signed output. For the quadrant with initial pointer $j$, selecting native address $65$ on the direct branch and $10$ on the broken branch reproduces the signed endpoints $j$ and $-1$. From $i$, native words produce endpoints within the 24 signed Hurwitz units. The continuous arcs and their timing belong to the geometric model.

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
[Clocks, radar echoes, and volume at three shell stations](ch03-s04-radar-clock-inversion.md#mirror-arc-regional-clocks-radar-and-volume)

<a id="mirror-arc-shell-volume-from-grazing-returns"></a>
[Measuring the whole shell volume from grazing returns](ch03-s04-radar-clock-inversion.md#mirror-arc-shell-volume-from-grazing-returns)

<a id="mirror-arc-shell-volume-and-local-noise"></a>
[Timing errors in volume and local-ruler recovery](ch03-s04-radar-clock-inversion.md#mirror-arc-shell-volume-and-local-noise)

- <a id="mirror-equator-acceleration-limited-clock"></a> [If the clock must stop at the equator before returning, how far can it travel and how much proper time can it accumulate?](ch03-s04-mirror-clock-resolution.md#clock-field-equator-acceleration-limited-clock)
- <a id="mirror-equator-bounded-clock-range"></a> [Which proper times can a traveling clock attain under the same acceleration cap and equatorial budget?](ch03-s04-mirror-clock-resolution.md#clock-field-equator-bounded-clock-range)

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

<a id="mirror-right-rail-midtime-clock-rate"></a>
**When the diagonal and bent rails first allow equal endpoint readings, can a further clock reading distinguish the paths?** `MODEL` In the [first-equality experiment](#mirror-right-rail-equal-clock-threshold) take $x=a\ell/(2c^2)=1/4$ and require equal readings at the reunion time $T_*$. The two legs on the bent rail must then use the unique maximum-proper-time schedule and equal durations. The diagonal must minimize proper time. Its momentum parameter $u=\gamma |v|/c$ rises from zero to $h=\sqrt{\sqrt2 x(\sqrt2 x+2)}$ at the maximum slope and falls to zero at the opposite limit, allowing waits at either endpoint. This follows from the equality conditions for the lower clock bound. Attaining $F(\sqrt2 x)$ requires reaching $h$, and the two saturated crossings already exhaust the available displacement. If the diagonal clock splits its wait equally between the endpoints, both cumulative readings at $T_*/2$ are exactly half their common terminal reading.

`ARGUED` Use synchronized laboratory time tags to mark $[T_*/2-\Delta t,T_*/2+\Delta t]$. Each clock reports its proper-time increment divided by $2\Delta t$, so their rates can be compared at different spatial locations. Write $S=aT_*/(2c)$, $s=a(t-T_*/2)/c$, $w=a\Delta t/c$ and $m=2h-S$. The clock on the bent rail stops at the corner and has $u=|s|$ within the window if $w$ is below its peak momentum parameter. On the diagonal the peak can shift to $s=b$ with $|b|\le S-h$, giving $u=(h-|s-b|)_+$. For $0<w<\min(m,S-h)$ every diagonal schedule is moving throughout the window. Its rate $1/\sqrt{1+u^2}$ increases with $|s-b|$, so its average over the symmetric window is largest at $|b|=S-h$. The resulting values are
$$
B=\frac{\operatorname{arsinh}w}{w},\qquad D_{\max}
=\frac{\operatorname{arsinh}(m+w)-\operatorname{arsinh}(m-w)}{2w},
$$
where $B$ is the rate on the bent rail and $D_{\max}$ is the attainable maximum on the diagonal.

`CERT` Here $m\simeq0.18219494$, $S-h\simeq0.73000393$, and the peak momentum parameter on the bent rail exceeds $0.45$. Taking $w=1/10$ gives $B\simeq0.99834079$ and $D_{\max}\simeq0.98237534$. An absolute error strictly below $(B-D_{\max})/2\simeq0.00798273$ in the reported mean rate guarantees discrimination between the two routes. At equality the midpoint report fits both. If the laboratory time tags are exact and each of the two proper-time stamps has absolute error at most $\varepsilon$, the rate error is at most $\varepsilon/\Delta t$. The threshold applies to the specified preparation and exact terminal equality at $T_*$.
### D.5.13.1 Tetrahedral path records and their discrimination {#mirror-tetrahedral-path-discrimination}

Start with the [four-path witness](#mirror-native-four-path-phase-witness). Its [three-phase visibility threshold](#mirror-tetra-three-phase-threshold) and [admissible mixtures](#mirror-tetra-native-mask-weights) describe which scalar phase preparations can reproduce the records. To distinguish preparations experimentally, compare the [single passage](#mirror-tetra-single-use-distance) with the [repeated binary reading](#mirror-tetra-repeated-binary-readout).

- <a id="mirror-native-tetra-record-phase-threshold"></a> [How much uniform loss of coherence lets scalar phase noise explain four tetrahedral records?](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-tetra-record-phase-threshold)
- <a id="mirror-native-four-path-phase-witness"></a> [Can a fourth coherent reference path rule out all random scalar phases with a finite error margin?](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-four-path-phase-witness)
- <a id="mirror-tetra-three-phase-threshold"></a> [At what visibility can three equally spaced phase settings reproduce four tetrahedral path records?](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-tetra-three-phase-threshold)
- <a id="mirror-native-fiber-slice-phase-threshold"></a> [Which phase circle cut from the same rotor orbit can reproduce higher four-path visibility?](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-fiber-slice-phase-threshold)
- <a id="mirror-tetra-native-mask-weights"></a> [When four matched paths attain the scalar phase bound, which mixtures remain possible?](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-tetra-native-mask-weights)
- <a id="mirror-tetra-single-use-distance"></a> [How reliably can one identify tetrahedral records after one passage through the junction?](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-tetra-single-use-distance)
- <a id="mirror-tetra-repeated-binary-readout"></a> [If one passage gives only a small discrimination advantage, how many are needed for a mean error below one percent?](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-tetra-repeated-binary-readout)

### D.5.13.2 Observer windows and six-beat transport {#mirror-observer-window-and-six-beat-transport}

The [first overlap of two native directions](#mirror-native-first-overlapping-slices) concerns the width of the observer’s window. Once that window is fixed, compare [applying a cut on each beat](#mirror-native-sixfold-projection-transport) with [retaining every trial and discarding the intermediate record](#mirror-native-sixbeat-unread-all-trials).

<a id="mirror-native-first-overlapping-slices"></a>
[What perpendicular tolerance first lets two native directions enter the same memory window?](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-first-overlapping-slices)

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

<a id="mirror-native-one-two-cut-transport"></a>
**How can one decide whether one or two intermediate orthogonal cuts of a closed gate word are equivalent?** `MODEL` Each beat implements right multiplication by $q=(1+i+j+k)/2$ with addresses $7,330$. Use the same memory plane $V=\operatorname{span}_{\mathbb R}(1,n)$, $n=(3i+j+k)/\sqrt{11}$. Divide $6N$ beats into positive integer segment lengths $\ell_1,\ldots,\ell_b$ and project at the end of every segment, including the final endpoint. The gate word, timing, starting state $1$ and final analyzer are common to all schedules. If readout takes time, reserve the same readout slots in both schedules. Six beats use twelve bilateral address instructions. The Lüders measurement preserves coherence within each of the two planes. Put $s=9/11$ and $z=(\sqrt{11}+5n)/6$.

`ARGUED` Write each $\ell_j=3t_j+d_j$ with $d_j\in\{-1,0,1\}$. Let $R=\sum_j|d_j|$ and $D=\sum_jd_j$, so $3\mid D$. Since $q^3=-1$, projection at the end of a segment multiplies states in $V$ by $(-1)^{t_j}s^{|d_j|/2}z^{d_j}$. The probability of retaining every segment and the conditional endpoint are

$$
p_{\rm keep}=s^R,\qquad x_{\rm keep}=(-z^3)^{D/3}.
$$

Here $\sum_jt_j=2N-D/3$. The phase $z$ has irrational turn angle since $(z+\bar z)^2=11/9$ would have to be an integer if $z$ were a root of unity. Thus two schedules agree on both retention probability and the full conditional ray exactly when their pairs $(R,D)$ agree. With just one intermediate projection the centered residues of the two segments are opposites, giving $D=0$. The loss of samples still depends on $R$.

In six beats cut after beats $1,2$, or after beats $2,4$. The segment lengths are $(1,1,4)$ and $(2,2,2)$. Both have two intermediate cuts and the same retention probability $(9/11)^3$. Their values of $D$ are $3$ and $-3$, giving conditional endpoints $(8\sqrt{11}-5n)/27$ and $(8\sqrt{11}+5n)/27$, respectively. Using the same final ray $(1+n)/\sqrt2$, the second schedule has a conditional click probability higher by $80\sqrt{11}/729$. Total beats, cut count and survival alone omit this measurable transport difference.

Allowing a cut or no cut between adjacent beats gives $2^{6N-1}$ schedules. Counts $a,b$ of the $+1,-1$ residues determine $(R,D)$ bijectively. Their feasibility conditions are $a+2b\le6N$ and $3\mid(a+2b)$. The respective shortest segments have one and two beats, and a surplus multiple of three can be added to any segment. For $a=b=0$ use a single segment. With $a+2b=3j$, there are $\lfloor3j/2\rfloor+1$ possible values of $b$. Summing over $j=0,\ldots,2N$ gives exactly $3N^2+3N+1$ distinguishable endpoint readout pairs. The $32$ six-beat schedules give $7$ pairs, and the $2048$ twelve-beat schedules give $19$.

<a id="mirror-sixbeat-one-bit-memory"></a>
**If the observer may retain only one bit before the final segment starts, what should it record?** `MODEL` In the [six-beat all-trial experiment](#mirror-native-sixbeat-unread-all-trials) let intermediate outcomes $J_1,J_2$ be zero inside the plane and one outside. Encode them as one classical bit and condition the final measurement on it. Encoding is completed before the last operation, and the prescribed path evolution continues. Fix the input, equal priors and full four-mode final readout.

`ARGUED` In units $h=\sqrt{11}/1331$, the terminal blocks of the difference $B-A$ at each intermediate label have zero diagonal. Their off-diagonal entries are listed below. Add rows assigned to the same bit within each column, take absolute values, then sum over both columns and both bit values. Multiplication by $h$ gives the joint trace distance.

| $J_1J_2$ | Ends inside | Ends outside |
| --- | --- | --- |
| $00$ | $80$ | $35$ |
| $01$ | $-10$ | $0$ |
| $10$ | $-10$ | $0$ |
| $11$ | $10$ | $-35$ |

If $00,11$ share a group, the outside column cancels and the inside contributes at most $110$. If these rows are separated, the outside contributes $70$. One inside group contains $80$ and the other $10$. Assigning both negative entries to the latter maximizes the sum of absolute values at $90$. The best one-bit distance is thus $160h$, giving equal-prior success probability $(1+160h)/2$. Recording whether both cuts were inside achieves it. Randomized encoding is a mixture of deterministic encodings and cannot improve the bound by convexity of trace distance.

With no intermediate bit, the column sums give $70h$. With both bits, summing absolute values separately by row and column gives $180h$. The best single-trial success probabilities with these three memory budgets are about $58.72\%,69.93\%,72.43\%$, respectively. These values use the record together with the final state. The intermediate labels by themselves have the same distribution for both schedules.

<a id="mirror-native-luders-gate-process-test"></a>
**Can random native words reproduce an unread memory cut?** `MODEL` Complexify the four real quaternion modes. A pure unit quaternion $n$ defines the memory plane $V=\operatorname{span}\{1,n\}$. The involution $J_n(x)=nx\bar n$ acts as $+1$ on $V$ and $-1$ on $V^\perp$. Apply an unread cut with probability $\lambda\in[0,1]$ and pass the input through otherwise. The resulting Lüders channel sends $\rho$ to $(1-\lambda/2)\rho+(\lambda/2)J_n\rho J_n^\dagger$. For comparison, draw a word in the gates of §38.18 independently of the input on each trial. Each word acts as a bilateral rotation $U_{L,R}(x)=Lx\bar R$, with $L,R$ ranging over the $24$ Hurwitz units. Simultaneous negation leaves the rotation unchanged. There are $288$ rotations and $144$ channels after identifying rotations differing by an overall sign. The word acts on the system alone. Joint preparation and measurement of the probe and reference belong to the test apparatus. The cross-plane coherence multiplier is $1-\lambda$.

Prepare a maximally entangled input and reference of equal dimension. Write $|U\rangle\!\rangle$ for the normalized vector after applying $U$ to the input. Its inner product with $|W\rangle\!\rangle$ is $\operatorname{tr}(U^\dagger W)/4$. In a single measurement, read the probabilities $A,B$ on the orthogonal rays $|I\rangle\!\rangle,|J_n\rangle\!\rangle$, with a third outcome for their complement. Set $M=\max_i|n_i|$ and $S=\sum_i|n_i|$. `ARGUED` Every native mixture obeys the following inequality, with attainable slope.

$$
 B\le t_n(1-A),\qquad t_n=\max\{M^4,S^4/15\}.
$$

The real trace identity $\operatorname{tr}(U_{a,b})/4=\Re(a)\Re(b)$ gives $A=(\Re L\,\Re R)^2$ and $B=((n\cdot\Im L)(n\cdot\Im R))^2$. A real factor gives $B=0$. When both factors are imaginary coordinate units, the largest ratio $B/(1-A)$ is $M^4$. When both are half-integral units, $A=1/16$, and aligning signs with $n$ attains $S^4/15$. The mixed type gives at most $M^2S^2/4$, bounded by the geometric mean of the preceding two bounds. The linear inequality extends to random words.

An unread cut gives $(1-\lambda/2,\lambda/2)$. Every noncoordinate axis has $M<1$ and $S^4\le9$, so a cut of any positive strength exceeds the native bound. On a coordinate axis, $J_n$ itself is native and the two-term mixture implements the cut exactly. For the six-beat axis $n=(3i+j+k)/\sqrt{11}$, we have $t_n=81/121$. Assigning scores $t_n,1,0$ to the three outcomes gives a mean score at least $20\lambda/121$ higher for the cut than for any random native word. This bound compares the statistics of the specified operations on a common probe. Admitting $J_n$ as an extra operation also implements the same channel by random phase flips. [Choi's map–matrix correspondence](https://doi.org/10.1016/0024-3795(75)90075-0)

<a id="mirror-sixbeat-infer-hidden-cuts"></a>
**If either intermediate measurement can be disabled, do the terminal counts recover the joint switching law?** `MODEL` Fix the [six-beat schedule](#mirror-native-sixbeat-unread-all-trials) $(1,1,4)$ and initial ray $1$. On each trial draw classical bits $a,b\in\{0,1\}$ controlling the first and second intermediate windows. An enabled window performs an ideal unread Lüders measurement. A disabled window passes the state coherently. Write $w_{ab}$ for the four joint probabilities. Switches are independent of the probe, and the preparation law is common to the trials. Always measure the same orthonormal final basis $(1\pm n)/\sqrt2,(m\pm nm)/\sqrt2$. Let $I$ be the total probability of the first two ports, $X$ their positive-minus-negative difference, $Y$ the corresponding difference on the last two ports, and $h=\sqrt{11}/1331$.

`ARGUED` The four preparations give the table below. With only one cut enabled let $A+Bm$ be the right rotor accumulated before that cut, with $A\in V$ and $B$ real. The remaining beats invert this rotation by the end of the word. At the first cut $A$ is proportional to $z$, and at the second to $\bar z$, up to a real sign. The two unread branches both lie on ray $1$ when detected inside. Outside they lie on ray $Am$ with total probability $2s(1-s)=36/121$, where $s=9/11$. This gives opposite $Y$ values for the two single cuts. With both enabled the outside off-diagonals cancel across the eight histories.

| $(a,b)$ | $I$ | $X/h$ | $Y/h$ |
| --- | --- | --- | --- |
| $(0,0)$ | $1$ | $0$ | $0$ |
| $(1,0)$ | $85/121$ | $0$ | $110$ |
| $(0,1)$ | $85/121$ | $0$ | $-110$ |
| $(1,1)$ | $837/1331$ | $-70$ | $0$ |

Thus $w_{11}=-X/(70h)$. Putting $u=w_{10}+w_{01}$ and $v=w_{10}-w_{01}$ gives

$$
u=\frac{1-I-(494/1331)w_{11}}{36/121},\qquad v=\frac{Y}{110h}.
$$

The two probabilities of just one enabled cut are $(u+v)/2,(u-v)/2$, and the probability of both disabled is $1-u-w_{11}$. All population weights must be nonnegative. Conversely, any nonnegative weights recovered this way give a switch preparation consistent with the four port probabilities. Within this model the two enable bits are independent exactly when $w_{00}w_{11}=w_{10}w_{01}$. The inversion uses a single measurement setting with three independent probabilities for the three degrees of freedom of the joint law.

<a id="mirror-native-cut-most-sensitive-axis"></a>
**Which memory axis makes an unread cut easiest to distinguish from random native words in the three-port experiment?** Use the [same three probe outcomes](#mirror-native-luders-gate-process-test). Let $p_\lambda=(1-\lambda/2,\lambda/2,0)$ denote the unread-cut distribution and $\mathcal C_n$ the set of distributions obtained by measuring random native words at axis $n$. `ARGUED` In total variation $d(p,q)=\tfrac12\sum_j|p_j-q_j|$, this experiment gives

$$
 \min_{p\in\mathcal C_n}d(p,p_\lambda)=\frac{\lambda}{2}(1-t_n).
$$

The three scores $(t_n,1,0)$ belong to $[0,1]$, so the difference in their means gives a lower bound on total variation. Choose a native word attaining slope $t_n$ with first-port probability $A_*$ equal to $0$ or $1/16$. Taking this word with probability $\lambda/[2(1-A_*)]$ and the identity otherwise matches the target at the first port. The entire deficit at the second port appears in the third and gives equality. This distance concerns the fixed three-outcome measurement.

Put $c=15^{1/4}$ and $k=t_n^{1/4}$. The absolute components of $n$ are at most $k$ and sum to at most $ck$. Since $1<c<2$, the maximum sum of their squares under these constraints is $k^2[1+(c-1)^2]$. Transferring mass from a smaller positive component to a larger component below its cap strictly increases the sum of squares. A unit axis has squared norm one. Up to signs and permutations, the unique minimizing direction and slope are therefore

$$
 n_*=\frac{(1,c-1,0)}{\sqrt{1+(c-1)^2}},\qquad
 t_{n_*}=\frac{1}{[1+(c-1)^2]^2}.
$$

For $\lambda>0$ the largest observable distance is about $0.36673719\,\lambda$. The optimal ratio of the nonzero coordinates is irrational. Rational projective axes can approach it. For example, the integer direction $(31,30,0)$ gives slope $923521/3463321$ and observable distance about $0.36667118\,\lambda$. Varying the axis of the cut and its matching readout compares these designs at the same cut strength with the same probe and native word set.

<a id="mirror-sixbeat-optimal-final-port"></a>
**Could a more elaborate final detector distinguish the two six-beat schedules more reliably?** `MODEL` Use the [all-trial port experiment](#mirror-native-sixbeat-unread-all-trials). Fix the input real ray to $1$ and assign equal priors to $A=(1,1,4)$ and $B=(2,2,2)$. Each segment ends with a Lüders measurement preserving coherence within each plane. Discard the labels and allow any final measurement on the four modes. Put $h=\sqrt{11}/1331$, $s=9/11$ and $z=e^{n\alpha}=(\sqrt{11}+5n)/6$.

`ARGUED` Let $F$ be the set of segment ends at which the occupied plane switches. Each segment stays with probability $s$, so both schedules give each $F$ weight $s^{3-|F|}(1-s)^{|F|}$. Use the ordered real basis $(1,n)$ or $(m,nm)$ in the terminal plane. If the forward state has angle $j\alpha$, the inverse schedule gives angle $-j\alpha$, up to ray sign. Inside this pairs $z^j$ with $z^{-j}$, and outside it pairs $z^jm$ with $z^{-j}m$. The two ray projectors have identical diagonal entries. The last row below gives each unnormalized off-diagonal entry of $B-A$ in units of $h$, equal to the history weight times $-\sin(2j\alpha)/h$.

| $F$ | $\varnothing$ | $12$ | $13$ | $23$ | $1$ | $2$ | $3$ | $123$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Terminal plane | $V$ | $V$ | $V$ | $V$ | $Vm$ | $Vm$ | $Vm$ | $Vm$ |
| $j$ | $3$ | $1$ | $-1$ | $1$ | $-2$ | $0$ | $2$ | $0$ |
| Off-diagonal entry divided by $h$ | $80$ | $-10$ | $10$ | $-10$ | $-35$ | $0$ | $35$ | $0$ |

Adding within each plane leaves off-diagonal entry $70h$ in $V$ and zero in $Vm$. The eigenvalues of the output difference are $70h,-70h,0,0$, giving trace distance $70h$. At the fixed input the best single-trial success probability is $(1+70h)/2$. The positive eigenvector is the port $(1+n)/\sqrt2$ already used in the experiment. If the final receiver also gets both intermediate outcomes, the contributions can be distinguished by history and the joint trace distance is $180h$. If the final detector records only a click or no click at the original binary port, the full history gives classical total variation $110h$, since both directions in every outside history yield no click. The labels have the same probabilities under both schedules. They improve discrimination by conditioning the final readout. [Watrous, binary state discrimination](https://cs.uwaterloo.ca/~watrous/TQI/)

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

<a id="mirror-minimal-arc-composable-camera-slices"></a>
**Can two photographs, each compatible with an endpoint clock, come from one route?** `MODEL` Use the [single-time excursion experiment](#mirror-minimal-arc-clock-transverse-excursion). Each leg takes $D=T/2$ and the outward axial displacement is $rcD$, with $0<r<1$ and $q=\sqrt{1-r^2}$. At times $u_iD$ on the outward leg, record transverse position vectors $z_i$ in units of $cD$, leaving the axial coordinates free. Take $0=u_0<\cdots<u_m=1$ and $z_0=z_m=0$. The elapsed proper time from departure to reunion is $BT$.

`ARGUED` Write $\delta_i=u_i-u_{i-1}$ and $d_i=|z_i-z_{i-1}|$. Every $d_i$ must be at most $\delta_i$. Then put $s_i=\sqrt{\delta_i^2-d_i^2}$ and $C=\sum_i s_i$. The photographs and clock reading fit one piecewise causal route exactly when $0\le B\le q$ and

$$
 C\ge\sqrt{r^2+\max(2B-q,0)^2}.
$$

Given axial displacement $x_i$ in segment $i$, its proper time in units of $D$ is at most $\sqrt{s_i^2-x_i^2}$. The vector $(x_i,\sqrt{s_i^2-x_i^2})$ has length $s_i$, and $\sum_i x_i=r$. The triangle inequality requires $C\ge r$ and bounds outward proper time by $D\sqrt{C^2-r^2}$. Choosing $x_i=rs_i/C$ and travelling straight between successive events attains this bound. The return contributes at most $qD$. Keeping all sampled positions fixed, opposite perpendicular velocity increments on equal subintervals of each segment lower the clock continuously to the piecewise lightlike limit of zero. Strictly timelike motion also requires $d_i<\delta_i$ on every segment, $C>r$ and $B>0$.

Take $r=3/5$ and $B=3/5$. At one third and two thirds of the outward leg the camera sees the clock $4cD/25$ from the axis. If the two transverse directions coincide, then $C=(2\sqrt{481}+25)/75$ and the largest possible $B$ is about $0.74751$. If they are opposite, $C=(2\sqrt{481}+7)/75$. The segments still permit causal travel, but their greatest $B$ is about $0.55806$, below the reunion reading. For angle $\theta\in[0,\pi]$ between the directions, the transverse displacement on the middle segment is $2(4/25)\sin(\theta/2)$. The criterion bounds $\theta$ by about $143.85^\circ$. A common rotation of the observing coordinates preserves that angle and the test.

<a id="mirror-minimal-arc-simultaneous-peak-radii"></a>
**Can one route attain the largest possible excursion at each of two observation times?** `MODEL` In the [multi-time composition test](#mirror-minimal-arc-composable-camera-slices), expose a camera at $uD$ and $(1-u)D$ on the outward leg, with $0<u<1/2$. Each exposure records only distance from the axis. Let $a=\sqrt{r^2+\max(2B-q,0)^2}$. We seek the greatest possible value of the smaller of the two normalized radii.

`ARGUED` If both radii are at least $y$, the first and last segment each have $s_i\le\sqrt{u^2-y^2}$, and the middle one has $s_i\le1-2u$. Using the same transverse vector of length $y$ in both photographs attains all three bounds together. Hence the requested radius is

$$
 y_{\rm both}=
 \begin{cases}
 u,&a\le1-2u,\\
 \sqrt{u^2-(a-1+2u)^2/4},&a>1-2u .
 \end{cases}
$$

With a single exposure, reaching the light-cone radius $u$ requires $a^2\le1-2u$. Reaching that radius at both times requires $a\le1-2u$. Thus for $0<a<1$ and $(1-a)/2<u\le(1-a^2)/2$, either individual photograph can reach the cone bound, while the two exposures together have a strictly smaller common bound. Equality at the single-camera cone radius needs lightlike motion on the shortest sampling interval. Strictly timelike routes at positive clock readings can approach it.

Take $r=B=3/5$, $q=4/5$ and $u=1/5$. Each exposure separately allows radius $cD/5$. With freely chosen azimuths, the largest radius one route can reach on both exposures is $cD\sqrt{(3\sqrt{13}-9)/50}\simeq0.190612\,cD$. Three timelike straight outward segments and a straight return attain the joint bound. Allowing the observing direction to vary still leaves the two exposures drawing on the same intervening travel time.

<a id="mirror-minimal-arc-camera-quarter-power"></a>
**How far can a small camera-position error move the inferred clock ceiling?** `MODEL` In the [single outward exposure](#mirror-minimal-arc-clock-transverse-excursion), fix $0<u<1$ and $0<r<1$. Compare two feasible transverse radii $y,y'$ in units of $cD$ with $|y-y'|\le e$. Put $C(y)=\sqrt{u^2-y^2}+\sqrt{(1-u)^2-y^2}$ and $q=\sqrt{1-r^2}$. The greatest possible reunion clock reading as a fraction of laboratory duration is

$$
 L(y)=\frac{q+\sqrt{C(y)^2-r^2}}{2},\qquad C(y)\ge r .
$$

`ARGUED` On a compact interval where the two inner roots and $\sqrt{C^2-r^2}$ are positive, $L$ has bounded derivative and a linear error bound applies. A bound uniform up to the light-cone boundary is $|L(y)-L(y')|\le e^{1/4}$. For $\delta=u$ or $1-u$ the two feasible radii are at most $\delta$, so each inner root changes by at most $\sqrt{2\delta e}$. Adding gives $|C-C'|\le2\sqrt e$. Since $C,C'\le1$, applying the square-root difference bound once more to the outer root gives the stated exponent.

The order is attained at a rational geometry. Set $u=(1-r^2)/2$ and $y_0=u$, so that $C(y_0)=r$ and $L(y_0)=q/2$. Move the camera reading inward by $e$ and put $z=\sqrt{2ue-e^2}$. Then $C(y_0-e)=z+\sqrt{r^2+z^2}$, giving

$$
 L(y_0-e)-L(y_0)=\tfrac12\sqrt{2zC(y_0-e)},\qquad
 \lim_{e\downarrow0}\frac{L(y_0-e)-L(y_0)}{e^{1/4}}
 =\sqrt{r/2}\,(2u)^{1/4}.
$$

For $r=3/5$ and $u=8/25$ the limiting coefficient is $\sqrt6/5$. Every exponent above $1/4$ requires an unbounded error constant in this neighbourhood. Two constraints become tight together. The shorter sampling segment exhausts its transverse light travel distance, and the whole outward leg exhausts its available time for axial displacement. The limiting route has lightlike segments. This estimate concerns the maximum clock reading inferred from position. The precision of a direct clock measurement has its own calibration.

<a id="mirror-minimal-arc-clock-compatibility-overlap"></a>
**If two directions are compatible with a common clock budget, can their coherent overlap be assigned the value one?** In the [two transverse photographs](#mirror-minimal-arc-composable-camera-slices), $r=B=3/5$ and both radii are $4/25$. The clock admits angular separations $0\le d\le\theta_*$, with $\pi/2<\theta_*<\pi$. Take three directions $e_1,e_2,-e_1$ in the transverse plane. Scoring a compatible pair as one and an incompatible pair as zero gives

$$
 K=\begin{pmatrix}1&1&0\\1&1&1\\0&1&1\end{pmatrix}.
$$

`ARGUED` For $x=(1,-1,1)$ we have $x^{\mathsf T}Kx=-1$. A Gram matrix of normalized states must be positive semidefinite, so this clock criterion cannot directly supply the coherent overlaps of the three paths. It tests whether each pair of photographs can be joined by admissible motion.

`MODEL` Suppose opposite directions are assigned orthogonal normalized marker states $\psi_1,\psi_3$ and the middle direction is assigned $\psi_2$. Then $|\langle\psi_1,\psi_2\rangle|^2+|\langle\psi_3,\psi_2\rangle|^2\le1$. The left side is the total probability of projecting the middle state onto the two orthogonal markers. If the two adjacent pairs have equal fringe visibility, each visibility is at most $1/\sqrt2$. With balanced two-path recombination and a reference-phase scan, each bright-port peak is therefore at most $(1+1/\sqrt2)/2\simeq0.85355$. Taking the middle state as $(\psi_1+\psi_3)/\sqrt2$ attains equality.

One can also assign coherent markers to the full circle of directions. At each direction use the $L^2$-normalized indicator of an arc of angular length $\theta_*$ centered on that direction. The inner product is the length of the intersection divided by $\theta_*$. At shortest angular distance $d\in[0,\pi]$ it equals $\max(1-d/\theta_*,0)$. This gives positive overlaps in the interior of the admissible clock range and zero overlap at its tangent boundary, where motion is still feasible. The marker assignment makes an additional visibility prediction that a recombiner can test.

<a id="mirror-minimal-arc-sampled-right-turn-defect"></a>
**How does replacing two orthogonal displacements by one direct link change the range of possible reunion clocks?** In the [multi-time experiment](#mirror-minimal-arc-composable-camera-slices), let $\delta_i>0$ be the normalized durations of two adjacent intervals. Their mean transverse velocities in units of $c$ are $v_i=(z_i-z_{i-1})/\delta_i$. Append a nonnegative component to get the unit vector $U_i=(v_i,\sqrt{1-|v_i|^2})$. With the intermediate sample retained the segments contribute $s_i=\delta_i\sqrt{1-|v_i|^2}$. Write $s_{\rm coarse}$ for the contribution of the direct link when the intermediate position is omitted.

`ARGUED` Expanding the squares and using $|U_i|=1$ gives

$$
 s_{\rm coarse}^2-(s_1+s_2)^2=\delta_1\delta_2\,|U_1-U_2|^2 .
$$

For any run of consecutive segments merged into one interval, the right side becomes $\sum_{i<j}\delta_i\delta_j|U_i-U_j|^2$. When $C_{\rm fine}\ge r$, adding back the intermediate samples preserves the greatest possible clock reading exactly when the fine segments have identical mean transverse velocity. This compares the ceilings consistent with two position records. A smaller clock reading can be compatible with both.

Extend the [right-turn native clock example](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-native-right-turn-proper-time-witness) by a final transverse return to the axis. Use three outward intervals $\delta=(1/4,1/4,1/2)$ and mean transverse velocities $(3/5,0)$, $(0,3/5)$ and $(-3/10,-3/10)$. The outward leg ends with zero transverse displacement. Recording the transverse position at the halfway time of the outward leg and merging the first two intervals gives $C_{\rm coarse}=\sqrt{82}/10$. Add an exposure one quarter of the way through the outward leg. It resolves the two orthogonal displacements and gives $C_{\rm fine}=2/5+\sqrt{82}/20$. Take $r=3/5$. Substitution in $(4/5+\sqrt{C^2-r^2})/2$ gives respective clock ceilings of about $0.73912$ and $0.70299$. A reunion reading of $18T/25$ is compatible with the coarse record. The extra photograph excludes this route. Exchanging the equal-duration first two segments changes the quarter-time transverse position while leaving the defect and both clock ceilings invariant.

<a id="mirror-minimal-arc-camera-radius-exclusion"></a>
**How precise must localization be to establish a conflict between two photographs and the reunion clock?** `MODEL` Keep $r=B=3/5$ in the [opposite-direction photograph experiment](#mirror-minimal-arc-composable-camera-slices). At one third and two thirds of the outward leg the position readings are $h e$ and $-h e$, where $h=4/25$ and $e$ is a transverse unit vector. Each true position may lie anywhere in its own closed ball of radius $\epsilon$ around the reported center, in units of $cD$.

`ARGUED` Put $k=\max(h-\epsilon,0)$. The first and last transverse displacements are at least $k$, and the middle one is at least $2k$. The positions $ke,-ke$ attain all three minima together. Thus the largest $C$ compatible with the photographs is $2\sqrt{1/9-k^2}+\sqrt{1/9-4k^2}$. Set this equal to the clock requirement $a=\sqrt{13}/5$. With $x=\sqrt{1/9-k^2}$ the equation is $2x+\sqrt{4x^2-1/3}=a$, giving $x=(a^2+1/3)/(4a)$ and $k^2=23/975$. The critical localization radius is

$$
 \epsilon_*=\frac4{25}-\sqrt{\frac{23}{975}}\simeq0.00641047 .
$$

When both localization errors are bounded by a radius below this threshold, the position records and elapsed proper time are incompatible. At $\epsilon_*$, moving both true positions toward the axis by exactly $\epsilon_*$ admits a timelike route with the specified reading.

General convex localization regions also admit short certificates of exclusion. Let true intermediate positions belong to compact convex sets $K_j$, keep the endpoints zero, and write $h_{K_j}(w)=\max_{z\in K_j}w\cdot z$ for their support functions. For any transverse vectors $p_i$, every compatible $C$ obeys

$$
 C\le\sum_{i=1}^m\delta_i\sqrt{1+|p_i|^2}
       +\sum_{j=1}^{m-1}h_{K_j}(p_{j+1}-p_j).
$$

Cauchy–Schwarz on $(p_i,1)$ and $(z_i-z_{i-1},s_i)$ gives the segment inequalities. Collecting the terms at each position yields its support function. Any choice making the right side smaller than the required $a$ excludes the entire set of positions. If the maximum is reached with $d_i<\delta_i$ on every segment, take $p_i=(z_i-z_{i-1})/s_i$. First-order optimality under displacements of each $z_j$ makes that position attain its support function, giving equality.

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

- <a id="mirror-arc-clifford-path-sum-depends-on-route-measure"></a> [Do equal-budget arcs on the same compact torus with the same endpoint determine a unique normalized path sum?](ch03-s04-s08-s01-spectral-loops-and-gate-order.md#four-turn-phase-clifford-path-sum-depends-on-route-measure)
- <a id="mirror-arc-all-diagonal-trigram-right-turn-reunions"></a> [Which trigrams allow four-tick right-angle reunion anywhere on the continuous sphere of starting states?](appendix-g-native-population-clock-calibration.md#four-turn-gates-all-diagonal-trigram-right-turn-reunions)
- <a id="mirror-arc-native-four-tick-fractran-address-trace"></a> [Can one integer FRACTRAN program actually emit both four-tick reunion routes?](appendix-g-native-population-clock-calibration.md#four-turn-gates-native-four-tick-fractran-address-trace) · <a id="mirror-arc-octant-cyclic-gate-acceptance"></a> [For a direction uniform in root-octant area, what is the acceptance probability in one fixed observer orientation?](appendix-g-octant-gate-area.md#mirror-arc-octant-cyclic-gate-acceptance)
- <a id="mirror-arc-octant-three-view-angular-posterior"></a> [When long executable paths pass the same angular aperture, can the final register identify the observer orientation?](appendix-g-octant-gate-area.md#mirror-arc-octant-three-view-angular-posterior)
- <a id="mirror-arc-octant-unique-surviving-orientation"></a> [If the root direction is sampled only once, how many fixed observer orientations can still execute a long address?](appendix-g-octant-gate-area.md#mirror-arc-octant-unique-surviving-orientation)
- <a id="mirror-arc-octant-aperture-entrance-determinants"></a> [Entrance determinants and one-frame registers](appendix-g-octant-gate-area.md#mirror-arc-octant-aperture-entrance-determinants)
- <a id="mirror-arc-octant-orientation-tangent-cuts"></a> [Can two binary cuts recover the three orientations using only angle?](appendix-g-octant-gate-area.md#mirror-arc-octant-orientation-tangent-cuts)
- <a id="mirror-arc-octant-sharp-perpendicular-cut-error"></a> [If two binary readouts must be perpendicular, what orientation error remains at the best alignment?](appendix-g-octant-gate-area.md#mirror-arc-octant-sharp-perpendicular-cut-error)
- <a id="mirror-arc-octant-chair-orbit-clock-offsets"></a> [How many clock offsets can a single total calibrate when the 64 gates are compared along the axis cycle?](appendix-g-octant-gate-area.md#mirror-arc-octant-chair-orbit-clock-offsets)
- <a id="mirror-arc-octant-three-clock-spectral-signs"></a> [Once the paired zeros give the cosines of the clock differences, how many sine readings recover their order?](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-three-clock-spectral-signs)
- <a id="mirror-arc-octant-orbit-calibration-area-gain"></a> [When the total clock reading is weighted by solid angle, which triple should be inferred from it?](appendix-g-octant-gate-area.md#mirror-arc-octant-orbit-calibration-area-gain)
- <a id="mirror-arc-octant-triplet-clock-wrap-gap"></a> [Can three cosines detect a full turn when a direct edge is compared with two successive edges?](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-triplet-clock-wrap-gap)
- <a id="mirror-arc-octant-three-clock-raw-cosine-gap"></a> [How much error in the detector's raw cosines can hide a full turn?](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-three-clock-raw-cosine-gap)
- <a id="mirror-arc-octant-lift-error-checkpoints"></a> [After the spatial rotation closes, how accurately must each lifted edge be recorded to read one full turn?](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-lift-error-checkpoints)
- <a id="mirror-arc-octant-zero-winding-prime-clock-density"></a> [Does repeating the same prime step change how often positive Riemann zeros register a full turn?](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-zero-winding-prime-clock-density)
- <a id="mirror-arc-octant-zero-winding-fejer-prime-bias"></a> [Which primes give the leading winding-count bias after the detector window is smoothed?](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-zero-winding-fejer-prime-bias)
- <a id="mirror-arc-octant-growing-winding-window"></a> [Can the detector window sharpen with zero height while retaining a computable prime bias?](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-growing-winding-window)
- <a id="mirror-arc-octant-fixed-total-clock-winding"></a> [Can moving only the intermediate cut change the winding reading, with the same elapsed clock time and endpoint phase at each zero?](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-fixed-total-clock-winding)
- <a id="mirror-arc-octant-collision-moment-berry-regularity"></a> [How long do independent directions remain in the same octant cell, and which boundary derivatives does this give the Berry readout?](appendix-g-octant-gate-area.md#mirror-arc-octant-collision-moment-berry-regularity)
- <a id="mirror-arc-octant-address-entropy-orders"></a> [Do encoding one direction’s address and detecting a match between directions impose the same memory requirement?](appendix-g-octant-gate-area.md#mirror-arc-octant-address-entropy-orders)
- <a id="mirror-arc-octant-collision-leading-berry-constant"></a> [Which corners supply the leading area-collision coefficients and the Berry boundary derivative?](appendix-g-octant-gate-area.md#mirror-arc-octant-collision-leading-berry-constant)
- <a id="mirror-arc-octant-collision-coefficient-index-one"></a> [How does the corner coefficient grow as the area-moment index approaches one from above?](appendix-g-octant-gate-area.md#mirror-arc-octant-collision-coefficient-index-one)
- <a id="mirror-arc-octant-collision-posterior-directions"></a> [Where on the root sphere can the observer locate directions known only to share a cell at every level?](appendix-g-octant-gate-area.md#mirror-arc-octant-collision-posterior-directions)
- <a id="mirror-arc-octant-rim-zeta-collision"></a> [Can the collision weights on the three outer edges of the octant reveal the classical Riemann zeros?](appendix-g-octant-gate-area.md#mirror-arc-octant-rim-zeta-collision)
- <a id="mirror-arc-octant-rim-divisibility-correlation"></a> [Do two coprime divisibility gates on the same octant boundary address have multiplicative acceptance probabilities?](appendix-g-octant-gate-area.md#mirror-arc-octant-rim-divisibility-correlation)
- <a id="mirror-arc-octant-rim-heat-landau-signs"></a> [Can a positive Gaussian scan of primitive boundary addresses stay on one side of its linear main term?](appendix-g-octant-gate-area.md#mirror-arc-octant-rim-heat-landau-signs)
- <a id="mirror-arc-octant-native-hurwitz-bright-floor"></a> [How much of a boundary address can the 64 native bilateral rotors of §38.18 deliver to the scalar port?](appendix-g-octant-gate-area.md#mirror-arc-octant-native-hurwitz-bright-floor)
- <a id="mirror-arc-octant-positive-rim-window-phase"></a> [Can a nonnegative detector display both signs of the error at finite address scales?](appendix-g-octant-gate-area.md#mirror-arc-octant-positive-rim-window-phase)
- <a id="mirror-arc-octant-rim-orthogonal-zero-channels"></a> [Can the pole for a Riemann zero disappear from both orthogonal projections of the same boundary address?](appendix-g-octant-gate-area.md#mirror-arc-octant-rim-orthogonal-zero-channels)
- <a id="mirror-arc-octant-trivial-zero-hidden-angular-poles"></a> [At which trivial zeros do two orthogonal port poles cancel in their total?](appendix-g-octant-gate-area.md#mirror-arc-octant-trivial-zero-hidden-angular-poles)
- <a id="mirror-arc-octant-first-zero-angular-split"></a> [How much of the first zeta zero reaches each orthogonal direction?](appendix-g-octant-gate-area.md#mirror-arc-octant-first-zero-angular-split)
- <a id="mirror-arc-octant-collision-prime-real-edges"></a> [Where is the prime-power sum’s real convergence edge when the cell is drawn from the entire parent sphere?](appendix-g-octant-gate-area.md#mirror-arc-octant-collision-prime-real-edges)
- <a id="mirror-arc-octant-split-prime-adaptive-natural-boundary"></a> [How does address-dependent selection change a port series along the powers of a single split prime?](appendix-g-octant-gate-area.md#mirror-arc-octant-split-prime-adaptive-natural-boundary)
- <a id="mirror-arc-octant-hurwitz-angular-leakage-law"></a> [What fraction of a primitive boundary signal remains outside the scalar port on average?](appendix-g-octant-gate-area.md#mirror-arc-octant-hurwitz-angular-leakage-law)
- <a id="mirror-arc-octant-hurwitz-pell-envelope"></a> [Which rational addresses approach the native half-intensity limit most closely?](appendix-g-octant-gate-area.md#mirror-arc-octant-hurwitz-pell-envelope)
- <a id="mirror-arc-octant-native-parity-priority"></a> [Can a fixed first-divisible gate choose the brightest output at every boundary address?](appendix-g-octant-gate-area.md#mirror-arc-octant-native-parity-priority)
- <a id="mirror-arc-octant-priority-bit-angular-precision"></a> [How much angular precision does it take to read a single priority bit?](appendix-g-octant-gate-area.md#mirror-arc-octant-priority-bit-angular-precision)
- <a id="mirror-arc-octant-one-two-cyclic-frame-orientation"></a> [How much path information can a change of viewing frame align after one native gate versus two?](appendix-g-octant-gate-area.md#mirror-arc-octant-one-two-cyclic-frame-orientation)
- <a id="mirror-arc-octant-one-two-signed-spinor-witness"></a> [Does the one-gate versus two-gate alignment retain its sign in the spinor lift?](appendix-g-octant-gate-area.md#mirror-arc-octant-one-two-signed-spinor-witness)
- <a id="mirror-arc-octant-each-gate-ten-two-step-words"></a> [Can initial and final states reveal whether one native gate was traversed in one step or two?](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-each-gate-ten-two-step-words)
- <a id="mirror-arc-octant-midpoint-rational-marker"></a> [How can one intermediate reading distinguish a single gate from a two-gate route with the same endpoint?](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-midpoint-rational-marker)
- <a id="mirror-arc-octant-one-scalar-midpoint-detector"></a> [Can a single scalar midpoint intensity still distinguish idle from each of the 64 gates?](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-one-scalar-midpoint-detector)
- <a id="mirror-arc-octant-endpoint-bayes-length-error"></a> [With only the full endpoint available, what is the smallest average error in judging one traversal versus two?](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-endpoint-bayes-length-error)
- <a id="mirror-arc-octant-native-additive-clock-classification"></a> [Can every native gate have a fixed positive duration if every equal-endpoint one-step and two-step route must take equal time?](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-native-additive-clock-classification)
- <a id="mirror-arc-octant-state-clock-stability"></a> [Can state-dependent positive durations preserve equal one-step and two-step time around a three-step loop?](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-state-clock-stability)
- <a id="mirror-arc-octant-coherent-equal-budget-path-sum"></a> [Do equivalent endpoints and an equal total time budget determine the bright intensity of a path sum?](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-coherent-equal-budget-path-sum)
- <a id="mirror-arc-octant-spin-sign-conditioned-return"></a> [Given projective closure of a native word, how often does its signed endpoint also close?](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-spin-sign-conditioned-return)
- <a id="mirror-arc-octant-noncommuting-history-invariant"></a> [Do all paths with a common endpoint become identical under repeated one-for-two replacements?](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-noncommuting-history-invariant)
- <a id="mirror-arc-octant-five-leaf-budget-order"></a> [Do the same ordered word and the same positive total budget determine each local duration under hierarchical concatenation?](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-five-leaf-budget-order)
- <a id="mirror-arc-octant-spectre-chair-signed-leaf-count"></a> [Does the concatenated leaf count retain a spinor minus sign in the two hierarchies of §30.9?](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-spectre-chair-signed-leaf-count)
- <a id="mirror-arc-octant-cyclic-spin-prime-landau"></a> [How does a prime clock sample the signed one-gate versus two-gate difference on the zeta zeros?](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-cyclic-spin-prime-landau)
- <a id="mirror-arc-octant-recursive-stop-budget"></a> [If every $L=3\mapsto L'=0$ reset conserves its budget, must every branch end after finitely many frames?](appendix-g-octant-gate-area.md#mirror-arc-octant-recursive-stop-budget)
- <a id="mirror-arc-octant-one-two-cut-zero-readout"></a> [Can one orthogonal cut and two successive cuts read the same zero on a single octant cell?](appendix-g-octant-gate-area.md#mirror-arc-octant-one-two-cut-zero-readout)
- <a id="mirror-arc-octant-four-signed-clock-curvatures"></a> [Which signed closed-loop clock readings survive if the observer keeps just two ternary registers?](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-four-signed-clock-curvatures)
- <a id="mirror-arc-octant-free-four-spinor-loop"></a> [Can two histories differ by a spinor sign when every additive clock on the two ternary registers reads zero?](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-free-four-spinor-loop)
- <a id="mirror-arc-octant-rh-rational-curvature-inverse"></a> [Can positive intensities on the zeta zeros recover a rational loop clock difference including its sign?](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-rh-rational-curvature-inverse)
- <a id="mirror-arc-octant-identical-endpoint-prime-clock"></a> [Can identical signed endpoints carry different prime-clock phases?](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-identical-endpoint-prime-clock)
- <a id="mirror-arc-octant-history-ihara-zeta"></a> [What explicit formula results when primitive closed histories are counted as prime paths?](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-history-ihara-zeta)
- <a id="mirror-arc-octant-ihara-phase-threshold"></a> [Which spectral roots stay on the critical circle when one edge of the history graph carries a phase?](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-ihara-phase-threshold)
- <a id="mirror-arc-octant-ihara-four-flux-test"></a> [With all four independent phases present, how long a loop trace decides the full vertex spectral condition?](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-ihara-four-flux-test)
- <a id="mirror-arc-octant-isospectral-observer-circle"></a> [Do the total loop traces at all lengths determine the phase on a specified path?](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-isospectral-observer-circle)
- <a id="mirror-arc-octant-twelve-exposure-phase-readout"></a> [How can an observer recover the four chord phases using only total four-step loop traces?](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-twelve-exposure-phase-readout)
- <a id="mirror-arc-octant-eleven-rational-phase-settings"></a> [How many total traces recover all four chord phases with rational quarter-turn controls?](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-eleven-rational-phase-settings)
- <a id="mirror-arc-octant-unrestricted-linear-phase-lower-bound"></a> [Can independently chosen reference phases on every chord save the eleventh reading in a linear reconstruction?](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-unrestricted-linear-phase-lower-bound)
- <a id="mirror-arc-octant-graph-threshold-prime-clock"></a> [How often does the phased history graph pass the critical-circle test on a clock sampled at the classical zeta zeros?](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-graph-threshold-prime-clock)
- <a id="mirror-arc-octant-four-prime-loop-trace-bias"></a> [How do four independent prime clocks enter the four- and six-step loop traces?](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-four-prime-loop-trace-bias)
- <a id="mirror-arc-octant-four-prime-circle-fraction"></a> [Does the graph critical-circle test have a limiting pass fraction under four distinct prime clocks?](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-four-prime-circle-fraction)
- <a id="mirror-arc-octant-loop-phase-error-margin"></a> [How much phase error can the four clocks tolerate across the finite critical-circle experiment?](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-loop-phase-error-margin)
- <a id="mirror-arc-octant-rh-phase-recovery"></a> [Can one real trace record recover the complex phases of four specified paths?](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-rh-phase-recovery)
- <a id="mirror-arc-octant-eighteen-zero-inversion"></a> [How many classical zero-clock readings suffice for a finite inversion with an error bound?](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-eighteen-zero-inversion)
- <a id="mirror-arc-octant-four-zero-quadrature"></a> [Can a common reference reduce both zero-clock drift and the required sampling height?](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-four-zero-quadrature)
- <a id="mirror-arc-octant-rh-neighbor-phase-drift"></a> [Which paths contribute to the leading error in recovering a chord phase at the zeta zeros?](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-rh-neighbor-phase-drift)
- <a id="mirror-arc-octant-finite-turn-leakage"></a> [How closely can 64 fixed turns align every boundary address at arbitrary depth?](appendix-g-native-phase-readouts.md#mirror-arc-octant-finite-turn-leakage)
- <a id="mirror-arc-octant-coherent-read-frame-errors"></a> [How much intensity can the same local turning error produce after 64 frames?](appendix-g-native-phase-readouts.md#mirror-arc-octant-coherent-read-frame-errors)
- <a id="mirror-arc-octant-four-quaternion-loop-reconstruction"></a> [How many paths must be composed to detect handedness when the four loop memories carry spinors?](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-four-quaternion-loop-reconstruction)
- <a id="mirror-arc-octant-width-and-spectre-period"></a> [What is the least period of the §30.9 Spectre counter, and when does the Chair44 counter stay at zero?](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-width-and-spectre-period)
- <a id="mirror-arc-octant-native-bilateral-swap-count"></a> [How many pairs of the 64 native bilateral gate labels can one change of observation frame actually exchange?](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-native-bilateral-swap-count)
- <a id="mirror-arc-octant-ten-replacements-read-backwards"></a> [If the two half-tick gates exchange places, does the transport equivalent to one full gate persist?](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-ten-replacements-read-backwards)
- <a id="mirror-arc-octant-spectre-two-readout-prime-order"></a> [When do consecutive single-port readings recover both leaf counts of §30.9?](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-spectre-two-readout-prime-order)
- <a id="mirror-arc-octant-spectre-five-memory-defect"></a> [Does increasing the base-five precision restore the missing layer of substitution memory?](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-spectre-five-memory-defect)
- <a id="mirror-arc-octant-one-missing-quinary-digit"></a> [Which extra digit must survive the frame reset to recover the five states with identical readings?](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-one-missing-quinary-digit)
- <a id="mirror-arc-octant-spectre-pell-zero-clock"></a> [Can the Spectre unfolding supply a single clock calibrated at the classical zeta zeros for all four chords?](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-spectre-pell-zero-clock)
- <a id="mirror-arc-octant-reversal-frame-classification"></a> [For how many exchanges of two gate operations can the difference be explained by a change of viewing angle?](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-reversal-frame-classification)
- <a id="mirror-arc-octant-spinor-lift-of-frame-exchange"></a> [When can a single change of reference exchange two labeled loops throughout every concatenation?](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-spinor-lift-of-frame-exchange)
- <a id="mirror-arc-octant-ordered-spinor-path-readout"></a> [Can an observer tell that two loops were interchanged by recording both the forward and reversed paths?](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-ordered-spinor-path-readout)
- <a id="mirror-arc-octant-parity-hidden-in-one-query"></a> [Can one use of the unknown native gate reveal its two sign products, even with a coherent reference?](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-parity-hidden-in-one-query)
- <a id="mirror-arc-octant-reversed-history-parity-memory"></a> [Which parts of the initial label persist if each frame reset chooses a uniform two-step representation and exchanges its order?](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-reversed-history-parity-memory)
- <a id="mirror-arc-octant-two-use-hidden-parity"></a> [Can a second use of the same unknown gate expose the sign products hidden in one use?](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-two-use-hidden-parity)
- <a id="mirror-arc-octant-parity-exposure-law"></a> [After $r$ exposures of the same native gate, what is the optimal error for one hidden sign bit?](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-parity-exposure-law)
- <a id="mirror-arc-octant-reversal-return-landau-law"></a> [Which positive spectral reading at the Riemann zeros comes from returns after exchanging native two-step histories?](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-reversal-return-landau-law)
- <a id="mirror-arc-octant-coherent-reference-detects-every-exchange"></a> [Can a coherent record of the input label determine in one use whether exchanging the half ticks changed the gate?](appendix-g-native-phase-readouts.md#mirror-arc-octant-coherent-reference-detects-every-exchange)
- <a id="mirror-arc-octant-minimax-reversal-probe"></a> [Can one input probe distinguish every two-step ordering exchange that changes the native endpoint?](appendix-g-native-phase-readouts.md#mirror-arc-octant-minimax-reversal-probe)
- <a id="mirror-arc-octant-reversal-two-probe-planes"></a> [Can the same pair of paths agree on one observation slice and have opposite amplitudes on another?](appendix-g-native-phase-readouts.md#mirror-arc-octant-reversal-two-probe-planes)
- <a id="mirror-arc-octant-two-probe-isotropic-reversal"></a> [How much can alternating input slices improve the worst case for detecting a change of path order?](appendix-g-native-phase-readouts.md#mirror-arc-octant-two-probe-isotropic-reversal)
- <a id="mirror-arc-octant-complex-two-state-reference"></a> [Does retaining an independent complex phase change the reference dimension for detecting an exchange?](appendix-g-native-phase-readouts.md#mirror-arc-octant-complex-two-state-reference)
- <a id="mirror-arc-octant-midpoint-ten-equal-histories"></a> [Can all ten two-step histories for the same target be read at the half tick while retaining their common final state?](appendix-g-native-phase-readouts.md#mirror-arc-octant-midpoint-ten-equal-histories)
- <a id="mirror-arc-octant-midpoint-idle-overlap-bound"></a> [With an arbitrary coherent reference, how small can all midpoint overlaps between a delayed single gate and its ten two-step alternatives be?](appendix-g-native-phase-readouts.md#mirror-arc-octant-midpoint-idle-overlap-bound)
- <a id="mirror-arc-octant-ten-path-rh-memory-readout"></a> [Can a single terminal intensity reveal what the midpoint recorded about ten equal-terminal paths?](appendix-g-native-phase-readouts.md#mirror-arc-octant-ten-path-rh-memory-readout)
- <a id="mirror-arc-octant-entangled-two-midpoint-payloads"></a> [Can two payloads passing through the same gate expose both sign bits perfectly at the midpoint?](appendix-g-native-phase-readouts.md#mirror-arc-octant-entangled-two-midpoint-payloads)
- <a id="mirror-arc-octant-ten-route-information-and-interference"></a> [How much interference can ten equal-terminal histories retain after a midpoint memory records their paths?](appendix-g-native-phase-readouts.md#mirror-arc-octant-ten-route-information-and-interference)
- [Phase, purity, and cycle moments without clock labels](appendix-g-native-phase-readouts.md#mirror-arc-octant-untimed-paired-sign-cut)
- [Semilinear reuse and divisibility across Klein throats](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-semilinear-klein-throat)
- [Landau drift against a stationary reference arm](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-stationary-reference-landau-drift)
- [Inversion and conditioning at classical zeros](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-ninety-classical-zero-memory-certificate)
- [Port fluctuations, attention weights, and observer memory](appendix-g-native-phase-readouts.md#mirror-arc-octant-zero-variance-memory-dimension)
- [Distinguishing native gates with a finite number of calls](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-three-uses-all-native-labels)
- <a id="mirror-arc-octant-unital-first-zero-floor"></a> [Can a sequence of cuts erase the first zero from a single port?](appendix-g-octant-gate-area.md#mirror-arc-octant-unital-first-zero-floor)
- <a id="mirror-arc-octant-adaptive-rational-dark-port"></a> [Can an observer who carries the selected boundary address into the next frame tune one port exactly dark?](appendix-g-octant-gate-area.md#mirror-arc-octant-adaptive-rational-dark-port)
- <a id="mirror-arc-octant-dark-port-address-bits"></a> [How many bits must survive a frame reset for exact selection of a dark port?](appendix-g-octant-gate-area.md#mirror-arc-octant-dark-port-address-bits)
- <a id="mirror-arc-octant-zero-lift-berry-visibility"></a> [How can the same octant Berry loop separate a geometric phase from the winding sign of a spectral clock?](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-zero-lift-berry-visibility)
- <a id="mirror-arc-octant-fixed-clock-prime-resonances"></a> [With total clock increment $\log6$, which internal cuts retain a prime bias, and how far must a cut move to reverse its sign?](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-fixed-clock-prime-resonances)
- <a id="mirror-arc-native-reunion-sign-tag-visibility"></a> [Why can two coherent native arcs show no fringe after their detection records are pooled?](appendix-g-native-population-clock-calibration.md#four-turn-gates-native-reunion-sign-tag-visibility)
- <a id="mirror-arc-octant-reset-gram-phase"></a> [When a level-three output becomes a fresh level-zero input, can one scale recover every next-level Berry phase?](appendix-g-octant-gate-area.md#mirror-arc-octant-reset-gram-phase)
- <a id="mirror-arc-octant-reset-prime-poles"></a> [How does retaining the parent metric at a level-three reset affect the prime-power reading?](appendix-g-octant-gate-area.md#mirror-arc-octant-reset-prime-poles)
- <a id="mirror-arc-octant-reset-segment-extrema"></a> [For a fixed frame budget and reset count, which segment lengths give the largest probability of retaining the address?](appendix-g-octant-gate-area.md#mirror-arc-octant-reset-segment-extrema)
- <a id="mirror-arc-octant-sparse-reset-landau"></a> [Can a prime-power series have a real singularity when the integer state stays fixed and resets occur only at sparse frames?](appendix-g-octant-gate-area.md#mirror-arc-octant-sparse-reset-landau)
- <a id="mirror-arc-octant-spin-center-prime-powers"></a> [Can a single prime-power readout see the positive spin return?](appendix-g-octant-gate-area.md#mirror-arc-octant-spin-center-prime-powers)
- <a id="mirror-arc-octant-sparse-natural-boundary"></a> [Are the singularities from sparse resets confined to the real axis?](appendix-g-octant-gate-area.md#mirror-arc-octant-sparse-natural-boundary)
- <a id="mirror-arc-four-tick-single-shot-prime-tag"></a> [Can one random detection per zero ordinate retain the prime-power limit of a four-tick interferometer?](appendix-g-native-population-clock-calibration.md#four-turn-gates-four-tick-single-shot-prime-tag)

<a id="mirror-s-arc-reunion-spin-reference"></a>

**How can the spinor sign after a full rotation be read when the recombiner has an unknown common phase?** `MODEL` In the [equal-time two-path experiment](#mirror-s-arc-reunion-spin-fringe), suppose the same complex contrast factor $A=\eta e^{i\varphi_0}$, $0<\eta\le1$, applies across preparations. Scan with a common phase reference and polarize the spin along the positive or negative normal to the loop plane. The two complex fringe coefficients are $C_+=A e^{-i\Delta/2}$ and $C_-=A e^{i\Delta/2}$. A transverse polarization gives their mean $(C_++C_-)/2$.

`ARGUED` The ratio $C_-/C_+=e^{i\Delta}$ cancels the common factor and identifies the vector angle modulo $2\pi$. The transformation $(\Delta,A)\mapsto(\Delta+2\pi,-A)$ preserves every reading above, leaving two possible spinor signs even with all three preparations. Add a control run that gives both arms the same spin evolution while retaining the same apparatus factor $A$. It reads $C_0=A$. Then $C_-/C_0=e^{i\Delta/2}$ determines the angle modulo $4\pi$ and distinguishes the gate endpoints $+1$ and $-1$.

If each polarized reading has absolute error at most $\epsilon<\eta$ in the complex plane, the phase estimate from $C_-/C_+$ has circle error at most $2\arcsin(\epsilon/\eta)$ modulo $2\pi$. The tangent from the origin to an error disk of radius $\epsilon$ centered at modulus $\eta$ subtends a half-angle $\arcsin(\epsilon/\eta)$. Deviations along opposite tangents attain the bound. If the control reading has an independent error allowance $\epsilon_0<\eta$, using $C_-/C_0$ recovers the angle with circle error at most $2[\arcsin(\epsilon/\eta)+\arcsin(\epsilon_0/\eta)]$ modulo $4\pi$. A bound strictly below $\pi$ guarantees a correct choice between two candidate lifts separated by $2\pi$. Phase drift between scans must be included in the errors or measured independently.

**When can two candidate angles be distinguished if the scans have different phase drifts?** In the [spinor fringe model with two polarized scans and a control](#mirror-s-arc-reunion-spin-reference), let $\eta$ be a lower bound on the modulus of the common contrast. Each polarized scan allows phase drift up to $b$ radians and additive complex error of modulus at most $\epsilon$. The corresponding bounds for the control scan are $b_0,\epsilon_0$. The drift can vary within its bound separately in each scan. Write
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

## Arc and gate setups used by these experiments

- <a id="mirror-arc-eight-octant-clock-metric"></a> [Do a rest clock and eight octant rates determine proper time on every piecewise-constant-velocity route?](appendix-a-native-transverse-probe-resolution.md#mirror-arc-eight-octant-clock-metric) · <a id="mirror-arc-octant-berry-dark-port-poles"></a> [Do two phase readings of the same Berry loop produce the same real pole under prime-power sampling?](appendix-g-octant-gate-area.md#mirror-arc-octant-berry-dark-port-poles) · <a id="mirror-arc-octant-linear-readout-exit"></a> [Can the same linear reading correspond to two gate histories that leave a cell one frame apart?](appendix-g-octant-gate-area.md#mirror-arc-octant-linear-readout-exit) · <a id="mirror-arc-octant-angular-readout-conditioning"></a> [How many frame boundaries can one fixed linear reading decide?](appendix-g-octant-gate-area.md#mirror-arc-octant-angular-readout-conditioning) · <a id="mirror-arc-octant-berry-divisor-overlap"></a> [Can a Berry readout identify coprimality from a finite product deficit?](appendix-g-octant-gate-area.md#mirror-arc-octant-berry-divisor-overlap)
- <a id="mirror-arc-common-endpoint-clock-reconstruction"></a> [Can terminal clocks recover when a direction slowed down along the way?](appendix-a-native-transverse-probe-resolution.md#mirror-arc-common-endpoint-clock-reconstruction) · <a id="mirror-pole-midpoint-clock-speed-threshold"></a> [With a speed cap, how large a detour can still match both clocks at the equator and the antipode?](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-pole-midpoint-clock-speed-threshold) · <a id="mirror-pole-midpoint-pointer-reconstructs-waypoints"></a> [How much of the route can a single intermediate reading recover in the experiment with equal clocks at the equator and antipode?](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-pole-midpoint-pointer-reconstructs-waypoints) · <a id="mirror-pole-midpoint-pointer-angular-resolution"></a> [How does finite precision of the midpoint pointer affect the recovered waypoints?](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-pole-midpoint-pointer-angular-resolution) · <a id="mirror-hexagram-uniform-two-step-source"></a> [The two-orientation endpoint average needs a uniform rotor input. How many native gate steps suffice?](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-uniform-two-step-source) · <a id="mirror-hexagram-rational-cut-signed-error"></a> [If a rational unit rotor approximates the second reading orientation, how large does the angular error look to an observer?](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-rational-cut-signed-error)
- <a id="mirror-arc-clifford-common-endpoint-clock-carrier"></a> [Can two-axis clock routes run on a Clifford torus and return to the same Hopf fibre?](appendix-a-native-transverse-probe-resolution.md#mirror-arc-clifford-common-endpoint-clock-carrier) · <a id="mirror-pole-midpoint-spin-two-passes"></a> [If a spin replaces the oriented midpoint pointer, how well can one measurement identify opposite waypoint orders?](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-pole-midpoint-spin-two-passes) · <a id="mirror-pole-tilted-spin-four-way-record"></a> [How does a four-direction memory perform when spatial transport itself prepares the spin records?](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-pole-tilted-spin-four-way-record) · <a id="mirror-pole-midpoint-whichway-visibility"></a> [If an observer marks the spin at the shared equatorial clock event and both arms continue coherently to the antipode, what appears at the terminal port?](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-pole-midpoint-whichway-visibility) · <a id="mirror-hexagram-rotor-readout-paired-zero-corners"></a> [If a zeta-zero clock turns the observer's cut, how do the axial and mixed moments locate the reference orientation?](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-rotor-readout-paired-zero-corners) · <a id="mirror-hexagram-heat-endpoint-positive-time"></a> [Starting at the same unit rotor, how soon can an endpoint distinguish the finite gate paths from continuous diffusion?](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-heat-endpoint-positive-time)
- <a id="mirror-arc-axis-conformal-clock-holonomy"></a> [When one and two coordinate right turns give the same clock reading, must they give the same parallel transport?](appendix-a-lorentz-clock-recovery.md#mirror-arc-axis-conformal-clock-holonomy) · <a id="mirror-arc-axis-four-scale-holonomy"></a> [If clocks and transports agree at every translated window of four sizes, what happens at the next size?](appendix-a-lorentz-clock-recovery.md#mirror-arc-axis-four-scale-holonomy) · <a id="mirror-pole-midpoint-detector-axis-knowledge"></a> [Can changing the direction of the memory measurement reveal more route information at the same terminal fringe visibility?](appendix-a-complementary-calibration-design.md#mirror-pole-midpoint-detector-axis-knowledge) · <a id="mirror-pole-marked-clock-two-calibrations"></a> [When both the midpoint marker and a clock delay affect port brightness, how can they be measured separately?](appendix-a-complementary-calibration-design.md#mirror-pole-marked-clock-two-calibrations) · <a id="mirror-pole-complex-marker-phase-disk"></a> [Can a terminal fringe change when the midpoint marker states differ only by phase and their record alone cannot identify the route?](appendix-a-complementary-calibration-design.md#mirror-pole-complex-marker-phase-disk) · <a id="mirror-hexagram-first-equator-26"></a> [With both poles fixed, can a first equator crossing identify the 64-gate paths?](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-hexagram-first-equator-26) · <a id="mirror-hexagram-first-equator-least-degree"></a> [Does the first equator crossing really need an eighth-degree measurement?](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-hexagram-first-equator-least-degree)
- <a id="mirror-arc-joint-clock-hopf-phase-history"></a> [Can a returning clock and horizontal transport on the same Hopf fibre together identify the full history?](appendix-a-native-transverse-probe-resolution.md#mirror-arc-joint-clock-hopf-phase-history) · <a id="mirror-arc-three-turn-clock-and-phase-sufficiency"></a> [How many right-angle turns must a common-endpoint experiment allow to identify every continuous nonconstant metric history?](appendix-a-native-transverse-probe-resolution.md#mirror-arc-three-turn-clock-and-phase-sufficiency) · <a id="mirror-pole-marker-random-axis-disclosure"></a> [When a midpoint analyzer axis can be randomized and logged, when should it lie in the transverse plane?](appendix-a-complementary-calibration-design.md#mirror-pole-marker-random-axis-disclosure) · <a id="mirror-pole-marker-optimal-finite-axis-catalogue"></a> [If a random transverse axis must come from $K$ settings, how much worst-case resolution remains?](appendix-a-complementary-calibration-design.md#mirror-pole-marker-optimal-finite-axis-catalogue) · <a id="mirror-pole-marking-hexagram-hours"></a> [When the 64 hexagram gates choose the midpoint spin analyzer, do one and two updates supply the same route information?](appendix-a-complementary-calibration-design.md#mirror-pole-marking-hexagram-hours) · <a id="mirror-hexagram-antipodal-bridge-first-hit-counts"></a> [How does the actual first-hit distribution for uniform addresses compare with the weights matching seven degrees of moments?](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-hexagram-antipodal-bridge-first-hit-counts) · <a id="mirror-hexagram-antipodal-two-right-count"></a> [How many three-step antipodal bridges actually make two right turns?](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-hexagram-antipodal-two-right-count)
- <a id="mirror-arc-three-turn-minimum-dwell-invisible-intervals"></a> [If the probe must dwell on each axis before it can turn, which times still allow reconstruction of metric differences?](appendix-a-native-transverse-probe-resolution.md#mirror-arc-three-turn-minimum-dwell-invisible-intervals) · <a id="mirror-arc-finite-grid-three-turn-reconstruction"></a> [With finitely many time bins, which terminal phases recover the average metric differences between bins?](appendix-a-native-transverse-probe-resolution.md#mirror-arc-finite-grid-three-turn-reconstruction) · <a id="mirror-pole-hexagram-minimum-axis-labels"></a> [Can the six signed outcomes of the hexagram-generated analyzer be compressed into fewer log labels?](appendix-a-complementary-calibration-design.md#mirror-pole-hexagram-minimum-axis-labels) · <a id="mirror-hexagram-coherent-path-sum"></a> [What endpoints do one and two rounds of the 64 gates give when the gate labels remain coherent and are then erased?](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-coherent-path-sum) · <a id="mirror-hexagram-one-two-same-program-ray"></a> [Can one and two updates in the finite 64-gate path sum give exactly the same program ray?](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-one-two-same-program-ray) · <a id="mirror-hexagram-native-semicircle-pointer-gap"></a> [A smooth semicircle can reproduce the endpoint pointer of a twice-orthogonal gate path. Can native gates trace that semicircle?](appendix-a-complementary-calibration-design.md#mirror-hexagram-native-semicircle-pointer-gap) · <a id="mirror-hexagram-native-semicircle-mixture-gap"></a> [Can an observer reproduce the two right turns by randomly choosing an available smooth semicircle and reading the mean pointer?](appendix-a-complementary-calibration-design.md#mirror-hexagram-native-semicircle-mixture-gap)
- <a id="mirror-arc-native-gate-right-turn-clock-reunion"></a> [Can native bilateral gates make one and two right-angle turns reunite with equal clocks after four ticks?](appendix-g-native-population-clock-calibration.md#mirror-arc-native-gate-right-turn-clock-reunion) · <a id="mirror-arc-four-native-ticks-horizontal-hopf-phase"></a> [What round Hopf-transport difference remains when the two four-tick native routes reunite?](appendix-g-native-population-clock-calibration.md#mirror-arc-four-native-ticks-horizontal-hopf-phase) · <a id="mirror-hexagram-signed-lift-parity"></a> [What remains of the coincident one- and two-step rays if the observer can compare separate labels for $q$ and $-q$ coherently?](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-signed-lift-parity) · <a id="mirror-hexagram-input-odd-weight-optimum"></a> [Which preparation of the two signs at the starting rotor best distinguishes one successful step from two?](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-input-odd-weight-optimum) · <a id="mirror-hexagram-one-two-rh-swap-prime"></a> [How can a zeta-zero clock reveal a phase error when the one- and two-step program rays coincide?](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-one-two-rh-swap-prime) · <a id="mirror-hexagram-coherent-pointer-half"></a> [Can coherent erasure at the endpoint recover the two-turn transport despite the mean-pointer discrepancy?](appendix-a-complementary-calibration-design.md#mirror-hexagram-coherent-pointer-half) · <a id="mirror-hexagram-shared-control-spin-or-pointer"></a> [Can the same coherently erased paths serve either a pointer or a spin probe?](appendix-a-complementary-calibration-design.md#mirror-hexagram-shared-control-spin-or-pointer)
- <a id="mirror-orthogonal-spin-repeated-clocks"></a> [How far do $k$ independent trips improve the single-spin reading?](ch03-s04-radar-clock-inversion.md#mirror-orthogonal-spin-repeated-clocks) · <a id="mirror-arc-native-unread-two-step-signs"></a> [How well can an observer recover the signed endpoint when some intermediate readings are missing?](ch03-s04-radar-clock-inversion.md#mirror-arc-native-unread-two-step-signs) · <a id="mirror-arc-omitted-midpoints-prime-corner"></a> [Can the first prime-power corner measure the sign bias after intermediate observations are lost?](ch03-s04-radar-clock-inversion.md#mirror-arc-omitted-midpoints-prime-corner) · <a id="mirror-arc-literal-pointer-finite-scan"></a> [How far must the gain sweep to recover three squared pointer components using just the slope jumps of the zero clock?](ch03-s04-radar-clock-inversion.md#mirror-arc-literal-pointer-finite-scan) · <a id="mirror-shell-finite-echo-volume-blindness"></a> [What spatial changes can remain between finitely many stations measuring stationary shell clocks and radial light echoes?](ch03-s04-radar-clock-inversion.md#mirror-shell-finite-echo-volume-blindness) · <a id="mirror-shell-echo-distance-volume-region"></a> [How tightly do a fixed echo duration and a measured radial thickness bound shell volume?](ch03-s04-radar-clock-inversion.md#mirror-shell-echo-distance-volume-region) · <a id="mirror-hexagram-shared-path-tensor-witness"></a> [If a pointer and a spinor travel together, does the simulation of either probe reproduce every joint reading?](appendix-a-complementary-calibration-design.md#mirror-hexagram-shared-path-tensor-witness) · <a id="mirror-hexagram-coherent-pointer-rh-delay"></a> [How can a clock mismatch be detected in the coherent smooth-path simulation?](appendix-a-complementary-calibration-design.md#mirror-hexagram-coherent-pointer-rh-delay) · <a id="mirror-hexagram-joint-choi-one-sided"></a> [When the pointer and spinor travel together, can a single endpoint measurement identify the two-turn target with zero false alarms on native smooth paths?](appendix-a-complementary-calibration-design.md#mirror-hexagram-joint-choi-one-sided) · <a id="mirror-hexagram-perfect-one-shot-shared-probe"></a> [Can changing the joint probe preparation raise the two-turn detection probability from one half to one?](appendix-a-complementary-calibration-design.md#mirror-hexagram-perfect-one-shot-shared-probe) · <a id="mirror-hexagram-unknown-bisector-universal-port"></a> [If the laboratory axes are known but the two-turn bisector is unknown, how often can a joint probe detect the bends in one traversal?](appendix-a-complementary-calibration-design.md#mirror-hexagram-unknown-bisector-universal-port) · <a id="mirror-hexagram-six-bisector-rays"></a> [After the universal detector fires, can its remaining joint state identify the bisector line?](appendix-a-complementary-calibration-design.md#mirror-hexagram-six-bisector-rays) · <a id="mirror-hexagram-k-successful-bisector-memories"></a> [If the same face-diagonal bisector is held fixed across $k$ independent successful probes, how can the observer pool the memories?](appendix-a-complementary-calibration-design.md#mirror-hexagram-k-successful-bisector-memories) · <a id="mirror-hexagram-one-traversal-unambiguous-label-obstruction"></a> [Can a single joint traversal sometimes report a specific bisector with no false reports on any other bisector or smooth route?](appendix-a-complementary-calibration-design.md#mirror-hexagram-one-traversal-unambiguous-label-obstruction) · <a id="mirror-hexagram-first-hit-pulse-reads-order"></a> [The routes through $i,j$ and $j,i$ share their bisector. Can one operation during travel reveal their order?](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-first-hit-pulse-reads-order) · <a id="mirror-hexagram-first-hit-rh-order-clock"></a> [With both paths synchronized in total proper time, can a first-equator pulse driven by the zero clock distinguish the waypoint order?](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-first-hit-rh-order-clock) · <a id="mirror-hexagram-first-hit-all-ordered-classes"></a> [How finely does a first-hit phase pulse resolve the twenty-four ordered waypoint pairs?](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-first-hit-all-ordered-classes) · <a id="mirror-hexagram-two-hit-echo-clock-sharing"></a> [If the zero-clock pulse is applied on entering and leaving the equator, does the second pulse strengthen or erase the order reading?](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-two-hit-echo-clock-sharing) · <a id="mirror-hexagram-first-hit-quarter-phase-catalogue"></a> [Which equator pulse best distinguishes the twelve ordered-route classes in one traversal?](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-first-hit-quarter-phase-catalogue) · <a id="mirror-hexagram-all-inputs-first-hit-bound"></a> [The quarter-cycle pulse achieves $3/4$ correctness with a maximally entangled pointer. Can an arbitrary reference improve on this in one traversal?](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-all-inputs-first-hit-bound)
- <a id="mirror-minimal-arc-time-profile"></a> [How far apart can two clocks read if they start together, pass the midpoint of the same spatial arc together, and reunite at its endpoint?](appendix-g-two-route-arrival-and-proper-time.md#mirror-minimal-arc-time-profile) · <a id="mirror-arc-rational-travelling-clock-range"></a> [Which clock readings occur in the two-clock experiment on a single spatial arc?](appendix-g-two-route-arrival-and-proper-time.md#mirror-arc-rational-travelling-clock-range) · <a id="mirror-arc-clock-delay-and-memory-fringes"></a> [How can interference measure the clock difference for the two trips along the same arc?](appendix-g-two-route-arrival-and-proper-time.md#mirror-arc-clock-delay-and-memory-fringes) · <a id="mirror-clock-stations-invisible-speed-orders"></a> [Can an observer recover travel order by cutting the same arc repeatedly and recording coordinate and proper time at each station?](appendix-g-two-route-arrival-and-proper-time.md#mirror-clock-stations-invisible-speed-orders) · <a id="mirror-arc-clock-reconstruct-speed-resolution"></a> [What limits local speed recovery from finitely many clock stations?](appendix-g-two-route-arrival-and-proper-time.md#mirror-arc-clock-reconstruct-speed-resolution) · <a id="mirror-arc-clock-schedule-hexagram-parity"></a> [If both clocks agree at every station, how can the apparatus record the order of the two speeds?](appendix-g-two-route-arrival-and-proper-time.md#mirror-arc-clock-schedule-hexagram-parity) · <a id="mirror-arc-clock-schedule-spin-lift"></a> [When the bilateral pointer reports the parity of the speed order, how well can one infer the sign of a spin lift?](appendix-g-two-route-arrival-and-proper-time.md#mirror-arc-clock-schedule-spin-lift) · <a id="mirror-arc-clock-cuts-first-prime-ratio"></a> [Can a zero-clock model using the frozen classical RH result locate an observer cut between two trips with reversed speed orders?](appendix-g-two-route-arrival-and-proper-time.md#mirror-arc-clock-cuts-first-prime-ratio) · <a id="mirror-shell-radial-angular-sector-holonomy"></a> [Starting and ending at the same points, does going radially and then around an arc give the same pointer direction as taking the arc first?](ch03-s04-radar-clock-inversion.md#mirror-shell-radial-angular-sector-holonomy) · <a id="mirror-shell-quarter-and-rational-oblique-sector"></a> [Does enlarging the orthogonal sector from a quarter turn to two quarter turns read out the entire transport coefficient?](ch03-s04-radar-clock-inversion.md#mirror-shell-quarter-and-rational-oblique-sector) · <a id="mirror-hexagram-rational-second-catalog-tensor"></a> [The joint probe distinguishes the original smooth routes. What changes if the same gate set can be operated at one additional rational orientation?](appendix-a-complementary-calibration-design.md#mirror-hexagram-rational-second-catalog-tensor) · <a id="mirror-hexagram-rational-joint-success-supremum"></a> [With an additional rational orientation, how close can success get to one while the joint transport stays exact?](appendix-a-complementary-calibration-design.md#mirror-hexagram-rational-joint-success-supremum) · <a id="mirror-hexagram-uniform-address-joint-synthesis"></a> [What address resources does the exact synthesis with four rational directions require?](appendix-a-complementary-calibration-design.md#mirror-hexagram-uniform-address-joint-synthesis) · <a id="mirror-hexagram-double-catalog-joint-optimum"></a> [Can the body-diagonal semicircles improve joint success when all routes in the two settings with cosine $3/5$ and sine $4/5$ are available?](appendix-a-complementary-calibration-design.md#mirror-hexagram-double-catalog-joint-optimum)
- <a id="mirror-compact-round-shell-heat-resolution"></a> [Does restricting paths to a compact three-sphere remove contributions at arbitrarily fine resolution?](appendix-f-finite-cap-heat-traces.md#mirror-compact-round-shell-heat-resolution) · <a id="mirror-round-shell-one-two-orthogonal-same-clocks"></a> [Can one and two right-angle joins on the same compact three-sphere give equal lengths, equal clock readings and identical terminal vector transport?](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-round-shell-one-two-orthogonal-same-clocks) · <a id="mirror-round-shell-equal-route-aperture-cut"></a> [Can the latitude sweep in the equal-clock, one- and two-join example be reduced to half a turn?](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-round-shell-equal-route-aperture-cut) · <a id="mirror-round-one-two-join-detuning-first-prime"></a> [How sensitively can a zero phase clock detect a departure from the equal-clock one- and two-turn itineraries?](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-round-one-two-join-detuning-first-prime) · <a id="mirror-hexagram-all-equal-one-two-phase-masks"></a> [Which phase choices for the uniformly controlled 64 gates give the same program ray after one and two steps?](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-all-equal-one-two-phase-masks) · <a id="mirror-hexagram-signed-phase-fidelity-bound"></a> [Can retuning the three gate phases erase the step-count difference in the twenty-four-label program?](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-signed-phase-fidelity-bound) · <a id="mirror-hexagram-discrete-haar-endpoint-test"></a> [How can an endpoint measurement test whether the 64-gate path sum reproduces a continuous rotor average?](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-discrete-haar-endpoint-test) · <a id="mirror-hexagram-two-rotor-cuts-seventh-moments"></a> [Can two readings of the same endpoints at different orientations remove the sixth-degree discrepancy from the continuous average?](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-two-rotor-cuts-seventh-moments)
- <a id="mirror-arc-shell-static-clocks-radar"></a> [If the rational clock law of the minimal arc body is prescribed as a gravitational redshift, how can its spatial geometry be tested?](ch03-s04-radar-clock-inversion.md#mirror-arc-shell-static-clocks-radar) · <a id="mirror-antipodes-great-arc-right-join-classification"></a> [If the past and future poles are antipodes on $S^3$, how does the choice of admissible arcs affect the one- versus two-turn comparison?](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-antipodes-great-arc-right-join-classification) · <a id="mirror-antipodes-right-joins-bisector-spin"></a> [Which direct semicircle reproduces the terminal pointer transport for two orthogonal equatorial joins?](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-antipodes-right-joins-bisector-spin) · <a id="mirror-pole-clock-spin-circle-of-routes"></a> [Do the terminal pole-to-pole transport and a zero clock recover both equatorial waypoints?](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-pole-clock-spin-circle-of-routes) · <a id="mirror-pole-circle-four-coherent-memory-copies"></a> [How many directional memories distinguish preparations on the unresolved circle of pole-to-pole paths?](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-pole-circle-four-coherent-memory-copies) · <a id="mirror-pole-circle-memory-error-exponent"></a> [How does the error change when the four records of one waypoint direction are extended to any number $n$?](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-pole-circle-memory-error-exponent) · <a id="mirror-poles-equal-clock-midpoint-transport"></a> [If two paths leave the same pole, meet at the equator and meet again at the antipode with equal proper-time phases at both events, what can still be measured in transit?](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-poles-equal-clock-midpoint-transport)
