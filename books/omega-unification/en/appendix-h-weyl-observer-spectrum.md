# H.4 The Observer Spectrum of Weighted Weyl Tidal Readings {#sec-ou-apph-weyl-observer-spectrum}

[H.3](appendix-h-vacuum-causal-diamond.md#sec-ou-apph-vacuum-causal-diamond) determines the small causal-diamond
volume coefficient for a fixed observer. Now hold the Weyl tensor fixed and vary the observer: which weighted tidal
readings occur, and who measures the lowest one? On one fixed oriented, time-oriented Lorentz four-space, define

$$
\kappa_C(u)=\frac{17\|E_C(u)\|^2+3\|B_C(u)\|^2}{10080}
\tag{1}
$$

The lower endpoint is determined by the three eigenvalues of the self-dual Weyl operator:

$$
m_C=\frac{1}{10080}\sum_{i=1}^3
 \left(17(\operatorname{Re}\lambda_i)^2+3(\operatorname{Im}\lambda_i)^2\right).
\tag{2}
$$

For every nonzero tensor the readings are unbounded above. Type I has one minimizing observer; in type D the
complete minimizing set is the future unit hyperbola in the timelike principal plane. Types II, III and N have
unattained infima approached by boosts toward the repeated fundamental null direction. The zero tensor gives zero
for every observer. This classification uses the principal-observer density results of
[Ferrando–Sáez, section 6, Theorems 3–4](https://arxiv.org/abs/1111.2755v2) and the complete equality
characterization of [Wylleman–Costa–Natário, section 5.1](https://arxiv.org/abs/2007.15384v2). The written argument
below (`ARGUED`) supplies the weighted consequence, all equality loci, boost boundaries and real matrix examples.

A range records which scalar values occur. Different Petrov types can have the same range and endpoint attainment,
while the entire function with every observer label retained carries more information.
[H.5](appendix-h-weyl-profile-fibres.md#sec-ou-apph-weyl-profile-fibres) determines its exact tensor fibre.

## H.4.1 The Fixed Lorentz Space and Normalization Conventions {#sec-ou-apph-weyl-conventions}

Let $(V,g)$ be a real four-dimensional vector space of signature $(-+++)$, with a time orientation and a spatial
orientation. Write
$$
\mathcal H^+=\{u\in V:g(u,u)=-1,\ u\text{ future}}.
$$
An algebraic Weyl tensor has the curvature pair symmetries, the algebraic Bianchi identity, and zero Ricci
contraction. No differential equation is imposed on $C$.

We use the Hodge convention of [WCN, §3](https://arxiv.org/abs/2007.15384v2): in a restricted orthonormal tetrad
$(e_0,e_1,e_2,e_3)$, with $e_0$ future, the alternating tensor is $\varepsilon_{0123}=-1$, and
$$
(*A)_{ab}=\tfrac12\varepsilon_{abcd}A^{cd},\qquad *^2=-1
$$
on two-forms. Thus the spatial alternating tensor $\epsilon_{ijk}=\varepsilon_{ijk0}$ has $\epsilon_{123}=1$. This
explicitly fixes the sign convention for the chosen orientation. Reversing that convention conjugates the complex
quantities below and leaves the real conclusions unchanged. The Weyl symmetries give equal left and right duals;
$*C$ denotes either one.

For $u\in\mathcal H^+$, define
$$
 E_{ab}=C_{acbd}u^cu^d,\qquad B_{ab}=(*C)_{acbd}u^cu^d,
 \qquad Q=E-iB.
\tag{3}
$$
These are spatial symmetric trace-free tensors; their endomorphisms act on $\mathbb C u^\perp$. The norm
$E^2=\|E\|^2=\sum_{ij}E_{ij}^2$, and likewise $B^2$, is the squared Frobenius norm in a real orthonormal spatial
frame. In a tetrad with $e_0=u$, (3) gives exactly
$$
 E_{ij}=C_{i0j0},\qquad
 B_{ij}=\tfrac12\epsilon_{jkl}C_{i0kl}.
\tag{4}
$$
For the second identity, left duality first gives $\tfrac12\epsilon_{ikl}C_{klj0}$; pair interchange and symmetry
of $B$ give (4).

Put $\mathcal C=C-i*C$. On the three-dimensional complex space of self-dual two-forms $F$, where $*F=iF$, define
$$
 \mathscr C(F)_{ab}=-\tfrac14\mathcal C_{ab}{}^{cd}F_{cd}.
\tag{5}
$$
The bilinear metric on this space is $G(F,H)=-F^{ab}H_{ab}/4$. The isometry
$\psi_u(F)^a=F^{ab}u_b$ identifies (5) with $Q$:
$Q=\psi_u\mathscr C\psi_u^{-1}$, as in
[WCN, §3.3 and §5.1, source labels `eq:psiu-isom`, `eq:Cop-Qop-equiv`](https://arxiv.org/abs/2007.15384v2). Hence
the eigenvalues $\lambda_i$, counted with algebraic multiplicity, and the minimal polynomial are independent of $u$
. Define
$$
 I_{\rm tr}=\operatorname{tr}Q^2=\sum_i\lambda_i^2,
 \quad J_{\rm tr}=\operatorname{tr}Q^3=\sum_i\lambda_i^3,
 \quad L=\sum_i|\lambda_i|^2,
 \quad d=\operatorname{Re}I_{\rm tr},\quad \xi=L/4.
\tag{6}
$$
In particular $\sum_i\lambda_i=0$. Here the spectral invariant $L$ differs from the fixed-observer limit $L$ in
H.3, Eq. (4). Our trace invariants satisfy
$$
 \det(x\operatorname{Id}-Q)=x^3-\tfrac12I_{\rm tr}x-\tfrac13J_{\rm tr}.
\tag{7}
$$
They are the $I,J$ of [WCN, §5.1](https://arxiv.org/abs/2007.15384v2), whose discriminant condition is
$I_{\rm tr}^3=6J_{\rm tr}^2$. They are not being identified with the binary-quartic invariants denoted $I,J$ in
[the Quantum Geometry Petrov and Bel–Robinson entry](../../quantum-geometry/en/ch34-s24-interaction-sign-and-sagitta-composition.md#thm-ch34-petrov-and-bel-robinson-dominant-superenergy-4d)
, whose displayed discriminant is $I^3-27J^2$. No conversion between those separately normalized spinor invariants
is needed here.

## H.4.2 The Six Ranges and All Minimizers {#sec-ou-apph-weyl-range}

An observer is called principal when $E$ and $B$ commute, equivalently when the relative super-Poynting vector in
the normalization of H.4.3 vanishes.

For type D the plane in the statement can be defined directly from (5). Let $\mathcal U=U-i*U$ be a unit self-dual
eigenbivector for the simple eigenvalue $-2\lambda$. It is unique up to sign. Its real part $U$ is a simple
timelike bivector, and $\Sigma=\operatorname{im}(U^a{}_b)$ is independent of that sign. Its two null directions are
the double principal null directions. These are the bivector and plane conventions of
[WCN, §3.3 and §5.1](https://arxiv.org/abs/2007.15384v2). In II, III and N, the fundamental null direction means
the respectively double, triple and quadruple principal null direction in the Petrov classification.

For every fixed real algebraic Weyl tensor $C$,
$$
 \boxed{\quad\inf_{u\in\mathcal H^+}\kappa_C(u)
 =m_C=\frac{\xi}{252}+\frac d{1440}
 =\frac{10L+7d}{10080}.\quad}
\tag{8}
$$
The exact ranges and complete minimizer sets are:

| Petrov type | Exact range | Complete set of minimizers |
| --- | --- | --- |
| I | $[m_C,\infty)$, with $m_C>0$ | The unique principal observer |
| D | $[m_C,\infty)$, with $m_C>0$ | $\mathcal H^+\cap\Sigma$, where $\Sigma$ is the timelike principal two-plane |
| II | $(m_C,\infty)$, with $m_C>0$ | Empty |
| III | $(0,\infty)$ | Empty |
| N | $(0,\infty)$ | Empty |
| O | $\{0\}$ | All of $\mathcal H^+$ |

The same minimizers minimize $E^2$, $B^2$, and $E^2+B^2$. More precisely, their respective infima are $(L+d)/2$,
$(L-d)/2$, and $L$, with the same attainment alternatives as in the table. For every finite observer,
$$
 \kappa_C(u)=0\quad\Longleftrightarrow\quad C=0.
\tag{9}
$$
By contrast, $m_C=0$ holds exactly for types III, N and O.

All infimizing sequences for II, III and N have rapidity tending to infinity relative to any fixed observer, and
their projective limit is the repeated fundamental null direction. For type I, every sequence of observers whose
rapidities tend to infinity has $\kappa_C\to\infty$; every infimizing sequence converges to the unique minimizer.
For type D, infimizing sequences have distance tending to zero from $\mathcal H^+\cap\Sigma$, and can have
unbounded rapidity within that hyperbola. Detailed necessary and sufficient conditions for these assertions are
proved in H.4.5.

## H.4.3 Principal-Observer Input and the Density Dictionary {#sec-ou-apph-weyl-principal-input}

We use the following precise pointwise results from the literature. In the convention
$$
 T_{abcd}=\tfrac14\left(C_a{}^e{}_c{}^f C_{bedf}
                 +(*C)_a{}^e{}_c{}^f(*C)_{bedf}\right),
 \qquad \rho_C(u)=T(u,u,u,u),
\tag{10}
$$
the tensor $T$ is real, completely symmetric and trace-free, and
$$
 \rho_C(u)=\tfrac14(E^2+B^2),\qquad
 \inf_{\mathcal H^+}\rho_C=\xi=\tfrac14\sum_i|\lambda_i|^2.
\tag{11}
$$
The infimum is attained precisely by principal observers. Such observers exist precisely in types I, D and O. In
type I there is one; in type D they are exactly the future unit vectors in the principal two-plane; in type O every
observer is principal. In types II, III and N the inequality $\rho_C(u)>\xi$ is strict for every observer. For II,
$\xi>0$, whereas for III and N, $\xi=0$.

In this normalization the spatial projector is $h^a{}_b=\delta^a{}_b+u^au_b$, and the super-Poynting vector is
$p^a=-h^a{}_bT^{bcde}u_cu_du_e$. Equivalently, $p^a=\tfrac12\varepsilon^a{}_{bcd}E^b{}_eB^{ec}u^d$, as in
[WCN, §5.1, `eq:qpa-def`](https://arxiv.org/abs/2007.15384v2). For real symmetric $E,B$, this vector vanishes
exactly when their matrix commutator vanishes.

The infimum and the approach along the repeated null direction are [FS, §6, Theorems 3 and 4, source labels
`theo-min-g`, `theo-inf-g`]. The strict inequalities are also in
[FS, Appendix C, Lemma 1](https://arxiv.org/abs/1111.2755v2). The exact equivalence between attaining the infimum
and being principal, including necessity, and the complete I/D/O loci are given in
[WCN, §5.1, characterizations (i), (ii), (iv), and the ensuing I/D discussion](https://arxiv.org/abs/2007.15384v2).
Formula (10) is [FS, §3, `BR-1`](https://arxiv.org/abs/1111.2755v2);
[WCN, §5.1, `eq:Bel-Rob-def`](https://arxiv.org/abs/2007.15384v2) explicitly uses the same normalization and gives
(11) in `eq:tg-def` and `def-chg`. Thus FS's relative density $\tau$ and WCN's $\rho_{\rm g}$ are both the $\rho_C$
used here; WCN's magnetic tensor $H$ is our $B$.

These are algebraic statements about a Weyl tensor at one Lorentzian point. Their canonical-form and
principal-observer proofs use neither derivatives nor a neighborhood vacuum equation. Their hypotheses are therefore
exactly instantiated by the algebraic tensor, real Lorentz space, orientation and observer domain in H.4.1. The
references' spacetime terminology introduces no additional differential premise into this use.

For comparison, the spinor density normalization displayed in
[the Quantum Geometry Petrov and Bel–Robinson entry, item 3](../../quantum-geometry/en/ch34-s24-interaction-sign-and-sagitta-composition.md#thm-ch34-petrov-and-bel-robinson-dominant-superenergy-4d)
is
$$
 W=|\Psi_0|^2+4|\Psi_1|^2+6|\Psi_2|^2+4|\Psi_3|^2+|\Psi_4|^2
   =16(E^2+B^2)=64\rho_C.
\tag{12}
$$
Equation (12) is a dictionary between these density conventions. No unnormalized spinor or rank-four tensor is
identified by its name alone. In particular, (1) can equivalently be written
$$
 \kappa_C=\frac{\rho_C}{252}+\frac d{1440}
          =\frac{W}{16128}+\frac d{1440}.
\tag{13}
$$
The proof here is a written algebraic consequence of the cited results; the verification statements reported for
that book entry are not an additional premise for it.

## H.4.4 Proof of the Range, Equality and Zero Cases {#sec-ou-apph-weyl-range-proof}

Since $E,B$ are real symmetric, multiplication of $Q=E-iB$ gives
$$
 I_{\rm tr}=E^2-B^2-2i\,\operatorname{tr}(EB)
 =\tfrac18\left(C_{abcd}C^{abcd}-iC_{abcd}(*C)^{abcd}\right).
\tag{14}
$$
The tensor identity and its normalization are
[WCN, §5.1, `eq:I-def-int`, `eq:I-def-Q`](https://arxiv.org/abs/2007.15384v2). In particular $E^2-B^2=d$ is
observer independent. Combining this with (11) gives
$$
 E^2=2\rho_C+\tfrac d2,\qquad B^2=2\rho_C-\tfrac d2.
\tag{15}
$$
Consequently,
$$
 \kappa_C
 =\frac{17(2\rho_C+d/2)+3(2\rho_C-d/2)}{10080}
 =\frac{\rho_C}{252}+\frac d{1440}.
\tag{16}
$$
The coefficient of $\rho_C$ is positive, so (11) proves (8) and every assertion about attainment and minimizers.
Formula (15) proves the corresponding assertions for the electric and magnetic norms, including necessity of the
same equality locus even when one of their infima is zero. Equivalently, all three norms and $\kappa_C$ have the
same nonnegative excess parameter $\rho_C-\xi$.

Writing $\lambda_i=a_i+ib_i$, one has $L=\sum_i(a_i^2+b_i^2)$ and $d=\sum_i(a_i^2-b_i^2)$. Substitution in (8)
proves (2). It also proves
$$
 m_C\geq \frac{L}{3360}=\frac{\xi}{840}\geq0,
 \qquad m_C=0\ \Longleftrightarrow\ L=0.
\tag{17}
$$
Equality in the first inequality of (17) holds exactly when every $\operatorname{Re}\lambda_i=0$, since its
difference is $14\sum_i(\operatorname{Re}\lambda_i)^2/10080$. In types I, II and D at least one eigenvalue is
nonzero, so the first positivity assertion in the table follows. In III, N and O all eigenvalues vanish. To see that
these are all cases, (7) gives the standard algebraic distinctions, as stated in
[WCN, §5.1](https://arxiv.org/abs/2007.15384v2): type I has three distinct eigenvalues; II and D have eigenvalues
$(-2\lambda,\lambda,\lambda)$, $\lambda\ne0$, with minimal polynomials respectively $(x+2\lambda)(x-\lambda)^2$
and $(x+2\lambda)(x-\lambda)$; III, N and O have minimal polynomials $x^3,x^2,x$, respectively. Thus there is no
missing zero-spectrum case.

For (9), both coefficients in (1) are positive, so zero implies $E=B=0$. These tensors determine $C$, as proved
component by component in [H.4.7](#sec-ou-apph-weyl-real-reconstruction). Conversely $C=0$ makes (1) zero for every
observer. This proves strict positivity at every finite observer for every nonzero tensor, including III and N
despite their zero infima.

We next establish the upper endpoint. In a principal tetrad for I or D set
$$
 r_i=|\lambda_j-\lambda_k|^2,\qquad
 q=\operatorname{Im}(\lambda_1\overline{\lambda_2}),
 \qquad (i,j,k)\text{ cyclic}.
$$
The corrected formula in [WCN, §5.3, `def-ri`, `eq:def-tg-Om-Phi`](https://arxiv.org/abs/2007.15384v2) is
$$
 \rho_C(u)=\xi+\sum_i r_i\left((u^0)^2(u^i)^2-(u^j)^2(u^k)^2\right)
                 +12q\,u^0u^1u^2u^3.
\tag{18}
$$
Here $u=u^\alpha e_\alpha$. The coefficient is $12$; WCN explicitly corrects the coefficient $6$ in FS's older
Appendix C expression. On the axis boost
$u(t)=\cosh t\,e_0+\sinh t\,e_i$, (18) reduces to
$$
 \rho_C(u(t))=\xi+r_i\cosh^2t\sinh^2t.
\tag{19}
$$
In I every $r_i>0$. In D, choose $\lambda_1=-2\lambda$, $\lambda_2=\lambda_3=\lambda$; then
$r_2=r_3=9|\lambda|^2>0$. Equation (19) therefore tends to infinity on a suitable boost in either type. For II, III
and N, the null-frame contractions in H.4.5 give explicit boosts on which $\rho_C\to\infty$. By (16), $\kappa_C$ is
unbounded above in every nonzero type. Type O has already been dealt with.

Finally, there are no gaps in the range. In any fixed tetrad the map
$$
 (v^1,v^2,v^3)\longmapsto
 \sqrt{1+|v|^2}\,e_0+v^i e_i
$$
is a continuous parametrization of $\mathcal H^+$ by $\mathbb R^3$. The readout is continuous: it is obtained by
contracting a fixed tensor with $u$, and taking spatial norms, or directly from the quartic $T(u,u,u,u)$ in (16).
Given any $x>m_C$, the infimum property supplies an observer with value less than $x$, and unboundedness supplies
one with value greater than $x$. Join their spatial parameters by a straight segment and apply the intermediate
value theorem. The value $m_C$ itself occurs exactly in the equality cases already proved. This establishes every
interval in the table, with no finite upper endpoint.

## H.4.5 Finite Observers and the Boost Boundary {#sec-ou-apph-weyl-boost-boundary}

Relative to a fixed observer $w$, write $-g(u,w)=\cosh\beta$, $\beta\geq0$. A closed rapidity ball $\beta\leq R$
is compact: in the spatial parametrization above it is the closed Euclidean ball $|v|\leq\sinh R$. Hence if an
unattained infimum were approached by a sequence with a bounded-rapidity subsequence, continuity would give a finite
observer attaining it. It follows that every infimizing sequence for II, III or N has $\beta\to\infty$. This
conclusion is relative to any fixed $w$, since rapidities are hyperbolic distances and changing $w$ changes them by
at most a fixed distance.

The following sharper statements identify the possible finite-value null boundaries and the exact minimizing limits.
They use only the principal decomposition of WCN and the canonical forms in
[FS, Appendix B](https://arxiv.org/abs/1111.2755v2). A projective null limit means the limiting direction of $u$,
equivalently the limit of $u/(-g(u,w))$ in the null boundary of the observer ball; it is not an additional observer
in $\mathcal H^+$.

**Type I.** In its principal tetrad, let $\mathcal U_i$ be the unit self-dual eigenbivectors of
[WCN, §5.1, `eq:Cabcd-decomp-gen`](https://arxiv.org/abs/2007.15384v2), and put
$$
 v_i=\mathcal U_i(u)=e_i(u)-ib_i(u).
$$
The $v_i$ are bilinear-orthonormal eigenvectors of $Q(u)$, and
$v_i\cdot\overline v_i=1+2b_i^2$. Because the eigenvalues are distinct, their spectral projectors are
$$
 P_i(u)=\prod_{j\ne i}\frac{Q(u)-\lambda_j\operatorname{Id}}{\lambda_i-\lambda_j}
       =v_i v_i^{\mathsf T}.
\tag{20}
$$
Suppose $\rho_C(u_n)$ is bounded. Choose any real orthonormal frame in each $u_n^\perp$. Then
$\|Q(u_n)\|_F^2=4\rho_C(u_n)$ is bounded, so the fixed polynomial expressions (20) have bounded Frobenius norms. For
a complex vector $v$,
$\|vv^{\mathsf T}\|_F=\sum_a|v^a|^2=v\cdot\overline v$; therefore each $b_i(u_n)^2$ is bounded. In the fixed
principal tetrad, the real dual of $\mathcal U_i$ has blade $\langle e_j,e_k\rangle$, and direct contraction gives
$$
 b_i(u)^2=(u^j)^2+(u^k)^2,
 \qquad \sum_i b_i(u)^2=2\sum_i(u^i)^2.
\tag{21}
$$
For example, this follows at once from
$(*U_i)^{ab}=-2e_j^{[a}e_k^{b]}$, the bivector convention in [WCN, §3.3](https://arxiv.org/abs/2007.15384v2). Thus
the spatial coordinates of $u_n$ are bounded. Closed sublevel sets of $\rho_C$, and hence of $\kappa_C$, are
compact. This proves that every infinite-rapidity sequence has readout tending to infinity: otherwise a
bounded-value subsequence would contradict compactness. An infimizing sequence lies eventually in a compact sublevel
set; all its accumulation points are the unique minimizer, so the sequence converges to that observer. There is no
finite-value null boundary in type I.

**Type D.** Choose the principal plane $\Sigma=\langle e_0,e_1\rangle$ and the eigenvalue ordering used after (19).
Formula (18), with $q=r_1=0$, $r_2=r_3=6\xi$, gives, on putting $s=(u^2)^2+(u^3)^2$,
$$
 \rho_C(u)=\xi+6\xi s(1+s),\qquad
 \kappa_C(u)-m_C=\frac{\xi}{42}s(1+s).
\tag{22}
$$
Indeed the two terms in (18) sum to
$6\xi[(u^0)^2-(u^1)^2]s=6\xi(1+s)s$.
The normalized projection
$$
 w_\Sigma=\frac{u^0e_0+u^1e_1}{\sqrt{1+s}}
$$
is the closest point in $\mathcal H^+\cap\Sigma$: reverse Cauchy–Schwarz in the Lorentz two-plane gives
$-g(u,v)\geq\sqrt{1+s}$ for every unit future $v\in\Sigma$, with equality at $w_\Sigma$. If $\chi$ is that
distance, $s=\sinh^2\chi$. Equation (22) proves that a sequence is infimizing exactly when $\chi\to0$. In
particular
$\cosh t\,e_0+\sinh t\,e_1$ consists entirely of minimizers even as $|t|\to\infty$. Its two null limits are the
repeated principal null directions. More generally, a bounded-value sequence whose rapidity tends to infinity has
bounded $s$, so its only possible projective accumulation directions are those two null directions in $\Sigma$.
Both occur by the displayed minimizing boosts. A transverse boost, as in (19) with $i=2$, gives unbounded readout.

**Types II, III and N.** Use the canonical null tetrad of [FS, Appendix B](https://arxiv.org/abs/1111.2755v2),
normalized by
$$
 g(\ell,k)=-1,\quad g(m,\overline m)=1,
$$
with all other tetrad pairings zero, and $\ell,k$ future. The vector $\ell$ spans the double, triple or quadruple
fundamental null direction, respectively. Every observer has a unique expression
$$
 u=a\ell+b k+z m+\overline z\,\overline m,
 \qquad a,b>0,\quad ab=\tfrac12+|z|^2.
\tag{23}
$$
We now contract the actual canonical forms; no inference uses the older mixed-coefficient formula in FS Appendix C.
Write $X\mathbin{\widetilde\otimes}Y=X\otimes Y+Y\otimes X$, the convention explicitly defined in
[FS, §2.1](https://arxiv.org/abs/1111.2755v2). The canonical two-tensors are
$$
 \Pi=-\tfrac12(\ell\mathbin{\widetilde\otimes}k+m\mathbin{\widetilde\otimes}\overline m),
 \quad\Lambda=-\ell\otimes\ell,\quad K=-k\otimes k,
$$
$$
 N=-\tfrac1{\sqrt2}\ell\mathbin{\widetilde\otimes}\overline m,
 \quad\Omega=\tfrac1{\sqrt2}k\mathbin{\widetilde\otimes}m,
 \quad M=m\otimes m.
$$
Vectors in these tensor formulas are lowered by $g$ for contraction. Put $r=|z|^2$, $x=\operatorname{Re}z^2$,
$y=\operatorname{Im}z^2$, so $x^2+y^2=r^2$. Their contractions with $(u,u)$ are
$$
 \Pi(u,u)=-(\tfrac12+2r),\quad \Lambda(u,u)=-b^2,
 \quad K(u,u)=-a^2,
$$
$$
 N(u,u)=\sqrt2 b z,\quad \Omega(u,u)=-\sqrt2 a\overline z,
 \quad M(u,u)=\overline z^2.
\tag{24}
$$
These follow by $g(\ell,u)=-b$, $g(k,u)=-a$, $g(m,u)=\overline z$, $g(\overline m,u)=z$.

For N the canonical tensor is $T=\ell^{\otimes4}$, the positive amplitude being absorbed in the canonical choice of
$\ell$. Therefore
$$
 \rho_C(u)=b^4. \tag{25}
$$
For III it is $T=\Lambda\mathbin{\widetilde\otimes}\Pi+N\mathbin{\widetilde\otimes}\overline N$. Substitution of
(24) gives
$$
 \rho_C(u)=2b^2(\tfrac12+2r)+4b^2r=b^2(1+8r).
\tag{26}
$$
These are precisely the canonical normalizations of
[FS, Appendix B, `BR-canN`, `BR-canIII`](https://arxiv.org/abs/1111.2755v2); a different scaling of a null tetrad
changes the coordinate expressions and not the limits or equality conditions.

For II let $h=t_2=|\lambda|^2>0$, so $\xi=3h/2$. Its canonical tensor
[FS, Appendix B, `can-II`](https://arxiv.org/abs/1111.2755v2) is
$$
 \begin{split}
 T/h={}&4\Pi\otimes\Pi
 -2(\Omega\mathbin{\widetilde\otimes}N+
       \overline\Omega\mathbin{\widetilde\otimes}\overline N
       -N\otimes N-\overline N\otimes\overline N)\\
 &+\Lambda\mathbin{\widetilde\otimes}K
   +M\mathbin{\widetilde\otimes}\overline M
   -\Lambda\mathbin{\widetilde\otimes}\overline M
   -\Lambda\mathbin{\widetilde\otimes}M+\Lambda\otimes\Lambda.
 \end{split}
\tag{27}
$$
The three groups of contributions, using (24), are respectively
$$
 4(\tfrac12+2r)^2,\qquad 16ab r+8b^2x,\qquad
 2a^2b^2+2r^2+4b^2x+b^4.
$$
Using $ab=1/2+r$, their sum is
$3/2+18r+36r^2+12b^2x+b^4$. Completing the square, with $r^2=x^2+y^2$, yields
$$
 \rho_C(u)=\xi+h\left[(b^2+6x)^2+18r+36y^2\right].
\tag{28}
$$
This contraction also makes strictness transparent: equality with $\xi$ would require $r=0$, hence $x=0$, and then
$b=0$, which is excluded for a finite observer.

For all three types take the canonical axial boost
$$
 u(t)=\frac{e^t\ell+e^{-t}k}{\sqrt2},\qquad -\infty<t<\infty.
\tag{29}
$$
It has $z=0$, $b=e^{-t}/\sqrt2$, and rapidity $|t|$ relative to $u(0)$. Equations (25)–(28) give
$$
 \begin{array}{ll}
 \text{N:}&\rho_C(u(t))=e^{-4t}/4,\\
 \text{III:}&\rho_C(u(t))=e^{-2t}/2,\\
 \text{II:}&\rho_C(u(t))=\xi+(h/4)e^{-4t}.
 \end{array}
\tag{30}
$$
Thus $t\to+\infty$, with projective direction $\ell$, approaches the infimum; $t\to-\infty$, with direction $k$,
gives infinity. This proves the upper-range assertion used in H.4.4 as well as an explicit lower-end boundary family
in each nonattaining type.

For completeness, (25)–(28) give necessary and sufficient conditions for any sequence in this canonical frame to be
infimizing:
$$
 \begin{array}{ll}
 \text{N:}&b\to0,\\
 \text{III:}&b^2(1+8|z|^2)\to0,\\
 \text{II:}&b\to0\ \text{and}\ |z|\to0.
 \end{array}
\tag{31}
$$
For II, necessity follows because (28) forces $r\to0$ and $b^2+6x\to0$; conversely these two coordinate limits make
every term vanish. For III the stated condition is exactly (26) and implies $b\to0$. In every case (23) then gives
$a\to\infty$, and
$$
 \frac ba\leq2b^2\to0,\qquad
 \frac{|z|}{a}=\frac{b\sqrt r}{1/2+r}\leq\frac b{\sqrt2}\to0.
\tag{32}
$$
The inequality uses the maximum of $\sqrt r/(1/2+r)$, attained at $r=1/2$. Thus all such sequences have projective
limit $\ell$, establishing the claimed necessity of the null direction as well as infinite rapidity.

In fact the same $\ell$ is the only projective boundary direction where any finite readout limit can occur in these
three types. To see this, consider a sequence whose rapidity tends to infinity and for which $\rho_C$ is bounded. In
II, (28) bounds $r$, hence $x$, and then bounds $b$; in III, (26) bounds $b$; in N, (25) bounds $b$. Since
$-g(u,u(0))=(a+b)/\sqrt2$, one must have $a\to\infty$. For II, $ab=1/2+r$ implies $b\to0$. For III, a subsequence
with $b\geq\epsilon>0$ would have bounded $r$ by (26), and hence bounded $a$, a contradiction. In N, even without
$b\to0$, bounded $b$ and $a\to\infty$ imply $b/a\to0$ and $|z|^2/a^2=b/a-1/(2a^2)\to0$. The same projective
conclusion follows for II and III from (32). Existence of a finite limit at $\ell$ was proved in (30). Together with
the I and D arguments, this accounts for all finite-value null boundaries: none for I, the two principal null
directions for D, and the fundamental null direction for II, III and N. For O every value and every limit are zero.
Approaching an allowed boundary direction along an arbitrary path need not give a finite value; (22) and (31)
specify the minimizing paths.

## H.4.6 Invariants, Excess and Information Lost by the Range {#sec-ou-apph-weyl-range-information}

The observer decomposition is exact:
$$
 \boxed{\quad\kappa_C(u)=m_C+\frac{\rho_C(u)-\xi}{252}.\quad}
\tag{33}
$$
The eigenvalue data $L,d$ determine the invariant lower endpoint. The nonnegative second term measures the
observer-dependent excess. In type D an entire family of boosts leaves it zero; in every nonzero type some boosts
make it arbitrarily large. Therefore changing the observer does not merely vary a bounded angle parameter, and the
size of a finite-observer reading is not an observer invariant.

The endpoint retains less information than the Weyl tensor, or even its eigenvalues. The following examples also
establish exactly which zero statements are available. All matrices refer to one fixed observer. Any real symmetric
trace-free pair $E,B$ defines a real algebraic Weyl tensor by the reconstruction following this section.

First, take the purely electric tensors
$$
 E_D=\operatorname{diag}(-2,1,1),\quad B_D=0,
 \qquad E_I=\operatorname{diag}(\sqrt3,0,-\sqrt3),\quad B_I=0.
\tag{34}
$$
Their complex matrices are already diagonal. The first has type D and $J_{\rm tr}=-6$; the second has three
distinct eigenvalues, type I, and $J_{\rm tr}=0$. Both have $L=d=6$, hence the same endpoint $m=17/1680$ and the
same entire scalar range $[17/1680,\infty)$. They are not Lorentz equivalent, since (5) makes the eigenvalue
multiset and $J_{\rm tr}$ invariants under such equivalence. Their minimizer loci differ as the classification
specifies. Thus even the range together with endpoint attainment does not recover Petrov type or the cubic
invariant.

Second, let $v=(1,i,0)^{\mathsf T}$, $w=(0,0,1)^{\mathsf T}$, with ordinary complex bilinear dot product, and set
$$
 Q_N=vv^{\mathsf T}=
 \begin{pmatrix}1&i&0\\i&-1&0\\0&0&0\end{pmatrix},\qquad
 Q_{III}=vw^{\mathsf T}+wv^{\mathsf T}=
 \begin{pmatrix}0&0&1\\0&0&i\\1&i&0\end{pmatrix}.
\tag{35}
$$
Both are symmetric and trace-free. Since $v\cdot v=v\cdot w=0$ and $w\cdot w=1$,
$$
 Q_N\ne0,\quad Q_N^2=0,\qquad
 Q_{III}^2=vv^{\mathsf T}\ne0,\quad Q_{III}^3=0.
$$
Their minimal polynomials are $x^2$ and $x^3$, respectively, verifying their indicated Petrov types by the source
classification in H.4.4. In each case $E=\operatorname{Re}Q$, $B=-\operatorname{Im}Q$ have squared norms
$E^2=B^2=2$, giving $\rho_C=1$, $\kappa_C=1/252$ at the displayed observer. Both have
$I_{\rm tr}=J_{\rm tr}=L=m_C=0$, and both have range $(0,\infty)$. These verified examples show that zero infimum
does not imply zero Weyl curvature and does not distinguish III from N. The zero tensor also has zero infimum, but
its range and attainment differ. Thus fixed-observer vanishing (9), endpoint vanishing (17), and endpoint attainment
are separate assertions.

Third, the readout at every observer is unchanged by $C\mapsto-C$, since both $E$ and $B$ change sign. This
information loss persists even if the entire function on $\mathcal H^+$ is known. For the D example in (34), $-C_D$
has eigenvalue multiset $(2,-1,-1)$ and $J_{\rm tr}=6$; it is not Lorentz equivalent to $C_D$, whose multiset and
cubic invariant were given above.

## H.4.7 Reconstructing the Algebraic Tensor from Real Electric and Magnetic Parts {#sec-ou-apph-weyl-real-reconstruction}

Here is the complete elementary correspondence underlying those uses. In a tetrad adapted to $u$, all components
are recovered from symmetric trace-free $E,B$ by
$$
 C_{i0j0}=E_{ij},\qquad C_{i0kl}=\epsilon_{klm}B_{im},
$$
$$
 C_{ijkl}=\delta_{ik}E_{jl}+\delta_{jl}E_{ik}
          -\delta_{il}E_{jk}-\delta_{jk}E_{il},
\tag{40}
$$
and the curvature pair symmetries. The first equality is the definition and the second is inversion of (4). To prove
the last, any spatial algebraic curvature tensor $D$ can be written
$D_{ijkl}=\epsilon_{ijm}\epsilon_{kln}S_{mn}$, with symmetric $S$, by applying the two inverse epsilon
contractions. Its contraction is
$\sum_kD_{ikjk}=\delta_{ij}\operatorname{tr}S-S_{ij}$. The zero Ricci contraction of $C$ says this equals $E_{ij}$
. Taking its trace and using $\operatorname{tr}E=0$ gives $\operatorname{tr}S=0$, hence $S=-E$, which gives (40).

For clarity, the symmetry and trace conditions assumed here follow from the Weyl identities. Pair interchange makes
$E$ symmetric, and the $00$ Ricci contraction makes it trace-free. The $0k$ Ricci contractions, after inversion of
(4), contract the antisymmetric part of $B$ with $\epsilon$; this is an invertible map from antisymmetric matrices
to three-vectors, so that part is zero. The Bianchi identity with one time and three spatial indices contracts to
$\operatorname{tr}B=0$.

Conversely (40) constructs an algebraic Weyl tensor from every real symmetric trace-free pair. It has the pair
symmetries. The purely spatial Bianchi identity follows by substituting the four delta terms. The Bianchi identity
with one time index is the cyclic sum of $\epsilon_{jkl}B_{il}$; for three distinct spatial indices this is
$\epsilon_{ijk}\operatorname{tr}B=0$, and repeated-index cases cancel by symmetry of $B$. Cases with two time
indices follow from symmetry of $E$. The $00$ Ricci contraction is $\operatorname{tr}E=0$; the mixed contractions
vanish because $B$ is symmetric; the spatial contractions cancel between the time contribution $-E_{ij}$ and
$\sum_k C_{ikjk}=E_{ij}$. Hence all Ricci contractions vanish. This verifies existence, reality and all algebraic
hypotheses for (34)–(35), and proves that $E=B=0$ is equivalent to $C=0$. The reconstruction is also the real
component form of [WCN, §5.1, `eq:Cdag-reconstr`](https://arxiv.org/abs/2007.15384v2).

## H.4.8 Primary Sources {#sec-ou-apph-weyl-spectrum-sources}

[FS] Joan Josep Ferrando and Juan Antonio Sáez, *On the Bel radiative gravitational fields*, Classical and Quantum
Gravity **29** (2012), 075012, DOI [10.1088/0264-9381/29/7/075012](https://doi.org/10.1088/0264-9381/29/7/075012),
[arXiv:1111.2755v2](https://arxiv.org/abs/1111.2755v2). The uses here are §3's tensor normalization; §§4–6's
density bounds, principal observers, and Theorems 3–4; Appendix B's canonical forms; and Appendix C's strict
inequality statement. The corrected mixed coefficient used in (18) is taken from WCN rather than FS's older Appendix
C formula.

[WCN] Lode Wylleman, L. Filipe O. Costa and José Natário, *Poynting vector, super-Poynting vector, and principal
observers in electromagnetism and general relativity*, Classical and Quantum Gravity **38** (2021), 165009, DOI
[10.1088/1361-6382/abfd93](https://doi.org/10.1088/1361-6382/abfd93),
[arXiv:2007.15384v2](https://arxiv.org/abs/2007.15384v2). The uses here are §3's observer, Hodge and self-dual
conventions; §5.1's Weyl operator, trace invariants, density, principal-observer characterizations and I/D/O loci;
and §5.3's definitions of $r_i$, corrected density formula and explicit correction of the older coefficient. Source
equation labels have been included where they fix a convention or identify a specific formula.

- **Density dictionary.**
[Quantum Geometry, English, the Petrov and Bel–Robinson entry, item 3](../../quantum-geometry/en/ch34-s24-interaction-sign-and-sagitta-composition.md#thm-ch34-petrov-and-bel-robinson-dominant-superenergy-4d)
supplies only the displayed density identity (12). Its binary-quartic invariant names and reported
formal-verification scope do not replace the trace conventions or written argument here.

Passing from the range to comparisons at each observer means retaining the labelled function
$\Phi_C:u\mapsto\kappa_C(u)$. [H.5](appendix-h-weyl-profile-fibres.md#sec-ou-apph-weyl-profile-fibres) extracts the
tensor data it determines and resolves the remaining duality phases.
