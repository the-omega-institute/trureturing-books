# Observer settings for the bilateral prototile register

The [eight-slot bilateral register](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-bilateral-register) specifies the preparation and transport. Which states can its measurement settings distinguish, and at what precision?

## Register readings and spectral phase settings

<a id="mirror-arc-qomega-eight-right-records"></a>

**How many experiments let a row observer predict all right prime monomials?** `MODEL / ARGUED` For a nonzero real eight-by-eight [bilateral coefficient table](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-bilateral-register), let $x_j$ be column $j$, indexed by three bits, and put $C_j=x_jx_j^\top/\operatorname{Tr}(XX^\top)$. Use the success operator $B_p/p$ for each right prime $p\in\{7,11,13\}$. Apply once the filters in a preset subset $T$. Record both the success probability and the row density matrix on successful trials. Their product is

$$
M_T=\sum_j W_{Tj}C_j,\qquad W_{Tj}=\prod_{p\in T}p^{2(j_p-1)} .
$$

The empty setting returns the unfiltered row marginal. Each generator squares to a scalar, so parity and a known scalar determine the success matrix for a sequence with repeated filters. Eight settings recover the eight $C_j$. The matrix of coefficients is the tensor product of three matrices $\bigl(\begin{smallmatrix}1&1\\p^{-2}&1\end{smallmatrix}\bigr)$. The maximum absolute row sum of its inverse is $\prod_p2p^2/(p^2-1)=143143/17280$. This is the sharp maximum-norm gain for entrywise inversion under unrestricted additive report errors. Constraints on experimental errors may give a different bound.

Eight preset monomial settings are also necessary in the worst case, even for pure integer preparations with coefficient rank two. For an omitted subset $S$, place amplitude $b_j=\prod_{p\notin S,\ j_p=0}p$ in each column $j$. Put this entry in row zero or one according to the parity of the number of set bits in $j$. A second preparation exchanges the rows. The remaining six rows are zero and the trace normalizations agree. The difference in unnormalized even-row readings is proportional to $\sum_j(-1)^{|j|}b_j^2W_{Tj}$, with $|j|$ the number of set bits. The sum factors over bits and has a zero factor whenever $T\ne S$, so all seven observed success matrices agree entry by entry. Even at the missing setting the total success probabilities agree, while the even-row probabilities conditional on success differ in magnitude by $\prod_p(p^2-1)/(p^2+1)=24192/25925$. The lost information concerns the association of rows with columns.

<a id="mirror-arc-qomega-two-full-rank-readings"></a>

**Why do two row-state settings predict all eight filters for a full-rank prototile?** `MODEL / ARGUED` In the [eight-setting monomial experiment](#mirror-arc-qomega-eight-right-records), suppose the same pure preparation has invertible real coefficient table $X$ and both conditional row states are known by exact tomography. First measure the empty setting $\rho_0=XX^\top/N$, with $N=\operatorname{Tr}(XX^\top)$. Then apply all three right prime filters and measure the successful row state $\rho_*=XDX^\top/N_*$, with $D=\operatorname{diag}(d_j)$, $d_j=\prod_p p^{2j_p}$ and $N_*=\operatorname{Tr}(XDX^\top)$. Conditioning removes the common instrument scale. Form

$$
A=\rho_*\rho_0^{-1}=(N/N_*)XDX^{-1}.
$$

Unique factorization makes the $d_j$ distinct, with minimum one. The smallest eigenvalue $\lambda$ of $A$ therefore gives $N/N_*$. Write $A'=A/\lambda$. The spectral projector for address $j$ is $P_j=\prod_{k\ne j}(A'-d_kI)/(d_j-d_k)$. The projector need not be symmetric in the original row basis. Substitution into the similarity gives $P_j\rho_0=x_jx_j^\top/N=C_j$. Thus the success probabilities and conditional row states for every monomial follow from the two normalized matrices. Each setting calls for state tomography on repeated preparations.

A single fixed monomial setting $T$ can still be ambiguous at full rank. Write $D_T=\operatorname{diag}(\prod_{p\in T}p^{2j_p})$. For nonempty $T$, take $X=D_T^{-1/2}$ and $X'=UD_T^{-1/2}$, where $U$ exchanges two rows of different $D_T$ weight. Both preparations give $I/8$ and the same success probability at $T$, and have distinct empty-setting marginals. For the empty setting, compare the identity to the adjacent-row swap and then observe the right prime $7$. All these tables admit integer representatives after a common denominator is cleared. Two settings are therefore minimal within this finite family for exact tomography of full-rank pure preparations and prediction of all monomials. Near singularity, stability depends on how tomography errors propagate through $\rho_0^{-1}$ and the spectral projectors.

<a id="mirror-arc-qomega-uniform-half-gate"></a>

The self-dual reading $\kappa^*=1/2$ gives an operational question. Can a single invertible rational matrix send every nonzero rational ray to a ray with squared overlap exactly one half?

::: {.theorem #thm-ou-rational-half-fidelity-law title="Gates of half fidelity on every rational input" lean="D5/S3/Geometry/Orthogonality/RationalHalfFidelity.characterization"}
Equip a nonempty finite rational coordinate space with the ordinary dot product and choose a coordinate $o$. For a rational square matrix $A$, set $r_A(x)=(x\cdot Ax,\|Ax\|^2)$ and write $H_A(x)$ for $2(x\cdot Ax)^2=\|x\|^2\|Ax\|^2$. The following four statements hold.

1. For invertible $A$, every rational $x$ satisfies $H_A(x)$ if and only if there are $\lambda\in\mathbb Q\setminus\{0\}$ and a rational matrix $J$ with $A=\lambda(I+J)$, $J^\top=-J$ and $J^2=-I$.
2. Choose any total ordering of the coordinates and put $\ell=A_{oo}$. For any $A$, the identity $H_A$ holds on every $e_i$ and every $e_i+t e_j$ with $i<j$ and $t\in\{1,-1,2\}$ if and only if the following three identities hold simultaneously, namely $A+A^\top=2\ell I$, $A^\top A=2\ell^2I$, and $r_A(x)=(\ell\|x\|^2,2\ell^2\|x\|^2)$ for every rational $x$.
3. If $A$ is invertible and every rational input satisfies $H_A$, then $x\cdot A^2x=0$ for every rational $x$, and $A^4=-4(A_{oo})^4I$.
4. There exists an invertible rational matrix satisfying $H_A$ on every rational input if and only if the dimension is even.
:::

::: proof
Each axis test relates the squared norm of its column to the diagonal entry of that column. The three slopes in each coordinate plane force the two corresponding diagonal entries of $A$ to agree and give zero off-diagonal entries in both its symmetric part and its column Gram matrix. This gives the three identities in the second clause. Invertibility implies $\ell\ne0$, so $J=A/\ell-I$ is skew and squares to $-I$. Substitution gives the converse on all inputs. Applying the gate twice gives $A^2=2\ell^2J$ and hence orthogonality to the input. Squaring again gives the fourth power. An odd-dimensional skew matrix has zero determinant. In even dimensions, planar quarter-turns on diagonal blocks construct $J$. The full proof is checked by the Lean kernel.
:::

For example, $[1:0]\to[1:1]\to[0:1]$. With a positive lift and short-arc interpolation the two segments trace the same oriented arc as the direct quarter-turn. Length and transport agree, as does duration at the same speed. Requiring a midpoint orthogonal to both endpoints instead gives two complete quarter-circle edges and doubles the length. The eight-mode cell admits the all-rays gate. Extending the $65$-dimensional rectangular clock to $66$ dimensions suffices if this gate is also required on every state. The fidelity reading supplies a gate specification. A gravitational interpretation requires a dynamical law. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7407542713)

<a id="mirror-arc-qomega-native-half-gap"></a>

A §38.18 word acts as $H(x)=u x\bar v$ with both factors among the $24$ Hurwitz units. The gates preserve norms. For a rational input the fidelity is the square of the rational number $x^\top Hx/(x^\top x)$ and cannot attain $1/2$. The chapter's half share in each coordinate plane is a separate reading. Even the weaker requirement that $H^2x$ be orthogonal to every starting $x$ forces $H^2$ to be skew by polarization, hence $H^4=-I$. The orders of both factors divide $12$, giving $H^{12}=I$ and contradicting that requirement. [Lean verification of the twelfth iterate](lean:D5/S3/Quantum/AURICOmega/Hurwitz/NativeHurwitzMinimax.native_word_twelfth) · [Lean verification of the second-iterate obstruction](lean:D5/S3/Quantum/AURICOmega/Hurwitz/NativeHurwitzMinimax.native_word_second_nonorthogonal)

For a fixed word, measure error by the supremum over rational inputs of the absolute deviation from half fidelity. The smallest such error is $1/4$. At input $1$ the output is a Hurwitz unit, with fidelity $0,1/4$ or $1$. One-sided multiplication by a unit with scalar part $\pm1/2$ gives constant fidelity $1/4$. If the two scalar parts are $\alpha,\beta$, the signed overlap on the real unit sphere ranges over the interval centered at $\alpha\beta$ with half-width $\sqrt{(1-\alpha^2)(1-\beta^2)}$. When both factors are noncentral the interval includes zero. Density of rational rays then gives supremal error $1/2$. The $32$ optimal signed operators each take exactly two native instructions. Identifying overall signs leaves $16$ projective operators. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7407651273) [Lean verification of the optimum](lean:D5/S3/Quantum/AURICOmega/Hurwitz/NativeHurwitzMinimax.native_minimax) · [Lean verification of the signed overlap interval](lean:D5/S3/Quantum/AURICOmega/Hurwitz/NativeHurwitzRealOverlap.signed_overlap_interval) · [Lean classification of the optimal operators](lean:D5/S3/Quantum/AURICOmega/Hurwitz/NativeHurwitzMinimax.optimal_native_operators) · [Lean verification of their shortest words](lean:D5/S3/Quantum/AURICOmega/Hurwitz/NativeHurwitzMinimax.optimal_native_length_two) · [Lean verification of the projective classes](lean:D5/S3/Quantum/AURICOmega/Hurwitz/NativeHurwitzMinimax.projective_operator_iff) [Noncentral supremum](lean:D5/S3/Quantum/AURICOmega/Hurwitz/NativeHurwitzMinimax.noncentral_error_isLUB)

<a id="mirror-arc-qomega-real-clock-twist"></a>

**Can real projective clocks agree on all pairwise readings while one takes two turns to return its lift?** `MODEL / CERT` For the [65-state clock](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-clock-fidelity-compression), take $b_j\in\{1,-1\}^{65}$ with the first $j$ entries negative and the rest positive, for $0\le j<65$. Their dot products are $65-2|j-k|$. The unit representatives $(-1)^jb_j/\sqrt{65}$ give a circulant first row $(-1)^{\min(\ell,65-\ell)}g_\ell$. Every pairwise fidelity agrees with the rectangular window. The signed shift $S$ moves the last coordinate to the first and negates it, so $S^{65}=-I$ and $S^{130}=I$. Choosing lifts with positive adjacent overlaps returns the negative vector after one projective circuit and restores it after two. The Bargmann product at states $0,22,43$ is $+10143/274625$ for the rectangular clock and $-10143/274625$ for this clock.

These two first rows exhaust the real circulant Gram convention with vector period $65$. Write $a_\ell=65g_\ell$ and allow a sign at each lag. For $1\le j\le27$ the principal minor on states $(0,1,j+1)$ would be negative if their triple sign were negative. Hence the first lag sign determines all signs through lag 28, leaving $32$ candidates. For the integer matrices scaled by $65$, the product of their determinants modulo $101$ is $86$, so all are nonsingular. Testing their leading principal minors leaves exactly the two positive definite rows above. This classification assumes real cyclic covariance. The [65-state fidelity compression](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-clock-fidelity-compression) uses complex phases to reach rank at most $64$. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7407244638)

<a id="mirror-arc-qomega-three-clock-readout"></a>

`ARGUED` Every pair of time labels gives the same fidelity in the two rational clocks above. An observer who can store three registers prepared at specified times can detect the sign of a turn directly. Prepare a control in the plus state, use it to control a cyclic permutation of the registers, and read it in the $X$ basis. For pure projectors $P_i,P_j,P_k$, the plus probability is $(1+\operatorname{Re}\operatorname{Tr}(P_iP_jP_k))/2$. The cyclic permutation contracts the three projectors in order.

`ARGUED` Arrange the labels around the $65$-tick cycle with positive gaps $a,b,c$. The triple products have opposite signs exactly when all gaps are at most $32$. The absolute difference in the plus probabilities is then $(65-2a)(65-2b)(65-2c)/65^3$. Transferring a tick from the longest gap to the shortest strictly increases this product whenever they differ by at least two. The best placements for this measurement are the $65$ triples with gaps $21,22,22$ in cyclic order up to rotation. At labels $0,22,43$ the rectangular and twisted clocks give plus probabilities $142384/274625$ and $132241/274625$, respectively. The optimization is over input labels for this cyclic-permutation measurement. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7407340830)

<a id="mirror-arc-qomega-half-catalyst"></a>

`MODEL` Take rational $J$ and put $A=I+J$ with $J^\top=-J$ and $J^2=-I$. Extend the observer by a binary register and allow a rational orthogonal operation on memory and data together. Set $W=\left(\begin{smallmatrix}1&1\\1&-1\end{smallmatrix}\right)$ and $U=(W\otimes A)/2$. This extends the data-only native alphabet by a joint rational orthogonal operation. With $T=A/\sqrt2$ we have $U=(W/\sqrt2)\otimes T$, so every use sends every data density to $A\rho A^\top/2$, giving fidelity $1/2$ to each pure rational input. Both factors have orthogonal columns of squared norm $2$. Thus $U$ is orthogonal and $U^2=I\otimes J$. A pure memory $[1:0]$ moves to $[1:1]$ and returns on the second use, as the data complete one orthogonal turn. Suppose the same pure rational memory ray $[a]$ returns in product with the data for every input $x$. Then $U(a\otimes x)=a\otimes Bx$. Dividing an output block by a nonzero rational coordinate of $a$ gives a rational linear $B$. In the norm identity the factor $\|a\|^2$ cancels, so $B$ preserves norms and its rational inputs have squared-rational fidelity. This rules out constant fidelity $1/2$. [Lean verifies orthogonality and the two-use identity for the standard binary turn](lean:D5/S3/Quantum/Measurement/Dephasing/PellPureMemoryGate.gate_norm_and_square) by taking $a=d=1$.

`ARGUED` A mixed memory can return after every use. For this joint operation the stationary real symmetric rational density matrices are exactly $D_t=(I+tW)/2$ with $t\in\mathbb Q$ and $2t^2\le1$. Indeed, for $D=\left(\begin{smallmatrix}p&q\\q&1-p\end{smallmatrix}\right)$ stationarity is equivalent to commuting with $W$, hence $2p-1=2q=t$. Its determinant $(1-2t^2)/4$ gives exactly the stated positivity range. This yields $U(D_t\otimes\rho)U^\top=D_t\otimes A\rho A^\top/2$ on every use. The memory has linear entropy $1/2-t^2$. If $t=a/b$ is reduced, $b^2-2a^2$ is a positive integer, so the entropy is at least $1/(2b^2)$. The Pell equation $b^2-2a^2=1$ attains this bound at $t=2/3,12/17,70/99,\ldots$, relating the purity of a reusable observer to its rational precision. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7407695893) [Lean classification of stationary mixed states](lean:D5/S3/Quantum/Measurement/Dephasing/PellMixedMemoryGate/Stationary.stationary_mixed_state_iff) · [Lean verification of joint return](lean:D5/S3/Quantum/Measurement/Dephasing/PellMixedMemoryGate/Stationary.mixed_joint_reuse_iff) · [Lean verification of the denominator bound](lean:D5/S3/Quantum/Measurement/Dephasing/PellMixedMemoryGate/Stationary.mixed_state_denominator_bound) · [Lean verification of Pell attainment](lean:D5/S3/Quantum/Measurement/Dephasing/PellMixedMemoryGate/Stationary.mixed_state_pell_entropy)

<a id="mirror-arc-qomega-diagonal-observer-floor"></a>

`ARGUED` Can more classical memory slots make the reusable observer purer? Let its fixed position-basis density be $D=\operatorname{diag}(p_1,\ldots,p_k)$ with rational probabilities. Require a joint rational orthogonal operation to send $D\otimes\rho$ to $D\otimes A\rho A^\top/2$ for every data input, where $A=I+J$. This is possible exactly when every positive probability value occurs an even number of times. [Lean proof of the even multiplicity criterion](lean:D5/S3/Quantum/Measurement/Dephasing/PellMixedMemoryGate/Diagonal.diagonal_memory_return_iff) · [Lean proof of the diagonal entropy floor](lean:D5/S3/Quantum/Measurement/Dephasing/PellMixedMemoryGate/Diagonal.diagonal_linear_entropy_lower)

`ARGUED` A maximally mixed data input implies that the joint operation commutes with $D\otimes I$, preserving each positive probability eigenspace $E_p$ tensored with the data. Next input a coordinate ray $e$ and compare the supports. On $E_p\otimes\mathbb Re$ the operation must take $h\otimes e$ to $Ch\otimes Ae$, with $C$ rational since both the output and $Ae$ have rational coordinates. Norm preservation gives $2C^\top C=I_m$ for $m=\dim E_p$. The $2$-adic valuation of $(\det C)^2=2^{-m}$ forces $m$ even. Conversely, pair coordinates of equal probability and use the previous joint operation on each pair. The zero-probability subspace may carry the identity. Hence $p_{\max}\le1/2$ and $1-\operatorname{Tr}D^2\ge1/2$, attained by two equally probable slots. Allowing off-diagonal coherence gives the rational bit $D_{2/3}$ with linear entropy $1/18$ and exact return after each use. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7407813694)

<a id="mirror-arc-qomega-real-two-slope-square"></a>

