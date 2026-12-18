# A weak Higgs doublet and the five-step Weyl determinant line {#sec-ou-apph-native-higgs-weyl-line}

Does a nowhere-zero weak doublet remove the obstruction to a gauge-equivariant volume in [Appendix H.3.2](appendix-h-h16-euclidean-regulator.md#sec-ou-apph-h16-weyl)? **No.** At the constant second weak vector the two periodic magnetic fields have residual characters $(\det A)^{-100}$ and $1$ for $A\in U(3)$. A further assignment of the same magnetic entries makes even the order-three subgroup fixing every pair act nontrivially on the line. For every spin structure the obstruction occurs on an open set of positive product measure. Yet a smooth equivariant unit volume exists whenever eight times the largest Higgs direction error on the coordinate links is at most the positive absolute Wilson gap. The second magnetic pair itself lies in this domain.

The distinction matters for [Chapter 7, §7.3](ch07-chiral-three-generations.md#sec-ch07-rough-measure). A rotation that fixes the links can move the doublet. Conversely, a parallel doublet can supply the missing phase even when the links alone have nonzero central charge. We prove both assertions for the same four-spin operator. The magnetic numbers below use the published periodic inertia inputs of H.3.2 at their reported numerical scope. The remaining arguments are finite written proofs.

## 1. The pair space and the result {#sec-ou-apph-native-higgs-weyl-result}

On $X=(\mathbb Z/5)^4$ let $G=G_6=S(U(3)\times U(2))$ with defining space $D=V\oplus W=\mathbb C^3\oplus\mathbb C^2$. Write $U_{xy}=(A_{xy},B_{xy})$ for transport from $y=x+\hat\mu$ to $x$, $\mu=1,\ldots,4$. Reverse transport is the inverse. At each site supply a periodic column $\phi_x\in W\setminus\{0\}$, with $n_x=\phi_x/\|\phi_x\|$. The full group $G^X$ acts by

$$
 U_{xy}\longmapsto k_x U_{xy}k_y^{-1},\qquad
 \phi_x\longmapsto W(k_x)\phi_x,\qquad
 \delta=\max_{xy}\|n_x-B_{xy}n_y\|.
$$

Unitarity makes $\delta$ invariant. It tests the column including its phase, on every coordinate edge including wraps. Positive radii can vary freely. We use product probability Haar for the links and independent round probabilities on $S^3$ for directions, at any fixed radii.

For each $R=D^*,\Lambda^2D$ use $\mathbb C^4\otimes\ell^2(X,R)$. Fix common signs $\eta_\mu=\pm1$. On the second factor put

$$
 (T_\mu f)(x)=\eta_\mu^{\mathbf1_{x_\mu=4}}R(U_{xy})f(y),
 \qquad T_5=(T_1T_2T_3T_4)^\dagger .
$$

These are unitary. The last shift includes every induced wrap sign. Fermion signs never multiply the Higgs transport. With Pauli matrices $X_1,X_2,X_3$ in $x,y,z$ order use

$$
\begin{aligned}
 (\gamma_1,\gamma_2,\gamma_3,\gamma_4)
 &=(X_1\otimes I,X_2\otimes I,X_3\otimes X_1,X_3\otimes X_2),\\
 \chi&=\gamma_1\gamma_2\gamma_3\gamma_4,\\
 v_\mu&=\gamma_\mu-\frac{1-1/\sqrt5}{4}\sum_{\nu=1}^4\gamma_\nu
 \quad(\mu\le4),\qquad v_5=-\sum_{\mu=1}^4v_\mu,\\
 H_R^W&=\frac{61}{40}\chi\otimes I+
 \sum_{\mu=1}^5\left(\frac{\chi(v_\mu-I)}2\otimes T_\mu+\mathrm{h.c.}\right).
\end{aligned}
$$

Thus $5-m=61/40$ at the common $m=139/40$. Write $\Delta(U)=\min_R\min_{\lambda\in\operatorname{spec}H_R^W}|\lambda|$. On $\Delta>0$ pull back the original line by forgetting $\phi$,

$$
\begin{aligned}
 P_R&=(1+\operatorname{sign}H_R^W)/2,\qquad Q_R=(1+\chi)/2,\\
 \mathscr L&=\bigotimes_{R=D^*,\,\Lambda^2D}
 \left[\det\operatorname{im}Q_R\otimes(\det\operatorname{im}P_R)^*\right],\\
 I_R&=\operatorname{rank}Q_R-\operatorname{rank}P_R
 =-\tfrac12\operatorname{Tr}\operatorname{sign}H_R^W .
\end{aligned}
$$

Here $\chi$ acts trivially off spin. The Clifford relations give $\chi^\dagger=\chi$, $\chi^2=1$ and equal chiral dimensions since $\gamma_1$ exchanges them. A determinant is a top exterior power, with $\det 0=\mathbb C$. No equality of the two ranks is required. The site action $\rho_R(k)$ intertwines the kernels by cancellation of neighboring endpoint matrices, also in the ordered product and its adjoint. The projectors are smooth on the gap domain by integrating $(z-H_R^W)^{-1}/(2\pi i)$ around the positive spectrum on a locally fixed contour.

::: {.theorem #thm-ou-apph-native-higgs-weyl-line title="Higgs–Weyl pairs for the native five-step operator" status="written-proof" proof="pf-ou-apph-native-higgs-weyl-line" repository="https://github.com/the-omega-institute/trureturing-books" source="Native Higgs–Weyl pair theorem, §1" request="https://github.com/the-omega-institute/trureturing-requests/issues/2311"}

For each $\eta$ the following hold.

**1. Global obstruction.** With the periodic magnetic input specified below, $\mathscr L$ and its dual admit no everywhere nonzero equivariant section on the full gapped pair space. There is even a positive-measure open set on which a single fixed gauge transformation forces zero. Thus equivariance almost everywhere for each fixed transformation is incompatible with nonvanishing almost everywhere on the full domain.

**2. Construction on a gapped domain.** Independently of the inertia table, define

$$
 b(d)=4d\left(1+\sqrt{1-d^2/4}\right)\quad(0\le d<1),\qquad
 \mathcal N=\{\delta<1,\ b(\delta)<\Delta(U)\}.
$$

On $\mathcal N$ there is a smooth gauge-equivariant unit section of $\mathscr L$. The combined positive rank is even. For any supplied $0<g\le\Delta(U)$ the condition $8\delta\le g$ suffices, including equality. The construction stays gapped by at least $\Delta(U)-b(\delta)$. This open domain has positive product measure for each spin choice.

:::

::: {.proof #pf-ou-apph-native-higgs-weyl-line}

An equivariant isomorphism from the scalar line gives such a nonzero section by taking the image of $1$. Conversely multiplication by a nowhere-zero equivariant section gives the isomorphism. The dual unit uses the inverse character. We prove the obstruction first and construct the volume in the second half.

**2. Which rotations fix a pair?**

In the [cover of H.3.1](appendix-h-h16-euclidean-regulator.md#sec-ou-apph-h16-thermal) the map $(a,b,t)\mapsto(t^{-2}a,t^3b)$ from $SU(3)\times SU(2)\times U(1)$ is onto $G$ by taking $t^6=\det B$ for the target weak block $B$. Its kernel consists of $(t^2I_3,t^{-3}I_2,t)$ with $t^6=1$. In $G$ itself the weak projection has kernel $SU(3)$, and the center is

$$
 Z(t)=(t^{-2}I_3,t^3 I_2),\qquad Y_6=(-2,-2,-2,3,3).
$$

Indeed the blocks of a central element are scalar by commutation with both special unitary groups. For scalars $a_0,b_0$ with $a_0^3b_0^2=1$, take $t=a_0 b_0$. Thus $t=e^{i\theta}$ parametrizes this circle faithfully with period $2\pi$. The kernel of the action on all pairs is the constant subgroup

$$
 K_0=\{Z(t):t^3=1\}=\{(t I_3,I_2):t^3=1\}.
$$

In fact fixing identity links makes $k$ constant by connectivity. Fixing arbitrary links then requires centrality, and fixing the Higgs requires $t^3=1$. This reasoning works even on the gapped domain. Identity links are gapped by the reduction modulo two below, and commutation with a neighborhood of the identity implies commutation with the connected group $G$ by generation. We keep this kernel in the action on the line.

Let $\zeta=e^{2\pi i/5}$. For an integral vector $d$ of sum zero put the diagonal entries on axis $i$ in directions $1,2,3,4$ equal to

$$
 1,\quad\zeta^{d_i x_1},\quad1,\quad\zeta^{d_i x_3}.
$$

Call these links $U(d)$. The first two choices are exactly

$$
 d^a=(1,1,1,-2,-1),\qquad d^b=(1,1,1,-3,0).
$$

Use $e_1,e_2$ for the weak vectors on axes $4,5$. For either field a transformation fixing the links commutes at each site with the $12$ plaquette having entries $\zeta^{d_i}$ (or their inverses). This includes wraps since $\zeta^5=1$. The two weak entries differ, so the weak matrix is diagonal. The color transport is scalar. Thus the matrices commute with the edge entries, and $k_x U_{xy}=U_{xy}k_y$ forces constancy. With $n_x=e_2$ the whole stabilizer is therefore

$$
 H_2=\{(A,\operatorname{diag}((\det A)^{-1},1)):A\in U(3)\}.
$$

With $e_1$ the diagonal entries are exchanged, giving $H_1$. A constant vector with both components nonzero leaves just $SU(3)$. Fixing a vector requires its eigenvalue to equal one. Preserving its span would give a different answer.

**2.1. The periodic numbers**

For a weight of magnetic charge $k$ let $I(k)$ be its periodic rank difference on the full box. For $k\not\equiv0\pmod5$, Fourier expansion in directions $2,4$ gives $25$ blocks. Each of the two Fourier offsets is absorbed by translating $x_1$ or $x_3$ since multiplication by $k$ permutes residues. This simultaneously identifies the ordered fifth step. The resulting two shift-clock pairs on $\mathbb C^5\otimes\mathbb C^5$ with four spins give exactly the $100$-dimensional blocks of H.3.2.

Write $n_+$ for the number of positive eigenvalues of one block, counted with multiplicity. For $k=1,2,3,4$ we use the published differences $50-n_+=2,1,1,2$, with matching counts at cuts $\pm1/100$. The full index is $25(50-n_+)$. For neutral shifts the commuting translations give at each momentum a real combination of $\chi,i\chi\gamma_\mu$ by expanding the hopping terms into cosines and sines. These matrices are traceless pairwise anticommuting involutions, so the square is scalar and the gapped signs balance. Invertibility follows below. Thus, consistently with [Appendix A.9](appendix-a.md#sec-ou-appa-period-five-cartan-readings),

$$
 I(0)=0,\qquad I(\pm1)=50,\qquad I(\pm2)=25.
$$

Reduce arguments of $I$ modulo five. For an integral traceless diagonal $h$, the constant rotation $\exp(i\theta h)$ acts on a block of weight $w$ by $e^{i\theta w}$. Taking the determinant on $Q$ and the reciprocal determinant on $P$ multiplies its exponent by the block index. The weights are $-h_i$ on $D^*$ and $h_i+h_j$ on $\Lambda^2D$ for $i<j$. Thus the exponent is $h\cdot C$ with

$$
 C_i=-I(-d_i)+\sum_{j\ne i} I(d_i+d_j).
$$

Write $x=50,y=25$, and $c=C_1=C_2=C_3$. For $d^a$ the entries $c,C_4,C_5$ are $-x+2y+x+0$, $-y+3x+y$, $-x+0+y$. For $d^b$ they are $-x+2y+y+x$, $-y+3y+y$, $0+3x+y$. Counting the three color pairs, the two triples of mixed pairs and the single weak pair gives

$$
\begin{array}{c|c|c|r}
 d&C&(I_{D^*},I_{\Lambda^2D})&Y_6\cdot C\\ \hline
 d^a&(50,50,50,150,-25)&(225,250)&75\\
 d^b&(75,75,75,75,175)&(175,325)&300
\end{array}
$$

For diagonal $A$ the constraint in $H_2$ subtracts $C_4$ from each color exponent. Every $A$ is unitarily diagonalizable, and characters are invariant under conjugation in the stabilizer. The character on $H_2$ is $(\det A)^{c-C_4}$, and on $H_1$ it is $(\det A)^{c-C_5}$. The mixed case is trivial by the same diagonal calculation. Explicitly,

$$
\begin{array}{c|rr|rr}
 &c-C_4&c-C_5&(1,1,1,-3,0)\cdot C&(1,1,1,0,-3)\cdot C\\ \hline
 d^a&-100&75&-300&225\\
 d^b&0&-100&0&-300
\end{array}
$$

The first two readings use $A=\operatorname{diag}(e^{i\theta},1,1)$, the last two $A=e^{i\theta}I_3$. All these circles have period $2\pi$ in $G$. The scalar-color circle runs three times around the determinant, with its cube roots in $SU(3)$. The old $75,300$ count a rotation sending $n$ to $t^3 n$. Both are divisible by three, hence trivial on $K_0$ here. The nonreducible rough $SU(5)$ field of indices $(2,7)$ in H.3.2 is absent from this calculation.

**2.2. Spin signs and exact residual tests**

Use the [sign fields of H.3.2](appendix-h-h16-euclidean-regulator.md#sec-ou-apph-h16-weyl). Take $s_i=\pm1$ with $\prod_i s_i=1$. Multiply the coordinate links on every negative-spin wrap by the same $\operatorname{diag}(s_i)$, leaving other links unchanged, to get $U_s(d)$. Reconstruct $T_5$ afterwards. The signs in these links are actual gauge entries, so the weak ones enter $\delta$. The Higgs itself stays periodic.

**Invertibility.** This works for every $d,s,\eta$ here, including $d=0,s=\mathbf1$. In the ring of integers of $\mathbb Q(i,\zeta,\sqrt5)$ localized by inverting $5$, reduce modulo a prime over $2$. Indeed $1/2$ is not in the ring since no $5^j/2$ is a rational algebraic integer, so $(2)$ lies in a maximal ideal. All shifts and adjoints have entries in the ring on these fields. The Pauli entries do too. The matrices $20(v_\mu-I)$ have entries in twice the ring since $5-\sqrt5=6-2(1+\sqrt5)/2$ and $(1+\sqrt5)/2$ is integral. Summing gives the same divisibility for the fifth coefficient, and it holds for adjoints as well. Thus $40H_R^W$ reduces to $61\chi\otimes I$, invertible because $\chi^2=I$. The original determinant cannot vanish. This gives no quantitative gap or twisted inertia.

For unmodified links let $I_\eta(k)$ denote the spin-$\eta$ scalar index. It is periodic in $k$ modulo five and $I_\eta(0)=0$ by the same commuting-shift proof. It is even in $k$ by the spin conjugation proved below, which takes the scalar links to their complex conjugates while preserving real signs. Thus the previous formulas hold with $x_\eta=I_\eta(1),y_\eta=I_\eta(2)$ in place of $x,y$. In particular the determinant exponents for $(e_2,e_1)$ are respectively

$$
 d^a:\ (2y_\eta-3x_\eta,\ x_\eta+y_\eta),\qquad
 d^b:\ (0,\ 2y_\eta-3x_\eta).
$$

For all sign fields put $J_+(k)=I_\eta(k), J_-(k)=I(k)$. The full coefficient rule becomes

$$
 C_i^\eta(s)=-J_{s_i}(-d_i)+\sum_{j\ne i}J_{s_i s_j}(d_i+d_j).
$$

Indeed a dual weight sees $s_i^{-1}=s_i$ and a pair sees $s_i s_j$. A minus cancels the spin sign on every negative wrap, giving periodic shifts including the fifth. A plus preserves the original twist. For $d^a,d^b$ the weak plaquette still separates the axes. Nonwrap edges alone connect the box and have scalar color transport, so the stabilizers above remain constant in space. If a negative wrap exists, further restrict $A$ to the product of unitary groups on equal color signs, by commutation with the wrap matrix. These conditions suffice on all edges. On $H_2$ so restricted the exponent of each block determinant is $C_i^\eta(s)-C_4^\eta(s)$ for any color $i$ of the block, equal within it by permutation symmetry. For $H_1$ replace $4$ by $5$. For both weak components present also impose $\det A=1$. With no negative wrap the unmodified formula applies.

There is an explicit charged pair for **every** $\eta$. Take $d^a,e_2$ and change just $s_1,s_4$ to minus. Write $E_{ii}$ for the axis projections. For $h=E_{11}-E_{44}$ every contributing dual or pair weight involves exactly one of these axes. It sees periodic transport, so the charge is exactly $50-150=-100$. The circle fixes the pair and has period $2\pi$. With $d^b,e_1$ use axes $1,5$ in both the sign change and $h$, giving $75-175=-100$. No index of an uncancelled twist has been set equal to a periodic one.

**3. From fixed pairs to product measure**

At a fixed pair equivariance requires the section value to be invariant, hence zero for a nontrivial line character. For any fixed circle the weight-space ranks of the projectors are continuous integers on the gapped **fixed locus**, since the projectors there commute with the circle. The charge is constant on each connected component of that locus. For example the $1,4$ circle requires every weak column to have first coordinate zero, a round-null condition even at one site. Its fixed-pair proof alone gives no obstruction on an open set of arbitrary pairs.

For the center let $q(U)$ denote the integer exponent on the line at the links, so $Z(t)$ acts by $t^{q(U)}$ between the fibers over $(U,\phi)$ and $(U,t^3\phi)$. These are naturally the same vector space because the line is pulled back. The center fixes every link, so the same weight-space argument makes $q$ constant on each connected gapped link component. On pairs it is $q\bmod3$ that tests $K_0$.

To make this test nonzero take a new diagonal field by exchanging entries $3,4$ of $d^a$ in the formula for $U(d)$,

$$
 d'=(1,1,-2,1,-1),\qquad C'=(50,50,150,50,-25).
$$

The field is still block diagonal of determinant one. This exchange across the splitting defines a different assignment, with no assertion of $G$ gauge equivalence. Each weight uses the same scalar table and the coefficient formula permutes the entries as displayed. Thus

$$
 q_{\rm per}=-2(50+50+150)+3(50-25)=-425\equiv1\pmod3 .
$$

Fix $\eta$ and write $q_\eta(s)$ for the exponent at $U_s(d')$. For each weight its extra sign is a nontrivial character of the sixteen-element sign group. Flipping one selected and one unselected axis reverses it. Thus eight fields use the original spin for that weight and eight use periodic spin. Summing **with the same central weights** gives the integer identity

$$
 \sum_s q_\eta(s)=8\big(q_\eta(\mathbf1)+q_{\rm per}\big).
$$

If all terms on the left were divisible by three then so would be $q_\eta(\mathbf1)$, contradicting $3\nmid8q_{\rm per}$. Hence some gapped component has $q\not\equiv0\bmod3$. It is open because the gapped set is open in a manifold. Its product with all directions has positive measure since Haar measure is positive on nonempty open sets (finitely many translates cover the compact group). Throughout that product the single element $Z(e^{2\pi i/3})$ fixes every pair and acts nontrivially. Even imposing its section equation off a null set forces zero almost everywhere there. This proves part 1. The statement survives strictly positive continuous densities. It assigns no physical probability to these fields.

For $N$ identical copies every exponent is multiplied by $N$. The continuous charge $-100N$ still obstructs global nonvanishing for every $N\ge1$. The order-three test above survives exactly for $3\nmid N$. For $3\mid N$ it supplies no almost-everywhere conclusion. A neutral spectator contributes the trivial character.

**4. A gapped path to parallel Higgs directions**

The [Higgs-frame construction in §7.2.2](ch07-s02-lattice-weyl-and-taste-matching.md#ou-higgs-frame-wilson-section) (Auric and Lexa, *Omega Unification*, [English edition, interpolation and transport](https://github.com/the-omega-institute/trureturing-books/blob/e2d11d153652c5b3f9a68e1f3bff142de7fe37fa/books/omega-unification/en/ch07-s02-lattice-weyl-and-taste-matching.md#L453-L457)) uses $D\oplus(\Lambda^2D)^*$ in our notation and the positive determinant for the standard four-direction Wilson block at mass $-1$ under $4\delta<g$. We use its frame reduction and transport idea. Here the matter is dual to that one, the positive determinant enters reciprocally, and the [five-step stencil](https://github.com/the-omega-institute/trureturing-books/blob/e2d11d153652c5b3f9a68e1f3bff142de7fe37fa/books/omega-unification/en/ch07-s02-lattice-weyl-and-taste-matching.md#L45-L66) requires control of the closing path.

**One direction.** In the real coefficient space of the four Clifford generators the matrix of the first four vectors is $I-(1-1/\sqrt5)\mathbf1\mathbf1^t/4$ with $\mathbf1$ the column of ones. Its square is $I-\mathbf1\mathbf1^t/5$. The negative sum also has squared length $4-16/5=4/5$. Thus every $v_\mu$ is Hermitian with square $4I/5$ and anticommutes with $\chi$. For a change $M$ in one shift, multiplication on the left by the unitary $\chi$ turns the hopping change into

$$
 \frac{v_\mu-I}{2}\otimes M-\frac{v_\mu+I}{2}\otimes M^\dagger .
$$

On a $v_\mu$ eigenvalue $\lambda=\pm2/\sqrt5$ the absolute coefficients add to $(1-\lambda)/2+(1+\lambda)/2=1$. Thus the norm is at most $\|M\|$, also for the hopping term itself by taking $M=T_\mu$. In particular $\Delta(U)\le\|H_R^W\|\le61/40+5=261/40$.

**Frame and link path.** For any unit column $z$ the unique $SU(2)$ matrix with second column $z$ is

$$
 S(z)=\begin{pmatrix}\bar z_2&z_1\\-\bar z_1&z_2\end{pmatrix}.
$$

The change of frame $a_x=(I_3,S(n_x)^{-1})$ aligns $n_x$ with $e_2$. For weak matrix $B_x=W(k_x)$, the matrix $S(B_xn_x)^{-1} B_x S(n_x)$ fixes $e_2$ and has determinant $\det B_x$. It is therefore $h_x=\operatorname{diag}(\det B_x,1)$. Together with the color matrix this gives a site element of $H_2$.

For an aligned weak link $B'=S(n_x)^{-1}B_{xy}S(n_y)$ write

$$
 z=B'e_2,\quad L_{xy}=\det B'=(\det A_{xy})^{-1},\quad
 D_{xy}=\operatorname{diag}(L_{xy},1),\quad B'=S(z)D_{xy}.
$$

The factorization follows from the last column and determinant. Since $S(z)+S(z)^\dagger=2\operatorname{Re}z_2\, I$,

$$
 \|I-S(z)\|=\|e_2-z\|=\|n_x-B_{xy}n_y\|\le\delta .
$$

For $\delta<1$ use the principal logarithm and take $B'_t=\exp(t\log S(z))D_{xy}$, $0\le t\le1$, with $A_{xy}$ fixed. The two eigenangles are $\pm\theta$ with $0\le\theta<\pi$. Hence the logarithm is traceless skew-Hermitian and smooth, also at identity by its power series. Each link stays in $G$ and

$$
 \|B'_t-B'_1\|=2\sin((1-t)\theta/2)\le 2\sin(\theta/2)\le\delta.
$$

Under the residual endpoint action $D_{xy}$ transforms as $h_xD_{xy}h_y^{-1}$ and $S(z)$ as $h_x S(z)h_x^{-1}$ by uniqueness of its second column in $SU(2)$. Functional calculus preserves this conjugation. Thus the whole path is covariant even for different transformations at every site. At $t=0$ the links fix $e_2$, at $t=1$ they are the aligned input.

**Four shifts and their inverse product.** Only $W^*$ in $D^*$ and $V\otimes W$ in $\Lambda^2D$ change. Indeed $\Lambda^2W=\det W$ is fixed along the path and so are the color blocks. Complex conjugation and tensoring with a unitary preserve the norm of a difference. Each coordinate shift is a block multiplication followed by a permutation with fixed signs. Thus $\|T_\mu(t)-T_\mu(1)\|\le\delta$ for $\mu\le4$ in both representations. Telescoping the ordered product gives $4\delta$ for the fifth change. A strict improvement for $\delta>0$ will handle equality in the simple test.

For two consecutive factors $U,V$ and their input values $U_1,V_1$, apply $UV,UV_1,U_1V_1$ to the same unit vector. Consecutive unit outputs differ by at most $\delta$, hence subtend angles at most $\alpha=2\arcsin(\delta/2)$ for the real inner product $\operatorname{Re}\langle\cdot,\cdot\rangle$. If their two angles are $a,b$, resolve the outer vectors along the middle one and its orthogonal complement. Their real inner product is at least $\cos a\cos b-\sin a\sin b=\cos(a+b)$. Since $a+b\le2\alpha<\pi$, the outer chord is at most $2\sin\alpha=2\delta\sqrt{1-\delta^2/4}$. Taking the supremum, grouping shifts $(1,2),(3,4)$, telescoping these two products and taking adjoints proves

$$
\begin{aligned}
 \|T_5(t)-T_5(1)\|&\le4\delta\sqrt{1-\delta^2/4},\\
 \|H_R^W(t)-H_R^W(1)\|&\le b(\delta),\\
 \min_{\|u\|=1}\|H_R^W(t)u\|&\ge\Delta(U)-b(\delta).
\end{aligned}
$$

The last line uses the reverse triangle inequality and unitary frame change. The argument requires no commutation of shifts. If $8\delta\le g\le\Delta(U)$ then $\delta\le261/320<1$. For $\delta>0$ one has $b(\delta)<8\delta$, and for $\delta=0$ the aligned path is constant. Thus even $8\delta=g>0$ lies inside $\mathcal N$. At $b(\delta)=\Delta(U)$ the lower estimate is zero and gives no decision. A closed input gap or a zero Higgs column is outside the construction. Antipodal columns after transport would give $\delta=2$ and $S(z)=-I$ on that edge, outside the logarithm chart.

**5. The reference volume and its transport**

**Spin conjugation.** Let $\mathcal C$ be coordinate conjugation on spin and $j_s=\gamma_2\gamma_4\mathcal C$. Precisely $\gamma_2,\gamma_4$ are imaginary. Their product is real, unitary, squares to $-I$, anticommutes with these two and commutes with the other two. Hence $j_s^2=-I$ and $j_s$ commutes with every $\gamma_\mu$, $\chi$ and $v_\mu$, including $v_5$. For any unitary coefficient space $E$, Hermitian duality $c_E:E\to E^*$, $u\mapsto\langle u,\cdot\rangle$ (linear in the second slot), is antiunitary and intertwines the action with its dual. Sitewise $j_s\otimes c_E$ therefore intertwines the kernels for $E,E^*$ at equal mass and real common wrap signs, and likewise $P,Q$. On scalar magnetic fields this proves the evenness in $k$ used above.

**Matter at the parallel endpoint.** On $H_2$ write $L=(\det V)^{-1}$ and $F=V\oplus L$. Thus $D=F\oplus\mathbf1$ with the unit of the last line fixed as $e_2$. The ordered axes of $F$ fix a unit volume $\Omega$, preserved since $\det F=1$. Now

$$
 D^*\oplus\Lambda^2D
   = (F^*\oplus\mathbf1^*)\oplus
     \big(\Lambda^2F\oplus(F\wedge e_2)\big).
$$

Identify $F\wedge e_2$ with $F$. Exchange $F,F^*$ by $c_F,c_F^{-1}$ and conjugate the singlet in the dual unit basis. On $\Lambda^2F$ define $j_2$ by $u\wedge j_2 v=\langle v,u\rangle\Omega$. In the orthonormal wedge basis this conjugates coefficients and sends each pair to its complementary pair with the sign giving $\Omega$. Exchanging two pairs has sign $(-1)^4=1$, so $j_2^2=I$. The formula proves equivariance by invariance of the inner product and $\Omega$. Together these maps are an antiunitary involution $j_m$.

On the combined space take $J=j_s\otimes j_m$ at each site. Two antilinear factors give a well-defined antilinear map on the complex tensor product since moving a scalar between factors conjugates it either way. Then $J^2=-I$. It commutes with the residual site action, the endpoint shifts with their real signs, their ordered product and adjoints, and the spin coefficients. The common diagonal mass term also commutes, crucial because $j_m$ exchanges summands across the two representations. Thus $J$ preserves $P(0)=\bigoplus_R P_R(0)$ and $Q=\bigoplus_R Q_R$.

**Determinants.** Every such invariant subspace has an orthonormal basis $u_1,Ju_1,\ldots,u_l,Ju_l$. Indeed $\langle Ju,J^2u\rangle=\langle Ju,u\rangle$ by antiunitarity, so $Ju\perp u$, and their orthogonal complement is invariant. Induct. The ordered top wedge is independent of basis. The unitary taking one paired basis to another commutes with $J$, so nonreal eigenvalues pair with their conjugates and real eigenspaces have even dimension by the same induction. Its determinant is one. The wedge varies smoothly because locally one can project fixed vectors and orthonormalize in pairs, retaining independence near the given point. Rank zero gives $1$. This defines a residual-equivariant unit $p_0$ on $\det\operatorname{im}P(0)$.

The same procedure on $Q$ gives a fixed unit $q_0$. In fact the full site group acts trivially on each reference determinant. Per site its multiplier is $(\det R(k_x))^2$ since the positive chirality has dimension two. Both $\det D^*=(\det D)^{-1}$ and $\det\Lambda^2D=(\det D)^4$ are one, the latter by counting each eigenvalue in four pairs. We always identify the determinant of a direct sum by wedging first $D^*$, then $\Lambda^2D$, and use ordinary tensor products of lines. The paired basis orients the combined determinant without requiring a quaternionic structure on either charged block separately.

**Transport.** In aligned frames let $P(t)=\bigoplus_R P_R(t)$ and solve the [Kato transport equation used in H.3.2](appendix-h-h16-euclidean-regulator.md#sec-ou-apph-h16-weyl)

$$
 \dot M=[\dot P,P]M,\qquad M(0)=I.
$$

The generator is skew-adjoint, so $M$ is unitary. Differentiating $P^2=P$ gives $P\dot P P=0$ and $[[\dot P,P],P]=\dot P$. Hence $M^\dagger P M$ is constant. Set $p_1=(\bigwedge^{\rm top} M(1)|_{\operatorname{im}P(0)})p_0$, using the induced map to the final positive determinant. Transport preserves the combined even rank. Its difference from the free rank is even too, since the neutral momentum calculation at identity links gives $2\cdot625\cdot15$ positive states. Write $p_1^\vee$ for the linear functional on this line taking $p_1$ to one. The required unit is

$$
 \sigma(U,\phi)=a^{-1}\cdot(q_0\otimes p_1^\vee),
$$

where the dot is the induced line action and $a$ is the alignment. On a neighborhood of any input the strictly positive path margin remains bounded below by continuity of $\Delta,\delta$. The contour formula therefore gives smooth projectors locally along the whole compact interval. The finite linear equation has a unique smooth parameter-dependent solution, for instance by iterating its integral equation. On compact parameter neighborhoods the order-$j$ iterated integral is bounded by $C^j/j!$, with at most a polynomial factor in $j$ and a larger $C$ for each fixed order of differentiation. This justifies smoothness also when some $S(z)=I$ or positive eigenvalues coincide.

For changed input $k(U,\phi)$ the two alignments satisfy $a'k=ra$ with $r\in H_2^X$ as computed above. This $r$ is constant in path time. It intertwines both paths, so conjugates the transports by uniqueness and carries the initial volumes to the new ones. Undoing alignment gives $\sigma(k(U,\phi))=k\cdot\sigma(U,\phi)$. This covers every pair stabilizer. Local bases never choose a section phase on overlaps. The path prescription does not require path independence of parallel transport along arbitrary loops.

**6. Phase and domain boundaries**

The two parts give a quantitative exclusion. At any gapped pair with a nontrivial stabilizer character we must have $8\delta>\Delta(U)$, since otherwise we could take $g=\Delta(U)$ and obtain an invariant unit there. If $3\nmid q(U)$ this holds for every choice of directions. Compactness of $(S^3)^X$ and continuity of the maximum over finitely many links give an attaining choice, so

$$
 3\nmid q(U)\quad\Longrightarrow\quad 8\min_{n\in(S^3)^X}\delta(U,n)>\Delta(U).
$$

This applies throughout the obstructed open components above. For a single pair, triviality of the stabilizer character does not imply the small-error condition. At periodic $U(d^a)$ take $n=(e_1+e_2)/\sqrt2$ everywhere. The stabilizer is $SU(3)$ with trivial character, yet on a direction-two edge with $x_1=1$ the squared error is $(|1-\zeta^{-2}|^2+|1-\zeta^{-1}|^2)/2=5/2$ by the sum of the fifth roots.

At $U(d^b),e_2$ the fifth axis has trivial gauge transport, so $\delta=0$ for every spin choice. The reduction modulo two gives $\Delta>0$. Continuity gives an open neighborhood in the full product inside $\mathcal N$, of positive measure also at fixed radii. At $U(d^a),e_2$ the fifth axis instead samples all fifth roots on the second coordinate links. Thus $\delta=2\sin(2\pi/5)>1$. These two fields explicitly separate the conclusions of the theorem.

The center equation determines exactly how much phase the Higgs supplies. On $\mathcal N$, nonvanishing implies $3\mid q(U)$ by $K_0$. For any common phase $z=t^3$ the direction defect is unchanged and

$$
 \sigma(U,z\phi)=z^\kappa\sigma(U,\phi),\qquad \kappa=q(U)/3.
$$

The choice among cube roots is immaterial. Equivalently, for positive ranks $r_E$ of the indicated coefficients at the aligned parallel endpoint,

$$
 \kappa=r_{\mathbf1}+r_{V\otimes L}-r_L-r_V .
$$

Indeed $q$ stays constant along the gapped link path and under alignment, since the center commutes with every site transformation. The central weights on $V^*,W^*,\Lambda^2V,V\otimes W,\det W$ are $2,-3,-4,1,6$. The reference exponent vanishes. In the positive determinant use $r_{E^*}=r_E$ from spin conjugation and $\Lambda^2 V\simeq V^*\otimes\det V=(V\otimes L)^*$ by wedge pairing. The exponent there is

$$
 2r_V-3(r_L+r_{\mathbf1})-4r_{V\otimes L}
 +r_{V\otimes L}+r_V+6r_L=-3\kappa ,
$$

where the minus sign comes from the relative orientation. This recovers the rank combination of the [four-direction phase test in §7.2.2, English edition](https://github.com/the-omega-institute/trureturing-books/blob/e2d11d153652c5b3f9a68e1f3bff142de7fe37fa/books/omega-unification/en/ch07-s02-lattice-weyl-and-taste-matching.md#L459-L465) with ranks of the present operator. Independence of the common phase is equivalent to $\kappa=0$. Independence of arbitrary choices of directions would require more.

For the periodic $d^b,e_2$ pair one has $\kappa=100$. Hence the section can be nonzero there even though a volume depending on the links alone is forbidden by the center. Along positive common rescaling it stays fixed. Shrinking all radii to zero along two common phases whose hundredth powers differ gives distinct limits in the same fiber. Nor could an equivariant unit at that zero field be fixed by the full center. As the path gap margin tends to zero the estimates give no uniform extension. All arguments use finite matrices.

:::

## Scope and sources {#sec-ou-apph-native-higgs-weyl-scope}

For [Question 2](ch15-unified-verdict-and-open-roadmap.md#prob-ou-q2-interacting-chiral-lattice), how does this volume vary with the field? Keeping this path and phase, [@thm-ou-apph-native-higgs-current-locality] extends the construction to periodic rectangular four-dimensional boxes of side lengths at least five with arbitrary common real spin signs. With $\delta\le d_*<2$ and a fixed absolute gap bound $g>0$ along the whole path, the single-link and single-site current coefficients are uniformly bounded in volume. All first variations in links and unit columns decay exponentially with the distance between supports. For the periodic magnetic pair $(d^b,e_2)$ above the alignment path is constant and the curvature integral vanishes. Differentiating the return to the original frames still gives $\sum_x j_x(i n_x)=100$ for $\nabla\sigma=i j\sigma$. This value uses the reported periodic $5^4$ inertia. The locality proof is independent of it.

A nonzero Wilson gap defines the projectors even when the massless Weyl map has zero modes and needs source insertions. The gauge scalar of H.3.1 retains trivial character after pullback, whatever its value. Multiplying by it cannot cancel a stabilizer character. The two-spin wall Fock space supplies no identification with the four-spin positive subspaces. A common action still has to select the Higgs, vacuum, field domain and generations, establish the physical measure on that domain and yield an interacting chiral continuum without mirror doubling. The fixed classical Riemann hypothesis has its arithmetic scope and enters none of these finite arguments. The [four-question balance](ch15-unified-verdict-and-open-roadmap.md#sec-ch15) remains **4/4 MODEL, 0/4 first principles**, including the outstanding electroweak, flavor and proton, and gravity and dark energy requirements.

Auric and Lexa, *Omega Unification*, ["A weak Higgs doublet and the five-step Weyl determinant line," original English text, §1 and complete proof](https://github.com/the-omega-institute/trureturing-books/blob/a2e643103909a0512126dd32113537779a311598/books/omega-unification/en/appendix-h-native-higgs-weyl-line.md). For the periodic numerical inputs see the [magnetic blocks and inertia counts in H.3.2](appendix-h-h16-euclidean-regulator.md#sec-ou-apph-h16-weyl) and their [computational sources](appendix-h-h16-euclidean-regulator.md#sec-ou-apph-h16-sources).
