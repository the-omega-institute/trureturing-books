# H.6 Pair Transport and the Connected Response of the Spectral Higgs Field on the Sixteen-Slot Wall {#sec-ou-apph-h16-spectral-higgs}

Set the Higgs doublet at each end of a bond to $(0,1)^T$. Changing the weak block of the link from $I_2$ to $-I_2$ leaves both radii unchanged. Can the matter trace on the sixteen-slot mirror wall distinguish these backgrounds? Yes. The real structure of the finite spectral triple for one generation turns the Higgs operator into a local pairing vertex. Two hops carry a fermion pair across the bond. Before Gauss projection, the mixed response of the log of the ordinary static trace to the two site amplitudes changes sign with the weak block, provided the hopping and at least one Yukawa coupling are nonzero and the positive inverse temperature is sufficiently small.

Let $U_{xy}$ transport from $y$ to $x$, let $W$ denote the weak block of a link, and take $\phi$ to be the second column of the total quaternion matrix. With real hopping coefficient $t$ and inverse temperature $\beta$, the fourth-order term for adjacent sites under exact time evolution is

$$
\begin{aligned}
&\frac{\beta^4t^2m_1}{12}
  \operatorname{Re}(\phi_x^\dagger W(U_{xy})\phi_y),\\
&m_j=|y_\nu|^{2j}+|y_e|^{2j}+3|y_u|^{2j}+3|y_d|^{2j}
\quad (j=1,2).
\end{aligned}
$$

Dividing time into $M$ slices multiplies this term by $1+2/M^2$. The two ways to read the response and their error bound are given in [@thm-ou-apph-h16-spectral-higgs-response] below. The vertex strength and thermal dynamics are choices of the model (`MODEL`). We derive the connected coefficient by hand within that model (`ARGUED`).

The [infrared external-Higgs response](appendix-h-h16-infrared-response.md) keeps this vertex and the original degree-sixteen interaction, takes the ordinary ground trace at fixed background, and derives its full quadratic kernel and controlled bulk limit. Positive temporal and leading spatial response coexist there with negative same-vacuum Wilson stiffness. The [invariant-pair magnetic response](appendix-h-h16-invariant-magnetic-response.md) instead uses dynamical links, Gauss projection at every vertex, and independent magnetic coupling at fixed electric scale. Its positive mixed susceptibility is a separate response law; neither calculation selects a scalar vacuum.

