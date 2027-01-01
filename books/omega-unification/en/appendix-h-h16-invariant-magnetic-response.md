# Invariant-pair magnetic response on the sixteen-slot wall {#sec-ou-apph-h16-invariant-magnetic-response}

How does a fixed invariant pair probe change the magnetic susceptibility of the independently magnetically coupled dynamical wall of *Omega Unification*, Chapter 7 §7.3.4 and Appendix H.3.1? The mixed response is **positive and nonzero at hopping order two**. In the three-dimensional bulk its raw quark coefficient is larger than its lepton coefficient, whereas its quark coefficient divided by three is smaller. The written proof below includes electric-flux intermediate states, Gauss projection at every vertex, connected energy subtraction, and a uniform analytic remainder. This is a conditional model result (`MODEL / ARGUED`), without Lean verification.

The mechanism is a hop and its reverse on an edge of a magnetic square. The magnetic insertions temporarily fuse the hopping representation with a defining gauge representation. The Casimir differences of these fusion channels survive the connected subtraction. The invariant probe decreases the relevant odd matter excitation costs; this increases the magnetic susceptibility. Neither the frozen-link square coefficient nor the external-Higgs response supplies this effect.

## 1. Law, physical space, and the result

All Books references [1]–[3] below use their immutable revision `9cb78a256660f0bd80f0ea5c714223d8ff272743`. Let $\Lambda$ be a nonempty finite open rectangular subset of $\mathbb Z^3$, with $n=|\Lambda|$, nearest-neighbor edges $E$, and elementary squares $\mathcal P$, each counted once. Sides of length one are allowed. Orient an edge $xy$ with $y=x+\hat\imath$, and let $U_{xy}$ transport from $y$ to $x$. Reversal uses its inverse.

Put

$$
G_6=S(U(3)\times U(2)),\quad D=V\oplus W=\mathbb C^3\oplus\mathbb C^2,
\quad R_{16}=\Lambda^2D\oplus D^*\oplus\mathbf1,
\quad L=R_{16}\otimes I_2.
\tag{1}
$$

The site Fock space has 32 modes. Order sites lexicographically, then the slots $(Q,u^c,d^c,L_{\rm lep},e^c,\nu^c)$ with dimensions $(6,3,3,2,1,1)$, then spins 0,1. Within a slot use the original increasing coordinate wedge or dual basis. Creation is exterior multiplication, and annihilation is its adjoint. Write

$$
\begin{split}
A&=\sum_{s\in\{0,1\}^{16}}T_6(s_1,\ldots,s_{12})T_2(s_{13},\ldots,s_{16})
           \prod_{i=1}^{16}c_{i,s_i}^\dagger,\\
T_m(s)&=\mathbf1_{|s|=m}K_m(-1)^r r!(m-r)!,\qquad
r=\sum_{i=1}^{m}s_i,\quad K_6=36,\quad K_2=1.
\end{split}
\tag{2}
$$

The product is increasing. Define $H_{16}=-g(A+A^\dagger)$ and

$$
\begin{split}
H_a(\lambda,b,t)&=\frac{u^2}{2}\sum_{e\in E}C_{2,e}
  +\sum_x H_{16,x}+t\sum_{e\in E}h_e-b\sum_{p\in\mathcal P}W_p
  +\lambda\sum_x Q_{a,x},\\
h_{xy}&=c_x^\dagger L(U_{xy})c_y+c_y^\dagger L(U_{xy})^\dagger c_x,
\qquad W_p=\operatorname{ReTr}_D U_p.
\end{split}
\tag{3}
$$

Here $b$ is independent of $u$. In particular differentiation is not along $b=u^{-2}$. The additive constant $5/u^2$ in the tied convention is absent. Fix, before evaluating the response,

$$
B=56435097600,\quad e_0=\sqrt{B/2},\quad g=1/e_0,\quad
\epsilon=1,\quad u^2=10/3,\quad
\Delta=\Delta_0=\frac{1}{1+1/\sqrt2},\quad \rho=2^{-18}\Delta.
\tag{4}
$$

These are dimensionless MODEL energy units. The minimum nonzero GUT-normalized Casimir is $3/5$, so the one-link electric gap is one. There is no fit to a physical observation.

The Hilbert space before restriction is

$$
\mathcal H_\Lambda=L^2(G_6^E,dU;\mathcal F_\Lambda),\qquad
\mathcal F_\Lambda=\Lambda^\bullet\!\bigoplus_x\mathbb C^{32},
\tag{5}
$$

with probability Haar on every link. For a vertex transformation $k$, use the action
$\mathcal R(k)f(U)=\Gamma(\bigoplus_xL(k_x))f(k^{-1}U)$.
The orthogonal projection

$$
P_G=\int_{G_6^\Lambda}\mathcal R(k)\,dk
\tag{6}
$$

includes every boundary vertex. The physical domain of (3) is
$P_G\operatorname{Dom}K$, where $K=(u^2/2)\sum C_{2,e}$. In a Peter–Weyl eigenbasis, $\operatorname{Dom}K$ consists of coefficient sequences square summable with weight $1+K^2$. Its finite eigenvector sums form a core. Every other term in (3) is a bounded Hermitian multiplier for real parameters; hence (3) is self-adjoint on that domain and has compact resolvent. The probe is defined next and also preserves the physical space.

Let $E_a^\Lambda(\lambda,b,t)$ be the lowest physical energy and fix the per-cell convention

$$
e_a^\Lambda=E_a^\Lambda/n,\qquad
\chi_{B,a}^\Lambda=-\partial_b^2 e_a^\Lambda,\qquad
\Gamma_a^\Lambda(t)=-\partial_\lambda\partial_b^2e_a^\Lambda(0,0,t).
\tag{7}
$$

The subscript $a$ distinguishes differentiation probes; after $\lambda=0$ the Hamiltonian and its vacuum are identical for the two channels. At fixed box, (7) is obtained from the **ordinary physical trace** $\operatorname{Tr}_{P_G\mathcal H}e^{-\beta H_a}$ by first taking $\beta\to\infty$. No parity insertion is used.

