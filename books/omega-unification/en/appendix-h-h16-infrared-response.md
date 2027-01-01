# Infrared external-Higgs response on the sixteen-slot wall {#sec-ou-apph-h16-infrared-response}

What quadratic response does the **unmodified interacting H.6 wall at zero Higgs source** give to a slowly varying external Higgs field? Its leading mass is negative, its temporal kinetic weight is positive, and its leading spatial alignment is positive. The lepton and quark channels differ. The same unpaired vacuum has **positive plaquette energy**, hence **negative Wilson stiffness**. The positive Higgs transport therefore does not make the joint induced gauge–Higgs model healthy. These are conditional model results with the written proof below (`MODEL / ARGUED`), without Lean verification. The proof resolves the exact interacting pair channels, calculates the two-hop anomalous contraction, and controls the response and its derivatives on open boxes before taking the bulk limit.

The main formulas, including the source normalization, are

$$
\begin{split}
M_\ell&=|y_\nu|^2+|y_e|^2,\qquad
M_q=3(|y_u|^2+|y_d|^2),\quad m_1=M_\ell+M_q,\\
\epsilon&=g e_0,\quad e_0=\sqrt{B/2},\quad B=56435097600,\quad
\Delta=g\sqrt B(\sqrt2-1),\quad
\alpha=\epsilon/\Delta=1+1/\sqrt2,\\
a_H(t)&=-\frac{2}{\epsilon}
 \left(\frac85M_\ell+\frac{20}{17}M_q\right)+O(t^2),\\
Z_\tau(t)&=\frac{2}{\epsilon^3}
 \left(\frac{332}{125}M_\ell+\frac{6828}{4913}M_q\right)+O(t^2),\\
J_H(t)&=\frac{t^2}{\epsilon^3}
 \left(\frac{8857}{1600}M_\ell+
 \frac{477409}{166464}M_q\right)+O(t^4).
\end{split}
\tag{1}
$$

Here the action convention is minus the logarithm of the normalized **ordinary**, time-ordered matter trace. In particular $J_H>0$ multiplies $\sum_{x,i}|\phi_x-W(U_{x,i})\phi_{x+i}|^2$. Section 7 replaces every $O(\cdot)$ in (1) by a volume-independent bound. It proves existence and differentiability of the bulk response throughout the admitted window $|t|/\Delta\le1/7680$, and certifies all three signs, with explicit relative errors, for the nonzero subwindow

$$
0<|t|\le 2^{-46}\Delta.
\tag{2}
$$

The small constant in (2) is a sufficient proof bound, not a fitted scale or a claim about the largest possible sign domain. At $t=0$ the mass and temporal statements remain strict for $m_1>0$, whereas spatial transport is exactly zero.

## 1. Exact law, probes, and order of limits {#sec-ou-h16-ir-law}

The law is H.6.1–H.6.3 of [the spectral-Higgs appendix][H6], with the source gap and unpaired plaquette calculation in [Chapter 7, §7.3.4][Ch7] and the occupation-block and support-block proofs in [Appendix A][A]. These source references use revision `9cb78a256660f0bd80f0ea5c714223d8ff272743`. The Pauli/CAR convention, the degree-sixteen tensor, and the interaction are unchanged.

For every nonempty open rectangular $\Lambda\subset\mathbb Z^3$, including side lengths one, the Hilbert space is the finite exterior algebra on $32|\Lambda|$ modes. Order sites lexicographically, then internal slots

$$
(Q,u^c,d^c,L_{\rm lep},e^c,\nu^c),\qquad (6,3,3,2,1,1),
$$

then spins $0,1$. The $u^c$ images are $e_2\wedge e_3,e_3\wedge e_1,e_1\wedge e_2$, so the second image includes the minus sign relative to the increasing wedge $e_1\wedge e_3$. The lepton map is $v\mapsto\varepsilon v$, where $\varepsilon=\left(\begin{smallmatrix}0&1\\-1&0\end{smallmatrix}\right)$ and $\varepsilon_{01}=1$. The same matrix is $\varepsilon_{\rm spin}$ on spin. It is distinct from the excitation energy $\epsilon$. These are the map $P$ of H.6.1, not a replacement identification.

With $K_6=36,K_2=1$, define the same tensor

$$
T_m(s)=\mathbf1_{|s|=m}K_m(-1)^r r!(m-r)!,\quad
r=\sum_{i=1}^m s_i,
\quad
A=\sum_s T_6(s_1,\ldots,s_{12})T_2(s_{13},\ldots,s_{16})
\prod_{i=1}^{16}c_{i,s_i}^\dagger .
\tag{3}
$$

The product in (3) is in increasing slot order. Write $H_{16}=-g(A+A^\dagger)$, $g>0$. Majorana input is identically zero. For $\phi\in\mathbb C^2$,

$$
\begin{split}
X(\phi)&=(\varepsilon\bar\phi,\phi)\operatorname{diag}(y_\nu,y_e)
\ \oplus\ ((\varepsilon\bar\phi,\phi)\operatorname{diag}(y_u,y_d)\otimes I_3),\\
S(\phi)&=\begin{pmatrix}0&X(\phi)\\X(\phi)^T&0\end{pmatrix},\quad
D(\phi)=(PS(\phi)P^T)\otimes\varepsilon_{\rm spin},\\
F^\dagger(\phi)&=\tfrac12\sum_{ij}D_{ij}(\phi)c_i^\dagger c_j^\dagger,
\quad O(\phi)=F^\dagger(\phi)+F(\phi).
\end{split}
\tag{4}
$$

In particular a cross-slot matrix entry multiplies $c_{a0}^\dagger c_{b1}^\dagger-c_{a1}^\dagger c_{b0}^\dagger$, whose empty-vacuum norm squared is **two**. There is no $1/\sqrt2$ in this vertex. The unitary $P$, its transpose in (4), and the spin epsilon are retained. The pair inner product is $\langle D,E\rangle_2=\frac12\operatorname{tr}D^\dagger E$.

Each edge is counted once, $y=x+\hat i$, and $U_{xy}$ transports **from $y$ to $x$**. With $L=R_{16}\otimes I_2$,

$$
H[U,\phi]=\sum_x(H_{16,x}+O_x(\phi_x))+
t\sum_{xy}\{c_x^\dagger L(U_{xy})c_y+c_y^\dagger L(U_{xy})^\dagger c_x\}.
\tag{5}
$$

All operators have the whole finite Hilbert space as domain. They are bounded and even; (5) is self-adjoint for physical probes and real $t$. We use lattice spacing one and $\hbar=1$. One consistent assignment is dimensionless $\phi$, with $y,g,t,\Delta,\epsilon$ in energy units. Then $a_H,J_H$ have energy units and $Z_\tau$ has inverse-energy units. Equivalently one may put the energy unit in $\phi$ and take dimensionless Yukawas. What is fixed is that $y\phi$ is an energy and the pair conversion is unity. At spacing $a_{\rm lat}$, the spatial continuum coefficient is $a_{\rm lat}^2J_H$; an energy density also includes division by the cell volume. Neither this spacing nor an absolute energy calibration is derived here.

The probes are fixed before calculating their responses: $y_a=1$, all other Yukawas zero, for each $a=\nu,e,u,d$, with each of the four real unit polarizations

$$
(1,0),\quad(i,0),\quad(0,1),\quad(0,i).
\tag{6}
$$

"Unit" refers to the chosen pair energy unit. A quark probe has three identical color copies, so it has $m_1=3$; a lepton probe has $m_1=1$. General Yukawas are restored algebraically, without fitting or choosing a polarization after seeing its sign.

For a real source history of compact temporal support, or a periodic history on a circle of length $\beta$, define

$$
\begin{split}
Z_{\Lambda,\beta}[U,\phi]&=2^{-32|\Lambda|}
\operatorname{Tr}\,\mathcal T\exp[-\int_0^\beta H[U(\tau),\phi(\tau)]\,d\tau],\\
\mathcal S_{\Lambda,\beta}[U,\phi]&=-\log
\frac{Z_{\Lambda,\beta}[U,\phi]}{Z_{\Lambda,\beta}[U,0]}.
\end{split}
\tag{7}
$$

