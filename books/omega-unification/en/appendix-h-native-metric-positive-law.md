# A finite gauge–Higgs law with native principal geometry and reflection positivity

Can a finite-range bosonic probability law on the original coordinate links and full unit Higgs columns realize, together, the full gauge and unit-column principal tensors of the five-step Weyl geometry, uniform gaps for the original Wilson kernel and Higgs alignment path, and reflection positivity on an actual half algebra? We construct such a law. It works on every member of the skew-periodic family declared below, for arbitrary prescribed positive radii and all sixteen real deck characters. Its smooth-field gauge and unit-column principal tensors are respectively $\Lambda^2G$ and $G$, where $G=I+ss^{\mathsf T}$ and $s=(1,1,1,1)^{\mathsf T}$. The proof includes both fixed seams, the entire bounded closed-half algebra, and every hard zero of the weight.

The difficulty is to meet these three requirements in the same nonlinear probability law. The internal trace of a complete Weyl generation fixes relative costs of internal generators, but does not fix couplings between spacetime planes. The full tensor test of C339 [3, §3.3] shows that six independent coordinate-plaquette terms cannot supply the required shared-index mixed entries. Here explicit coordinate-path interactions provide the necessary area contractions. A coordinate exchange preserving the metric supplies the reflection, and compactly supported radial features express the actual crossing weights as inner products. The radial features and abstract shift-gap comparison come from C334 [1, §§2.2–2.5]; we verify their hypotheses for the changed action and skew periods. The rectangular quantum response of C340 [4] addresses a different question; its action and periods are not changed here.

