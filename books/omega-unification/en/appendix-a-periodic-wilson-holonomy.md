# Determinant holonomy of the periodic-time Wilson reference

Use the four-dimensional mass-$-1$ Wilson reference of Chapter 7 with gauge group $S(U(3)\times U(2))$ and full one-generation matter space $W=E_5\oplus(\Lambda^2E_5)^*$. Each spatial direction and the time direction has two sites, with periodic spin conditions in all four directions. Set every time link to the identity. At every site take the three spatial links to be $U_i=\operatorname{diag}(C_i,V_i)$, where

$$
C_1=C_2=I_3,\quad C_3=e^{2\pi i/3}I_3,\qquad
V_i=a_iI+i\sqrt{1-a_i^2}\,\sigma_i,\qquad (a_1,a_2,a_3)=(a,a,w).
$$

Traverse counterclockwise the boundary of the square of half-width $1/8192$ centered at $(7/8,1/4)$ in the $(a,w)$ plane. The spatial links rotate about three distinct Pauli axes and produce static plaquette curvature. At the center the maximum weak plaquette deviation is $\max_{i<j}\|I-V_iV_jV_i^{-1}V_j^{-1}\|_{\rm op}=15/16$. [Chapter 7 reference kernel and Pauli plaquette formula](ch07-s02-lattice-weyl-and-taste-matching.md)

**How does winding enter parallel transport?** `ARGUED` The temporal momenta are $0,\pi$. In the two-spin identification of Chapter 7, set $E_+=\ker(i\gamma_5\gamma_t-I)$ and $B=(\gamma_5H_0)|_{E_+}$. On a gapped loop the unitary polar factor of $B$ given by $q=B(B^*B)^{-1/2}$ gives the positive frame $v\mapsto(v+\gamma_5qv)/\sqrt2$. In its determinant section the connection form is $\tfrac12\operatorname{tr}(q^*dq)$. Since $\det q=\det B/|\det B|$, parallel transport has holonomy $(-1)^{\operatorname{wind}\det B}$. The $\pi$ block satisfies $\operatorname{Re}B_\pi\ge I$. It contracts to the identity through invertible matrices and contributes holonomy $+1$.

**Which spatial block winds?** The spatial links are constant, so the blocks are indexed by three momentum signs $s_i=\pm1$. In the $(1,1,1)$ block of the uncolored weak doublet, put $b=\sqrt{1-a^2}$, $c=\sqrt{1-w^2}$ and $M=2-2a-w$. The two-spin matrix is

$$
B=M I+i[b(\sigma_1\otimes\sigma_1+\sigma_2\otimes\sigma_2)+c\sigma_3\otimes\sigma_3].
$$

The three Pauli tensor products commute and multiply to $-I$, so the four eigenvalues have imaginary parts $2b-c,c,c,-2b-c$. Only $M+i(2b-c)$ vanishes in the square. Its zero satisfies $w=2-2a$ and $4(1-a^2)=1-w^2$, with unique solution at the center. The real Jacobian of $(a,w)\mapsto(M,2b-c)$ there has determinant $-16\sqrt{15}/15$. For the specified traversal and Clifford convention this branch has winding $-1$.

Write $x=a-7/8,\ y=w-1/4$. The identities $8x=-(2b-c)(2b+c)-M(w+2-2a)$ and $y=-M-2x$ give $\max(|x|,|y|)\le(\sqrt{34}/4)|M+i(2b-c)|$, using $2b+c<3$ and $|w+2-2a|<1$ throughout the square. The singular value of this branch on the boundary is therefore at least $4/(8192\sqrt{34})$. For the other seven spatial signs the real part of the uncolored block at the center is at least $1/2$.

**The sign for a full generation.** In the three colored weak doublets of $(\Lambda^2E_5)^*$, pseudoreality of the weak representation gives the same two-spin expression with the third link multiplied by $e^{-2\pi i/3}$. `CERT` At the center, exact evaluation over all eight momentum signs gives minimum squared determinant $|\det B|^2$ equal to $211/4096$. The four-dimensional blocks have norm at most $5$, so their least singular value is at least $\sqrt{211/4096}/125$. Each weak link has derivative of norm $1/\sqrt{1-a_i^2}$ with respect to its parameter. The total variation of the three directional links from the center to any point of the square is less than $6/8192$. The colored blocks and the other uncolored blocks therefore stay gapped throughout the square. Weak singlets see commuting flat links with free gap at least one. All these invertible blocks have determinant winding zero.

The determinant winding of the full generation is odd and its Kato holonomy on the boundary is $-1$. The graph frame itself gives a unit determinant section, while parallel transport changes the phase on return to the base point. Three identical generations still have holonomy $-1$. [Exact spatial blocks, Jacobian and plaquette deviation](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7296215323)

## A criterion for fixed flat colour holonomies {#ou-flat-colour-holonomies}

Keep the mass-$-1$ Wilson reference and full generation above. Let each spatial period $N_j$ be at least two, allow any finite periodic spin time, and use periodic spin space, identity time links and zero hypercharge background. Fix flat colour links and allow arbitrary static weak links in the $SU(3)\times SU(2)$ subgroup. Simultaneously diagonalize the three commuting spatial colour holonomies at a base point. A gauge choice moves the flat colour data into three boundary characters, each specifying a phase around every spatial period. Their product is one. A jointly fixed nonzero vector exists exactly when one character is trivial.

**Why a trivial colour character suffices.** The multiset of colour characters is then $1,\chi,\bar\chi$. For a weak doublet, let $T_j$ be its unitary spatial shift including weak transport and boundary twist. The temporal zero-mode matrix is

$$
B(T)=2I-\sum_j\left[\frac{1-\sigma_j}{2}\otimes T_j+
  \frac{1+\sigma_j}{2}\otimes T_j^*\right].
$$

The spin matrix $J=i\sigma_2$ obeys $J\bar\sigma_jJ^{-1}=-\sigma_j$. Hence $J\overline{B(T)}J^{-1}=B(\bar T)^*$ on the two-spin factor and $\det B(T)=\det B(\bar T)$. Pseudoreality of the weak representation conjugates the complex-conjugated weak links back to the original ones. Thus the complex determinants of a weak doublet at twists $\chi,\bar\chi$ are equal, even for links varying from site to site. Write their common value as $d_\chi$ and the untwisted one as $d_1$. The uncoloured doublet and the three coloured doublets contribute $d_1^2d_\chi^2$. Weak singlets supply a fixed nonzero factor. On the gapped family, multiplying the determinant section of the graph frame by the inverse unit phase of $d_1d_\chi$ cancels its determinant connection. These determinants are invariant under static weak gauge transformations. The complementary time modes $p,-p$ have a parallel determinant volume, and when $p=\pi$ is present its accretive block has a principal logarithm. This constructs a parallel section on every gapped component.

**Why the condition is necessary.** Retain the constant weak links used for the square above and consider the center $(7/8,1/4)$ as a function of all continuous spatial Bloch momenta. Set $x_j=\cos p_j$, $y_j=\sin p_j$. The doublet matrix is

$$
 B=2I+\sum_j[-a_jx_jI+b_jy_j I\otimes\sigma_j+
 i\sigma_j\otimes(a_jy_j I+b_jx_j\sigma_j)],\qquad b_j=\sqrt{1-a_j^2}.
$$

Simultaneous Pauli conjugation on both factors negates any pair of $y_j$ in the determinant. Spin conjugation and weak pseudoreality give invariance under reversing all three. Hence the determinant is even in each momentum. The coefficients of $e^{ip_j}$ and $e^{-ip_j}$ in the matrix each have rank two. Multilinearity therefore bounds the positive and negative Laurent degrees in each phase by two. The even determinant is a polynomial of degree at most two in each $x_j$.

`CERT` The 27 triples in $\{-1,0,1\}^3$ determine that polynomial exactly. Substitute $x_j=1-2t_j$ and subdivide its quadratic Bernstein coefficient arrays on the unit cube. In each final cell either the real or the imaginary component has coefficients of one strict sign, except that the coefficient at the origin may vanish in the cell containing it. The resulting cover has one cell at depth two, five at depth three, one at depth four and two at depth five. The Bernstein basis is nonnegative and sums to one. Away from the exceptional vertex a strictly signed coefficient has positive weight, excluding every zero except $p=0$ modulo $2\pi$. At that momentum the center has the single crossing with Jacobian determinant $-16\sqrt{15}/15$ computed above. [Exact determinant interpolation and subdivision](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7296751863)

On a finite torus a doublet with boundary phases $\chi_j$ admits $p=0$ precisely if all three phases are one, since $e^{iN_jp_j}=\chi_j$. If no colour vector is fixed jointly, only the uncoloured doublet contains that momentum. Every other doublet block is invertible at the center. For a weak singlet the squared singular value of the free zero-time block is $1+2\sum_{i<j}(1-\cos p_i)(1-\cos p_j)\ge1$. Nonselfpaired time blocks have gap at least $|\sin p|$. There are finitely many blocks, so a small circle about the center stays gapped, with just one winding and full determinant holonomy $-1$. Its radius can depend on the box and the colour holonomies. This settles existence on every component of the fixed-flat-colour family as a single criterion. An interacting measure with mixed curvature requires additional input.

## One-axis flat hypercharge and colour {#ou-flat-hypercharge-wilson}

Use the mass-$-1$ static Wilson family on a $2\times2\times L$ spatial torus with $L\ge2$, periodic spin in space and time, any finite time period and identity time links. Fix flat colour and hypercharge with trivial holonomies in the first two directions. On the third cycle the defining colour and weak blocks of $E_5$ lift to $h^{-2}C$ and $h^3 V$, with $C\in SU(3)$, $V\in SU(2)$ and $|h|=1$. If $c_1,c_2,c_3$ are the eigenvalues of $C$, the doublet in $E_5$ and the three doublets in the dual colour–weak term of $(\Lambda^2E_5)^*$ have third-direction twists

$$
\mathcal D=\{h^3,\ h^{-1}\bar c_1,\ h^{-1}\bar c_2,\ h^{-1}\bar c_3\}.
$$

Changing the lift can multiply every doublet twist by the same weak-centre sign. This permutes the orbits under complex conjugation and preserves the parity of their multiplicities.