**Do the two positive slopes certify half fidelity on every ray?** `MODEL` Use the ordinary dot product of the [all-input rational half-fidelity gate](#mirror-arc-qomega-uniform-half-gate). Allow a real square matrix $A$ and put $F_A(x)=2(x^\top Ax)^2-(x^\top x)\|Ax\|^2$. In the chosen coordinate order, test $F_A=0$ on every $e_i$ and on $e_i+e_j,e_i+2e_j$ for every $i<j$. This gives $n^2$ probes. For nonzero $x$ and $Ax$, the equation says that their squared overlap is $1/2$.

::: {.theorem #thm-ou-rational-two-slope-test title="Two rational slopes determine the test on every input" lean="D5/S3/Geometry/Orthogonality/RationalHalfFidelityProbeSlopes.finite_test"}
Fix $n\ge1$, an ordering of the coordinates and any rational $n\times n$ matrix $A$. Let $p,q\in\mathbb Q$ be nonzero and suppose $(1+p^2)(1+q^2)$ is a nonsquare in $\mathbb Q$. Then $F_A(x)=0$ for every $x\in\mathbb Q^n$ if and only if it vanishes at every coordinate vector $e_i$ and at both $e_i+p e_j$ and $e_i+q e_j$ for every $i<j$. In particular, one may take $p=1,q=2$.
:::

::: {.proof}
The two axis readings determine the squared norms of the corresponding columns. Substitute the two mixed readings into the residual polynomial on their coordinate plane. If the off-diagonal entry of the symmetric part were nonzero, elimination would give a rational square root of $(1+p^2)(1+q^2)$. The entry therefore vanishes and every slope on that plane passes. The earlier three-slope criterion then applies. At $p=1,q=2$ the product is $10$, and the test uses $n+2\binom n2=n^2$ directions. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-ou-rational-planar-probe-minimum title="Four predetermined directions are necessary and sufficient in the rational plane" lean="D5/S3/Geometry/Orthogonality/RationalHalfFidelityPlanarOptimality.optimality"}
For any rational $2\times2$ matrix, the residual vanishes at $(1,0),(0,1),(1,1),(1,2)$ if and only if it vanishes at every rational input. For every fixed family of at most three distinct rational projective directions, there is an invertible rational matrix that passes the family and has nonzero residual at some nonzero rational input. Thus four is the least cardinality of a fixed, nonadaptive family that works for every matrix.
:::

::: {.proof}
The preceding theorem supplies four sufficient directions. For three distinct rays, order their representatives $u,v,w$ so that $w$ has nonzero dot product with both $u$ and $v$. In the basis $u,v$, choose a diagonal map $D$ with distinct nonzero rational eigenvalues so that $w\cdot Dw=0$. If $J$ is a planar quarter turn, then $A=(I+J)D$ is invertible. Its residual factors as a constant times $(x\cdot Dx)\det(x,Dx)$. The determinant vanishes at $u,v$ and the dot product vanishes at $w$. At $u+tv$ for $t=1,2,3$ the determinant is nonzero, while the dot product is a quadratic in $t$ with nonzero constant term. At least one of these inputs fails. Every smaller family extends to three distinct rays. The full proof is checked by the Lean kernel.
:::

`ARGUED` Put $a=A_{ii}, b=A_{jj}, s=A_{ij}+A_{ji}, g=(A^\top A)_{ij}$. After the axes pass, the coefficients of $t,t^2,t^3$ in $F_A(e_i+t e_j)$ are $4as-2g,2(s^2-(a-b)^2),4bs-2g$. Substituting $t=1,2$ gives $s=(-3\pm\sqrt{10})(a-b)$ and $g=(4b-2a)s$. The full residual on this coordinate line is then $4(a-b)s\,t(t-1)(t-2)$. Retaining the negative slope $t=-1$ also eliminates every branch with $a\ne b$.

`CERT` In dimension three, the zero matrix is the only real square matrix passing the nine probes. The three coordinate pairs give eight root choices. Use the three diagonal entries and three strictly upper triangular entries as variables. The pair equations fix the lower triangular entries as linear forms. The three column-norm equations and three column-inner-product equations of this same matrix give six homogeneous quadratics. Multiplying each by all $252$ monomials of degree five gives a $1512\times792$ coefficient matrix in degree seven. With $\sqrt{10}\mapsto14$ modulo $31$, the column rank is $792$ in every branch. A nonzero minor lifts to a nonzero minor over $\mathbb Q(\sqrt{10})$. Each variable's seventh power thus belongs to the ideal generated by the quadratics, so their only common real zero is the origin. [Eight elimination certificates and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7410802148)

`ARGUED / CERT` In dimension $42$, an invertible real algebraic matrix passes all $1764$ tests. Split the coordinates into groups of sizes $2$ and $40$, with respective diagonal entries $a=101/100$ and $b=1$, and let $d=a-b$. Write $c_\pm=-3\pm\sqrt{10}$. Form a two-row matrix $M$ with one column $(c_+,c_+)$, one $(c_-,c_-)$, nineteen $(c_+,c_-)$ and nineteen $(c_-,c_+)$, in that order. Then $MM^\top=760I_2$. The linked construction realizes a single $A$ whose cross block in $A+A^\top$ is $dM$ and whose cross block in $A^\top A$ is $(4b-2a)dM$. Its within-group Gram blocks are $2a^2I_2,2b^2I_{40}$, and all off-diagonal entries within the two corresponding blocks of $A+A^\top$ vanish. This verifies the selected probes on all $42$ axes, $781$ within-group pairs and $80$ cross-group pairs. At the negative slope on the first axis of each group, $F_A(e_1-e_3)=-3(\sqrt{10}-3)/1250\ne0$. The smallest counterexample dimension remains open. [Exact matrix construction and full probe replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7410929251)

## Successive measurements with unread outcomes

<a id="mirror-arc-qomega-simultaneous-cuts"></a>

::: {.proposition #prop-ou-unread-projective-composition title="Composition of two unread projective measurements" lean="D5/S3/Quantum/Measurement/Dephasing/UnreadProjectiveComposition.single_cut_iff D5/S3/Quantum/Measurement/Dephasing/UnreadProjectiveComposition.single_quantum_channel_iff D5/S3/Quantum/Measurement/Dephasing/UnreadProjectiveComposition.nonzero_joint_realizes D5/S3/Quantum/Measurement/Dephasing/UnreadProjectiveComposition.every_realizing_port D5/S3/Quantum/Measurement/Dephasing/UnreadProjectiveComposition.ray_of_port"}
**When can a single measurement reproduce two orthogonal cuts of the cell?** Use the [eight-slot density matrix](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-prototile-inherited-cut). Apply two ideal projective measurements in succession, discard both outcomes and allow no intervening evolution. Write their orthogonal projectors as $\{P_i\}$ and $\{Q_j\}$, with each family summing to the identity. A single unread projective measurement reproduces the final density matrix for **every input state** exactly when $P_iQ_j=Q_jP_i$ for all $i,j$. When this holds, the nonzero joint projectors $P_iQ_j$ are the ports of the single measurement. Substitution into $\mathcal D_P(X)=\sum_i P_iXP_i$ gives $\mathcal D_Q\mathcal D_P(X)=\sum_{i,j}(P_iQ_j)X(P_iQ_j)$.

For the converse, assume one measurement $\{E_k\}$ realizes the composite. Choose an orthonormal basis adapted to its ranges. The single measurement fixes $X=uu^\dagger$ for each basis vector $u$. In the Hilbert–Schmidt inner product, each of $\mathcal D_P$ and $\mathcal D_Q$ is an orthogonal projection onto the corresponding block-diagonal matrix space. Thus $\|X\|_2=\|\mathcal D_Q\mathcal D_P X\|_2\le\|\mathcal D_P X\|_2\le\|X\|_2$. An orthogonal projection preserves the norm of an input only if it fixes that input. Both measurements therefore fix $X$ individually. Each $u$ is a common eigenvector for all $P_i,Q_j$, which are diagonal in this basis. This criterion compares the entire density-matrix operation. Equality of a selected endpoint, tick count or directional reading requires agreement only on that observable.
:::

<a id="mirror-arc-qomega-arc-purity-clock"></a>

**Can the two rational arc components predict a measurable purity loss?** `MODEL / ARGUED` Factor the eight slots into a two-slot system and a four-slot spectator held in a pure state. Start the two-slot system in $|0\rangle$. In each round perform an [unread measurement](#mirror-arc-qomega-simultaneous-cuts) in the coordinate basis, followed by one on the orthogonal rays $(1,\nu),(-\nu,1)$ for $0\le\nu\le1$. All projectors have rational entries at rational $\nu$. Write $c=(1-\nu^2)/(1+\nu^2)$ and $R=2\nu/(1+\nu^2)$. On the real Bloch plane, the two measurements project the vector onto $z$ and $b=(R,0,c)$, with $z\cdot b=c$. After the first round the vector is $cb$. Each additional round multiplies its coefficient by $c^2$. Thus for $m\ge1$,
$$\mathcal P_m=\tfrac12(1+c^{4m-2}),\qquad 1-\mathcal P_1=\tfrac12 R^2.$$
For $\nu=1/2$ we have $c=3/5$, $R=4/5$, and successive purities $17/25$ and $8177/15625$. The overlap of the first ports of the two bases is $\kappa=1/(1+\nu^2)$, so $c=2\kappa-1$. At the self-dual value $\kappa=1/2$ the two-slot state becomes maximally mixed in one round. The eight-slot purity is then $1/2$ because the spectator remains pure. This experiment reads the rational arc identity as the linear entropy $1-\operatorname{Tr}(\rho^2)$ of a specified instrument. Physical proper time would require an independent clock law and calibration.

<a id="mirror-arc-qomega-walsh-two-cuts"></a>

::: {.proposition #prop-ou-walsh-two-cut-choi-rank title="The eight-mode coordinate and Walsh measurements" lean="D5/S3/Quantum/Measurement/Dephasing/UnreadProjectiveComposition.walsh_eight_channel_and_choi"}
**Which two cuts bring every eight-slot input to purity $1/8$?** Apply the [unread projective measurements](#mirror-arc-qomega-simultaneous-cuts) in the three-bit coordinate basis $i$ and then the Walsh basis $j$, discarding both outcomes. Write $h_j(i)=(-1)^{i\cdot j}/\sqrt8$, with the binary dot product taken over the three bits. Every cross-basis overlap probability is $1/8$. For an input $\rho$ the first measurement leaves weights $\rho_{ii}$. Each Walsh port then receives $\sum_i\rho_{ii}/8=1/8$. The final state is $I_8/8$ and has purity $1/8$. For every pure input the linear entropy increases by $7/8$. Each Walsh projector has entries $\pm1/8$, so the entire calculation can use rational matrices. A single ideal unread projective measurement preserves any pure state supported in one of its ports, excluding this constant output on all inputs.

A separate experiment assigns a meaning to $64$. Record both port labels. The branch operators are $K_{ji}=\langle h_j|i\rangle\,|h_j\rangle\langle i|$. All $64$ are nonzero and mutually orthogonal in the Hilbert–Schmidt inner product. The channel therefore has Choi rank $64$, and every Kraus representation contains at least $64$ terms. The $8$ diagonal and $56$ ordered off-diagonal entries of a density matrix give a separate count. Identifying these measurement branches with the bilateral rotor gates of §38.18 would require a gate action realizing this channel. Finite integer sums verify the Walsh column inner products and the output coefficients for all eight coordinate inputs. [Eight-slot certificate and formalization request](https://github.com/the-omega-institute/trureturing-requests/issues/1389)
:::

<a id="mirror-arc-qomega-partial-walsh-sectors"></a>

**How do the $56$ off-diagonal positions respond to partial measurements in two bases?** `MODEL / ARGUED` Let $D_Z,D_H$ denote the [coordinate and Walsh measurements](#mirror-arc-qomega-walsh-two-cuts). In either order their composition sends $T$ to $I_8\operatorname{Tr}(T)/8$. They commute as orthogonal projections on matrix space, even though individual port projectors have nonzero commutators. Write an input as the Hilbert–Schmidt orthogonal sum $\rho=I_8/8+Z+H+F$, where $Z=D_Z\rho-I_8/8$, $H=D_H\rho-I_8/8$ and $F$ is the residual. The four subspaces have complex dimensions $1,7,7,49$ in the full matrix space. The seven traceless Walsh-diagonal directions have zero coordinate diagonal. This divides the $56$ ordered off-diagonal positions into subspaces of dimensions $7$ and $49$ for this experiment. On real symmetric matrices the four real dimensions are $1,7,7,21$; fixing the trace removes one dimension.

Apply $(1-a)\mathrm{id}+aD_Z$ and $(1-b)\mathrm{id}+bD_H$ at strengths $a,b\in[0,1]$. The four amplitude factors are $1,1-b,1-a,(1-a)(1-b)$, respectively. The final purity is precisely

$$
\tfrac18+(1-b)^2\|Z\|_2^2+(1-a)^2\|H\|_2^2+(1-a)^2(1-b)^2\|F\|_2^2 .
$$

For a coordinate-basis pure state, all purity above the floor $1/8$ resides in $Z$. For a Walsh-basis pure state it resides in $H$. The same $8+56$ positions can therefore have different attenuation rates once the observer specifies the two bases.

<a id="mirror-arc-qomega-eight-slot-purification"></a>

**How many rational environment states purify an eight-octant readout?** `MODEL` Take eight nonzero rational amplitudes $\psi_i$ in the density of §30.12. Represent the joint projective pure state by a rational matrix $X$. Tracing out the environment gives $XX^\top/\operatorname{Tr}(XX^\top)$, and the number of columns is the environment dimension. For rational $0<\eta\le1$ set $s=(8-7\eta)/\eta$. `ARGUED` The minimum is eight when $s$ is a rational square and nine otherwise. Removing the two invertible diagonal amplitude factors leaves $G=\eta I+(1-\eta)J$, with $J$ the all-ones matrix. Eight columns require the determinant $\eta^7(8-7\eta)$ to be a square. A rational Walsh matrix reduces the construction to a Gram factor of a positive multiple of $\operatorname{diag}(s,1,\ldots,1)$. For nonsquare $s$, use the four-square theorem to choose a rational quaternion of squared norm $s$. Two blocks of its left-multiplication matrix supply seven orthogonal rows of squared norm $s$. Place the remaining row on the ninth coordinate with squared norm $s^2$. A single half-strength dephasing needs eight dimensions. Applying the same channel independently twice leaves one quarter of each off-diagonal term and gives effective strength $3/4$. Now $s=11/3$ and the minimum is nine. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7403300780)

<a id="mirror-arc-qomega-rational-dephasing-echo"></a>

**What if the observer keeps the environment between two cuts?** `MODEL` Start the environment at $e=(1,0,\ldots,0)$. Associate each octant with a rational unit vector $v_i=(3,h_{i1},\ldots,h_{i7})/4$ using the seven nonconstant columns of row $i$ of the order-eight Walsh matrix. `ARGUED` Distinct vectors have inner product $1/2$. Reflection $R_i$ with normal $e-v_i$ sends $e$ to $v_i$ and $v_i$ back to $e$. Control this reflection by the octant. After one use the reduced system keeps half of every off-diagonal entry. A fresh environment for the second use leaves one quarter. Keeping the same environment and its correlations between uses restores the initial state when the reflection is applied again. For a uniform input, projecting the system back onto its original ray distinguishes the two second-use protocols with optimal equal-prior success $53/64$. No intermediate measurement is performed between the two reflections. Separate one-use control runs give the same reduced density for both protocols. Their second-use readings detect which environmental correlations crossed the intervening cut. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7403419176)

<a id="mirror-arc-qomega-second-cut-range"></a>

**How strongly can a first cut constrain a second return?** `MODEL` Let $e$ be a unit vector in a real environment. On octant $i$ use the same orthogonal gate $U_i$ twice, keeping the environment without intermediate measurement. The endpoint constructions below use rational matrices. Put $v_i=U_i e$ and $w_i=U_i^2e$. For a uniform system input, take the first-cut retention of one half for every off-diagonal entry as the calibration condition. `ARGUED` The second return probability is $P_2=\|\sum_iw_i/8\|^2$. If calibration also gives $\langle e,v_i\rangle=3/4$ for every $i$, then $\langle v_i,w_i\rangle=3/4$. Bounding the components perpendicular to $v_i$ gives $\langle e,w_i\rangle\ge1/8$ and hence $P_2\ge1/64$. With the [eight-dimensional Walsh vectors](#mirror-arc-qomega-rational-dephasing-echo), $w_i=(3/2)v_i-e$ attains the lower bound and $w_i=e$ attains one. One can instead put the same first-use Gram matrix in a subspace perpendicular to $e$ and take all second-use vectors in its orthogonal complement. Eight rational unit vectors forming a centered regular simplex then attain $P_2=0$. Successive reflections with normals $e-v_i$ and $e-w_i$ realize each prescribed repeated gate $U_i$, using identity for a zero normal. The two lower bounds quantify the additional information supplied by environment calibration. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7403578191)

<a id="mirror-arc-qomega-double-dephase-curve"></a>

**Two identical partial dephasings.** `MODEL` Start with a projective pure state represented by eight nonzero rational amplitudes and let a single application retain the rational fraction $0<t<1$ of every off-diagonal term. `ARGUED` Two independent applications retain $t^2$ and always require nine dimensions for a rational projective purification. Eight would require $(1+7t^2)/(1-t^2)$ to be a rational square, giving a rational nonzero solution of $y^2=(1-t^2)(1+7t^2)$. Putting $X=-7t^2,Y=7ty$ gives a point with $Y\ne0$ on $Y^2=X(X-1)(X+7)$. The rational points of this curve consist of infinity and the three points of order two. A two-isogeny descent excludes square class $-1$ since $-u^4+6u^2v^2+7v^4$ takes only the residues $7,12,15$ modulo $16$ for coprime $u,v$. The dual descent image lies in $\{1,2\}$, giving rank zero. The good reductions at $3,5$ each have four points and bound the rational torsion. For a uniform input, projection onto the original ray distinguishes one application from two with optimal equal-prior probability $1/2+7t(1-t)/16$. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7403362544)

<a id="mirror-arc-qomega-prime-threshold-width"></a>

**Selecting an operation by a prime phase.** `MODEL` Draw $\gamma$ uniformly from the first 100,000 positive zero ordinates. Keep the system state when $\cos(\gamma\log p)>0$ and otherwise completely dephase it in the eight-octant basis. The off-diagonal retention is the positive-sign count divided by $100000$. `CERT` For $p=2,3,5,7,11,13$ the interval-certified counts are $46742,45608,44877,44664,44602,44733$. None of the six rational retentions has square ratio $(1+7t)/(1-t)$. `ARGUED` For a projective pure input represented by eight nonzero rational amplitudes the [projective purification criterion](#mirror-arc-qomega-eight-slot-purification) gives minimum rational environment dimension nine for each output. `ARGUED` For a fixed prime, the [classical RH input](lean:D5/S3/Zeros/GRH.riemannHypothesis) and the fixed-frequency formula in [Appendix C.1](appendix-c.md) give vanishing limiting means for every nonconstant cosine harmonic. Approximation by even trigonometric polynomials away from the two sign boundaries gives $t\to1/2$. The limiting channel has square ratio $9$ at one application and on the same class of rational inputs the output has minimum rational projective purification width eight. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7403488378)

<a id="mirror-arc-qomega-walsh-frame-decoding"></a>

**How much of a three-axis measurement survives when the eight octant labels dephase?** Use the eight sign triples $a$ as rows and set $S_{ai}=a_i$. Its three columns are orthogonal with squared length eight, so $V=S/\sqrt8$ gives an isometric encoding. A real symmetric three-dimensional polarization density $X$ becomes $\rho=SXS^\top/8$, with code projector $SS^\top/8$. Both matrices are rational for rational input. Suppress all $56$ off-diagonal label positions at strength $\eta\in[0,1]$ by $\rho_\eta=(1-\eta)\rho+\eta\,\mathrm{diag}(\rho)$. Then project onto the code and decode the successful outcomes.

For trace-one input write $X=I/3+D+O$, with traceless diagonal part $D$ and off-diagonal part $O$. Summing over the eight signs gives $V^\top\mathrm{diag}(\rho)V=I/8+O/4$. The success probability is the state-independent $p_\eta=1-5\eta/8$. The conditional reading is $I/3+[(1-\eta)/p_\eta]D+[(1-3\eta/4)/p_\eta]O$. Full dephasing gives code return $3/8$, erases the diagonal differences of the polarization, and preserves $2/3$ of its off-diagonal part. For example, pure preparations on the first and second axes then give the same eight-label state $I_8/8$. Choosing the model parameter $\eta=1/8$ gives success $59/64$ and retention factors $56/59,58/59$. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7404601711)

<a id="mirror-arc-qomega-two-octant-observers"></a>

**When do two octant views recover all five parameters of one polarization?** `MODEL` Reproduce the same real symmetric trace-one polarization $X$ in a common spatial frame. The first instrument measures $q_a=a^\top Xa/3$ along the four unoriented octant diagonals $a=(1,\pm1,\pm1)$. Rotate the second instrument by a recorded round parallel transport and repeat the preparation. Both settings measure fresh copies before [fixed-basis dephasing](#mirror-arc-qomega-walsh-frame-decoding), with known relative axes in one reference frame. An unobserved rotation of the state leaves the second measurement map unknown. Rotation after fixed-basis erasure can only probe the surviving output.

`ARGUED` The first measurements give $X_{ij}=(3/8)\sum_a a_i a_j q_a$ for $i\ne j$. They leave every traceless diagonal perturbation invisible. A perturbation invisible in the second frame as well must be diagonal in both bases. A nonzero real symmetric traceless matrix has at least one simple eigenvalue, whose eigendirection is then a common coordinate axis. Conversely, on a shared unit axis $v$, the perturbation $vv^\top-I/3$ is invisible to both frames. The measurements therefore recover all parameters precisely when the frames share no coordinate axis as a line.

`ARGUED` Choose the [two-beat closed route](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-closure-conditioning) that makes a half-turn about $(1,1,1)$. One body diagonal stays fixed. The other three become rays $v_i$ with $5$ in position $i$ and $-1$ in the other positions. With the off-diagonal part $O$ known, $X_{ii}=(27q_{v_i}-1-v_i^\top O v_i)/24$, where $q_{v_i}=v_i^\top Xv_i/27$. Three intensities from the first frame suffice because all four sum to $4/3$. Measure two of the $v_i$ in the second frame and obtain the last diagonal entry from unit trace. Five scalar intensities match the dimension of the real trace-one interior. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7404833556)

<a id="mirror-arc-qomega-octant-phase-observer"></a>

**Which part of phase is invisible to real observer frames?** `MODEL` Write the complex three-axis density as $\rho=S+iA$ with $S$ real symmetric and $A$ real skew-symmetric. Real direction intensities depend only on $S$. To read $A_{ij}$, supply a calibrated relative quarter-phase and measure the projector onto $(e_i+i e_j)/\sqrt2$. Estimate all eight intensities on fresh reproducible preparations in the same registered axes, with the analyzer phase $\pm\pi/2$ calibrated to the preparation.

`ARGUED` The probability is $(S_{ii}+S_{jj})/2-A_{ij}$. One such intensity on each coordinate pair and the five intensities from the [two real observer frames](#mirror-arc-qomega-two-octant-observers) recover the eight real parameters of a trace-one Hermitian density.

`MODEL` Fix a prime $p$ and choose one detuning $\omega_\pm=\log p\pm\pi/T$, with $x_\pm=e^{\omega_\pm}$. Sample positive nontrivial zero ordinates $0<\gamma\le T$ uniformly with multiplicity. At the same chosen detuning the two equiprobable hypotheses directly prepare equal-amplitude two-axis states with relative phases $+\gamma\omega_\pm$ and $-\gamma\omega_\pm$, respectively. Withhold the sampled ordinate and phase label from the receiver. Set $M_\pm=N(T)^{-1}\sum_{0<\gamma\le T}e^{i\gamma\omega_\pm}$, with $N(T)>0$.

`ARGUED` Every real direction agrees on the two conjugate hypotheses. Measuring $(e_1\pm i e_2)/\sqrt2$ in the same phase convention attains optimal single-trial success $(1+|\Im M_\pm|)/2$. For sufficiently large $T$, $x_\pm>1$ and its nearest prime power is $p$. By the [classical Riemann hypothesis theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) and [Appendix C.1's Landau bound](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff), $J_T(\pm\pi/T)=\pm 2iT/\pi$ yields $M_\pm=\mp iT\log p/(\pi^2\sqrt{x_\pm}\,N(T))+O_p(\log^2 T/N(T))$. The leading imaginary terms have opposite signs and both real parts lie in the remainder.

`NUM` On the first 100000 tabulated positive ordinates with $T$ set to the last table entry, positive detuning at $p=13$ gives $\Im M_+\approx-0.0540072$, or about $0.527004$ success per trial. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7404910416)

<a id="mirror-arc-qomega-relative-phase-zero"></a>

**How can a real joint instrument read relative phase?** `MODEL` In one arm phase $\theta$ prepares $(e_1+e^{i\theta}e_2)/\sqrt2$. With equal priors compare preparations $(\theta,\varphi)$ and $(\theta,-\varphi)$, hiding the sampled phase labels from the observer. Write $Y$ for the Pauli matrix $\left(\begin{smallmatrix}0&-i\\i&0\end{smallmatrix}\right)$. The observable $Y\otimes Y$ is real and both outcome projectors $(I\pm Y\otimes Y)/2$ are rational matrices.

`ARGUED` Set $U=\mathbb E[\sin\theta\sin\varphi]$. Expand each one-arm density as $(I+\cos\theta\,X+\sin\theta\,Y)/2$ with $X$ the Pauli flip. The part of the joint density difference visible to real measurements is $(U/2)Y\otimes Y$. The best single-trial success is therefore $(1+|U|)/2$, attained by the displayed projectors. Set $\theta=\gamma\log p$ with fixed prime $p$ and sample nontrivial zero ordinates $0<\gamma\le T$ with multiplicity. Independent draws give $U=(\mathbb E\sin\theta)^2$. Sharing the same zero gives $U=\mathbb E\sin^2\theta$ and success $3/4-\mathbb E[\cos(\gamma\log(p^2))]/4$. The book's [frozen classical Riemann hypothesis theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) and [sharp-cutoff Landau sum](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff) give the expansion $3/4+(\log p)/(4p\log T)+o_p(1/\log T)$. The success-rate difference between the two sampling laws is exactly $\operatorname{Var}(\sin\theta)/2$.

`NUM` On the first 100000 tabulated positive ordinates, the empirical independent and shared success rates at $p=2$ are about $0.50000000$ and $0.76032617$. At $p=13$ they are about $0.50000000$ and $0.75586367$. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7404979520)

<a id="mirror-arc-qomega-native-query-parity"></a>

**What can one and two calls reveal about the same hidden gate?** `MODEL` In the ordered basis $(1,\mathbf i,\mathbf j,\mathbf k)$ take $a,b\in\{-1,1\}^3$ as the left and right trigram signs in $(\mathbf i,\mathbf j,\mathbf k)$ order. Use [the chapter's gate](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-native-second-cut) $H(q)=u_a q\bar u_b$. Define $\epsilon=\prod_{t=1}^3a_tb_t$, positive for an even number of minus signs and negative for an odd number. With equal class priors draw uniformly within the class, once per trial. Hold the same address fixed for both parallel calls. Access is through the ordinary coherent channel on an arbitrary four-dimensional register, with a private reference allowed.

`ARGUED` Use $\mathrm{vec}(M)=\sum_{r,s}M_{rs}|r,s\rangle$. Apply the channel to the first half of $|\Phi_4\rangle=\sum_{t=0}^3|t,t\rangle/2$. Each gate contributes $|\mathrm{vec}(H)\rangle\langle\mathrm{vec}(H)|/4$ to the normalized Choi matrix. A gate entry has degree at most one in each side's signs, so a channel entry has degree at most two on each side. Multiplying by six-sign parity and averaging leaves an unpaired sign in every term. The conditional channels agree, and direct evaluation gives $I_{16}/16$ for both Choi matrices. Their one-call output densities agree even with a reference, giving optimal success $1/2$. If each call independently redraws the address within the same hidden parity class, any number of uses of the resulting depolarizing channel still gives success $1/2$.

`ARGUED` Write $M_{r,s}(q)=r q\bar s$ and $v_{r,s}=\mathrm{vec}(M_{r,s})/2$. Prepare $v_{\mathbf i,\mathbf i}$, where $M_{\mathbf i,\mathbf i}=\mathrm{diag}(1,1,-1,-1)$. One use of the same $H$ on each register yields $\mathrm{vec}(HM_{\mathbf i,\mathbf i}H^\top)/2$. Here $HM_{\mathbf i,\mathbf i}H^\top=M_{u_a\mathbf i\bar u_a,u_b\mathbf i\bar u_b}$. Positive left sign product sends the first axis to a signed $\mathbf j$, negative to a signed $\mathbf k$, and likewise on the right. The four $v_{r,s}$ for $r,s\in\{\mathbf j,\mathbf k\}$ are orthonormal. Measure their four rank-one projectors and the complementary projector in the sixteen-dimensional joint space. Each ray occurs for sixteen addresses and the complement has probability zero. Matching axes identify even parity and distinct axes identify odd parity with certainty. Either register individually has marginal $I_4/4$. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7405115791)

<a id="mirror-arc-qomega-minimal-pair-probe"></a>

**How simple can the two-call detector be?** `MODEL` Keep the [hidden-gate experiment](#mirror-arc-qomega-native-query-parity), labeling quaternion coordinates $(1,\mathbf i,\mathbf j,\mathbf k)$ by $(0,1,2,3)$. Prepare $(|00\rangle-|33\rangle)/\sqrt2$ on two registers. Send each through one use of the same fixed address and read each detector in the coordinate basis.

`ARGUED` An even address gives a signed permutation matrix. An odd address gives a real orthogonal matrix whose entries all have absolute value $1/2$. For the scalar input this follows from the Hamming distance of the sign triples. For any other coordinate column, conjugating the right rotor by a coordinate unit flips an even number of signs and preserves the parity test. For real $s,t\ge0$ with $s^2+t^2=1$, input $s|00\rangle-t|33\rangle$ gives output coefficient matrix $H\operatorname{diag}(s,0,0,-t)H^\top$. On an even address the two reported coordinates always agree. On an odd address all four diagonal amplitudes are $(s-t)/4$. Guessing even for agreement gives equal-prior success $1-(s-t)^2/8$. Taking $s=t=1/\sqrt2$ identifies every one of the $64$ addresses' parities.

`ARGUED` For a product preparation across calls, pair every even address with the odd address obtained by flipping its first left sign. The relative gate $W$ satisfies $(W+W^\top)/2=I/2$ because the two left rotors have dot product $1/2$. For any single pure input the two possible outputs have overlap with real part $1/2$, including a private local reference. On a two-call product input the magnitude of the output overlap is at least $1/4$, precluding exact discrimination. Thus the minimum Schmidt rank for certainty with a pure parallel input is two. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7405253149)

<a id="mirror-arc-qomega-serial-three-query"></a>

**How many calls suffice with one evolving register?** `MODEL` Keep the equal priors and uniform within-class draws of the [hidden-gate experiment](#mirror-arc-qomega-native-query-parity), fixing the same address throughout each trial. Allow one four-dimensional register, arbitrary input, known unitary controls between calls and an arbitrary final measurement. The register holds the entire quantum memory, and there are no intermediate measurement records.

`ARGUED` Interpose any complex unitary $C$ between two serial calls. For a unit input $x$ the output vector is $HCHx$. The [normalized Choi identity for each parity class in the one-call hidden-gate experiment](#mirror-arc-qomega-native-query-parity) gives $\mathbb E[H_{ik}H_{\ell j}\mid\epsilon]=\delta_{i\ell}\delta_{kj}/4$ for each parity class separately. Contracting indices gives the same vector mean $v=C^\top x/4$ in both ensembles, with squared norm $1/16$. Positivity of covariance means that each averaged output density dominates $vv^\dagger$. Subtracting that common positive operator leaves trace $15/16$ on each side, so equal-prior success after two serial calls is at most $1/2+(15/16)/2=31/32$. Convex decomposition gives the same bound for mixed inputs.

`ARGUED` Three calls suffice. Launch the scalar coordinate $1$, use $H$ twice, apply the known gate $M_{\mathbf i,\mathbf i}(q)=\mathbf i q\bar{\mathbf i}$ and use $H$ once more. Each side rotor cubes to $-1$, so $H^3=I$ and the first two uses give $H^\top$. The output is $(HM_{\mathbf i,\mathbf i}H^\top)(1)$. When the two transformed coordinate axes agree the terminal ray is $[1]$; when they differ it is $[\mathbf i]$. A coordinate measurement determines parity for every address. Three is therefore the exact minimum in this reversible single-register model.

`CERT` Enumerate the $64$ rational $4\times4$ gate matrices. In each class of $32$, averaging the outer products of $\operatorname{vec}(H)/2$ gives $I_{16}/16$. Applying the three-call sequence to each address sends all $32$ even addresses to $[1]$ and all $32$ odd addresses to $[\mathbf i]$. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7405472241)

<a id="mirror-arc-qomega-ordered-octant-chirality"></a>

**Can an observer read the orientation of the three octant vertices without knowing their absolute frame?** `MODEL` Prepare one qubit in each of three ordered slots and encode the two equiprobable triples as Bloch directions $(e_1,e_2,\pm e_3)$. All slots share a uniform draw from the $24$ proper signed coordinate permutations. Write $\chi=\sum_{\pi\in S_3}\operatorname{sgn}(\pi)\,\sigma_{\pi(1)}\otimes\sigma_{\pi(2)}\otimes\sigma_{\pi(3)}$ for the three Pauli matrices. The difference of averaged densities is $\chi/24$, with identical one- and two-slot marginals. The spectrum of $\chi$ is $2\sqrt3,-2\sqrt3,0$ with multiplicities $2,2,4$, giving optimal joint success $1/2+\sqrt3/12$.

`ARGUED` For a separable measurement, the expectation of $\chi$ on a trace-normalized product effect is the determinant of its three Bloch vectors, of absolute value at most one. Separate measurements along the three coordinate axes followed by a sign-product read attain the optimum $7/12$. Restrict the uniform rotation to the $12$ elements of the tetrahedral group and the three even-permutation Pauli strings anticommute pairwise. The joint and separable optima rise to $1/2+\sqrt3/6$ and $2/3$. With the $24$ rotations, for any three directed unit Bloch vectors and their mirror the advantages over chance are $\sqrt{\det G}/(4\sqrt3)$ and $\sqrt{\det G}/12$, respectively, where $G$ is the vertex Gram matrix. A physical spatial parity experiment would also have to specify how the mirror preparation is made. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7408890212)

<a id="mirror-arc-qomega-parity-volume-permanent"></a>

**Can an observer distinguish the coordinate mirror of three coplanar directions?** `MODEL` Use the [three ordered qubits](#mirror-arc-qomega-ordered-octant-chirality), with unit Bloch columns forming a matrix $V$. The equally likely alternative reflects one fixed coordinate of all three columns. Sample a common proper coordinate rotation uniformly within each parity class of its axis permutation. Let $h$ be the probability of even parity minus that of odd parity. Write $d=\det V$ and $p=\operatorname{per}V$, where the permanent assigns a plus sign to every permutation in the determinant expansion. Let $E,O$ sum the three even and three odd permutation Pauli strings respectively, and put $\chi=E-O,\ B=E+O$.

`ARGUED` Averaging each term over coordinate signs and permutations gives the difference of the two densities as $\Delta=(d\chi+hpB)/24$. Here $E^2=O^2=3I$ and $EO=OE$. Each of the four joint eigenvalue sign pairs occurs twice, so the optimal joint success probability is $1/2+\sqrt3(|d|+|hp|)/12$. With digit $3$ denoting the central branch, the depth-three centroid rays $333,033,030$ have representatives $(1,1,1),(3,1,1),(5,2,2)$. All lie in $y=z$. After individual normalization, $d=0$ and $p=26/33$. Sampling all $24$ rotations uniformly yields success exactly $1/2$. Sampling just the $12$ even rotations raises it to $1/2+13\sqrt3/198$. The increase measures the coordinate reference retained by the observer. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7408967175)

## Shared phases across address factors

<a id="mirror-arc-qomega-minimal-phase-ports"></a>

**How many address factors must an observer read to distinguish a common phase from independent draws?** `MODEL / ARGUED / CERT` Take one trial of the [paired-zero preparation](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-common-zero-phase) with prior probability $1/2$ for each protocol. One factor has identical reduced states. For two factors write $t=cR$, $v_x=(1+M_2)/2-M_1^2$ and $v_y=(1-M_2)/2$. These last two quantities are the variances of $\cos\phi$ and $\sin\phi$. The shared-minus-independent state difference is

$$
\Delta_2=\tfrac{t^2}{4}(v_x X\otimes X+v_yY\otimes Y).
$$

Its four Bell-basis eigenvalues are all signed combinations $t^2(\pm v_x\pm v_y)/4$. The optimal binary decision selects the positive spectral subspace of $\Delta_2$, giving success $1/2+t^2\max(v_x,v_y)/4$. With calibrated azimuth, measure the Pauli sign on each factor along the larger-variance axis and keep the single parity bit. This attains the optimum. Two factors suffice whenever $t\ne0$ and $M_1^2<1$. A single rank-one port also detects the difference: the unconditional click probability for $(|01\rangle+|10\rangle)/\sqrt2$ differs by $t^2(1-M_1^2)/4$ between protocols.

For an observer without an external azimuth reference, require effects invariant under simultaneous rotations about $z$. The three-factor difference has weight-one and weight-two diagonal blocks of size three. Both have zero diagonal and constant off-diagonal entries $ab^2(1-M_1^2)$ and $db^2(1-M_1^2)$ respectively, with $a=(1+c^2)/2$, $d=1-a$ and $b=t/2$. In the distinguishable regime, each block has just one positive eigendirection, the equal superposition, and two eigenvalues equal to the negative of its off-diagonal entry. The fully symmetric-subspace test attains the sharp reference-free success $1/2+t^2(1-M_1^2)/4$. The two-factor reference-free optimum is $1/2+t^2(1-M_1^2)/8$. For $\nu=1/2$, base $2$, and the first $100\,000$ positive ordinates and their conjugates, the calibrated pair succeeds with probability about $0.52998957$, the reference-free pair with $0.52870172$, and the reference-free triple with $0.55740343$. These are single-preparation success probabilities for the stated priors and instrument access. [Finite coefficients and interval replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7394390313)

<a id="mirror-arc-qomega-third-harmonic-prime"></a>

**At the same base, can three observers together detect a prime power absent from a single local reading?** `MODEL / ARGUED / CERT` In the [three-factor shared-phase preparation](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-common-zero-phase), fix a prime $p$ and put $x=p^{1/3}$. One factor gives the transverse reading $cR M_1$. Since $x$ is not an integer prime power, the height-normalized local reading tends to zero. Jointly measure the Hermitian observable $G=|000\rangle\langle111|+|111\rangle\langle000|$, with nonzero eigenvalues $\pm1$. The identity $X+iY=2|0\rangle\langle1|$ gives $G=\operatorname{Re}[(X+iY)^{\otimes3}]/4$, where $\operatorname{Re} T=(T+T^\dagger)/2$. Under a common draw, the product of the transverse amplitudes carries phase $3\phi$, giving $\langle G\rangle=(cR)^3 M_3/4$. Independent draws give $(cR)^3M_1^3/4$.

Now $x^3=p$, so the fixed-base Landau formula gives $(N/Y)\langle G\rangle\to-(cR)^3\log p/(8\pi\sqrt p)$ for the shared preparation. For the same normalization the independent reading tends to zero. With $\nu=1/2$ and $p=2$, a $128$-bit ball computation on the first $100\,000$ positive ordinates and their conjugates gives a shared reading between $-0.00161514$ and $-0.00161512$, and an independent reading between $1.47\cdot10^{-16}$ and $1.49\cdot10^{-16}$ (input radius $3\cdot10^{-9}$ per ordinate). The operator $G$ reads one conjugate pair among the $56$ ordered off-diagonal positions of the $8\times8$ matrix. The phase preparation and the joint measurement specify the arithmetic harmonic being detected. [Odlyzko’s zero table](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/zeros1) · [Interval replay for 100,000 zeros](https://github.com/the-omega-institute/trureturing-books/pull/7100#issuecomment-7396662034)

<a id="mirror-arc-qomega-fifty-six-phase-sectors"></a>

**Which of the $64=8+56$ matrix positions store the common phase record?** `MODEL / ARGUED` In the [three-factor preparation](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-common-zero-phase), index rows and columns by three-bit strings $u,v$ and let $|u|$ count the ones. Each conditional one-factor state has diagonal entries $a=(1+c^2)/2$, $d=(1-c^2)/2$ and off-diagonal magnitude $b=cR/2$. A common phase gives the matrix entry the factor $e^{i(|u|-|v|)\phi}$. Read the coefficients of $(1+t)^3(1+t^{-1})^3$ and remove the eight diagonal entries. The $56$ ordered off-diagonal positions then have the following harmonic orders $k=|u|-|v|$:

$$
\begin{array}{c|rrrrrrr}
k&-3&-2&-1&0&1&2&3\\
\text{positions}&1&6&15&12&15&6&1 .
\end{array}
$$

Averaging a common draw multiplies each entry by $M_{|k|}$ with $M_0=1$. Independent draws give the factor $M_1^{d_H(u,v)}$, where $d_H$ counts the bits that differ. Therefore at a fixed base, widening the zero window preserves exactly the $12$ neutral off-diagonal positions connecting different addresses of the same weight in the common-phase protocol, for $0<c,R<1$. Six have value $ab^2$ and six have value $db^2$. Every independently averaged off-diagonal entry tends to zero. The six surviving conjugate pairs give the purity difference $6b^4(a^2+d^2)=3(1+c^4)c^4R^4/16$. For example, moving the excitation from $001$ to $010$ preserves the coherence between those two addresses under a common azimuth. This split follows from the specified phase action. A gravitational interpretation would require a separate dynamical relation.

<a id="mirror-arc-qomega-three-factor-phase-reference"></a>

**How much does an azimuth reference improve the three-factor decision?** `MODEL / ARGUED / CERT` Use the equal priors and single preparation of the [minimal-port experiment](#mirror-arc-qomega-minimal-phase-ports). Put $m=M_1,\ u=M_2-m^2,\ v=M_3-m^3,\ w=1-m^2$ and $\alpha=ab^2w,\ \delta=db^2w,\ g=b^3mw,\ l=\sqrt3\,ab^2u,\ r=\sqrt3\,db^2u,\ j=b^3v$. Form the normalized equal superposition of the addresses of each weight, ordered from zero to three. On this symmetric subspace the shared-minus-independent state difference is

$$
S=\begin{pmatrix}0&0&l&j\\0&2\alpha&g&r\\l&g&2\delta&0\\j&r&0&0\end{pmatrix}.
$$

Index the weight-one addresses by the occupied bit and the weight-two addresses by the missing bit. On their zero-sum subspaces the difference gives two copies of $\bigl(\begin{smallmatrix}-\alpha&g\\g&-\delta\end{smallmatrix}\bigr)$, negative semidefinite since $ad\ge b^2m^2$. The calibrated optimum is $1/2+\operatorname{Tr}(S_+)/2$. Its increase over the invariant symmetric-subspace measurement is $\operatorname{Tr}(S_-)/2$, where $S_-$ is the magnitude of the negative part. For $0<c,R<1,\ w>0$ the gain vanishes exactly when $u=v=0$. A zero diagonal entry of a positive semidefinite matrix forces its whole row to vanish, and at $u=v=0$ the remaining middle block is positive definite.

Put the endpoint rows first and write the matrix as $\bigl(\begin{smallmatrix}E&T\\T^\top&H\end{smallmatrix}\bigr)$. Here $E$ has zero diagonal and off-diagonal $j$. For a nondegenerate preparation with $b\ne0$ and $w>0$, the middle block is $H=b^2w\bigl(\begin{smallmatrix}2a&bm\\bm&2d\end{smallmatrix}\bigr)$ with $a,d>0$. Since $ad\ge b^2m^2$, its determinant is $b^4w^2(4ad-b^2m^2)>0$, so $H$ is positive definite. When $b=0$ all transverse records vanish. When $w=0$, we have $|M_1|=1$, so the paired phase is concentrated at $0$ or at $\pi$ and $M_2=M_1^2,\ M_3=M_1^3$. In either boundary case the shared and independent preparations coincide and the reference gain is zero. In the nondegenerate case, set $D=TH^{-1}T^\top$. The negative eigendirection of $E$ gives a lower bound. Subtracting $E-D$ on the endpoint block leaves a positive semidefinite matrix and gives an upper bound. The reference gain lies between $|j|/2$ and $(|j|+\operatorname{Tr}D)/2$. For a fixed prime $p$, take $x=p^{1/3}$. Landau's formula gives $u=o(Y/N)$ and $Nv/Y\to-\log p/(2\pi\sqrt p)$, while $D=O(u^2)$. Multiplying the success-probability gain by $N/Y$ therefore gives the limit $b^3\log p/(4\pi\sqrt p)$. For $\nu=1/2$ and the first $100\,000$ positive ordinates, the gain lies in $(0.0004037831,0.0004037833)$ at base $2^{1/3}$ and in $(0.0005862267,0.0005862269)$ at base $13^{1/3}$. [Matrix entries, intervals and input table](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7394465865)

<a id="mirror-arc-qomega-relative-word-capacity"></a>

**How many records can three internal probes distinguish in a word of one- and two-right-turn loops?** In each slot the input word chooses one of the loops $A,B$ from [@thm-ou-eight-loop-native-word]. They have equal lengths and signed transport, and their cyclic right-turn counts are one and two, respectively. Prescribe one mask $(s_{1,t},s_{2,t},s_{3,t})\in\{0,1\}^3$ per slot $t$, using the same schedule for every word. The mask selects the probes that sample the phase gate in that slot. Each probe retains its memory in skipped slots. Fix interior arc parameters so the relevant amplitudes are positive. The gates change only the phases. Suppose the three factors share an initial phase, the readout is invariant under common azimuth rotations, and the loop phase difference satisfies $\delta/(2\pi)\notin\mathbb Q$. Average the final density operator over common azimuth rotations to obtain the invariant output state. With the all-$A$ word as baseline and the third probe as reference, a $B$ in slot $t$ adds the column $(s_{1,t}-s_{3,t},s_{2,t}-s_{3,t})$. The nonzero coherences in the weight-one block reveal the two relative phases, and distinct integer multiples of $\delta$ remain distinct modulo a full turn. Under these experimental assumptions, two words give the same rotation-invariant output state exactly when both relative integer counts agree. The probability of distinguishing such states on a single preparation also depends on the measurement. [Internal-reference protocol](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7394540935)

A zero column contributes nothing to the relative counts. Each nonzero column is one of $(1,0),(0,1),(1,1)$ or its negative. Complementing the binary choice for each negative column translates the record set by a fixed vector. Let $a,b,c\in\mathbb N$ be the multiplicities of these unsigned directions, allowing zero. The translated record set is

$$
R(a,b,c)=\{(i+k,j+k):i,j,k\in\mathbb N,\ i\le a,\ j\le b,\ k\le c\}.
$$

::: {.theorem #thm-ou-relative-record-count title="Exact number of integer records" lean="D5/S3/Combinatorics/Lattices/RelativePhaseRecordCapacity.record_count"}
For every $a,b,c\in\mathbb N$, $|R(a,b,c)|=1+a+b+c+ab+ac+bc$.
:::

::: proof
Translate the $(a+1)$ by $(b+1)$ rectangular grid successively by $(k,k)$ for $0\le k\le c$. Each new translate adds a top row of $a+1$ points and a right column of $b+1$ points, with one shared corner. Earlier grids reach neither new edge, and the preceding grid contains the rest of this translate. The initial grid contributes $(a+1)(b+1)$ points, giving $(a+1)(b+1)+c(a+b+1)$ in all. If $a=b=0$, the two new edges consist of the same single point. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-ou-relative-record-bound title="Capacity bound at fixed active length" lean="D5/S3/Combinatorics/Lattices/RelativePhaseRecordCapacity.balanced_bound"}
Let $m=a+b+c$ count the active slots and put $M(m)=1+m+\lfloor m^2/3\rfloor$. For every triple of multiplicities, $|R(a,b,c)|\le M(m)$.
:::

::: proof
The identity $m^2-3(ab+ac+bc)=\big((a-b)^2+(a-c)^2+(b-c)^2\big)/2\ge0$ bounds the integer $ab+ac+bc$ by $\lfloor m^2/3\rfloor$. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-ou-relative-record-zero title="Attainment at $3q$ active slots" lean="D5/S3/Combinatorics/Lattices/RelativePhaseRecordCapacity.attain_zero"}
For every $q\in\mathbb N$, $|R(q,q,q)|=M(3q)$.
:::

::: proof
Take $(a,b,c)=(q,q,q)$. Each pairwise product is $q^2$, so their sum is $3q^2=(3q)^2/3$. The exact count gives $1+3q+3q^2=M(3q)$. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-ou-relative-record-one title="Attainment at $3q+1$ active slots" lean="D5/S3/Combinatorics/Lattices/RelativePhaseRecordCapacity.attain_one"}
For every $q\in\mathbb N$, $|R(q,q,q+1)|=M(3q+1)$.
:::

::: proof
Take $(a,b,c)=(q,q,q+1)$. The sum of pairwise products is $q^2+2q(q+1)=3q^2+2q$. Since $(3q+1)^2=3(3q^2+2q)+1$, that sum is $\lfloor(3q+1)^2/3\rfloor$. Substituting it into the exact count gives $M(3q+1)$. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-ou-relative-record-two title="Attainment at $3q+2$ active slots" lean="D5/S3/Combinatorics/Lattices/RelativePhaseRecordCapacity.attain_two"}
For every $q\in\mathbb N$, $|R(q,q+1,q+1)|=M(3q+2)$.
:::

::: proof
Take $(a,b,c)=(q,q+1,q+1)$. The sum of pairwise products is $2q(q+1)+(q+1)^2=3q^2+4q+1$. The identity $(3q+2)^2=3(3q^2+4q+1)+1$ gives the required integer quotient. Substitution in the exact count gives $M(3q+2)$. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-ou-relative-record-exist title="Attainment for every active length" lean="D5/S3/Combinatorics/Lattices/RelativePhaseRecordCapacity.exists_attain"}
For every $m\in\mathbb N$, there exist $a,b,c\in\mathbb N$ such that $a+b+c=m$ and $|R(a,b,c)|=M(m)$.
:::

::: proof
Choose one of the preceding triples according to the residue of $m$ modulo three. Their sums of pairwise products are $3q^2$, $3q^2+2q$ and $3q^2+4q+1$, respectively. In each case the sum equals $\lfloor m^2/3\rfloor$. The full proof is checked by the Lean kernel.
:::

For example, $M(12)=61$ and $M(13)=70$. A six-bit address can name every record of the first optimal schedule. The second optimal schedule requires more addresses.

`ARGUED` Let $D$ count all slots in the input word, including the $m$ active ones. Requiring the total $B$ count to be recoverable also preserves the cyclic right-turn count $D+\#B$. A zero column can hide one $B$. A pair of opposite columns can hide two. Using one of each unsigned type gives a zero relation with three coefficients in $\{1,-1\}$, so the numbers of selected bits on its two sides have opposite parity. Conversely, with at most two independent fixed orientations, the two coordinates recover each class's $B$ count. The maximum over mask schedules with this constraint is $(1+\lfloor D/2\rfloor)(1+\lceil D/2\rceil)$. At $D=14$ an experiment can fill exactly $64$ addresses while retaining the total right-turn count in every record. [Integer mask model](https://github.com/the-omega-institute/trureturing-requests/issues/1391)

<a id="mirror-arc-qomega-partial-spin-reference"></a>

**How much of a spin sign or a whole itinerary can a finite phase reference recover?** `MODEL / ARGUED` For the [64 equal-clock six-face words](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-two-face-spin), supply the exact terminal frame and calibrate a reference arm with a chosen lift of that frame. Let the two signs give balanced reference states $(I\pm v\sigma_x)/2$ with visibility $0\le v\le1$. These states are simultaneously diagonalizable. If a frame has $a\ge b$ words at its respective lifts, its contribution to the sign-success numerator is $(a+b+\max(a-b,v(a+b)))/2$. Below $v=(a-b)/(a+b)$, always guessing the more frequent sign attains the optimum.

`CERT` Enumeration of all 64 words gives frame multiplicities $4,2,2,2,1,1$ for $(a,b)=(5,1),(4,1),(7,0),(1,1),(2,2),(8,0)$ respectively. Summing and dividing by $64$ gives sign success $54/64,7/8,1$ at $v=0,1/2,1$. For identification of the entire six-letter word, individual words have equal priors and those at the same lift give identical observations. A single-sign frame contributes $1$ to the success numerator. A frame admitting both signs contributes $1+v$. Thus the optimal whole-itinerary success is $(12+9v)/64$. The measurements here use one reference output together with the exact frame. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7406806915)

<a id="mirror-arc-qomega-spin-odd-spectrum"></a>

**Does a sign-sensitive spin observation have the same spectral line?** `CERT` For the [spin lifts of the two face circuits](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-two-face-spin), form the word-count matrix on the 48 elements using left multiplication by $x$ or $y$. Even functions recover the original 24-frame reading. On the 24-dimensional space with $f(-g)=-f(g)$, the trace of the $n$-th power is $24(w_n(1)-w_n(-1))$, where $w_n$ counts words at each signed lift. Iteration through $n=24$ and Newton's identities give characteristic polynomial $z^8(z^2+1)^4(z^4-2z^2+9)^2$. The quartic roots satisfy $z^2=1\pm2\sqrt{-2}$ and have modulus $\sqrt3$. Under the same clock $u=2^{-s}$ these modes have poles on $\Re s=\log_2\sqrt3$.

`ARGUED` Let $P_n$ be optimal success in guessing the signed lift given only the terminal frame. Summing the absolute differences between the two lift counts in each antipodal class and dividing by the total word count gives $d_n=2P_n-1$. Independent equiprobable face choices give the unit quaternion mean $((x+y)/2)^n$ of norm $(\sqrt3/2)^n$. Group the mean by antipodal classes and apply the triangle inequality to obtain $d_n\ge(\sqrt3/2)^n$. Conversely $d_n$ is the norm, up to a fixed normalization, of the $n$-th power of the normalized odd transition matrix acting on the initial difference vector. The finite-dimensional matrix power bound gives $\limsup d_n^{1/n}\le\sqrt3/2$. The excess over chance therefore has exact exponential rate $\lim_{n\to\infty}(2P_n-1)^{1/n}=\sqrt3/2$. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7406595747)

<a id="mirror-arc-qomega-coherent-word-recombination"></a>

**How often does the six-circuit coherent sum return to its output port after a route record is kept?** `MODEL` Prepare a uniform six-bit path register. Each word $w$ conditionally applies its [spin lift](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-two-face-spin) $U_w$ to a normalized input $\psi$. Copy the chosen record to orthogonal pointer states, leave the pointer unread, and project the path register back onto its initial uniform state. With $R$ ranging over records, the port probability is $4^{-6}\sum_R\|\sum_{w\in R}U_w\psi\|^2$. Each word receives a factor of $1/8$ from preparation and another from final projection.

`CERT / ARGUED` With no pointer, the probability is $(3/4)^6$, since $\|(x+y)/2\|^2=3/4$. Recording only the final frame gives $\sum(a-b)^2/4096=61/1024$, where $a,b$ count the words at the two lifts. Also recording the spin sign gives $\sum(a^2+b^2)/4096=39/512$. Distinguishing the signs removes part of the destructive interference at this port and raises its probability. Recording every word separately gives $1/64$.

With a final-frame pointer, apply an additional phase $e^{i\theta}$ to the words at one of the two lifts within each frame. The reading is $(78-17\cos\theta)/1024$, invariant under exchanging the two lift representatives. Fix a prime $p$, set $\theta=\gamma\log p$ and draw a nontrivial positive zero ordinate $\gamma\le T$ uniformly with multiplicity. By the [frozen classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) and the [sharp-cutoff Landau sum](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff), the mean is $78/1024+17T\log p/(2048\pi\sqrt p\,N(T))+O_p(\log^2(3T)/N(T))$. Adjoining the conjugate partners gives the same cosine reading. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7406896381)

