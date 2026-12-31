# A uniform admissible domain for the native relative determinant line {#sec-ou-apph-native-uniform-admissible-line}

The actual light volume line of [H.4.5](appendix-h-h16-common-sources.md#sec-ou-apph-h16-volumes) has a smooth full-site-equivariant unit section on one strict admissible domain independent of finite periodic lattice volume. The same domain gives a uniform absolute gap for the unchanged ordered native operator at mass $139/40$. The proof retains the complete $R_{16}$ and establishes the uniform comparison directly in arbitrary unital C*-algebras, rather than replacing a fixed-grid problem by an eventual fine-grid assertion.

The two existing inputs are the native free-symbol integral class calculation and the ordinary full-generation section theorem. The former is reproduced in Section 3. The latter is stated with its precise scope in Section 6 and used with explicit spin, complement, matter-duality and boundary-character identifications. The additional uniform comparison is proved in Section 4. No continuum-index theorem is needed in the new comparison.

## 1. Data and statement

Let $\Lambda\subset\mathbb Z^4$ be any full-rank subgroup and let

$$
 \Gamma=\mathbb Z^4/\Lambda,\qquad
 G=S(U(3)\times U(2)),\qquad K=G^\Gamma.
 \tag{1}
$$

All coordinate edges are in the original directions $e_1,e_2,e_3,e_4$. There is no change of lattice basis. Fix an arbitrary character $\eta:\Lambda\to U(1)$. One realization of the finite site space is by functions on $\mathbb Z^4$ satisfying $f(x+\lambda)=\eta(\lambda)f(x)$, with norm the sum over any set of coset representatives. Choosing representatives instead realizes it as an ordinary finite direct sum with scalar phases on wrapping edges. These are unitarily equivalent descriptions. The same character is used for every species, including the sterile species.

Write $D=\mathbb C^3\oplus\mathbb C^2$ for the defining representation and set

$$
 E_c=D^*\oplus\Lambda^2D,\qquad
 E=E_c\oplus\mathbf1=R_{16},\qquad
 V=\ell^2_\eta(\Gamma,E).
 \tag{2}
$$

The symbols $D$ and $E$ also denote the corresponding associated bundles when a family is considered. Links $U_i(x)\in G$ are transport from $x+e_i$ to $x$. For a unitary coefficient representation $F$, the four unitary shifts are

$$
 (T_i^Ff)(x)=F(U_i(x))f(x+e_i).
 \tag{3}
$$

The character is understood in (3). For $F=E$ suppress the superscript and define, exactly in this order,

$$
 T_5=(T_1T_2T_3T_4)^*.
 \tag{4}
$$

Use the Pauli matrices $X,Y,Z$, and fix

$$
 \begin{split}
 (\gamma_1,\gamma_2,\gamma_3,\gamma_4)
   &=(X\otimes I,Y\otimes I,Z\otimes X,Z\otimes Y),\\
 \chi&=\gamma_1\gamma_2\gamma_3\gamma_4
       =\operatorname{diag}(-1,1,1,-1),\\
 A&=I_4-\frac{1-1/\sqrt5}{4}J_4,\\
 v_j&=\sum_{\mu=1}^4\gamma_\mu A_{\mu j}\quad(j\le4),
 \qquad v_5=-\sum_{j=1}^4v_j.
 \end{split}
 \tag{5}
$$

Here every entry of $J_4$ is one. The operator in question, on $\mathbb C^4\otimes V$, is

$$
 H(T)=\frac{61}{40}\chi\otimes I+
 \sum_{j=1}^5\left(
     \frac{\chi(v_j-I)}2\otimes T_j+
     \left(\frac{\chi(v_j-I)}2\otimes T_j\right)^*\right).
 \tag{6}
$$

Thus its mass is $139/40$, since $5-139/40=61/40$. Define

$$
 P=\mathbf1_{(0,\infty)}(H)=\frac{1+\operatorname{sign}H}{2},
 \qquad Q=\frac{1+\chi}{2}\otimes I_V.
 \tag{7}
$$

Only on a gap domain is $P$ used. The determinant convention is the actual light-source convention:

$$
 \mathcal L=\det\operatorname{Ran}Q
              \otimes(\det\operatorname{Ran}P)^*.
 \tag{8}
$$

In particular, (8) is neither $\det P$ nor the determinant of the opposite relative virtual bundle. The light map is $2QP:P\to Q$. Its zero modes are not removed. A determinant means the top complex exterior power, with $\det0=\mathbb C$; direct sums use a fixed wedge order. Changing a fixed species order gives a fixed determinant isomorphism and does not affect existence of a section.

For the coordinate plaquette let

$$
 U_{ij}(x)=U_i(x)U_j(x+e_i)U_i(x+e_j)^{-1}U_j(x)^{-1},
 \quad
 e_{ij}^D=\max_x\|I-D(U_{ij}(x))\|,
 \quad S_D=\sum_{i<j}e_{ij}^D.
 \tag{9}
$$

All norms are operator norms. Let $X_\sigma=\{U:S_D(U)<\sigma\}$, an open invariant subset of the finite product of link groups.

::: {.theorem #thm-ou-apph-native-uniform-admissible-line title="A uniform gap and an equivariant unit section for the native light line" status="written-proof" proof="pf-ou-apph-native-uniform-admissible-line" source="Theorem 1" repository="https://github.com/the-omega-institute/trureturing-books" request="https://github.com/the-omega-institute/trureturing-requests/issues/4574"}
There are numbers $\sigma>0$ and $g>0$, independent of $\Lambda,\Gamma,\eta,U$, and the component of $X_\sigma$, such that

$$
 |H(U)|\ge gI\qquad(U\in X_\sigma).
 \tag{10}
$$

On $X_\sigma$, the line (8) has a smooth unit section $s_{\Gamma,\eta}$ satisfying

$$
 s_{\Gamma,\eta}(kU)=k\,s_{\Gamma,\eta}(U)\qquad(k\in K).
 \tag{11}
$$

The assertion holds on the entire set, hence on every component, without a free-action assumption. The section may depend on the fixed character. Its associated section is also defined for every principal $K$-bundle with an equivariant family of admissible links, including nontrivial site bundles and the Borel construction. All identities used to obtain it are integral stable bundle identities; no torsion class is discarded.
:::

This is a written proof, with no matching Lean kernel verification; the formalization request is [4574](https://github.com/the-omega-institute/trureturing-requests/issues/4574).

## 2. Credited sources and standard tools

The following sources fix the calculations and conventions used here.

1. Auric and Lexa, *Omega Unification*, [*Integral family index of the ordered native five-step kernel*, Sections 1–8](https://github.com/the-omega-institute/trureturing-books/blob/320e9ccdcc988cb0fa902d11c300797adb115457/books/omega-unification/en/appendix-h-native-integral-family-index.md). Sections 3–5 give the free class and the product/direct-sum argument for a fixed smooth compact family. Its Theorem 1 does not assert the uniform fixed-grid result proved here. The necessary free calculation is reproduced in full here.
2. The same work, [the ordinary equivariant section theorem of Chapter 7.2](ch07-s02-lattice-weyl-and-taste-matching.md#ou-ordinary-wilson-index), with its [fixed English source, lines 233–322](https://github.com/the-omega-institute/trureturing-books/blob/a825f06fc69bfa8d832024fd7168bdb47f6e1e55/books/omega-unification/en/ch07-s02-lattice-weyl-and-taste-matching.md#L233): the full ordinary four-direction mass-$-1$ generation has a smooth full-site-equivariant positive determinant section on $S_W<1/5$, for arbitrary periodic/skew periods and a fixed common scalar character. Its compact-family, nontrivial-site-bundle, refinement and descent proof is included there. The explicit ordinary spin and shift convention also appears at [lines 659–665](https://github.com/the-omega-institute/trureturing-books/blob/a825f06fc69bfa8d832024fd7168bdb47f6e1e55/books/omega-unification/en/ch07-s02-lattice-weyl-and-taste-matching.md#L659).
3. [H.4.1 and H.4.5](appendix-h-h16-common-sources.md) fix (2), (6)–(8) and distinguish a section from Kato-parallel transport.
4. [*A weak Higgs doublet and the five-step Weyl determinant line*](appendix-h-native-higgs-weyl-line.md) gives the spin conjugation used below and its real-character restriction when the character is held unchanged. Its rough-field obstruction uses the reported periodic inertia inputs at their stated scope. Neither those numbers nor that obstruction is a premise of this proof.

The eventual lattice-index theorems of Kubota ([arXiv:2009.03570v1](https://arxiv.org/abs/2009.03570v1)) and Yamashita ([arXiv:2007.06239v3](https://arxiv.org/abs/2007.06239v3)) are not used as uniform theorems here. [*A reflection-positive gauge–Higgs measure with a uniform five-step Wilson gap*, proof Section 2.3](appendix-h-native-higgs-positive-weight.md) already contains a quantitative small-commutator gap argument in its stated setting. We use a dimension-independent C*-algebra proof instead; no global novelty of gap arguments or of the standard tools is claimed.

We use continuous functional calculus and these standard integral C*-algebra K-theory facts: exactness of $K_0$ at the middle term of an extension, and

$$
 K_0\!\left(\bigoplus_n B_n\right)=\bigoplus_nK_0(B_n),
 \tag{12}
$$

where the algebra direct sum consists of norm-null sequences and is generally nonunital. We never identify $K_0(\prod B_n)$ with a product of groups. We also use Bott periodicity $\widetilde K^0(S^4)=\mathbb Z$ and the degree action on that group. These are the same standard tools specified in the native source. The application to equivariant bundles will be constructed explicitly rather than inferred from rational characteristic forms.

::: {.proof #pf-ou-apph-native-uniform-admissible-line}

## 3. The free native symbol and its integral class

For four commuting scalar phases $t_j=e^{i\theta_j}$, define $t_5=(t_1t_2t_3t_4)^{-1}$, so $\theta_5=-\sum_{j\le4}\theta_j$ modulo $2\pi$. The adjoint in (6) gives exactly

$$
 h(\theta)=\chi\bigl(b(\theta)+i\sum_\mu\gamma_\mu F_\mu(\theta)\bigr),
 \quad b=\frac{61}{40}-\sum_{j=1}^5\cos\theta_j,
 \quad F=A\bigl((\sin\theta_j)_{j=1}^4-\sin\theta_5\,\mathbf1\bigr).
 \tag{13}
$$

Indeed $(\chi v_j)^*=-\chi v_j$. The five matrices $a_0=\chi$ and $a_\mu=i\chi\gamma_\mu$ are Hermitian, traceless, pairwise anticommuting involutions. Consequently

$$
 h^2=(b^2+|F|^2)I_4.
 \tag{14}
$$

The eigenvalues of $A$ are $1,1,1,1/\sqrt5$, so $F=0$ if and only if the five sines agree. Choose $t\in[-\pi/2,\pi/2]$ with that sine, and let $k$ of the five angles be $\pi-t$, with the others $t$, modulo $2\pi$. Closure and the cosine sum read

$$
 (5-2k)t+k\pi=0\pmod{2\pi},\qquad
 \sum_j\cos\theta_j=(5-2k)\cos t.
 \tag{15}
$$

For $k\ge2$ the latter sum is at most one. For $k=1$, the only allowed $t$ are $\pm\pi/3$, and that sum is $3/2$. In these cases $b>0$. For $k=0$ the possibilities are $t=0,\pm2\pi/5$, with cosine sums $5$ and $5(\sqrt5-1)/4$. Both exceed $61/40$, since $50\sqrt5>111$. They give $b<0$. The endpoint values $t=\pm\pi/2$ do not satisfy closure. Thus $b$ and $F$ never vanish simultaneously. Compactness gives the fixed positive number

$$
 \delta=\min_{\theta\in\mathbb T^4}\sqrt{b^2+|F|^2}>0.
 \tag{16}
$$

Define the separate reference symbol

$$
 h_o(\theta)=\chi\left(3-\sum_{j=1}^4\cos\theta_j
                        +i\sum_{j=1}^4\gamma_j\sin\theta_j\right).
 \tag{17}
$$

It will be evaluated on the same four original shifts; it is not substituted for (6). With $r_j=1-\cos\theta_j\ge0$, its squared scalar norm is

$$
 (\sum_jr_j-1)^2+\sum_j(2r_j-r_j^2)
       =1+2\sum_{i<j}r_ir_j\ge1.
 \tag{18}
$$

Both positive symbols have rank two: each matrix is traceless and its square is a strictly positive scalar, so its two possible eigenvalues have equal multiplicities. Put $p=\mathbf1_{(0,\infty)}(h)$, $p_o=\mathbf1_{(0,\infty)}(h_o)$, and $q=(1+\chi)/2$. We now verify the integral identity

$$
 [p]-[q]=3([p_o]-[q]),\qquad
 [p]+4[\mathbf1]=3[p_o]\quad\hbox{in }K^0(\mathbb T^4).
 \tag{19}
$$

Normalize the coefficient vectors of (13) and (17) to maps $n,n_o:\mathbb T^4\to S^4$, using ambient coordinate order $(b,F_1,F_2,F_3,F_4)$. At the south pole the $F$-coordinate chart has negative boundary orientation. Its three preimages for $n$ have all first four angles equal to $t=0,\pm2\pi/5$. There

$$
 dF=\cos t\,A(I+J_4)d\theta,\qquad
 \det\bigl(\cos t\,A(I+J_4)\bigr)=\sqrt5\cos^4t>0.
 \tag{20}
$$

Normalization multiplies by a positive scalar at that pole. Each preimage therefore has degree $-1$, so $\deg n=-3$. For $n_o$, the south pole has just the preimage zero, with positive kinetic derivative; thus $\deg n_o=-1$.

On $S^4$ let $p_S(x)=(1+\sum_{\mu=0}^4x_\mu a_\mu)/2$ and $\alpha=[p_S]-[q]\in\widetilde K^0(S^4)$. Then $p=n^*p_S$ and $p_o=n_o^*p_S$. Since $S^4$ is 3-connected, maps from the four-dimensional CW complex $\mathbb T^4$ to $S^4$ are classified by their integral $H^4$ class, hence by degree. This follows from the cell-extension obstruction, with no lower obstruction and coefficient $\pi_4(S^4)=\mathbb Z$ in degree four. Let $d_3:S^4\to S^4$ have degree three. It follows that $n\simeq d_3\circ n_o$. A degree-three map acts by three on reduced complex K-theory, by the pinch-and-fold representative and additivity of reduced K-theory (equivalently the degree action on the Bott group). Pulling back $\alpha$ proves (19). In particular, (19) is not a rational Chern-character identity.

## 4. A uniform comparison for arbitrary almost commuting unitaries

For four unitaries $u_1,\ldots,u_4$ in any unital C*-algebra $B$, define $u_5=(u_1u_2u_3u_4)^*$, define $H(u)\in M_4(B)$ by (6), and define

$$
 H_o(u)=\chi\left(3I-\sum_{j=1}^4\frac{u_j+u_j^*}{2}
                         +\sum_{j=1}^4\gamma_j\frac{u_j-u_j^*}{2}\right).
 \tag{21}
$$

These are self-adjoint. They have uniform norm bounds independent of $B$ because their formulas contain a fixed finite number of fixed spin coefficients and unitary words.

**Uniform comparison lemma.** There is $\varepsilon_*>0$, depending only on (5)–(6) and (21), such that for every unital $B$ and every such tuple with

$$
 \max_{i<j}\|[u_i,u_j]\|<\varepsilon_*,
 \tag{22}
$$

the two operators have absolute gaps at least $\delta/2$ and $1/2$, respectively, and their positive projections $P(u),P_o(u)$ satisfy

$$
 [P(u)]+4[1_B]=3[P_o(u)]\quad\hbox{in }K_0(B).
 \tag{23}
$$

First suppose that no uniform commutator threshold ensures both asserted gaps. For each $n$ choose a unital $B_n$ and a tuple $u_{j,n}$ with commutators less than $1/n$ for which at least one asserted gap fails. Form

$$
 \mathcal A=\prod_n B_n,\qquad
 \mathcal I=\bigoplus_nB_n=\{(b_n):\|b_n\|\to0\},\qquad
 \mathcal D=\mathcal A/\mathcal I,
 \tag{24}
$$

and write $\pi$ for the quotient map, also on matrices. The images $w_j=\pi((u_{j,n})_n)$ commute exactly and are unitary. Therefore there is a unital *-homomorphism

$$
 \Phi:C(\mathbb T^4)\to\mathcal D,\qquad \Phi(t_j)=w_j.
 \tag{25}
$$

The ordered definition is preserved exactly in the quotient:

$$
 \pi((u_{5,n})_n)=(w_1w_2w_3w_4)^*.
 \tag{26}
$$

It follows directly from the finite formulas that $\pi((H(u_n))_n)=\Phi(h)$ and $\pi((H_o(u_n))_n)=\Phi(h_o)$. Their quotient spectra avoid $(-\delta,\delta)$ and $(-1,1)$. To translate this to coordinate gaps, choose a continuous real function $f$ equal to one on $[-\delta/2,\delta/2]$ and zero outside $(-\delta,\delta)$. Functional calculus in (24) gives

$$
 \pi((f(H(u_n)))_n)=f(\Phi(h))=\Phi(f(h))=0.
 \tag{27}
$$

Hence $\|f(H(u_n))\|\to0$. A spectral point in the indicated closed middle interval would make this norm at least one. Thus there are no such spectral points for all sufficiently large $n$. The same argument with $1/2,1$ applies to $H_o$. Both asserted gaps then hold for every sufficiently large $n$, contradicting the choice of every tuple. A positive common gap threshold $\varepsilon_g$ therefore exists.

Now suppose there is no further positive threshold for (23). Choose $B_n,u_{j,n}$ with commutators less than $\min(\varepsilon_g/2,1/n)$ for which (23) fails. Both gaps already hold. Thus the projection sequences belong to matrix algebras over $\mathcal A$. A fixed continuous function agreeing with the positive spectral step on all these uniformly gapped spectra shows that their quotient images are $\Phi(p)$ and $\Phi(p_o)$. By (19), the class

$$
 x=[(P(u_n))_n]+4[1_{\mathcal A}]-3[(P_o(u_n))_n]
            \in K_0(\mathcal A)
 \tag{28}
$$

maps to zero in $K_0(\mathcal D)$. Exactness for (24) supplies $y\in K_0(\mathcal I)$ with $x=\iota_*(y)$. By (12), $y$ has only finitely many nonzero coordinate classes. Coordinate evaluation of (28) consequently gives (23) for every sufficiently large $n$, a contradiction. Choose $\varepsilon_*>0$ smaller than the gap and class thresholds. This proves the lemma.

The contradiction sequences in this proof are arbitrary tuples in arbitrary algebras. No lattice size, parameter dimension, connection interpolation, refinement or eventually chosen family occurs in the lemma. This is precisely why it supplies a uniform threshold, whereas applying the quoted native family theorem by itself would not.

## 5. Plaquettes, the full site action, and original site terms

For $a\in G$, unitarity of its defining matrix and the restriction of $D(a)\otimes D(a)$ to the antisymmetric tensors give

$$
 \|I-D^*(a)\|=\|I-D(a)\|,\qquad
 \|I-\Lambda^2D(a)\|\le2\|I-D(a)\|.
 \tag{29}
$$

For the second inequality use $b\otimes b-I=(b-I)\otimes b+I\otimes(b-I)$ with $b=D(a)$. Restriction cannot increase norm. Consequently the plaquette defect for either $E=R_{16}$ or $W=D\oplus(\Lambda^2D)^*$ is at most twice the defining defect, plane by plane:

$$
 S_E\le2S_D,\qquad S_W\le2S_D.
 \tag{30}
$$

The sterile summand contributes zero defect. Here $S_F$ means the same sum of plane maxima as in (9), using representation $F$.

For the shifts on any of the periodic/skew graphs in (1), the two products $T_iT_j,T_jT_i$ have the same endpoint permutation. Their transport ratio is the represented plaquette, up to a unitary conjugation or inversion according to the basepoint convention. Their scalar boundary factors agree, since a flat character gives the same factor to the two paths with equal lifted endpoints. Multiplication by the inverse of one unitary product gives

$$
 \|[T_i,T_j]\|=\max_x\|I-E(U_{ij}(x))\|
                 \le2e_{ij}^D.
 \tag{31}
$$

This argument is on the universal coordinate lattice before taking the quotient, so it also covers short, identified or skew coordinate cycles. It does not presume that the four periods form a rectangular box.

Choose once and for all

$$
 \sigma=\min(\varepsilon_*/4,1/20),\qquad g=\delta/2.
 \tag{32}
$$

For $U\in X_\sigma$, (31) gives commutators strictly below $\varepsilon_*$. The uniform lemma already proves (10) pointwise, including the sterile block.

For the required global, equivariant information apply the lemma to one larger algebra, not just separately at each field. The underlying site space $V$ is a fixed finite-dimensional unitary $K$-representation, with site action $\rho(k)$. Let

$$
 \mathcal B=\{f\in C_b(X_\sigma,\operatorname{End}V):
      f(kU)=\rho(k)f(U)\rho(k)^{-1}\text{ for every }k,U\}.
 \tag{33}
$$

This is a norm-closed unital C*-algebra: continuity, boundedness and the covariance equation are preserved by sums, products, adjoints and uniform limits. Every $T_i(U)$ belongs to it. Endpoint cancellation proves the covariance, including all character seams; multiplication in the exact order proves the same for $T_5$. Their norms are one. The commutator bounds (31) are uniform over the entire $X_\sigma$, with supremum at most $2\sigma<\varepsilon_*$. Thus the lemma applies in $\mathcal B$ itself. Denote by $P_o$ the positive projection of (21) on the full $E$ site space. It gives

$$
 [P]+4[1_{\mathcal B}]=3[P_o]\quad\hbox{in }K_0(\mathcal B).
 \tag{34}
$$

The original site term has not disappeared. A matrix projection over $\mathcal B$ acts on copies of $V$; the identity acts on $V$, and $q$ acts on $V^{\oplus2}$. In terms of the associated equivariant bundles $\mathcal V=X_\sigma\times V$, $\mathcal P,\mathcal P_o,\mathcal Q$, (34) is the stable identity

$$
 [\mathcal P]+4[\mathcal V]=3[\mathcal P_o],\qquad
 [\mathcal Q]=2[\mathcal V],\qquad
 [\mathcal Q]-[\mathcal P]=3(2[\mathcal V]-[\mathcal P_o]).
 \tag{35}
$$

These are identities of integral equivariant stable classes. Section 7 explains directly what stable identity means here and turns it into an actual line isomorphism. For any associated family, the term in (35) is the full bundle

$$
 \mathcal V_B=\bigoplus_{x\in\Gamma}\mathcal E_x,
 \tag{36}
$$

with its fixed scalar site factors, and can be nontrivial and have torsion. It is not replaced by its numerical rank.

## 6. Matching the credited ordinary section theorem

The ordinary theorem of Source 2 says that for the actual representation

$$
 W=D\oplus(\Lambda^2D)^*
 \tag{37}
$$

the determinant of the positive spectral subspace of the ordinary four-direction mass-$-1$ Wilson operator has a smooth $K$-equivariant unit section on every component of $S_W<1/5$. It includes all finite groups (1), skew periods, fixed common scalar characters and nontrivial associated site bundles in its proof. The group $G$ is connected: it is the image of the connected group $SU(3)\times SU(2)\times U(1)$ under $(A_3,A_2,z)\mapsto\operatorname{diag}(z^{-2}A_3,z^3A_2)$, which is onto by choosing $z^6$ to be the weak determinant. Thus $K$ preserves every component. The sections on the open components combine to a smooth equivariant section on the entire ordinary domain. It is a theorem about a section, not a claim of Kato-parallelism. The cited source contains the integral descent proof, so it is not being replaced here by perturbative anomaly cancellation or a two-parameter rational pairing.

Here are the exact operator and representation identifications needed to use it. Label its four direction matrices in original axis order by

$$
 \widetilde\gamma_1=X\otimes X,\quad
 \widetilde\gamma_2=X\otimes Y,\quad
 \widetilde\gamma_3=X\otimes Z,\quad
 \widetilde\gamma_4=Y\otimes I,\qquad
 \beta=Z\otimes I.
 \tag{38}
$$

The book's labels $0,1,2,3$ for these four matrices have merely been numbered $1,2,3,4$; the edges remain $e_1,e_2,e_3,e_4$. Its explicit mass-$-1$ operator is

$$
 H_b^F=\beta\left(3I-\sum_{j=1}^4\frac{T_j^F+(T_j^F)^*}{2}
                  +\sum_{j=1}^4\widetilde\gamma_j
                       \frac{T_j^F-(T_j^F)^*}{2}\right).
 \tag{39}
$$

In the source notation this is $\beta(-I+\sum B_j+i\sum\widetilde\gamma_jS_j)$. Its shift convention is explicitly $(T_jf)(x)=\eta_j(x)F(U_j(x))f(x+e_j)$, the convention (3), not its adjoint. A constant spin unitary changing an irreducible Clifford basis does not change determinant-section existence. Replacing the whole Hermitian operator by its negative replaces its positive subspace by its complement; since $\det W(k)=1$ as checked below, the ambient determinant has an invariant unit, so existence passes to that complement. These facts also make the application independent of an overall chirality-sign presentation of the ordinary theorem.

Direct multiplication in (38) gives

$$
 \widetilde\gamma_1\widetilde\gamma_2
 \widetilde\gamma_3\widetilde\gamma_4=-\beta.
 \tag{40}
$$

The ordered native matrices in (5) and the four matrices in (38) both give irreducible representations of the complex Clifford algebra $\mathrm{Cl}_4^{\mathbb C}\cong M_4(\mathbb C)$. To verify irreducibility here, their 16 ordered Clifford monomials are pairwise orthogonal for the trace inner product: the product of two different monomials is, up to a nonzero scalar, a nonempty Clifford monomial, and conjugation by a suitable direction generator changes its sign, so its trace is zero. Each monomial has nonzero norm. They therefore span $M_4(\mathbb C)$. The map between the two generating sets defines a *-isomorphism of this matrix algebra. Every such isomorphism is implemented by a unitary: take unit vectors in the ranges of the four image diagonal matrix units and fix their phases with the off-diagonal matrix units. Consequently there is a fixed unitary $S$ with $S\widetilde\gamma_jS^*=\gamma_j$ for all four $j$. Equation (40) then forces $S\beta S^*=-\chi$, without a choice of sign. Thus for the same coefficient shifts,

$$
 (S\otimes I)H_b^F(S^*\otimes I)=-H_o^F.
 \tag{41}
$$

The negative/complement in this identity must be retained.

Next $E_c=W^*$, using the canonical double-dual identification for $\Lambda^2D$. A charge-conjugation argument that holds the character unchanged and assumes it real would be insufficient here. Instead use the ordinary theorem at character $\bar\eta$. In the native spin basis define the antiunitary

$$
 j_s=\gamma_2\gamma_4\mathcal C_s.
 \tag{42}
$$

Exactly $\gamma_2,\gamma_4$ are imaginary. Their product is real, squares to $-I$, anticommutes with those two matrices and commutes with the other two. Consequently $j_s^2=-I$, and $j_s$ commutes with each $\gamma_j$ and with $\chi$. Conjugating by $S$ gives $j_b=S^*j_sS$, which commutes with every $\widetilde\gamma_j$ and $\beta$.

For a Hermitian coefficient space let $c_F:F\to F^*$, $c_F(u)=\langle u,\cdot\rangle$, with the inner product linear in the second variable. It is antiunitary and satisfies

$$
 c_F F(a)=F^*(a)c_F
 \tag{43}
$$

for every group element $a$, where the dual action is by inverse transpose. The rule $s\otimes v\mapsto j_bs\otimes c_Wv$ defines an antiunitary $J$ on the complex tensor product: moving a scalar from either factor conjugates it in the same way. It acts sitewise. Complex conjugation changes the boundary relation $\bar\eta$ to $\eta$, while (43) changes the coefficient shifts of $W$ to those of $W^*=E_c$. Therefore the real-coefficient expression (39) gives exactly

$$
 J H_b^{W,\bar\eta}(U)=H_b^{E_c,\eta}(U)J.
 \tag{44}
$$

The same $J$ intertwines the full site actions, over the same link field $U$, and carries positive subspaces antiunitarily to positive subspaces. Its induced antiunitary on determinant lines takes an equivariant smooth unit section to another such section. This use of an antiunitary on a chosen vector does not require a complex-linear isomorphism between the two determinant lines.

By (30) and (32), $S_W\le2S_D<1/5$ on $X_\sigma$. Apply the credited ordinary section theorem for $W,\bar\eta$ and restrict to $X_\sigma$. Equations (44) and (41) give a smooth equivariant unit in the determinant of the **negative** spectral subspace of $H_o^{E_c,\eta}$, namely $1-P_o^{E_c,\eta}$.

To pass to its positive complement, note explicitly that

$$
 \det D^*(k)=1,\qquad
 \det\Lambda^2D(k)=(\det D(k))^4=1,\qquad
 \det E_c(k)=\det W(k)=1.
 \tag{45}
$$

For the exterior square, diagonalize the unitary $D(k)$; each of its five eigenvalues appears in four of the pair products. Since $k\in G\subset SU(5)$, its defining determinant is one. Equation (45) holds independently at every site. The determinant of the full spin-site space for $E_c$ therefore has a fixed invariant unit, its multiplier being $\prod_x\det E_c(k_x)^4=1$. Wedge the negative and positive spaces in a fixed order. The negative determinant unit and that ambient unit determine a unique unit on $\det P_o^{E_c,\eta}$. The construction is smooth and equivariant because the determinant wedge isomorphism is so. This supplies the required ordinary reference section for the **native charged matter**, with the correct positive projection and the original complex character.

The sterile summand remains present. Its four translations are fixed commuting unitaries depending only on $\Gamma,\eta$. Joint diagonalization reduces (21) to (17) at their joint eigenphases; (18) proves a gap. Its positive subspace is a fixed vector space, independent of the links, with trivial gauge action. Choose any fixed unit in its determinant. Tensoring with the charged section gives a smooth $K$-equivariant unit

$$
 p_o\quad\hbox{of }\det\mathcal P_o
 \tag{46}
$$

for the full reference $R_{16}$ operator. No sterile degree of freedom has been discarded.

Finally $\det E(k)=1$ by (45) and the neutral sterile factor. Thus $\det\mathcal V$ has a fixed equivariant unit $v_0$, and $\mathcal Q\cong\mathcal V^{\oplus2}$ has the fixed determinant unit $q_0=v_0^{\otimes2}$ after choosing a unit ordered basis of the two-dimensional positive-$\chi$ spin space. The use of these determinant volumes does not say that the corresponding associated site vector bundles are trivial.

## 7. From the stable identity to the actual line and a smooth section

For completeness, (34) gives more than separate pointwise equalities of ranks. The definition of $K_0(\mathcal B)$ is the group completion of stable homotopy classes of projections in finite matrices over $\mathcal B$. Thus (34) means that, after adjoining an additional finite matrix projection $r$ and zero summands if necessary, $P\oplus I_4\oplus r$ and $P_o^{\oplus3}\oplus r$ are joined by a norm-continuous path of projections over $\mathcal B$.

Such a path gives an actual continuous equivariant isomorphism of its endpoint range bundles. To see this, partition its time interval into finitely many steps with norm difference less than one. For consecutive projections $a,b$, the map

$$
 ba\bigl(aba+(1-a)\bigr)^{-1/2}:
       \operatorname{Ran}a\longrightarrow\operatorname{Ran}b
 \tag{47}
$$

is an isometry onto $\operatorname{Ran}b$. The operator inside the inverse square root is positive and bounded below by $1-\|a-b\|^2$ on $\operatorname{Ran}a$, and is the identity on its orthogonal complement. The adjoint calculation gives the isometry. The map $ba$ is injective there, and $ab$ is injective on $\operatorname{Ran}b$ by the same estimate; since the fibres are finite-dimensional, their ranks agree and the isometry is onto. Formula (47) belongs to matrices over $\mathcal B$ by functional calculus, so it is continuous and intertwines the site action. Composing these maps gives

$$
 \mathcal P\oplus\mathcal V^{\oplus4}\oplus\mathcal F
       \simeq\mathcal P_o^{\oplus3}\oplus\mathcal F,
 \tag{48}
$$

where $\mathcal F=\operatorname{Ran}r$. Its rank can differ between components but is locally constant. There is no choice of a frame for $\mathcal F$.

Taking determinants in (48) and contracting $\det\mathcal F\otimes(\det\mathcal F)^*$ by evaluation yields the continuous equivariant line isomorphism

$$
 \det\mathcal P\otimes(\det\mathcal V)^4
                   \simeq(\det\mathcal P_o)^3.
 \tag{49}
$$

This cancellation is integral and is an actual line isomorphism. In particular it neither divides a torsion class by three nor infers triviality from $3c_1=0$. Using $\det\mathcal Q=(\det\mathcal V)^2$, (49) gives

$$
 \mathcal L
    \simeq(\det\mathcal V)^6\otimes(\det\mathcal P_o)^{-3}
    =\bigl(\det\mathcal Q\otimes(\det\mathcal P_o)^*\bigr)^{\otimes3}.
 \tag{50}
$$

The units $v_0,p_o$ in Section 6 and (50) give a continuous equivariant nonzero section of the actual $\mathcal L$. Normalize it to a continuous equivariant unit $s$.

We spell out the smoothness passage. By (10), the positive projector is smooth in the link matrices on $X_\sigma$: in a neighborhood of any field choose one contour enclosing its positive eigenvalues and no negative eigenvalues, then integrate the resolvent. Thus $\mathcal L$ is a smooth Hermitian line bundle over the open smooth manifold $X_\sigma$, with a smooth compact-group action. The continuous unit $s$ has a smooth approximation $t$ with $\|t-s\|<1/2$ everywhere, as follows. Choose a smooth local unit frame $e_a$ near each point $a$, and write $s=f_ae_a$ there. By continuity, shrink that neighborhood so that $|f_a(U)-f_a(a)|<1/4$ throughout it. The local smooth section $t_a=f_a(a)e_a$ then differs from $s$ by less than $1/4$. Take a locally finite refinement of this cover and a subordinate smooth partition of unity, and sum the corresponding sections $t_a$ with those weights. The resulting smooth $t$ differs from $s$ by less than $1/4$, hence less than $1/2$, at each point. This uses no compactness of $X_\sigma$ and no extension across its boundary.

Average this approximation using normalized Haar measure on the compact group $K$:

$$
 \bar t(U)=\int_K k^{-1}\,t(kU)\,dk\quad\in\mathcal L_U.
 \tag{51}
$$

The integrand takes values in the same fibre. The action and $t$ are smooth; compactness of $K$ permits differentiating the integral in each local trivialization, so $\bar t$ is smooth. For $h\in K$, change variables $l=kh$ to obtain $\bar t(hU)=h\bar t(U)$. Since $s(kU)=ks(U)$ and the action is unitary,

$$
 \|\bar t(U)-s(U)\|
   \le\int_K\|t(kU)-s(kU)\|\,dk<1/2.
 \tag{52}
$$

Thus $\bar t$ never vanishes. Define $s_{\Gamma,\eta}=\bar t/\|\bar t\|$. This is a smooth equivariant unit and proves (11).

No freeness or choice of a gauge slice was used. In particular, if $hU=U$, (11) forces $h$ to fix the nonzero section value, proving triviality of every stabilizer character on this domain. Disconnected stabilizers and finite central subgroups are included.

For any principal $K$-bundle $F\to B$ and any equivariant link-family map into $X_\sigma$, all projection formulas, (47)–(50), and the section descend to the associated bundles. Here a right principal bundle can equivalently be regarded as a left bundle by inversion, to match the left actions used above. They give (35) with the actual site bundle (36), and a nowhere-zero unit on the associated light line. More explicitly, the section gives an equivariant line isomorphism $\mathcal L\simeq X_\sigma\times\mathbb C$, with trivial action on the scalar factor. Applying the associated-bundle functor gives

$$
 EK\times_K\mathcal L
       \simeq(EK\times_KX_\sigma)\times\mathbb C.
 \tag{53}
$$

This is an actual Borel trivialization in all parameter dimensions, not just surfaces. The construction uses equivariant isomorphisms before descent, so no rationalization, finite-cover division, omitted site term or torsion-detection argument is needed.
:::

## 8. Quantifiers, boundaries, and physical scope

The constants (32) use only the fixed free symbols and the uniform lemma. They therefore work simultaneously for every finite $\mathbb Z^4/\Lambda$, every fixed scalar character and every link in $X_\sigma$. There is no lower bound on the side lengths, no rectangular-period assumption, and no eventually fine or selected-subsequence condition. The fifth step is (4) throughout. No reordered finite-grid word, shell lift, jet stencil, additional physical layer or Higgs alignment has entered the argument. The constants are existential; the argument is not a numerical algorithm for computing their values.

The definition of $X_\sigma$ is strict. The proof promises neither extension of the chosen section to $S_D=\sigma$ nor a theorem at a different regulator mass or a mass-window endpoint. Its spectral estimate (10) is an absolute estimate, independent of volume, within the stated strict domain. Positive eigenvalue multiplicities may cross each other without affecting the smooth projection. Zero modes or extra null pairs of the massless map $2QP$ are permitted; only the Hermitian kernel gap is required.

The rough-field stabilizer obstructions in Source 4 do not conflict with this theorem. The present proof yields a sufficiently small fixed plaquette domain, not a section on the whole gapped domain. No reported rough inertia count was used to infer a small-plaquette assertion in either direction.

This establishes one Q2 prerequisite: a global equivariant volume element on a volume-independent admissible domain for the actual native light line. It does not establish exponential locality of a measure current, a local interacting positive gauge-invariant fermion measure, equality of source phases or all insertions, exact three independent tastes or generation uniqueness, mirror decoupling, or a four-dimensional continuum limit. An equivariant section need not be parallel for the bare Kato connection.

The full objective remains Q1: a common action, gauge and heavy thresholds, absolute units and the Higgs hierarchy; Q2: exactly three interacting chiral generations with a positive, local, gauge-invariant, doubler-free four-dimensional continuum measure and mirror decoupling; Q3: one vacuum giving flavor, neutrinos, proton stability and $c_6$; Q4: Lorentzian helicity two, Newton's constant and dark energy. The stated project balance remains **4/4 MODEL, 0/4 first principles**. RH is unused. No linear-error or projection-equivalence axiom is assumed.

