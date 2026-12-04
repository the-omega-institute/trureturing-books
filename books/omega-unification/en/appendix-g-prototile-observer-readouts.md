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

## Successive measurements with unread outcomes

<a id="mirror-arc-qomega-simultaneous-cuts"></a>

**When can a single measurement reproduce two orthogonal cuts of the cell?** `MODEL / ARGUED` Use the [eight-slot density matrix](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-prototile-inherited-cut). Apply two ideal projective measurements in succession, discard both outcomes and allow no intervening evolution. Write their orthogonal projectors as $\{P_i\}$ and $\{Q_j\}$, with each family summing to the identity. A single unread projective measurement reproduces the final density matrix for **every input state** exactly when $P_iQ_j=Q_jP_i$ for all $i,j$. When this holds, the nonzero joint projectors $P_iQ_j$ are the ports of the single measurement. Substitution into $\mathcal D_P(X)=\sum_i P_iXP_i$ gives $\mathcal D_Q\mathcal D_P(X)=\sum_{i,j}(P_iQ_j)X(P_iQ_j)$.

For the converse, assume one measurement $\{E_k\}$ realizes the composite. Choose an orthonormal basis adapted to its ranges. The single measurement fixes $X=uu^\dagger$ for each basis vector $u$. In the Hilbert–Schmidt inner product, each of $\mathcal D_P$ and $\mathcal D_Q$ is an orthogonal projection onto the corresponding block-diagonal matrix space. Thus $\|X\|_2=\|\mathcal D_Q\mathcal D_P X\|_2\le\|\mathcal D_P X\|_2\le\|X\|_2$. An orthogonal projection preserves the norm of an input only if it fixes that input. Both measurements therefore fix $X$ individually. Each $u$ is a common eigenvector for all $P_i,Q_j$, which are diagonal in this basis. This criterion compares the entire density-matrix operation. Equality of a selected endpoint, tick count or directional reading requires agreement only on that observable.

<a id="mirror-arc-qomega-arc-purity-clock"></a>

**Can the two rational arc components predict a measurable purity loss?** `MODEL / ARGUED` Factor the eight slots into a two-slot system and a four-slot spectator held in a pure state. Start the two-slot system in $|0\rangle$. In each round perform an [unread measurement](#mirror-arc-qomega-simultaneous-cuts) in the coordinate basis, followed by one on the orthogonal rays $(1,\nu),(-\nu,1)$ for $0\le\nu\le1$. All projectors have rational entries at rational $\nu$. Write $c=(1-\nu^2)/(1+\nu^2)$ and $R=2\nu/(1+\nu^2)$. On the real Bloch plane, the two measurements project the vector onto $z$ and $b=(R,0,c)$, with $z\cdot b=c$. After the first round the vector is $cb$. Each additional round multiplies its coefficient by $c^2$. Thus for $m\ge1$,
$$\mathcal P_m=\tfrac12(1+c^{4m-2}),\qquad 1-\mathcal P_1=\tfrac12 R^2.$$
For $\nu=1/2$ we have $c=3/5$, $R=4/5$, and successive purities $17/25$ and $8177/15625$. The overlap of the first ports of the two bases is $\kappa=1/(1+\nu^2)$, so $c=2\kappa-1$. At the self-dual value $\kappa=1/2$ the two-slot state becomes maximally mixed in one round. The eight-slot purity is then $1/2$ because the spectator remains pure. This experiment reads the rational arc identity as the linear entropy $1-\operatorname{Tr}(\rho^2)$ of a specified instrument. Physical proper time would require an independent clock law and calibration.

<a id="mirror-arc-qomega-walsh-two-cuts"></a>

**Which two cuts bring every eight-slot input to purity $1/8$?** `MODEL / ARGUED / CERT` Apply the [unread projective measurements](#mirror-arc-qomega-simultaneous-cuts) in the three-bit coordinate basis $i$ and then the Walsh basis $j$, discarding both outcomes. Write $h_j(i)=(-1)^{i\cdot j}/\sqrt8$, with the binary dot product taken over the three bits. Every cross-basis overlap probability is $1/8$. For an input $\rho$ the first measurement leaves weights $\rho_{ii}$. Each Walsh port then receives $\sum_i\rho_{ii}/8=1/8$. The final state is $I_8/8$ and has purity $1/8$. For every pure input the linear entropy increases by $7/8$. Each Walsh projector has entries $\pm1/8$, so the entire calculation can use rational matrices. A single ideal unread projective measurement preserves any pure state supported in one of its ports, excluding this constant output on all inputs.

A separate experiment assigns a meaning to $64$. Record both port labels. The branch operators are $K_{ji}=\langle h_j|i\rangle\,|h_j\rangle\langle i|$. All $64$ are nonzero and mutually orthogonal in the Hilbert–Schmidt inner product. The channel therefore has Choi rank $64$, and every Kraus representation contains at least $64$ terms. The $8$ diagonal and $56$ ordered off-diagonal entries of a density matrix give a separate count. Identifying these measurement branches with the bilateral rotor gates of §38.18 would require a gate action realizing this channel. Finite integer sums verify the Walsh column inner products and the output coefficients for all eight coordinate inputs. [Eight-slot certificate and formalization request](https://github.com/the-omega-institute/trureturing-requests/issues/1389)

<a id="mirror-arc-qomega-partial-walsh-sectors"></a>

**How do the $56$ off-diagonal positions respond to partial measurements in two bases?** `MODEL / ARGUED` Let $D_Z,D_H$ denote the [coordinate and Walsh measurements](#mirror-arc-qomega-walsh-two-cuts). In either order their composition sends $T$ to $I_8\operatorname{Tr}(T)/8$. They commute as orthogonal projections on matrix space, even though individual port projectors have nonzero commutators. Write an input as the Hilbert–Schmidt orthogonal sum $\rho=I_8/8+Z+H+F$, where $Z=D_Z\rho-I_8/8$, $H=D_H\rho-I_8/8$ and $F$ is the residual. The four subspaces have complex dimensions $1,7,7,49$ in the full matrix space. The seven traceless Walsh-diagonal directions have zero coordinate diagonal. This divides the $56$ ordered off-diagonal positions into subspaces of dimensions $7$ and $49$ for this experiment. On real symmetric matrices the four real dimensions are $1,7,7,21$; fixing the trace removes one dimension.

Apply $(1-a)\mathrm{id}+aD_Z$ and $(1-b)\mathrm{id}+bD_H$ at strengths $a,b\in[0,1]$. The four amplitude factors are $1,1-b,1-a,(1-a)(1-b)$, respectively. The final purity is precisely

$$
\tfrac18+(1-b)^2\|Z\|_2^2+(1-a)^2\|H\|_2^2+(1-a)^2(1-b)^2\|F\|_2^2 .
$$

For a coordinate-basis pure state, all purity above the floor $1/8$ resides in $Z$. For a Walsh-basis pure state it resides in $H$. The same $8+56$ positions can therefore have different attenuation rates once the observer specifies the two bases.