[Clauses 1 to 3 of the AF-GUT master connection in Quantum Geometry](https://github.com/the-omega-institute/trureturing-books/blob/ffd1ee84fbad5d3e9e02b664bfd1907ff58268e3/books/quantum-geometry/en/ch39-s11-af-gut-arc-field-grand-unification.md#def-ch39-af-gut-master-connection) describe a formal sum over trusses, links, Higgs fields and matter with phase

$$
\Phi_{\mathrm{arc\text{-}gauge}}[U]
+\Phi_{\mathrm{Higgs\text{-}Zitter}}[U,\Phi_H,\psi]
+\frac{1}{8\pi}\sum_h N_h\delta_h .
$$

We ask how the middle term can couple horizontal transport to the vertical Higgs operator. We fix $U$ on open spatial edges and a total quaternion $\Phi_H$ at each site. The original wall representation of the canonical anticommutation relations (CAR) supplies $\psi$. Our finite Euclidean thermal prescription assumes neither equality with the oscillatory sum nor a Wick rotation.

## H.6.1 From the spectral representation to sixteen slots {#sec-ou-apph-h16-spectral-slots}

Use the cover of [H.4.1](appendix-h-h16-common-sources.md#sec-ou-apph-h16-gates). For $A_i\in SU(i)$ and $|z|=1$, write

$$
\begin{aligned}
(A_3,A_2,z)&\longmapsto k=(V,W)=(z^{-2}A_3,z^3 A_2),\\
G_6&=S(U(3)\times U(2)).
\end{aligned}
$$

We also use $V,W$ for the defining spaces. Given $k\in G_6$, take $z^6=\det W$. Then $z^2 V,z^{-3}W$ both have determinant one, proving surjectivity. Setting both blocks equal to the identity gives the kernel of triples $(z^2 I_3,z^{-3}I_2,z)$ with $z^6=1$.

In trureturing's `FiniteSpectralTripleSM` (denoted by $F$), [`quatMatrix_specialUnitary`](lean:D5/S3/Quantum/Gauge/FiniteSpectralTripleSM.quatMatrix_specialUnitary) gives a unit quaternion $q$ with $\mathrm{quatMatrix}(q)=A_2$. Set

$$
\mathrm{cover}(z,q,\overline{A_3})
=(z^3,q,z^{-1}\overline{A_3}).
$$

We choose the subgroup with reduced character one. Here $z^3\det(z^{-1}\overline{A_3})=1$. Conversely, [`reduced_cover`](lean:D5/S3/Quantum/Gauge/FiniteSpectralTripleSM.reduced_cover) represents every unitary element satisfying this condition by a unit circle parameter, its original quaternion component and a special unitary color matrix. Conjugating the color matrix still sweeps out $SU(3)$. The example in [`unimodularity_witness`](lean:D5/S3/Quantum/Gauge/FiniteSpectralTripleSM.unimodularity_witness) has both representation and lift of determinant one but nontrivial reduced character. The determinant of the lift alone cannot impose our choice.

By [`cover_kernel_iff`](lean:D5/S3/Quantum/Gauge/FiniteSpectralTripleSM.cover_kernel_iff), the lift is the identity exactly when $z^6=1$, $A_2=z^3I_2$ and $\overline{A_3}=z^4 I_3$. Then $z^3=z^{-3}$ and $z^{-4}=z^2$, giving precisely the kernel above. We use the effective image of the product cover on these fields, with circle charge $6Y$. No global identification of arbitrary bundle sectors is needed.

In particle right, particle left, antiparticle right, antiparticle left order, the four eight-dimensional blocks of $F$ have grading $(+,-,-,+)$. The real structure $J_F$ exchanges particles and antiparticles and conjugates coordinates. Take the negative space $E_-=L_p\oplus\overline{R_p}$. By [`lift_particle_phase`](lean:D5/S3/Quantum/Gauge/FiniteSpectralTripleSM.lift_particle_phase), the particle blocks are

$$
\begin{aligned}
R_p(k)&=\operatorname{diag}(1,z^{-6})
 \oplus\big(\operatorname{diag}(z^4,z^{-2})\otimes A_3\big),\\
L_p(k)&=z^{-3}A_2\oplus z(A_2\otimes A_3).
\end{aligned}
$$

The lift formula conjugates its color input, so inserting $\overline{A_3}$ gives $A_3$. The two factors in the lift are exchanged by $J_F$ and commute by [`order_zero`](lean:D5/S3/Quantum/Gauge/FiniteSpectralTripleSM.order_zero) applied with the adjoint of the second algebra element. The antiparticle blocks are therefore the conjugates of the corresponding particle blocks.

Take coordinate bases $e_i,f_a$ in color and weak space, their duals and the increasing wedge bases. Put

$$
\begin{aligned}
R_{16}&=\wedge^2(V\oplus W)\oplus(V\oplus W)^*\oplus\mathbf1,\\
\epsilon&=\begin{pmatrix}0&1\\-1&0\end{pmatrix}.
\end{aligned}
$$

The table specifies the unitary map $P:E_-\to R_{16}$ in output order. Each row takes an orthonormal coordinate basis to a signed orthonormal basis of the indicated subspace.

| Slot | Image of spectral coordinates | $6Y$ |
| --- | --- | ---: |
| $Q$ | $f_a\otimes e_i\mapsto e_i\wedge f_a$ | $1$ |
| $u^c$ | The three anti-up basis vectors go to $e_2\wedge e_3,e_3\wedge e_1,e_1\wedge e_2$ in order | $-4$ |
| $d^c$ | Anti-down basis vector $i$ goes to $e_i^*$ | $2$ |
| $L_{\rm lep}$ | Left lepton column $v$ goes to $\epsilon v$ in the dual basis | $-3$ |
| $e^c$ | Positron basis vector goes to $f_1\wedge f_2$ | $6$ |
| $\nu^c$ | Antineutrino basis vector goes to $1$ | $0$ |

Contracting the $SU(3)$ volume vector with a covector intertwines $\overline{A_3}$ with $\wedge^2 A_3$. In particular, $e_3\wedge e_1=-e_1\wedge e_3$. For the weak block, $A_2^T\epsilon A_2=\epsilon$ and unitarity imply $\epsilon A_2=\overline{A_2}\epsilon$. The remaining rows permute factors, take duals or determinants, or preserve the scalar. Multiplying the phases of $V,W$ and their duals gives the displayed charges, six times the hypercharges in [`hypercharge_table`](lean:D5/S3/Quantum/Gauge/FiniteSpectralTripleSM.hypercharge_table). Thus

$$
P\big(L_p(k)\oplus\overline{R_p(k)}\big)P^\dagger=R_{16}(k).
$$

## H.6.2 The real structure and the spin singlet {#sec-ou-apph-h16-spectral-pair}

For the total quaternion $h$, write its matrix, second column and squared norm as

$$
\begin{aligned}
H(h)&=\begin{pmatrix}\alpha&b_0\\-\bar b_0&\bar\alpha\end{pmatrix}
=(\epsilon\bar\phi,\phi),\\
\phi&=(b_0,\bar\alpha)^T,\qquad r=\|\phi\|^2=\mathrm{normSq}(h).
\end{aligned}
$$

Thus $h=1$ corresponds to $\phi=(0,1)^T$. By [`higgsDirac_fluctuation`](lean:D5/S3/Quantum/Gauge/FiniteSpectralTripleSM.higgsDirac_fluctuation), the Higgs one-form added to the unfluctuated operator together with its real conjugate has parameter $h-1$. For arbitrary complex Yukawa inputs $y=(y_\nu,y_e,y_u,y_d)$ and complex Majorana input $\mu$, put

$$
X(\phi)=H(h)\operatorname{diag}(y_\nu,y_e)
\oplus\big(H(h)\operatorname{diag}(y_u,y_d)\otimes I_3\big).
$$

Under $\phi\mapsto W(k)\phi$, conjugation in the first column and the weak intertwiner take $H$ to $A_2 H\operatorname{diag}(z^{-3},z^3)$. Substituting the right and left particle blocks gives phases $z^{-3},z^{-3}z^6$ for the lepton columns and $zz^{-4},zz^2$ for the quark columns. The color matrices cancel, so

$$
X(W(k)\phi)=L_p(k)X(\phi)R_p(k)^\dagger .
$$

Write $d=\mathrm{higgsDirac}(y,\mu,h)$. The two blocks of the linear operator $d$ between opposite gradings are adjoints, and its compression to either grading vanishes. The key is to change grading first with $J_F$. On the negative space $E_-$, the vector $(v,w)$ is sent by $J_F$ to antiparticle left coordinates $\bar v$ and particle right coordinates $\bar w$. Applying $d$ then gives $X\bar w$ and $\overline{X^\dagger}\bar v+\bar\mu\Pi_\nu\bar w$, where $\Pi_\nu$ projects onto the first right coordinate. Thus the matrix multiplying conjugated coordinates for the antilinear map $dJ_F|_{E_-}$ is

$$
S(\phi,\mu)=
\begin{pmatrix}0&X(\phi)\\X(\phi)^T&\bar\mu\Pi_\nu\end{pmatrix}.
$$

This matrix is symmetric. Conjugation of the input gives $PSP^T$ under the change of basis. Tensoring with a second alternating matrix $\epsilon_{\rm spin}=\epsilon$ makes the result skew. This is a spin singlet since every $s\in SU(2)$ satisfies $s\epsilon_{\rm spin}s^T=\epsilon_{\rm spin}$. On the sixteen slots with two spin modes each at a site, put

$$
\begin{aligned}
D(\phi,\mu)&=(PS(\phi,\mu)P^T)\otimes\epsilon_{\rm spin},\\
B_x^\dagger(D)&=\tfrac12\sum_{i,j=1}^{32}D_{ij}c_{xi}^\dagger c_{xj}^\dagger\\
&=\sum_{i<j}D_{ij}c_{xi}^\dagger c_{xj}^\dagger,\qquad
 B_x(D)=(B_x^\dagger(D))^\dagger .
\end{aligned}
$$

Here $i,j$ include spin, and $c^\dagger$ denotes creation. If instead $i<j$ label distinct internal slots and we suppress the site index, the corresponding entry of $PSP^T$ multiplies $c_{i0}^\dagger c_{j1}^\dagger-c_{i1}^\dagger c_{j0}^\dagger$. The sterile diagonal contributes $\bar\mu c_{\nu^c0}^\dagger c_{\nu^c1}^\dagger$ once. We use unit pair strength in common energy units with no division by $\sqrt2$.

Since the sterile slot is invariant, $S$ transforms by congruence with $L_p\oplus\overline{R_p}$. The intertwining property of $P$ then gives, for $L=R_{16}\otimes I_2$,

$$
D(W(k)\phi,\mu)=L(k)D(\phi,\mu)L(k)^T .
$$

The states created on the vacuum by increasing pairs of modes are orthonormal. Hence the two-particle inner product is

$$
\langle D,E\rangle_2=\sum_{i<j}\bar D_{ij}E_{ij}
=\tfrac12\operatorname{tr}(D^\dagger E).
$$

Unitarity removes $P$, and the spin trace of two cancels the factor of one half. Both off-diagonal blocks contribute equally. The Majorana entry is orthogonal to both. The first weak columns pair to $\overline{\phi^\dagger\psi}$ and the second to $\phi^\dagger\psi$, with three copies of each quark term. Thus

$$
\begin{aligned}
\|D(\phi,\mu)\|_2^2&=2m_1r+|\mu|^2,\\
\operatorname{Re}\langle D(\phi,0),D(\psi,0)\rangle_2
 &=2\operatorname{Re}\operatorname{tr}\big(X(\phi)^\dagger X(\psi)\big)\\
 &=2m_1\operatorname{Re}(\phi^\dagger\psi).
\end{aligned}
$$

By [`trace_dirac_sq`](lean:D5/S3/Quantum/Gauge/FiniteSpectralTripleSM.trace_dirac_sq), $\operatorname{tr}d^2=4m_1r+2|\mu|^2$ is twice the squared pair norm. The spectral trace counts both gradings. On the wall we use sixteen internal slots with two spins each.

## H.6.3 Three operators in one matter trace {#sec-ou-apph-h16-spectral-trace}

Take a nonempty finite rectangular open box $\Lambda\subset\mathbb Z^3$, allowing side lengths one, and write $N=|\Lambda|$. Order sites lexicographically, then slots as in the table, then spins $0,1$. In the full wall representation of [H.4.8](appendix-h-h16-common-sources.md#sec-ou-apph-h16-car) and [H.5.1](appendix-h-h16-quadratic-factor.md#sec-ou-apph-h16-factor-test), creation is exterior multiplication and annihilation its adjoint. Put

$$
\begin{aligned}
\mathcal F&=\wedge^\bullet\bigoplus_{x\in\Lambda}(R_{16}\otimes\mathbb C^2),\\
n&=32N,\qquad \tau=2^{-n}\operatorname{Tr}_{\mathcal F}.
\end{aligned}
$$

In full mode indices, $\{c_i,c_j^\dagger\}=\delta_{ij}I$ and $\{c_i,c_j\}=0$. Retain the degree-sixteen term of [H.3.1](appendix-h-h16-euclidean-regulator.md#sec-ou-apph-h16-thermal). For a binary word of length $2p$, let $|s|$ count its ones. Set

$$
\begin{aligned}
T_p(s)&=\mathbf1_{|s|=p}K_p(-1)^l l!(p-l)!,\\
l&=\sum_{i=1}^p s_i,\qquad K_6=36,\quad K_2=1,\\
w(s)&=T_6(s_1,\ldots,s_{12})T_2(s_{13},\ldots,s_{16}),\\
A_x&=\sum_{s\in\{0,1\}^{16}}w(s)
 \prod_{i=1}^{16}c_{xi,s_i}^\dagger .
\end{aligned}
$$

The product runs in increasing slot order. Count each nearest-neighbor edge in $E$ once, with $y=x+\hat i$, and take the inverse for reverse transport. Given $g>0$, $t\in\mathbb R$ and an independent inverse temperature $\beta>0$, define

$$
\begin{aligned}
D_x&=D(\phi_x,\mu),\\
V_x&=-g(A_x+A_x^\dagger)+B_x^\dagger(D_x)+B_x(D_x),\\
h_{xy}&=c_x^\dagger L(U_{xy})c_y+c_y^\dagger L(U_{xy})^\dagger c_x,\\
\mathcal H_m&=\sum_x V_x+t\sum_{xy\in E}h_{xy},\\
Z_\infty&=\tau(e^{-\beta\mathcal H_m}),\qquad F_\infty=\log Z_\infty .
\end{aligned}
$$

All three operators act on the same physical modes. The generator is even and Hermitian and the ordinary static trace is strictly positive. Normalization subtracts the constant $n\log 2$ from its logarithm. The subscript $\infty$ denotes exact time evolution in this finite box.

**Gauge covariance.** For local $k_x\in G_6$, put $r(k)=\bigoplus_x L(k_x)$ and let $\Gamma$ denote the direct sum of exterior powers. By exterior multiplication, conjugating a creator by $\Gamma(r(k))$ applies $r(k)$ to its vector. In $A_x$ the six species have multiplicities $(6,3,3,2,1,1)$. Permuting spin labels within a species leaves $w(s)$ unchanged, so alternation of the creators gives the determinant on the gauge indices of that species. Each defining eigenvalue occurs four times in the ten pair eigenvalues, and the five dual eigenvalues contribute the inverse determinant. Their product is $(\det(V\oplus W))^{4-1}=1$. The hopping term takes the link to $k_xU_{xy}k_y^{-1}$. Congruence of the pair matrix gives exactly the conjugation of the creation term and hence of its adjoint. Thus the entire generator is covariant when $\phi_x$ also goes to $W(k_x)\phi_x$.

**Bare scalar potential.** We may add $\sum_x p(\|\phi_x\|^2)I$. For real $a,b$, [`potential_eq_spectral_action`](lean:D5/S3/Quantum/Gauge/FiniteSpectralTripleSM.potential_eq_spectral_action) gives

$$
\begin{aligned}
p(r)&=a\operatorname{Re}\operatorname{tr}d^4-b\operatorname{Re}\operatorname{tr}d^2\\
&=4a m_2r^2-4(bm_1-2a|\mu|^2|y_\nu|^2)r\\
&\quad+2a|\mu|^4-2b|\mu|^2 .
\end{aligned}
$$

We use the full spectral trace of $F$ with no further spin factor. For $a>0,m_2>0$, [`higgs_minimum_iff`](lean:D5/S3/Quantum/Gauge/FiniteSpectralTripleSM.higgs_minimum_iff) gives a positive minimizing squared radius on $r\ge0$ exactly when $bm_1>2a|\mu|^2|y_\nu|^2$. At equality or under the reverse inequality, the positive quadratic and nonnegative linear terms give the unique minimum at zero. If $m_2=0$, all Yukawas vanish and the potential is constant. If $m_2>0$, then $m_1>0$. In this case $a<0$ gives a potential unbounded below, and for $a=0$ the three cases $b>0,=0,<0$ yield respectively unbounded decrease, a constant, and a unique minimum at zero.

These minima concern the bare potential. Adding it subtracts $\beta\sum_x p(\|\phi_x\|^2)$ from the log. For $u>0$, the magnetic energy $u^{-2}\sum_\square(5-\operatorname{Re}\operatorname{Tr}_{V\oplus W}U_\square)$ of [H.3.1](appendix-h-h16-euclidean-regulator.md#sec-ou-apph-h16-thermal) is also a scalar at fixed links, with one loop product per open plaquette. Neither the sum over single sites nor the pure link term contributes to the mixed response in the two amplitudes. We choose no measure on the fields.

## H.6.4 Time slices and the exact static limit {#sec-ou-apph-h16-spectral-gates}

Take $M\ge1$ cyclic slices with $\delta=\beta/M$. On slice $j$ write $U_j,\phi_j$ for the spatial links and site fields. The forward temporal transport transforms by $v_{j,x}\mapsto k_{j+1,x}v_{j,x}k_{j,x}^{-1}$. In the five-slice convention of [H.4.1](appendix-h-h16-common-sources.md#sec-ou-apph-h16-gates), delete the spatial wraps and take $v_{j,x}=U_4(x,j)^{-1}$.

Sort the spatial edges into six matchings by axis and parity of the smaller coordinate. Fix their order. For each edge $e=xy$, the one-body matrix $q_e$ has zero diagonal blocks and upper and lower off-diagonal blocks $L(U_e),L(U_e)^\dagger$ on its endpoints. It vanishes on spectators. Multiply the gates $e^{-\delta t q_e/2}$ within each matching and denote the ordered product by $B_j$, with the first matching applied on the right. Differentiating a wedge in each position and summing gives the generator $h_e$, so the direct sum of exterior powers of each gate is $e^{-\delta t h_e/2}$. Only the site generator has changed. With total occupation $N_f$ and $\sigma=0,1$ for ordinary closure and a parity insertion respectively, put

$$
\begin{aligned}
C_{jx}&=e^{-\delta V_{jx}/2},\qquad
\mathcal D_j=\Gamma(B_j)\prod_x C_{jx},\\
\mathcal T_j&=\mathcal D_{j+1}^\dagger\Gamma(r(v_j))\mathcal D_j,\\
Z_{M,\sigma}&=2^{-n}\operatorname{Tr}\big[(-1)^{\sigma N_f}
 \mathcal T_{M-1}\cdots\mathcal T_0\big].
\end{aligned}
$$

Even gates at distinct sites commute. Each step transforms by the outgoing exterior action on the left and the inverse incoming action on the right. Parity commutes with the exterior action at closure, so the cyclic trace is invariant.

For static backgrounds with $v=1,\sigma=0$, write $Z_M=Z_{M,0}$ and $F_M=\log Z_M$. Invertibility of the gates gives $Z_M=\tau((\mathcal D^\dagger\mathcal D)^M)>0$. At zero sources, cyclicity lets us combine adjacent site halves into $e^{-\delta\sum_x V_x}$, alternating with the opposite hopping orders in $\Gamma(B)^\dagger\Gamma(B)$ for $M$ repetitions.

Put $T=\mathcal D^\dagger\mathcal D$ and $Q=e^{-\delta\mathcal H_m}$. Expanding the finite product gives $T=I-\delta\mathcal H_m+O(\delta^2)$. Let $C$ be the sum of generator norms with absolute half-step weights. Both norms are bounded by $e^{\delta C}$. The telescoping identity

$$
T^M-Q^M=\sum_{j=0}^{M-1}T^{M-1-j}(T-Q)Q^j
$$

bounds the norm difference by $M O(\delta^2)e^{\beta C}$. At fixed box, backgrounds and $\beta$ this tends to zero. Thus the trace and its logarithm converge to $Z_\infty,F_\infty$, respectively, by positivity of the limiting trace. There is no spatial limit here.

## H.6.5 An independent source for every insertion {#sec-ou-apph-h16-spectral-insertions}

Insert arbitrary ordered CAR words between factors in the trace. Exact evolution also allows insertions between intervals of nonnegative durations summing to $\beta$. For a prescribed list of elementary insertions, give each occurrence of $O_i=c_j$ or $c_j^\dagger$ a separate odd symbol $\xi_i$ and multiply the factors $1+\xi_i O_i$ in order. Symbols anticommute with each other and with odd operators. Moving $l$ selected symbols to the left gives $(-1)^{l(l-1)/2}$ times the ordered word. Creation and annihilation sources transform dually to their respective operators. The two sets are independent, with no complex conjugacy condition.

We can also retain the coherent sources of [H.4.1](appendix-h-h16-common-sources.md#sec-ou-apph-h16-gates) at both site layers on each slice. In the occupation basis indexed by increasing subsets, use independent odd rows and columns. Arrows indicate multiplication order. Define

$$
\begin{aligned}
K_T(b,z)&=\sum_{I,J}b_I^\uparrow T_{IJ}z_J^\downarrow,\\
\mathcal I_z f&=[z_1\bar z_1\cdots z_n\bar z_n]e^{-\bar z z}f .
\end{aligned}
$$

Move external symbols to the left before extraction. Remove the innermost matched even pair successively. Missing pairs come from $1+z_i\bar z_i$, while an unmatched variable cannot be completed. This gives $\mathcal I_z(z_I^\downarrow\bar z_J^\uparrow)=\delta_{IJ}$, so adjacent kernels compose to the kernel of the product. Closing $K_T(\eta\bar z,z)$ moves inputs past outputs and gives $\sum_I(-\eta)^{|I|}T_{II}$. Thus we take $\eta=(-1)^{1+\sigma}$. The expansion of exterior powers in minors gives $K_{T\Gamma(B)}(b,z)=K_T(b,Bz)$. In the kernel of an inserted word, exterior multiplication or removal has sign $(-1)^d$, where $d$ counts occupied modes preceding that mode. Forbidden operations give zero.

Number the $2M$ site layers cyclically by $h$, incoming then outgoing on each slice, and write $j(h)$ for the slice of a layer. Use $M_h=I$ before an outgoing layer and, on arrival at $j+1$, use $M_h=B_{j+1}^\dagger r(v_j)B_j$ before the incoming layer. Multiply the latter by $\eta$ on return to the first slice. Both subset sizes of an even gate have the same parity, so the closure sign can pass through it. Keep $n$ pairs $z_h,\bar z_h$ after each layer and concatenate them in paired order as $\theta$. Give each coordinate an independent source $s_i$. Write

$$
\begin{aligned}
X_h&=M_h z_{h-1},\\
\rho(\theta)&=2^{-n}e^{-\sum_h\bar z_h z_h}
 \prod_{h,x}K_{C_{j(h)x}}\big(\bar z_{h,x},(X_h)_x\big),\\
Z(s)&=[\theta_1\cdots\theta_{4Mn}]\rho(\theta)e^{\sum_i s_i\theta_i}.
\end{aligned}
$$

Each disjoint site kernel is even. Passing an earlier input block through the entire later kernel therefore gives reverse input order with positive sign. Composition yields $Z(0)=Z_{M,\sigma}$. Before contraction the same identity allows independent resolutions after every hopping or temporal layer. Expanding the last exponential and moving sources left, we obtain by evenness of $\rho$

$$
[s_I^\uparrow]Z(s)=(-1)^{|I|(|I|-1)/2}
\operatorname{sgn}(I^c,I)[\theta_{I^c}^\uparrow]\rho .
$$

Thus every coefficient can be recovered even when the integrated trace has zero constant term. Columns transform by the local $L$, rows by its inverse on the right, and sources contragrediently. Determinants cancel in paired extraction. Changing inputs to $X_h$ also requires replacing $z_{h-1}$ in the old source coupling by $M_h^{-1}X_h$. Cyclic permutation of even-sized blocks has positive sign. Trace-zero hopping, $\det L=1$ and even $n$ give determinant one for every $M_h$. Moving the closure sign across a resolution multiplies both its fields and dual sources by $\eta$. Repeated resolutions add no physical modes.

## H.6.6 Connected response to two site amplitudes {#sec-ou-apph-h16-spectral-response}

::: {.theorem #thm-ou-apph-h16-spectral-higgs-response title="Connected response of the spectral Higgs pair on the H16 wall" status="written-proof" proof="pf-ou-apph-h16-spectral-higgs-response" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Appendix H.6.6, connected response of the spectral Higgs pair on the H16 wall" request="https://github.com/the-omega-institute/trureturing-requests/issues/2215"}
In the one-generation finite box of H.6.1 through H.6.4, fix arbitrary static spatial links and site fields. Use identity temporal transports, ordinary closure, zero sources and the full wall matter trace before Gauss projection. At distinct sites $x,y$ multiply $\phi_x,\phi_y$ by independent real amplitudes $p_x,p_y$, respectively, keeping $\mu$ and all other data fixed. Let $\mathcal R$ extract the Taylor coefficient $[p_xp_y]$ at the origin or take the finite difference

$$
\mathcal R f=\tfrac14\sum_{s,w=\pm1}sw f(s,w).
$$

For $M=1,2,\ldots,\infty$, with $1/\infty=0$, the expansion as $\beta\to0$ is

$$
\begin{aligned}
\mathcal R F_M&=\beta^4 c_M+O(\beta^6),\\
c_M&=\frac{t^2m_1}{12}(1+2/M^2)
 \operatorname{Re}(\phi_x^\dagger W(U_{xy})\phi_y)
 \quad (x\sim y).
\end{aligned}
$$

For a nonedge set $c_M=0$. At fixed finite data the remainder bound is uniform in the slice count and the spatial links.
:::

::: {.proof #pf-ou-apph-h16-spectral-higgs-response}
**From the trace to its logarithm.** Expand in $\beta$ before taking either response. Conjugation by each mode's number phase preserves the trace, so a word with nonzero trace balances creation and annihilation at every mode. The open box is bipartite. Each hop flips occupation parity on one sublattice, while every site monomial preserves it. Thus the hop count is even. In a word of length at most five, even four pair terms cannot offset sixteen creations or removals. Hopping preserves total number, so $A$ and $A^\dagger$ occur equally often. The remaining quadratic pair creations and annihilations must also balance. All odd orders through five therefore vanish in both the trace and its log.

Without hopping, signs from earlier sites in the site-ordered wedge occur an even number of times in each even site term. Site operators then act on separate occupation factors, so both exact and sliced traces factor into normalized site traces. The part of the log with zero hops is exactly this specialization and has zero mixed response. Both responses require at least one field-dependent Dirac pair at each marked site. At order two this leaves no room for hopping. At order four the only contribution with hopping has two hops and one marked pair at each site. The amplitude factor is then exactly $p_xp_y$, which both Taylor extraction and the four-point difference send to one.

Write $Z=1+\beta^2 z_2+\beta^4 z_4+O(\beta^6)$. The fourth-order subtraction $-z_2^2/2$ in the log cannot supply this combination. In $z_2$ the two-hop term contains no field, the one-hop part vanishes, and one pair at each site has zero trace without hops. Thus the following calculation already gives the connected coefficient. The fixed inputs $g,\mu$ remain in the full trace and the error bound, but neither can enter these four factors.

**Four modes on one edge.** One endpoint creates a pair and the other annihilates it. Local number balance forces both hops across the direct edge in the same direction. Inside the trace use $L(U_{xy})$ to transport the basis at $y$ to the frame at $x$. The hopping matrix on the bond becomes the identity. By congruence the two Dirac tensors are

$$
D'=D(\phi_x,0),\qquad E'=D(W(U_{xy})\phi_y,0).
$$

Balance at each mode forces the same pair $i<j$ at both ends. Order the four active modes first. The remaining modes contribute a trace factor of one under $\tau$. Write $a,b$ and $c,d$ for the annihilator pairs at the two sites $x,y$, respectively. After removing the scalar $D'_{ij}\overline{E'_{ij}}t^2$, the letters are

$$
X=a^\dagger b^\dagger,\qquad Y=dc,\qquad T=c^\dagger a+d^\dagger b .
$$

The CAR give $T^2=2c^\dagger d^\dagger ba$. With $n_f=f^\dagger f$ we get $XYT^2=2n_a n_b(1-n_c)(1-n_d)$, of normalized trace $2/16=1/8$. Cyclicity and $XY=YX$ give the same trace for $XT^2Y$, namely $1/8$.

In $XTYT$ each kind of hop must appear once. One term is

$$
a^\dagger b^\dagger c^\dagger a\, d c\,d^\dagger b
=-n_a n_b n_c(1-n_d).
$$

Grouping the factors in positions $(1,4,2,8,3,6,5,7)$ exchanges distinct modes by an odd permutation. Interchanging $a,b$ and $c,d$ simultaneously gives the other term, with both pair signs reversed. Thus $\tau(XTYT)=-1/8$. In the exact exponential the twelve words with letters $X,Y,T,T$ split into four rotations of each of these three orders. The fourth-order exponential sign is positive. The weight per direction is

$$
\frac{4}{4!}\left(\frac18+\frac18-\frac18\right)=\frac1{48}.
$$

Reversing direction exchanges the endpoints and conjugates the scalar. Combining both directions and summing over $i<j$ gives the fourth-order coefficient $t^2\operatorname{Re}\langle D',E'\rangle_2/24$. The real inner product formula of H.6.2 now gives $c_\infty$.

**Finite slices.** The regrouped static trace has $M$ site exponentials. Once we select the edge, all gates on other edges contribute their constant terms. The two halves for the selected edge therefore combine into one full exponential between consecutive site layers. In the chosen direction we need only the terms in $T$. Choose the layers for $X,Y$ with directed separation $k=0,\ldots,M-1$. There are $M$ choices at each separation. At $k=0$ the two site terms commute, so the two orders cancel the denominator $2!$, giving coefficient one.

The two intervals contain $k$ and $M-k$ hopping exponentials. Expanding the identical exponentials in each interval gives weights $k^2/2$ or $(M-k)^2/2$ for two hops in one interval. One hop in each has weight $k(M-k)$ and multiplies the negative trace. With $\delta^4=\beta^4/M^4$, the coefficient per direction is

$$
\begin{aligned}
&\frac{M}{8M^4}\sum_{k=0}^{M-1}
\left(\frac{k^2+(M-k)^2}{2}-k(M-k)\right)\\
&=\frac{1}{16M^3}\sum_{k=0}^{M-1}(M-2k)^2
=\frac{1+2/M^2}{48}.
\end{aligned}
$$

Indeed $\sum k=M(M-1)/2$ and $\sum k^2=M(M-1)(2M-1)/6$ give $M(M^2+2)/3$ for the sum of squares. Combining the directions yields $c_M$. The factors relative to exact evolution are $3$ for one slice and $27/25$ for the five slices of H.4.1. The limit agrees with the direct expansion.

**Analytic remainder.** Use the matter trace without the separate scalars. First write adjoints at real parameters as reversed products of Hermitian gates. Then continue $\beta,p_x,p_y$ to complex values, using the same parameters in forward and reverse order. Each amplitude multiplies the entire corresponding Hermitian Dirac pair term. This extends the annihilation part complex linearly as well. The resulting traces are entire by absolute convergence of the matrix exponential series.

For $|p_x|,|p_y|\le1$ take

$$
\begin{aligned}
C={}&32|t||E|+2gN\sum_s|w(s)|\\
&+2\sum_{v\in\Lambda}
 \left(|\mu|+\sum_{i<j}|D(\phi_v,0)_{ij}|\right).
\end{aligned}
$$

Each CAR monomial has norm at most one. By unitarity of the link, $q_e$ squares to the identity on its endpoints and has zero trace there. Each eigenvalue $\pm1$ occurs $32$ times. Occupying the eigenmodes gives $\|h_e\|=32$. Including the time fractions, the half-step weights sum to one for each generator, so $C$ bounds the weighted sum of generator norms for both sliced and exact evolution. Taking absolute values term by term and using $|\tau(T)|\le\|T\|$ gives

$$
|Z_M-1|\le e^{|\beta|C}-1 .
$$

If $C=0$ the response is zero. Otherwise put $R=\log(3/2)/C$. On $|\beta|\le R$ we have $|Z_M-1|\le1/2$, so the log branch through zero satisfies $|F_M|\le\log 2$ by its power series. The Cauchy coefficient formula on the two amplitude unit circles, or the fact that the four sign weights have absolute values summing to one, gives the same bound for $\mathcal R F_M$. This also justifies taking the responses term by term. A further Cauchy estimate on the $\beta$ circle bounds the coefficient of order $j$ by $(\log 2)R^{-j}$. Summing the geometric series from order six gives

$$
\left|\mathcal R F_M-\beta^4 c_M\right|
\le(\log 2)\frac{(|\beta|/R)^6}{1-|\beta|/R},
\qquad |\beta| < R .
$$

The bound is independent of the number of slices and of the link matrices. The radius can shrink with increasing volume.
:::

## H.6.7 A sign test and the physical inputs {#sec-ou-apph-h16-spectral-scope}

Return to the opening example. On any edge set $\phi_x=\phi_y=(0,1)^T$ and compare $U_{xy}=I$ with $\operatorname{diag}(I_3,-I_2)$, keeping all other links fixed. Both choices belong to $G_6$. If $t\ne0$ and at least one Yukawa coupling is nonzero, the two coefficients are $+K,-K$ respectively, where

$$
K=\frac{t^2m_1}{12}(1+2/M^2)>0 .
$$

Half the difference of the responses has coefficient $K$ and the same error bound. If

$$
0<\beta\le R/2,\qquad 2(\log 2)\beta^2<K R^6 ,
$$

then the remainder is at most $2(\log 2)\beta^6/R^6<K\beta^4$, so the responses indeed have opposite signs. If the log were a sum of a pure link function and a pure Higgs function, the mixed response would be independent of the link, a contradiction. Taking the negative log reverses the sign. For thermal free energy multiply the original response by $-1/\beta$.

Unitarity makes the contraction invariant under simultaneous endpoint transformations. At fixed norms the real part lies between $\pm\|\phi_x\|\|\phi_y\|$. For nonzero fields normalize $\phi_x,W(U_{xy})\phi_y$ separately. Expanding the squared difference and sum shows that the upper bound is attained exactly for identical unit vectors and the lower bound exactly for opposite ones. A zero real inner product kills the fourth-order term and by itself gives no conclusion about higher orders. Changing only the color block at fixed weak block also leaves this order unchanged.

If either marked field is zero or all Yukawas vanish, at least one amplitude drops out. At $t=0$ the sites decouple. In all these cases the response vanishes identically. A single site admits no such edge. At $\beta=0$ the ordinary static normalized trace is one, whereas a parity insertion gives zero since the nonempty box has equal numbers of even and odd states. The log expansion thus fails for that closure. General temporal transports need not give a positive trace even with ordinary closure. Setting all Yukawas and $\mu$ to zero includes the negative one-site example of [@thm-ou-apph-h16-thermal].

The degree-sixteen term remains in the same trace with $g>0$. The calculation also holds at $g=0$, so the leading term cannot diagnose that interaction. No separate coefficient was fitted for the transported bilinear. If the energy conversion for the Dirac pair term is multiplied by a real $\lambda$, each marked vertex acquires one factor and $c_M$ is multiplied by $\lambda^2$. Unit pair strength, energy and time conversions, $\beta,t,g,y,\mu$, the scalar coefficients, gauge coupling and backgrounds remain inputs. The response therefore gives no new physical measurement.

The [common weight for the native half-step flow](appendix-h-native-weight-canonicality.md#ou-native-weight-lift) determines a stationary marked law given the addressed half-step flow, a strictly positive probability distribution on zero occurrences and a finite positive gain. The [raw clock reading](appendix-h-native-raw-mean-and-gain.md#ou-raw-mean-reading) distinguishes observing duration and height jointly from observing height alone. [Appendix H.7](appendix-h-native-gauge-higgs-preparation.md) gives one finite joint preparation of site fields and links. Its physical selection and the calibration of energy and time remain open. This calculation uses no ternary or 64-gate dynamics, zero preparation or formal result on the Riemann hypothesis.

The choice of dynamics H6 and the interacting measure problem H9 in Quantum Geometry, Appendices E.6 and E.7, remain open. The site generator has changed, so the gap, projection and factorization results of H.3 through H.5 for other generators do not transfer. We obtain neither a separate light factor nor a propagating Weyl spectrum, and draw no infinite-volume, spacetime continuum or gravitational conclusion.

The [four questions of Chapter 15](ch15-unified-verdict-and-open-roadmap.md) still have `4/4` model witnesses and `0/4` first-principles derivations. A common partition function must determine gauge and heavy-threshold matching, the absolute mass unit, the Higgs mass and the electroweak hierarchy. It must select exactly three chiral generations and yield a strictly local, gauge-invariant, doubler-free interacting four-dimensional continuum measure. In the same vacuum, transferable flavor dynamics must account for heavy-sector feedback, lepton and neutrino mixing and the ultraviolet dimension-six coefficients protecting the proton. The four-dimensional Lorentzian limit must give spin two, Newton normalization and a noncircular derivation of a small positive cosmological constant with the electroweak potential and cutoff dependence under control. What we have computed here is a finite matter response at fixed backgrounds.
