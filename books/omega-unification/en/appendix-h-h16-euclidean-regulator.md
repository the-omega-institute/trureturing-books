# H.3 Euclidean Regulation of the Sixteen-Slot Mirror Wall and the Weyl Determinant Line Obstruction {#sec-ou-apph-h16}

Does the gauge Hamiltonian of [Chapter 7, §7.3.4](ch07-chiral-three-generations.md#sec-ou-ch07-smg-fock-gap-and-wall-stability) admit a local reflection-positive time lattice, and can its fermion integral supply the rough Weyl measure of [§7.3.1](ch07-chiral-three-generations.md#sec-ch07-rough-measure)?

For every finite open spatial box the ordinary thermal theory admits such a lattice. We put a compact-group heat kernel between two adjoint sequences of exact local fermion gates. The resulting integral satisfies a reflected norm identity and converges in trace norm at positive times. Its fixed-link fermion factor transforms as a scalar. On the same coordinate-link data the five-step overlap line can have a nonzero **continuous central charge even after restriction to the wall group**. This obstructs the proposed identification, including for antiperiodic time.

The first theorem concerns the Hamiltonian limit in time. The second compares background dependence, with different spatial boundary actions. The finite index tables are published inputs, with their conventions specified below. The arguments here are written derivations (ARGUED).

## H.3.1 Time lattice and thermal traces {#sec-ou-apph-h16-thermal}

Let $\Lambda$ be a nonempty finite open rectangular subset of $\mathbb Z^3$, with nearest-neighbor edges $E$ and unit squares $\mathcal P$, each counted once. A side may have length one. Put

$$
\begin{aligned}
G&=G_6=S(U(3)\times U(2)),\\
D&=V\oplus W=\mathbb C^3\oplus\mathbb C^2,\\
R_{16}&=\wedge^2 D\oplus D^*\oplus\mathbf1,\\
L&=R_{16}\otimes I_2 .
\end{aligned}
$$

Keep both spins in every slot. Write $\mathcal F=\wedge^\bullet(\bigoplus_{x\in\Lambda}\mathbb C^{32})$, $J=(-1)^{N_f}$ for parity, $X=G^E$ and $\mathcal H=L^2(X,dU;\mathcal F)$ with probability Haar on every link. The physical space consists of invariants under all vertex transformations. In the conventions of the proof below the Hamiltonian is

$$
\begin{aligned}
H&=K+B,\quad K=\frac{u^2}{2}\sum_e C_{2,e},\\
B&=M+\sum_x H_{16,x}+t\sum_e h_e ,
\end{aligned}
$$

with $u=g_{\rm YM}>0$, $g=g_{\rm SMG}>0$, $t\in\mathbb R$, $H_{16,x}=-g(\mathcal O_{16,x}+\mathcal O_{16,x}^\dagger)$, magnetic energy $M$ and spin-preserving covariant hopping $h_e$. The proof specifies the local factors, insertion order and single-site path.

::: {.theorem #thm-ou-apph-h16-thermal title="Local time lattice and thermal traces for the mirror wall" status="written-proof" proof="pf-ou-apph-h16-thermal" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Appendix H.3.1, thermal wall" request="https://github.com/the-omega-institute/trureturing-requests/issues/2154"}

For every $a>0$ and integer $N\ge1$, the local factors below give a gauge-covariant time lattice with a positive injective transfer $T_a$ on $\mathcal H$, reducing the physical space. Its antiperiodic ($\sigma=0$) and periodic ($\sigma=1$) partition integrals are

$$
Z_\sigma=\operatorname{Tr}_{\rm phys}(J^\sigma T_a^N).
$$

For the ordered half histories defined below, including the entire bounded physical even algebra on a reflection plane, ordinary reflected gluing gives a squared Hilbert–Schmidt norm. Periodic gluing gives a difference of squared norms of both signs already on that algebra.

For fixed box and couplings, as $a\downarrow0$, $na\to s\ge0$, the powers $T_a^n$ converge strongly to $e^{-sH}$ and at $s>0$ in trace norm. The trace-norm error relative to $e^{-naH}$ is $O(a)$ locally uniformly in positive grid time. Both traces with finitely many ordered bounded physical insertions converge at fixed inverse temperature $\beta>0$.

The fixed-link fermion trace is real in this box. For the ordinary trace it can be strictly negative even on one site. The normalized limit along the path below is $-5/63$. Conversely at $t=0$ and sufficiently large $\beta=Na$ both fixed-link traces are strictly positive for every field.

:::

::: {.proof #pf-ou-apph-h16-thermal}

The construction uses the gauge projection of the transfer formalism [1], compact heat densities [2] and coherent resolutions [3]. The thermal adjoint ordering in [4] motivates the reflection test. The model-specific steps are the full interacting site contraction, local factorization with both closures, the fixed-field sign test and the comparison of the resulting scalar with the restricted chiral line. The argument is independent of frozen-link stability, the strong-electric estimate and the odd-parity threshold.

**Ordered matter, electric normalization and Gauss law.**

Order sites lexicographically, then the slots $Q,u^c,d^c,L_{\rm lep},e^c,\nu^c$ of dimensions $6,3,3,2,1,1$, then spins $0,1$. These species are respectively $V\otimes W,\wedge^2V,V^*,W^*,\wedge^2 W,\mathbf1$. Use the ordered coordinate wedge bases within each species. The creation and annihilation operators obey $\{c_i,c_j^\dagger\}=\delta_{ij}$ and $\{c_i,c_j\}=0$ on this full graded Fock space. Suppressing the site, the ordered tensor of [§7.3.4](ch07-chiral-three-generations.md#sec-ou-ch07-smg-fock-gap-and-wall-stability) is

$$
\begin{aligned}
A&=\mathcal O_{16}^\dagger=\sum_{s\in\{0,1\}^{16}} T_6(s_1,\ldots,s_{12})\\
 &\quad{}\times T_2(s_{13},\ldots,s_{16})\prod_{i=1}^{16}c_{i,s_i}^\dagger ,\\
T_m(s)&=\mathbf1_{|s|=m}K_m(-1)^r r!(m-r)! ,
\end{aligned}
$$

where $r$ counts ones in the first $m$ slots, $K_6=36$, $K_2=1$. The product is increasing. Reversal of sixteen distinct generators has sign $(-1)^{120}=1$. This convention gives $+51840$ for spin zero on $Q,L_{\rm lep}$ and one elsewhere, with $\binom{12}{6}\binom42=5544$ nonzero words.

Use $U_{xy}$ for transport from $y=x+\hat i$ to $x$, $U_{yx}=U_{xy}^{-1}$, and an ordered loop product $U_p$ for either orientation of each square. Set

$$
\begin{aligned}
M&=\frac1{u^2}\sum_{p\in\mathcal P}(5-\operatorname{Re}\operatorname{Tr}_D U_p), \\
h_{xy}&=c_x^\dagger L(U_{xy})c_y+c_y^\dagger L(U_{xy})^\dagger c_x .
\end{aligned}
$$

The one-particle bond matrix $q_e$ has zero diagonal blocks and off-diagonal blocks $L(U_{xy}),L(U_{xy})^\dagger$. It squares to one and has trace zero. The Fock generator $h_e=d\Gamma(q_e)$ therefore has norm $32$, attained by filling one of its two 32-dimensional sign spaces. Since a CAR monomial has norm at most one, the sum of the local term norms in $B$ is bounded by

$$
b=10|\mathcal P|/u^2+2g\cdot5544\cdot51840|\Lambda|+32|t||E|.
$$

The cover $(A_3,A_2,z)\mapsto\operatorname{diag}(z^{-2}A_3,z^3 A_2)$ from $SU(3)\times SU(2)\times U(1)$ is onto by choosing $z^6$ equal to the weak determinant. The kernel is $(z^2 I_3,z^{-3}I_2,z)$ for $z^6=1$. Thus for color highest weight $(p,r)$, weak highest weight $\ell$, and integer charge $q=6Y$, the sum below runs over $p,r,\ell\ge0$, $q\in\mathbb Z$ with

$$
2(p+2r)+3\ell+q\equiv0\pmod6.
$$

Indeed the color center acts with power $p+2r$ and the weak center with power $\ell$. In the source normalization (fundamental Casimirs $4/3,3/4$ and $\operatorname{Tr}_D Y_6^2=30$ with $Y_6=\operatorname{diag}(-2,-2,-2,3,3)$) the dimensions and eigenvalues are

$$
\begin{aligned}
d_\rho&=\tfrac12(p+1)(r+1)(p+r+2)(\ell+1),\\
c_\rho&=\frac{p^2+pr+r^2+3p+3r}{3}+\frac{\ell(\ell+2)}4+\frac{q^2}{60}.
\end{aligned}
$$

Here the nonabelian formulas are the Weyl dimension and quadratic Casimir formulas in Dynkin labels. The circle generator $Y_6/\sqrt{60}$ has trace square $1/2$.

By Peter–Weyl, products of normalized matrix coefficients $\sqrt{d_\rho}\rho_{ij}$ times occupation vectors give an orthonormal eigenbasis. The Friedrichs $K$ has eigenvalues $\lambda=(u^2/2)\sum_e c_{\rho_e}$. Its domain has squared coefficients summable with weight $1+\lambda^2$, its form domain with weight $1+\lambda$. Finite sums are cores by truncation.

The bounded Hermitian matrix multiplier $B$ is smooth on compact $X$. Hence $H$ is self-adjoint on $\operatorname{Dom}K$ (the resolvent Neumann series works for $|\operatorname{Im}z|>b$), with closed form on $\operatorname{Dom}K^{1/2}$ differing from that of $K$ by at most $b\|f\|^2$ on $f$. In particular $H\ge-b$. The resolvent is compact by the same factorization and finite multiplicities below each energy.

For $k\in G^\Lambda$ put

$$
\begin{aligned}
(kU)_{xy}&=k_x U_{xy} k_y^{-1},\\
r(k)&=\bigoplus_x L(k_x),\\
S(k)&=\Gamma(r(k)),\\
(\mathcal R(k)f)(U)&=S(k)f(k^{-1}U),
\end{aligned}
$$

where $\Gamma$ is the direct sum of all exterior powers. Each species tensor is alternating in gauge indices, since the spin coefficients are symmetric within each species and creators anticommute. The product acquires the determinant $\det R_{16}=(\det D)^4(\det D)^{-1}=1$ evaluated on $k_x$. Thus $A_x$ is invariant. The bond matrix conjugates by the two endpoint matrices. Loop traces are invariant and $K$ commutes with the translations on both ends of each link, preserving its domain. Consequently every local term commutes with $\mathcal R(k)$ and $J$. The unitary group action gives

$$
\begin{aligned}
P&=\int_{G^\Lambda}\mathcal R(k)\,dk=P^*=P^2,\\
\mathcal H_{\rm phys}&=P\mathcal H
\end{aligned}
$$

by Haar inversion and translation. This average includes boundary vertices. The restriction of $H$ has domain $P\operatorname{Dom}K$.

**The step and its link integral.**

For $s>0$ define

$$
\begin{aligned}
p_s(w)&=\sum_{\rho\in\widehat G}d_\rho e^{-su^2c_\rho/2}\chi_\rho(w),\\
E_s&=e^{-sK}.
\end{aligned}
$$

Polynomial dimension growth and quadratic decay in the exponent give absolute uniform convergence, also after fixed-order differentiation since invariant derivatives of representation matrices cost at most a power of $1+c_\rho$ by the sum of Casimir squares. Orthogonality gives mass one, $p_s*p_v=p_{s+v}$ and the kernel $\prod_e p_s(U'_e U_e^{-1})$ times the Fock identity for $E_s$. Dual pairing gives real inversion symmetry.

This is the elliptic heat kernel on a connected compact group, as in [2, (6.1)]. The heat minimum principle applied to nonnegative smooth data gives a nonnegative continuous kernel by testing against bumps. The strong minimum principle on a positive-time strip excludes a zero at positive time by mass one. In particular

$$
\operatorname{Tr} E_s=2^{32|\Lambda|}p_s(1)^{|E|}<\infty .
$$

Empty link products equal one.

Partition the edges into six matchings $E_j$ by axis and parity of the smaller coordinate on that axis. Let $B_0=M$, $B_1=\sum_x H_{16,x}$, and $B_{j+1}=t\sum_{e\in E_j}h_e$ for the six classes in a fixed order. Use

$$
\begin{aligned}
D_a&=e^{-aB_7/2}\cdots e^{-aB_0/2},\\
T_a&=D_a^\dagger E_a D_a,\quad Q_a=E_{a/2}D_a .
\end{aligned}
$$

The rightmost factor acts first. The scalar layer splits into $\exp[-a(5-\operatorname{Re}\operatorname{Tr}_D U_p)/(2u^2)]$ per square. The site and matching layers split into disjoint even gates, which commute on their disjoint supports. Empty classes give identities. $D_a$ is invertible with $\|D_a\|\le e^{ab/2}$. Hence $\|T_a\|\le e^{ab}$ and $\langle f,T_af\rangle=\|Q_af\|^2>0$ for $f\ne0$, since no heat eigenvalue is zero. The projected transfer $PT_a=(PQ_a)^\dagger(PQ_a)$ has kernel exactly $\ker P$. This positivity gives no uniform spectral lower bound.

Use independent probability Haar variables $U_j\in X$, $v_j\in G^\Lambda$ for $j=0,\ldots,N-1$, with $U_N=U_0$. The time link $v_{j,x}$ transports from $j$ to $j+1$. Insert the following kernel before integration over $v$,

$$
\begin{aligned}
\mathcal K_a(U',v,U)&=D_a(U')^\dagger S(v)D_a(U)\\
&\quad{}\times\prod_{e=xy} p_a(U'_e v_y U_e^{-1} v_x^{-1}).
\end{aligned}
$$

Indeed $E_a\mathcal R(v)$ acts with input changed from $vU$ to $U$, giving this kernel between the two multiplication layers. Integrating $v$ therefore gives $PT_a$. Under independent periodic slice transformations $k_j$, the change $U_j\mapsto k_j U_j$, $v_j\mapsto k_{j+1}v_j k_j^{-1}$ conjugates the heat argument at $(j+1,x)$ and multiplies the kernel by $S(k_{j+1})$ on the left and $S(k_j)^\dagger$ on the right. Thus with $\mathcal K_j=\mathcal K_a(U_{j+1},v_j,U_j)$,

$$
\begin{aligned}
&\int\prod_j dU_j\,dv_j\ \operatorname{tr}_{\mathcal F}  (J^\sigma\mathcal K_{N-1}\cdots\mathcal K_0)\\
&=\operatorname{Tr}_{\mathcal H}(J^\sigma(PT_a)^N)=Z_\sigma .
\end{aligned}
$$

Splitting the heat into two positive halves gives the trace formula by composing Hilbert–Schmidt kernels (expand in an orthonormal basis and use Cauchy–Schwarz), including $N=1$. Temporal gauge sets the first $N-1$ transports to identity by recursively choosing $k_0=1$, $k_{j+1}=k_j v_j^{-1}$ there. Haar invariance leaves the ordered product $v_{N-1}\cdots v_0$ integrated once per vertex. Dropping it would lose the projection. This is the projection mechanism of [1, (4.7)] with the present matter action and thermal endpoints.

Insert operators between steps by composition, later factors on the left. Bounded covariant multiplication insertions act on their slice. General physical operators act on $P\mathcal H$ and can be extended by zero on its complement. We give their kernel interpretation below.

**Finite local Berezin polynomials.**

At every interface between fermion layers introduce an independent Grassmann pair $\psi_i,\bar\psi_i$ per mode. All generators anticommute. For an increasing set $I$ write $b_I(\bar\eta)$ in increasing order and $p_I(\psi)$ in decreasing order for the corresponding barred and unbarred monomials. For a matrix $C$ in the occupation basis on $d$ modes define

$$
\begin{aligned}
F_C(\bar\eta,\psi)&=\sum_{I,J'} b_I(\bar\eta) C_{I J'}p_{J'}(\psi),\\
\mathcal I_\psi f&=[\psi_1\bar\psi_1\cdots\psi_d\bar\psi_d]\, e^{-\sum_i\bar\psi_i\psi_i} f .
\end{aligned}
$$

The bracket extracts the indicated coefficient with external variables left outside. This is the coherent resolution of [3, (20)–(22)] in a matrix-unit convention. Unmatched indices integrate to zero. Matched indices pair from the inside outward with positive sign and missing pairs come from $1+\psi_i\bar\psi_i$. Hence $\mathcal I_\psi 1=1$, $\mathcal I_\psi(p_I b_{J'})=\delta_{I J'}$ and

$$
\mathcal I_\xi F_C(\bar\eta,\xi)F_D(\bar\xi,\psi)=F_{CD}(\bar\eta,\psi).
$$

Here and below an integration acts on the whole indicated product. The closure rule is

$$
\begin{aligned}
\mathcal I_\psi F_C((-1)^{1+\sigma}\bar\psi,\psi) &=\sum_I (-1)^{\sigma|I|}C_{II}\\
&=\operatorname{tr}(J^\sigma C).
\end{aligned}
$$

Indeed the diagonal barred block crosses its input with sign $(-1)^{|I|}$. Put the boundary sign once on the final output, equivalently use the same periodic or antiperiodic extension for the conjugate fields on the unfolded circle. Open amplitudes leave the two legs free.

The site matrix is precisely $\exp[ag(A+A^\dagger)/2]$. For a fully finite coefficient prescription, set $C_0=A+A^\dagger$ and sum the following terms indexed by $\lambda$

$$
e^{ag\lambda/2}\prod_{\mu\ne\lambda} \frac{C_0-\mu I}{\lambda-\mu}
$$

Here the sum runs over distinct eigenvalues and the product over the other distinct eigenvalues. The spectral theorem includes all multiplicities. For the identity, transport and bond matrices use $F_{\Gamma(U)}=\exp(\bar\eta U\psi)$ by exterior minors, taking $U$ to be $I,L(v_x)$ and $U=\cosh(at/2)I_{64}-\sinh(at/2)q_e$, respectively. The last formula follows by differentiating each exterior power to obtain the generator $d\Gamma(q_e)$ and using $q_e^2=I$. All Grassmann exponentials terminate.

Multiply disjoint even gate polynomials and spectator identities. In a block ordering, moving the first input block past both parts of the second gate to give the required reversed input order costs $(-1)^{|J_1|(|I_2|+|J_2|)}=1$. Returning to the original mode order gives exactly the wedge permutations on both indices. This proves locality also for nonconsecutive sites. The transformation $\psi\mapsto r(k)\psi$, $\bar\psi\mapsto\bar\psi r(k)^\dagger$ leaves the pair weight and top coefficient invariant by cancelling determinants. The exterior matrices give the endpoint law above.

There are two site layers, twelve matching layers and one time transport layer, plus two scalar magnetic layers and the heat factors on time plaquettes. Each fermion gate has at most 64 modes per side. Each gauge factor uses at most one elementary face or a link. The number incident at a cell is bounded by the fixed depth and lattice degree. Retaining the intermediate resolutions gives strict locality independent of volume and $N$. These variables resolve the same modes. No assertion of finite range for $\log T_a$ or for a fully integrated effective action is needed.

**Reflection on the thermal circle.**

Cut the circle at $0$ and $Na/2$. For $N=2m$ use $m$ steps in the forward half. For $N=2m+1$ append $P Q_a$ after $m$ steps. The backward half begins with its adjoint. This inserts one intermediate spatial slice and two half-time heat kernels with independent Haar transports in the crossing step. Heat convolution and $P^2=P$ restore that step exactly. This refinement includes $N=1$ and permits insertions on the new plane.

Use the following ordered domain. A half history is a finite linear combination of products of bounded physical operators at the time planes, endpoints included, separated by the indicated evolution. Coincident products retain their written operator order. One may also decorate an uninterrupted segment by finite Grassmann polynomials on internal interfaces with bounded measurable link coefficients on that segment, leaving its heat propagation intact. Keep the initial $\psi$ and final $\bar\psi$ as open kernel legs. Use physical projections on both ends of decorated segments, explicitly averaging there when necessary. This defines the projected observables even for decorations that alone would have charged ends.

Ordinary gauge-invariant plane products already act on the physical space. A CAR insertion can be realized at an identity connector by replacing $F_I$ (identity matrix) by $F_C$, or multiplying by $F_C\exp(-\bar\eta\psi)$. Separate successive insertions by resolutions. Bare multiplication of equal-time symbols would miss CAR contractions.

Write $X_F$ for the contracted forward map. For example on the physical space the even-length plane word is $A_m T_a A_{m-1}\cdots T_a A_0$ with a slot at each plane. For odd length use $Q_a$ on the left of that word, with any final insertion after it. When $m=0$ the word before $Q_a$ is $A_0$.

These maps are Hilbert–Schmidt. Every half contains positive heat time. On a decorated segment containing heat the finite polynomial contraction has a bounded matrix kernel on compact link space, hence is Hilbert–Schmidt. Purely multiplicative segments are bounded, as are the plane operators. Arbitrary bounded plane operators need no pointwise kernel. Compress by $P\mathbf1_{[0,L]}(K)$ on both sides and let $L\to\infty$. These finite-rank smooth kernels converge strongly with their adjoints and with uniform bounds on physical space. Multiplication on either side of a Hilbert–Schmidt factor then converges in Hilbert–Schmidt norm by finite-rank approximation. This includes the complete even algebra $\mathcal B(\mathcal H_{\mathrm{phys},+})\oplus\mathcal B(\mathcal H_{\mathrm{phys},-})$ of operators preserving the two parity spaces, including electric observables.

Reflect $j\mapsto-j$, copying spatial orientations and sending $v_j$ to $v_{-j-1}^{-1}$ with the corresponding exchange of half links. Conjugate coefficients on the reflected arguments, swap $\psi_i$ and $\bar\psi_i$, adjoint the plane operators, and reverse all products antilinearly. This anti-involution $\Theta$ sends $b_I p_{J'}$ to $b_{J'}p_I$ at exchanged ends. It preserves $\psi_i\bar\psi_i$, the weighted contraction and Haar integration. The reversed heat argument is conjugate to the inverse and $S(v)^\dagger=S(v^{-1})$. Thus contraction of the reflected open word gives $X_F^\dagger$. Reordering a reversed list of $r$ odd generators back costs $(-1)^{r(r-1)/2}$. Exchanging two odd blocks costs a minus sign, and moving a homogeneous operator of degree $d$ past $J^\sigma$ costs $(-1)^{\sigma d}$.

Keep $\Theta F$ on the left of $G'$ and the closure sign at zero outside the two half contractions. The actual Berezin and Haar gluing then gives

$$
\begin{aligned}
\mathcal L_\sigma((\Theta F)G')&= \operatorname{Tr}_{\rm phys}(J^\sigma X_F^\dagger X_{G'}),\\
\mathcal L_\sigma((\Theta F)F)&= \|X_F P_+\|_2^2+(-1)^\sigma\|X_F P_-\|_2^2 , \\
P_\pm&=(1\pm J)/2
\end{aligned}
$$

on physical space, with Schatten norm subscripts. This proves the adjoint-reversed thermal inequality (compare [4, (3.3)–(3.4)] for interior times), including the specified boundary slots. It applies to ordered odd words with this same convention. It makes no assertion for another odd involution, freely shared boundary generators or observables crossing both halves. Ordinary equality holds exactly for $X_F=0$. Ordinary $Z_0>0$ by injectivity and the physical constant gauge wave times the matter vacuum.

For periodic closure equality means equal squared norms. Restricting the **initial state** to even parity leaves only $X_F P_+$ and gives nonnegativity. Restricting the **observables** to the even algebra still sums over both initial parity sectors. Insert $P_-$ at zero with all other slots identity. The result is $-\operatorname{Tr}_{\rm phys}(P_- T_a^N)<0$ since a single sterile creation on the constant vacuum gives an odd physical vector. The insertion $P_+$ gives a strictly positive value. Thus no scalar normalization restores positivity on this algebra.

**Time refinement and thermal insertions.**

Write $S_s=e^{-sH}$, distinguished by a subscript from the gauge matrix $S(k)$. Fix the box and couplings. We prove the product estimate directly for the eight multiplication layers. The separation of operator error and ideal norms follows the strategy in [5, Proposition 4.1 and Lemma 4.3], where the two generators are nonnegative self-adjoint with self-adjoint sum on the intersection domain, the functions are in the specified Kato class, and an ideal bound at positive time enters the lifting step.

For $0<a\le1$, $D_a=I-aB/2+O(a^2)$ in norm by Taylor expansion of bounded factors. Thus

$$
T_a=E_a-\tfrac a2(BE_a+E_aB)+O(a^2).
$$

Strong differentiation at zero on $\operatorname{Dom}K$ gives $-H$. Differentiating $E_{a-v}S_v$ on that common domain and extending by boundedness gives

$$
\begin{aligned}
S_a&=E_a-\int_0^a E_{a-v} B S_v\,dv\\
&=E_a-\int_0^a E_{a-v} B E_v\,dv+O(a^2),
\end{aligned}
$$

where one substitution costs at most $a^2 b^2 e^{ab}/2$. Integrals may first be taken strongly.

Choose invariant orthonormal derivatives $X_i$ on the link factors with $K=-(u^2/2)\sum_i X_i^2$. On smooth vectors,

$$
\begin{aligned}
[K,B]f&=-\frac{u^2}2\sum_i \big((X_i^2 B)f+2(X_i B)X_i f\big),\\
\|[K,B]f\|&\le C(\|K^{1/2}f\|+\|f\|).
\end{aligned}
$$

Indeed the coefficients are bounded and $(u^2/2)\sum_i\|X_i f\|^2=\|K^{1/2}f\|^2$. The estimate extends to the form domain by density. The product rule and closedness also give $B\operatorname{Dom}K\subset\operatorname{Dom}K$ by graph approximation. For $0<r\le T$, $K\le H+b$ as forms and the supremum of $\sqrt{\lambda+b}\,e^{-r\lambda}$ on $\lambda\ge-b$ give $\|K^{1/2}S_r\|\le C_T r^{-1/2}$. Differentiating $E_{s-v}B E_v$ first on the core and using the form contraction of $E_v$ yields

$$
\begin{aligned}
[B,E_s]&=\int_0^s E_{s-v}[K,B] E_v\,dv,\\
\|[B,E_s] S_r\|&\le C_T s(1+r^{-1/2}).
\end{aligned}
$$

The integral identity on the form domain follows by continuity in that norm.

Subtract $E_a-aE_a B$ from both expansions. The remaining first-order terms are $-a[B,E_a]/2$ and $-\int_0^a E_{a-v}[B,E_v]\,dv$. Hence $\|(T_a-S_a)S_r\|\le C_T a^2(1+r^{-1/2})$ for $0<r\le T$, and at $r=0$ boundedness gives $C_T a$. Telescoping with left powers $T_a^{n-1-j}$ and right factors $S_{ja}$ gives, for $0<na\le T$,

$$
\begin{aligned}
\|T_a^n-S_{na}\|&\le C_T\left(a+a^2\sum_{j=1}^{n-1}(1+(ja)^{-1/2})\right)\\
&\le C'_T a
\end{aligned}
$$

by $\sum_{j=1}^{n-1} j^{-1/2}\le2\sqrt n$. Strong continuity handles $na\to0$, including $n=0$.

List the eigenvalues $\lambda_j$ of $K$ increasingly with multiplicity. The $j$th largest eigenvalue of $T_a$ is at most $e^{ab-a\lambda_j}$ by restricting the quadratic form of $T_a$ to vectors whose $D_a$ images are orthogonal to the first $j-1$ eigenvectors of $K$. This subspace has codimension $j-1$. The min-max principle also gives $\lambda_j(H)\ge\lambda_j-b$. Consequently both $\|T_a^n\|_1$ and $\|S_{na}\|_1$ are at most $e^{nab}\operatorname{Tr}E_{na}$ for $n\ge1$.

Split $n=k+l$ as evenly as possible. On $0<s_0\le na\le T$ with small $a$, both pieces have time at least $s_0/3$. In

$$
T_a^n-S_{na}=(T_a^k-S_{ka})T_a^l+S_{ka}(T_a^l-S_{la})
$$

each difference is $O(a)$ in norm and the other factor uniformly trace class. This proves the stated trace-norm rate. Spectral domination on compact positive intervals gives trace-norm continuity of $S_s$. All estimates pass to the reducing physical subspace.

Take $a=\beta/N$ with fixed $\beta>0$, then $N\to\infty$. Distribute $N$ steps over finitely many cyclic intervals with lengths tending to the prescribed durations, keeping coincident insertions in order. One interval has positive limiting duration and supplies trace-norm convergence. The other factors converge strongly with their adjoints and uniformly bounded norms. Replacing the trace-class factor by its limit and approximating that limit by finite rank proves convergence of the ordered products in trace norm, hence of either trace with $J^\sigma$ in its prescribed position. Ordinary normalized expectations converge by strict positivity of the limiting trace. Twisted ratios require a nonzero limiting denominator. No zero-time trace estimate on infinite-dimensional link space or interchange with volume, zero-temperature or coupling limits is used.

**What happens before link integration.**

Strip off the positive scalar heat and magnetic factors above and denote the remaining traced matter product by $w_\sigma$. It is gauge invariant by endpoint cancellation. For reality choose bipartite signs $\epsilon_x$ with $\epsilon_x\epsilon_y=-1$ on edges. Map the empty vector to the filled vector and its occupation basis to the corresponding ordered hole basis with signs $\epsilon_x$, extending antilinearly. This antiunitary implements $c_{xi}\mapsto\epsilon_x c_{xi}^\dagger$ by the CAR. The minus from reordering on a bond cancels the sublattice minus, and conjugation of the matrix entries interchanges the two hopping terms. The real degree-sixteen tensor goes to its adjoint. The antiunitary preserves $J$ since the total mode count is even. It commutes with $S(v)$ since the conjugated action on creators is the same and the filled state has determinant one. Thus it fixes the entire matrix product, implying real trace.

**The single-site character.**

On one site there are no edges, and all site gates commute with transport. For holonomy $h=v_{N-1}\cdots v_0$, set

$$
\begin{aligned}
B_*&=\|A|0\rangle\|^2=21\cdot51840^2,\\
\Psi&=A|0\rangle/\sqrt{B_*},\\
x&=\beta g\sqrt{B_*},\\
w(h,x)&=\operatorname{tr}\big[\Gamma(L(h))e^{x(A+A^\dagger)/\sqrt{B_*}}\big].
\end{aligned}
$$

This is $w_0$ for every $N$ with $a=\beta/N$. To see the normalization, identify singly occupied slots with spin factors. For $m=6,2$ let $D_r^{(m)}$ be the unit equal superposition of strings with $r$ ones on $m$ slots. The tensor $T_m$ has coefficient $K_m(-1)^r m!$ on $D_r^{(m)}\otimes D_{m-r}^{(m)}$ by multiplying the word coefficient by $\binom mr$. Thus $\Psi=\Psi_6\otimes\Psi_2$ with

$$
\Psi_m=(m+1)^{-1/2}\sum_{r=0}^m(-1)^r D_r^{(m)}\otimes D_{m-r}^{(m)} .
$$

Complementary spin words have equal coefficients, and interleaving them into the filled vector has sign $(-1)^{120+8}=1$. Hence $A^2|0\rangle=B_*|32\rangle$. The normalized operator $(A+A^\dagger)/\sqrt{B_*}$ acts on the vacuum, $\Psi$, and the filled state as a three-site chain of unit bonds. Indeed $A$ on fully singly occupied states is precisely $\sqrt{B_*}|32\rangle\langle\Psi|$, by the same complement calculation.

For diagonal $h$ let $z_i$ be the sixteen eigenvalues of $R_{16}(h)$ in slot order, $z_S=\prod_{i\in S}z_i$ and $d=\prod_i(1+z_i)$. Then $d$ is real because $\prod_i z_i=1$. Let $\rho_S$ be the reduced spin density of $\Psi$ on $S$, $p_S=\operatorname{tr}\rho_S^2$, and $P(z)=\sum_S p_S z_S$ (here $P(z)$ denotes a polynomial), including $p_\varnothing=p_{\rm all}=1$. We use the occupation blocks of [§7.3.4](ch07-chiral-three-generations.md#sec-ou-ch07-smg-fock-gap-and-wall-stability) to derive the expansion through fourth order.

$$
w(h,x)=d^2+x^2 d+\frac{x^4}{12}\big(P(z)+2\big)+O(x^6).
$$

In fact a pattern containing both a double and an empty slot is killed by both operators. For each proper nonempty $S$, inputs single on $S$ and empty elsewhere couple to outputs double on $S$ and single elsewhere. Each side has character $z_S$ since the output carries $\prod_i z_i$ in addition. The matrix of $A/\sqrt{B_*}$ between these spaces is the coefficient matrix of $\Psi$ split across $S,S^c$, up to a signed permutation of the input basis. Created spins on $S$ must complement the input, and the sign of sorting depends on the occupied input slots and their spins alone.

Thus the squared singular values $\lambda_j$ are the nonzero eigenvalues of $\rho_S$ with possible zeros, with sum one and sum of squares $p_S$. Each singular pair adds $2z_S(\cosh(x\sqrt{\lambda_j})-1)$ to the free character $d^2$. The vacuum chain adds $2(\cosh(\sqrt2 x)-1)$ and all remaining singly occupied vectors orthogonal to $\Psi$ are killed. This proves the formula with uniform remainder by finite dimension.

This also proves the site norm $g\sqrt{2B_*}$, a unique even singlet ground state of energy $E_0=-g\sqrt{2B_*}$ and gap $\Delta=g(\sqrt2-1)\sqrt{B_*}$. Indeed $\lambda_j\le1$, and the split separating the quark and lepton factors attains one. The chain is gauge trivial.

At $t=0$ the full $w_\sigma$ factors over sites, since each factor is even. For either closure each site trace divided by $e^{-\beta E_0}$ differs from one in modulus by at most $(2^{32}-1)e^{-\beta\Delta}$ by unitarity on the excited subspace. Reality therefore gives strict positivity at every field for $\beta>\log(2^{32}-1)/\Delta$.

**A negative ordinary trace.**

At $h_0=\operatorname{diag}(I_3,-I_2)$ precisely $Q,L_{\rm lep}$ have $z_i=-1$. Purities multiply across the two tensor factors. For one $\Psi_m$ call the first and second groups $A',B'$. In two copies let $S_i$ swap copies at slot $i$ and $Q_i=(1-S_i)/2$ project to the elementary singlet $\omega=(|01\rangle-|10\rangle)/\sqrt2$. Expanding the two copies in a basis for $S$ and its complement gives $\langle\prod_{i\in S}S_i\rangle=\sum_{a,b}(\rho_S)_{ab}(\rho_S)_{ba}=p_S$. Thus the required factor of $P$ is

$$
\left\langle\prod_{i\in A'}(1-S_i)\prod_{i\in B'}(1+S_i)\right\rangle .
$$

Here are the contractions. In the two symmetric spin spaces the projection of $\omega^{\otimes m}$ is $\alpha_m\Psi_m$ with $\alpha_m=\sqrt{(m+1)/2^m}$, by summing the $\binom mr$ words of each weight against the two normalized symmetric vectors. In the two copies of $\Psi_m$, contracting both $A'$ groups against this bra leaves $\Psi_m$ between the $B'$ groups up to sign and factor $\alpha_m/(m+1)$. Indeed the coefficient matrix of $\Psi_m$ is the signed reversal $U_{rs}=(-1)^r\delta_{s,m-r}$ divided by $\sqrt{m+1}$, and $U^t U U=U$. The probability is $1/(2^m(m+1))$.

In the remaining $\Psi_m$, projecting any $k$ specified pairs onto $\omega$ leaves a multiple of $\Psi_{m-k}$ on the rest. Separate symmetry persists and simultaneous spin rotations preserve both the initial vector and the contractions, since the initial vector is the symmetric projection of elementary singlets. The invariant subspace in two symmetric powers of degree $l$ is one-dimensional. Indeed diagonal rotations require complementary weights and the raising operator on $D_r^{(l)}$ has coefficient $\sqrt{r(l-r+1)}$ toward $D_{r-1}^{(l)}$, forcing adjacent complementary coefficients to be negatives. This includes $l=0$. Contracting the remaining pairs now gives the modulus $\alpha_m/\alpha_{m-k}$ for the multiple. Hence the probability of no antisymmetric pair on $B'$ is

$$
\begin{aligned}
&\sum_{k=0}^m(-1)^k\binom mk\frac{m+1}{2^k(m-k+1)}\\
&=(m+1)\int_0^1(s-1/2)^m\,ds=2^{-m}
\end{aligned}
$$

for these even $m$. Restoring the $2^{2m}$ in the swap products gives $1/(m+1)$, so $P(h_0)=1/21$, writing the field for its weights.

Take $h(r)=\operatorname{diag}(e^{ir},e^{ir},e^{-2ir},-e^{ir/2},-e^{-ir/2})\in G$. The eight vanishing factors of $d$ have form $1-e^{ibr}$ with $b=1\pm1/2$ twice, $-2\pm1/2$ once and $\pm1/2$ once. The other eight tend to two. Hence

$$
d=2^8(3/4)^2(15/4)(-1/4)r^8+o(r^8)=-135r^8+o(r^8).
$$

For small positive $r$ set $x=\sqrt{-2d}$ and $\beta=x/(g\sqrt{B_*})$. Then

$$
\lim_{r\downarrow0}\frac{w(h(r),x)}{x^4} =-\frac14+\frac{2+1/21}{12}=-\frac5{63}.
$$

For each sufficiently small such $r$ continuity gives a negative open holonomy neighborhood at that temperature, for every $N$. This disproves universal pointwise nonnegativity for the ordinary fermion factor of the exact site gates. The positive Haar-projected trace and the periodic reflection test concern different operations.

:::

## H.3.2 The Weyl line on the wall group {#sec-ou-apph-h16-weyl}

::: {.theorem #thm-ou-apph-h16-weyl title="Weyl line obstruction on the wall group" status="written-proof" proof="pf-ou-apph-h16-weyl" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Appendix H.3.2, restricted Weyl line" request="https://github.com/the-omega-institute/trureturing-requests/issues/2155"}

Take the periodic $5^4$ coordinate graph, restrict its links to $G$, and use the closed fifth step, Wilson mass $139/40$ in both charged representations and relative line orientation specified below. Pull the wall integral before link integration back by deleting spatial wrap edges and matching the time boundary sign. On the domain where the Wilson kernels are invertible, the wall scalar has trivial gauge character. With the magnetic index inputs of [§7.3.1](ch07-chiral-three-generations.md#sec-ch07-rough-measure) and [Appendix A.9](appendix-a.md#sec-ou-appa-period-five-cartan-readings), the Weyl line for $\bar{\mathbf5}\oplus\mathbf{10}$ has, for periodic spin, charges $75$ and $300$ at two explicit fields under the constant circle generated by

$$
Y_6=\operatorname{diag}(-2,-2,-2,3,3).
$$

Each persists on its connected gapped component. For **each** choice of four spin signs there is an open set of positive product $G$-Haar measure with nonzero central charge. For nontrivial spin signs this follows by a finite averaging argument below, without assigning the periodic indices to a twisted kernel. No equivariant identification of the scalar line with this line or its dual exists there. This conclusion applies even where the wall scalar is everywhere positive.

:::

::: {.proof #pf-ou-apph-h16-weyl}

**Common coordinate links and the Weyl line.**

Use the periodic torus $(\mathbb Z/5)^4$ with coordinate links $U_\mu(n)$ transporting from $n+\hat\mu$ to $n$. First take $SU(5)$, then its block subgroup $G$. Spin signs $\eta_\mu=\pm1$ enter the coordinate shifts $T_\mu$ by multiplying the wrap by $\eta_\mu$ in $(T_\mu f)(n)=R(U_\mu(n)) f(n+\hat\mu)$. The fifth shift is $T_5=(T_1T_2T_3T_4)^\dagger$, including the induced signs. For $R=D^*,\wedge^2 D$ use the stencil in the [rough replay](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-rough-overlap-index.py). With Pauli matrices $X_1,X_2,X_3$ in the usual $x,y,z$ order set

$$
\begin{aligned}
\gamma_1&=X_1\otimes I,\quad \gamma_2=X_2\otimes I,\\
\gamma_3&=X_3\otimes X_1,\quad \gamma_4=X_3\otimes X_2,\\
\chi&=\gamma_1\gamma_2\gamma_3\gamma_4,
\end{aligned}
$$

$$
\begin{aligned}
v_\mu&=\gamma_\mu-\frac{1-1/\sqrt5}{4}\sum_{\nu=1}^4\gamma_\nu,\quad v_5=-\sum_{\mu=1}^4 v_\mu,\\
H_R^W&=(5-m_R)\chi\otimes I\\
&\quad{}+\sum_{\mu=1}^5\left(\frac{\chi(v_\mu-I)}2\otimes T_\mu+\mathrm{h.c.}\right).
\end{aligned}
$$

Here the formula for $v_\mu$ before $v_5$ is for $\mu\le4$. At $m_R=139/40$ the diagonal coefficient is $61/40$. Work where both Hermitian kernels are invertible. Gauge transformations intertwine them by the site representation $\rho_R(k)$ on four-spin fields, since consecutive endpoint matrices cancel, also on the fifth path.

Take $\varepsilon_R=\operatorname{sign} H_R^W$, $D_{\rm ov}=1+\chi\varepsilon_R$ in lattice units. Then $\widehat\chi=\chi(1-D_{\rm ov})=-\varepsilon_R$ and

$$
\begin{aligned}
P_R&=(1+\varepsilon_R)/2,\quad Q_R=(1+\chi)/2,\\
D_{\rm ov}P_R&=Q_R D_{\rm ov}.
\end{aligned}
$$

The identity follows from $\varepsilon_R^2=\chi^2=1$. Use the relative volume line

$$
\begin{aligned}
\mathscr L&=\bigotimes_R \left[\det\operatorname{im}Q_R\otimes(\det\operatorname{im}P_R)^*\right] , \\
I_R&=\operatorname{rank}Q_R-\operatorname{rank}P_R=-\tfrac12\operatorname{Tr}\varepsilon_R .
\end{aligned}
$$

Each tensor factor here is the indicated ratio for one $R$. This is the orientation of the replay's half dimension minus positive inertia. Dualization negates every charge. A neutral singlet has trivial gauge character. The line exists at unequal ranks, including when zero modes require source insertions. A Wilson gap defines the projector and says nothing by itself about invertibility of the massless Weyl map.

For block links take $\Lambda=\{0,\ldots,4\}^3$, $N=5$. Forget the three spatial wrap families, retain all other spatial links, and set $v_{j,x}=U_4(x,j)^{-1}$ for the wall. This surjection on unrestricted block coordinate fields is equivariant under the full common vertex group. Restrict it to the gapped domain to pull back $w_\sigma$, using $\eta_4=(-1)^{1+\sigma}$. Spatial twists disappear under deletion. The wall loses wrap plaquettes and hops and has no fifth shift. Its internal representation agrees by restriction with $\mathbf{10}\oplus\bar{\mathbf5}\oplus\mathbf1$, but its two full spin modes and paired Berezin resolutions do not select $\operatorname{im}P_R$ in four-spin space. Neither the action nor the field law is identified by this map.

Even the interaction distinguishes the splitting. Interchange axes $3,4$ with a diagonal sign correcting the determinant. The extremal spin word above is carried to one with three ones in $Q$ (two color pairs and the weak pair enter $Q$) and one in $L_{\rm lep}$. The totals in the quark and lepton words remain six and two. Its coefficient modulus is smaller by the factor $(3!3!/6!)(1!1!/2!)=1/40$. The signed permutation acts by phases and a bijection on words, and fixes the vacuum. Thus $H_{16}|0\rangle$ excludes invariance under the natural $SU(5)$ extension.

For orthonormal frames $q_i,p_i$ of $Q_R,P_R$ on chart $i$ (suppress $R$), form the ratio of top wedges $e_i$ and tensor across species. Then $e_j=e_i\tau_{ij}$ and $k e_i(U)=e_j(kU)\alpha_{ji}(k,U)$ with

$$
\begin{aligned}
\tau_{ij}&=\prod_R\frac{\det(q_i^\dagger q_j)}{\det(p_i^\dagger p_j)},\\
\alpha_{ji}(k,U)&=\prod_R \frac{\det(q_j(kU)^\dagger\rho_R(k)q_i(U))} {\det(p_j(kU)^\dagger\rho_R(k)p_i(U))}.
\end{aligned}
$$

Here $kU$ denotes the spacetime gauge action. These cocycles follow by composition of frame changes. Coordinates of an equivariant section satisfy $s_j=\tau_{ij}^{-1}s_i$ and $s_j(kU)=\alpha_{ji}(k,U)s_i(U)$. At a stabilizer a nontrivial character forces zero. In particular a scalar weight $e^{i\theta w}$ on an invariant block contributes $e^{i\theta w I_{\rm block}}$ by the rank difference.

**Why the center example needs its own domain.**

For the periodic [rough replay](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-rough-overlap-index.py) the supplied indices $(2,7)$ give the fifth-root center exponent $-2+14\equiv2\bmod5$. Although $\zeta I_5\in G$ for $\zeta^5=1$, the actual constant field in that replay cannot even be reduced to $G$ by site-dependent frames. A reduction would give a rank-three orthogonal projector commuting with all based holonomies. Conversely such a projector transports independently of path and admits determinant-one adapted frames at each vertex.

To check the failure use zero-based axes and the first three monomial matrices $U_i$ of the replay. In row $j$ the sole entry is $i_{\mathbb C}^{b_j}$ in column $\pi(j)$, where $i_{\mathbb C}^2=-1$. The pairs $(\pi,b)$ are

$$
(02143,13202),\quad(34210,11022),\quad(43120,00011)
$$

in digit lists. Winding loops give $U_i^5$. The square of the first winding, $U_1^{10}$, has diagonal $(-1,i_{\mathbb C},i_{\mathbb C},-1,-1)$ because the phase products on the two transpositions are $i_{\mathbb C}^5$ and $i_{\mathbb C}^2$ and the fixed axis contributes $i_{\mathbb C}^{10}$. This square separates the pair $\{1,2\}$ from its complement. A commuting projector must commute with the coordinate projection on that pair and all its conjugates.

The second winding permutes $\{0,1,3,4\}$ cyclically and fixes $2$, so the conjugates give every pair $\{j,2\}$ with $j\ne2$. Their intersections isolate axis $2$, and subtraction isolates the remaining axes. The projector is diagonal. Commutation with the second winding equates the diagonal entries on $0,1,3,4$. The third winding still cycles the set $1,3,2$ because five is coprime to three. It equates the entry on $2$ to those on $1,3$, forcing the projector to be scalar. This excludes rank three.

**Magnetic fields in the actual subgroup.**

Let $\zeta=e^{2\pi i/5}$ and $d=(d_1,\ldots,d_5)$ be integral of sum zero. Use diagonal coordinate links with entries $1,\zeta^{d_i n_1},1,\zeta^{d_i n_3}$ in the four directions on axis $i$. They lie in $G$. For periodic spin a scalar weight of magnetic charge $k$ sees shifts on each plane of the form

$$
\begin{aligned}
f(n_1,n_2)&\mapsto f(n_1+1,n_2),\\
f(n_1,n_2)&\mapsto \zeta^{kn_1}f(n_1,n_2+1)
\end{aligned}
$$

and likewise on $(n_3,n_4)$. For $k\ne0\bmod5$ Fourier transformation in directions 2 and 4 gives 25 blocks. Translation of $n_1,n_3$ absorbs the two Fourier phases since $k$ is invertible modulo five. Each block thus has shift and clock on each factor of $\mathbb C^5\otimes\mathbb C^5$ and the inverse ordered product for the fifth. These are precisely the [magnetic replay](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-magnetic-weyl-index.py) matrices, with cyclic shifts of order five and no spin twist.

At $139/40$ its charged inputs are inertia indices $50-n_+=2,1,1,2$ respectively for $k=1,2,3,4$ on the 100-dimensional spin blocks (counts agree at cuts $\pm1/100$). The neutral sector is the free periodic kernel, gapped as in [A.9](appendix-a.md#sec-ou-appa-period-five-cartan-readings). Each free momentum matrix is a real combination of $\chi$ and $i\chi\gamma_\mu$, anticommuting traceless involutions, and has paired signs. The full index table, with arguments modulo five, is therefore

$$
I(0)=0,\qquad I(\pm1)=50,\qquad I(\pm2)=25.
$$

A traceless integral diagonal generator $h$ fixes the field under constant transformations. Its determinant charge is $\sum_i h_i C_i$ where

$$
C_i=-I(-d_i)+\sum_{j\ne i} I(d_i+d_j).
$$

Indeed dual weights are $-h_i$ and exterior-square weights $h_i+h_j$, each times the corresponding index. For $d=(1,1,1,-2,-1)$, writing $x=50,y=25$, the first three entries are $-x+2y+x+0=2y$, the fourth is $-y+3x+y=3x$, and the fifth $-x+y$. Thus

$$
\begin{aligned}
C&=(50,50,50,150,-25),\\
Y_6\cdot C&=-300+450-75=75 .
\end{aligned}
$$

Here and below the dot uses diagonal entries. The two relative readings are $75,175$, giving the same $-6(75)+3(175)=75$. The full indices are $(225,250)$ and $-225+2(250)=275$ is divisible by five.

For the electromagnetic $d=(1,1,1,-3,0)$, a color entry is $-x+2y+y+x=3y$, the fourth $-y+3y+y=3y$, the fifth $3x+y$. Thus $C=(75,75,75,75,175)$, the weak difference is $-100$ and the central charge is $300$. The indices $(175,325)$ again give trivial fifth-root character. These computations use different embeddings of the same magnetic table.

**Changing the spin structure.**

We give an existence argument that needs no equality of periodic and twisted indices. Fix any spin signs $\eta$ and either embedding. For each of the 16 choices

$$
s_i=\pm1,\qquad \prod_{i=1}^5 s_i=1
$$

multiply the fundamental links across each negative-spin wrap by $\operatorname{diag}(s_i)$, using the same matrix in every such direction. Denote the field by $U_s$. These are still block links. The fifth shift is always reconstructed after this change.

All required kernels here are invertible. To see this, work in the ring of algebraic integers of $\mathbb Q(i,\zeta,\sqrt5)$ with $5$ inverted, modulo a prime above $2$ (such a prime exists since $2$ is a nonunit and $5$ is coprime to it). Entries of all shifts and adjoints belong to the ring, including the spin signs, conjugate and pair representations. So do the Pauli matrices. For $\mu\le4$, $20(v_\mu-I)$ has entries divisible by $2$, since $5(1-1/\sqrt5)=5-\sqrt5$ belongs to twice the ring by integrality of $(1+\sqrt5)/2$. The same holds for $v_5$ by summing and including the integer identity term. The adjoint coefficients have the same divisibility. Consequently $40H_R^W$ reduces to $61\chi\otimes I$, invertible since $\chi^2=I$. The determinant before reduction is nonzero. This proves a gap in the finite-matrix sense, without estimating its size or counting signs.

Let $C_\eta(s)$ denote the **central charge** at $U_s$ for spin $\eta$. A weight of $D^*$ or $\wedge^2D$ sees the extra sign $\xi(s)=s_i$ or $s_i s_j$, respectively. Each is a nontrivial character of the 16-element group (flip one selected and one unselected sign), hence takes either value eight times. For $\xi=+1$ that weight sees its unmodified spin-$\eta$ shifts. For $\xi=-1$ the two minus signs cancel at every negative-spin wrap, so the shifts are precisely the periodic ones. This holds also on the fifth path. Additivity of block charges gives

$$
\frac1{16}\sum_s C_\eta(s)= \frac12\big(C_\eta(\mathbf1)+C_{\rm per}(\mathbf1)\big).
$$

If $C_\eta(\mathbf1)\ne0$, the identity sign field already supplies the witness. If $C_\eta(\mathbf1)=0$, the average is $C_{\rm per}(\mathbf1)/2$. The periodic charge is $75$ or $300$, so at least one $C_\eta(s)$ is nonzero. This does not identify the twisted index at the original unmodified field.

The constant circle $\exp(i\theta Y_6)$ has period $2\pi$ and fixes **every** block field. The finite gapped projectors are smooth by resolvent integration and commute with this circle. Their ranks in each fixed circle weight space are continuous integers, hence constant on connected gapped components. Such components are open since the gap condition is open in a manifold. The charged examples therefore give open sets, including nondiagonal perturbations, of positive product $G$-Haar measure. This conclusion survives any strictly positive continuous density there. It assigns no probability under a signed functional or the different $SU(5)$ law. Even an almost-everywhere equivariance requirement for a nowhere-zero volume fails on such a component under that measure, since one fixed constant rotation with nontrivial character suffices. Any positive number of identical copies multiplies the nonzero continuous charge.

The frame equations make an equivariant isomorphism from the trivial scalar line equivalent to an equivariant nowhere-zero section, by taking the image of $1$ or multiplying by that section. Multiplying a section by $w_\sigma$ changes neither cocycle. At $t=0$ choose $N=5$ and $a=\beta/5$ with $\beta$ above the strict threshold above. On precisely the charged backgrounds just constructed even the fixed-link scalar including gauge factors is strictly positive for the matching time sign. Yet the section equation forces zero. This separates a measure volume from the value of an integral computed using a volume.

:::

**What if we also fix a weak doublet?**

The center fixes every link but multiplies a nonzero weak vector by $t^3$. Only the elements with $t^3=1$ still fix every pair. With the periodic numerical inputs above and the second weak vector $e_2$, both magnetic fields have pair stabilizer $(A,\operatorname{diag}((\det A)^{-1},1))$ with $A\in U(3)$. Subtracting the fourth exponent from a color exponent gives $50-150=-100$ and $75-75=0$, respectively. Even with link charge $300$ in the second field, the parallel doublet supplies the phase through the hundredth power of its common rotation.

Exchanging the magnetic entries on axes three and four of the first field gives periodic central charge $-425$, nonzero modulo three. The [proof for pairs](appendix-h-native-higgs-weyl-line.md#pf-ou-apph-native-higgs-weyl-line) extends this test to every spin structure using the sixteen sign fields. The obstruction holds on an open set of positive product Haar and round measure.

Let $\delta$ be the largest transport error of the unit Higgs columns in the four coordinate directions and $\Delta>0$ the smaller absolute gap of the two kernels. For $\delta<1$ and $b(\delta)=4\delta(1+\sqrt{1-\delta^2/4})<\Delta$, [@thm-ou-apph-native-higgs-weyl-line] gives a smooth equivariant unit volume with path gap at least $\Delta-b(\delta)$. This includes equality in $8\delta\le\Delta$ and requires no numerical inertia table.

**What else does a chiral measure require?**

For a joint theory one would need a common action and background map with boundary conditions, fifth path, masses and source fields specified, and a factorization with the actual light projectors, zero-mode insertions and Jacobians. A compensating line would need reciprocal $\tau,\alpha$ up to frame changes. Evaluation then trivializes the tensor product, even though neither factor can have an equivariant unit on a charged component. Decoupling that leaves a standalone smooth local Weyl measure requires more than a nonzero paired amplitude.

[H.4.5](appendix-h-h16-common-sources.md#sec-ou-apph-h16-volumes) computes the actual volume element and reciprocal transport for a common Dirac field. Identifying those variables with wall variables also requires a comparison of insertions. [H.4.3](appendix-h-h16-common-sources.md#sec-ou-apph-h16-site-products) keeps sources after the site gates alone and [H.4.4](appendix-h-h16-common-sources.md#sec-ou-apph-h16-auxiliary) keeps them after all fifteen layers.

For precision, on a connected gapped domain take a piecewise smooth path of projectors $P_s$ and solve $\dot Q=[\dot P_s,P_s]Q$, $Q(0)=I$. Here $Q$ denotes transport. The generator is skew-adjoint. Differentiating $P_s^2=P_s$ gives $P_s\dot P_sP_s=0$ and $[[\dot P_s,P_s],P_s]=\dot P_s$, hence $Q(s)^\dagger P_s Q(s)=P_0$. On a loop the top wedge returns by

$$
\det(1-P_0+P_0Q(1)).
$$

Take the product with reference factors and reciprocals according to the relative orientation above. A proposed smooth multiplicative path phase, used to divide this transport, must agree with its return on **every** loop. Conversely, under that condition transporting an initial unit and dividing by the phase is path independent by concatenation with the reversed competing path. Smooth local paths give a smooth unit for phases from a smooth one-form. Gauge-related endpoints must also satisfy the gauge cocycle, including infinitesimal gauge variation, and one must prove spacetime locality of the current and projectors on the proposed domain. Individual finite matrix gaps give no volume-independent locality estimate here.

This is the line-level integrability test in Lüscher [6, §§5–6], whose gauge-current equation (5.10) and loop identity (6.6) are separate requirements. His admissibility bound (2.1) concerns uniform control of the Dirac operator. Yuan [7, §2.1 and Theorem A] treats a hypercubic Wilson operator at mass and Wilson parameter one with sufficiently small plaquettes. Neither hypothesis set supplies a measure on this rough five-step domain. Cancellation of a stabilizer charge alone verifies neither global transport nor locality.

For the Higgs pairs above, [@thm-ou-apph-native-higgs-current-locality] meets both tests when $\delta<2$ and the entire alignment path is gapped. With $\nabla\sigma=i j\sigma$, the phase $\exp(-i\int j)$ has the positive determinant in the denominator, with gauge-related endpoints identified by the inverse transformation. The site Ward identity includes both link and Higgs variations. At fixed $\delta\le d_*<2$ and path gap at least $g>0$, the projector kernel decays exponentially with site distance and the first variations of current coefficients decay exponentially with support distance, uniformly in volume. See [Sections 4 and 5 of the proof](appendix-h-native-higgs-current-locality.md#pf-ou-apph-native-higgs-current-locality).

The local gauge–Higgs law of [@thm-ou-apph-native-higgs-positive-weight] supplies both margins throughout its support. At fixed bare parameters, exact transports of smooth fields on finer lattices let us [test the propagation metric](appendix-h-native-principal-geometry.md#sec-ou-apph-native-principal-periodic) inside that support. Two transverse color fields with the same wave covector cost the same on each plaquette. Their costs in the metric shared by the five-step Weyl fields and the flat Regge lattice differ by a factor of five. Assigning a separate positive stiffness to each of the six coordinate planes preserves the discrepancy.

The finite dynamical wall thus resolves the time-regulator part of [Question 2](ch07-chiral-three-generations.md#prob-ou-ch07-chiral-selection). The stabilizer obstruction concerns this specified overlap line on the indicated domain. A changed domain, a different boundary Wilson problem or a transforming complementary sector needs its own comparison and a dynamical proof of what remains light. Charged mirror decoupling, a relativistic continuum limit, Lorentz symmetry, generation selection and a physical cutoff do not follow. The supplied Riemann hypothesis plays no role in these finite arguments. The broader accounting remains 4/4 MODEL and 0/4 first principles.

## H.3.3 Sources and scope {#sec-ou-apph-h16-sources}

The [normal-state question in H.7](appendix-h-native-gauss-finite-energy.md#sec-ou-apph-native-gauss-result) uses the Gauss projection at every vertex as in H.3.1. On the six-site box it quantizes six fixed-radius Higgs orientations alongside the seven quantum links and the full 192-mode wall. Round Laplacians at the sites and the link Casimirs together measure the kinetic cost of preparation. This extra kinematic assumption leaves the Hamiltonian $H$ and the projected thermal trace here unchanged.

The model and finite data come from [Chapter 7](ch07-chiral-three-generations.md#sec-ou-ch07-smg-fock-gap-and-wall-stability) and [Appendix A.9](appendix-a.md#sec-ou-appa-period-five-cartan-readings). The [rough overlap index](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-rough-overlap-index.py) supplies the field, stencil and fiber inertia. The [magnetic Weyl index](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-magnetic-weyl-index.py) supplies the magnetic blocks, inertia and stabilizer weights.

1. M. Lüscher, R. Narayanan, P. Weisz and U. Wolff, [The Schrödinger functional — a renormalizable probe for non-abelian gauge theories](https://arxiv.org/abs/hep-lat/9207009), §4.2, pure gauge transfer and projection.
2. B. K. Driver and B. C. Hall, [Yang–Mills theory and the Segal–Bargmann transform](https://arxiv.org/abs/hep-th/9808193), §6, compact heat distributions.
3. F. Palumbo, [The transfer matrix with Kogut–Susskind fermions](https://arxiv.org/abs/hep-lat/0208005), (20)–(22), coherent resolution and overlap. We use the identities independently of the flavor-basis action.
4. L. Birke and J. Fröhlich, [KMS, etc.](https://arxiv.org/abs/math-ph/0204023), §3.1, reflected thermal Green functions.
5. V. A. Zagrebnov, [Trotter–Kato product formulae in Dixmier ideal](https://arxiv.org/abs/1812.11411), §4, lifting product estimates.
6. M. Lüscher, [Weyl fermions on the lattice and the non-abelian gauge anomaly](https://arxiv.org/abs/hep-lat/9904009), §§2, 5–6, 8.
7. X.-B. Yuan, [Anomaly cancellation and the existence of gauge-invariant Weyl measures on the lattice](https://arxiv.org/abs/2612.01398v1), §2 and Theorem A.