::: {.theorem #thm-ou-apph-h16-invariant-magnetic-response title="Invariant-pair magnetic susceptibility" status="written-proof" proof="pf-ou-apph-h16-invariant-magnetic-response" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Invariant-pair magnetic response on the sixteen-slot wall, sections 1-7, equations (1)-(45)" request="https://github.com/the-omega-institute/trureturing-requests/issues/4753"}
For the law (1)–(6) at the fixed inputs (4), with the probe (12) defined below, every such finite box has a simple gapped physical ground state for real $|t|,|b|,|\lambda|\le\rho$. Its energy $E_a^\Lambda$, rank-one Riesz projection, and eigenvector with vacuum component one extend holomorphically to a neighborhood of the complex polydisk. The normalized vector is real analytic on real parameters. On rectangular exhaustions with all three side lengths tending to infinity, the energy densities $e_a^\Lambda=E_a^\Lambda/n$ and the finite scalar derivatives in (7) have finite bulk limits, with locally uniform convergence on the interior of the polydisk and holomorphic limits. For real parameters, the ground expectations of every fixed bounded local observable also converge. They define a state on the norm closure of the local observable algebra, with pointwise (weak-*) convergence on observables. The holomorphic bulk energy assertion concerns densities and their scalar derivatives; it asserts neither a finite total-energy limit nor a norm-holomorphic infinite-volume vector. For real $|t|\le2^{-20}\Delta$, set $v=|t|/\rho$. Then

$$
\begin{split}
\Gamma_\nu(t)&=\gamma_\nu t^2+R_\nu(t),\\
\Gamma_u(t)&=\gamma_u t^2+R_u(t),\\
|R_a(t)|&\le \frac{2\Delta}{\rho^3}\frac{v^4}{1-v^2},\\
\gamma_\nu&=\frac{272183505745904}{3814312270348125},\\
\gamma_u&=\frac{150878930780556089629950743}{2034953625773747644209090000}.
\end{split}
\tag{8}
$$

The quark probe in (8) contains all three colors, including their cross terms in $Q_u$. Its per-color readout is by definition $\Gamma_u/3$, with coefficient $\gamma_u/3$; it is not obtained by dropping those cross terms. Exact rational comparisons give

$$
\gamma_\nu>2^{-10},\quad \gamma_u/3>2^{-10},\quad
\gamma_u-\gamma_\nu>2^{-10},\quad
\gamma_\nu-\gamma_u/3>2^{-10}.
\tag{9}
$$

In particular, throughout the nonempty, two-sided punctured interval

$$
0<|t|\le2^{-96}\Delta,
\tag{10}
$$

one has

$$
\Gamma_u(t)>\Gamma_\nu(t)>\Gamma_u(t)/3>0,
\qquad |R_a(t)|<2^{-60}t^2.
\tag{11}
$$

Each single-channel relative error in (11) is less than $2^{-50}$. The difference errors are less than $2^{-59}t^2$. The small interval is a sufficient proof domain, not a selected hopping scale. The wider predeclared hopping and magnetic domain remains within the analytic domain; (8) bounds its error but (11) does not assert these signs throughout that wider domain.

For a finite box the leading coefficients in (8) are multiplied by $|\mathcal P|/(3n)$, and the same absolute remainder bound applies. Boxes without a square have $\Gamma_a^\Lambda\equiv0$. A volume-uniform positive finite-box sign interval for boxes containing a square is given in §6.

:::

::: {.proof #pf-ou-apph-h16-invariant-magnetic-response}

## 2. The fixed invariant probe {#sec-ou-h16-magnetic-probe}

Let $\varepsilon=\left(\begin{smallmatrix}0&1\\-1&0\end{smallmatrix}\right)$. For the separate unit inputs $y_\nu=1$ or $y_u=1$, all other Yukawas and the Majorana entry zero, define

$$
\begin{split}
X(\phi)&=(\varepsilon\bar\phi,\phi)\operatorname{diag}(y_\nu,y_e)
 \ \oplus\ ((\varepsilon\bar\phi,\phi)\operatorname{diag}(y_u,y_d)\otimes I_3),\\
S(\phi)&=\begin{pmatrix}0&X(\phi)\\X(\phi)^T&0\end{pmatrix},\qquad
D(\phi)=(PS(\phi)P^T)\otimes\varepsilon_{\rm spin},\\
F^\dagger(\phi)&=\tfrac12\sum_{ij}D_{ij}(\phi)c_i^\dagger c_j^\dagger,
\qquad O(\phi)=F^\dagger(\phi)+F(\phi),\\
Q_a&=\sum_{\phi\in\{(1,0),(i,0),(0,1),(0,i)\}}O_a(\phi)^2.
\end{split}
\tag{12}
$$

The signed unitary $P$ is the original map of [3, H.6.1]:

| Spectral coordinates | Image in the wall slots |
|---|---|
| $f_a\otimes e_i$ in $Q$ | $e_i\wedge f_a$ |
| anti-up colors 1,2,3 | $e_2\wedge e_3,e_3\wedge e_1,e_1\wedge e_2$ |
| anti-down color $i$ | $e_i^*$ |
| lepton column $z$ | $\varepsilon z$ in the weak dual basis |
| positron | $f_1\wedge f_2$ |
| antineutrino | $1$ |

In particular $e_3\wedge e_1=-e_1\wedge e_3$. The transpose in (12) is not an adjoint. A cross-slot entry creates
$B_{ab}^\dagger=c_{a0}^\dagger c_{b1}^\dagger-c_{a1}^\dagger c_{b0}^\dagger$, with $\|B_{ab}^\dagger|0\rangle\|^2=2$. Both spins are retained, and there is no pair, color, or slot division.

The congruence identity $D(W(k)\phi)=L(k)D(\phi)L(k)^T$ follows from the defining blocks, duals, and the two alternating volume tensors. The image of $W(k)$ is unitary on the real Euclidean space underlying $\mathbb C^2$. Consequently conjugation rotates the four operators in (12) by a real orthogonal matrix. Summing their squares gives exactly $\Gamma(L(k))Q_a\Gamma(L(k))^\dagger=Q_a$, even though the summands need not commute. Thus $Q_a$ is a bounded positive gauge-invariant even operator.

Up to the signed coordinate changes just specified, let $B_j^\dagger$ be the pair joining weak coordinate $j$ to the right neutrino slot for $a=\nu$. For $a=u$, let it be the sum of the three color pairs joining that weak coordinate to the corresponding anti-up color. The real and imaginary polarizations give the exact identity

$$
Q_a=2\sum_{j=1}^{2}\{B_j^\dagger,B_j\}.
\tag{13}
$$

All pair-number-changing terms cancel in (13). In particular $[Q_a,N]=0$. For one color $\|O(\phi_A)\|\le2$; for three colors it is at most six, by the triangle inequality for the three disjoint even pair terms. Hence

$$
\|Q_\nu\|\le16,\qquad \|Q_u\|\le144.
\tag{14}
$$

Only the differentiation mark $\lambda\sum Q_a$ is added. It is set to zero in the physical readout (7).

## 3. What the mark does to the interacting matter correlator

The exact site vacuum and singleton excitation statement from [1, §7.3.4; 2, occupation blocks] are

$$
v=A|0\rangle/\sqrt B,\qquad
\omega=(|0\rangle+\sqrt2v+|32\rangle)/2,\qquad
H_{16}\omega=-2\omega,
\tag{15}
$$

and each $c_i\omega,c_i^\dagger\omega$ is an eigenvector of $H_{16}+2$ with energy one and norm squared $1/2$. For example the singleton flattening has reduced-density eigenvalue $1/2$, and
$c_i^\dagger\omega=(w_i+Aw_i/\sqrt{B/2})/2$, where $w_i=c_i^\dagger|0\rangle$. The two vectors in the numerator are exchanged by $A+A^\dagger$ with coefficient $\sqrt{B/2}$, proving the assertion. Particle–hole conjugation gives the annihilation version. The same original occupation-block spectrum gives the site gap $\Delta$ in (4). It is the site Hamiltonian gap, not a Wilson gap.

Write $q_a=\langle\omega,Q_a\omega\rangle$. For a mode in representation $r$, define the normalized odd-channel slope

$$
k_{ar}=2\langle\omega,c_iQ_a c_i^\dagger\omega\rangle-q_a.
\tag{16}
$$

Gauge and spin invariance make this independent of the mode within each irreducible species. Its values are

| Probe | $q_a$ | $k_{aQ}$ | $k_{au^c}$ | $k_{ad^c}$ | $k_{aL}$ | $k_{ae^c}$ | $k_{a\nu^c}$ |
|---|---:|---:|---:|---:|---:|---:|---:|
| $\nu$ | 10 | 0 | 0 | 0 | $-3$ | 0 | $-6$ |
| $u$, three colors | 26 | $-7/3$ | $-14/3$ | 0 | 0 | 0 | 0 |

Here is a direct derivation including the possible color cross terms. In the bracket with $2m$ slots, (2) is the spin singlet of two symmetric spins $j=m/2$. There are $\binom mr^2$ strings of amplitude proportional to $(-1)^rr!(m-r)!$, so its $m+1$ paired symmetric-spin weight states have equal norm. The singlet identity gives $\langle J_1\cdot J_2\rangle=-j(j+1)$. Permutation symmetry within each half then gives $\langle s_a\cdot s_b\rangle=-j(j+1)/m^2=-(m+2)/(4m)$ for a cross-half pair of slots. Its spin-singlet probability in $v$ is therefore

$$
\lambda_m=\frac14-\langle s_a\cdot s_b\rangle
 =\frac{m+1}{2m},\qquad \lambda_2=3/4,\quad\lambda_6=7/12.
\tag{17}
$$

For one such pair, put $Q_{ab}=2\{B_{ab}^\dagger,B_{ab}\}$. The CAR give

$$
Q_{ab}=4B_{ab}^\dagger B_{ab}+4-2N_a-2N_b.
\tag{18}
$$

Its expectation is four on the empty or filled state and $8\lambda_m$ on $v$. If $f_i=c_i+c_i^\dagger$ flips a mode in either slot, its expectation in each flipped empty/filled component is two. On the four-dimensional single-occupancy spin subspace, the compression of $f_iQ_{ab}f_i$ is exactly $2I$: the flipped slot is empty or double, the diagonal pair occupation is respectively zero or one, and the spin-exchange term has no matrix element between those occupancy sectors. Combining the weights $1/4,1/2,1/4$ in (15),

$$
\langle f_iQ_{ab}f_i\rangle-\langle Q_{ab}\rangle=-4\lambda_m.
\tag{19}
$$

The particle–hole antiunitary sends every real-polarization $O$ to $-O$ and fixes $Q_a$. It fixes the simple ground line. Terms $c_iQ_ac_i$ and $c_i^\dagger Q_ac_i^\dagger$ have number change two and vanish in (15), whose sectors differ by sixteen. Thus (16) equals $\langle f_iQ_af_i\rangle-q_a$. Each left slot belongs to one pair in (13), and each active right slot to two. A mode outside the pair commutes with its even $Q_{ab}$ and contributes zero.

For different colors the cross terms in (13) move occupation in four distinct slots. After a single mode flip, at least three of these slots still have different occupations on the two sides of a proposed matrix element. They therefore have zero expectation in each of the empty, filled, and one-per-slot components of (15), also after that flip. This retains the cross terms as operators while establishing their zero contribution to (16). There are two diagonal pairs for $\nu$ and six for $u$; hence $q_\nu=2(2+4\lambda_2)=10$, $q_u=6(2+4\lambda_6)=26$. Equations (17)–(19) give the table, including every spin.

For later use let $\omega_\lambda$ and $E_s(\lambda)$ be the marked single-site ground vector and energy. Let $D_\lambda=H_{16}+\lambda Q_a-E_s(\lambda)$. The normal correlator is a scalar on each irreducible species:

$$
G_{ar}(\tau,\lambda)=
\langle\omega_\lambda,c_i e^{-\tau D_\lambda}c_i^\dagger\omega_\lambda\rangle,
\qquad \tau\ge0.
\tag{20}
$$

The site particle–hole antiunitary can be chosen with $\Theta c_i\Theta^{-1}=c_i^\dagger$. Reversing sixteen creators has sign $(-1)^{120}=1$, so (2) goes to $A^\dagger$; reversing two creators gives the minus sign on $O$ used above. Thus $H_{16}+\lambda Q_a$ is fixed for real $\lambda$. Its simple ground line is fixed, and creation and annihilation correlators agree. In particular the occupation remains one half. Gauge and spin invariance also make every off-diagonal two-point function between inequivalent species zero. The global symmetry $e^{2\pi iN_{\rm total}/16}$ commutes with the marked site and all hopping, and forces every two-point anomalous expectation with number change two to vanish. Therefore two hops of the same direction cannot produce an additional anomalous channel, including in the marked theory.

At zero mark, both vectors beside the exponential in (20) are in the energy-one eigenspace. Differentiating both endpoint vectors consequently gives
$e^{-\tau}\partial_\lambda\langle c_ic_i^\dagger\rangle=0$.
The Duhamel insertion in the middle is
$-\tau e^{-\tau}\langle c_i(Q_a-q_a)c_i^\dagger\rangle$. Therefore

$$
G_{ar}(\tau,0)=\tfrac12e^{-\tau},\qquad
\partial_\lambda G_{ar}(\tau,0)=-\tfrac{k_{ar}}2\tau e^{-\tau}.
\tag{21}
$$

This includes the perturbation of the interacting ground vector; replacing it by the empty Fock vacuum would not give (21). In any diagram with exactly two hopping insertions, the matter factor is the product of two such normal correlators over the time between the hops. Its mark derivative is exactly the derivative obtained by replacing the total odd-endpoint energy $2$ by $2+2k_{ar}\lambda$ to first order. No all-$\lambda$ single-pole approximation is made.

## 4. Electric fusion and the connected square calculation

On the cover $SU(3)\times SU(2)\times U(1)$, write an irreducible representation by color highest weight $(p,r)$, weak highest weight $\ell$, and charge $q=6Y$. The quotient condition is
$2(p+2r)+3\ell+q\equiv0\pmod6$. Its Casimir in [1,2] is

$$
C_2=\frac{p^2+pr+r^2+3p+3r}{3}
       +\frac{\ell(\ell+2)}4+\frac{q^2}{60},
\qquad \delta_r=\tfrac53 C_2(r).
\tag{22}
$$

The six matter species have $(d_r,q_r,\delta_r)$ equal to

$$
(6,1,7/2),\ (3,-4,8/3),\ (3,2,7/3),\
(2,-3,3/2),\ (1,6,1),\ (1,0,0).
\tag{23}
$$

The defining magnetic summands are $s=V$ and $s=W$, with
$\delta_V=7/3$, $\delta_W=3/2$. Set

$$
A_r=2+\delta_r,\qquad L_s=4\delta_s,
\qquad d_{r,s,R}=\delta_R-\delta_r-\delta_s,
\qquad w_{r,s,R}=\frac{d_R}{d_rd_s}.
\tag{24}
$$

An oriented $s$-loop has energy $L_s$ and unit norm. Its term in $W_p$ has amplitude $1/2$. A directed hop in representation $r$ has norm squared $d_r/2$, already including the two spin copies and the two half-occupations. Thus simultaneous specified hop and loop insertions have squared norm $d_r/8$.

If the hop edge belongs to the square, the other three edges keep the loop representation, while the shared edge decomposes as $r\otimes s$ or $r\otimes\bar s$. Peter–Weyl orthogonality on the other three links leaves the maximally mixed density on the two shared-edge representation indices. The squared norm in summand $R$ is therefore its dimension divided by $d_rd_s$, namely $w_{r,s,R}$. Equivalently expand the product of matrix coefficients using orthonormal Clebsch–Gordan isometries and sum both index norms; the trace of the projection onto $R$ is $d_R$. The intermediate energy is

$$
Z_{r,s,R}=2+3\delta_s+\delta_R=A_r+L_s+d_{r,s,R}>0.
\tag{25}
$$

All tensor products used here are multiplicity free. The relevant finite data are listed below; each entry is $(w,d)$. A plus or minus column means $s$ or $\bar s$, not a modification of the coupling.

| $r$ | $s$ | $r\otimes s$ | $r\otimes\bar s$ |
|---|---|---|---|
| $L$ | $V$ | $(1,1/3)$ | $(1,-1/3)$ |
| $L$ | $W$ | $(1/4,-3),(3/4,1/3)$ | $(1/4,-2),(3/4,4/3)$ |
| $Q$ | $V$ | $(2/3,1),(1/3,-7/3)$ | $(1/9,-13/3),(8/9,2/3)$ |
| $Q$ | $W$ | $(1/4,-7/3),(3/4,1)$ | $(1/4,-8/3),(3/4,2/3)$ |
| $u^c$ | $V$ | $(1/9,-4),(8/9,1)$ | $(2/3,2/3),(1/3,-8/3)$ |
| $u^c$ | $W$ | $(1,-2/3)$ | $(1,2/3)$ |

For example $\bar3\otimes3=1\oplus8$, $3\otimes3=6\oplus\bar3$, and $2\otimes2=1\oplus3$. Their Casimirs are respectively $0,3$, $10/3,4/3$, and $0,2$. Adding the cross-charge term $q_rq_s/30$ in (22) gives the table. The weights in each column sum to one. The sum of the first $d$-moments over both columns is zero: nonabelian generator traces vanish, and conjugating the magnetic charge reverses the abelian cross term. For the sterile representation every $d$ is zero, so its connected magnetic effect vanishes exactly at this order.

We calculate the coefficient of $t^2b^2$ in the ground energy. Let $\Omega$ be the product of the site vacua and link constants, and let $R=(H_0-E_0)^{-1}(1-|\Omega\rangle\langle\Omega|)$. For an off-diagonal perturbation $V_0$ with zero vacuum expectation, the fourth coefficient is

$$
-\langle V_0RV_0RV_0RV_0\rangle
  +\langle V_0R^2V_0\rangle\langle V_0RV_0\rangle.
\tag{26}
$$

This follows by expanding the normalized eigenvector with vacuum component one: the second energy is $-\langle V_0RV_0\rangle$, and the third correction to its nonvacuum part includes both three applications of $-RV_0$ and the energy correction times $-R^2V_0$. Thus (26) includes the connected normalization term with its sign. Take $V_0=t\sum h_e-b\sum W_p$.

Two distinct hopping edges leave odd matter parity at at least one endpoint, so they cannot contribute. Two different squares leave a link representation on an edge not saturated by the other insertions, so Haar orthogonality kills the term. If the repeated hopping edge is outside the repeated square, the matter-and-link subsystem of that hop and the four magnetic link factors are disjoint; their energies add and their mixed connected coefficient is zero. This is a product-Hilbert-space statement before restriction; §5 proves that its ground branch is exactly the physical branch. It does not factor a Gauss-projected trace into unrelated charged traces.

It remains to fix one incident edge and square. Specify the direction of the hop and the orientation of the magnetic representation. The orders $TTWW$ and $WWTT$ in the first term of (26) vanish. Indeed the matter-vacuum compression of the outer pair $TRT$ at the electric vacuum is a constant function of its link: summing its two contracted representation indices gives $\operatorname{Tr}r(U)^\dagger r(U)=d_r$. The central reduced resolvent kills that vacuum. The other four orders have outer denominators
$A_r^{-2},L_s^{-2},(A_rL_s)^{-1},(A_rL_s)^{-1}$, and middle denominator $Z_{r,s,R}^{-1}$. The operators $T$ and $W$ commute, so all four middle vectors are the same $TW\Omega$; no relative CAR sign is added. Their sum, together with the second term of (26), is

$$
\frac{d_r}{8}\frac{A_r+L_s}{A_r^2L_s^2}
 \left[1-(A_r+L_s)\sum_R\frac{w_{r,s,R}}{Z_{r,s,R}}\right].
\tag{27}
$$

The two hop directions and two loop orientations combine into two copies each of the $r\otimes s$ and $r\otimes\bar s$ columns. Use

$$
S\left(1-S\sum_R\frac{w_R}{S+\eta_R}\right)
 =\sum_Rw_R\eta_R-\sum_R\frac{w_R\eta_R^2}{S+\eta_R},
\qquad S=A_r+L_s.
\tag{28}
$$

Here $\eta_R=d_{r,s^\sigma,R}$, rather than a representation dimension. The first moments cancel between the two columns. The full coefficient per incident edge and square, per matter representation and magnetic summand, is consequently

$$
c_{rs}(A_r)=-\frac{d_r}{4L_s^2 A_r^2}
  \sum_{\sigma=\pm}\sum_{R\subset r\otimes s^\sigma}
       \frac{w_{r,s^\sigma,R}\,d_{r,s^\sigma,R}^{\,2}}{A_r+L_s+d_{r,s^\sigma,R}}.
\tag{29}
$$

This is strictly negative whenever a listed Casimir difference is nonzero. In particular replacing the electric intermediate energy by a frozen denominator would destroy this calculation.

For exactly two hops, the only matter correlator is (20) between those hops, at each endpoint. Equation (21) shows that its mark derivative is $2k_{ar}\partial_{A_r}$. This also follows by integrating the time-ordered version of (26); the mark multiplies the total odd propagation time, which is the derivative of every odd-state denominator. Thus it differentiates *all* appearances of $A_r$ in (29), including the subtraction, rather than a chosen single resolvent. Define the positive numbers

$$
\mathcal T_{rs}=\frac1{L_s^2}
 \sum_{\sigma,R}w_{r,s^\sigma,R}d_{r,s^\sigma,R}^{\,2}
 \left[\frac{2}{A_r^3 Z_{r,s^\sigma,R}}
       +\frac{1}{A_r^2 Z_{r,s^\sigma,R}^2}\right].
\tag{30}
$$

Since $-\partial_b^2$ supplies the factor $-2$, the $\lambda$-differentiated susceptibility coefficient per incidence is

$$
-d_r k_{ar}\mathcal T_{rs}.
\tag{31}
$$

There are $4|\mathcal P|$ incidences in a finite box and twelve per bulk cell. Combining (16), (23), and (31) yields

$$
\gamma_\nu=72(\mathcal T_{LV}+\mathcal T_{LW}),\qquad
\gamma_u=168(\mathcal T_{QV}+\mathcal T_{QW}+\mathcal T_{u^cV}+\mathcal T_{u^cW}).
\tag{32}
$$

Only $\nu^c$, with zero Casimir differences, drops out of the first expression. The finite sums are

| $r$ | $\mathcal T_{rV}$ | $\mathcal T_{rW}$ |
|---|---:|---:|
| $L$ | $98766/9365400625$ | $30820072/31431602475$ |
| $Q$ | $3929177163962/56126226083956875$ | $232062066568/1232794609880625$ |
| $u^c$ | $34194007/268673820800$ | $9959/178428600$ |

Substitution proves the coefficients and comparisons (8)–(9). This is an interacting, fully saturated physical energy calculation. The directed hopping operator for a fixed full representation $r$, summed over its internal indices, is itself gauge invariant because its two matter endpoints transform with its link. The magnetic loop is also invariant. The free resolvents and electric representation projections commute with all vertex transformations. Thus their products and intermediate vectors starting from $\Omega$ stay in the Gauss-invariant space. An isolated open-link matrix element was used only inside that even hopping contraction with both matter endpoints and both magnetic insertions retained.

## 5. A uniform analytic domain for this marked dynamical law

The uniform control must include the link Hilbert spaces and the new mark. We give it explicitly. The support-block commuting-creator method and its count originate here from [2, "Excitation supports," "Counting the terms meeting a site," and "Total gaps for frozen links and strong electric fields"]. We restate the needed argument and instantiate the changed perturbation. No finite-dimensional qubit stability theorem is being transferred to a rotor by analogy.

Take one factor for each site and each link. The free energy shifted by $2n$ is
$D_f=\sum_x(H_{16,x}+2)+K$. Each factor has a simple vacuum and gap at least $\Delta$. There are at most $n_f=n+|E|\le4n$ factors. Let $P_S$ project onto states excited exactly on factor set $S$. Then
$D_f|_S\ge |S|\Delta$. Link factors are ungraded; site parity is the usual CAR parity. For an even vector $v_S\in P_S\mathcal H$, let $L_S(v_S)=|v_S\rangle\langle\Omega_S|$, extended on spectators by the identity with the graded tensor convention. Overlapping creators have zero product, and disjoint even creators commute. Set

$$
C=\sum_{S\ne\varnothing}L_S(v_S),\qquad
\|v\|_* =\max_i\sum_{S\ni i}|S|\|v_S\|.
\tag{33}
$$

For an interaction on at most $m$ factors use the local column norm
$b_X\ge\max_I\sum_T\|P_TV_XP_I\|$, and let
$J=\max_i\sum_{X\ni i}b_X$. On disjoint spectators the block projections are even; moving the factors of $X$ to the front is a unitary graded permutation. Thus the following bounds do not add strings along a lexicographic path:

| Term | Factors touched | Column bound |
|---|---:|---:|
| $t h_e$ | two sites and one link | $8\cdot32|t|=256|t|$ |
| $-bW_p$ | four links | $16\cdot5|b|=80|b|$ |
| $\lambda Q_{a,x}$ | one site | $2\cdot144|\lambda|=288|\lambda|$ |

For the first row, the one-particle bond matrix has eigenvalues $\pm1$ each 32 times, so $\|h_e\|=32$ pointwise; integration cannot increase that multiplication norm. There are at most eight output vacuum/excited block choices on its three factors, each bounded by the full norm. The other two rows follow in the same way from their sixteen or two output choices, $|W_p|\le5$, and (14). An edge belongs to at most four squares. Therefore throughout the closed polydisk of radius $\rho$,

$$
J\le\max\{1536|t|+288|\lambda|,\ 256|t|+320|b|\}
 \le1824\rho<\Delta/128.
\tag{34}
$$

These estimates allow arbitrary separate complex coefficients on the individual terms with the same modulus bounds. We use $m=4$ and $R_*=1/32$. An iterated commutator of one interaction with creators has at most $2m$ creators: on each side of the interaction, their supports must be disjoint, and each must meet the original interaction support. If one did not meet it, commutativity moves it innermost and kills that commutator. Summing the terms meeting a fixed factor gives the majorant

$$
F_m(r)=\sum_{j=0}^{2m}(1+j/m)\frac{(2mr)^j}{j!}.
\tag{35}
$$

Indeed an anchor in the interaction costs $J(mr)^j$ before the commutator factor $2^j/j!$. An anchor in one of its $j$ creators costs $Jjr(mr)^{j-1}$, since summing interactions meeting that creator costs its support size, already present in (33). These are the two terms of (35). Telescoping a creator factor proves the Lipschitz majorant $JF_m'(r)$.

Solve the excitation equations

$$
v_S=-(D_f|_S)^{-1}P_Se^{-C}V_{\rm pert}e^C\Omega.
\tag{36}
$$

The free inverse costs $1/(|S|\Delta)$. At $R_*$,
$F_4(R_*)=11444385/8388608<3/2$ and $F_4'(R_*)<14$. Since the incident nonvacuum vacuum-column bound is at most $J$, the ball and contraction tests follow from

$$
\frac{JF_4(R_*)}{\Delta}<\frac{3}{256}<\frac1{32},\qquad
q_*:=\frac{JF_4'(R_*)}{\Delta}<\frac{14}{128}<1.
\tag{37}
$$

Uniform iteration gives a unique fixed point and holomorphic dependence on all the bounded perturbation coefficients. On a finite box the number of support blocks is finite, even though a link space is infinite dimensional. The right side of (36) converges in the graph norm of each free block: its image under $D_f$ is the bounded, convergent nonlinear vacuum column. Thus every creator inserts a vector in the free domain. Its commutator with $D_f$ is the bounded finite-rank local map inserting $D_fv_S$; closure from the product eigenvector core proves domain preservation. Both exponentials are finite polynomials by the overlap rule.

Subtract, term by term, the scalar and creator extension of every transformed local vacuum column. The remaining $W_C$ kills a block vacant on that term's full support. The same count, with at most a factor two for the subtraction, gives

$$
e^{-C}(D_f+V_{\rm pert})e^C=\alpha_\Lambda I+D_f+W_C,
\qquad \sum_T\|P_TW_CP_S\|\le2JF_4(R_*)|S|.
\tag{38}
$$

On the quotient by the vacuum line, for $\operatorname{Re}z<\Delta-2JF_4(R_*)$,

$$
\|W_C(D_f-z)^{-1}\|_{1\to1}
 \le\max_{1\le l\le n_f}\frac{2JF_4(R_*)l}{l\Delta-\operatorname{Re}z}<1.
\tag{39}
$$

The norm is the sum of the Hilbert norms of the finitely many support blocks; it is equivalent to the original Hilbert norm at a fixed box. Neumann inversion and the triangular vacuum block show that $\alpha_\Lambda$ is simple and isolated, and the rest of the spectrum is separated to its right by at least

$$
\Delta-2JF_4(R_*)\ge\Delta-3J>125\Delta/128>61\Delta/64.
\tag{40}
$$

For real parameters the original operator is self-adjoint, so this is its actual ground gap. Its ground vector $e^C\Omega$ has vacuum component one. Gauge transformations and parity commute with the Hamiltonian and fix $\Omega$. Uniqueness and this component force the vector to be Gauss invariant and even. Hence its energy is **exactly** the physical energy, also when the boundary is gauged. The comparison did not project the link-matter factors before the perturbation calculation. At fixed box the graph-norm convergence in (36) and the finite polynomial $e^C$ give the holomorphic continuation of this eigenvector. Integrating the resolvent over a small contour enclosing the simple eigenvalue gives the holomorphic rank-one Riesz projection. Dividing the vector by its norm on real parameters gives a real analytic normalized ground state.

The scalar vacuum value in (38) obeys, from the incident count,

$$
|\alpha_\Lambda|\le n_f JF_4(R_*)\le6nJ< n\Delta.
\tag{41}
$$

Here $E_a^\Lambda=-2n+\alpha_\Lambda$, so $|e_a^\Lambda+2|<\Delta$ uniformly on the complex polydisk. In particular the total energy at the origin is $-2n$; the bounded quantity used for the bulk limit is the per-cell energy, not the total eigenvalue. The strict margins in (34), (37), and (40) allow an auxiliary polydisk of slightly larger radius than $\rho$, independent of the box, where (41) still holds. This justifies using $\rho$ in the Cauchy bounds and also covers convergence on the original closed polydisk, without changing the stated physical parameter domain.

## 6. Ground traces, bulk limits, and the error bound

At fixed box $e^{-\beta K}$ is trace class for $\beta>0$: compact-group representation dimensions grow polynomially whereas their Casimir eigenvalues grow quadratically. A bounded perturbation preserves this property. The simple physical ground and (40) imply the fixed-box ordinary trace limit

$$
-\lim_{\beta\to\infty}\frac1{\beta n}\log\operatorname{Tr}_{P_G\mathcal H}e^{-\beta H_a}
 =e_a^\Lambda.
\tag{42}
$$

To prove (42) with parameter derivatives, first extract the ground exponential. All traces in this argument are on the fixed physical space. Write $z=(\lambda,b,t)$, $E(z)=E_a^\Lambda(z)$, let $P(z)$ be the rank-one Riesz projection above, and put $D(z)=H_a(z)-E(z)$. Define the complement relative to the ground contribution by

$$
\begin{split}
Z_\beta(z)&=\operatorname{Tr}_{\rm phys}e^{-\beta H_a(z)},\\
r_\beta(z)&=e^{\beta E(z)}Z_\beta(z)-1
 =\operatorname{Tr}_{\rm phys}[(1-P(z))e^{-\beta D(z)}],\\
-\frac{\log Z_\beta(z)}{\beta n}
 &=\frac{E(z)}n-\frac{\log(1+r_\beta(z))}{\beta n}.
\end{split}
\tag{42a}
$$

The last logarithm is the analytic branch near $r_\beta=0$; on real parameters, $\log Z_\beta=-\beta E+\log(1+r_\beta)$ is the real logarithm of the ordinary positive trace. Fix any admitted real point $z_0$ and put $G=61\Delta/64$. By (40), $D(z_0)$ is at least $G$ on $1-P(z_0)$. Use the auxiliary operator on the same domain

$$
\mathcal A(z)=D(z)+GP(z),\qquad
\mathcal A_0=\mathcal A(z_0)\ge G I,\qquad
\mathcal B(z)=\mathcal A(z)-\mathcal A_0.
$$

The difference $H_a(z)-H_a(z_0)$ is bounded and $E,P$ are holomorphic, so a closed complex polydisk $U$ around $z_0$ can be chosen with $\|\mathcal B(z)\|\le G/2$. The strict margins above allow this local choice even at a boundary point of the original parameter domain. This is an auxiliary neighborhood at a fixed box. The positive self-adjoint operator $\mathcal A_0$ has a trace-class heat operator at every positive time: $D(z_0)$ already has this property, and $GP(z_0)$ changes just one eigenvalue. For any fixed $s>0$, use the ordered heat-operator Duhamel expansion in the bounded perturbation $\mathcal B$. At order $m$ the heat intervals $s_j\ge0$ sum to $s$. Give the $j$th heat factor Schatten exponent $p_j=s/s_j$, with infinity at $s_j=0$. Their reciprocal exponents sum to one, and their norms are $(\operatorname{Tr}e^{-s\mathcal A_0})^{s_j/s}$. Schatten Hölder therefore bounds the trace norm of the whole product by $\|\mathcal B\|^m\operatorname{Tr}e^{-s\mathcal A_0}$; the integration simplex has volume $s^m/m!$. The series consequently converges locally uniformly in trace norm and gives

$$
\|e^{-s\mathcal A(z)}\|_1
 \le e^{s\|\mathcal B(z)\|}\operatorname{Tr}e^{-s\mathcal A_0},
\qquad
\|e^{-s\mathcal A(z)}\|\le e^{-sG/2}.
$$

The second bound follows from the same expansion and $\|e^{-s\mathcal A_0}\|\le e^{-sG}$. Since $P$ commutes with $D$ and $DP=0$, $\mathcal A=D$ on $1-P$, and the complementary trace in (42a) is also $\operatorname{Tr}[(1-P)e^{-\beta\mathcal A}]$. Fix $\beta_0>0$ and split the semigroup into times $\beta_0$ and $\beta-\beta_0$, taking the trace norm on the first factor and the operator norm on the second. If $U'\Subset U$ has distance at least $d>0$ from each coordinate boundary, Cauchy's estimate gives, for every fixed multi-index $\mu\in\mathbb N^3$,

$$
\begin{split}
M_{\Lambda,U,\beta_0}
 &=\sup_{z\in U}\|1-P(z)\|\,
 e^{\beta_0G/2}\operatorname{Tr}e^{-\beta_0\mathcal A_0}<\infty,\\
\sup_{z\in U}|r_\beta(z)|
 &\le M_{\Lambda,U,\beta_0}e^{-(\beta-\beta_0)G/2},\\
\sup_{z\in U'}|\partial_z^\mu r_\beta(z)|
 &\le \mu!d^{-|\mu|}M_{\Lambda,U,\beta_0}
 e^{-(\beta-\beta_0)G/2},\qquad \beta\ge\beta_0.
\end{split}
\tag{42b}
$$

This differentiates the entire normalized complement, including the derivatives of $e^{\beta E(z)}$ and $P(z)$, rather than only the Duhamel derivatives of the unshifted heat operator. By (42b), $r_\beta\to0$ uniformly on $U$. Once its modulus is less than $1/2$, the analytic logarithm satisfies $|\log(1+r_\beta)|\le2|r_\beta|$. Cauchy's estimate then makes every fixed derivative of this logarithm exponentially small as well. Equation (42a) therefore proves (42) after any fixed finite parameter derivative, including $\partial_b^2$, $\partial_\lambda\partial_b^2$, and the finite $t$ derivatives required of them. All constants may depend on the box and differentiation neighborhood: take $\beta\to\infty$ at fixed box before the box limit below. The unnormalized complementary heat trace itself need not decay.

For the bulk limit, first give each hopping edge, magnetic square, and site mark its own variable. If their interaction supports separate into disjoint components of the site-and-link factor graph, the unrestricted Hamiltonian is a tensor sum, so its simple ground energy is additive. Section 5 identifies this unrestricted ground energy with the physical one. Hence every mixed Taylor coefficient with interaction insertions in more than one disconnected component vanishes. At fixed total Taylor degree there are finitely many connected shapes of bounded diameter, independent of the box. Their translated interior coefficients are equal; unused factors add zero shifted energy. Only a boundary layer of that fixed diameter can change them. On rectangular exhaustions in all three directions its size divided by $n$ tends to zero. Each fixed coefficient of $e_a^\Lambda+2$ therefore converges.

Equation (41) bounds its coefficient of $\lambda^ib^jt^k$ by $\Delta\rho^{-(i+j+k)}$, uniformly in the box. On any strictly smaller polydisk the product of the three geometric series is summable. Coefficient convergence and this majorant prove locally uniform convergence of the energy densities; Cauchy differentiation proves locally uniform convergence of all the finite derivatives in (7), with holomorphic scalar limits. Repeating the argument with the slightly larger auxiliary radius at the end of §5 also gives convergence on the original closed polydisk. This supplies the bulk/differentiation order claimed in §1, without taking a finite limit of the extensive energies $E_a^\Lambda$.

For completeness these are also limits of a common interacting vacuum on local observables. Mark a bounded even local operator $A_Y$ on a fixed set of factors by an additional coefficient. Its column bound is at most $b_Y=2^{|Y|}\|A_Y\|$. A single transformed marked term has at most $2|Y|$ creators, with a finite majorant depending only on $Y$ and $R_*$. Differentiate (36), and use the total marked norm
$\sum_S|S|\|\dot v_S\|$. The two incidence counts proving (35) give

$$
\sum_S|S|\|\dot v_S\|
 \le\frac{b_YF_{|Y|}(R_*)}{\Delta}
        +q_*\sum_S|S|\|\dot v_S\|.
\tag{43}
$$

The rightmost sum is finite uniformly in the box, since $q_*<1$. In the first term a free inverse cancels the marked output support size; in the second, the support size pays the interactions meeting the differentiated creator, exactly as in the second anchor count of §5. Differentiation of the scalar vacuum value then has a finite bound depending on $Y$, not on the box. This auxiliary mark is added before Gauss restriction. At zero mark we read the expectation in the original physical ground state; the marked operator need not remain gauge invariant. For self-adjoint $A_Y$ and real parameters, differentiate the normalized eigenvalue equation and pair it with the ground state. The terms containing vector derivatives cancel by the self-adjoint eigenvalue equation, giving $\partial E=\langle A_Y\rangle$. Decompose a general even operator into its self-adjoint real and imaginary parts and use linearity. Thus the scalar energy's mark derivative is the required expectation.

Fixed-order connected coefficients containing $Y$ stabilize once the boundary is distant. The same Cauchy and summability argument gives locally uniform holomorphic limits of these mark derivatives; on real parameters their values are the limits of $\langle A_Y\rangle$. Odd expectations vanish by parity. Let the local algebra be generated by the CAR operators on finitely many sites and bounded operators on finitely many links, with the original graded tensor embeddings, and write $\mathfrak A$ for its norm closure. The normalized finite-box physical ground states define states $\varpi_z^\Lambda$ on local operators. For real parameters the limits above define $\varpi_z(A)$ for each fixed local $A$. Positivity, normalization, and consistency on nested supports pass to the limit, and $|\varpi_z(A)|\le\|A\|$. Hence it extends uniquely and continuously to a state on $\mathfrak A$. Extend each finite-box state to $\mathfrak A$, for example by tensoring with the reference even product vacuum outside the box. For any $A\in\mathfrak A$ and local norm approximation $A_0$,

$$
|\varpi_z^\Lambda(A)-\varpi_z(A)|
\le 2\|A-A_0\|+|\varpi_z^\Lambda(A_0)-\varpi_z(A_0)|.
$$

Take the box limit first and then let $\|A-A_0\|\to0$ to obtain $\varpi_z^\Lambda(A)\to\varpi_z(A)$. This is weak-* convergence; it asserts neither convergence in the norm of states nor a choice of infinite-volume vectors in a common Hilbert space. Gauge covariance and physical invariance pass to these limits for each fixed local transformation. No infinite tensor-product trace or infinite formal Hamiltonian is used in (7).

Sublattice sign reversal $c_x\mapsto(-1)^{x_1+x_2+x_3}c_x$ fixes the degree-sixteen, probe, electric, and magnetic terms and reverses $t$. Therefore each $\Gamma_a$ is even in $t$. At $t=0$ the site and gauge Hamiltonians decouple on the unrestricted space and have a unique physical product ground, so
$e_a(\lambda,b,0)=e_s(\lambda)+e_G(b)$ and $\Gamma_a(0)=0$ exactly. The first possible nonzero term is order two, and §4 computes it.

Cauchy applied to (41) bounds each coefficient $[\lambda b^2t^k]e_a$ by $\Delta\rho^{-(k+3)}$. Since the derivative $\partial_b^2$ contributes two, summing the even degrees $k\ge4$ gives exactly (8). This argument works on finite boxes and after the differentiated bulk limit. In (10), $v\le2^{-78}$, and $\Delta>1/2$. In particular

$$
\frac{|R_a(t)|}{t^2}
\le\frac{2\Delta t^2}{\rho^7(1-v^2)}
\le\frac{2^{-65}\Delta^{-4}}{1-2^{-156}}<2^{-60}.
\tag{44}
$$

Together with (9), this proves (11) and the stated relative and difference errors.

The same sign interval applies to **all finite rectangular boxes containing a square**. In every such box at least two side lengths are at least two, so $|\mathcal P|/n\ge1/4$. Their leading coefficient is consequently at least $\gamma_a/12$, and the two leading channel differences are at least $2^{-10}/12$. The errors in (44) and their sums are much smaller than these numbers. Thus (11)'s ordering and positivity hold on every box with a square for the same interval (10), with its finite-box leading coefficients. One-site boxes, chains, and all other boxes without a square have no magnetic operator and zero response. Thin slabs have their own area-density bulk coefficient, rather than the three-dimensional one.

As another normalization control, at $t=0$ each $V,W$ magnetic loop contributes norm squared $1/2$, with energies $L_V=28/3$, $L_W=6$. Thus the unmarked magnetic susceptibility is

$$
\chi_B^\Lambda(0)=\frac{|\mathcal P|}{n}
 \left(\frac1{L_V}+\frac1{L_W}\right),\qquad
\chi_B(0)=\frac{23}{28},\qquad \Gamma_a(0)=0.
\tag{45}
$$

The loop states in this control are already Gauss invariant. Formula (45) is not substituted for the mixed effect.

## 7. Evidence, boundaries, and physical meaning {#sec-ou-h16-magnetic-boundaries}

The accepted finite algebra evidence is ancillary to the written proof. Its domain is the 5,544 integer occupation words of (2), the actual signed pair operators, every slot, and both spins in (13),(16). The identities include $B$, the empty, one-per-slot, and interacting-vacuum probe expectations, and the full slope table in §3. The rational fusion table follows from (22) and the displayed fundamental tensor products; its weights, first moments, sums, and positive virtual energies are explicit in §4. The four resolvent orders plus connected subtraction agree with (29), and its exact first-order rational derivative agrees with (30). The coefficients (8), the four strict comparisons (9), and the polynomial and contraction inequalities in §5 are exact integer or rational statements. This finite evidence supplies algebraic controls; the domain, connected reduction, and all-volume error and limit arguments are the written proofs in §§3–6.

All values in (4), the magnetic representation, the two separate probes, their polarizations, and the absence of a Majorana term were fixed inputs. No parameter has been retuned. Negative hopping has the same response. At zero hopping the response vanishes, whereas both punctured leading coefficients are strictly positive. The sterile part of the lepton odd channel has an exactly zero Casimir-mixing contribution; it has not been discarded from the probe or from the interacting matter vacuum. Every denominator in (25), (29), and (30) is strictly positive at the fixed inputs. Degenerate excited representation subspaces are treated by their orthogonal projections, so no choice of an eigenbasis at a degeneracy enters the result. There is no $g\downarrow0$, $u\downarrow0$, spatial continuum, or Lorentzian limit in this note.

The two physical consumers share the same zero-mark, Gauss-invariant interacting vacuum. Q1 can read a definite pair-induced change in magnetic susceptibility; Q2 can read this saturated feedback in the interacting mirror-wall gauge vacuum. This is distinct from gauge averaging an external Higgs response. The result does not identify $Q_a$ or its mark with an observed Higgs, transfer an external Wilson-stiffness coefficient into this dynamical response, select a weak-coupling phase, or construct the light chiral measure. Exactly three interacting chiral generations, electroweak and gauge matching, transferable flavor and proton protection, and a common Lorentzian gravitational vacuum remain open. The common-law completion count remains 0/4 first-principles derivations. No arithmetic assertion about RH is needed for this finite dynamical consequence.

:::

## References

1. *Omega Unification*, Chapter 7, [§7.3.4, "Mirror-wall site spectrum, total gaps, odd threshold and the 15-Weyl counterexample"](https://github.com/the-omega-institute/trureturing-books/blob/9cb78a256660f0bd80f0ea5c714223d8ff272743/books/omega-unification/en/ch07-chiral-three-generations.md#sec-ou-ch07-smg-fock-gap-and-wall-stability). Exact site spectrum, singleton energy, GUT Casimir, and the independent-magnetic strong-electric family. Its frozen square coefficient and strip-shell coefficient are not used as the mixed response here.
2. *Omega Unification*, Appendix A, ["Occupation blocks," "Excitation supports," "Counting the terms meeting a site," and "Total gaps for frozen links and strong electric fields"](https://github.com/the-omega-institute/trureturing-books/blob/9cb78a256660f0bd80f0ea5c714223d8ff272743/books/omega-unification/en/appendix-a-h16-odd-threshold.md). Source of the product-vacuum support method, here restated and checked with the additional bounded probe and explicit link factors.
3. *Omega Unification*, [Appendix H.3.1](https://github.com/the-omega-institute/trureturing-books/blob/9cb78a256660f0bd80f0ea5c714223d8ff272743/books/omega-unification/en/appendix-h-h16-euclidean-regulator.md#sec-ou-apph-h16-thermal) and [Appendix H.6.1–H.6.3](https://github.com/the-omega-institute/trureturing-books/blob/9cb78a256660f0bd80f0ea5c714223d8ff272743/books/omega-unification/en/appendix-h-h16-spectral-higgs.md). Physical Hilbert space, boundary Gauss action, ordinary trace, signed $P$, transpose, spin convention, and pair normalization. The tied coefficient in the regulator is replaced only by the already separately defined independent magnetic coefficient of reference 1, as required by (3).

