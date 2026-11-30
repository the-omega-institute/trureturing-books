# 3.4.1.1.8 Ray Catalogues and Mirror Contrast

[Ternary comparisons on a rectangle](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-ternary-rectangle) motivate a more general question. Given a catalogue of rays, which signs can an observer recover, and how many operations are needed? The answer depends on the catalogue, the target contrast, and the reference used for the final reading.

## 3.4.1.1.8.1 Signed and projective comparisons of order {#mirror-ou-native-ternary-projective-reading}

`MODEL` An instrument retaining only spinor rays can compare two endpoints by the projective overlap $P(U,V)=\langle U,V\rangle^2$. The ternary operation is well defined on rays since a change of any input sign can only change the overall output sign. Comparing the two ordered predictions with $C$ gives

$$
P_\pm=(S\pm D)^2,\qquad P_+-P_-=4SD,\qquad
S=G_{QA}G_{BC}+G_{QB}G_{AC}-G_{QC}G_{AB}.
$$

Changing the sign of any one representative changes the signs of both $S,D$, so both readings and their difference are independent of the representatives. This ordered projective test distinguishes the completions exactly when $SD\ne0$. For example take $Q=1,A=i,B=j,C=k$. The four spinors are pairwise orthogonal, with $D=1$ and $S=0$. The completions are $k,-k$. Their signed AXIOM-Ω readings are one and zero, while both projective readings are one. Order information can therefore be lost even at full rank.

On the native rectangle put $h=\sin^2a\sin^2b$. The absolute difference of the correct and reversed projective readings is $4h(1-h)$. This distinguishes the completions for every nondegenerate rectangle with strictly acute edges. At $a=b=\pi/2$ the limiting rectangle has four pairwise orthogonal vertices and the projective difference again vanishes. For two short edges the leading difference is $4a^2b^2$, giving the scale an order-sensitive reading must resolve.

## 3.4.1.1.8.2 Which signs are missing from a catalogue of rays? {#mirror-ou-ray-gram-cycle-signs}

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

## 3.4.1.1.8.3 How much separation can one extra ternary operation give? {#mirror-ou-ray-three-step-optimum}

`MODEL` Take the star catalogue with rational ray representative $h=(1+2i+3j+4k)/\sqrt{30}$ and the four coordinate rays. Each operation may take any three reproducible preparations already available, including repeated selections. Compare the final ray with an original catalogue ray. The two inputs are the catalogue and its quaternion conjugate. Count the total number of ternary operations, allowing a prepared intermediate ray to be reused in subsequent steps.

`CERT` At most two operations give a largest absolute projective gap of $32/75$. At most three raise it to $27008/28125$. One attaining program is

$$
U=[1,h,j],\qquad V=[k,h,U],\qquad W=[V,h,V],
$$

followed by comparison with $h$. Although two operations already distinguish the mirrors, the third raises the gap from about $0.427$ to about $0.960$ in this example.

To check optimality, record each available state as a pair of rays, one output of the same program on each mirror. A nonzero integer quaternion represents a ray, with common coordinate factors and the overall sign removed for exact deduplication. One operation produces $26$ new state pairs beyond the original five. Enumerating pairs of new states that can coexist after two operations gives $1051$ possibilities up to storage order. For each possibility use both states with the original catalogue and scan every triple of operands for the third operation and every terminal comparator. The numbers of distinct reachable output pairs within two and three operations are $200$ and $3364$. This enumeration retains whether two intermediates can be prepared jointly within the program budget.

## 3.4.1.1.8.4 Joint closure of the two mirror outputs {#mirror-ou-mirror-joint-reachability}

`ARGUED` Allow reproducible exact inputs and any finite number of ternary operations. The joint closure of the outputs on both mirrors can then be determined. Based at the scalar ray, spinor rays form the rotation group $SO(3)$ with product and inverse realized by $[X,1,Y]$ and $[1,X,1]$. Regard the hub $h=\cos\theta+n\sin\theta$ as a spatial rotation $R$ of angle $2\theta$ about unit axis $n$. Suppose all three coordinates of $n$ are nonzero and $\theta/\pi$ is irrational. The group of output pairs attainable by the same program on the two mirrors has closure equal to the whole of $SO(3)\times SO(3)$.

Indeed, the seeds include pairs of identical coordinate half-turns and the hub pair $(R,R^{-1})$. Integer powers of the latter are dense in a one-parameter subgroup, so the Lie algebra of the closure contains an anti-diagonal direction. Under the usual identification of infinitesimal rotations with vectors one has

$$
(n,-n),\qquad
[(u,-u),(v,-v)]=(u\times v,u\times v)
$$