Source and proof: [§1, Main theorem; complete proof §§2–7](https://github.com/the-omega-institute/trureturing-books/blob/bc4627e37a86e9c169b37a9bafe687c7298e458a/books/omega-unification/en/appendix-h-native-metric-positive-law.md). The complete statement and argument of that source are retained below; the formalization request is [4491](https://github.com/the-omega-institute/trureturing-requests/issues/4491).

## 1. Fields, geometry, and the main theorem

Let $a=e_1$, $b=e_2$, $c=e_3$, and $d=e_4$, where $e_i$ are the original coordinate vectors, and put

$$
\begin{aligned}
 w&=a+b,\qquad v=a-b,\qquad s=a+b+c+d,\\
 g&=I-ss^{\mathsf T}/5,\qquad G=g^{-1}=I+ss^{\mathsf T},\\
 \Gamma_M&=\mathbb Z(Mw)+\mathbb Z(Mv)+\mathbb Z(Mc)+\mathbb Z(Md),\\
 X_M&=\mathbb Z^4/\Gamma_M,\qquad M\in\mathbb Z,\quad M\ge9.
\end{aligned}
\tag{1}
$$

This is the declared skew-periodic family. The four period generators have determinant of absolute value $2M^4$, so $|X_M|=2M^4$. Since $(ss^{\mathsf T})^2=4ss^{\mathsf T}$, $g$ along $s$ has eigenvalue $1/5$, and has eigenvalue one on its three-dimensional orthogonal complement. This proves the inverse in (1) and $\det g=1/5$. At spacing $h>0$ the physical lattice is $hX_M$. The finite-probability conclusions below require no limit $h\to0$.

Take $G_6=S(U(3)\times U(2))$ and $D=V\oplus W=\mathbb C^3\oplus\mathbb C^2$. Each positive coordinate edge $(x,x+e_i)$ has one independent variable $U_{x,i}=(A_{x,i},B_{x,i})\in G_6$, transporting from its endpoint to its base. The reverse edge uses its inverse and adds no variable. Each site has one independent $n_x\in S^3\subset W$, with $\phi_x=r_xn_x$ for arbitrary prescribed $r_x>0$. The reference probability $\lambda$ is exactly the independent product of probability Haar measures on the links and full round probabilities at the sites. In particular, the phase of $n_x$ has not been quotiented out. The local gauge group $G_6^{X_M}$ acts by

$$
 U_{xy}\longmapsto k_xU_{xy}k_y^{-1},\qquad
 n_x\longmapsto W(k_x)n_x .
\tag{2}
$$

Let $r$ exchange coordinates $1,2$. Then $r^2=1$, $\det r=-1$, $rs=s$, $r^{\mathsf T}gr=g$, and $r\Gamma_M=\Gamma_M$. Write

$$
 t(x)=x_1-x_2\pmod {2M},\qquad
 X_+=\{0\le t\le M\},\qquad X_-=\{M\le t\le2M\}.
\tag{3}
$$

The endpoint $2M$ is identified with $0$. Both seams $t=0,M$ are fixed pointwise: $rx-x=-t(x)v$ is a deck vector exactly when $t=0$ or $M$. Reflection exchanges the strict halves. On fields, $(rU)_{xy}=U_{rx,ry}$ and $(rn)_x=n_{rx}$, with inversion on reversed edges. In the original radius sector this is $(r\phi)_x=(r_x/r_{rx})\phi_{rx}$, a measure-preserving involution for any prescribed radii. Direct exchange of the original columns applies when $r_x=r_{rx}$.

Let $\mathcal A_+$ be the complex algebra of all bounded Borel functions of every site direction in $X_+$ and every primitive link with both endpoints in $X_+$. It includes all shared seam variables. Set $\Theta F=\overline{F\circ r}$. The four independent signs of a real deck character $\chi:\Gamma_M\to\{1,-1\}$, and its original five-step operator, are specified in §3.

::: {.theorem #thm-ou-apph-native-metric-positive-law title="Native principal geometry, uniform gaps, and bosonic reflection positivity" status="written-proof" proof="pf-ou-apph-native-metric-positive-law" source="§1, Main theorem" repository="https://github.com/the-omega-institute/trureturing-books" request="https://github.com/the-omega-institute/trureturing-requests/issues/4491"}

**Main theorem.** Put $c_*=1/1000$ and $d_*=c_*/32$. For every integer $M\ge9$, every collection of prescribed radii $r_x>0$, and every real deck character, the single fixed-parameter probability law of §2 has the following simultaneous properties.

1. It is locally gauge invariant on the original field space, with normalization $0<Z<1$. Its positive-density set $\Omega$ is exactly the simultaneous strict-cutoff set of all displayed defects, and $\operatorname{supp}\mu=\overline\Omega$. It contains a full open set of independent nonflat curvature and relative Higgs-phase fluctuations.
2. Throughout its support, the least absolute eigenvalue of both original Wilson blocks, at exactly mass $139/40$ and with exactly $T_5=(T_1T_2T_3T_4)^\dagger$, satisfies $\Delta>c_*/2$. The minimum gap along the original Higgs alignment path satisfies $\gamma>c_*/4$, and the antipodal distance is at least $\sqrt{4-d_*^2}>0$. These constants are independent of volume, radii, and real character, and cover every attainable cutoff boundary in the support. The independent projected fields, linear dual, and Kato phase conventions of §3 are retained in full.
3. In the same original coordinate frame, for all internal generators and all two-forms the smooth-field gauge principal form is exactly $\Lambda^2G$; on the full tangent space of the $S^3$ unit column the two-derivative form is exactly $G$, allowing positive scalar sector factors. Section 7 gives the local $h^4/h^2$ powers and summed remainders at fixed parameters. The unscaled Higgs cost generally does not define a finite joint continuum action.
4. On the entire $\mathcal A_+$, including gauge-variant and gauge-invariant functions, both seams simultaneously obey

$$
 \int (\Theta F)F\,d\mu\ge0\qquad(F\in\mathcal A_+).
\tag{4}
$$

This extends to the half-space $L^2(\mu)$ closure. Equality is characterized exactly by the feature-vector null condition in §6.

:::

::: {.proof #pf-ou-apph-native-metric-positive-law}

This is a new finite **MODEL**, with changed interactions and declared skew periods. It retains the original coordinate links, full $S^3$, $R_{16}=D^*\oplus\Lambda^2D\oplus\mathbf1$, and the original fermionic field structure using these variables. It introduces no independent fifth edge, doubled field, or flatness constraint. The proof gives, in order, the complete law, original operator and phase conventions, support and gaps, radial features, full half-kernel integration, and tensor comparison.

## 2. The complete nonlinear finite-range probability law

Fix all parameters as follows:

$$
\begin{aligned}
 K&=63,\qquad L_0=4K=252,\qquad u(z)=z-\log(1+z),\qquad C=u(L_0),\\
 w_q(z)&=(1-u(z)/C)_+^q\quad(z\ge0,\ q>0),\qquad y_+=\max(y,0),\\
 c_*&=1/1000,\quad J=\lceil32\pi/c_*\rceil,\quad
 a_*={c_*\over48J},\quad d_*={c_*\over32},\quad p=252 .
\end{aligned}
\tag{5}
$$

Thus $0\le w_q\le1$, its value at zero is one, and it vanishes exactly for $z\ge L_0$. Put $\mathcal R=D^*\oplus\Lambda^2D$. The Hilbert–Schmidt norm $\|M\|_{\rm HS}^2=\operatorname{Tr}(M^\dagger M)$ has no dimension normalization. Matrix norms without subscripts are operator norms.

A coordinate word consists of positive or negative coordinate steps. Its ordered transport $U(P;x)$ runs from the endpoint of $P$ to its base $x$. Concatenation includes translation of the subsequent path, and $P^{-1}$ reverses both order and orientation. For a closed word $L$ and an open word $P$, let $q_P$ denote the latter's displacement and define

$$
\begin{aligned}
 \epsilon(L;x)&=\|\mathcal R(U(L;x))-I\|_{\rm HS},\\
 D(P;x)&=\|n_x-B(P;x)n_{x+q_P}\|,\\
 Q_a(L;x)&=-\log w_1(L_0\epsilon(L;x)/a_*),\\
 Q_d(P;x)&=-\log w_1(L_0D(P;x)/d_*),\qquad -\log0=+\infty .
\end{aligned}
\tag{6}
$$

The numeral $i$ denotes the positive step $e_i$, and $-i$ its inverse. With $\mathcal C(A,B)=ABA^{-1}B^{-1}$, use exactly the following words:

$$
\begin{aligned}
 L_{ij}&=(i,j,-i,-j)\quad(1\le i<j\le4),\\
 P_o&=(1,2,1,3,4,2),\qquad rP_o=(2,1,2,3,4,1),\\
 L_o&=P_o(rP_o)^{-1},\\
 C_w^+&=\mathcal C((1,2),(3,4)),\\
 C_3^+&=\mathcal C((3),(1,2,4)),\qquad
 C_4^+=\mathcal C((4),(1,2,3)),\\
 C_j^-&=rC_j^+\quad(j=w,3,4),\\
 H^+&=(1,2,3,4),\qquad H^-=(2,1,3,4).
\end{aligned}
\tag{7}
$$

Both $H$ words have displacement $s$. The two dimensionless costs and the probability are

$$
\begin{aligned}
 S_G=p\sum_{x\in X_M}\Big\{&\sum_{i<j}Q_a(L_{ij};x)+\tfrac12Q_a(L_o;x)\\
 &+\tfrac14[Q_a(C_w^+;x)+Q_a(C_w^-;x)]\\
 &+\tfrac12\sum_{j=3,4}[Q_a(C_j^+;x)+Q_a(C_j^-;x)]\Big\},\\
 S_H=p\sum_{x\in X_M}\Big\{&\sum_{i=1}^4Q_d((i);x)
       +\tfrac12[Q_d(H^+;x)+Q_d(H^-;x)]\Big\},\\
 W&=e^{-S_G-S_H},\qquad Z=\int W\,d\lambda,\qquad d\mu=Z^{-1}W\,d\lambda .
\end{aligned}
\tag{8}
$$

At zeros, $W$ means the product of its actual factors. Their exponents are $p,p/2,p/4$, namely $252,126,63$; no undefined product of infinity and zero is used. Every word uses at most twelve primitive edges, so the range is at most twelve coordinate steps, independently of $M$. The added modeling inputs are precisely these loop and open-path interactions and the skew periods in (1).

A gauge transformation conjugates each closed-path transport and multiplies an open mismatch by the common unitary at its base. Thus (6) and the reference probability are invariant, and so is the law. Reflection sends $L_o$ to its inverse, each $+$ word to its $-$ word, and a coordinate plaquette to its partner or its inverse. It preserves mismatch norms. Therefore $W\circ r=W$, including all zero factors. The strict-defect set and its closure are consequently reflection invariant.

## 3. The retained five-step fields and determinant-line phase

### 3.1 Real deck signs and the original kernel

A real character of the deck group (1) is determined by four independent signs $\chi_w,\chi_v,\chi_3,\chi_4$ on $Mw,Mv,Mc,Md$. Reflection sends these generators to $Mw,-Mv,Mc,Md$. Since $\chi_v^{-1}=\chi_v$, all sixteen characters are invariant. Both the normal antiperiodic sector $\chi_v=-1$ and the coordinate-four thermal sector $\chi_4=-1$ are admissible, with the other signs arbitrary. These are characters of the declared skew deck group, rather than independently assignable rectangular coordinate-wrap signs, because

$$
 2Me_1=Mw+Mv,\qquad 2Me_2=Mw-Mv,\qquad
 \chi(2Me_1)=\chi(2Me_2)=\chi_w\chi_v .
\tag{9}
$$

For $R=D^*,\Lambda^2D$, realize $\ell^2(X_M,R;\chi)$ by functions satisfying $f(x+\gamma)=\chi(\gamma)f(x)$, with counting norm on a fundamental set. Define

$$
 T_i f(x)=R(U_{x,i})f(x+e_i),\qquad
 T_5=(T_1T_2T_3T_4)^\dagger .
\tag{10}
$$

On a fundamental set these are unitary coordinate permutations carrying the real signs of the same deck character. The fifth step includes every sign induced by the ordered product. Bosonic transports themselves carry none of these signs.

Fix the Pauli matrices $\sigma_1,\sigma_2,\sigma_3$ as below. On $\mathbb C^4\otimes\ell^2(X_M,R;\chi)$, the original four-spin kernel is exactly

$$
\begin{aligned}
 \sigma_1&=\begin{pmatrix}0&1\\1&0\end{pmatrix},\quad
 \sigma_2=\begin{pmatrix}0&-i\\i&0\end{pmatrix},\quad
 \sigma_3=\begin{pmatrix}1&0\\0&-1\end{pmatrix},\\
 (\gamma_1,\gamma_2,\gamma_3,\gamma_4)
 &=(\sigma_1\otimes I,\sigma_2\otimes I,
       \sigma_3\otimes\sigma_1,\sigma_3\otimes\sigma_2),\\
 \chi_{\rm spin}&=\gamma_1\gamma_2\gamma_3\gamma_4,\\
 v_i&=\gamma_i-\frac{1-1/\sqrt5}{4}\sum_{j=1}^4\gamma_j\quad(i\le4),
 \qquad v_5=-\sum_{i=1}^4v_i,\\
 H_R^W&={61\over40}\chi_{\rm spin}\otimes I+
 \sum_{i=1}^5\left\{{\chi_{\rm spin}(v_i-I)\over2}\otimes T_i
                  +\mathrm{h.c.}\right\},\\
 \Delta(U)&=\min_{R=D^*,\Lambda^2D}\ \min_{\lambda'\in\operatorname{spec}H_R^W}|\lambda'| .
\end{aligned}
\tag{11}
$$

The mass is $139/40$, and no independent fifth edge has replaced the closing product. The Hermitian involution $\chi_{\rm spin}$ anticommutes with every $v_i$. The real coefficient matrix of the first four vectors is $I-(1-1/\sqrt5)ss^{\mathsf T}/4$, whose square is exactly $g$. Appending their negative sum gives the five-vector Gram matrix $(\delta_{ij}-1/5)_{i,j=1}^5$; in particular $v_i^2=4I/5$.

The complete generation remains $R_{16}=D^*\oplus\Lambda^2D\oplus\mathbf1$. Put $P_R=(1+\operatorname{sign}H_R^W)/2$ and $Q_R=(1+\chi_{\rm spin})/2$. For $D_{\rm ov}=1+\chi_{\rm spin}\operatorname{sign}H_R^W$, multiplication gives $D_{\rm ov}P_R=Q_RD_{\rm ov}=2Q_RP_R$. Original projected columns lie in $\operatorname{im}P_R$, and independent odd rows in $(\operatorname{im}Q_R)^*$; the rows are not complex conjugates of the columns. In orthonormal frames $p_F,q_F$, the kinetic matrix is $q_F^\dagger D_{\rm ov}p_F$. The sterile singlet uses its free block. The two projection ranks need not agree, and zero modes cannot be removed by dividing by the vacuum.

### 3.2 Alignment, paired endpoints, and the linear dual

Take $e_2=(0,1)^{\mathsf T}$. In weak-column formulas below, $e_2$ denotes this weak basis vector, distinguished from the deck-coordinate vector by its domain. Retain all conventions of [2, (2)–(6)]:

$$
\begin{aligned}
 S(z)&=\begin{pmatrix}\bar z_2&z_1\\-\bar z_1&z_2\end{pmatrix},\qquad
 a'_x=(I_3,S(n_x)^{-1}),\\
 B'&=S(n_x)^\dagger B_{xy}S(n_y),\qquad z=B'e_2,\\
 U'_\tau(xy)&=(A_{xy},\exp(\tau\log S(z))\operatorname{diag}(\det B',1)),
       \qquad 0\le\tau\le1,\\
 \gamma&=\min_{0\le\tau\le1}\Delta(U'_\tau),\\
 \mathscr L&=\bigotimes_{R=D^*,\Lambda^2D}
 [\det\operatorname{im}Q_R\otimes(\det\operatorname{im}P_R)^*],
       \qquad\det0=\mathbb C .
\end{aligned}
\tag{12}
$$

Use the principal logarithm. The endpoint $\tau=0$ fixes the weak basis column, and $\tau=1$ is the aligned input. Set $P_\tau=\bigoplus_{R=D^*,\Lambda^2D}(1+\operatorname{sign}H_R^W(U'_\tau))/2$ and $Q=\bigoplus_RQ_R$. Wedge the direct sums in the order $D^*,\Lambda^2D$, and use ordinary tensor products of the lines. When including the sterile singlet, place it last with its fixed free paired volume.

The algebraic reason real deck signs preserve the original paired volumes is as follows. If $\mathcal C$ is coordinate conjugation, then $j_s=\gamma_2\gamma_4\mathcal C$ is antiunitary, squares to $-I$, and commutes with all $\gamma_i,\chi_{\rm spin},v_i$. Indeed, exactly the second and fourth Clifford matrices are imaginary. Their product is real and unitary, squares to minus the identity, and anticommutes with precisely those two matrices. Composing it with conjugation gives the stated relations. With the inner product linear in its second slot, Hermitian duality $c_E:u\mapsto\langle u,\cdot\rangle$ is antiunitary and intertwines $E,E^*$. The residual group at the parallel endpoint is

$$
 H_2=\{(A,\operatorname{diag}((\det A)^{-1},1)):A\in U(3)\},\qquad
 F_0=V\oplus(\det V)^{-1},\qquad D=F_0\oplus\mathbb C e_2 .
\tag{13}
$$

The ordered axes give $F_0$ an invariant unit volume $\Omega_0$. In

$$
 \mathcal R=(F_0^*\oplus\mathbf1^*)\oplus
                (\Lambda^2F_0\oplus(F_0\wedge e_2))
\tag{14}
$$

identify the last term by $u\wedge e_2\mapsto u$. Exchange $F_0,F_0^*$ by Hermitian duality, conjugate the dual singlet, and define $j_2$ on $\Lambda^2F_0$ by $u\wedge j_2z=\langle z,u\rangle\Omega_0$. The orientation signs of complementary pairs give $j_2^2=1$. Together these maps form a matter antiunitary involution $j_m$. Invariance of the inner product and volume makes it commute with the residual group action. The sitewise map $\mathcal J=j_s\otimes j_m$ has $\mathcal J^2=-I$. Coordinate permutations and their deck signs are real, so $\mathcal J$ commutes with endpoint shifts, their original ordered product, their adjoints, and the spin coefficients. It therefore preserves $P_0,Q$ without a rectangular coordinate decomposition.

In each preserved subspace choose a paired orthonormal basis $u_1,\mathcal Ju_1,\ldots,u_l,\mathcal Ju_l$. The unitary relating two such bases commutes with $\mathcal J$: its nonreal eigenvalues occur in conjugate pairs, and its real eigenspaces have even dimension. Its determinant is therefore one. The ordered wedges define unique unit volumes $p_0,q_0$, with value one at rank zero. Local paired orthonormalization makes them smooth, and each pair satisfies

$$
 \langle u,du\rangle+\langle\mathcal Ju,\mathcal Jdu\rangle
       =2\operatorname{Re}\langle u,du\rangle=0 .
\tag{15}
$$

The endpoint positive volume is consequently parallel for the determinant connection. The original Kato transport and section are

$$
\begin{aligned}
 \dot K_\tau&=[\dot P_\tau,P_\tau]K_\tau,\qquad K_0=I,\\
 p_1&=(\mathop{\bigwedge}\nolimits^{\rm top}K_1|_{\operatorname{im}P_0})p_0,\\
 \sigma&=(a')^{-1}\cdot(q_0\otimes p_1^\vee),\qquad p_1^\vee(p_1)=1,\qquad
 \nabla\sigma=i j\sigma .
\end{aligned}
\tag{16}
$$

Here $p_1^\vee$ is the **complex linear dual**; an absolute determinant cannot replace it. The generator is skew-Hermitian, so $K_\tau$ is unitary. The identities $P\dot PP=0$ and $[[\dot P,P],P]=\dot P$ give $K_\tau^\dagger P_\tau K_\tau=P_0$ and $P_\tau\dot K_\tau P_0=0$. A fixed contour separating the positive and negative spectra gives smooth finite-dimensional gapped projectors. Existence and uniqueness for the transport equation, together with the compact parameter interval, give a smooth section. The positive rank remains even. Under a gauge transformation the aligned frame satisfies $a'(kn)k=\ell a'(n)$, where $\ell$ is in the sitewise residual group: its weak block fixes the second basis column and has the prescribed determinant. The weak diagonal factor transforms at its endpoints, and the special-unitary factor and its principal logarithm are conjugated at the base. Thus the same residual transformation intertwines the entire path. It preserves the endpoint pairing and, by uniqueness, the Kato transport. The section (16) therefore retains its original gauge equivariance.

To retain the original frame derivative explicitly, put $\mathcal F=\rho((a')^{-1})$ and $E=\mathcal F^\dagger d\mathcal F$, where $\rho$ is the site action on both blocks. The original phase connection is

$$
 i j(A)=-\operatorname{Tr}(P_1E(A))
        -\int_0^1\operatorname{Tr}(P_\tau[\dot P_\tau,A P_\tau])\,d\tau .
\tag{17}
$$

Here $A$ is a field-direction derivative, and $E(A)$ differentiates the entire frame. For a local orthonormal frame $Z$ of a projector, the determinant connection is $\operatorname{Tr}(Z^\dagger dZ)$ and its curvature is $\operatorname{Tr}(P\,dP\wedge dP)$. The endpoint field connection vanishes by (15); integrating curvature in time gives the integral in (17). Returning to the original frame adds $\operatorname{Tr}(P_1E)$, whereas the reference contribution satisfies $\operatorname{Tr}(QE)=0$ because $\det D^*=1$ and $\det\Lambda^2D=(\det D)^4=1$. The linear dual reverses both signs. Thus the original phase, rather than its modulus, is retained.

This is the algebraic applicability of the finite-dimensional endpoint conventions, rather than a new rectangular locality theorem, quantum response, or fermionic reflection theorem. Coordinate exchange changes the order of $T_1T_2$; no intertwining of the ordered fermionic kernel or reflection lift has been proved. The trivial character still has the sterile zero-mode problem for a vacuum ratio.

## 4. Positive normalization, open fluctuations, and uniform gaps

### 4.1 Support and hard boundaries

Let $\Omega$ be exactly the set where each closed word in (8) has $\epsilon<a_*$ and each open word has $D<d_*$. By (5), $W>0$ exactly on $\Omega$. Identity links and a constant direction give $W=1$; continuity supplies a product neighborhood with $W>1/2$. Each nonempty Haar or round open set has positive measure, since finitely many translates or rotations cover its compact space. Hence $Z>0$. Also $W\le1$. A single link with weak block $-I_2$ and color block $I_3$, with constant directions, has primitive mismatch $2>d_*$. It has a zero-weight neighborhood of positive reference measure, proving $Z<1$.

Continuity and full support of the reference probability also give

$$
 \operatorname{supp}\mu=\overline\Omega
 \subseteq\{\epsilon(L;x)\le a_*,\ D(P;x)\le d_*
                    \quad\forall x,L,P\}.
\tag{18}
$$

Here $L,P$ range over the closed and open words in (8), respectively, and $x$ over all sites. Every neighborhood of a point of the closure meets $\Omega$ in a nonempty open set; outside the closure there is a zero-density neighborhood. This proves the equality. We do not assert that every configuration satisfying all the closed inequalities can be approached from the strict set. Any defect at its cutoff gives zero weight, even if the point belongs to the support. The following bounds hold on the entire closed set on the right, and hence at every attainable boundary.

For independent fluctuations, start with identity links and constant $e_2$. Change one color link to $\operatorname{diag}(e^{i\xi},e^{-i\xi},1)$, leaving its weak block $I_2$. An incident plaquette has $\mathcal R$ defect $4\sqrt2|\sin(\xi/2)|$: the dual has two and the exterior square six nontrivial phases. Independently change one site direction to $e^{i\psi}e_2$. An incident edge has mismatch $2|\sin(\psi/2)|$, and the outgoing invariant $n_x^\dagger B_{xy}n_y=e^{-i\psi}$ detects the relative phase. The defects of all other finitely many words are continuous and vanish at the origin. Sufficiently small independent nonzero intervals therefore remain in $\Omega$. Strict cutoffs and nonzero readings persist in a full open neighborhood, including nondiagonal perturbations. The law retains nonflat curvature and full phases and does not choose a flat-holonomy distribution.

### 4.2 The whole-angle free gap and abstract shift comparison

Replace the four shifts by phases $e^{i\theta_i}$ and put $\theta_5=-\sum_{i=1}^4\theta_i$. Write $h(\theta)\ge0$ for the nonnegative root of the square below. The Clifford relations in (11) give

$$
\begin{aligned}
 H(\theta)&=\chi_{\rm spin}(61/40-\sum_{i=1}^5\cos\theta_i)
             +i\chi_{\rm spin}\sum_{i=1}^5v_i\sin\theta_i,\\
 H(\theta)^2&=h(\theta)^2I,\\
 h(\theta)^2&=(61/40-\sum_{i=1}^5\cos\theta_i)^2
       +\sum_{i=1}^5(\sin\theta_i-\bar s)^2,\qquad
 \bar s=\tfrac15\sum_{j=1}^5\sin\theta_j,\\
 c_0&=\min_{\theta\in\mathbb T^4}h(\theta)>c_* .
\end{aligned}
\tag{19}
$$

The last strict quantitative bound has a direct proof [1, §2.2]. If $h\le e=1/1000$, the sum of absolute sine deviations from their mean is at most $\sqrt5e$, and some cosine has absolute value greater than $(61/40-e)/5>3/10$. Any two sines differ by at most $2e$, and their squares by at most $4e$. Thus every cosine has absolute value greater than $\sqrt{9/100-4e}>2/7$. On the interval spanned by the sines and their mean, the derivative of arcsine is at most $7/2$. Put $\omega=\arcsin\bar s$. Replace each angle by $\omega$ or $\pi-\omega$ according to its cosine sign. With suitable representatives modulo $2\pi$, the total absolute error is less than $8e$. If $k$ cosines are positive and $q=2k-5$, some integer $j$ satisfies

$$
 |q\cos\omega-61/40|<9e,\qquad
 |q\omega+(5-k)\pi-2\pi j|<8e .
\tag{20}
$$

The first inequality forces $k=4$ or $5$. Put $\omega_*=(2\pi j-(5-k)\pi)/q$. The second inequality and $|\omega|<\pi/2$ restrict the possibilities to $k=4$ with $\pm\pi/3$, or $k=5$ with $0,\pm2\pi/5$. Thus $q\cos\omega_*$ belongs to $\{3/2,5,5(\sqrt5-1)/4\}$. Each has distance from $61/40$ greater than $1/50$, using $\sqrt5>559/250$ for the last value. Yet (20) and the Lipschitz bound for cosine make this distance less than $17/1000<1/50$, a contradiction. Compactness proves (19). Taking the first four angles to be $\pi/3$ and the fifth $2\pi/3$ also gives $c_0\le1/40$.

On (18), the primitive plaquettes imply $\|[T_i,T_j]\|\le a_*$. Both two-step paths have the same displacement and hence the same deck sign; their transport ratio is a conjugate or inverse of the corresponding plaquette. Operator norm is bounded by that block's Hilbert–Schmidt defect. This is exactly the hypothesis of the C334 abstract comparison, without rectangular period factorization.

For completeness, take on $\mathbb Z$ the normalized sine window $\zeta(j)=\sqrt{2/(J+1)}\sin(\pi j/(J+1))$ for $1\le j\le J$, zero otherwise, and put $\omega(n)=\prod_{i=1}^4\zeta(n_i)$. Summing squared sines gives norm one, and the window recurrence gives

$$
 \|\zeta(\cdot+1)-\zeta\|_2
 =2\sin{\pi\over2(J+1)}\le{\pi\over J+1} .
\tag{21}
$$

On an independent auxiliary angle torus with probability Haar measure define

$$
 (\mathcal I f)(\theta)=\sum_{n\in\mathbb Z^4}
       \omega(n)e^{-in\cdot\theta}T_1^{n_1}\cdots T_4^{n_4}f,
 \qquad (M_i u)(\theta)=e^{i\theta_i}u(\theta).
\tag{22}
$$

The map acts as the identity on spin. Angle-character orthogonality makes $\mathcal I$ isometric even when different integer indices reach the same physical site. For $\mathcal I T_i-M_i\mathcal I$, the coefficient at $n$ is

$$
 \omega(n)(T^nT_i-T^{n+e_i})+
       (\omega(n)-\omega(n+e_i))T^{n+e_i},\qquad
 T^n=T_1^{n_1}\cdots T_4^{n_4} .
\tag{23}
$$

Move the rightmost $T_i$ past at most $(4-i)J$ factors at cost at most $a_*$ each. Character orthogonality on each term, followed by the triangle inequality, gives

$$
 \|\mathcal I T_i-M_i\mathcal I\|
 \le e_i:={\pi\over J+1}+(4-i)Ja_* .
\tag{24}
$$

Adjoints have the same bound by $\mathcal I T_i^\dagger-M_i^\dagger\mathcal I=-M_i^\dagger(\mathcal I T_i-M_i\mathcal I)T_i^\dagger$. Replacing four factors in order and taking the inverse bounds the fifth-step error by $\sum_i e_i$. After left multiplication by $\chi_{\rm spin}$, a forward/backward hopping-pair error is $(v_i-I)D_+/2-(v_i+I)D_-/2$. On each eigenspace of $v_i$, its two absolute coefficients sum to one, since its eigenvalues are $\pm2/\sqrt5$. Its norm is at most $\max(\|D_+\|,\|D_-\|)$. Summing the five pairs yields

$$
\begin{aligned}
 \|\mathcal I H_R^W-H(\theta)\mathcal I\|
 &\le2\sum_{i=1}^4e_i
 ={8\pi\over J+1}+12Ja_*<c_*/2,\\
 \|H_R^W f\|&\ge
 \left(c_0-{8\pi\over J+1}-12Ja_*\right)\|f\|,
 \qquad \Delta(U)>c_*/2 .
\end{aligned}
\tag{25}
$$

Strictness follows from $J+1>32\pi/c_*$, $12Ja_*=c_*/4$, and $c_0>c_*$. The auxiliary window need not fit inside the physical lattice, so the constants are uniform over all volumes and real signs. The free sterile shifts can be simultaneously diagonalized, so (19) also gives that block a positive Wilson gap. This does not make its projected kinetic map or vacuum invertible.

### 4.3 A positive margin along the original alignment path

By (18), $\delta=\max_{x,i}D((i);x)\le d_*<1$. For a second column $z$, the unique corresponding $SU(2)$ matrix satisfies $B'=S(z)\operatorname{diag}(\det B',1)$ and

$$
 \|I-S(z)\|=\|e_2-z\|\le\delta,
 \qquad \min_{x,i}\|n_x+B_{x,i}n_{x+e_i}\|
       =\sqrt{4-\delta^2}\ge\sqrt{4-d_*^2}>0 .
\tag{26}
$$

The principal logarithm exists. If the eigenangles of $S(z)$ are $\pm\vartheta$, $0\le\vartheta<\pi$, the weak block along the path is at distance $2\sin((1-\tau)\vartheta/2)\le\delta$ from its final value. The color block and weak determinant stay fixed, so only $W^*$ and $V\otimes W$ vary. Each original coordinate shift changes by at most $\delta$, and successive replacement bounds the change of the unchanged ordered fifth product by $4\delta$. The hopping-pair estimate gives

$$
 \|H_R^W(U'_\tau)-H_R^W(U'_1)\|\le8\delta,\qquad
 \gamma>c_*/2-8d_*=c_*/4>0 .
\tag{27}
$$

The stronger original bound $\gamma\ge\Delta(U)-b(\delta)$, where $b(u)=4u(1+\sqrt{1-u^2/4})$, is retained as well. Its two-chord argument is explicit: if two successive changes of a unit vector have chords at most $\delta<1$, each real-sphere angle is at most $2\arcsin(\delta/2)$. Resolving along the middle vector and its orthogonal complement bounds the outer angle by the sum, hence the two-step chord by $2\delta\sqrt{1-\delta^2/4}$. Grouping four factors into $(1,2),(3,4)$ and taking adjoints bounds the fifth change by $4\delta\sqrt{1-\delta^2/4}$; adding the four coordinate steps proves the stronger bound. Equation (27) suffices at the fixed parameters here. At $\delta=0$ the path is constant. The path itself need not stay in $\Omega$, and cutoff equality does not compromise the strict positivity in (25), (27).

## 5. Compactly supported radial features, including hard zeros

We give the C334 radial construction in full [1, §2.5, (18)–(20)] before applying it to the actual seam factors. The claim is that for every real $q\ge63$, $w_q(\|X-Y\|)$ on $\mathbb R^{119}$ is an inner product of unit feature vectors.

First let $63\le q\le126$ and $m=60$, so $119+2=2m+1$. Write $f=w_q$, $G_q(t)=-f'(t)/t$, and $H_q(x)=-G_q'(\sqrt x)$, with the right limit at $G_q(0)$ and zero values at and beyond the respective upper endpoints. Direct differentiation for $0<t<L_0$ gives

$$
\begin{aligned}
 G_q(t)&={q\over C^q}{(C-u(t))^{q-1}\over1+t},\\
 H_q(t^2)&={q\over C^q}(C-u(t))^{q-2}B_q(t),\\
 B_q(t)&={q-2\over1+t}+{C-q+2+\log(1+t)\over(1+t)^2} .
\end{aligned}
\tag{28}
$$

We need $(-1)^jH_q^{(j)}(x)\ge0$ for $0<x<L_0^2$ and $0\le j\le61$. For $B_q$, its second term's $j$th derivative times $(-1)^j$ is

$$
 {(j+1)!\over(1+t)^{j+2}}
 \left(C-q+2+\log(1+t)-\sum_{i=2}^{j+1}{1\over i}\right),
\tag{29}
$$

with an empty sum equal to zero. Since $e^K>1+K+K^2/2>1+4K$, we have $C>3K$, so $C-q+2>K+2>61$ and the bracket is positive. The first term has the same alternating signs. Composition with $\sqrt x$ preserves them: a chain-rule term with outer derivative of order $l$ and total order $j$ has a product of square-root derivatives of sign $(-1)^{j-l}$. Next put $A(x)=C-u(\sqrt x)$; then $-A'(x)=1/(2(1+\sqrt x))$, so its derivatives alternate too. The derivatives of $y^{q-2}$ through order sixty-one are nonnegative because $q-2\ge61$. The chain and product rules prove the required signs.

At $L_0^2$, $A$ has a simple zero from the left. Thus $H_q$ and its first sixty derivatives have zero left limits, and its sixty-first derivative is bounded near that upper endpoint **from the left**. No two-sided sixty-first derivative of the zero extension is needed. Taylor's integral remainder gives the positive-measure representation

$$
 d\nu_q(y)=-{H_q^{(61)}(y)\over60!}\,dy\ge0
       \quad(0<y<L_0^2),\qquad
 H_q(x)=\int(y-x)_+^{60}\,d\nu_q(y) .
\tag{30}
$$

The measure has a continuous density on the open interval, hence is $\sigma$-finite, allowing infinite total mass near zero. Apply the remainder formula first for $0<x<L_0^2$ and then use monotone convergence at zero. Since $H_q(r^2)=-G_q'(r)$, integration from the zero upper endpoint and Tonelli give

$$
 G_q(t)=\int\left[\int_t^\infty(y-r^2)_+^{60}\,dr\right]d\nu_q(y) .
\tag{31}
$$

Let $I_y$ be the indicator of a ball in $\mathbb R^{121}$ of radius $\sqrt y/2$, let $\omega_{120}$ be the volume of the unit ball in $\mathbb R^{120}$, and put $b_y(z)=\int_{\mathbb R^2}I_y(z,z')\,dz'$ for $z\in\mathbb R^{119}$. The intersection volume of two such balls whose centers have distance $t$ is the bracket in (31) times $\omega_{120}4^{-60}$. Indeed, slicing the overlapping balls along their axis gives twice the cap integral from $t/2$ to $\sqrt y/2$; substitute $r/2$ for the axial coordinate. Both sides are zero when the balls are disjoint or tangent. Integrating the relative displacement in the last two coordinates and using polar coordinates now gives

$$
\begin{aligned}
 f(\|X-Y\|)&=\int_{\|X-Y\|}^\infty tG_q(t)\,dt\\
 &=\frac1{2\pi}\int_{\mathbb R^2}
 G_q(\sqrt{\|X-Y\|^2+\|z'\|^2})\,dz'\\
 &={4^{60}\over2\pi\omega_{120}}
 \int d\nu_q(y)\int_{\mathbb R^{119}}
             b_y(z-X)b_y(z-Y)\,dz .
\end{aligned}
\tag{32}
$$

All integrands are nonnegative. Tonelli and monotone convergence justify the endpoints and integration order. The diagonal value is $f(0)=1$, so the last line is an inner product of unit vectors in a complexified $L^2$ feature space. The tangent and disjoint ball formulas include every hard zero for $\|X-Y\|\ge L_0$. For general $q\ge63$, take $N=\lfloor q/63\rfloor$, so $63\le q/N\le126$. The $N$-fold tensor product of the features at that exponent gives $w_q$, without assuming that arbitrary fractional powers preserve positive definiteness. Only $q=126,252$ are needed across the seams.

The five unitary blocks of $\mathcal R$ are $V^*,W^*,\Lambda^2V,V\otimes W,\det W$, of dimensions $3,2,3,6,1$. Real and imaginary matrix entries give real dimension $2(9+4+9+36+1)=118$, padded into $\mathbb R^{119}$. For paths $A,B$ with common endpoints, unitarity gives

$$
 \|\mathcal R(U(A)U(B)^{-1})-I\|_{\rm HS}
       =\|\mathcal R(U(A))-\mathcal R(U(B))\|_{\rm HS} .
\tag{33}
$$

Rescaling feature inputs by $L_0/a_*$ matches (32) exactly to the required loop defects, complete representation, and actual exponents, including every zero.

## 6. The full mixed reflection inequality at both seams

Coordinate $1,2$ links change $t$ by plus one and minus one respectively; coordinates $3,4$ preserve $t$. Every primitive edge therefore belongs to at least one closed half, and no edge joins the two strict halves. On $t=0,M$, exactly the site directions and coordinate $3,4$ links are shared by the halves. The set of primitive links crossing a reflection plane is empty, so no crossing-link Haar integral has been omitted.

We must still identify interactions using variables from both strict halves; symmetry of the density does not imply positivity. The coordinate $12$ plaquette is $(1,2)(2,1)^{-1}$. Its two paths have relative $t$ profiles $[0,1,0]$ and $[0,-1,0]$, and common endpoint $x+w$. It crosses exactly when its base lies on a seam, with actual weight

$$
 w_{252}\!\left({L_0\over a_*}
       \|\mathcal R(U(1,2;x))-\mathcal R(U(2,1;x))\|_{\rm HS}\right).
\tag{34}
$$

This is a nonconstant kernel on two independent sets of half links. For the odd loop, $P_o,rP_o$ have profiles $[0,1,0,1,1,1,0]$ and $[0,-1,0,-1,-1,-1,0]$, with common endpoint $x+2w+c+d$. It too crosses exactly at a seam base, with actual kernel

$$
 w_{126}\!\left({L_0\over a_*}
       \|\mathcal R(U(P_o;x))-\mathcal R(U(rP_o;x))\|_{\rm HS}\right).
\tag{35}
$$

At $t=M$ the positive-side path is exchanged; the symmetric kernel gives the same formula. The bound $M\ge9$ excludes contact of these words with both seams and winding degeneracies.

Every other primitive plaquette has $t$ width at most one. Each $C_j^+$ has relative levels in $[0,1]$ and each $C_j^-$ in $[-1,0]$. The same holds for $H^\pm$, and primitive edges also have width at most one. None of these factors uses variables in both strict halves: at a seam it lies in one closed half, and elsewhere it lies entirely in a closed half. Boundary-only factors include tangential plaquettes, tangential Higgs edges, and any factor supported entirely on fixed variables. This exhausts all interactions in (8), without ever treating path holonomies as independent Haar variables.

Collect all shared seam variables into $b$, with their original Haar/round product probability $\lambda_0$. Conditional on $b$, the other primitive variables have independent product probabilities $\lambda_+,\lambda_-$. Reflection identifies the negative half with the positive half. Allocate noncrossing factors in reflection pairs to nonnegative $W_+(b,z_+)$ and $W_+(b,z_-)$; count boundary-only factors once in $W_0(b)$. Take the tensor product of every actual feature in (34), (35) at both seams and call the resulting unit vector $\Phi_b(z)$. Since the seam endpoints are fixed pointwise, the negative-path feature is the same function after reflection. The unnormalized density is therefore exactly, pointwise,

$$
 W_0(b)W_+(b,z_+)W_+(b,z_-)
           \langle\Phi_b(z_-),\Phi_b(z_+)\rangle .
\tag{36}
$$

The factorization remains valid when any factor is zero. For every $F\in\mathcal A_+$, Fubini and the Hilbert-space integral give

$$
 Z\int(\Theta F)F\,d\mu
 =\int W_0(b)\left\|
       \int W_+(b,z)F(b,z)\Phi_b(z)\,d\lambda_+(z)
             \right\|^2d\lambda_0(b)\ge0 .
\tag{37}
$$

All factors and $F$ are bounded, and the field spaces are finite products of compact standard Borel spaces. The kernels are continuous, and the squared norm of a feature difference is given by the continuous kernel. Thus one can use a separable feature span and take the Hilbert integrals. Boundary variables are integrated once; site directions and both seams are included. No gauge invariance of $F$ is required. Equality holds exactly when the inner vector is zero for $W_0\lambda_0$-almost every $b$. For $F=1$ the normalized value is one. Reflection preserves $\mu$, so Cauchy–Schwarz makes the reflection pairing continuous in the $L^2$ norm. Truncation extends (4) to the half-space $L^2$ closure. This proves actual mixed bosonic reflection positivity, rather than positivity of an action or Hessian.

## 7. The full native tensor and controlled smooth-field comparison

### 7.1 Word areas and local remainders

Spacetime stays in the original coordinate frame (1). For an oriented polygon with steps $q_1,\ldots,q_N$ and zero displacement define the area bivector

$$
 \mathcal A(L)=\tfrac12\sum_{\alpha<\beta}q_\alpha\wedge q_\beta .
\tag{38}
$$

For an open path the same sum records its polygonal area. For $P_o$ it is $a\wedge b+a\wedge c+a\wedge d+\tfrac12c\wedge d$; subtracting its image under exchange of $a,b$ gives the odd-loop area. In a commutator word, the internal area of each bent side cancels its translated inverse, leaving the exterior product of the two displacements. The complete area list is therefore

$$
\begin{aligned}
 \mathcal A(L_{ij})&=e_i\wedge e_j,\\
 \mathcal A(L_o)&=2a\wedge b+a\wedge c+a\wedge d-b\wedge c-b\wedge d
                    =v\wedge s,\\
 \mathcal A(C_w^\pm)&=w\wedge(c+d)=w\wedge s,\\
 \mathcal A(C_3^\pm)&=c\wedge(w+d)=c\wedge s,\\
 \mathcal A(C_4^\pm)&=d\wedge(w+c)=d\wedge s .
\end{aligned}
\tag{39}
$$

Translation preserves the word's area coefficient. For a nonconstant connection, the leading curvature is evaluated at the **translated base point**. Replacing that value by one at the original base a distance $O(h)$ away changes it by $O(h)$; after multiplication by $h^2$, this is absorbed in the $O(h^3)$ remainder below.

In this section's sampling formulas, $x$ denotes the physical base point; the underlying integer sites and words are unchanged. On a fixed smooth skew torus take a uniformly bounded $C^2$ Hermitian block connection $A$ with $\operatorname{tr}_D A=0$, and a uniformly bounded $C^2$ full unit column $n$. Sample exact coordinate transports for $\partial+iA$. Since word lengths are fixed, expanding the finite products of segment transports through second order gives

$$
\begin{aligned}
 U(L;x)&=I+ih^2F_A(\mathcal A(L))(x)+O(h^3),
       \qquad F_A=dA+iA\wedge A,\\
 n_x-B(P;x)n_{x+hq_P}&=-hD_{q_P}n(x)+O(h^2),
       \qquad D_i n=\partial_i n+iA_{W,i}n .
\end{aligned}
\tag{40}
$$

For a closed word, the first-order term cancels with its total displacement. Derivative terms sum to the oriented area, and product commutators give $i[A_i,A_j]$ with that same area. The common $C^2$ bound controls segment-integral Taylor remainders and finite-product remainders by $O(h^3)$. An open path's first-order sum depends only on its displacement. Local lifts handle periodic boundaries, so the estimates are uniform over all sampled sites.

For real Hermitian generators define the internal trace pairing, without spin or branch multiplicity,

$$
 \mathcal B(X,Y)=\operatorname{Tr}_{\mathcal R}(X_{\mathcal R}Y_{\mathcal R})
                    =4\operatorname{Tr}_D(XY) .
\tag{41}
$$

Indeed, for $X$ with eigenvalues $x_i$ of zero sum, the dual contributes $-x_i$ and the exterior square $x_i+x_j$. Their squared sum is $\sum_i x_i^2+\sum_{i<j}(x_i+x_j)^2=4\sum_i x_i^2$. Polarization gives (41). The sterile singlet contributes zero.

Since $u(z)=z^2/2+O(z^3)$, the small-defect expansion of (6) is

$$
\begin{aligned}
 Q_a&={L_0^2\over2Ca_*^2}\epsilon^2+O(\epsilon^3),\qquad
 Q_d={L_0^2\over2Cd_*^2}D^2+O(D^3),\\
 Q_a(L;x)&={L_0^2\over2Ca_*^2}h^4
 \mathcal B(F_A(\mathcal A(L)),F_A(\mathcal A(L)))+O(h^5),\\
 Q_d(P;x)&={L_0^2\over2Cd_*^2}h^2\|D_{q_P}n\|^2+O(h^3) .
\end{aligned}
\tag{42}
$$

These bounds include zero leading defect and the nonanalytic cubic radial term. Every fixed bounded smooth family lies strictly in $\Omega$ at sufficiently fine sampling. No expansion is made at a support cutoff.

### 7.2 Every two-plane and the full unit column

For any internally valued alternating two-tensor $F$, write $\|F\|_{\mathcal B}^2=\sum_{i<j}\mathcal B(F_{ij},F_{ij})$, and use the same pairing for $\|F(u,z)\|_{\mathcal B}^2$. The exact weights in (8), (39) give the local gauge principal form

$$
\begin{aligned}
 Q_G(F)&=\|F\|_{\mathcal B}^2+\tfrac12\|F(v,s)\|_{\mathcal B}^2
          +\tfrac12\|F(w,s)\|_{\mathcal B}^2
          +\|F(c,s)\|_{\mathcal B}^2+\|F(d,s)\|_{\mathcal B}^2\\
 &=\|F\|_{\mathcal B}^2+\sum_{i=1}^4\|F(e_i,s)\|_{\mathcal B}^2\\
 &=\sum_{i<j,\ k<l}(G_{ik}G_{jl}-G_{il}G_{jk})
                      \mathcal B(F_{ij},F_{kl}) .
\end{aligned}
\tag{43}
$$

The second line follows from the parallelogram identity for $v=a-b,w=a+b$. For the last line, expand the two-row minors of $G=I+ss^{\mathsf T}$. Products of two rank-one terms cancel; the remaining two cross terms are precisely contraction with $s$. This is the entire $\Lambda^2G$ for every internal generator and every two-form, without an added four-form invisible on decomposable two-forms. Its diagonal plane entries are three, its shared-index entries the required signed ones, and its disjoint-plane entries zero.

In particular, for $F=k\wedge\alpha$ in one internal direction, removing the positive internal factor gives

$$
 (k^{\mathsf T}Gk)(\alpha^{\mathsf T}G\alpha)
             -(k^{\mathsf T}G\alpha)^2 .
\tag{44}
$$

Since $G$ is positive definite, at $k\ne0$ the kernel is exactly $\alpha\parallel k$. This is the full physical quotient form for gauge equivalence $\alpha\mapsto\alpha+\lambda k$, rather than a single-polarization comparison.

Both $H$ words have displacement $s$, and their half weights sum to one. Thus the unit-column local principal form is exactly

$$
 q_G(Dn)=\sum_i\|D_i n\|^2+\Big\|\sum_iD_i n\Big\|^2
       =\sum_{i,j}G_{ij}\operatorname{Re}\langle D_i n,D_j n\rangle .
\tag{45}
$$

It acts on the full three-real-dimensional tangent space of $S^3$, including the relative phase direction $in$. Through $Dn$ it includes the coupling of broken gauge components to the column. There is no projectivization or discarded polarization.

### 7.3 Correct spacing powers and limiting scope

Fix $M_0\in\mathbb Z$, $M_0\ge9$, and for positive integers $n$ take $M=nM_0$, $h=1/n$. The physical periods are $M_0w,M_0v,M_0c,M_0d$, with coordinate volume $2M_0^4$. For a bounded $C^1$ density, comparison of the function with its sampled value in each cell gives $h^4\sum f=\int f\,d^4x+O(h)$; rescaled cell diameters are uniformly bounded. Put

$$
 \kappa_G={pL_0^2\over Ca_*^2},\qquad
 \kappa_H={pL_0^2\over Cd_*^2} .
\tag{46}
$$

Summing the uniform local remainders in (42) gives

$$
\begin{aligned}
 S_G&={\kappa_G\over2}\int Q_G(F_A)\,d^4x+O(h),\\
 S_H&={\kappa_H\over2h^2}\int q_G(Dn)\,d^4x+O(h^{-1}),\\
 h^2S_H&={\kappa_H\over2}\int q_G(Dn)\,d^4x+O(h) .
\end{aligned}
\tag{47}
$$

The gauge local remainder $O(h^5)$ summed over $O(h^{-4})$ sites gives $O(h)$; the column remainder $O(h^3)$ gives $O(h^{-1})$. These are the distinct powers of the actual fixed-parameter law. If the column integral is positive, unscaled $S_H$ diverges as $h^{-2}$. If the integral is zero, nonnegativity, smoothness, and positive definiteness of $G$ force $Dn=0$; exact transport then makes every open-path mismatch zero, so $S_H=0$. Equation (47) is not a finite joint continuum action without scalar coupling choices.

In metric volume $dV_g=d^4x/\sqrt5$, both integrands acquire the same constant $\sqrt5$; their spacetime tensors remain $\Lambda^2G,G$. There is no metric averaging, field-dependent spacetime change, momentum-dependent map, or sector-specific coordinate frame. At $k=0$ both homogeneous derivative symbols vanish; no quotient inverse is asserted there. The limits here control classical sampling on bounded smooth families. No probability-measure, thermodynamic, or Lorentzian limits are interchanged. This completes all four parts of the main theorem.

:::

## 8. Mathematical consequence and physical boundaries

The construction establishes existence of this finite bosonic prerequisite: one actual local probability law supports the original spectral domain, the full native principal geometry, and a compatible reflection. By adding mixed-loop interactions it meets the necessary tensor conditions of C339 while preserving that result's obstruction for the original six-plaquette action [3]. It does not reinterpret that action as already having a common metric. The C334 radial features and abstract shift-gap comparison are used at their actual dimensions, powers, and commutator hypotheses. The rectangular vacuum-response asymptotic of C340 [4] has not been transplanted to this law or these skew periods. No priority or exhaustive coverage claim is made.

Bosonic reflection positivity supplies neither fermion reflection positivity, a positive fermion determinant, nor a continuous fermion reflection lift. Charged mirror decoupling, an interacting chiral continuum measure, a selected action and vacuum, absolute scales, physical masses, running couplings, and flavor data remain open. A joint continuum probability, thermodynamic limit, Lorentzian reconstruction, and gravity dynamics remain open as well. The earlier fermion reflection obstructions retain their stated classes; the unresolved scope of the scale-selection and limiting problems is unchanged. RH is unused: even if supplied as the critical-line location of nontrivial zeros, it adds no counting, multiplicity, or physical-law conclusion. The four-question common-action status remains **4/4 MODEL, 0/4 first principles**.

## References and sources

1. Auric and Lexa, *Omega Unification*, C334, *A reflection-positive gauge–Higgs measure with a uniform five-step Wilson gap*. [Original source, Theorem 1 and proof §§2.1–2.6](https://github.com/the-omega-institute/trureturing-books/blob/053bcfaae2a67da4f81a8166fd7d5b632ccc7047/books/omega-unification/en/appendix-h-native-higgs-positive-weight.md); [fixed source version, §§2.2–2.5, especially (11)–(14), (18)–(20)](https://github.com/the-omega-institute/trureturing-books/blob/1eaec702bd93f5fcbe0537356d9a1f7e1358a89a/books/omega-unification/en/appendix-h-native-higgs-positive-weight.md). Its quantitative whole-angle gap, abstract shift comparison, and compact radial features are used, with the complete required proofs given here.
2. Auric and Lexa, *Omega Unification*, *Exponential locality of the Higgs measure current on the five-step Weyl determinant line*. [Original source, §1 and proof §§2–4](https://github.com/the-omega-institute/trureturing-books/blob/6b51b9d9003aeb6e84fd4e8c44a5deb084c101f2/books/omega-unification/en/appendix-h-native-higgs-current-locality.md); [fixed source version](https://github.com/the-omega-institute/trureturing-books/blob/1eaec702bd93f5fcbe0537356d9a1f7e1358a89a/books/omega-unification/en/appendix-h-native-higgs-current-locality.md). Used for the original ordered kernel, independent projected fields, paired endpoints, linear dual, Kato transport, and frame-derivative conventions. Its rectangular locality conclusion does not replace an argument here.
3. *Omega Unification*, C339, *A sharp obstruction to a common metric for coordinate plaquettes and five-step Weyl fields*, [fixed original source, §1 and §3.3](https://github.com/the-omega-institute/trureturing-books/blob/d2fc2f2dbcbfcec0629edf8b638fc4384377668b/books/omega-unification/en/appendix-h-native-principal-geometry.md). Used for the full gauge-quotient tensor test and shared-index mixed entries.
4. *Omega Unification*, C340, *Vacuum polarization of the ordered five-step Weyl field*, [fixed original source, §1](https://github.com/the-omega-institute/trureturing-books/blob/a9662cc7f99648127ef94423a2a7d1a2ed6cf8c4/books/omega-unification/en/appendix-h-native-weyl-quantum-response.md). Used to distinguish the quantum response of the original rectangular law from this finite bosonic construction, without asserting that response or fermion positivity after changing periods.