For arbitrary static weak links spin conjugation and weak pseudoreality give $\det B(d)=\det B(\bar d)$ for the temporal zero-mode block at twist $d$. If every conjugation orbit in $\mathcal D$ has even total multiplicity, the four determinants multiply to the square of a single-valued nonzero function on the gapped family. Its inverse unit phase cancels the graph-frame determinant connection. The weak singlets remain fixed. The nonselfpaired time momenta and the possible time momentum $\pi$ have trivial determinant holonomy. This gives a parallel unit section on each gapped component. [Conjugate twists of a weak doublet](appendix-a-periodic-wilson-holonomy.md#ou-flat-colour-holonomies)

Conversely, take a twist $d$ from an odd orbit. If $d$ is nonreal, select any $p$ satisfying $e^{iLp}=d$. For each copy of $d$ or $\bar d$ precisely one allowed momentum has cosine $\cos p$, since equal cosines require agreement up to sign modulo $2\pi$. No twist outside the orbit contains either momentum. For $d=\pm1$, multiply the weak links crossing a third-direction seam by the centre element $dI$. This shifts every doublet twist by $d$, bringing the selected real orbit to $+1$. Now select $p=0$, the sole momentum with cosine one. The seam leaves the weak singlets fixed.

Off the optional seam choose $V_j=a_jI+i\sqrt{1-a_j^2}\,\sigma_j$ with $(a_1,a_2,a_3)=(a,a,w)$. In the first two directions the phases $s_1,s_2$ are signs. Put $A=2-a(s_1+s_2)$, $c=\sqrt{1-w^2}$ and $x=\cos p'$ for a third-direction momentum $p'$. The spatial Bloch block commutes with $\sigma_3\otimes\sigma_3$. In its eigenspace $k=\pm1$, the block is

$$
(A-wx+ikcx)I+i\sqrt{1-a^2}(s_1-ks_2)\sigma_1
 +(c+ikw)\sin p'\,\sigma_3 .
$$

Its determinant is

$$
D_k=A^2+(1-a^2)(s_1-ks_2)^2-2A(w-ikc)x+(w-ikc)^2 .
$$

Near the crossing $c>0$. The imaginary part $2kc(Ax-w)$ vanishes only if $Ax=w$, where the real part becomes $A^2+(1-a^2)(s_1-ks_2)^2-1$. At $a=7/8$ this is zero only for $s_1=s_2=1,\ k=-1$. That block has $A=1/4$. Take $w=(\cos p)/4$ to isolate exactly the chosen cosine. At the crossing the real Jacobian determinant of $(\operatorname{Re}D_k,\operatorname{Im}D_k)$ in $(a,w)$ is $-16\sqrt{1-w^2}$. Each selected doublet contributes the same simple winding around a sufficiently small circle. The finitely many remaining blocks are invertible throughout its disk. On its gapped boundary the full generation therefore has determinant holonomy $-1$, which obstructs a parallel section on that component.

For pure hypercharge $C=I$, the twists are one copy of $h^3$ and three of $h^{-1}$. The orbit counts are even precisely if $h^3=h^{-1}$ or $h^3=h$. Their union is $h^4=1$. For example $h=i$ gives four copies of $-i$. At $h=e^{2\pi i/3}$ the real phase $+1$ occurs once and the nonreal orbit occurs three times, so there is a gapped weak loop of sign $-1$. The construction allows arbitrary static weak plaquettes. [Momentum selection and exact crossing Jacobian](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7297150591)

## A parallel phase for weak links with small plaquette defects {#ou-small-weak-parallel}

Keep the same finite, mass-$-1$ Wilson reference for $W=E_5\oplus(\Lambda^2E_5)^*$. Take periodic spin in space and time, identity time links, static spatial weak links and flat commuting spatial colour and hypercharge holonomies. All three spatial periods and the time period can vary between choices of lattice. The following bound holds at every volume. For a weak doublet, let $T_i$ be its unitary covariant shifts including scalar boundary twists. On the temporal zero mode the graph block is

$$
 B=-I+\sum_i A_i+i\sum_i\sigma_i S_i,\qquad
 A_i=I-(T_i+T_i^*)/2,\quad S_i=(T_i-T_i^*)/(2i).
$$

Write $\epsilon=\max_{i<j,x}\|I-P_{ij}(V;x)\|$. Shifts on distinct axes commute up to an operator of norm at most $\epsilon$, for either orientation on each axis, since their commutator differs from a plaquette defect by unitary factors. A flat scalar twist preserves the estimate.

On squaring the block, the terms from each individual axis simplify by $A_i^2+S_i^2=2A_i$. For each pair let $F_i=I-T_i$. The product $A_iA_j=F_i^*A_jF_i/2+F_i^*[F_i,A_j]/2$ is a positive term plus an error of norm at most $\epsilon$. Hence $A_iA_j+A_jA_i\ge-2\epsilon I$. The remaining three terms for this pair contain $[S_i,S_j],[A_i,S_j],[A_j,S_i]$, each with norm at most $\epsilon$. Summing the three spatial pairs gives $B^*B\ge(1-15\epsilon)I$. In particular $\epsilon<1/15$ suffices for an open gap at every twist.

The phase construction only needs this last property. For each allowed weak configuration $V$ and spatial twist $\chi\in(S^1)^3$ put $d_V(\chi)=\det B(V,\chi)$. Spin conjugation and weak pseudoreality give $d_V(\chi)=d_V(\chi^{-1})$. Inversion reverses each fundamental cycle of the twist torus while leaving its determinant image unchanged, so its winding number is zero. The nonvanishing ratio $d_V(\chi)/d_V(1)$ therefore has a unique logarithm $L_V(\chi)$ with $L_V(1)=0$. Integration of the logarithmic derivative from the identity to the twist gives this logarithm independently of the path and smoothly along smooth weak-field families.

Let $h$ be the three-direction hypercharge character and $c_1,c_2,c_3$ the simultaneous colour eigencharacters. The four weak doublets have the unordered multiset $\mathcal D=\{h^3,h^{-1}\bar c_1,h^{-1}\bar c_2,h^{-1}\bar c_3\}$. Their joint determinant has the nonvanishing square root

$$
 R(V,\mathcal D)=d_V(1)^2\exp\!\left(\tfrac12\sum_{\chi\in\mathcal D} L_V(\chi)\right).
$$

This symmetric expression is single-valued through colour eigenvalue crossings. Its square is a smooth nonzero determinant, which gives local smoothness even at a crossing. Spatial gauge conjugation preserves the determinants and the normalized logarithm. A change of product-group lift by a weak central sign character $\eta$ replaces $d_V(\chi)$ by $d_V(\eta\chi)$ and $\mathcal D$ by $\eta\mathcal D$. The new logarithm at a twist is $L_V(\eta\chi)-L_V(\eta)$. The four subtractions in the sum cancel the change of the prefactor, so the same square root descends through the lift.

In the graph frame the determinant connection is $i\,d\arg\det B/2$. Multiplication of the four-doublet reference volume by $\bar R/|R|$ cancels it. Each weak singlet has positive real zero-mode determinant with free momentum factors $(2-\sum_i\cos p_i)^2+\sum_i\sin^2p_i\ge1$. The nonselfpaired time modes have complementary determinant volumes, and the time mode $\pi$, when present, has a strictly accretive block with a principal logarithm. Since $\det W(g)=1$, the full reference volume also respects spatial gauge transformations. This constructs the parallel section on each component while the weak links and all spectator holonomies vary. This parallel section is defined on static backgrounds. The [plaquette-frame chart](ch07-s02-lattice-weyl-and-taste-matching.md#ou-plaquette-frame-local-current) gives a volume-uniform local measure on a restricted full-dimensional domain with mixed time–space curvature.

For a curved example, take the constant weak links $(60+11\mathbf i)/61,(60+11\mathbf j)/61,(60+11\mathbf k)/61$. The three integer quaternion numerators have squared norm $60^2+11^2=61^2$. Their cyclic additive commutators are $242\mathbf k,242\mathbf i,242\mathbf j$, in that order. After division by $61^2$ each commutator has norm $242/3721$, equal to the corresponding plaquette defect since they differ by unitary factors. The general gap estimate above gives the squared-gap lower bound $(61^2-15\cdot242)/61^2=91/3721$ for every twist. [Quaternion identities and the determinant-phase derivation](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7297567248)

## Static spatial curvature and magnetic flux {#ou-static-flux-phase}

Use the mass-$-1$ Wilson reference for the same generation, periodic spin in space and time, identity time links and static spatial links. All three spatial periods are at least two. In a product-group lift the defining blocks are $h^{-2}C,h^3V$ for colour, weak and hypercharge links $C,V,h$. Let $\delta$ be the largest absolute principal hypercharge plaquette angle and $\epsilon_C,\epsilon_V$ the maximum non-Abelian plaquette defects in operator norm. Each row gives a global Kato-parallel unit determinant section on every connected component if $e<1/15$. The zero-mode squared gap stays at least $1-15e$ throughout the construction.

| Spatial field | Hypercharge flux through the spatial two-cycles | Sufficient defect bound |
| --- | --- | --- |
| Curved colour and hypercharge, flat weak links | Zero on all cycles | $e=\max(\epsilon_C+4\delta,6\delta)$ |
| Curved weak and hypercharge links, flat colour | Zero on all cycles | $e=\max(\epsilon_V+3\delta,6\delta)$ |
| Pure hypercharge | Arbitrary admitted flux | $e=6\delta$ |

First consider a curved colour field with flat weak and hypercharge spectators. If $h$ denotes the hypercharge character and the two weak eigencharacters are $v,v^{-1}$, spin conjugation gives $\det B(\bar C,z)=d_C(z^{-1})$, where $d_C(z)=\det B(C,z)$ for $z\in(S^1)^3$. The triplet in the defining representation, the dual colour exterior square and the two mixed duals contribute the four twists $\mathcal Z=\{h^{-2},h^4,hv,hv^{-1}\}$. The colour singlets have positive real free determinants. The gap holds for the triplets at every scalar boundary twist. Write $n\in\mathbb Z^3$ for the winding vector of $d_C$ on the twist torus and $z^n=\prod_j z_j^{n_j}$. This vector is locally constant as the colour links vary. The ratio inside the logarithm below has zero winding on each generator. Integration of its logarithmic derivative from the identity gives the continuous normalized logarithm and the square root of the triplet product

$$
 L_C(z)=\log\!\frac{d_C(z)}{d_C(1)z^n},\quad L_C(1)=0,\qquad
 R_C=d_C(1)^2h^{2n}\exp\!\left(\tfrac12\sum_{z\in\mathcal Z}L_C(z)\right).
$$

Indeed the four characters multiply to $h^4$. Their unordered product is invariant under weak eigenvalue exchange. A change of flat lift by a sixth-root character $\omega$ sends $(h,C,V)$ to $(\omega h,\omega^2 C,\omega^{-3}V)$. The twist list becomes $\omega^{-2}\mathcal Z$, the new logarithm is $L_C(\omega^2z)-L_C(\omega^2)$, and the remaining multiplier is $\omega^{6n}=1$. Thus the endpoint square root is gauge invariant. For curved weak links with flat spectators use the four-doublet square root from the preceding section.

For curved hypercharge, let $F$ be its real two-cochain of principal plaquette angles. The product around a cube is one. Its six oriented angles have sum of absolute values at most $6\delta<2\pi$, so $dF=0$ as a real cochain. Write $2\pi m_{ij}$ for the periods on coordinate two-tori and $b_{ij}=2\pi m_{ij}/(L_iL_j)$ for the corresponding constant flux density. On a periodic rectangular lattice $F-b$ has zero periods and is exact. Apply a fixed real linear right inverse of the coboundary on its image to obtain a one-cochain $A$ with $dA=F-b$. The links $h_s=h\exp(-isA)$ then have plaquette angles $(1-s)F+sb$ for $0\le s\le1$. These angles stay within $[-\delta,\delta]$, and the deformation commutes with gauge transformations. In zero flux it ends at flat hypercharge. In a block of central charge $q$, the tensor-product plaquette defect is bounded by the nonflat non-Abelian defect plus $|q|\delta$. The largest absolute triplet, doublet and singlet charges are four, three and six, respectively. The three-spatial-pair gap estimate gives the bounds in the table.

When only hypercharge is present, fix a periodic representative $h^m$ of the constant flux density in each admitted sector. The ratio of an endpoint to this representative is flat. Its three holonomies $z$ parametrize the endpoints modulo gauge. Write $d_q(\xi)$ for the charge-$q$ determinant of $(h^m)^q$ at twist $\xi$. It stays nonzero for all twists by the same gap estimate. The determinant at the endpoint and its winding vector on the torus are

$$
 D(1)=\prod_q d_q(z^q)^{M_q},\qquad
 w=\sum_q M_q q\,w_q,\qquad (q,M_q)=(-2,3),(3,2),(4,3),(-1,6),(-6,1),
$$

where $w_q$ is the winding vector of $d_q$. Each charge times its multiplicity is even, so every component of the total winding is even. The endpoint determinant has a global square root, fixed by either choice at a base point in that flux sector.

In all three cases let $D(s)$ be the full temporal zero-mode determinant along the deformation. Multiply the endpoint square root by $\exp(\tfrac12\int_1^0 D'(s)/D(s)\,ds)$ to transport it back to the original field. Its inverse unit phase cancels the graph-frame determinant connection. Time momenta away from zero have the complementary or principal-logarithm phases used above. This construction also applies along loops on which the non-Abelian field varies.

A pure hypercharge field with one flux unit on a $24\times24\times L$ box can have $\delta=2\pi/576$. Its squared gap exceeds $1/56$. For a zero-flux example take the three rational weak rotors of the preceding section, or embed them in a two-dimensional colour block. With an even first period let just the second hypercharge link carry the phase $z^{(-1)^{x_1}}$, where $z=(1+i/10000)/(1-i/10000)$. Its alternating plaquettes have zero flux and $\delta<1/2500$. The respective squared gaps exceed $12011/1860500$ for curved weak links and $212/465125$ for curved colour links. For simultaneously curved colour and weak fields the Pfaffian construction below uses a colour reduction. These winding and gap bounds concern time-independent backgrounds. [Charge multiplicities, magnetic flux and exact finite-box gap bounds](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7297669557)

## Finite magnetic winding and the Cartan determinant {#ou-finite-cartan-winding}

Take a finite periodic spatial rectangle with periods $L_j\ge2$ and a scalar channel of the static mass-$-1$ Wilson block. The positive boundary holonomy in direction $j$ is $z_j=e^{i\theta_j}$. Use forward shifts with $T_aT_b=e^{iF_{ab}}T_bT_a$ for uniform curvature. Let $m=(m_{23},m_{31},m_{12})$ record the oriented fluxes through the three coordinate two-tori. If every principal angle satisfies $|F_{ab}|<2\arcsin(1/30)$, the zero-mode determinant winds by the transverse component $m_j$ as $\theta_j$ increases by one turn in direction $j$. The real-cochain deformation in the preceding section preserves the bounds and reduces the calculation to the constant turns $t_{ab}=m_{ab}/(L_aL_b)$. The three-pair Wilson estimate keeps the gap open at every twist.

To compute the scalar winding for oblique flux, allow all real constant turns $t=(t_{23},t_{31},t_{12})$ in the open admissible cube and use magnetic shifts on $\ell^2(\mathbb Z^3)$. Let $\mathcal T_t$ take the coefficient of zero displacement and the ordinary trace over both spin states. Let $\partial_j$ differentiate the phase of the forward shift $T_j$ at zero. Define

$$
 J_j(t)=\mathcal T_t(B^{-1}\partial_jB)/i .
$$

On a finite torus distribute a holonomy angle uniformly, with a phase $e^{i\theta_j/L_j}$ per forward shift. The normalized spatial trace keeps only words displaced by multiples of the periods. Averaging the three twists removes every nonzero multiple. A closed word has the same magnetic area phase at every site, including across a seam. Polynomial approximation extends this trace identity to the logarithmic derivative. The finite determinant winding is constant in the other two twists and equals $(L_1L_2L_3/L_j)J_j(t)$. A periodic cubic box of side $M$ realizes every admissible triple $t\in M^{-2}\mathbb Z^3$ by multiplying three single-plane uniform flux fields. Thus $J_j(t)\in M^{-2}\mathbb Z$ on each of these meshes.

The density is affine in the turns. Indeed $\|B\|\le5$ since the scalar block is two minus three directional unitaries. The Wilson-square estimate gives a positive lower bound on every compact admissible subcube, also for the adjoint by reversing the spin term. Truncating the series

$$
 B^{-1}=\frac1{25}\sum_{n\ge0}(I-B^*B/25)^n B^*
$$

after $N$ terms gives a uniform density error $O(r^N)$ there for some $r<1$. The truncation is a trigonometric polynomial in the turns of degree $O(N^2)$ in each variable, since its closed words have length $O(N)$ and signed area $O(N^2)$. Its global supremum is $O(N+1)$ using $\|I-B^*B/25\|\le1$ at all fluxes. Bounding Fourier coefficients by this supremum gives a polynomial bound on all pure and mixed second derivatives. Take $N$ a sufficiently large multiple of $\log M$. Each pure or mixed second difference on the mesh is then $O(r^N)+M^{-4}\operatorname{poly}(\log M)=o(M^{-2})$. Each is a multiple of $M^{-2}$ and hence vanishes. First differences are constant on each interior rectangular grid. Successive sufficiently fine nested dyadic grids agree at four affinely independent shared points, and continuity extends their common affine law throughout the cube. Integer first-difference quotients give integer slopes. Cyclic permutations and reversal of any two axes preserve the spin representation and force $J(t)=\beta(t_{23},t_{31},t_{12})$.

To fix the sign, put one unit of flux through a $10\times10$ cross section, so $2\sin(\pi/100)<1/15$. The primitive order-100 commutation phase gives a single 100-dimensional clock and shift pair. Its scalar phases can be varied as torons without closing the gap. Writing $C_j=(T_j+T_j^*)/2$ and $S_j=(T_j-T_j^*)/(2i)$, the third-direction momentum $p$ gives

$$
 \sigma_z B(p)=H(\cos p)+i\sin p,\qquad
 H(s)=\sigma_z(2-C_x-C_y-s+i\sigma_x S_x+i\sigma_y S_y).
$$

`CERT` On the first half-turn each eigenvalue lies in the upper half-plane, and the second half reverses the conjugate path. The allowed third momenta tile one full turn. The winding is $n_-(H(-1))-n_-(H(1))=100-99=1$, so $\beta=1$. The inertia calculation rounds the sine and cosine entries to multiples of $1/64$, perturbing the norm by less than $1.002/64$. At the positive mass argument the squared gap is at least $1-10\sin(\pi/100)$, and at the negative mass argument the unmultiplied block has Hermitian part at least one. The integer characteristic polynomials of the rounded symmetric matrices therefore certify the two inertias by counting real roots with their signs. [Magnetic interpolation, integer matrices and weight calculation](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7297733764)

Now take five diagonal spatial fields with product one in the maximal torus of $S(U(3)\times U(2))$. Require the same strict bound on the fundamental weights and on the dual exterior-square weights. If $m^a$ and $z_a$ are the five flux vectors and their three-component torons relative to uniform representatives, then $\sum_a m^a=0$ and $\prod_a z_a=1$. The small fundamental angles sum to zero as real numbers and their pair sums lie in the principal interval. Choosing representatives multiplicatively in the flux and applying the same linear cochain map to all five fields preserves the product and the angle bound of every weight. At uniform curvature the scalar determinant can now be written as $d_m(1)z^m\exp L_m(z)$, with $L_m(1)=0$ the normalized logarithm after removing the winding monomial. For the weights $\lambda=e_a,-e_a-e_b$ with $a<b$ in the second family, the Gram sum is $\sum_\lambda\lambda_a\lambda_b=4\delta_{ab}+1$. Thus the full monomial is $\prod_a z_a^{4m^a}$. A closed toron path with winding vectors $n^a$ has determinant winding $4\sum_a n^a\cdot m^a$.

A square root uses $\prod_a z_a^{2m^a}$, one square-root choice for each constant $d_m(1)$, and half the sum of the normalized weight logarithms. This expression respects Weyl permutations. The half logarithmic derivative along the inverse cochain deformation gives the square root for every admissible spatial distribution in this sector. Its inverse unit phase gives the periodic-time Kato-parallel section for the Cartan fields and their spatial gauge equivalents. The Cartan construction uses five diagonal fields.

## A Pfaffian for independently curved colour and weak fields {#ou-curved-colour-weak-pfaffian}

Keep the finite static mass-$-1$ Wilson reference, periodic spin and identity time links. Set hypercharge to one and embed $K=SU(2)_c\times SU(2)_w$ by sending the two doublet matrices $C,V$ to $\operatorname{diag}(C,1,V)$. Both links may vary independently on every spatial edge. For $E_5=C\oplus\mathbf1\oplus V$, the exterior-square terms are two singlets, one copy of each doublet and their tensor product. Both doublets are self-dual. The full matter representation therefore splits as

$$
 W|_K=(E_5\oplus(\Lambda^2E_5)^*)|_K
 \simeq 2C\oplus2V\oplus(C\otimes V)\oplus3\mathbf1 .
$$

Each doublet has a commuting antilinear isometry $J$ with $J^2=-I$. On two copies the map $(x,y)\mapsto(Jy,-Jx)$ squares to the identity. On the tensor product use $J_C\otimes J_V$, whose square is also the identity. Together with complex conjugation on the singlets, these maps give one field-independent real structure on the full generation. In an orthonormal real basis the links, site gauge transformations and covariant spatial shifts $T_j$ are real orthogonal matrices.

In the two-spin coordinates of the temporal zero mode, write

$$
 B=2I-\tfrac12\sum_{j=1}^3\big[(I-\sigma_j)\otimes T_j+(I+\sigma_j)\otimes T_j^*\big],
 \qquad S=i\sigma_2\otimes I .
$$

Using $T_j^T=T_j^*$ and $(i\sigma_2)\sigma_j^T(i\sigma_2)^{-1}=-\sigma_j$ gives $B^T=S^{-1}BS$. Since $S^T=-S$ and $\det S=1$, the matrix $S^{-1}B$ is skew-symmetric and $R=\operatorname{Pf}(S^{-1}B)$ satisfies $R^2=\det B$. Under a site gauge transformation $g$, the skew matrix transforms by congruence with $I_2\otimes g$. Its determinant factor in the Pfaffian is $(\det g)^2=1$. Thus this polynomial square root is gauge invariant. On every gapped component $R$ is nonzero. Multiplication of the graph determinant volume by $\bar R/|R|$ cancels its connection $i\,d\arg\det B/2$. The complementary determinant volumes pair the nonselfpaired time modes, and the principal logarithm of the accretive block supplies the phase at $\pi$ when it occurs. The resulting full section is gauge equivariant and Kato parallel. The same construction transports to a family equipped with a continuously chosen spatially covariantly constant colour unit vector. Adapted site frames differ by transformations of the reduced group. The unrestricted colour fundamental has complex type. This construction assumes that the spatial fields are independent of physical time.

An explicit gapped field has noncommuting cycle holonomies in both factors. Give each spatial axis two sites. On axis $j$ choose the constant doublet links $C_j=(60I+11i\sigma_j)/61$ and $V_j=(39999I+400i\sigma_j)/40001$. For either doublet the first two squared links are the two cycle holonomies. Their additive commutator is invertible, so they have no common complex eigenline. The commutant of the three matrices $C_j\otimes V_j$ has complex dimension one. For links $(aI+ib\sigma_j)/d$ with $a^2+b^2=d^2$, the Pauli relations give plaquette defect $2b^2/d^2$ on each pair of axes. In the tensor product a unitary product inequality bounds the defect by the sum of the two defects. Thus every matter channel satisfies

$$
 \epsilon\le\frac{242}{3721}+\frac{320000}{1600080001}<\frac1{15},
 \qquad B^*B\ge(1-15\epsilon)I .
$$

The strict bound certifies a gapped neighbourhood in which the two fields may vary independently. The Pfaffian formula itself applies at every gapped field of the reduced group. [Exact link matrices, mixed commutant and Pfaffian calculation](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7298641878)

### The spin-one colour representation has an odd loop {#ou-spin-one-colour-obstruction}

The finite-dimensional irreducible representations of $SU(2)$ have dimensions $n+1$ for $n\ge0$, one in each dimension. Complete reducibility leaves exactly two nontrivial unitary conjugacy classes of homomorphisms $SU(2)\to SU(3)$. The doublet plus a singlet gives the Pfaffian above. The irreducible spin-one triplet $C$ has image $SO(3)$. In this case $E_5=C\oplus V$ and $W\simeq 2C\oplus\mathbf1\oplus V\oplus(C\otimes V)$, with one uncolored weak doublet $V$.

Take the same two-site spatial cycles. Let $U_j$ denote the link in a given channel. Use constant colour rotations about the three respective coordinate axes by the angle $\theta$ satisfying $\cos\theta=-7/25$ and $\sin\theta=24/25$. Vary the weak links $v_j=a_jI+i\sqrt{1-a_j^2}\,\sigma_j$ with $(a_1,a_2,a_3)=(a,a,w)$. At $(a,w)=(7/8,1/4)$ one eigenvalue of the zero-momentum uncolored weak block vanishes. Its expression and its real Jacobian determinant at the crossing are

$$
 \lambda=2-2a-w+i(2\sqrt{1-a^2}-\sqrt{1-w^2}),\qquad
 \det D(\Re\lambda,\Im\lambda)=-16\sqrt{15}/15 .
$$

`CERT` The other three eigenvalues are nonzero there, as the Pauli diagonalization at the start of this appendix shows. For each momentum $s\in\{1,-1\}^3$, the zero-mode block is obtained by replacing $T_j$ by $s_jU_j$ in the formula for $B$. At the crossing all its entries lie in $\mathbb Z[1/10,i,\sqrt{15}]$. Form the adjoints in that ring, then reduce modulo $61$ by sending $i\mapsto11$ and $\sqrt{15}\mapsto25$. In lexicographic order with the positive sign first, the eight pure-colour determinants reduce to $(39,36,36,14,36,14,14,4)$, the mixed determinants to $(11,48,2,20,2,20,6,9)$, and the uncolored weak determinants to $(0,24,4,23,4,23,60,37)$. Nonzero residues certify nonzero complex determinants. The neutral channel has the free gap. For the three squared colour links, the equations defining their joint commutant have rank eight modulo the same prime. The complex kernel therefore consists precisely of scalars, so the unitary cycle holonomies act irreducibly. On a sufficiently small weak-field circle about the crossing every block stays invertible. Only the simple weak eigenvalue winds. The temporal zero mode contributes holonomy $-1$ and all other temporal factors contribute $+1$.

To approach zero colour curvature, set $t=\tan(\theta/2)$. At the weak crossing, all colour and mixed determinants and a nonzero commutant minor of order eight are rational functions of $t$, with denominators given by constants times powers of $1+t^2$. Their product is nonzero at $t=4/3$, so it has only finitely many real zeros. For every sufficiently small $t>0$ the colour holonomies are still irreducible and a sufficiently small weak circle still has odd winding. The colour links approach the identity and rotations about distinct axes continue to fail to commute, giving arbitrarily small nonzero colour curvature. The circle radius may shrink with $t$. The weak plaquettes near this crossing have large defects. When every spatial plaquette defect in $W$ is strictly below $1/15$, the final section gives a parallel phase on each static component, including fields with simultaneous colour, weak and hypercharge curvature. How far this general phase construction extends to larger spatial defects remains open. [Index on the static small-plaquette domain](#ou-bare-static-wilson-index) [Exact momentum determinants and holonomy commutant](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7298781771)

## Real representations, Cartan charges and the Wilson determinant {#ou-kramers-cartan-wilson}

`ARGUED` **A parallel volume with time-dependent colour and weak fields.** Fix the $2+1$ embedding $SU(2)_C\subset SU(3)$, let $SU(2)_V$ act on the weak doublet, and set hypercharge to one on every link. Allow the two gauge fields to vary independently in all four spacetime directions. On every gapped component of the mass-$-1$ Wilson reference, with common real spin boundary signs, the positive determinant line of one generation has a gauge-equivariant Kato-parallel unit volume. Gauge identifications here act in the fixed reduced group.

Indeed $E=C\oplus\mathbf1\oplus V$ for defining doublets $C,V$, and restriction of $W=E\oplus(\Lambda^2E)^*$ gives

$$
 W=C^{\oplus2}\oplus V^{\oplus2}\oplus(C\otimes V)\oplus\mathbf1^{\oplus3}.
$$

Each doublet has an invariant antiunitary $j$ of square $-I$. The map $(x,y)\mapsto(jy,-jx)$ on a doubled pair and $j_C\otimes j_V$ on the tensor product have square $I$. Together with conjugation on the singlets they make the represented links real in a fixed orthonormal basis. Use $\gamma_{0,1,2}=\sigma_x\otimes(\sigma_x,\sigma_y,\sigma_z)$, $\gamma_3=\sigma_y\otimes I$ and $\gamma_5=\sigma_z\otimes I$. On spin, site and matter space put $J=(\gamma_1\gamma_3\otimes I)K$ with $K$ conjugation. The two imaginary gamma matrices are $\gamma_1,\gamma_3$. Their product is real, squares to $-I$ and reverses both by conjugation. Thus $J^2=-I$ and $J$ commutes with the gamma matrices, the real shifts, the Hermitian Wilson operator and its positive projector $P$.

A local orthonormal frame ordered as $e_1,Je_1,\ldots,e_m,Je_m$ has a well-defined unit determinant volume since its frame changes lie in the compact symplectic group. Kato transport generated by $[\dot P,P]$ and site gauge transformations both commute with $J$ and preserve this volume. For an example with two independent mixed curvatures, use even periodic time. On even slices put the colour link $e^{ia\sigma_x}$ on spatial axis $0$ and the weak link $e^{ib\sigma_y}$ on axis $1$, taking all remaining links to be identities. At the boundary between even and odd slices, both time–space plaquettes have nonidentity holonomy at small nonzero $a,b$. Each changed direction contributes at most its angle magnitude to the Wilson norm change, by the orthogonal forward and backward spin projections. The gap is at least $1-|a|-|b|$ since the free gap is at least one. [Real structure and time-dependent fields](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7300028835)

`ARGUED` **A criterion for a single Cartan generator.** Let its defining eigenvalues be $ix_1,\ldots,ix_5$ with $x_j\in\mathbb R$ and $\sum x_j=0$. Put all links and gauge identifications in the corresponding fixed one-parameter subgroup. The weights of $W$ are the five $x_j$ and the ten $-x_j-x_k$ for $j<k$. If one defining weight vanishes, say $x_5=0$, the four other singleton weights pair with the pairs involving index five. The six remaining pair weights occur in opposite complementary pairs. Exchanging each pair by conjugation and conjugating on the neutral lines gives the real structure needed above. The parallel volume then exists for every gapped configuration, at every lattice size, even with time-dependent links.

If all five defining weights are nonzero, there are contractible loops of arbitrarily small plaquette defects with nontrivial determinant holonomy on the periodic $2^4$ lattice. To see the coefficient, write $p_j=\sum_i x_i^j$ with $p_0=5$. Expanding the binomial and subtracting the diagonal terms gives $\sum_{i<j}(x_i+x_j)^k=\tfrac12\sum_{r=0}^k\binom kr p_r p_{k-r}-2^{k-1}p_k$. For the one-generation multiset $\mathcal Q$ this gives

$$
 \sum_{q\in\mathcal Q}q=0,\qquad \sum_{q\in\mathcal Q}q^3=0,\qquad
 \sum_{q\in\mathcal Q}q^5=12p_5-10p_2p_3=60\prod_{j=1}^5x_j .
$$

The last equality follows from Newton's identities with $e_1=0$. On the periodic $2^4$ grid, use site coordinates $n$ and the four forward-link angles $t(1,(-1)^{n_0},(-1)^{n_3},1)$. Add $\eta$ to the outgoing direction-$0$ link angle at the origin. For the positive unit-charge Wilson projector $P$ put $F(t)=\operatorname{Tr}(P[\partial_tP,\partial_\eta P])(t,0)/i$. `CERT` The exact projection recurrence gives the cubic coefficient $-62131/201600$ for $F(t)$, with all lower coefficients zero. A weight $q$ contributes $q^2 F(qt)$, so its cubic coefficient acquires the factor $q^5$. The summed cubic coefficient is nonzero. At the origin the oriented $23$ and $01$ plaquette angles are $2t$ and $\eta-2t$, respectively. The Wilson perturbation of the charge-$q$ block has norm at most $|q|(4|t|+|\eta|)$, so the perturbed gap is at least $1-|q|(4|t|+|\eta|)$ and stays open on a sufficiently small rectangle. These two angles remain locally distinguishable even under full gauge conjugation at small $t\ne0$. On each plaquette the real defining trace is $\sum_j\cos(rx_j)$, with derivative $-r\sum_jx_j^2+O(r^3)$, and the two angles vary independently. A small rectangle of nonzero curvature flux gives the claimed holonomy. [Exact curvature coefficient](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7300052692) [Extension to connected gauge subgroups](https://github.com/the-omega-institute/trureturing-books/blob/0392d0df8b2d7710424b35a609f5269e48357d66/books/omega-unification/en/appendix-a-periodic-wilson-holonomy.md#L292-L309)

`ARGUED` For two independent traceless diagonal generators, let $X$ set the background $t$ and $Y$ the local variation $\eta$, with real weights $x_j,y_j$ on $E$. The $Y$ variation acts on the same outgoing direction-$0$ link at the origin. At $(t,0)$ a matter weight contributes $\lambda(X)\lambda(Y)F(\lambda(X)t)$. Differentiating the fifth-moment identity in direction $Y$ gives the group factor for the cubic coefficient,

$$
 \sum_{\lambda\in W}\lambda(X)^4\lambda(Y)=12\sum_j y_j\prod_{k\ne j}x_k .
$$

For $x=(-1,1,-2,2,0)$ and $y=(0,0,0,-1,1)$ this equals $48$. The whole one-generator $X$ family admits the parallel volume, yet this independent variation has nonzero curvature. Two or more zero entries of $x$ make this particular cubic coefficient vanish for every diagonal $Y$. [Cartan classification and mixed trace](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7300068508)

**The hypercharge specialization.** With $x=(-2,-2,-2,3,3)$ the distinct charges $(-2,3,4,-1,-6)$ occur with multiplicities $(3,2,3,6,1)$. Their first, third and fifth moments are $0,0,-4320$. `CERT` The standalone arithmetic replay uses Lean 4.35.0 and the strict OmegaMath source at commit `3c2b40898227cb21e1bb59aaa3060dec83c488d8`. Its declarations `chargeTrace`, `cubicCancellation` and `quinticCharge` check precisely these three integer identities, each with an empty printed axiom closure. The Clifford symmetry, curvature expansion and analytic gap arguments supply the determinant conclusions. [Lean arithmetic certificate](https://github.com/the-omega-institute/trureturing-experiments/blob/d4ed3efba95e411dc4078dc005d03991659d3428/experiments/ch39-omega-research/replay/HyperchargeMoments.lean) · [Strict integer library source](https://github.com/the-omega-institute/trureturing/blob/3c2b40898227cb21e1bb59aaa3060dec83c488d8/src/OmegaMath/Data/Int.lean) · [Strict integer declarations and their scope](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7300037618)

## Site terms and higher Chern characters of Borel Wilson families {#ou-borel-wilson-site-characters}

`ARGUED` **Site bundles in Borel Wilson families.** Let $G=S(U(3)\times U(2))$ and let $E$ be its defining five-dimensional representation. Take the mass-$-1$ Wilson operator for one generation $W=E\oplus(\Lambda^2E)^*$ on a finite periodic four-lattice $\Gamma$. Use the weak domain $X=\{S_W<1/5\}$, with plaquette defects measured in $W$. On any component of $X$, a finite CW test of the Borel construction for the action of $K=G^\Gamma$ gives a principal $K$ bundle over the parameters $Z$ and actual gauge edges between its associated site bundles. Edge transport identifies every matter site bundle with that at a chosen site, denoted $W_0$. The corrected relative mass comparison gives the following integral $K$-theory identity. [Borel site term and relative mass comparison](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7302614171)

$$
 [\mathcal P_W]=2|\Gamma|[W_0]-\pi_![\mathcal W]\quad\text{in }K^0(Z),
$$

where $\mathcal P_W$ is the positive spectral bundle, $\mathcal W$ is the reconstructed spacetime matter bundle and $\pi_!$ is the Dirac pushforward along the oriented four-torus. Each inserted auxiliary block deforms to two positive spin copies of the added site spaces. The positive-mass endpoint contributes two copies of every fine site, and the compact-parameter relative mass class gives the continuum index integrally. Subtracting the inserted copies leaves exactly the original site count, including on torsion parameter spaces.

`ARGUED` **A rational Chern character identity test.** Fix a smooth $G$ bundle $P_0$ with smooth connection on $T^4$. For each sufficiently fine periodic $N^4$ lattice, let $X_N(P_0)$ be the component of $X$ containing the true parallel-transport samples of that connection. The connected site group $K$ preserves this component. The test concerns the Borel construction of $X_N(P_0)$. [Borel character test](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7302614171)

Let $C,V$ be the rank-three colour and rank-two weak bundles, with $E=C\oplus V$. Write $u=c_1(C)=-c_1(V)$, $b=c_2(C)$, $c=c_2(V)$ and $d=c_3(C)$, in cohomological degrees $2,4,4,6$. Let $x_0,\ldots,x_3$ be the integral $H^1(T^4)$ generators positive on the respective coordinate circles, with $\int_{T^4}x_0x_1x_2x_3=1$ in the product orientation. For $I\subseteq\{0,1,2,3\}$ let $x_I$ be the exterior product in increasing order, with $x_\varnothing=1$. For each $g\in\{u,b,c,d\}$ use a site generator $s_g$ of degree $\deg(g)$ and a mixed generator $y_{g,I}$ of degree $\deg(g)-|I|$ for every $I$ with $0<|I|<\deg(g)$. Let $R$ be the free graded-commutative rational algebra on these generators. It is the polynomial algebra on the twenty-three even generators (four site and nineteen mixed) tensored with the exterior algebra on the twenty-eight odd mixed generators. With parameter coefficients written first, multiplication in the graded tensor product $R\otimes\Lambda(x_0,\ldots,x_3)$ obeys $x_I y_{g,J}=(-1)^{|I|\deg(y_{g,J})}y_{g,J}x_I$. [Graded coefficients for ordinary families](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7302408394)

Let $\lambda_1,\ldots,\lambda_5$ be the formal Chern roots of $E$, with elementary symmetric functions determined by $\prod_i(1+\lambda_i t)=(1+ut+bt^2+dt^3)(1-ut+ct^2)$. The roots of $W$ are $\lambda_i$ and $-(\lambda_i+\lambda_k)$ for $i<k$. Let $T_j=\operatorname{ch}_j(W)$ be the sum of the $j$-th powers of these roots divided by $j!$, expressed as a polynomial in $u,b,c,d$. Adjoin a degree-zero variable $v$ and set

$$
\begin{aligned}
 \widehat g&=s_g+\sum_{0<|I|<\deg(g)}y_{g,I}x_I+g(P_0),\\
 B_j(v)&=2v\,T_j(s)-[x_0x_1x_2x_3]T_{j+2}(\widehat g)\qquad(j\ge1).
\end{aligned}
$$

Here $g(P_0)$ is the purely spatial class, with $d(P_0)=0$ by degree. The notation $T_j(s)$ substitutes the four site generators, and the brackets extract the coefficient after moving the spatial factors to the right. For a given family substitute the site and mixed Künneth coefficients of the reconstructed Chern classes for $s_g,y_{g,I}$. The flat four-torus has $\widehat A$ class $1$, so the families index formula gives $B_j(N^4)$ for $\operatorname{ch}_j(\mathcal P_W)$, the component of cohomological degree $2j$. A rational polynomial identity in the positive Chern characters holds on every finite CW family in the Borel construction of $X_N(P_0)$ for every sufficiently fine $N$ if and only if substitution of the $B_j(v)$ gives zero in $R[v]$. [Site classes and families-index substitution](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7302614171)

The colour determinant face flux identifies the spatial $u$. The original transports are block diagonal, so the cubical functional calculus, polar identifications and scalar determinant correction preserve the colour and weak summands and the reconstructed connection retains the $G$ reduction. The positive Wilson ranks of the two blocks are constant on the component. The single-fibre mass comparison applied to each block gives the indices $\int_{T^4}(u^2/2-b)$ and $\int_{T^4}(u^2/2-c)$. With $u$ known, these two indices on the reference samples determine the spatial classes $b,c$. [Flux identification](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7302475645) · [Block-preserving reconstruction](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7301986828)

For necessity take a separate parameter factor for each generator. Use the fundamental class of $S^r$ in odd degree $r$ and $h^{r/2}$ on $\mathbb{CP}^L$ in even degree $r$, with $h=c_1(\mathcal O(1))$. The four site factors carry $h,h^2,h^2,h^3$, respectively. Take $L$ above the cohomological degree bound so the assignment is injective through that degree. The characteristic map $(u,b,c,d):BG\to K(\mathbb Z,2)\times K(\mathbb Z,4)^2\times K(\mathbb Z,6)$ identifies the rational cohomology rings of simply connected finite-type spaces and is a rational homotopy equivalence. The determinant section and its simply connected kernel make the map an isomorphism on $\pi_2$. The relative Postnikov lift fixes the reference bundle on $\{z_0\}\times T^4$. The relative integral homology is free, and every relative cohomology basis class has a positive-degree parameter factor. At each stage precompose with sphere degree maps and projective coordinate-power maps of degree equal to the exponent of the finite constant coefficient group. This kills the obstruction and scales each generator by a positive integer, preserving injectivity through the degree bound. Choose a smooth connection extending the reference connection and sample on the fibre product of the site frame bundles to obtain a Borel family through the reference orbit. The plaquette defects are uniformly $O(N^{-2})$, so the same compact family works on every sufficiently fine grid. As $v=N^4$ takes infinitely many values, the family detects any nonzero substitution in $R[v]$ through the chosen degree bound. [Borel sampling and the volume variable](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7302614171)

Ordinary Wilson families use fixed site frames, so all four $s_g$ vanish. For $j\ge1$, $F_j(m)=B_j(v)|_{s=0}$ depends only on the mixed coefficients and the spatial colour determinant flux $m=u(P_0)$. The purely spatial $b(P_0),c(P_0)$ affect only rank. [Ordinary Wilson identity test and characteristic-class derivations](https://github.com/the-omega-institute/trureturing-books/blob/e40e6e024806e912825ee24834757a279a1bb240/books/omega-unification/en/appendix-a-periodic-wilson-holonomy.md#L366-L527)

**Borel characters on a fixed lattice.** At the free field take the constant hypercharge circle $t\mapsto\operatorname{diag}(t^2 I_3,t^{-3} I_2)$. Its charges on $W$ are $2,-3,-4,1,6$ with multiplicities $3,2,3,6,1$. The $j$-th Borel Chern character restricts on $BU(1)$ to $2|\Gamma|h^j/j!$ times the $j$-th power sum of these charges, with $h=c_1(\mathcal O(1))$. All positive even sums are positive, and for odd $j\ge5$ one has $6^j>3\cdot4^j+2\cdot3^j$. Thus at one fixed lattice the characters of every order $j\ge2$ except three have nonzero positive powers of every order at the free orbit. The first and third power sums vanish. [Free hypercharge orbit](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7302614171)

`ARGUED` **A stabilizer test for the third Chern character.** Put $\xi=x_0x_1$ and $\eta=x_2x_3$, so $\int_{T^4}\xi\eta=1$. Choose line bundles with integral classes $c_1(L_\xi)=\xi$ and $c_1(L_\eta)=\eta$. Take $C=L_\xi\oplus L_\xi^*\oplus1$ and $V=L_\eta\oplus L_\eta^*$ with direct-sum unitary connections preserving their determinant volumes. Both special unitary bundles come from two-tori and are trivial. In global determinant-one frames scale the connections to zero. The whole compact path satisfies $S_W<1/5$ at sufficiently fine spacing, placing the sampled background in the vacuum component. [Stabilizer construction in the vacuum component](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7302674365)

In diagonal site frames the sampled background is fixed by the circle parametrized by $t\in U(1)$ with weights $r=(1,0,-1)$ on colour and $s=(1,-1)$ on the weak block. Use the integral generator $h=c_1(\mathcal O(1))$ on $BU(1)$ for this orientation of the circle. Write $a=(1,-1,0)$ and $\beta=(1,-1)$ for the spatial flux coefficients. The six dual cross lines have weights $-(r_i+s_j)$ and spatial first Chern classes $-a_i\xi-\beta_j\eta$, giving Dirac indices $a_i\beta_j$. The other lines have zero index. The free rank $2N^4$ of each line gives zero total contribution to the third character by cubic cancellation in $W$. Subtracting the six cross-line indices from the corresponding ranks gives

$$
 \operatorname{ch}_3(\mathcal P_W)|_{BU(1)}
 =\frac{h^3}{6}\sum_{i,j}a_i\beta_j(r_i+s_j)^3=h^3 .
$$

This restriction of the rational character is the image of the primitive integral generator $h^3\in H^6(BU(1);\mathbb Z)$. Since $c_1(\mathcal P_W)=0$, the integral class $c_3(\mathcal P_W)$ restricts to $2h^3$. Thus every positive power of each Borel Chern character of order $j\ge2$ is nonzero on the same fixed sufficiently fine vacuum component. Existence of the finite-volume equivariant determinant section follows from the separate integral first Chern class argument. For this finite-volume determinant construction, obtaining a measure current with a volume-independent spatial locality bound throughout the weak vacuum component remains open. [Chapter 15, Q2](ch15-unified-verdict-and-open-roadmap.md#prob-ou-q2-interacting-chiral-lattice)

## The Chern number on the temporal spin-twist torus {#ou-temporal-spin-twist-chern}

For the mass-$-1$ Wilson reference on a finite spatial lattice, let $s$ parametrize a continuously differentiable closed loop of static spatial links. Keep the temporal gauge links equal to the identity and let the spin boundary condition in time have phase $e^{i\phi}$. Assume the temporal zero-mode block $B(s)$ is invertible along the loop. The spatial covariant shifts $T_j(s)$ may carry noncommuting colour and weak links together with hypercharge. With positive spectral projector $P$ for the full Wilson Hamiltonian, take the orientation $ds\wedge d\phi$ and define

$$
 c=\frac1{2\pi i}\int_{\mathbb T^2}\operatorname{Tr}\big(P\,dP\wedge dP\big).
$$

First use the full temporal momentum circle. Use $C=i\gamma_5\gamma_t$ for the spin grading and $\gamma_5$ to identify its two eigenspaces. Put $h=\sin p$, $D=B(s)+(1-\cos p)I$. Then

$$
 H(p,s)=\begin{pmatrix}hI&D^*\\D&-hI\end{pmatrix},\qquad
 H(p,s)^2=\operatorname{diag}(h^2I+D^*D,h^2I+DD^*).
$$

Away from $p=0,\pi$ the term $h^2I$ gives a gap. At zero use the hypothesis on $B$. At $\pi$ the Hermitian part $\Re(B+2I)=I+\sum_j(I-\Re T_j)$ is at least $I$ by unitarity. Thus the positive projector exists everywhere. On $0\le p\le\pi$ project the upper coordinate space by this projector, then orthonormalize. Its Gram matrix is $\tfrac12[I+h(h^2I+D^*D)^{-1/2}]\ge I/2$. Projection of the lower coordinate space gives the corresponding frame for $\pi\le p\le2\pi$. At both common boundaries put $q=D(D^*D)^{-1/2}$. The upper and lower frames there satisfy $U_N=(I,q)^T/\sqrt2$, $U_S=(q^*,I)^T/\sqrt2$, and $U_N=U_Sq$.

For an orthonormal frame $U$ the trace curvature is $d\operatorname{Tr}(U^*dU)$. At each boundary the trace connection of the upper frame minus that of the lower frame is $\operatorname{Tr}(q^*dq)$. With area orientation $ds\wedge dp$, the upper cylinder has boundary orientation $+ds$ at zero and $-ds$ at $\pi$. Stokes' theorem thus gives $\operatorname{wind}_s\det B-\operatorname{wind}_s\det(B+2I)$. The second winding vanishes because the strictly accretive block admits its principal logarithm.

At temporal size $n$, the allowed momenta are $p_k=(\phi+2\pi k)/n$, $0\le k<n$. On the cut spin-twist interval Fourier decomposition identifies the positive bundle with the direct sum of these momentum pullbacks. Sewing the cut permutes the labels cyclically. One may compute the Chern number using the direct-sum connection on this isomorphic bundle. The $n$ momentum intervals then cover the momentum circle once in its positive direction, giving $c=\operatorname{wind}_s\det B(s)$ at every finite temporal size. A path whose endpoints are related by a fixed spatial site gauge transformation also gives a torus if that transformation is used to glue the spatial parameter seam. It acts in the same way on the upper and lower coordinate spaces and is independent of $p$, so the projected frames glue with the same constant change of basis and the boundary winding formula still holds.

`ARGUED` The periodic-time sign is therefore $(-1)^c$. For the admissible Cartan toron loop above, $c=4\sum_a n^a\cdot m^a$, so the integer can be nonzero for sign $+1$. On the counterclockwise weak loop in the spin-one colour example, the negative crossing Jacobian gives $c=-1$. Reversal of either parameter direction reverses the integer. It is the Chern number of the positive spectral bundle over the spatial-loop and spin-twist parameters. Identifying it with a spacetime gauge-field topological charge would require a separate index comparison. [Temporal Wilson symbol, transition functions and orientation check](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7299100219)

## Connected gauge subgroups and the sign of a weak-field loop {#ou-connected-wilson-determinant}

`ARGUED` For a compact connected subgroup $H\subset S(U(3)\times U(2))$, let $\chi_1,\ldots,\chi_5$ be the weights of its maximal torus on the defining $E$. Fix the subgroup for all links and site gauge identifications. Consider all finite rectangular four-dimensional lattices, all common real spin boundary signs, and all gapped Wilson link families in $H$. The one-generation determinant curvature vanishes for every such choice if and only if one $\chi_j$ is trivial on the whole torus. In this case the sign along every loop is in $\{+1,-1\}$. Take the usual mass-$-1$ positive projector and common real spin boundary signs.

When a defining character is trivial, the single-generator pairing by inversion and complementation applies to the characters of the whole maximal torus, since $\prod_j\chi_j=1$. Thus the character of $W=E\oplus(\Lambda^2E)^*$ is real on the maximal torus and hence on $H$, so a fixed matter antiunitary intertwines $W$ with itself. Combining it with the spin antiunitary gives an antiunitary commuting with $P$, its derivatives and the site action. The trace $\operatorname{Tr}(P[\partial_1P,\partial_2P])$ is real by this symmetry and purely imaginary by taking adjoints. It vanishes. The unit determinant of a sewn Kato transport is real by the same symmetry. Conversely, when no defining character is trivial, choose a torus Lie algebra direction $X$ outside the five kernels of their differentials and put $x_j=d\chi_j(X)/i$. `CERT` Applying the single-generator two-plaquette calculation in this direction gives the cubic coefficient $(-62131/201600)\,60\prod_j x_j\ne0$ of the real trace curvature on the periodic $2^4$ grid. Hence curvature is nonzero arbitrarily close to the free field. [Single-generator weight pairing and curvature calculation](https://github.com/the-omega-institute/trureturing-books/blob/2756d50eb1988d5b3b8a02e161d469404e3381cc/books/omega-unification/en/appendix-a-periodic-wilson-holonomy.md#L235-L242) · [Connected subgroup criterion](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7300192745) · [Exact unit-charge curvature coefficient](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7300052692)

`ARGUED` **Which groups need a global sign calculation on general gapped fields?** If $H$ fixes a vector in $E$, write $E=\mathbf1\oplus F$. Then $W=\mathbf1\oplus F\oplus F^*\oplus(\Lambda^2 F)^*$, with $\det F=1$. Conjugation exchanges $F,F^*$ and the Hodge involution makes the middle exterior power real. The symplectic positive volume therefore has sign $+1$ at every gap. If $E$ has a zero torus weight and no $H$-fixed vector, that weight lies in an irreducible three-dimensional colour summand. Indeed a one-dimensional zero-weight summand is trivial. An irreducible summand with a zero weight has trivial connected central character, and the only irreducible semisimple two-dimensional image is the $SU(2)$ doublet. For an irreducible three-dimensional semisimple unitary image, dimension three precludes a tensor product of two active simple factors. The simple compact Lie algebras of dimension at most eight are $\mathfrak{su}(2)$ and $\mathfrak{su}(3)$. The fundamental $\mathfrak{su}(3)$ and its dual have no zero weight. The remaining colour image is $SO(3)$ in its spin-one representation, and the determinant constraint places the weak image in $SU(2)$. A weak circle image again makes all matter real. When both projections are surjective, the kernel ideals in the two simple Lie algebras give either their product or the diagonal graph. On the graph, spin one tensored with spin $1/2$ is spin $3/2$ plus spin $1/2$. The remaining pseudoreal part of $W$ is one spin-$3/2$ representation and two doublets, with the latter pair carrying a real structure.

`ARGUED` **Refinement on the four-dimensional small-plaquette domain.** Now assume that $W|_H$ is self-conjugate, with a fixed matter antiunitary, and that all matter components have common real spin boundary signs. Write $e_{ij}$ for the largest defect over sites on plane $ij$ in the full represented shifts and $S=\sum_{i<j}e_{ij}$. Suppose $\sup_s S(s)<1/5$ along the loop, allowing all six spacetime directions of plaquettes. The uniform strict bound $1/30$ per face is sufficient. The Wilson-square estimate gives $H^2\ge(1-5S)I$. In an axis doubling the new shift has the real factorization

$$
 \begin{pmatrix}0&I\\T_i&0\end{pmatrix}
 =\operatorname{diag}(-I,T_i)\begin{pmatrix}0&-I\\I&0\end{pmatrix}.
$$

The last factor rotates to the identity in $SO(2)$ while commuting with the repeated transverse shifts. The extra $T_i=-I$ layer has Wilson matrix $\gamma_5(I+\sum_{j\ne i}(I-\Re T_j+\gamma_j(T_j-T_j^*)/2))$. Shrinking the sum to zero keeps the inner matrix's Hermitian part at least $I$. This heavy block ends at the fixed $\gamma_5$ with trivial determinant sign, including the site seam. All comparison paths commute with the spin–matter antiunitary, so real sign is preserved.

Apply the transverse principal-log interpolation of the static refinement to the duplicated grid. For $r_i=\sum_{j\ne i}e_{ij}$ its three axial face bounds decrease in total by at least $0.99t r_i$. Each transverse pair's increase is bounded by $1.021t(e_{ij}+e_{ik})^2$. Since the three squared sums add to at most $2r_i^2$, one has $S'\le S-0.58t r_i$. Use $t=1/2$ on four fixed axes in succession. Each original face survives on an original transverse layer until its first incident axis is split. The four successive $r_i$ therefore sum to at least the original $S$, giving $S_{\rm new}\le0.71S$ pointwise on the loop. In the remaining $SO(3)\times SU(2)$ case the principal logs respect the real colour and quaternionic weak structures. The separate angles have magnitude less than $2\arcsin(1/10)$, so their sums on the tensor product stay in the principal range. On the diagonal graph the adjoint angle is twice the doublet angle and stays in the same range. In these two reductions the interpolations give physical subgroup-valued links. For general $H$ the comparison acts on represented unitary shifts. [Four-axis refinement, subgroup classification and heavy block](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7300243160)

`ARGUED` On every component of $S<1/5$, the orientation result in Chapter 7 gives the positive determinant line a gauge-equivariant Kato-parallel unit section for this self-conjugate restriction and the common real spin seams. Every loop in that component, including one closed by a site gauge transformation, has sign $+1$. The four-axis estimate there gives the sharper factor $1773/2500$. The coarse $SO(3)\times SU(2)$ product loop constructed above already has sign $-1$, with the maximum weak plaquette defect approaching $15/16$ as the weak circle shrinks. For other product or graph loops outside the small-plaquette domain, assigning a sign from a continuum Witten invariant requires a further real-family orientation comparison. [Odd spin-one colour loop](#ou-spin-one-colour-obstruction) · [Chapter 7, finite-volume Wilson phases](ch07-s02-lattice-weyl-and-taste-matching.md) · [Finite Wilson orientation theorem](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7300728063)

## Winding on a sampled smooth spacetime bundle {#ou-smooth-spacetime-winding}

`ARGUED` Fix a smooth $S(U(3)\times U(2))$ bundle with a smooth connection on $X=S^1_s\times T^3$. Form the spatial Wilson block $B_W(s)$ from the parallel transports along the edges of each slice, identifying the endpoints by the bundle seam. Write $E=E_3\oplus E_2$ and $W=E\oplus(\Lambda^2E)^*$. For every sufficiently fine periodic spatial rectangle, the integer measured by the spin-twist construction equals

$$
 \operatorname{wind}_s\det B_W=4Q(E),\qquad
 Q(E)=\langle\operatorname{ch}_2(E),[X]\rangle
 =\langle c_1(E_3)^2-c_2(E_3)-c_2(E_2),[X]\rangle.
$$

Here the orientation is $ds\wedge dx_1\wedge dx_2\wedge dx_3$, calibrated by the positive $23$ magnetic flux and positive first-direction toron in the finite Cartan formula. The connection may have noncommuting colour and weak holonomies and mixed $s,j$ curvature.

To compare on a single bundle, put $q=Q(E)=-\langle c_2(E),[X]\rangle$, and let $u,v$ be the integral coordinate classes of $dx_2\wedge dx_3,ds\wedge dx_1$ on the unit torus. Write $L_c$ for a line bundle of first Chern class $c$. The bundle $L_{qu}\oplus L_v\oplus L_{-qu-v}\oplus\mathbf1^2$ has trivial determinant and the same second Chern class as $E$, since $u^2=v^2=0$ and $\int_Xuv=1$. On a four-dimensional CW complex, $c_2$ classifies $SU(5)$ bundles. Indeed the low homotopy groups of $SU(5)$ agree with those of $SU(2)=S^3$ through degree three, and the Hopf clutching generator on $S^4$ has second Chern number of absolute value one. Choose a smooth determinant-preserving unitary isomorphism. With the constant-curvature line connections the $23$ magnetic fluxes are $(q,0,-q,0,0)$ and the first-direction toron turns are $(0,1,-1,0,0)$ in a common sign convention. Their pairing gives $\operatorname{wind}\det B_E=q$ and $\operatorname{wind}\det B_W=4q$ by the [finite Cartan formula](#ou-finite-cartan-winding).

Pull this reference connection back along the isomorphism and interpolate the two connections affinely. The representation $W$ extends to $SU(5)$, so its Wilson block is defined throughout this interpolation. Let $M$ bound the operator norms of all three spatial curvature components of $E$ throughout the interpolation, and let $A=\max_{j<k}a_ja_k$ bound the area of a spatial plaquette. Sweeping out a plaquette using unitary transports bounds its defect by $AM$ on $E$. The induced curvature on the exterior square has norm at most twice that on $E$. If $30AM<1$, the squared gap of $B_W$ is at least $1-30AM$ throughout. The determinant at the two ends of each spatial loop agrees by gauge conjugation. Its winding is therefore constant in the interpolation.

On a prescribed coarse grid there can be two smooth extensions with identical measured links. Choose a ball disjoint from the spatial edges and a smooth $g:T^3\to SU(2)$ supported there in the sense that $g=I$ off the ball, with $\int\operatorname{tr}(g^{-1}dg)^3/(24\pi^2)=1$. Embed the doublet in colour. For $a=g^{-1}dg$ take the connection $f(s)a$ with $f=0,1$ near the respective ends and glue by $g$. Its curvature is $f'ds\wedge a+(f^2-f)a^2$, giving $-\int\operatorname{tr}(F\wedge F)/(8\pi^2)=1$. Every sampled link and the site seam equal the identity, just as for the trivial connection with $Q=0$. The mesh threshold in the smooth theorem thus depends on the data. The final section shows that the $W$ winding is a multiple of four for static bare-link loops with every spatial plaquette defect in $W$ strictly below $1/15$. The [plaquette-frame chart](ch07-s02-lattice-weyl-and-taste-matching.md#ou-plaquette-frame-local-current) supplies a local measure on a restricted domain of time-dependent links. [Index on the static small-plaquette domain](#ou-bare-static-wilson-index) [Smooth comparison and coarse-grid example](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7299531670)

## A finite lower bound on the range of a measure current {#ou-wilson-current-link-range}

Consider the mass-$-1$ positive Wilson projector on the periodic $2^4$ lattice in the hypercharge field $t(1,(-1)^{x_0},(-1)^{x_3},1)$. Add independent angles $\xi,\eta$ to the two forward links in direction $0$ starting at $0000$ and $0111$. Call these links $a,b$. The minimum periodic graph distance between their endpoints is three. The $01$ plaquette angles at the respective starts are $\xi-2t$ and $\eta-2t$. At small nonzero $t$ even their real defining traces give two independent local readings, since the derivative of $\sum_j\cos(x_j r)$ at $r=-2t$ is nonzero for the defining hypercharges $x_j$.

At unit charge put $F_{ab}(t)=\operatorname{Tr}(P[\partial_\xi P,\partial_\eta P])(t,0,0)/i$. A charge $q$ contributes $q^2F_{ab}(qt)$, so write $G_{ab}(t)=\sum M_q q^2F_{ab}(qt)$ for the full generation, with charges $(-2,3,4,-1,-6)$ and multiplicities $(3,2,3,6,1)$. In the orientation $d\xi\wedge d\eta$, the exact coefficients through degree three (`CERT`) are

$$
\begin{aligned}
F_{ab}(t)&=-\frac{36563612167}{568995840000}t^3+O(t^4),\\
G_{ab}(t)&=\frac{36563612167}{131712000}t^3+O(t^4).
\end{aligned}
$$

One can compute the first coefficient in the free Walsh-spin basis by expanding $P^2=P$ and $[H,P]=0$, followed by the first derivative in each link angle. If $P_j,A_k,B_\ell$ are the amplitude coefficients of $P,\partial_\xi P,\partial_\eta P$, then $[t^n]F_{ab}=i^{-1}\sum_{j+k+\ell=n}\operatorname{Tr}([P_j,A_k]B_\ell)$. For the single-link derivative of the Wilson kernel $H$, moving the varied direction-zero link from its start at the origin to $x$ multiplies the corresponding matrix elements in this basis by the Walsh factor $(-1)^{(p+p')\cdot x}$, because the two links have the same background angle. The two projector derivatives are solved separately in the common nonuniform background. Exact Gaussian-rational evaluation (`CERT`) gives the displayed result, with the generation coefficient obtained from $\sum M_q q^5=-4320$.

`CERT` On $|z|\le1/20$ the unit-charge contour projector and its two individual link derivatives have norms at most $8$ and $96,96$. Indeed on the four circles of radius $1/2$ around the positive free energies the resolvent norm is at most four, and each Wilson link derivative has norm at most $2e^{1/20}<3$. These bounds, matrix size $64$ and $\sum M_q q^2=120$ give $|G_{ab}|\le M=1132462080$ on $|t|\le1/120$. At $t=10^{-16}$ the Cauchy remainder after division by $t^3$ is bounded by $M120^4t/(1-120t)<23.49$. Thus $254<G_{ab}(t)/t^3<302$.

`ARGUED` Let $\ell=j_a\,d\xi+j_b\,d\eta$ be a smooth real measure one-form on this two-link plane near the test point, with the curvature identity $d\ell=i^{-1}\operatorname{Tr}(P_W\,dP_W\wedge dP_W)$ restricted to the plane. Its curl imposes

$$
 \partial_{\alpha_a}j_b-\partial_{\alpha_b}j_a=G_{ab}(t).
$$

At $t=10^{-16}$ at least one cross derivative therefore has magnitude greater than $127t^3$. Adding an exact form leaves this requirement unchanged. In particular a current whose value at a link depends only on links of endpoint distance at most two fails this two-link test. Any full $S(U(3)\times U(2))$ measure current with the requisite curl whose domain contains the test background and both hypercharge variations satisfies this bound upon restriction to the plane. Exponential locality permits a nonzero response at distance three. Lüscher's large-lattice abelian measure and the lifted electroweak measure at zero abelian flux impose exponential locality together with their reconstruction conditions. [Lüscher, equation (3.12) and §§4, 5.4](https://arxiv.org/pdf/hep-lat/9811032) · [Kadoh and Kikukawa, §§3.3, 4.5](https://arxiv.org/pdf/0709.3658)

`ARGUED` For the Ward response, assume a smooth real current one-form $\ell=\sum_e j_e\,d\alpha_e$ on an open chart of the full Abelian link-angle space containing the test point, with the same curvature identity throughout the chart and invariant under local site gauge transformations. A site gauge tangent changes all incident links and extends outside the two-link plane. Put $D_x=\sum M_q q\,\operatorname{Tr}(\Pi_x P_q)$, with $\Pi_x$ the site projector. For the gauge angle at $x$, the projector variation is $[iq\Pi_x,P_q]$. The physical variation $\partial_\xi P_q$ is off-diagonal in the $P_q$ grading. Multiplying these blocks gives $i^{-1}\operatorname{Tr}(P_q[\partial_\xi P_q,[iq\Pi_x,P_q]])=q\operatorname{Tr}(\Pi_x\partial_\xi P_q)$. The gauge tangent is constant in link-angle coordinates and the current is gauge invariant, so taking the curl with this gauge variation gives $\partial_\xi(\sum_{\mathrm{out}\,x}j_e-\sum_{\mathrm{in}\,x}j_e)=\partial_\xi D_x$. A full-group measure current is subject to the Ward bound below wherever its Abelian restriction satisfies these chart and invariance hypotheses. At the sites $0111,1111$, both three steps from link $a$, the exact cubic coefficients (`CERT`) of the two unit-charge density responses are $+930109/25804800$ and its negative. They are obtained by taking the corresponding site traces of the same $\partial_\xi P$ matrices. Through degree two both vanish. For the generation the respective cubic coefficients are $-2790327/17920$ and its opposite. The unit-charge projector derivative norm at most $96$ gives $|\partial_\xi D_x|\le120\cdot4\cdot96=46080$ on the same Cauchy disk. With this bound, the certified interval (`CERT`) at $t=10^{-16}$ for the first oriented response divided by $t^3$ is $(-155.712,-155.709)$, and the second lies in the reflected interval. These site-trace responses also enter the ray integral in Chapter 7. [Remote gauge Ward response](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7300648471) · [Chapter 7, ray-phase discussion](ch07-s02-lattice-weyl-and-taste-matching.md)

`ARGUED` For commuting traceless Cartan directions $X,Y,Z$, use $X$ in the background and $Y,Z$ on the two varied links. With real defining weights $x_j,y_j,z_j$, the multiplier of the unit-charge cubic coefficient is $\sum_{\lambda\in W}\lambda(X)^3\lambda(Y)\lambda(Z)=3\sum_{j\ne k}y_jz_k\prod_{\ell\ne j,k}x_\ell$. This follows by taking the mixed derivative in $Y,Z$ of $\sum_\lambda\lambda(X)^5=60\prod_jx_j$ and dividing by twenty. It gives the same strict-range obstruction whenever this multiplier is nonzero. [Exact two-link coefficients and support bound](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7300585756)

### Link distance and the uniform decay exponent {#ou-wilson-current-strict-range}

`ARGUED` **A remote derivative is necessary for every gauge-invariant measure current.** Use the positive Wilson projector at mass $-1$ with periodic spin boundary conditions in all three spatial directions and in time. On a periodic $N^3\times L$ lattice with $L\ge4$, a smooth current invariant under independent site transformations and with the requisite full-generation Wilson determinant curvature has a nonzero link derivative at endpoint distance at least $\lfloor L/2\rfloor-1$ somewhere in the vacuum component. The six-plane plaquette sum can be made arbitrarily small. In particular on the four-cubes $N=L$ no strict volume-independent dependence radius suffices. The finite lower bound permits exponential decay.

`OPEN` Existence of a uniformly exponentially local current throughout the weak vacuum component remains open.

Take constant spatial weak links $V_j=\exp(i\alpha_j\sigma_j)$, trivial spatial colour and constant temporal links $z(\phi/L)$ with $z(\theta)=\operatorname{diag}(e^{2i\theta}I_3,e^{-3i\theta}I_2)$. Only the spatial commutator plaquettes have defects, and these defects tend to zero with the spatial angles. For the two spatial variations $\partial_{\alpha_1},\partial_{\alpha_2}$ let $f_k(p)$ denote the curvature of one weak doublet at spatial momentum $k$ and temporal momentum $p$. Weak singlets give zero. The three charge $+1$ and one charge $-3$ doublets give total curvature

$$
 F(\alpha,\phi)=\sum_{k}\sum_{l=0}^{L-1}
 \left[3f_k((2\pi l+\phi)/L)+f_k((2\pi l-3\phi)/L)\right].
$$

For $T_j=e^{ik_j}V_j$ write $A_k=\sum(1-\Re T_j)$ and $C_k=A_k+i\sum\sigma_j^{\rm spin}\Im T_j$. The two squared temporal blocks are $I+C_k^*C_k-2x A_k$ and $I+C_k C_k^*-2x A_k$, $x=\cos p$. At $k=0$ the three commuting spin-weak products have simultaneous signs $\delta_j=\pm1$, $\delta_1\delta_2\delta_3=-1$. With $A=\sum(1-\cos\alpha_j)$ and $S_\delta=\sum\delta_j\sin\alpha_j$, the corresponding two-level curvature is

$$
 \frac{\sin p\,(\sin\alpha_1\,\delta_2\cos\alpha_2-\sin\alpha_2\,\delta_1\cos\alpha_1)}
 {2(1+A^2+S_\delta^2-2A\cos p)^{3/2}} .
$$

For $\alpha=(t,2t,4t)$ and positive $t\to0$ the four ratios $S_\delta^2/t^2$ approach $1,9,25,49$. The largest root $x_*=(1+A^2+S_\delta^2)/(2A)$ comes from the three negative signs and has numerator factor $\sin(\alpha_2-\alpha_1)\ne0$. All four roots go to infinity. At each nonzero spatial momentum $A_k$ is positive definite already at $t=0$, so its two pencils have bounded roots for small $t$ with $N$ fixed. Choose $x_*$ beyond those roots. At $\phi_*=iL\operatorname{arcosh}x_*$ the three charge $+1$ copies with $k=l=0$ have the same singularity of order $3/2$. All other terms extend locally across this point. Indeed a small positive real part of $\phi$ keeps the two pencils' imaginary parts definite for positive imaginary part of $\phi$, defining the continued inverse square root. At the endpoint the remaining arguments are nonreal, negative real, or beyond the positive roots. The charge $-3$ argument at $l=0$ is $\cosh(3\operatorname{arcosh}x_*)>x_*$. Local branches at the nonzero spectra preserve analyticity. Thus the curvature varies with the real temporal toron.

The current evaluated on each spatial angle is the sum of its spatial link coefficients in a fixed Pauli direction. Its exterior derivative gives $F$, so some spatial link coefficient near the chosen angles has nonzero $\phi$ derivative. For that edge use a time-dependent central site transformation to move the toron to the opposite temporal seam. It preserves every spatial link and the tested generator. Gauge invariance gives the same coefficient in the seam gauge, where only the temporal links on that seam vary. Measure time slices from the spatial edge at slice zero. The seam between slices $s=\lfloor(L-1)/2\rfloor$ and $s+1$ has endpoint distance at least $s$, since its endpoints are at temporal distances $s$ and $\min(s+1,L-s-1)$. The chain rule forces a nonzero derivative on that seam, which gives the stated bound for both parities. [Full Wilson block computation and half-circumference bound](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7303009608)

`ARGUED` For periodic rectangles with independent sufficiently large $N,L$, a volume-uniform bound $|D_fj_e|\le C e^{-\mu d(e,f)}$ on the whole weak vacuum component must satisfy $\mu\le\log4$ in unscaled endpoint graph distance. Fix a large odd $N$ and now take $\alpha=(\pi+t,2t,4t)$, which approaches a flat central weak spatial holonomy. At $t=0$ put $a_1=1+\cos k_1$, $a_{2,3}=1-\cos k_{2,3}$. The free squared pencil has root

$$
 x_k=1+\frac{1+2\sum_{i<j}a_i a_j}{2\sum_i a_i}\ge5/4 .
$$

The inequality follows by testing the multi-affine expression $2+4\sum_{i<j}a_i a_j-\sum_i a_i$ at the eight vertices of $[0,2]^3$. Only its three single-doubler vertices give equality, and only $k=0$ realizes one at odd $N$. For small positive $t$ the four zero-momentum Bell roots split, with nonzero curvature numerators, while all other roots remain above them at this fixed $N$. The one-doublet function $f_N(p)=\sum_k f_k(p)$ has a singularity at $p=i b(t)$, where $b(t)$ is the inverse hyperbolic cosine of the least Bell root and $b(t)\to\log2$. For its temporal Fourier coefficients $c_m$, reality and analytic continuation give $\limsup_{m\to\infty}|c_m|^{1/m}\ge e^{-b(t)}$.

Write $\widehat J_j$ for the first toron harmonic of the current evaluated on $\partial_{\alpha_j}$. Moving the toron to the opposite seam gives $|\widehat J_j|\le C_NL e^{-\mu L/2}$. The first harmonic of the curvature is exactly $3L c_L$, since the charge $-3$ term has only harmonics divisible by three. To control the angle derivative in its curl, average on the two angle variables at scale $\delta$ against a compact test function of integral one and moments zero through order $r-1$. All fixed angle derivatives of the curvature divided by $L$ are bounded uniformly in $L$ by its gapped contour projector formula at fixed $N$. Taylor's theorem and one integration by parts against the current give

$$
 |c_L|\le C_{N,r}\bigl(\delta^r+\delta^{-1}e^{-\mu L/2}\bigr).
$$

Taking $\delta=e^{-\mu L/(2(r+1))}$ forces $\mu r/(2(r+1))\le b(t)$. Letting $r\to\infty$ and $t\downarrow0$ gives $\mu\le2\log2$. This numerical ceiling uses variation of $L$ at fixed odd $N$. [Necessary decay exponent on periodic rectangles](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7303090815)

These obstructions also apply to a globally smooth ordinary reference section with bounded current, without imposing site equivariance at the start. The independent-site average conjugates each link variation at the same link, and its integer one-link correction has field-independent current coefficients. Consequently it preserves a strict dependence radius and every stated exponential derivative exponent. An ordinary reference with a smaller radius or a faster uniform exponent would give the corresponding equivariant current on the vacuum component. [Independent-site averaging](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7302778374)

## The index on the static small-plaquette domain {#ou-bare-static-wilson-index}

`ARGUED` The static parity questions raised by the spin-one colour example and the smooth comparison have an integer answer. On a finite periodic spatial rectangle take mass $-1$, periodic spin, identity temporal links and structure group $S(U(3)\times U(2))$. Write $E=E_3\oplus E_2$, $W=E\oplus(\Lambda^2E)^*$, and $\nu_R=\operatorname{wind}_s\det B_R(s)$ for the spatial Wilson block in representation $R$. The continuous parameter $s$ runs around a loop of static configurations, possibly closed by a fixed site gauge transformation. For the shifts in $W$ put

$$
 e_{ij}(s)=\|[T_i(s),T_j(s)]\|_{\rm op},\qquad S(s)=\sum_{i<j}e_{ij}(s).
$$

Each $e_{ij}$ is the largest defect $\|I-P_{ij}(x)\|_{\rm op}$ over the spatial sites in that plane. Then

$$
 \boxed{\quad \sup_s S(s)<1/5\quad\Longrightarrow\quad \nu_W=4\nu_E .\quad}
$$

In particular every loop in the domain of represented defects strictly below $1/15$ has periodic-time sign $+1$, including configurations with simultaneously curved colour, weak and hypercharge links. A defining-representation bound strictly below $1/30$ per plaquette suffices since $\|I-\Lambda^2 V\|\le2\|I-V\|$ for unitary $V$. The three-pair Wilson square estimate subtracts at most $5e_{ij}$ per pair, so $B_R^*B_R\ge(1-5S)I$ for $R=E,W$. [Wilson square estimate](#ou-small-weak-parallel)

### Refining a loop without changing its winding {#ou-bare-static-refine}

Double axis $i$. On the two sublayers use the axial shift $J=\left(\begin{smallmatrix}0&I\\T_i&0\end{smallmatrix}\right)$ and initially use $\operatorname{diag}(T_j,T_j)$ transversely. Factor $J=\operatorname{diag}(I,T_i)K$ with $K$ the layer exchange. A scalar unitary path on the layer factor joins $K$ to the identity and commutes with both transverse shifts. The defects stay within the old bounds. At the identity end one Wilson block is the old block. The other has $T_i=I$, so conjugation by $\sigma_i$ takes it to its adjoint. Its nonvanishing real determinant has winding zero. This comparison works in each representation and respects the site gauge seam.

On the new sublayer, for $j\ne i$ put $A_j=T_j$, $D_j=T_iT_jT_i^*$ and replace $A_j$ by

$$
 U_j(t)=A_j\exp\!\big(t\log(A_j^*D_j)\big),\qquad 0\le t\le1/2.
$$

The relative matrix acts sitewise. In $E$ its five principal eigenangles have absolute value below $2\arcsin(1/10)<0.201$ and sum to zero, since the determinant is one. The dual exterior-square angles $-(\theta_r+\theta_l)$ also lie on the principal branch. The same block-diagonal link path thus realizes the interpolation in both representations.

Fix $s$ and write $a=e_{ij}$, $b=e_{ik}$, $c=e_{jk}$ for the remaining axes $j,k$. Let $\alpha=2\arcsin(a/2)\le1.01a$ and $\beta=2\arcsin(b/2)\le1.01b$. The two off-diagonal entries in $[J,\operatorname{diag}(A_j,U_j)]$ give the distances from $U_j$ to $A_j,D_j$, up to unitary factors. Hence $e'_{ij}\le2\sin((1-t)\alpha/2)\le a-0.99ta$, using $\alpha\cos(\alpha/2)\ge0.99a$. The same bound holds with $b,\beta$ on the other mixed plane. For $M_j=(1-t)A_j+tD_j$, linear interpolation of the exponential gives $\|U_j-M_j\|\le t(1-t)\alpha^2/2$. Bilinearity gives

$$
 [M_j,M_k]=(1-t)[A_j,A_k]+t[D_j,D_k]-t(1-t)[D_j-A_j,D_k-A_k].
$$

The first two commutators have norm at most $c$. Using $\|M_j\|\le1$ to substitute $U_j,U_k$ gives $e'_{jk}\le c+t(1-t)(2ab+\alpha^2+\beta^2)\le c+1.021t(a+b)^2$. Thus $S'\le S-0.78t(a+b)$ throughout the deformation.

Bisect two fixed distinct axes $i,k$ in that order, using $t=1/2$ each time. The plane transverse to the second axis contains the first axis. Its defect after the first step is at most $2\sin(\alpha/4)\le0.505a\le0.505S$, with $a$ the original defect on that plane. Applying the preceding decrease at the second step gives

$$
 S''\le0.61S'+0.39(0.505S)\le0.80695S .
$$

These estimates hold at each $s$ for the same sequence of axes. Repeating the pair drives $\sup_s S(s)$ below any positive target while the gap preserves both windings. Choose $\epsilon=10^{-12}$ as a uniform upper bound on the resulting defects. Duplicate layers by the initial split wherever necessary to give every period at least four sites. A continuous loop may first be smoothed within its strict gap margin by choosing periodic site frames, approximating its links smoothly and joining nearby links by short geodesics. Such frames exist because the site gauge group is connected.

### A connection realizing the refined links {#ou-bare-static-projector}

On a spatial cube with unit coordinates $\xi_i$ take real weights $f_u$ at its eight vertices, the products of the two interval weights $\cos(\pi h/2),\sin(\pi h/2)$ in each coordinate. Choose smooth $h$ increasing from zero to one and constant near the ends, with $0\le h'\le2$. Then $\sum f_u^2=1$ and $|\partial_i f_u|\le4$. For each unordered pair of vertices choose a shortest coordinate path, consistently on shared faces, and use its reverse for the opposite orientation. Denote its transport from $v$ to $u$ by $V_{uv}$. In the ambient sum of vertex fibres set $p_{uv}=f_uf_vV_{uv}$, with all other entries zero. The endpoint plateaux give a smooth Hermitian matrix across faces. For a cube vertex $w$ compare $p$ with $p_0=ZZ^*$, where $Z_u=f_uV_{uw}$. This frame has $Z^*Z=I$ and $Z^*d_xZ=0$.

The triangle through $u,v,w$ contains at most nine edges. Sorting its signed steps by axis costs at most $36$ plaquette exchanges, after which oppositely oriented steps cancel. Thus $\|V_{uv}-V_{uw}V_{wv}\|\le100\epsilon$. Block row and column sums give $\|p-p_0\|\le800\epsilon$, $\|\partial_i(p-p_0)\|\le6400\epsilon$ and $\|\partial_ip_0\|\le64$. The spectral projection $P=\mathbf1_{(1/2,\infty)}(p)$ has rank five and respects the seam. On the circle of radius $1/2$ about $1$, the resolvent norms of $p_0,p$ are bounded by $2,2.5$ and their difference by $4000\epsilon$. Integrating the resolvents and their derivatives gives $\|P-p_0\|\le2000\epsilon$ and

$$
 \|\partial_i(P-p_0)\|
 \le\tfrac12\big(2.5^2\cdot6400+4000\cdot64(2.5+2)\big)\epsilon<10^6\epsilon .
$$

Use the connection obtained by orthogonally projecting the ambient flat connection onto $\mathcal E=\operatorname{ran}P$. Since $\|\partial_iP\|\le65$ and the reference frame has zero spatial curvature, subtracting the reference expression from $P[\partial_iP,\partial_jP]P$ gives

$$
 a_ia_j\|F_{ij}^{\mathcal E}\|\le10^9\epsilon .
$$

Here the mesh widths are $a_i,a_j$. On each edge the two endpoint weights give $p=P=ZZ^*$ with $w$ at an endpoint. The frame is parallel in the edge direction, so every sampled transport is exactly the prescribed link.

The determinant holonomy around each face is one. Its determinant flux $\int\operatorname{tr}F/(2\pi i)$ is therefore integral and has absolute value at most $5\cdot10^9\epsilon/(2\pi)<1$. All three spatial first Chern periods vanish. Along each spatial coordinate circle through a site, the determinant holonomy is one for every $s$. Trivialize the determinant line over the base site circle in $s$ and transport its frame along the spatial circle. It closes for every $s$, so all three mixed first Chern periods vanish as well. This gives $c_1(\mathcal E)=0$ on $S^1_s\times T^3$.

### Comparing the mesh to the smooth index {#ou-bare-static-resample}

Keep this connection fixed. To bisect a cell in direction $i$, slide the new layer from fraction $0$ to $1/2$ of each edge and sample the actual parallel transports. At zero one recovers the duplicated layer with identity collapsed edges. Axial transport identifies the moving fibres compatibly with the seam. Sweeping each new face by parallel transport bounds its defect by its area times the spatial curvature bound, hence by $10^9\epsilon$ in $\mathcal E$ and $2\cdot10^9\epsilon$ in $\mathcal W=\mathcal E\oplus(\Lambda^2\mathcal E)^*$. The squared gap stays at least $1-30\cdot10^9\epsilon=0.97$. Repeat in all three directions to compare the constructed mesh with arbitrarily fine samples of this same connection.

Choose a unit determinant trivialization of $\mathcal E$. The projected connection can have trace. The representation extends to $U(5)$, so its affine interpolation to the determinant-preserving Cartan reference is defined and has bounded spatial curvature on the compact parameter space. The smooth comparison on sufficiently fine grids gives $\nu_E=Q(\mathcal E)$ and $\nu_W=4Q(\mathcal E)$ with the orientation fixed above. Refinement has preserved both original integers. The coarse-grid example with curvature supported inside a cell explains why the curvature estimate for the chosen extension enters this identification. [Smooth bundle comparison](#ou-smooth-spacetime-winding)

In the graph frame the determinant connection is $i\,d\arg\det B_W/2$. All periods of the determinant phase are multiples of four, so it has a continuous square root on each component. Dividing the graph volume by that unit square root gives a parallel phase, up to one constant phase per component. Along a site gauge orbit the determinant is constant, and the connected site gauge group preserves the reference volume since $\det W(g)=1$. The phase is therefore gauge equivariant, including paths closed by a site transformation. The other temporal momenta occur in complementary determinant pairs, with a parallel phase from the principal logarithm of the accretive block at $\pi$ when present. The parameter $s$ labels static configurations. Extending its [volume-uniform locality bounds](ch07-s02-lattice-weyl-and-taste-matching.md#ou-plaquette-frame-local-current) to a full-dimensional neighbourhood of the free orbit or to the entire admissible small-plaquette domain remains open. [Finite-link construction and estimates](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7299681255)

## Magnetic sectors of the Wilson determinant {#ou-wilson-torus-flux-sectors}

`ARGUED` **Which torus flux sectors admit a finite-volume phase?** Use the positive mass-$-1$ Wilson projector with a fixed scalar boundary character common to all weights. For the defining representation $E$ and plaquettes $P_{ij}(x)$ write $S_*=\sum_{i<j}\max_x\|I-E(P_{ij}(x))\|_{\rm op}$. On a finite rectangular periodic four-lattice take $T=U(1)^r$ with integral matter weights $\lambda$ of multiplicity $M_\lambda$. Put $L=\max(\{1\}\cup\{\|\lambda\|_1:M_\lambda>0\})$ and take $S_*<1/(5L)$ in the direct sum of the defining circle characters. Define

$$
 B_1=\sum_\lambda M_\lambda\lambda,\qquad
 T_3(A,B,C)=\sum_\lambda M_\lambda\lambda(A)\lambda(B)\lambda(C).
$$

On a nonempty sector with the six magnetic flux vectors $m_{ij}\in\mathbb Z^r$, a smooth site-equivariant unit determinant section exists exactly when $B_1=0$ and $T_3(m_{ij},A,B)=0$ for all pairs $i<j$ and all $A,B\in\mathbb R^r$. Bilinearity in $A,B$ allows testing on an integral cocharacter basis. In particular, only the linear sum is required on the zero-flux sector. For example charges $(1,1,-2)$ give a smooth finite-volume phase throughout that sector and a nonzero first Chern class on every nonzero allowed flux sector.

To reduce the sector to its winding angles, let $F$ be the principal defining face angles and $\bar F$ their translation average. Bianchi's identity lifts to $dF=0$ over the reals because every signed sum of six angles has magnitude below $2\pi$. The difference $F-\bar F$ has zero periods. Taking a fixed linear inverse on the image of $d$, solve $dA=F-\bar F$. Multiplying the links by $\exp(-isA_e)$, $0\le s\le1$, interpolates the angles to $\bar F$ and preserves their plane maxima as upper bounds. This gauge-equivariant deformation retracts the sector onto the constant-curvature fields. Two such fields differ by a flat cocycle. Fixing a spanning tree removes the based gauge transformations, leaving a torus of four period characters $\mathcal T=T^4$ and the residual constant group $T$.

For one weight write $B_\lambda=\sum_{i<j}\lambda(m_{ij})x_i x_j$ and $M_\lambda^{\rm mix}=\sum_j\alpha_j(\lambda)x_j$, where $x_i$ and $\alpha_j(\lambda)$ are the normalized spatial and period-character classes. Tensor the smooth constant-curvature reference line with the universal flat family. When sites are inserted and slid to their final positions, each new spatial rectangle has a fraction of its original area. The corresponding $R$ defects remain bounded by $L S_*$, so arbitrarily fine true samples have the same reduced mass class. Integrating the cubic Chern character in the index comparison yields the ordinary toron determinant class $c_1=-\frac12\sum_\lambda M_\lambda\int_{T^4}B_\lambda(M_\lambda^{\rm mix})^2$. On two distinct winding directions with cocharacters $A,B$ its coefficient is, up to orientation, $T_3(m_{ij},A,B)$ with the complementary spatial pair $i,j$. These tests detect the integral class because the toron cohomology is torsion-free.

The residual constant character on the determinant is $2|\Gamma|B_1-\sum_\lambda M_\lambda\lambda\,\operatorname{Pf}(\lambda(m))$, where $\operatorname{Pf}(\lambda(m))=\frac12\int_{T^4}B_\lambda^2$ uses the chosen spatial orientation. This follows from the positive rank in each magnetic sector. After summing over the matter weights, the Pfaffian correction evaluated on a cocharacter $A$ equals $T_3(A,m_{01},m_{23})-T_3(A,m_{02},m_{13})+T_3(A,m_{03},m_{12})$. Each of these three cubic pairings vanishes when the toron class is zero. The character is then trivial exactly for $B_1=0$. An ordinary unit section on the toron slice extends by the based gauge action and the preceding equivariant homotopy. The construction establishes phase existence at fixed volume. Decay bounds on the measure current require additional analysis. [Flux-by-flux criterion and constant-curvature reduction](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7301648337)

`ARGUED` **The representation criterion on the vacuum component.** For $G=S(U(3)\times U(2))$, a finite unitary representation $R$ has a smooth site-equivariant unit Wilson determinant section on the component of the free field for all finite rectangular periodic lattices at a sufficiently small representation-dependent plaquette-defect threshold exactly when

$$
 \det R=1,\qquad
 \operatorname{ch}_3(R)\in\mathbb Q\,u^3,\qquad u=c_1(C).
$$

These conditions also suffice on all weak sectors with zero spatial flux for $\det C$. In particular a pure central cubic can survive this finite-volume vacuum test.

Write $\pi(g)=\det C(g)$. Its group section $j(z)=(\operatorname{diag}(z,1,1),\operatorname{diag}(z^{-1},1))$ pulls $u$ back to the circle generator and $b=c_2(C)$, $c=c_2(V)$ and $d=c_3(C)$ back to zero. The representation $R_{\rm ab}=(R\circ j)\circ\pi$ consists of powers of the determinant line. Under the displayed conditions $R-R_{\rm ab}$ has zero first and third Chern characters. In the defining blocks $E=C\oplus V$ a sufficient bound is $S_E<1/(5\max(1,L_R,3L_j))$, where $L_R$ bounds the tensor length in $E,E^*$ and $L_j$ bounds the absolute weights of $R\circ j$. The factor three comes from $|\det C(g)-1|\le3\|E(g)-I\|_{\rm op}$. The same mod-two calculation of $\operatorname{Sq}^2c_2$ and integral six-skeleton argument apply to this virtual representation. Hence the ratio of the two Wilson determinant lines has an equivariant unit section on every sufficiently weak sector. The $R_{\rm ab}$ line is pulled back from an abelian zero-flux sector with zero linear charge sum, where there is an equivariant section by the magnetic torus criterion. Their product gives the desired section. [Magnetic torus criterion](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7301648337) · [General representation and integral six-skeleton argument](ch07-s02-lattice-weyl-and-taste-matching.md#ou-wilson-general-matter-criterion)

For necessity expand $\operatorname{ch}_3(R)=A d+B u b+C_0 u c+D u^3$. Three parameter surfaces test the first three coefficients while keeping the spatial bundles trivial. First take $C$ on $S^2\times T^4$ from the almost complex tangent bundle of $S^6$ by a degree-one collapse and take $V$ trivial. The integral is $2A$. For the other two tests take parameter circles $s,t$, a Poincaré line $L$ with $c_1(L)=v=ds\,dx_0$ and a quaternionic line $K$ with $c_2(K)=k=dt\,dx_1dx_2dx_3$. The latter is pulled back by a degree-one collapse to $S^4$. Choosing $C=L\oplus K$, $V=L^{-1}\oplus\mathbf1$ gives $u=v$, $b=k$, $c=0$, $d=vk$ and tests $A+B$ up to orientation. Choosing $C=L^2\oplus\mathbf1^2$, $V=L^{-1}\otimes K$ gives $u=2v$, $b=d=0$, $c=k$ and tests $2C_0$. The site restrictions have vanishing determinant class and are trivial $G$ bundles over the parameter surfaces. Choose the collapse constant on the base spatial slice and the vertical connection flat with identity holonomy there. Parallel frames at that parameter then give identity links. Across each compact test family the spatial plaquette defects are uniformly $O(N^{-2})$. The relative mass and families index comparison detects these integrals as ordinary first Chern numbers up to sign. Thus the three coefficients vanish, while $\det R=1$ is forced by the free stabilizer. [Vacuum-sector criterion and the three test families](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7301769680) · [Relative mass comparison](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7301706947)

`ARGUED` **Components through prescribed smooth backgrounds.** Fix an arbitrary smooth spatial $G$ bundle $P_0$ with a connection and set $m=c_1(C_0)$. Fix a sufficiently small representation-dependent plaquette-defect threshold. On the component containing its true samples on each sufficiently fine periodic $N^4$ lattice, the vacuum criterion applies when $m=0$, while for $m\ne0$ the full cubic must vanish. In either case $\det R=1$ is necessary. Indeed the constant central circle acts on the two defining blocks by $(z^2 I_3,z^{-3} I_2)$. The charge-$q$ positive rank on the sampled field is $2N^4\dim R_q-\operatorname{ind}D^+_{R_q(P_0)}$. A nonzero central trace gives a nonzero determinant weight for large $N$ since the continuum indices are fixed.

The three noncentral coefficients can be tested through this same background. Over $S^2\times T^4$ reglue the colour bundle within a six-ball off the base slice by the clutching map of $TS^6$ in $SU(3)$. Excision changes only the degree-six characteristic integral and tests $2A$. Next trivialize $P_0$ on $S^1_{x_0}\times B^3_{123}$. A degree-one $B^3/\partial B^3\to SU(2)$ gauge transformation in either the colour or weak block gives a mapping torus in parameter $t$. On $S^1_t\times T^3_{123}$ the affected second Chern class gains period $\pm1$ by the relative $S^4$ clutch, and the other block has no $t$ component. Add an independent parameter $s$ by tensoring the colour and weak blocks with $L^2,L^{-3}$ for $p=c_1(L)=ds\,dx_0$. The new determinant class is $m+6p$. After $A=0$ the mixed tests read $\pm6B,\pm6C_0$ separately, independently of the spatial instanton numbers.

If $m_{kl}\ne0$, take the two central twists together with $p=ds\,dx_i+dt\,dx_j$ for the complementary pair $i,j$. Then $|\int(m+6p)^3|=216|m_{kl}|$. This forces the pure cubic coefficient $D$ to vanish in that sector. These test surfaces have trivial $G$ bundles at each site, so site frames give ordinary smooth weak links. The vertical connection can be prescribed on the base slice, making the test pass through the given sampled configuration. For nonzero determinant flux use the general all-sector criterion. For zero flux use the factorization through the determinant circle proved above. The fine-spacing threshold is allowed to depend on the fixed spatial data. [Tests through an arbitrary smooth background](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7301830071) · [All-sector criterion for general representations](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7301420068)

## Characteristic classes of ordinary Wilson families {#ou-ordinary-wilson-characteristics}

The fixed-site index comparison computes the reduced class on the original lattice, where the upper bounds below apply. The families that attain the bounds use sufficiently fine samples of fixed smooth torus data. [Fixed-site index comparison in §7.2](ch07-s02-lattice-weyl-and-taste-matching.md#ou-ordinary-wilson-index)

`ARGUED` **The order-ten example.** The highest possible term before spatial integration is proportional to $d^4$, where $d=c_3(C)$. Formally setting $u=b=c=0$ gives $W=3+2(C\oplus C^*)$ with colour roots satisfying $z^3=d$. The coefficient of $d^4$ in $\operatorname{ch}_{12}(W)$ is $12/12!$.

Take $Z=(S^5)^4$, write $a_j$ for the unit classes of the spheres and $x_j$ for the spatial degree-one generators. On $Z\times T^4$ one can realize a colour bundle with $c_2=0$ and $c_3=M\sum_j a_jx_j$ for a positive integer $M$, trivial on both based slices. For the construction pass to the smash product $X=Z\wedge T^4$. The map $(c_2,c_3):BSU(3)\to K(\mathbb Z,4)\times K(\mathbb Z,6)$ is a rational homotopy equivalence. The fibration $SU(2)\to SU(3)\to S^5$ gives the two rational homotopy groups after delooping. The quaternionic Hopf bundle with a trivial complex line detects $c_2$, and $TS^6$ with its standard octonionic almost-complex structure $J_x(v)=x\times v$ detects $c_3$. The top Chern number of this rank-three complex bundle is the Euler number $\chi(S^6)=2$ with the complex orientation. The homotopy fibre therefore has finite homotopy groups in the required finite range.

Start with $(0,\sum_j a_jx_j)$ as a map from $X$ to the target. In the relative Postnikov lifting problem all obstruction groups have constant finite coefficients, since $X$ is simply connected. At a stage of coefficient exponent $e$, precompose by degree-$e$ maps on every $S^5$ factor and the identity on $T^4$. The integral homology of the smash product is free, and each positive-degree cohomology basis class has a sphere factor. This self-map therefore annihilates all positive cohomology with those coefficients and kills the obstruction. The finitely many stages give the claimed positive multiplier $M$ and an actual bundle. With the weak bundle trivial, choose a smooth connection flat on the spatial slice at the base parameter. In compatible global site frames, its true transports give weak links through the free field on every sufficiently fine regular periodic $N^4$ grid of this fixed torus. For matching orientations the four terms in $\sum_j a_jx_j$ give

$$
 \int_Z\operatorname{ch}_{10}(\mathcal P_W)
 =-\frac{12}{12!}\int_{Z\times T^4}c_3(C)^4
 =-\frac{288M^4}{12!}\ne0 .
$$

The construction proves existence of the multiplier and of a sufficiently fine spacing. [Upper bound and finite-stage realization](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7301907570)

`ARGUED` **Integral Chern classes of arbitrarily high order.** For every $D\ge2$ one smooth ordinary family of full-generation mass-$-1$ positive Wilson spaces over $\mathbb{CP}^D$ has $c_1=0$ and $c_j=m_jh^j$ with positive integers $m_j$ for every $2\le j\le D$. Here $h=c_1(\mathcal O(1))$. The family lies in the periodic vacuum component and is available on every sufficiently fine $N^4$ for the chosen $D$.

Orient the spatial torus by its integral generators $x_0,x_1,x_2,x_3$ and put $\alpha=x_0x_1+x_2x_3$. Its square integrates to two. There exist special unitary bundles $C,V$ of ranks three and two trivialized on the two base-point slices with

$$
\begin{gathered}
c_2(C)=0, \\
c_2(V)=M h\alpha, \\
c_3(C)=-M^2h^2\alpha
\end{gathered}
$$

for a positive integer $M$. Indeed $\mathbb{CP}^D\wedge T^4$ is simply connected, has free integral homology, and its positive cohomology has basis $h^ix_I$ with $i\ge1$ and $I$ nonempty. The characteristic map $(c_2(C),c_2(V),c_3(C))$ for $BSU(3)\times BSU(2)$ is a rational homotopy equivalence to $K(\mathbb Z,4)^2\times K(\mathbb Z,6)$. The quaternionic Hopf bundle and the octonionic almost-complex tangent bundle of $S^6$ detect the generators, using $SU(2)\to SU(3)\to S^5$ for the ranks. Each finite-dimensional lifting stage therefore has a finite obstruction coefficient group. The based map $[z_i]\mapsto[z_i^e]$ on projective space sends $h$ to $eh$. On the smash with the spatial identity it kills all positive cohomology with coefficients of exponent $e$. Precomposing at the successive Postnikov stages lifts the class triple $(0,h\alpha,-h^2\alpha)$ after finitely many such maps. The product $M$ of their degrees on $h$ gives the displayed classes. Pull back from the smash and sample a smooth connection flat at the parameter base point in special unitary site frames. The family passes through the free field with represented plaquette errors $O(N^{-2})$.

In the representation ring $W=2C+V+C^*V+1$. Write $c=c_2(V)$ and $d=c_3(C)$. All triple products of $c,d$ vanish since $\alpha^3=0$. The colour roots satisfy $z^3=d$ and the weak roots satisfy $z^2=-c$, giving the spatial-degree-four part $c^2/3+cd/2+d^2/60$ in $\operatorname{ch}(W)$. Integrating its negative over the spatial torus yields the positive Wilson character. The identity $\log c=\sum_{j\ge1}(-1)^{j-1}(j-1)!\operatorname{ch}_j$ then gives in $\mathbb Q[h]/(h^{D+1})$

$$
\begin{gathered}
\operatorname{ch}(\mathcal P_W)_{>0}=-\frac{2M^2}{3}h^2+M^3h^3-\frac{M^4}{30}h^4, \\
c(\mathcal P_W)=\exp\!\left(\frac{2M^2}{3}h^2+2M^3h^3+\frac{M^4}{5}h^4\right).
\end{gathered}
$$

Every integer $j\ge2$ is a sum of twos and threes, so the exponential has a positive coefficient in every degree from two through $D$. Integral cohomology makes it a positive integer. Thus the total Chern classes have no volume-independent upper order even though the ordinary rational Chern character vanishes above order ten. [Projective families and the total Chern class](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7302029994)

`ARGUED` **The sharp nilpotence exponent for higher characters.** On every ordinary fixed-site weak component let $I$ be the ideal of rational parameter cohomology generated by $\operatorname{ch}_j(\mathcal P_W)$ for $j\ge5$. Then $I^7=0$. There is a single 60-dimensional vacuum family on each sufficiently fine periodic grid for which $\operatorname{ch}_5(\mathcal P_W)^6\ne0$. The lower characters of orders two, three and four have nonzero powers of any prescribed order on sufficiently large projective parameter spaces.

For the upper bound use $u=c_1(C)$, $b=c_2(C)$, $c=c_2(V)$ and $d=c_3(C)$. Every contributing monomial for $\operatorname{ch}_{j+2}(W)$ has weight at least seven for weights $1,2,2,3$, so it has at least three factors. Each factor contributes positive spatial degree in the ordinary family. Four factors must each contribute a spatial degree-one class, and at least two belong to $b,c,d$ by the weight bound. With three factors the unique weight-seven-or-higher possibility involving $u$ is $ud^2$. Its coefficient vanishes since binomial expansion on the five roots and Newton's identities give

$$
\begin{gathered}
\operatorname{ch}_7(W)=-\frac{e_2 e_5}{24}
 =-\frac{(b+c-u^2)dc}{24}, \\
e_i=c_i(E).
\end{gathered}
$$

The three contributing factors must therefore belong to $b,c,d$ and have spatial degrees $1,1,2$ in some order. Every term after integration contains at least two of the twelve odd parameter classes which are the coefficients of $x_0,\ldots,x_3$ in $b,c,d$. Thirteen factors from this list always repeat an odd generator and vanish. Seven factors from $I$ already supply at least fourteen.

For sharpness put $Z=(S^3)^8\times(S^5)^4\times\mathbb{CP}^8$. Write $a_i,b'_i,t_i$ for the three lists of four spherical generators of degrees $3,3,5$, take the projective generator $h$, and set $\alpha=x_0x_1+x_2x_3$. Prescribe

$$
\begin{gathered}
A=\sum_i a_ix_i+h\alpha, \\
B=\sum_i b'_ix_i+h\alpha, \\
D_0=\sum_i t_ix_i+h^2\alpha .
\end{gathered}
$$

Actual $SU(3)\times SU(2)$ bundles on $Z\times T^4$ realize $u=0$, $c=MA$, $b+c=MB$, $d=M^2D_0$ for some $M>0$. Use the finite Postnikov lifting construction on $Z\wedge T^4$ for the characteristic classes $(B-A,A,D_0)$. At a stage with coefficient exponent $e$, precompose with degrees $e$ on the three-spheres, $e^2$ on the five-spheres and $h\mapsto eh$ on projective space. Every positive smash cohomology class with these coefficients vanishes under the self-map. The product of the exponents gives $M$. The two trivialized base-point slices allow compatible site frames and a true sampled connection through the free field. For all sufficiently fine grids the compact-parameter index gives $\operatorname{ch}_5(\mathcal P_W)=M^4\int_{T^4}ABD_0/24$.

Let $J_{ij}=\int_{T^4}x_ix_j\alpha$, so $J$ has two standard symplectic pairs. The matrix of the exterior two-form $\int ABD_0$ on the twelve odd generators is, up to overall sign, $Q\otimes J$, where

$$
\begin{gathered}
Q=\begin{pmatrix}0&h^2&h\\ h^2&0&h\\h&h&0\end{pmatrix}, \\
\det Q=2h^4, \\
\left|\int_Z\operatorname{ch}_5(\mathcal P_W)^6\right|=4\cdot6!\left(\frac{M^4}{24}\right)^6 .
\end{gathered}
$$

Indeed the determinant of the skew matrix over $\mathbb Q[h]$ is $16h^{16}$, so its Pfaffian is $\pm4h^8$, which survives on $\mathbb{CP}^8$. Its sixth exterior power uses all twelve spherical generators. [Uniform exponent and the family attaining it](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7302106974)

`ARGUED` **The reduced character algebra.** Across finite volumes let $\mathcal A$ be the rational polynomial algebra of positive Wilson characters modulo the identities on all ordinary families. The same definition can use just the vacuum component. In both cases $I$ is exactly its nilradical and

$$
 \mathcal A/I=\mathbb Q[\operatorname{ch}_2,\operatorname{ch}_3,\operatorname{ch}_4]
$$

is freely polynomial. To test independence take four projective factors with generators $h_i$ and set $A=h_1,B=h_2,C'=h_3^2,D'=h_4^2$. For $\xi=x_0x_1$, $\eta=x_2x_3$, lift $u=b=0$, $c=M(A\xi+B\eta)$ and $d=M^2(C'\xi+D'\eta)$ by the same coordinate-power construction on the smash with $T^4$. All higher characters vanish there, while the three lower ones are

$$
 -\frac{2M^2}{3}AB,\qquad -\frac{M^3}{2}(AD'+BC'),\qquad -\frac{M^4}{30}C'D' .
$$

The Jacobian minor of the three underlying polynomials in $A,B,C'$ is $D'(BC'-AD')\ne0$. Substituting the four independent $h_i$ and allowing the projective dimension of each factor to exceed the total degree of any polynomial to be tested preserves this independence, for every multiplier $M>0$. Thus the quotient is reduced. Together with $I^7=0$ this identifies the nilradical. [Reduced character algebra](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7302152439)

`ARGUED` **Every finite stable order with vanishing integral Chern classes.** For each $n\ge2$ there is an ordinary smooth lens-space family using the weak $SU(2)$ subgroup in the periodic vacuum component, for which the full-generation mass-$-1$ positive Wilson bundle satisfies

$$
\begin{gathered}
c(\mathcal P_W)=1, \\
\operatorname{ord}_{\widetilde K^0}([\mathcal P_W]-\operatorname{rank}\mathcal P_W)=n .
\end{gathered}
$$

The same compact family works at every sufficiently fine spacing for its smooth data.

Choose $D\ge3$ with $n\mid H=\operatorname{lcm}(1,\ldots,D-1)$, and put $t=H/n$. Use the projective family with trivial colour and $c_2(V)=Mh(x_0x_1+x_2x_3)$ on $\mathbb{CP}^D\times T^4$. The finite Postnikov lift for $c_2:BSU(2)\to K(\mathbb Z,4)$ gives $M>0$, with trivializations at the base-point slices. For $W=7+4V$ the reduced positive class has only $\operatorname{ch}_2=-kh^2$, with $k=2M^2/3$ a positive integer by integrality of $c_2$. Write $a=[\mathcal O(1)]-1$ and $\ell=\log(1+a)$. Since the projective $K$ ring $\mathbb Z[a]/a^{D+1}$ is torsion-free, the reduced class there equals $-k\ell^2$. A projective coordinate-power map sending $h$ to $mh$ changes this to $-km^2\ell^2=-tq\ell^2$. Choosing $m$ a multiple of $t$ times any required common denominator makes $q=km^2/t$ divisible by that denominator.

Pull back to the unit circle bundle of $\mathcal O(1)^{\otimes q}$, the lens space $L^{2D+1}(q)$. The ordinary and complex $K$ Gysin sequences give, for $1\le j\le D$,

$$
\begin{gathered}
H^{2j}(L^{2D+1}(q);\mathbb Z)=(\mathbb Z/q)h^j, \\
K^0(L^{2D+1}(q))=\mathbb Z[a]/(a^{D+1},g_q), \\
g_q=(1+a)^q-1 .
\end{gathered}
$$

The projective total Chern class is $\exp(tq h^2)$. If $D!\mid q$, every positive coefficient is a multiple of $q$, so it vanishes after pullback. For the stable order, the unique rational quotient by $g_q=qa+O(a^2)$ through degree $D-1$ is integral precisely when the corresponding integral numerator is in the relation ideal modulo $a^{D+1}$. Using $z/(e^z-1)=1+\sum_{r\ge1}\beta_rz^r$, one has

$$
 \frac{q\ell^2}{g_q}=\ell+\sum_{r=1}^{D-2}\beta_r q^r\ell^{r+1}\pmod{a^D}.
$$

Choose $q$ also divisible by the denominators of all coefficients of $\beta_r\ell^{r+1}$ through degree $D-1$ in this finite sum. The terms after $\ell$ are then integral. Thus $s$ annihilates the reduced class exactly when $st\ell$ is integral through degree $D-1$, or equivalently $H\mid st$ from the coefficients $(-1)^{i-1}/i$ of the logarithm. The least positive $s$ is $n$. [Lens families of every Chern-invisible stable order](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7302245942)

`ARGUED` **Detection of the stable order.** An additive character on the reduced lens $K$ group detects the missing order. Choose integers $b_i$ with $\sum_{i=1}^{D-1}b_i(-1)^{i-1}H/i=1$, possible since the $H/i$ have greatest common divisor one. For an integral augmentation polynomial $f$ set

$$
\begin{gathered}
\Phi([f])=-\sum_{i=1}^{D-1} b_i[a^i]\frac{f(a)}{g_q(a)}\pmod{\mathbb Z}, \\
\Phi([\mathcal P_W]-\operatorname{rank}\mathcal P_W)=\frac1n\pmod{\mathbb Z}.
\end{gathered}
$$

An integral multiple of $g_q$ alters the quotient by integral coefficients, so $\Phi$ is well defined. Its value follows from $f/g_q\equiv-t\ell$ modulo integral coefficients through degree $D-1$. On the vacuum component the positive rank is $r=30N^4$. For sufficiently fine $N$, $2r\ge2D+1$, the dimension of the lens base. The sphere fibres $U(k+1)/U(k)=S^{2k+1}$ give injective stabilization of rank-$k$ bundles on bases of dimension at most $2k$. Therefore $s\ge1$ copies of this positive generation admit an ordinary global smooth unitary basis exactly when $n\mid s$. [Torsion character and exact number of copies](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7302288329)

`ARGUED` **Optimal dimensions for square-free order.** For square-free $n$ with largest prime factor $p$, the least possible parameter dimension is $2p+2$ among finite CW complexes and $2p+3$ among closed oriented smooth manifolds. For a reduced stable class with $c=1$ on a finite CW complex, the rational Chern character vanishes, so the rational character isomorphism makes the class torsion of finite order. Multiplying by the prime-to-$p$ part of that order gives a class of $p$-power order with total Chern class still one by the Whitney formula. This class lies in skeletal filtration $F^{2p+2}$. On $F^{2i}/F^{2i+1}$ a relative Bott cochain on the $2i$-cells is multiplied by $(-1)^{i-1}(i-1)!$ under $c_i$, by the sphere normalization and Newton's identities. If $c_i=0$ the multiplied cochain is a coboundary, hence the multiplied symbol is zero. For $i\le p$ this factor is prime to $p$, and the odd filtration quotients vanish. At dimension $2p+2$ the top filtration piece is torsion-free on a closed oriented manifold, since the top integral cohomology is free and the incoming $K$ spectral-sequence differentials have torsion image. For attainment take $D=p+1$, as $n\mid\operatorname{lcm}(1,\ldots,p)$. The lens family has dimension $2p+3$. Restriction to its $2p+2$-skeleton preserves the order, since the quotient is an odd sphere with vanishing reduced $K^0$. [Optimal dimensions for square-free order](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7302335454)

`ARGUED` **Testing every rational character identity on the ordinary vacuum component.** Take $g=u,b,c,d_3$ of cohomological degrees $2,4,4,6$ for the defining two blocks, with $d_3=c_3(C)$. For each nonempty set of axes $I\subset\{0,1,2,3\}$ of size $|I|<\deg g$, introduce $y_{g,I}$ of degree $\deg g-|I|$. Let $R$ be the free graded-commutative rational algebra on these 19 even and 28 odd generators. With spatial exterior generators $x_i$ and their ordered products $x_I$, form

$$
\begin{gathered}
\bar g=\sum_I y_{g,I}x_I, \\
\sum_{k=0}^5 e_k s^k=(1+\bar u s+\bar b s^2+\bar d_3 s^3)(1-\bar u s+\bar c s^2).
\end{gathered}
$$

Compute the five-root power sums $p_m$ by Newton's identities with $p_0=5$. The contribution of $E$ and the dual exterior square gives

$$
\begin{gathered}
T_m=\frac1{m!}\left[p_m+\frac{(-1)^m}{2}
 \left(\sum_{k=0}^m\binom mk p_kp_{m-k}-2^mp_m\right)\right], \\
F_j=-[x_0x_1x_2x_3]T_{j+2}.
\end{gathered}
$$

Move the spatial classes to the right with the graded signs before taking the coefficient. For any rational polynomial $P$ in the positive Chern characters, its vanishing on every ordinary weak vacuum family at every finite volume is equivalent to $P(F_1,F_2,\ldots)=0$ in $R$. One can set $F_1=0$ and $F_j=0$ for $j>10$. For the forward calculation on any family, the reconstructed classes have zero spatial-degree-zero terms by the fixed site frames, and zero purely spatial terms by a path to the free field. Their mixed coefficients therefore define a homomorphism out of $R$. Negative spatial integration in the Wilson index sends $F_j$ to $\operatorname{ch}_j(\mathcal P_W)$.

For the converse and any fixed cohomological degree bound $d$, form one parameter manifold $Z$ with a separate sphere $S^r$ for every odd generator of degree $r$, and a separate $\mathbb{CP}^L$, $L\ge\max(2,d)$, for every even generator of degree $r$. Assign the corresponding spherical class or projective class $h^{r/2}$ to each generator. The product basis makes this assignment injective through degree $d$. The four assigned $\bar g$ come from $Z\wedge T^4$. The map $(u,b,c,d_3)$ from $BG$ to $K(\mathbb Z,2)\times K(\mathbb Z,4)^2\times K(\mathbb Z,6)$ is a rational homotopy equivalence since it identifies the polynomial rational cohomology rings of simply connected finite-type spaces. Its fibre homotopy groups in the required range are finite. At each relative Postnikov stage precompose with based maps of the coefficient exponent $e$ on each sphere and the coordinate-power map $h\mapsto eh$ on each projective factor, smashed with the spatial identity. The smash is simply connected and has free homology. Every positive reduced basis class contains a parameter factor, so the corresponding finite-coefficient obstruction vanishes. The resulting actual $G$ bundle scales each independent assigned generator by a positive integer and preserves injectivity through degree $d$. The two trivialized slices give compatible site frames and true transports through the free field. Compactness gives the weak bound on every sufficiently fine periodic grid. Thus this one smooth family simultaneously detects every nonzero polynomial value through degree $d$. [Full calculation and realization](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7302408394)

`ARGUED` **A prescribed smooth background.** For a component through true sufficiently fine samples of a specified smooth background $P_0$ with its connection, replace $\bar u$ by $m+\bar u$, where $m=c_1(C_0)$ is the purely spatial determinant flux. This gives the same complete test and one detecting family through that background in each bounded degree. Pure spatial parts of $b,c$ consume all four spatial degrees and affect only the rank. To identify $m$ on every family, sum the principal colour-determinant plaquette angles on each coordinate two-torus with the sampled Chern orientation. In units of $2\pi$ this is an integer, constant along weak-field paths. Repeated-link subdivision copies the old slices or adds identity plaquettes, preserving the sum. The reconstructed connection reproduces all final edges and has determinant curvature times each face area below $\pi$, so abelian Stokes identifies the flux with its $c_1(C)$. The same argument on the initial true samples gives $c_1(C_0)$.

In the lifting construction keep the reference bundle fixed on $\{z_0\}\times T^4$ and a trivial bundle on $Z\times\{0\}$. Add the prescribed mixed classes relative to their union. The characteristic map induces an isomorphism on $\pi_2$ by the determinant section and its simply connected kernel, so its homotopy fibre and all the partial Postnikov bases are simply connected. The obstruction coefficient systems are constant. The relative cohomology is that of the smash, and the parameter self-maps fix the given lift on the two slices and kill each relative obstruction. Choose a connection and site frames agreeing with the background at $z_0$. For all $j\ge5$ the formal polynomial $F_j$ itself is independent of $m$: a pure $m$ leaves room for at most two further factors, and the sole possibility at weight at least seven, $ud_3^2$, has zero coefficient. [Character test in a fixed smooth background](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7302475645)

`ARGUED` **Sharp powers of the individual higher characters.** For orders $j=5,\ldots,10$ the largest nonzero powers are

$$
\begin{array}{c|rrrrrr}
 j&5&6&7&8&9&10\\ \hline
 \max s&6&5&3&2&1&1
\end{array}
$$

One family through the chosen background attains all six powers. To see the counts, write $d=c_3(C)$ here and take the spatial-degree-four coefficient after the Newton calculation. At order six the only length-three term is proportional to $-d^2(4b+21c)$. Every length-four term containing $u$ also contains $d$. With $k$ cubic terms and $6-k$ quartic terms, a nonzero sixth power would need $2k+4(6-k)\le16$ odd slots, so $k\ge4$. Each cubic term uses at least one of the four odd $d$ slots, so $k\le4$. At $k=4$ the cubics exhaust the $d$ slots and use no $u$ slots. The two remaining quartics must then supply all four $u$ slots, which is impossible because every quartic containing $u$ also uses a $d$ slot. For the fifth power allow a symplectic spatial-degree-two term only in $d$. Four cubics pair the four odd slots of $4b+21c$ with the four of $d$. The remaining quartic at $4b+21c=0$, $u=0$ is proportional to $-95735c^4/256$, giving a nonzero fifth power.

At orders seven through ten the normalized input polynomials are $Q_7=cd(2b^2+5bc+2c^2-du)$, $Q_8=d^2(3b^2+36bc+63c^2-du)$, $Q_9=cd^3$, and $Q_{10}=d^4$. At order seven a fourth power would require four $u$ slots and hence eight $d$ slots. At order eight each factor uses at least two $d$ slots, and in the last two rows it uses three or four.

Write $\langle f\rangle=[x_0x_1x_2x_3]f=\int_{T^4} f$ with the parameter generators placed first. For a length-four monomial, with $(w)_i$ the coefficient of $x_i$ in $w$, the coefficient rule is

$$
 \langle w_1w_2w_3w_4\rangle
 =\sum_{\pi\in S_4}\operatorname{sgn}(\pi)\,
 (w_1)_{\pi(0)}(w_2)_{\pi(1)}(w_3)_{\pi(2)}(w_4)_{\pi(3)} .
$$

The six swaps of spatial generators past odd parameter generators have positive total sign. Order the parameter generators in groups $u,b,c,d$ with ascending axis indices in each group. The coefficient of $u_3b_0b_1b_2b_3c_0c_1c_2d_0d_1d_2d_3$ in $\langle Q_7\rangle^3$ is $1152$. The alternating sum gives $-96$ in $\langle b^2cd\rangle^2\langle ucd^2\rangle$, and the matching terms in the cube multiply this by $3\cdot2^2\cdot(-1)$. Since $\operatorname{ch}_7(\mathcal P_W)=(-252/9!)\langle Q_7\rangle$, the coefficient in its cube is $1152(-252/9!)^3=-1/2592000$. At order eight the square $\langle b^2d^2\rangle^2$ gives $96$ on the product of all four $b$ and all four $d$ slots. The first powers of the last two rows are nonzero by the same expansion. [Individual powers and coefficient calculation](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7302546404)