where the second expression gives diagonal directions from anti-diagonal brackets. Conjugating the first pair simultaneously by the coordinate half-turns negates any two coordinates of $n$. Since its three coordinates are nonzero, these vectors span three-space. This gives the full anti-diagonal subspace, and its brackets give the full diagonal algebra. Together they span the six-dimensional Lie algebra of the product. Connectedness of the product gives the claimed closure by the closed subgroup theorem. [MIT 18.755](https://live.ocw.mit.edu/courses/18-755-lie-groups-and-lie-algebras-ii-spring-2024/mit18_755_s24_lec_full.pdf)

For $h=(1+2i+3j+4k)/\sqrt{30}$ one has $2\cos(2\theta)=-28/15$. If $\theta/\pi$ were rational, this rational algebraic integer would have to be an integer, proving irrationality in this example. For each positive tolerance there is a finite program with outputs close to the scalar ray and to the $i$ ray, respectively. Its projective gap against the scalar reference approaches one. The required operation count and the existence of exact unit contrast require further analysis.

## 3.4.1.1.8.5 A rational ray with unattained unit contrast {#mirror-ou-ray-congruence-obstruction}

`ARGUED` Within the same ternary model one can distinguish arbitrarily accurate approximation from exact finite attainment. Choose the hub

$$
h=\frac{1+2i+3j+5k}{\sqrt{39}},\qquad
2\cos(2\theta)=4/39-2 .
$$

Its three axis components are nonzero and the displayed rational number is nonintegral, so the preceding joint density result applies. The same program on both mirrors can give a projective gap arbitrarily close to one against the scalar ray. Divisibility gives a finite-word constraint.

Represent the hub by the integer quaternion $(1,2,3,5)$. Compute each ternary operation directly as $A\bar Q B$, retaining common factors. Generator squared norms are $1$ or $39$, so every output squared norm is a nonnegative power of $39$ and remains invertible modulo $5$. Use the common map $T(p)=kp\bar k$. In coordinates modulo $5$, the integer representatives of $T(h)$ and $\bar h$ agree since the final component vanishes. On each coordinate seed the corresponding representatives give the same ray as well. The map $T$ preserves the heap, inner products and norms. Thus for every finite program the two mirror readings are congruent modulo $5$, even if the reference is also synthesized by the same rule on both mirrors. An exact unit gap requires one reading to be one and the other zero, contradicting the congruence.

More explicitly, if the output and reference together use $m$ hub occurrences after full expansion, their two probabilities have a common denominator $39^m$. Consequently $1-|P_+-P_-|\geq39^{-m}$. Reuse of an intermediate preparation counts with its expanded multiplicity in $m$. This bounds finite expressions even in the absence of instrument noise.

`ARGUED` The expanded occurrence count also controls preparation error. Use projective angle distance $d(X,Y)=\arccos|\langle X,Y\rangle|$. Multiplication on either side by a unit rotor and inversion are isometries. Replacing operands separately and using the triangle inequality gives

$$
d([A,Q,B],[A',Q',B'])\leq d(A,A')+d(Q,Q')+d(B,B').
$$

If only the hub has angular error at most $\delta$ and the other seeds and gates are exact, an output with $m$ expanded hub occurrences has angular error at most $m\delta$. If the reference is synthesized, include its hub occurrences in $m$. Since $|\cos^2u-\cos^2v|\leq|u-v|$, the absolute error of each projective probability is also at most $m\delta$. If both mirrors have this preparation tolerance, the predicted gap can change by at most $2m\delta$.

The angular bound linear in expanded multiplicity can be attained. Start with $W_0=h$ and execute $W_{r+1}=[W_r,1,W_r]$, giving $W_r=h^{2^r}$. Shift $h$ by spinor angle $\delta$ along the same axis. While $2^r\delta<\pi/2$, the final ray distance is exactly $2^r\delta$. A fixed external gate preserves the distance between two inputs. Reusing the same intermediate state can accumulate many aligned errors in few instructions. The counts measure gate application and actual input multiplicity, respectively.

`ARGUED` For an integer-coordinate hub $(w,x,y,z)$ and the four labeled coordinate rays, all odd primes coprime to its squared norm can be treated together. Take any intrinsic ternary program and compare its output with a reference prepared by the same rule on both mirrors. Let $m$ count all hub occurrences in the fully expanded output and reference. The difference of their projective probabilities has the following form, for a program-dependent polynomial $C$,

$$
P_+-P_-=\frac{wxyz}{N^m}\,C(w^2,x^2,y^2,z^2),\qquad
N=w^2+x^2+y^2+z^2,\quad C\in\mathbb Z[X_0,X_1,X_2,X_3].
$$

Computing with integer quaternions gives an integer polynomial in the numerator. Changing the sign of one hub coordinate reflects four-space and fixes the four coordinate rays. Two reflections compose to a proper map preserving the heap and all projective comparisons. One reflection exchanges the roles of the original and mirror catalogue. Thus the numerator of the difference is odd separately in every coordinate. Each nonzero monomial contains all four coordinates to odd powers, leaving an integer polynomial in their squares after division by $wxyz$.

When all four coordinates are nonzero and an odd prime $p\nmid N$, every finite program's nonzero probability difference has $p$-adic valuation at least $v_p(wxyz)$. The two-operation conjugation test gives $16wxyz/N^2$, attaining the common lower bound. In particular take integer hub $(1,1,1,p)$ for prime $p\geq5$. Its squared norm is $p^2+3$ and its angle satisfies $2\cos(2\theta)=4/(p^2+3)-2$, a nonintegral rational number. The joint outputs are therefore dense, yet every finite program's gap vanishes modulo $p$. This gives infinitely many preparations with arbitrarily close approximation and no exact unit gap.

`CERT` For the particular hub of squared norm $39$, finite-step gaps give a direct check against the universal congruence. With reusable preparations and a terminal comparison to an original catalogue ray, the maximum gap in at most two ternary operations is $160/507$, rising to $661120/771147$ in at most three. The reduced denominators are coprime to $5$ and both numerators are divisible by $5$. Joint search on the two mirrors retaining simultaneously preparable intermediates gives $200$ output pairs within two operations and $3364$ within three. The preceding closure and congruence arguments govern density and finite nonattainment at greater lengths.

## 3.4.1.1.8.6 Can a hub of squared norm thirty attain unit contrast? {#mirror-ou-norm30-mod-four}

`ARGUED` Return to $h=(1+2i+3j+4k)/\sqrt{30}$. Joint density above gives a supremum of one. To decide finite attainment, use the spatial rotation $R_h$ induced by the unit spinor. Its denominator is odd, so its entries admit reduction modulo $4$. With $D$ the coordinate half-turn about $i$, direct calculation gives

$$
R_h=\frac1{15}\begin{pmatrix}-10&2&11\\10&-5&10\\5&14&2\end{pmatrix},
\qquad D=\operatorname{diag}(1,-1,-1),\qquad R_h^\top\equiv D R_h D\pmod 4 .
$$

The conjugate mirror has hub rotation $R_h^\top$. The four coordinate seeds have diagonal rotations, equal on both mirrors and commuting with $D$. Thus the two rotations output by the same program always satisfy this fixed conjugacy modulo $4$, which is preserved by multiplication and inversion. Include the inverse reference in the output to obtain relative rotations $S,\widetilde S$. They still obey $\widetilde S\equiv D S D\pmod4$. The projective probability satisfies $4P=1+\operatorname{tr}S$.

If one reading is one, its relative rotation is the identity and the other relative rotation satisfies $\widetilde S\equiv I\pmod4$. For its reading to be zero it must be a half-turn, making $\Pi=(I+\widetilde S)/2$ a rank-one orthogonal projector. The congruence gives odd denominators for the entries of $\Pi$ and implies $\Pi\equiv I\pmod2$. Its determinant would be one modulo two, although rank one forces determinant zero. This rules out unit contrast for every finite program.

With $m$ expanded hub occurrences in the output and reference together, both relative rotations have a common matrix denominator $15^m$. Their trace difference vanishes modulo $4$, so $15^m(P-\widetilde P)$ is an integer. Finite nonattainment then gives $1-|P-\widetilde P|\geq15^{-m}$.

`CERT` For the hub $h=(1+2i+3j+4k)/\sqrt{30}$, the maximum gap is $27008/28125$ with at most three ternary operations and $94392704/94921875$ with at most four, approximately $0.994425$. An attaining program with an original catalogue reference is

$$
U=[h,k,h],\quad V=[j,U,k],\quad W=[V,h,V],\quad X=[W,i,W],
$$

followed by comparison of $X$ with the coordinate ray $i$. The original and mirror probabilities are $7086104041/7119140625$ and $6651241/7119140625$, respectively. Allowing any previously prepared intermediate ray as the reference gives the same four-step optimum.

The enumeration first selects intermediates that can be prepared together, representing each by its pair of mirror outputs. There are $71432$ unordered sets of three distinct new states obtainable in the first three steps. For each set of intermediates used as operands in the fourth operation, take the union of references that can coexist with those operands. Then enumerate ordered operands, including reuse of one state. This gives $98984$ outputs and $3052944$ distinct combinations of an output with a feasible reference. Exact integer-quaternion comparisons give the same stated maximum for both reference conventions.

`ARGUED` For a primitive integer hub $(w,x_1,x_2,x_3)$, exact unit contrast by a finite program requires all four coordinates to be odd. Write $N=w^2+\sum_i x_i^2$. If $N$ is odd, the integer quaternion seeds of the two mirrors agree modulo two, hence so do all output and reference computations. The probability denominator $N^m$ is odd, so the two probabilities agree modulo two, precluding zero and one.

If $N$ is even and some coordinate is even, primitivity forces exactly two odd coordinates. Then $n=N/2$ is odd and each rotation matrix entry admits denominator $n$. For distinct axis indices $i,j,\ell$ one has

$$
(R_h)_{ij}=(x_i x_j-\epsilon_{ij\ell}w x_\ell)/n,\qquad
(R_h)_{ji}=(x_i x_j+\epsilon_{ij\ell}w x_\ell)/n,\qquad n=N/2 .
$$

where $\epsilon_{ij\ell}$ is the permutation sign. For even $w$, transposition changes each off-diagonal numerator by $\pm 2\epsilon_{ij\ell}w x_\ell$, giving $R_h^\top\equiv R_h\pmod4$. For odd $w$, precisely one spatial coordinate is odd, at index $k$. Choose a diagonal half-turn $D$ about either of the other two coordinate axes. For the entry between these other two axes the diagonal signs of $D$ are opposite. The numerators after transposition and conjugation differ by a signed $2x_ix_j$, divisible by four. On the remaining entries the same-sign test uses $2wx_\ell$ and the opposite-sign test uses $2x_ix_j$, each with an even coordinate in the relevant product. Thus $R_h^\top\equiv D R_h D\pmod4$. The rank-one projector determinant argument rules out unit contrast at any finite length. This necessary condition can be combined with the odd-prime divisibility tests.

`CERT` Four odd coordinates can indeed yield exact finite contrast. Take $h=(1+i+j+3k)/\sqrt{12}$. At most two ternary operations give a largest gap of $1/3$, allowing the final ray to be compared with any available reference. Three attain one. Take

$$
U=[k,h,k],\qquad V=[1,h,U],\qquad W=[i,V,U],
$$

then compare with the hub ray. On the original catalogue $W$ has integer representative $(3,1,-1,-1)$, orthogonal to $(1,1,1,3)$. On the mirror its representative is $(1,-1,-1,-3)$, the mirrored hub itself. The two-operation bound comes from selecting every first output, using that output together with all seeds at the second step, then checking all available references.

`ARGUED` The same example has joint density since its hub axis has three nonzero components and $2\cos(2\theta)=4/12-2=-5/3$ is a nonintegral rational number. For the same observation model, the dense preparations of squared norms $12$ and $30$ have the same limiting optimal gap. Finite attainment depends on the hub.

## 3.4.1.1.8.7 Which integer hubs can only approach unit contrast? {#mirror-integer-hub-height}

`MODEL` Give each tuple in the positive integer box $1\leq w,x,y,z\leq H$ equal weight, set $N=w^2+x^2+y^2+z^2$, and normalize the tuple to a hub ray. Alternatively count only primitive tuples, giving each direction one representative. Density then means the limiting proportion in these boxes as $H$ increases.

`ARGUED` Under either convention a density-one set of hubs has supremum one for the mirror gap, with every finite program giving absolute gap strictly below one. For finite attainment, fix a prime $p\geq7$. A tuple with exactly one coordinate divisible by $p$ and $p\nmid N$ cannot yield a gap of $\pm1$, by the integer polynomial formula above. Write $b_p$ for the fraction of residue classes of this type. Choose the zero coordinate and two nonzero entries. At most two values of the remaining nonzero entry make the sum of squares vanish. Hence

$$
\frac{4(p-1)^2(p-3)}{p^4}\leq b_p\leq \frac4p .
$$

For any finite set of primes $S\subseteq\{p\geq7\}$, the Chinese remainder theorem gives limiting proportion $\prod_{p\in S}(1-b_p)$ for avoiding all these obstructions. This product can be made arbitrarily small because the prime reciprocal sum diverges. To see divergence, expand the Euler product $\prod_{p\leq H}(1-1/p)^{-1}$. It covers at least the harmonic sum $\sum_{n\leq H}1/n$, whereas convergence of $\sum_p1/p$ would bound the product.

For approximation, a rational multiple $\theta$ of $\pi$ would make $2\cos(2\theta)=4w^2/N-2$ both rational and an algebraic integer. For fixed $w,x,y$, the condition $4w^2/N\in\{1,2,3\}$ allows at most three positive values of $z$, hence at most $3H^3$ exceptional tuples. The remaining hubs have three nonzero axis components and satisfy the joint density criterion above. Finally the fraction of nonprimitive tuples is at most $\sum_{d\geq2}d^{-4}\leq5/48$. Conditioning on primitivity retains a positive fraction, so both exceptional sets still have density zero.

The count also applies to angular neighborhoods shrinking to the identity ray. Take integers $H,L$, restrict $H/2\leq w\leq H$ and $1\leq x,y,z\leq L$, and let $L\to\infty$ with $L/H\to0$. Every hub lies within angular distance $\arctan(2\sqrt3\,L/H)$ of the identity ray. Each of the four coordinate intervals still grows in length, so every residue class modulo any fixed integer occurs with the same limiting frequency. The finite prime sieve above therefore makes the fraction attaining unit contrast in finitely many operations tend to zero. Meanwhile, eventually **every** hub in these boxes satisfies $1<4w^2/N-2<2$ and has three nonzero axis components. All can approximate unit contrast arbitrarily closely.

To count primitive directions alone, let $W$ be the number of admissible $w$ values. The fraction with all coordinates divisible by $d$ is at most $(1/d+1/W)d^{-3}$ and vanishes for $d>L$. Summing over $2\leq d\leq L$ bounds the nonprimitive fraction by $5/48+O(1/W)$. The same conclusion thus holds for primitive directions. This small-arc limit counts integer directions and uses a transverse sampling width $L$ that tends to infinity.

## 3.4.1.1.8.8 What does it cost to distinguish mirrors on a shrinking arc? {#mirror-shrinking-arc-cost}

`ARGUED` Take a prime $p\geq5$ and hub $h_p=(p+i+j+k)/\sqrt{p^2+3}$ at angular distance $\theta_p=\arctan(\sqrt3/p)$ from the identity ray. The prime $p$ divides the product of the hub coordinates and is coprime to $p^2+3$, so every finite program has absolute mirror gap strictly below one. An explicit program approaches one with a calculable cost. Compare the ray $h_p^k i h_p^{-k}$ with $j$ on both mirrors. After rotation about $(1,1,1)/\sqrt3$ through $t=2k\theta_p$, the $j$ component of $i$ is $(1-\cos t)/3+\sin t/\sqrt3$. The mirror reverses the sine term. The difference of the squared components is

$$
f(t)=\frac{4}{3\sqrt3}(1-\cos t)\sin t,\qquad
f(2\pi/3)=1,\qquad f'(2\pi/3)=0 .
$$

Choose the integer $k$ nearest to $\pi/(3\theta_p)$. Then $|t-2\pi/3|\leq\theta_p$, and $|f''|\leq4/\sqrt3$ gives $1-f(t)\leq 2\theta_p^2/\sqrt3$. This program uses $2k=O(p)$ expanded hub occurrences and comes within $O(p^{-2})$ of unit contrast. Conversely, the mirror hubs lie exactly $2\theta_p$ apart. With $m$ expanded occurrences across the output and its reference, the angular distance bound above gives $|P_+-P_-|\leq2m\theta_p$. The minimum expanded count needed to maintain any fixed gap $0<c<1$ thus has order $\Theta(p)$.

With reusable intermediates, binary powering by $[u,1,v]=uv$ constructs $h_p^k$ in at most $2\lfloor\log_2 k\rfloor$ operations. Two more implement the conjugation. Conversely, any output and reference produced with at most $d$ ternary operations together have at most $2\cdot3^d$ expanded hub occurrences. The minimum operation count for fixed $c$ therefore has order $\Theta(\log p)$. These counts assume ideal reuse. Converting them into elapsed physical time requires assumptions about the duration and availability of the operations.

Let $C_d(p)$ denote the maximum absolute contrast attainable with at most $d$ operations. For fixed $d$, shrinking the arc sends all these contrasts to zero. For fixed $p$, the rational number $2\cos(2\theta_p)=4p^2/(p^2+3)-2$ lies strictly between one and two, so $\theta_p/\pi$ is irrational. The angles $2k\theta_p$ are dense modulo $2\pi$, and the formula for $f$ gives $C_d(p)\to1$ as the budget increases. Taking the limits along primes yields

$$
\lim_{d\to\infty}\lim_{p\to\infty}C_d(p)=0,\qquad
\lim_{p\to\infty}\lim_{d\to\infty}C_d(p)=1 .
$$

`MODEL` When the instrument receives unknown pure-state copies of either $h_p$ or $\bar h_p$, the discrimination cost can be computed separately. Give the candidates equal priors, prepare the copies independently and allow a joint projective measurement. Put $s_p=(p^2-3)/(p^2+3)$. The two pure tensor products on $n$ copies have inner product $s_p^n$. On their span the difference of their trace-one projectors has trace zero and determinant $-(1-s_p^{2n})$. Its positive and negative eigenvalues give optimal binary success probability $(1+\sqrt{1-s_p^{2n}})/2$. For required success at least $(1+a)/2$, with fixed $0<a<1$, this gives

$$
n_{\min}=\left\lceil\frac{\log(1-a^2)}{2\log s_p}\right\rceil
\sim\frac{-\log(1-a^2)}{12}\,p^2 .
$$

A fixed §38.18 gate with a scalar reference measured on each copy already achieves the same order. Use the analyzer $(1+i+j+k)/2$ from above. The two click probabilities are $(p\pm3)^2/[4(p^2+3)]$, with gap $3p/(p^2+3)$. Threshold the sample mean of $n$ independent bits halfway between the probabilities. Its variance is at most $1/(4n)$, so Chebyshev's inequality bounds the error by $1/[n(3p/(p^2+3))^2]$. The copy requirement for fixed success thus also has order $\Theta(p^2)$. The binary powering budget assumed reusable spinor preparations. The copy budget describes an instrument supplied with unknown inputs.

For this fixed gate the limiting success probability can be computed directly. Let the copy count $n$ increase along with the prime $p$, with $n/p^2\to t>0$. The two click probabilities above both approach $1/4$. Subtract the midpoint of the two predicted means from the total click count and divide by $\sqrt{3n}/4$. Under the two candidates the limiting distributions are normal with respective means $\pm2\sqrt{3t}$ and unit variance, by the central limit theorem for bounded independent Bernoulli variables. The midpoint decision thus has limiting success $\Phi(2\sqrt{3t})$, where $\Phi$ is the standard normal distribution function. With joint measurements, $s_p^{2n}\to e^{-12t}$ gives limiting success $(1+\sqrt{1-e^{-12t}})/2$. For the same growth of the copy count as $p^2$, these limits predict distinct success curves for the stated native per-copy reading and the joint measurement.

## 3.4.1.1.8.9 Can a hub attaining unit contrast in finitely many operations lie arbitrarily near the identity? {#mirror-finite-unit-contrast}

`ARGUED` Fix the axis $n=(i+j+3k)/\sqrt{11}$ and write $h(t)=\cos t+n\sin t$, with ray angles taken modulo $\pi$. For $t_*=\arccos(1/\sqrt{12})$, the hub $h(t_*)$ admits the three-operation unit-gap program above. For any positive integer $q$ and integer $a$, put

$$
t=\frac{t_*+a\pi}{q}.
$$

Raising $h(t)$ to the power $q$ recovers the ray of $h(t_*)$. The same program on the mirror recovers the conjugate ray. Use this prepared ray everywhere the three-operation construction calls for its hub, including the final reference. The resulting gap is exactly one. For a fixed $q$ these angles are spaced by $\pi/q$, so increasing $q$ approximates any point on this arc. Choosing $a=0$ in particular gives unit-gap examples tending to the identity ray. Each constructed $t/\pi$ is irrational because $t_*/\pi$ is irrational. Hence all these examples also satisfy the joint density criterion.

The set of hubs on this arc that attain unit contrast in finitely many operations is at most countable. Fix any finite program of ternary operations and a choice of reference. Its signed gap $D(t)$ is a finite trigonometric polynomial because unit quaternion multiplication, conjugation and the squared projective inner product are polynomial in the coordinates. At $t=0$ the catalogues agree ray by ray, so $D(0)=0$ and $D(t)^2=1$ has only finitely many solutions per period. Taking the union over the countably many finite programs gives the claim. In every open angle interval on this fixed axis, hubs attaining unit contrast in finitely many operations are dense and have measure zero. Almost every angle permits arbitrarily close approximation to unit contrast. Finite-resolution angular calibration by itself cannot decide whether the gap can reach one.

How sensitive is an exactly separating preparation to calibration error? Suppose the program and reference contain a total of $m$ expanded hub occurrences. Let the angular error of each mirror hub be at most $\delta$, with exact auxiliary seeds and operations. On the side giving ideal probability one, the perturbed output and reference lie at most $m\delta$ apart. On the side giving zero, they remain at least $\pi/2-m\delta$ apart. For $m\delta\leq\pi/4$ the observed gap is at least $\cos(2m\delta)$. Angular error can accumulate to first order, while the loss in probability contrast at its maximum is at most $2\sin^2(m\delta)$.

The quadratic term can be computed on the fixed axis above. Set $x=\tan(t)/\sqrt{11}$ and use the representative $(1,x,x,3x)$. For the three-operation program $U,V,W$ with the hub as reference, the signed gap, taking the mirror probability minus the original one after normalization, is

$$
D(t)=\frac{3456x^5(7x^2-1)}{(11x^2+1)^4}.
$$

At $t=t_*$ we have $x=1$. As a function of $x$, the expression on the right has first and second derivatives $0,-2$ there, and $dx/dt=12/\sqrt{11}$. In the program that first takes a power $q$, shifting the root angle by $\epsilon$ along the same axis gives contrast

$$
D(t_*+q\epsilon)=1-\frac{144}{11}(q\epsilon)^2+O(|q\epsilon|^3).
$$

This expansion holds as $q|\epsilon|\to0$. For angular errors in arbitrary directions the preceding lower bound applies with $m=4q$. The three-operation output contains three expanded hub occurrences and the reference adds one more. Along $t_*/q$ approaching the identity ray, a sufficiently small fixed relative angular tolerance still allows a uniform positive contrast. If the absolute angle interval includes zero, it contains the identity hub, where every program gives zero contrast.

## 3.4.1.1.8.10 How much contrast survives a paired-zero readout of a perfect geometric test? {#mirror-ou-ray-rh-binary-transport}

`MODEL` Let the ordered spinor comparison first generate a classical bit $X$, with click probabilities $P_+,P_-$ on the mirrors. Use the same gain $g>0$ to convert this bit to a clock lag $gX$, then independently draw a signed ordinate $\Gamma$ from the full centered Poisson spectrum under classical RH. Let the probe click, $Y=1$, with probability $(1-\cos(gX\Gamma))/2$. Observing only this probe gives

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

`ARGUED` For the prime hubs $h_p$ above, the two-operation conjugation test gives $\Delta=16p/(p^2+3)^2$, so $\lambda\sim8g/p^3$. Under classical RH the full centered Poisson spectrum satisfies $1-F_\eta(t)\sim c_\eta|t|\log(1/|t|)$. Alternatively truncate to a fixed bandwidth $B$ containing positive mass and renormalize the spectrum. Write $V_B>0$ for its second moment. The finite spectrum gives $1-F_B(t)=V_Bt^2/2+O(t^4)$. At fixed allowed miss probability the independent readout counts then satisfy

$$
M_{\rm full}\sim \frac{\log(1/\alpha)}{24g c_\eta}\frac{p^3}{\log p},
\qquad
M_B\sim\frac{\log(1/\alpha)}{64g^2 V_B}\,p^6 .
$$

If the powered test above is run first, using $O(\log p)$ ternary operations with reusable preparations, then $\Delta\to1$ and the full-band click probability tends to $(1-F_\eta(g))/2>0$. A uniformly bounded number of independent readings suffices as $p$ grows. The same holds for a bounded spectrum satisfying $F_B(g)<1$. This calculation assumes an instrument with the stated gain and prediction-dependent bias. It counts independent readings. Elapsed time also depends on preparation, calibration, and the duration of each reading.

## 3.4.1.1.8.11 Exact unit contrast at the native tetrahedral hub {#mirror-ou-ray-native-joint-subgroup}

`ARGUED` The native hub $H=(1+i+j+k)/2$ permits an exact description of every output pair. In the ray group write $K=\{1,i,j,k\}$, identifying overall signs. This is the Klein four-group. The tetrahedral rotation group is $G=K\rtimes\langle H\rangle$, with cyclic quotient $G/K$ of order three. Each seed pair has inverse components in this quotient, so all output pairs lie in

$$
\{(g_1,g_2)\in G^2:\ g_1K=(g_2K)^{-1}\}.
$$

Conversely the seeds contain the diagonal pairs $(v,v)$ for $v\in K$. Conjugation by $(H,H^{-1})$ gives $(\sigma v,\sigma^{-1}v)$, where $\sigma$ cycles the three nonidentity elements. The latter subgroup meets the diagonal only at the identity since $\sigma v=\sigma^{-1}v$ requires $\sigma^2v=v$. Both lie in the abelian group $K\times K$, so they generate all $16$ pairs. Multiplying by the three powers of the hub pair gives all $48$ pairs in the displayed set. Each mirror separately has $12$ reachable outputs. The quotient condition specifies exactly which can be reached together by the same program.

`CERT` Starting at the same input $1$, the §38.18 addresses $(1,6,15,10,42)$ applied individually prepare the rays $1,i,j,k,H$, respectively. Exact quaternion traversal from these labeled rays and their mirrors gives the stated $48$ pairs. In particular every pair in $K\times K$ is exactly reachable and a scalar reference can separate outcomes one and zero.

## 3.4.1.1.8.12 Which four-dimensional ray catalogues require the second operation? {#mirror-ou-ray-ternary-depth-classification}

`ARGUED` Fix a finite labeled set of rays and collapse repeated rays to single vertices. Compare this catalogue with its specified mirror by applying ternary operations to available preparations and testing the output against an original ray. If the span is four-dimensional and the mirrors belong to different oriented classes, one operation suffices except for **one hub incident to three or four mutually orthogonal leaves**. This exceptional shape requires exactly two operations. Incidence here means nonzero real inner product.

First suppose the graph is disconnected. Distinct mirror classes require every component to have even rank, so there must be two rank-two components. Choose two distinct adjacent rays from each. The pairs lie in orthogonal subspaces and together form a basis with the required matching, giving a one-operation test. Now consider a connected spanning graph. Take the two-plane spanned by the endpoints of each edge. Two planes with zero intersection again provide a basis with the required matching. Otherwise every two edge planes meet nontrivially.

Choose distinct edge planes. They meet in a line $L$ and span a three-space $E$. Since the edge planes together span four-space, some edge plane lies outside $E$. Its intersections with the two chosen planes must be the same line, since otherwise they would span it inside $E$. Its intersection with $E$ is thus exactly $L$. The same argument puts $L$ in every edge plane outside $E$. Each edge plane inside $E$ must intersect the one outside and therefore also contains $L$.

Group rays other than $L$ by the plane they span with $L$. Rays in different groups must be orthogonal, since an edge between them would span a plane containing $L$ and the groups would coincide. Full rank gives at least two groups, so connectedness requires $L$ itself to be a catalogue ray. If a group contained two distinct rays, they would span its entire plane including $L$. All other groups would then be orthogonal to $L$, contradicting connectedness. Thus every group is a single leaf nonorthogonal to $L$. Full rank requires three or four such leaves. Send any three to $1,i,j$ by an orientation-preserving map. The hub has nonzero components along these three directions. Full rank or its nonzero overlap with a fourth leaf gives a nonzero fourth component. The preceding two-operation conjugation test therefore has a positive separation. An oriented orthogonal change of four-dimensional coordinates acts by left and right unit rotors, preserving the heap and the projective readings.

`CERT` For a finite replay take all $12$ Hurwitz unit rays, four coordinate axes and eight half-integral units modulo overall sign. Among all their spanning subsets, $3410$ admit a one-operation test, $120$ require two operations, and $3$ are properly congruent to their mirrors.

## 3.4.1.1.8.13 Can a paired-zero projection read a mirror sign? {#mirror-ou-ray-rh-biased-comparison}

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

## 3.4.1.1.8.14 Native references for signed spinor comparisons {#mirror-ou-native-signed-spinor-reference}

`ARGUED` If a separately prepared reference spinor is available, two native instructions attain the most sensitive signed comparison. Let $U,V$ be the two ordered completions and put $p=\sin a\sin b>0$. For a unit reference $E$ the absolute difference of its two $\kappa_\Omega$ readings is at most $|U-V|/2=p$, attained by taking $E$ parallel to $U-V$. The physical fourth corner $C$ gives a difference of $p^2$. Changing the reference can thus change the leading order of a short-edge measurement.

On $q_+=e^{iu}e^{jv}$ the difference vector is perpendicular to $Q,A,B$, by cross-product orthogonality after translating $Q$ to the unit spinor. The vector $iQj$ is also perpendicular to all three. Indeed, the four coordinates of $e^{iu}e^{jv}$ are products of the two circle-coordinate pairs $(\cos u,\sin u),(\cos v,\sin v)$. In $iQj$ each factor has been rotated through a right angle. The spinors $Q,A,B$ retain both original factors, the first factor, and the second factor, respectively, so the three inner products vanish. They are linearly independent, so $iQj$ spans the normal line. The addresses $(1,39)$ implement $Q\mapsto-iQj$ and attain the optimum. On $q_-$ the factors exchange roles and $(1,55)$ gives the reference $-jQi$. This uses a reproducible input and knowledge of which multiplication order prepared it.

`CERT` Restricting the reference to the native orbit of $q=(4+2i+2j+k)/5$, enumeration of the $288$ spinors gives a largest signed gap of $16/25$, with $256/625$ at the fourth corner. For projective overlap on the same orbit the largest gap is $377856/390625$, attained by the physical fourth corner itself.

`ARGUED` If the preparation does not disclose the multiplication order, a catalogue of reference words can still be fixed in advance. On every acute rectangle the coordinates give

$$
iQj=(z,-y,-x,w),\qquad jQi=(-z,-y,-x,-w),\qquad
|\langle iQj,jQi\rangle|=\cos a\cos b .
$$

Here $1-2(x^2+y^2)=\cos a\cos b$. Using only $(1,39)$ therefore gives the optimal gap $p=\sin a\sin b$ on one preparation and $p\cos a\cos b$ on the other. In the shrinking-edge limit the gap of this single fixed word approaches the optimal gap in relative terms on both preparations. For an exact optimum at every positive finite scale, use $(1,39)$ and $(1,55)$ on reproducible inputs and take the larger absolute reading difference.

Two is the smallest fixed catalogue attaining this pointwise optimum. Each reference word acts as a real linear orthogonal map $Q\mapsto H Q$, with $H$ its four-dimensional matrix. On the open $q_+$ parameter domain equality requires $HQ=\pm iQj$. Both unit vectors vary continuously, so the sign is constant on the connected domain. Choose two distinct $u$ values and two distinct $v$ values. The four inputs are products of two bases of circle-coordinate vectors and span the full real four-dimensional space. Such an $H$ must therefore equal $Q\mapsto iQj$ up to one fixed sign on the whole space. On $q_-$ the required normal has absolute inner product $\cos a\cos b<1$ with this vector, preventing equality. The minimality concerns fixed linear gate words for these two unlabeled preparations.

`ARGUED` The same orientation sign serves a whole catalogue of signed spinors. Given all pairwise $\kappa_\Omega$ readings on a finite labeled set of preparations, convert them to the real Gram matrix $G$. If the span is four-dimensional, choose an ordered quadruple $I$ maximizing the principal minor $\det G_{I,I}$. Let $M_I$ consist of those four coordinate rows. After one ordered ternary comparison selects the sign of $D_I$, every other ordered quadruple $J$ satisfies

$$
D_I=\det M_I,\qquad D_J=\frac{\det G_{I,J}}{D_I},\qquad
|D_I|=\sqrt{\det G_{I,I}} .
$$

Indeed the cross submatrix is $G_{I,J}=M_I M_J^\top$. The pairwise readings and that one sign determine all ordered ternary endpoint readings. If the span has dimension less than four, the oriented volumes vanish and no orientation choice is needed.

Suppose $G$ is known exactly and each ordered reading has absolute error at most $\delta$. Then $\delta<|D_I|/2$ guarantees separation of the mirror catalogues from this single measurement. When $2\delta\geq |D_I|$, both mirror predictions for any original quadruple differ by at most $2\delta$. Reporting their midpoint at each query remains consistent with both catalogues even when the next query is chosen adaptively. This is the exact separation threshold for quadruples taken from the catalogue and arbitrary bounded error at each query.

[Clocked rectangles and observer readouts](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md).