<a id="mirror-arc-qomega-sharp-record-separation"></a>

**How accurately must the three-probe state be measured to separate different route records?** `MODEL / ARGUED / CERT` Use the [relative word records](#mirror-arc-qomega-relative-word-capacity) with no external azimuth, a common initial phase and an interior arc setting $b_0=c_{\rm arc}R/2>0$. For two integer records differing by $(u,v)$, the trace distance (half the trace norm) of their effective density matrices is

$$
T(u,v)=2b_0^2\sqrt{\sin^2(u\delta/2)+\sin^2(v\delta/2)+\sin^2((u-v)\delta/2)}.
$$

This follows from the two rank-one differences on the weight-one and weight-two blocks. Let $a,b,c$ count the three mask directions, with at least one active slot. The attainable differences are exactly those with $|u|\le a+c,\ |v|\le b+c,\ |u-v|\le a+b$. A shared displacement $k$ must lie in the integer intervals $[-c,c]$, $[u-a,u+a]$ and $[v-b,v+b]$. The three inequalities give pairwise intersection, and the greatest lower endpoint supplies a common integer.

Let $h$ be the median of the three bounds. The minimum trace distance between distinct records is exactly

$$
T_{\min}=2\sqrt2\,b_0^2\min_{1\le j\le h}|\sin(j\delta/2)|.
$$

At least two coordinates have integer bounds at most $h$. If both are nonzero they each contribute one squared lower bound. If one vanishes, the other two have equal magnitude within that bound. Set the smallest-capacity coordinate to zero and give the others the minimizing absolute value $j$ to attain equality. An estimated state with trace-distance error strictly below $T_{\min}/2$ has a unique nearest record. At equality the equal mixture of a closest pair is consistent with either input.

On the native right $k$ axis with $\nu=1/2$, the minimum through $h=24$ occurs at $j=1$ and $T_{\min}\approx0.02037296$. At $h=25$ the twenty-fifth rotation comes close to a whole turn, reducing $T_{\min}$ to about $0.00115911$. At the same $37$-slot budget, $(12,12,13)$ leaves $494$ records and incurs this near collision. The design $(11,13,13)$ keeps $493$ records and restores the original separation. Both the sampling schedule and phase winding determine the precision needed to read the records. [Integer difference set and interval replay](https://github.com/the-omega-institute/trureturing-requests/issues/1391#issuecomment-7395076751)

<a id="mirror-arc-qomega-nested-prime-frame"></a>

**Which readout tests whether an earlier frame's phase is still available after a throat reset?** Suppose each 64-slot cell carries the [six prime phases](#mirror-arc-qomega-six-prime-frame-harmonics). Discarding all old references before the final signal measurement leaves the single-frame prime-square gap. Retaining $r$ frames coherently under the same zero phase instead gives the prime-exponent box $\{0,\ldots,r\}^6$. Fix finite $r$ and let the zero catalogue grow. For a signal $p^h$ the longest stride-$h$ chain on that prime axis has $\lfloor r/h\rfloor+1$ sites, with optimal visibility factor $\cos(\pi/(\lfloor r/h\rfloor+2))$. The square harmonic has zero limiting visibility at one frame and first reaches $1/2$ at two. The protocol specifies both a common phase and coherent memory across frames.

Prepare one reference before the observer selects any nonzero exponent shift $d\in\{-1,0,1\}^6$. The optimal guaranteed visibility factor is $\cos^6(\pi/(r+2))$. For an upper bound average the $32$ full-support directions up to global sign, obtaining the tensor product of six copies of $A/2$, where $A$ is the adjacency of the path $0,\ldots,r$. Its norm bounds the worst direction. A tensor product of six positive path sine modes gives factor $\cos^{|\operatorname{supp}d|}(\pi/(r+2))$ for each shift, meeting the bound for all $728$ signed requests. At $r=1,2,4$ the worst directions give $1/64,1/8,27/64$ respectively. The real-amplitude optimum is also the supremum over rational projective preparations. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7401817783)

<a id="mirror-arc-qomega-record-copy-cost"></a>

**How many preparations does the near collision at winding index $25$ cost?** `MODEL / ARGUED / CERT` Give the [closest pair of records](#mirror-arc-qomega-sharp-record-separation) equal priors. Prepare independent copies and discard the common azimuth on each copy through an unread Hamming-weight measurement. Allow a collective readout on the tensor powers of these effective states. Write $T$ for their one-copy trace distance, $a,d$ for the one-factor diagonal entries and $b_0$ for the off-diagonal amplitude. Put $h=ad+2b_0^2,\ \ell=ad-b_0^2$. After removing a common factor $a$ on the weight-one block, each candidate has eigenvalue $h$ on one phase line and $\ell$ on its orthogonal complement. The weight-two block has the same form with common factor $d$. The squared overlap $f$ of the two phase lines satisfies $T^2=9b_0^4(1-f)$.

The part of the quantum Chernoff coefficient $\min_{0\le s\le1}\operatorname{Tr}(\rho^s\sigma^{1-s})$ that varies with $s$ is proportional to $h^s\ell^{1-s}+\ell^s h^{1-s}$. The arithmetic–geometric mean gives a minimum at $s=1/2$. Summing the active blocks and the common one-dimensional endpoints yields the coefficient $Q$ and the root fidelity $F=\|\sqrt{\rho}\sqrt{\sigma}\|_1$:

$$
Q=1-\frac{T^2}{(\sqrt h+\sqrt\ell)^2},\qquad F=1-h-\ell+\sqrt{(h+\ell)^2-T^2}.
$$

The second expression follows from the trace and determinant on the two-dimensional span of the phase lines. At $n$ independent preparations the optimum error lies between $(1-\sqrt{1-F^{2n}})/2$ and $Q^n/2$, with asymptotic error exponent $-\log Q$. [Quantum Chernoff bound](https://doi.org/10.1103/PhysRevLett.98.160501) and [fidelity–trace distance bounds](https://arxiv.org/abs/quant-ph/9712042)

On the native right $k$ axis at $\nu=1/2$, error at most $5\%$ on the closest $j=1$ pair requires at least $1\,971$ copies, and $5\,294$ suffice. For the new $j=25$ pair at least $609\,142$ are necessary and $1\,635\,513$ suffice. The two counts bracket the minimum for the specified binary decision. [Integer thresholds and interval replay](https://github.com/the-omega-institute/trureturing-requests/issues/1391#issuecomment-7395205538)

<a id="mirror-arc-qomega-throat-square-memory"></a>

**Can a single prime bit quantify how much coherence the [cross-frame reference](#mirror-arc-qomega-nested-prime-frame) retains?** Fix the five other bits, expose $h$ frames to the same ordinate and read $p^h$. In the growing-catalogue limit only the edge from $0^h$ to $1^h$ matches. The normalized visibility is $|\rho_{0^h,1^h}|$. Positivity bounds it by $1/2$, attained by the equal superposition of the two extreme words. Suppose each pure component factors into blocks of at most $k$ entangled frames, allowing partitions to vary across a convex mixture. The sharp bound is $2^{-\lceil h/k\rceil}$ since each block contributes one factor of modulus at most $1/2$. Use the minimum number of blocks and an equal superposition of extreme words in each to attain it. If independent phase damping in frame $j$ multiplies its off-diagonals by $\lambda_j\in[0,1]$, multiply all these visibilities by $\prod_j\lambda_j$. For two undamped frames separable inputs are bounded by $1/4$, while the joint two-word superposition reaches $1/2$.

The finite-catalogue background of a full reset can also be calibrated. Write $c_j=\mathbb E_T\cos(j\gamma\log p)$, sampling both ordinate signs symmetrically. With the older bit fully dephased and only a classical label independent of the chosen zero, optimize the surviving unit reference conditionally on that label. In general, for a pure reference at charges $0,d$, let $x,y$ be its populations with $x+y=1$. The two-dimensional trace-norm formula gives squared normalized visibility $c_2^2+xy(c_{2+d}^2+c_{2-d}^2-2c_2^2+2|c_2^2-c_{2+d}c_{2-d}|)$ on the square signal. The bracket is nonnegative, so equal populations maximize it. The reset model has $d=1$ and the two-frame extreme-word superposition has $d=2$. On the first 100,000 positive ordinates and their conjugates at $p=13$, the former ceiling is approximately $0.045714$, while the latter achieves approximately $0.500647$. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7401817783)

<a id="mirror-arc-qomega-phase-informed-reset"></a>

**Can a square-frequency measurement certify coherent storage if the first frame measured the phase before resetting?** Use the [two-frame square test](#mirror-arc-qomega-throat-square-memory) with just one prime bit and one exposure $U_\phi=\operatorname{diag}(1,e^{i\phi})$ per frame. Permit any first-qubit measurement, transmit its classical outcome $m$, and let the second frame choose a fresh unit reference for joint readout with the square signal. Normalize the equal-prior visibility by the signal contrast $b>0$. For a common uniformly unknown phase the classical-feedback optimum is $1/4$. With first input $\rho$ and effects $E_m$, the first Fourier coefficient of outcome probability $w_m(\phi)$ has modulus $|\rho_{01}(E_m)_{10}|$. Positivity, completeness of the effects and Cauchy–Schwarz bound the sum of these moduli by $1/2$. Matching the second harmonic also uses an off-diagonal entry of the final qubit of magnitude at most $1/2$. A balanced first preparation measured in the cosine quadrature yields probabilities $(1\pm\cos\phi)/2$. Send that one bit and use a balanced final reference to attain the bound. One qubit retained coherently across both exposures reaches $1/2$.

For a finite conjugate-zero catalogue put $c_j=\mathbb E_T\cos(j\phi)$. The first-frame outcome laws have the form $\alpha_m[1+\operatorname{Re}(t_m e^{-i\phi})]$ with $|t_m|\le1,\ \sum_m\alpha_m=1,\ \sum_m\alpha_m t_m=0$. Set $z_j=c_j+(t_m c_{j-1}+\bar t_m c_{j+1})/2$ and $(a,u,v)=(z_2,z_3,z_1)$. After optimizing the second frame, the normalized readout is the $\alpha_m$-weighted mean of $f(t_m)=\sqrt{2|a|^2+|u|^2+|v|^2+2|a^2-uv|}/2$. For the first 100,000 positive ordinates and their conjugates at $p=2,3,13$, a polynomial interval certificate gives an affine majorant on the unit disk attained at $t_m=\pm i$. Reading the sine quadrature and transmitting a single bit is therefore optimal. The respective values are approximately $0.279664,0.281451,0.269475$. At $p=13$ a phase-independent first record gives a ceiling near $0.045714$, while one retained qubit undergoing both phase exposures achieves $0.500647$. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7401945206)

<a id="mirror-arc-qomega-harmonic-classical-cuts"></a>

**After $h$ exposures to one prime phase, does the endpoint readout retain the number of classical cuts?** Extend the [phase-informed reset](#mirror-arc-qomega-phase-informed-reset) to $h$ unit exposures. Use a common uniformly unknown phase and a final signal at $h\phi$. Predetermine $g$ nonempty consecutive blocks of total length $h$. Within each block allow coherent ancillas and controls independent of the unknown phase. At each intermediate boundary measure and discard all quantum memory, retaining arbitrary classical information. The optimal visibility at the highest harmonic, normalized by signal contrast, is $2^{-g}$. The same exposure budget and endpoint phase can therefore give distinct readouts.

The pure output of a length-$k$ block has the form $\sum_{j=0}^k e^{ij\phi}v_j$, with $\sum_j\|v_j\|^2=1$ by phase-averaged normalization. For a terminal measurement effect $E_m$ the magnitude of the highest Fourier coefficient in its outcome likelihood is $|\langle v_0,E_m v_k\rangle|$. Two applications of Cauchy–Schwarz bound their sum by $\|v_0\|\|v_k\|\le1/2$. The final block gives the same upper bound for the trace norm of its highest coefficient. To reach harmonic $h$ each block must contribute its own top frequency. Multiply along each history and sum the bounds over histories to obtain $2^{-g}$. To attain it, expose one balanced qubit throughout each block, measure the cosine port at each intermediate boundary, and keep just the cumulative product of its output signs across cuts. For $h=3$ the uninterrupted schedule gives $1/2$, the schedules $1+2$ and $2+1$ give $1/4$, and three singleton blocks give $1/8$. For fixed finite $h$ a single prime's zero phases give the same limiting readouts by equidistribution. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7401983983)

<a id="mirror-arc-qomega-cayley-third-cut"></a>

**Once the first two zero-phase moments match, what can a third exposure resolve?** Take the conjugation-symmetric phases $z=e^{\pm i\gamma\log p}$. Write $X=\operatorname{Re}z,\ m=\mathbb EX,\ s=\mathbb EX^2$ with $-1<m<1$. Over all conjugation-symmetric phase laws with these moments the sharp upper bound on $c_3=4\mathbb EX^3-3m$ is $U=4[s-(s-m)^2/(1-m)]-3m$. Put $u=(m-s)/(1-m)$ and expand $\mathbb E(1-X)(X-u)^2\ge0$. A law on $\{1,u\}$ with the given mean attains the bound. The inner point $u$ lifts to two conjugate phases on the circle. By the [frozen Cayley third-harmonic separator](lean:D5/S3/Weil/CayleyLaguerre/CayleyThirdHarmonicSeparator.cayley_third_harmonic_separator), the source mean squared modulus of the monic cubic vanishing at these three anchors is exactly $2(U-c_3)$. Using endpoint $-1$ in the corresponding lower bound gives $4[-s+(s+m)^2/(1+m)]-3m$.

For two equal-prior candidate laws with matching first two complex moments, up to two unit phase exposures give identical outcome laws because the Fourier degree of each outcome probability is at most the exposure count. With three exposures divided into $g$ coherent blocks by [classical cuts](#mirror-arc-qomega-harmonic-classical-cuts), the optimal single-run correct-decision probability is $1/2+|\Delta c_3|/2^{g+1}$. The sum of magnitudes of the highest outcome coefficients is at most $2^{-g}$, attained by reading the cosine port in each block and multiplying the signs. On the first 100,000 positive ordinates and their conjugates at $p=13$, the source has $c_3$ approximately $-0.0063361$ and the matched upper law has $U$ approximately $0.996530$. Three uninterrupted exposures, one intermediate classical cut, and two cuts therefore give optimal correct-decision probabilities of approximately $0.75072,0.62536,0.56268$ for this pair of phase laws. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7402369557)

## Copy number and directional information

<a id="mirror-arc-qomega-bilateral-hopf-cuts"></a>

**What does it matter which octant label the observer already knows?** `MODEL / ARGUED` Prepare the projective quaternion $q=[1:2:3:4]$ in the bilateral gates of *Quantum Geometry* §38.18. Each label selects one of the eight rotors $u_\sigma=(1+\sigma_1 i+\sigma_2 j+\sigma_3 k)/2$. Read the oriented Hopf vector $g n\bar g/\|g\|^2$ of $g=u_\sigma q\bar u_\tau$ along the same unit pole $n$. At $n=i$, holding the left label fixed partitions the eight right labels into four pairs. Holding the right label fixed gives eight different outputs. Prepare the eight candidates with equal amplitudes, copy distinct outputs to orthogonal environment records, and discard the records. Each class of size $k$ leaves a square block with every entry $1/8$, whose sole nonzero eigenvalue is $k/8$. The two cuts therefore give purities $1/4$ and $1/8$. Eight of the 56 ordered off-diagonal entries survive the first cut and none survive the second. Mixing the recording channel with the identity at strength $\eta$ gives linear entropies $\tfrac34\eta(2-\eta)$ and $\tfrac78\eta(2-\eta)$, respectively.

Two addresses $g,h$ give the same reading precisely when $\bar h g$ commutes with $n$. All 64 output rotors are projectively distinct at this preparation. Each pair thus contributes one exceptional pole line $\mathbb R\,\operatorname{Im}(\bar h g)$.

`CERT` For this rational preparation, reducing integer coordinates for all 2016 address pairs gives 367 exceptional pole lines. On 272 of them the instrument distinguishes 60 outputs, on 88 it distinguishes 56, and on seven it distinguishes 32. Along $(1,1,0)$ every row and every column resolves its own eight addresses, yet eight pairs remain ambiguous when both labels are hidden. Along $(1,2,0)$ all 64 addresses are distinguishable in one reading. Their minimum squared chord distance on the unit sphere is $2/375$. Coupling such records to proper time or gravity requires a separate dynamical law. [Exact replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7397249297)

**How far apart can two rotors be if their oriented Hopf readings are close?** `MODEL / ARGUED` At the pole $p=(i+2j)/\sqrt5$ just used, the rational unit rotors $1$ and $(2+i+2j)/3$ both commute with $p$, so both readings are $p$. A different pole can distinguish every rational unit rotor up to sign. Even then, a single pole admits a pair at maximum distance within any positive tolerance. The distance between states tends uniformly to zero with the discrepancy between readings exactly when at least two poles are nonparallel.

Take $Q=S^3\cap\mathbb Q^4$ and identify just $q$ and $-q$. Let $P=(p_1,\ldots,p_m)$ be any finite list with $m\ge1$. Each pole is a real unit vector in three dimensions, viewed as a pure imaginary quaternion. Record $\Phi_P(q)=(q p_j\bar q)_{j=1}^m$, retaining the sign of each vector. With Euclidean norms, define for $q,r\in Q$ and real $\varepsilon\ge0$

$$
\begin{aligned}
d(q,r)&=\min\{\|q-r\|,\|q+r\|\},\\
\delta_P(q,r)^2&=\sum_{j=1}^m\|q p_j\bar q-r p_j\bar r\|^2,\\
\omega_P(\varepsilon)&=\sup\{d(q,r)\mid q,r\in Q,\ \delta_P(q,r)\le\varepsilon\}.
\end{aligned}
$$

Here $\delta_P\ge0$. Each channel counts with unit weight, including each occurrence of repeated or antipodal poles. The ambiguity modulus $\omega_P$ compares two readings from $Q$. It gives no estimator for arbitrary noisy reports.

Project the imaginary part of the relative rotor onto the plane perpendicular to each pole. Twice the length of this projection gives the chord length in that channel. Put $A=\sum_{j=1}^m(I_3-p_jp_j^\top)$, let $\lambda$ be its least eigenvalue with eigenspace $E$, and write $K=\ker A$. Set $\tau=2\sqrt\lambda$ and $D(t)=\sqrt{2-2\sqrt{1-t^2}}$ for $0\le t\le1$. The exact modulus is

$$
\omega_P(\varepsilon)=
\begin{cases}
0 & \varepsilon=0,\ K\cap\mathbb Q^3=\{0\},\\
\sqrt2 & \varepsilon=0,\ K\cap\mathbb Q^3\ne\{0\},\\
D(\varepsilon/\tau) & 0<\varepsilon\le\tau,\\
\sqrt2 & \varepsilon>\tau.
\end{cases}
$$

The third case is empty when $\tau=0$. Whether the supremum is attained depends on which directions admit rational vectors of the required length.

**Both distances from one relative rotor.** In the notation of *Omega Math* §§3.2 and 5.3, a nonzero rational quaternion $b$ acts by $\operatorname{Ad}(b)x=bx\bar b/N(b)$, where $N(b)=b\bar b=\|b\|^2$. The quotient of two representatives of the same action commutes with $i,j,k$. Its imaginary part therefore vanishes, so it is a nonzero rational scalar. Scaling $b$ to unit length requires the factor $\pm1/\sqrt{N(b)}$. The two lifts $\pm b/\sqrt{N(b)}$ belong to $Q$ precisely when $N(b)$ is a rational square. For example, $N(1+i)=2$ excludes that ray from $Q/\{\pm1\}$.

Hamilton multiplication gives $N(xy)=xy\bar y\bar x=N(x)N(y)$ even over the reals. Multiplication by a unit thus preserves distances. Products and conjugation also preserve rationality. Fix any $r\in Q$ and write $h=\bar r q=a+v\in Q$ with scalar part $a$ and imaginary part $v$. Conversely every $h\in Q$ gives $q=rh\in Q$. Since $a=\langle r,q\rangle$ and $a^2+\|v\|^2=1$, we have $d^2=2-2|a|$, or $d=D(\|v\|)$. Changing the sign of one lift reverses the sign of $h$.

Conjugate the difference of readings by $\bar r$ and multiply on the right by $h$. For pure imaginary vectors $xy=-x\cdot y+x\times y$, giving

$$
\begin{aligned}
\|q p_j\bar q-r p_j\bar r\|&=\|h p_j-p_j h\|=2\|v\times p_j\|,\\
\delta_P^2&=4v^\top A v\ge \tau^2\|v\|^2.
\end{aligned}
$$

Indeed $x^\top A x=\sum_j\|x\times p_j\|^2$, so $A$ is positive semidefinite and $K=\bigcap_j\mathbb R p_j$. In an orthonormal eigenbasis of the real symmetric matrix $A$, the quadratic form weights the squared coordinates by the corresponding eigenvalues. Thus equality holds exactly for $v\in E$, even when the least eigenvalue is repeated. In particular $\lambda=0$ precisely when all poles lie on one line, as happens for a single pole.

This recovers the [two-probe reconstruction of C.7.2](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-rational-quarter-turn-parity). Conjugation by a unit preserves products and hence cross products. The images of two nonparallel poles determine the image of their cross product and hence the rotation on a basis. For exactly two poles put $z=p_1\cdot p_2$. If they are nonparallel, $p_1\pm p_2$ are eigenvectors of $2I_3-A$ with eigenvalues $1\pm z$, respectively, and the common normal has eigenvalue $0$. Thus $\lambda=1-|z|$, which also holds for parallel poles.

**Fibers at zero tolerance.** The rotors with the same reading as $r$ are exactly $rh$ with $h=a+v\in Q$ and $v\in K$. On the real unit sphere, if $K$ is a line, the relative rotors form a whole circle. A pure imaginary unit on the line attains the diameter $\sqrt2$. On $Q$, if $K\cap\mathbb Q^3=\{0\}$, just $\pm r$ remain and the maximum distance is zero. For example, on the line of the single pole $(1,\sqrt2,0)/\sqrt3$ every nonzero vector has an irrational ratio of second to first coordinate.

If $K$ contains a nonzero rational vector, clear denominators to write $K=\mathbb R b$ with $b$ a nonzero integer vector. Put $B=\|b\|^2$. Comparing one nonzero coordinate of $b$ gives $v=c b$ with $c\in\mathbb Q$. The following parametrization gives every rational solution of $a^2+Bc^2=1$ except $h=-1$, as substitution and the inverse $u=c/(1+a)$ show.

$$
h(u)=\frac{1-Bu^2+2u b}{1+Bu^2},\qquad u\in\mathbb Q.
$$

As $u$ tends through rational values to $1/\sqrt B$, we have $a\to0$ and the distance tends to $\sqrt2$ while the readings agree exactly. Attaining the diameter is equivalent to $a=0$, hence to $v=\pm b/\sqrt B$. This is possible exactly for square $B$, since a rational square root of an integer has denominator one in lowest terms.

**Approximating within a positive tolerance.** Rational points are dense in $S^k$ for $k=2,3$. Consider the map

$$
x\longmapsto \frac{(1-\|x\|^2,2x)}{1+\|x\|^2},\qquad x\in\mathbb R^k.
$$

The identity $(1-z)^2+4z=(1+z)^2$ with $z=\|x\|^2$ puts the image on the unit sphere, and rational parameters give rational points. Apart from $(-1,0)$, itself rational, each $(s,y)$ has preimage $y/(1+s)$. Approximate that preimage coordinatewise by rationals and use continuity of the map.

Choose a real unit vector $e$ in $E$. For $0<\varepsilon\le\tau$ put $t=\varepsilon/\tau$. The bound $\delta_P\ge\tau\|v\|$ gives $\|v\|\le t$, so $d\le D(t)$ by strict increase of $D$. The real rotor $\sqrt{1-t^2}+te$ attains this bound.

To stay within tolerance, first take $t_n=(1-1/n)t$ for $n\ge2$. The real rotor $\sqrt{1-t_n^2}+t_ne$ gives discrepancy $\tau t_n<\varepsilon$. Since the squared discrepancy is a continuous quadratic form, we can choose $h_n\in Q$ within $1/n$ of each such rotor while keeping the strict inequality. Then $d(rh_n,r)\to D(t)$ even at the endpoint $t=1$.

For $\varepsilon>\tau$, including the case $\lambda=0$, choose a rational unit vector $v$ on $S^2$ sufficiently close to $e$, since $4e^\top A e=4\lambda<\varepsilon^2$. Taking $h=v$ attains the diameter. Conversely the diameter requires $a=0$, so the maximizers are exactly the rational unit vectors $v$ with $4v^\top A v\le\varepsilon^2$.

**When is the bound attained at or below the positive threshold?** Suppose $0<\varepsilon\le\tau$ and $t=\varepsilon/\tau$. To attain $d=D(t)$ we need $\|v\|=t$. Then $\varepsilon\ge\delta_P\ge\tau t=\varepsilon$ forces $v\in E$. Conversely each such $v$ together with $a=\pm\sqrt{1-t^2}$ gives a real maximizer. On $Q$ the necessary and sufficient conditions are

$$
\sqrt{1-t^2}\in\mathbb Q,\qquad
t^2=\left\|\sum_{\ell=1}^k c_\ell b_\ell\right\|^2,\quad c_\ell\in\mathbb Q,
$$

where $b_1,\ldots,b_k$ is any basis of $E\cap\mathbb Q^3$ over the rationals. Every rational maximizer has its $v$ in this span, and conversely we can take $v=\sum_\ell c_\ell b_\ell$. For $k=0$ the supremum is only approached. For $k=1$ the length condition says that $t^2/\|b_1\|^2$ is a rational square. At $\varepsilon=\tau$ the criterion reduces to the existence of a rational unit vector in $E$.

Even when the least eigenspace is the whole space, the length condition matters. Take the three coordinate unit vectors as poles, so $A=2I_3$. At $\varepsilon=\sqrt{30}/2$ we have $t^2=15/16$ and the required $|a|=1/4$ is rational. If a suitable rational $v$ existed, writing $4v$ as $(X,Y,Z)/H$ with a common denominator would give $X^2+Y^2+Z^2=15H^2$. For even $H$, reduction modulo $4$ forces all three numerators to be even. Divide all four integers by two until $H$ is odd. The right side is now $7$ modulo $8$, but the square residues modulo $8$ are $0,1,4$, and no three of them sum to $7$ in that modulus.

**A finite test for the length.** Given this basis and the scalar condition, we know that $t^2$ is rational. We assume no procedure for finding all rational relations in arbitrary real input. For $k>0$, orthogonalize the basis by Gram–Schmidt. The projection coefficients are rational, being ratios of inner products to squared lengths. Leave the orthogonal vectors unnormalized. The squared length is then a sum of squared coordinates weighted by the squared lengths of these vectors. Write the coordinates as $x/H$ and multiply the weights and $t^2$ by a common denominator to obtain

$$
x^\top Lx=B_0 H^2,\qquad x\in\mathbb Z^k,\quad H\in\mathbb Z_{>0},
$$

where $L$ is a positive definite diagonal integer matrix and $B_0$ is a positive integer. Choose a positive integer $M$ with $M^2>\operatorname{tr} L$. If a solution exists, the least $H$ is at most $M^k$, and the equation then bounds every numerator.

Suppose the least $H$ were larger. Place the coordinatewise fractional parts of $jx/H$ for $0\le j\le M^k$ in the $M^k$ half-open cubes of side $1/M$ partitioning the unit cube. Two fall in the same cube. Subtraction gives an integer $1\le d_0\le M^k<H$ and $y\in\mathbb Z^k$ such that each coordinate of $z=y-d_0x/H$ has magnitude less than $1/M$. If $z=0$, the pair $(y,d_0)$ already lowers the denominator. Otherwise $0<z^\top Lz<\operatorname{tr}(L)/M^2<1$.

Write $C=\operatorname{diag}(L,-B_0)$, $F(X)=X^\top CX$, $X=(x,H)$ and $Y=(y,d_0)$. Put $W=F(Y)X-2(X^\top CY)Y$. Expansion gives $F(W)=F(Y)^2 F(X)=0$. The last coordinate of the integer vector $W$ is

$$
HF(Y)-2d_0 X^\top CY=H z^\top Lz,
$$

using $x^\top Lx=B_0 H^2$. It lies strictly between $0$ and $H$, contradicting minimality.

**The boundary of stability.** If $\lambda=0$, every $\varepsilon>0$ allows the diameter at any fixed $r$. In particular, if the common line has no nonzero rational direction, taking $\varepsilon=1/n$ shows that the exact inverse on the image, though well defined up to sign, is discontinuous everywhere.

For $\lambda>0$, rationalizing gives $D(t)/t=\sqrt{2/(1+\sqrt{1-t^2})}$ for $t>0$, hence

$$
\lim_{\varepsilon\downarrow0}\frac{\omega_P(\varepsilon)}{\varepsilon}
=\frac{1}{2\sqrt\lambda}.
$$

The sharp global constant follows from $\|v\|^2=(1-|a|)(1+|a|)$, since

$$
\delta_P^2\ge 2\lambda(1+|a|)d^2\ge 2\lambda d^2.
$$

For $d>0$, equality in $d\le\delta_P/\sqrt{2\lambda}$ holds precisely when $h$ is a pure imaginary rational unit in $E$. Taking pure imaginary rational units tending to a real unit vector of $E$ gives $d=\sqrt2$ and $\delta_P\to\tau$, so the constant cannot be improved even when equality is impossible.

**Returning to the calibrated pole.** The $64$ representatives $g$ above have $N(g)=30$ because both gate factors are units. Their rays have no rational unit lifts. Yet fixing one representative $f$ gives $\bar f g/30\in Q$. This rotates all readings by the same $\operatorname{Ad}(\bar f)$, so this finite set of rational units retains the minimum squared chord distance $2/375$ reported by `CERT`. On all of $Q$ with just $p=(i+2j)/\sqrt5$, we have $B=5$, so the zero-tolerance supremum is $\sqrt2$ and is unattained.

Now take $P=(p,p,e_3)$ with $e_3=(0,0,1)$. The matrix $A=3I_3-2pp^\top-e_3e_3^\top$ has eigenvalues $1,2,3$ along $p,e_3,p\times e_3$, respectively. Thus $\tau=2$ and $E=\mathbb R p$. At $\varepsilon=2\sqrt5/3$ the opening example $h=(2+i+2j)/3$ attains the bound with irrational length $\|v\|=\sqrt5/3$. At $\varepsilon=2$ the diameter is only approached, since that line contains no rational unit vector. So far we have identified opposite rotors. Identifying opposite output vectors as well changes the criterion for equal readings.

<a id="mirror-arc-qomega-bilateral-ray-readout"></a>

**What changes if the detector identifies opposite directions?** `MODEL / ARGUED` Keep the [bilateral preparation](#mirror-arc-qomega-bilateral-hopf-cuts) $q=[1:2:3:4]$ and read only the line $[d]$, equivalently the projector $dd^\top/(d^\top d)$. Its entries are rational whenever the probe pole has rational homogeneous coordinates. Equal records now allow a relative rotation to send the probe pole $n$ either to $n$ or to $-n$. The second case requires a half-turn about an axis perpendicular to the pole. Thus the bad set on the real projective plane of poles is the union of the previous 367 points with projective lines. Of the 2016 unordered pairs, 192 have relative half-turns about exactly 27 different axes, contributing 27 lines. Some exceptional points can lie on those lines.

Along $(1,2,0)$ the oriented detector resolved all 64 addresses. Recording the projector instead gives 32 pairs. At $(1,2,1)$ the same projector-valued instrument again resolves every address. Define integer height as the largest absolute coordinate of a primitive pole. Every height-one pole has collisions. Among all 49 pole lines of height at most two, eight already distinguish every address. The sign of a rotor disappears when it acts by conjugation. Whether a detector keeps the sign of the resulting vector is a separate, experimentally specified choice. [Integer replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7397291038)

<a id="mirror-arc-qomega-bilateral-single-qubit"></a>

**How well can an observer guess the address from one qubit?** `MODEL / ARGUED` The [oriented Hopf reading](#mirror-arc-qomega-bilateral-hopf-cuts) supplies three exact coordinates. Give the observer a single pure spin-$1/2$ system encoding a uniform address and allow any quantum measurement. When either octant label is known, the optimal probability of guessing the other is $1/4$. With both labels hidden, the probability of correctly guessing the pair is $1/32$. Both values hold for every initial rotor and every unit probe pole.

Write $R_\sigma$ for the rotations of the eight octant rotors. Their diagonal entries vanish. Each off-diagonal entry is a signed half-sum of one coordinate sign and a product of two different signs. Both terms average to zero over the cube, giving $\sum_\sigma R_\sigma=0$. Averaging either free label in $R_\sigma R_q R_\tau^\top n$ therefore gives zero mean Bloch vector. For $N=8$ or $64$ candidate states, $\sum_j\rho_j=NI/2$. Any measurement $\{M_j\}$ succeeds with probability at most $\sum_j\operatorname{Tr}(M_j)/N=2/N$, since $\rho_j\le I$. The effects $M_j=2\rho_j/N$ sum to the identity and attain the bound because $\operatorname{Tr}\rho_j^2=1$. The purity of the eight-dimensional path register is the sum of squared class sizes divided by 64. Identifying the surviving matrix entries also requires the membership of each class. The resources available for guessing a label from one qubit enter through the dimension of the measured system. [Derivation and finite geometry certificate](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7397346399)

<a id="mirror-arc-qomega-octant-second-copy"></a>

**At which copy do the left and right cuts become distinguishable as address-reading tasks?** `MODEL / ARGUED` Both cuts gave a one-copy guessing probability of $1/4$. Keep $q=[1:2:3:4]$ and the axial pole $i$. Prepare two identical copies with the same hidden address and allow a joint measurement. With the left octant known, the right addresses give four equally spaced equatorial directions, each used twice. The two-copy state occupies three quarter-turn character components of weights $1/4,1/2,1/4$. Averaging the measurement over those rotations fixes the diagonal of its seed effect at $1/4$ on each component. Positivity bounds the off-diagonal magnitudes by $1/4$, attained when all phases agree. Guessing the original address thus succeeds with probability $(3+2\sqrt2)/16\simeq0.364277$.

With the right octant known, the left addresses comprise two orbits of four under diagonal sign rotations. In Cartesian spin-one coordinates their representative weights are $A_i=(1-v_{i+1}^2)/2$ and $B_i=(1-v_{i+2}^2)/2$, with cyclic indices. The known address selects $v=\pm(2,-5,14)/15$ or $\pm(11,10,2)/15$. Averaging the measurement dual gives three positive variables $y_i$ minimizing $\sum_i y_i/8$ subject to $\sum_i A_i/y_i,\sum_i B_i/y_i\le1$. For $m_i=tA_i+(1-t)B_i$, Cauchy–Schwarz gives a lower bound $(\sum_i\sqrt{m_i})^2/8$. Its maximum on $0\le t\le1$ occurs in the interior in both cases. Taking $y_i=\sqrt{m_i}\sum_j\sqrt{m_j}$ there saturates both constraints by stationarity. The two known-right success probabilities are $0.3678436711$ and $0.3721259232$. The second copy is the first at which the two cuts differ in this task. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7397473281)

<a id="mirror-arc-qomega-route-copy-count"></a>

**How many spins can reveal which of two octant routes reached the same point?** `MODEL / ARGUED` Follow the two paths of *Quantum Geometry* §30.10 from $e_1$ to $e_2$, directly or via $e_3$. Place a tangent probe along $e_2$ at the start and apply the shortest rotation on each arc. The direct route sends the probe to $-e_1$ and the detour sends it to $-e_3$. Encode the transported direction in $t$ identically prepared spins, then apply the same unknown uniform octant rotor. Each coordinate axis is sent uniformly to the four signed directions on the other two axes. Both routes include the outputs along $\pm e_2$ with equal weights.

Let $P_a$ project onto the span of $\lvert +a\rangle^{\otimes t},\lvert -a\rangle^{\otimes t}$. The shared terms cancel in the difference of route density matrices, leaving $\pm(P_z-P_x)/4$. Up to row and column phase, the overlap matrix between these bases is $2^{-t/2}\left(\begin{smallmatrix}1&1\\1&(-1)^t\end{smallmatrix}\right)$. Each singular value $s$ contributes eigenvalues $\pm\sqrt{1-s^2}$ to the projector difference, omitting zero eigenvalues. With equal priors the best success probability is $1/2+g_t$, where

$$
g_t=\begin{cases}\tfrac14\sqrt{1-2^{1-t}},&t\text{ odd},\\[2pt]\tfrac18(1+\sqrt{1-2^{2-t}}),&t\text{ even}.\end{cases}
$$

This gives $1/2$ with one copy, $5/8$ with two, and a limit of $3/4$. Resampling the hidden rotor independently on every copy gives $(I/2)^{\otimes t}$ for both routes and success $1/2$ for every sample size. The two routes reach a common endpoint with a quarter-turn between their transported tangents. Sharing one hidden rotor draw across the entire batch of $t$ spins preserves the correlations measured here. [Multi-copy discrimination derivation](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7397473720)

<a id="mirror-arc-qomega-many-copy-arc-error"></a>

**After the sixth copy reveals the first difference, how far can more copies reduce the error?** `MODEL / ARGUED` Keep the [balanced tetrahedral frame](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-balanced-six-copies) shared across all copies. The known initial tangent is $ce_2+se_3$, routes have equal priors, and joint measurements are allowed. If $cs(c^2-s^2)=0$, the two direction orbits coincide and the error stays at one half for every sample size. Otherwise each route has twelve directions and the two sets are disjoint. Put $r=\max(|c|,|s|)/\min(|c|,|s|)>1$. The greatest cross-route dot product in a common coordinate plane is $2r/(1+r^2)$. Across distinct planes it is $r^2/(1+r^2)$. The closest pair therefore has fidelity $f=(1+\max(2r,r^2)/(1+r^2))/2$.

With $t$ copies the optimal error is asymptotic to $m f^t/48$. There are $m=12$ closest pairs for $1<r<2$, 36 at $r=2$, and 24 for $r>2$. Put the twelve tensor-power kets of each route into column matrices $U,V$. Distinct directions on the same route have exponentially decreasing overlaps, so both within-route Gram matrices tend to identity. Each uniform mixture is then bounded above and below by the uniform state on its support with multiplicative factors tending to one. The overlap singular values $s_j$ of the two support spaces vanish. Their subspace error $\sum_j(1-\sqrt{1-s_j^2})/24$ is asymptotic to $\|U^*V\|_F^2/48$. Expanding the squared norm leaves the nearest pairs as the leading terms. The coordinate ratio $2:1$ achieves the best fixed exponent, with error asymptotic to $\tfrac34(9/10)^t$. This experiment distinguishes routes with the same endpoint for a specified tangent and shared observation frame. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7397976052)

<a id="mirror-arc-qomega-hidden-tangent-onset"></a>

**When the observer knows only the tangent distribution, how many copies reveal the route?** `MODEL / ARGUED` In the [balanced frame](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-balanced-six-copies), draw the tangent once for the entire preparation and disclose its distribution. Write $X=c^2-s^2$, $C=(1+X)/2$, $S=(1-X)/2$, and $A_j=\mathbb E[X^{2j+1}(1-X^2)]$. If $A_j$ is the first nonzero member, the first copy count permitting success above chance for the two equally likely routes is exactly $4j+6$.

With one coordinate zero, sign averaging leaves only even powers of the two active coordinates as possible distinguishing moments. A single-axis moment is the same for both routes. Measuring $2a,2b$ spins along two axes gives a product expectation difference of $\pm\mathbb E[C^a S^b-C^b S^a]/3$. The polynomial inside the expectation factors into $X(1-X^2)$ times a polynomial in $X^2$ of degree at most $\lfloor(a+b-3)/2\rfloor$, with zero difference at $a=b$. Taking $a=2j+2,b=1$ leaves an absolute gap $|A_j|/(12\cdot4^j)$ after the lower terms vanish. All tensor-state coefficients are determined by such moments, which rules out earlier detection even by joint measurements.

For a uniform table of 64 addresses, assign 27, 36, and one to tangent ratios $2:1,1:3,1:1$, and hide the selected address. These correspond to $X=3/5,-4/5,0$. The two routes give identical states through nine copies. At ten copies, eight Pauli readings along one axis and two along another have an absolute product expectation gap of $189/200000$. The limiting error is $1/128$. The one equal-component address always guesses at chance; the four route-dependent direction orbits for the other two preparations are pairwise disjoint. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7398044847)


## Launch records and memory

<a id="mirror-arc-qomega-launch-rational-qubit"></a>

**With a single qubit for the [launch record](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-two-bend-three-symbols), what accuracy can the hardest pair attain?** The encoder sees only the launch slope and prepares its prespecified state. The decoder receives the clock and transport record before measuring once between the two equal-prior candidates. There is no additional shared random seed or entangled resource. Each pair among slopes $1/7,1,7$ can be candidates together. Their Bloch vectors $b_1,b_2,b_3$ obey $\sum_{i<j}|b_i-b_j|^2=3\sum_i|b_i|^2-|\sum_i b_i|^2\le9$. Some pair therefore has distance at most $\sqrt3$ and optimal success at most $1/2+\sqrt3/4$. Assigning the three comparison outcomes unit Bloch vectors separated by $120^\circ$ attains this success on every ambiguous pair.

If all Bloch coordinates must be rational, the same value is a supremum. Attainment would require unit vectors with all pairwise dot products $-1/2$. A rational Householder reflection carrying the first vector to the north pole would put the other vector’s third coordinate at $-1/2$, requiring two rational squares to sum to $3/4$. Clearing denominators and common factors gives $a^2+b^2=3c^2$. Reduction modulo three forces $3$ to divide $a,b$ and then $c$, a contradiction. The north pole and $(\pm2t/(1+t^2),0,(1-t^2)/(1+t^2))$ approach the optimum as positive rational $t$ tends to $\sqrt3$. Three orthogonal memory states permit perfect pairwise discrimination using rational coordinates. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400389230)

<a id="mirror-arc-qomega-launch-angle-noise"></a>

**How much angular error can one more memory symbol tolerate?** Use the [two-bend schedules](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-two-bend-three-symbols). Supply $L,\Omega$ and the lengths of the first and last legs at arrival. The minimum sup-norm separation of the $4002$ distinct four-coordinate records exceeds $0.00066058$ radians. If all input errors are below $0.00033029$, the nearest record remains unique. When deriving the final leg length by subtracting two noisy timestamps, include both timestamp errors.

Write the centered launch angle as $\theta=\arctan(z_u/y_u)-\pi/4$. Put $\alpha=\arctan(3/4)$ and $\beta=\arctan(1/7)$. Three pairwise confusable directions are $-\alpha,0,\alpha$, and the closest reciprocal slopes give $-\beta,+\beta$. Encoding takes place before the terminal record is supplied to the decoder. For a worst-case angular error $\varepsilon<\beta/2$, thresholds at $-\beta/2,+\beta/2$ distinguish every pair with three symbols. Conversely the three pairwise confusable directions must each occupy its own symbol, forcing the whole error interval around zero to one symbol. At $\varepsilon=\beta/2$ this interval intersects both error intervals for $-\beta,+\beta$, allowing a common output. With four symbols, thresholds at $-\alpha/2,0,+\alpha/2$ work for every $\varepsilon<\beta$. At $\varepsilon=\beta$ the two closest directions can produce the same input angle. A fourth symbol thus doubles the angular error supremum in this model from about $0.070949$ to $0.141897$ radians. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400521926)

<a id="mirror-arc-qomega-uniform-reset-history"></a>

**If every frame resets, how much memory recovers the entire itinerary afterwards?** Repeat the [two-bend experiment](#mirror-arc-qomega-launch-angle-noise) independently for $n\ge1$ frames with a fixed $B\to A$ return arc between them. The encoder sees only the noisy launch directions and may encode the whole sequence jointly. At decoding supply each frame’s clock and transport readings. Require recovery of every waypoint for all admissible routes and errors. Put $\beta=\arctan(1/7)$. For $\varepsilon<\beta/2$ the least number of distinguishable records is $3^n$. For $\beta/2\le\varepsilon<\beta$ it is $4^n$. Separate frame codes attain both bounds. In the first regime three observed launch values are pairwise confusable. In the second use the centered values $-\alpha,-\beta/2,\beta/2,\alpha$, with $\alpha=\arctan(3/4)$. The interior two can arise from the closest conflicting pair or from the middle direction. That middle direction conflicts with either outer direction, and the outer two also conflict. All four received values are therefore pairwise confusable. Given two distinct length-$n$ words on the corresponding alphabet, choose common decoder side information in each frame. The two whole words must have distinct encodings. At $\varepsilon\ge\beta$ two schedules already permit an identical input within one frame. The history to be recovered includes each intermediate mark.

Take the three-mask relative-phase instrument as the final integer output, with $m$ nonzero mask-difference columns. By [@thm-ou-relative-record-bound] and [@thm-ou-relative-record-exist] its maximum record count is $1+m+\lfloor m^2/3\rfloor$. In a regime requiring $k^n$ messages, this forces $m\ge\lceil(\sqrt{12k^n-3}-3)/2\rceil$. This output-capacity condition also suffices if a separate encoder may assign messages to attainable records and choose a binary word realizing each record. With $64$ active columns there are at most $1430$ records, enough to distinguish six complete low-error frames or five intermediate-error frames. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400581734)

<a id="mirror-arc-qomega-streaming-frame-writes"></a>

**Can each incoming launch symbol be written immediately to the [history record](#mirror-arc-qomega-uniform-reset-history)?** For six ternary symbols, send the odd frames to the first axis and the even ones to the second. On each use place weights $1,3,9$. A current digit $d$ at weight $w$ activates $dw$ out of $2w$ reserved columns. With $52$ columns the two outputs independently range from $0$ to $26$, recovering every one of the $729$ histories by place value. For four-valued symbols split each into two binary digits. Use place weights $1,2,4,8,16$ on both axes. This costs $62$ columns and distinguishes all $1024$ five-frame histories. By [@thm-ou-relative-record-bound], $64$ active columns allow at most $1430$ integer records. Six and five are therefore the exact achievable frame limits in the respective error ranges. The decoder here receives the ideal integer record.

For three ternary frames, fix the frame allocation and signed mask direction of every column in advance. A flag can select which of these columns to activate. With tables depending only on the current digit, enumerating the three-point subsets of each frame’s reachable set gives a minimum of nine columns. Eight suffice if a classical flag also controls the last frame. Write the first two trits $a,b$ with two diagonal columns followed by two vertical columns, giving $(a,a+b)$. Reserve two horizontal and two diagonal columns for the last trit. For $a=0$ its three increments are $(0,0),(1,0),(2,0)$. For $a>0,b=2$ they are $(0,0),(2,2),(4,2)$. In the remaining case they are $(2,0),(2,2),(4,2)$. The $27$ outputs are distinct. With fixed tables for the first two frames and a last-frame flag determined by $(a,b)$ alone and held fixed for all three possible final trits, finite enumeration excludes every eight-column solution with a binary flag, so three flag values are necessary at eight columns. Allowing the flag also to change the final column directions admits an eight-column binary-flag design. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400828783)


## Detector contrast and antipodal parity

<a id="mirror-arc-qomega-octant-sign-fringe"></a>

**Can a detector distinguish one orthogonal arc from two when endpoint and purity agree?** On the round unit octant, compare the direct arc $e_1\to e_3$ with the route via $e_2$. Carry a frame by the minimal rotation along each short great-circle edge. The two transports are $D(x,y,z)=(-z,y,x)$ and $T(x,y,z)=(-y,-z,x)$. Both take $e_1$ to $e_3$. Their relative transport $H=D^{-1}T$ takes $(x,y,z)$ to $(x,-z,y)$, a quarter-turn about the launch axis. At unit speed the travel times are $\pi/2$ and $\pi$. Counting each arm as one beat gives a separate clock convention.

Retain all eight oriented sign octants and represent $H$ by the permutation $P$. It gives one four-cycle on each side of $x=0$. With real signs $s_i=\pm1$, prepare $\rho_{ij}=s_i s_j/8$. For dephasing strength $0\le\eta\le1$, dephasing in this basis gives $\rho_\eta=(1-\eta)\rho+\eta I/8$. Every sign choice has the same [linear entropy](#mirror-arc-qomega-arc-purity-clock), $1-\operatorname{Tr}\rho_\eta^2=(7/8)\eta(2-\eta)$. Feed the two arms equally and in phase, then recombine. The plus-port probability is $(1+C)/2$, with $C=\operatorname{Re}\operatorname{Tr}(\rho_\eta P)=(1-\eta)\sum_i s_i s_{Hi}/8$. This samples eight of the $56$ ordered off-diagonal entries. Around a four-cycle the adjacent sign products sum to $4,0,-4$ in $2,12,2$ ways. Combining the cycles and removing the overall sign gives $2,24,76,24,2$ distinct densities at the five values $-1,-1/2,0,1/2,1$ of $C/(1-\eta)$ for $0\le\eta<1$. At $\eta=0$ the same endpoint and purity allow a dark or fully bright plus port and three intermediate probabilities. At $\eta=1$ every case returns to $1/2$. The five levels depend on this permutation representation and the chosen interference measurement. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7401288557)

<a id="mirror-arc-qomega-pulse-observer-axis-conic"></a>

**With the same total exposure on the two orthogonal routes, where is the second control axis held?** `MODEL` In the [root-octant frame experiment](#mirror-arc-qomega-octant-sign-fringe), prescribe both base paths and apply the pulses only to an auxiliary spin transported along them. Use $D=(1-j)/\sqrt2$ for the direct lift and $A=(1+k)/\sqrt2,\ B=(1+i)/\sqrt2$ in that order for the detour, giving $H=D^{-1}BA=(1+i)/\sqrt2$. For a unit imaginary axis $n=xi+yj+zk$, put $P=\cos(\phi/2)+n\sin(\phi/2)$. The direct arm receives both pulses before launch, giving $DP^2$. The detour receives one at the start of each edge.

`ARGUED` If the second axis follows the transported frame, its control is $APA^{-1}$, giving $BAP^2$. The relative spinor $P^{-2}HP^2$ has constant scalar part $1/\sqrt2$. With the second control on the original laboratory axis the detour becomes $BPAP$. Since $A^{-1}nA=yi-xj+zk$, the real contrast with a maximally mixed spin is then

$$
C=\frac{1+K+(1-K)\cos\phi+(x-y)\sin\phi}{2\sqrt2},\qquad K=z^2-z(x+y).
$$

`MODEL` Assign $\phi=\pm\gamma\log p$ and average conjugate zeros with equal weights.

`ARGUED` The sine term drops out. Provided the catalogue's mean cosine differs from one, the axes giving the same laboratory and moving-frame readouts form the projective conic $X^2+Y^2+Z(X+Y)=0$, where $[X:Y:Z]$ denotes the axis. Resolving the phase sign and demanding agreement of the real contrast at every angle also imposes $x=y$, leaving $[0:0:1]$ and $[1:1:-1]$. Requiring the full relative spinors to agree instead imposes $A^{-1}PA=P$. For a pulse with $\sin(\phi/2)\ne0$ this leaves only $[0:0:1]$. Assigning the arithmetic angle to this auxiliary spin pulse is a coupling choice. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7402220172)

<a id="mirror-arc-qomega-grid-positive-phase-copy"></a>

**Which histories can be identified without errors when the [two integer counts](#mirror-arc-qomega-streaming-frame-writes) are written into phases?** For $0\le X,Y<M$ prepare a separate pure three-level state $(|0\rangle+q^X|1\rangle+q^Y|2\rangle)/\sqrt3$. The observer knows the unit phase $q$ and receives $n$ independent preparations of the same unknown address. An inconclusive outcome is allowed. Every address must sometimes be identified, and a conclusive answer must always be correct. If $1,q,\dots,q^{M-1}$ are distinct, the occupation rows of $n$ copies are proportional to $(q^X)^a(q^Y)^b$ with $a+b\le n$. Reducing each variable by $\prod_{j=0}^{M-1}(Z-q^j)$ never increases total degree. The surviving rectangular monomials are independent by the tensor product of the two Vandermonde matrices. The rank is exactly the number of pairs $0\le a,b<M$ with $a+b\le n$. The threshold for unambiguous identification of all addresses is $n=2M-2$.

Use a fixed positive ordinate $\gamma$ and the book’s classical RH result [@thm-ou-ch03-imported-rh] to set $q=\exp(i\gamma\log p)$ on every preparation. For an instrument calibrated to that phase, the optimum least-address success probability is the smallest Gram eigenvalue. At $M=27$, using positive zero number $82216$ and $p=2$, this value lies between $5.3837\cdot10^{-8}$ and $5.5958\cdot10^{-8}$ for $52$ copies. At $M=32$, using positive zero number $39785$ and $p=13$, it lies between $1.2064\cdot10^{-9}$ and $1.2577\cdot10^{-9}$ for $62$ copies. The interval calculation bounds the optimum for each possible true phase. The measurement still requires knowledge of that phase. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400892012)

<a id="mirror-arc-qomega-antipodal-proper-rotations"></a>

**Which rotations can read the antipodal parity?** `MODEL` In the [two-arm octant experiment](#mirror-arc-qomega-octant-sign-fringe), let $Jv=-v$ and fix $s_{Jv}=\epsilon s_v$ with $\epsilon=\pm1$.

`ARGUED` Since $JH=HJ$, the adjacent sign products agree on the two four-cycles. Each parity has eight rays up to overall sign, with counts $1,6,1$ at normalized contrasts $-1,0,1$. Both lifts therefore give the same distribution in the single route comparison.

`MODEL` If one arm is assigned reference phase $\pm\gamma\log p$ from the conjugate zero pair $1/2\pm i\gamma$, the real contrast $C$ is multiplied by $\cos(\gamma\log p)$ and the degeneracy persists. Assigning that phase to the arm is a coupling choice.

`MODEL` Suppose the $24$ proper cube rotations are available as controlled transports on the eight slots. Write $E$ for the permutation average over the six half-turns about opposite edge midpoints and $Q$ for the average over the six signed face quarter-turns.

`ARGUED` Then $J=2E-Q$. At any vertex the six edge rotations hit its antipode three times and each neighbor once. The six face rotations hit each neighbor twice. Taking twice the first ensemble's mean contrast minus the second's gives $\operatorname{Tr}(\rho_\eta J)=\epsilon(1-\eta)$. For reconstruction on all eight slots, the least possible sum of absolute rotation coefficients is three. Their sum is one by the uniform vector. Each proper rotation hits at most four of the eight antipodal targets, forcing positive coefficient mass at least two. The displayed averages attain the bound. The experiment retains both slots for each antipodal pair. On the scalar four-slot quotient $J$ acts as the identity. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7401348227)

<a id="mirror-arc-qomega-common-zero-sign-threshold"></a>

**What does it cost to forget just the sign of the zero ordinate?** `MODEL` In the [three-level grid](#mirror-arc-qomega-grid-positive-phase-copy), calibrate $q=p^{i\gamma}$, take $M\ge2$, put $m=M-1$, and assume $q^{-m},\ldots,q^m$ are distinct. With one hidden sign throughout the run the possible nodes are $(q^{\pm X},q^{\pm Y})$ with the same sign in both slots.

`ARGUED` The exact address-only threshold for unambiguous address readout is $2M-1$ copies. For the upper bound interpolate on the lines $z=q^k w$. The line $k=0$ has $2M-1$ nodes and each line $k=\pm j$ has $2(M-j)$. Sort by decreasing occupancy. To correct the values on line $i$, multiply the previous $i-1$ line equations and interpolate on its $n_i$ nodes in one variable. The largest required total degree is $\max_i(i-1+n_i-1)=2M-1$.

For necessity consider an amplitude polynomial $F$ reporting the zero address. If its total degree were at most $2m$, its diagonal restriction $F(w,w)$ would vanish on $2m$ nonzero-address nodes and be nonzero at $w=1$. Normalize $F(0,0)=1$. On the lines $k=\pm1$ there are also $2m$ competing nodes. Their roots determine the linear coefficients $c_k$ of $F(q^k w,w)$ on the three lines, giving $c_1-c_0=q^{-m}-1$ and $c_{-1}-c_0=q^m-1$. Yet the chain rule gives $c_k=q^k F_z(0,0)+F_w(0,0)$. The two divided differences must agree, forcing $q^{m+1}=1$, contrary to the assumption. The two grid thresholds are thus $53,63$ copies. One unit-exposure pilot $(|0\rangle+q^{\pm1}|1\rangle)/\sqrt2$ sharing the hidden sign has two distinct rays. Unambiguous sign discrimination may therefore precede calibrated address readout. At either fixed sign the pilot is independent of the address, so the calibrated lower bound still applies. Exactly $2M-2$ address copies plus one pilot suffice, giving $52$ or $62$ address copies on the two grids. If each preparation independently redraws an equiprobable sign, every nonzero horizontal address has density support $\{(a,b,a):a,b\in\mathbb C\}$. For $M\ge3$ at least two addresses share this support. No finite number of independent copies then permits an error-free conclusive outcome with positive probability at every address. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7401021537)

<a id="mirror-arc-qomega-unknown-phase-pilot-threshold"></a>

**How many internal references identify a rectangular grid when the common phase is known only on an interval?** `MODEL` For the [common-phase preparation](#mirror-arc-qomega-grid-positive-phase-copy), take $0\le X<M_x,\ 0\le Y<M_y$ for positive side lengths. All address states and unit references $(|0\rangle+t|1\rangle)/\sqrt2$ share one unknown unit phase $t$. Require a fixed measurement to identify every address unambiguously with positive probability throughout an angular interval with nonempty interior. Assume $t^j\ne1$ on it for $1\le j<\max(M_x,M_y)$. With $n$ address copies and $s$ references a measurement amplitude is $F(z,w,t)$, with $z=t^X,w=t^Y$, of total address degree at most $n$ and reference degree at most $s$.

`ARGUED` The two simultaneously attainable minima are $n=M_x+M_y-2$ and $s=\binom{M_x}{2}+\binom{M_y}{2}$. For each target use $\prod_{0\le i<M_x,\ i\ne X}(z-t^i)\prod_{0\le j<M_y,\ j\ne Y}(w-t^j)$. It is nonzero precisely at that target on the grid. Scale the effects together. At one fixed phase the corner Lagrange polynomial on the rectangular grid has a nonzero $z^{M_x-1}w^{M_y-1}$ coefficient. Reducing higher powers along either axis does not raise total degree, giving the address lower bound. For the pilot lower bound take a nonzero conclusive amplitude at the origin and reduce in $\mathbb C[t]$ by the two monic polynomials $\prod_{0\le i<M_x}(z-t^i)$ and $\prod_{0\le j<M_y}(w-t^j)$. Vanishing on the interval gives polynomial identities. Rectangular interpolation over $\mathbb C(t)$ gives remainder $A(t)\prod_{i=1}^{M_x-1}(z-t^i)\prod_{j=1}^{M_y-1}(w-t^j)$, whose leading bidegree coefficient $A(t)$ belongs to $\mathbb C[t]$. At $z=w=1$ the two factor degrees add to give the pilot lower bound. For instance a $2\times3$ grid needs $(n,s)=(3,4)$. The frame squares require $(52,702)$ and $(62,992)$ respectively. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400943978)

<a id="mirror-arc-qomega-six-parity-settings"></a>

**How many distinct settings give the optimal antipodal readout?** `MODEL` In the [eight-slot reconstruction](#mirror-arc-qomega-antipodal-proper-rotations), let $F_i$ flip just coordinate $i$.

`ARGUED` The two half-turns about diagonals in the plane $x_i=0$ have permutation sum $J+F_i$. At any vertex one reaches its antipode and the other flips coordinate $i$ alone. The two face quarter-turns about axis $i$ have sum $F_j+F_k$, where $\{i,j,k\}=\{1,2,3\}$. Choose any face axis $i$. Give weight $1/2$ to the four edge half-turns in planes $x_j=0$ and $x_k=0$, and weight $-1/2$ to the two quarter-turns about $i$. These six settings recover $J$.

Six is the minimum among reconstructions with optimal absolute coefficient sum three. Equality in the antipodal-entry bound confines positive weights to edge half-turns and excludes negative antipodal contributions. Positive rotations hit only antipodes and neighbors. At each remaining matrix entry both $J$ and the positive part vanish, so a negative contribution there would violate the operator identity. Each negatively weighted rotation therefore takes every vertex to a neighbor. Only the six face quarter-turns do so. Write the vertex signs as $(x,y,z)$. Which half-turn in a plane hits the antipode is selected by one of $xy,xz,yz$. Those three characters and the constant are independent, so the two positive weights within each plane coincide, say $A_i$. Similarly, at the neighbor obtained by flipping coordinate $k$, independence of the two selecting characters forces the negative magnitudes about each face axis to agree, say $B_i$. Cancellation at that neighbor gives $A_k=B_i+B_j$, while the total negative mass gives $\sum_i B_i=1/2$. At least one quarter-turn pair and two half-turn pairs must occur. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7401348227)

<a id="mirror-arc-qomega-parity-fixed-shot-minimax"></a>

**How many preparations resolve antipodal parity if each detector returns one bit?** `MODEL` Prepare independent copies of any fixed density supported in parity sector $\epsilon=\pm1$, allowing mixed states. Let $r=1-\eta$ for octant-basis dephasing of strength $0\le\eta\le1$. On each preparation use a balanced two-arm interferometer with one proper cube rotation and read its output port. Choose uniformly among the [six settings](#mirror-arc-qomega-six-parity-settings) and multiply the observed sign by the coefficient sign.

`ARGUED` The resulting bit has mean $\epsilon r/3$. To see optimality in the worst case, compare an equal mixture of the normalized even Walsh vectors $xy,xz,yz$ with an equal mixture of the odd vectors $x,y,z$. Both have diagonal $I/8$. For this pair the twelve informative rotations yield a binary bias of $r/3$ up to outcome reversal. The remaining rotations are uninformative. Even an adaptive choice of rotations can be simulated one step at a time from independent bits of this bias.

`MODEL` Now permit a random input phase mask $D(x,y,z)=xy$. Choose one of the two edge half-turns in the plane $x=0$ and independently decide whether to apply $D$.

`ARGUED` The half-turns sum to $J+F_x$, with $F_x$ flipping the first coordinate only. Since $DJD=J$ and $DF_xD=-F_x$, the four settings average to $J/2$, yielding bit mean $\epsilon r/2$. This is optimal too. The uniform sector mixtures $(I+\epsilon J)/8$ dephase to $(I+\epsilon rJ)/8$, which every parity-preserving diagonal mask preserves. Only the six edge half-turns distinguish them, all with bias $r/2$. A direct parity projection, when available, gives bias $r$. For each protocol take the majority of independent bits and break ties by a fair coin. The exact binomial tails give the minimum counts for worst-case error at most $5\%$. For bare rotations, masked rotations and direct projection respectively, they are $23,9,1$ at $\eta=0$, $97,43,9$ at $\eta=1/2$, and $389,173,43$ at $\eta=3/4$. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7401464012)

<a id="mirror-arc-qomega-pure-octant-decision-tree"></a>

**Can the antipodal parity of a fixed pure sign state be read out with guaranteed zero error?** `MODEL` In the [single-bit parity experiment](#mirror-arc-qomega-parity-fixed-shot-minimax), promise the same real equal-amplitude sign state on every preparation and set $\eta=0$.

`ARGUED` With $s_{-v}=\epsilon s_v$, there are eight rays per parity up to overall sign. Every setting has contrast in $\{-1,0,1\}$, and a zero contrast allows either port.

`CERT` With proper rotations alone, a predetermined list needs exactly eight preparations to guarantee the answer. Choosing the next setting from the previous outputs reduces the worst-case minimum to six. Allowing the input mask $D(x,y,z)=xy$ gives eight and five respectively. With any real sign mask satisfying $d(-v)=d(v)$, the minima become six and three.

`ARGUED` For a fixed list, two opposite-parity candidates have disjoint output records precisely if some setting gives them opposite deterministic ports. A minimum cover of the $8\times8$ opposite-parity pairs gives the fixed counts above. For an adaptive tree, keep every ray still possible at a node, passing a zero-contrast ray to both children. Minimizing depth over settings for which both children resolve parity within the remaining depth gives the three adaptive counts. At $0<\eta\le1$ each dephased equal-amplitude density is full rank. Every finite tensor power then has the same support, precluding guaranteed zero error with any finite number of preparations. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7401508326)

## Bell returns and successive observations

<a id="mirror-arc-qomega-bell-return-field"></a>

**How much of the shortest-arc field survives one Bell-return reading?** `MODEL` Prepare a maximally entangled spin pair. Send the first spin around the shortest-edge boundary of a leaf face, retain the other as a reference, then project back onto the original Bell state.

`ARGUED` For the closed spin transport $U_f$, the return probability is $\kappa_f=|\operatorname{tr}U_f/2|^2=\cos^2(\Omega_f/2)$, where $\Omega_f$ is the spherical excess. For integer vertices $a,b,c$ write $A=a\cdot a,B=b\cdot b,C=c\cdot c$, $D=\det[a,b,c]$, and $X=\sqrt{ABC}+(a\cdot b)\sqrt C+(b\cdot c)\sqrt A+(c\cdot a)\sqrt B$. The solid-angle formula gives $\kappa_f=Y/(1+Y)$ for $Y=X^2/D^2$. All three edge dot products of each depth-three face are positive. The radical expansion of $Y$ therefore has positive coefficients and contains the three square classes generating the [projective field of the face](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-six-prime-transport-field). Changing the sign of any such generator lowers $Y$. Every conjugate is still a nonnegative square, so the same sign change lowers $\kappa_f$. A mixture of faces with strictly positive rational sampling probabilities consequently has a mean return probability generating the compositum of the supported face fields.

`NUM` For all $64$ faces sampled uniformly the probability is about $0.99981730880844$. `ARGUED` The exact probability has degree $64$ over $\mathbb Q$.

`CERT` Three faces are necessary and sufficient to attain that degree: in upstream order with corners $0,1,2$ and central child $3$, one example is $001,011,301$. Exactly $1080$ three-face subsets suffice. Finite trials give an estimate of this exact probability. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7399414202)

<a id="mirror-arc-qomega-bell-field-twelve-faces"></a>

**Which lost faces shrink the field of the mean return probability?** `MODEL` In the [Bell-return experiment](#mirror-arc-qomega-bell-return-field), give every retained face a strictly positive rational weight, with total weight one.

`ARGUED` A radical sign change fixes the mean precisely when it fixes every retained face field.

`CERT` Among the $63$ nonidentity sign changes of the six prime radicals, the largest fixed set has $52$ faces. Only the sign change of $\sqrt{11}$ attains it.

`ARGUED` Deleting any eight faces, or even any eleven, therefore leaves a mean generating the full six-prime field.

`CERT` There is a unique smallest loss that shrinks it: delete the twelve faces $3ij$ with $i\ne j$ and $i,j\in\{0,1,2,3\}$ in upstream branch order. The remaining $52$ faces generate $\mathbb Q(\sqrt2,\sqrt3,\sqrt5,\sqrt7,\sqrt{13})$ of degree $32$. Three suitably chosen faces can already generate the full field; retaining $53$ guarantees it for every choice. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7399414202)

<a id="mirror-arc-qomega-bell-composed-monitoring"></a>

**When should a detector read a spin that traverses all 64 faces?** `MODEL` For each face of the [shortest-arc Bell experiment](#mirror-arc-qomega-bell-return-field), take a connector from one common base point, follow the positively oriented boundary, and retrace the connector using inverse transport.

`ARGUED` Each based loop rotates about the same base normal through the face's spherical area $\Omega_f$. The faces partition the octant, so $\sum_f\Omega_f=\pi/2$.

`MODEL` Prepare a maximally entangled spin pair, send its first spin around all these loops in sequence, and keep the second as a reference.

`ARGUED` Projecting onto the original Bell state only at the end succeeds with probability $\cos^2((\sum_f\Omega_f)/2)=1/2$. If a binary projection follows every loop and every test must pass, the probability is $\prod_f\kappa_f\approx0.9883737138$, with $\kappa_f=\cos^2(\Omega_f/2)$. Making the same measurements but keeping only the last outcome gives a final pass probability of $(1+\prod_f(2\kappa_f-1))/2\approx0.9884391838$. `NUM` Evaluating the two finite products gives the displayed decimal approximations.

`ARGUED` After each unread measurement the two accessible orthogonal Bell states exchange populations with probability $1-\kappa_f$. The final-outcome event includes records that left the initial state and subsequently returned. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7399682045)

<a id="mirror-arc-qomega-leaf-holonomy-budget"></a>

**How much of the root octant's quarter-turn can be read after subdivision?** `MODEL` On each actual edge-sum leaf $f$ of the [root comparison](#mirror-arc-qomega-octant-sign-fringe), compare one direct short edge with the detour along the other two short edges to the same endpoint. Each leaf uses its own short arcs. Orient every leaf with the root. After either route, apply the same inverse direct-edge reference transport back to the launch vertex. Use the same orientation-preserving round transports between successive launch frames under both hypotheses and read only the spin. For a shared-edge pair, launch and close both comparisons at the same vertex of its common edge.

`ARGUED` On the unit sphere the relative parallel-transport angle is the leaf solid angle $A_f$. Take continuous spin lifts so the relative rotations share an axis. The two equal-prior hypotheses choose direct everywhere or detour everywhere, visiting each leaf once. Keep coherence within each group $B$, and prepare probes independently across groups. Write $s_B=\sum_{f\in B} A_f$. An equatorial spin minimizes the group output overlap at $\cos(s_B/2)$. An unrestricted final joint measurement attains
$$P=\frac{1+\sqrt{1-\prod_B\cos^2(s_B/2)}}2.$$
One coherent probe across all leaves has $\sum_f A_f=\pi/2$, hence $P=(1+1/\sqrt2)/2$ at every depth.

`NUM` Independent probes on all level-three leaves give approximately $0.553913$. Grouping each four production siblings gives approximately $0.601030$, the same as reading individual level-two parents.

`ARGUED` If each probe can visit at most two faces with unrestricted transfers, pair the two largest areas first and continue in descending order. This attains $P\approx0.576013$: these grouped sums have largest possible partial sums in descending order, and $\log\cos(s/2)$ is concave. Requiring each pair to share an edge instead gives a bipartite graph with parts of sizes $36$ and $28$. Pairing $f,g$ saves $-\log(1-\tan(A_f/2)\tan(A_g/2))$ in log overlap.

`CERT` Interval weights and integer primal and dual assignment bounds certify the optimal $P\approx0.573135$, using $28$ adjacent pairs and eight singletons.

`MODEL` Free transfers and shared-edge transfers are distinct specified probe access rules. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7402490541)

<a id="mirror-arc-qomega-blind-cut-inverse"></a>

**Can terminal readings identify both the positions and the strengths of the cuts?** `MODEL` In a common-axis Bell transport of total angle $\pi/2$, let $m$ internal stations be switchable independently. The cumulative angles $0<t_1<\cdots<t_m<\pi/2$ and reproducible losses $0<s_i\le1$ are unknown. Enabling station $i$ multiplies the off-diagonal by $1-s_i$, and disabling it leaves coherence intact. For an enabled set $T$ read only the terminal return probability $P_T$, with contrast $Z_T=2P_T-1$. Put $x_i=\tan t_i$.

`ARGUED` A single station gives $G_i=Z_{\{i\}}=s_ix_i/(1+x_i^2)$. For $i<j$, expanding the mixture of complete projection and coherent passage gives $H_{ij}=(G_i+G_j-Z_{\{i,j\}})/(G_iG_j)=x_i+1/x_j$, eliminating the unknown losses. If $m\ge4$, the differences $H_{3m}-H_{2m}$ and $H_{12}-H_{13}$ give $x_3-x_2$ and $1/x_2-1/x_3$. Their ratio is $x_2x_3$, fixing the two ordered positive numbers. Substitution recovers the remaining positions and $s_i=G_i(x_i+1/x_i)$. In total, $m$ single-station and $m$ two-station settings suffice, using repeated preparations to estimate each probability.

`CERT` With three stations, two different rational tangent and loss lists can agree at all eight terminal settings. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7399847080)

<a id="mirror-arc-qomega-partial-bell-order"></a>

**Can a detector read the order of three loops about a common axis?** `MODEL` Prepare the Bell pair used in the monitored-return experiment and three positively oriented based loops of areas $A,B,C$. Between consecutive loops dephase in the accessible two-state Bell basis, keeping the two diagonal entries and multiplying each off-diagonal entry by the same $r\in[0,1]$. Let $P$ be the probability of projecting back onto the initial state at the end.

`ARGUED` A loop gives a planar rotation in the Bloch coordinates of this subspace, and each cut contracts the transverse component by $r$. Multiplication gives

$$
P(A,B,C;r)-P(B,A,C;r)=\tfrac12r(1-r)\sin(A-B)\sin C.
$$

At $r=0,1$ the readings agree. At intermediate retention they distinguish the orders whenever $A\ne B$ in the octant mesh.

`MODEL` For a zero-phase calibration at fixed base $x>1$, draw two independent phases with multiplicity from conjugately paired nontrivial zeros $0<|\operatorname{Im}\rho|\le T$ at each cut. Apply their relative phase to the second Bell state, discard the record and draw afresh at the next cut.

`ARGUED` The book's classical RH result [@thm-ou-ch03-imported-rh] supplies unit phases, giving $r=(N(T)^{-1}\sum_{0<\gamma\le T}\cos(\gamma\log x))^2$. For fixed prime $x=p$, the fixed-base Landau formula gives limiting signed order difference $(\log p)^2\sin(A-B)\sin C/(8\pi^2p)$ after multiplication by $(N(T)/T)^2$. This coefficient uses the independent sampling rule specified here. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7399682045)

<a id="mirror-arc-qomega-hidden-station-order"></a>

**What if the observer also forgets the order of the stations?** `MODEL` In the [quarter-turn Bell experiment](#mirror-arc-qomega-bell-composed-monitoring) each interior cut retains a switch label and has fixed positive loss. Write $x_i=\tan t_i$ for the distinct cumulative turns $t_i\in(0,\pi/2)$.

`ARGUED` Single and double terminal readings give $H_{ij}=\min(x_i,x_j)+1/\max(x_i,x_j)$ for any two labels. From a given label this quantity strictly decreases as one moves away along either side. Its minimum therefore selects an endpoint, with either endpoint valid in a tie. Sorting the other labels by decreasing $H$ from this endpoint recovers their order. For $m\ge4$, the $m$ single readings and at most $2m-3$ double settings suffice for sorting. Number the stations in this order. All pairs with the first endpoint are now known, so adding $(2,m),(3,m)$ recovers [the turns and cut strengths](#mirror-arc-qomega-blind-cut-inverse). Reflecting every $t_i$ to $\pi/2-t_i$ preserves the single readings and reverses the product of adjacent pair factors in every mixed difference. All switch schedules therefore leave a global reversal ambiguity. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7399968570)


## Prime-phase receivers and address filters

<a id="mirror-arc-qomega-optimal-prime-launch-qubit"></a>

**What coherence advantage survives even if the departure memory is reoptimized for the prime clock?** Use the [three pairwise confusable directions](#mirror-arc-qomega-launch-rational-qubit) and a single equal-prior pair measurement. Dephasing acts on the Bloch ball by $(x,y,z)\mapsto(rx,ry,z)$. Let $d_*(r)$ be the largest achievable minimum pair distance among three output vectors. Three mutually confusable directions give the upper bound, and encoding the three slope comparison outcomes achieves any such triple’s performance on the full graph. The optimal worst-pair success is $P_*(r)=1/2+d_*(r)/4$.

The north pole, an equatorial point and the south pole give $d_*(r)\ge\sqrt{1+r^2}$. Order an optimal triple by vertical coordinate. Horizontal output distances are at most $2r$, so both adjacent vertical gaps are at least $h=\sqrt{1-3r^2}$. For $0\le r\le1/2$ the two outer states have vertical coordinates of magnitude at least $2h-1$, hence horizontal radii before dephasing at most $a=\sqrt{1-(2h-1)^2}=O(r)$. One adjacent vertical gap is at most $1$, and that pair has output distance at most $\sqrt{1+r^2(1+a)^2}$. The two bounds yield $P_*(r)=3/4+r^2/8+O(r^3)$. Draw two independent uniform conjugately paired zero ordinates by multiplicity and apply their relative base-two phase to the second slot. The classical RH input [@thm-ou-ch03-imported-rh] gives $r=(N(T)^{-1}\sum_{0<\gamma\le T}\cos(\gamma\log2))^2$. The fixed-base Landau formula gives the limit of $(N(T)/T)^4(P_*(r)-3/4)$ as $(\log2/(2\pi\sqrt2))^4/8$. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400625570)

<a id="mirror-arc-qomega-exact-prime-launch-qubit"></a>

**Can the [optimal launch memory](#mirror-arc-qomega-optimal-prime-launch-qubit) be written exactly under strong dephasing?** Put $q=r^2$ and order the three input states by vertical coordinate. Compare the middle state with the highest one if its vertical coordinate is nonnegative, or with the lowest otherwise. Writing $z$ for the magnitude of the chosen outer coordinate, their vertical gap is at most $z$ and their horizontal output gap at most $r(1+\sqrt{1-z^2})$. Set $u=\sqrt{1-z^2}$. The minimum squared distance among any three output states is at most the maximum of $1-u^2+q(1+u)^2$ on $0\le u\le1$. For $q\le1/2$ that maximum is $1/(1-q)$, attained at $u=q/(1-q)$. Using this $u$, prepare the Bloch vectors $(-1,0,0)$ and $(u,0,\pm\sqrt{1-u^2})$. The first vector and each other vector achieve the bound in squared output distance. The remaining squared distance is $4(1-u^2)$, at least the bound for $q\le3/7$. On this interval the optimal worst-pair success is exactly $P_*(r)=1/2+1/(4\sqrt{1-r^2})$.

For the independent-draw base-two zero clock above, the first hundred thousand positive ordinates give the calculated value $P_*\approx0.750001455767$. Using classical RH [@thm-ou-ch03-imported-rh] and the fixed-base Landau formula, subtract the observed retention term $r^2/8$. Then $(N(T)/T)^8(P_*(r)-3/4-r^2/8)$ tends to $3(\log2/(2\pi\sqrt2))^8/32$. The quadratic term here uses the finite-cutoff value of $r$. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400625570)

<a id="mirror-arc-qomega-prime-path-phase-bit"></a>

**Which bit of a zero phase matters to the octant parity detector?** `MODEL` For each preparation in the [binary experiment](#mirror-arc-qomega-parity-fixed-shot-minimax), draw uniformly and independently from positive ordinates $0<\gamma\le T$, with multiplicity. Impose the arm phase $\gamma\log p$ for a fixed prime $p$. Use $b=(1-\eta)/3$ for the rotation receiver and $b=(1-\eta)/2$ with the preceding mask.

`ARGUED` Conditioned on the zero, the output sign has mean $\epsilon b\cos(\gamma\log p)$. With the index hidden, correcting once for the known sign of the catalogue average gives bias $b|\mathbb E_T\cos(\gamma\log p)|$. A monitor reporting the sign of the cosine on each preparation lets us multiply it into the port sign before discarding the reference. The single retained bit then has bias $b\mathbb E_T|\cos(\gamma\log p)|$.

`ARGUED` By the [book's frozen classical RH statement](lean:D5/S3/Zeros/GRH.riemannHypothesis) and the [appendix C.1](appendix-c.md) Landau formula at $p$, the first cosine mean is asymptotic to $-(\log p)/(\sqrt p\log T)$. Applying the formula at each fixed $p^k$ gives circular equidistribution, so the second absolute mean tends to $2/\pi$. At fixed $b>0$ and error tolerance $0<\alpha<1/2$, the hidden-index majority count is therefore asymptotic to $[\Phi^{-1}(1-\alpha)]^2 p(\log T)^2/[b^2(\log p)^2]$, with $\Phi$ the standard normal distribution function. The sign-corrected count stays bounded.

`CERT` On the first 100,000 positive ordinates use intervals of radius $3\cdot10^{-9}$ and take $\eta=0,\ p=2$. Interval enclosures of the binomial tails certify the $5\%$ thresholds. The bare rotation receiver needs $7135$ or $63$ preparations with the sign hidden or corrected. The masked receiver needs $3171$ or $27$, respectively. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7401544880)

<a id="mirror-arc-qomega-paired-zero-reference"></a>

**Can a shared zero serve as an internal reference for the two paths?** `MODEL` Add a unit-visibility reference path to the [prime-phase port](#mirror-arc-qomega-prime-path-phase-bit). Within each pair the signal and reference both acquire $\phi=\gamma\log p$, and the two measured ports are conditionally independent given $\phi$.

`ARGUED` Multiplying their cosine-port signs gives mean $\epsilon b\,\mathbb E\cos^2\phi$. Independent zero draws at the two ports instead give $\epsilon b(\mathbb E\cos\phi)^2$. By $\cos^2\phi=(1+\cos2\phi)/2$ and [appendix C.1](appendix-c.md) at $p^2$, the shared-zero multiplier is $1/2-(\log p)/(2p\log T)+o(1/\log T)$.

`NUM` On the first 100,000 positive ordinates at $p=2$, the two multipliers are approximately $0.479348$ and $0.003413$.

`MODEL` Alternatively, choose with equal probabilities to measure either both cosine quadratures or both sine quadratures on each pair.

`ARGUED` Even for distinct phases $\phi_s,\phi_r$ the mean signed product is exactly $\epsilon b\cos(\phi_s-\phi_r)/2$, eliminating any common phase. With access to the two path qubits before measurement, resolve the one-excitation states $(|01\rangle\pm|10\rangle)/\sqrt2$ and record the rest as inconclusive. For a common phase the three probabilities are $(1+\epsilon b)/4,(1-\epsilon b)/4,1/2$. Retain the inconclusive flag and take the majority over informative pairs. For a fresh uniform common phase per pair the averaged densities are diagonal in this measurement basis, so this attains the optimal error even among joint measurements.

`CERT` At $\eta=0$ and error at most $5\%$, a bare rotation signal ($b=1/3$) needs $97$ pairs with the quadrature product and $47$ with the inconclusive flag. The masked signal ($b=1/2$) needs $43$ and $20$, respectively. Each pair consumes one signal and one reference. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7401614408)

<a id="mirror-arc-qomega-charge-ladder"></a>

**Which gaps can a 64-slot cell bridge as a phase reference?** `MODEL` In the [common-phase comparison](#mirror-arc-qomega-paired-zero-reference), let the signal have unit exposure and the reference have a set $S$ of integer charges. A common uniformly unknown phase $\phi$ acts by $e^{ij\phi}$ in charge sector $j$. Choose one unit vector in each occupied sector, with amplitude magnitude $a_j$ and $\sum a_j^2=1$.

`ARGUED` In each total-charge block the difference between the two signal hypotheses has only the off-diagonal coupling of magnitude $b a_j a_{j-1}$ between $|0,j\rangle$ and $|1,j-1\rangle$. The optimal equal-prior success probability is $(1+b\sum_j a_ja_{j-1})/2$. If the longest consecutive run in $S$ has $\ell$ charges, the maximum of the sum is $\cos(\pi/(\ell+1))$. It is the Rayleigh quotient of half the path adjacency matrix, whose top eigenvector is a sine wave on a longest run.

Assign the six binary places to the reference. Unit exposure at each place gives charges $0,\ldots,6$ and a maximum visibility factor $\cos(\pi/8)$. Weights $1,2,4,8,16,32$ give $\cos(\pi/65)$ at total exposure $63$. Doubling all six weights preserves 64 distinct charges but leaves no adjacent pair, giving zero visibility for a unit signal. For $k\ge1$ unit places and pure rational projective amplitudes in the computational basis, attainment occurs exactly at $k=1,2,4$. The optimal sector norms satisfy $a_1^2/a_0^2=2+2\cos(2\pi/(k+2))$. For rational amplitudes this ratio is both rational and an algebraic integer, hence integral. The three possible $k$ have squared sector norms proportional to $[1,1]$, $[1,2,1]$, and $[1,3,4,3,1]$. For the last example, put three unit entries in each of the weight-one and weight-three sectors and a single entry of magnitude two in the weight-two sector. At six places integer amplitudes can approach the supremum. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7401689017)

<a id="mirror-arc-qomega-six-prime-frame-harmonics"></a>

**Which path phases can six prime registers retain?** `MODEL` Set $P=\{2,3,5,7,11,13\}$ and assign the six-bit address $a$ its squarefree product $m_a=\prod_j p_j^{a_j}$, acting by $m_a^{i\gamma}$ at zero ordinate $\gamma$. Give the signal the phase $s^{i\gamma}$ for positive rational $s$. Draw one signed ordinate uniformly from all nontrivial zero occurrences with $0<|\gamma|\le T$, counting multiplicity. Use that same draw for the signal and reference, and put $C_T(x)=\mathbb E_T\cos(\gamma\log x)$.

`ARGUED` For reference amplitudes $u_a$, the difference of the parity densities has off-diagonal blocks $bK$ and its adjoint, with $K_{ab}=u_a\overline{u_b}C_T(m_a/(s m_b))$. The optimal single-trial success probability is $(1+b\|K\|_1)/2$, where $\|\cdot\|_1$ is the sum of singular values. By the [frozen classical RH input](lean:D5/S3/Zeros/GRH.riemannHypothesis) and the fixed-frequency formula in [appendix C.1](appendix-c.md), only edges $m_a=s m_b$ survive in the limit. An in-frame prime gives $32$ disjoint edges and a ratio of two distinct in-frame primes gives $16$. Equal weights on one edge attain the optimal visibility factor $1/2$. A prime square or an absent prime gives no exact matches. Assigning the same primes as [integer weights of one phase](#mirror-arc-qomega-charge-ladder) instead yields the longest run $7,\ldots,34$ and unit-signal optimum $\cos(\pi/29)$.

A missing harmonic still has a finite-height response. For an absent prime $\ell$, only $a=b$ can give a prime-power frequency or its reciprocal, so $\|K\|_1\sim(\log\ell)/(\sqrt\ell\log T)$ for every normalized reference. For $s=p^h$ with $p\in P,\ h\ge2$, the leading matrix splits by the five other bits. After removing the common factor $-(\log p)/(p^{h/2}\log T)$ each occupied two-dimensional block has rank one. Writing $x=|u_0|^2,y=|u_1|^2$, its singular value is $\sqrt{(x+py)(x+y/p)}$, largest at $x=y$ for fixed $x+y$. Relative to one occupied address the sharp leading gain is $(p+1)/(2\sqrt p)$, attained with just one balanced pair.

`NUM` On the first 100,000 positive ordinates and their conjugates, the balanced-pair factor at $13^2$ is approximately $0.045714$, against $0.023455$ with a single occupied slot. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7401718717)

<a id="mirror-arc-qomega-matched-filter-prime-bias"></a>

**The [internal reference filter](#mirror-arc-qomega-unknown-phase-pilot-threshold) has nonnegative intensity at every phase. On which side of the circle average does zero sampling place it?** `MODEL` Put $m=M-1$ and evaluate the filter at its own target.

`ARGUED` Up to a factor of unit modulus it gives $P_{XY}(t)=\prod_j\prod_{d=1}^j(1-t^d)$, taking $j=X,m-X,Y,m-Y$ with multiplicity. Before common measurement scaling the intensity is $H=|P_{XY}|^2=h_0+\sum_{k\ge1}h_k(t^k+t^{-k})$, a finite sum with uniform circle average $h_0$. Fix a prime $p$, use the frozen classical Riemann hypothesis theorem [@thm-ou-ch03-imported-rh] for $t=p^{i\gamma}$, and average positive ordinates $0<\gamma\le T$ with multiplicity. Applying the fixed-base Landau formula to each $p^k$ gives the limit of $(N(T)/T)(\mathbb E_T H-h_0)$ as $-(\log p/\pi)\sum_{k\ge1}h_k p^{-k/2}$. The Fourier sum has an exact sign in the following field, and the negative prefactor reverses it for the centered limit. The field is $\mathbb Q(\sqrt p)$.

`CERT` Identify each coordinate with its reflection about $m/2$ and allow the two axes to exchange. Of the $105$ classes for $M=27,p=2$, the centered limit is positive on $41$ and negative on $64$. Of the $136$ classes for $M=32,p=13$, it is positive on $21$ and negative on $115$.

`NUM` For the first hundred thousand positive zeros on the $27$-grid, $\mathbb E_T H/h_0$ is about $0.72566$ at $(0,0)$ and $1.04931$ at $(2,10)$.

`ARGUED` The same arithmetic input and nonnegative measurement allow opposite centered biases. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7401103902)

## Spectral samples and signed transport

<a id="mirror-arc-qomega-prime-word-phase-slope"></a>

**What can an observer recover after the prime switches are concatenated?** `MODEL` Relative to the unflipped preparation, flipping prime $p$ contributes the unit-modulus transfer $h_p(z)=(p+z)/(1+pz)$. A word with signed net counts $n_p$ has transfer $\prod_p h_p^{n_p}$.

`ARGUED` Its complete complex transfer depends only on these six counts. Equality on the entire circle gives equal zero or pole orders at each $-p$, recovering the counts individually. The total winding reads $-\sum_p n_p$. At $z=e^{i\phi}$, the negative phase derivative relative to the unflipped reference reads $\sum_p n_p(p^2-1)/(p^2+1+2p\cos\phi)$ and adds under concatenation.

`CERT` Among the $64$ binary addresses, a single slope at $\cos\phi=0$ gives $64$ values with minimum gap $24/5185$. At $\cos\phi=1$ it gives $52$ values.

`ARGUED` Even arbitrary real weights are recovered from any six distinct sample cosines. The difference of two responses has a common-denominator numerator of degree at most five, so six roots force it to vanish; the different poles then identify each weight. The slope here is a derivative with respect to the phase setting. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7398813859)

<a id="mirror-arc-qomega-spectral-centroid-map"></a>

**How does positivity of a zero spectrum reach the cell?** `MODEL` Fix a prime $p$. The book's classical RH result [@thm-ou-ch03-imported-rh] gives $z=p^{\rho-1/2}=p^{i\gamma}$. Use positive primitive representatives of the [64 vertex-sum centroid rays](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-centroid-gram-flats) in both encodings. Each ray is represented by the sum of the three vertices of its leaf. A negative ordinate supplies the conjugate of its positive partner, so equally weighted pairs give the real part of the positive-ordinate average. Average over one sample of positive zero ordinates with multiplicity and take the real inner product $\operatorname{Re}\mathbb E(f\bar g)$. Encode a centroid $v$ as $v_1+v_2z+v_3z^2$, and write $c_j=\mathbb E\cos(j\gamma\log p)$.

`ARGUED` The Gram matrix $H$ of the three axis images has diagonal entries $1$, adjacent entries $c_1$ and end-to-end entry $c_2$. Its determinant is $(1-c_2)(1+c_2-2c_1^2)=4\,\mathbb E[\sin^2(\gamma\log p)]\,\operatorname{Var}[\cos(\gamma\log p)]$.

`CERT` At $p=2$ the first two positive ordinates already give $0.12460375\pm8\cdot10^{-9}$.

`ARGUED` For any centroid triple with column matrix $V$, the identity $\det(V^\top H V)=\det(H)\det(V)^2$ holds. At base two on these first two ordinates the positive semidefinite $H$ has strictly positive determinant, so the real linear map is injective and $\operatorname{rank}(V^\top H V)=\operatorname{rank}(V)$. This preserves the ranks of all $684$ flat triples and all $40980$ independent triples.

`MODEL` Alternatively, choose the positive primitive coordinates of each $v$ and encode the multiplicative address $(2^{v_1}3^{v_2}5^{v_3})^{i\gamma}$.

`CERT` On the very same two ordinates the flat triple $[1:1:1],[3:1:1],[5:2:2]$ then has Gram determinant $0.7496831\pm6\cdot10^{-8}$. Both observations give positive semidefinite Gram matrices. Their explicit maps determine which incidences survive. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7398737861)

<a id="mirror-arc-qomega-spectral-octant-holonomy"></a>

**How do a route clock and the transport angle respond to a spectrum of zeros?** `MODEL` In the [linear three-phase encoding](#mirror-arc-qomega-spectral-centroid-map), assume $H$ is positive definite for the spherical construction.

`ARGUED` For fixed $p$, since $b_T=N(T)/T\to\infty$, the Landau formula below gives $H\to I$ and hence positivity for all sufficiently large cutoffs.

`MODEL` Run its shorter great-circle arcs at unit speed on the unit sphere.

`ARGUED` From the first axis to the second, taking the detour through the third adds exactly $\ell=\arccos c_2$ to the travel time. Orient axes one, two and three positively. Closing the first-to-second-to-third route back to the first gives positive area; the detour followed by the inverse direct route gives the opposite sign. The positive area represents the parallel-transport angle modulo one turn and equals $\Omega=2\operatorname{atan2}(\sqrt{\det H},1+2c_1+c_2)$. Use all positive ordinates $0<\gamma\le T$, fix the prime $p$, and put $b_T=N(T)/T$ and $a=\log(p)/(2\pi)$. The fixed-base Landau formula gives $b_T c_j\to-a/p^{j/2}$. Near the orthogonal octant, $\Omega-\pi/2=-2c_1-c_2+O(\max_j|c_j|^2)$ and $\ell-\pi/2=-c_2+O(|c_2|^3)$, with $j=1,2$. The direct and detour times are $\arccos c_1$ and $\arccos c_1+\arccos c_2$. Subtracting their baselines $\pi/2,\pi$ and multiplying by $b_T$ gives respective limits $a/\sqrt p$ and $a(1/\sqrt p+1/p)$. Thus $b_T(\ell-\pi/2)\to a/p$ and $b_T(\Omega-\pi/2)\to a(2/\sqrt p+1/p)$. The ratio of the two corrections tends to $1+2\sqrt p$. The squared volume factor changes at second order, with $b_T^2(1-\det H)\to a^2(2/p+1/p^2)$.

`NUM` For $p=2$ and the first 100,000 positive ordinates, the observed correction ratio is about $4.040395$, compared with its limit of about $3.828427$. The timing uses the specified unit-speed convention. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7398737861)

<a id="mirror-arc-qomega-clock-transport-inverse"></a>

**Do a relative clock and a transport reading determine the cell metric?** `MODEL` In the [three-channel phase metric](#mirror-arc-qomega-spectral-centroid-map), write $a$ for the adjacent-axis dot product and $b$ for the end-to-end dot product. Assume positive definiteness.

`ARGUED` The detour adds $\ell=\arccos b$ to the direct unit-speed travel time. Orient the triangle positively in axis order and take its spherical area $\Omega\in(0,2\pi)$ as the representative of the oriented transport angle. Put $k=\cos(\ell/2)$ and $t=a/k$. The solid-angle formula gives $\cos(\Omega/2)=(k+t)/(1+kt)$. With $h=\cos(\Omega/2)$ the inverse is $a=k(h-k)/(1-kh)$ and $b=\cos\ell$, recovering every dot product. If the observer records only a tangent line, rotations differing by $\pi$ act identically.

`ARGUED` For $\ell=\pi/2$, the metrics $(a,b)=(0,0)$ and $(-2/3,0)$ have Gram determinants $1$ and $1/9$ and oriented turns $\pi/2$ and $3\pi/2$. They give the same final line for every unoriented starting tangent. A directed tangent or a separate measurement of the direct travel time distinguishes them.

`CERT` Both metrics have positive calibrations on actual base-two zero phases, using the first, second and sixth positive zeta zeros for the first metric and the first, second and fourth for the second metric. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7399233171)

<a id="mirror-arc-qomega-zero-phase-coherent-sampling"></a>

**How many real amplitudes can the positive-zero phases sample?** `MODEL` Give the detector a common phase reference and read both real and imaginary parts of the real-coefficient polynomial $P(z)=\sum_{j=0}^{d-1}v_j z^j$ at each $z=2^{i\gamma}$.

`ARGUED` For $d=2n$, fewer than $n$ positive ordinates provide fewer than $d$ real linear readings. If the $n$ phases are nonreal and have distinct real parts, zero readings force $P$ to vanish at all of them and their conjugates. Its degree is at most $2n-1$, so every coefficient vanishes.

`CERT` An interval check on the zero table shows that the first four positive ordinates distinguish any eight real amplitudes, and the first 32 distinguish any 64 real coefficients. Here each coefficient is an independent linear input.

`NUM` With exactly those 32 ordinates, the base-ten logarithm of the normalized 64-dimensional Gram determinant is about $-202.8340$.

`CERT` With the first 100,000, the off-diagonal absolute row sums are all below $0.468$, so every measured squared norm lies between $0.532$ and $1.468$ times its input value. These readings retain phase. An intensity-only detector can exhibit the eight-slot ambiguity on the entire circle. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7398737861)

<a id="mirror-arc-qomega-positive-zero-octant-rule"></a>

**Which positive zeros first allow the observer to restore three orthogonal phase axes?** `MODEL` At base two let $u_i=\cos(\gamma_i\log2)$, ordered by increasing positive zero ordinate. For real-coefficient inputs define $z_i=2^{i\gamma_i}$ and use the real inner product $\langle f,g\rangle=\operatorname{Re}\sum_i w_i f(z_i)\overline{g(z_i)}$. Equivalently, sample $z_i$ and $\overline{z_i}$ with weight $w_i/2$ each in the complex Gram matrix. Its $(j,k)$ entry for the power channels is $\sum_i w_i\cos((j-k)\gamma_i\log 2)$.

`ARGUED` For the channels $1,z,z^2$ to have Gram matrix exactly $I_3$, normalized nonnegative weights must satisfy $\sum_i w_i u_i=0$ and $\sum_i w_i u_i^2=1/2$. Choose ordinates $1,2,6$. On these three distinct nodes degree-two Lagrange interpolation gives $w_i=(1/2+u_ju_k)/[(u_i-u_j)(u_i-u_k)]$, where $j,k$ are the other two node indices.

`CERT` Interval arithmetic certifies that all three are positive, `NUM` approximately $0.31229,0.12252,0.56519$.

`ARGUED` Using the exact weights restores every dot product in the three-dimensional linear encoding, including the original octant edge lengths and quarter-turn holonomy.

`CERT` The first five nodes cannot do this. Their cosine range $[m,M]$ satisfies $-mM<0.055$, and every mean-zero distribution on that interval satisfies $\mathbb E u^2\le-mM$, below the required $1/2$. Thus the sixth ordinate gives the earliest prefix permitting this positive calibration. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7398737861)

<a id="mirror-arc-qomega-positive-eight-phase-rule"></a>

**Once eight coefficients can be identified, how soon can all their distances be recovered isometrically?** `MODEL` Fix base two, retain complex amplitude readings and use normalized nonnegative sampling weights. The coefficients are real. Compute their Gram matrix using the real part of the weighted inner product on the measured amplitudes, equivalently by assigning half of each weight to each member of the conjugate pair.

`ARGUED` For the channels $1,z,\ldots,z^7$ to have Gram matrix $I_8$, their first seven cosine moments must vanish; these conditions also suffice.

`CERT` The first feasible prefix of positive zeros ends at ordinate 18. Choose indices $1,2,3,4,6,7,8,18$ and solve the normalization and seven moment equations for the eight weights. Interval linear algebra verifies that every component of their unique solution is strictly positive. The first 17 nodes have a direct exclusion certificate. Form the cosine polynomial with coefficients $-43618,-39865,0,0,1330,19528,12005$ at harmonics one through seven. Its value exceeds $9999$ at all 17 samples, so any normalized nonnegative average is positive; seven vanishing cosine moments would instead give it zero average.

`ARGUED` In this observation model the first four positive ordinates identify every eight-dimensional input, and the eighteenth gives the first opportunity to preserve every input length exactly. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7398737861)

