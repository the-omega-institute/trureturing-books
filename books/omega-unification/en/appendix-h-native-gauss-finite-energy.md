# Normal Gauss states, kinetic cost and the persistence test on a gauge–Higgs box {#sec-ou-apph-native-gauss-finite-energy}

Can a normal state satisfying Gauss's law reproduce either complete preparation in [H.7](appendix-h-native-gauge-higgs-preparation.md#sec-ou-apph-native-box) once the six Higgs orientations join the seven quantum links of [H.3](appendix-h-h16-euclidean-regulator.md#sec-ou-apph-h16-thermal)? **Neither law is normal in this representation. Yet finite-energy pure Gauss states reproduce both response frequencies exactly at sufficiently small positive width.** Perfect alignment itself then has probability zero. Fixing the site frames leaves finitely many orbit values. A plaquette determinant detects their singularity and gives an inverse-square energy cost for approaching them. Averaging localized probability densities over frames and taking a square root gives physical vectors. The gap between the four native alignments then protects the original matter test.

## 1. The result {#sec-ou-apph-native-gauss-result}

We follow the numbering of the original [hypotheses and theorem](https://github.com/the-omega-institute/trureturing-books/blob/997c2d16de78ce538292a5e9da35dd9ac72a0ce8/books/omega-unification/en/appendix-h-native-gauss-finite-energy.md#L5-L65) and [complete proof](https://github.com/the-omega-institute/trureturing-books/blob/997c2d16de78ce538292a5e9da35dd9ac72a0ce8/books/omega-unification/en/appendix-h-native-gauss-finite-energy.md#L67-L565). [Section 2](#ou-apph-native-gauss-realization) gives a criterion for normal realization and [§3](#ou-apph-native-gauss-records) applies it to the two native orbit laws. [Section 4](#ou-apph-native-gauss-localization) constructs localized states and [§5](#ou-apph-native-gauss-cost) bounds their cost from below. [Section 6](#ou-apph-native-gauss-response) estimates the response and [§7](#ou-apph-native-gauss-width) shows why finite energy suffices to preserve the crossing frequencies.

Use the open $3\times2\times1$ box at instruction epochs. Write $G=S(U(3)\times U(2))$, with blocks $V,W$. The configuration $a$ consists of seven stored links and six unit columns $\xi_x\in\mathbb C^2$, with $\phi_x=\rho\xi_x$, $\rho>0$. Put

$$
\mathcal C=G^7\times(S^3)^6,\qquad
\mathcal G=G^6,\qquad Y=\mathcal C/\mathcal G,\qquad \pi(a)=[a].
$$

Use product probability Haar and round measure $m$, the product metric with link norm squared $-2\operatorname{Tr}(A^2)$ on skew-Hermitian generators and unit round site metrics, and the minimum distance between orbits $d_Y$. Write $\bar m=\pi_*m$. For probabilities on $Y$, $W_1$ is the infimum of mean $d_Y$ over couplings. Section 2 specifies the full 192-mode wall, the action at **all** vertices, the invariant projection $P$ and kinetic form $\mathfrak k$ with positive link and site coefficients $a_e,b_x$. A normal physical state is a positive trace-class operator $\sigma$ of trace one with $P\sigma P=\sigma$. Write $\nu_\sigma$ for its configuration law on $Y$ and $\mathcal E(\sigma)$ for its kinetic expectation.

Let $\nu_+,\nu_0$ be the orbit laws of the persistent and source-posterior preparations of §3, with the entire stationary 22-instruction record. By the frozen classical RH theorem, the nontrivial zeta zeros have the form $1/2+i\gamma_\ell$. Index them with both signs and each slot of analytic multiplicity. Take $p_\ell>0$, $\sum p_\ell=1$, and $z_\ell=\kappa|\gamma_\ell|$ with $0<\kappa<\infty$. For the first tree bond from $y=x_0$ to $x=x_1$ put

$$
X=\operatorname{Re}(\xi_x^\dagger W(U_{xy})\xi_y),\qquad
A_i=\nu_i\{X=1\}\quad (i=+,0),\qquad \Delta=A_+-A_0.
$$

In the ordinary static log matter trace $F_M$ of §6, multiply just these endpoint columns by real amplitudes $p_x,p_y$. Take either $\mathcal R=[p_xp_y]$ at zero or $\mathcal R F=\tfrac14\sum_{s,v=\pm1}svF(s,v)$. Use $M=1,2,\ldots,\infty$ slices with $1/\infty=0$ for exact evolution, independent inverse temperature $\beta$, unit pair strength, $g>0$, real hopping $t$, complex sterile parameter $\mu_{\rm M}$ and complex Yukawas. Define

$$
\begin{aligned}
m_1&=|y_\nu|^2+|y_e|^2+3|y_u|^2+3|y_d|^2,\\
K&=t^2m_1\rho^2/12,\qquad K_M=K(1+2/M^2),\\
B_{\mathcal R,M,\beta}&=\{\mathcal R F_M>(11/12)\beta^4 K_M\}.
\end{aligned}
$$

The calibration of H.7.3 uses $R=\log(3/2)/C_*$ with the explicit generator bound (14) below. Its strict range is

$$
K>0,\qquad 0<\beta\le R/2,\qquad 24(\log 2)\beta^2< K R^6. \tag{1}
$$

::: {.theorem #thm-ou-apph-native-gauss-finite-energy title="Normal Gauss states, kinetic cost and threshold frequencies for the native preparations" status="written-proof" proof="pf-ou-apph-native-gauss-finite-energy" repository="https://github.com/the-omega-institute/trureturing-books" source="Native normal Gauss-state theorem, §1" request="https://github.com/the-omega-institute/trureturing-requests/issues/2295"}
In these kinematics the following statements hold.

**1. Exact realization.** A probability $\nu$ on $Y$ is realized by a normal physical state on all bounded invariant Borel configuration readings exactly when $\nu\ll\bar m$. For $h=d\nu/d\bar m$, finite kinetic realization is equivalent to $\sqrt{h\circ\pi}$ belonging to the scalar form domain. Its form value is the minimum kinetic expectation. Both native laws have the same finite orbit support of $\bar m$-measure zero. Even agreement on every continuous invariant reading is impossible for a normal state.

**2. Approximation cost.** For either $i$ and every $\varepsilon>0$, put $r=\min(\varepsilon,1)$. There is a pure normal physical state $\sigma_{i,r}$ whose law couples to the original record with orbit displacement **strictly less than** $r$ almost surely and whose energy is at most $C_{\rm loc}/r^2$ with (10). For a continuous reading $f$ the expectation error is at most its modulus of continuity $\omega_f(r)$. Conversely, for either target and any normal state, writing $w=W_1(\nu_\sigma,\nu_i)$, $c=6/\sqrt{60}$ and choosing either square $p$,

$$
0<w\le 1/(4c)\quad\Longrightarrow\quad
\mathcal E(\sigma)\ge\frac{\sum_{e\in p} a_e}{1024\,w^2}. \tag{2}
$$

Thus the minimum cost at accuracy $W_1\le r$ is attained for every $r>0$ and has order $r^{-2}$ as $r\downarrow0$. Weak recovery forces diverging energy. Total variation distance from the target stays one.

**3. Exact threshold frequencies.** We have $\Delta>0$. Under (1), for both probes and all slice counts including exact evolution, the following implication holds simultaneously.

$$
\begin{gathered}
B_*=-\log(1/2+\log(3/2)),\qquad
\sqrt{5/2}\,r\le\frac1{12}-\frac{2B_*\beta^2}{K R^6}\\
\Longrightarrow\quad
\nu_{\sigma_{i,r}}(B_{\mathcal R,M,\beta})=\nu_i(B_{\mathcal R,M,\beta})=A_i .
\end{gathered} \tag{3}
$$

The upper bound on $\sqrt{5/2}\,r$ exceeds $(1-B_*/\log 2)/12>0$. Section 7 gives a larger angular allowance, the equality boundaries and error bounds for general widths and couplings. At every positive width the exact event $X=1$ has probability zero. Thus a fixed finite energy budget suffices for the full family of threshold probabilities at fixed calibration.

:::

::: {.proof #pf-ou-apph-native-gauss-finite-energy}
The orientation coordinates and kinetic prescription are **MODEL** assumptions. The deductions are written proofs (**ARGUED**). H.3 gives the link representation, [H.7.3](appendix-h-native-gauge-higgs-preparation.md#thm-ou-apph-native-gauge-higgs-preparation) supplies the two records and their strict contrast, and [H.6.6](appendix-h-h16-spectral-higgs.md#sec-ou-apph-h16-spectral-response) supplies the background response. The joint conclusion concerns the laws these data induce on physical states. The ordinary trace remains inside a scalar multiplication observable throughout.

<a id="ou-apph-native-gauss-realization"></a>

**2. What a physical density operator can realize**

<a id="ou-apph-native-gauss-domains"></a>

**2.1. Representation and domains**

Store $U_{xy}$ from $y=x+\hat\jmath$ to $x$ once per bond, using its inverse for reverse transport. Write $D_5=V\oplus W$ also for the defining space. As in H.3.1 and H.6.1–3 set

$$
\begin{aligned}
R_{16}&=\wedge^2 D_5\oplus D_5^*\oplus\mathbf1,\qquad L_{32}=R_{16}\otimes I_2,\\
\mathcal F&=\wedge^\bullet\!\left(\bigoplus_{x=1}^{6}\mathbb C^{32}\right),
\qquad \mathcal H=L^2(\mathcal C,m;\mathcal F).
\end{aligned}
$$

Here the sum runs over the six sites, $\dim\mathcal F=2^{192}$, and the two spins are spectators for the group. For $k=(k_x)\in\mathcal G$ use

$$
(ka)_{xy}=k_x U_{xy} k_y^{-1},\qquad (ka)_x=W(k_x)\xi_x,\qquad
(\mathcal U_k f)(a)=\Gamma\left(\bigoplus_x L_{32}(k_x)\right)f(k^{-1}a).
$$

The exterior lift $\Gamma$ includes degree zero. These isometries preserve $m$ and give a strongly continuous unitary representation by uniform continuity on continuous sections and density in $L^2$. With probability Haar $dk$, inversion gives $P^*=P$ for $P=\int\mathcal U_k\,dk$, translation gives $\mathcal U_hP=P$, and $P$ fixes every invariant vector. Hence $P^2=P$ and $P\mathcal H$ is the full Gauss space. This uses the projector principle of Lüscher et al., §4.2 (4.7), with the actual matter and column actions above. The common central circle fixing links generally rotates the columns. The link-only occupation argument of H.5.3 cannot be imposed on these sections.

The H.3 block norm convention makes the link Casimir $C_{2,e}$ the negative sum of squares of an orthonormal invariant frame. The cover from $SU(3)\times SU(2)\times U(1)$ given by $(A_3,A_2,z)\mapsto(z^{-2}A_3,z^3 A_2)$ is onto by taking $z^6=\det W$. For color and weak highest weights $(p',s'),l$ and circle charge $q'$ use nonnegative integral weights and integral charge with $2(p'+2s')+3l+q'\equiv0\bmod 6$, the condition that the kernel act trivially. H.3.1 gives

$$
c_\lambda=\frac{p'^2+p's'+s'^2+3p'+3s'}3+\frac{l(l+2)}4+\frac{q'^2}{60}.
$$

In particular $iY_6/\sqrt{60}$ is unit for $Y_6=\operatorname{diag}(-2,-2,-2,3,3)$. The unit sphere in $\mathbb C^2$ identifies with $SU(2)$ by $\xi\mapsto(\epsilon_2\bar\xi,\xi)$, $\epsilon_2=\left(\begin{smallmatrix}0&1\\-1&0\end{smallmatrix}\right)$. The two column differentials have equal norms, so the weak group metric is four times the round metric. Thus the **positive** round Laplacian $-\Delta_x$ has eigenvalues $l_x(l_x+2)$ by the same $SU(2)$ formula. Haar here is normalized round volume. Both the cover and these spheres are connected.

Take fixed finite $a_e,b_x>0$, for example $a_e=u^2/2$ with $u>0$ as in H.3, and $b_x=1$. Define

$$
\begin{aligned}
\mathsf T&=\sum_e a_e C_{2,e}+\sum_x b_x(-\Delta_x),\\
\mathfrak k(f)&=\int\left(\sum_e a_e|\nabla_e f|^2+\sum_x b_x|\nabla_x f|^2\right)dm .
\end{aligned} \tag{4}
$$

Tensor products of the probability-Haar Peter–Weyl basis $\sqrt{d_\lambda}\lambda_{ij}$ ($d_\lambda=\dim\lambda$) on each factor and occupation vectors give a complete eigenbasis. With $\Lambda=\sum_e a_ec_{\lambda_e}+\sum_x b_x l_x(l_x+2)$, the nonnegative self-adjoint operator and closed form domains require squared coefficients summable against $1+\Lambda^2$ and $1+\Lambda$, respectively. Finite expansions are cores by truncation. Integration by parts gives (4) on smooth sections, which lie in the operator domain since the smooth differential expression is in $L^2$ and its coefficients are $\Lambda$ times the original ones. Thus the form domain is the completion in the first Sobolev norm, denoted $H^1$ (the positive coefficients give equivalent norms). This also describes the scalar form. The isometric actions preserve each factor Laplacian and its spectral spaces, hence both domains. The physical domains are their projections by $P$, with projected cores. H.3 quantizes the links and wall. The six round coordinates here add no radial variables and specify no replacement Hamiltonian.

The orbit metric is $d_Y([a],[b])=\min_k d(a,kb)$, with $d$ the product Riemannian distance. Compactness gives attainment, zero distance identifies a single orbit, and the isometries give the triangle inequality. The continuous surjection from compact $\mathcal C$ makes $Y$ compact with its quotient topology. For bounded Borel $f$ the orbital average $[a]\mapsto\int f(ka)\,dk$ is well defined and Borel. This holds first for continuous $f$ by continuity, then for all bounded Borel $f$ by the bounded monotone class theorem. Hence invariant Borel functions descend. For such a function $f$ multiplication $M_f$ is bounded, commutes with $P$ and acts on $P\mathcal H$. An invariant indicator gives an orthogonal projection, possibly zero. The averaging construction also defines the unique invariant lift of a law on $Y$, by integrating these orbital probabilities. Uniqueness follows by first averaging the test under any invariant lift. This uses neither a free action nor a choice of representatives on the whole quotient.

<a id="ou-apph-native-gauss-density"></a>

**2.2. Exact and finite-energy realization**

Diagonalize a positive trace-one trace-class operator as $\sigma=\sum_j s_j|\psi_j\rangle\langle\psi_j|$ on the separable space $\mathcal H$, omitting zero eigenvalues. The $\psi_j$ are orthonormal, $s_j>0$ and $\sum_j s_j=1$. The series converges in trace norm, with tail norm equal to omitted mass. By the compact self-adjoint spectral theorem and the trace ideal and basis formulas in Teschl, §6.3, Corollary 6.14 and Lemmas 6.15–16, for bounded Borel $f$,

$$
\begin{aligned}
H_\sigma(a)&=\sum_j s_j\|\psi_j(a)\|_{\mathcal F}^2,\qquad
\operatorname{Tr}(\sigma M_f)=\int f H_\sigma\,dm,\qquad
\nu_\sigma=\pi_*(H_\sigma m),\\
\mathcal E(\sigma)&=\sup_{L>0}\operatorname{Tr}(\sigma\min(\mathsf T,L))
=\sum_j s_j\mathfrak k(\psi_j).
\end{aligned} \tag{5}
$$

Tonelli gives integral one and finiteness almost everywhere for $H_\sigma$, so bounded tests are absolutely integrable. Monotone convergence in the kinetic basis and then in $j$ gives the second line, with infinite form cost outside its domain. No product of unbounded operators is assumed trace class. The same identities hold for any countable convex sum of unit-vector states by applying the bounded formulas before the limit.

The condition $P\sigma P=\sigma$ is equivalent to $P\psi_j=\psi_j$ for every positive eigenvalue, by applying $P$ to the eigenvector equation and conversely summing. Commutation alone fails this test. For example the constant sections with one fixed-spin $e^c$ particle at one site span a line transforming by $\det W(k_x)$, a nontrivial character. Its rank-one projector commutes with the action and has zero Gauss compression. For physical $\sigma$, $H_\sigma m$ is invariant by the unitary fiber action and change of variables, hence the unique invariant lift of $\nu_\sigma$. In all cases $\nu_\sigma\ll\bar m$. Conversely, if $\nu=h\bar m$, take a nonnegative Borel version and the section $\sqrt{h\circ\pi}\,\Omega$ with unit exterior vacuum $\Omega$. This is an invariant unit vector with the required law. Its projector is positive, has trace one and is supported on $P\mathcal H$. The vacuum supplies a fixed vector even at exceptional stabilizers.

For finite cost, put $U=(\sqrt{s_j}\psi_j)_j$ with values in the Hilbert direct sum. Its squared $H^1$ norm in the weighted convention is $1+\mathcal E(\sigma)$. The scalar function $\|U\|$ has form at most $\mathcal E(\sigma)$. Here is the argument, in the spirit of the Hoffmann–Ostenhof inequality (Lewin, Lieb and Seiringer, (4) and Theorem 11, for Euclidean particle densities). Approximate $U$ in the form norm by finite smooth arrays, first truncating the summable norms and then using the cores. On an array $V$ use $(\|V\|^2+\eta^2)^{1/2}$, $\eta>0$. Its derivative in any unit frame direction $D$ is $\operatorname{Re}\langle V,DV\rangle/(\|V\|^2+\eta^2)^{1/2}$, bounded by $\|DV\|$. The approximating norms converge in $L^2$ to $\|U\|$ as the arrays converge and $\eta\downarrow0$. Lower semicontinuity follows by taking finite spectral sums in (4) and then their supremum. For a physical realization the invariant lift has density $h\circ\pi$, so $\|U\|=\sqrt{h\circ\pi}$ almost everywhere. The vacuum section attains the lower bound whenever finite, proving part 1's criterion.

More precisely, for fixed $\eta$ the derivative formula passes to $U$ in $L^2$ by taking an almost everywhere convergent subsequence of arrays, using bounded normalized factors and strong convergence of derivatives. Letting $\eta\downarrow0$ by domination gives the formula with denominator $\|U\|$ where positive and derivative zero elsewhere. Equality in the bound holds precisely when in each frame direction $DU$ is a real multiple of $U$ wherever $U\ne0$ and vanishes on $\{U=0\}$, almost everywhere, by real Cauchy–Schwarz and positive coefficients. Zero kinetic cost means support on constant sections by the zero eigenvalues in (4), hence on constant invariant fiber vectors for physical states. Their law is $\bar m$, itself realized at zero cost.

<a id="ou-apph-native-gauss-records"></a>

**3. The two native records**

<a id="ou-apph-native-gauss-flow"></a>

**3.1. Addresses, flow and the retained draw**

Use Hamilton quaternions, $q\cdot r=\operatorname{Re}(q\bar r)$, and the signed set $Q=S^3\cap\mathbb Q^4$. Write $\mathcal B=\{\pm1\}^3$ as imaginary quaternions in the $i,j,k$ basis. At every source keep all 64 ordered slots $a'=(\alpha,b)\in\mathcal B^2$, even for coincident successors. The principal roots and half step of H.7.1 are

$$
v_b=(3+b)/\sqrt{12},\quad v_b^2=(1+b)/2,\quad
M_{a'}q=v_\alpha q\bar v_b,\quad
s_{a'}(q)=q\cdot M_{a'}q=\frac{9+\alpha\cdot(qb\bar q)}{12}.
$$

Indeed $b^2=-3$, the roots are units with positive real part, and the two denominators multiply to 12. The inverse address is $(-\alpha,-b)$. The dot product lies between $-3$ and $3$, so the individual guard $0<s<1$ removes exactly $\alpha q=qb$, at most one $\alpha$ per $b$. Both $1/2$ and $2/3$ are legal. No guard is imposed on the combined step. Give every forbidden slot zero mass without evaluating its weight.

For least denominator $d$ put $n=\nu_3(d)$ and $d_0=d/(2^{\nu_2(d)}3^n)$, using prime valuations. The minimum denominator under bilateral Hurwitz units (the eight signed coordinate units and the sixteen units with coordinates $\pm1/2$) is $h_q=d_0 3^n$. On legal slots put

$$
\begin{aligned}
Z_0&=\sum_{q\in Q}h_q^{-6},\qquad \mu(q)=h_q^{-6}/Z_0,\qquad
c_q=\frac{d_0^{-6}}{(400/3)Z_0},\\
e(s)&=\max(0,-\nu_3(s)),\qquad
F(s)=
\begin{cases}
27^{-e(s)}&e(s)\ge1,\\
74/9&e(s)=0,\ s\ne1/2,\\
148/9&s=1/2 ,
\end{cases}\\
L(q,a')&=c_qF(s_{a'}(q)).
\end{aligned} \tag{6}
$$

Appendix A below verifies the height and counts underlying (6). There are at most $288(2h+1)^4$ points of height $h$ by counting numerator vectors and using the common sign kernel of the two groups of order 24. Thus $0<Z_0<\infty$. The legal sum of $F$ is $(400/3)3^{-6n}$, giving row sum $\mu(q)$. The step and inverse have entries in $\mathbb Z[1/6]$, so $d_0$ is constant across an edge. Reversal preserves $s$ by isometry and hence $L$ in each slot. Group by attained legal overlaps $s\in I$ to obtain $r_s=\sum_{q,a':s_{a'}(q)=s}L(q,a')$, a strictly positive probability on a countable set.

Use the classical RH theorem [@thm-ou-ch03-imported-rh] in Chapter 3, §3.1, solely for the form $1/2+i\gamma_\ell$ of nontrivial zeros. Conjugation preserves orders of vanishing by the real Dirichlet coefficients and continuation. For $\operatorname{Re}s>0$ away from 1 the identity

$$
(1-2^{1-s})\zeta(s)=\sum_{j\ge1}\big((2j-1)^{-s}-(2j)^{-s}\big)
$$

extends from $\operatorname{Re}s>1$ since each pair is $\int_{2j-1}^{2j}s x^{-s-1}dx$ with a summable bound on compact subsets. At $1/2$ each pair is positive and $1-\sqrt2\ne0$. Separately, Brent, Platt and Trudgian, §2 (4)–(6), give the positive-ordinate count with multiplicity and half endpoint weight as $T(\log(T/(2\pi))-1)/(2\pi)+7/8+O(\log T)$. Bracketing the full endpoint count by these counts at $T\pm1$ preserves the error by the derivative of the main term, as in Appendix C (9)–(10). Hence there are countably infinitely many occurrences with unbounded absolute ordinates, each finite and nonzero. No simplicity or ordinate moment is used.

Index both signs and every multiplicity slot by $\ell\in\mathcal O$. For the $p,\kappa$ of §1 use the common scaling of *Unique scaling and common weights for the native half-step flow*,

$$
\begin{aligned}
T_{s\ell}&=A_s B_\ell s^{z_\ell},\quad
\sum_\ell T_{s\ell}=r_s,\quad \sum_s T_{s\ell}=p_\ell,\qquad
w(s)=F(s)A_s/r_s,\\
D_z(q)&=\sum_{a'\ {\rm legal}}w(s_{a'}(q))s_{a'}(q)^z,\qquad
K_z(q,a')=w(s)s^z/D_z(q),\\
E(q,a',\ell)&=L(q,a')T_{s\ell}/r_s=c_q B_\ell w(s)s^{z_\ell},\\
\Pi(q,\ell)&=\sum_{a'} E(q,a',\ell)=c_q B_\ell D_{z_\ell}(q).
\end{aligned} \tag{7}
$$

Here $s=s_{a'}(q)$ in legal entries. Both margins are positive probabilities and every matrix entry $s^{z_\ell}$ is finite and strictly positive. Appendix A proves the exact scaling and exhaustion statements used here. Fix $B_{\ell_0}=1$ at one occurrence. Only the positive ray of $w$ on $I$ matters, with Borel extension one off $I$. The row denominators are positive finite sums at each finite $z\ge0$. Equal tilts have $B_\ell/p_\ell=1/\sum_s A_s s^{z_\ell}$ in common, giving identical conditional histories while retaining separate masses.

Summing $E$ over occurrences recovers $L$, and grouping by $s$ gives each column mass $p_\ell$ by Tonelli. Reversal at fixed mark preserves $E$, so the source and destination each have joint law $\Pi$ with that mark. The persistent draw first chooses $\ell$ with law $p$, then $q_0$ with law $\Pi(\cdot,\ell)/p_\ell$, and retains $\ell$. The diagnostic starts at $\mu$ and at **each source** uses

$$
\pi_q(\ell)=\Pi(q,\ell)/\mu(q),\qquad
\bar K(q,a')=\sum_\ell\pi_q(\ell)K_{z_\ell}(q,a')=L(q,a')/\mu(q).
$$

Indeed (7) gives $E(q,a',\ell)=\Pi(q,\ell)K_{z_\ell}(q,a')$. The diagnostic therefore uses the zero-tilt row with the original $F$. Both preparations give the same signed addressed one-step law. Redrawing from the unconditional prior at each source would generally change it.

<a id="ou-apph-native-gauss-fields"></a>

**3.2. One history for all fields**

Write $a_j=(\alpha_j,b_j)$, $q_{j+1}=M_{a_j}q_j$. Give each successively legal record $d'$ its mass

$$
\begin{aligned}
m_+(d')&=\Pi(q_0,\ell)\prod_{j=0}^{21}K_{z_\ell}(q_j,a_j),\qquad d'=(\ell,q_0,a_0,\ldots,a_{21}),\\
m_0(d')&=\mu(q_0)\prod_{j=0}^{21}\bar K(q_j,a_j),\qquad d'=(q_0,a_0,\ldots,a_{21}).
\end{aligned} \tag{8}
$$

The cylinder formulas at general length are consistent at the last end by row normalization and at the first by stationarity. They give the two-sided stationary laws on countable coordinates by the extension theorem, or by independently running the forward and reversed rows from the sampled middle state with the same retained mark when present. In particular (8) sums to one. For finite $D\subset Q$, $J\subset\mathcal O$, omitting initial states outside $D$ or marks outside $J$ loses at most $\mu(D^c)+p(J^c)$, dropping the second term for the diagnostic. Restricting all 23 states instead costs at most $23\mu(D^c)+p(J^c)$ by stationarity. These are tail estimates on the **unchanged** laws.

Define

$$
H(a_0'+a_1'i+a_2'j+a_3'k)=
\begin{pmatrix}a_0'+ia_1'&a_2'+ia_3'\\-a_2'+ia_3'&a_0'-ia_1'\end{pmatrix},
\qquad \chi(q)=H(q)e_2 .
$$

The basis matrices satisfy the quaternion relations, $H(\bar q)=H(q)^\dagger$, and $\operatorname{Re}\chi(q)^\dagger\chi(r)=q\cdot r$. Let $l_{ji},r_{ji}$ be respectively the products of $v_{\alpha_k},v_{b_k}$ for $i\le k<j$, last factor on the left. Use identities on empty segments and inverses on reversal. Then $q_j=l_{ji}q_i\bar r_{ji}$ by substitution. Label the sites, suppressing the last zero coordinate, by

$$
(x_0,\ldots,x_5)=((0,0),(1,0),(2,0),(2,1),(1,1),(0,1)).
$$

Use $q(x_j)=q_{2j}$, $\xi_{x_j}=\chi(q_{2j})$ and $\phi_{x_j}=\rho\xi_{x_j}$. Each segment with matching signed endpoints gives transport $(I_3,H(l_{ji}))$ in the direction of traversal. Invert as needed for storage. H.7.2 prescribes exactly these segments.

* For $x_j\to x_{j+1}$ use $[2j,2j+2)$ for $0\le j\le4$.
* For $x_5\to x_0$ use $[10,16)$ if $q_{16}=q_0$, otherwise the reverse of $[0,10)$.
* For $x_4\to x_1$ use $[16,22)$ if **both** $q_{16}=q_8$ and $q_{22}=q_2$, otherwise the reverse of $[2,8)$.

Each test controls its own edge. No test discards a record, and the two outcomes may be dependent. Denote this configuration by $\Psi(d')$. The joint mass on a record set $D'$ and Borel configuration set $B$ is $\sum_{d'\in D'}m_i(d')\mathbf1_B(\Psi(d'))$. Replacing $\Psi$ by $\pi\Psi$ gives the joint orbit law and taking all records gives $\nu_i$. Countability gives measurability. Sum masses at all coincidences, including those that arise only after passing to orbits. A change of frame acts on the prepared fields as in §2, with no rationality requirement on the new frame.

<a id="ou-apph-native-gauss-orbits"></a>

**3.3. Finitely many orbits and the obstruction**

Use $k_x=(I_3,H(\overline{q(x)}))$. All columns become $e_2$ in unit coordinates, and every link from $y$ to $x$ becomes $(I_3,H(r_{xy}))$ since $\overline{q(x)}l_{xy}q(y)=r_{xy}$ for its selected segment. This also proves $X=\operatorname{Re}r_{xy}$ on the first bond. Each right product belongs to a finite list determined by the 22 right addresses and two test outcomes. Thus at most $4\cdot8^{22}$ distinct orbits occur. All legal words with specified signed start have positive mass under either law. The orbit support $S$ is therefore the same finite set for both. This reduction is exact even for unbounded marks and denominators.

For completeness, between two such representatives the weak change at $x$ must be $\operatorname{diag}(\zeta_x,1)$ with $|\zeta_x|=1$. The identity color links force a common $V$ by connectedness, hence $\zeta_x=(\det V)^{-1}=\zeta$ everywhere. Thus the two lists agree up to simultaneous conjugation by $\operatorname{diag}(\zeta,1)$ exactly when they are equivalent, since every $\zeta$ can be so lifted. The stabilizer is this common $U(3)$ if all weak matrices are diagonal, and its $SU(3)$ subgroup otherwise, as any nonzero off-diagonal entry forces $\zeta=1$. No orbit weight is divided by a stabilizer volume.

Fix either oriented square $p$, and put $Z_p=\det W(U_p)$ with later transports on the left. This continuous invariant has value one on $S$. Under $m$, conditional on the other links it is Haar on the unit circle. Indeed $\det W:G\to U(1)$ is a surjective character by the cover, and one edge occurs once with exponent $1$ or $-1$. In particular **every** orbit has zero $m$-measure. The event $\{Z_p=1\}$ gives the zero multiplier although the native probability is one. Even the continuous nonnegative function $1-\operatorname{Re}Z_p$ has strictly positive integral for every normal state and zero native mean. This avoids any ambiguity in evaluating an $L^\infty$ equivalence class on a null set. The native functional is defined on pointwise readings, and does not descend to that equivalence class.

Independently, conditional on the other coordinates under $m$, $X$ is a real component of a uniform point of $S^3$. Its level sets are two-spheres or singletons for $|X|\le1$ and empty otherwise, all null. In particular every normal state gives probability zero to $X=\pm1$, the cases of equal and opposite transported unit columns respectively by the squared difference and sum identities. These arguments prove singularity and total variation distance one (supremum over events) for both laws. There is no exception from coincident fields, equal tilts or a special prior.

<a id="ou-apph-native-gauss-localization"></a>

**4. Normalized localization on the full space**

Regard $\mathcal C$ as the compact group $G^7\times SU(2)^6$ in §2, solely to construct coordinates. Its bi-invariant product metric has dimension $N_c=7(9+4-1)+6\cdot3=102$. For a center $b\in\mathcal C$, use $a=b\exp v$, $|v|<1$ in its product Lie algebra. Each link generator has operator norm at most its length divided by $\sqrt2$ and each round generator has operator norm equal to its length. The principal matrix logarithm therefore recovers every component. The path $b\exp(tv)$ has length $|v|$ for $0\le t\le1$.

In left coordinates the differential of $\exp$ is $J_v=\int_0^1 e^{-t\,{\rm ad}v}dt$, obtained by differentiating the power series and collecting the insertion of the variation (equivalently integrating $e^{(1-t)v}(\delta v)e^{tv}$). Invariance makes $\operatorname{ad}v$ skew-adjoint. Diagonalizing each skew-Hermitian block shows that the commutator frequencies are differences of eigenangles, of absolute value at most $2|v|$ by the operator norm bounds. Restriction to the product Lie algebra preserves this bound. For frequency $\theta$ the singular value is $\sin(\theta/2)/(\theta/2)$, with value one at zero. It lies in $[\sin 1,1]$ by concavity of sine on $[0,1]$. Thus this is a chart with

$$
dm(b\exp v)=C_0\,|\det J_v|\,dv,\qquad
(\sin 1)^{N_c}\le|\det J_v|\le1. \tag{9}
$$

Here $C_0$ is reciprocal total metric volume, since the normalized volume is Haar. The chart also extends to a slightly larger ball, by the same argument with radius strictly between 1 and $\pi$. Both $J_v$ and its adjoint fix $v$, so a radial function has the Euclidean radial gradient norm there.

Use the real bump $u_{b,r}(b\exp v)=(1-|v|^2/r^2)_+^3$, zero outside the chart, $0<r\le1$, and set $g_{b,r}=u_{b,r}/\|u_{b,r}\|_{L^2(m)}$. Its extension is $C^2$ by the vanishing derivatives at the edge. It is positive near its center and its squared norm before normalization is at least $C_0(\sin 1)^{N_c}(3/4)^6\operatorname{vol}_{\rm Eucl}(B_{r/2})$. Its gradient is at most $6/r$ on the ball and zero off it. These functions are in the form domain, for example by smoothing the one-variable cutoff inside the larger chart with convergence in $C^1$.

For a sharper ratio set $s=N_c/2=51$, $z=|v|^2/r^2$ and let $J(z)$ be the spherical average of $|\det J_{r\sqrt z\,\omega}|$ over unit directions $\omega$. This is nonincreasing since each frequency scales linearly with $\sqrt z$ and $\sin x/x$ decreases on $[0,1]$ by differentiation. In polar coordinates the squared bump gives the weight $z^{s-1}(1-z)^6J(z)\,dz$ up to normalization. Its squared gradient divided by its square is $36z/(r^2(1-z)^2)$ in the interior. The mean of the increasing function $z/(1-z)^2$ can only decrease upon including $J$. Indeed its covariance with $J$ under the unweighted normalized beta density is nonpositive by averaging the product of the two differences at independent draws and dividing by two. All integrals converge since the remaining power at one is at least four. Without $J$ the mean is $\mathrm B(s+1,5)/\mathrm B(s,7)=s(s+6)/30$ by the beta integral $\mathrm B(a,b)=\int_0^1 z^{a-1}(1-z)^{b-1}dz=(a-1)!(b-1)!/(a+b-1)!$ for positive integers, obtained by integration by parts. Thus with $a_{\max}=\max(\{a_e\}\cup\{b_x\})$,

$$
\mathfrak k(g_{b,r})\le C_{\rm loc}/r^2,\qquad
C_{\rm loc}=\frac65\cdot51\cdot57\,a_{\max}. \tag{10}
$$

The comparison in (10) is strict. Directions with a nonzero sphere component have a nonzero commutator frequency in that $SU(2)$ factor, so on a positive-measure set of directions at least one singular value decreases strictly. Hence $J$ decreases strictly and the covariance is negative. This bound uses only the ambient metric, with no lower bound on orbit volume. The bump transports under every gauge isometry. On links, left and right translations send the coordinate $v_e$ to an adjoint rotation. On a sphere the exponential curve at a column $\xi$ with initial velocity $v'$ is $\cos(t|v'|)\xi+\sin(t|v'|)v'/|v'|$ by the traceless two-by-two exponential, with the constant interpretation at zero. A weak unitary sends this curve to the same formula with transformed data. These transformations preserve the radial cutoff and normalization.

Given a record $d'$ with $b=\Psi(d')$, first choose a probability-Haar frame $k$ and then sample $a$ with density $g_{kb,r}^2$ relative to $m$. This defines a joint classical coupling. Set

$$
\begin{aligned}
H_{i,r}(a)&=\sum_{d'}m_i(d')\int_{\mathcal G}g_{k\Psi(d'),r}(a)^2\,dk,\\
\psi_{i,r}(a)&=\sqrt{H_{i,r}(a)}\,\Omega,\qquad
\sigma_{i,r}=|\psi_{i,r}\rangle\langle\psi_{i,r}|.
\end{aligned} \tag{11}
$$

All integrands are measurable by joint continuity of the translated bumps. The density is invariant by covariance and Haar translation and integrates to one by Tonelli. The result is unchanged by modifying the reference frames. Thus $\psi_{i,r}$ has norm one and lies in $P\mathcal H$, proving positivity, trace normalization and actual Gauss support. No projection of a delta vector or normalization of an orbit integral of amplitudes is required.

At fixed $r$ the bumps and their first derivatives are bounded uniformly in the center by compactness and the positive norm bound. Differentiate $H_{i,r}$ under the probability integral. For a frame direction $D$, writing $\mathbb E$ for the record and frame average and $g$ for the bump after normalization, one has

$$
|D\sqrt{H_{i,r}+\eta^2}|^2
=\frac{|\mathbb E(gDg)|^2}{\mathbb E g^2+\eta^2}
\le\mathbb E|Dg|^2 .
$$

Sum with the weights (4), integrate, and pass to $\eta\downarrow0$ in $L^2$ by the lower semicontinuity of §2.2. This proves (10) for the state. The record-conditional density with its own square root also gives a pure physical state at the same bound. Their convex sum is an alternative physical preparation realizing the same regularized law. Its trace-norm tail is precisely the omitted mass and its omitted energy at most that mass times $C_{\rm loc}/r^2$ by (5). For the pure construction, dropping mass $\delta'$ without renormalizing changes the density by $\delta'$ in $L^1$ and its square root by at most $\sqrt{\delta'}$ in $L^2$. These estimates use (8) with no mark moment. The record remains a classical label in the coupling, with no added quantum register.

The displacement $d(a,kb)$ is at most $|v|<r$ almost surely. Thus the lifted laws converge weakly to the invariant lifts, and on the quotient $W_1<r$ and the error is at most $\omega_f(r)=\sup_{d_Y(y,y')\le r}|f(y)-f(y')|$. In particular a Lipschitz reading costs at most its Lipschitz constant times $r$ in error. For a joint reading of the record and the field the same bound holds with a common modulus, or convergence follows by bounded domination for a uniformly bounded family continuous separately at each record's orbit. There is no claim of convergence to the original framed representatives for noninvariant tests.

In fact, let $\delta_S$ be the smallest distance between distinct points of $S$ (set it to infinity for a singleton). For $2r\le\delta_S$ the open $r$-balls are disjoint, even at equality. Each has exactly its native point mass. Thus nearest-orbit decoding recovers the full discrete law at positive width. Moreover the two regularized orbit laws have precisely the original **mutual** total variation distance in this regime. Conditional on an orbit they use the same kernel, so their distance cannot increase by averaging, and decoding proves the reverse inequality. The distance of each to its own singular target nevertheless remains one.

<a id="ou-apph-native-gauss-cost"></a>

**5. The cost forced by a native plaquette**

On each edge $e$ of $p$ let $D_e$ generate left multiplication by $\exp(itY_6/\sqrt{60})$. Since $Z_p$ contains the character once or its inverse, $D_e Z_p^n=\pm inc Z_p^n$ for integers $n\ge1$ and $c=6/\sqrt{60}$. The character is constant in the two special-unitary directions, meaning the entire color and weak simple factors. Its gradient norm on the product is therefore $2c$ from the four independent edges. Integrating along paths and minimizing over frames gives $|Z_p(y)-Z_p(y')|\le2c\,d_Y(y,y')$. For any state let $D_\sigma=\int|1-Z_p|\,d\nu_\sigma$. This is positive by §3.3 and at most $2cw$ by coupling with either native law. Factoring $1-Z_p^n$ gives $|\int Z_p^n\,d\nu_\sigma|\ge(1-nD_\sigma)_+$.

Haar integration by parts against $Z_p^n$ yields, for a smooth vector $f$,

$$
nc\left|\int Z_p^n\|f\|^2dm\right|
=\left|\int Z_p^n\,2\operatorname{Re}\langle f,D_e f\rangle dm\right|
\le2\|f\|_2\|D_e f\|_2 .
$$

The bounded multiplier and $H^1$ approximation pass this to the form domain by Cauchy–Schwarz. For finite energy use (5), sum with $s_j$, and use Cauchy–Schwarz again, obtaining $nc|\int Z_p^n d\nu_\sigma|\le2(\sum_j s_j\|D_e\psi_j\|_2^2)^{1/2}$. Adding the squared bounds with the four kinetic weights gives

$$
\mathcal E(\sigma)\ge
\frac{c^2 n^2}4\left(\sum_{e\in p}a_e\right)(1-nD_\sigma)_+^2 . \tag{12}
$$

This includes infinite energy trivially. The positive part gives zero when the error estimate reaches one. If $0<D_\sigma\le1/2$, choose $n=\lfloor1/(2D_\sigma)\rfloor$. Since $\lfloor x\rfloor\ge x/2$ for $x\ge1$, we have $v=nD_\sigma\in[1/4,1/2]$. On this interval $v(1-v)$ is increasing and hence at least $3/16$. With $c^2=3/5$, the factor multiplying the sum of the four edge weights in (12) satisfies

$$
\frac{c^2 n^2}{4}(1-nD_\sigma)^2
=\frac{c^2[v(1-v)]^2}{4D_\sigma^2}
\ge\frac{27}{5120D_\sigma^2}>\frac{1}{256D_\sigma^2}.
$$

For $0<w\le1/(4c)$ we have $D_\sigma\le2cw\le1/2$, so $1/(256D_\sigma^2)\ge1/(1024c^2w^2)>1/(1024w^2)$. This gives (2), including its upper endpoint. A single continuous observable tending to its native value suffices to force divergence. In particular arbitrary weak recovery does so. Together with (10) this proves the matching order for $W_1$ accuracy, with positive finite coefficients fixed throughout.

When $nD_\sigma<1$, the bound (12) is strict. Indeed $\operatorname{Re}(1-Z_p^n)<|1-Z_p^n|$ unless $Z_p^n=\pm1$, a null event by absolute continuity of the character law. Also $|1-Z_p^n|\le n|1-Z_p|$. Thus the real part of the $n$th moment strictly exceeds $1-nD_\sigma$. This proves strictness in (2) as well. For $nD_\sigma\ge1$, equality in (12) means precisely zero kinetic cost, characterized in §2.2.

Weak convergence to either finite target also implies $W_1\to0$ directly. Take arbitrarily small disjoint balls about the target points with boundaries of target mass zero. Their masses converge by continuous upper and lower cutoffs, and the mass outside tends to zero. Couple the lesser of each ball mass and its target mass to the center, then couple the vanishing remainder at cost at most the diameter per unit mass. Conversely, splitting any coupling at distance $\eta>0$ bounds continuous-test error by $\omega_f(\eta)+2\|f\|_\infty W_1/\eta$ after taking the infimum. No setwise convergence to the native law or trace-norm convergence of a recovering sequence to a normal state is possible by §3.3 and (5).

Finally minimize energy subject to $W_1\le r$ for any $r>0$. The feasible cost is finite by (11). Replace a minimizing sequence by the invariant scalar square roots times $\Omega$ using §2.2. Each has norm one and bounded form value. In the basis of §2.1 only finitely many eigenvectors have energy below any fixed cutoff, by the displayed eigenvalues and finite multiplicities. Above cutoff $L$ the squared norm is at most the common form bound divided by $L$. A diagonal extraction on finite parts therefore gives strong $L^2$ convergence along a subsequence. Its limit is an invariant unit vector and its cost is lower semicontinuous. Squared norms converge in $L^1$ by Cauchy–Schwarz, so orbit laws converge in total variation. The cost of coupling to the target changes by at most the diameter times that variation. Indeed retain the common part of the first marginal in any coupling by its density relative to that marginal and couple the remaining marginals independently after normalization if their mass is positive. Interchanging the two first marginals gives the reverse bound. Hence the constraint is closed and the minimum is attained. It is zero precisely for $r\ge W_1(\bar m,\nu_i)$ by §2.2. At $r=0$ there is no normal feasible state.

<a id="ou-apph-native-gauss-response"></a>

**6. Which matter response distinguishes the records?**

<a id="ou-apph-native-gauss-contrast"></a>

**6.1. The two target probabilities**

At $q_1=q$ the reversed incoming and outgoing addresses, conditional on $\ell$, are independent with common row $K_{z_\ell}(q,\cdot)$. Indeed their joint mass with $q,\ell$ at values $a',a''$ is $E(M_{a'}q,(a')^{-1},\ell)K_{z_\ell}(q,a'')=\Pi(q,\ell)K_{z_\ell}(q,a')K_{z_\ell}(q,a'')$. Replacing $E,\Pi,K$ by $L,\mu,\bar K$ proves the diagnostic statement. Define $f_z(q,b)=\sum_\alpha K_z(q,(\alpha,b))$ and $\bar f(q,b)=\sum_\ell\pi_q(\ell) f_{z_\ell}(q,b)$. Each component is positive. Negating both triples at a fixed state preserves the overlap and guard, so these probability vectors are even in $b$. For $B=-b_0$, $B'=b_1$ the two-step formula gives

$$
X=\operatorname{Re}(v_{b_1}v_{b_0})=(9+B\cdot B')/12
=1-d_{\rm Ham}(B,B')/6 .
$$

Here $d_{\rm Ham}$ counts unequal coordinates. All four values occur. A match requires no return of the state and no extra left-address test. Negating $B'$ reflects $X$ about $3/4$, preserving the conditional law. Thus both means are $3/4$, the masses in increasing order $1/2,2/3,5/6,1$ are $(A_i,1/2-A_i,1/2-A_i,A_i)$ and

$$
\begin{aligned}
A_+&=\sum_q\mu(q)\sum_\ell\pi_q(\ell)\sum_b f_{z_\ell}(q,b)^2,\qquad
A_0=\sum_q\mu(q)\sum_b\bar f(q,b)^2,\\
\Delta&=\sum_q\mu(q)\sum_b\operatorname{Var}_{\pi_q} f_{z_\ell}(q,b).
\end{aligned} \tag{13}
$$

Each probability sum converges absolutely and is at most one. This is H.7.3's variance identity. We have $\Delta=0$ exactly when at every positive-mass row the vector is constant on posterior support. For unbounded supported tilts this means identical legal overlap histograms for all $b$. Indeed, if the constant component is $h_b>0$ and $n_b(s)$ counts legal left triples at $b$, then $\sum_s(n_b(s)-h_b\sum_{b'}n_{b'}(s))w(s)s^{z_\ell}=0$. On this finite row divide by the largest base to the power $z_\ell$ and pass along a subsequence to infinity. Repeat after removing that term to show proportionality at every base. A fixed slot pairs by left negation with a $1/2$ slot. If any occurs, all $b$ must then have one each. Hence all totals are seven or all eight and $h_b=1/8$. Conversely identical histograms give uniform components, for example counts $3,3,1$ at $5/6,2/3,1/2$ for $q=1$.

For strictness take $q_*=(2+i+2j)/3$. Writing $u=i+2j$ gives $g_b=9q_*b\bar q_*=-b+2(u\cdot b)u+4u\times b$. At $+++,\ ++-,\ +-+,\ +--$ the vectors are $(13,7,-5),(-3,15,-3),(5,-7,-13),(-11,1,-11)$, with negatives at the opposite triples. Hence $s=(81+\alpha\cdot g_b)/108$ is always legal and the maximum is $106/108$, but at $++-$ it is $102/108$. The latter component is positive at every finite tilt yet tends to zero since it is bounded above by a fixed finite constant times $(102/106)^z$ for the common $w$. At any occurrence $\ell$ select a finite higher occurrence $v$ making that component less than half as large. Writing $f_j=f_{z_j}(q_*,++-)$, the two orders in the independent-copy formula for variance give

$$
\Delta\ge\mu(q_*)\pi_{q_*}(\ell)\pi_{q_*}(v)(f_\ell-f_v)^2>0 .
$$

No infinite tilt is sampled. The four mass differences are $(\Delta,-\Delta,-\Delta,\Delta)$. A single effective tilt $z_0$ (including zero gain) gives $T_{s\ell}=r_sp_\ell$ by uniqueness, $w\propto F(s)s^{-z_0}$ and identical unmarked histories. For restricted supports one keeps the variance criterion, with no unboundedness argument unless applicable. Comparing the squared distance to the posterior mean with that to $f_{z_{\ell_0}}$ gives $\Delta\le2\sum_q\mu(q)(1-\pi_q(\ell_0))=2(1-p_{\ell_0})$, since two probability vectors have squared distance at most two. Full priors can approach a point mass. Also at fixed prior $\Delta\to0$ as $\kappa\downarrow0$ by Appendix A. Thus there is no uniform positive excess.

<a id="ou-apph-native-gauss-multiplier"></a>

**6.2. The scalar multiplication observable**

Use the one-generation wall of H.6.1–4 at a fixed configuration, with lexicographic sites, then slots $Q_{\rm quark},u^c,d^c,L_{\rm lep},e^c,\nu^c$ of dimensions $(6,3,3,2,1,1)$ and charges $6Y=(1,-4,2,-3,6,0)$, then spin $0,1$. In color and weak bases $e_i,f_a$, the signed unitary $P_s$ from left particles and conjugated right particles takes the quark $f_a\otimes e_i$ to $e_i\wedge f_a$, anti-up $i$ to $e_j\wedge e_k$ in cyclic order, anti-down $i$ to $e_i^*$, lepton $v$ to $\epsilon_2 v$ in the weak dual basis, and the last two slots to $f_1\wedge f_2,1$. Use the ordered wedge bases in $R_{16}$. Put

$$
\begin{aligned}
H_\phi&=(\epsilon_2\bar\phi,\phi),\\
X_D(\phi)&=H_\phi\operatorname{diag}(y_\nu,y_e)
\oplus(H_\phi\operatorname{diag}(y_u,y_d)\otimes I_3),\\
D(\phi,\mu_{\rm M})&=\left[P_s
\begin{pmatrix}0&X_D(\phi)\\X_D(\phi)^T&\bar\mu_{\rm M}\Pi_\nu\end{pmatrix}
P_s^T\right]\otimes\epsilon_2 .
\end{aligned}
$$

$\Pi_\nu$ selects the first right coordinate. The symmetric matrix paired with the alternating spin tensor gives a skew matrix. H.6.1–2 gives $D(W(k)\phi,\mu_{\rm M})=L_{32}(k)D(\phi,\mu_{\rm M})L_{32}(k)^T$. Indeed under the cover $H_\phi$ transforms to $A_2 H_\phi\operatorname{diag}(z^{-3},z^3)$, the two color actions cancel, and the signed bases intertwine by the color volume form and $\epsilon_2 A_2=\bar A_2\epsilon_2$. The sterile slot is invariant. With $\langle D,E\rangle_2=\operatorname{tr}(D^\dagger E)/2=\sum_{i<j}\bar D_{ij}E_{ij}$, the spin trace cancels the half, the two off-diagonal blocks give equal contributions, and the sterile entry is orthogonal. Hence

$$
\|D(\phi,\mu_{\rm M})\|_2^2=2m_1\|\phi\|^2+|\mu_{\rm M}|^2,\qquad
\operatorname{Re}\langle D(\phi,0),D(\psi,0)\rangle_2
=2m_1\operatorname{Re}(\phi^\dagger\psi).
$$

The second identity follows by real polarization. In $\mathcal F$ let $c^\dagger$ be exterior creation and $c$ its adjoint, with $\{c_i,c_j^\dagger\}=\delta_{ij}$ and $\{c_i,c_j\}=0$ in full indices. For a binary string $s$ of length $2p$ write $|s|$ for its number of ones and $j$ for those in the first half. Set

$$
\begin{aligned}
T_p(s)&=\mathbf1_{|s|=p}K_p^*(-1)^j j!(p-j)!,\quad K_6^*=36,\quad K_2^*=1,\\
w_{16}(s)&=T_6(s_1,\ldots,s_{12})T_2(s_{13},\ldots,s_{16}),\\
A_x^{\rm wall}&=\sum_{s\in\{0,1\}^{16}}w_{16}(s)\prod_{i=1}^{16}c^\dagger_{xi,s_i},\\
B_x^\dagger&=\sum_{i<j}D(\phi_x,\mu_{\rm M})_{ij}c^\dagger_{xi}c^\dagger_{xj},
\qquad B_x=(B_x^\dagger)^\dagger,\\
V_x&=-g(A_x^{\rm wall}+(A_x^{\rm wall})^\dagger)+B_x^\dagger+B_x,\\
h_{xy}&=c_x^\dagger L_{32}(U_{xy})c_y+c_y^\dagger L_{32}(U_{xy})^\dagger c_x,\qquad
\mathcal H_m=\sum_x V_x+t\sum_e h_e .
\end{aligned}
$$

The product is in increasing slot order, and pair indices include spin. On the two marked sites replace $\phi_x,\phi_y$ by $p_x\phi_x,p_y\phi_y$ with independent real amplitudes, leaving $\mu_{\rm M}$ and everything else fixed. This probes a function of the original configuration and needs no radial degree of freedom. Use $\tau=2^{-192}\operatorname{Tr}_{\mathcal F}$, identical backgrounds on every slice, identity temporal links, ordinary cyclic closure, zero sources and no insertions. For $\delta=\beta/M$ take

$$
\mathcal D=\left(\prod_e^{\rm ordered}e^{-\delta t h_e/2}\right)\prod_x e^{-\delta V_x/2},
\qquad Z_M=\tau((\mathcal D^\dagger\mathcal D)^M),\qquad
Z_\infty=\tau(e^{-\beta\mathcal H_m}),\qquad F_M=\log Z_M .
$$

Use six matchings by axis and parity of the smaller coordinate, any fixed order with the first applied on the right. Empty products equal identity. The static gates are invertible and both traces are positive at real data. Exterior conjugation gives covariance of each gate. For the wall term, spin coefficients are symmetric within each species, so alternation of creators supplies the product of the species determinants $\det R_{16}=(\det D_5)^{4-1}=1$. Pair congruence and endpoint transport handle the other two factors. The trace, log and each response are therefore invariant. Take either $\mathcal R=[p_xp_y]$ at the origin or $\mathcal R F=\tfrac14\sum_{u,v=\pm1}uv F(u,v)$. Finite matrix analyticity and real positivity give continuous, indeed real analytic, functions on compact $\mathcal C$, so the responses are bounded physical multipliers. The first-bond storage reversal changes no real contraction.

<a id="ou-apph-native-gauss-remainder"></a>

**6.3. One bound for every background and slice count**

The static box is open and bipartite, the marked sites adjacent, and the fields at the other sites are held fixed. These are exactly the hypotheses of the connected response theorem H.6.6, including for regularized links in all of $G$. We give the coefficient calculation in Appendix B. It yields zero response at orders zero through five except for $\beta^4 K_M X$. For both amplitude operations use H.7.3's uniform bound

$$
\begin{aligned}
C_*={}&32\cdot7|t|+12g\sum_s|w_{16}(s)|\\
&+12\left(|\mu_{\rm M}|+\rho\sqrt{\binom{32}{2}\,2m_1}\right),\qquad
R=\log(3/2)/C_*\quad(C_*>0).
\end{aligned} \tag{14}
$$

Each CAR monomial has norm at most one. Cauchy–Schwarz on the increasing pairs and §6.2 bound the Dirac coefficient sum, while the sterile pair occurs once. A one-body bond on its endpoints squares to identity and has trace zero, hence 32 eigenvalues of each sign. Filling all positive modes shows $\|h_e\|=32$. Each generator has total time fraction one in the two half layers together, or in exact evolution.

At real parameters rewrite the adjoint as reversed Hermitian gates. Continue the same parameters in both orders, multiplying each entire Hermitian Dirac pair term, including annihilation, complex linearly by its amplitude. This gives entire traces in $\beta,p_x,p_y$ with coefficient norm at degree $j$ in $\beta$ bounded by $C_*^j/j!$ for $|p_x|,|p_y|\le1$, by the multinomial expansion. In fact the linear coefficient of the trace vanishes since every monomial of $\mathcal H_m$ changes an occupation. Thus on $|\beta|\le R$ we obtain the sharper disc estimate

$$
|Z_M-1|\le e^{|\beta|C_*}-1-|\beta|C_*
\le\tfrac12-\log(3/2),\qquad
|F_M|\le B_*<\log 2 .
$$

The last inequality follows by the log series through zero. The two amplitude Cauchy circles and the four absolute weights of total one transfer this bound to either response. Cauchy estimation in $\beta$ followed by a geometric sum from degree six now gives

$$
\begin{aligned}
|\mathcal R F_M-\beta^4 K_M X|&\le B_*\frac{(|\beta|/R)^6}{1-|\beta|/R}
\qquad (|\beta|<R),\\
Y_{\mathcal R,M,\beta}&=\frac{\mathcal R F_M}{\beta^4 K_M},\\
|Y_{\mathcal R,M,\beta}-X|&\le e_\beta:=
\frac{B_*\beta^2}{K R^6(1-\beta/R)}
\le \frac{2B_*\beta^2}{K R^6}<\frac1{12}.
\end{aligned} \tag{15}
$$

The last two lines use (1). The strict bound by $1/12$ still holds if the last strict condition of (1) is replaced by equality, since $B_*<\log 2$. This endpoint follows from the improved bound here. In particular $Y_{\mathcal R,M,\beta}>11/12$ on $X=1$ and $Y_{\mathcal R,M,\beta}<11/12$ on $X\le5/6$. This identifies the native event for every record, all matching orders and both probes.

<a id="ou-apph-native-gauss-width"></a>

**7. Positive width and limits**

<a id="ou-apph-native-gauss-crossing"></a>

**7.1. Crossing probabilities at finite energy**

Put $u=11/12$, $L_X=\sqrt{5/2}$ and $\theta=\arccos X$. On the unit real sphere of columns $\theta$ is the round distance between $\xi_x$ and $W(U_{xy})\xi_y$. Its variation along a path is bounded by the integrated sum of the two site speeds and $1/\sqrt2$ times the link speed. Indeed the weak block derivative in operator norm is at most the full Hilbert–Schmidt speed, and unitaries preserve lengths. The triangle inequality and Cauchy–Schwarz give Lipschitz constant $L_X$ in the product metric and then in $d_Y$ by invariance. The same holds for $X=\cos\theta$. No division by $\sin\theta$ is needed at either endpoint.

With $e_\beta$ from (15) define the positive numbers

$$
d_+=\frac{\arccos(u+e_\beta)}{L_X},\qquad
d_-=\frac{\arccos(5/6)-\arccos(u-e_\beta)}{L_X},\qquad
d_*=\min(d_+,d_-). \tag{16}
$$

For any coupling of a native point $y$ and a new point $y'$ let $D=d_Y(y,y')$. If $X(y)=1$ and $D<d_+$ then $X(y')>u+e_\beta$, forcing a hit. If $X(y)\le5/6$ and $D<d_-$ then $X(y')<u-e_\beta$, forcing a miss. In the latter case $D=d_-$ also suffices for a miss since the threshold is strict. At $D=d_+$ a tie could count as a miss by the bound alone. For (11), $D<r$ almost surely, so **every** $r\le d_*$ works including equality. Since cosine is 1-Lipschitz, both angle differences are at least $1/12-e_\beta$, proving (3). One may even take $r=(1-B_*/\log 2)/(12 L_X)$ throughout (1) and its stated equality extension. This is a sufficient geometric allowance, with no optimality claim.

For arbitrary width, write $P_i'$ for the new crossing probability at given probe, $M,\beta$. Let $l_i$ be the joint probability of a native match followed by a miss and $g_i$ the probability of a native nonmatch followed by a hit. Then

$$
\begin{aligned}
P_i'-A_i&=g_i-l_i,\qquad
|P_i'-A_i|\le g_i+l_i\\
&\le\Pr_i(X(y)=1,D\ge d_+)+\Pr_i(X(y)<1,D\ge d_-)\\
&\le\Pr_i(D\ge d_*)\le \min(1,\mathbb E_i D/d_*),\\
|(P_+'-P_0')-\Delta|&\le \eta_++\eta_0,\qquad
\eta_i=\min(1,W_1(\nu_i',\nu_i)/d_*),
\end{aligned} \tag{17}
$$

where $\nu_i'$ denotes the new orbit law. The last line takes infima separately. The excess is positive whenever $\eta_++\eta_0<\Delta$. Equality in this sufficient error budget alone gives nonnegativity. The exact conditions for each frequency to agree and for strict excess are $g_i=l_i$ and $\Delta+g_+-l_+-g_0+l_0>0$, respectively, with equality to zero in the latter expression exactly the vanishing-excess case. Thus (17) allows cancellation without confusing it with recordwise agreement.

For (11) the radial variable in §4 gives a more informative bound even beyond $d_*$. For $d\ge0$ put

$$
T_r(d)=\frac{\displaystyle\int_{\min(1,d^2/r^2)}^1 z^{50}(1-z)^6\,dz}
{\mathrm B(51,7)} .
$$

Conditionally on each record and frame, $D\le r\sqrt z$. The increasing indicator $\mathbf1_{\{z\ge d^2/r^2\}}$ has nonpositive covariance with $J(z)$ under the beta density by the same independent-copy calculation as in §4. Thus $\Pr(D\ge d)$ conditionally is at most $T_r(d)$, including zero at $d=r$. Consequently

$$
\begin{gathered}
A_i(1-T_r(d_+))\le P_i'\le A_i+(1-A_i)T_r(d_-),\\
P_+'-P_0'\ge\Delta-A_+T_r(d_+)-(1-A_0)T_r(d_-).
\end{gathered} \tag{18}
$$

If the two subtracted terms sum to less than $\Delta$ this certifies positive excess. Even equality certifies it when $\Delta>0$ for this particular construction. Indeed then at least one tail is positive and its argument lies strictly between zero and $r$, where the covariance is strictly negative by strict decrease of $J$ and positive beta mass on both sides. Both native classes have positive probability. At $r\le d_*$ both tails vanish exactly.

For a given calibration the test has no tie mass under **any** normal state. Indeed $Y_{\mathcal R,M,\beta}-u$ is real analytic on the connected configuration manifold and takes both signs by the native records. A nonzero analytic function cannot have all derivatives zero at a point, since the set of such points is open by the power series and closed by continuity, in local coordinates. At every zero choose a first nonzero derivative of positive order. Removing one differentiation gives a derivative vanishing there with nonzero gradient. The regular zero sets of these lower derivatives are locally graphs by the implicit function theorem and hence volume-null by Fubini. Countably many charts, derivatives and graph neighborhoods cover the zeros. Equation (5) gives the assertion. In particular for (11) one has a sharp test for recordwise agreement at any $r$. For each orbit in $S$ and one representative $b$, the open set $b\exp\{|v|<r\}$ must avoid the **strictly** wrong side of the threshold. An intersection contains a positive-volume open set with positive bump density. Gauge covariance gives the same conditional probability for every frame, and the tie set is null. Taking this criterion for every probe and count characterizes simultaneous almost sure agreement at fixed $\beta$, by countability.

<a id="ou-apph-native-gauss-limits"></a>

**7.2. Which limits commute?**

For complex parameters as in §6.3, one slice and $e^{-\delta\mathcal H_m}$ agree through the linear term. Bounding both tails from degree two gives norm error at most $(|\delta| C_*)^2e^{|\delta|C_*}$. The factors have norms at most $e^{|\delta|C_*}$, so telescoping over $M$ replacements bounds the trace difference by $(|\beta|C_*)^2 e^{|\beta|C_*}/M$. On the common disc $|Z-1|\le1/2$ the log is 2-Lipschitz by integrating $1/Z$ on the segment. Apply either amplitude operation and set $D_*=2(RC_*)^2 e^{RC_*}$. The difference of responses has a zero of order at least four at $\beta=0$. The maximum principle applied after division by $\beta^4$ gives

$$
\begin{aligned}
|\mathcal R F_M-\mathcal R F_\infty|
&\le\frac{D_*}{M}(|\beta|/R)^4,\\
|Y_{\mathcal R,M,\beta}-Y_{\mathcal R,\infty,\beta}|
&\le\frac{D_*}{M K R^4}+\frac{2(1+e_\beta)}{M^2}.
\end{aligned} \tag{19}
$$

The second bound uses $K_M\ge K$ and $|1-K/K_M|\le2/M^2$ under (1). By (15) the normalized response extends at $\beta=0$ by $X$ uniformly in configurations, probes and counts. At fixed calibration these normalized functions are equicontinuous in configuration over the closure of the allowed $\beta$ interval. For each finite count and the exact count use joint continuity on the compact product, and for the remaining tail use uniform approximation by (19). Thus weak recovery, including (11), gives convergence of their expectations uniformly over this family. Indeed finitely many sup-norm approximants suffice by (19) and compactness in $\beta$, and for (11) one can also use the common modulus in §4. Along $r\downarrow0,\ \beta\downarrow0$ the normalized means approach $3/4$ with error at most $L_Xr+e_\beta$ for every $M$. Equality of the leading means makes no assertion about the complete means.

For (11) at fixed positive width the crossing probabilities converge as $M\to\infty$ to the exact crossing probabilities by (19), the no-tie result and bounded convergence. As $\beta\downarrow0$ they converge to $\nu_{\sigma_{i,r}}\{X>u\}$ uniformly in $M$ and probe, since disagreements are confined to $|X-u|\le e_\beta$ and the limiting level has zero mass. The same statements hold for fixed normal laws. Width varying to any positive value in (11) gives $L^1$ convergence of densities by continuity and the uniform bump bounds away from zero width. For width tending to zero the uniform positive margin in (3) gives eventual **exact** equality to $A_i$, jointly with any positive inverse temperatures allowed by (1) and any slice sequence. More generally (17) gives uniform frequency convergence under weak recovery. These conclusions concern the limit from positive $\beta$. At $\beta=0$ the unnormalized response and threshold are both zero and the strict event is empty.

For independent preparations the indicators at a fixed test are independent Bernoulli variables of the indicated means. Each persistent history receives one fresh prior draw held for all 22 instructions. For $n$ repetitions the empirical fraction has variance at most $1/(4n)$. Chebyshev at $n=j^2$ gives summable error probabilities for each positive rational tolerance, hence almost sure convergence along the squares and then throughout by the intervening $2j+1$ bounded increments. The empirical difference converges to the difference of means, in particular to $\Delta$ under (3). At fixed $\beta$ one may intersect the probability-one events for the countable tests. No time average along a single retained-mark trajectory is invoked. On the raw elapsed clock H.7.4 instead weights the current record by $-\log s_{a_0}(q_0)$ divided by its common mean in $(0,\log 2)$, since overlaps above $1/2$ occur. The pointwise width argument survives that bias but the epoch variance sign does not follow for the biased difference.

<a id="ou-apph-native-gauss-scope"></a>

**8. Boundaries and physical selection**

The measured probability is $\operatorname{Tr}(\sigma M_{\mathbf1_{B_{\mathcal R,M,\beta}}})$. The scalar in the test is computed separately on each background from the same ordinary matter trace as in H.6. It is neither the projected transfer trace of H.3.1 nor a response of $\log\mathbb E Z_M$ as in H.8.1. Averaging the logs or their derivatives would also give a different operation from testing first. The vacuum used to realize a density does not replace the full matter trace in the observable.

If an endpoint field is zero or all Yukawas vanish, one amplitude disappears. If $t=0$, even site terms act on separate occupation factors, so both traces factor and the logs add. The mixed responses then vanish identically even with the sterile term. When $K=0$ the strict zero-threshold test has no hits. At $\rho=0$ normalized physical alignment is undefined. Even if the columns are dropped, the link determinant still obstructs an exact normal link law on this box. A singleton has no test bond. If $C_*=0$ in the nonnegative-coupling extension, all generators vanish and no radius division is needed. At $g=0$ the fourth coefficient survives when $K>0$ and cannot identify the degree-sixteen interaction. Rescaling the Dirac pair by a real factor multiplies that coefficient by its square and the corresponding norm contribution by its absolute value. A zero real contraction, a nonedge or a change only of color at fixed weak block gives, respectively, zero, zero or unchanged fourth coefficient, without an all-order implication. A sum of single-site scalar potentials or a pure-link scalar energy drops out of this mixed log test. A negative log changes sign and the free energy multiplies the log by $-1/\beta$.

Parity closure has vanishing normalized trace at zero inverse temperature by equal even and odd dimensions. General temporal links need not preserve positivity. The proof does not cover these prescriptions, time-dependent fields, zero slices or a spatial limit. Outside the sufficient margins a bound reaching the threshold cannot certify a strict hit. Exact agreement of frequencies requires neither uniform experimental resolution nor a bound on elapsed physical time. The unnormalized margin scales with $\beta^4 K_M$, and the population excess can approach zero.

The kinematic construction selects no physical prior, gain, blocking, incidence, embedding, radius, kinetic coefficients, energy or time conversion. Stationarity refers to the instruction law. No dynamical stationarity, equilibrium, common action, physical vacuum or gauge-invariant implementation of a measuring instrument follows. The result is specific to this representation and observable. [Chapter 15](ch15-unified-verdict-and-open-roadmap.md#ou-ch15-native-gauss-finite-energy) remains at **4/4 MODEL witnesses and 0/4 first-principles derivations**. A common action without post-hoc fitting still has to fix gauge and heavy-threshold matching, absolute scale, Higgs mass and hierarchy. It must select exactly three chiral generations with a strictly local gauge-invariant interacting four-dimensional measure and doubler-free continuum limit. The same vacuum must account for transferable flavor, heavy feedback, lepton and neutrino mixing and ultraviolet dimension-six proton protection. The Lorentzian limit must yield massless spin two, Newton normalization and a noncircular small positive cosmological constant with electroweak potential and cutoff dependence controlled.

<a id="ou-apph-native-gauss-calibration"></a>

**Appendix A. Height, scaling and dependence on calibration**

<a id="ou-apph-native-gauss-height"></a>

**A.1. The slot counts in (6)**

We give the even-level calculation of *Omega Unification*, Appendix A, “Recovering the height law at one prescribed tilt”. Write $q=P_0/d$ with primitive integer numerator of norm squared $N=d^2$. The bilateral Hurwitz matrices and inverses are dyadic, preserving odd denominator exponents. If $d$ is even, primitivity and squares modulo four force all four coordinates odd, whence $d^2\equiv4\bmod 8$. Choose a sign quaternion $B$ congruent to $\bar P_0$ modulo four. Then $BP_0\equiv0\bmod4$ and left multiplication by $B/2$ removes the single factor two. This proves the height formula.

Put $j=\nu_3(N)=2n$, $g_b=P_0 b\bar P_0$. Then $|g_b|^2=3N^2$ and $s=(9N+\alpha\cdot g_b)/(12N)$. For $j=0$, $P_0$ is invertible modulo three. Thus $g_b$ is nonzero with norm squared zero there, so all three coordinates are nonzero modulo three. Exactly two sign triples $\alpha$ give dot product divisible by three. There are $16$ slots with $e=0$ before exclusion and $48$ with $e=1$. Negating the left triple pairs fixed slots with those at $1/2$, making the doubled weight in (6) exact.

For $j\ge2$ exactly three coordinates of $P_0$ are nonzero modulo three. Left multiplication by an axial unit moves the zero to the scalar coordinate, conjugating $g_b$ by a signed coordinate rotation and permuting $\alpha$. Write $P_0=\delta+3B$ with imaginary sign triple $\delta$. For $b\ne\pm\delta$, $g_b\equiv2(\delta\cdot b)\delta\bmod3$ is nonzero. For $b=\pm\delta$, $g_b\equiv\pm3\delta\bmod9$ by $\delta^2=-3$ and the cross terms divisible by nine. Write $k=\mathbf1_{\{b=\pm\delta\}}$ and $Y'=g_b/3^k=t'\delta+3X'$ with $t'=\pm1$. Then $9\mid |Y'|^2$ since its valuation is $1+2j-2k$. Expanding modulo nine gives $\delta\cdot X'\equiv t'\bmod3$, so $\delta\cdot Y'$ has valuation one. Every $\alpha\ne\pm\delta$ gives a unit dot product with $Y'$ modulo three. Thus $\nu_3(\alpha\cdot g_b)$ counts the aligned sides, below $j+2$. The $36,24,4$ choices with zero, one, two aligned sides give $e=j+1,j,j-1$, all positive. The two legal sums are $48/27+16(74/9)=400/3$ and $(36/27+24+4\cdot27)27^{-j}=(400/3)3^{-6n}$ as required.

<a id="ou-apph-native-gauss-scaling"></a>

**A.2. Both margins and every countable limit in (7)**

Here is the finite-rectangle argument and uniqueness comparison from the native common-weight theorem. On nonempty increasing finite exhaustions $I_n,J_n$ renormalize each margin by its own retained mass $R_n,P_n$. Minimize $\sum X_{s\ell}\log(X_{s\ell}/J_{s\ell}^*)$, $J_{s\ell}^*=s^{z_\ell}$, on the compact set with these margins, taking $0\log0=0$. A minimizer exists and is positive. Indeed a fraction $t$ toward the positive product law changes zero-cell contributions by $bt\log t+O(t)$ with $b>0$ if any are zero, and the others by $O(t)$. A signed two-by-two cycle variation in either direction now gives vanishing minors of $X/J^*$ by differentiating and exponentiating. A positive matrix with these minors factors by any pivot, $U_{s\ell}=U_{sv}U_{u\ell}/U_{uv}$. This includes single-row or single-column cases by cancellation.

For two positive scalings let $x_s=A'_s/A_s$, $y_\ell=B_\ell/B'_\ell$ and $\Phi(t)=t/(1+t)$. Then

$$
(T'_{s\ell}-T_{s\ell})(\Phi(x_s)-\Phi(y_\ell))
=\frac{T_{s\ell}(x_s-y_\ell)^2}{y_\ell(1+x_s)(1+y_\ell)}.
$$

The sum is zero by both margins, with absolute convergence since $\Phi$ is bounded and both arrays have mass one. Thus all ratios are the same positive constant, proving uniqueness up to reciprocal rescaling.

Extend the finite arrays by zero. Every subsequence admits a cellwise convergent diagonal subsequence. Outside any finite column set $V$ a row has mass at most $p(V^c)/P_n$, and outside any finite row set $D$ a column has mass at most $r(D^c)/R_n$. Pass first on finite parts and then exhaust to retain both margins. Each fixed minor of the quotient passes to the limit because its bases are finite and positive. A zero entry would contradict the minor using positive entries in its row and column. The pivot formula gives the full positive scaling and uniqueness identifies every subsequential limit. Thus convergence is cellwise. On a finite rectangle $W$ the absolute error tends to zero and outside it the upper limit is at most $2(1-T(W))$. This proves $\ell^1$ convergence. Dividing by the fixed positive entries $J^*$ and fixing $B_{\ell_0}=1$ in the pivot formula gives pointwise factor and weight convergence. Neither finite truncations nor a rate of convergence are part of the preparation.

For full priors $p^{(n)}\to p$ in $\ell^1$ and gains $\kappa_n\to\kappa\in[0,\infty)$, the same proof works on the full arrays. Column tails are bounded by $p(V^c)+\|p^{(n)}-p\|_1$ and row tails by $r(D^c)$. Every fixed kernel entry converges to a positive value. If some limit columns have zero mass, they vanish identically and the positive-minor argument applies on the remaining support, which is nonempty. Hence $T^{(n)}\to T$ in $\ell^1$. By (7) each marked edge mass converges and each row sum $\Pi(q,\ell)$ converges by the finite address set. At a positive limit mark the conditional rows converge by division, and at a zero limit mark a whole record is bounded by $p_\ell^{(n)}\to0$. Thus (8) converges cellwise to a probability, hence in $\ell^1$ by the same finite-set argument. Its pushforwards converge in total variation. In particular a fixed full prior at gain tending to zero gives the common unmarked diagnostic limit, without commuting any unbounded moment with a limit. No claim uses an infinite gain or a gain-independent rate.

<a id="ou-apph-native-gauss-coefficient"></a>

**Appendix B. The ordered coefficient used in (15)**

This calculation instantiates H.6.6 on the box of §3. Occupation phases force a nonzero trace word to balance each mode. Each hop reverses occupation parity on one sublattice whereas all site terms preserve it, so the number of hops is even. Through length five an excess of one degree-sixteen creation or annihilation cannot be balanced by the other at most four quadratic pairs. The degree-sixteen terms balance and the remaining pairs must also balance in number. Thus odd orders through five vanish in the trace and log. The zero-hop specialization factors by sites since every local monomial is even, so its log has no mixed term. Either probe needs at least one marked Dirac pair at each site. At order two none can contribute with hops. At order four one pair at each site and two hops remain, with amplitude exactly $p_xp_y$. In the log subtraction $-([\beta^2]Z_M)^2/2$ a two-hop factor has no amplitude, a one-hop factor vanishes, and two separate marked sites without hops cannot balance at second order. Hence the two-hop coefficient passes unchanged to the log.

One site creates a pair and the other removes it. Local balance forces two hops in the same direction across the direct bond. Transport the mode basis at $y$ using $L_{32}(U_{xy})$ so the hopping matrix is identity. Pair congruence gives $D'=D(\phi_x,0)$ and $E'=D(W(U_{xy})\phi_y,0)$. Mode balance picks the same increasing pair at both sites. Order the four active modes first and call their annihilators $a,b,c,d$. Spectators have normalized trace one. For the direction with scalar $t^2D'_{ij}\overline{E'_{ij}}$ the letters are

$$
P'=a^\dagger b^\dagger,\qquad Q'=dc,\qquad T'=c^\dagger a+d^\dagger b .
$$

The CAR give $(T')^2=2c^\dagger d^\dagger ba$ and $P'Q'(T')^2=2n_an_b(1-n_c)(1-n_d)$ where $n_a=a^\dagger a$, etc. The normalized trace is $2/16=1/8$, also for $P'(T')^2Q'$ by cyclicity and commutation of $P',Q'$. For $P'T'Q'T'$ the term $a^\dagger b^\dagger c^\dagger a\,d c\,d^\dagger b$ equals $-n_an_bn_c(1-n_d)$ by grouping positions $(1,4,2,8,3,6,5,7)$, an odd permutation across distinct modes. Interchanging both pairs of labels gives the other nonzero term with the same trace. Thus the third trace is $-1/8$. The twelve words in the exact exponential form three cyclic groups of four, giving weight $4(1/8+1/8-1/8)/4!=1/48$ per direction.

For $M$ slices combine site halves by cyclicity. Other bonds contribute identities at this coefficient, so both halves of the chosen hopping gate combine between consecutive site layers. For each directed separation $k=0,\ldots,M-1$ of the two marked site layers there are $M$ choices. At $k=0$ the two site terms commute and the orders cancel $2!$. In the intervals of lengths $k,M-k$ the weights for two hops in one interval are $k^2/2,(M-k)^2/2$ by expanding the combined exponentials. Splitting the hops gives $k(M-k)$ times the negative trace. Including $(\delta/\beta)^4$ gives per direction

$$
\frac{M}{8M^4}\sum_{k=0}^{M-1}
\left(\frac{k^2+(M-k)^2}{2}-k(M-k)\right)
=\frac{\sum_{k=0}^{M-1}(M-2k)^2}{16M^3}
=\frac{1+2/M^2}{48}.
$$

The last sum is $M(M^2+2)/3$ by the sums of integers and squares. For $M=1,5,\infty$ the relative factors are $3,27/25,1$. Adding the conjugate direction and summing over $i<j$ gives $t^2(1+2/M^2)\operatorname{Re}\langle D',E'\rangle_2/24$. Section 6.2 reduces it to $K_M X$ with the positive log sign, for both probes. This proves the coefficient used in §6.3.

:::

## Sources and comparison {#sec-ou-apph-native-gauss-sources}

All book locators refer to the same [English edition of *Omega Unification*](https://github.com/the-omega-institute/trureturing-books/tree/6107675f78d53f8a6be986bcf3ccf7eebb7c137e/books/omega-unification/en).

* Chapter 3 §3.1, frozen declaration **D5/S3/Zeros/GRH.riemannHypothesis**, supplies the classical RH premise alone. Appendix A, “Recovering the height law at one prescribed tilt” and “One zero for the entire path”, and Appendix C, “Exact Sampling and Costs of Zero Occurrences”, (9)–(10), give the height, sign and counting conventions. No new kernel verification is asserted.
* *Unique scaling and common weights for the native half-step flow*, from “Which flow do we fix?” through the stationary lift, and H.7.1–3 give (6)–(8), the box map and (13). H.7.4 and H.7.6 specify clock and physical boundaries.
* H.3.1, “Ordered matter, electric normalization and Gauss law”, and H.5.3, “Gauge action and domain”, specify the link conventions. H.6.1–4 and the H.6.6 connected-response theorem supply the wall and coefficient calculation. H.6.7, H.8.1 and Chapter 15 §§15.1–2 distinguish the tests and the physical questions.
* R. P. Brent, D. J. Platt and T. S. Trudgian, [*Accurate estimation of sums over zeros of the Riemann zeta-function*](https://arxiv.org/abs/2009.13791v1), §2 (4)–(6) and the accompanying $O(\log T)$ bound, for the multiplicity count in §3.1.
* G. Teschl, [*Mathematical Methods in Quantum Mechanics*](https://www.mat.univie.ac.at/~gerald/ftp/book-schroe/schroe.pdf), first edition, §6.3, Corollary 6.14 and Lemmas 6.15–16, for products with bounded operators and evaluation of trace in (5).
* M. Lüscher, R. Narayanan, P. Weisz and U. Wolff, [*The Schrödinger functional*](https://arxiv.org/abs/hep-lat/9207009v1), §4.2 (4.7), for the pure gauge projector precedent. M. Lewin, E. H. Lieb and R. Seiringer, [*Universal functionals in density functional theory*](https://arxiv.org/abs/1912.10424v4), (4) and §4.2 Theorem 11 (33), describe the Euclidean Hoffmann–Ostenhof bound. Sections 2 and 4 prove the needed statements here with the given group, form and fiber.
* R. G. Jha, J. I. Taher, B. N. Bakalov and A. F. Kemper, [*$3+1$D $SU(2)$ Yang–Mills lattice gauge theory with tree tensor networks*](https://arxiv.org/abs/2612.04479v1), Introduction pp. 2–3 and §2 around (2.4), discuss concentration of the single plaquette under a representation cutoff and local singlet constraints. Equation (12) instead estimates kinetic expectation in the untruncated $G$ representation from the native determinant law. No cutoff estimate enters this proof.
