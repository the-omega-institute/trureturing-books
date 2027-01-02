# Radial Concentration and Pair Deletion on a Quantum Gauge–Scalar Square {#sec-ou-apph-h16-quantum-radial-concentration}

Does a four-site quantum gauge–scalar Hamiltonian select the prescribed gauge-invariant squared radius, including fermion back reaction and the Gauss constraint at every vertex? **For the exact model law below, yes.** The signed, full-CAR pair vertex produces a quadratic energy decrease that competes with the positive bare quartic potential. A physical trial state and a global lower bound turn this local response into radial concentration for every physical ground state, with a comparison to the same model after deleting only the pair vertex.

::: {.theorem #thm-ou-apph-h16-quantum-radial-concentration title="Radial concentration and pair deletion on a quantum gauge–scalar square" status="written-proof" proof="pf-ou-apph-h16-quantum-radial-concentration" source="Quantum radial concentration on a gauge–scalar square, sections 1–9, equations (1)–(47)" repository="https://github.com/the-omega-institute/trureturing-books" request="https://github.com/the-omega-institute/trureturing-requests/issues/4772"}
For the two Hamiltonians and the physical space specified in Section 1, one may take

$$
R=\frac{872}{85},\qquad Q=2^{31},\qquad C=2^{40}.
\tag{1}
$$

Let $\Delta=2-\sqrt2$. For every real $q\ge Q$, every $0<\kappa\le q^{-4}$, every real $t$ with $0<|t|\le\Delta q^{-2}$, and every physical ground density matrix $\sigma$,

$$
\boxed{\quad
\sum_{x\in\Lambda}\mathbb E_\sigma
       [(q\|\phi_x\|^2-R)^2]\le \frac Cq .\quad}
\tag{2}
$$

In particular, (2) gives the required bound at each site. Define the **same** annulus in both models by

$$
\mathcal A_x(q)=
 \left\{\frac R2\le q\|\phi_x\|^2\le\frac{3R}{2}\right\}.
\tag{3}
$$

In the paired model,

$$
\mathbb P_\sigma(\mathcal A_x(q))
 \ge 1-\frac{4C}{R^2q}\ge .9
\quad\text{if}\quad q\ge\max\{Q,40C/R^2\}.
\tag{4}
$$

With **only the pair vertex deleted**, every physical ground density matrix $\sigma_-$ satisfies, throughout the same parameter regime,

$$
\sum_x\mathbb E_{\sigma_-}[(q\|\phi_x\|^2)^2]
 \le\frac{32+256\Delta}{q}<\frac{288}{q},
\qquad
\mathbb P_{\sigma_-}(\mathcal A_x(q))
 \le\frac{1152}{R^2q}.
\tag{5}
$$

The last probability is at most $.1$ for $q\ge\max\{1,11520/R^2\}$, hence in particular for every $q$ in (4). No radius, coupling domain, or readout is retuned.
:::

The first algebraic falsification test for this prescribed radius is whether the actual signed, full-CAR site vertex has quadratic energy coefficient $-2R$. Sections 4–5 compute that coefficient as $-1744/85=-2R$. The rest of the proof supplies the joint quantum, angular, tail, domain, and all-ground-state estimates; a static minimum alone would not imply (2).

This is a finite-volume theorem for an explicitly enlarged **MODEL**. Its physical content is a comparative ground-state distribution of a gauge-invariant radial observable. The [Q1–Q4 ledger in Chapter 15](ch15-unified-verdict-and-open-roadmap.md) remains `4/4` model witnesses and `0/4` complete first-principles derivations.

## 1. Exact Hamiltonians and physical states {#sec-ou-apph-quantum-radial-law}

Let

$$
\Lambda=\{0,1\}\times\{0,1\}\times\{0\},
$$

with its four nearest-neighbor edges, counted once in positive coordinate directions, and its one plaquette. Transport $U_{xy}$ is from $y$ to $x$, with inverse for the reversed edge. Put

$$
G=S(U(3)\times U(2)),\quad D_5=V\oplus W,\quad
R_{16}=\wedge^2D_5\oplus D_5^*\oplus\mathbf1,\quad
L=R_{16}\otimes I_2.
\tag{6}
$$

The subscript on $D_5$ distinguishes the defining five-dimensional representation from the pair matrix below. The fermionic space is the full exterior algebra

$$
\mathcal F=\wedge^\bullet\!\bigoplus_{x\in\Lambda}\mathbb C^{32},
\tag{7}
$$

with all 128 modes. Order sites lexicographically, then slots $(Q,u^c,d^c,L_{\rm lep},e^c,\nu^c)$ of dimensions $(6,3,3,2,1,1)$, then spins $0,1$. The creators and annihilators are exterior multiplication and its adjoint, with $\{c_i,c_j^\dagger\}=\delta_{ij}I$ and $\{c_i,c_j\}=0$. No occupation or parity sector is discarded.

At a site define, in increasing slot order,

$$
\begin{aligned}
T_m(s)&=\mathbf1_{|s|=m}K_m(-1)^\ell\ell!(m-\ell)!,
\quad \ell=\sum_{i=1}^m s_i,\quad K_6=36,\ K_2=1,\\
w(s)&=T_6(s_1,\ldots,s_{12})T_2(s_{13},\ldots,s_{16}),\\
A&=\sum_{s\in\{0,1\}^{16}}w(s)\prod_{i=1}^{16}c_{i,s_i}^\dagger,\\
B&=56435097600,\quad e_0=\sqrt{B/2},\quad
g=e_0^{-1},\quad h_0=-g(A+A^\dagger).
\end{aligned}
\tag{8}
$$

The letter $B$ in (8) is a scalar normalization, not a pair operator.

Retain exactly the signed map $P$ of [H.6](appendix-h-h16-spectral-higgs.md#sec-ou-apph-h16-spectral-slots). For color basis $e_i$ and weak basis $f_a$, it sends $f_a\otimes e_i$ to $e_i\wedge f_a$; the three anti-up coordinates to $e_2\wedge e_3,e_3\wedge e_1,e_1\wedge e_2$, in that order; anti-down coordinate $i$ to $e_i^*$; the left lepton column $v$ to $\varepsilon v$ in the weak dual basis; the positron to $f_1\wedge f_2$; and the antineutrino to $1$. Here

$$
\varepsilon=\begin{pmatrix}0&1\\-1&0\end{pmatrix}.
$$

In particular the second anti-up image is minus the increasing wedge $e_1\wedge e_3$. This sign and the weak lepton epsilon are part of the law. All four Yukawas equal $+1$, and the Majorana parameter is zero. For $\phi\in\mathbb C^2$ set

$$
\begin{aligned}
H(\phi)&=(\varepsilon\bar\phi,\phi),\\
X(\phi)&=H(\phi)\oplus(H(\phi)\otimes I_3),\\
S(\phi)&=\begin{pmatrix}0&X(\phi)\\X(\phi)^T&0\end{pmatrix},\\
\mathsf D(\phi)&=(PS(\phi)P^T)\otimes\varepsilon_{\rm spin},
\qquad \varepsilon_{\rm spin}=\varepsilon,\\
F^\dagger(\phi)&=\tfrac12\sum_{ij}\mathsf D_{ij}(\phi)c_i^\dagger c_j^\dagger,
\qquad O(\phi)=F^\dagger(\phi)+F(\phi).
\end{aligned}
\tag{9}
$$

Thus a cross-slot entry gives $c_{a0}^\dagger c_{b1}^\dagger-c_{a1}^\dagger c_{b0}^\dagger$, without division by $\sqrt2$. The map (9) is real linear in the four real scalar coordinates, rather than complex linear.

The configuration space and measure are

$$
\mathcal C=G^4\times(\mathbb C^2)^4,
\qquad d\mu=dU\,\prod_x d^4\phi_x,
\qquad \mathcal H=L^2(\mathcal C,d\mu;\mathcal F),
\tag{10}
$$

where each link Haar measure has mass one and each scalar measure is ordinary Lebesgue measure. Write $r_x=\|\phi_x\|^2$. With $u=1$, define

$$
\begin{aligned}
K&=\tfrac12\sum_e C_{2,e},\\
M(U)&=5-\operatorname{Re}\operatorname{Tr}_{D_5}U_\square,\\
h_{xy}(U)&=c_x^\dagger L(U_{xy})c_y+
              c_y^\dagger L(U_{xy})^\dagger c_x,\\
\mathcal H_+(q,\kappa,t)&=
K+M+\sum_x\big[-\kappa\Delta_{\phi_x}+h_{0,x}
                    +O_x(\phi_x)+q r_x^2\big]
       +t\sum_e h_e(U),\\
\mathcal H_-(q,\kappa,t)&=\mathcal H_+(q,\kappa,t)-\sum_xO_x(\phi_x).
\end{aligned}
\tag{11}
$$

The Laplacian has its ordinary Euclidean normalization in four real coordinates. The electric and magnetic terms in (11) are tied exactly as in H.3, not independently weakened. For completeness, the H.3 Casimir normalization on an allowed irrep is

$$
c_\rho=\frac{p^2+pr+r^2+3p+3r}{3}
       +\frac{\ell(\ell+2)}4+\frac{n^2}{60},
\quad 2(p+2r)+3\ell+n\equiv0\pmod6,
\tag{12}
$$

with color labels $p,r$, weak label $\ell$, and circle charge $n$. The bare spectral parameters are $a=q/32$, $b=0$, $\mu=0$, $m_2=8$, so that $4am_2 r^2=q r^2$. There is no bare quadratic term and no additive fit.

For $k=(k_x)\in G^\Lambda$, act on links by $(kU)_{xy}=k_xU_{xy}k_y^{-1}$, on scalars by $(k\phi)_x=W(k_x)\phi_x$, and on Fock space by $\Gamma(\bigoplus_xL(k_x))$. The unitary action on (10) is

$$
(\mathscr U(k)\Psi)(U,\phi)=
 \Gamma(\bigoplus_xL(k_x))\Psi(k^{-1}U,k^{-1}\phi).
\tag{13}
$$

The physical space is the invariant subspace for **all four** vertex groups, including every boundary vertex. A physical ground density matrix is a positive trace-one operator supported on the lowest eigenspace of the restriction of (11) to this space. The radial observables in (2)–(5) are multiplication operators and commute with (13).

::: {.proof #pf-ou-apph-h16-quantum-radial-concentration}
## 2. Closed forms, Gauss restriction, and existence of ground states {#sec-ou-apph-quantum-radial-domain}

Here and below (11) denotes the self-adjoint operators defined by their closed forms. Their common form domain is

$$
\mathcal Q=
\left\{\Psi:\quad
\sum_e\|C_{2,e}^{1/2}\Psi\|^2+
\sum_x\|\nabla_{\phi_x}\Psi\|^2+
\sum_x\int r_x^2\|\Psi\|_{\mathcal F}^2d\mu<\infty\right\}.
\tag{14}
$$

Each derivative is a weak derivative, and (14) also includes the condition $\Psi\in\mathcal H$. The positive form given by the derivatives and quartic multipliers is closed: a Cauchy sequence in the sum of their graph norms converges in each closed component. Smooth link functions, compactly supported smooth scalar functions, and occupation vectors span a form core, by cutoff and smoothing.

We will prove in Section 3 that $\|h_0\|=2$, and in Section 4 that

$$
\|O(\phi)\|\le16\sqrt r.
\tag{15}
$$

Also $0\le M\le10$. A bond one-particle matrix has eigenvalues $+1,-1$, each 32 times, because its off-diagonal block is unitary. Its second quantization therefore has norm 32. Consequently

$$
\left\|t\sum_e h_e\right\|\le128|t|.
\tag{16}
$$

For any $\epsilon>0$, the scalar function $16\sqrt r-\epsilon q r^2$ has a finite maximum on $[0,\infty)$. Thus the pair form has arbitrarily small relative bound with respect to the positive quartic form. Choosing this relative bound less than one makes the form norms, after addition of a constant times $\|\Psi\|^2$, equivalent. Completeness of (14) proves that both forms are closed and bounded below. The associated self-adjoint realization can be constructed directly: choose a shift $c$ such that the shifted form $\mathfrak a$ satisfies $\mathfrak a(\Psi,\Psi)\ge\|\Psi\|^2$. The Riesz representation in the Hilbert space $(\mathcal Q,\mathfrak a)$ gives a unique $Rf\in\mathcal Q$ satisfying $\mathfrak a(\Phi,Rf)=\langle\Phi,f\rangle$ for each $f\in\mathcal H$. As an operator on $\mathcal H$, $R$ is bounded, self-adjoint, positive and injective, with dense range: injectivity follows from density of $\mathcal Q$, and dense range from self-adjointness and zero kernel. Its inverse on its range is self-adjoint, and $R^{-1}-c$ is the desired operator. Equivalently its operator domain consists of the vectors $\Psi\in\mathcal Q$ for which the functional $\Phi\mapsto\mathfrak h(\Phi,\Psi)$ is represented by an element of $\mathcal H$. This specifies the domain without asserting that an unbounded scalar perturbation preserves the old H.3 operator domain.

These operators have compact resolvent. Indeed their forms dominate, up to constants, the form of

$$
K+\kappa\sum_x(-\Delta_{\phi_x})+
       \frac q2\sum_x r_x^2
$$

Since $r^2\ge r-1/4$, it suffices to use the harmonic oscillator with potential $(q/2)\sum_x r_x$. Its Hermite basis in the 16 real scalar coordinates has eigenvalues $\sqrt{\kappa q/2}\sum_{j=1}^{16}(2n_j+1)$, with finite multiplicities. The link Peter–Weyl basis has eigenvalues (12), with finitely many matrix coefficients below each energy, tending to infinity. Their tensor products, tensored with the finite-dimensional $\mathcal F$, show that the embedding of (14) with its form norm into $\mathcal H$ is compact: the squared norm outside any finite spectral truncation is bounded by the inverse truncation energy times the reference form norm. This also explains why positivity of $\kappa$, however small, matters.

The form and its domain are invariant under (13). The scalar coordinate transformations are real orthogonal. The electric Casimirs are invariant under left and right translations, and the loop trace is invariant. For the matter terms, the signed H.6 formulas give

$$
O(W(k)\phi)=\Gamma(L(k))O(\phi)\Gamma(L(k))^\dagger.
\tag{17}
$$

One can check (17) directly from $X(W(k)\phi)=L_p(k)X(\phi)R_p(k)^\dagger$ and the signed intertwiner $P(L_p\oplus\overline{R_p})P^\dagger=R_{16}$; congruence then gives exactly (9). For $A$, the spin coefficient is symmetric within the gauge indices of each species, so exterior alternation supplies its species determinant. Their product is $\det R_{16}=(\det D_5)^4(\det D_5)^{-1}=1$. This proves invariance of $A$; the same identity proves invariance of the filled site state. Hopping has its endpoint covariance by its displayed formula.

The Haar average of (13) is consequently an orthogonal projection commuting with the resolvents of both operators. Restriction to its range is self-adjoint and still has compact resolvent. This range is nonzero: a scalar radial Gaussian, the invariant site vector constructed next, and a constant link function already give a nonzero physical form vector. Thus each physical restriction has a ground eigenspace of finite positive dimension. Every vector in it belongs to (14). In particular all moments in (2) and (5) are finite. Any ground density matrix is supported on this finite-dimensional space, so the form estimates below apply to it by linearity. No uniqueness or physical spectral gap is assumed.

## 3. The interacting site vacuum and a full-Fock gap {#sec-ou-apph-quantum-radial-site}

We derive the needed site facts from (8). For one bracket with $2m$ slots,

$$
\sum_s|T_m(s)|^2
 =\sum_{\ell=0}^m\binom m\ell^2 K_m^2[\ell!(m-\ell)!]^2
 =(m+1)K_m^2(m!)^2.
\tag{18}
$$

Multiplying (18) for $m=6,2$ gives $B=56435097600$. The two normalized bracket spin vectors multiply to $v=A|0\rangle/\sqrt B$.

For every nonzero coefficient in (8), $|s|=8$ and $w(1-s)=w(s)$. In the product of a one-per-slot word and its spin complement, the ordering sign is $(-1)^{120+|s|}=1$. Hence

$$
A^2|0\rangle=B|32\rangle,\quad
A v=\sqrt B|32\rangle,\quad
A^\dagger v=\sqrt B|0\rangle,\quad
A^\dagger|32\rangle=\sqrt B v.
\tag{19}
$$

On $\operatorname{span}\{|0\rangle,v,|32\rangle\}$, the matrix of $h_0$ is the three-site chain with both off-diagonal entries $-\sqrt2$. Its eigenvalues are $-2,0,2$, and its normalized lowest vector is

$$
\omega=\frac{|0\rangle+\sqrt2v+|32\rangle}{2}.
\tag{20}
$$

To check the rest of the full Fock space, fix a nonempty proper set $S$ of singly occupied slots and leave all complementary slots empty. Applying $A$ maps this space to the space with precisely the slots of $S$ doubly occupied and the complementary slots singly occupied. Applying $A^\dagger$ reverses this map; the other directions vanish. Its matrix is a flattening of $w(s)$, with spin-complement ordering signs, so its Hilbert–Schmidt norm is $\sqrt B$ and its operator norm is at most $\sqrt B$. These are disjoint two-layer blocks. States with both an empty and a doubly occupied slot are killed by both $A$ and $A^\dagger$. On the all-singly-occupied space, the part orthogonal to $v$ is also killed by both, by (19) and its coefficient contraction. These statements exhaust the occupation patterns.

Thus outside the three-dimensional block all eigenvalues of $h_0$ lie in $[-\sqrt2,\sqrt2]$. In particular $\omega$ is the unique ground vector on the **entire** 32-mode site Fock space,

$$
h_0\ge-2,\qquad
h_0+2\ge\Delta(1-|\omega\rangle\langle\omega|),
\qquad\Delta=2-\sqrt2>\tfrac12.
\tag{21}
$$

The vacuum, filled state, and $A$ are gauge invariant, as checked above; hence $\omega$ is gauge invariant. This is an onsite statement. It does not assert a gap for the scalar-enlarged physical Hamiltonian.

## 4. Exact pair susceptibility, with the signed vertex {#sec-ou-apph-quantum-radial-susceptibility}

Let $P_0=|\omega\rangle\langle\omega|$ and define the bounded site operator

$$
T=(h_0+2)^{-1}(1-P_0),\qquad \|T\|\le\Delta^{-1},
\tag{22}
$$

where the inverse is only on the orthogonal complement of $\omega$.

For $\phi=(0,s)$, real $s$, the matrix $H(\phi)=sI_2$. The signed map $P$ makes (9) a sum of eight distinct cross-half slot singlets, two in the lepton bracket and six in the quark bracket, with coefficients of modulus $|s|$. Each slot belongs to one such pair. Each singlet contains two disjoint mode-pair terms. A two-mode operator $c_i^\dagger c_j^\dagger+(c_i^\dagger c_j^\dagger)^\dagger$ has norm one. The triangle inequality therefore gives $\|O((0,s))\|\le16|s|$. Every unit column is an $SU(2)$ image of $(0,1)$, using $(\varepsilon\bar\phi,\phi)$ at unit norm, and this weak subgroup is contained in $G$. Covariance (17) proves (15) for every $\phi$, and proves the same norm bound for each real unit-coordinate source.

We now compute the resolvent contraction, retaining the interaction in (8). Consider one cross-half slot pair $a,b$ in the $2m$-slot bracket and set

$$
F^\dagger=c_{a0}^\dagger c_{b1}^\dagger-c_{a1}^\dagger c_{b0}^\dagger,
\qquad w=F^\dagger|0\rangle,\qquad \|w\|^2=2.
$$

The normalized bracket in (18) is

$$
\frac1{\sqrt{m+1}}\sum_{\ell=0}^m(-1)^\ell
 |\mathrm{Sym}_m(\ell)\rangle
 |\mathrm{Sym}_m(m-\ell)\rangle.
\tag{23}
$$

Here each symmetric vector is normalized and has the indicated number of spin ones. Formula (23) follows by dividing each coefficient in (18) by $K_mm!\sqrt{m+1}$. Its total spin has zero third component, and the total raising operator annihilates it: the two adjacent-weight ladder coefficients cancel with their displayed opposite signs. It is therefore the singlet of two spins $j=m/2$. Permutation symmetry within the two halves gives

$$
\langle s_a\cdot s_b\rangle=-\frac{j(j+1)}{m^2}
 =-\frac{m+2}{4m}.
$$

The two-slot density matrix is rotationally invariant. Its eigenvalue on the spin singlet is the expectation of $1/4-s_a\cdot s_b$, namely

$$
\lambda_m=\frac{m+1}{2m},\qquad
\lambda_2=\frac34,\qquad \lambda_6=\frac7{12}.
\tag{24}
$$

The CAR flattening on these two occupied slots now gives

$$
A^\dagger A w=B\lambda_m w.
\tag{25}
$$

Here is the sign and normalization justification for (25). In a basis vector with occupied spin $\alpha$ at $a$ and $\beta$ at $b$, a nonzero term of $A$ must use the complementary spin in each selected slot. The local wedge signs are precisely the two epsilon spin complements, up to a common sign determined by the selected slot positions. Contracting the unselected spins in $A^\dagger A$ is thus $B$ times the two-slot reduced density matrix of $v$, with a transpose and those spin complements. The real singlet line is preserved by both operations. Its density eigenvalue is (24), giving (25). The object with Hilbert–Schmidt squared norm $B$ is the flattening matrix of $A$; the corresponding Gram matrix has trace $B$, not $2B$. The factor two here is already $\|w\|^2=2$.

Put $u=Aw/\sqrt{B\lambda_m}$. Then $\|u\|^2=2$, $A^\dagger u=\sqrt{B\lambda_m}w$, and $A^\dagger w=Au=0$ by particle number. Because two even creation polynomials commute, $F^\dagger v=Aw/\sqrt B$. Thus

$$
F^\dagger\omega=\frac{w+c u}{2},\qquad c=\sqrt{2\lambda_m}.
\tag{26}
$$

In the normalized $w,u$ basis, $h_0+2$ is $\left(\begin{smallmatrix}2&-c\\-c&2\end{smallmatrix}\right)$. The weights of (26) at energies $2-c$ and $2+c$ are $(1+c)^2/4$ and $(1-c)^2/4$, respectively. Particle–hole conjugation supplies equal weights for $F\omega$: it takes $A$ to $A^\dagger$, since reversal of sixteen generators costs $(-1)^{120}=1$, and takes $F^\dagger$ to $-F$. It preserves the unique ground line (20). The creation and annihilation cyclic subspaces have particle numbers $2,18$ and $14,30$, so are orthogonal. Consequently the contribution of this one singlet to $\langle O\omega,T O\omega\rangle$, at unit coefficient, is

$$
\frac12\left\{\frac{(1+c)^2}{2-c}+
                  \frac{(1-c)^2}{2+c}\right\}
 =2\frac{1+2c^2}{4-c^2}.
\tag{27}
$$

Distinct slot pairs have no cross contraction. To see this without discarding any interacting channels, apply the slot phase torus $c_{i\alpha}^\dagger\mapsto e^{i\theta_i}c_{i\alpha}^\dagger$ with $\sum_{i=1}^{16}\theta_i=0$. It preserves $h_0,\omega,T$. The characters of pair creation are $e^{i(\theta_a+\theta_b)}$; distinct unordered pairs, and their annihilation characters, are distinct on this torus. Their charge vectors cannot differ by a multiple of the all-ones vector. Orthogonality follows by averaging the characters. The signed $P$ coefficients therefore contribute their squared moduli, not an assumed cancellation or an altered identification.

There are two lepton and six quark slot singlets at $\phi=(0,1)$. Using $c^2=3/2$ and $7/6$ in (27) yields

$$
\begin{aligned}
\langle O(\phi)\omega,T O(\phi)\omega\rangle
 &=\mathfrak a\,\|\phi\|^2,\\
\mathfrak a
 &=4\frac85+12\frac{20}{17}
   =\frac{1744}{85}=2R.
\end{aligned}
\tag{28}
$$

Covariance extends the calculation to every direction and radius. This rederives exactly the zero-hopping static coefficient used in the pinned external-source result [3]. Only this onsite finite-matrix contraction is used from that response calculation; no external-source, hopping, bulk, or physical-gap theorem is transferred to the new law.

## 5. A global lower bound for the local matrix energy {#sec-ou-apph-quantum-radial-lower}

Let $E(s)$ be the eigenvalue continuing $-2$ in $h_0+sO((0,1))$. Set

$$
\rho=\frac{\Delta}{64},\qquad
L_* =\frac{2\Delta}{\rho^4}
     =2^{25}\Delta^{-3}<2^{28}.
\tag{29}
$$

For complex $|s|\le\rho$, the perturbation norm is at most $\Delta/4$. On the circle $|z+2|=\Delta/2$, the resolvent of $h_0$ has norm at most $2/\Delta$, so its Neumann series with this perturbation converges. The enclosed spectral projection has rank one, by continuous deformation from zero. It defines an analytic eigenvalue. The spectrum of a perturbation of the normal matrix $h_0$ lies within its perturbation norm of $\operatorname{spec}(h_0)$: outside those disks the same resolvent Neumann series converges. The unique eigenvalue inside this contour must therefore obey $|E(s)+2|\le\Delta/4$.

The unitary $e^{i\pi N/2}$ fixes $h_0$ and changes every pair vertex to its negative. It also fixes $\omega$. Thus $E(s)$ is even. Differentiating the eigenvector equation at zero, with its correction orthogonal to $\omega$, gives first correction $-T O((0,1))\omega$ and quadratic energy coefficient $-\mathfrak a$, by (28). Cauchy's coefficient bound on the circle of radius $\rho$ then gives, for real $|s|\le\rho/2$,

$$
|E(s)+2+\mathfrak a s^2|
 \le\frac{\Delta}{4}\sum_{k=2}^\infty(|s|/\rho)^{2k}
 \le\frac{\Delta}{3\rho^4}s^4
 \le L_*s^4.
\tag{30}
$$

For these real $s$ it is the lowest eigenvalue: the rest of the spectrum stays above $-2+\Delta-16|s|$, while this branch is at most $-2+16|s|$. For $s\ge\rho/2$, the elementary lower bound $h_0+O\ge-2-16s$ suffices. Indeed $L_*(\rho/2)^3=16$, so $L_*s^4\ge16s$ on this entire tail. With $r=s^2$, covariance and these two bounds prove the global matrix inequality

$$
h_0+O(\phi)\ge -2-2Rr-L_*r^2
\quad\text{for every }\phi\in\mathbb C^2.
\tag{31}
$$

There is no omitted large-field or angular sector in (31).

## 6. Physical trial vectors and their scalar kinetic cost {#sec-ou-apph-quantum-radial-trial}

First isolate the exact quantum link operator $K+M$, on scalar $L^2(G^4)$, and let its lowest energy be $E_G$. Compactness follows directly from (12) and boundedness of $M$. There is a normalized invariant scalar ground vector $\psi_G$. To prove this, take a scalar ground vector, replace it by its absolute value, and use the pointwise weak-gradient inequality $|\nabla|f||\le|\nabla f|$. Its Rayleigh quotient cannot increase, so the absolute value is again a ground vector. Its average over all vertex transformations is still in the same eigenspace, is invariant, and is nonzero: its integral over probability Haar equals the strictly positive integral of that nonnegative vector. Normalize the average. This argument uses neither a link gap nor a weak-magnetic approximation. In particular it retains the tied magnetic term without evaluating or changing it.

For a scalar column $\phi$ at one site, put

$$
W_1(\phi)=T O(\phi)\omega,\quad
\chi(\phi)=\frac{\omega-W_1(\phi)}{\sqrt{1+\|W_1(\phi)\|^2}},
\quad
\mathcal B=\frac{256}{\Delta^2},\quad
\mathcal D=\frac{4096}{\Delta^2}.
\tag{32}
$$

This is a smooth, pointwise normalized function on the whole $\mathbb R^4$, including the origin. Its covariance is exact: $\chi(W(k)\phi)=\Gamma(L(k))\chi(\phi)$, because $\omega,T$ are invariant and (17) holds. It is even in fermion parity.

Let $b_1(\phi)=\|W_1(\phi)\|^2\le\mathcal B r$. Since $(h_0+2)W_1=O(\phi)\omega$, equation (28) gives $\langle W_1,(h_0+2)W_1\rangle=2Rr$. Also $\langle W_1,O(\phi)W_1\rangle=0$: conjugation by $e^{i\pi N/2}$ fixes $\omega$, changes $W_1$ to $-W_1$, and changes $O$ to $-O$. Expanding the Rayleigh quotient therefore gives the exact identity and useful bound

$$
\begin{aligned}
\langle\chi,(h_0+O(\phi))\chi\rangle
 &=-2-\frac{2Rr}{1+b_1(\phi)}\\
 &\le-2-2Rr+2R\mathcal B r^2.
\end{aligned}
\tag{33}
$$

Each of the four real coordinate derivatives of $W_1$ has norm at most $16/\Delta$. Differentiating a normalized vector of norm at least one costs at most twice the derivative of its numerator. Hence

$$
\sum_{j=1}^4\|\partial_j\chi(\phi)\|^2
 \le4(32/\Delta)^2=\mathcal D.
\tag{34}
$$

This is a full Euclidean derivative bound, including every scalar angular direction. There is no choice of a ground-state eigenbundle, no Berry-gauge patch, and no degeneracy assumption.

Here is an explicit radial localization. For $q\ge1$, let

$$
\eta(z)=(1-|z|)_+,
\qquad z=\sqrt q(qr-R),
\qquad
f_q(\phi)=\left(\frac{3q^{5/2}}{2\pi^2R}\right)^{1/2}\eta(z).
\tag{35}
$$

Because $R>10$, its support has strictly positive radius. In four real dimensions the radial measure is $\pi^2 r\,dr$. With $w=qr$, it becomes $\pi^2q^{-5/2}(R+z/\sqrt q)\,dz$. The identities $\int\eta^2=2/3$ and $\int z\eta^2=0$ prove $\|f_q\|_2=1$. In its scalar probability distribution,

$$
\mathbb E[(qr-R)^2]\le q^{-1},\qquad
\mathbb E[r^2]\le(R+1)^2q^{-2}.
\tag{36}
$$

Moreover $|\nabla z|^2=4q^3r=4q^2w$, and $\int|\eta'|^2=2$, so

$$
\int|\nabla f_q|^2
 \le \frac{12(R+1)^2}{R}q^2.
\tag{37}
$$

The triangular function is in the form domain; no pointwise second derivative is required. The identity $qr^2-2Rr=q^{-1}[(qr-R)^2-R^2]$ makes (36) a localization at the prescribed radius, not at a shifted variationally optimized radius.

Define the joint vector

$$
\Psi_q(U,\phi)=\psi_G(U)
   \bigotimes_{x\in\Lambda}[f_q(\phi_x)\chi(\phi_x)].
\tag{38}
$$

Here $\chi$ is pointwise normalized, whereas $f_q\chi$ is normalized after integration over the scalar coordinates; hence $\Psi_q$ is normalized. With the fixed site ordering its tensor product is the usual ordered Fock realization; all its local vectors have even parity. Its invariance under (13) follows from covariance of $\chi$, radiality of $f_q$, and invariance of $\psi_G$. This checks Gauss's law at every vertex, without imposing a unit-column or fixed-radius constraint. Its link energy is exactly $E_G$, since the matter factors have no link dependence, their $\chi$ factors are pointwise normalized, and the scalar factors integrate to one.

For real $f_q$, differentiation of $\|\chi\|^2=1$ makes the real cross term in $\|\nabla(f_q\chi)\|^2$ vanish. Combining (34) and (37) shows that its site kinetic cost is at most

$$
\kappa\left[\frac{12(R+1)^2}{R}q^2+\mathcal D\right]
 \le\left[\frac{12(R+1)^2}{R}+\mathcal D\right]q^{-2}.
\tag{39}
$$

Combining (33), (36), and (39), set

$$
\mathcal T=1+2R\mathcal B(R+1)^2
              +\frac{12(R+1)^2}{R}+\mathcal D.
\tag{40}
$$

The ground energy $E_+$ of the physical paired law then obeys

$$
E_+\le E_G-8-\frac{4R^2}{q}
             +\frac{4\mathcal T+128\Delta}{q^2}.
\tag{41}
$$

The hopping estimate used here is simply (16). This conservative estimate is sufficient even without using the vanishing hopping expectation of the even site product.

## 7. The bound for every physical ground density matrix {#sec-ou-apph-quantum-radial-all-ground}

For $q\ge4L_*$, put $d=qr-R$. Then

$$
\begin{aligned}
(q-L_*)r^2-2Rr
 &=\frac{d^2-R^2}{q}-L_*r^2\\
 &\ge\left(\frac1q-\frac{2L_*}{q^2}\right)d^2
          -\frac{R^2}{q}-\frac{2L_*R^2}{q^2}\\
 &\ge\frac{d^2}{2q}-\frac{R^2}{q}
                         -\frac{2L_*R^2}{q^2}.
\end{aligned}
\tag{42}
$$

The only scalar inequality used in the second line is $(d+R)^2\le2d^2+2R^2$, valid for either sign of $d$, including the boundary $r=0$.

Use the exact full-space link lower bound $K+M\ge E_G$, nonnegativity of scalar kinetic energy, the pointwise matrix bound (31), and (16). As a form inequality on the entire joint Hilbert space, hence also on its physical subspace,

$$
\mathcal H_+\ge E_G-8-\frac{4R^2}{q}
 +\frac1{2q}\sum_x(qr_x-R)^2
 -\frac{8L_*R^2+128\Delta}{q^2}.
\tag{43}
$$

Apply (43) to an arbitrary physical ground density matrix and compare with the physical variational upper bound (41). This gives

$$
\sum_x\mathbb E_\sigma[(qr_x-R)^2]
 \le\frac{8\mathcal T+16L_*R^2+512\Delta}{q}.
\tag{44}
$$

The constants in (1) dominate the right side. Indeed

$$
10<R<11,\quad \tfrac12<\Delta<1,\quad
\mathcal B<1024,\quad\mathcal D<16384,\quad
L_*<2^{28}.
$$

Using $2R<22$ and $R+1<12$ in (40) gives

$$
\mathcal T<1+22\cdot1024\cdot144+
                       \frac{12\cdot144}{10}+16384<2^{22}.
$$

Thus

$$
8\mathcal T+16L_*R^2+512\Delta
 <2^{25}+2^{39}+2^9<2^{40}=C.
\tag{45}
$$

Also $4L_*<2^{30}<Q$. Equations (44)–(45) prove (2) for all the specified quantifiers. Multiplication by an annulus indicator defines an ordinary configuration probability even for a mixed ground state. On the complement of (3), $|qr_x-R|>R/2$; Markov's inequality for its square proves (4). Boundary points of the closed annulus cause no loss in this implication.

## 8. Deleting only the pair vertex {#sec-ou-apph-quantum-radial-deletion}

Everything in (6)–(14) is kept, except that $O$ is removed as in (11). The exact link and site lower bounds, and the same hopping norm, give

$$
\mathcal H_-\ge E_G-8+q\sum_x r_x^2-128\Delta q^{-2}.
\tag{46}
$$

For its physical variational upper bound use $\psi_G$, the four site singlets $\omega$, and the normalized scalar radial Gaussian

$$
f_-(\phi)=(\pi s^2)^{-1}e^{-r/(2s^2)},\qquad s=q^{-1}.
$$

Its density has $\mathbb E r=2s^2$, $\mathbb E r^2=6s^4$, and $\int|\nabla f_-|^2=2s^{-2}$. The kinetic-plus-quartic cost at one site is at most $2q^{-2}+6q^{-3}\le8q^{-2}$ for $q\ge1$. This vector is physical at all vertices. Including the same conservative hopping bound yields

$$
E_-\le E_G-8+(32+128\Delta)q^{-2}.
\tag{47}
$$

Comparing (46) and (47) for **any** physical ground density matrix gives

$$
q\sum_x\mathbb E_{\sigma_-}r_x^2
 \le(32+256\Delta)q^{-2},
$$

which is (5)'s moment bound. On (3), $(qr_x)^2\ge R^2/4$; its probability bound follows. Because $R>10$, already $Q>11520/R^2$. In particular the entire explicit domain in (4) has both the paired probability at least $.9$ and the pair-deleted probability at most $.1$.

The parameter window is nonempty. For example, for any $q$ in (4), the choices $\kappa=q^{-4}$ and $t=\Delta/(2q^2)$ lie in it. This example only witnesses nonemptiness; the estimates hold for every permitted $\kappa,t$, including the permitted upper endpoints and either sign of nonzero hopping.
:::

## 9. Boundaries, interpretation, inputs, and remaining physical questions {#sec-ou-apph-quantum-radial-scope}

The proof uses no thermodynamic or continuum limit. Uniformity means that along **any** sequence $q\to\infty$ with $0<\kappa(q)\le q^{-4}$, $0<|t(q)|\le\Delta q^{-2}$, and any choice of physical ground density matrices, the mean squared deviations in (2) tend to zero. No convergence or uniqueness of the density matrices themselves is asserted. Bounds (2) and (5) also give their respective annulus limits, one and zero. No limit exchange with volume, temperature, adiabatic dynamics, or a scalar orientation is involved.

All estimates include $r=0$, arbitrarily large $r$, degenerate physical ground spaces, and both signs of hopping. They extend to $t=0$ as inequalities, although the stated window deliberately requires nonzero hopping. They do not assert ground-state existence at $\kappa=0$; positivity of $\kappa$ was used in compactness. A positive $q$ confines the fields, and the theorem uses the inclusive endpoint $q=Q$. None of its inequalities relies on a strict gap in the full physical theory. The radial bump has a weak derivative at its corners, which is sufficient for the variational form argument. The local perturbation proof has an overlapping small-field and tail bound at $\sqrt r=\rho/2$, so that boundary is included as well.

The selection mechanism is the actual interacting CAR pair susceptibility (28). Its energy decrease $-2Rr$ competes with the **positive**, zero-quadratic bare quartic $qr^2$. Equations (33) and (38) turn that decrease into an admissible joint quantum upper bound; (31) and (43) prevent physical states from gaining enough elsewhere to evade radial concentration. Scalar kinetic and localization errors, the finite-matrix remainder, and nonzero hopping are all bounded at order $q^{-2}$ in energy. That order is what yields the order $q^{-1}$ scaled radial variance. The link problem cancels through its exact energy $E_G$, not by replacing links with a classical background.

The scalar–fermion vector in (38) depends on all four real scalar coordinates and is covariant rather than gauge fixed. The scalar and matter transformation factors cancel under every local Gauss transformation. Its Euclidean derivative bound includes angular energy. The proof consequently does not promote an external-source minimizing surface into a physical wavefunction or assume an entire Gauss-invariant ground band. The observable is $\|\phi_x\|^2$; the result is not a gauge-variant one-point Higgs expectation. In fact Gauss invariance forces the latter expectation to vanish, since the weak doublet has no invariant vector and its first moment exists here.

The new **MODEL** inputs are full noncompact scalar coordinates with Lebesgue measure; the positive Euclidean kinetic coefficient and its prescribed $q$-window; the spectral quartic family $a=q/32$ with zero bare quadratic; and the stated finite-box coupling and normalization choices. The unit H.6 pair conversion, all four unit Yukawas, $g=e_0^{-1}$, and the common dimensionless energy convention are inputs, not measurements derived from arithmetic. The Gauss action is the explicitly specified scalar extension of H.3. No additional scalar–gauge potential, fitted additive energy, or negative bare mass is used. The sole appearances of $E_G$ are upper and lower comparison quantities of the retained operator, not new parameters.

Leaving the source preparation unchanged would leave its radius prescribed externally. A bare Mexican-hat quadratic could impose a desired radius more cheaply algebraically, but would insert the very negative quadratic/radial datum being replaced. Here a quantized, pair-driven radial distribution replaces that preparation input within the stated regime. Its radius still depends on adjustable **MODEL** units and couplings. It does not determine a physical Higgs mass, the electroweak/Planck hierarchy, or an absolute energy calibration.

Accordingly Q1 still requires common threshold and gauge matching, measured Higgs mass and absolute hierarchy from the master law. Q2 still requires an interacting, local, gauge-invariant, doubler-free four-dimensional chiral continuum measure and three generations in that theory. Q3 still requires physical flavor and mixing predictions, heavy feedback and ultraviolet proton-protection coefficients. Q4 still requires the four-dimensional Lorentzian spin-two dynamics, Newton normalization and a noncircular cosmological constant. No RH input produces any of these field-dynamical steps in this argument. These remain the original Q1–Q4 gaps, not redefined success criteria.

## 10. Sources and proof scope {#sec-ou-apph-quantum-radial-sources}

The following fixed sources specify the inherited law and the onsite comparison calculation. This page supplies the full site-block, susceptibility, physical trial-state, domain, and error arguments.

1. **H.3: exact electric, magnetic, CAR, hopping and all-vertex Gauss law.** [Appendix H.3, English edition](https://github.com/the-omega-institute/trureturing-books/blob/d8305e5e983b682bcc5b543b0e6a5513f13a1bdc/books/omega-unification/en/appendix-h-h16-euclidean-regulator.md), “Ordered matter, electric normalization and Gauss law,” including the Casimir and invariant projection clauses. Used to specify (6)–(14), not to transfer its bounded-perturbation domain to unbounded scalars.
2. **H.6: signed spectral identification and unit pair vertex.** [Appendix H.6, English edition](https://github.com/the-omega-institute/trureturing-books/blob/d8305e5e983b682bcc5b543b0e6a5513f13a1bdc/books/omega-unification/en/appendix-h-h16-spectral-higgs.md) at the same fixed revision, §§H.6.1–H.6.3, supplies the complete $H(\phi),X(\phi)$, signed $P$, congruence, pair normalization, and bare potential. Its explicit statement that it chooses no field measure is the scope distinction requiring the new scalar law here.
3. **Written external-source calculation.** [Infrared external-Higgs response](https://github.com/the-omega-institute/trureturing-books/blob/f740c22cace47544d0f1b8ec544403d3e6c968b8/books/omega-unification/en/appendix-h-h16-infrared-response.md), §1 and §3, equations (3)–(5), (14)–(20). Its cross-half singlet eigenvalues and zero-hopping pair channels are rederived in Sections 3–4. Its external-field bulk/transport results are not hypotheses here.
4. **Physical benchmarks.** [Omega Unification README, English edition](https://github.com/the-omega-institute/trureturing-books/blob/d8305e5e983b682bcc5b543b0e6a5513f13a1bdc/books/omega-unification/en/README.md), questions and ledger at the same fixed revision as H.3. This supplies the Q1–Q4 scope, not a dynamical premise.

This page gives a complete analytical written proof (**ARGUED**), not Lean kernel verification. It invokes no bulk, clustering, Born–Oppenheimer, or adiabatic theorem: the finite-matrix analytic estimate is proved in Section 5, and the joint physical-space argument is supplied directly rather than inferred from an external-source theorem. The constants are sufficient bounds and are not optimized. The reader can then return to the [joint preparation in H.7](appendix-h-native-gauge-higgs-preparation.md), distinguishing the ground-state radial selection here from the preparation still specified by inputs there.