<a id="mirror-arc-qomega-positive-sixtyfour-rule"></a>

**Increase the input to 64 independent real amplitudes.** `MODEL` Encode channel $j$ by $z^j$, $0\le j<64$, and read complex amplitudes at conjugate zero phases. Assign half of a positive ordinate’s weight to each conjugate phase. The resulting Gram entry for channels $j,k$ is the weighted cosine moment of order $|j-k|$.

`CERT` At base two the first 32 positive ordinates identify every input. If one normalized nonnegative weight rule must preserve all input dot products exactly, the earliest available prefix ends at the 301st positive ordinate. For the upper bound, select 64 nodes in this prefix and solve for the cosine moments of orders zero through 63. An interval solve at the published ordinate errors certifies strictly positive weights. For the lower bound, the published integer coefficients give a cosine polynomial with zero constant term whose value exceeds 9985 on each of the first 300 nodes.

`ARGUED` Exact isometry would give zero for all 63 nonconstant cosine moments and hence zero mean for the polynomial, contradicting its pointwise positivity. This threshold concerns arbitrary inputs of 64 independent coefficients. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7398737861)

## Readouts of the six-block register

<a id="mirror-arc-qomega-six-block-records"></a>

**How many final register readings do 64 six-block paths produce?** `MODEL / ARGUED` Use the observer register of the [two-block order experiment](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-native-cut-order-bracket). Apply $F(p,q)=(q,p+q)$ after each block. The final update is common and invertible. On projective coordinates, blocks $A,B$ together with the update act by $FJ,F$, respectively. Since $JFJ^{-1}=-F^{-1}$, each word of length $n\ge1$ acts projectively by $F^kJ^e$. Write $a_i=1$ for $A$ and $a_i=0$ for $B$. Let $s_j=\sum_{i>j}a_i\bmod2$ for $0\le j\le n$ be the suffix parities. Then $e=s_0$ and $s_n=0$. Moving the quarter turns through the successive updates gives $k=n-2m$ where $m=s_1+\cdots+s_{n-1}$. Since $a_i=s_{i-1}\mathbin{\mathrm{xor}}s_i$, each pair $(m,e)$ represents exactly $\binom{n-1}{m}$ words.

