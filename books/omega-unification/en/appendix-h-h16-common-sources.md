# H.4 Can the Sixteen-Slot Mirror Wall and the Light Weyl Modes Share One Set of Sources? {#sec-ou-apph-h16-common-sources}

On the [time lattice of the mirror wall](appendix-h-h16-euclidean-regulator.md#sec-ou-apph-h16-thermal), each spacetime vertex has two site gates. Keep independent sources after each and the variable count comes out exactly right for a four-spin Dirac field. Can one linear change of coordinates separate all light insertions from all mirror insertions? **No such gauge-equivariant product exists at any block background with a gapped Wilson kernel.** Even at index zero with an invertible Weyl map, the degree-sixteen interaction holds each leg together. The quadratic terms then determine which legs are connected.

The answer changes if we also keep sources after each hopping layer and temporal transport. When the Weyl map is bijective, a free light Gaussian splits off from these auxiliary variables. If we ask only what the light sources read when the others are turned off, a species rotation gives a further selection rule. Finally we return to the original equal-time creation and annihilation operators to see what obstructs linear changes at any hopping and whether nonlinear changes can evade that obstruction.

These are finite written arguments (ARGUED). We compare unnormalized functionals at fixed links before the Gauss averages. Only the magnetic example in H.4.6 and the conclusions at that field depend on two conditional inertia counts.

## H.4.1 The wall and independent sources on the same links {#sec-ou-apph-h16-gates}

Use the slot order of [Chapter 7, §7.3.3](ch07-chiral-three-generations.md#sec-ou-ch07-smg-balanced-selection-and-leakage) and [H.3.1](appendix-h-h16-euclidean-regulator.md#sec-ou-apph-h16-thermal). Put $D_5=V\oplus W=\mathbb C^3\oplus\mathbb C^2$ and take

$$
\begin{aligned}
G&=G_6=S(U(3)\times U(2)),\\
R_{16}&=\wedge^2 D_5\oplus D_5^*\oplus\mathbf1,\\
L&=R_{16}\otimes I_2 .
\end{aligned}
$$

The map from $SU(3)\times SU(2)\times U(1)$ to $G$ sending $(A_3,A_2,z)$ to $\operatorname{diag}(z^{-2}A_3,z^3A_2)$ is onto by taking $z^6$ equal to the weak determinant. Its kernel consists of $(z^2 I_3,z^{-3}I_2,z)$ with $z^6=1$. In the order

$$
\begin{aligned}
&(Q_{\rm quark},u^c,d^c,L_{\rm lep},e^c,\nu^c)\\
&=(V\otimes W,\wedge^2 V,V^*,W^*,\wedge^2 W,\mathbf1)
\end{aligned}
$$

the multiplicities and weights of $Y_6=\operatorname{diag}(-2,-2,-2,3,3)$ are

$$
d=(6,3,3,2,1,1),\qquad y=(1,-4,2,-3,6,0).
$$

Use ordered coordinate bases and their induced wedge bases, with spins $0,1$ in each slot. Order the sites lexicographically. On the open box $\Lambda=\{0,\ldots,4\}^3$ take the full Fock space $\wedge^\bullet(\bigoplus_\Lambda\mathbb C^{32})$. The $32$ physical modes per site satisfy the canonical anticommutation relations (CAR) $\{c_i,c_j^\dagger\}=\delta_{ij}$, $\{c_i,c_j\}=0$. At each site use

$$
\begin{aligned}
H_{16}&=-g(A+A^\dagger),\qquad A=\mathcal O_{16}^\dagger,\\
A&=\sum_s T_6(s_1,\ldots,s_{12})T_2(s_{13},\ldots,s_{16})
\prod_{i=1}^{16}c_{i,s_i}^\dagger,\\
T_m(s)&=\mathbf1_{|s|=m}K_m(-1)^r r!(m-r)!,\\
r&=\sum_{i=1}^m s_i,\qquad K_6=36,\quad K_2=1 .
\end{aligned}
$$

Here $s$ is binary, $|s|$ counts ones in the indicated $2m$-bit word, and the product is increasing. The word with zeros on the two doublet species and ones elsewhere has coefficient $51840$. Reversal costs $(-1)^{120}=1$. Within each species the spins have symmetric coefficients, so antisymmetry of creators alternates the gauge indices and gives the determinant of that species. Their product is $\det R_{16}=(\det D_5)^{4-1}=1$ on $G$ (multiply the pair eigenvalues). Each word adds exactly $d$ to the species counts.

On the periodic graph $(\mathbb Z/5)^4$ let $U_\mu(n)$ transport from $n+\hat\mu$ to $n$, transforming by $k_n U_\mu(n) k_{n+\hat\mu}^{-1}$. Delete the spatial wraps, call the retained spatial links $U_j$ on slice $j$, and set $v_{j,x}=U_4(x,j)^{-1}$. Thus $v_j\mapsto k_{j+1}v_j k_j^{-1}$ sitewise. This map is equivariant and onto before restriction to the gapped set, since the omitted links can be chosen arbitrarily.

Choose any four spin signs $\eta_\mu=\pm1$. The spatial signs disappear on the wall. Write $\eta_4=(-1)^{1+\sigma}$, with $\sigma=0$ for the ordinary trace and $\sigma=1$ for a parity insertion. Slice indices are cyclic modulo five. Take $a,u,g>0$, $t\in\mathbb R$ and $\beta=5a$.

**The order of the gates in one step.**

For an open edge $e=xy$ from $y=x+\hat i$ to $x$, let $q_e$ on the endpoints have zero diagonal and upper and lower off-diagonal blocks $L(U_{xy}),L(U_{xy})^\dagger$. Its second quantized generator is $h_e=c_x^\dagger L(U_{xy})c_y+\mathrm{h.c.}$ Sort edges into six matchings by axis and parity of the smaller coordinate. Apply the matchings in a fixed order. On a matched edge $q_e^2=1$, so use

$$
e^{-atq_e/2}=\cosh(at/2)I-\sinh(at/2)q_e
$$

with the identity on spectators. Write $B_j$ for the product of the six one-particle layers, first applied on the right. Let $\Gamma$ denote the sum of exterior powers and put $r(v)=\bigoplus_x L(v_x)$ and

$$
\begin{aligned}
C&=e^{ag(A+A^\dagger)/2},\qquad \mathcal C=\prod_x C_x,\\
\mathcal D_j&=\Gamma(B_j)\mathcal C .
\end{aligned}
$$

Differentiating exterior powers gives the generators $h_e$, hence these are the exact hopping gates. The matter step and trace are

$$
\begin{aligned}
\mathcal T_j&=\mathcal D_{j+1}^\dagger\Gamma(r(v_j))\mathcal D_j,\\
w_\sigma&=\operatorname{tr}\big[(-1)^{\sigma N_f}\mathcal T_4\cdots\mathcal T_0\big].
\end{aligned}
$$

The magnetic halves and electric heat factors per step, kept outside the matter polynomial, are

$$
\begin{aligned}
&e^{-a(M(U_{j+1})+M(U_j))/2}
 \prod_{e=xy}p_a(U_{j+1,e}v_{j,y}U_{j,e}^{-1}v_{j,x}^{-1}),\\
&M(U)=u^{-2}\sum_{\square}(5-\operatorname{Re}\operatorname{Tr}_{D_5}U_\square).
\end{aligned}
$$

Count each open unit square once. The compact group heat kernel for $u^2 C_2/2$ and its Casimir eigenvalues are given by

$$
\begin{aligned}
p_a(w)&=\sum_\lambda \dim(\lambda)\chi_\lambda(w)e^{-au^2 c_\lambda/2},\\
c_\lambda&=(p^2+pr+r^2+3p+3r)/3\\
&\quad+\ell(\ell+2)/4+q^2/60 .
\end{aligned}
$$

Here $\lambda$ runs over irreducible representations trivial on the kernel displayed above, with color labels $(p,r)$, weak label $\ell$ and charge $q$. Polynomial dimensions and quadratic decay in the exponential give absolute convergence. Character orthogonality gives mass one, and connectedness and the strong heat maximum principle give strict positivity for $a>0$. These scalar factors do not change source decompositions.

Use probability Haar on all retained links and all temporal transports, including boundary vertices. Equivalently the matter-valued functions of spatial links carry $f(U)\mapsto\Gamma(r(k))f(k^{-1}U)$, with $k^{-1}U$ denoting the vertex action. Its Haar average is the projection onto invariants by inversion and translation. In the heat convolution, changing the input links to $vU$ in the action of this projection gives exactly the displayed heat arguments and $\Gamma(r(v))$. This explains the full Gauss average at each step. The heat arguments transform by conjugation and the matter steps by the two endpoint representations. We compare the integrands before averaging. Pullback retains neither spatial wrap terms nor any fifth hop in the wall. Restricting backgrounds for comparison does not redefine the wall's original Haar law.

**How do we retain insertions?**

Use independent odd generators throughout, including independent rows. In an occupation basis indexed by increasing subsets, put

$$
\begin{aligned}
F_T(b,x)&=\sum_{I,J} b_I^\uparrow T_{IJ}x_J^\downarrow,\\
\mathcal I_z f&=[z_1\bar z_1\cdots z_n\bar z_n]\exp(-\bar z z)f .
\end{aligned}
$$

Arrows specify multiplication order. Move external symbols to the left before extracting. In $\mathcal I_z(z_I^\downarrow\bar z_J^\uparrow)$ the innermost matched pair moves as an even pair, successively, and missing pairs come from $1+z_i\bar z_i$. This gives $\delta_{IJ}$. Thus integrating $F_T(b,z)F_{T'}(\bar z,x)$ gives $F_{TT'}(b,x)$. Closing $F_T(\eta_4\bar z,z)$ gives $\sum_I(-\eta_4)^{|I|}T_{II}$ by moving the barred block past the input. This is the required trace. By the minor expansion,

$$
F_{\Gamma(M)}(b,x)=e^{bMx},\qquad F_{T\Gamma(M)}(b,x)=F_T(b,Mx).
$$

Disjoint even gates multiply in this convention. In block order the first input passes both sets of variables of the second gate, with sign one by evenness, to put the inputs in reverse order. Changing the mode order permutes both exterior bases. These are the finite coherent resolution identities (compare Palumbo [1, (20)–(22)]).

Number the ten site layers cyclically by $h$, with incoming layer at slice $j$ followed by outgoing layer there. Between the preceding site layer and layer $h$ the one-particle product $M_h$ is the identity if $h$ is outgoing and is

$$
B_{j+1}^\dagger r(v_j)B_j ,
$$

for arrival at $j+1$, multiplied by $\eta_4$ on the return from 4 to 0. We can put the sign on that transport since every gate preserves parity, in particular $F_C(\eta_4 Y,X)=F_C(Y,\eta_4 X)$. Define the sources in this convention. Moving the cut past a sourced resolution multiplies both its fields and their dual sources by the crossing sign. Every $M_h$ is invertible with determinant one by the trace-zero hopping generators, $\det L=1$ and even slice size.

Keep $4000=125\cdot32$ pairs $z_h,\bar z_h$ immediately after each site layer. With bare paired top extraction the matter density is

$$
\begin{aligned}
W_g&=\exp\Big(-\sum_h\bar z_h z_h\Big)\prod_{h,x} F_C(Y_{hx},X_{hx}),\\
Y_h&=\bar z_h,\qquad X_h=M_h z_{h-1}.
\end{aligned}\tag{1}
$$

The subscript $x$ selects a site. In particular the exponent in the new variables is $-\sum_h Y_{h-1}M_h^{-1}X_h$. The cyclic permutation of even-sized column blocks and the matrices $M_h$ have joint determinant one. For a source on the old $z_{h-1}$ substitute $M_h^{-1}X_h$ also in its coupling. Each site layer's $X,Y$ transform by the site $L$ and its dual, since the products transform at endpoints. All paired Jacobians cancel. This proves equivalence also with independently sourced input and output legs in these coordinates. There are $40000$ column and $40000$ row variables. The two appearances per spacetime vertex are coherent resolutions of the same $32$ modes. One cannot deduce a second set of physical CAR from this count.

**Reading the density back from its sources.**

For ordered field coordinates $\theta$ of length $n$ and dual sources $s$, use

$$
Z_W(s)=[\theta_1\cdots\theta_n]\, W(\theta)\exp\Big(\sum_i s_i\theta_i\Big).
\tag{2}
$$

For even $W$ the coefficient of $s_I^\uparrow$ is

$$
(-1)^{|I|(|I|-1)/2}\operatorname{sgn}(I^c,I)
[\theta_{I^c}^\uparrow]W .
\tag{3}
$$

The permutation concatenates increasing lists. Expand $\prod_i(1+s_i\theta_i)$ and move the sources to the left to obtain the sign. This recovers every moment, including those involving null directions. To compute the gate coefficients in (1), apply the ordered CAR words to occupation subsets. Each creation or removal has the sign of the number of earlier occupied modes and gives zero if forbidden. Equivalently, put $X_0=A+A^\dagger$ and use its exact spectral polynomial over distinct eigenvalues,

$$
C=\sum_\lambda e^{ag\lambda/2}\prod_{\mu\ne\lambda}
\frac{X_0-\mu}{\lambda-\mu}.
$$

For $\theta=T\xi$ the source becomes $sT$ and the measure multiplies by $\det(T)^{-1}$, since the substituted top word gains $\det T$. Gauge transport of the sources is contragredient. With concatenated field blocks of lengths $n_1,n_2$ and independent even densities, (2) gives the ordered product of the two transforms times $(-1)^{n_1 n_2}$, since the surviving second external coefficient passes the first field block. This rule iterates. A different ordering always contributes its permutation sign. In particular grouping $m$ paired variables into columns then rows costs $(-1)^{m(m-1)/2}$.

The product identity must hold for **all independent sources**. Allow linear changes with their determinants and ordering signs, any nonzero background scalar, and arbitrary even polynomial densities in the factors. Allow no mixed source prefactor, shared latent integration, lost directions or new sources. By (2)–(3) each coefficient has exactly one complement, so this is equivalent to a product of densities on a direct sum of field spaces.

Even if the source polynomials of the factors are given first, invert them block by block. Here $W_g(0)=\prod_{h,x}C_{00}>0$ since $C$ is positive definite. Up to sign this is the coefficient using all sources. Thus the top source coefficient of each factor is nonzero. Fixing the other top coefficients shows that each factor has the parity of its block length, so the recovered densities are even. A square source map must have full rank for the top word to survive. The vacuum trace reads the top of the density. Even when that trace vanishes, inversion still works.

## H.4.2 The five-step Weyl map and insertions at every rank {#sec-ou-apph-h16-null}

On the periodic graph use the [rough stencil](appendix-a.md#sec-ou-appa-period-five-cartan-readings) on $D_5^*,\wedge^2D_5$ at mass $139/40$ in both blocks. Extend it to the sterile singlet $\nu^c$ with the free stencil at the same mass. The ambient space $\mathcal H_D$ has dimension $625\cdot4\cdot16=40000$. The shifts on internal and site factors are

$$
\begin{aligned}
(T_i f)(n)&=\eta_i^{\mathbf1_{n_i=4}}R_{16}(U_i(n)) f(n+\hat i),\quad i\le4,\\
T_5&=(T_1T_2T_3T_4)^\dagger .
\end{aligned}
$$

With the usual Pauli matrices $X,Y,Z$ put

$$
\begin{aligned}
(\gamma_1,\ldots,\gamma_4)&=(X\otimes1,Y\otimes1,Z\otimes X,Z\otimes Y),\\
\chi&=\gamma_1\gamma_2\gamma_3\gamma_4 ,\\
v_i&=\gamma_i-\frac{1-1/\sqrt5}{4}\sum_{\mu=1}^4\gamma_\mu\quad(i\le4),\\
v_5&=-\sum_{i=1}^4 v_i .
\end{aligned}
$$

Here $v_i$ are spin matrices, distinct from the temporal links. The Wilson kernel and projectors are

$$
\begin{aligned}
H^W&=\tfrac{61}{40}\chi\otimes1+
 \sum_{i=1}^5\left(\tfrac12\chi(v_i-1)\otimes T_i+\mathrm{h.c.}\right),\\
\varepsilon&=\operatorname{sign} H^W,\qquad D_{\rm ov}=1+\chi\varepsilon,\\
P&=(1+\varepsilon)/2,\qquad Q=(1+\chi)/2,\\
R&=1-P,\qquad S=1-Q .
\end{aligned}
$$

Here $61/40=5-139/40$. Use only fields with invertible $H^W$. All these operators are covariant under the site action $\rho(k)$ on $\mathcal H_D$ by endpoint cancellation including the fifth path. Species are preserved. The sign projectors are smooth locally by contour integration of the resolvent around the positive or negative eigenvalues. We also use each projector to denote its image.

**Which sources must supply the zeros?** The light variables are columns in $P$ and rows in $Q^*$. Their complements are columns in $R$ and rows in $S^*$.

Since $\varepsilon^2=\chi^2=1$,

$$
\begin{aligned}
D_{\rm ov}P&=Q D_{\rm ov}=2QP,\\
D_{\rm ov}R&=S D_{\rm ov}=2SR .
\end{aligned}
$$

Write $p,q,r,s$ for orthonormal column frames of $P,Q,R,S$ respectively. For the light action $\bar c\,D_L c$ with $D_L=q^\dagger D_{\rm ov}p$ the column kernel and the row null space (identified by adjoint) are

$$
K=P\cap S,\qquad C'=Q\cap R .
$$

Indeed $D_L$ represents twice the projection and its adjoint twice the reverse projection. The complementary kinetic map $s^\dagger D_{\rm ov}r$ exchanges $K,C'$. Consequently

$$
\begin{aligned}
I&=\dim Q-\dim P=-\tfrac12\operatorname{Tr}\varepsilon\\
 &=\dim C'-\dim K=\dim R-\dim S .
\end{aligned}
$$

The half-trace formula uses $\operatorname{Tr}\chi=0$, valid on each species and each full-spin block used below. On an arbitrary common invariant subspace the rank difference is $\tfrac12\operatorname{Tr}(\chi-\varepsilon)$ there. For example a single $\chi=+1$ line at free periodic momentum zero has $\varepsilon=-1$, giving difference one, whereas the negative half-trace of $\varepsilon$ alone would give $1/2$. The kernel and cokernel identities need no trace balance. In particular $\dim Q=\dim S=20000$. No minimal-nullity assumption is used.

For an $m$-by-$n$ kinetic matrix of rank $l$, choose singular frames. The density is $\prod_{i=1}^l(1-\sigma_i\bar c_i c_i)$ with $\sigma_i>0$. A monomial insertion must supply all $n-l$ null columns and $m-l$ null rows. At each positive pair insert both, taking 1 from the density, or neither, taking $-\sigma_i\bar c_i c_i$. Extract in the specified order to obtain the product of the scalars with the permutation sign. This and multilinearity, or (3), give all coefficients.

Inserting just the null variables gives modulus $\prod_i\sigma_i$ (empty product one) and has least degree $n+m-2l$. The vacuum survives exactly for $m=n=l$. The top source always survives. For the light map, every nonzero monomial test in species bases has column minus row count $-I$ specieswise. Extra paired zeros increase the least degree without changing this difference.

**A free slot as a check.**

For a free slot use momenta with $e^{5i\theta_i}=\eta_i$ for $i\le4$ and $\theta_5=-\sum_{i=1}^4\theta_i$. The symbol is

$$
\begin{aligned}
H^W&=\chi(b+i f),\\
b&=61/40-\sum_{i=1}^5\cos\theta_i,\qquad
f=\sum_{i=1}^5 v_i\sin\theta_i .
\end{aligned}
$$

The Clifford relations give $(H^W)^2=(b^2+|f|^2)1$, with the Euclidean norm in the $\gamma$ basis. $H^W$ is traceless by anticommutation. The first four $v_i$ are independent since the coefficient matrix has eigenvalues $1,1,1,1/\sqrt5$. Hence $f=0$ if and only if all five sines are equal. Write the angles modulo $2\pi$ as $\theta$ or $\pi-\theta$, $|\theta|\le\pi/2$, the latter occurring $k$ times. Then

$$
\begin{aligned}
(5-2k)\theta+k\pi&=0\bmod 2\pi,\\
\sum_i\cos\theta_i&=(5-2k)\cos\theta .
\end{aligned}
$$

For $k\ge2$ the sum is at most one. For $k=1$ it is $3/2$ since $\theta=\pm\pi/3$. For $k=0$ the choices $\theta=0,\pm2\pi/5$ give at least $5(\sqrt5-1)/4>61/40$. Thus the free kernel never closes and has two signs of each kind per momentum.

Here $D_{\rm ov}=1+(b+if)/\sqrt{b^2+|f|^2}$. Diagonalizing $f$ shows that zeros occur precisely when $f=0,b<0$, and then the entire block vanishes. Exactly the three $k=0$ momenta qualify, present only for fully periodic spin. Each gives two nulls of each chirality per slot, hence six each in total per free slot. At identity links with any nontrivial twist the light map is bijective.

For the physical-observable positivity question, a separate [gauge-invariant integrated obstruction](appendix-h-native-gauge-invariant-reflection.md#thm-ou-apph-native-gauge-invariant-reflection) treats the original finite gauge–Higgs law and its phased five-step Weyl functional on a normal-antiperiodic $M=9$ skew torus, for arbitrary prescribed positive radii. The target is the full actual gauge-invariant even fixed-point algebra of strict-half readouts, including charged composites with compensating bosonic coefficients. For both stipulated geometric spin exchanges $C=\pm(\gamma_1-\gamma_2)/\sqrt2$, a nonzero sterile bilinear multiplied by a continuous invariant closed-positive-half coefficient has a fully integrated reflected value with strictly negative real part. The [complete written proof](appendix-h-native-gauge-invariant-reflection.md#pf-ou-apph-native-gauge-invariant-reflection) retains the original complex-linear-dual Kato phase, all primitive bosonic integrations and all hidden fermions, including seam fermions.

This is a finite result for that action, algebra and spin class, distinct from the thermal geometry here and the [shared-layer obstruction](appendix-h-native-weyl-reflection-obstruction.md). Its invariant witness refutes the assertion of positivity for every element; it does not assert that every invariant observable fails. The Riemann hypothesis is unused. A positive interacting chiral continuum measure, generation selection and the remaining four-question dynamics stay open; the status remains $4/4$ MODEL and $0/4$ first principles.

## H.4.3 All linear products at the two site gates per step {#sec-ou-apph-h16-site-products}

Each side has $40000$ columns and as many rows. To test the proposed pairing we allow arbitrary mixing of rows and columns, sites and times.

::: {.theorem #thm-ou-apph-h16-site-products title="Linear products for all independent site-gate sources" status="written-proof" proof="pf-ou-apph-h16-site-products" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Appendix H.4.3, site-gate source products" request="https://github.com/the-omega-institute/trureturing-requests/issues/2176"}
On the wall of H.4.1 keep all sources after both site layers per step as in (1)–(3). Allow any invertible complex linear source identification, independent interacting factors and a nonzero background scalar. Up to changes within factors, the products are exactly the partitions of the following connected components.

- For $t=0$ there are $125$ components, one full time column per spatial site.
- For $t\ne0$ there is a single component.

For any four spin signs and every $G$ background with a gapped Wilson kernel, no such product identifies the light and complementary spaces of H.4.2 equivariantly under gauge transformations, even with background-dependent identifications. This remains true with the entire sterile species assigned to the complement.
:::

::: {.proof #pf-ou-apph-h16-site-products}
By H.4.1 the constant term of the density is strictly positive. Even at a vacuum zero we may take the finite nilpotent expansion of $\log(W_g/W_g(0))$. Even polynomials commute, so a product is equivalent to an additive splitting of the logarithm across the summands. Write $F_k$ for its degree-$k$ alternating form. For the projection $E$ onto any summand along the rest,

$$
F_k(Ev,w,\ldots)=F_k(v,Ew,\ldots).
\tag{4}
$$

Indeed, only evaluations entirely within one summand can survive.

**The pure term of degree sixteen.**

Put $\mathfrak a=A|0\rangle$ and $b_*=\|\mathfrak a\|^2$. In each bracket there are $\binom mr^2$ words for the specified $r$. Multiplying a squared coefficient by this count gives $(K_m m!)^2$, hence the squared norm per bracket is $(m+1)(K_m m!)^2$. Their product is

$$
b_*=21\cdot51840^2 .
$$

Complementary words have equal coefficients because $m$ is even. Two words can fill the site only if complementary. Sorting into the filled vector $|32\rangle$ costs $(-1)^{120+8}=1$ by interleaving and then ordering within slots. Hence $A^2|0\rangle=b_*|32\rangle$ and $A^\dagger|32\rangle=\mathfrak a$ by the same pairing. On $|0\rangle,\mathfrak a/\sqrt{b_*},|32\rangle$ the operator $X_0$ is the three-vertex chain with both off-diagonal bonds $\sqrt{b_*}$. Since $X_0^3=2b_*X_0$ there, writing $\lambda=ag\sqrt{2b_*}/2$ gives

$$
\begin{aligned}
C_{00}&=(1+\cosh\lambda)/2,\\
(C|0\rangle)_{16}&=\frac{\sinh\lambda}{\sqrt{2b_*}}\mathfrak a .
\end{aligned}
$$

Call a single $32$-dimensional $X_{hx}$ or $Y_{hx}$ space a leg. By Hermiticity, reality and the reversal sign, the pure form on **each** leg in $F_{16}$ equals the ordered spin tensor of H.4.1 times $\sinh\lambda/(\sqrt{2b_*} C_{00})\ne0$. Indeed every gate entry has output minus input degree divisible by sixteen, a rule preserved in the normalized logarithm. No smaller positive pure degree occurs, so logarithm powers of order at least two cannot change the pure term. The only remaining bidegree at degree sixteen is $(8,8)$ within one gate. The connector exponent contributes only at degree two.

**One contraction distinguishes the slots.**

First contraction on a pure leg has zero kernel. Different missing slots leave disjoint supports. For either spin at a missing slot, choose the others to complete the prescribed weights in the two brackets. The opposite spin then gives zero, and the chosen word has nonzero coefficient. This separates all components.

Fix a leg $H$ and take $v$ outside it in the sum of other legs and the other fifteen arguments of (4) in $H$. The right side is zero because at least fourteen arguments remain in $H$ and at least one is outside, excluded by the bidegrees. The left tests the pure contraction of $(Ev)_H$. Thus $E$ preserves each leg. The same test of a vector against fifteen arguments in each leg shows that the radical (kernel of first contraction) of the entire $F_{16}$ is zero.

Within a leg, take $v$ in slot $i$ and test its image in another slot $k$. Put $w$ in a third slot $j$ and the remaining fourteen arguments in all slots except $j,k$. On the right of (4) slot $i$ is repeated. On the left only the component in $k$ can contribute, and completing the two possible spins at $k$ as above kills both components of that image. Thus $E$ acts separately on each slot. For slots $i,j$ in different brackets, prescribe any two spins $s,r$ there. The other fourteen arguments can force exactly this pair by the separate weight conditions. Cancelling the common nonzero signed coefficient gives

$$
(E_i v)_s w_r=v_s(E_j w)_r .
$$

for arbitrary slot vectors. Taking basis vectors first off the prescribed spin and then on it kills all off-diagonals and equates the corresponding diagonal entries. Cross-bracket comparisons connect all entries. Idempotence therefore makes $E$ either zero or identity on the entire leg.

**Which legs does the quadratic term join?**

The logarithm has no linear term. Its quadratic term is

$$
\sum_{h,x}Y_{hx}\,(C_{11}/C_{00})\,X_{hx}
-\sum_h Y_{h-1}M_h^{-1}X_h .
\tag{5}
$$

The one-particle compression $C_{11}$ of $C$ is positive definite. The two sums join distinct pairs of legs. Equation (4) therefore equates the projection values across every nonzero block. This joins the two legs at each gate and, via identity connectors, the two layers at each vertex.

For $t=0$ the remaining connectors are invertible sitewise, giving exactly the stated time columns. For $t\ne0$ restrict $M_h^{-1}$ to a sterile spin. Temporal transport there is identity up to the common closing sign. Each inverse matching has positive diagonal and off-diagonal $\sinh(at/2)$ on its matched edges. If necessary conjugate them all by the same spatial bipartite sign $(-1)^{x_1+x_2+x_3}$ to make those entries positive. The reversed adjoint layers have the same property. Removing the closing sign leaves no cancellation. Staying put throughout gives each diagonal, and moving just once gives each directed nearest-neighbor entry. Thus the open box connects all columns.

Conversely (1) is a product over these components, since all higher terms are gate terms and all connectors respect the components. Any regrouping works, including an empty summand. This argument uses $ag>0$. At $g=0$ the site symbol becomes $e^{YX}$ and the rigidity argument disappears.

Finally consider equivariance. The constant circle generated by $Y_6$ fixes every block background. By the weight table only the sterile variables are fixed, even allowing row and column mixing. The light space $P\oplus Q^*$ has exactly $1250+1250=2500$ fixed directions by H.4.2. At $t=0$ a whole time column has $10\cdot2\cdot2=40$ fixed directions. No union has $2500$. A nonempty union cannot have zero either, as required for charged-only light with all sterile variables kept elsewhere. For $t\ne0$ even an unrestricted nontrivial product is impossible. This uses no nontrivial determinant character.
:::

## H.4.4 Auxiliary Gaussians with all fifteen layers resolved {#sec-ou-apph-h16-auxiliary}

Undo the composition of the hopping layers and temporal transport. Each extra coherent resolution adds sources that we can differentiate independently. What kind of light factor can they carry?

::: {.theorem #thm-ou-apph-h16-aux-products title="All-layer product classification and the free Weyl factor" status="written-proof" proof="pf-ou-apph-h16-aux-products" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Appendix H.4.4, all-layer auxiliary products" request="https://github.com/the-omega-institute/trureturing-requests/issues/2177"}
Under the hypotheses of [@thm-ou-apph-h16-site-products], keep independent sources after the two site, twelve matching and one temporal transport layers per step. An explicit linear change gives (1) times $260000$ nonsingular auxiliary Gaussian pairs. Apart from grouping the original components and changing coordinates within factors, the freedom in a product is precisely an orthogonal direct decomposition of the auxiliary space for the alternating bilinear form of its quadratic term.

At a Wilson-gapped background a free overlap light integral splits off, allowing any remainder and including the actual change-of-variables determinant, if and only if $D_L$ is bijective. This factor comes entirely from auxiliary pairs and can be chosen equivariantly.
:::

::: {.proof #pf-ou-apph-h16-aux-products}
For clarity keep every pair after the two site, twelve matching and one temporal layers per step. Between successive site layers let the intervening one-particle matrices in chronological order be $U_1,\ldots,U_m$ (here layer matrices, including the return sign when appropriate). There are $m+1$ pairs $\psi_i,\bar\psi_i$ for $0\le i\le m$, starting immediately after the first site layer. The interacting legs are $\bar\psi_0$ and $\psi_m$. The whole connector exponent is

$$
-\sum_{i=0}^m \bar\psi_i\psi_i+\sum_{i=1}^m\bar\psi_i U_i\psi_{i-1}.
$$

For $m>0$ take column $z=(\psi_0,\ldots,\psi_{m-1})^t$ in block notation and row $b=(\bar\psi_1,\ldots,\bar\psi_m)$. Let $T$ be upper bidiagonal with diagonal $U_i$ and superdiagonal $-1$, let $e$ inject into the last block and $f$ select the first. Then the exponent equals

$$
\begin{aligned}
&(b-\bar\psi_0 fT^{-1})T(z-T^{-1}e\psi_m)\\
&\quad-\bar\psi_0 fT^{-1}e\psi_m .
\end{aligned}
$$

Back substitution gives $fT^{-1}e=(U_m\cdots U_1)^{-1}$. For $m=0$ just use the last term with identity. Thus the remaining interacting density is (1) in $X,Y$. The two shifts have unit determinant. Set

$$
\begin{aligned}
b_{\rm aux}&=-(b-\bar\psi_0 fT^{-1})T,\\
z_{\rm aux}&=z-T^{-1}e\psi_m ,
\end{aligned}
$$

to obtain $-b_{\rm aux}z_{\rm aux}$. We have $\det(-T)=1$ since the slice size is $4000$ and each layer has determinant one. Block permutations cost no sign for these even blocks, and regrouping each slice costs $(-1)^{4000\cdot3999/2}=1$. Paired extraction of the auxiliary exponential alone gives one. By endpoint covariance $T$ maps the column block representations to those dual to the rows, so the change is equivariant and the new rows are dual to the new columns. Substitute the inverse changes in the old source couplings. The shears mix sources, so retaining only some original sources need not give the product in the new coordinates.

Here $m=0$ or $13$. There are $5\cdot15\cdot4000=300000$ pairs in total, of which $260000$ are now auxiliary. Let $A_0$ denote their field space including rows and $G_0$ the space in (1). By H.4.3 the first-contraction radical of $F_{16}$ is exactly $A_0$. Every product projection preserves it by (4). Since $F_2$ has no cross term and is nonsingular on $A_0$, the $F_2$-orthogonal space of $A_0$ is precisely $G_0$. This too is preserved by (4), even if $F_2$ is singular on $G_0$.

Hence the projections reduce both spaces, and on $A_0$ they give mutually orthogonal summands for the alternating form. Each restriction is nonsingular, since a vector annihilating its own summand annihilates the whole auxiliary space. Conversely every such decomposition together with a partition from H.4.3 splits the logarithm.

A purely Gaussian summand lies in the radical of $F_{16}$ by absence of mixed terms. The alternating form of its quadratic term is therefore nonsingular, requiring a bijective $D_L$ by H.4.2. Conversely take one auxiliary column block per time step, for instance the one corresponding to $\psi_0$ just after the outgoing gate, with its new dual row. Together these carry exactly the two-spin representation on all vertices. Choose the fixed sitewise isometry $J_+$ from that space onto $Q$ by a spin basis, commuting with gauge transport in the sense of intertwining the two actions. In the selected pairs substitute

$$
\begin{aligned}
z_{\rm aux}&=J_+^\dagger D_{\rm ov}p c,\\
b_{\rm aux}&=\bar c q^\dagger J_+ .
\end{aligned}
$$

These are frame expressions for the intrinsic map $J_+^\dagger D_{\rm ov}|_P$ and restriction of the row to $J_+$. The identification is invertible exactly in the stated case. The exponent becomes $-\bar c D_L c$. The ordinary determinants multiply to $\det D_L$ since $J_+J_+^\dagger=Q$, so the measure gains $\det(D_L)^{-1}$. The paired sign is positive for $20000$ pairs in columns-then-rows order. For example,

$$
j z_{\rm aux}+b_{\rm aux}\bar j
\ \longmapsto\
j J_+^\dagger D_{\rm ov}p c+\bar c q^\dagger J_+\bar j .
$$

Invertibility allows every light test. The Gaussian vacuum determinant cancels the Jacobian. There is no independent second copy of the dynamics, and at a light zero the map fails.
:::

## H.4.5 Volume elements and loop transport for a common Dirac field {#sec-ou-apph-h16-volumes}

Even when the action does not split, we can compute the measure of a common periodic Dirac field explicitly. Write

$$
\Psi=pc+rh,\qquad\bar\Psi=\bar c q^\dagger+\bar h s^\dagger .
\tag{6}
$$

This is a change of coordinates in a specified ambient integral, irrespective of its interactions. Sources coupled to columns restrict by multiplication on the right by $p,r$. For row couplings written with the row first, source columns restrict by $q^\dagger,s^\dagger$ on the left (move an odd source past the row with a minus to use (2)). Independent projected sources are recovered by the inverse unitary frames. From ambient columns then rows to $c,\bar c,h,\bar h$ the top extraction multiplier is

$$
(-1)^{\dim Q\dim R}\frac{\det[q\ s]}{\det[p\ r]} .
\tag{7}
$$

Indeed the row matrix on transposed coordinates is the complex conjugate of the joined frame, and $\bar c$ crosses $h$. The sign here is positive. For products of source transforms retain also the sign from H.4.1. Equation (7) works at unequal chiral ranks.

The light volume line is $\mathcal L=\det Q\otimes(\det P)^*$, with species ordered as in H.4.1, equivalently the tensor of species lines with fixed permutations. The top-wedge frame $e_i$ on chart $i$ obeys $e_j=e_i\tau_{ij}$ and $k e_i(U)=e_j(kU)\alpha_{ji}$ with

$$
\begin{aligned}
\tau_{ij}&=\frac{\det(q_i^\dagger q_j)}{\det(p_i^\dagger p_j)},\\
\alpha_{ji}&=\frac{\det(q_j(kU)^\dagger\rho(k)q_i(U))}
 {\det(p_j(kU)^\dagger\rho(k)p_i(U))}.
\end{aligned}
$$

Composition gives the cocycle laws. Under $p\mapsto pA,q\mapsto qB$ substitute $c=A c_{\rm new},\bar c=\bar c_{\rm new}B^\dagger$ in the old integrand. The extracted coefficient in the new coordinates is $\det A/\det B$ times the old one, the inverse frame ratio.

For covariant densities and transported insertions the new field coordinates at $kU$ are $A_p c,\bar c A_q^\dagger$, with $A_p=p_j(kU)^\dagger\rho(k)p_i(U)$ and likewise for $A_q$. Substituting into the new extraction gives the multiplier $\det A_q/\det A_p=\alpha_{ji}$. For mixed densities these are the respective measure factors in joint extraction. Complementary formulas use $r,s$. Choosing joined frames of equal determinant locally makes the two cocycles reciprocal by block determinants, since the same ambient gauge matrix acts on both spaces. With arbitrary frames (7) implements the same cancellation.

Along any piecewise smooth path let $\dot V=[\dot P,P]V,\ V(0)=1$. The generator is skew-adjoint and traceless and equals $[\dot R,R]$. Since $P\dot P P=0$ and $[[\dot P,P],P]=\dot P$ by differentiation, $V^\dagger P V=P(0)$ and $\det V=1$. On every loop the return on $\det P$ is

$$
\det(1-P(0)+P(0)V(1)),
$$

with the reciprocal on $\det R$. For the light line invert the $P$ return since $Q$ is constant. For endpoints identified by $k$ use $\rho(k)^{-1}V(1)$ and $\rho(k)^{-1}$ for columns and reference spaces respectively. The paired returns again cancel, now by the ratio of the two full determinants. These are Kato transport and the determinant functor in finite dimensions.

On a single line, dividing transport by a smooth multiplicative path phase gives a path-independent unit from a base unit exactly when the phase agrees with the oriented return on **every** closed path. Necessity follows by returning to the base and conjugating other loops by paths. For sufficiency, concatenate one path with the reverse of its competitor. Work on each connected gapped component, choosing smooth local paths for smoothness. Gauge descent also requires the endpoint cocycle, including stabilizers and infinitesimal gauge variation. This separates the current equation and global test of Lüscher [2, §§3, 5–6, 8, especially (5.10), (6.6)]. No spacetime locality estimate follows from this linear algebra.

## H.4.6 A species Ward obstruction with trivial gauge character {#sec-ou-apph-h16-ward}

Drop the product requirement on the action. If we turn off all other sources, can we at least recover every Gaussian light moment? The relevant charge now belongs to a species rotation.

Let $\alpha=(1,-1,-1,1,-1,-1)$ in the species order of H.4.1. Rotate column fields in species $i$ by $e^{i\phi\alpha_i}$ and rows inversely. Since $\alpha\cdot d=0$, this preserves the entire wall. Indeed, the ordered words change the occupation counts by an integer multiple of $d$ in every gate matrix element. Hopping and temporal transport preserve the individual species. Thus every symbol, paired weight, closure and gauge average respects the rotation. The projectors preserve species, so substitutions intertwining the rotation inherit this symmetry. It need not follow from gauge invariance alone.

Test a full Dirac pair as in (6), with any number of additional paired wall resolutions or other paired variables of opposite unit weights, and any even invariant polynomial density with neutral coefficients. Mixed interactions are allowed. Use the canonical projected insertions, or identifications intertwining this rotation and preserving the meaning of a light-only insertion. More precisely a test of definite light weight must be represented by an insertion of that weight when all other sources vanish. Compare to the Gaussian functional of H.4.2 on every such test, with a common source-independent nonzero multiplier in local frames. This is a necessary condition for a reduction leaving that light functional. It also applies to the coefficient test on just the paired wall with rotation-preserving readouts.

::: {.theorem #thm-ou-apph-h16-species-ward title="Species selection for light insertions and the compensation bound" status="written-proof" proof="pf-ou-apph-h16-species-ward" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Appendix H.4.6, species Ward obstruction and sharp compensation" request="https://github.com/the-omega-institute/trureturing-requests/issues/2178"}
Let $\mathbf I$ be the vector of six species indices. In the joint integral above, if $\alpha\cdot\mathbf I\ne0$, setting the other sources to zero cannot give the Gaussian functional of H.4.2 times a common nonzero scalar in local frames on all light tests.

Assume that at mass $139/40$ the dimension-100 periodic unit-flux blocks of weights $k=\pm1$ each have $50-n_+=2$, where $n_+$ counts positive eigenvalues. For every spin structure there is then a connected gapped component with $\mathbf I=(300,0,0,100,0,0)$. At the field exhibited below the entire gauge stabilizer acts trivially on the light line. A nonzero test of the light zero modes needs at least $400$ additional elementary fields of unit absolute species charge to survive in the joint integral. Equality requires all charges to be positive.

At that field, in the changed model (9) below with the exact wall gates, take $t=0$ and impose the strict bound

$$
\beta>\frac{\log(2^{32}-1)}{g(\sqrt2-1)\sqrt{b_*}},
\qquad b_*=21\cdot51840^2 .
$$

Then for either closure a joint coefficient survives with exactly $400$ compensating fields.
:::

::: {.proof #pf-ou-apph-h16-species-ward}
The weight of the top light word is $-\alpha\cdot\mathbf I$, that of the complementary word $+\alpha\cdot\mathbf I$, and that of the full top word zero. Extracting the latter from an invariant density times an insertion kills every nonzero weight of the insertion, by comparing phases for all $\phi$. Yet the Gaussian null insertion of H.4.2 has weight $-\alpha\cdot\mathbf I$ and is nonzero under light extraction. A nonzero weight gives a contradiction even for mixed densities with no independent mirror integral.

In a separate invariant mirror factor every surviving insertion must have weight $+\alpha\cdot\mathbf I$. With all species rotations satisfying $\prod_i z_i^{d_i}=1$ preserved, its column minus row insertion vector must more precisely lie in $\mathbf I+\mathbb Z d$. Indeed the exponent difference from the mirror top word defines a trivial character on this torus. Differentiation makes the difference proportional to $d$, with integer multiplier since $d_6=1$. This stronger symmetry holds for species-preserving wall substitutions and species-diagonal kinetic terms. Summing gives the corresponding congruence modulo sixteen.

**A field for every spin structure.**

Set $\zeta=e^{2\pi i/5}$ and $b=(0,0,0,1,-1)$. For the field $U_*$ the diagonal entries on axis $i$ of the fundamental representation in the four directions are

$$
(1,\zeta^{b_i n_1},1,\zeta^{b_i n_3}).
$$

On each wrap with $\eta_\mu=-1$ multiply the link by $\operatorname{diag}(I_3,-I_2)$. All links lie in $G$. Every weak doublet sees cancellation of the spin sign at those wraps, including in the reconstructed fifth path. The other slots see the free signed shifts since the weak determinant is one. Thus H.4.2 settles the weak singlets for every spin.

Each doublet component sees periodic magnetic weight $k=1$ or $-1$ modulo five. Fourier transformation in directions $2,4$ gives $25$ blocks. In each plane a translation of its first coordinate absorbs the clock's Fourier phase since $k$ is invertible modulo five. The remaining pair is the cyclic shift $f(i)\mapsto f(i+1)$ and the diagonal clock $\zeta^{ki}$ on five coordinates. The two planes tensor together and the fifth step is the adjoint ordered product. Including four spin components gives precisely the dimension-100 magnetic blocks of [Appendix A.9](appendix-a.md#sec-ou-appa-period-five-cartan-readings).

The **conditional numerical input** from [Chapter 7, §7.3.1](ch07-chiral-three-generations.md#sec-ch07-rough-measure), Appendix A.9 and the magnetic calculation cited below is just $50-n_+=2$ for each of these two periodic unit weights. We do not certify those inertia counts here. Invertibility itself can be checked without them. In the algebraic integers of $\mathbb Q(i,\zeta,\sqrt5)$ with $5$ inverted, reduce modulo a prime above $2$. Such a prime exists by integral extension over the integers and survives inverting $5$. All shifts and adjoints have entries in this ring.

So do $20(v_i-1)$ and their adjoints, and these vanish on reduction since $(1+\sqrt5)/2$ is an algebraic integer and $5-\sqrt5$ is twice an algebraic integer. Summation gives the same conclusion for $v_5$. Thus $40H^W$ reduces to $61\chi\otimes1$, invertible since $\chi^2=1$. The original determinant cannot be zero. This argument counts no signs. In particular no periodic inertia has been assigned to a twisted block by continuity or reduction.

The conditional index per doublet component is $25\cdot2=50$, giving

$$
\begin{aligned}
\mathbf I&=(300,0,0,100,0,0),\\
\dim P&=19600,\qquad\dim R=20400,\\
\alpha\cdot\mathbf I&=400 .
\end{aligned}
$$

The stabilizer is the constant $S(U(3)\times U(1)\times U(1))$. A based $12$ plaquette has three distinct eigenvalues on the color and two separate weak spaces. A stabilizing vertex value must commute with it, and that centralizer commutes with every link, so parallel propagation on the connected graph forces constancy. Conversely every such constant stabilizes. For $(A_3,b_1,b_2)$ the line character from H.4.5 is

$$
(\det A_3)^{100}(b_1 b_2)^{150}(b_1 b_2)^{-50}=1.
$$

On each weak axis the quark multiplicity space has index $50$ per color, while the lepton sees the inverse weak phase. The other indices vanish and $\det A_3\,b_1b_2=1$. The nonzero singular subspaces cancel as representations by the kinetic isomorphism, so the wedge of light null columns and null rows also has trivial stabilizer character (the inverse line character). The test can thus be transported along the gauge orbit. Neither the gauge character nor divisibility of $400$ by sixteen detects the mismatch.

Species ranks are locally constant integers by smoothness of the projectors. The same charge obstruction holds on the entire connected gapped component, open in the link manifold and of positive product Haar measure by full support. This statement concerns the comparison base, without assigning any probability under a signed integral. A light null insertion of weight $-400$ needs compensators of weight $+400$. With elementary fields of weights $\pm1$ at least $400$ are necessary, with equality only for all positive weights.

**Retaining a single set of boundary variables per step.**

Keep one coherent pair per slice mode at the step boundaries, composing all internal layers by H.4.1. Write

$$
\begin{aligned}
W_1(\xi,\bar\xi)&=e^{-\sum_j\bar\xi_j\xi_j}
 \prod_{j=0}^4 F_{\mathcal T_j}(\delta_j\bar\xi_{j+1},\xi_j),\\
\delta_j&=1\ (j<4),\qquad \delta_4=\eta_4 .
\end{aligned}\tag{8}
$$

This has $20000$ pairs. Its paired top is $w_\sigma$ exactly, by composition. Keep the boundary between incoming and outgoing layers at each slice in (1), integrate out the other pairs and move the return sign to the output to obtain (8). This marginal has fewer independent insertions. H.4.3–4 do not classify arbitrary products of this marginal.

Take (6) on the periodic space, fix a sitewise two-spin isometry $J_-$ onto $S$ as for $J_+$ and let $B:R\to\mathcal W$ be a species-preserving gauge-covariant linear map to the $20000$-dimensional wall column space $\mathcal W$ of (8). Change the density to

$$
e^{-\bar c D_L c}\,
 W_1(B r h,\ \bar h s^\dagger J_-).
\tag{9}
$$

Keep the scalar weights of H.4.1 by pullback. This formula specifies a polynomial integral at each background, with (7) and independent light and complementary sources. Wall insertions use the same substitutions. There is no additional mirror kinetic term. The dynamics and the independent variables have changed. Where the body is nonzero one may equivalently extract that scalar and use minus the finite logarithm of the normalized density as action. Formula (9) needs no such division. At arbitrary rank each substituted monomial in (8) expands by minors of $B r$ and $s^\dagger J_-$ (ordinary exterior powers), then (3) and H.4.2 give all the coefficients. In particular a direction missing from $B r$ in adapted coordinates must be inserted. This statement does not assume that every overlap kinetic zero is missing from an interacting vertex.

**How can we omit exactly the chosen four hundred directions?**

At $U_*$ the stabilizer acts on each quark weak axis as the color representation times the axis phase, and on each lepton axis by the inverse phase. The shifts and projectors within such a block act as the identity on color and as matrices on the multiplicities. By H.4.2 the multiplicity of $C'$ exceeds that of $K$ by $50$ on each axis per color or lepton copy. Choose in $C'$ a subspace $E_*$ of $50$ such multiplicities on each axis for quarks and leptons, taking the entire color factor for quarks. This gives $2(3+1)50=400$ dimensions, all of weight $+1$.

The other species have zero index with equal free spin-site multiplicities. Thus $R\ominus E_*$ and $S$ have equal multiplicities blockwise. Choose unitary identifications on the multiplicity spaces and identities on the internal factors, followed by $J_-^\dagger$. Extend by zero on $E_*$ and on $P$. The resulting ambient matrix $B_*$ intertwines the stabilizer and on $R$ is onto with kernel $E_*$.

Here is a smooth equivariant extension, with no locality claim. Let $\mathcal K$ be the compact vertex group, acting on ambient matrices by $k\cdot F=\rho_{\mathcal W}(k) F\rho(k)^\dagger$, with $\rho_{\mathcal W}$ the two-spin action. Use the invariant Euclidean distance of coordinate link matrices. For a smooth nonnegative scalar bump $\varphi$ positive at zero and supported in $[0,1)$ on the nonnegative axis, take

$$
F_\delta(U)=c_\delta\int_{\mathcal K}
\varphi(\|U-kU_*\|^2/\delta^2)\, k\cdot B_*\,dk .
$$

Here $c_\delta$ normalizes the scalar integral at $U_*$. It exists by positivity near the identity. The maps are smooth by compact integration, species-preserving and equivariant by Haar translation. As $\delta\downarrow0$, $k\cdot B_*$ tends uniformly to $B_*$ on the shrinking supports at $U_*$. Otherwise compactness gives a subsequential limit in the stabilizer contradicting intertwining. Thus $F_\delta(U_*)\to B_*$.

The span of these values is a closed subspace of a finite-dimensional matrix space. Choose a basis among them and a finite linear combination giving $B_*$. Use the same combination of maps and restrict to $R(U)$ to obtain $B$. Surjectivity is needed only at the witness. This extension gives no locality guarantee.

Order the mirror frame $r$ with $E_*$ first and insert the product of its $400$ column coordinates in increasing order. Top extraction in the remaining variables of the mirror factor in (9), in the order $h,\bar h$, yields

$$
\det(B r_{\rm rest})\,\det(s^\dagger J_-)\,w_\sigma .
\tag{10}
$$

Keep the original wall order for columns and rows. The $20000$-pair grouping sign is positive. The $400$ coordinates are absent in the density and on the rest the substitution is square, so only the top word of (8) contributes. Both determinants have modulus one here. In particular the mirror vacuum is zero. These $400$ independent coordinates are invisible to wall readouts through $B$. The compensating wedge has trivial stabilizer character by the same doublet determinant computation as above.

**A nonzero coefficient with the exact wall gates.**

Take $t=0$. Site gates commute with gauge transport and the even operators factor over sites. Each site trace is that of parity to power $\sigma$ times the unitary holonomy action times $e^{\beta g X_0}$. By H.4.3 the chain consists of even singlets and has eigenvalues $0,\pm\sqrt{2b_*}$ for $X_0$. The remaining spectrum has modulus at most $\sqrt{b_*}$, as we see by enumerating occupation patterns.

Configurations with both a double and an empty slot are killed by both terms. For each proper nonempty set of singly occupied slots with all others empty, creation leads to doubles on this set and singles elsewhere, and annihilation reverses this link. In the matrix between these spaces the input spins must complement the created spins on the set, while the output singles specify the rest of the word. Up to ordering signs each tensor coefficient occurs once, giving squared Frobenius norm $b_*$. The Hermitian two-way block has norm at most $\sqrt{b_*}$ by singular values. Fully single states orthogonal to $\mathfrak a$ are killed by the complement calculation. This exhausts the patterns.

Thus the ground state of $-gX_0$ is unique, parity-even and fixed by the gauge action. Factoring out $e^{\beta g\sqrt{2b_*}}$, each trace differs from one by at most

$$
(2^{32}-1)e^{-\beta g(\sqrt2-1)\sqrt{b_*}} .
$$

In the changed model (9) with $t=0$ and $\beta>\log(2^{32}-1)/(g(\sqrt2-1)\sqrt{b_*})$, this bound is strictly below one and (10) is nonzero for either closure. Combine it with the light null insertion of H.4.2 and the nonzero (7) to get a surviving joint coefficient with exactly $400$ compensating fields. The argument uses strict inequality and gives no nonzero integrated partition function.

In fact, under the same conditions the original wall already has $w_\sigma\ne0$ at $U_*$, while the Gaussian light vacuum vanishes. This excludes a zero-source-preserving product equating that trace to the Gaussian light vacuum times a finite mirror vacuum. The all-source classifications required the separate arguments above.
:::

## H.4.7 The cost of an extra projection at equal ranks {#sec-ou-apph-h16-projected}

One can see a different loss of sources even at **equal ranks**. Keep (6) and its light Gaussian and replace the entire mirror density in (9) by

$$
\begin{aligned}
&\prod_{n\in(\mathbb Z/5)^4}\exp\!\Big(
\kappa A((\bar h s^\dagger J_-)_n)\\
&\qquad +\kappa A^\dagger((J_+^\dagger r h)_n)\Big),
\qquad \kappa>0 .
\end{aligned}\tag{11}
$$

Here $A$ is the ordered creation polynomial on rows and $A^\dagger$ the reverse annihilation polynomial on columns. This periodic projected vertex replaces the thermal evolution. The substitutions intertwine the gauge and species actions, and (7) and all independent sources still apply. For each set of $32$ variables the pure exponential has only degrees $0,16,32$ with coefficients $1$, the vertex times $\kappa$, and the top coefficient $\kappa^2 b_*/2$ by H.4.3. Thus all lower or rectangular cases are given by exterior minors. Explicitly, for a column matrix $T=J_+^\dagger r$ and $F$ the unprojected column product, the coefficient on the ordered subset $J$ of $h$ is

$$
\sum_{|I|=|J|} [x_I^\uparrow]F(x)\,\det T_{I,J}.
$$

and likewise on rows using the transposed row map. Multiply the two coefficients with their permutation sign and apply (3). In particular excess columns force zero vacuum. At $\dim R=20000$ the mirror vacuum in columns-then-rows order is

$$
\det(J_+^\dagger r)\det(s^\dagger J_-)(\kappa^2 b_*/2)^{1250}.
$$

The second matrix is unitary. At periodic identity links the momentum with all five angles $4\pi/5$ is allowed, $f=0,b>0$ and $H^W=b\chi$. Thus $R=S$ there and $J_+^\dagger$ kills this block even though $D_{\rm ov}=2$ there. The mirror vacuum vanishes. Inserting all mirror columns leaves $\det(s^\dagger J_-)(\kappa^2 b_*/2)^{625}\ne0$. Combine with the light null insertion, or insert the entire ambient top word, which is gauge invariant by paired determinants and gives one in the matter integral. This failure of an extra projection is distinct from the light physical zeros. It neither rules out the polynomial theory nor proves saturation for a different action.

## H.4.8 Canonical transformations of the original equal-time CAR {#sec-ou-apph-h16-car}

Remove the coordinates added by coherent resolutions. If a linear canonical transformation of the original equal-time CAR must carry the independent sources, can we reduce the light generator to quadratic order?

::: {.corollary #cor-ou-apph-h16-canonical title="A degree-sixteen obstruction for the physical generator" status="written-proof" proof="pf-ou-apph-h16-canonical" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Appendix H.4.8, canonical generator obstruction" request="https://github.com/the-omega-institute/trureturing-requests/issues/2179"}
On the full source algebra before Gauss restriction, take smooth spatial link wavefunctions and put

$$
H=(u^2/2)\sum_e C_{2,e}+M+\sum_x H_{16,x}+t\sum_e h_e .
$$

For the parameters of H.4.1 no linear canonical transformation, even with Bogoliubov mixing, splits $H$ into a term of matter degree at most two on a nonempty light factor, a term confined to the mirror CAR and a gauge-only term. This holds also for smooth local charts of link-dependent unitary implementers. For a fixed transformation intertwining independent sources and temporal composition it excludes a product of locally uniformly bounded, strongly continuous evolution families through identity with these respective negative generators as right derivatives on smooth functions.
:::

::: {.proof #pf-ou-apph-h16-canonical}
Start with the evolution families. Telescope the difference of the product from identity and apply the remaining uniformly bounded factors, converging strongly to identity, to each convergent difference quotient. Thus the generators must add. The unprojected step includes magnetic halves and electric heat evolution. Each half generator occurs twice, so the right derivative at $a=0$ is $-H$. For each spectral value $x\ge0$ of the electric operator, $(e^{-ax}-1)/a\to-x$ and its modulus is at most $x$, giving strong convergence on its domain by dominated convergence. Smooth functions lie in the domain of the compact group Laplacian, equivalently by integration by parts in the matrix coefficient basis of H.4.1. This derivative argument makes no assertion about isolated step maps.

Filter the finite CAR algebra by the number of generators. Its associated graded algebra is the exterior algebra of the complex span of creators and annihilators. Indeed the CAR give exterior relations in top degree, and the ordered square-free monomials span by reordering. For $n$ modes they are independent because there are $4^n$ of them and the algebra contains all matrix units by inserting the vacuum projection $\prod_i(1-c_i^\dagger c_i)$ between creation and annihilation words.

The degree-sixteen symbol of the interaction sum is $-g$ times the sum of pure creation and pure annihilation forms at the sites. First contraction is injective by the missing-slot argument of H.4.3, since the degree-fifteen outputs on distinct sites or opposite types cannot cancel. A linear canonical change preserves the filtration and is invertible in degree one. A symbol supported on the mirror alone would be killed by any covector vanishing on the mirror, including a nonzero one if the light factor exists. Hopping and scalar terms have too low degree to alter this contradiction.

Now take a smooth chart of link-dependent unitary implementers $U_f$. For a link vector field $X$, conjugating the derivative adds $U_f^\dagger(XU_f)$. Its commutator with each Majorana generator is linear by differentiation of the orthogonal action. Every such infinitesimal skew matrix is implemented by a quadratic, since for $\{\gamma_i,\gamma_j\}=2\delta_{ij}$ and $i\ne j$ we have

$$
[\gamma_i\gamma_j,\gamma_k]=2(\delta_{jk}\gamma_i-\delta_{ik}\gamma_j).
$$

The difference commutes with the full matrix algebra and is scalar. Thus the Casimir, a negative sum of squares of invariant derivatives with the fixed normalization, adds at most matter degree four, including differentiated coefficients. The degree-sixteen obstruction remains. This argument makes no assertion about a transformation defined only on gauge-singlet observables.
:::

Does the symbol survive nonlinear changes? Put $n_j=c_j^\dagger c_j$. Computing separately on the $n_2=0,1$ blocks shows that the even unitary $e^{i\pi n_1 n_2}$ conjugates $c_1$ to $(1-2n_2)c_1$. Degree one has become degree three. The filtration is lost.

At fixed links we can use the spectrum, which every unitary preserves. A zero frequency makes the ground state degenerate. At positive frequency the two occupations cancel in pairs in the real-time trace. [H.5.1](appendix-h-h16-quadratic-factor.md#sec-ou-apph-h16-factor-test) uses the total matter gap to bound the latest time for this cancellation. On every finite open rectangular box with $g>0$ and $|t|\le\Delta/6144$, the ground state is unique and the trace stays nonzero through that time. The proof also gives two closed intervals depending on the box.

When links evolve, the electric term differentiates the unitary. Take $u>0$ and allow a light quadratic that varies with the links, with the remainder acting only on links and mirror. In the same hopping range [H.5.2](appendix-h-h16-quadratic-factor.md#thm-ou-apph-h16-joint-quadratic) uses test sections with arbitrary slopes to show that this splitting would force the matter term to split at fixed links. Thus no smooth pointwise unitary can achieve it before projection, even with nonlinear changes of fields. Testing [Gauss states alone](appendix-h-h16-quadratic-factor.md#thm-ou-apph-h16-gauss-occupation) allows equality with fixed light occupation.

## H.4.9 Scope and sources {#sec-ou-apph-h16-common-references}

Invertibility of the Wilson kernel, nullities of $D_{\rm ov}$ and a many-body excitation gap answer three different questions. The site estimate in H.4.6 controls the zero-hopping trace here. Equations (9) and (11) give paired source integrals with changed dynamics. H.4.3–4 impose linear identifications with all indicated sources. They leave open nonlinear or source-dependent substitutions, different marginals and identities only after gauge averaging. H.4.6 requires the stated species symmetry and does not exclude breaking it or introducing other compensating degrees of freedom.

Kikukawa [3, §§2–3, 5–6] already uses complementary overlap variables and discusses subgroup restriction. His admissible $\mathrm{Spin}(10)$ construction uses a four-axis Wilson kernel with $0<m_0<2$, a half-normalized overlap operator, quartic vertices and auxiliary averaging, especially (4), (10), (13)–(15), (26)–(30), (65)–(78). Barred saturation there does not prove nonvanishing of the averaged unbarred expression in general (§3.4), and smoothness and locality are separate issues (§3.7). The warning about an extra projection in (217)–(218) motivates a direct check such as (11). No such vertex or admissibility bound has been substituted into (1). The small-plaquette setting of Lüscher [2, §2] gives no uniform conclusion here either.

Returning to [Question 2](ch07-chiral-three-generations.md#prob-ou-ch07-chiral-selection), a common local chiral action still needs boundary intertwining, source and measure maps, and control of physical insertions. We take no continuum, volume, time-refinement or coupling limit. We have no volume-uniform projector or current locality estimate on the rough domain. Charged mirror decoupling, Lorentz symmetry, unique generation selection and a physical cutoff do not follow. Neither the supplied Riemann hypothesis nor arithmetic calibrations enter the argument. The accounting remains 4/4 MODEL and 0/4 first principles.

See [Chapter 7, §§7.3.1, 7.3.3–4](ch07-chiral-three-generations.md#sec-ch07-rough-measure) and [H.3](appendix-h-h16-euclidean-regulator.md) for the model. The [rough overlap index](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-rough-overlap-index.py) fixes the stencil. The functions `magnetic_irrep` and `charge_index` in the [magnetic Weyl index](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-magnetic-weyl-index.py) give the magnetic block and index conventions of [A.9](appendix-a.md#sec-ou-appa-period-five-cartan-readings). The other embeddings with reported central charges $75,300$ and the general $SU(5)$ example are unnecessary.

1. F. Palumbo, [The transfer matrix with Kogut–Susskind fermions](https://arxiv.org/abs/hep-lat/0208005), (20)–(22).
2. M. Lüscher, [Weyl fermions on the lattice and the non-abelian gauge anomaly](https://arxiv.org/abs/hep-lat/9904009v2), §§2–6, 8.
3. Y. Kikukawa, [On the gauge invariant path-integral measure for the overlap Weyl fermions in 16 of SO(10)](https://arxiv.org/abs/1710.11618v5), §§3.4, 3.7, 6.2.
