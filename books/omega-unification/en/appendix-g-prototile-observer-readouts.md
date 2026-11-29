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
