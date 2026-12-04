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
