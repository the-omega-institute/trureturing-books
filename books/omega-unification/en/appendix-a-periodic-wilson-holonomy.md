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
