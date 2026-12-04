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

## Copy number and directional information

<a id="mirror-arc-qomega-bilateral-hopf-cuts"></a>

**What does it matter which octant label the observer already knows?** `MODEL / ARGUED` Prepare the projective quaternion $q=[1:2:3:4]$ in the bilateral gates of *Quantum Geometry* §38.18. Each label selects one of the eight rotors $u_\sigma=(1+\sigma_1 i+\sigma_2 j+\sigma_3 k)/2$. Read the oriented Hopf vector $g n\bar g/\|g\|^2$ of $g=u_\sigma q\bar u_\tau$ along the same unit pole $n$. At $n=i$, holding the left label fixed partitions the eight right labels into four pairs. Holding the right label fixed gives eight different outputs. Prepare the eight candidates with equal amplitudes, copy distinct outputs to orthogonal environment records, and discard the records. Each class of size $k$ leaves a square block with every entry $1/8$, whose sole nonzero eigenvalue is $k/8$. The two cuts therefore give purities $1/4$ and $1/8$. Eight of the 56 ordered off-diagonal entries survive the first cut and none survive the second. Mixing the recording channel with the identity at strength $\eta$ gives linear entropies $\tfrac34\eta(2-\eta)$ and $\tfrac78\eta(2-\eta)$, respectively.

Two addresses $g,h$ give the same reading precisely when $\bar h g$ commutes with $n$. All 64 output rotors are projectively distinct at this preparation. Each pair thus contributes one exceptional pole line $\mathbb R\,\operatorname{Im}(\bar h g)$.

`CERT` For this rational preparation, reducing integer coordinates for all 2016 address pairs gives 367 exceptional pole lines. On 272 of them the instrument distinguishes 60 outputs, on 88 it distinguishes 56, and on seven it distinguishes 32. Along $(1,1,0)$ every row and every column resolves its own eight addresses, yet eight pairs remain ambiguous when both labels are hidden. Along $(1,2,0)$ all 64 addresses are distinguishable in one reading. Their minimum squared chord distance on the unit sphere is $2/375$. Coupling such records to proper time or gravity requires a separate dynamical law. [Exact replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7397249297)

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
