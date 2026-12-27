# Heralded exact readout of an addressed admission mask {#ou-native-tangent-mask-permanent}

At a fixed terminal point, consider a nonempty finite set of known candidate unit departure vectors and an occurrence with $q_*(z)>0$. Identify parallel and antiparallel vectors, since all original labels in such a class have the same admission bit. Write the $m$ distinct unoriented directions as $V_1,\ldots,V_m$. Every unit incoming tangent $T$ is promised. The output is the right-join mask on these classes
$$
 S(T)=\{i:\langle V_i,T\rangle=0\}.
$$
The mask on original addresses is recovered by copying each class bit to its member addresses. Supply at most $k$ copies of the real incoming tangent ket in a common orthonormal frame. At every actual occurrence and chosen address, the fresh phase state is independent of $T$ and is supplied in tensor product with the tangent and the consumer memory. The phase optimum $q_*(z)$ uses the same accepted-pair cap and classical address rules as the joint protocol, with exactness at every actual occurrence. One joint protocol must be exact for every $(z,T)$ in the product promise.

Every exact joint instrument has zero success probability on every nonempty mask. The empty mask has zero success for $k<m$ and first permits positive success when $k=m$. At that copy cap its optimal probability at any empty-mask tangent is
$$
 q_*(z)\,\frac{m!}{\operatorname{per}(G)}
 \prod_{i=1}^m|\langle V_i,T\rangle|^2,\qquad G_{ij}=\langle V_i,V_j\rangle.
$$
For $k>m$ its optimal probability is $q_*(z)\|\Pi_k T^{\otimes k}\|^2$, where $\Pi_k$ is the orthogonal projection in $\operatorname{Sym}^k(\mathbb C^3)$ onto
$$
 \left(\sum_{i=1}^m\operatorname{Sym}^k(V_i^\perp)\right)^\perp .
$$
These are attainable probabilities whenever the phase-only optimum is attained and supremum values otherwise. The remaining probability goes to the inconclusive outcome.

