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