All $2n$ endpoint rays are distinct for every nonzero rational input ray. For the same $e$, equality at different exponents would give a rational eigenline of a nonzero power of $F$. Its eigenvalues have distinct absolute values, and both eigenlines have irrational slopes. For different $e$, the exponents differ by an even integer. Equality would require a real eigenline of $F^{2j}J$, whose square equals $-I$.

At $n=6$ all 64 paths have 48 native edges and signed transport $H^6$. The register has 12 rational projective endpoints. A signed representative can acquire a word-dependent overall sign. For each parity the six projective multiplicities are $1,5,10,10,5,1$. Restricting to three $A$ blocks leaves 20 paths with the same nine right turns. Now $s_0=1,s_6=0$, and the suffix string has two runs of ones and two runs of zeros. For $m=1,2,3,4$, splitting the $m+1$ ones and $6-m$ zeros into two nonempty runs each gives $m(5-m)$ choices. The four multiplicities are $4,6,6,4$. Under the uniform prior on these 20 paths, a single final reading gives optimal success $4/20$ for guessing the entire word. The 64 paths here are six-letter words. A correspondence with the bilateral gates of §38.18 would require an explicit encoding.

<a id="mirror-arc-qomega-six-native-reading-cost"></a>

**How many join updates recover the order of six blocks from a single endpoint?** `MODEL / ARGUED / CERT` In the [six-block register](#mirror-arc-qomega-six-block-records), apply $F$ a positive integer number $c_j$ of times at join $j$, for $j=1,\dots,5$. Use the same schedule for every candidate path and read the register immediately after the last block. Put $C=\sum_jc_j$ and $M=\sum_jc_js_j$, where $s_j$ is the parity of the number of $A$ blocks after join $j$. The endpoint ray is $F^{C-2M}J^{s_0}[v]$. On a nonzero rational input, two endpoint rays agree exactly when $(M,s_0)$ agrees. The five suffix bits vary independently, so recovery of all 64 words requires 32 distinct subset sums at either parity. Those integer sums lie between $0$ and $C$, forcing at least 31 updates. The schedule $(1,2,4,8,16)$ attains 31.

If exactly three blocks are $A$, all native readings give 48 edges, signed transport $H^6$, and nine right turns. The minimum cost to distinguish all 20 routes falls to 26 updates. For example, $(1,2,4,12,7)$ gives the 20 distinct scores $2,4,5,6,7,8,10,12,13,14,15,16,17,18,19,20,22,23,24,25$. For a finite check of the lower bound, subtract one from each positive weight. Cost at most 25 corresponds to five nonnegative integers summing to at most 20, giving $\binom{25}{5}=53130$ schedules. List the 20 words with three $A$ blocks in lexicographic order and compute the scores from their suffix parities. Each schedule in the bounded search has a repeated score. The Lean kernel checked the exhaustion, its relation to the twenty scores, and the witness of cost 26. This cost counts updates to the observer register. [Score list and kernel replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7396754336)

<a id="mirror-arc-qomega-six-finite-resolution"></a>

**Can a finite register still distinguish the same paths?** `MODEL / ARGUED / CERT` Use the [six-block update schedules](#mirror-arc-qomega-six-native-reading-cost) and read a primitive integer endpoint projectively modulo $m$, up to multiplication by a unit. Two endpoint readings agree exactly when $m$ divides their determinant. Indeed, complete the first vector to an integral unimodular basis. The second coordinate of the other vector in this basis is the determinant. If this coordinate vanishes modulo $m$, primitivity makes the first coordinate invertible.

For preparation $v=(p,q)$ put $d=p^2+pq-q^2$. Two words of matching $A$-count parity and seam scores $M,M'$ have determinant of magnitude $|d|f_{2|M-M'|}$, with $f_k$ the Fibonacci numbers. This follows from $\det(v,F^kv)=d f_k$ and $\det F=-1$. On $Jv$ the defect changes only in sign. Put $u=m/\gcd(m,d)$. If $u=1$, all scores of that parity coincide. Otherwise let $z(u)$ be the smallest positive index with $u\mid f_z$. Since $F^k=f_kF+f_{k-1}I$, the zero residues occur precisely when $F^k$ is scalar modulo $u$. These indices are the multiples of $z(u)$. The reading therefore retains the score modulo $z(u)/\gcd(2,z(u))$.

| Candidate paths | Updates | Smallest integer modulus | Smallest prime |
| --- | ---: | ---: | ---: |
| 20 with nine right turns | 26 | 25, seed $(3,1)$ | 53, same seed |
| All 64 | 31 | 50, seed $(0,1)$ | 67, every primitive seed |

For the 20 paths, every modulus below 25 has score period below 20. Modulo 25 the scores of $(1,2,4,12,7)$ are all distinct. Among primes below 53 only 43 has a score period of at least 20. Its period is 22, and enumerating five weights in that cyclic group forces two scores to coincide. Modulo 53 the period is 27. For all 64 paths each parity needs 32 scores, beyond the period of every modulus below 50. Modulo 50 the seed $(0,1)$ and weights $1,2,4,8,16$ give 64 different endpoints. The projective line of a prime below 67 has at most 62 points. Modulo 67 the score period is 34 and $(F^{2j}J)^2=-I$. Since $-1$ is a nonsquare there, the two parities have disjoint rays. These minima concern one final projective reading with a chosen preparation. [Periods, enumeration and witnesses](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7396970189)

<a id="mirror-arc-qomega-six-prime-preparation-cost"></a>

**How much does changing the incident direction cost when identifying the same paths?** `MODEL / ARGUED` Take the $N=20$ nine-turn paths of the [finite-modulus experiment](#mirror-arc-qomega-six-finite-resolution), with equal path probabilities and the same five join weights $(1,2,4,12,7)$. For a fixed primitive preparation $v=(p,q)$, let $b_m(v)$ count the different projective endpoints modulo $m$. Each distinct reading permits one correct guess among its words, giving optimal error $1-b_m(v)/N$. Take $v_*=(0,1)$ as reference and set $b_1=1$. For a prime $\ell$ and $h=v_\ell(|p^2+pq-q^2|)$, every $j\ge1$ satisfies

$$
b_{\ell^j}(v)=b_{\ell^{\max(0,j-h)}}(v_*).
$$

This follows from the pairwise collision criterion. All determinants for these words of the same parity carry the same defect factor. For $j\le h$ the words fall in a single class. Above those $h$ levels the entire partition reproduces the successive reference partitions.

Choose the modulus independently with weight $\Lambda(m)e^{-m/X}$, where $\Lambda$ is the von Mangoldt function. The prime number theorem and partial summation give total weight asymptotic to $X$. The nonzero integer determinant of two different rational rays has finitely many divisors, so only finitely many moduli contribute to the error numerator. The optimal error $P_v(X)$ in this sampling protocol therefore satisfies

$$
\lim_{X\to\infty}XP_v(X)=K(v)
=\frac1N\sum_\ell\log\ell\sum_{j\ge1}\bigl(N-b_{\ell^j}(v)\bigr)
=K(v_*)+\frac{N-1}{N}\log|p^2+pq-q^2|.
$$

The last equality counts $h$ additional full-collision levels at each prime, each contributing $N-1$. For example, $K(0,1)\simeq47.84723987$ and $K(3,1)\simeq50.12524038$ differ by exactly $(19/20)\log11$. All unit-defect preparations minimize the error at each modulus and hence under every nonnegative weighting of the moduli. The logarithmic term measures a loss of route information due to the incident frame. [Counts and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7397086134)

<a id="mirror-arc-qomega-six-octant-cut"></a>

**Which bits survive when the observer splits a six-block path in half?** `MODEL / ARGUED` In the [six-block register](#mirror-arc-qomega-six-finite-resolution), prepare $(0,1)$ and apply $1,2,4,8,16$ updates at successive seams. Write the six chronological choices as $(x_1x_2x_3,y_1y_2y_3)$ and read the projective endpoint modulo seven. The recorded address is exactly

$$
(x_1,\ x_2,\ x_3\mathbin\oplus y_1\mathbin\oplus y_2\mathbin\oplus y_3).
$$

`CERT` Exhaust the 64 six-bit addresses for the stated seed and seam schedule. In binary order the eight three-bit readings correspond to slopes $\infty,0,2,3,6,1,5,4$. Indeed $F^8=-I\bmod7$, so the last two seams are scalar in the projective reading. The parity of the last three blocks decides whether to apply one extra quarter-turn. Evaluating the eight prefixes gives the listed slopes.

With a known prefix the eight suffixes split into two parity classes of four. With a known suffix the eight prefixes give distinct readings. Prepare an equal superposition of the eight alternatives, copy the terminal label into orthogonal records, and discard the records. Each class of size $k$ contributes one eigenvalue $k/8$. In the first cut the purity is $1/2$ and the best guessing probability is $1/4$. In the second they are $1/8$ and one. Both experiments use the same native loops and the same terminal instrument. Assigning the six chronological bits to two octant labels is a coding choice, and the readout depends on the stated seam operations. [Reproducible finite certificate](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7397220615)

<a id="mirror-arc-qomega-six-prime-smoothing-crossings"></a>

**In which direction does linear normalization bias the prime-weighted observation?** `MODEL / ARGUED` Take the twenty paths of the [nine-turn experiment](#mirror-arc-qomega-six-prime-preparation-cost) with seed $(3,1)$. Give modulus $m$ weight $\Lambda(m)g(m/X)$, with $g(t)=t^4e^{-t}/24$. Write $b_m$ for the number of distinguishable classes and set

$$
 A(X)=\sum_m(1-b_m/20)\Lambda(m)g(m/X),\qquad Z(X)=\sum_m\Lambda(m)g(m/X).
$$

Distinct rational rays can collide at only finitely many moduli, so the numerator is a finite sum. The exact error probability is $A/Z$. Replacing the normalizer with its prime-number-theorem main term gives $A/X$.

`CERT` Fix these twenty paths, the seed and the smoothing kernel. At $X=70,80,90$ the exact probability minus the linear estimate is approximately $+5.87\cdot10^{-9},-2.98\cdot10^{-9},+8.50\cdot10^{-10}$, respectively. Interval arithmetic sums the prime powers and bounds the omitted terms by a positive geometric tail. All three intervals exclude zero, so the bias changes sign at least once in each of $(70,80)$ and $(80,90)$.

The geometry determines which moduli can confuse two paths. The arithmetic assigns the weights. The Mellin inversion factor for $Z(X)$ is $-\Gamma(s+4)\zeta'(s)/(24\zeta(s))$. The book's frozen [critical-line theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) locates the poles corresponding to nontrivial zeros on $\operatorname{Re}s=1/2$. The interval computation determines the signs at these three finite scales. [Exact replay and tail bound](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7397309042)

## Prime powers in a common frame

<a id="mirror-arc-qomega-frame-prime-squares"></a>

**Does the first prime term see how a closed frame rotated?** Take $t_k=\operatorname{Tr}K^k=6/2^k+12/8^k$ and $r_k=\operatorname{Tr}P^k=1+2/4^k$ from the [closed-route average](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-closed-transport-spectrum). Define an arithmetic observation by assigning the same local factor $\det(I-p^{-s}K)^{-1}$ to every prime $p$. Their product on $\Re s>1$ defines $F_K$, and likewise $F_P$ for endpoint transfer. Comparing the three tangent components with three endpoint readings gives the trace-weight difference $d_k=t_k-3r_k=(6\,2^{-k}-3)r_k$ at each $p^k$. Thus $d_1=0$, $d_2=-27/16$, and every later weight is strictly negative. Put $\Delta\Psi(X)=\sum_{p^k\le X}d_k\log p$. The [classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) supplies the argument `hRH` to the [frozen Schoenfeld estimate](lean:D5/S3/Weil/Mertens/Cryptids/Schoenfeld.abs_psi_sub_self_le_seven_eighths_of_five_thousand_le) cited in Chapter 15. For real $y\ge5000$ it gives $|\psi(y)-y|\le(7/8)\sqrt y\log^2 y$. `ARGUED` Write $\theta(y)=\sum_{p\le y}\log p$. Subtract the prime powers with exponents $j\ge2$ from $\psi(y)$. Each exponent contributes at most $y^{1/j}\log y$ and there are at most $\log_2 y$ exponents, giving $\theta(y)=y+O(\sqrt y\log^2y)$. At $y=\sqrt X$ the squares contribute $-(27/16)\theta(\sqrt X)$ with error $O(X^{1/4}\log^2 X)$. The weights $d_k$ are uniformly bounded. Starting the same count at $k=3$ gives a tail of order $O(X^{1/3}\log^2 X)$, hence $\Delta\Psi(X)=-(27/16)\sqrt X+O(X^{1/3}\log^2 X)$. [Chapter 15 derivation](https://github.com/the-omega-institute/trureturing-books/blob/930e7c6b17b0fec7e57ce785a171b6decef2dbad/books/omega-unification/en/ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#L47)

One can check the cancellation at the zeros. Since $t_1=9/2$ and $t_2=27/16$, expanding the Euler-product logarithms gives

$$F_K^{32}=\zeta(s)^{144}\zeta(2s)^{-45}E_K(s),\qquad (F_K/F_P^3)^{32}=\zeta(2s)^{-27}E_\Delta(s).$$

Both remainder logarithms start at $p^{-3s}$ with bounded coefficients, so $E_K,E_\Delta$ are holomorphic and nonvanishing on $\Re s>1/3$. The frozen classical theorem puts the nontrivial zeros of $\zeta(2s)$ at real part $1/4$, so it is nonzero wherever finite on $\Re s>1/3$. Each nonreal classical zero of multiplicity $m$ thus has multiplicity $144m$ in the first continuation and cancels from the second. Since $\zeta(1/2)\ne0$, the simple pole of $\zeta(2s)$ at $s=1/2$ leaves a real zero of order $45$ in $F_K^{32}$ and of order $27$ in $(F_K/F_P^3)^{32}$. Using the same local transport operator at each prime is the chosen definition of this comparison. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7404367955)

<a id="mirror-arc-qomega-prime-cube-frame"></a>

**Can a frame observation vanish on both primes and their squares?** Use the preceding correspondence between gate lengths and prime powers. Let $P,K,Q$ transfer endpoint mass, spatial tangent vectors, and five-dimensional real symmetric traceless polarization tensors respectively. A closed rotation acts on the tensor by $X\mapsto R X R^\top$. Set $h_k=\operatorname{Tr}Q^k-\operatorname{Tr}K^k-2\operatorname{Tr}P^k$. On each closed route of rotation angle $\phi$, the difference of the three characters is $(1+2\cos\phi+2\cos2\phi)-(1+2\cos\phi)-2=-4\sin^2\phi$. A one- or two-beat return gives only the identity or a half-turn, so $h_1=h_2=0$. Three beats admit quarter-turns. Appending a stationary gate at the starting ray gives $h_k<0$ for every $k\ge3$.

On a three-beat closed route with $z=\operatorname{tr}R$, the difference equals $(z+1)(z-3)$. Sum this using the [one-gate versus two-gate frame census](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-full-frame), reversing the direct gate to close the third edge. The $22528$ returns at a fixed starting ray are counted with factor $12/64^3$ to include all twelve initial rays and the gate weights. This gives $h_3=-157/192$. The [classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) supplies `hRH` to the [frozen Schoenfeld estimate](lean:D5/S3/Weil/Mertens/Cryptids/Schoenfeld.abs_psi_sub_self_le_seven_eighths_of_five_thousand_le) cited in Chapter 15. For $y\ge5000$ it gives $|\psi(y)-y|\le(7/8)\sqrt y\log^2 y$. `ARGUED` Subtract the powers with exponents $j\ge2$ from $\psi(y)$. Their total is $O(\sqrt y\log^2y)$, so $\theta(y)=\sum_{p\le y}\log p=y+O(\sqrt y\log^2y)$. Take $y=X^{1/3}$. The cubes contribute $h_3\theta(X^{1/3})$ with error $O(X^{1/6}\log^2 X)$. The weights $h_k$ are uniformly bounded. Summing from $k=4$ with an upper bound of $X^{1/k}\log X$ per exponent gives a tail of order $O(X^{1/4}\log^2 X)$. Consequently $\sum_{p^k\le X}h_k\log p=-(157/192)X^{1/3}+O(X^{1/4}\log^2 X)$. The coefficient gets its sign from the geometry of the closed routes. [Chapter 15 derivation](https://github.com/the-omega-institute/trureturing-books/blob/930e7c6b17b0fec7e57ce785a171b6decef2dbad/books/omega-unification/en/ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#L47) [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7404542689)