The logarithm is the analytic branch through zero source. At static backgrounds the traces are positive. A general time-ordered product with temporal transports need not have a positive trace; positivity is not assumed for it. Discrete forward temporal transport is exactly the H.6.4 convention $v_{j,x}:j\to j+1$, inserted by $\Gamma(\bigoplus_xL(v_{j,x}))$, with $v_j\mapsto k_{j+1}v_jk_j^{-1}$. The covariant temporal difference is $(\phi_{j+1,x}-W(v_{j,x})\phi_{j,x})/\delta$, expressed in the outgoing frame; its limit defines $D_\tau\phi$ in this note. Ordinary cyclic closure, with no parity insertion, gives (7) in the continuum-time limit. The factor $2^{-32|\Lambda|}$ cancels in the ratio.

First take $\beta\to\infty$ at **fixed box** in (7). For compactly supported insertions this gives the normalized connected ground-state response; for a periodic monochromatic probe it gives its action per unit time. Only afterwards take interior points to a bulk limit, or the energy/action per site on growing rectangles. Low frequency and momentum derivatives are taken in the uniform holomorphic neighborhood proved in §6. There is no interchange with a continuum limit or a dynamical gauge-field integral.

## 2. Full quadratic response and its exact spectral prescription {#sec-ou-h16-ir-spectrum}