[Single guard and common phase-source contract](appendix-g-native-invariant-profile-costs.md#ou-native-tag-universal-right-guard) · [Virtual-tag bound](appendix-g-native-invariant-profile-costs.md#ou-native-tag-gram-resource-profile)

The empty-mask incoming vectors form a nonempty real open cone, up to normalization. Their degree-$k$ powers span the entire symmetric space, so every map announcing any fixed nonempty mask vanishes identically. For a protocol taking fewer copies on some branches, pad to the common cap with unused copies. The aggregate CP map for each reported mask then acts on the same symmetric input space. A map announcing the empty mask must annihilate all powers on each hyperplane $V_i^\perp$. Real powers on each hyperplane span its complex symmetric power. Hence every such map acts only on the range of $\Pi_k$. For any occurrence, regard the empty-mask branch as a map from the tangent tag to the phase output, using the supplied phase states and summing over the allowed classical histories. The requirement that its output lie on the exact phase target line extends from real tangent powers to the whole symmetric space by linearity of the Kraus operators. Thus running this branch with any fixed unit tag in the symmetric space gives a phase-only protocol that is exact at every occurrence. At the occurrence and tangent where the upper bound is evaluated, use the normalized projection of $T^{\otimes k}$ as that fixed tag if the projection is nonzero. This protocol has success probability at most $q_*(z)$. Restoring the squared projection norm gives the upper bound for the actual tag. Projection onto the range of $\Pi_k$ followed by phase recovery realizes the bound and certifies the empty mask, since every nonempty mask lies in the projection kernel.

Identify a symmetric tensor $A$ with the homogeneous polynomial $T\mapsto\langle A,T^{\otimes k}\rangle$ on real coordinates. It annihilates the $i$th hyperplane exactly when its polynomial is divisible by $\langle V_i,T\rangle$. To prove this, make the form the first coordinate and evaluate at zero in that coordinate. The restrictions hold as complex polynomial identities since they hold on the whole real hyperplane. The $m$ forms are pairwise nonassociated irreducibles, so divisibility by each is equivalent to divisibility by their product. Thus the projection has rank zero for $k<m$, and for $k=m$ its range is the line spanned by the symmetrized tensor $A=\operatorname{Sym}(V_1\otimes\cdots\otimes V_m)$, where $\operatorname{Sym}$ is the permutation average. The product polynomial is nonzero at any empty-mask tangent. For higher $k$ multiply it by a degree-$k-m$ power of a linear form nonzero there, proving positive projection at every such tangent.

For the norm of $A$, the symmetric projection is the average over the $m!$ permutation operators. Pairing its output with $V_1\otimes\cdots\otimes V_m$ gives
$$
 \|A\|^2=\frac1{m!}\sum_{\pi\in S_m}\prod_i\langle V_i,V_{\pi(i)}\rangle
 =\frac{\operatorname{per}(G)}{m!}>0 .
$$
Pairing with $T^{\otimes m}$ gives the product of the $m$ directional cosines. This yields the stated sharp probability, even when the Gram matrix has rank less than $m$.

For three unit departure directions, with $\rho_{ij}=\langle V_i,V_j\rangle$, the denominator is $1+\rho_{12}^2+\rho_{13}^2+\rho_{23}^2+2\rho_{12}\rho_{13}\rho_{23}$. The three-copy tag amplitude is $\sqrt{6/\operatorname{per}(G)}\prod_{i=1}^3\langle V_i,T\rangle$, the normalized symmetric trilinear contraction evaluated at $T,T,T$.

## Eight calibrated native addresses

Use the second rational calibration with $\varepsilon>0$ rational and sufficiently small. Let $N$ be the Gauss map on the regular belt, $P_\varepsilon=N^{-1}(Q_\varepsilon)$ and $P_{g,\varepsilon}=N^{-1}(gQ_\varepsilon)$ for the bilateral normal action at address $g$. The physical unit departure $V_g(\varepsilon)$ is the normalized geodesic logarithm $\exp_{P_\varepsilon}^{-1}(P_{g,\varepsilon})$, in the common registered orthonormal frame. The eight addresses are $30030,1155,546,21,1430,55,26,1$. Their limiting normal columns have minimum absolute triple determinant four. The inverse Gauss differential at the limiting point is invertible, and the scaled departure logarithms converge to the images of the columns under this differential. Consequently the actual normalized directions have nonzero triple determinants for all sufficiently small positive $\varepsilon$.

Write $G(\varepsilon)_{gh}=\langle V_g(\varepsilon),V_h(\varepsilon)\rangle$. All eight hyperplanes are distinct. At any empty-mask tangent, the first positive exact joint success occurs with eight tangent copies, and its probability is $q_*(z)8!\prod_g|\langle V_g(\varepsilon),T\rangle|^2/\operatorname{per}(G(\varepsilon))$. The six-bit register in the geometric construction encodes any of the 37 masks once the mask is known. [Eight native guard directions and register](appendix-g-native-relative-rotation.md#ou-native-eight-short-guard-patterns)

## A three-rotation product distinguishes identical pair data {#ou-native-tangent-mask-triple-rotation}

For three guards, put $P_i=V_iV_i^{\mathsf T}$ and $R_i=2P_i-I\in\mathrm{SO}(3)$. The matrix $R_i$ is the half-turn about the unoriented guard line. Write $f_{ij}=\operatorname{tr}(P_iP_j)$ and $B=\operatorname{tr}(P_1P_2P_3)$. Multiplying the three rank-one projectors gives the real third-order Bargmann invariant
$$
 B=\langle V_1,V_2\rangle\langle V_2,V_3\rangle\langle V_3,V_1\rangle .
$$
The Gram permanent is $1+\sum_{i<j}f_{ij}+2B$. Expanding the product of the three half-turns gives
$$
 \operatorname{tr}(R_1R_2R_3)=3-4\sum_{i<j}f_{ij}+8B .
$$
Thus the pair overlaps and one trace of a three-rotation product determine the exact normalization for three-copy success. Both formulas depend on the unoriented lines and are invariant under a common change of orthonormal frame. [Bargmann invariants and their measurement](https://doi.org/10.1088/1367-2630/ad1a27)

For an exact separation, choose two Gram matrices with diagonal entries one, $\rho_{12}=\rho_{13}=1/3$ and $\rho_{23}=\pm1/3$. Both are positive definite by strict diagonal dominance, so both are realized by real unit vectors in dimension three. Use tangent $T=V_1$ in each realization. The three pair overlaps are all $1/9$, and the tangent overlap squares are $(1,1/9,1/9)$ for both. The Bargmann invariants are $\pm1/27$ and the half-turn product traces are $53/27$ and $37/27$. The normalized three-copy success probabilities are respectively $1/19$ and $1/17$.

This separates the three-copy probability even from all frame-invariant data of each labeled pair of rays, including pairs with $T$. Two labeled pairs of real rays with the same squared overlap are related by a proper rotation. Indeed choose unit lifts with the same signed pairing, extend the isometry between their spans, and choose the orientation of the orthogonal complement to make the extension proper. Thus any deterministic estimator based on these pair data has worst-case absolute error at least $1/323$ on the two examples. The same lower bound holds for worst-case mean absolute error of a randomized estimator by the triangle inequality. The triple product trace with the shared pair data gives both probabilities exactly. The ordered product here is the ordinary rotation-matrix product used as an observation in the Ternion Field Transformer manuscript. This example uses its trace on half-turns. [Ordered triple products in TFT](https://github.com/the-omega-institute/ternion-field-transformer/blob/c20711f987e7904abe0862e169f5c8f3d7fc2b3f/paper/main.tex)

For the eight calibrated gates, the same triple invariant reconstructs the entire physical Gram matrix up to independent signs on its directions. Use address $30030$ as the anchor, numbered $1$. All seven anchor overlaps are nonzero. In the limiting chart, the inverse-Gauss pullback metric from the [four-probe calculation](appendix-g-native-relative-rotation.md#ou-native-four-short-tangent-probes) is proportional to $S=I+(M-1)ww^{\mathsf T}$ with $w=(1,1,1)/\sqrt3$ at the common limit. The anchor column $(5,-4,-1)$ is perpendicular to $w$. Its $S$ pairings with the other seven columns are therefore their ordinary integer dot products $31,27,-2,5,20,24,21$ in address order. They remain nonzero upon physical normalization and for sufficiently small positive $\varepsilon$ by continuity.

Choose unit lifts with $G_{1i}>0$ for $i>1$. Then $G_{1i}=\sqrt{f_{1i}}$ and $G_{ij}=B_{1ij}/\sqrt{f_{1i}f_{1j}}$ for $1<i<j$, where $B_{1ij}=\operatorname{tr}(P_1P_iP_j)$. Thus seven anchor overlaps and twenty-one anchored Bargmann invariants determine the physical Gram and its permanent exactly. Equivalently, all pair overlaps and those twenty-one three-rotation product traces determine it. Changing the original lifts conjugates $G$ by a diagonal sign matrix and leaves every permanent monomial unchanged. Given the eight tangent overlap squares, either set of readings therefore fixes the exact eight-copy success factor.

## Optimal stopping and the nearest-guard failure exponent {#ou-native-tangent-mask-stopping}

For the same guard directions, an instrument can test for an empty mask after each arriving tangent copy. One such instrument attains the optimal success probability at every copy horizon, so it also minimizes mean time to an empty-mask certificate at every empty-mask input. For fixed directions and fixed empty-mask $T$, its failure probability has leading term $\nu a^{2k}$, where
$$
 d_i=|\langle V_i,T\rangle|^2,\qquad a=\max_i\sqrt{1-d_i},\qquad
 \nu=\#\{i:1-d_i=a^2\}.
$$
This is the tangent certificate's failure probability. With a capped phase source the joint success probability at horizon $k$ is the tangent success factor times the phase optimum $q_*(z)$.

### One instrument for all horizons

Write $H=\mathbb C^3$, $H_i=V_i^\perp$ and
$$
 E_k=\operatorname{proj}_{\sum_i H_i^{\otimes k}}\quad\text{on }H^{\otimes k},\qquad E_0=I.
$$
The sum is invariant under permutations, and its projection to the symmetric space is $\sum_i\operatorname{Sym}^k H_i$. Thus on $T^{\otimes k}$ the failure probability $\|E_k T^{\otimes k}\|^2$ agrees with the complement of the optimal success probability above. Since $\sum_i H_i^{\otimes(k+1)}\subseteq(\sum_i H_i^{\otimes k})\otimes H$, one has $E_{k+1}(E_k\otimes I)=E_{k+1}$. Measure $\{I-E_k,E_k\}$ at step $k$. On the first outcome stop with a certificate. On the second retain the unnormalized projected state and request another copy. Induction gives $E_kT^{\otimes k}$ on the branch still waiting at step $k$.

Count the time to a certificate as infinite on any run that never produces one. Any exact protocol is bounded by the finite-copy result at each horizon, including one with randomized stopping. Sum the resulting lower bounds on the waiting probabilities to obtain the minimum mean copy cost $\sum_{k\ge0}\|E_kT^{\otimes k}\|^2$ on empty masks. For comparison, measuring the projector onto $V_i$ on fresh copies until success for each $i$ in turn gives a mean of $\sum_i d_i^{-1}$. Conversely, failure to certify the complete mask has probability at least $(1-d_i)^k$ at horizon $k$ for each $i$, since $H_i^{\otimes k}$ is in the failure space. At horizon zero the failure probability is one. Hence the optimal mean is between $\max_i d_i^{-1}$ and $\sum_i d_i^{-1}$. A nonempty mask has no finite certification event under this test.

### A uniform lower bound for the sum of failure projections

Let $K_{i,k}=\operatorname{Sym}^k H_i$, $P_{i,k}$ its orthogonal projection and $D_k$ the summation operator from the Hilbert direct sum $\bigoplus_i K_{i,k}$ into $\operatorname{Sym}^k H$. For fixed distinct guard directions there is $c>0$ such that for all sufficiently large $k$,
$$
 \sum_i P_{i,k}=D_kD_k^\dagger\ \ge\ c\, E_k\big|_{\operatorname{Sym}^k H}.
$$
For one direction this holds with $c=1$. For at least two, let $L$ range over the finitely many lines of intersection $H_i\cap H_j$, and put $I_L=\{i:L\subset H_i\}$. Choose a real unit vector $l$ on each line $L$ and a real unit vector $u_{i,L}$ in $H_i$ perpendicular to $l$. For each $i\in I_L$, let $w_{i,L,n}$ be the unit symmetric tensor with $k-n$ factors $l$ and $n$ factors $u_{i,L}$. These vectors for $0\le n\le k$ form an orthonormal basis of $K_{i,k}$.

If $H_i\cap H_j=L$, the cross-basis inner product between $w_{i,L,n}$ and $w_{j,L,r}$ is zero for $r\ne n$ and is $\langle u_{i,L},u_{j,L}\rangle^n$ for $r=n$. At $n=0$ use the common vector $l^{\otimes k}$. This follows by expanding the unit tensors in equal-weight sums over placements of the $n$ transverse factors, since each $u$ is orthogonal to $l$. Let $G_{L,n}$ be this Gram matrix for all $i\in I_L$ at a fixed $n$. The matrices for large $n$ converge to identity because all off-diagonal magnitudes of the transverse pairings are strictly less than one. Consequently there is $\kappa\in(0,1]$ that bounds their positive eigenvalues from below for every $L$ and every $n\ge0$, including the finite set of early matrices.

Take $x=(x_i)\perp\ker D_k$ and let $b_{L,n}$ collect the coefficients $\langle w_{i,L,n},x_i\rangle$ for $i\in I_L$. If $b$ belongs to $\ker G_{L,n}$, the direct-sum vector with components $b_i w_{i,L,n}$ on $I_L$ and zero elsewhere belongs to $\ker D_k$. It follows that $b_{L,n}\perp\ker G_{L,n}$. In the expansion of $\|D_kx\|^2$, all pairs of distinct indices occur at their unique common line. The cross terms with $n\le R$ therefore sum to
$$
 \sum_L\sum_{n=0}^{R} b_{L,n}^\dagger(G_{L,n}-I)b_{L,n}
 \ \ge\ -(1-\kappa)\sum_L\sum_{n=0}^{R}\|b_{L,n}\|^2 .
$$
Here $R$ will be fixed before taking $k$ large. For a fixed $i$, the truncated bases at distinct lines in $H_i$ become mutually orthogonal as $k\to\infty$. In fact for two unit line vectors $l,l'$ the overlap of modes $n,r\le R$ is at most
$$
 \sqrt{\binom{k}{n}\binom{k}{r}}\,|\langle l,l'\rangle|^{\,k-n-r}.
$$
In the placement expansion at least $k-n-r$ positions pair the line vectors and all other factors have magnitude at most one. There are finitely many modes for fixed $R$, so the Gram matrix at each $i$ tends to identity. It follows that the coefficient square sum in the cross-term bound is at most $(1+o(1))\sum_i\|x_i\|^2$.

Let $\rho<1$ be the maximum magnitude of a transverse pairing for distinct $i,j$ at their common line. By Cauchy–Schwarz in each shared-line mode expansion, the absolute sum of cross terms with $n>R$ is at most $(m-1)\rho^{R+1}\sum_i\|x_i\|^2$. Choose $R$ with this coefficient at most $\kappa/4$. For large $k$ the diagonal term $\sum_i\|x_i\|^2$ and the two cross-term estimates then give $\|D_kx\|^2\ge(\kappa/2)\sum_i\|x_i\|^2$. The positive eigenvalues of $D_k^\dagger D_k$ and $D_kD_k^\dagger$ coincide, proving the claimed bound on the range of $E_k$.

### Leading term at each fixed empty-mask tangent

Put $v=T^{\otimes k}$ and $S_k=\sum_i P_{i,k}$. The preceding estimate gives an inverse for $S_k$ of norm at most $1/c$ on its range. Since $S_k E_kv=S_kv$, it follows that
$$
 \|E_kv-S_kv\|\le c^{-1}\sum_{i\ne j}\|P_{j,k}P_{i,k}v\|.
$$
Each term is $\|\operatorname{proj}_{H_j}\operatorname{proj}_{H_i}T\|^k$. For $m\ge2$ let $b$ be the maximum of the inside norms. Then $b<a$. To see strictness, equality would require that the first projection has norm $a$ and already lies in the second plane. For an empty mask, $T=\operatorname{proj}_{H_i}T+\langle V_i,T\rangle V_i$ has nonzero second term. Projecting onto $H_j$ then gives two orthogonal components, the first of norm $a$ and the second of strictly positive norm because the guard lines are distinct. This contradicts the definition of $a$.

Also, the cross inner products in $\|S_kv\|^2$ are bounded by the same double-projection terms times $\max_i\|P_{i,k}v\|=a^k$. Expanding and using the last bound yields
$$
 \|E_kT^{\otimes k}\|^2=\sum_i (1-d_i)^k + O((ab)^k).
$$
If $b=0$, the cross terms and the norm error vanish. For $m\ge2$ an empty-mask tangent has $0<a<1$, so the exact failure exponent is $-\log(1-\min_i d_i)$ and the leading coefficient is $\nu$. For one guard the failure probability is exactly $(1-d_1)^k$, including immediate success at the first copy when $d_1=1$. If a tangent approaches only one guard plane while its other $d_i$ stay positive and bounded away from zero, the mean bounds above give $d_i^{-1}+O(1)$ for that nearest guard. All of these quantities use the physical departure directions in the registered tangent metric.

### Isotropic incoming lines

For a uniformly distributed real unit tangent on the sphere, the optimal tangent failure has the asymptotic
$$
 \mathbb E_T\|E_kT^{\otimes k}\|^2=\frac{m\sqrt{\pi}}{2\sqrt{k}}+O(k^{-1}).
$$
For each guard, the absolute coordinate $u=|\langle V_i,T\rangle|$ is uniform on $[0,1]$. Therefore its single-plane contribution is $\int_0^1(1-u^2)^k\,du=\frac12\operatorname{B}(1/2,k+1)=\frac{\sqrt\pi}{2\sqrt k}+O(k^{-3/2})$ by the beta integral and Stirling's formula.

The norm and cross-term bounds above also give a uniform error bounded by a constant times $\sum_{i\ne j}\|P_{j,k}P_{i,k}T^{\otimes k}\|$, since all projections are contractive and $\|S_k\|\le m$. At the common line $L$ of $H_i$ and $H_j$, let $r=|\langle u_{i,L},u_{j,L}\rangle|<1$. Orthogonality of the common and transverse modes gives
$$
 \|\operatorname{proj}_{H_j}\operatorname{proj}_{H_i}T\|^2
 =|\langle l,T\rangle|^2+r^2|\langle u_{i,L},T\rangle|^2
 \le 1-(1-r^2)(1-|\langle l,T\rangle|^2).
$$
Since $|\langle l,T\rangle|$ is also uniform on $[0,1]$, the expected $k$th power of the double-projection norm is at most $\int_0^1 e^{-k(1-r^2)(1-u)/2}\,du=O(k^{-1})$. Summing over the fixed family gives the stated asymptotic. Consequently the optimal test certifies almost surely under isotropic input, but its mean copy count averaged over those inputs diverges.

## Rank-three constraints recover the eight-guard Gram from pair magnitudes {#ou-native-tangent-mask-rank-three}

For three guards, opposite third-order Bargmann signs can give the same pair data. For four or more generic lines in real dimension three, the global rank constraint supplies additional information. In particular the matrix $G(\varepsilon)$ of the eight native guards is determined up to independent signs by its complete set of pair magnitudes at all sufficiently small positive $\varepsilon$. The reconstruction persists under sufficiently small measurement error.

Consider one anchor with nonzero overlap with every guard. Orient the other seven lifts to make their pairings with the anchor positive. This fixes the sign convention for the Gram. For each set of four indices containing the anchor, the three magnitudes away from the anchor then have eight possible choices of signs. The correct matrix has determinant zero. If only one of the eight candidates has determinant zero on each of a family of four-index sets whose nonanchor triples cover every nonanchor pair, the magnitudes determine the entire Gram.

The required coverage and uniqueness have a finite certificate in the limiting native chart. Number the eight columns of the second rational calibration from $0$ to $7$ in their listed order, so address $30030$ has index zero. Write $d_i$ for the integer columns and $s_i$ for the coordinate sum of $d_i$. Three times the unnormalized limiting physical Gram has entries
$$
 Q_{ij}=3(d_i\cdot d_j)+(14+6\sqrt6)s_i s_j .
$$
Positive diagonal normalization preserves zero determinants, including after any chosen entrywise sign flips. Independent direction flips have the same property, so the check can use the original columns with all anchor entries held fixed. Take the seven nonanchor triples
$$
 (1,2,3),\ (1,4,5),\ (1,6,7),\ (2,4,6),\ (2,5,7),\ (3,4,7),\ (3,5,6).
$$
Their pairs cover the twenty-one nonanchor edges once. In $\mathbb F_{29}$ the substitution $\sqrt6\mapsto 8$ respects $(\sqrt6)^2=6$. On each four-index matrix, fix the anchor row and column and use each of the seven nontrivial joint sign flips of the three other symmetric entries. The products of the seven resulting determinants, modulo $29$ in the displayed order, are
$$
 (22,13,3,25,20,27,17).
$$
These values can be reproduced by substituting $Q_{ij}\equiv 3(d_i\cdot d_j)+4s_i s_j\pmod{29}$, applying each symmetric entry flip, and expanding $\det A=\sum_{\sigma\in S_4}\operatorname{sgn}(\sigma)\prod_{i=0}^3 A_{i,\sigma(i)}$. Their nonvanishing proves that every incorrect sign choice has nonzero determinant over the real limiting metric. The correct choices have determinant zero by rank three. By continuity, the same uniqueness holds for the physical unit departures throughout a small positive scale interval. [Calibration and the pullback metric](appendix-g-native-relative-rotation.md#ou-native-four-short-tangent-probes) · [The eight limiting columns](appendix-g-native-relative-rotation.md#ou-native-eight-short-guard-patterns)

For a stability bound, the wrong normalized determinants at the limit are bounded below in magnitude, block by block, by $10^{-4}(77,275,330,6,17,57,14)$. To reproduce these rational lower bounds, compute each wrong determinant as $a+b\sqrt6$ with integer $a,b$. Substitute the endpoints of $2449489742783178/10^{15}<\sqrt6<2449489742783179/10^{15}$ to bracket the determinant and all four positive diagonal entries of $Q$. Divide the lower bound on the determinant magnitude by the product of the upper bounds on those diagonal entries. The normalization formula is $\det G=\det Q/\prod_i Q_{ii}$ on each block. In a sufficiently small positive scale interval a common lower bound is then $\gamma=3/10000$. With entry magnitudes known to accuracy $\delta$ and clipped to $[0,1]$, every candidate determinant changes by at most $64\delta$. Indeed each column change has Euclidean norm at most $2\delta$, each original or perturbed column has norm at most two, and a four-term telescoping column expansion gives the bound. Thus selecting the smallest absolute determinant in each set gives the correct signs for $128\delta<\gamma$. The signed entries thereafter have the original magnitude error. This use of pair data relies on having all twenty-eight magnitudes of the registered configuration and its dimension constraint.

For the generic claim, fix one anchor and any putative sign change of a nonanchor edge $ij$, with all anchor entries fixed. Choose a four-index set containing the anchor, $i,j$, and a third nonanchor index. In its first three coordinates, take a positive definite Gram block $A=I+t(E_{ij}+E_{ji})$ with $0<t<1$. Choose a positive anchor correlation vector $x$ normalized so $x^{\mathsf T}A^{-1}x=1$. The block matrix with diagonal anchor entry one has rank three and realizes four real unit vectors. Flipping $ij$ changes this quadratic form by $4tx_i x_j/(1-t^2)>0$, irrespective of flips of the other two edges, which are zero in this witness. Hence the wrong determinant is a nonzero real-analytic function on the configurations of four unit vectors, so its zero set has empty interior. There are finitely many sign choices for a fixed number of guards. Excluding their vanishing sets and the set of zero anchor overlaps gives the generic recovery claim.

## Fourteen pair magnitudes suffice at the native calibration {#ou-native-tangent-mask-fourteen-pairs}

The eight physical guard lines can be recovered, up to a common orthogonal frame, from fourteen specified pair magnitudes for all sufficiently small positive $\varepsilon$. Number the native addresses from $0$ to $7$ in the order of the second rational calibration. Read the pairs at distance one or two in the list
$$
 (0,1,5,6,2,4,3,7)
$$
and the pair $(0,7)$. The first thirteen magnitudes leave sixty-four candidates at the limit. The final magnitude separates the actual configuration from every other candidate by more than $17/500$.

To enumerate the first three lines, put them in a common frame with unit lifts $(1,0,0)$, $(\alpha,y,0)$, and $(\beta,z,\sqrt{1-\beta^2-z^2})$. Here $\alpha,\beta$ are the magnitudes paired with the first line, $y=\sqrt{1-\alpha^2}>0$, and $z=(s\eta-\alpha\beta)/y$, where $\eta$ is the remaining magnitude and $s=\pm1$. Keep a choice if its last radicand is nonnegative. Every compatible triple has a representative in this list by orienting the second and third lifts to have positive pairing with the first and choosing the signs of the frame axes.

Each later line uses the immediately preceding two lines as references. For known unit lifts $a,b$, let $c=a\cdot b$, $D=1-c^2$, and $n=(a\times b)/\sqrt D$. If the two measured magnitudes are $p,q$, the possible plane components are
$$
 x_s=\frac{p-scq}{D}a+\frac{sq-cp}{D}b,\qquad s=\pm1.
$$
They solve the two signed pairing equations with first pairing $p>0$. For each $s$ with nonnegative remaining squared norm, the candidates are $x_s\pm\sqrt{1-\|x_s\|^2}\,n$. This lists all compatible unit lines since fixing the sign of the first projection fixes the overall lift sign.

For the finite certificate at the limit, use $M_{ij}=|Q_{ij}|/\sqrt{Q_{ii}Q_{jj}}$ with $Q_{ij}$ from the preceding section. Substituting the measured entries $M_{ij}$ in the formulas gives one initial triple and respectively $2,4,8,16,64$ partial configurations after adding lines $6,2,4,3,7$. For a final candidate with last lift $v$, bracket $\bigl||v_1|-M_{07}\bigr|$, where $v_1$ is the first coordinate in the frame above. Of the sixty-four brackets, sixty-three have lower endpoint greater than $17/500$ and one contains zero. The exact native configuration realizes the observations and must be that remaining candidate.

These inequalities can be reproduced using outward rational interval operations. Start with the preceding interval for $\sqrt6$. Round each operation's lower and upper endpoints outward to multiples of $10^{-30}$ and enclose each square root by grid endpoints at spacing $10^{-15}$ via their squares. A negative squared-norm interval discards a sign. A positive interval produces both normal signs. Every feasibility test has a strict sign, and all denominators have a positive lower bound where used. The formulas and the final residuals are continuous on these branches. For sufficiently small positive $\varepsilon$ the same candidate count, strict separation and existence of an actual solution persist for the physical directions. Small errors in the fourteen magnitudes preserve the branch selected by the smallest closing residual. [Eight native directions and physical calibration](appendix-g-native-relative-rotation.md#ou-native-eight-short-guard-patterns)

### Fourteen is optimal for reconstruction on an open set

Fix any list of at most thirteen pairs of eight labeled real lines. Its squared-overlap data cannot distinguish all configurations up to a common orthogonal frame throughout any nonempty open set of configurations. More precisely, no such open set consists exclusively of configurations whose data have a unique fiber up to frame. Squaring the observed magnitudes preserves exactly the fibers and gives smooth measurement functions.

Let $X=(\mathbb{RP}^2)^8/\mathrm{SO}(3)$ be the compact orbit space. Using $\mathrm{SO}(3)$ gives the same orbits as using $\mathrm{O}(3)$ because $-I$ fixes every line. The free stratum $X_{\rm f}$ is a smooth manifold of dimension $16-3=13$. A nonidentity rotation of angle other than $\pi$ can fix only its axis line. A half-turn can fix the axis line and all lines in its perpendicular plane. Thus the configurations with a nontrivial stabilizer lie in a finite union of families specified by an axis and a choice of axis or perpendicular plane for each labeled line. Each such family has parameter dimension at most $2+8=10$ before taking the quotient. These families are smooth images of products of projective-line bundles over the axis space, with every factor over the same axis. They cover the configurations with a nontrivial stabilizer. In particular they have empty interior in $(\mathbb{RP}^2)^8$, and their measurement images have Hausdorff dimension at most ten. The free stratum is open and dense.

For fewer than thirteen measurements, any open set in the free stratum contains a neighborhood where the differential has constant rank strictly below thirteen. Choose a point of maximal differential rank in the open set and use the constant-rank theorem there. Such a neighborhood contains distinct free configurations with the same data. For exactly thirteen measurements, use the same argument if the differential never attains full rank on the proposed open set.

Otherwise let $F$ be the thirteen-measurement map and $B=F(X\setminus X_{\rm f})$. The set $B$ is compact, and $Y=\mathbb R^{13}\setminus B$ is connected. Indeed for each of two points of $Y$, the rays from that point through $B$ form a set of Hausdorff dimension at most eleven. One can join the points by two straight segments through a third point outside both ray sets. The restriction $F:F^{-1}(Y)\to Y$ is a smooth proper map between thirteen-dimensional manifolds without boundary. The inverse image of a compact set in $Y$ is closed in the compact orbit space and consists entirely of free configurations. The parity of the size of a regular fiber is constant on connected $Y$. It is zero because $Y$ includes points outside the compact image of $X$. Equivalently, for a path transverse to the proper map the inverse image is a compact one-dimensional manifold whose boundary contains the fibers of its endpoints. [Degree modulo two](https://press.princeton.edu/books/paperback/9780691048338/topology-from-the-differentiable-viewpoint)

A point of full differential rank in the proposed open set has an open neighborhood of measured values by the inverse function theorem. Some value in this neighborhood lies in $Y$ and is regular for the proper map, since $B$ has empty interior and Sard's theorem excludes a measure-zero set of critical values. It has a preimage in the proposed open set, and its fiber has even cardinality. This contradicts global uniqueness on that open set. The fourteen-observation construction above works on an open neighborhood of the limiting configuration because all its candidate feasibility tests and separating inequalities are strict. It therefore attains this lower bound for reconstruction on an open set.

### Adaptive choice among pair measurements

The same lower bound holds when a protocol can choose its next pair from the earlier exact measurements. There is an open dense subset of the free configuration space on which no protocol that is exact for all configurations can give a conclusive reconstruction with positive probability using at most thirteen measurements. This includes protocols with randomized choices and a failure outcome.

For each fixed list of at most thirteen pairs, let $r$ be the largest rank of its squared-measurement differential on the free configurations. The rank-$r$ locus is open and dense there. To see density, take the measurement map on the connected real-analytic manifold $(\mathbb{RP}^2)^8$. Its rank agrees with the rank on the free quotient, by the submersion to the quotient. If $r>0$, its $r$th exterior differential is an analytic tensor that is nonzero somewhere, so it cannot vanish on any open set of this connected manifold. If $r=0$, the rank-$r$ locus is the whole free stratum.

When $r<13$, every point of this open dense locus has a positive-dimensional local fiber by the constant-rank theorem. When $r=13$, restrict the proper map to $Y$ as above. Its critical values form a closed subset of $Y$, since the critical set is closed in the source and the map is proper. The union of the critical values with $B$ is therefore closed in $\mathbb R^{13}$ and has measure zero by Sard's theorem and the dimension bound on $B$. At a full-rank point the map is a local diffeomorphism. The full-rank points whose readings avoid this closed set thus form an open dense subset of the free stratum. Their fibers have at least two points by parity. In either case an open dense subset has a nonunique fiber for the fixed list.

There are only finitely many possible lists of at most thirteen queries, including repeats and the empty list. Intersect these open dense subsets. At an input in the intersection, fix a list realized by a deterministic protocol. Another configuration with the same observations on that list follows the identical sequence of queries and has the identical output. The reason is that each next choice, including a decision to stop, depends only on the transcript so far.

For a randomized protocol, condition on the seed. A positive-probability conclusive event at the chosen input contains a positive-probability set of seeds giving one fixed list, by finiteness. Exactness means that the output on these seeds equals the input orbit almost surely. Choose a single different orbit with identical observations on that list. For all of the selected seeds, the transcript at that orbit is identical and the output is incorrect with positive probability. This contradicts exactness at the second orbit.

## Optimal total budget for the phase invariant and the empty mask {#ou-native-joint-invariant-total-budget}

Fix the registered departure directions and the promise of every real unit incoming tangent at every signed zero occurrence. At occurrence $\gamma$, put $u=\gamma/(\gamma^2+1/4)$. Each phase request supplies an independent common-history $X$ pair $\Omega_u$. Each tangent request supplies a fresh copy of $T$, independently of the phase supply at the fixed parameters. A successful report gives both the exact invariant ray $[\chi_u]=[1:u]$ and the empty-mask certificate. The consumer may interleave the two types of requests using any classical selection rule and keep a common quantum memory. Write $c_{\mathrm p},c_{\mathrm t}>0$ for the prices of one accepted pair and one tangent copy. [Signed occurrence law and native $X$ source](appendix-g-native-invariant-profile-costs.md#ou-common-pair-invariant-ray)

Let $F_k(T)=\|E_kT^{\otimes k}\|^2$ be the optimal tangent failure from the [stopping result](#ou-native-tangent-mask-stopping), with $F_0=1$, and put $r=(1-u^2)/2$. The optimal joint probability by any budget $B\ge0$ is
$$
 \sum_{j=1}^{\lfloor B/c_{\mathrm p}\rfloor}
       (1-r)r^{j-1}
       \left[1-F_{\lfloor (B-c_{\mathrm p}j)/c_{\mathrm t}\rfloor}(T)\right].
$$
One policy attains all these values. Read the good/bad flag of each phase pair until the first good outcome. Decode that pair to $[\chi_u]$, retain it, and run the optimal sequential tangent test. Given $(\gamma,T)$, the phase waiting time $J$ and tangent waiting time $K$ are independent, with $\Pr(J>j)=r^j$ and $\Pr(K>k)=F_k(T)$. The optimum is the probability that $c_{\mathrm p}J+c_{\mathrm t}K\le B$. In particular, the first possible success for the eight calibrated directions at any empty-mask tangent costs $c_{\mathrm p}+8c_{\mathrm t}$. The minimum conditional mean price there is
$$
 \frac{c_{\mathrm p}}{1-r}+c_{\mathrm t}\sum_{k\ge0}F_k(T).
$$
At a nonempty mask the displayed success probability is zero at every budget.

For the converse, provide a tensor-product bank of the first $\lfloor B/c_{\mathrm p}\rfloor$ phase pairs and expose only the next one whenever the original protocol requests it. The good and bad blocks of $\Omega_u$ are orthogonal. Expand the bank state as a mixture over its full sequence of flags. Every sequence has positive mass at every actual occurrence, since $0<r<1$. Conditional on a flag sequence, the bank consists of $\chi_u$ in good positions and the same fixed bad ray in every bad position. Each successful branch must still be exact on that component. Indeed the full successful output is positive and has support in the prescribed pure phase ray, so every component of its positive decomposition has that support as well. The same positivity argument gives zero success on any component at a nonempty mask.

Fix such a sequence and let $j$ be its first good index. A branch ending before requesting pair $j$ has seen only the fixed bad rays. For each fixed $T$ its unnormalized output on those normalized bad inputs is independent of $u$. It must be supported in distinct prescribed phase rays across the occurrences, whose intersection is zero. Thus sequences with no good pair give zero success, and success for the other sequences must use at least $j$ phase pairs. It can then use at most $k_j=\lfloor(B-c_{\mathrm p}j)/c_{\mathrm t}\rfloor$ tangent copies. At fixed $\gamma$ and flag sequence, pad the tangent input to $k_j$ copies and retain only the branches with those budgets that have read at least $j$ phase pairs. With the phase bank fixed, this is a trace-nonincreasing completely positive map on the tangent input. It is an exact empty-mask test, so its probability is at most $1-F_{k_j}(T)$. Averaging over the first good index proves the upper bound. Applying the bound to each budget for any exact policy gives the mean-price minimum by integrating the failure probability.

For unit prices and a fixed empty-mask tangent write $\alpha=\max_i(1-d_i)$ and $\nu=\#\{i:1-d_i=\alpha\}$. The tail of the total waiting time has the following asymptotic equivalents.
$$
 \Pr(J+K>n)\ \sim\
 \begin{cases}
  \dfrac{\nu(1-r)}{\alpha-r}\alpha^n, & \alpha>r,\\[4pt]
  \nu(1-r)n r^{n-1}, & \alpha=r,\\[4pt]
  \mathbb E_T[r^{-K}]\,r^n, & \alpha< r .
 \end{cases}
$$
Here $\mathbb E_T$ averages the tangent instrument's outcomes at the fixed input $T$. The exact tail is $r^n+(1-r)\sum_{j=1}^n r^{j-1}F_{n-j}(T)$. For $\alpha>r$, divide by $\alpha^n$ and use the geometric majorant and $F_k(T)\sim\nu\alpha^k$. For $\alpha=r$, divide by $(1-r)nr^{n-1}$ and take the Cesàro mean of $F_k(T)/r^k$. For $\alpha<r$, condition on $K$. Then the tail divided by $r^n$ is $\mathbb E_T[r^{-K}\mathbf 1_{\{K\le n\}}]+r^{-n}\Pr(K>n)$ and tends to the stated finite moment. If a single aligned guard gives $\alpha=0$, then $K=1$, which is covered by this last case.

If the conditional tangent is isotropic at each occurrence, the joint failure under unit prices is $m\sqrt{\pi}/(2\sqrt n)+O(n^{-1})$, uniformly over the arithmetic support. In the tail sum, $j>n/2$ contributes an exponentially small amount since $r\le1/2$. For $j\le n/2$, the isotropic remainder of $F_{n-j}$ is $O(n^{-1})$ and the difference between $(n-j)^{-1/2}$ and $n^{-1/2}$ is $O(jn^{-3/2})$. The mean of $J$ is uniformly bounded by two. Averaging over the full signed occurrence law preserves this coefficient, which is $4\sqrt\pi$ for the eight gates.

## The pair-angle correction for isotropic tangents {#ou-native-isotropic-guard-angle-correction}

Assume each three of the departure directions are linearly independent. Thus each line where guard planes meet belongs to precisely two of them. This holds for the eight calibrated directions at sufficiently small positive $\varepsilon$. If $T$ is an isotropic real unit tangent, the optimal failure after $k$ tangent copies satisfies
$$
 \mathbb E_T F_k(T)
 =\frac{m\sqrt{\pi}}{2\sqrt{k}}
   -\frac{1}{k}\sum_{i<j} C\bigl(|\langle V_i,V_j\rangle|\bigr)
   +o(k^{-1}).
$$
For $0\le c<1$, take real centered normal variables $X,Y$ with variances $1/2$ and covariance $c/2$. With $a_n=\mathbb E X^{2n}/n!$ and $b_n(c)=\mathbb E(X^nY^n)/n!$, the pair coefficient is
$$
 C(c)=\frac12+\sum_{n\ge1}
              \frac{c^n b_n(c)-c^{2n}a_n}{1-c^{2n}} .
$$
It equals $1/2$ for orthogonal guards and is strictly larger for nonorthogonal distinct guard lines. The same two coefficients hold for the total-price tail when the phase and tangent prices are both one in the [joint $X$-source model](#ou-native-joint-invariant-total-budget), uniformly at each signed occurrence before averaging over those occurrences.

Use the plane projections $P_{i,k}$ and $S_k=\sum_i P_{i,k}$ on the symmetric input space from the stopping theorem. For $v=T^{\otimes k}$, the difference between $F_k(T)$ and the sum of the individual plane probabilities is $\langle v,(E_k-S_k)v\rangle$. Its absolute value is bounded by
$$
 C_0\sum_{i\ne j}\|\operatorname{proj}_{H_j}\operatorname{proj}_{H_i}T\|^k
$$
for large $k$, by the uniform inverse bound for $S_k$ on its range. For the pair $i,j$, choose a real unit vector $l$ on $L=H_i\cap H_j$ and real unit vectors $w_i,w_j$ in the respective planes perpendicular to $l$, with $\langle w_i,w_j\rangle=c\ge0$. Here $c=|\langle V_i,V_j\rangle|$. As in the first-order bound, the double projection norm is at most $\sqrt{1-(1-c^2)(1-|\langle l,T\rangle|^2)}$. Hence the integral of the difference away from fixed small disjoint caps around the pair intersections $\pm l$ is exponentially small. In the cap at $l$ write
$$
 T_k(y)=\sqrt{1-|y|^2/k}\,l+\frac{y}{\sqrt{k}},\qquad y\in L^\perp,\quad |y|<\delta\sqrt{k}
$$
with fixed small $\delta>0$. The normalized area element in these coordinates is $(4\pi k)^{-1}(1-|y|^2/k)^{-1/2}\,dy$. On this cap the difference has an integrable Gaussian majorant in $y$ independent of $k$. The pair at $l$ gives the bound $C_0 e^{-(1-c^2)|y|^2/2}$, and all other pairs give $O(e^{-c_1 k})$ for some $c_1>0$ since their intersection lines miss the cap. The latter terms also have a Gaussian majorant since $|y|^2\le\delta^2 k$.

For a fixed $y$, the limiting difference in this cap comes entirely from the pair $i,j$. To see this, let $E_{ij,k}$ project onto their two-plane sum of symmetric powers. Its range is contained in the range of $E_k$. The inverse bound for $S_k$ gives
$$
 \|(E_k-E_{ij,k})v\|
 \le C_0\sum_{h\ne i,j}\|P_{h,k}(I-E_{ij,k})v\|.
$$
Indeed $S_k$ kills the kernel of $E_k$, and $P_{i,k},P_{j,k}$ kill the range of $I-E_{ij,k}$. Each $P_{h,k}v$ tends to zero because $l\notin H_h$. For $P_{h,k}E_{ij,k}v$, use the pair modes with $n$ transverse factors from the stopping theorem. Modes with different $n$ are mutually orthogonal, including across the two planes. The positive eigenvalues of each mode Gram matrix are at least $1-c$. The squared paired coefficients of $v=T_k(y)^{\otimes k}$ at mode $n$ in plane $s=i,j$ are bounded by $|\langle w_s,y\rangle|^{2n}/n!$. The high-mode part of $E_{ij,k}v$ therefore has norm uniformly small as the cutoff tends to infinity. For any fixed $n$, each mode vector has $k-n$ factors $l$. Its projection into the symmetric power of $H_h$ has norm at most $\sqrt{\binom{k}{n}}\,\|\operatorname{proj}_{H_h}l\|^{k-n}$, which tends to zero. The two steps give $P_{h,k}E_{ij,k}v\to0$ and prove the claimed reduction.

In the mode $n$, the two normalized overlap coefficients tend to
$$
 b_{s,n}(y)=e^{-|y|^2/2}\frac{\langle w_s,y\rangle^n}{\sqrt{n!}},
 \qquad s=i,j .
$$
This follows from the binomial coefficient of the normalized mode. At $n=0$ both modes span the same line, so the limit of the pair-union probability minus the sum of the two probabilities has contribution $-e^{-|y|^2}$. For $n\ge1$ the Gram matrix has diagonal entries one and off-diagonal entries $c^n$. Subtracting the sum of the two squared overlaps from the quadratic form of its inverse gives
$$
 \frac{c^{2n}\bigl(b_{i,n}(y)^2+b_{j,n}(y)^2\bigr)-2c^n b_{i,n}(y)b_{j,n}(y)}
      {1-c^{2n}}.
$$
The same factorial tail bound justifies passing through the mode sum at fixed $y$. Each squared coefficient integrates over $L^\perp$ to $\pi a_n$, and the product integrates to $\pi b_n(c)$. The integral of the absolute values summed over $n\ge1$ is finite because $a_n=\binom{2n}{n}/4^n\le1$, the mixed integral of the absolute product is at most $\pi a_n$ by Cauchy–Schwarz, and $c<1$.

Dominated convergence in the two caps at $\pm l$ now gives the contribution $-C(c)/k+o(k^{-1})$. The two caps have the same limit because $F_k(-T)=F_k(T)$. Each individual plane integral is $\sqrt{\pi}/(2\sqrt{k})+O(k^{-3/2})$, giving the displayed expansion after adding all pairs. Wick pairings express $b_n(c)/a_n$ as a convex combination of powers of $c$ with nonnegative exponents at most $n$, so $b_n(c)\ge c^n a_n$. For $n=2$ the inequality is strict when $0<c<1$ because one pairing has no cross factor. This proves the stated comparison of $C(c)$.

For the joint budget, insert the expansion in the convolution. The phase law has $r\le1/2$. For $j\le n/2$, replacing $(n-j)^{-1/2}$ by $n^{-1/2}$ costs $O(jn^{-3/2})$, and replacing $(n-j)^{-1}$ by $n^{-1}$ costs $O(jn^{-2})$. The weighted sums of $j$ are bounded uniformly. Also the isotropic $o(k^{-1})$ remainder is $o(n^{-1})$ uniformly for $k\ge n/2$. Terms with $j>n/2$, including the all-bad phase tail, are exponentially small. This preserves both coefficients across the signed occurrence support.

For the eight gates, let $\varepsilon$ tend to zero in the coefficient after taking the large-budget limit at fixed calibration. The limiting sum of the twenty-eight coefficients is in $(22.2764,22.2765)$. Use $c=|Q_{ij}|/\sqrt{Q_{ii}Q_{jj}}$ from the rank-three calculation. These numbers are strictly below one, and the defining series is locally uniformly convergent there. For a finite interval check, set $d=(1-c^2)/4$. The planar Gaussian integral gives $\sum_{n\ge0}b_n(c)t^n=(1-ct-dt^2)^{-1/2}$ near zero, so
$$
 b_0=1,\qquad b_1=c/2,\qquad
 (n+1)b_{n+1}=c(n+1/2)b_n+dn b_{n-1}.
$$
Also $a_0=1$ and $a_{n+1}=a_n(1-1/(2n+2))$. Since $|b_n(c)|\le a_n\le1$, the remaining positive sum after $N$ terms is at most $c^{N+1}/[(1-c)(1-c^2)]$. To obtain the stated interval, use the rational $\sqrt6$ bracket and the outward grids of the fourteen-pair calculation. For each pair stop as soon as that tail bound is below $10^{-10}$, which occurs before $4096$ terms for all twenty-eight pairs. Adding their intervals gives the stated enclosure.

### The phase price as an arithmetic resolvent {#ou-native-joint-phase-price-resolvent}

Keep unit prices and isotropic tangents conditional on every occurrence. Let $\Delta_n$ be the difference between the optimal expected spends truncated at $n$ for the joint task and for the tangent task alone. Write $G=\sum_{i<j}C(|\langle V_i,V_j\rangle|)$. The phase price under the width-$1/2$ signed occurrence law is the scalar
$$
 M=\frac{\mathcal L(1/\sqrt2)+\mathcal L(1+1/\sqrt2)}{\sqrt2\,\mathcal L(1)},
 \qquad \mathcal L(s)=\frac{\xi'(s)}{\xi(s)} .
$$
It controls the finite-budget difference through
$$
 \Delta_n=M-\frac{m\sqrt{\pi}\,M}{2\sqrt n}+\frac{GM}{n}+o(n^{-1}).
$$

By the total-budget theorem, $\Delta_n=\mathbb E[\min(J+K,n)-\min(K,n)]$. The summand before averaging is $\sum_{j=0}^{J-1}\mathbf 1_{\{K+j<n\}}$. Conditional on the occurrence, the deficiency relative to $\mathbb E J=1/(1-r)$ is $\sum_{j\ge0}r^j\overline F_{n-1-j}$, where $\overline F_k=\mathbb E_T F_k(T)$ and $\overline F_k=1$ for $k<0$. The geometric weights have a bounded first moment uniformly over the occurrence law, since $r\le1/2$. Inserting the two-term expansion and splitting the sum at $j=n/2$ gives the displayed formula with $M=\mathbb E[1/(1-r)]$. All units are requested accepted pairs or tangent copies.

To evaluate $M$, use the full signed law $p_o=A/(\gamma_o^2+1/4)$, with $A=1/(2\mathcal L(1))$. The frozen critical-line input gives $\mathcal L(1/2+a)=\sum_o a/(\gamma_o^2+a^2)$ for real $a>0$, with analytic multiplicities. Both real evaluation points in the paired resolvent are zero-free. The identity follows by subtracting the logarithmic derivatives of the Hadamard product at $1/2+a$ and $1/2-a$, and using the functional equation. At $a=1/2$ it gives the stated normalization. [Signed occurrence law](appendix-g-conditional-li-history.md#conditional-li-score) · [Paired normalized resolvent](lean:D5/S3/Zeros/Resolvent/XiNormalizedResolvent.xi_reading_normalized_resolvent_hasSum)

Let $\alpha=(\sqrt2-1)/2$ and $\beta=(\sqrt2+1)/2$. Since $u_o=\gamma_o/(\gamma_o^2+1/4)$, the summand of $M=\sum_o 2p_o/(1+u_o^2)$ is
$$
 \frac{2A(\gamma_o^2+1/4)}
      {(\gamma_o^2+\alpha^2)(\gamma_o^2+\beta^2)}
 =
 \sqrt2 A\left(\frac{\alpha}{\gamma_o^2+\alpha^2}
               +\frac{\beta}{\gamma_o^2+\beta^2}\right).
$$
The series are absolutely convergent. Substituting the two resolvent values yields $M$.

### Varying the arithmetic bandwidth {#ou-native-phase-price-by-bandwidth}

For the signed occurrence law of width $b>0$, write $S(b)=\mathcal L(1/2+b)/b$ and $p_b(o)=1/[S(b)(\gamma_o^2+b^2)]$. Keep the same Cayley carrier $u_o=\gamma_o/(\gamma_o^2+1/4)$. The mean phase price $M_b=\mathbb E_{p_b}[2/(1+u_o^2)]$ is strictly increasing with $b$. It tends to two, and
$$
 (2-M_b)b\log b\longrightarrow
 \frac{4\bigl(\beta\mathcal L(1/2+\beta)-\alpha\mathcal L(1/2+\alpha)\bigr)}
      {\beta^2-\alpha^2},
 \qquad \alpha=\frac{\sqrt2-1}{2},\quad \beta=\frac{\sqrt2+1}{2}.
$$
The truncated budget expansion holds at each $b$ with $M$ replaced by $M_b$, since the conditional remainder was uniform over the entire signed support.

For an exact formula at all widths put
$$
 D_b(c)=
 \begin{cases}
  [S(b)-S(c)]/(c^2-b^2), & c\ne b,\\
  -S'(b)/(2b), & c=b.
 \end{cases}
 \qquad
 2-M_b=\frac{2}{S(b)}
       \frac{\beta^2D_b(\beta)-\alpha^2D_b(\alpha)}
            {\beta^2-\alpha^2}.
$$
Indeed, $S(a)=\sum_o(\gamma_o^2+a^2)^{-1}$ by the same resolvent. Subtract its two summands and divide to get $D_b(c)=\sum_o[(\gamma_o^2+b^2)(\gamma_o^2+c^2)]^{-1}$. Termwise differentiation at $c=b$ is justified by uniform summability on compact positive width intervals. The deficit function
$$
 g(\gamma)=\frac{u^2}{1+u^2}
 =\frac{\gamma^2}{(\gamma^2+\alpha^2)(\gamma^2+\beta^2)}
 =\frac{\beta^2/(\gamma^2+\beta^2)-\alpha^2/(\gamma^2+\alpha^2)}
        {\beta^2-\alpha^2}
$$
gives the exact formula after averaging $2g$.

For $b'>b$, the likelihood ratio $p_{b'}(o)/p_b(o)$ is a positive constant times $(\gamma_o^2+b^2)/(\gamma_o^2+b'^2)$, strictly increasing in $|\gamma_o|$. The phase price is also strictly increasing in $|\gamma_o|$ on the actual support $|\gamma_o|>1/2$, since $|u|$ decreases there. Their covariance under $p_b$ is positive, by the independent two-copy formula for covariance and the presence of distinct ordinates of positive mass. This proves strict monotonicity.

Finally, $\sum_o g(\gamma_o)<\infty$ by the same zero count that gives $S(b)<\infty$. Dominated convergence gives $\sum_o b^2g(\gamma_o)/(\gamma_o^2+b^2)\to\sum_o g(\gamma_o)$. For real $s\to+\infty$, Stirling's formula and the absolutely convergent Euler-product logarithmic derivative give $\mathcal L(s)\sim\tfrac12\log s$. Substitute this and the partial fraction identity into $2-M_b=2b\,\sum_o g(\gamma_o)/(\gamma_o^2+b^2)/\mathcal L(1/2+b)$ to obtain the limit above.

### Recovering the zero spectrum from the mean-price curve {#ou-native-phase-price-inverse-spectrum}

Exact mean prices on any open interval of positive bandwidths determine every squared ordinate and its relative multiplicity. One known simple ordinate fixes the common scale for the zeta occurrence law. The mean price is even in the ordinate, so the arithmetic symmetry supplies the two signs. The recovery uses the entire exact curve on the interval. For general positive spectral weights, any prescribed finite list of widths admits distinct spectra with the same prices. Even uniform accuracy across all widths allows an additional sufficiently high ordinate in the zeta spectral model.

Write $z=b^2$, $x=\gamma^2$, $A=\alpha^2$, $B=\beta^2$ and $a=1/4=\sqrt{AB}$. Let $\mu$ be any nonzero positive atomic measure supported in $(a,\infty)$ with no finite accumulation of atom positions and $\int x^{-1}\,d\mu(x)<\infty$. For the signed zero law the atom at $x$ sums the multiplicities of both signs. Set
$$
 S_\mu(z)=\int\frac{d\mu(x)}{x+z},\qquad
 R_\mu(z)=\frac{\int g(x)(x+z)^{-1}\,d\mu(x)}{S_\mu(z)},
 \qquad g(x)=\frac{x}{(x+A)(x+B)} .
$$
The observed mean is $2(1-R_\mu(z))$ for $z>0$. Both integrals are meromorphic, with simple poles and locally uniform convergence away from those poles. In fact on any compact subset, the large-$x$ terms are bounded by a constant times $x^{-1}$ and the remaining sum is finite. Put $H(z)=(A-z)(B-z)R_\mu(z)+z$. The identity
$$
 (A-z)(B-z)g(x)+z=\frac{(x+z)(AB+zx)}{(x+A)(x+B)}
$$
gives $H(z)S_\mu(z)=Cz+D$, where
$$
 C=\int \frac{x\,d\mu(x)}{(x+A)(x+B)}>0,
 \qquad D=AB\int \frac{d\mu(x)}{(x+A)(x+B)}>0.
$$

Since $D/C$ is the mean of $AB/x$ under the finite measure with density $g(x)/C$ relative to $\mu$, the zero $-D/C$ lies strictly between $-a$ and $0$. The denominator $S_\mu$ is finite and positive on that interval. At a point $-x<-a$, the numerator $C(-x)+D$ is nonzero, so the zeros of $H$ there are exactly the simple poles of $S_\mu$. Exact data on an open interval identify $H$ by the meromorphic identity theorem. With $v=D/C$ read from the unique zero in $(-a,0)$, the residue of $(z+v)/H(z)=S_\mu(z)/C$ at $-x$ is $\mu(\{x\})/C$. This recovers the support and relative weights. In the signed zeta case the first positive ordinate is simple, so its squared atom has weight two. [First-ordinate certificate](appendix-a-window-cutoffs-and-path-memory.md#ou-app-two-axis-weight-recovery)

For $N$ prescribed positive points $z_j$, take $N+2$ distinct positions $x_i>a$ and start with positive weights $w_i$. Preserve the observed ratios $R_j=R_\mu(z_j)$ and the total weight by perturbing the weights by $\epsilon d_i$, with $d\ne0$ satisfying
$$
 \sum_i d_i=0,\qquad
 \sum_i d_i\frac{g(x_i)-R_j}{x_i+z_j}=0\quad(1\le j\le N).
$$
There are at most $N+1$ independent linear constraints, so such a vector exists. Its coordinates sum to zero, so it has both signs. Small nonzero $\epsilon$ changes the relative weights while keeping all atoms. Taking $\epsilon=\min_{d_i<0}w_i/(-d_i)$ removes at least one atom and leaves all weights nonnegative and their total positive. In both cases the equal ratios follow on multiplying by their positive denominators.

For a high unused position $X$, add a weight-two atom to the signed zeta measure and write $M_{\mu}(z)=2(1-R_\mu(z))$. The exact price change is
$$
 M_{\mu+2\delta_X}(z)-M_\mu(z)
 =\frac{4(R_\mu(z)-g(X))}{(X+z)S_\mu(z)+2}.
$$
This is uniformly $O(X^{-1})$ for $z\ge0$. Indeed $g(X)\le X^{-1}$ and $(X+z)S_\mu(z)\ge w_0$ for $X\ge x_0$, where $w_0$ is the weight of any fixed atom $x_0$. Also $R_\mu/S_\mu$ is bounded on $[0,\infty)$: it is continuous on compact intervals, and for large $z$ the numerator in $R_\mu$ is at most $C/z$ while $S_\mu(z)\sim(\log z)/(4\sqrt z)$ by the real-axis asymptotic above. At any fixed width the price change is asymptotic to $4R_\mu(z)/(X S_\mu(z))>0$. Thus even observing the whole curve with uniform error can hide a symmetric pair with ordinate magnitude $\sqrt X$, at a cost signal of order $X^{-1}$.

### Reading prime powers on the positive real axis {#ou-native-phase-price-prime-powers}

For the signed zeta law, the mean phase price at large positive widths also determines the von Mangoldt weights. The prime $2$ gives the leading price difference once the gamma factor and two constants from the price curve are calibrated. Let $s=1/2+b>1$ and define
$$
 E(s)=\sum_{n\ge2}\frac{\Lambda(n)}{n^s},\qquad
 S_\Gamma(b)=\frac{1}{b}\left(\frac1s+\frac1{s-1}-\frac12\log\pi+\frac12\psi(s/2)\right),
$$
where $\psi=\Gamma'/\Gamma$ and $\Lambda(p^j)=\log p$ for primes $p$ and $j\ge1$, with $\Lambda(n)=0$ otherwise. The logarithmic derivative of the completed zeta function and the absolutely convergent Euler product give $S_\mu(b^2)=S_\Gamma(b)-E(s)/b$. [Euler product for zeta](https://dlmf.nist.gov/25.2.E6)

From the mean price form $H(b^2)$ as above and compute
$$
 C=\frac14\lim_{b\to\infty}(2-M_b)b\log b,
 \qquad
 D=\lim_{b\to\infty}\bigl(H(b^2)S_\Gamma(b)-Cb^2\bigr).
$$
The first formula is the bandwidth limit. For the second, subtract $Cb^2+D$ and use $H(b^2)E(s)/b$. Since $S_\mu(b^2)\sim(\log b)/(2b)$ and $H(b^2)=(Cb^2+D)/S_\mu(b^2)$, this term tends to zero: $E(s)=O(2^{-s})$ by $\Lambda(n)\le\log n$ and summability at $s=2$. Thus exact observations on any sufficiently large real tail give
$$
 E(s)=b\left(S_\Gamma(b)-\frac{Cb^2+D}{H(b^2)}\right).
$$
For each $n\ge2$ in ascending order, recover $\Lambda(n)$ as the limit of $n^s(E(s)-\sum_{2\le k<n}\Lambda(k)k^{-s})$ as $s\to\infty$. For $k>n$ the terms $\Lambda(k)(n/k)^s$ tend to zero and, for $s\ge2$, are dominated by the summable $n^2\log k/k^2$.

For a price comparison, put $P(z)=(A-z)(B-z)$ and define the calibrated baseline $M_\Gamma(b)=2[1-((Cb^2+D)/S_\Gamma(b)-b^2)/P(b^2)]$ at sufficiently large $b$. Then
$$
 M_\Gamma(b)-M_b
 =\frac{2(Cb^2+D)E(s)}{b\,P(b^2)S_\mu(b^2)S_\Gamma(b)}
 \sim \frac{8C\log 2}{b(\log b)^2}\,2^{-b-1/2}.
$$
The identity follows from the two resolvents' difference $E(s)/b$. For the equivalent, $P(b^2)\sim b^4$, both resolvents are asymptotic to $(\log b)/(2b)$, and $E(s)=(\log2)2^{-s}+O(3^{-s})$ by summing the terms $n\ge3$ with the same summable majorant at $s=2$. The exponential scale refers to this comparison with $C$ and $D$ held at the values obtained from the full price curve.

### The first joint success curve resolves a three-rotation invariant and the zero spectrum {#ou-native-triple-and-zero-spectrum}

Take three distinct guard lines, isotropic conditional tangents, and the native $X$ phase supply. A phase pair and a tangent copy each have unit price. Let $Q(b)$ be the optimal probability of joint success by total price four, averaged over the signed occurrence law at width $b$. Given the three pair overlaps, exact $Q(b)$ on any open interval of positive widths determines both the trace of the ordered three-half-turn product and the entire zero spectrum with relative multiplicities. The assumptions on the spectral measure are those of the inverse-spectrum section, with infinite total mass. Zeta's first positive zero again calibrates the common scale.

Let $s_2=\sum_{i<j}|\langle V_i,V_j\rangle|^2$, $B_3=\operatorname{tr}(P_1P_2P_3)$, and let $P_*$ be the isotropic mean tangent success probability at three copies. Then
$$
 P_* = \frac{2}{35}\frac{1+2s_2+8B_3}{1+s_2+2B_3}.
$$
To compute the numerator, write a standard three-dimensional Gaussian as its length times its uniform direction. Its length is independent of direction and has sixth moment $3\cdot5\cdot7=105$. In the expectation of the product of the three squared Gaussian projections, Wick pairings give one contribution $1$ from pairing within all three squares, two for each squared pair overlap, and eight for the three-cycle. Divide by $105$ to obtain the isotropic moment, and multiply by $3!/(1+s_2+2B_3)$ from the exact three-copy tangent test.

With $x=\gamma^2$, $z=b^2$ and $a=1/4$, put $g_1(x)=x/(x+a)^2$ and $R_1(z)=\int g_1(x)(x+z)^{-1}\,d\mu(x)/S_\mu(z)$. By the total-budget result, the only path to success at price four is phase success on the first pair and tangent success on the third copy. Independence at each occurrence gives
$$
 Q(b)=\frac{P_*}{2}\bigl(1+R_1(b^2)\bigr).
$$
The curve is analytic for positive widths. Exact interval data identify it on all positive widths. Moreover $zS_\mu(z)\to\infty$ by monotone convergence because the total measure is infinite, whereas $z\int g_1(x)(x+z)^{-1}\,d\mu(x)\le\int g_1\,d\mu<\infty$. Hence $P_*=2\lim_{b\to\infty}Q(b)$. If $Y=35P_*/2$, then
$$
 B_3=\frac{Y(1+s_2)-1-2s_2}{8-2Y},
 \qquad
 \operatorname{tr}(R_1^{\rm rot}R_2^{\rm rot}R_3^{\rm rot})=3-4s_2+8B_3,
$$
where $R_i^{\rm rot}=2P_i-I$. The first denominator is positive since $8-2Y=(6+4s_2)/(1+s_2+2B_3)$ and the Gram permanent in this expression is positive. These rotations can equally be represented by conjugation with unit pure quaternions along the three lines. The product lift has scalar part $-\det(V_1,V_2,V_3)$, whose sign depends on the lifts, and the rotation trace is $4\det(V_1,V_2,V_3)^2-1$.

Now $R_1(z)$ is known. Define $H_1(z)=(a-z)^2R_1(z)+z$. The identity $(a-z)^2g_1(x)+z=(x+z)(a^2+zx)/(x+a)^2$ gives $H_1(z)S_\mu(z)=C_1z+D_1$, with $C_1=\int g_1\,d\mu>0$ and $D_1=a^2\int(x+a)^{-2}\,d\mu>0$. Their ratio $D_1/C_1$ is the mean of $a^2/x$ under the probability measure with density $g_1/C_1$ relative to $\mu$, so it lies in $(0,a)$. The same pole-and-residue argument applies: the zero of $H_1$ on $(-a,0)$ gives $-D_1/C_1$, the zeros on $(-\infty,-a)$ are minus the squared ordinates, and the residues of $(z+D_1/C_1)/H_1(z)$ give the weights up to common scale.

For the two triples with all pair magnitudes $1/3$ and $B_3=\pm1/27$, the isotropic tangent probabilities are $53/665$ and $37/595$. At every width their joint probabilities have ratio $901/703$ under the same occurrence law. The separation remains after the input tangent has been averaged and all three pair overlaps have agreed.

### The first joint success curve for the eight FRACTRAN addresses {#ou-native-eight-joint-spectrum}

For any registered family of $m$ distinct real guard lines, the first possible joint success occurs at total price $m+1$. Under the native $X$ source and isotropic conditional tangents, its average at width $b$ is $P_*(1+R_1(b^2))/2$, where $P_*$ is the isotropic mean tangent success probability at $m$ copies. The proof at price four applies with the earliest tangent success shifted from three copies to $m$. Hence the same large-width calibration and exact-interval inverse determine the signed zeta occurrence spectrum. This applies to the eight guards in the [native FRACTRAN register](appendix-g-native-relative-rotation.md#ou-native-eight-short-guard-patterns) at total price nine.

For these eight guards, let $P_*(\varepsilon)$ use the physical directions at the positive calibration scale $\varepsilon$. The limit of $P_*(\varepsilon)$ as $\varepsilon\downarrow0$ is in $(0.017958243811,0.017958243812)$. To compute it, let $Q$ be the unnormalized limiting Gram from the [rank-three calculation](#ou-native-tangent-mask-rank-three) and let $W(Q)$ be $\mathbb E\prod_{i=1}^8 Y_i^2$ for a centered real Gaussian $Y$ of covariance $Q$. Then
$$
 \lim_{\varepsilon\downarrow0} P_*(\varepsilon)
 = \frac{8!}{17!!}\,\frac{W(Q)}{\operatorname{per}(Q)}.
$$
Indeed the exact eight-copy tangent probability is $8!$ times the product of squared projections divided by the Gram permanent. A standard Gaussian in three dimensions has radial sixteenth moment $17!!=1\cdot3\cdots17$, independent of its direction. Normalizing the departure vectors divides both the Gaussian projection moment and the Gram permanent by the same product of diagonal entries of $Q$. The limit follows by continuity of both polynomials and positivity of the limiting Gram permanent for nonzero real vectors.

For an exact check write $W_e$ for the Gaussian moment with exponents $e$. If $e_i>0$, first set $e'=e-\mathbf 1_i$ and use Wick pairing in the form $W_e=\sum_{j:e'_j>0}e'_jQ_{ij}W_{e'-\mathbf 1_j}$, with $W_0=1$. A fixed remaining factor of type $i$ has exactly $e'_j$ partners of type $j$. The permanent can be computed by starting with value one on the empty set and adding the next row paired with each as-yet unused column. For the eight stated columns these recurrences give
$$
 \begin{aligned}
 \operatorname{per}(Q)&=32203126651869696398400+13146861579764869426176\sqrt6,\\
 W(Q)&=494253178968853114151040+201777804399785324820480\sqrt6 .
 \end{aligned}
$$
Both coefficients in each line are positive. Substituting the lower bracket for $\sqrt6$ in the numerator and the upper bracket in the denominator gives a lower bound. Reversing the brackets gives the upper bound. Thus the coefficient is determined by the registered arc geometry and multiplies the same scalar arithmetic factor at every bandwidth.

### The exact number of widths for a finite spectrum {#ou-native-phase-price-finite-spectrum}

For a nonzero positive spectrum of at most $n$ distinct squared ordinates in $(a,\infty)$, with $n\ge1$, any $2n-1$ distinct positive widths determine the spectrum from its exact mean prices, up to the common weight scale. Fewer fixed widths cannot give unique recovery throughout any nonempty open set of spectra with exactly $n$ atoms. With exactly $n$ atoms, the inverse from $2n-1$ fixed widths is Lipschitz on each compact class with ordered distinct positions in $(a,\infty)$ and positive weights normalized to sum to one.

For a spectrum with $k\le n$ atoms, the rational function $R_\mu(z)$ is a ratio of polynomials of degrees at most $k-1$. Indeed multiply its numerator and denominator by $\prod_{i=1}^k(z+x_i)$ to obtain both polynomials. Its denominator is positive on the positive real axis. If two such rational functions agree at $2n-1$ positive points, their cross-multiplied difference has degree at most $2n-2$ and vanishes identically. The inverse-spectrum result then recovers the atoms and their relative weights. One can solve the interpolation equations for polynomials of degrees at most $n-1$ with denominators nonzero at the samples. Such a solution exists for exact data from the model, and the polynomial argument shows that every such solution represents the same rational function.

For necessity, use ordered positions and the first $n-1$ normalized weights as coordinates. They form an open set of dimension $2n-1$. In any nonempty open subset, the smooth map of fewer mean prices has maximal rank strictly less than this dimension. Around a point of maximal rank within that subset it has constant rank. The constant-rank theorem gives distinct spectra with identical data in that neighborhood.

For stability with $2n-1$ widths, the differential is injective at every ordered positive configuration. If a tangent variation gives zero differential at all samples, the differential of the rational price has a numerator of degree at most $2n-2$ over a squared denominator. That numerator vanishes at all samples, hence identically. In particular $\delta H=0$. Differentiating $HS_\mu=Cz+D$ gives $H\,\delta S_\mu=(\delta C)z+\delta D$. At the exceptional zero $-v=-D/C$, the variation $\delta S_\mu$ is finite, so $\delta D=v\delta C$. Therefore $\delta S_\mu=(\delta C/C)S_\mu$. But
$$
 \delta S_\mu(z)=\sum_i\left[\frac{\delta w_i}{z+x_i}-\frac{w_i\,\delta x_i}{(z+x_i)^2}\right].
$$
The pole of order two at each distinct $-x_i$ must vanish, yielding $\delta x_i=0$. The simple-pole coefficients then give $\delta w_i=(\delta C/C)w_i$, so normalized total weight forces $\delta w_i=0$ as well. On a compact subset of this parameter domain the least singular value of the differential has a positive minimum. Uniform first-order approximation gives a positive lower Lipschitz bound for sufficiently close points of the compact set. For the other pairs, compactness and injectivity give a positive lower bound on the ratio of observation distance to parameter distance. This proves the stated stability; its constant may depend on the compact class and the chosen widths.

### A signed phase reading resolves the reflection ambiguity {#ou-native-joint-signed-spectrum}

The first joint success probability of the native guard and phase test depends only on the total spectral mass at each squared ordinate. A binary measurement on the decoded phase state, during the same deadline experiment, also determines how each such mass splits between the two signs. It uses the registered phase basis and consumes the decoded state.

Let $w_x^+,w_x^-\ge0$ be the masses at $+\sqrt{x}$ and $-\sqrt{x}$, respectively. Their sum gives the atom of $\mu$ at $x$, and $\mu$ satisfies the preceding support, summability, and infinite total mass conditions. Put $u_x=\sqrt{x}/(x+a)$, with $a=1/4$. Run the first joint success test at price $m+1$. On its successful branch, measure the decoded qubit in the eigenbasis of the Pauli matrix $\begin{pmatrix}0&1\\1&0\end{pmatrix}$, with outcomes $+1$ and $-1$. Write $Q_+(b),Q_-(b)$ for the unconditional probabilities of these two successful outcomes. Then
$$
 \begin{aligned}
 Q_+(b)+Q_-(b)&=\frac{P_*}{2}(1+R_1(b^2)),\\
 \frac{Q_+(b)-Q_-(b)}{P_*}
 &=\frac{1}{S_\mu(b^2)}\sum_x\frac{u_x(w_x^+-w_x^-)}{x+b^2}.
 \end{aligned}
$$
In fact the normalized good ray is proportional to $(1,\pm u_x)$ at the two ordinates. Its signed measurement mean is $\pm 2u_x/(1+u_x^2)$, and the good flag has probability $(1+u_x^2)/2$. Multiplying by the flag probability and the independent tangent success factor gives the difference. The sum is unchanged by the final measurement.

From the sum curve on an open interval, recover $P_*$ and $S_\mu/C_1$ as in the first-success inverse. Multiply the difference divided by $P_*$ by that recovered transform. The resulting meromorphic function has residue $u_x(w_x^+-w_x^-)/C_1$ at $-x$. The series is locally uniformly convergent away from the poles because $u_x$ is bounded, $|w_x^+-w_x^-|\le w_x^++w_x^-$, and $\int x^{-1}d\mu<\infty$. Since $u_x>0$, combining these residues with the total masses recovers both signed weights up to the same scale. In particular the difference curve vanishes identically exactly when all signed weights match their reflections.

For a measure with the even zeta-law transform, fix a large squared ordinate $X$ and a change $d$ in its signed weight difference that keeps its total weight unchanged and both new weights nonnegative. Uniformly over widths, the largest absolute change in the difference of the two outcomes is asymptotically $2P_*|d|/(X\log X)$ for $d\ne0$, while at each fixed width $z=b^2$ it is asymptotic to $P_*|d|/[S_\mu(z)X^{3/2}]$. Indeed the change at $z=b^2$ is exactly $P_*d\,u_X/[(X+z)S_\mu(z)]$. For a fixed width, $u_X\sim X^{-1/2}$ gives the claim. For the uniform scale take the infimum of $(X+z)S_\mu(z)$. For $z=tX$ with $t$ in a compact positive interval, dividing by $\sqrt X\log X$ gives the uniform limit $(1+t)/(4\sqrt t)$, whose minimum is $1/2$ at $t=1$. For $z\le X/K$ the denominator is at least $X S_\mu(X/K)$ by monotonicity, with normalized limit $\sqrt K/4$ for fixed $K$. For $z\ge K X$, use $S_\mu(z)\ge(1-o(1))\log z/(4\sqrt z)$ uniformly there to obtain a normalized lower bound tending to at least $\sqrt K/4$. Choose any fixed $K>4$ so both tails are above the value at $z=X$. This gives the claimed uniform equivalent.

### The unique best width for a high signed asymmetry {#ou-native-signed-optimum-width}

Under the even zeta law, the best width for a nonzero signed-weight change at squared ordinate $X$ minimizes $J_X(z)=(X+z)S_\mu(z)$ on $z=b^2>0$. Put
$$
 m(z)=\frac{\sum_x x\,\mu(\{x\})/(x+z)^2}{\sum_x\mu(\{x\})/(x+z)^2},\qquad z\ge0.
$$
For $X\le m(0)$ the supremum of the signal is approached as $b\downarrow0$. For $X>m(0)$ there is one optimizing width, at the solution of $m(z)=X$. As $X\to\infty$ this width satisfies
$$
 b_*(X)=\sqrt X\left(1-\frac{2}{\log X}+O((\log X)^{-2})\right).
$$

Termwise differentiation is justified on each compact nonnegative $z$ interval by inverse-square summability in the ordinate and $x>a>0$. It gives $J'_X(z)=(m(z)-X)\sum_x\mu(\{x\})/(x+z)^2$. The probability law with weights proportional to $\mu(\{x\})/(x+z)^2$ has finite mean $m(z)$. The likelihood ratio from $z$ to any larger $z'$ increases strictly in $x$, so the two-copy covariance identity shows that $m$ is strictly increasing. Its mass below every fixed threshold tends to zero, because its total unnormalized weight after multiplying by $z^2$ diverges by monotone convergence, while the weight below that threshold remains bounded. Thus $m(z)\to\infty$. These observations give the full minimum classification, including the endpoint.

For the refinement write $L(z)=\log(z/(4\pi^2))$. The real-axis formula $S_\mu(z)=\mathcal L(1/2+\sqrt z)/\sqrt z$ gives
$$
 S_\mu(z)=\frac{L(z)}{4\sqrt z}+O(z^{-1}),\qquad
 S'_\mu(z)=-\frac{L(z)-2}{8z^{3/2}}+O(z^{-2}).
$$
The logarithmic derivative of the Euler product and the Stirling estimates for the digamma and trigamma functions give the two bounds. Specifically $\mathcal L(s)=\tfrac12\log(s/(2\pi))+O(s^{-1})$ and $\mathcal L'(s)=1/(2s)+O(s^{-2})$ on the positive real axis as $s\to\infty$. At the critical point $X=S_\mu(z)/(-S'_\mu(z))-z=z(1+4/(L(z)-2))+O(\sqrt z/\log z)$. It follows first that $z/X\to1$, then that $z/X=1-4/\log X+O((\log X)^{-2})$. Taking the positive square root gives the stated width. [Digamma asymptotics](https://dlmf.nist.gov/5.11.E2) · [Trigamma asymptotics](https://dlmf.nist.gov/5.15.E8)

### A finite signed spectrum needs one reading per squared ordinate {#ou-native-signed-finite-widths}

Fix a finite even spectrum with $n$ known distinct positions $x_i>a$ and positive total weights $w_i$, normalized to sum to one. Assume the tangent success factor $P_*>0$ is known. The signed readout determines the split of those totals from any $n$ distinct positive widths. Fewer fixed widths cannot recover the split throughout any open set with both signs present at every position.

For $z=b^2$, write $L(z)=Q_+(b)-Q_-(b)$, $D(z)=\prod_{i=1}^n(z+x_i)$, and $d_i=w_i^+-w_i^-$. The polynomial
$$
 F(z)=\frac{D(z)S_\mu(z)}{P_*}L(z)
$$
has degree at most $n-1$ by the signed resolvent formula. Interpolate $F$ at the $n$ sampled points and evaluate it at $-x_i$. This gives
$$
 d_i=\frac{F(-x_i)}{u_{x_i}\prod_{k\ne i}(x_k-x_i)} .
$$
The denominator is nonzero because the positions are distinct and $u_{x_i}>0$. The two signed weights are $(w_i\pm d_i)/2$. With fewer widths, the map from the $n$ differences to the observed values is linear of rank below $n$. Any nonzero null direction permits a sufficiently small perturbation of every split with $|d_i|<w_i$.

For a per-reading error at most $\eta$ in $L(z_j)$, let $\ell_j(z)$ be the Lagrange basis polynomial for the $j$th point. The estimate obtained by the same interpolation has
$$
 |\widehat d_i-d_i|
 \le \frac{\eta\sum_{j=1}^n |\ell_j(-x_i)|D(z_j)S_\mu(z_j)}
 {P_*u_{x_i}\prod_{k\ne i}|x_k-x_i|}.
$$
This is the exact worst case for the unconstrained linear estimate under independent bounded readout errors, since the signs of the errors can align the summands for coordinate $i$. The even spectrum and $P_*$ are held fixed in this bound.

### The trial count for a high signed asymmetry {#ou-native-signed-asymmetry-trials}

Consider repeated signed first-success experiments. Each trial returns $Y=+1,-1$, or $0$, with $0$ denoting failure at the fixed budget. The positive bandwidth can be chosen from all previous trial outcomes. Compare the symmetric zeta split with an alternative that changes the signed weight difference at the specified squared ordinate $X$ by a known admissible nonzero amount $d$ and keeps all the total weights. For either hypothesis, each chosen width supplies a fresh independent preparation. To make both error probabilities at most $1/4$, the necessary and sufficient order of the number of trials as $X\to\infty$ is
$$
 \frac{X^2(\log X)^2}{P_*d^2}.
$$

At a width $b$, let $q=Q_+(b)+Q_-(b)$ and denote by $\delta$ the change in $Q_+(b)-Q_-(b)$. The two outcome laws on $(+1,-1,0)$ are $(q/2,q/2,1-q)$ and $((q+\delta)/2,(q-\delta)/2,1-q)$. Their relative entropy, in the direction from the alternative to the symmetric law, is at most the chi-squared divergence $\delta^2/q$. The same bound applies conditional on any past transcript and on the next selected width. The chain rule shows that $N$ trials have total relative entropy at most $N\sup_b\delta^2/q$, including when the width policy has independent randomization.

The success probability satisfies $q\ge P_*/2$ at every width. At $b=\sqrt X$, the ratio $R_1(X)$ tends to zero, so $q\sim P_*/2$. The sharp all-width signal estimate and the matching signal at $b=\sqrt X$ therefore give
$$
 \sup_{b>0}\frac{\delta^2}{q}\sim\frac{8P_*d^2}{X^2(\log X)^2}.
$$
If both testing errors are at most $1/4$, the decision event forces total variation at least $1/2$ between the transcript laws. Pinsker's inequality then requires entropy at least $1/2$, yielding the lower bound on $N$.

For the upper bound, fix $b=\sqrt X$ throughout and choose the alternative when $\delta\overline Y\ge\delta^2/2$, with $\overline Y$ the sample mean. Under either hypothesis, $\mathbb E Y^2=q$, so the variance of the empirical mean is at most $q/N$. Chebyshev's inequality bounds each error by $4q/(N\delta^2)$. Thus $N=\lceil16q/\delta^2\rceil$ suffices, and the matching order follows.

### Retaining the decoded qubits preserves the trial-complexity order {#ou-native-signed-coherent-trials}

Allow the observer to retain the successful decoded qubits from the first-success experiment in quantum memory. Each trial returns only the failure flag or the decoded phase qubit after passing both tests. The observer can choose each width using a measurement on the memory, keep the remaining memory, and make a final collective measurement. The number of trials needed to distinguish the two signed laws with both errors at most $1/4$ still has order $X^2(\log X)^2/(P_*d^2)$.

At a width $b$, put $v=R_1(b^2)$ and let $t=d\,u_X/[(X+b^2)S_\mu(b^2)]$. The symmetric and alternative output states agree on the failure block. Their unnormalized success blocks are
$$
 \frac{P_*}{2}\begin{pmatrix}1&0\\0&v\end{pmatrix},\qquad
 \frac{P_*}{2}\begin{pmatrix}1&t\\t&v\end{pmatrix}.
$$
This follows by averaging the rank-one decoded phase states, with the flag probability canceling their normalization as in the signed readout. The trace of either block is $q=P_*(1+v)/2$. Positivity gives $t^2\le v$.

Use root fidelity $F(\rho,\sigma)=\|\sqrt\rho\sqrt\sigma\|_1$. For the normalized success blocks its square equals $(1+v^2+2\sqrt{v(v-t^2)})/(1+v)^2$. Indeed for a positive two-by-two matrix the square of the trace of its square root is its trace plus twice the square root of its determinant. The deficit from one in this square is at most $2t^2/(1+v)^2$, by $1-\sqrt{1-y}\le y$ for $0\le y\le1$. Root fidelity of block diagonal states with a common block decomposition sums the block contributions. Thus the fidelity deficit of the full output is at most $P_*t^2$ at every width.

Let $\eta=\sup_b P_*t(b)^2$. Before a new trial, the observer's choice of width and retained memory is a common quantum instrument, so it cannot decrease fidelity. With the chosen width stored as a classical label, appending the new trial output multiplies each labeled block's fidelity contribution by its conditional output fidelity, which is at least $1-\eta$. The same block formula for classical outcomes with a density is an integral of the contributions against a common dominating measure. Discarding the width label also cannot decrease fidelity. Starting with the same memory under both hypotheses, induction gives fidelity at least $(1-\eta)^N$ after $N$ trials. The trace distance is at most $\sqrt{2N\eta}$ by the fidelity–trace-distance inequality. Two errors at most $1/4$ require trace distance at least $1/2$, so $N\ge1/(8\eta)$. Here $\eta\sim4P_*d^2/[X^2(\log X)^2]$ by the all-width signal estimate. The observer can attain the matching order by measuring each decoded qubit in the registered Pauli basis and using the preceding fixed-width test. [Watrous, Theorem 3.33](https://cs.uwaterloo.ca/~watrous/TQI/TQI.3.pdf)

### Cancellation between nearby signed spectral changes {#ou-native-signed-cluster-trials}

Fix a number $k\ge1$ of distinct squared ordinates $x_1<\cdots<x_k$ with $x_i/X\to1$ as $X\to\infty$. Keep the even zeta law and compare its symmetric split with an alternative whose only signed changes are $d_i$ at these atoms. There are choices of the $d_i$ for which the signal decays as an inverse product of $k$ resolvent denominators. For these choices the best bandwidth is asymptotic to $\sqrt{X/(2k-1)}$.

In fact take a nonzero real $c=c_X$ and choose
$$
 u_{x_i}d_i=\frac{c}{\prod_{j\ne i}(x_j-x_i)} .
$$
The magnitudes can always be made admissible by decreasing $|c|$ so that $|d_i|\le\mu(\{x_i\})$ for every $i$. With $z=b^2$, partial fractions give the change in the signed resolvent ratio as
$$
 t(z)=\frac{1}{S_\mu(z)}\sum_{i=1}^k\frac{u_{x_i}d_i}{x_i+z}
     =\frac{c}{S_\mu(z)\prod_{i=1}^k(x_i+z)} .
$$
Indeed both rational functions before division by $S_\mu$ have the same residues at $-x_i$ and tend to zero at infinity. The signed outcome probability difference is $P_*t(z)$.

For $z=rX$ with $r$ in a compact positive interval, the denominator in $t$ divided by $X^{k-1/2}\log X$ tends uniformly to $(1+r)^k/(4\sqrt r)$. Its unique minimum is at $r=1/(2k-1)$. For $z\le X/K$ the denominator is at least $S_\mu(X/K)\prod_i x_i$, with normalized lower limit $\sqrt K/4$ as $X\to\infty$ for fixed $K$. For $z\ge KX$ it is at least $z^k S_\mu(z)$, with normalized lower limit at least $K^{k-1/2}/4$ uniformly there. Taking $K$ large enough forces any asymptotically maximizing widths into a compact positive interval of $z/X$. Uniform convergence and the unique minimum then give the stated bandwidth and
$$
 \sup_{z>0}|t(z)|\sim
 \frac{4|c|}{X^{k-1/2}\log X}\,
 \frac{(2k-1)^{k-1/2}}{(2k)^k} .
$$

The two output laws still have equal success probability $q$, between $P_*/2$ and $P_*$. The classical trial lower bound applies with the changed difference $P_*t(z)$, and the same empirical-mean upper bound applies at $z=X/(2k-1)$. The coherent-output lower bound also applies because the alternative still changes only the off-diagonal entries of the success block, with normalized off-diagonal value $t(z)/(1+R_1(z))$. Thus, for the two specified hypotheses and both error probabilities at most $1/4$, the necessary and sufficient trial order in either experiment is $X^{2k-1}(\log X)^2/(P_*c^2)$.

If $x_1=X$ and each $x_i-X$ for $i>1$ is comparable to a scale $h=o(X)$, fixing the first signed change to be $d$ gives $c=d\,u_X\prod_{j>1}(x_j-X)$. When the resulting changes are admissible, the trial order is $X^{2k}(\log X)^2/(P_*d^2h^{2k-2})$ for fixed $k$. The formula for $k=1$ uses the empty product and gives the isolated-ordinate result.

### Detection with an unknown signed change inside a known cluster {#ou-native-signed-cluster-minimax}

Let $k\ge2$ be fixed. Suppose the even zeta law and the target cluster $x_i=X+h\lambda_i$ are known. Assume $h>0$, $h=o(X)$, and $0=\lambda_1<\cdots<\lambda_k\le L$ with successive gaps bounded below by a fixed $\ell>0$. The alternative may change the sign split only at these cluster atoms, using nonnegative real weights. Require $\max_i|d_i|\ge d$ for a known $0<d\le\min_i\mu(\{x_i\})$. To attain both errors at most $1/4$ uniformly over that alternative class, the necessary and sufficient trial order is
$$
 \frac{X^{2k}(\log X)^2}{P_*d^2h^{2k-2}} .
$$
The lower bound applies to adaptive choices of positive widths with the filtered coherent output. The upper bound uses $k$ fixed widths and signed classical outcomes.

For the lower bound, use the cancellation alternative of the preceding section and scale its changes to have maximum absolute value $d$. This is admissible by the upper bound on $d$. Since all pair separations in the fixed cluster are comparable to $h$ and $u_{x_i}\sim X^{-1/2}$ uniformly, its numerator $c$ has magnitude comparable to $dh^{k-1}/\sqrt X$. The trial lower bound for that specified pair is therefore the displayed order.

To show that every alternative is detectable, write $a_i=u_{x_i}d_i$, $\epsilon=h/X$, and fix $k$ distinct positive numbers $r_j$ independent of $X$. Put $y=1+z/X$ and
$$
 B(y)=\prod_i(y+\epsilon\lambda_i),\qquad
 A(y)=B(y)\sum_i\frac{a_i}{y+\epsilon\lambda_i} .
$$
Then $A$ has degree at most $k-1$ and
$$
 A(1+r_j)=B(1+r_j)X S_\mu(r_jX)t(r_jX),\qquad
 A(-\epsilon\lambda_i)=a_i\epsilon^{k-1}\prod_{j\ne i}(\lambda_j-\lambda_i).
$$
The first identity uses the signed resolvent and the second follows by evaluation. Interpolation at the fixed points $1+r_j$ bounds $|A(-\epsilon\lambda_i)|$ by a constant times the largest sampled $|A(1+r_j)|$, uniformly for all these $\lambda_i$ as $\epsilon\to0$. The factors $B(1+r_j)$ are bounded and the product of gaps in the second identity is bounded below. Also $S_\mu(r_jX)$ is comparable to $\log X/\sqrt X$ and $\max_i|a_i|$ is at least a constant times $d/\sqrt X$. Combining the bounds, some width with $b_j^2=r_jX$ has $|t(r_jX)|\ge c_0 d h^{k-1}/(X^k\log X)$, for a positive constant $c_0$ depending only on the fixed design and cluster bounds.

Take the same number of independent trials at each of those widths. Under either hypothesis, the outcomes have variance at most $P_*$, and under the null all signed means are zero. Under every alternative, at least one absolute signed mean is at least $P_*c_0dh^{k-1}/(X^k\log X)$. Reject the null when any sample mean has magnitude above half that value. Chebyshev's inequality and a union bound over the fixed $k$ widths give the stated upper order, including both signs of every change.

### The sharp weakest signal in a coalescing cluster {#ou-native-signed-cluster-chebyshev}

Fix $k\ge1$ and let the distinct cluster positions satisfy $x_i/X\to1$ as $X\to\infty$. Keep the even zeta law and allow nonnegative real signed weights. Define
$$
 D_i=u_{x_i}\prod_{j\ne i}|x_j-x_i|,\qquad D_{\min}=\min_i D_i,
$$
and take a known $0<d\le\min_i\mu(\{x_i\})$. Among changes supported on the cluster with $\max_i|d_i|\ge d$, the smallest possible maximum absolute signed-resolvent signal over all widths is
$$
 (1+o(1))\,\frac{2^{3-2k}dD_{\min}}{X^{k-1/2}\log X}.
$$
For the difference of observed outcome probabilities, multiply this expression by $P_*$. The same asymptotic minimum is already forced by the $k$ widths with $b_j^2/X=(1+\cos\theta_j)/(1-\cos\theta_j)$, where $\theta_j=(2j-1)\pi/(2k)$ for $1\le j\le k$.

By scaling toward the symmetric null, it suffices to take $\max_i|d_i|=d$. Write the signed ratio as $t(z)=N(z)/(S_\mu(z)\prod_i(z+x_i))$, where $N$ has degree at most $k-1$. Evaluating its defining partial fraction polynomial gives $|N(-x_i)|=D_i|d_i|$. Conversely every such polynomial gives the signed changes by this evaluation with the signed products of gaps, and these changes are admissible if their maximum is $d$. Set $p(r)=N(Xr)/(dD_{\min})$ and $w_X(r)=\log X/[\sqrt X S_\mu(Xr)\prod_i(r+x_i/X)]$. The normalized optimization is over polynomials with
$$
 \max_i\frac{D_{\min}}{D_i}|p(-x_i/X)|=1,\qquad
 \text{objective }\sup_{r>0}w_X(r)|p(r)|.
$$

On compact positive $r$ intervals, $w_X(r)$ converges uniformly to $w(r)=4\sqrt r/(1+r)^k$. For polynomials with bounded coefficients the weighted tails are uniformly small. For $r\le1/K$, monotonicity of $S_\mu$ and $x_i/X\to1$ give a limiting upper bound $O(K^{-1/2})$. For $r\ge K$, use $S_\mu(Xr)\ge(1-o(1))\log(Xr)/(4\sqrt{Xr})$ uniformly there and $|p(r)|=O(r^{k-1})$ to obtain the same upper bound. The constraint for a fixed $p$ with $|p(-1)|=1$ approaches one, since all the evaluation points tend to $-1$, all weight ratios are at most one, and at least one equals one. Rescaling such a polynomial gives an admissible upper bound. Conversely, a bounded objective even at the $k$ specified widths bounds all polynomial coefficients by interpolation. Every subsequential limit then has $|p(-1)|=1$ by the same evaluation argument. It suffices to solve the limiting extremal problem with that constraint, both on the full axis and at the $k$ specified points.

Use $y=(r-1)/(r+1)$ and $q(y)=(1-y)^{k-1}p((1+y)/(1-y))$. This gives a polynomial whose leading coefficient is $(-1)^{k-1}p(-1)$ and $w(r)|p(r)|=2^{2-k}\sqrt{1-y^2}|q(y)|$. After fixing the overall sign, take the monic polynomial $q_*(y)=2^{1-k}U_{k-1}(y)$, with $U_j$ the Chebyshev polynomial of the second kind. Since $\sin\theta\,U_{k-1}(\cos\theta)=\sin(k\theta)$, its weighted maximum is $2^{1-k}$. The values alternate at the $k$ points $y_j=\cos\theta_j$. A monic competitor smaller at all those points would differ from $q_*$ by a polynomial of degree at most $k-2$ with at least $k-1$ sign changes. This is impossible, including the constant case $k=1$. Multiplying by $2^{2-k}$ gives the sharp factor $2^{3-2k}$.

### Equal allocation at the Chebyshev widths {#ou-native-signed-cluster-optimal-design}

In the same coalescing-cluster model, let a width design be a probability law $\nu$ on positive widths. Write $q(b)$ for the common success probability and $\delta(b)=P_*t(b^2)$ for the signed signal. The one-trial chi-squared divergence from the symmetric output law at width $b$ is $\delta(b)^2/q(b)$. The largest worst-case average divergence over width designs has the asymptotic value
$$
 \sup_\nu\inf_{\max_i|d_i|\ge d}\int\frac{\delta(b)^2}{q(b)}\,d\nu(b)
 \sim \frac{2^{7-4k}P_*d^2D_{\min}^2}{X^{2k-1}(\log X)^2}.
$$
The competing displacements are admissible and supported on the known cluster. The equal design on the $k$ widths of the preceding section attains this value asymptotically.

For the upper bound, use the admissible Chebyshev polynomial of the preceding proof to choose one displacement. Its maximum normalized amplitude is $2^{3-2k}+o(1)$ on the whole positive axis. Since $q(b)\ge P_*/2$ for every $b$, the displayed quantity is at most $2P_*$ times the square of that displacement's maximum signed-resolvent amplitude. This gives the stated upper coefficient.

For the equal design, normalize the numerator polynomial as in the preceding section. At each chosen width $q(b_j)\to P_*/2$, and $w_X(r_j)\to w(r_j)>0$. A sequence of bounded normalized mean-square objectives therefore has bounded polynomial coefficients by interpolation at the $k$ fixed points. Every subsequential limit has $|p(-1)|=1$. As before, the change of variables gives a monic $q_0(y)$ after fixing an overall sign. At the nodes $y_j=\cos\theta_j$, set $v_j=\sin\theta_j$. The leading coefficient from the Lagrange interpolation formula satisfies
$$
 1=\sum_{j=1}^k\frac{q_0(y_j)}{\prod_{\ell\ne j}(y_j-y_\ell)}
   =\frac{2^{k-1}}{k}\sum_{j=1}^k(-1)^{j-1}v_jq_0(y_j).
$$
To check the second equality, the node polynomial is $2^{1-k}T_k$, for $T_k$ the Chebyshev polynomial of the first kind. Its derivative at $y_j$ is $2^{1-k}k(-1)^{j-1}/v_j$. Cauchy–Schwarz gives $k^{-1}\sum_j(v_jq_0(y_j))^2\ge 2^{2-2k}$, with equality for $2^{1-k}U_{k-1}$. The square of the conversion factor $2^{2-k}$ then gives the normalized mean-square lower bound $2^{6-4k}$. Restoring $2P_*$ and the spectral scale proves the claim. The same upper-bound argument also covers designs whose sampling law depends on $X$.

### Signed spectrum with an unknown common phase frame {#ou-native-signed-observer-frame}

Suppose an unknown fixed qubit unitary acts on all decoded phase states before measurement. The total success curve and two orthogonal Pauli readings still recover the split of every squared spectral mass up to a common reflection of the signs, provided the limiting decoded Bloch axis has a nonzero component normal to the two measured axes. The condition is sharp for recovery across the entire class of admissible signed laws and unknown frames.

Let $n,m$ be the images in the observer's Bloch coordinates of the decoded computational axis and the decoded Pauli $X$ axis. They are unit and orthogonal. On the two axes, measured in separate trials at the same width, the conditional success reading is the projection onto their plane $E$ of
$$
 \frac{1-v(z)}{1+v(z)}n+\frac{2t(z)}{1+v(z)}m,
 \qquad z=b^2,
$$
where $v=R_1$ and $t$ is the odd signed-resolvent ratio for the law. This follows from the success matrix with diagonal entries $1,v$ and off-diagonal entry $t$, divided by its trace $1+v$. The sum of the success outcomes gives the common total probability. By the even inverse, this determines $v$, the total squared spectrum up to scale, and the tangent factor $P_*$.

Both $v(z)$ and $t(z)$ tend to zero as $z\to\infty$. In fact, under the width law the mass in every bounded set of $x$ tends to zero because $zS_\mu(z)\to\infty$, whereas $z/(x+z)\le1$. The coefficients $u_x^2$ and $u_x$ are bounded and tend to zero at large $x$. The odd weights are bounded in magnitude by the total weights, which gives the same bound for $t$. Thus exact data on any open interval determine $n_E$, the projection of $n$ onto $E$, by analytic continuation along positive widths and this limit.

Subtract the known $n_E$ component and multiply the residual by $(1+v)/2$. Its curve is $t(z)m_E$. If $n$ has nonzero normal component, $m_E$ cannot vanish by orthogonality. A vanishing residual then says the split is symmetric. Otherwise choose a unit vector $e$ in the direction line of the residual. Put $m_E=\lambda e$, allowing a sign for $\lambda$. Orthogonality and unit norm give
$$
 |\lambda|=\left(1+\frac{(n_E\cdot e)^2}{1-\|n_E\|^2}\right)^{-1/2}.
$$
Indeed the normal components obey $n_\perp m_\perp=-\lambda(n_E\cdot e)$, with $n_\perp^2=1-\|n_E\|^2$. Recover $t$ up to the corresponding global sign, then apply the residue formula for the signed weights. Changing $m$ to $-m$ and reflecting all signs preserves the data. The frame change is a rotation by $\pi$ about $n$ and can be implemented by a fixed qubit unitary.

When $n$ lies in $E$, choose $m$ normal to $E$. All odd ratios then give the same two readings as the symmetric split with that even law. With just one measured axis, the projection of $m$ on it can likewise be zero for any limiting reading of $n$, by choosing a unit $m$ perpendicular to both $n$ and the measured axis. Hence a single fixed Pauli reading cannot resolve the signed law over the full frame class.

### The angular cost of a projected phase reading {#ou-native-signed-observer-metric}

In the two-axis model, let $a=n_E$, $\gamma=\sqrt{1-\|a\|^2}>0$, and let $R(z)=t(z)m_E$ be the centered residual. Then
$$
 |t(z)|=F_a(R(z)),\qquad
 F_a(R)=\sqrt{\|R\|^2+\frac{(a\cdot R)^2}{1-\|a\|^2}}.
$$
Indeed orthogonality supplies the unobserved normal component of $t(z)m$ as $-a\cdot R(z)/n_\perp$. This recovers the amplitude directly without choosing a direction from a nonzero residual. Exact amplitudes on an open interval determine the analytic signed ratio up to one global sign. If two real analytic ratios have the same amplitude, the product of their difference and sum vanishes identically. A nonzero factor is nonzero on an open interval, forcing the other to vanish identically by the identity theorem.

For a known $a$, an error at most $\eta_R$ in the residual changes the recovered amplitude by at most $\eta_R/\gamma$. To see this, $F_a$ is the norm of the linear map $R\mapsto(R,a\cdot R/\gamma)$ with operator norm $1/\gamma$. The bound is optimal over frames with this projection of $n$. A unit vector $m$ perpendicular to $n$ can have $m_E$ parallel to $a$ with norm $\gamma$, or any in-plane direction with norm one when $a=0$. At any fixed width, two positive signed ratios separated by $2\eta_R/\gamma$ then have residuals separated by $2\eta_R$. They are feasible for sufficiently small $\eta_R$ by varying one signed split within its interior. The midpoint of their residuals forces error at least $\eta_R/\gamma$ on one of the two amplitudes.

If the projected limit itself has error at most $\eta_a\le\gamma^2/4$, let $\widehat a$ and $\widehat R$ denote the measured values. The estimated amplitude satisfies
$$
 |F_{\widehat a}(\widehat R)-F_a(R)|
 \le \frac{2\eta_R}{\gamma}+\frac{8\|R\|\eta_a}{\gamma^3}.
$$
Along the segment from $a$ to $\widehat a$, the squared missing component is at least $\gamma^2/4$, by $2\eta_a+\eta_a^2\le3\gamma^2/4$. On this segment the derivative of $a\mapsto a/\sqrt{1-\|a\|^2}$ has norm at most $8/\gamma^3$. Apply the reverse triangle inequality to the lifted Euclidean vectors to get the bound. The two errors here are errors in the projected limit and the centered residual supplied to the formula.

### Finite spectra and limited-bandwidth calibration {#ou-native-signed-observer-finite-ambiguity}

With an unknown frame and two Pauli axes, the infinite-mass assumption for exact recovery has an observable consequence. On any fixed finite even spectrum there are distinct sign splits and distinct frames, both with nonzero normal component on the decoded computational axis, giving identical total success and two-axis curves at every bandwidth. For the infinite zeta spectrum, the same construction gives an ambiguity of order $L^{-1/2}$ in a low atom's signed weight with readings within $O((\log L)/L)$ of one another on any fixed bounded bandwidth interval.

Let $E$ have orthonormal coordinates $e_1,e_2$ and normal $e_3$. Begin with the symmetric split, $n=e_3$ and $m=e_1$. Its conditional reading in $E$ is zero. For an angle $\theta$ choose another orthonormal pair
$$
 n'=\sin\theta\,e_1+\cos\theta\,e_3,\qquad
 m'=\cos\theta\,e_1-\sin\theta\,e_3 .
$$
At each selected atom $x$ of total weight $w_x$, prescribe the signed weight difference
$$
 d'_x=-\frac{w_x(1-u_x^2)}{2u_x}\tan\theta .
$$
If every atom is selected, the signed ratio is $t'=-(1-v)\tan\theta/2$. Inserting this into the two-axis formula gives the same zero reading at every width. The success curve is unchanged because each total weight is unchanged. For finite support, any sufficiently small nonzero $\theta$ makes every $|d'_x|\le w_x$. Both frames are allowed and a global sign reflection of the symmetric split is still symmetric, so the examples give genuine ambiguity.

For the infinite zeta law take only the atoms $x\le L$, and choose $\tan\theta=u_L=\sqrt L/(L+a)$. Since $u_x$ is decreasing for $x>a$, the changes on these atoms have magnitude at most $w_x/2$. Leave the other splits symmetric. The reading along $e_1$ is then
$$
 \frac{\sin\theta}{(1+v(z))S_\mu(z)}
 \sum_{x>L}\frac{w_x(1-u_x^2)}{x+z},
$$
and the reading along $e_2$ is zero. On $0<b\le B$ the transform satisfies $S_\mu(z)\ge S_\mu(B^2)>0$. The zeta zero count gives $\sum_{x>L}w_x/x=O((\log L)/\sqrt L)$ by dyadic summation. Since $\sin\theta\sim L^{-1/2}$, the displayed reading is uniformly $O((\log L)/L)$ there. At every fixed atom the signed weight difference instead has magnitude asymptotic to $w_x(1-u_x^2)/(2u_x\sqrt L)>0$. The total success curve again agrees exactly. This gives the stated quantitative ambiguity for bounded-bandwidth observations.

### The bandwidth that exposes a calibration cutoff {#ou-native-signed-observer-cutoff-scale}

Use the infinite-zeta example of two different frames and sign splits from the preceding section. Write $D_L(b)$ for the difference of their conditional means on the first Pauli axis, taking $\theta=\arctan u_L$. This difference is nonnegative and increases with bandwidth. For fixed $r>0$,
$$
 \sqrt L\,D_L(\sqrt{rL})\longrightarrow \frac{2}{\pi}\arctan\sqrt r .
$$
Consequently the same limit gives the maximum discrepancy with bandwidth at most $\sqrt{rL}$. The limit varies from zero to one as $r$ varies from zero to infinity.

Indeed $D_L(b)/\sin\theta$ is the expectation of $\mathbf 1_{x>L}(1-u_x^2)/(1+u_x^2)$ under the weights proportional to $w_x(1+u_x^2)/(x+b^2)$. This function of $x$ is nondecreasing since $u_x$ decreases on the support. The likelihood ratio from a smaller width to a larger width increases in $x$, giving monotonicity by the two-copy covariance identity.

For the limit, the signed square-counting function satisfies $N(y)\sim\sqrt y\log y/(2\pi)$ by the Riemann–von Mangoldt formula with both signs counted. Thus $\mu(L\,ds)/(\sqrt L\log L)$ converges on bounded positive intervals to $(4\pi)^{-1}s^{-1/2}\,ds$. To use the kernel $(s+r)^{-1}$ on $s>1$, first integrate over $(1,A]$ for $A>1$, where the limiting measure has no atoms at the endpoints. Beyond $A$, the integral is bounded by a constant times $(1+\log A)/\sqrt A$, uniformly for large $L$, by the counting bound and dyadic summation. On $x>L$ the factor $1-u_x^2$ tends uniformly to one. These bounds give
$$
 \frac{\sqrt L}{\log L}\sum_{x>L}\frac{w_x(1-u_x^2)}{x+rL}
 \longrightarrow \frac1{4\pi}\int_1^\infty\frac{s^{-1/2}\,ds}{s+r}
 =\frac{\arctan\sqrt r}{2\pi\sqrt r}.
$$
Also $(\sqrt L/\log L)S_\mu(rL)\to1/(4\sqrt r)$ by the real-axis resolvent asymptotic, $v(rL)\to0$, and $\sqrt L\sin\theta\to1$. Substitution into the conditional mean in the preceding section gives the claimed limit.

### Optimal Pauli directions in a calibrated plane {#ou-native-signed-observer-angular-design}

Fix one width in the unknown-frame model. Suppose the projected decoded computational axis $a=n_E$ has been calibrated and $\gamma^2=1-\|a\|^2>0$. The observer may randomize the Pauli direction within $E$ and records the selected direction as part of the outcome. Compare a symmetric split with a specified nonzero signed ratio $t$ at this width. The phase frame may put the decoded Pauli $X$ axis at any unit $m\perp n$. An optimal design maximizing the worst-case one-trial chi-squared divergence uses the direction parallel to $a$ with probability $1/(1+\kappa)$ and its perpendicular with probability $\kappa/(1+\kappa)$, where
$$
 \alpha=\frac{1-v}{1+v},\qquad
 \kappa=\frac{\gamma^2}{1-\alpha^2(1-\gamma^2)} ,\qquad v=R_1(b^2).
$$
Its worst-case divergence is $[2P_*t^2/(1+v)]\kappa/(1+\kappa)$. When $a=0$, use any orthogonal pair with equal probabilities. For every fixed $\gamma>0$, the factor $\kappa/(1+\kappa)$ tends to $1/2$ as $v$ tends to zero.

At a unit direction $e\in E$, the common success probability is $q=P_*(1+v)/2$. The conditional null mean is $\alpha(e\cdot a)$, and the alternative adds $2t(e\cdot m_E)/(1+v)$. The failure probability agrees exactly. Computing the chi-squared divergence on the two success outcomes gives
$$
 \frac{2P_*t^2}{1+v}\frac{(e\cdot m_E)^2}{1-\alpha^2(e\cdot a)^2}.
$$
Because the selected direction is recorded with the same probability under both hypotheses, averaging this expression gives the divergence of the joint record.

Put $C=I_E-aa^{\mathsf T}$ and $D=I_E-\alpha^2aa^{\mathsf T}$. The angular metric of the preceding section gives $m_E=C^{1/2}u$ for a unit $u\in E$. Every unit $u$ occurs because the resulting $m_E$ lifts uniquely to the unit $m\perp n$ by its normal component. If $w_e=C^{1/2}e/(e^{\mathsf T}De)^{1/2}$, the frame-dependent part of the average divergence is $u^{\mathsf T}Mu$ for $M=\mathbb E_e[w_ew_e^{\mathsf T}]$. The matrix $K=C^{1/2}D^{-1}C^{1/2}$ has eigenvalues $\kappa,1$ in the parallel and perpendicular directions. The identity $w_e^{\mathsf T}K^{-1}w_e=1$ gives $\operatorname{tr}(K^{-1}M)=1$. Therefore the smallest eigenvalue of $M$ is at most $1/\operatorname{tr}(K^{-1})=\kappa/(1+\kappa)$. With the stated two-point probabilities, the two diagonal entries of $M$ are both $\kappa/(1+\kappa)$, attaining the bound.

### Joint design of bandwidth and observation direction {#ou-native-signed-joint-width-angle-design}

Keep the coalescing-cluster model and let the calibrated phase plane have a fixed $\gamma>0$. The signed changes and the decoded direction within the unknown frame are both adversarial. At each shot the observer draws and records a positive width and a Pauli direction in the plane. The best worst-case average one-trial chi-squared divergence, from the alternative to the symmetric law, satisfies
$$
 \sup_{\nu}\inf_{\substack{\max_i|d_i|\ge d\\ m\perp n,\ \|m\|=1}}
 \int\chi^2_{b,e}\,d\nu(b,e)
 \sim\frac{2^{6-4k}P_*d^2D_{\min}^2}{X^{2k-1}(\log X)^2}.
$$
Here widths and directions may be dependent in the design. Equal allocation to the $k$ Chebyshev widths, with equal allocation to the two axes parallel and perpendicular to $a=n_E$ at each width, attains the value asymptotically. When $a=0$ any orthogonal pair in the plane suffices.

For the upper bound, choose the least-favorable Chebyshev displacement from the width-only design. In the angular formula write $m_E=C^{1/2}u$ for a unit $u$, and average the resulting divergence over a uniform $u$ in the plane. With $w_e=C^{1/2}e/(e^{\mathsf T}De)^{1/2}$, this replaces $(u\cdot w_e)^2$ by $\|w_e\|^2/2\le1/2$, since $C\preceq D$. The smallest value over $u$ is at most that average, for any joint design. Also $2P_*/(1+v)\le2P_*$. The Chebyshev displacement has normalized maximum amplitude $2^{3-2k}+o(1)$ on the whole positive axis. Combining gives the upper coefficient $P_* (2^{3-2k})^2$ on the squared spectral scale.

For the lower bound, at each Chebyshev width let $M_j$ be the angular matrix of the equal two-axis design. Its eigenvalues are $1/2$ and $\kappa_j/2$, where $\kappa_j$ uses $v$ at that width. Each selected squared width is a fixed positive multiple of $X$, so $v\to0$ and $\kappa_j\to1$ at all $k$ widths. Thus each $M_j\succeq (1-o(1))I_E/2$ uniformly over the common unknown direction. The mean square of the normalized signed ratios at those widths is at least $2^{6-4k}+o(1)$ by the Chebyshev quadratic design result. Restoring the squared spectral scale and $2P_*/(1+v)$ proves the lower bound with the same constant.

### Joint design near an edge-on phase frame {#ou-native-signed-joint-angular-crossover}

Suppose the calibrated normal projection shrinks with the cluster scale, with $\gamma_X^2\sqrt X\log X\to g\in(0,\infty)$. Let $C_1=\int u_x^2\,d\mu(x)$, $A_X=dD_{\min}/(X^{k-1/2}\log X)$, and define
$$
 \begin{aligned}
 w(r)&=\frac{4\sqrt r}{(1+r)^k}, & K_g(r)&=\frac{g\sqrt r}{g\sqrt r+16C_1},\\
 J_g&=\inf_{\deg p\le k-1,\ |p(-1)|=1}\sup_{r>0} K_g(r)w(r)^2p(r)^2,
 & J_\infty&=2^{6-4k}.
 \end{aligned}
$$
The asymptotically optimal worst-case divergence in the joint design of widths and Pauli directions is
$$
 2P_*A_X^2\left(\frac{J_g J_\infty}{J_g+J_\infty}+o(1)\right).
$$
The limiting fraction of shots parallel to the projected computational axis is $J_\infty/(J_g+J_\infty)$. The remaining shots can use the unweighted Chebyshev widths perpendicular to the axis. Parallel measurements use the weighted polynomial problem defining $J_g$.

At each width reflect the chosen plane direction across the projected computational axis and average with the original design. The two designs have the same minimax value by reflecting the unknown direction, and averaging preserves or raises that value. The angular covariance matrix at each width is then diagonal. For a unit $e$ with coordinates $e_\parallel,e_\perp$, its reflection-averaged squared components in the angular matrix are $\kappa\lambda,1-\lambda$, where $\lambda=D_{\parallel\parallel}e_\parallel^2/(e^{\mathsf T}De)$. They can be produced by the parallel and perpendicular directions with probabilities $\lambda,1-\lambda$. Thus it suffices to allocate shots between two scalar width designs. For a fixed signed displacement the worst common angular direction takes the smaller of the two integrated diagonal entries. Taking the infimum over displacements commutes with this minimum. If the optimal normalized scalar values in the two directions are $J_{X,\parallel},J_{X,\perp}$, allocating a fraction $\pi$ in parallel gives the optimal value $\min(\pi J_{X,\parallel},(1-\pi)J_{X,\perp})$. Maximizing over $\pi$ gives the stated harmonic combination once the scalar limits are known.

For $z=rX$ on compact positive $r$ intervals, $v(z)\sim4C_1/(\sqrt z\log z)$ uniformly by dominated convergence in $z\int u_x^2/(x+z)\,d\mu(x)$ and the resolvent asymptotic. Since $1-\alpha^2=4v/(1+v)^2$, the finite-width $\kappa$ tends uniformly there to $K_g(r)$. The perpendicular weight $w_X/\sqrt{1+v}$ tends to $w$, and the parallel weight adds $\sqrt\kappa$. Both keep the tail control for bounded polynomial coefficients proved for $w_X$. The perpendicular scalar value tends to $J_\infty$.

For the parallel value, the same fractional-linear change of variables turns the limiting problem into minimizing the supremum of a monic polynomial of degree $k-1$ with continuous weight $W(y)=2^{2-k}\sqrt{1-y^2}\sqrt{K_g((1+y)/(1-y))}$ on $[-1,1]$. It is positive inside and zero at the endpoints. Interpolation at fixed interior points bounds the coefficients on each bounded sublevel set and gives a positive minimum. Its weighted extrema alternate at $k$ interior points. For $k=1$ an interior maximizer suffices. Otherwise the two signs on the compact extremal set, separated by a positive distance, can be grouped into fewer than $k$ consecutive alternating runs. A polynomial with one root in each gap between runs, and a suitable overall sign, has degree at most $k-2$ and agrees in sign with the minimizer on the extremal set. Subtracting a small positive multiple reduces the maximum by compactness and contradicts minimality.

Let $y_j$ be $k$ such points, $D_j=\prod_{i\ne j}(y_j-y_i)$, and $h_j=(W(y_j)|D_j|)^{-1}$. The leading-coefficient interpolation identity for the minimizing monic polynomial gives $\sum_j h_j=1/\sqrt{J_g}$, because the signs of its extremal values agree with those of $D_j$. For any monic competitor the same identity and weighted Cauchy–Schwarz give a mean square at least $J_g$ with probabilities proportional to $h_j$. This proves the parallel limiting scalar design. For the finite-$X$ lower bound, these $k$ fixed scaled points give bounded coefficients for each near-minimizer, and every subsequential limit satisfies $|p(-1)|=1$ as in the coalescing-cluster proof. The limiting extremal polynomial, scaled to the finite-$X$ constraint, gives a matching whole-axis upper bound by the uniform tails. Thus $J_{X,\parallel}\to J_g$, completing the joint limit.

### The critical angular design for a single signed ordinate {#ou-native-signed-joint-angular-one}

For a single atom, put $h=16C_1/g$. The parallel part of the critical-angle design has a unique limiting width $b_\parallel\sim s_h\sqrt X$, where $s_h$ is the root in $(1,\sqrt3)$ of
$$
 2s_h^3+h s_h^2-2s_h-3h=0 .
$$
The perpendicular part uses $b_\perp\sim\sqrt X$. In the joint optimum the parallel information coefficient is $J_g=16s_h^3/[(s_h+h)(1+s_h^2)^2]$, and the parallel shot fraction is $4/(4+J_g)$.

For $k=1$, the normalized numerator in the definition of $J_g$ has constant absolute value one. With $s=\sqrt r$, the expression to maximize is $16s^3/[(s+h)(1+s^2)^2]$. Its logarithmic derivative has the sign of $-(2s^3+h s^2-2s-3h)$ for $s>0$. The polynomial is negative for $0<s\le1$, positive for $s\ge\sqrt3$, and strictly increasing on $[1,\sqrt3]$. This gives the unique maximum and the formula for $J_g$. The perpendicular coefficient is $J_\infty=4$ by the unweighted design. Substitution into the joint allocation gives the displayed fraction.

As $g\to\infty$, one has $h\to0$, $s_h\to1$ and $J_g\to4$. As $g\downarrow0$, division of the cubic by $h$ gives $s_h\to\sqrt3$ and $J_g\sim3\sqrt3 g/(16C_1)$ by evaluating its expression. These limits quantify how the parallel width and allocation change along the critical-angle family.

### Endpoints of the critical-angle design {#ou-native-signed-joint-angular-limits}

The parallel coefficient $J_g$ is strictly increasing and continuous for $g>0$. It tends to $J_\infty$ as $g\to\infty$. At the other endpoint it satisfies
$$
 \frac{J_g}{g}\longrightarrow
 J_{\mathrm{edge}}
 =\inf_{\deg p\le k-1,\ |p(-1)|=1}\sup_{r>0}
   \frac{\sqrt r}{16C_1}w(r)^2p(r)^2,
 \qquad 0<J_{\mathrm{edge}}<\infty.
$$

For strictness, take an extremal polynomial for the larger of two positive values of $g$. Its squared weighted maximum for the smaller value is attained at a positive finite $r$, since its weighted tails vanish. Writing $g_1<g_2$ and denoting the larger-parameter extremizer by $p_{g_2}$, this point gives $J_{g_1}\le K_{g_1}(r)w(r)^2p_{g_2}(r)^2<K_{g_2}(r)w(r)^2p_{g_2}(r)^2\le J_{g_2}$.

On compact positive intervals, the weights $\sqrt{K_g}w$ depend continuously on $g$, and approach $w$ as $g\to\infty$. Their tails against bounded coefficient polynomials are controlled by those of $w$. For $g\downarrow0$, use $K_g(r)/g\le \sqrt r/(16C_1)$. Against bounded coefficient polynomials the limiting amplitude weight has size $O(r^{3/4})$ near zero and $O(r^{-1/4})$ at infinity. This bounds both normalized tails uniformly, and on compact positive intervals $\sqrt{K_g/g}\,w$ converges to $r^{1/4}w/(4\sqrt{C_1})$. In all three limits, bounded normalized objective values bound the polynomial coefficients by interpolation at $k$ fixed positive points, where the limiting weight is positive. The constraint $|p(-1)|=1$ passes to subsequential limits. This gives a lower bound by the limiting optimum, and use of a fixed limiting extremizer gives the matching upper bound. The same interpolation bound and a constant competitor give positivity and finiteness of $J_{\mathrm{edge}}$.

### Trial cost of calibrating a small normal component {#ou-native-signed-observer-calibration-trials}

Write $a=n_E$ for the planar projection and $\gamma=\sqrt{1-\|a\|^2}$ for the magnitude of the normal component. Suppose $P_*>0$ and the even spectrum are known, and $\gamma_0\le\gamma\le2\gamma_0\le1/2$ for a known $\gamma_0>0$. The phase frame and admissible signed split are unknown. For $0<\epsilon\le1/8$, estimating $\gamma^2$ to relative error $\epsilon$ with failure probability at most $1/4$ takes order
$$
 \frac{1}{P_*\gamma_0^2\epsilon^2}
$$
trials. The upper bound uses Pauli directions in the plane. The lower bound permits adaptive classical choices of widths and the full filtered qubit with quantum memory.

Choose a sufficiently large known width so that $v$ is at most a small constant times $\epsilon^2\gamma_0^4$. Positivity of the success state gives $t^2\le v$, so its projected conditional Bloch vector differs from $a$ by at most $2v+2\sqrt v$. This is at most a small constant times $\epsilon\gamma_0^2$ at the chosen width. The success probability $q=P_*(1+v)/2$ is known. Encode the two Pauli outcomes as $+1,-1$ and failures as zero. Dividing their empirical mean by $q$ estimates a conditional mean, with variance at most $1/(Nq)$ for $N$ trials.

First use two fixed orthogonal directions and that variance bound to estimate the direction of $a$ to angular error at most a small constant times $\epsilon\gamma_0$, with probability at least $7/8$. Here $\|a\|\ge\sqrt3/2$, so Euclidean error of that order implies the same angular error. Chebyshev's inequality and a union bound give the desired probability with order $1/(P_*\gamma_0^2\epsilon^2)$ trials. Denote the resulting direction by $e$. Conditional on a successful first estimate, the conditional mean $\lambda$ along $e$ differs from $\|a\|$ by $O(\epsilon\gamma_0^2)$ with an arbitrarily small constant, using the squared angular error and the width bias. Hence $1-\lambda=O(\gamma_0^2)$.

Now measure in direction $e$ on fresh trials. A negative successful outcome has probability $q(1-\lambda)/2=O(P_*\gamma_0^2)$. Its empirical frequency estimates $\lambda$ after multiplication by $-2/q$ and addition of one, with variance $O(\gamma_0^2/(NP_*))$. The same order of trials makes its error at most a small constant times $\epsilon\gamma_0^2$ with probability at least $7/8$. Clip the mean estimate to $[-1,1]$ and subtract its square from one. Since squaring on that interval is $2$-Lipschitz, the resulting estimate attains relative error $\epsilon$ by choosing the constants above, and the total failure probability is at most $1/4$.

For the lower bound use symmetric splits and take two frames with $\gamma_1^2=\gamma_0^2$ and $\gamma_2^2=(1+4\epsilon)\gamma_0^2$. The gap between the allowed relative-error intervals is $2\epsilon(1-2\epsilon)\gamma_0^2>0$. Choose the Bloch axes with the same planar direction and on the same side of $E$. Their angle is $\arcsin\gamma_2-\arcsin\gamma_1$, which is $O(\epsilon\gamma_0)$ since $\gamma_2\le1/2$. At every width the conditional success states share their eigenvalues. Applying the corresponding qubit rotation to one factor of a purification gives overlap $\cos(\vartheta/2)$, where $\vartheta$ is the angle between the Bloch axes. The common failure block and $q\le P_*$, which follows from $u_x=\sqrt{x}/(x+1/4)\le1$ and hence $v\le1$, therefore bound the full one-trial root fidelity deficit by $O(P_*\epsilon^2\gamma_0^2)$ uniformly over widths. The [adaptive fidelity argument for signed detection](#ou-native-signed-coherent-trials) implies that distinguishing the two frames with both errors at most $1/4$ needs order at least $1/(P_*\epsilon^2\gamma_0^2)$ trials.

### Optimal trial counts for planar phase readings {#ou-native-signed-observer-planar-trials}

Fix the [coalescing cluster](#ou-native-signed-cluster-chebyshev), the known even zeta spectrum, the known success factor $P_*>0$, and the detection threshold $d$ of the cluster Chebyshev theorem. Write
$$
 A_X=\frac{dD_{\min}}{X^{k-1/2}\log X},
 \qquad \nu_X=(\sqrt X\log X)^{-1}.
$$
In the planar experiment the unknown frame satisfies $\gamma=|n_\perp|\in[\gamma_0,2\gamma_0]$, $0<2\gamma_0\le1/2$. Widths and Pauli directions in the fixed plane $E$ may be chosen adaptively from the preceding classical record. For symmetric versus admissible cluster-supported signed splits with $\max_i|d_i|\ge d$, both errors at most $1/4$ require and can be achieved with
$$
 \Theta\!\left(\frac{1}{P_*A_X^2}\left(1+\frac{\nu_X}{\gamma_0^2}\right)\right)
$$
trials, uniformly in $\gamma_0$ as $X\to\infty$ for fixed $k$. Allowing arbitrary Pauli directions in three dimensions gives $\Theta(1/(P_*A_X^2))$ uniformly in the frame, including $\gamma=0$. The latter lower bound allows adaptive classical widths, retained qubits, and a final collective measurement. In the planar model at $\gamma=0$, the worst-case frame permits exact observational equality at all widths and directions even for nonzero signed displacements.

**Planar upper bound.** Let $v$ and $t$ be the even and signed resolvent ratios, $q=P_*(1+v)/2$, $\alpha=(1-v)/(1+v)$ and $\beta=2t/(1+v)$. The conditional in-plane mean vector is $\alpha a+\beta m_E$ with $a=n_E$. Positivity gives $t^2\le v$. At a pilot width with $v\le c\gamma_0^2$ for a small fixed $c$, the mean vector differs from $a$ by at most $2v+2\sqrt v$. Since $\|a\|\ge\sqrt3/2$ and $q\ge P_*/2$, sampling two orthogonal axes to error of order $\gamma_0$ takes $O(1/(P_*\gamma_0^2))$ trials. Using independent signed outcomes with failure encoded as zero, the variance of each mean estimator is at most $1/(Nq)$. Chebyshev's inequality gives an estimated axis $e$ within $O(\gamma_0)$ of the direction of $a$, with failure probability at most $1/8$.

Use the $k$ fixed Chebyshev widths and a large reference width $z_0$ where $v(z_0)\lesssim\min(\gamma_0^2,A_X^2)$, choosing the coefficient of $A_X^2$ arbitrarily small. Such widths exist since $v(z)\to0$. At every selected width $z_j$ the conditional mean along a direction $f$ minus $\alpha(z_j)/\alpha(z_0)$ times its reference mean is $[\beta(z_j)-\alpha(z_j)\beta(z_0)/\alpha(z_0)] f\cdot m_E$. The scalar factor vanishes under the null and is bounded below in absolute value by a fixed multiple of $A_X$ at some $j$ under every alternative, by the Chebyshev bound and $|t(z_0)|\le\sqrt{v(z_0)}$.

In the true frame coordinates $m_E=(\gamma u_1,u_2)$ for some unit $u$. Indeed, the basis of $n^\perp$ consisting of the unit perpendicular direction in $E$ and its complement projects onto axes of length one and $\gamma$, respectively. The map to $(e\cdot m_E/\gamma_0,e^\perp\cdot m_E)$ has bounded entries and determinant of absolute value $\gamma/\gamma_0\ge1$, because the intervening rotation is through $O(\gamma_0)$. Its inverse has bounded norm. Thus one of the two scaled residuals has magnitude at least a constant times $A_X$.

At the Chebyshev widths $v=O(\nu_X)$ by the [even-resolvent asymptotic](#ou-native-signed-joint-angular-crossover). With the pilot good, $1-e\cdot a=O(\gamma_0^2)$ and $|e\cdot m_E|=O(\gamma_0)$. Hence at every sampling width, including the reference, $1-\mu_e=O(v+\gamma_0^2+\gamma_0\sqrt v) =O(\nu_X+\gamma_0^2)$. Writing $F_-$ for the frequency of negative successes, the estimator $1-2F_-/q$ has variance $O((\nu_X+\gamma_0^2)/(NP_*))$ for the conditional mean along $e$. The ordinary perpendicular signed mean has variance $O(1/(NP_*))$. For the fixed number of widths and both directions, use fresh trials so, conditional on the pilot, a union bound gives error at most $1/8$ at precisions proportional to $\gamma_0 A_X$ and $A_X$, respectively. The scalar reference coefficients are bounded. Reject the null when an estimated magnitude exceeds half its guaranteed separation, choosing the individual mean accuracies so each residual error is less than that threshold.

The resulting main cost absorbs the pilot uniformly. In fact $d\lesssim\sqrt X\log X$ by $d\le\mu(\{x_i\})\le(x_i+X)S_\mu(X)$, and $D_{\min}\lesssim X^{k-3/2}$ by the gap and $u_x$ bounds. Thus $A_X^2/\nu_X=O((\log X)/\sqrt X)=o(1)$.

**Planar lower bound.** Use the same frame under both hypotheses and choose $m_E$ parallel to $a$ with length $\gamma_0$. Let the signed alternative be the admissible Chebyshev displacement. Its $|t(z)|=O(A_X)$ uniformly. For a planar direction whose angle with $a$ has cosine $c_e$, the one-trial chi-squared divergence from the symmetric law is
$$
 \frac{2P_*t(z)^2}{1+v(z)}
 \frac{\gamma_0^2 c_e^2}{1-\alpha(z)^2(1-\gamma_0^2)c_e^2}.
$$
Indeed the two successful probabilities are $q(1\pm\mu_e)/2$, and the failure probability agrees. This expression is maximized at $|c_e|=1$. Since $0\le v\le1$ and $\gamma_0\le1/4$, the denominator there is bounded below by a constant times $v(z)+\gamma_0^2$. This gives the bound $O(P_*\gamma_0^2t(z)^2/(v(z)+\gamma_0^2))$ for every action.

Write $S_2(z)=\sum_x u_x^2\mu(\{x\})/(x+z)$, so $v=S_2/S_\mu$. A single positive atom implies $S_2(z)\gtrsim(1+z)^{-1}$. The normalized Chebyshev polynomial has bounded coefficients and $\prod_i(r+x_i/X)\gtrsim(1+r)^k$, with $r=z/X$. Substituting $t=A_X w_X(r)p(r)$ gives
$$
 \frac{t(z)^2}{v(z)}
 \lesssim A_X^2\frac{(\log X)^2}{X}
 \frac{1+z}{S_\mu(z)(1+z/X)^2}.
$$
For $z\le X$, use $S_\mu(z)\ge S_\mu(X)\gtrsim\log X/\sqrt X$ and $1+z\le 2X$. For $z\ge X$, use $S_\mu(z)\gtrsim\log z/\sqrt z$ and $(1+z/X)^2\ge(z/X)^2$. Both cases give $O(A_X^2/\nu_X)$. Together with $t^2=O(A_X^2)$ this gives $t(z)^2/(v(z)+\gamma_0^2)\lesssim A_X^2/(\nu_X+\gamma_0^2)$ uniformly in widths.

In the alternative-to-null direction the conditional KL divergence is bounded by chi-squared divergence. The action kernel conditioned on the same history is common to both hypotheses, so by the chain rule the total KL is at most the number of trials times this uniform per-action bound. Pinsker's inequality and the needed total variation of $1/2$ give the matching lower order. At $\gamma=0$, choosing $m_E=0$ gives exact equality directly.

**Three-dimensional readout.** Take three fixed orthogonal Pauli axes at the same $k$ Chebyshev widths and at a reference width with $\sqrt{v(z_0)}$ a sufficiently small multiple of $A_X$. The same subtraction now reveals a residual vector parallel to the full unit $m$ and of norm at least a constant times $A_X$ at some $j$. At least one of the three coordinates is separated by that norm divided by $\sqrt3$. The signed-outcome variance bound and a union bound give $O(1/(P_*A_X^2))$ trials, without a pilot. The uniform $O(A_X)$ Chebyshev displacement and the [adaptive coherent root-fidelity bound](#ou-native-signed-coherent-trials) imply the lower order even with quantum memory and a collective final measurement.

### Trial counts with a fixed menu of planar directions {#ou-native-signed-observer-planar-menu}

Fix the preceding coalescing-spectrum experiment. Before observing the unknown frame, declare a deterministic menu of at most $M$ projective Pauli directions in $E$. Each trial uses a positive width and one direction from the menu, both selectable from the preceding classical record. For every integer $M\ge2$, the best menu gives minimax trial count
$$
 \Theta\!\left(\frac{1}{P_*A_X^2}\left(1+\frac{\nu_X+M^{-2}}{\gamma_0^2}\right)\right).
$$
The constants are uniform in $M$ and in $0<2\gamma_0\le1/2$. A single deterministic direction admits an unknown frame for which the two hypotheses give identical observations.

**Lower bound.** Projective angles have period $\pi$. A menu of at most $M$ directions leaves a gap of length at least $\pi/M$. Choose the true direction of $a$ at its midpoint, set $\gamma=\gamma_0$, and take $m_E$ parallel to $a$ with length $\gamma_0$. Then $1-c_e^2\gtrsim M^{-2}$ for every menu direction, where $c_e$ is the cosine with $a$. In the preceding planar divergence formula the denominator is
$$
 1-c_e^2+c_e^2\bigl[1-\alpha^2(1-\gamma_0^2)\bigr]
 \gtrsim M^{-2}+v+\gamma_0^2 .
$$
For $c_e^2\ge1/2$ the two terms give the claimed bound. For $c_e^2<1/2$ the first term exceeds $1/2$ and $M^{-2}+v+\gamma_0^2$ is bounded. The same all-width estimates for $t^2$ and $t^2/v$ now bound each divergence by $O(P_*A_X^2\gamma_0^2/(\nu_X+M^{-2}+\gamma_0^2))$. The adaptive KL argument gives the lower order. For one direction, a unit $m$ perpendicular to both that direction and $n$ makes every observed signed residual zero.

**Upper bound.** Use the largest even integer $M'\le M$ of equally spaced projective directions. The menu contains orthogonal pairs, so the pilot gives an oriented unit $\hat a$ within $O(\gamma_0)$ of the direction of $a$. Choose the nearest menu axis $e$ oriented toward $\hat a$ and take its perpendicular $e^\perp$ from the same menu. The angle from $e$ to $\hat a$ is $O(M^{-1})$. In particular, $1-e\cdot a=O(\gamma_0^2+M^{-2})$ and $|e\cdot m_E|=O(\gamma_0+M^{-1})$. At the Chebyshev and reference widths, positivity gives $t^2\le v$ and $v=O(\nu_X)$. Thus $1-\mu_e=O(\nu_X+\gamma_0^2+M^{-2})$, since $(\gamma_0+M^{-1})\sqrt v=O(\gamma_0^2+M^{-2}+v)$. Count negative successes along $e$ and use ordinary signed outcomes on independently sampled trials along $e^\perp$. The variance bounds are $O((\nu_X+\gamma_0^2+M^{-2})/(NP_*))$ and $O(1/(NP_*))$, respectively.

Rotate these two mean estimates into the $(\hat a,\hat a^\perp)$ coordinates. In the first coordinate the coefficient of the noisier estimate is the sine of the menu rounding angle, of order at most $M^{-1}$. Independence therefore preserves the first variance order, and the second variance remains $O(1/(NP_*))$. Reference subtraction and the scaled determinant bound apply in the pilot coordinates. The scaled residuals separate the hypotheses at precisions proportional to $\gamma_0 A_X$ and $A_X$. The pilot cost is absorbed because $A_X^2=o(\nu_X)$. Combining this with the fresh-data bound at the two precisions gives the stated order.

### Trial counts for general positive spectra {#ou-native-signed-observer-positive-resolvent}

Let $\mu$ be a fixed known positive discrete measure on $(0,\infty)$ with infinite total mass and $\int(1+x)^{-1}\,d\mu(x)<\infty$. Keep the same preparation coefficient $u_x=\sqrt{x}/(x+1/4)$. Fix $k$ and distinct squared ordinates $x_i\in[cX,CX]$ with $0<c<C<\infty$ fixed. The alternative changes only the split into nonnegative real weights at those ordinates, with $\max_i|d_i|\ge d$ and $0<d\le\min_i\mu(\{x_i\})$. Define
$$
 S(z)=\int\frac{d\mu(x)}{x+z},\quad S_2(z)=\int\frac{u_x^2\,d\mu(x)}{x+z},\quad
 B_X=\frac{dD_{\min}}{X^k S(X)},\quad \lambda_X=\frac{1}{XS(X)}.
$$
Here $D_{\min}$ is the minimum of $u_{x_i}\prod_{j\ne i}|x_j-x_i|$. The planar, fixed-menu and unrestricted trial-count orders hold with $(A_X,\nu_X)$ replaced by $(B_X,\lambda_X)$. Constants may depend on the fixed measure, $k,c,C$, and fixed sampling nodes. In particular, the planar order is $\Theta((1+\lambda_X/\gamma_0^2)/(P_*B_X^2))$. The zeta spectrum yields $B_X\asymp A_X$ and $\lambda_X\asymp\nu_X$ through its resolvent asymptotic.

Choose any $k$ distinct fixed positive nodes $r_j$. The signed ratio at width squared $z$, with $r=z/X$, satisfies
$$
 t(z)=B_X\frac{S(X)}{S(z)}
       \frac{p(r)}{\prod_i(r+x_i/X)},\qquad
 p(r)=\frac{N(Xr)}{dD_{\min}},
$$
where $N$ is the numerator polynomial of degree at most $k-1$. The residue identity $|N(-x_i)|=D_i|d_i|$ shows $|p(-x_i/X)|\ge1$ for some $i$. On $[-C,-c]$, the Lagrange interpolation formula bounds $|p|$ by a fixed multiple of $\max_j|p(r_j)|$. Pointwise comparison of the kernels bounds $S(r_jX)/S(X)$ between $\min(1,1/r_j)$ and $\max(1,1/r_j)$. The factors $r_j+x_i/X$ are bounded above and below. Hence some $|t(r_jX)|\gtrsim B_X$.

For a lower-bound alternative choose $p\equiv1$. Evaluating at $-x_i/X$ gives $|d_i|=dD_{\min}/D_i$, so the maximum is exactly $d$ and every signed split is admissible. A fixed positive atom gives $S_2(z)\gtrsim(1+z)^{-1}$. Since $v=S_2/S$, the same representation yields
$$
 |t(z)|\lesssim B_X\frac{S(X)}{S(z)(1+z/X)},\qquad
 \frac{t(z)^2}{v(z)}
 \lesssim B_X^2 S(X)^2\frac{1+z}{S(z)(1+z/X)^2}.
$$
Use $S(z)\ge S(X)$ for $z\le X$, and $zS(z)\ge XS(X)$ for $z\ge X$. The latter follows because $z/(x+z)$ increases with $z$. In the first range $1+z\le2X$ for $X\ge1$. In the second, $(1+z/X)^2\ge(z/X)^2$ and $1+z\le2z$. Thus $|t|=O(B_X)$ and $t^2/v=O(B_X^2/\lambda_X)$ over all widths.

Finally $u_x^2\lesssim(1+x)^{-1}$ gives $C_1=\int u_x^2\,d\mu(x)<\infty$. At the selected widths $v(r_jX)\le C_1/(r_jXS(r_jX))=O(\lambda_X)$. Also $zS(z)\to\infty$ by monotone convergence, so $v(z)\to0$ and the pilot and reference can be taken at finite positive widths. The bounds $d\le(x_i+X)S(X)$ and $D_{\min}=O(X^{k-3/2})$ give $B_X=O(X^{-1/2})$. Hence $B_X^2/\lambda_X=O(S(X))=o(1)$ by dominated convergence. These are exactly the width and signal estimates in the preceding proofs. They give the stated trial orders with the new scales.

### Trial-optimal tests with $k+1$ cluster-scale widths {#ou-native-signed-observer-cluster-widths}

For the even zeta law and a known coalescing $k$-point cluster, the preceding planar, fixed-direction-menu, and three-dimensional trial orders are attainable using only $k+1$ deterministic widths $b_j=\sqrt{r_jX}$, where the positive $r_j$ are fixed. In the planar model with any declared set of at most $k$ widths, for sufficiently large $X$ and every admissible $d>0$ there is exact indistinguishability, even if the magnitude of the normal component is known.

**Sufficiency.** Write $z=rX$, let $s(z)=\alpha(z)a+\beta(z)m_E$ be the conditional mean vector, and use the positive-spectrum normalization $B_X=dD_{\min}/(X^kS_\mu(X))$. Set
$$
 F_X(r)=\frac{S_\mu(rX)}{S_\mu(X)}\prod_i(r+x_i/X),\qquad
 H_X(r)=(1-v(rX))F_X(r).
$$
The signed numerator identity gives
$$
 (1+v(rX))F_X(r)s(rX)=H_X(r)a+2B_Xp(r)m_E,
 \qquad \deg p\le k-1.
$$
For the null take $p=0$. In three dimensions use $n,m$ in place of $a,m_E$.

At fixed $r>0$, $v(rX)\to0$ and the even resolvent ratio tends to $r^{-1/2}$, so $H_X(r)\to H(r)=(1+r)^k/\sqrt r$. Choose $k$ distinct positive nodes and interpolate $H$ on them by a polynomial of degree at most $k-1$. As $r\downarrow0$, $H$ diverges while the interpolant stays bounded, so one more fixed positive node separates the two. At these $k+1$ nodes the matrix with first column $H_X$ and remaining columns $1,r,\ldots,r^{k-1}$ has an invertible limit. Its inverse and the measurement multipliers $(1+v)F_X$ are bounded.

The first inverse row gives $a$ exactly at population means. Applying this row to estimates in two orthogonal directions gives a pilot direction within $O(\gamma_0)$ of the direction of $a$ in $O(1/(P_*\gamma_0^2))$ trials, with failure probability at most $1/8$. The other rows recover $2B_Xp_\ell m_E$, with $p_\ell$ the monomial coefficients. Under any allowed alternative, some $|p(-x_i/X)|\ge1$, so at least one coefficient has magnitude bounded below by a positive constant. In the pilot coordinates, the planar projection therefore yields a gap of order $\gamma_0B_X$ parallel to the pilot or $B_X$ perpendicular to it.

At these selected widths $v=O(\nu_X)$. The parallel variance from counting negative successes is $O((\nu_X+\gamma_0^2)/(NP_*))$, and the perpendicular variance is $O(1/(NP_*))$. The bounded inverse rows preserve these variance orders because the number of sampled widths is fixed. The earlier threshold and pilot-overhead arguments give the planar result. For the fixed menu, rotate the two menu estimates into the pilot coordinates before applying the inverse, as in the preceding menu proof. In three dimensions the coefficient vector contains the full unit $m$, so three fixed orthogonal directions attain the three-dimensional order without a pilot. The earlier lower bounds already allowed every positive width. This replaces the large-width pilot and reference for cluster detection.

**Obstruction.** At a prescribed nonempty set of at most $k$ widths, let $q$ be the interpolating polynomial for the positive values $H_X(r)$, of degree at most $k-1$. It is nonzero. Thus
$$
 L=\max_i(D_{\min}/D_i)|q(-x_i/X)|>0.
$$
The choice $p=q/L$ has maximum signed change exactly $d$, and is admissible when $d\le\min_i\mu(\{x_i\})$. On the specified widths the multiplied mean equals $H_X(r)(a+\tau m_E)$ with $\tau=2B_X/L$. There is a constant $\eta>0$ with $1-v(z)\ge\eta$ over $z>0$. Indeed $v$ is continuous down to zero by inverse-square summability, is strictly less than one because $u_x^2<1$ at some positive-mass atom, and tends to zero at infinity. For any legal split supported on the cluster, the positive resolvent weights give $|t(z)|\le\max_i u_{x_i}=O(X^{-1/2})$ at every width. At any declared node the construction gives $t(z)=\tau(1-v(z))/2$. Thus $0<\tau\le 2\max_i u_{x_i}/\eta<1$ for large $X$, uniformly in the width set and in the admissible threshold $d$.

Take any fixed $\gamma\in(0,1/2]$ and $a=(\sqrt{1-\gamma^2},0)$ in plane coordinates. Set $m_E=(\gamma u_1,u_2)$ with $u_1^2+u_2^2=1$. To make $a+\tau m_E$ have the same norm as $a$, solve
$$
 2\sqrt{1-\gamma^2}\,\gamma u_1+\tau(\gamma^2u_1^2+1-u_1^2)=0 .
$$
The continuous left side is positive at $0$ and negative at $-1$, so there is a solution in $(-1,0)$. This is an allowed projection of a unit $m\perp n$. Lift $a+\tau m_E$ to a unit null-frame axis with the same unsigned normal component $\gamma$. Under that frame the null has the same conditional mean vector at each declared width. The success probabilities also coincide, so every in-plane action has the same outcome law under the two hypotheses. Classical adaptive choices among the declared widths preserve this equality.

### A positive spectrum with an exact penalty for a fixed width band {#ou-native-signed-observer-lacunary-band}

Let $X_n=2^{n^3}$ and put mass $w_n=2^{n^2}$ at $X_n$, for $n\ge1$. This positive spectrum has infinite mass and finite weighted resolvent integral. In the one-atom test at $X_n$ with threshold $d_n=w_n$, fix a known normal magnitude $\gamma\in(0,1/2]$ and an unknown planar frame. On every fixed band of squared widths $r_-X_n\le z\le r_+X_n$ with $0<r_-<r_+<\infty$, the planar minimax trial order for two errors at most $1/4$ is
$$
 \Theta\!\left(\frac{2^{4n}}{P_*B_n^2}\right),
 \qquad B_n=\frac{w_n u_{X_n}}{X_n S(X_n)}\asymp X_n^{-1/2}.
$$
The lower bound allows adaptive classical choices anywhere in the band. The arbitrary-width order for this fixed normal magnitude is $\Theta(1/(P_*B_n^2))$, by the general positive-spectrum theorem.

**Lower bound.** Uniformly on the band, $S(z)$ is dominated by $w_n/(X_n+z)$. Relative to this term, the lower tail is $O(w_{n-1}/w_n)=O(2^{-2n})$, since $\sum_{i<n}w_i\le2w_{n-1}$. The upper tail is $O((X_n/w_n)\sum_{i>n}w_i/X_i)=O(2^{-3n^2-n})$, using the consecutive gaps of the exponents $i^2-i^3$. Also $v(z)=O(1/w_n)$ by the fixed-scale positive-spectrum bound. For the admissible change $d_n=w_n$, this gives $t(z)=u_{X_n}(1+O(2^{-2n}))$ uniformly.

Choose any reference $z_0$ in the band and put $\tau=2t(z_0)/(1-v(z_0))$. The preceding equal-normal construction gives $a_0=a+\tau m_E$ with $\|a_0\|=\|a\|$, since $0<\tau<1$ for large $n$. The null uses $a_0$. At every band width the difference of conditional mean vectors is
$$
 \left[\frac{2t(z)-\tau(1-v(z))}{1+v(z)}\right]m_E=O(B_n2^{-2n}).
$$
For any planar direction the null conditional mean has squared magnitude at most $1-\gamma^2$. The two hypotheses share success probability $q$. For conditional means $\mu_1,\mu_0$, the one-trial chi-squared divergence is $q(\mu_1-\mu_0)^2/(1-\mu_0^2)$, hence $O(P_*B_n^2 2^{-4n})$. The adaptive KL chain rule gives the stated lower order.

**Upper bound.** Take distinct fixed $r_1,r_2$ in the band. For one target atom the nuisance column is
$$
 H_n(r)=\frac{1}{X_nS(X_n)}
 \sum_i w_i(1-u_{X_i}^2)\frac{1+r}{r+X_i/X_n}.
$$
In the difference of the two values the $i=n$ term cancels. The $i=n-1$ term is asymptotic to $2(w_{n-1}/w_n)(1/r_1-1/r_2)$, since $X_nS(X_n)\sim w_n/2$, $u_{X_{n-1}}\to0$ and $X_{n-1}/X_n\to0$. The smaller indices have total normalized mass $O(w_{n-2}/w_n)=o(w_{n-1}/w_n)$. The larger indices are negligible by the same upper-tail bound. Thus $|H_n(r_1)-H_n(r_2)|\asymp 2^{-2n}$ and $H_n(r_2)\to2$. Write the multiplied readings as $y_j=H_n(r_j)a+2B_np\,m_E$, with $p$ constant. The difference $y_1-[H_n(r_1)/H_n(r_2)]y_2$ is zero under the null and has norm at least a constant times $B_n2^{-2n}$ under each alternative, since $|p|\ge1$ and $\|m_E\|\ge\gamma$. Two orthogonal Pauli directions at each node and the signed-outcome variance bound give the upper order.

[The fixed-band quotient rate for general positive spectra](appendix-g-native-phase-band-quotient.md#ou-native-signed-observer-band-quotient)
