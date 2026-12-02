# D.6 Integer Squares and Spinor Reconstruction

[Native gate directions](ch03-s04-s03-native-directions-and-loop-calibration.md#calibration-ou-four-leg-native-axes) specify which components a detector can read. An integer square supplies two preparations with the same timing. Keeping the gate addresses lets the observer distinguish the reflected preparations and reconstruct a unit spinor up to overall sign.

## D.6.1 Right-angle bounds and readings on a rational square {#square-ou-right-corner-coordinate-height}

`ARGUED` How small can an exact right corner be when a rational projective preparation is specified by primitive integer coordinates? Let $A,B,C\in\mathbb Z^4$ represent its successive vertices, choose acute lifts and bound their coordinate magnitudes by $H$. Both legs must have positive length. With leg angles $a,b$, the right relation gives

$$
\tan a\tan b=\frac{\|B\|\,\|A\wedge B\wedge C\|}{(A\cdot B)(B\cdot C)}
\geq\frac{1}{8H^3}.
$$

Indeed the tangent projections of $A,C$ at $B$ are perpendicular. The norm of their exterior product times $\|B\|$ equals the volume of the integer triple, which is at least one because a nonzero integer minor has magnitude at least one. The remaining bound uses $\|A\|,\|B\|,\|C\|\leq2H$. The clock cost is at least $K\log(1+\tan a\tan b)$ by $(1+\tan^2a)(1+\tan^2b)\geq(1+\tan a\tan b)^2$.

The exponent of $H$ is sharp for freely selectable rational projective vertices. For an integer $m\geq2$ append a zero fourth coordinate to

$$
A=(m,1-m^2,-m^2),\qquad B=(m,-m^2,-m^2-1),\qquad
C=(m-1,m-m^2,m-m^2-1).
$$

Each vector is primitive since two of its coordinates differ by one. At $H=m^2+1$ their adjacent overlaps are positive and $(A\cdot B)(B\cdot C)=\|B\|^2(A\cdot C)$. Expansion gives $\tan^2a=1/[m^4(2m^2+1)]$ and $\tan^2b=1/[(m^2+1)(2m^2-2m+1)^2]$, so $H^3T/K\to3/8$. Successive witness heights have ratio tending to one, which also gives an order $H^{-3}$ upper bound for every sufficiently large height budget.

Native words enforce a stronger restriction. Choose the primitive middle representative $B$, put $N=\|B\|^2$, and take $P,R$ equal to twice the backward and forward native images of $B$ with the acute lift signs. Hurwitz multiplication keeps each image in the Hurwitz order. Thus $P,R$ are integral with uniform parity within each vector, and $P\cdot R$ is even. Write $u=2N-P\cdot B$ and $v=2N-B\cdot R$, both positive integers. Expanding the right relation gives $uv=N[P\cdot R-4N+2(u+v)]$. The bracket is even, so $uv\geq2N$. Applying $-\log(1-x)\geq x$ to each leg and then the arithmetic–geometric mean inequality yields

$$
T/K\geq(u+v)/(2N)\geq\sqrt{2/N}\geq1/(\sqrt2 H).
$$

This lower bound applies to native words of arbitrary length when each word is recorded as a single endpoint leg.

One can determine the optimal leading constant for the native clock. In fact $4N\mid uv$. If $P,R$ both have odd entries, $\|P\|^2=4N$ gives odd $N$ by reduction modulo $8$. Both $u,v$ would be odd, contrary to $2N\mid uv$. If both vectors have even entries, the bracket in the identity for $uv$ is divisible by $4$. In the mixed case take $P$ odd and $R=2D$. Now $N$ is odd, $u$ is odd and $v$ is even. Since $\|D\|^2=N$, the coordinate sum of $D$ is odd, hence $P\cdot R\equiv2\pmod4$. Adding $2(u+v)$ makes the bracket divisible by $4$ again. Thus the two positive clock deficits $u/(2N),v/(2N)$ have mean at least $1/\sqrt N$. Convexity of $-\log(1-x)$ gives the sharper bound

$$
T/K\geq-2\log(1-1/\sqrt N)\geq-2\log(1-1/(2H)).
$$

For equality at fixed norm, take $n\geq1$, $x=n+1$, $y=n$ and $B=(x^2,xy,xy,y^2)$. Its coordinates are primitive, its height is $H_n=x^2$ and its norm is $M=x^2+y^2$. Read each leg as one word. The native involutions $q\mapsto kq(-j)$ and $q\mapsto iq(-k)$ swap the two columns and the two rows, respectively, of the coordinates arranged in a square. Take their images of $B$ as the first and last vertices. All three vertices have height $H_n$. Each adjacent normalized overlap is $s=2xy/M=1-1/M$, and the endpoint overlap is $s^2$, so the corner is exactly right and $T/K=-2\log(1-1/M)$. This attains the norm bound for every $n$. As $H_n/M\to1/2$ and $H_{n+1}/H_n\to1$, the minimum over native word corners of height at most $H$ satisfies $\lim_{H\to\infty}H T_{\min}(H)/K=1$.

### D.6.1.1 Timing and transport on an integer square {#square-ou-native-integer-square-observers}

`ARGUED` The same integer preparation separates two operational tests. Parameterize the unit spinors by $q(u,v)=e^{iv}e^{ju}$, with $u=v=\theta=\arctan(y/x)$ initially, and put $a=\pi/2-2\theta$. A row or column swap changes the corresponding angle from $\theta$ to $\theta+a$. The four vertices form a square whose sides are short great-circle arcs. At each corner the two unit coordinate tangents are orthogonal. The two routes to the opposite vertex each take time $2a/v_0$ at constant speed $v_0>0$. Its direct arc has length $c=\arccos(\cos^2 a)$, and on the same integer family the excess arrival time of either route satisfies $\sqrt{H_n}(2a-c)/v_0\to(2-\sqrt2)/v_0$. Their two-leg logarithmic clocks also agree with the direct clock.

The reference Hopf connection retains the order of the swaps. Its pullback is $\langle q^{-1}dq,i\rangle=\cos(2u)\,dv$. Follow the column swap and then the row swap, and return by reversing the other route. The resulting integral is $J=a[\cos(2\theta)-\cos(2\theta+2a)]=2a\sin a$, with relative horizontal phase $e^{-iJ}$. In particular $H_nJ\to2$. Repeating this square by its side words preserves an exact right junction even across the join. For a fixed target elapsed time $t>0$, repeat it $\lfloor t/[-4K\log(\cos a)]\rfloor$ times. The elapsed time tends to $t$ and the cumulative integral tends to $t/K$. The reverse circuit gives $-t/K$. This comparison uses the endpoint arc of each word and the stated connection. It gives integer preparations where both orders have identical arrival times and a transport observer can still distinguish them.

`CERT` Which six-line instructions implement these sides? From $B$, addresses $(1,26)$ in execution order swap the columns, and $(30030,546)$ swap the rows. Both are shortest words because each elementary instruction has order $3$ and each swap has order $2$. Put $N=M^2$. In either implementation the two internal overlaps are $1-y^2/N$ and $1-x^2/N$ in that order. Their product exceeds the endpoint overlap $s$ by $x^2y^2/N^2$. Consequently the endpoint log time exceeds the sum of the two instruction times by $K\log(1+x^2y^2/(N^2s))$, asymptotic to $K/(16H_n^2)$. For a constant-speed instrument, the sum of the two internal arc lengths divided by the side length tends to $\sqrt2$. Even these shortest words can therefore produce a resolvable arrival delay when the internal instruction boundaries are retained.

`CERT` The factorization also matters. For each swap there are $32$ shortest words implementing its action on every spinor. To enumerate them, form the ordered pairs of the $64$ elementary gates, multiplying the left factors and the right factors separately in execution order and identifying a simultaneous sign change. Exactly $8$ of the $32$ possible first instructions in these factorizations fix the limiting state $(1,1,1,1)/2$. Among their words the ratios of the summed instruction clock to the endpoint clock tend to $1,2,3$. Indeed write $\alpha=y^2$, $\beta=x^2$, $\gamma=3n^2+3n+1$. Multiplying the rotors gives the unordered pairs of overlap deficits times $N$ as $\{\alpha,\beta\},\{\alpha,\gamma\},\{\beta,\gamma\},\{\gamma,\gamma\}$, each occurring twice. For the other factorizations the first overlap tends to $0$ or $1/2$, so their internal arcs do not all shrink.

`MODEL` The square gives an operational test for an arithmetic projection. Use the critical-line theorem [@thm-ou-ch03-imported-rh]. Use the centered, full [Poisson preparation of the paired zero ordinates](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp), with characteristic function $F$ and positive cusp coefficient $A_{\rm P}$. In each trial use one signed ordinate $\Gamma$ for both arms and count a click with conditional probability $(1-\cos(\Gamma z))/2$. Calibrate the two probes separately. A timing probe compares a broken route with the direct route using $z=\kappa_t(2a-c)/v_0$. A transport probe compares the two orders of the swaps using $z=\kappa_J J$. The positive gains convert the two respective readings to the phase argument. At height $H=H_n$ the arguments are asymptotic to $C_t/\sqrt H$ and $C_J/H$, where $C_t=(2-\sqrt2)\kappa_t/v_0$ and $C_J=2\kappa_J$. Substitution in $(1-\Re F(z))/2\sim(A_{\rm P}/4)|z|\log(1/|z|)$ yields the single-trial probabilities

$$
p_t\sim \frac{A_{\rm P}C_t\log H}{8\sqrt H},\qquad
p_J\sim \frac{A_{\rm P}C_J\log H}{4H}.
$$

`ARGUED` Draw the ordinate afresh on each trial and generate its conditional click with fresh randomness, independently across trials. If the ratio of the trial count $m$ to $\sqrt H/\log H$ tends to infinity and its ratio to $H/\log H$ tends to zero, the probability of at least one click tends to one for the timing probe and to zero for the transport probe. This follows from the no-click probability $(1-p)^m$. For example $m=\lfloor H^{3/4}\rfloor$ lies in this window. With a fixed finite spectral band of second moment $\mu_2>0$, the two single-trial probabilities are instead asymptotic to $\mu_2 C_t^2/(4H)$ and $\mu_2 C_J^2/(4H^2)$ by Taylor expansion. The bandwidth, coupling and independent preparation of trials are experimental assumptions in this comparison.

### Rational additive readings for the native clock {#square-ou-native-clock-prime-rank}

`ARGUED` At the integer-square preparation $(4,2,2,1)/5$, the leg-additive logarithmic clock has a finite rational description. When a recorded leg has positive overlap $p$, its cost is $-K\log p$. The prime valuations of $p$ add along a recorded route. Unique factorization makes equality of their totals equivalent to equality of the logarithmic times at a common $K>0$.

`CERT` The following counts use the 64 bilateral gates with independently selected trigrams $(1,\pm1,\pm1,\pm1)/2$. Breadth-first multiplication of their two unit factors from $(1,1)$ gives $1,64,464,47$ new signed pairs at depths zero through three, totaling $24^2$. Simultaneous negation gives the same action, and the starting spinor has 288 signed images. For the overlap replay use twice each unit as an integer quaternion $A$ or $B$. For $Q=(4,2,2,1)$ form $A Q\overline B$ and take its dot product with $Q$, divided by $100$. Take absolute values when projective acute lifts are allowed. For a single-instruction experiment restrict the pair to the 64 elementary choices before forming the overlap. Keep only values strictly between zero and one. Across all three conventions each overlap is an integer divided by $50$.

| Recorded arcs | Distinct positive overlaps | Prime valuation rank |
| --- | ---: | ---: |
| One endpoint arc per complete native word, with acute lifts | 28 | 15 |
| One arc per instruction, with projective acute lifts | 19 | 12 |
| One arc per instruction, with positive signed overlaps | 12 | 9 |

Conjugating by an orbit action moves any starting point to the chosen base and preserves the alphabet of elementary gates, since conjugation in each Hurwitz factor preserves the real part $1/2$ of the trigrams. Thus these counts cover the whole orbit. The 28 numerators are $1,4,5,6,7,11,12,13,17,18,19,22,23,24,25,29,30,31,32,35,36,37,40,41,42,43,47,48$. The single-instruction projective list is $1,4,6,7,11,12,13,17,22,23,24,29,31,32,36,37,42,47,48$, and its signed-positive sublist is $1,12,13,24,29,31,32,36,37,42,47,48$. The last list already generates the prime directions $2,3,5,7,13,29,31,37,47$. Use the numerators $1,32$ for primes $2,5$, then $12,42$ for primes $3,7$, and take the remaining prime numerators. The projective list adds the directions $11,17,23$. The complete-word list adds $19,41,43$.

`ARGUED` Each dimension is minimal for rational additive readings that determine clock equality over arbitrarily long recorded walks. For each independent overlap choose an out-and-back walk from the base realizing it. The inverse of each elementary instruction is elementary, and the inverse of a complete native word is realizable in the finite generated group. Thus each walk belongs to the same arc convention, returns to the base with identity tangent transport, and has twice the overlap's valuation vector. If the number of rational coordinates were smaller than the rank, the readings of these walks would satisfy a nonzero integer relation. Splitting its positive and negative multiplicities gives two concatenations with identical readings. Their prime totals differ by independence, so their log times differ. This applies even when the endpoint and tangent transport are already fixed.

### D.6.1.2 Two preparations with the same square readouts {#square-ou-native-square-reflection}

`ARGUED` Do rightness and all swap-word overlaps identify the preparation? Write $R,C$ for the row and column swaps. In their common orthonormal basis $e_{\epsilon\eta}=(1,\eta,\epsilon,\epsilon\eta)/2$, with signs $\epsilon,\eta=\pm1$, write $h_{\epsilon\eta}=q\cdot e_{\epsilon\eta}$. The squared coordinates form a probability table. The overlaps with $Rq,Cq,RCq$ are the means of $\epsilon,\eta,\epsilon\eta$ in that table. For positive acute legs the right relation therefore says the covariance is zero. Its exact factorization is

$$
q\cdot RCq-(q\cdot Rq)(q\cdot Cq)
=4\big[(h_{++}h_{--})^2-(h_{+-}h_{-+})^2\big].
$$

Thus in the full sphere the algebraic locus is the union of two Clifford tori. One is the determinant-zero locus of the real matrix $(h_{\epsilon\eta})$ of unit Frobenius norm. It is parametrized by the outer product of two unit plane vectors, with simultaneous negation identified. Equivalently determinant zero is equality of the squared lengths of its projections to the positive and negative eigenspaces of the determinant quadratic form, each a two-plane. The other torus is its reflection under the sign flip of $h_{--}$. At an intersection both products in the formula vanish, forcing one row or one column of the table to vanish. Then at least one of the two programmed legs is projectively trivial. Nonzero acute right corners consequently belong to precisely one branch.

The reflection commutes with both swaps. It preserves the entire Gram matrix of their four-vertex orbit and all arc lengths computed from it. For the normalized integer preparation $B/M$ the reflected spinor is rational as well. Here $h_{--}=(x-y)^2/(2M)=1/(2M)$. The signed AXIOM-Ω comparison $\kappa(q,r)=(1+q\cdot r)/2$ with reference $r=e_{--}$ separates the two preparations by exactly $1/(2M)$. This is the largest possible difference over unit reference spinors, since the chord between the two preparations has length $1/M$. Thus one calibrated reference can resolve a discrete ambiguity invisible to all endpoint readings internal to this square.

Can a Hopf transport observer detect the reflected branch? Start on the first torus at $q(u,v)=e^{iv}e^{ju}$ with $0<u,v<\pi/4$. The row and column angles increase by $a=\pi/2-2u$ and $b=\pi/2-2v$, respectively. Traverse the rectangle by a column swap, then a row swap, and return along the reversed alternate route. For a fixed unit body axis $m$, the real connection integral is the $m$ component of $\oint q^{-1}dq$. On this rectangle the body and space integrals are

$$
\oint q^{-1}dq=2b\sin a\,i,\qquad
\oint dq\,q^{-1}=-2a\sin b\,j.
$$

Indeed the body form is $j\,du+(i\cos(2u)+k\sin(2u))\,dv$ and the space form is $i\,dv+(j\cos(2v)+k\sin(2v))\,du$. The Euclidean reflection across the hyperplane orthogonal to $d=e_{--}$ acts by $q'=-d\bar q d$. Consequently $q'^{-1}dq'=-\bar d(dq\,q^{-1})d$. Since $\bar d j d=i$, the reflected body integral is $2a\sin b\,i$.

The two reference $i$ phases agree exactly when $a=b$. Both integrals lie between $0$ and $\pi$, and $\sin z/z$ is strictly decreasing on this angular interval. On an equal-sided square every fixed body axis therefore gives the same closed-path phase on both preparations. Any closed walk made of its four sides has an integer net winding around the square after removing backtracks, so repeating or reordering these closed observations cannot resolve the branch. For unequal sides the $i$ phase distinguishes the reflections even though every internal endpoint overlap is the same. The signed external comparison with $d$ also works in the equal-sided case.

For fixed acute side overlaps $X=q\cdot Rq$ and $Y=q\cdot Cq$, the ambiguity and its resolution scale can be counted exactly. On the right locus the four squared coordinates are

$$
h_{\epsilon\eta}^2=(1+\epsilon X)(1+\eta Y)/4.
$$

This follows by inverting the table of its four moments $1,X,Y,XY$. All entries are positive. The $16$ choices of coordinate signs give $8$ preparations up to overall sign. The swaps multiply the signs by the characters $\epsilon,\eta$. Together with overall sign they generate the $8$ sign patterns of positive product. Hence up to these symmetries there are exactly two classes, distinguished by the sign of $\prod h_{\epsilon\eta}$.

To pass from one class to the other, at least one coordinate must change sign. Flipping a smallest coordinate attains the minimum chord distance between the two classes, including minimization over the spinor lifts. That distance is $2\min|h_{\epsilon\eta}|=\sqrt{(1-X)(1-Y)}=2\sin(a/2)\sin(b/2)$ for $X=\cos a$ and $Y=\cos b$. At short angles this is asymptotic to $ab/2$. Thus the precision needed for direct state observation to separate the classes depends on the product of the two leg angles. Expectation values formed only from the internal swap overlaps agree exactly on the two classes, at every precision.

### D.6.1.3 A single gate to distinguish the reflected preparations {#square-ou-native-square-single-gate}

`CERT` A single extra native instruction can resolve the two matched integer preparations without an independently prepared reference spinor. Compare the signed return readings $\kappa(q,gq)$ and $\kappa(q',gq')$, with $q=B/M$ and $q'$ its reflection. Among the $64$ elementary gates the absolute differences, multiplied by $2M^2$, take the following values.

| Scaled difference | Number of gates |
| --- | --- |
| $0$ | $24$ |
| $2n+1$ | $8$ |
| $n(2n+1)$ | $16$ |
| $(n+1)(2n+1)$ | $16$ |

The rows count gate families. For $n=1$ the two middle values coincide. To verify the count, let $d=e_{--}$, so the two unnormalized vectors are $B$ and $B-d$. For each elementary $g$ the signed numerator is $B\cdot gd+d\cdot gB-d\cdot gd$, a polynomial of degree at most two in $n$. Multiplying the eight left and eight right trigram rotors and collecting these polynomials up to sign gives the table. Addresses $14$ and $910$ both realize the largest difference for every $n\geq1$. Hence an additional gate followed by a return comparison can distinguish the two branches at order $H_n^{-1}$ even on the equal-sided square whose side-loop phases agree.

`CERT` The single-gate test extends to any acute right corner of the row and column swaps. Match preparations by flipping $h_{--}$ and put $w=h_{--}$ and $z=(h_{++},h_{+-},h_{-+})$. Let $U_g$ be the first three common eigenbasis coordinates of $(g+g^\mathsf{T})e_{--}$. Write $q$ as its component orthogonal to $e_{--}$ plus $we_{--}$. Expanding the difference of the two signed return readings gives $\Delta\kappa_g=w\,U_g\cdot z$. Multiplying the left and right trigrams for each six-line address gives $16$ zero vectors among the $64$ gates. The remaining vectors are all distinct permutations and sign choices of $(\pm1,\pm1,0)$, with $4$ gates for each vector. Uniform sampling over the elementary gates therefore gives mean squared difference $w^2\|z\|^2/2$. If $z_{(1)},z_{(2)}$ are the two largest absolute coordinates, the best absolute difference is $|w|(z_{(1)}+z_{(2)})$.

With the indicated eigenbasis calibrated and both side overlaps positive, address $14$ gives a nonzero difference for every such matched pair. Its vector is $(1,1,0)$ and moment inversion gives $|h_{++}|>|h_{+-}|$. To attain the optimum with unknown coordinate signs, measure addresses $14,6$ for the sum and difference of the first two coordinates whenever $|h_{+-}|\geq|h_{-+}|$, and keep the larger absolute difference. In the other ordering use addresses $2,42$ for the sum and difference of the first and third coordinates. The magnitudes used to select the pair are already fixed by the endpoint overlaps.

`ARGUED` How strongly does an error in the right relation affect a reconstructed preparation? Keep the positive side overlaps $X=\cos a,Y=\cos b$ fixed and put $\delta=q\cdot RCq-XY$. The measured coordinate probabilities satisfy $p_{\epsilon\eta}=p^0_{\epsilon\eta}+\epsilon\eta\delta/4$, where $p^0_{\epsilon\eta}=(1+\epsilon X)(1+\eta Y)/4$ is the exact right table. The nearest right preparation with these same side overlaps takes coordinate magnitudes $\sqrt{p^0_{\epsilon\eta}}$ and matches the measured signs wherever a coordinate is nonzero. Its chord distance $D$ from $q$ obeys

$$
D^2=\sum_{\epsilon,\eta}(\sqrt{p_{\epsilon\eta}}-\sqrt{p^0_{\epsilon\eta}})^2,
\qquad
D\leq \min\!\left(\sqrt{|\delta|},\frac{|\delta|}{\sin a\sin b}\right).
$$

Indeed each squared difference is bounded by $|p-p^0|$ and also by $(p-p^0)^2/p^0$. The reciprocals of the four right probabilities sum to $16/[(1-X^2)(1-Y^2)]$. At fixed acute $a,b$ the exact linear sensitivity is $D/|\delta|\to1/(2\sin a\sin b)$ as $\delta\to0$. This factor grows when the legs shrink. The uniform square-root exponent is sharp if the side lengths can vary. Set $X=Y=1-2t$ with $0<t<1/2$ and choose $\delta=-4t^2$. The measured table stays nonnegative for all sufficiently small $t$, while its $--$ entry falls from $t^2$ to zero. Consequently $D\geq t=\sqrt{|\delta|}/2$. The two error laws describe the same inverse problem under different control of the leg lengths.

### Can projected areas locate the junction of two orthogonal legs? {#square-ou-gnomonic-junction-area}

`MODEL` Fix a unit spinor $p$ and an oriented orthonormal frame on $p^\perp$, obtained by left translation of the body frame. In the hemisphere $p\cdot z>0$ put $C_p(z)=z/(p\cdot z)-p$. This central projection sends a short great-circle arc to a straight segment because its plane intersects the affine chart in a line. Let $X=C_p(q)$ be the junction and $Y=C_p(r)\ne0$ the endpoint. Along the projected route an instrument accumulates $m_n=\tfrac12\int n\cdot(x\times dx)$ for each calibrated unit direction $n$. The straight route from $0$ to $Y$ gives zero. Along $0,X,Y$ the reading is $n\cdot A$ with $A=X\times Y/2$. This integral measures signed area in the chosen chart. [Timing and orientation at a right junction](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-timed-right-junction-location)

`ARGUED` The spherical tangents toward $p,r$ at $q$ are orthogonal precisely when $p\cdot r=(p\cdot q)(q\cdot r)$. Substituting $q=(p+X)/\sqrt{1+|X|^2}$ and the analogous formula for $r$ gives $X\cdot Y=|X|^2$. The overlap identity also makes the positive clock $-K\log(p\cdot r)$, $K>0$, additive across the junction. Take the four body diagonals $n_j$ with signs $(+++),(+--),(-+-),(--+)$ divided by $\sqrt3$. Since $\sum_jn_jn_j^\mathsf T=4I/3$, the readings $m_j=m_{n_j}$ give $A=\tfrac34\sum_jm_jn_j$. At least one has $|m_j|\ge |A|/\sqrt3$.

The component of $X$ perpendicular to $Y$ is $b=2Y\times A/|Y|^2$. Writing $X=b+\lambda Y$ in the right-angle identity gives $\lambda(1-\lambda)=|b|^2/|Y|^2$. Thus $A\cdot Y=0$ and $|A|\le |Y|^2/4$. Conversely, any $A$ satisfying these two constraints gives all its junctions by
$$
\lambda_\pm=\frac{1\pm\sqrt{1-16|A|^2/|Y|^4}}2,\qquad X_\pm=b+\lambda_\pm Y,\qquad q_\pm=\frac{p+X_\pm}{\sqrt{1+|X_\pm|^2}} .
$$
For $0<|A|<|Y|^2/4$ both junctions give the prescribed area and the same total clock. At maximum area the branches meet. At zero area one leg collapses and $X$ equals $0$ or $Y$. The first-leg reading $T_1=\tfrac K2\log(1+\lambda|Y|^2)$ selects the junction uniquely. These possibilities describe spherical arcs in the chart. Realization by a specified word of the 64 gates requires its own reachability check.

`CERT` For $p=(1,0,0,0)$ and $r=(2,0,6,9)/11$, consider $q_1=(2,4,2,1)/5$ and $q_2=(13,26,38,44)/65$. The pairs of overlaps $(p\cdot q_i,q_i\cdot r)$ are $(2/5,5/11)$ and $(1/5,10/11)$, both with product $2/11$. With $Y=(0,3,9/2)$ the two areas are both $A=(3/2,-9/2,3)$, giving $\sqrt{3}(m_1,m_2,m_3,m_4)=(0,3,-9,6)$. The first diagonal sees zero on all three routes. The other three distinguish the direct route from either broken route. The common total time is $K\log(11/2)$, while the two first-leg times are $K\log(5/2)$ and $K\log5$.

### Can the native gate orbit select the junction from its two area reconstructions? {#square-ou-gnomonic-native-branch}

`ARGUED` Take the [rational half-turn corner](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-halfturn-spinor-corner) at $p=(1,t,t,t^2)/(1+t^2)$, with junction $C_i p$ and endpoint $r=C_k p$. Its successive overlaps are $a=(1-t^2)/(1+t^2)$ and its end-to-end overlap is $a^2$. In the [signed-area reconstruction](#square-ou-gnomonic-junction-area), the chart vectors of the junction and endpoint satisfy $|X|^2=a^{-2}-1$ and $|Y|^2=a^{-4}-1$. Thus the actual junction has longitudinal fraction $\lambda=|X|^2/|Y|^2=a^2/(1+a^2)$. The second candidate has fraction $1-\lambda$ and overlap with $p$ equal to
$$
b=\frac1{\sqrt{1+(1-\lambda)|Y|^2}}=\frac{a^2}{\sqrt{1-a^2+a^4}}.
$$

For $t=1/n$ with any integer $n\ge2$, $b=(n^2-1)^2/\sqrt{n^8+14n^4+1}$. At $n=2$ the radicand is $481$, between $21^2$ and $22^2$. For $n\ge3$ let $m=n^4$. Then $(m+6)^2<m^2+14m+1<(m+7)^2$ since $2m>35$. Hence $b$ is irrational. The left and right trigram rotors in the 64 native gates have rational quaternion coordinates. Multiplication and conjugation preserve rational coordinates, so every finite native word applied to this $p$ gives a rational spinor, whose overlap with $p$ is rational. The area data admit exactly one junction on this orbit, realized by $C_i p$. The sign change of a spinor also preserves rationality.

The numerical separation still shrinks. Writing $D=1-a^2+a^4$ gives $a-b=a(1-a^2)^2/[\sqrt D(\sqrt D+a)]\sim8t^4$ as $t\downarrow0$. If the first overlap is measured with absolute error at most $e$, the two candidate intervals are disjoint exactly when $2e<a-b$. Thus the rational orbit supplies exact information about this family. A meter used to distinguish the two continuum candidates has a separate precision requirement.

### Can parallel transport distinguish the two junctions with equal projected area? {#square-ou-area-branches-round-transport}

`ARGUED` In the [projected-area reconstruction](#square-ou-gnomonic-junction-area), keep the endpoints and a nonzero area strictly below the maximum. Both candidates lie in the same great two-sphere through the endpoints, since their chart coordinates lie in the plane spanned by $b,Y$. Follow each broken route and return along the direct arc. Compare the magnitudes $E_i$ of the two Levi-Civita return angles using a tangent probe in that two-sphere. Put $c=p\cdot r$, $R=|Y|$, and $u_i=p\cdot q_i=(1+R^2\lambda_i)^{-1/2}$, where $0<\lambda_1<1/2$ and $\lambda_2=1-\lambda_1$. For the second leg $q_i\cdot r=c/u_i$. The round transport formula $\tan(E_i/2)=\tan(a_i/2)\tan(b_i/2)$ for leg angles $a_i,b_i$ gives $\cos E_i=(u_i+c/u_i)/(1+c)$. [Parallel transport on a spherical right triangle](appendix-a-two-shape-tangent-clocks.md#ou-shape-isotropic-speed-transport)

The smaller chart parameter always gives the larger return angle. Indeed $c=(1+R^2)^{-1/2}$ and $(u_1u_2)^{-2}=1+R^2+R^4\lambda_1\lambda_2$, so $u_1u_2<c$ while $u_1>u_2$. Consequently
$$
\cos E_2-\cos E_1=\frac{(u_1-u_2)(c/(u_1u_2)-1)}{1+c}>0 .
$$
For the rational example above the cosines are $47/65$ and $61/65$. A return-angle reading selects the branch with the endpoints and projected-area readings alone. At zero projected area both collapsed routes have trivial return transport, while the first-leg clock still distinguishes the two endpoint markers.

On short routes the two measurements have different resolution requirements. Hold $\lambda=\lambda_1\in(0,1/2)$ fixed as $R\downarrow0$, put $\alpha=1-2\lambda$, $\beta=\lambda(1-\lambda)$, and denote the absolute gaps between the branches by $\Delta$. Then
$$
\frac{\Delta T_1}{K}\sim\frac{\alpha R^2}{2},\qquad
\Delta E\sim\frac{\alpha\sqrt\beta\,R^4}{4},\qquad
\Delta(\cos E)\sim\frac{\alpha\beta R^6}{8}.
$$
The clock gap follows from $\Delta T_1/K=\log(u_1/u_2)$. In the cosine gap the factors $u_1-u_2$ and $c/(u_1u_2)-1$ are asymptotic to $\alpha R^2/2$ and $\beta R^4/2$. Both angles have leading term $\sqrt\beta\,R^2/2$ by the half-angle formula. Dividing the cosine gap by the sine of an intermediate angle gives the angle gap. For either instrument, absolute error strictly below half its own gap separates the two predicted readings.

### Can a spatially weighted area distinguish the two junctions? {#square-ou-weighted-junction-area}

`MODEL` Keep the endpoints and the nonzero oriented area of the [gnomonic right-corner reconstruction](#square-ou-gnomonic-junction-area). In the chart the route runs from $0$ through $X$ to $Y$. The two candidate junctions are $X=b+\lambda Y$ and $X'=b+(1-\lambda)Y$, with $b\perp Y$. For a unit normal $n$ in the calibrated tangent frame write $m_n=n\cdot(X\times Y)/2$, the same for both candidates. Consider a detector whose area response at chart position $z$ is multiplied by a known real sensitivity $f(z)$. Its reading along the route is
$$
I_{n,f}=\tfrac12\int f(z)\,n\cdot(z\times dz)
=m_n\int_0^1 f((1-s)X+sY)\,ds .
$$
The first segment is radial, so its contribution vanishes. On the second, $z\times dz=(X\times Y)\,ds$. The direct arc has zero reading. This assumes the instrument can weight the path as it is traversed.

`ARGUED` Let $L>0$ bound the change in sensitivity per unit Euclidean chart distance. Compare the two route integrals at the same $s$. Their sample positions are $(1-s)|X-X'|$ apart, giving
$$
\sup_{\operatorname{Lip}(f)\le L}|I_{n,f}(X)-I_{n,f}(X')|
=\frac{L}{2}|m_n|\,|1-2\lambda|\,|Y|.
$$
Equality follows from $f(z)=L z\cdot Y/|Y|$. Its reading is $m_n L|Y|(1+\lambda)/2$, so a channel with $m_n\ne0$ determines the longitudinal fraction directly. This choice of weight needs only the known endpoint direction. The four native diagonal reference axes include at least one with $|m_n|\ge|X\times Y|/(2\sqrt3)$, by their frame identity.

If any normal can be selected, take it along $X\times Y$. The largest reading gap for this sensitivity budget is then $L|Y|^3|1-2\lambda|\sqrt{\lambda(1-\lambda)}/4$. Here $|X\times Y|=|Y|^2\sqrt{\lambda(1-\lambda)}$ follows from the right-corner condition. With the endpoints and area known exactly, absolute error $\sigma$ on this additional reading distinguishes the two branches precisely when its gap exceeds $2\sigma$. If the maximum gap is at most $2\sigma$, even taking multiple such readings with separate bounded errors permits a common report at every setting. The cubic dependence on $|Y|$ holds for fixed shape and fixed sensitivity gradient.

### Can a native junction give an exact prime-power clock lag? {#square-ou-native-prime-thirteen}

`CERT` Consider the [two native half-turn conjugations](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-halfturn-spinor-corner) $C_i,C_j$ on the rational unit spinor
$$
p=(1271,341,1189,319)/1802 .
$$
Its numerator is $(41\cdot31,11\cdot31,41\cdot29,11\cdot29)$, with $41^2+11^2=31^2+29^2=1802$. Write its coordinates as $(w,x,y,z)$. Both orders reach $C_k p$, and $wz=xy$ makes the shorter arcs meet at right angles at both candidate junctions. The successive overlaps in the route through $C_i p$ are $a=60/901$ and $b=780/901$. In the route through $C_j p$ they are $b,a$, and the direct overlap is $ab$.

`MODEL` With spectral time calibrated to minus the logarithm of the overlap, all three routes reach the same endpoint at time $-\log(ab)$. Their two intermediate readings occur at times $t_i=-\log a$ and $t_j=-\log b$, separated by exactly $\log13$.

`MODEL` Sample one positive zero ordinate $\Gamma$ uniformly through height $H$, counting multiplicities, and use it for both route records. The relative endpoint phase is one in every record. At the junctions the squared phase distance equals $2-2\cos(\Gamma\log13)$.

`ARGUED` With $N(H)$ the count used in the preparation, the [classical critical-line theorem](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1) and the [fixed-lag Landau formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) yield
$$
\mathbb E_H|e^{i\Gamma t_i}-e^{i\Gamma t_j}|^2
=2+\frac{H\log13}{\pi N(H)\sqrt{13}}+O(H^{-1}).
$$
The term of order $1/\log H$ comes from the prime power $13$. Halving the spectral time scale preserves the geometry and changes the lag to $(\log13)/2$. Its exponential is $\sqrt{13}$, where the prime-power weight vanishes. The corresponding mean squared distance is $2+O(H^{-1})$.

`MODEL` An endpoint can supply a phase reference when each route has its own clock offset. Both routes have true arrival time $T$, and their first-leg times differ by $v=t_i-t_j=\log13$. On a single zero draw, let $B_r$ be the same offset at the junction and the endpoint of route $r$. Write the two measured unit phases as $J_r=e^{i\Gamma(t_r+B_r)}$ and $E_r=e^{i\Gamma(T+B_r)}$.

`ARGUED` The four phases satisfy the record-by-record identity
$$
(J_i\overline{J_j})\,\overline{E_i}E_j=e^{i\Gamma v}.
$$
This recovers the prime readout above even if the offsets depend on the sampled ordinate, provided each route keeps its offset through both readings. The operation requires the relative phases at the junctions and at the endpoints.

`MODEL` What does the junction alone measure? Fix $\delta>0$, give each offset the uniform law on $[-\delta,\delta]$, and take the offset pair independently of $\Gamma$. With probability $\theta$ both routes receive one common offset. Otherwise they draw independently.

`ARGUED` Conditional on $\Gamma=\gamma$, the mean relative offset phase is $\theta+(1-\theta)\operatorname{sinc}^2(\delta\gamma)$, where $\operatorname{sinc}(x)=\sin(x)/x$ with value one at zero. Since $N(U)=O(U\log(2+U))$, summation over dyadic intervals gives $\sum_{\gamma>0}\operatorname{sinc}^2(\delta\gamma)<\infty$ with multiplicity. Hence
$$
\begin{aligned}
\mathbb E_H\Re(E_i\overline{E_j})&=\theta+O_\delta(1/N(H)),\\
\mathbb E_H|J_i-J_j|^2&=2+\theta\,\frac{H\log13}{\pi N(H)\sqrt{13}}+O_\delta(H^{-1}).
\end{aligned}
$$
The second line uses the fixed-lag Landau formula for the common-offset part. Fully independent offsets suppress the leading prime correction to the scale of the remainder. The real endpoint reading lies in $[-1,1]$. Its average over $m$ independent records estimates $\theta$ with mean squared error $O_\delta(m^{-1}+N(H)^{-2})$ under the specified sampling rule.

`ARGUED` There is a size constraint on this experiment. If both positive leg angles are at most $\ell<\pi/2$ and the clock reads $-K\log(\text{overlap})$ for fixed $K>0$, the difference between first-leg times is strictly below $-K\log\cos\ell$. For a fixed geometry a prime-power term requires a spectral lag at least $\log2$. A further gain $g>0$ must therefore satisfy $g>\log2/(-K\log\cos\ell)$, whose right side is asymptotic to $2\log2/(K\ell^2)$ as $\ell$ shrinks. This necessary bound concerns the prime term in the fixed-lag formula. The two intermediate phases can differ at smaller lags as well.

`ARGUED` How closely can the same native gates approach the gain bound as the arcs shrink? Fix a prime power $Q\ge2$. For two positive leg angles $h<\ell<\pi/2$ in opposite orders, the first-leg clock difference is
$$
\Delta=K\log(\cos h/\cos\ell)=K\int_h^\ell \tan x\,dx .
$$
`ARGUED` Calibrate the spectral gain to $g=\log Q/\Delta$. The lag seen by the two junctions is then exactly $\log Q$. Since $1\le\tan(x)/x\le\tan(\ell)/\ell$ on this interval, $\Delta=\tfrac K2(\ell^2-h^2)(1+O(\ell^2))$, even when the two leg lengths approach one another. For $h/\ell\to r<1$, this gives $g\ell^2\to 2\log Q/[K(1-r^2)]$. When $h/\ell\to1$, the product diverges. Equal legs have zero clock difference at every gain.

`ARGUED` The least asymptotic coefficient is accessible with the two native half-turn words above. Write $(A_t,B_t)=((1-t^2)/(1+t^2),2t/(1+t^2))$. Take $u=1/n$, $v=1/n^2$, $n\ge3$, and prepare
$$
p_n=(A_vA_u,B_vA_u,A_vB_u,B_vB_u).
$$
This is a rational unit spinor satisfying $wz=xy$. Conjugation by $i$ reverses the last two coordinates, giving overlap $A_u^2-B_u^2=\cos(4\arctan u)$. Conjugation by $j$ gives $\cos(4\arctan v)$. The two orders have the same endpoint, with right corners and leg angles $\ell_n=4\arctan u$ and $h_n=4\arctan v$ in opposite orders. As $n$ grows, $h_n/\ell_n\to0$ and $g_n\ell_n^2\to 2\log Q/K$. Taking $Q=2$ reaches the limiting coefficient in the preceding bound. This construction fixes the gate words and recalibrates the gain for each preparation.

### How high must the zero catalogue reach at fixed gain? {#square-ou-fixed-gain-zero-height}

`MODEL` Hold $g,K>0$ fixed for the two native routes above. In each comparison use the same positive zero ordinate $\gamma$, drawn uniformly among the $N(H)$ occurrences through $H$, with multiplicity. Set $d=gK\log(\cos h/\cos\ell)$ and $s=Hd$. The terminal clocks agree. At the junction the mean squared distance between the two unit complex phases is $D_H(d)=2-2\mathbb E_H\cos(d\gamma)$.

`ARGUED` Write $L_H=\log(H/(2\pi))-1$, $\operatorname{sinc}(s)=\sin(s)/s$ and $\operatorname{Si}(s)=\int_0^s\operatorname{sinc}(v)\,dv$. Both $\operatorname{sinc}(s)$ and $\operatorname{Si}(s)/s$ extend to $1$ at zero. As $H\to\infty$ the following error bound holds uniformly for real $s$.
$$
\mathbb E_H\cos(s\gamma/H)=\operatorname{sinc}(s)+
\frac{\operatorname{sinc}(s)-\operatorname{Si}(s)/s}{L_H}
+O\!\left(\frac{1+|s|}{H}\right).
$$
In the Riemann–von Mangoldt count, subtract $x(\log(x/(2\pi))-1)/(2\pi)$, extended by zero at $x=0$. The remainder is $O(\log(2+x))$. Integration by parts against $\cos(sx/H)$ costs $O((1+|s|)\log(2+H))$ in the unnormalized sum. With $u=x/H$, the smooth integral uses $\int_0^1\cos(su)\log u\,du=-\operatorname{Si}(s)/s$. Dividing by $N(H)=HL_H/(2\pi)+O(\log H)$ gives the expansion. [Zero-count discrepancy](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp)

`ARGUED` As $H\to\infty$ and $\ell\to0$, the junction distance squared tends to $0$ if $Hd\to0$, to $2-2\operatorname{sinc}(c)$ if $Hd\to c\in(0,\infty)$, and to $2$ if $Hd\to\infty$. In the last regime $s/H=d\to0$, so the error still vanishes. For $s\to0$, integrating $u^2$ against the same count and expanding the cosine yields $D_H(d)=s^2[1/3+2/(9L_H)+O(H^{-1}+s^2)]$. In the rational native family above, $d\sim8gK/n^2$. Hence a cutoff with $H/n^2\to\tau>0$ gives $D_H(d)\to2-2\operatorname{sinc}(8gK\tau)$.

Here the main sinc profile comes from the zero count at a lag approaching zero. The nearby [prime-power detuning calculation](#square-ou-native-prime-detuning) instead centers the frequency window at a nonzero prime-power lag.

`ARGUED` The order of the two limits matters for unequal legs. Shrinking them at fixed $H$ first gives zero. At each fixed unequal pair, taking $H\to\infty$ first gives $2$ by the fixed-frequency Landau estimate on the book's classical critical line, and the subsequent shrinking limit is still $2$.

`CERT` For a finite-height check, at $H=300$ and $s=\pi$, the $138$ positive ordinates give $2.39940<D_H(\pi/H)<2.39941$ by $128$-bit interval evaluation. [Fixed-frequency Landau estimate](ch03-s04-s06-periodic-probes-and-rotation-axes.md#periodic-ou-projective-periodic-harmonics) · [Frozen classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis)

### How much gain detuning resolves the prime in the junction signal? {#square-ou-native-prime-detuning}

`MODEL` Keep the [two native junctions separated by $v=\log13$](#square-ou-native-prime-thirteen). Suppose the actual gain is equally likely to be $1+s/(Hv)$ or $1-s/(Hv)$, independently of the selected ordinate. Both gains are positive for $H>|s|/v$. Their average converts the cosine of the spectral phase difference into $\cos(v\gamma)\cos(s\gamma/H)$. Here $s$ is adjustable, and a frequency shift of $s/H$ corresponds to a relative gain shift of $s/(Hv)$.

`ARGUED` For uniform sampling through $H$, let $M_H(s)$ denote the mean squared junction phase distance after averaging both gains. Put $a=\log13/(2\pi\sqrt{13})$. Then
$$
M_H(s)=2+\frac{2aH}{N(H)}\frac{\sin s}{s}
+O\!\left(\frac{1+|s|}{H}\right)
$$
with the ratio set to one at $s=0$. Indeed the fixed-lag Landau sum through $U$ is $-aU+O(\log(2+U))$. Multiply its counting measure, with cosine weights, by $\cos(sU/H)$ and integrate by parts. The linear term integrates to $-aH\sin(s)/s$. The endpoint error is $O(\log(2+H))$ and the derivative of the multiplier has total absolute integral at most $|s|$. Division by $N(H)$ gives the estimate. The first zero of the leading prime term is at $s=\pi$, and its sign reverses on $(\pi,2\pi)$.

`MODEL` A window taper changes the response. Give each positive occurrence through $H$ weight proportional to $w(\gamma/H)=2(1-\gamma/H)$ and write $N_w(H)=\sum_{0<\gamma\le H}w(\gamma/H)$.

`ARGUED` Since $N_w(H)=(2/H)\int_0^H N(u)\,du$, the positive-zero count gives $N_w(H)\sim N(H)$. The corresponding mean $M_{w,H}$ satisfies
$$
\frac{N_w(H)}{2aH}(M_{w,H}(s)-2)
=\frac{2(1-\cos s)}{s^2}+O\!\left(\frac{(1+|s|)\log(2+H)}H\right).
$$
The leading function equals $\int_0^1 2(1-u)\cos(su)\,du$, with value one at zero. The multiplier $w(u)\cos(su)$ has total variation at most $2+2|s|$, so the same fixed-center remainder applies. The leading term stays nonnegative and first vanishes at $2\pi$. At either window’s zero, the error bounds still permit a finite-height residual.

### Which clock lags can rational spinors realize at fixed gain? {#square-ou-rational-clock-ratios}

`ARGUED` Keep the [two half-turn conjugation routes](#square-ou-native-prime-thirteen) on the locus $wz=xy$. Fix unit gain and $K=1$, and take a rational $Q>1$. A rational unit spinor realizes the lag $\log Q$ with first-leg overlaps $0<a<b<1$ exactly when the following test has a solution. Put $c=(Q-1)/(Q+1)$. There must be a positive rational $X$ such that $1+X^2$ and $X^2+c^2$ are rational squares and $X^2\ne c$.

To see this, set $(U,u)=(w+z,y-x)$ and $(V,v)=(w-z,x+y)$. The unit norm and $wz=xy$ put both coordinate pairs on the rational unit circle. The first-leg overlaps are $a=UV-uv$ and $b=UV+uv$, so $UV>0$ and $uv>0$. Their absolute slopes $X=|u/U|$ and $Y=|v/V|$ satisfy $XY=c$. The two circle equations give $1+X^2=1/U^2$ and $X^2+c^2=X^2/V^2$. Equal slopes would give the two circle vectors dot product $b=1$, whereas both legs have positive length.

Conversely, put $Y=c/X$. The square conditions make both unit vectors $(U,u)=(1,X)/\sqrt{1+X^2}$ and $(V,v)=(1,Y)/\sqrt{1+Y^2}$ rational. Set
$$
(w,x,y,z)=\tfrac12(U+V,\ v-u,\ v+u,\ U-V).
$$
Expansion gives unit norm and $wz=xy$. Since $XY=c<1$ and $X\ne Y$, the overlaps satisfy $0<a<b<1$, and their ratio is $(1+c)/(1-c)=Q$. Both native gate orders still reach the same endpoint, and their total clock times agree with the direct arc.

`CERT` The three preparations give the following exact rational overlaps.

| $Q$ | $X$ | $Y$ | $a$ | $b$ |
|---:|---:|---:|---:|---:|
| $13$ | $8/15$ | $45/28$ | $60/901$ | $780/901$ |
| $16$ | $56/33$ | $495/952$ | $3696/69745$ | $59136/69745$ |
| $23$ | $105/208$ | $572/315$ | $5460/152149$ | $125580/152149$ |

The three preparations use the same spectral clock and give three distinct lags. The Landau arithmetic weight in the zero cosine sum is $\Lambda(Q)/\sqrt Q$. The lag $\log16$ gives the prime-power weight $(\log2)/4$, whereas $\log23$ gives $(\log23)/\sqrt{23}$.

`ARGUED` Can the same rational preparations give lags $\log2$ or $\log3$ at unit gain? Both are excluded on $wz=xy$. The square test for $Q=2$ has $c=1/3$, and for $Q=3$ it has $c=1/2$. Write $c=1/d$, so $d$ is respectively $3$ or $2$. If a positive rational slope $X$ met the test, $u=dX$ would make $u^2+1$ and $u^2+d^2$ rational squares. It would yield the rational point
$$
(x,y)=(u^2,u\sqrt{u^2+1}\sqrt{u^2+d^2}),\qquad y^2=x(x+1)(x+d^2).
$$
`CERT` Both curves have rank zero and torsion order eight in Cremona’s tables. For $d=3$ substitute $x=v-3$ to obtain $y^2=v^3+v^2-24v+36$, curve [48a3](https://github.com/JohnCremona/ecdata/blob/6fedd3ab463a70e52061ebc0b04832ad19fd2e01/allcurves/allcurves.00000-09999#L115). For $d=2$, the substitution $x=v-2$ gives $y^2=v^3-v^2-4v+4$, curve [24a1](https://github.com/JohnCremona/ecdata/blob/6fedd3ab463a70e52061ebc0b04832ad19fd2e01/allcurves/allcurves.00000-09999#L35). In the original coordinates the point at infinity and
$$
(0,0),\quad(-1,0),\quad(-d^2,0),\quad(d,\pm d(d+1)),\quad(-d,\pm d(d-1))
$$
already account for all eight rational points. Their only positive $x$ is $d$, whereas $u^2$ would be a positive rational square. Neither $2$ nor $3$ is such a square. The obstruction concerns exact lags for rational initial spinors at fixed unit gain. Changing the gain, as in the shrinking-arc construction above, changes that arithmetic condition.

`ARGUED` A 2-isogeny descent gives an independent check of the two table entries. The square conditions above are Euler’s concordant forms with $(M,N)=(1,4),(1,9)$. For $C:y^2=x(x^2+Ax+B)$ the isogenous curve is $C':y^2=x(x^2-2Ax+A^2-4B)$. The descent map sends a nonzero abscissa to its rational square class, the point at infinity to $[1]$, and $(0,0)$ to $[B]$. Its image $I(C)$ satisfies $2^{\mathrm{rank}\,C(\mathbb Q)}=|I(C)|\,|I(C')|/4$. Each class has a signed squarefree representative $D\mid B$. Its covering requires coprime integers $m,e$ with $n^2=Dm^4+Am^2e^2+(B/D)e^4$. [Ono on concordant forms](https://doi.org/10.4064/aa-78-2-101-123) · [Cremona on 2-isogeny descent, §2](https://johncremona.github.io/papers/d2.pdf#page=3)

`ARGUED` On each original curve $B=d^2$, and the abscissas $-1,d$ generate all four possible classes $[\pm1],[\pm d]$. For $d=2$ the isogenous curve is $y^2=x(x-1)(x-9)$. Its real points have nonnegative abscissa, leaving only $D=3$ to test. This class requires $n^2=3m^4-10m^2e^2+3e^4$. If $3\mid me$, the right side is $3$ modulo $9$. If $3\nmid me$, it is $2$ modulo $3$. For $d=3$ the substitution $x=4t,\ y=8s$ takes the isogenous curve $y^2=x(x-4)(x-16)$ to $s^2=t(t-1)(t-4)$. The only remaining class $D=2$ requires $n^2=2m^4-5m^2e^2+2e^4$. The possible residues on the right modulo $8$ are $2,6,7$. Both tests rule out a square. Each dual image therefore has order one, giving rank zero for both original curves.

`CERT` Both curves have good reduction at $5$ and $7$. For each $d$ and each $p=5,7$, counting square roots at $x=0,\ldots,p-1$ and adding the point at infinity gives $\#E_d(\mathbb F_p)=8$.

`ARGUED` Prime-to-$p$ torsion injects under good reduction. The two counts together bound the rational torsion order by a divisor of eight, and the eight displayed points attain the bound. The geometric ratio is $Q=b/a$. Changing the spectral gain to $g$ preserves $Q$ and reports the lag $g\log Q$. For example, the same $Q=16$ preparation reports $\log2$ at $g=1/4$.

### Which rational lag ratios admit a nondegenerate preparation? {#square-ou-rational-lag-rank}

`ARGUED` Fix a rational $Q>1$ and unit gain on the two native conjugation routes with $wz=xy$. Put $c=(Q-1)/(Q+1)$ and $E_c:y^2=x(x+1)(x+c^2)$. A rational preparation with positive leg lengths realizes $\log Q$ exactly if and only if $E_c$ has positive rank over $\mathbb Q$. In that case infinitely many unordered slope pairs give the lag.

The [square test for the two junctions](#square-ou-rational-clock-ratios) sends a qualifying slope $X$ to the point $(X^2,X\sqrt{X^2+1}\sqrt{X^2+c^2})$. A rational point $P$ on $E_c$ with finite abscissa $x$ is twice a rational point exactly when $x,x+1,x+c^2$ are all rational squares. In particular the point from the slope is a rational double. This is the [halving criterion of Bekker and Zarhin, Theorem 2.1](https://arxiv.org/abs/1702.02255).

For positive $x$, the tangent formula gives
$$
x(2P)=\frac{(x^2-c^2)^2}{4x(x+1)(x+c^2)}.
$$
The point $(c,c(1+c))$ thus doubles to $(0,0)$ and has order four. The three rational roots also give full rational $2$-torsion. By [Mazur’s rational torsion classification](https://doi.org/10.1007/BF02684339) the torsion subgroup is consequently $C_2\times C_4$ or $C_2\times C_8$, where $C_j$ denotes a cyclic group of order $j$. If a rational double $P$ is torsion, its rational half is torsion as well, so $P$ has order at most four. At positive $x$ it has no order two. It must then have order four, and the finite nonnegative $x(2P)$ must be the only nonnegative root, zero. The tangent formula forces $x=c$. The square test excludes this value because it gives an equal-slope pair with a collapsed leg. A nondegenerate preparation therefore gives a point of infinite order.

Conversely, take a rational point $R$ of infinite order. For $n=1,2,\ldots$, each $2nR$ satisfies the three square conditions and has infinite order. Its abscissa is positive, since zero gives a point of order two, and it differs from $c$, where both points have order four. Its positive square root is an admissible slope $X$. At most two curve points share an abscissa, and swapping $X$ and $c/X$ identifies at most two slopes. Thus infinitely many distinct preparations remain even after forgetting that ordering.

`ARGUED` How much freedom remains in the endpoint clock when a rational $Q$ is realizable? Let $a,b$ be the leg cosines and write $T=-\log(ab)$ for the total endpoint clock time. Choose an infinite-order rational point $R$ on $E_c$ and prepare the consecutive even multiples $2R,4R,\ldots,2NR$. Their endpoint times are dense in $[\log Q,\infty)$. More precisely, the fraction in any fixed time interval tends to the mass of that interval for the density below.

The real identity component is a circle group. The point $2R$ lies in it and has infinite order, so its consecutive multiples become uniformly distributed with respect to the circle’s normalized invariant measure. The finite points on this component have $x\ge0$. On the two sheets $y=\pm\sqrt{x(x+1)(x+c^2)}$ the invariant length is $|dx/(2y)|$. Consequently the abscissa has limiting density $1/[I_c\sqrt{x(x+1)(x+c^2)}]$ for $x>0$, where $I_c$ is the integral of $1/\sqrt{x(x+1)(x+c^2)}$ over the positive half-line. For the circle group description see [Husemöller, *Elliptic Curves*, Chapter 1](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Husemoller.pdf#page=43).

Set $v=\log(x/c)$. The density in $v$ is $1/[I_c\sqrt{1+c^2+2c\cosh v}]$. The total time satisfies $(1-c^2)e^T=1+c^2+2c\cosh v$. Summing the contributions at $v$ and $-v$ gives the following density for $T>\log Q$.
$$
\frac{2\sqrt D}{I_c\sqrt{(D-(1+c)^2)(D-(1-c)^2)}},
\qquad D=(1-c^2)e^T.
$$
It is positive throughout this interval. In the limiting distribution the fraction within $\eta$ of the lower boundary is asymptotic to $2\sqrt\eta/(I_c\sqrt c)$ as $\eta\downarrow0$. The fraction above $L$ is asymptotic to $4e^{-L/2}/(I_c\sqrt{1-c^2})$ as $L\to\infty$. These fractions describe the specified deterministic sequence of rational preparations, taking the catalogue length $N$ to infinity first. Every preparation preserves the same junction lag and the same relative phase on each common zero draw.

`MODEL` On the unit round sphere, close each right route by the reversed direct short arc. Suppose the instrument measures the magnitude $E$ of the Levi-Civita rotation in the plane tangent to its great two-sphere.

`ARGUED` For the same rational sequence, with leg cosines $a,b$, the [spherical excess formula](appendix-a-two-shape-tangent-clocks.md#ou-shape-isotropic-speed-transport) gives $\tan(E/2)=\sqrt{(1-a)(1-b)/[(1+a)(1+b)]}$. Writing $v=\log Q$, $a=e^{-(T+v)/2}$ and $b=e^{-(T-v)/2}$ therefore gives
$$
\cos E=\frac{a+b}{1+ab}=\frac{\cosh(v/2)}{\cosh(T/2)}.
$$
At a prescribed lag and total clock time both leg orders yield the same unsigned angle. A transported oriented frame can also record the rotation axis and sense.

For the consecutive even multiples above, the unsigned angles are dense between zero and $\pi/2$, and every preparation has $0<E<\pi/2$. More precisely, in their limiting distribution,
$$
\Pr(E<e)\sim\frac{2e}{I_c c},\qquad
\Pr(E>\pi/2-e)\sim\frac{2e}{I_c}\qquad(e\downarrow0).
$$
At the lower end $E^2\sim c(T-v)$ since $\tanh(v/2)=c$. At the upper end $\pi/2-E\sim 2\cosh(v/2)e^{-T/2}$. Substitution in the two clock proportions gives the displayed constants. Thus equal, small angle windows at the two ends collect limiting proportions in the ratio $1/c$ while the junction lag stays fixed.

`ARGUED` The exact exclusions for $Q_0=2,3$ leave a question for a finite-height experiment. Can rational preparations approach the corresponding prime reading while the gain stays at one? Take the rational circle slope $X=3/4$ and set $Y_*=(Q_0-1)/[X(Q_0+1)]$, which gives $4/9$ and $2/3$ respectively. The half-angle parameter $t_*=Y_*/(1+\sqrt{1+Y_*^2})$ is $(\sqrt{97}-9)/4$ or $(\sqrt{13}-3)/2$. For its positive continued-fraction convergents $p_j/q_j=t_j$, put
$$
Y_j=\frac{2t_j}{1-t_j^2},\qquad r_j=\frac{1+XY_j}{1-XY_j},\qquad e_j=\log r_j-\log Q_0.
$$
The unit circle coordinates for $Y_j$ are rational. For sufficiently large $j$, both native legs have positive length since $Y_j\to Y_*\ne X$ and $XY_*<1$. The lag is exactly $\log r_j$. The smooth map from $t$ to log lag has bounded derivative near $t_*$, so $0<|e_j|=O(q_j^{-2})$. In particular $r_j$ lies strictly between consecutive integers for all sufficiently large $j$.

Normalize the mean squared phase distance $M_j(H)$ over positive zeros through $H$ by $D_j(H)=\pi N(H)(M_j(H)-2)/H$. For each of these fixed preparations, the Landau coefficient is zero. For each fixed cutoff, the finite sum is continuous in the lag. With $W=(\log Q_0)/\sqrt{Q_0}$ this gives
$$
\lim_{j\to\infty}\lim_{H\to\infty}D_j(H)=0,\qquad
\lim_{H\to\infty}\lim_{j\to\infty}D_j(H)=W .
$$
More quantitatively, multiply the fixed-frequency Landau sum at $Q_0$ by the phase factor $e^{ie_j u}$ using partial summation, then take the real part. This gives $D_j(H)=W\operatorname{sinc}(He_j)+O_{Q_0}((1+H|e_j|)\log(2+H)/H)$, with $\operatorname{sinc}(0)=1$. If $H,q_j\to\infty$ with $H/q_j^2\to0$, the observed normalized coefficient tends to $W$. This approximation varies only the rational initial spinor.

`MODEL` What extra reading distinguishes two preparations with the same $Q$? Their junction phase difference is $e^{i\Gamma\log Q}$ on every common zero draw. Record also the absolute, calibrated endpoint time $T=-\log(ab)$.

`ARGUED` In terms of the absolute circle slopes and $h=|\log(X/Y)|$, one obtains
$$
T=\log\frac{1+c^2+2c\cosh h}{1-c^2},\qquad
\{X,Y\}=\{\sqrt c\,e^{h/2},\,\sqrt c\,e^{-h/2}\}.
$$
Indeed $a=(1-c)/\sqrt{(1+X^2)(1+Y^2)}$ and $b=Qa$, while $XY=c$ gives $X^2+Y^2=2c\cosh h$. Thus $Q,T$ recover the unordered pair of absolute slopes. They also give the two first-leg times $(T+\log Q)/2$ and $(T-\log Q)/2$. Signs of the spinor coordinates need separate observations.

The lower boundary $T_0=\log Q$ corresponds to equal slopes and a zero-length leg. Above it, $h$ is the inverse hyperbolic cosine of $((1-c^2)e^T-1-c^2)/(2c)$. If the measured endpoint time has a bounded error, intersect its interval with $T>T_0$ and apply this increasing inverse. If the upper endpoint is at most $T_0$, there is no compatible positive-length route. Otherwise this gives the compatible interval of slope imbalances for real preparations. For rational preparations one must additionally apply the square conditions above. Near the boundary, $T-T_0=\log(1+2c(\cosh h-1)/(1+c)^2)$, so $h\sim(1+c)\sqrt{(T-T_0)/c}$. A clock uncertainty of order $\varepsilon$ just above $T_0$ can therefore leave a slope imbalance of order $\sqrt\varepsilon$ unresolved.

How many projective spinors can share these two clock readings? Fix the ordered overlaps $0<a<b<1$ recovered from $Q$ and $T$. On the locus $wz=xy$, the direct overlap is $ab$. Inverting the four signed sums $1,a,b,ab$ of squared coordinates gives
$$
(w^2,x^2,y^2,z^2)=\tfrac14\big((1+a)(1+b),(1+a)(1-b),(1-a)(1+b),(1-a)(1-b)\big).
$$
All four entries are positive. Choose the overall sign so that $w>0$. Then the signs of $x,y$ are free and their product fixes the sign of $z$. The resulting four projective spinors are exactly the positive-coordinate preparation and its conjugates by $i,j,k$. This describes real preparations for the given clocks and, when the rational square test succeeds, all four are rational.

A calibrated Hopf measurement of the initial body axis $i$ separates these four choices. For the positive-coordinate representative, $H(p)=pi\bar p=(a,B,-C)$ in the $(i,j,k)$ frame, where $B=2(xy+wz)=\sqrt{1-a^2}\sqrt{1-b^2}$ and $C=2(wy-xz)=b\sqrt{1-a^2}$. The other choices complete the rectangle $(a,\pm B,\pm C)$. Thus one measured direction vector, together with the clocks, determines the initial spinor up to its overall sign. The frame and the body axis must be recorded with the preparation.

Even a scalar projection of the Hopf vector can resolve the four choices. For a unit probe direction $n$, put $U=|n_j|B$ and $V=|n_k|C$. The four readings, after subtracting $n_i a$, are $\pm U\pm V$. Their smallest separation is $2\min(U,V,|U-V|)$. If $U\ge V$, a half-separation $d$ requires $V\ge d$ and $U\ge2d$, hence $1\ge (U/B)^2+(V/C)^2\ge d^2(4/B^2+1/C^2)$. Setting $U=2V=2d$ attains the bound. Swapping the roles covers $V\ge U$. The best scalar probe has separation
$$
2\max\left\{\frac{1}{\sqrt{4/B^2+1/C^2}},\,\frac{1}{\sqrt{1/B^2+4/C^2}}\right\}.
$$
With the clocks given exactly and scalar error at most $\varepsilon$, the four candidates are distinguishable in the worst case precisely when this separation exceeds $2\varepsilon$.

### Which native readings distinguish the four spinors? {#square-ou-four-clock-branches-native-readouts}

`MODEL` Suppose the ordered clock overlaps $0<a<b<1$ are known exactly. The four Hopf vectors above are $(a,\pm B,\pm C)$. The ray comparison implemented in §38.18 returns $(1+H(q)\cdot H(r))/2$. If the reference $r$ must be prepared from $1$ by a word in the 64 gates, it is a Hurwitz unit. Its conjugation permutes the six signed coordinate axes. A single such reference therefore detects at most one of the two signs. Addresses $11$ and $2$ applied separately to $1$ give reference directions $+j$ and $+k$, respectively. The two ray readings determine both signs even when $B=C$. The sharp condition on the absolute error of each reading is $\varepsilon<\min(B,C)/2$. Equality allows two error intervals to meet. [§38.18 quaternion and ray-kernel implementation](https://github.com/the-omega-institute/trureturing-books/blob/00e5dc897eccde0c18ccdc234f680cee24283632/books/quantum-geometry/viz/taiji-clifford-hopf-hexagram-fractran-sandbox/main.js)

For a body diagonal $\ell/\sqrt3$ with $\ell_i=\pm1$, the four scalar projections have smallest gap $2\min(B,C,|B-C|)/\sqrt3$. Such a projection can be synthesized from the labeled return readings $b_{\ell r}$ below. The two right triples $r=(+++),(+--)$ sum to $2i$, so the normalized projection is $(4(b_{\ell,+++}+b_{\ell,+--})-5)/\sqrt3$. Multiple copies or settings enter this synthesis. Two diagonals with transverse signs $(+,+)$ and $(+,-)$ give a smallest joint gap of $2\min(B,C)/\sqrt3$ in the maximum norm, including at $B=C$. The collision in a single diagonal occurs at $b=1/\sqrt2$. Real preparations allow that value. Rational unit spinors have rational $b$ and can approach it by varying their two rational circle factors.

`ARGUED` One elementary address also suffices if the instrument reads the signed return of the full spinor, $b_{\ell r}=(1+\langle q,g_{\ell r}q\rangle)/2=(5+\ell^\mathsf{T}O_q r)/8$. This observation uses a calibrated lift of the return overlap. Put $A=\sqrt{1-a^2}$, $D=\sqrt{1-b^2}$, so $B=AD$ and $C=bA$. The four choices give $O_q=R_i(\sigma\arccos b)R_j(\tau\arccos a)$ for $\sigma,\tau\in\{-1,1\}$. In $\ell^\mathsf{T}O_qr$ the coefficients of $\tau,\sigma,\sigma\tau$ are
$$
A(\ell_i r_k-b\ell_k r_i),\qquad
D(\ell_k r_j-a\ell_j r_k),\qquad AD\ell_j r_i .
$$
Their magnitudes, divided by $B$, are $u^{\pm1},v^{\pm1},1$, with $u=\sqrt{(1+b)/(1-b)}>v=\sqrt{(1+a)/(1-a)}>1$. Any change of branch reverses exactly two character signs. The smallest gap of the four return readings equals $B/4$ times the minimum separation of the three normalized magnitudes. All 64 addresses consequently work, including at $B=C$. [Labeled return readings](#square-ou-native-return-tomography)

The largest one-address gap at these clocks is
$$
G=\frac B4\min\bigl(v-1,\max(u-v,1-u^{-1})\bigr).
$$
The choices $(u,v,1)$ and $(u^{-1},v,1)$ give normalized gaps $\min(u-v,v-1)$ and $\min(1-u^{-1},v-1)$. The other two choices have gap at most $1-v^{-1}$, smaller than the second of these gaps. For $\ell=(+++)$ the first two choices are realized at $r=(++-)$ and $(+-+)$, addresses $2310$ and $2730$. Selecting the better of those two thus tolerates exactly $\varepsilon<G/2$ in the worst case. There is no positive tolerance uniform over the entire clock range since $v\to1$ as $a\downarrow0$. In the rational $Q=13$ example, $B=405449/811801$, $C=701220/811801$. Both addresses attain $G=13981/1623602$.

### Which clock-compatible preparations share a Hopf direction? {#square-ou-both-clock-branches-axis-readouts}

`ARGUED` Fix the two ordered signed overlaps $0<a<b<1$ along the native route through $C_i q$ from $q$ to $C_k q$. Write $d=w^2-x^2-y^2+z^2$ for the signed direct overlap. For a unit quaternion, expansion gives $d-ab=4(wz-xy)(wz+xy)$. For these acute arcs, the junction tangents are orthogonal exactly when $d=ab$, which also gives equality of the direct and two-leg logarithmic clocks. There are two branches, $wz=xy$ and $wz=-xy$. Both branches have the four squared coordinates calculated above. Choose $w>0$ and set $s=\operatorname{sgn}x$ and $t=\operatorname{sgn}y$. On the branch $wz=\delta xy$, the sign of $z$ is $\delta st$. The eight sign choices give eight real projective spinors. If all four coordinate magnitudes are rational, all eight preparations are rational as well.

Use the Hamilton convention $ij=k$ and express the rotated body axes $H_i(q)=qi\bar q$ and $H_j(q)=qj\bar q$ in the same spatial frame. Put $A=\sqrt{1-a^2}$ and $D=\sqrt{1-b^2}$. Multiplication gives $(H_i)_j=2(xy+wz)$, $(H_i)_k=2(xz-wy)$ and $(H_j)_k=2(yz+wx)$. Substituting the coordinate magnitudes yields
$$
\begin{array}{c|c|c}
\delta & H_i(q) & H_j(q)\\ \hline
+1 & (a,stAD,-tbA) & (0,b,sD)\\
-1 & (a,0,-tA) & (stAD,b,saD)
\end{array}
$$
The four directions on the positive branch form the rectangle above. The four preparations on the negative branch give two new directions, each compatible with both signs of $s$. Observing the body axis $i$ therefore reveals six spatial directions in all.

`MODEL` Measure the signed components of both rotated body axes along the oriented laboratory axis $k$. The magnitude of $(H_i)_k$ is either $bA$ or $A$, which identifies the branch, and its sign gives $-t$. The sign of $(H_j)_k$ gives $s$. For the rational $Q=13$ preparation above, $(a,b,A,D)=(60,780,899,451)/901$. Reversing the sign of $z$ alone switches rows. Using the calibrated signed return on a fresh copy for each labeled native address, the reconstruction below gives these components as $8\,\operatorname{mean}_{\ell,r} b_{\ell r}\ell_k r_i$ and $8\,\operatorname{mean}_{\ell,r} b_{\ell r}\ell_k r_j$, respectively. The clocks supply the overlaps, the spatial projections use the specified axes and frame, and a physical measurement requires a calibrated detector response to direction and sign.

`ARGUED` If both component readings have error at most $\varepsilon$ and the clocks $a,b$ are exact, how accurately do the detectors have to be calibrated? The sharp threshold for recovering all eight preparations is
$$
r_*=\sqrt{1-b^2}\min\{a,(1-a)/2\}.
$$
Every reading with $\varepsilon<r_*$ determines one preparation. At $\varepsilon=r_*$ a reading can fit two. This error is measured on each reconstructed component in the chosen laboratory frame.

On the two branches the absolute second component is respectively $D$ and $aD$. Its magnitude gives the branch when $\varepsilon<(1-a)D/2$. Its sign gives $s$ when $\varepsilon<aD$, and the first component gives $-t$ since its magnitude is at least $bA>aD$. For sharpness, the closest two centres on a single branch have $\ell^\infty$ separation $2aD$, attained by reversing $s$ on the negative branch at fixed $t$. Across the two branches, matching both signs gives coordinate gaps $(1-b)A$ and $(1-a)D$. The latter is larger since $a<b$, and every choice of signs has at least that separation in its second component. The midpoint of a closest pair is consistent with both candidates at half their separation. The limiting ambiguity switches at $a=1/3$ from a sign on the negative branch to the choice of branch.

`CERT` For $Q=13$ the threshold is $27060/811801$ per component.

`ARGUED` For a device that reconstructs components from the 64 labeled returns, a uniform bound $\delta$ on each return gives the sufficient component bound $8\delta$ by the signed averages above.

`MODEL` Suppose each of the 64 measured returns has its own unknown additive error $|e_{\ell r}|\le\delta$. Allow every error vector in this box, and retain just the two reconstructed components. Their errors are $u=8\,\mathrm{mean}(\chi_1 e)$ and $v=8\,\mathrm{mean}(\chi_2 e)$, with $\chi_1=\ell_k r_i$, $\chi_2=\ell_k r_j$ and equal weights on addresses.

`ARGUED` Each joint sign of $(\chi_1,\chi_2)$ occurs at 16 addresses. Consequently $|u+v|$ and $|u-v|$ are both at most $8\delta$, giving $|u|+|v|\le8\delta$. Conversely, every point of that diamond is attained by $e_{\ell r}=(\chi_1 u+\chi_2 v)/8$, since the two sign functions are orthogonal. For exact clocks the resulting sharp threshold on the error per return is
$$
\delta_*=\frac1{16}\min\{2aD,\,(1-b)A+(1-a)D\}.
$$
On a single branch the smallest $\ell^1$ distance between centres is $2aD$, attained by reversing the sign of the smaller second component. Across branches the smallest distance is the sum of the two magnitude differences, attained with matching coordinate signs. For $\delta<\delta_*$ the translated error sets are disjoint. At equality the midpoint of a closest pair belongs to both sets, and the construction above supplies compatible address errors for each preparation.

`CERT` For $Q=13$, the two-component threshold is $6765/1623602$ per return. Keeping the original labeled returns gives a threshold $29$ times as large for these same eight candidates. To reproduce it, use $(w,sx,ty,\epsilon stz)$ with $s,t,\epsilon\in\{\pm1\}$ and $(w,x,y,z)=(1271,341,1189,319)/1802$. For each of the $28$ pairs take the largest absolute difference of $(1+\langle q,g_{\ell r}q\rangle)/2$ over the $64$ addresses. Half the smallest of these maxima is $196185/1623602$.

`ARGUED` For the rational $Q=13$ clock, how many labeled measurements of the full spinor return are needed? Prepare a fresh copy at each of a fixed set $S$ of native addresses. Retain the signed-return reading $b_n$ in the normalization used above, with absolute error at most $\delta$ in each entry. For the eight candidates, the sharp threshold is
$$
\rho(S)=\tfrac12\min_{q\ne q'}\max_{n\in S}|b_n(q)-b_n(q')|.
$$
If $\delta<\rho(S)$, the error boxes of any two candidates are disjoint. At equality, the midpoint of a closest pair of reading vectors belongs to both boxes.

`CERT` At $Q=13$ every single address gives identical readings for at least two candidates. Two fixed addresses already distinguish all eight with exact readings. The table gives the largest threshold among sets of each size and one set attaining it.

| Number of addresses | Example $S$ | Largest $\rho(S)$ |
|---|---|---|
| $1$ | $\{1\}$ | $0$ |
| $2$ | $\{1,5\}$ | $13981/3247204$ |
| $3$ | $\{1,2,11\}$ | $2387/47753$ |
| $4$ | $\{2,5,7,13\}$ | $196185/1623602$ |

To reproduce the finite comparison, form the eight sign choices from the numerator $(1271,341,1189,319)$ over $1802$. For each address form its two sign vectors $\ell,r$ and calculate all eight values $(5+\ell^{\mathsf T}O_q r)/8$, with $O_q v=qv\bar q$. Take the 28 absolute pairwise differences in each row. The minimum of the column maxima over all 64 rows is $2(196185/1623602)$. At that target, mark a pair in a row when its difference reaches or exceeds the target. The 64 rows give eight distinct marked subsets. The largest unions of one, two, three and four subsets contain respectively $20,24,26,28$ pairs. Thus four fixed addresses attain the full catalogue's tolerance. The smaller thresholds in the table follow by taking the column maxima for each one-, two- and three-row choice in the same difference table.

`MODEL` On the same $Q=13$ preparations, let a native reading $b_n$ drive a clock and observe the real phase of a pair of zeros. Prepare the first positive zero ordinate $\gamma_1$ and its negative with equal weights. Classical RH gives real part $1/2$ for these nontrivial zeros. The detector uses gain $g=\pi/(2\gamma_1)$, takes $gb_n$ as its time difference, and reports the mean real phase $F_n=\cos(\pi b_n/2)$. The error bound in this model applies to the reported $F_n$. [Frozen critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis)

`ARGUED` The cosine is strictly decreasing over the entire reading range $0\le b_n\le1$, so exact identifiability is preserved. Under bounded additive error the tolerance depends on the 28 transformed pairwise differences.

`CERT` Addresses $\{6,15,21,39\}$ attain the full 64-address tolerance. With $u=1022491/1623602,\ v=1414861/1623602$ it is $[\cos(\pi u/2)-\cos(\pi v/2)]/2$, lying in $(0.1743733277,0.1743733278)$. The raw-optimal set $\{2,5,7,13\}$ gives a phase tolerance in $(0.1332816911,0.1332816912)$ on the same detector.

`CERT` For a finite check, take the rational endpoint readings of each pair from the preceding construction and enclose $\cos(\pi b_n/2)$ at both endpoints. For example, the alternating series in $\pi/4=4\arctan(1/5)-\arctan(1/239)$ enclose $\pi$ to $10^{-35}$. The degree 38 and degree 40 cosine polynomials then give lower and upper bounds. The resulting intervals separate all 49 distinct gaps, including zero. Marking pairs that reach the full catalogue's minimum separation gives 12 distinct marked subsets. One to four subsets cover at most $20,24,26,28$ pairs respectively. Four fixed addresses are therefore necessary to attain this phase tolerance.

### Which two addresses should one choose with an interval calibration for a shared gain? {#square-ou-native-common-gain-interval}

`MODEL` Use the first paired-zero phase detector with one unknown gain $g\in[g_0,g_1]$ shared by all selected addresses, and put $G=g_1/g_0$. Assume $g_0>0$ and $\gamma_1g_1\max b_n\le\pi$ so that the principal inverse cosine is single-valued on the measured phase interval. For the ideal $F_n=\cos(\gamma_1g b_n)$, the converted coordinate is $z_n=\log(\arccos(F_n)/\gamma_1)=\log b_n+\log g$. Bound the absolute error on each converted coordinate by $\varepsilon$. A proposed preparation must use one gain for all its addresses.

`ARGUED` For two candidate preparations $q,q'$, let $m,M$ be the minimum and maximum of $b_n(q)/b_n(q')$ over the selected addresses. Each prediction set is a segment in the all-ones direction. The log gain difference between competing explanations ranges over $[-\log G,\log G]$. If this difference can centre the two extreme log ratios at zero, their maximum residual is $\tfrac12\log(M/m)$. Otherwise the nearest gain difference is an endpoint. The minimum $\ell^\infty$ distance between the two segments is therefore $\max\{\tfrac12\log(M/m),\log(M/G),\log(1/(mG))\}$. Half the smallest distance over candidate pairs is the sharp error threshold. At equality the midpoint of two closest predictions fits both candidates.

`CERT` At $Q=13$ let $\rho_2(G)$ be the optimal threshold for two preselected addresses from the 64. Exact comparison of the preceding rational returns gives
$$
e^{4\rho_2(G)}=\max\{T,U/G^2\},\qquad T=\frac{838128739851}{800354804146},\qquad U=\frac{217554146329}{204707382916}.
$$
Addresses $\{1,6\}$ attain the bound for $1\le G\le\sqrt{U/T}$, and $\{3,22\}$ attain it for $G\ge\sqrt{U/T}$. The crossover is about $1.00740207$. In fact one can keep $\{3,22\}$ throughout. For these addresses the candidate pair numbered $0,2$ attains $A=T$ and $B=U$ simultaneously, and all other pairs have $A\ge T,\ B\ge U$. The crossover changes which constraint sets the precision. For the wider gain intervals the log difference of the latter two readings distinguishes all eight candidates, with a per-coordinate error threshold $\tfrac14\log T\approx0.0115291$.

`ARGUED` To verify the whole interval, tabulate $A=M/m,\ B=\max(M,1/m)^2$ for the 28 candidate pairs of each address choice. Every choice has at least one pair with both $A\le T$ and $B\le U$, giving the upper bound. The minimum $A$ for addresses $\{3,22\}$ is $T$, and the minimum $\max(A,B)$ for $\{1,6\}$ is $U$. Since $G\ge1$, we have $\max(A,B/G^2)\ge\max(A,B)/G^2$. The two exhibited choices give the required lower bounds.

`MODEL` Can multiplicative drift specific to each gate erase the distinction? Let the actual gain on address $n$ be $g h_n$ with $h_0\le h_n\le h_1$ and $h_0>0$. Put $J=h_1/h_0$. All values in this box are allowed independently across addresses. Take $\gamma_1g_1h_1\max b_n\le\pi$ and keep the absolute error bound $\varepsilon$ on each converted log coordinate.

`ARGUED` Every common-gain prediction segment now acquires the same box $[\log h_0,\log h_1]^S$. Its difference with itself is the centred box of radius $\log J$ in $\ell^\infty$. Thus two prediction sets originally at distance $d$ are now at distance $\max(0,d-\log J)$. To attain this distance, take an original closest pair and cancel as much of each coordinate difference as the box permits. For the optimal two addresses at $Q=13$, all eight candidates are uniformly identifiable exactly when $2\varepsilon+\log J<2\rho_2(G)$. Equality admits a common report, including exact log-coordinate readout at the critical gain ratio.

`CERT` For known common gain ($G=1$), the critical $J$ is $466427/452446$, about $1.03090$. For $G\ge\sqrt{U/T}$ it falls to $\sqrt T\approx1.02333$. At each critical ratio two preparations admit the same converted coordinates with zero readout error. For the wide-interval threshold the two candidate explanations can use different admissible common gains, each shared across its own addresses. These ratios concern relative gain variations among the measured addresses. The absolute accuracy of the common gain enters through $G$.

`MODEL` Return to the shared-gain model with $h_n=1$ at every measured address.

`ARGUED` On its principal phase interval, two complementary returns give $u_n=\arccos(F_n)/\gamma_1=g b_n$ and directly calibrate $g$. Choose a pair with all three left signs reversed and all three right signs fixed, such as addresses $1,30$. The bilinear terms have opposite signs at every unit spinor, giving $b_1+b_{30}=5/4$. Thus $\hat g=4(u_1+u_{30})/5$. If each measured $u$ has absolute error at most $\eta$, the worst possible gain error for this estimator is exactly $8\eta/5$, attained by errors of the same sign.

`ARGUED` Which two addresses support linear calibration for every preparation? With $M_n=\ell_n r_n^{\mathsf T}$ we have $8b_n-5=\langle M_n,O_q\rangle_F$. Suppose $\alpha b_n+\beta b_m$ is a nonzero constant in $q$. Averaging over the rotation group removes the matrix term because each rotation entry has zero mean. The identity $\int O_{ij}O_{kl}\,dO=\delta_{ik}\delta_{jl}/3$ then gives $\alpha M_n+\beta M_m=0$. The identity follows from row and column sign symmetry under coordinate half-turns, coordinate permutations and the unit norm of each row. The two sign matrices have equal norm. A nonzero constant therefore requires $M_m=-M_n$ and $\alpha=\beta\ne0$. This means reversing all three signs on exactly one side. Each address has two complementary partners, giving 64 unordered pairs.

`ARGUED` Complementary addresses belong to the same [pairing class](#square-ou-eight-native-address-pairings) and leave the same twofold ambiguities. Add an address from another class, for example $5$ alongside $1,30$. With exact readings one can now recover the gain and identify the eight candidates from the normalized returns at $1,5$. This three-address design provides a gain formula linear in the converted readings and valid throughout the unit spinor sphere.

`MODEL` How can an unknown phase be recovered without a prior upper bound on the gain? At one address write $\theta=\gamma_1g b_n\ge0$. On copies of the same comparison, measure $\cos(c\theta)$ at the three exact relative detector scales $c=1,\sqrt2,\sqrt3$. All three scales use the same pair of zeros.

`ARGUED` The three exact readings determine $\theta$ on the nonnegative real line. An alternative $\phi$ with identical readings satisfies $c(\theta-\sigma_c\phi)\in2\pi\mathbb Z$ at each scale, with $\sigma_c\in\{\pm1\}$. Two scales have the same sign, and their ratio is irrational, forcing $\theta-\sigma_c\phi=0$. Nonnegativity gives $\theta=\phi$. Any two positive cosine scales $c_1,c_2$ allow a collision on the full half-line. Take positive integers $k,l$ with $k/c_1>l/c_2$. Then $\theta=\pi(k/c_1+l/c_2)$ and $\phi=\pi(k/c_1-l/c_2)$ agree at both scales. Three exact readings at each of addresses $1,30,5$ thus unfold all three phases. The complementary-return formula then gives the common gain and identifies the preparation.

`ARGUED` With unbounded gain, even the full 64-address catalogue admits no fixed positive cosine-reading error that guarantees identification of all eight $Q=13$ preparations. Write their rational returns as $b_n=k_{n,q}/N$ with a common denominator $N$. For each integer $L>1$, place $(\{j\sqrt2\},\{j\sqrt3\})$ for $0\le j\le L^2$ in the $L^2$ squares of side $1/L$. Two in the same square give a positive integer $r$ such that both $r\sqrt2$ and $r\sqrt3$ are within $1/L$ of an integer. As $L\to\infty$ one can choose an unbounded sequence of such $r$. Use the same gain $g=2\pi Nr/\gamma_1$ for all candidates. Every first-scale reading equals one, and every phase at the other two scales is within $2\pi\max_{n,q}|k_{n,q}|/L$ of an integer multiple of $2\pi$. All three readouts on every candidate can therefore approach one simultaneously.

`MODEL` For adaptive discrimination, report the raw native return $b_n$ on a fresh identically prepared copy at each query. Its known absolute error bound is $\delta$. The instrument may choose the next address from previously observed returns. The [address-pairing criterion](#square-ou-eight-native-address-pairings) describes which pairs suffice for exact readings.

`CERT` At $Q=13$, three adaptive queries suffice for every $0\le\delta<\rho=196185/1623602$ and are necessary in the worst case over this range. Number the eight candidates from $0$ to $7$ in lexicographic order on $(h,s,t)$, taking $+1$ before $-1$ in each position, with $wz=hxy$.

`CERT` First query address $2$ and retain candidates whose predicted intervals contain the reading. The survivors lie within one of $\{0,6\},\{2,4\},\{1,3,5,7\}$. For either pair address $13$ separates its members. For the four-element set, query address $5$. Its survivors lie within $\{1,5\}$ or $\{3,7\}$, and address $7$ separates either pair.

`ARGUED` For the lower bound, form the maximal candidate sets whose range of predicted values at an address is strictly below $2\rho$. On the real line a common report for a set of closed error intervals exists exactly when the range of their centres is at most $2\delta$. Finiteness lets one take a single $\delta<\rho$ sufficiently close to $\rho$ that all these ambiguous sets admit common reports. For each of the 64 first addresses, at least one such set contains, for every possible second address, a pair with separation below $2\rho$ there. Hence no two-query strategy works throughout $\delta<\rho$. At $\delta=\rho$, take a pair attaining the full catalogue minimum distance. Answer each query with the midpoint of its two predictions. Both candidates then give the same transcript at every step.

### Which two native addresses distinguish the eight preparations? {#square-ou-eight-native-address-pairings}

`ARGUED` Fix $0<a<b<1$ and direct signed overlap $ab$. Write $q=(w,v)$ with $w>0$ and $v=(x,y,z)$. All eight preparations have the same coordinate magnitudes. The branch is the sign of $xyz$. For any native address $(\ell,r)$, let $J=\operatorname{diag}(\ell_i r_i,\ell_j r_j,\ell_k r_k)$ and $S=(\det J)J$. Then $J\ell=r$, $Jr=\ell$, and $S$ is a proper rotation. Conjugating the inverse rotation $O_q^{\mathsf T}$ by $S$ gives the rotation of $q'=(w,-Sv)$. Since $S$ differs from $J$ by an overall sign,
$$
O_{q'}=J O_q^{\mathsf T}J,\qquad
\ell^{\mathsf T}O_{q'}r=r^{\mathsf T}O_q^{\mathsf T}\ell=\ell^{\mathsf T}O_qr.
$$
Thus $q$ and $q'$ have the same signed return $(5+\ell^{\mathsf T}O_qr)/8$. The three diagonal entries of $-S$ have product $-1$, so $q'$ lies on the opposite branch. Applying the same transformation again gives $q$. Each address already distinguishes the four preparations on the positive branch. Consequently it takes exactly four values on the eight preparations, pairing each positive-branch state with its negative-branch partner.

Two addresses give the same pairing precisely when their matrices $J$ agree up to sign. Indeed $J$ and $-J$ give the same $S$. Different $S$ give different partners for every preparation because all three coordinates of $v$ are nonzero. Each of the four classes contains 16 addresses. To obtain any fixed $J$, choose one of eight left triples $\ell$ and set $r=J\ell$, and $-J$ supplies eight more. Two exact labeled returns distinguish all eight preparations precisely when the addresses belong to different classes. Of the $\binom{64}{2}=2016$ unordered pairs, $\binom42\,16^2=1536$ do so. The four distinct partners of a given preparation exhaust the opposite branch, so any two preparations on opposite branches agree at exactly 16 addresses, one entire class.

### How many wrong or missing native returns can a fixed address budget tolerate? {#square-ou-eight-native-return-error-budget}

`MODEL` Fix the signed clocks $0<a<b<1$ and direct overlap $ab$. Choose a list of $m$ distinct addresses in advance and retain their labels. At each setting a fresh copy supplies one calibrated signed return estimate. At address $h$ the calibrated return has four predicted levels $L_{h,1}<\cdots<L_{h,4}$. Encode each observed return by the index of its nearest level. With $g_h=\min_{1\le j<4}(L_{h,j+1}-L_{h,j})$, any absolute amplitude error strictly below $g_h/2$ preserves the symbol. At equality the midpoint is compatible with either of the closest levels, making the threshold sharp for decoding one reading. The four levels are already attained on the positive branch, so each $g_h$ is exactly the one-address gap computed above at the given $a,b$. Along $b=2a$ with $a$ tending to zero, the three normalized coefficient magnitudes approach one and the level gaps tend to zero. A binary detection event supplies a Bernoulli sample. Estimating a return probability from repeated shots at that address requires a separate sampling budget.

`ARGUED` Let $S$ be the selected addresses and $m_j$ the number in pairing class $j$ for $j=1,\ldots,4$. Measure Hamming distance by counting the labels at which two predicted symbols differ. Preparations on the same branch differ at all $m$ labels. Each pair on opposite branches agrees throughout precisely one class, and every class occurs as such a pairing. Thus the minimum distance between distinct preparations is
$$
d(S)=m-\max_j m_j,\qquad
\max_{|S|=m} d(S)=m-\lceil m/4\rceil=\lfloor 3m/4\rfloor .
$$
At least one class contains $\lceil m/4\rceil$ selected addresses or more. Selecting the four counts to differ by at most one attains the bound for every $0\le m\le64$, since each class has 16 addresses. For $m=0,1$ some preparations coincide in all measured symbols.

If up to $e$ symbols are missing at known positions and up to $t$ other symbols are replaced arbitrarily, all eight preparations can be recovered in every case exactly when $2t+e<d(S)$. Discard the erased positions and choose the candidate with the fewest disagreements. Erasures remove at most $e$ separating labels, and substitutions can account for at most $2t$ disagreements between two competing candidates. Conversely, erase $\min(e,d(S))$ differing labels of a closest pair. When $2t+e\ge d(S)$, the remaining differences split into two groups of size at most $t$. Taking one candidate's symbols on the first group and the other's on the second gives a received word compatible with both.

Four addresses, one per class, give distance three and correct one arbitrary wrong symbol or two erasures. Every schedule of three or fewer has distance at most two. All 64 addresses give distance 48, allowing $2t+e\le47$, including 23 substitutions alone or 47 erasures alone. These counts apply after quantization. An amplitude estimate crossing a decision boundary can cost one substituted symbol, and an address flagged as unreadable counts as an erasure.

### Can three junction readings calibrate a shared spectral gain? {#square-ou-three-prime-gain}

`MODEL` Use the [three rational preparations](#square-ou-rational-clock-ratios) with $Q=13,16,23$, holding their geometry fixed and applying the same positive spectral gain $g$ to each. Let $M_Q(H,g)$ be the mean squared phase distance between the two junctions on a single ordinate drawn uniformly, with multiplicity, from positive zeros through height $H$.

`ARGUED` For each fixed $g$, the [fixed-frequency Landau formula](ch03-s04-s06-periodic-probes-and-rotation-axes.md#periodic-ou-projective-periodic-harmonics) gives the normalized coefficient
$$
W_Q(g)=\lim_{H\to\infty}\frac{\pi N(H)}{H}\bigl(M_Q(H,g)-2\bigr)
=\frac{\Lambda(Q^g)}{\sqrt{Q^g}},
$$
where $\Lambda$ is extended by zero off positive integer prime powers. All three coefficients are positive exactly when $g$ is a positive integer.

If all three are positive, then $13^g,16^g,23^g$ are integers. Unique factorization makes $\log13,\log16,\log23$ linearly independent over the rationals. If $g$ were irrational, $1,g$ would also be independent over the rationals. The six exponentials theorem applied to these two sets would make at least one of the six exponentials of their pairwise products transcendental, while all six here are integers. Thus $g=m/n$ is a positive fraction in lowest terms. Writing $13^{m/n}=k$ gives $k^n=13^m$, and comparison of the powers of $13$ forces $n=1$. Conversely, every positive integer gain takes all three bases to integer prime powers. The classical input is stated in [Waldschmidt, Theorem 10](https://webusers.imj-prg.fr/~michel.waldschmidt/articles/pdf/SurveyTrdceEllipt2006.pdf).

At positive integer gain $m$, the ratio $W_{13}/W_{23}=(\log13/\log23)(23/13)^{m/2}$ increases strictly with $m$ and identifies the integer. Given this integer-gain promise, substituting the two exact finite-height mean corrections in the ratio gives an estimate of $m$ that rounds to the correct integer for all sufficiently large $H$.

`CERT` At the control gain $g=1/2$ only the $16$ channel has a positive coefficient, equal to $(\log2)/2$.

`ARGUED` These criteria compare limiting coefficients at a fixed gain. A finite-height mean also contains its truncation error.

`MODEL` Once an integer gain $m\ge1$ is calibrated, can the junctions tell which way the gain drifts? Measure the *complex* relative phase in each of the $Q=13,23$ preparations. Assume a deterministic gain $g_H=m+s/H$ and bounded unknown $s$. Set $z_Q=s\log Q$, $W_Q=(\log Q)Q^{-m/2}$, and form
$$
Z_Q=-\frac{2\pi}{H W_Q}\sum_{0<\gamma\le H}e^{i\gamma g_H\log Q}.
$$
`ARGUED` The [fixed-frequency Landau sum](ch03-s04-s06-periodic-probes-and-rotation-axes.md#periodic-ou-projective-periodic-harmonics) at $Q^m$ through height $U$ is $-W_QU/(2\pi)+O_{Q,m}(\log(2+U))$. Partial summation against $e^{iz_Q U/H}$ therefore gives
$$
Z_Q=F(z_Q)+O_{Q,m}\bigl((1+|z_Q|)\log(2+H)/H\bigr),\qquad
F(z)=\int_0^1e^{izu}\,du .
$$
The real part of $F$ is even. Its imaginary part retains the sign of $z$ wherever $F(z)\ne0$ and $z\ne0$. In fact $1+izF(z)=e^{iz}$ gives $z=2\Im F(z)/|F(z)|^2$ when $F(z)\ne0$, including at $z=0$.

A single channel loses its leading signal at each nonzero multiple of $2\pi$ in $z_Q$. The two channels have no common null because $\log13/\log23$ is irrational. On any fixed interval $|s|\le S$, compactness therefore bounds $\max_Q|F(s\log Q)|$ below by a positive constant. Choose the channel with larger $|Z_Q|$ and report $2\Im Z_Q/(|Z_Q|^2\log Q)$. For large $H$ the selected denominator stays bounded away from zero. The inversion gives $s$ with error $O_{S,m}(\log H/H)$ for exact zero sums.

`MODEL` For sampling in place of the full catalogue, take $n$ independent records per channel and multiply the sample phase mean by $-2\pi N(H)/(HW_Q)$.

`ARGUED` A unit phase has variance at most one, so the root mean square error of each complex input is $O_m(\log H/\sqrt n)$. If $n/(\log H)^2\to\infty$, both inputs converge in probability to the required values, and selection by their larger modulus consistently recovers the signed drift on each fixed bounded range.

`ARGUED` The bounded drift range matters when the two channels have finite precision. Put $\alpha=\log23/\log13$. There are infinitely many $k\ge1$ and integers $l$ with $|k\alpha-l|<1/k$ by rational approximation of an irrational number. At the two opposite drifts $s=\pm s_k$, with $s_k=2\pi k/\log13$, the $13$ channel vanishes for both signs. In the $23$ channel their limiting complex readings differ by
$$
2|\Im F(2\pi k\alpha)|=\frac{2(1-\cos(2\pi k\alpha))}{2\pi k\alpha}
<\frac{2\pi}{\alpha k^3}.
$$
Here $1-\cos(2\pi k\alpha)\le(2\pi(k\alpha-l))^2/2$. An instrument allowing absolute error $\pi/(\alpha k^3)$ on each complex input can give the midpoint of the two readings for either drift.

`CERT` For $k=9$, $l=11$, the actual separation in the $23$ channel is about $2.17449\times10^{-6}$.

`ARGUED` Thus any fixed positive error admits opposite signs that the two channels cannot distinguish over the whole real line.

This comparison also has a finite-height regime. The preceding partial summation bound controls the difference between each normalized catalogue sum and $F$ by $O_m((1+k)\log(2+H)/H)$ at both signs. Along the approximants above, if $k\to\infty$ and $k^4\log H/H\to0$, the two normalized catalogue vectors still differ by $O_m(k^{-3})$ in the maximum of the two channel distances. The two physical gains $m\pm s_k/H$ then remain positive.

### Can the same exact lag occur for infinitely many rational preparations? {#square-ou-rational-clock-doubling}

`ARGUED` Keep $c=(Q-1)/(Q+1)$ and a positive slope $X$ satisfying the [two-square test](#square-ou-rational-clock-ratios). Write $x=X^2$, $D=2X\sqrt{x+1}\sqrt{x+c^2}$ and form
$$
X'=\frac{|x^2-c^2|}{D}.
$$
For $x\ne c$ this gives another positive rational slope with both required squares, since
$$
(x^2-c^2)^2+D^2=(x^2+2x+c^2)^2,\qquad
(x^2-c^2)^2+c^2D^2=(x^2+2c^2x+c^2)^2 .
$$
The update is also the square root of the doubled point's first coordinate on $y^2=x(x+1)(x+c^2)$. The two displayed identities verify the square conditions directly.

Let $v_2$ denote the exponent of $2$ in a nonzero rational number, and assume $s=v_2(X)<\min(0,v_2(c))$. Then $\sqrt{x+1}$ and $\sqrt{x+c^2}$ both have valuation $s$. The numerator has valuation $4s$ because $4s<2v_2(c)$, while $v_2(D)=1+3s$. Thus $v_2(X')=s-1$. Iterating gives infinitely many distinct positive slopes, always with $X^2\ne c$. The companion $c/X$ has positive valuation, so interchanging the two slopes cannot identify two iterates. The overlaps are distinct as well. The smaller one obeys
$$
a^2=\frac{(1-c)^2}{1+c^2+X^2+c^2/X^2},\qquad b=Qa.
$$
Equal values of $a$ force the same unordered pair $\{X,c/X\}$. Each iterate therefore gives a different pair of positive leg angles at the same lag $\log Q$. The adjustable input is the rational preparation spinor. The two conjugation words and the clock gain stay fixed.

`CERT` Choosing the indicated order of the slopes from the preceding table gives the following updates.

| $Q$ | Initial $X$ | $v_2(X)$ | Next $X'$ |
|---:|---:|---:|---:|
| $13$ | $45/28$ | $-2$ | $405449/756840$ |
| $16$ | $495/952$ | $-3$ | $2575337119/4382217840$ |
| $23$ | $105/208$ | $-4$ | $13061332951/19937604960$ |

Here $v_2(c)$ is respectively $1,0,-2$, so all three rows generate infinite families. For the next preparation in the $Q=13$ row the overlaps are $43837145880/656830623601$ and $569882896440/656830623601$. Their ratio is exactly $13$.

## D.6.2 Reconstructing a spinor with labeled gates {#square-ou-native-return-tomography}

`ARGUED` What if the coordinate signs of two preparations have never been aligned? For each six-line address read $b_{\ell r}(q)=\kappa(q,g_{\ell r}q)$ on a fresh copy, retaining its label. Here $\ell,r\in\{\pm1\}^3$ are the two imaginary sign triples, and $O_q$ is the proper rotation of imaginary quaternions by conjugation with $q$. The overlap equals the dot product of the two unit quaternions $(1+\ell)/2$ and $q(1+r)\bar q/2$. Thus

$$
b_{\ell r}(q)=\frac{5+\ell^\mathsf{T}O_q r}{8},
\qquad O_q=8\,\operatorname{mean}_{\ell,r} b_{\ell r}(q)\,\ell r^\mathsf{T}.
$$

The inverse follows because each sign triple has mean zero and second moment $I$. It determines every unit spinor up to overall sign. Moreover, for $d=\arccos|q\cdot q'|$ the mean squared reading difference is $\|O_q-O_{q'}\|_{\rm F}^2/64=\sin^2(d)/8$. The first equality follows by taking the second moments again. For the second, $O_q^\mathsf{T}O_{q'}$ is a rotation through angle $2d$. In particular, if both states fit the same labeled data with root-mean-square error at most $\eta$, then $\sin d\leq4\sqrt2\,\eta$.

<a id="ou-native-sixteen-distance-readings"></a>

**How many addresses preserve the full mean-square distance?** In the calibrated $b$ units above, an arbitrary real $3\times3$ perturbation $X$ of the rotation matrix changes a reading by $\ell^\mathsf{T}Xr/8$. To measure its squared Frobenius norm with exactly the same normalization as the full $64$-address average, it suffices to use **sixteen** addresses, each equally weighted. Take every left and right pairing of the four triples $+++,+--,-+-,--+$. They have second moment $I$, so averaging $(\ell^\mathsf{T}Xr)^2$ gives $\|X\|_{\rm F}^2$.

`ARGUED` Sixteen is the minimum for this identity to hold for every such $X$, even with freely chosen positive weights of total one. Polarizing the identity on the nine entries of $X$ requires $\mathbb E[\ell_i\ell_k r_jr_m]=\delta_{ik}\delta_{jm}$. Each triple, taken up to sign, has four possible classes. The functions $1,\ell_1\ell_2,\ell_1\ell_3,\ell_2\ell_3$ form an orthogonal basis on those classes under uniform weights. Their products with the four corresponding right-hand functions form a basis on the sixteen class pairs. The moment identity fixes the expectation of every basis function to its uniform value. Each pair must therefore have weight exactly $1/16$. The minimum here includes arbitrary errors in the matrix calibration. Identifying a spinor from exact readings has the separate address count below.

The same sixteen-address lower bound can be detected using **pure spinors**. Define the quadratic form $Q(X)=\mathbb E(\ell^\mathsf T Xr)^2-\|X\|_{\rm F}^2$ with symmetric bilinear form $B_Q$. If a set of weights preserves the full mean-square distance for every pair of pure spinors, then $Q(R-S)=0$ for any two rotations $R,S$. Taking the alternating sum on the four pairings of $R,R'$ with $S,S'$ gives $-2B_Q(R-R',S-S')=0$. In fact the $24$ proper cube rotations suffice. The identity and the three coordinate half-turns $D_1,D_2,D_3$ average to zero, and $(I+D_i)/2=E_{ii}$. Left multiplication by a cube rotation sending $e_i$ to $e_j$ gives $E_{ji}$. Differences of cube rotations thus span all real $3\times3$ matrices, forcing $B_Q=0$ and $Q=0$. The pairwise distances of these $24$ calibration poses certify the moment identity and hence all distances between pure spinors. The continuous pure-record threshold below concerns acute right corners. Every matched separation in their normalized-projection matching is at most $h<\pi/2$, so the shortest projective midpoints exist uniquely and vary continuously.

For pure spinors at projective angle $d$, the root mean square distance between these sixteen labeled readings is $f(d)=\sin(d)/\sqrt8$. For a direct arc and its right-angle detour let $h$ be the spherical altitude of the corner. The Fréchet distance between their sixteen-component reading traces is exactly $f(h)$, since $f$ increases on $[0,\pi/2]$ and the nearest-point matching attains $h$. At the native corner $t=1/2$ this gives $1/\sqrt{17}$ in $b$ units. What precision first allows a common record? If each channel can report arbitrary additive errors bounded together in root mean square at every matched point, the critical radius is $f(h)/2$. Average the two vectors pointwise in the optimal matching to attain it. If every reported vector must itself come from a pure spinor, the critical radius is instead $f(h/2)$. The sixteen labeled values continuously identify the projective spinor, so a common physical trace would give a common angular trace. The angular triangle inequality forces radius at least $h/2$ there, attained by the short-arc midpoint at each matched pair. [Angular distance between the entire routes](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-right-trace-distance)

**What happens when two native circuits return to the same ray with opposite lifts?** Start both signed lifts at $1$. Use the left trigram $+++$ at every step. For the positive circuit take the right trigram $++-$ three times. For the negative circuit take $++-,---,-++$ in that order. Put $u=(1+i-j+k)/2$, $v=(1+i-j-k)/2$ and $w=(-1+i-j+k)/2$. Multiplication in the bilateral gate convention gives the vertex lists
$$
 1,\ u,\ v,\ 1 \qquad\text{and}\qquad 1,\ u,\ w,\ -1 .
$$
Join each successive pair by its shortest spinor arc. Every edge has signed overlap $1/2$, so both circuits return to the same projective point at the same logarithmic time $3K\log2$. The signs at the end record the two lift classes.

For any order-preserving matching of the two complete traces, the dot product of their signed lifts varies continuously from $1$ to $-1$. At some matched pair it vanishes, and the projective angle reaches its maximum $\pi/2$. Their sixteen-channel Fréchet distance is therefore $f(\pi/2)=1/\sqrt8$. With unrestricted real-vector reports the critical ambiguity radius is half this value, attained by averaging each pair of simultaneous profiles. With a continuous pure-spinor report the critical radius is the full $1/\sqrt8$. Indeed, if one report fitted both circuits at a smaller radius, lift it continuously and choose its initial sign to have positive overlap with $1$. In a matching to each circuit at that radius, the overlap of the two lifts would keep its initial positive sign. At the end this would require positive overlap with both $1$ and $-1$. This contradiction holds even when the two fits use different time matchings. Reporting the first circuit itself attains the bound with exact endpoints. Thus the admissible set of reports can affect the measured resolution even when all six edge clocks are fixed.

<a id="ou-native-two-snapshot-lift"></a>

**Can two snapshots identify the lift of a three-gate loop?** `MODEL` Fix the signed start at $1$. Assume three native shortest edges, each with signed overlap $1/2$, and a final ray $[1]$. Each step costs $K\log2$. At the first and second gate boundaries record the projective intermediate state, or reproduce it to measure the same fixed list of labeled returns. The two native circuits above are examples in this catalogue.

Represent each interior ray by $Q_s=(1+s_1i+s_2j+s_3k)/2$ with $s\in\{\pm1\}^3$. These are precisely the positive-scalar representatives reached from either end. For labels $s,u$ at the two times let $k$ be their Hamming distance. The first signed intermediate is $Q_s$. The second is $Q_u$ for a final lift $+1$ and $-Q_u$ for a final lift $-1$. Since $Q_s\cdot Q_u=1-k/2$, the middle overlap gives $k=1$ in the first case and $k=3$ in the second. All $24$ ordered one-coordinate changes and all eight antipodal changes occur. To verify the catalogue, from each successive doubled quaternion $p=2q$ try each of the $64$ addresses, compute $p'=(1+\ell)p(1-r)/4$, and retain the distinct $p'$ satisfying $p\cdot p'=2$. At step three keep $p'=\pm2$. Each interior time alone admits all eight labels for either lift.

`CERT` Three fixed return addresses, used at **both** snapshots, determine the lift with additive error strictly below $1/4$ per raw $b$ reading. Choose the diagonal addresses $\ell=r$ from $+++,\ ++-,\ +-+$. Each gives $b=1$ when $s=\pm\ell$ and $b=1/2$ otherwise. The three answers distinguish the four antipodal classes, including the class that gives three low answers. A negative loop repeats its class, while a positive loop changes it. Three is the minimum for a common nonadaptive address list. For each of the $\binom{64}{2}=2016$ pairs of labels $I$, form $B_I(s)=(b_g(Q_s))_{g\in I}$ by gate multiplication. Compare the two finite sets of pairs $(B_I(s),B_I(u))$ for $k=1$ and $k=3$. Every two-label choice has a collision. With three labels, $2560$ of the $\binom{64}{3}$ choices separate the sets. For any individual address, across the eight states the two possible readings are either $\{1/4,3/4\}$ or $\{1/2,1\}$. At error $1/4$ each address can report the midpoint of its two levels at both snapshots. Even the complete list then admits both lift classes.

If the instrument reports a pure ray with angular error at each snapshot, the sharp ambiguity radius is $\pi/6$. Distinct chart points have projective separation at least $\pi/3$, so any two competing records differ by at least this much at one time. The positive pair $(+++,++-)$ and the negative pair $(-++,+--)$ are at separation exactly $\pi/3$ at both corresponding times. Reporting a shortest-arc midpoint at each of these two times attains radius $\pi/6$. This last measurement permits the two reported rays to vary independently within their error balls.

**How many scalar readings must an experiment actually take?** Count one query for measuring one address at one boundary on a repeatable preparation. Six queries are necessary for a fixed schedule even if the address lists at the two boundaries differ. Four queries suffice in the worst case if later settings can depend on earlier answers. First test up to three diagonal addresses to determine the first state's antipodal class. At the second boundary test the single diagonal address for that class. A high answer identifies the negative lift. These settings follow the order of the circuit and tolerate the same strict $1/4$ per-reading error bound.

The lower bounds follow from the shape of a single query. In its two-level table on the eight labels, call the level shared by six vertices the common answer. Gate multiplication gives sixteen possible supports for the rare answer, the twelve cube edges and the four body diagonals. Each joins one vertex of each parity, where parity is the product of the three signs. Thus a common answer excludes exactly one vertex from any specified parity class. With at most two fixed queries at one boundary, two vertices $s_1,s_2$ of the same parity can both give only common answers there. Fix the other boundary at $-s_1$. The pair with $s_1$ has Hamming distance three, and the pair with $s_2$ has distance one. No number of fixed queries at the other boundary can distinguish them. Each boundary therefore needs at least three.

For an adaptive procedure of depth at most three, follow its all-common branch. Restrict the first label to even parity (sign product $+1$) and the second to odd parity. Each query excludes at most one of the four negative pairs $(s,-s)$, so one survives. If $m,n$ queries are made at the first and second boundaries, at least $4-m$ and $4-n$ vertices survive at the two ends. With $m+n\le3$ both sets are nonempty and their Cartesian product contains a nonantipodal pair, which must differ in one sign. The same branch therefore contains a positive record. This proves the four-query lower bound even if replay allows earlier boundaries to be revisited.

For exact reconstruction six fixed addresses suffice. Use $+++,+--,-+-$ as left triples, each against the two right triples $+++,+--$. The three left vectors form a basis and recover each of the two right images by linear inversion. Those images and their cross product determine the proper rotation because the right input vectors are nonparallel. With primes assigned in six-line order these addresses are $(30030,210),(2002,14),(3003,21)$, grouped by left triple. This procedure uses only gate-to-input comparisons in one calibrated address frame.

Six is the minimum number of fixed elementary return addresses for all preparations. To see the obstruction, consider the $12$ proper rotations that permute the four tetrahedral sign triples. Up to sign, each address chooses one of four left vectors and one of four right vectors. On these rotations its two possible readings report whether the right vector is carried to the left one, after undoing the known signs. Each query gives a hit on exactly $3$ of the $12$ rotations. Five fixed queries therefore have total Hamming weight $15$ across the twelve answer strings. Twelve distinct binary strings of length five would have total weight at least $17$, since at most one has weight zero and at most five have weight one. Thus two distinct projective preparations agree on all five readings.

If the next address may depend on the preceding exact readings, five suffice and four cannot suffice. Use three linearly independent left triples to recover $t=O_qr_1$ for a fixed right triple $r_1$. Choose a second nonparallel right triple $r_2$. Among the four tetrahedral left vectors choose a pair whose cross product has nonzero dot product with $t$. Such a pair exists because their cross products span space. Two more readings give the dot products of $O_qr_2$ with this chosen pair. Its third linear equation is $t\cdot O_q r_2=r_1\cdot r_2$. This recovers the second image and hence the rotation. For the lower bound, after any first query on the twelve tetrahedral rotations, one answer still leaves $9$ possibilities. Three further binary answers give at most $8$ leaves. These bounds count exactly one labeled return reading per address and assume the same unknown preparation can be reproduced.

The five adaptive queries can also be selected with a uniform noise margin. Suppose every return reading has absolute error at most $\varepsilon<1/8$. The matrix of the initial three tetrahedral row vectors has smallest singular value $1$, since its row Gram matrix is $4I-\mathbf1\mathbf1^\mathsf{T}$. Invert the first three measurements to obtain $\hat t$ for $t=O_qr_1$, with $\|\hat t-t\|\leq8\sqrt3\,\varepsilon$. As $\|t\|=\sqrt3$, the measured unit direction $e=\hat t/\|\hat t\|$ exists and satisfies $\|e-t/\sqrt3\|\leq16\varepsilon$.

Choose the two left triples for the last queries to maximize $|e\cdot(\ell\times\ell')|$. The six crosses give twice the face diagonals with coordinate patterns $(\pm1,\pm1,0)$ up to signs and permutations. The maximum is twice the sum of the two largest absolute coordinates of $e$, hence at least $2$. The matrix with rows $\ell,\ell',e$ has squared Frobenius norm $7$ and determinant of magnitude at least $2$. Its two largest singular values have product at most $7/2$, so its smallest singular value is at least $4/7$. Solve for $u=O_qr_2$ using the two measured projections and $e\cdot u\approx(r_1\cdot r_2)/\sqrt3$. The error of this third projection is at most $16\sqrt3\,\varepsilon$. Consequently $\|\hat u-u\|\leq14\sqrt{14}\,\varepsilon$.

In particular, any two states fitting all five readings to accuracy $\varepsilon$ satisfy $\sin d\leq14\sqrt{14}\,\varepsilon$. Indeed the separation of the two rotated copies of an input vector of norm $\sqrt3$ is $2\sqrt3\sin d$ times the sine of its angle to the relative axis. The two tetrahedral input lines have acute separation $\arccos(1/3)$, so at least one input has that sine at least $1/\sqrt3$. Comparing both fits to the same reconstructed images gives the stated bound. This error constant is sufficient for uniform stability of the five-query protocol.

<a id="ou-guarded-addressed-state"></a>

**How fine must the state be when addresses and raw clocks are retained?** `ARGUED` For the [original full rational unit kernel](appendix-a-transfer-spectrum.md#ou-native-pell-link-reflection), let $\rho$ be the [minimal-arc registration](appendix-a-actual-body-transport.md#ou-revolved-projective-reflection). Put $N(q)=q\cdot q$. Let an equivalence relation $E\subseteq\ker\rho$ retain the actual addressed transition law: equivalent inputs have the same legality and probability for each address, the same positive raw duration when legal, and $E$-equivalent outputs. The coarsest such relation is exactly antipodal equality $q'=\pm q$; on the projective carrier it is equality. The address labels, acute guard and raw signed overlap are the original ones.

For necessity, let $\ell,r\in\{\pm1\}^3$ be the two imaginary sign triples of an address, and let $O_q$ be the normalized conjugation rotation $O_q(s)=qs\bar q/N(q)$. The quaternion multiplication used in [labeled return tomography](#square-ou-native-return-tomography) gives the actual overlap and legal duration

$$
u_{\ell r}(q)=\frac{q\cdot g_{\ell r}q}{N(q)}
=\frac{1+\ell^{\mathsf T}O_qr}{4},\qquad
0<u_{\ell r}<1,\qquad \tau_{\ell r}=-\log u_{\ell r}.
$$

A legal duration recovers $u$. Even without recording overlaps at illegal addresses, the rotation is recoverable. Fix $r$ and put $t=O_qr$, so $\|t\|=\sqrt3$. Complementary labels satisfy $u_{-\ell,r}=1/2-u_{\ell r}$. Unless $\ell\cdot t=\pm3$, at least one overlap of this pair lies strictly in $(0,1)$. Its legal duration and this identity recover both overlaps, including the case of overlap zero.

Equality in Cauchy–Schwarz makes $\ell\cdot t=\pm3$ possible only when $t=\pm\ell$. If $t$ is not a sign triple, all eight projections are recovered. If it is, the six sign triples outside that extremal pair still span $\mathbb R^3$: for $t=(1,1,1)$ take $(1,1,-1),(1,-1,1),(-1,1,1)$, and obtain the other cases by coordinate sign changes. Thus any input with the same guards and legal durations gives the same $t$. Three linearly independent choices of $r$ recover $O_q$, and the existing tomography conclusion gives the same projective spinor, or $q'=\pm q$ on the unit carrier. This also treats the excluded overlaps one and $-1/2$ without admitting them as edges.

Conversely, $g(-q)=-gq$ and $u_{\ell r}(-q)=u_{\ell r}(q)$, so antipodal equality preserves the guards, every weight and row normalization, positive raw clocks and every addressed successor class; it refines $\ker\rho$. Induction over instructions retains the probability, all durations and successor classes of every finite legal addressed word. This proves necessity and sufficiency using the existing observations. The table of exact means at the [twelve native references](#ou-twelve-native-rh-readout) also reads this projective state.

The guard/duration identifiability argument also applies to all nonzero rational rays and to real rays using the homogeneous normalized overlap above. Rational unit spinors cover only rays of squared-norm class one. The stationary probability here remains the original rational unit height law; no preparation on the other square classes is introduced. At a fixed visible persistent spectral mark the same strictly positive weights retain the conclusion. With the mark hidden, recovering the current ray recovers the geometric state and does not establish recovery of the hidden mark's posterior predictive law.

<a id="ou-native-mark-erasure"></a>

**When can the persistent mark be erased?** `ARGUED` For the [original persistent spectral process](appendix-a-transfer-spectrum.md#ou-native-persistent-posterior), geometric reconstruction leaves a probability-row classification to settle. Take known strictly positive weights, at least two distinct finite positive supported marks and fixed $\kappa>0$, and put $z=\kappa\lambda$. With the complete ray retained, the mark can be erased exactly on

$$
\mathcal E=\{[q]:O_q\text{ is a signed coordinate-permutation matrix of determinant one}\}.
$$

This set has 24 real projective rays and exactly 12 on the original rational-unit carrier. Each row there has 24 legal addresses, all of probability $1/24$ and raw duration $\log2$. At every other ray, distinct effective marks already give distinct one-step conditional rows. The exception describes all future laws; we prove its exactness and invariance together.

For any two legal addresses, the original normalizer cancels to give

$$
\frac{K_z(q,a)}{K_z(q,b)}
=\frac{w(u_a)}{w(u_b)}e^{-z(\tau_a-\tau_b)}.
$$

Two distinct finite $z$ therefore have the same row exactly when all legal durations in that row agree. To classify this geometric condition, fix a right sign triple $r$ and put $t=O_qr$ and $M=\sum_i|t_i|$, with $\|t\|=\sqrt3$. If $t$ has at least two nonzero coordinates and is not a sign triple, equality in Cauchy–Schwarz gives $M<3$. Choose the left signs aligned with $t$, then flip a smallest nonzero absolute coordinate $m$. The resulting distinct dot products are $M$ and $M-2m$. The latter is nonnegative and both are below three, so both overlaps $(1+\ell\cdot t)/4$ lie strictly in $(0,1)$ and give distinct durations.

Thus a constant-duration row requires each $O_qr$ to be a sign triple or a vector with one nonzero coordinate. The eight sign vertices give four lines, with absolute dot product one between representatives of distinct lines. At most one image line can be a coordinate axis, since dot products of coordinate-axis images have absolute value zero or three. There is consequently at least one sign-triple image. Such an image gives legal overlap $1/2$, whereas an axis image gives $(1+\sqrt3)/4$; constant duration excludes their coexistence. All eight vertices must map to cube vertices. Their convex hull is preserved, so its faces and face normals are permuted, making $O_q$ a signed coordinate permutation.

Conversely, such a matrix gives $\ell^{\mathsf T}O_qr\in\{-3,-1,1,3\}$. Only the value one passes the guard, giving overlap $1/2$. The other overlaps are $-1/2,0,1$, all excluded. For each right triple exactly three left triples give one, so there are $8\cdot3=24$ legal addresses. This also treats the zero-duration, zero-overlap and negative-overlap boundaries. At $\kappa=0$ all marks have identical conditional kernels. Allowing zero weights can remove distinct-duration edges, so the exact classification requires the stated positivity and finiteness conditions.

Conjugation by each Hurwitz factor is a signed coordinate permutation, and

$$
O_{Aq\bar B}=O_A O_q O_B^{-1}.
$$

Hence $\mathcal E$ and its complement are invariant under every native gate and its inverse. Mark blindness on the exception persists at every successor. Multiplication gives probability $24^{-n}$ for every legal addressed history there, independent of the mark. Off the exception, the probability ratio already proves necessity. Erasing addresses while retaining all rays gives the same conclusion: legal addresses to one successor ray share its unique positive overlap, so aggregation multiplies by known multiplicities. Distinct durations reach distinct successor rays, and their probability ratio still distinguishes $z$ strictly.

To check the real and rational-unit domains, write $e_0=1,e_1=i,e_2=j,e_3=k$. The unit lifts of $\mathcal E$ are exactly

$$
\{\pm e_i\}_{i=0}^3\ \cup
\{(\pm1\pm i\pm j\pm k)/2\}\ \cup
\{(\pm e_i\pm e_j)/\sqrt2:0\le i<j\le3\}.
$$

The first two sets are the 24 Hurwitz units, whose conjugations are even sign changes and three-cycles. The last set has 24 elements: quarter turns about coordinate axes and half turns about coordinate face diagonals also permute the axes. All listed units are distinct. There are $3!\,2^2=24$ proper signed coordinate permutations, each with two unit-quaternion lifts, so the 48 listed units exhaust them. Antipodal identification gives 24 real rays. The last set has no rational unit representative, but has rational representatives $e_i\pm e_j$ of squared-norm class two. The part of the exception lying in the original square-class-one carrier is exactly the 12 rays $H/\{\pm1\}$. The set $H$ is one native orbit of minimum height one, so the original height law gives exceptional mass $24/Z>0$. It is a finite null set under the real Haar preparation.

<a id="ou-native-least-predictive-factor"></a>

**Minimality of the deterministic predictive factor.** On the original latent state $(x,\lambda)$ define

$$
J(x,\lambda)=
\begin{cases}(x,*),&x\in\mathcal E,\\(x,z),&x\notin\mathcal E.\end{cases}
$$

The set $\mathcal E$ is Borel and invariant. Its rows are mark-independent, while off it $J$ retains the full effective state. Thus $J$ is a measurable Markov factor preserving original addresses, guards, durations and all finite history laws. More precisely, $\sigma(J)$ is the least Markov-operator-invariant sigma algebra containing the complete current ray. Invariance means that $Pf$ remains measurable in this algebra for every bounded function $f$ measurable in it; this is not minimization of a one-step average under one preparation.

For leastness, any such algebra makes the next-ray conditional law measurable. Approximate the bounded Borel function $u(x,y)=|q\cdot q'|$ by simple rectangle functions of the current and next rays. It follows that $M(q,z)=\mathbb E_z u(q,q_{\rm next})$ is measurable as well. Differentiation of the finite row gives

$$
\partial_z M=-\operatorname{Cov}_z(u,\tau),\qquad
\operatorname{Cov}_z(u,\tau)=\frac12\sum_{a,b}K_z(q,a)K_z(q,b)(u_a-u_b)(\tau_a-\tau_b).
$$

Since $\tau=-\log u$ strictly decreases, every summand is nonpositive. Off the exception distinct durations occur with positive probabilities, making the covariance strictly negative. Thus $M(q,z)$ is continuous and strictly increasing there. Extend the same finite sum to real parameters $r\ge0$; its inverse is

$$
z=\inf\{r\in\mathbb Q_{\ge0}:M(q,r)\ge M(q,z)\}.
$$

The right side is measurable, so every admissible algebra contains $J$. For a standard-Borel observation factor $h$, this means that a measurable $F$ satisfies $J=F\circ h$. The same bounded overlap mean remains visible after address erasure, so the proof still applies. Known $\kappa$ makes $z$ equivalent to $\lambda$; a single supported mark requires no additional storage. This classification does not measure latent $z$ from one current-ray reading. An observer hiding it needs the [history posterior](appendix-a-transfer-spectrum.md#ou-native-persistent-posterior). If an observation must be a function of the current visible ray alone, no such preparation-independent predictive closure exists off the exception.

`ARGUED` **What can a fixed reference see?** Let $q,q'$ be the terminal spinors of two paths in the same calibrated frame. Prepare a separate unit reference $h$. On a fresh copy at each labeled bilateral gate $q\mapsto a q\bar b$ of §38.18, read the squared overlap $P_{ab}(q)=|\langle h,a q\bar b\rangle_{\mathbb R^4}|^2$. Give all $64$ addresses equal weight. Two paths with the same projective endpoint give identical intensities at every address. Conversely, the table distinguishes any two different projective endpoints, even with the reference held fixed.

Write $Q=O_q,\ U=O_h,\ V=O_a^{\mathsf T}UO_b$. The rotation trace identity gives $4P_{ab}-1=\langle V,Q\rangle_{\rm F}$. A uniformly sampled trigram rotation sends coordinate axis $i$ uniformly to the four oriented ends of the other two axes. Multiplication on either side by a diagonal Klein four rotation permutes the addresses, so products of distinct entries of $V$ have mean zero. The mean of $V_{ij}^2$ is the mean square of the four entries left after removing row $i$ and column $j$ of $U$. By row and column normalization this equals $(1+U_{ij}^2)/4$. Multiplying $4P_{ab}-1$ by $V_{ij}$ and averaging thus recovers each entry of $Q$.

How accurately must the instrument resolve a short arc? Let $D$ be the root-mean-square difference between the two intensity tables at corresponding addresses and $d=\arccos|\langle q,q'\rangle|$. The second moments above and $\|O_q-O_{q'}\|_{\rm F}^2=8\sin^2d$ give $\sin^2d/8\le D^2\le\sin^2d/4$. For $h=1$, opposite quarter turns about $k$ attain the lower bound. Identity and a half turn about that axis attain the upper bound. Two reference settings can remove this directional dependence. Use $1$ on a quarter of the trials and $(i+j+k)/\sqrt3$ on the rest, retaining the reference label. The weighted mean of $U_{ij}^2$ is then $1/3$ at every entry, giving $D^2=\sin^2d/6$. These endpoint readings apply separately to each zero-ordinate preparation. Distinguishing a direct arc from an orthogonal broken path with the same projective endpoint requires an attitude or clock reading along the way.

Using these two labelled reference settings, reading along the direct arc $xz$ and the broken path through a right corner $y$ gives an exact resolution scale even if either clock can be retimed monotonically. Let both legs $a,b$ be acute and positive, with $\cos c=\cos a\cos b$. Set $y=e_0$, $x=\cos a\,e_0+\sin a\,e_1$, and $z=\cos b\,e_0+\sin b\,e_2$. The component of $y$ normal to the plane of $x,z$ is $\sin a\sin b/\sin c$. It is largest at the corner, increasing along the first leg with the sine of the angle traveled and decreasing along the second with the sine of the angle remaining. Orthogonally project each point onto the plane and normalize. The projected points run through the direct minor arc in order, since the projection of $y$ has positive coefficients in the basis $x,z$. Matching each point to its projection therefore attains the discrepancy forced at the corner under any matching. The smallest possible maximum RMS difference between the two records is exactly $\sin a\sin b/(\sqrt6\sin c)$. For two legs of $\pi/4$ it is $1/\sqrt{18}$, while the final tables agree. [Fixed-reference reconstruction](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7275951305) · [Optimal matching for the right-corner path](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7276204721)

<a id="ou-twelve-native-rh-readout"></a>

**How do twelve native references feed the RH readout?** `ARGUED` The fixed-reference reconstruction and two-reference isotropy above explain what squared overlaps retain. Twelve rational Hurwitz rays give an isotropic complete record that can feed the [channel with two fixed arithmetic lags](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-right-frame-rh-clock). We reuse the projective reconstruction mechanism; the additional result is its arithmetic readout on these finite native settings and the [three-input composition bound](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md#spinor-ou-twelve-reference-composition).

Take the carrier $\mathcal P=\mathbb H(\mathbb Q)^\times/\mathbb Q^\times$: identify nonzero rational quaternions exactly when they differ by a nonzero rational scalar. Write

$$
N(q)=q\bar q,\qquad P_q=\frac{qq^{\mathsf T}}{N(q)},\qquad
\kappa(q,r)=\frac{(q\cdot r)^2}{N(q)N(r)}=\operatorname{tr}(P_qP_r).
$$

This is the projective kernel and rank-one projector representation of *Omega Math* §4.3.1. In the matrix expression $q$ is a real four-dimensional column. The entries of $P_q$ are rational, even when the ray has no rational unit representative. In one calibrated quaternion reference frame use the labeled unit representatives

$$
V=\{1,i,j,k\}\cup
\left\{\frac{1+\sigma_1i+\sigma_2j+\sigma_3k}{2}:\sigma\in\{-1,1\}^3\right\}.
$$

These twelve rays already occur in the native catalogue of §38.18. Alternatively, keep the physical reference at $1$ and switch twelve elementary gates: for $g_d(q)=L_dq\bar R_d$, the effective reference is $g_d^{-1}(1)=\bar L_dR_d$. For the axial references $1,i,j,k$ choose addresses $1,10,6,15$, respectively. For the sign triples in the order $---,--+,-+-, -++,+--,+-+,++-,+++$ choose $66,2,5,11,3,13,7,30$. Converting divisibility of $d$ by $2,3,5,7,11,13$ into the left and right trigram signs and multiplying gives these references up to overall sign. Each reference below has weight $1/12$; uniform sampling of all $64$ addresses has different ray multiplicities.

`MODEL` At every setting reproduce the same deterministic endpoint, or the same deterministic endpoint conditioned on a retained label, and generate a comparator bit with click probability $p_r(q)=\kappa(q,r)$. This reads the squared real quaternion-line overlap; a phase-erasing comparison of a single Hopf direction does not supply this contract. Draw each zero sample independently of the comparator bit, use lag $s(2)$ on a click and $s(-2)$ otherwise, and keep the same acceptance weight and cutoff $Q\ge4096$. Retain the reference label and use known common offset and gain

$$
A=R_Q(-2),\qquad D=R_Q(2)-R_Q(-2)\ge4c>0,\qquad
F(q)_r=A+D\kappa(q,r).
$$

The positive gain comes from the cited channel's RH secant estimate. Repeatable preparation, the physical comparator, the common reference frame, calibration and independent spectral sampling remain experimental model premises. Twelve settings supply twelve expectation values, rather than an exact encoding in a finite outcome alphabet. The finite algebra below holds for every $A\in\mathbb R,D>0$.

**A process realization of the squared-overlap bit.** `ARGUED` Reuse the [normalized qubit Choi comparison](https://github.com/the-omega-institute/trureturing-books/blob/a35f6a2d043478b65fcd5bbf32d1d3586ff771f3/books/quantum-geometry/en/ch39-s22-ternion-field-transformer-and-rational-rotor-dynamics.md?plain=1#L191) to encode the real ray in two qubits. For $q=a+bi+cj+dk\ne0$, put

$$
U(q)=\frac1{\sqrt{N(q)}}
\begin{pmatrix}a+bi&c+di\\-c+di&a-bi\end{pmatrix},\qquad
\lvert J(q)\rangle=(U(q)\otimes I_2)\lvert\Phi\rangle,\qquad
\lvert\Phi\rangle=\frac{\lvert00\rangle+\lvert11\rangle}{\sqrt2}.
$$

Inside the matrix, $i$ is the complex unit. The four basis matrices obey the quaternion multiplication relations, so $U(xy)=U(x)U(y)$ and $U(\bar q)=U(q)^\dagger$. Expanding $\Phi$ gives $\langle\Phi\rvert(M\otimes I_2)\lvert\Phi\rangle=\operatorname{tr}M/2$, hence

$$
\langle J(r)\mid J(q)\rangle
=\frac{\operatorname{tr}(U(r)^\dagger U(q))}{2}
=\frac{r\cdot q}{\sqrt{N(r)N(q)}}.
$$

Projection onto $J(r)$ therefore has Born click probability exactly $\kappa(q,r)$. The four vectors $J(1),J(i),J(j),J(k)$ form a complex orthonormal basis. The encoded real coefficients are $q/\sqrt{N(q)}$, so equality of their projectors identifies exactly the real rays. Rational rays without rational unit lifts are included. For unit $L,R$, the identity $(A\otimes B)\Phi=(AB^{\mathsf T}\otimes I_2)\Phi$ gives

$$
J(Lq\bar R)=(U(L)\otimes\overline{U(R)})J(q).
$$

Apply the known native left and right controls and project onto the fixed $\Phi$ to obtain $\kappa(q,\bar L R)$ at the twelve addresses above. Equivalently, apply known reference compensation $U(r)^\dagger$ on the first half before Bell return detection. This specializes the standard normalized process-state trace pairing. [Process-comparison normalization, §§II and IV](https://doi.org/10.1103/PhysRevA.71.062310)

`MODEL` This realization requires a common multiplication frame, Bell preparation and detection, and either a call to $U(q)$ on each trial or repeatable preparation of the encoded endpoint $J(q)$. Executing known native words on a Bell input prepares their endpoints; an arbitrary rational endpoint requires its corresponding calibrated preparation. A known initial quaternion endpoint $q_0$ can be removed by calibrated left inverse control. An unknown reference state does not supply an inverse operation. Controlled access to an unknown unitary is unnecessary here, and a single unknown state is not a repeatable process. A single $H_i(q)=qi\bar q/N(q)$ agrees at $q=1,i$, whereas $\kappa(1,i)=0$, so it fails this real-ray comparison contract. The encoding also measures an endpoint: the four-dimensional bilateral action $G(q)=iq\bar i$ and the identity both send $1$ to $1$, but $G=\operatorname{diag}(1,1,-1,-1)$ has full-process Choi fidelity $|\operatorname{tr}G/4|^2=0$ against identity. Endpoint and full bilateral-process comparisons require separate specifications.

**Pauli return suffices for means.** `ARGUED` Given the same qubit process and known reference controls, choose one of the three Pauli axes uniformly and either eigenstate with equal probability, prepare it, apply the relative process, and test return. Write the relative unit quaternion as $x=x_0+v$. Its rotation matrix has symmetric part $(2x_0^2-1)I_3+2vv^{\mathsf T}$ and a traceless antisymmetric part. Since $\|v\|^2=1-x_0^2$, its trace is $\operatorname{tr}R_x=4x_0^2-1$. Return along axis $e$ has probability $(1+e^{\mathsf T}R_xe)/2$. Averaging the six inputs gives

$$
p^{\rm P}_r(q)=\frac12+\frac{\operatorname{tr}R_x}{6}
=\frac{1+2\kappa(q,r)}3,\qquad x=r^{-1}q\ \text{(normalized)}.
$$

Known native settings can also act as controls before and after the process. The Pauli bit is not a $\kappa$ bit, but its mean through the same spectral channel is $B+G\kappa$: Bell uses $(B,G)=(A,D)$, while Pauli uses $(B,G)=(A+D/3,2D/3)$. Apply the inversion and composition formulas below to Pauli means by consistently replacing $A,D$ with $B,G$. This sufficient scheme uses no entangled probe; no resource-minimality or measured cost advantage is asserted. [Average and entanglement fidelities, Eq. (3)](https://arxiv.org/abs/quant-ph/0205035)

**A preparation-to-mean budget.** `ARGUED` Within this `MODEL`, use trace distance $T(\sigma,\tau)=\|\sigma-\tau\|_1/2$. Suppose the input preparation has trace-distance error at most $b$, the endpoint process and reference controls have half-diamond-norm errors at most $u,g_r$, and the final detector effect has operator-norm error at most $h_r$. States and detector effects must be valid. For Pauli return, $b,h_r$ are bounds averaged over the six input settings. If the encoded endpoint is prepared directly, include its total preparation error in $b$ and set $u=0$. Contractivity of trace distance under channels, successive replacement, and the detector-effect bound give actual click-rate error

$$
|\widetilde p_r-p_r^{\rm ideal}|\le\delta_r:=b+u+g_r+h_r.
$$

Suppose each actual conditional spectral mean differs from its prescribed value by at most $a_r$, and the report differs from the actual mean by at most $s_r$. Retain the conditional-law and independent spectral-sampling contract with the preparation/comparator randomness. The convex combination of the two conditional-mean errors costs at most $a_r$; click bias is multiplied by the original spectral gain $D$. Thus either scheme satisfies

$$
|\widehat m_r-(B+G\kappa(q,r))|\le\varepsilon_r
:=s_r+a_r+D\delta_r,\qquad
\varepsilon=\left(\frac1{12}\sum_r\varepsilon_r^2\right)^{1/2}.
$$

If actual spectral offset and gain errors are at most $\alpha,\beta$, take $a_r=\alpha+\beta$, since the actual click probability is in $[0,1]$. These calibration conditions require independent certification; no hardware measurements are supplied here. Finite sampling needs its own confidence argument. For $n$ IID spectral scores in $[-1,1]$ per reference, Hoeffding and a union bound over twelve settings give simultaneous $s_r=\sqrt{2\log(24/\xi)/n}$ with probability at least $1-\xi$, $0<\xi<1$. If calibration bounds are probabilistic too, combine their failure probabilities separately. Classical RH is proved and supplies $D>0$; it does not certify these experimental premises.

`ARGUED` The twelve means recover $P_q$ exactly, with root-mean-square distance

$$
\begin{aligned}
P_q&=\sum_{r\in V}\frac{F(q)_r-A}{D}\,rr^{\mathsf T}-\frac{I_4}{2},\\
d_F(q,q')^2&:=\frac1{12}\sum_{r\in V}|F(q)_r-F(q')_r|^2
=\frac{D^2}{6}\bigl(1-\kappa(q,q')\bigr).
\end{aligned}
$$

Finite sign summation proves both identities. For indices $a,b,c,d\in\{0,1,2,3\}$,

$$
\sum_{r\in V}r_ar_b=3\delta_{ab},\qquad
\sum_{r\in V}r_ar_br_cr_d
=\frac{\delta_{ab}\delta_{cd}+\delta_{ac}\delta_{bd}+\delta_{ad}\delta_{bc}}2.
$$

When all four indices agree, the fourth-order sum is $1+8/16=3/2$. Two distinct pairs give $8/16=1/2$. In every other case an odd sign power cancels. These exhaust the cases. Hence every symmetric $4\times4$ matrix $X$ satisfies $\sum_r(r^{\mathsf T}Xr)rr^{\mathsf T}=X+(\operatorname{tr}X)I_4/2$. Substituting the trace-one projector $P_q$ gives the inverse. For the traceless matrix $X=P_q-P_{q'}$, pairing this identity with $X$ under the trace gives $\sum_r(r^{\mathsf T}Xr)^2=\operatorname{tr}(X^2)=2(1-\kappa(q,q'))$, proving the distance formula.

Equal tables give equal rank-one projectors, so the two rational vectors are collinear. The ratio of any corresponding nonzero coordinate is rational. Conversely, one ray gives one table. Any nonzero column of $P_q$ is a rational representative, so decoding requires no square root. This proves injectivity for every nonzero rational input. The projector and distance identities also hold on real projective space as a separate geometric extension, which drops Law II's rational-valued requirement.

A known native continuation $g(q)=Lq\bar R$ permutes the table labels: $F(gq)_r=F(q)_{\bar LrR}$, with the reference on the right identified by its ray. To check closure, multiplication by an axial Hurwitz unit permutes coordinates and signs. A product of two half-integral units has half-integral coordinates, and norm one forces either an axial unit or four coordinates $\pm1/2$. Conjugation preserves the units too. Thus every native gate and word permutes $V$ and preserves RMS errors exactly. A common bilateral frame change must transform the state and every actual reference together; after an arbitrary frame change the references need not retain the original twelve coordinate labels.

If a reference is redrawn independently and uniformly on every trial and its label erased, $\sum_r rr^{\mathsf T}=3I_4$ gives mean click probability $1/4$. In the common two-channel model, let $K_b$ be the conditional law of the entire spectral record when the comparator bit is $b$. The unlabeled record law is then $(3/4)K_0+(1/4)K_1$, identical for every endpoint. Reusing one hidden reference across records defines a different experiment. The finite fourth-moment identity justifies this projector reconstruction; it supplies no general Haar average or coercivity estimate for nonpolynomial spectral observables.

`ARGUED` **How many native references measure the weight in a known plane?** Let the inputs span a real plane $E$. Prepare repeated copies of the target and measure its normalized squared overlap $p_r$ with reference $r$. Two same-frame inputs are orthogonal, so the sum of their readings gives the in-plane weight $F$. For cross-frame inputs, $E$ contains exactly three native rays, one from each frame. Their unoriented axes are equally spaced on the projective circle of the plane. Their rank-one projectors sum to $3P_E/2$, where $P_E$ is the orthogonal projector onto $E$. Hence $F=2(p_a+p_b+p_c)/3$. Two and three references, respectively, are minimal. For example, if no reference from one frame is measured for a cross-frame plane, every pure ray of that frame reads $1/4$ against every measured reference, yet its weight in $E$ can be $1$ or $1/3$. To handle arbitrary input pairs with a fixed bank, take three references from each of the three frames. Normalization supplies the fourth probability in each frame. Omitting two rays in one frame makes those two pure targets indistinguishable, even though some input plane separates them.

`ARGUED` Suppose each reading has absolute error at most $\delta$. Take the midpoint of the largest and smallest $F$ compatible with the observations. For a cross-frame plane and a real mixture, the exact worst-case error is $\min(1/2,2\delta)$. For a known pure real spinor it falls to $\min(1/2,4\delta/3)$. The difference of two pure-state projectors, compressed to $E$, has at most one positive eigenvalue. If the compression has trace $T\ge0$, at least one of the three equally spaced rays reads a difference of at least $3T/4$. Take an in-plane state perpendicular to one of those rays and a second state normal to the plane. The three differences are $0,3/4,3/4$, and none of the remaining native references increases the maximum. The error factor thus depends on the geometry of the allowed pure states. [Sharp error bounds and integer-coordinate checks for every input pair](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7352504350)

<a id="ou-sharp-native-reference-budget"></a>

**How many references identify a native endpoint exactly?** `ARGUED` Fix one unknown endpoint $q\in V$ and query one labelled native reference on a fresh preparation of that endpoint each time. Retain the Bell or Pauli mean model above with known common $B\in\mathbb R$ and $G>0$, and suppose every report satisfies $|\widehat m_r-(B+G\kappa(q,r))|\le\epsilon$, where $\epsilon\ge0$. Errors may vary arbitrarily between reports, including repeats of a reference. Put $\eta=\epsilon/G$ and count mean reports in the worst case. The frozen classical RH theorem and the established prime-score secant bound supply positive gain. The counts below additionally use the deterministic endpoint, repeatable preparation and per-report error premises.

The four axial rays form one orthonormal basis. Split the eight rays $(1\pm i\pm j\pm k)/2$ by the product of their three imaginary signs to obtain two more orthonormal bases. Distinct sign triples in one part differ in two positions, while triples in different parts differ in one or three positions, giving inner products $0$ or $\pm1/2$, respectively. Axial and half-integral units also have inner product $\pm1/2$. Thus $\kappa$ is $1$ on the same ray, $0$ on different rays in one basis, and $1/4$ across bases. The minimum query counts for exact identification of $q$ are

| Normalized error per report | Fixed reference queries | Adaptive reference queries |
| --- | --- | --- |
| $0\le\eta<1/8$ | $9$ | $5$ |
| $1/8\le\eta<3/8$ | $11$ | $11$ |
| $\eta\ge3/8$ | Impossible | Impossible |

For $\eta<1/8$, the three closed error intervals for the normalized report $(\widehat m_r-B)/G$ are disjoint. A fixed scheme needs three references in every basis, since two omitted rays in one basis agree at every measured reference. Three per basis also suffice. A self-score $1$ identifies the ray, and otherwise the missing ray in the unique basis giving three zeros is the endpoint. Adaptively, query one ray in a first basis. A self-score identifies it, while a zero leaves three rays in that basis, resolved by at most two further self-tests. A cross-basis score leaves eight candidates in the other two bases. Query a ray in one of those bases. Its self-score identifies it, a zero leaves three in its basis, and a cross-basis score leaves all four in the third basis. At most two or three further self-tests, respectively, finish within five queries. For the lower bound, the first two reports can both be exactly $1/4$, leaving at least one whole unqueried basis. Its four candidates all give $1/4$ outside that basis, and a zero-response branch to any query within it excludes at most one candidate. At least three further queries are necessary.

For $1/8\le\eta<3/8$, let every normalized report be $1/8$. Every never-queried candidate has ideal score $0$ or $1/4$ at each queried reference and remains feasible. Fewer than eleven queries leave at least two such candidates, also for adaptive schemes and repeats. Conversely, query eleven distinct references. A self-score produces a report strictly above $5/8$, and every other score produces one strictly below $5/8$. Eleven misses identify the omitted ray. For $\eta\ge3/8$, any cross-basis pair has maximum score difference exactly $3/4$ over all twelve references. The coordinatewise midpoint gives reports compatible with both endpoints at every query, including repeats and adaptive choices. This assigns both equality thresholds $1/8$ and $3/8$ to their stated regimes.

`ARGUED` Nine fixed exact readings also recover every rational projective endpoint. The four fidelities in each basis sum to $1$, so omitting one per basis allows completion of the full table and use of the projector inverse above. Fewer than nine of these twelve available references omit two in some basis, and the native ambiguity already proves necessity. With a common positive per-report error, the rays $[1+ti]$ approach $[1]$ as nonzero rational $t\to0$. Continuity of the twelve fidelities makes the midpoint reports feasible for sufficiently close pairs. Exact identification of all rational rays therefore has no uniform positive error tolerance. The sharp table concerns deterministic native projective endpoints, while the underlying trial count for each mean report still uses the sampling budget above.

### D.6.2.1 How small an endpoint difference can four calibrated gate settings detect? {#ou-four-native-hopf-gain}

`ARGUED` Use the same unit Hopf axis $v=(x,y,z)$ on every prepared copy and read the output direction in three dimensions. Apply the empty instruction and addresses $30030,462,2730$, undoing the known left rotation on each reading. For a gate $q\mapsto Lq\bar R$, the effective body axis is then $\bar RvR$. The four body axes $M_jv$ are, in order,

$$
(x,y,z),\qquad(y,z,x),\qquad(-z,x,-y),\qquad(z,-x,-y).
$$

Suppose two candidate endpoints have projective spinor distance $\theta\in[0,\pi/2]$. Their relative action in body coordinates is a rotation by $2\theta$ around a unit axis $u$. Setting $j$ gives vector chord separation $2\sin\theta\sqrt{1-(u^\mathsf{T}M_jv)^2}$. For every $u,v$ the largest of the four measured chords is at least $2\sin\theta/\sqrt3$, with optimal coefficient. Hence two endpoints fitting the same observation within chord error $\epsilon$ must satisfy $\sin\theta\le\sqrt3\,\epsilon$.

`ARGUED` The required extremum is $\max_{u,v}\min_j|u^\mathsf{T} M_jv|=\sqrt{2/3}$ for unit vectors. Let $e_j$ be the signs of the projections. Reverse $u$ to make the first sign positive and allow either sign for a zero projection. For positive $w_j$, the minimum is at most $\|\sum_j w_j e_j M_j\|_{\mathrm{op}}/\sum_jw_j$. Use weights $(2,2,1,1)$ for sign patterns $+-+-$ and $+--+$. Both weighted sums have squared largest singular value $24$. Use equal weights for the other patterns. The squared largest singular value is $9$ for $++--$ and at most $10$ for the others, as one can check in those other cases by the maximum absolute row sum after multiplying the sum matrix by its transpose. This proves the upper bound. At $u=(1,-1,0)/\sqrt2$ and $v=(1,-1,1)/\sqrt3$, the four projections multiplied by $\sqrt6$ are $2,-2,-2,2$ in order, attaining the claimed endpoint bound.

Continue with [calibration of the constant-speed S-arc](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-s-arc-calibration).