::: {.theorem #thm-ou-apph-h16-infrared-response title="Infrared external-Higgs response" status="written-proof" proof="pf-ou-apph-h16-infrared-response" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Infrared external-Higgs response on the sixteen-slot wall, sections 1-9, equations (1)-(47a)" request="https://github.com/the-omega-institute/trureturing-requests/issues/4752"}
For every nonempty finite open rectangular box with the law, probes, ordinary source trace, and order of limits specified above, let $g>0$, set the Majorana entry to zero, and assume real $|t|/\Delta\le1/7680$. At arbitrary fixed physical links the zero-source ground is simple and gapped, and its quadratic response is (8)–(9),(11), with the exact zero-hopping symbol (19). For a fixed compatible infinite background the local kernel and local ground state have bulk limits. At flat links the scalar decomposition (13), spectral moments (13a), leading coefficients (1), and differentiated bulk response hold on rectangular exhaustions in all three directions. The coefficient and derivative remainders are (42)–(45) and (43). For $m_1>0$ and $0<|t|\le2^{-46}\Delta$, the flat-bulk coefficients satisfy $a_H<0$, $Z_\tau>0$, and $J_H>0$; at $t=0$ the first two signs remain strict and $J_H=0$. The temporal spectral matrix is nonnegative throughout the admitted window. The same-vacuum fourth-order plaquette coefficient is (46), with negative Wilson stiffness. For $m_1>0$ and nonzero admitted $t$, the first ratio enclosure (47) holds throughout the window; the second holds under the strict denominator condition $D_->0$, including $N_-<0$, with equality cases and punctured limits as specified below. If $m_1=0$, the entire Higgs kernel is zero and both normalized ratios are undefined.
:::

::: {.proof #pf-ou-apph-h16-infrared-response}

Let $\Omega_t$ be the normalized, simple zero-source ground state and $D_t=H[U,0]-E_t$. Its gap is the mirror gap: at zero source the cited support-block proof gives $G\ge437\Delta/648$ in the entire admitted hopping window. It is not a Wilson-operator gap. For real coordinate source operators $O_{xA}=\partial_{q_{xA}}O_x$, $q=(\operatorname{Re}\phi_1,\operatorname{Im}\phi_1,\operatorname{Re}\phi_2,\operatorname{Im}\phi_2)$, the connected kernel is

$$
\begin{split}
C_{xA,yB}(\tau)&=\langle\Omega_t,O_{xA}e^{-|\tau|D_t}(1-|\Omega_t\rangle\langle\Omega_t|)O_{yB}\Omega_t\rangle,\\
\mathcal S^{(2)}&=-\frac12\sum_{xA,yB}\int d\tau\,d\sigma\,
q_{xA}(\tau)C_{xA,yB}(\tau-\sigma)q_{yB}(\sigma),\\
K_{xA,yB}(\omega)&=-\left\langle O_{xA}\Omega_t,
\frac{D_t}{D_t^2+\omega^2}(1-|\Omega_t\rangle\langle\Omega_t|)
O_{yB}\Omega_t\right\rangle.
\end{split}
\tag{8}
$$

Thus $\mathcal S^{(2)}=\int\frac{d\omega}{2\pi}\,q(-\omega)^TK(\omega)q(\omega)$. Equation (8), together with (3)–(5), is an exact finite-volume spectral formula for the **whole** quadratic kernel, not just its first hopping coefficients. For a spectral decomposition, replace the last line by

$$
-\sum_{n>0}\frac{E_n-E_t}{(E_n-E_t)^2+\omega^2}
\langle\Omega_t|O_{xA}|n\rangle\langle n|O_{yB}|\Omega_t\rangle.
\tag{9}
$$

No inverse is taken on the ground line. Degenerate excited levels cause no ambiguity: their spectral projections can be used in (9). Section 6 also gives a convergent coefficient recursion and a uniform remainder, so (8) is not being used as a substitute for calculating the consumer coefficients.

Here is why (8) has no omitted antisymmetric temporal term. The antiunitary particle–hole map of Appendix A is

$$
\Theta c_{xi}\Theta^{-1}=(-1)^{x_1+x_2+x_3}c_{xi}^\dagger.
\tag{10}
$$

Reversal of sixteen creators costs $(-1)^{120}=1$. The real tensor (3) therefore goes to its adjoint. Reordering a directed edge costs $-\sigma_x\sigma_y=1$, including complex unitary link coefficients because $\Theta$ conjugates them. Hence $\Theta H[U,0]\Theta^{-1}=H[U,0]$. In contrast, reordering the two creators in (4) gives $\Theta O_{xA}\Theta^{-1}=-O_{xA}$, for **all** real polarizations and complex Yukawas. Choose the phase on the simple ground line to be fixed by $\Theta$. All matrix elements $\langle O_{xA}\Omega_t,f(D_t)O_{yB}\Omega_t\rangle$, for real $f$, are then real; self-adjointness makes them symmetric in the two source indices. This proves (8), zero one-point response, and the absence of a Berry term. In particular the coefficient matrix of $\omega^2$ is exactly

$$
Z^{\Lambda}_{xA,yB}=\langle O_{xA}\Omega_t,D_t^{-3}(1-P_t)O_{yB}\Omega_t\rangle\succeq0.
\tag{11}
$$

The static matrix is negative semidefinite. These two sign statements hold wherever the simple gapped zero-source vacuum exists; they are consequences of the normalized interacting spectral response, not of a Gaussian approximation.

At flat links, global $G_6$ acts on $\phi$ through the full $U(2)$ image. Together with (10) and the separate spatial reflections this makes the bulk scalar symbol the same for all four real probes (6). Cross terms between distinct Yukawa entries vanish: (3) and species-preserving hopping are invariant under the species phase torus

$$
6\theta_Q+3\theta_u+3\theta_d+2\theta_L+\theta_e+\theta_\nu=0.
\tag{12}
$$

Each marked pair has charge vector $e_{\rm left}+e_{\rm right}$. The sum or difference of two different such vectors is not a multiple of $(6,3,3,2,1,1)$; its $Q$-coordinate has magnitude at most two, while a nonzero integer multiple, forced by the sterile coordinate, has magnitude at least six. The case of zero sterile coordinate follows from the same constraint. Thus two insertions can be neutral only within the same species and with opposite pair charge. Within either bracket, unitary changes of the first $m$ slots and the last $m$ slots, with the product of determinants fixed, preserve (3). The cross-pair representation has a unique invariant quadratic norm. This equates the two lepton functions and the two quark functions at flat links and supplies the three color copies. Consequently, **at every hopping order**,

$$
K(\omega,p;t)=M_\ell k_\ell(\omega,p;t)+M_q k_q(\omega,p;t).
\tag{13}
$$

In particular no relative Yukawa phase occurs in this quadratic flat-background kernel. Species equality is not asserted for arbitrary nonflat backgrounds beyond their covariant derivative expansion.

For clarity, the exact coefficients at nonzero hopping are also spectral moments, not unspecified functions. For a fixed real unit polarization, put

$$
T^{(r)}_{xy}=\langle O_x\Omega_t,D_t^{-r}(1-P_t)O_y\Omega_t\rangle.
$$

In the flat bulk, with the absolutely convergent sums justified in §6,

$$
a_H=-\sum_y T^{(1)}_{0y},\qquad
Z_\tau=\sum_y T^{(3)}_{0y},\qquad
J_H=\frac12\sum_y y_i^2T^{(1)}_{0y}\quad(i=1,2,3).
\tag{13a}
$$

Equivalently use $1/|\Lambda|$ times the double sums on open boxes, with $(x_i-y_i)^2/2$ in the last one, and then take their bulk limits. The first two double sums are the corresponding uniform-source matrix elements. Equations (9), (13a), and (33) specify all coefficients exactly; (1),(42) calculate and enclose the physical principal ones. The tensor and frequency Taylor coefficients of every remaining quadratic term are obtained by the same convergent recursion and Cauchy differentiation.

## 3. The exact pair energy channels {#sec-ou-h16-ir-pair}

We use the original interacting site ground state, not the empty Fock state:

$$
v=A|0\rangle/\sqrt B,\qquad
\omega_0=(|0\rangle+\sqrt2v+|32\rangle)/2,
\qquad H_{16}\omega_0=-2\epsilon\omega_0.
\tag{14}
$$

The source occupation blocks are particularly small. A source pair always connects a slot in the first half of a bracket to one in its second half. Put

$$
F^\dagger=c_{a0}^\dagger c_{b1}^\dagger-c_{a1}^\dagger c_{b0}^\dagger,
\quad w=F^\dagger|0\rangle,\quad \|w\|^2=2.
$$

The two-spin reduced density of $v$ on these slots has singlet eigenvalue

$$
\lambda_m=\frac{m+1}{2m},\qquad
\lambda_\ell=\frac34,\quad\lambda_q=\frac7{12}.
\tag{15}
$$

For completeness, the normalized bracket is the singlet of two symmetric spins $j=m/2$. This follows directly from the coefficients in (3): there are $\binom mr^2$ strings for a fixed first-half count $r$, and their amplitudes are $K_m(-1)^rr!(m-r)!$, giving equal norm in each of the $m+1$ paired symmetric-spin weight states. Since $(J_1+J_2)^2=0$, $\langle J_1\cdot J_2\rangle=-j(j+1)$. Permutation symmetry makes each cross-slot $\langle s_a\cdot s_b\rangle=-(m+2)/(4m)$. The spin-$\tfrac12$ singlet projector is $1/4-s_a\cdot s_b$, giving (15). The triplet eigenvalues are each $(m-1)/(6m)$. This also derives the density matrix rather than inferring its eigenvalue from a numerical norm.

The signed spin complement in the CAR flattening is the product of the two epsilon maps, times a slot-dependent common sign; it preserves the singlet line. Therefore

$$
A^\dagger A w=B\lambda_m w,
\quad u=Aw/\sqrt{B\lambda_m},\quad
\|u\|=\|w\|,
\quad F^\dagger v=Aw/\sqrt B.
\tag{16}
$$

The last equality is also the exact identity $[A,F^\dagger]=0$. Equations (16) prove that the two-dimensional cyclic subspace $\mathcal C_w=\operatorname{span}\{w,u\}$ is invariant: $Aw=\sqrt{B\lambda_m}u$ and $A^\dagger u=\sqrt{B\lambda_m}w$, while $A^\dagger w=Au=0$ by particle number. In its normalized $w,u$ basis the shifted site Hamiltonian is

$$
\epsilon\begin{pmatrix}2&-c\\-c&2\end{pmatrix},\qquad
c=\sqrt{2\lambda_m}.
\tag{17}
$$

Its excitation energies are $\epsilon(2\mp c)>0$. The pair-created part of (14) is $(w+cu)/2$ and lies entirely in $\mathcal C_w$, with weights $\|w\|^2(1\pm c)^2/8$ in those two eigenchannels. The full particle-number sectors can have additional directions; their exhaustion is not needed for this source spectral measure. Particle–hole symmetry supplies a disjoint pair-annihilated cyclic subspace with the same spectral weights. This proves all energy-channel and normalization factors used next. The $P$ signs in (4) only take linear combinations of these cross-slot singlets. The norm and the reduced-density eigenvalue are invariant under those specified changes within the bracket halves; no replacement of $PSP^T$ by a different physical vertex is involved.

Define, for $x=c^2$,

$$
f(x)=\frac{1+2x}{4-x},\qquad
z(x)=\frac{4+19x+4x^2}{(4-x)^3}.
\tag{18}
$$

For a source matrix of the H.6 cross-half spin-singlet form confined to one bracket, its exact zero-hopping symbol is

$$
k_D(\omega;0)=-\frac{\|D\|_2^2}{4}
\sum_{s=\pm1}\frac{(1+sc)^2\epsilon(2-sc)}{\epsilon^2(2-sc)^2+\omega^2}.
\tag{19}
$$

The factor $1/4$, rather than $1/8$, includes both particle-number blocks. Expanding the two positive denominators gives

$$
k_D(\omega;0)=-\frac{\|D\|_2^2}{\epsilon}f(x)
+\frac{\|D\|_2^2}{\epsilon^3}z(x)\omega^2+O(\omega^4).
\tag{20}
$$

Using $\|D_\ell(\phi)\|_2^2=2M_\ell|\phi|^2$, $\|D_q(\phi)\|_2^2=2M_q|\phi|^2$, and $x_\ell=3/2,x_q=7/6$ proves the first two leading coefficients in (1). Their full zero-hopping frequency dependence is (19), not just a low-frequency estimate.

## 4. Two hops and the spatial sign {#sec-ou-h16-ir-two-hops}

The relevant object at two hops is the linear anomalous **interacting** site correlation. For $\tau>0$, put

$$
\left.\frac{d}{ds}\langle c_i e^{-\tau(H_{16}+sO(D)-E(s))}c_j\rangle_s\right|_{s=0}
=D_{ij}\,b_x(\tau).
$$

This derivative includes both endpoint ground vectors and the evolution between the insertions. It is

$$
b_x(\tau)=e^{-\epsilon\tau}
\left[\frac{f(x)}{\epsilon}+\frac{x-1}{4}\tau\right].
\tag{21}
$$

Here is an explicit derivation. By the singleton occupation block, $c_i\omega_0$ and $c_i^\dagger\omega_0$ have excitation energy exactly $\epsilon$, with squared norm $1/2$. The two differentiated endpoint vectors therefore contribute $e^{-\epsilon\tau}\partial_s\langle c_ic_j\rangle_s|_0$. Differentiating the site energy (20), and using $F(D)=-\sum_{i<j}\bar D_{ij}c_ic_j$, gives this equal-time derivative as $f(x)D_{ij}/\epsilon$. The middle Duhamel insertion contributes

$$
-\tau e^{-\epsilon\tau}\langle\omega_0,c_iO(D)c_j\omega_0\rangle.
$$

Only the creation part of $O$ contributes to this matrix element. The CAR and (15) give

$$
\langle c_iO(D)c_j\rangle_0
=D_{ij}/2+\langle F^\dagger(D)c_ic_j\rangle_0
=\frac{1-x}{4}D_{ij}.
\tag{22}
$$

In the last equality the pair occupation weight is $1/4+\lambda_m/2=(1+x)/4$: the filled component of (14) contributes $1/4$, its $v$ component contributes $\lambda_m/2$, and the empty component contributes zero. This proves (21), including the middle energy-channel term. Omitting that term would change both ratios in §8.

At independently nonzero small site sources, ordinary second-order ground perturbation in hopping is

$$
E^{(2)}=-t^2\sum_{xy}\int_0^\infty
\langle h_{xy}(\tau)h_{xy}(0)\rangle_{\phi_x,\phi_y}\,d\tau.
\tag{23}
$$

Different edges cannot contribute at this order because they leave an endpoint odd. The first derivative of a normal, number-conserving site correlator with respect to a pair source vanishes by $N\bmod16$. Thus the mixed endpoint source coefficient in (23) comes entirely from the two anomalous contractions. At flat links, write $T=c_x^\dagger c_y$. Moving the $y$ annihilator past the next $x$ creator gives

$$
\langle T(\tau)T(0)\rangle
=-\sum_{ij}\langle c_{xi}^\dagger(\tau)c_{xj}^\dagger\rangle
\langle c_{yi}(\tau)c_{yj}\rangle.
$$

By (10), the creation correlation to first order in source is minus the conjugate of the annihilation correlation. This is the second minus sign. Adding $T^\dagger T^\dagger$ consequently gives

$$
4\operatorname{Re}\langle D_x,D_y\rangle_2\,b_x(\tau)^2.
\tag{24}
$$

The same calculation with a link inserts $L(U)D_yL(U)^T$; the congruence in H.6.2 changes its real pair inner product to $2M_a\operatorname{Re}(\phi_x^\dagger W(U)\phi_y)$. This verifies the endpoint-to-base orientation in the bond.

The mixed energy term is therefore $-8t^2M_a I(x)\operatorname{Re}(\phi_x^\dagger W\phi_y)$, where

$$
I(x)=\int_0^\infty b_x(\tau)^2d\tau
=\frac1{\epsilon^3}\left[\frac{f(x)^2}{2}
+\frac{f(x)(x-1)}8+\frac{(x-1)^2}{64}\right].
\tag{25}
$$

Since the cross term of $J|\phi_x-W\phi_y|^2$ is $-2J\operatorname{Re}(\phi_x^\dagger W\phi_y)$, one obtains

$$
J^{(2)}_a=4t^2M_a I(x)=\frac{t^2M_a}{\epsilon^3}j(x),\qquad
j(x)=2f(x)^2+\frac12f(x)(x-1)+\frac{(x-1)^2}{16}.
\tag{26}
$$

This proves the third leading coefficient of (1). It is strictly positive in both prescribed nonzero channels. The calculation uses the interacting $\omega_0$, its pair excitations, its odd excitation cost, and the CAR signs. It does not use the $g=0$ thermal coefficient.

## 5. What the derivative expansion includes {#sec-ou-h16-ir-derivatives}

In the translation-invariant flat bulk, reflections of each spatial coordinate, cubic rotations, global $U(2)$, and (10) imply the exact small-frequency/momentum form

$$
K(\omega,p;t)=a_H(t)+Z_\tau(t)\omega^2+
2J_H(t)\sum_{i=1}^3(1-\cos p_i)+R_{\rm der}(\omega,p;t).
\tag{27}
$$

Here $R_{\rm der}$ starts at total derivative order four. Replacing $p_i^2$ by $2(1-\cos p_i)$ in the second-order term moves an explicitly analytic fourth-order term into that remainder. A precise bound is given in §7. With weak external links and temporal transports near a flat background, (27) has the covariant principal part

$$
\int d\tau\left[\sum_x\{a_H|\phi_x|^2+Z_\tau|D_\tau\phi_x|^2\}
+J_H\sum_{x,i}|\phi_x-W(U_{x,i})\phi_{x+i}|^2\right].
\tag{28}
$$

This is a local-response/slow-probe statement; it does not replace the exact nonlocal kernel (8).

The exclusions at derivative order at most two are explicit. A charged anomalous $\phi\phi$ term is forbidden by the $U(1)$ subgroup of the full $U(2)$ image. A real/imaginary or weak-component mass splitting is forbidden by the same image. Antisymmetric first temporal derivatives vanish by (10) and (11); a symmetric first derivative is a temporal boundary term. Spatial first derivatives and $\omega p_i$ terms are forbidden by the separate spatial reflections. Mixed $p_ip_j$, $i\ne j$, vanish for the same reason, and the three diagonal spatial coefficients agree by cubic rotations. A term linear in a curvature two-form has no invariant spatial or spacetime two-form with which to contract; its spatial and temporal components are excluded by these reflections/rotations. There is consequently no additional invariant quadratic principal term at this order.

There **are** longer-range quadratic terms at higher hopping orders. They are retained by (8), the recursion in §6, and the remainder in (27); an exact nearest-neighbor kernel at nonzero $t$ is not asserted. At derivative order four, terms of the types $\omega^4$, $\omega^2\sum p_i^2$, $\sum p_i^4$, and $\sum_{i<j}p_i^2p_j^2$, with their covariant completions, are allowed and are included in $R_{\rm der}$. Boundary sites can have different diagonal masses and different directional/bond responses. They remain in the finite-volume formula. For the real unit-Yukawa probes the zero-source Hamiltonian is real in the occupation basis; real-polarization source operators are real and imaginary-polarization operators are purely imaginary. Equation (10) forces their mixed spectral matrix elements to be real, hence zero. Together with global $U(2)$ and (12), this makes the flat open-box static coefficients real scalar coefficients as well. On those boxes the static kernel can equivalently be written using all pairwise bond weights $J_{xy}=-K_{xy}(0)$, with the corresponding row-sum mass; distant weights need not all be positive. The positive principal coefficient in (27) and the positive leading nearest-neighbor weight in (26) do not assert that stronger property.

## 6. Uniform gap, analyticity, and local-response limits {#sec-ou-h16-ir-limits}

This section supplies a quantitative product-vacuum argument on the **actual open boxes**. No periodic-cube theorem is transferred by analogy. The onsite dimension is finite but no enumeration of the full many-site Hilbert space is used. Write $\Omega_0=\bigotimes_x\omega_0$ for the reference product and $p_x=|\omega_0\rangle\langle\omega_0|_x$.

### 6.1 A harmonic probe is an exact change of frame

Introduce the bookkeeping charge

$$
Q_x=N_{d^c,x}+N_{e^c,x}-N_{u^c,x}-N_{\nu^c,x}.
\tag{29}
$$

Here each $N_{R,x}$ sums the occupancies of both spins in species $R$. In the slot order of (3), the single-mode species charges are $(q_Q,q_{u^c},q_{d^c},q_L,q_{e^c},q_{\nu^c})=(0,-1,1,0,1,-1)$. Every monomial of $A_x$ has net charge $-3+3+1-1=0$, so $[Q_x,H_{16,x}]=0$. The empty, one-per-slot, and filled components of (14) all have charge zero, giving $Q_x\omega_0=0$; the eight positive-charge and eight negative-charge modes also give $\|Q_x\|=8$.

A species-preserving physical hop need not commute with an individual $Q_x$. Put $T_{xy,r}=c_{x,r}^\dagger L_r(U_{xy})c_{y,r}$, summing all internal indices and both spins of species $r$. The identities $[Q_z,c_{x,r,i}^\dagger]=q_r\delta_{zx}c_{x,r,i}^\dagger$ and their annihilation counterparts give, term by term,

$$
[Q_z,T_{xy,r}]=q_r(\delta_{zx}-\delta_{zy})T_{xy,r},
\qquad Q=\sum_z Q_z,\qquad [Q,T_{xy,r}]=0.
\tag{29a}
$$

Thus the summed charge $Q$ commutes with every physical hopping and with the zero-source Hamiltonian $H[U,0]$. The local charges $Q_x$ generate onsite covariance and spatial endpoint twists. Up/neutrino pair creation has charge $-1$, and down/electron pair creation has charge $+1$. The conjugation of the first Higgs column in (4) is essential here. Applying these charges to the creation terms and their adjoints gives

$$
O_x(e^{i\theta}\phi)=e^{i\theta Q_x}O_x(\phi)e^{-i\theta Q_x}.
\tag{30}
$$

For a monochromatic source $\phi_x(\tau)=s n e^{i(p\cdot x+\omega\tau)}$, with a fixed unit weak column $n$, put $\theta_x=p\cdot x+\omega\tau$ and $\mathcal U_\theta=\exp(i\sum_x\theta_xQ_x)$. Write $\psi=\mathcal U_\theta\widetilde\psi$ in the Euclidean evolution. Equation (30) makes the transformed source constant, while (29a) gives

$$
\mathcal U_\theta^{-1}T_{xy,r}\mathcal U_\theta
 =e^{iq_r(\theta_y-\theta_x)}T_{xy,r},\qquad
\mathcal U_\theta^{-1}\partial_\tau\mathcal U_\theta=i\omega Q.
\tag{30a}
$$

Consequently, for $y=x+\hat j$, the directed hop and its reverse acquire $e^{iq_r p_j}$ and $e^{-iq_r p_j}$, respectively, and the Euclidean generator acquires $i\omega Q$. This follows from the local endpoint transformation. Each $Q_x$ has integer spectrum, so $\mathcal U_\theta(\beta)=\mathcal U_\theta(0)$ when $\omega\beta\in2\pi\mathbb Z$; cyclic trace closure is unchanged. This proves the identity first at Matsubara frequencies. At a fixed box, the isolated eigenvalue and the gap in real part below give the ground-state limit; sequences of Matsubara frequencies tending to any real small frequency give its continuous value. The identity then extends holomorphically. The quadratic coefficients are precisely (8), as is also seen by inserting the charge-$\pm1$ spectral projections in the resolvent.

This use of $Q$ is an exact verification device for the original source trace. It is not an added interaction, a new physical gauge field, or a changed Hamiltonian. A complex momentum or frequency is used solely for Cauchy bounds.

### 6.2 Explicit contraction constants

Set

$$
\rho=\Delta/4096,\quad r_p=1/8,\quad \eta=\Delta/32,
\quad R=1/12,\quad C_y=16\sqrt{m_1},\quad s_0=\Delta/(1024C_y).
\tag{31}
$$

When $m_1=0$, all source operators vanish and this part is unnecessary. For a unit polarization, $\|O\|\le C_y$. To verify this bound without using the full Fock dimension, skew-diagonalize the pair matrix: $\|F^\dagger\|\le2(|y_\nu|+|y_e|+3|y_u|+3|y_d|)$. Adding its adjoint and applying Cauchy–Schwarz, with eight right spectral coordinates, gives $\|O\|\le4\sqrt{8m_1}<16\sqrt{m_1}$. The same bound applies to the normed complex linear extension of one real polarization; for several independent coordinates use the sum of their amplitude bounds.

Use $|t|\le\rho$, $|\operatorname{Im}p_i|\le r_p$, $|\operatorname{Im}\omega|\le\eta$, and onsite source norm $u\le\Delta/1024$. Real parts of momentum and frequency are unrestricted. On each nonempty excitation-support block $S$, the free operator

$$
D_0+i\omega Q,\qquad D_0=\sum_x(H_{16,x}+2\epsilon),
$$

is normal, and its real part is at least $(\Delta-8\eta)|S|=(3\Delta/4)|S|$. Here $D_0,Q$ commute and both preserve the excitation-support projections; this checks the free inverse hypothesis explicitly.

For clarity the edge bound used here is **44**, not a dimension-dependent estimate. In the product vacuum the one-body density is $I/2$, anomalous pairs vanish, and each $c_i^{(\dagger)}\omega_0$ has energy $\epsilon$. Compression of $h_e^\dagger h_e$ to the vacuum at either endpoint is bounded by $16e^{2r_p}I$. Thus all blocks with a vacuum input or output at an endpoint have norm at most $4e^{r_p}$; the remaining block has norm at most $32e^{r_p}$. The latter bound follows by unitary diagonalization within the charge sectors: the edge is a sum of 32 commuting two-mode terms whose norms are at most $e^{r_p}$. The sum of the four output-block bounds for each input is at most $44e^{r_p}$. The vacuum output column has only two odd endpoints and norm at most $4e^{r_p}$. These statements also hold for the adjoint, which verifies the output-vacuum cases for complex twists. A one-site source costs at most $2u$ in the same column norm. With degree $d\le6$, and $e^{1/8}<8/7$, the incident bounds are

$$
J\le264e^{1/8}\rho+2u\le\frac{271}{3584}\Delta,
\qquad
J_v\le24e^{1/8}\rho+2u\le\frac{31}{3584}\Delta.
\tag{32}
$$

Here $J_v$ bounds nonempty vacuum columns and $J$ bounds all columns.

We use the **Kirkwood–Thomas commuting-creator method**, in the support-block form recalled in [Appendix A][A]. The precursor of Bravyi, DiVincenzo and Loss [BDL, §§2.1–2.4][BDL] uses commuting nilpotent qubit creators, an exponential ground-state ansatz, and a finite commutator expansion (especially their Lemmas 1–2 and equations (8), (14), (17)). Here the local creators act on even CAR excitation blocks; their algebra and the required inverse, contraction and gap bounds are checked directly below, without importing the qubit theorem's hypotheses or smallness constants.

Let $P_S$ put the site in $1-|\omega_0\rangle\langle\omega_0|$ exactly on $S$, and in the vacuum outside $S$. For an even vector $v_S\in P_S\mathcal F$, define a local creator $L_S(v_S)=|v_S\rangle\langle\Omega_S|$, extended as the identity on spectators. Creators with intersecting supports have zero product in either order, and disjoint creators commute. For $C=\sum_{S\ne\varnothing}L_S(v_S)$, solve

$$
v_S=-[(D_0+i\omega Q)|_S]^{-1}P_S e^{-C}Ve^C\Omega_0.
\tag{33}
$$

In the norm $r(v)=\max_x\sum_{S\ni x}|S|\|v_S\|$, the inverse costs $1/(|S|D_*)$, $D_*=3\Delta/4$. A term supported originally on at most two sites can contain at most four creators in a nonzero iterated commutator: on each side of that term the creator supports must be disjoint, and each must meet an original site. Thus the incident commutator sum is bounded by $JF(r)$, with

$$
F(r)=\sum_{k=0}^4(1+k/2)(4r)^k/k!,\quad
F(R)=1055/648,\quad F'(R)=251/27.
\tag{34}
$$

For the incidence count, a site in the original two-site interaction costs $J(2r)^k$ before the commutator factor $2^k/k!$. A site in one of the $k$ creators costs $Jkr(2r)^{k-1}$; the factor $|S|$ pays the sum over interactions meeting that creator. These two counts give (34). Telescoping a creator factor gives $JF'(R)$ for differences. The map (33) therefore has ball and Lipschitz bounds

$$
\frac{J_v+J(F(R)-1)}{D_*}
\le\frac{130385}{1741824}<\frac1{12},\qquad
q=\frac{JF'(R)}{D_*}\le\frac{68021}{72576}<\frac{15}{16}.
\tag{35}
$$

This proves existence, uniqueness, and holomorphic dependence of its fixed point by uniformly convergent iteration; no unproved analytic-series assertion is needed. It also supplies a recursion for every coefficient: expand (33) in the actual hopping and source variables, start $C=0$, and obtain the coefficient of total degree $n$ from the coefficients of degrees below $n$. Each inverse is the exact free support-block inverse, including its original onsite energy channels. Finite order involves finitely many connected edge/source supports.

To isolate the eigenvalue, subtract each transformed local vacuum column and its scalar vacuum value. The remaining operator $W_C$ kills a block vacant on its support. Its output-column sum on an input supported on $S$ is at most $2JF(R)|S|$. Conjugation gives

$$
e^{-C}(D_0+i\omega Q+V)e^C=\alpha_\Lambda I+D_0+i\omega Q+W_C.
\tag{36}
$$

On the quotient by the vacuum line, for $\operatorname{Re}z<D_*-2JF(R)$, the norm of $W_C(D_0+i\omega Q-z)^{-1}$ is bounded by

$$
\max_{1\le l\le|\Lambda|}\frac{2JF(R)l}{lD_*-\operatorname{Re}z}<1.
$$

Neumann inversion and the triangular vacuum block prove a simple isolated eigenvalue with a gap in real parts at least

$$
G_*\ge\frac{585007}{1161216}\Delta>\Delta/2.
\tag{37}
$$

For real static physical sources the operator is self-adjoint, so this is its actual ground gap. Every norm equivalence used to pass from the support sum to the finite Hilbert norm is needed only at a fixed box; the spectral separation (37) has no such volume factor. This verifies a nonzero small-source domain at and beyond every admitted zero-source $t$. In particular the original $1/7680$ window lies strictly inside the holomorphic hopping disk in (31).

### 6.3 Local bounds, connected coefficients, and differentiated limits

We give the locality step because a bound on total energy alone would not establish it. If one local source coefficient is varied, put

$$
\|\dot v\|_\Sigma=\sum_{S\ne\varnothing}|S|\|\dot v_S\|.
$$

The differentiated map (33) obeys

$$
\|\dot v\|_\Sigma\le\frac{bF(R)}{D_*}+q\|\dot v\|_\Sigma,
\tag{38}
$$

where $b\le2C_y$ is the local differentiated column bound. To check the second term, mark the differentiated creator in the commutator expansion. Summing all original interactions meeting its support costs $J|S|$. The other creators are summed with the already bounded incident norm $r\le R$. The free inverse cancels the output-support size in $\|\cdot\|_\Sigma$. This is exactly the two counts preceding (35), with a total sum for the marked creator instead of a maximum over its anchor. It does not assume that the final excitation support contains every site visited by a virtual process. This distinction prevents a false rooted-support estimate.

Equations (35) and (38) give $\|\dot v\|_\Sigma<72C_y/\Delta$. Differentiating the scalar $\alpha_\Lambda=\langle\Omega_0,e^{-C}Ve^C\Omega_0\rangle$ and summing its terms gives

$$
|\partial_{s_x}\alpha_\Lambda|
\le2C_yF(R)+JF'(R)\|\dot v\|_\Sigma<64C_y.
\tag{39}
$$

For an arbitrary pattern of second source coefficients of modulus at most one, Cauchy on its amplitude disk of radius $s_0$ bounds the corresponding row sum of the quadratic kernel. The phases of that pattern may be chosen to match each coefficient, so this is an absolute row-sum bound, not a bound on a canceling sum. Applying this to the four real source components, or their charge-$\pm1$ linear combinations, and allowing all factors of two in the quadratic convention gives the convenient bound

$$
\max_x\sum_y|k^\Lambda_{a,xy}(\omega;t)|\le \mathcal B,
\qquad \mathcal B=2^{28}/\Delta
\tag{40}
$$

per unit $M_a$, throughout (31). Indeed $64C_y/s_0=2^{24}m_1/\Delta$; the factor sixteen retained in (40) exceeds the real/complex coordinate and polarization factors. The uniform-source coefficient per site has the same bound. The argument uses complex amplitudes only as the holomorphic extension of the real source law.

Coefficients in $t$ are local for an additional algebraic reason. If all hopping variables except those in a chosen finite edge set are zero, the Hamiltonian and the ordinary trace factor over its connected components. Its ground energy is their sum, by the uniqueness just proved. Therefore a coefficient containing two marked sites vanishes unless its hopping edges connect those sites, and its value is independent of all unused sites. Moreover each site has even hopping incidence, because every source and onsite term is even and each hop flips both endpoint parities. A connected contributing multigraph joining sites at distance $r$ consequently has at least $2r$ edges counted with multiplicity: an Euler circuit contains two paths between the sites, each of length at least $r$.

Cauchy in $t$, using (40), now proves absolute row tails

$$
\sum_{d(x,y)\ge r}|k^\Lambda_{a,xy}(\omega;t)|
\le\mathcal B\frac{u^{2r}}{1-u},\qquad u=|t|/\rho<1.
\tag{41}
$$

One may use the less sharp $u^r$ bound with the same conclusions. For a fixed hopping order, all terms at an interior site stabilize once its distance to the boundary exceeds that order. Equations (40)–(41) make the remaining tail uniformly summable. This constructs the bulk local kernel for a fixed compatible infinite background, and at flat background its translation-invariant symbol. Boundary-averaged coefficients have the same limit on rectangular exhaustions whose three side lengths tend to infinity: for each fixed order only a boundary layer contributes a discrepancy, and then the uniformly bounded tail tends to zero. Thin slabs instead have their own lower-dimensional bulk and are not silently identified with the three-dimensional bulk.

The limiting vacuum here is also determined on local observables, rather than supplied by a free reference state. To see this, mark a fixed bounded even local observable $A_Y$ in the same scalar eigenvalue equation. Its support-column norm is at most $b_Y=2^{|Y|}\|A_Y\|$. Its single marked term $e^{-C}A_Ye^C$ has at most $2|Y|$ creators, with finite bound $b_Y\sum_{k=0}^{2|Y|}(2|Y|R)^k/k!$; the total-sum differentiated equation is (38), with this finite marked bound. Fixed-order connected coefficients stabilize and the hopping tail is uniformly summable exactly as above. Thus $\langle A_Y\rangle_{\Omega_t^\Lambda}$ converges. Odd expectations are zero by parity. The limits on nested local algebras are consistent, normalized and positive, since each finite-volume expectation has these properties. They define an even state on the norm closure of the local CAR algebra, and it is the limit of these interacting ground states. For each fixed local $A$, the finite-volume gap inequality

$$
\langle A^\dagger[H,A]\rangle_{\Omega_t^\Lambda}
\ge G\big(\langle A^\dagger A\rangle_{\Omega_t^\Lambda}
-|\langle A\rangle_{\Omega_t^\Lambda}|^2\big)
$$

passes to that state: only the finitely many interaction terms meeting $\operatorname{supp}A$ enter the commutator. This is the corresponding local ground-state/gap inequality. It does not posit an infinite-volume Fock-space sum or average over incompatible frozen backgrounds.

The same bounds hold on smaller complex frequency/momentum neighborhoods. Uniform convergence there permits Cauchy differentiation in $\omega,p,t$, proving the differentiated limits used in (1) and (27). For each fixed pair of compact real source operators, the ground spectral formula also bounds the time correlation by $\|O_x\|\|O_y\|e^{-G|\tau|}$. All its time moments are dominated independently of box size. Thus the ground limit, local bulk limit, and low-frequency derivatives have the declared order and control. No thermodynamic trace at finite temperature has been substituted for the fixed-box ground-state limit.

For completeness the same local-response construction applies to compact, slowly varying link histories used in (28). Work first in a temporal gauge on the insertion interval; onsite temporal gauge rotations commute with $H_{16}$, fix $\omega_0$, and preserve all column bounds. For a time-dependent bounded $V(a)$, replace (33) by

$$
v_S(\tau)=-\int_{-T}^{\tau}e^{-(\tau-a)D_{0,S}}
P_Se^{-C(a)}V(a)e^{C(a)}\Omega_0\,da.
\tag{41a}
$$

The free integral costs $1/(|S|\Delta)$, so (35),(38) remain valid with a larger free denominator. Their bounds are uniform in the number of time intervals of a piecewise-constant history. To verify forgetting of the initial boundary, apply the difference bound in a time norm weighted by $e^{h\tau}$, $h=\Delta/32$: the free integral then costs at most $1/(|S|(\Delta-h))$, while $JF'(R)<(45/64)\Delta<\Delta-h$. Hence a perturbation of the initial condition or an earlier marked insertion decays at least as $e^{-h(\tau-a)}$, with a convergent Volterra resolvent. The local total-sum version is (38) with this denominator. Differentiating the scalar integral $-\int\alpha(a)da$ therefore gives integrable connected kernels with the same spatial connected-support restriction and exponential temporal tails. Source or link derivatives mark their actual one-site or two-site terms; the proof uses their block norms, so it applies to both. At a fixed box, the normalized product-vacuum amplitude and the normalized ordinary ground trace give the same compact-insertion limit, since the product-vacuum overlap is nonzero and the outside static evolution converges to the simple ground projection. This identifies the kernels constructed from (41a) with the physical ground response rather than a separate evolution prescription.

The uniform space/time moments just established justify Taylor expansion on bounded smooth probe families, in the gauge-covariant temporal differences and endpoint-to-base spatial differences. Gauge covariance of the finite trace gives the Ward identities for those differences. In particular, integrate by parts a quadratic differential operator of order at most two and reorder its covariant derivatives. The possible terms are a scalar mass, $(D_\mu\phi)^\dagger C^{\mu\nu}D_\nu\phi$, and $\phi^\dagger T^{\mu\nu}F_{\mu\nu}\phi$, up to a total derivative. The derivative commutator is exactly the last curvature term. Global gauge covariance makes the flat internal coefficients scalar on the weak doublet. The reflections, rotations, and temporal symmetry in §5 leave precisely $C^{00}=Z_\tau$, $C^{ij}=J_H\delta_{ij}$, with the other entries and $T^{\mu\nu}$ zero. This proves the covariant principal expression (28), including its link and temporal connection terms; it is not an independent minimal-coupling assumption. Curvature and fourth-derivative corrections stay in the local analytic remainder. Equation (43) gives an explicit bound for its flat symbol. For a nonconstant smooth gauge history the corresponding remainder constants also depend on the bounded derivatives of that history; no assertion of a flat Fourier symbol for an inhomogeneous background is made.

## 7. Explicit remainders and sign domain {#sec-ou-h16-ir-remainders}

Let $a_a,Z_a,J_a$ denote coefficients per unit $M_a$ in (13), and put $\rho,r_p,\eta,\mathcal B$ as in (31),(40), $u=|t|/\rho$. Sublattice sign reversal $c_x\mapsto(-1)^{x_1+x_2+x_3}c_x$ fixes the pair and site terms and reverses $t$, including the bookkeeping twists. All these functions are even in $t$. Cauchy in the polydisks therefore gives the explicit bounds

$$
\begin{split}
\left|a_a(t)+2f(x_a)/\epsilon\right|
&\le\mathcal B\frac{u^2}{1-u^2},\\
\left|Z_a(t)-2z(x_a)/\epsilon^3\right|
&\le\frac{\mathcal B}{\eta^2}\frac{u^2}{1-u^2},\\
\left|J_a(t)-j(x_a)t^2/\epsilon^3\right|
&\le\frac{\mathcal B}{r_p^2}\frac{u^4}{1-u^2}.
\end{split}
\tag{42}
$$

These are certified enclosures of the coefficients on every growing open box in the bulk sense just proved. A fixed nearest-neighbor off-diagonal coefficient has the third bound without $r_p^{-2}$, since it is a spatial matrix coefficient rather than a momentum derivative. This also certifies positive alignment on every existing finite-box nearest-neighbor bond at flat or gauge-equivalent flat links for the sign window below. Mass and response bounds at a fixed boundary site follow from (40); their higher hopping coefficients need not equal the bulk ones.

For the derivative remainder in (27), set $v_0=|\omega|/\eta$, $v_i=|p_i|/r_p$, and assume $V=\sum_{i=0}^3v_i<1$. The Taylor terms of total degree at least four are bounded by

$$
|R_{\rm der}|\le m_1\mathcal B\frac{V^4}{1-V}
+\frac{|J_H|}{12}\sum_i|p_i|^4e^{|p_i|}.
\tag{43}
$$

The second term accounts for the replacement of $p_i^2$ by the bond symbol in (27). Equation (43) follows by the coefficient Cauchy bounds and the multinomial majorant $\sum_{|n|=d}v^n\le V^d$; all odd terms and all disallowed quadratic terms have already vanished by symmetry. It controls the stated slowly varying probe expansion without treating probe frequencies or amplitudes as fitted parameters.

For $0\le u<1$, define dimensionless errors

$$
\begin{split}
E_a(u)&=2^{28}\alpha\frac{u^2}{1-u^2},\\
E_Z(u)&=2^{38}\alpha^3\frac{u^2}{1-u^2},\\
E_J(u)&=2^{58}\alpha^3\frac{u^2}{1-u^2}.
\end{split}
\tag{44}
$$

Then (42) means errors at most $m_1E_a/\epsilon$, $m_1E_Z/\epsilon^3$, and $m_1t^2E_J/\epsilon^3$, respectively. For an immediately checkable sign statement take $0<|t|\le2^{-46}\Delta$, so $u\le2^{-34}$. Since $\alpha^3<5$, on this whole subwindow

$$
E_a<2^{-38},\qquad E_Z<2^{-27},\qquad E_J<5/1023.
\tag{45}
$$

Compare these to $2f_q=40/17>2$, $2z_q=13656/4913>2$, and $j_q=477409/166464>2$; the lepton values are larger. It follows that $a_H<0,Z_\tau>0,J_H>0$ for every nonzero Yukawa channel, uniformly in the declared bulk and on arbitrary sizes for their local leading-bond conclusions. The temporal coefficient is also nonnegative throughout the full admitted window by (11), without relying on a small remainder. We make no positive-spatial-sign claim for the portion of the admitted window not certified by (42).

## 8. Same-vacuum gauge comparison and normalized ratios {#sec-ou-h16-ir-ratios}

The unpaired-vacuum plaquette coefficient supplied by Chapter 7 is

$$
E_0[U]=E_{\rm const}+\kappa_P\sum_P\operatorname{ReTr}_{16}R_{16}(U_P)+O(t^6/g^5),
\qquad \kappa_P=\frac{t^4}{8e_0^3g^3}=\frac{t^4}{8\epsilon^3}>0.
\tag{46}
$$

This is the **same zero-source interacting vacuum** used in (8) and (23). The source convention is a trace over sixteen internal slots, with its two-spin CAR multiplicity already included in the derivation of (46). No extra spin factor or division by sixteen is made. Written as $-\beta_W\operatorname{ReTr}U_P$, the induced Wilson stiffness is negative. A positive Higgs $J_H$ does not reverse this sign. At $\phi=0$, the Hamiltonian contains no Yukawa entries; consequently $\kappa_P$ is Yukawa independent. Here $\kappa_P$ denotes the displayed fourth-order coefficient, not an assertion that all higher gauge terms vanish.

For $m_1>0,t\ne0$, write $w=M_\ell/m_1\in[0,1]$ and

$$
\bar j=w\frac{8857}{1600}+(1-w)\frac{477409}{166464},\qquad
\bar z=w\frac{332}{125}+(1-w)\frac{6828}{4913}.
$$

For real $t$ in the full nonzero admitted hopping window $0<|t|/\Delta\le1/7680$, one has $0<u\le8/15<1$. Put

$$
N_\pm=\bar j\pm E_J(u),\qquad D_\pm=2\bar z\pm E_Z(u).
$$

The first enclosure below holds throughout this window. For the second, assume exactly the denominator condition $D_->0$, with no numerator-sign condition. Equations (42)–(44) give

$$
\begin{split}
\left|\frac{t^2J_H}{m_1\kappa_P}-8\bar j\right|&\le8E_J(u),\\
\min\left\{\frac{N_-}{D_-},\frac{N_-}{D_+}\right\}
\le\frac{J_H}{t^2Z_\tau}
&\le\frac{N_+}{D_-}.
\end{split}
\tag{47}
$$

Equivalently, its lower endpoint is

$$
L(u,w)=
\begin{cases}
N_-/D_+,&N_-\ge0,\\
N_-/D_-,&N_-<0.
\end{cases}
\tag{47a}
$$

To prove the ratio enclosure, rescale the actual coefficients as $n=\epsilon^3J_H/(m_1t^2)$ and $d=\epsilon^3Z_\tau/m_1$. Equation (42) and the nonnegative weights $w,1-w$ give $N_-\le n\le N_+$ and $D_-\le d\le D_+$. Thus $d>0$ and the ratio in (47) is exactly $n/d$. For fixed $d>0$, this quotient increases with $n$. Its lower bound is therefore the minimum of $N_-/d$ over $[D_-,D_+]$: it occurs at $D_+$ for $N_-\ge0$ and at $D_-$ for $N_-<0$. Its upper bound is $N_+/D_-$ because $N_+=\bar j+E_J>0$. These are the extremal corners of the admitted interval rectangle; no assertion that the Hamiltonian realizes those corners is needed. In particular a negative lower-numerator/lower-denominator corner must be enclosed even if the actual spatial coefficient stays positive.

At $N_-=0$ both lower formulas give zero and agree continuously; equality in the lower bound then means $n=0$, with any admitted $d$. For $N_-\ne0$, lower-bound equality requires $n=N_-$ and the indicated denominator endpoint. Upper-bound equality requires $n=N_+$ and $d=D_-$. If $D_-=0$, (42) no longer certifies a strictly positive temporal coefficient or a finite quotient enclosure; this boundary is excluded by the original strict denominator condition, without asserting a singularity of the actual Hamiltonian ratio there. The same interval information supplies no such enclosure when $D_-<0$.

This preserves the entire admitted domain with $D_->0$, including $N_-<0$; it imposes no positive-spatial-sign claim outside (2). For fixed $g>0$ and fixed Yukawas with $m_1>0$, $E_J,E_Z\to0$ as $t\to0$. Hence $N_->0,D_->0$ eventually, and both endpoints in (47) tend to $\bar j/(2\bar z)$. The first enclosure tends to $8\bar j$. Thus the following are exact two-sided **punctured small-hopping limits**, with finite-$t$ errors (47), for the predeclared unit probes:

| Probe | $m_1$ | $\displaystyle\lim_{t\to0,t\ne0}\frac{t^2J_H}{m_1\kappa_P}$ | $\displaystyle\lim_{t\to0,t\ne0}\frac{J_H}{t^2Z_\tau}$ |
|---|---:|---:|---:|
| $y_\nu=1$ or $y_e=1$ | 1 | $8857/200$ | $44285/42496$ |
| $y_u=1$ or $y_d=1$, all three colors | 3 | $477409/20808$ | $8115953/7865856$ |

The first ratio has no relative-phase dependence and is the indicated convex combination for general Yukawas. The second is the ratio of the two indicated positive weighted sums, not the unweighted mean of the last column. Its limiting value lies between the two tabulated values. These statements do not divide by a vanishing endpoint: at $t=0$, $\kappa_P=J_H=0$ and these two ratios are undefined; the table gives punctured limits. At $m_1=0$, the entire Higgs kernel vanishes exactly, and neither normalized ratio is defined.

## 9. Boundary cases and physical interpretation {#sec-ou-h16-ir-boundaries}

The accepted finite algebra evidence is ancillary to the written proof. Its domain is the 5,544 nonzero terms of (3), the occupation signs, and the cross-slot reduced density matrices. The identities are $B$, $A^2|0\rangle=B|32\rangle$ with positive filling sign, the singlet eigenvectors with eigenvalues $3/4,7/12$, their exact $A^\dagger A$ action, unit pair norm two, $[A,F^\dagger]|0\rangle=0$, the pair-annihilation norm, and (22). The signed $P$ uses canonical wedge coordinates. The finite probe domain consists of all 16 species/polarization choices (6), also at Yukawa phase $i$, totaling 32 cases. Exact rational identities include (18),(26), the limiting values in (47), and the inequalities (35),(37). For the finite-$t$ interval inference, arithmetic in $\mathbb Q(\sqrt2)$ covers all four corners for both channels and a fixed mixture on both sides of the numerator-sign change, the zero-numerator boundary, and the strict denominator condition. In particular the unit-quark interval rectangle at $u=2^{-22}$ requires (47)'s negative-numerator branch; it is not a counterexample to the actual Hamiltonian ratio. These finite controls supplement the all-parameter interval proof and do not replace it.

The mathematical arguments in §§2–7 establish the non-finite extrapolations: the spectral normalization, the two-hop sign, the open-box contraction, the local derivative bound, the connected coefficient stabilization, and the differentiated bulk limits. The exact finite checks verify their stated finite algebra and constants; they are not independent review of those arguments. The source H.6 high-temperature term $+\beta^4t^2m_1\operatorname{Re}(\phi_x^\dagger W\phi_y)/12$ in **log trace** has the compatible alignment sign after changing to minus log. It remains a high-temperature fact that survives $g=0$, and was not used to obtain the infrared constants.

The cases are as follows. If every Yukawa vanishes, $O=0$ and the whole response is zero. If only some vanish, their $M_a$ are simply omitted; no missing phase or cross channel appears. A one-site box has the exact site symbol (19), and no spatial or plaquette term. Boxes without a square have no plaquette observable even though the universal coefficient (46) can be compared in a box that contains one. Side lengths one and open boundary sites are covered by $d\le6$ in the estimates. The three-dimensional bulk conclusion requires an exhaustion in all three directions. The Majorana parameter remains zero; (29) and the calculated channels are not asserted for a nonzero Majorana entry. The proof assumes $g>0$; no $g\downarrow0$ limit is exchanged with the ground limit. Negative $t$ gives the same response by the sublattice unitary. Excited degeneracies have already been covered by spectral projections in (9).

The gauge-invariant meaning of the bond is the real scalar $\operatorname{Re}(\phi_x^\dagger W(U_{xy})\phi_y)$, or its norm mismatch in (28). The covariance $D(W(k)\phi)=L(k)D(\phi)L(k)^T$, together with the singlet $A$, makes the ordinary source trace invariant under simultaneous transformations of source and links, including the stated temporal transports. More precisely, on a bounded source ball let $\mathcal A_{\rm ext}$ be the bounded continuous functions of the finite link/source data, and let

$$
(\mathbb E_G f)(U,\phi)=\int_{G_6^\Lambda}f(k\cdot U,k\cdot\phi)\,dk.
$$

Normalized Haar invariance proves $\mathbb E_G^2=\mathbb E_G$, with range exactly the fixed-point algebra $\mathcal A_{\rm ext}^{G_6^\Lambda}$. The trace and the compensated bond are fixed points; their coefficients therefore descend to this invariant algebra. This operation projects readouts, not the matter vacuum. In a later genuinely dynamical gauge theory the physical Hilbert projection would instead be $P_G=\int\mathcal R(k)dk$ on gauge-and-matter states, and a physical trace would include that projection for its invariant Hamiltonian. That is a different operation and need not preserve the unprojected response computed here. The compensated bond is an admissible invariant readout, whereas an unsaturated charged source or a gauge-variant Higgs one-point function is not. No gauge-field measure or Gauss projection is inserted into (7), and no gap transfer to that different dynamical problem is claimed.

The negative mass is the concavity of the matter energy in an external linear pair source. With positive temporal normalization its leading mass ratio is

$$
\frac{a_H}{Z_\tau}=-\epsilon^2
\frac{(8/5)M_\ell+(20/17)M_q}{(332/125)M_\ell+(6828/4913)M_q}+O(t^2).
$$

This is an external-response readout, not a selected Higgs vacuum or an observed Higgs mass. There is no dynamical scalar integration, stabilizing potential, selected radius, nonzero gauge-variant expectation, Lorentzian reconstruction, or absolute calibration in (5). What is established is a supported interaction implication: gapped original mirror matter supplies positive leading Higgs transport with a nonnegative temporal spectral weight, while its same-vacuum gauge plaquette energy retains the opposite Wilson-stiffness sign. The common-law Q1–Q4 completion count is not changed by this bounded result.

:::

## References

- [H.6.1–H.6.6, exact spectral source and CAR/temporal conventions][H6].
- [Chapter 7, §7.3.4, original site gap, frozen-wall gap, and signed unpaired plaquette coefficient][Ch7].
- [Appendix A, occupation blocks, site rank/reduced-density calculation, and "Total gaps for frozen links and strong electric fields"][A]. The commuting even-creator support count is instantiated in §6 with its new source and complex-frame bounds.
- S. Bravyi, D. DiVincenzo and D. Loss, [*Polynomial-time algorithm for simulation of weakly interacting quantum spin systems*, arXiv:0707.1894v1, §§2.1–2.4, especially Lemmas 1–2 and equations (8), (14), (17)][BDL]. This Kirkwood–Thomas commuting-creator precursor is credited at its use in §6.2; its qubit stability theorem is not invoked for this wall.
- [H.3.1, original Euclidean regulator and ordinary versus parity closure][H3]; [H.5.1, exact original-law factorization domain][H5]. No quadratic factor is extracted here.
- D. A. Yarotsky, [*Ground states in relatively bounded quantum perturbations of classical lattice systems*, Theorem 1](https://arxiv.org/html/math-ph/0412040). Its periodic-cube formulation and existential smallness constants are not used to infer open-box source derivatives here. The quantitative open-box argument is §§6.2–6.3.

[H6]: https://github.com/the-omega-institute/trureturing-books/blob/9cb78a256660f0bd80f0ea5c714223d8ff272743/books/omega-unification/en/appendix-h-h16-spectral-higgs.md
[Ch7]: https://github.com/the-omega-institute/trureturing-books/blob/9cb78a256660f0bd80f0ea5c714223d8ff272743/books/omega-unification/en/ch07-chiral-three-generations.md#sec-ou-ch07-smg-fock-gap-and-wall-stability
[A]: https://github.com/the-omega-institute/trureturing-books/blob/9cb78a256660f0bd80f0ea5c714223d8ff272743/books/omega-unification/en/appendix-a-h16-odd-threshold.md
[H3]: https://github.com/the-omega-institute/trureturing-books/blob/9cb78a256660f0bd80f0ea5c714223d8ff272743/books/omega-unification/en/appendix-h-h16-euclidean-regulator.md
[H5]: https://github.com/the-omega-institute/trureturing-books/blob/9cb78a256660f0bd80f0ea5c714223d8ff272743/books/omega-unification/en/appendix-h-h16-quadratic-factor.md
[BDL]: https://arxiv.org/html/0707.1894v1#S2
