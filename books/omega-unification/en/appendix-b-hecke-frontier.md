# I.2 Hecke Special Values, Norm Descent, and the GRH Frontier

This section expands the Hecke special values used by [the theta lifts in Chapter 3](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1-1-rallis-bridge), separating finite-order characters that descend through the norm to Dirichlet GRH from characters requiring new zero control.

<a id="ou-aux-theta-mixed-gram"></a>

**How can one split-place coefficient determine orthogonality after lifting?** Fix the compact proof's data $D$, a tame twist $\vartheta$, and $1\le j\le m$. Put $O=D.\mathrm{auxPair}(\vartheta,j)$ and $L=D.\mathrm{auxLift}(\vartheta,j)$. This adjoint lift takes forms of principal level $g$ on $W_j$ to $O.\mathrm{FormV}$. Its restriction to the good forms is `goodLift`. Use the Petersson inner product on the source and the class sum at the identity embedding on the target, both conjugate-linear in their first argument. The lift is injective. A constant $A_j\ne0$, chosen before the twist, gives $\langle Lx,Ly\rangle$ as the sum of the terms $A_j\,O.\mathrm{gramFactor}\,D.\mathrm{rallisTerm}(\vartheta,j,W_j,x,y,\gamma)$ in the sense of `HasSum`. [Adjoint lift](lean:D5/S3/Zeros/GRH/New/Selmer/FitTwists.Data.auxLift) · [Mixed Rallis formula and injectivity](lean:D5/S3/Zeros/GRH/New/Exchange/CharacterLiftNorm.Data.auxLift_injective_and_hasSum_inner)

The following is a manual derivation (`ARGUED`). Take nonzero $x\in E_p,\ y\in E_s$, where $E_p=D.\mathrm{eigenPart}(W_j,p)$ is the simultaneous eigenspace. On the source, $\bar w\ne w$ and both $w,\bar w$ must avoid the original chosen places. On the target we also require $w\notin O.\mathrm{places}.\mathrm{conjClosure}$, so both places avoid the twist places of $\vartheta$. Write $r,n$ for the source and target ranks, $d=O.\mathrm{rankDiff}$ and $q=Nw$. Let $\nu_a,\nu_b$ be the `frobValue` of $O.a,O.b$ at ranks $r,n$, respectively. The polynomial of the lift at $w$ is given by the following formula. [Source eigencondition](lean:D5/S3/Zeros/GRH/New/Selmer/FitTwists.Data.isSphericalWith_of_mem_eigenPart) · [Spherical lift](lean:D5/S3/Zeros/GRH/New/Exchange/CharacterLiftNorm.Data.lifts_auxLift) · [Target polynomial definition](lean:D5/S3/Zeros/GRH/New/Rows/StackedDeterminants.AuxPair.Lifts)

$$
\begin{aligned}
H_{p,w}(T)&=\sum_{i=0}^{r}(-1)^i q^{\binom i2}p(w,i)T^i,\\
P_{p,w}(T)&=F_w(T)H_{p,w}(a_wT),\\
F_w(T)&=\prod_{\ell=0}^{d-1}(1-q^\ell\nu_a T),\qquad
a_w=q^d\nu_a/\nu_b .
\end{aligned}
$$

If the two systems differ here, let $k$ be the first differing index in $0\le i\le r$. Both character values at a uniformizer are nonzero and $q>1$, so $\nu_a,\nu_b,a_w$ are nonzero. Since $F_w(0)=1$, the coefficient of $T^k$ in $P_{p,w}-P_{s,w}$ is $(-1)^k q^{\binom k2}a_w^k(p(w,k)-s(w,k))\ne0$. Choose $X$ outside the roots of this difference. The target operator $H_w(X)$ has eigenvalues $P_{p,w}(X),P_{s,w}(X)$ on $Lx,Ly$. Its adjoint is $H_{\bar w}(\bar X)$, and the two operators commute. Thus $H_w(X)$ is normal and its distinct eigenvalues give $\langle Lx,Ly\rangle=0$. A difference confined to a twist place, or to sequence indices $i>r$, supplies no separation by this test. [Local coefficients](lean:D5/S3/Zeros/GRH/Lib/Weil/Unramified/SphericalHecke.heckePolyEval) · [Scalar action on the target](lean:D5/S3/Zeros/GRH/New/Rows/StackedDeterminants.AuxPair.heckePolyOnForms_eq_smul) · [Adjoint](lean:D5/S3/Zeros/GRH/New/Selmer/FitTwists.LevelPlaces.LevelForm.innerAt_heckePolyOnForms) · [Commutation](lean:D5/S3/Zeros/GRH/New/Selmer/FitTwists.AuxPair.heckePolyOnForms_comm)

Choose source-orthonormal eigenforms $e_i$ and put $G_{ik}=\langle Le_i,Le_k\rangle$. The admissible coefficients above partition the window into blocks with zero mixed entries between blocks. Choose an isometry sending each multiplicity-expanded zero coordinate to its own $e_i$. By [@thm-ou-ch03-imported-rh], each $\rho_i=1/2+i\gamma_i$ gives a unit coefficient $c_i=(\rho_i-1)/\rho_i$. With $C=\operatorname{diag}(c_i)$, the source squared norm is $\sum_i|z_i|^2$ and the lifted squared norm changes from $z^*Gz$ to $z^*C^*GCz$. This preserves every lifted norm exactly when $G_{ik}\ne0$ implies $c_i=c_k$. For two coordinates write $g=G_{12}$ and $u=\bar c_1c_2$. The change is $2\operatorname{Re}(\bar z_1z_2g(u-1))$. Equal amplitudes with aligned relative phase attain the largest absolute change $|g|\,|c_1-c_2|$ for unit source inputs. Here $|c_1-c_2|=|\gamma_1-\gamma_2|/(|\rho_1||\rho_2|)$. [Cayley action on zero coordinates](lean:D5/S3/Midline/Cayley/ZeroHilbertCayleyUnitarity.zeroCayleyOperator_apply)

To measure gain relative to the initial lifted energy, put $h=|g|/\sqrt{G_{11}G_{22}}<1$ by injectivity. The generalized eigenvalue equation $\det(C^*GC-\lambda G)=0$ becomes $(1-h^2)(1-\lambda)^2=h^2|u-1|^2\lambda$. With $t=h|u-1|/\sqrt{1-h^2}$, the largest norm ratio $\|LCz\|/\|Lz\|$ is $(\sqrt{4+t^2}+t)/2$ and the smallest is its reciprocal. For a prepared pair in the same block with different phases, a nonzero gain still requires a nonzero mixed Rallis value.

**Reading signed laps in an orthogonal lift pair.** In this model normalize two lifts separated at the split place. Assume coherent balanced registers at unitarily identified conjugate levels, reversible phase control, and two transported swaps whose signs have a conditional product law. Label the lift lines by the first conjugate zeros and orient their Cayley ratio as $e^{i\delta}$ with $\delta=4\arctan(1/(2\gamma_1))$. On the waist take $b=2\arctan((1+\sqrt2)\tan\varepsilon)$ and routes with legs $(\varepsilon+b/2,\varepsilon+b/2)$ and $(\varepsilon,b,\varepsilon)$, with right turns of the same sign on the latter. The routes have equal lengths and equal endpoint angles. Align the endpoints and close both by the same short arc. Use the ordered lap pairs $(14,-14)$ and $(-14,14)$ in the two swaps, with negative laps reversing the entire loop and each lap contributing twice its signed spin half-angle. If $\theta_A,\theta_B$ are the resulting exchange phases including differential registration, add $N\delta$ to both and $-127\delta$ to the first. Draw $N=0,\pm14,\pm15$ privately and independently of the errors and shared registration. Give $0$ mass $0.332588$, each of $\pm14$ mass $0.066563$, and each of $\pm15$ mass $0.267143$. The probability that the signs agree is within $2.5\times10^{-7}$ of $5/8+\cos(\theta_A-\theta_B-127\delta)/16$ before phase-command errors, conditional on the pre-draw phases. At $\tan\varepsilon=0.2631$ the reported binary laws have total variation distance greater than $0.03725$ with one-turn and two-turn per-lap spin errors bounded by $0.010$ and $0.011$ radians, respectively, differential registration at most $0.020$ radians per route, net phase-command error at most $0.0005$ radians per swap, and TV report error at most $0.003$ per route. Each register still has half its population on each lift line, and both real-part zero measures are $\delta_{1/2}$. [Waist transport](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport) · [First ordinate](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate) · [Derivation and numerical bounds](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7351641385)

**How much gain can the rows detect inside one Hecke block?** Changing the orthonormal pair within a block can change its mixed entry. To find the largest possible gain, compare the directions the lift stretches most and least. The pairings in the row volume formula let us compare these stretches by hand (`ARGUED`).

Fix an $m$-fold twist $\theta$ and take $\vartheta=\theta^j$ in the auxiliary lift above. Write $V_0=Y_0,\ V_1=W_j$. On $Y_0$ let $L_0$ be the first lift in row $j-1$ of the triangle, including the initial isometry. On $W_j$ take $L_1=L$. The row pairing is $N_0\langle L_0x,L_0y\rangle$ with $N_0=D.\mathrm{triangleOrder}(\mathrm{false},\theta,0)>0$. The auxiliary pairing is $\langle L_1x,L_1y\rangle$. The signatures satisfy the gap hypotheses, and both principal-level spaces are finite-dimensional. The two convergent sum formulas give a common Hecke element $p$ representing each pairing as $a_i\langle x,p_i y\rangle$, where $p_i$ is its action on that side. Here $a_0$ is the summation constant for the triangle row and $a_1=A_j\,O.\mathrm{gramFactor}$. [First-lift pairing](lean:D5/S3/Zeros/GRH/New/Exchange/TriangleArrows.Data.hasSum_inner_triLift) · [Common Rallis element](lean:D5/S3/Zeros/GRH/New/Trace/GoodFormTransfer.Data.exists_common_hecke_rallis) · [Choice of twists in the row volume formula](lean:D5/S3/Zeros/GRH/New/Rows/RowVolume.Data.volume_iota_eq_prod_liftVolume)

Fix a full source spherical eigensystem $\xi$ and put $X_i=\mathrm{goodForms}(V_i)\cap\mathrm{eigenPart}(V_i,\xi)$. On the finite union of systems occurring on either side, one Hecke element $e$ acts as the identity on the $\xi$-part and as zero on every other part. At split places $w,\bar w$ off the chosen source level, $T_{w,k}^*=T_{\bar w,k}$ and the operators commute. A normal operator distinguishing any two systems thus makes their eigenspaces orthogonal. These eigenspaces span the principal-level space, and the central idempotent cutting out the good forms preserves each one. Hence the action $P_i$ of $e$ on good forms is the orthogonal projector onto $X_i$. [Joint decomposition](lean:D5/S3/Zeros/GRH/New/Selmer/FitTwists.Data.iSup_eigenPart) · [Selection of one eigensystem](lean:D5/S3/Zeros/GRH/New/Selmer/FitTwists.Data.exists_hecke_proj_eigenPart) · [Source adjoints](lean:D5/S3/Zeros/GRH/Lib/Weil/Unramified/SphericalHecke.heckeSplit_adjoint) · [Source commutation](lean:D5/S3/Zeros/GRH/Lib/Weil/Unramified/SphericalHecke.heckeSplit_comm)

The off-level Hecke algebra preserves the good forms. Write $S_i=P_i p_i|_{X_i}$. Then $b=epe$ acts on the good forms as $S_i\oplus0$, even if $p_i$ takes vectors outside $X_i$. Label rigidity on both spaces lets us apply the good-form trace identity. Its value on $e$ gives a common block dimension $s$. Applying it to $b^n$ gives $\operatorname{tr}(S_0^n)=\operatorname{tr}(S_1^n)$ for $1\le n\le s$. Newton's identities now give equal characteristic polynomials. [Action on good forms](lean:D5/S3/Zeros/GRH/New/Selmer/FitTwists.Data.heckeOnGood) · [Trace identity on good forms](lean:D5/S3/Zeros/GRH/New/Trace/GoodFormTransfer.Data.trace_heckeOnGood_eq)

Suppose $s>0$. Let $G_i$ be the Gram operator of the corresponding pairing restricted to $X_i$. Both lifts are injective, so $G_i=a_iS_i$ is positive definite and $a_i\ne0$. Dividing by its positive trace gives $G_i/\operatorname{tr}G_i=S_i/\operatorname{tr}S_i$. Writing $\lambda_k$ for the eigenvalues of $G_i$ and $\bar\lambda$ for their mean, we obtain

$$
\begin{aligned}
\operatorname{Spec}\!\left(\frac{G_0}{\operatorname{tr}G_0}\right)
 &=\operatorname{Spec}\!\left(\frac{G_1}{\operatorname{tr}G_1}\right),\\
v_i=\frac{s\,\operatorname{tr}(G_i^2)}{(\operatorname{tr}G_i)^2}-1
 &=\frac{\sum_{k=1}^{s}(\lambda_k-\bar\lambda)^2}{s\bar\lambda^2}.
\end{aligned}
$$

The spectra include multiplicities. Thus $v_0=v_1$, and the common value vanishes exactly when the whole Gram block is scalar.

On the auxiliary side, symmetry forces some mixed entries to vanish. The group $H=\prod_{w\in M}\mathrm{GL}_r(k_w)$ over the chosen places $M$, with residue fields $k_w$, acts by $U=\mathrm{principalRep}$ on the source, preserving $X_1$ and the Petersson metric. Its target action $V=\mathrm{formAction}$ preserves the class sum at the identity embedding. Equivariance $L_1U_h=V_hL_1$ gives $U_h^*G_1U_h=G_1$. [Lift equivariance](lean:D5/S3/Zeros/GRH/New/Exchange/CharacterLiftNorm.Data.auxLift_principalRep) · [Source metric](lean:D5/S3/Zeros/GRH/Lib/Adelic/CuspForms/Petersson.Space.inner_formRep) · [Target metric](lean:D5/S3/Zeros/GRH/New/Selmer/FitTwists.AuxPair.innerAt_formAction) · [Eigenspace stability](lean:D5/S3/Zeros/GRH/New/Selmer/FitTwists.Data.principalRep_mem_eigenPart)

In the decomposition $X_1=\bigoplus_\sigma V_\sigma\otimes M_\sigma$ into irreducible $H$-types with their multiplicity spaces, Schur's lemma gives $G_1=\bigoplus_\sigma I_{V_\sigma}\otimes B_\sigma$ with $B_\sigma>0$. Mixed entries vanish across types. Within one type, a nonzero mixed entry between orthogonal source vectors requires a nonscalar $B_\sigma$. At multiplicity one all such entries vanish. If there is just one type, $v_1=0$ tests whether $B_\sigma$ is scalar. With several types, distinct scalars on them can give $v_1>0$. Rigidity allows at most one occurring primitive label per chosen place and leaves its multiplicity to be determined. [Auxiliary label rigidity](lean:D5/S3/Zeros/GRH/New/Trace/LabelRigidity.Data.hasRigidLabels_spaceW)

**Can the normalized Gram spectrum be compared within one good type?** Fix a good label tuple $c$ and let $E_c$ be its central projector. Each local Green character is irreducible, so $E_c$ selects every copy of one irreducible type for the chosen-level group. The off-level elements $e,p$ commute with $E_c$. Put $Q=eE_c$ for the orthogonal projector that selects the common window of eigensystem $\xi$ and type $c$ on each side. Apply the support argument of the good-form trace identity to this window. [Green irreducibility](https://github.com/the-omega-institute/trureturing/blob/ed60fa13238b4b4db0d86c99d73dbc9d99fe6ad8/D5/S3/Zeros/GRH/Lib/LocalGL/Shintani/LabelCharacters.lean#L475-L481)

Fix a primitive coordinate $w$ of $c$. Each $\xi$-block has at most one occurring primitive label at $w$. Replace $c_w$ by a primitive label absent on both sides, with the same local projector coefficients on matrices having reducible characteristic polynomial. The replacement tuple $c'$ acts by zero on the $e$-part on both sides. For $h=e$ or $h=(epe)^n$ with $n\ge1$, the traces of $hE_c$ and $h(E_c-E_{c'})$ agree because $h=he$. A surviving residue representative has irreducible characteristic polynomial at $w$. The off-level Hecke representatives are trivial there, and every element in the principal-level coset has the same residue matrix. Irreducible monic reduction thus supplies the support condition for the entire coset. Applying the trace comparison term by term gives equal traces of $hE_c$ on the two sides. [Replacement and trace comparison](https://github.com/the-omega-institute/trureturing/blob/ed60fa13238b4b4db0d86c99d73dbc9d99fe6ad8/D5/S3/Zeros/GRH/New/Trace/GoodFormTransfer.lean#L65-L103) · [Local label replacement](https://github.com/the-omega-institute/trureturing/blob/ed60fa13238b4b4db0d86c99d73dbc9d99fe6ad8/D5/S3/Zeros/GRH/New/Trace/BadShare.lean#L67-L82)

Taking $h=e$ gives equal window dimensions and therefore equal multiplicities after dividing by the common type dimension. For $n\ge1$, the trace of $(epe)^nE_c$ equals the trace of $(Qp|_{\operatorname{im}Q})^n$. On nonzero windows the positive Gram traces cancel the individual Rallis scalars, giving equal normalized spectra. At $j=m$ this compares row $m-1$ on $Y_0$ with the auxiliary twist $\theta^m$ on $W_m$. An occurring pair $(\xi,c)$ at the definite endpoint therefore occurs on the corresponding row side with equal multiplicity, for each positive-occurrence type separately. To evaluate an actual gain still requires power traces or lift readings on a specified window.

**When do finitely many Hecke readings identify one eigensystem?** Return to the full good-form space of $W_j$ before choosing an eigensystem. Fix a good label tuple $c$ with central projector $E_c$ onto the isotypic space $\tau_c\otimes M_c$, and put $\operatorname{tr}_c(X)=\operatorname{tr}(E_cX)/\dim\tau_c$. Prescribe eigenvalues $\alpha_x$ for a finite list of off-level spherical operators $T_x$. The sum of squared deviations $B_F=\sum_x(T_x-\alpha_x I)^*(T_x-\alpha_x I)$ is positive semidefinite. A vector lies in its kernel exactly when it passes every reading. The adjoints come from the conjugate places, so a finite-support Hecke element still represents $B_F$.

Take a real polynomial $R$ with $R(0)=1$ and check two exact traces
$$
\begin{aligned}
\operatorname{tr}_c((B_F R(B_F))^*B_F R(B_F))&=0,\\
\operatorname{tr}_c(R(B_F))&=1.
\end{aligned}
$$
The first identity forces $B_F R(B_F)$ to vanish on the type. Thus $P=E_cR(B_F)$ is the orthogonal projector onto $\ker B_F\cap\operatorname{im}E_c$. The second identity gives exactly one copy of $\tau_c$ in the kernel. Every remaining spherical operator commutes with $B_F$ and the chosen-level group, so it acts by a scalar on that single irreducible copy. The finite readings therefore identify the full eigensystem within the specified type, and its remaining eigenvalues are $\operatorname{tr}_c(PT_y)$. The Gram compression is scalar at multiplicity one, with $\operatorname{tr}_c(PL_1^*L_1)$ giving the absolute squared norm gain of the auxiliary lift.

If the first identity holds and $\operatorname{tr}_c(P)>1$, identification needs scalarity of the remaining operators on the window or a multiplicity lower bound for one full eigensystem that equals the window multiplicity. For example, take two multiplicity directions, with scalar operators for every tested spherical generator and Gram matrix $\operatorname{diag}(1,3)$. The first two Gram power traces on the window are $4,10$. Giving one untested generator and its conjugate-place adjoint the matrix $\operatorname{diag}(0,1)$ splits the window into two eigensystems while preserving the recorded readings. An arithmetic instance requires checking the two trace identities at a specified level and good label tuple, then evaluating a Gram trace from the corresponding lift kernel.

**Which chosen-level types occur on the definite identity class?** Fix admissible data and take the standard Hermitian lattice at the definite endpoint $W_m$. Put $N=N_1$ with $N$ even, let $r$ be the rank, and let $W$ be the full coefficient representation at infinity. The quadratic base is $\mathbb Q(\sqrt{-d})$ for an odd prime $d>3$ coprime to $N$. The CM field has exactly the roots of unity $\mu_N$. A root whose order is divisible by $d$, together with $\zeta_N$, would give a primitive root of order $Nd$, of degree greater than $[E:\mathbb Q]=2\varphi(N)$. The cyclotomic embedding already confines the orders to divisors of $Nd$. A nonzero entry of an integral unitary matrix has absolute values at most one at all complex embeddings and nonzero integral norm, so every absolute value is one. Each column therefore has one root-of-unity entry. The rational stabilizer of the identity class at maximal integral level $K_0$ is $S=\mu_N^r\rtimes S_r$. In the principal-level fiber $S\backslash H$, the stabilizer of the identity point under $H=K_0/K$ is the faithful residue image of $S$, since the chosen residue fields have size $q=g_i\equiv1\pmod N$. Its orbit has coefficient representation induced from $W|_S$ to the chosen-level group. [Cyclotomic field and level](https://github.com/the-omega-institute/trureturing/blob/ed60fa13238b4b4db0d86c99d73dbc9d99fe6ad8/D5/S3/Zeros/GRH/New/Data/Different.lean#L192-L195) · [Class-function model](https://github.com/the-omega-institute/trureturing/blob/ed60fa13238b4b4db0d86c99d73dbc9d99fe6ad8/D5/S3/Zeros/GRH/Lib/Adelic/CuspForms/AlgebraicForms.lean#L103-L114)

A good tuple $c$ has a primitive local label of degree $r$ at some chosen place. There Green's character can be nonzero only when the characteristic polynomial is a power of one irreducible polynomial. The scale assumptions give $q>r$. Each stabilizer cycle therefore gives a separable factor $X^\ell-z$ with $z\in\mu_N$. Thus the cycle lengths all coincide and divide $r$, which is a power of three. The residue congruences give $3N\mid q-1$. If $\ell>1$, then $z$ is a cube and the cycle factor is reducible. Only scalars contribute to the character pairing on the stabilizer. On $z I$, the coefficient representation has an exponent at each infinite place given by its row-weight sum. The exponents agree modulo $N$ and the product of the chosen embeddings of $z$ is one. The resulting scalar action on $W$ is trivial. [Admissible data](https://github.com/the-omega-institute/trureturing/blob/ed60fa13238b4b4db0d86c99d73dbc9d99fe6ad8/D5/S3/Zeros/GRH/New/Data/AdmissibleData.lean#L39-L59) · [Green support](https://github.com/the-omega-institute/trureturing/blob/ed60fa13238b4b4db0d86c99d73dbc9d99fe6ad8/D5/S3/Zeros/GRH/Lib/LocalGL/Green/CuspidalSupport.lean#L37-L42) · [Row weights](https://github.com/the-omega-institute/trureturing/blob/ed60fa13238b4b4db0d86c99d73dbc9d99fe6ad8/D5/S3/Zeros/GRH/New/Seesaw/IndexTypes.lean#L286-L299)
When $\tau_c$ acts trivially on the diagonal $\mu_N I$, Frobenius reciprocity gives the identity-orbit contribution $\operatorname{mult}_{\rm id}(\tau_c)=\dim W\,\dim\tau_c/(N^{r-1}r!)$. Every other scalar character sums to zero. At each place over $g_0$ choose a primitive label that acts on $\zeta_N I$ by $e^{2\pi i/N}$. At each place over $g_1$ choose its inverse scalar. The two families have the same number of places, giving the trivial total scalar. Use the fixed faithful Green character for the primitive labels. Prescribe a unit exponent modulo $N$, then choose the exponent coprime to $q^r-1$ by the Chinese remainder theorem. Inverting the prescribed scalar at each fixed place gives a second tuple of positive multiplicity. Simultaneous decomposition puts each type in at least one full spherical eigensystem. Label rigidity excludes any full eigensystem containing both labels. A specific eigensystem and its gain still require evaluated Hecke readings and lift traces. [Green parameters](https://github.com/the-omega-institute/trureturing/blob/ed60fa13238b4b4db0d86c99d73dbc9d99fe6ad8/D5/S3/Zeros/GRH/Lib/LocalGL/Green/FrobeniusOrbits.lean#L37-L77) · [Two families of places](https://github.com/the-omega-institute/trureturing/blob/ed60fa13238b4b4db0d86c99d73dbc9d99fe6ad8/D5/S3/Zeros/GRH/New/Data/ChosenPlaceLevels.lean#L31-L38) · [Label rigidity](https://github.com/the-omega-institute/trureturing/blob/ed60fa13238b4b4db0d86c99d73dbc9d99fe6ad8/D5/S3/Zeros/GRH/New/Trace/LabelRigidity.lean#L41-L52) · [Simultaneous decomposition](https://github.com/the-omega-institute/trureturing/blob/ed60fa13238b4b4db0d86c99d73dbc9d99fe6ad8/D5/S3/Zeros/GRH/New/Selmer/FitTwists.lean#L174-L211)

**Can one split-place Hecke coefficient separate these types?** Let $c_+$ be the first tuple and $c_-$ its inverse choice. Fix any finite set of excluded places containing the chosen and auxiliary twist places and their conjugates. At one chosen place $w_0$ over $g_0$ prescribe $\alpha\equiv\zeta_N$, and prescribe $\alpha\equiv1$ at every other excluded place. The Chinese remainder theorem gives a residue class $a$ of units modulo the product of these primes. The classical prime ideal theorem for ray classes gives positive density to primes in the ray class of $(a)$ (literature result, not formalized in this book). Primes of absolute residue degree greater than one have density zero, so take an unramified prime $w=(\alpha)$ of degree one in this class. The ray equivalence permits the generator $\alpha$ with the stated residues. In particular $w\ne\bar w$.

Put $z=\alpha/\bar\alpha$ and let $b$ be the split scalar adele with $\varpi_w I$ at $w$, its conjugate inverse at $\bar w$, and identity elsewhere. Then $zI=bk$ for a central $k\in K_0$. Its chosen reductions are $\zeta_N I$ at $w_0$ and the identity elsewhere. The top Hecke operator $T_{w,r}$ acts on spherical vectors by translation by $b$, since its double coset has one right coset. On algebraic forms, rational left equivariance gives $f(gb)=f(zIgk^{-1})$. Write $\chi_\infty(z)$ for the scalar of $zI$ in the common coefficient representation $W$. Right translation by $k^{-1}$ acts on each of these two types by the inverse of its chosen scalar character. Thus
$$
T_{w,r}|_{c_\pm}=\chi_\infty(z)\zeta_N^{\mp1} I,\qquad
\frac{\lambda_+}{\lambda_-}=\zeta_N^{-2}\ne1 .
$$
Here $\lambda_\pm$ are the two eigenvalues. Their common unit factor is $\chi_\infty(z)=\prod_\tau\overline{\Phi_\tau(z)}^{\nu_\tau}$, with $\nu_\tau$ the row-weight sum at $\tau$. The separation applies at a place outside any such finite excluded set. A numerical place and eigenvalue require a concrete choice of the arithmetic data. [Split Hecke normalization](https://github.com/the-omega-institute/trureturing/blob/de12310548effea808b5e987554faf4e90747a1c/D5/S3/Zeros/GRH/Lib/Weil/Unramified/SphericalHecke.lean#L38-L45) · [Algebraic-form right translation](https://github.com/the-omega-institute/trureturing/blob/de12310548effea808b5e987554faf4e90747a1c/D5/S3/Zeros/GRH/Lib/Adelic/CuspForms/AlgebraicForms.lean#L103-L114)

Choose an actual unit eigenform $x_\pm$ in each type and apply the fixed auxiliary lift at $W_m$. The chosen place is admissible there because the exclusions include the twist places. The two source Hecke polynomials differ in the top coefficient. The common factor and nonzero rescaling in the lift formula preserve this difference, so the mixed Gram entry is exactly $\langle Lx_+,Lx_-\rangle=0$. Both diagonal entries are positive by injectivity. An isometric preparation assigning two actual zero coordinates to $x_+,x_-$ gives a diagonal unitary Cayley clock, which preserves the lifted norm on this two-dimensional window. The individual diagonal entries still determine its Gram trace. See the [central-character projectors](appendix-b-hecke-central-characters.md) for the extension to the full chosen-level center.

For $s\ge2$, let $0<\alpha\le\beta$ be the extreme eigenvalues of the whole Gram block. The condition number $\beta/\alpha$ is the same on both sides. Compression to any source-orthonormal pair gives a matrix $M$ with eigenvalues $\alpha\le\mu\le\nu\le\beta$. Since $M_{11}M_{22}\le(\mu+\nu)^2/4$ and $h^2=1-\mu\nu/(M_{11}M_{22})$, we get $h\le(\nu-\mu)/(\nu+\mu)\le(\beta-\alpha)/(\beta+\alpha)$. The normalized sum and difference of orthonormal extreme eigenvectors attain equality. For fixed phase chord $\delta=|c_1-c_2|$, the largest parameter over these preparations is therefore $t_{\max}=\delta(\beta-\alpha)/(2\sqrt{\alpha\beta})$. For pairs confined to one isotypic component of dimension at least two, use that component's own extreme eigenvalues.

For a finite matrix example, take $e=\operatorname{diag}(1,1,0)$ on two copies of a three-dimensional space. Give $p$ diagonal $(4,1,2)$ and entries $p_{13}=p_{31}=1$, with all other entries zero. The image of the first coordinate vector under $p$ lies outside the block. The compression $epe$ has block matrix $\operatorname{diag}(4,1)$. Scale the two compressions by $2,3$ respectively. Both normalized spectra are $\{1/5,4/5\}$, with $v_i=9/25$. The coordinate pair gives $h=0$, while its normalized sum and difference give $h=3/5$. Assign antipodal unit phases in this example. Then $\delta=2$, $t_{\max}=3/2$, and the largest norm ratio is $2$.

To test the spectrum of an arithmetic block, one needs an occurring $\xi$ and the corresponding row-side power traces. A preparation confined to one type also requires its occurrence and multiplicity. For a specified pair of actual zeros, an isometric preparation identifies the two forms whose Gram entries give the actual gain directly. The height argument uses row volumes, and the one-sided Landau argument still needs a prime-remainder bound and a twist exposing the target pole. [Pole and sign conditions](appendix-b.md#sec-ou-appb-twist-noncancellation)

**Can identical integer readings conceal different continuous delays?** Take the same auxiliary adjoint theta lift with $r\ge17$, a nonzero coefficient space, an admissible tame twist and two split factors, with faithful reduction of $S$ in the second. The first factor acts freely on the identity coset. Averaging its orthonormal translates over a point stabilizer embeds the permutation space on projective points in their span. The action is transitive on distinct ordered pairs, so the lifted Gram form has a constant diagonal and a constant off-diagonal and restricts to $\kappa I$, $\kappa>0$, on the zero-sum subspace. The differences of point vectors at $[u_j]$ and $[u_j+u_{j+1}]$, for seventeen cyclic coordinate vectors $u_j$, give seventeen orthogonal directions of equal norm. Cycling them gives a unitary $U$ with Fourier eigenphases $2\pi k/17$.

Set $L=\log 2$ and $h=2^{-24}$. Under [@thm-ou-ch03-imported-rh], let $m(t)$ be the mean of $\cos(t\gamma)$ over both signs of the zeta ordinates, with multiplicity and weights proportional to $h\,\operatorname{sinc}^2(h\gamma/2)$, where $\operatorname{sinc}(x)=\sin(x)/x$. The samples at $t=nL$ for $n=0,1,2,3,4,5,6,10,8$ exhaust the residues up to sign. Inverse Fourier summation on the seventeen-cycle gives positive eigenline weights for those nine moments. Use a fixed calibration $p(t)=\beta+v(1-m(t))$ with $v>0$, and compare $p(L)$ with the mean at $L-h$ and $L+h$. Dividing the difference by $v$ gives a contrast between $0.03219$ and $0.03222$ for the full spectrum and for $|\gamma|\le 2^{57}$ with renormalized weights.

Apply the same calibration to the cyclic clock. Take $e^{iLA}=U$, keep the fixed line at zero frequency and allow shifts by $2\pi j_k/L$ with integer $j_k$. These shifts preserve all nine fitted readings. With opposite generator frequencies on paired lines, the pair at phases $\pm\phi_k$ with combined weight $w_k$ contributes $w_k\cos\phi_k[\cos(h(\phi_k+2\pi j_k)/L)-1]$ to the normalized contrast, where $\phi_k=2\pi k/17$. The principal logarithm gives a contrast of magnitude below $10^{-12}$. The first budget $\max_k|j_k|$ whose maximum meets or exceeds the arithmetic contrast is $823{,}860$ for the full spectrum and lies in $(823{,}000,825{,}000]$ for the truncated spectrum. This comparison uses a single scalar contrast of the three delays. [Derivation and rational interval check](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7291038471)

In the circular-arc model, whether an endpoint determines a reading depends on how the lifted state is prepared and what the observer measures. If $\pi$ records an endpoint or a Hopf direction, a transported reading $f(Ux)$ is determined by $\pi(x)$ exactly when it is constant on each fiber of $\pi$. A direct orthogonal arc and a route with two orthogonal steps can share an endpoint while a fixed direction distinguishes the transported frames. For an orthogonal memory projector $P$ on the lift target, the normalized reading is $z^*Kz/(z^*Gz)$, where $K_{ik}=\langle Le_i,PLe_k\rangle$. When $C^*GC=G$, the clock preserves this reading for every nonzero input exactly when $C^*KC=K$. [One probe on the two orthogonal routes](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-octant-orthogonal-routes)

The dyadic Gaussian lattice $\mathbb Z_2[i]^3$ gives a worked endpoint reading with a minimum gate count (`MODEL`). Let $\varpi=1+i$. Integral unitary frames are free, and the counted gate $A$ sends the first two coordinates to $(z_1+z_2,z_1-z_2)/\varpi$ and fixes the third. Let $T$ swap the last two coordinates. The $(1,1)$ entry of $g=ATATATA$ is $(-3-2i)/4$, so it takes $\varpi^4$ to make that entry integral and at least four uses of $A$ to realize $g$. The four written factors in $A^4=\operatorname{diag}(-1,-1,1)$ reduce to an integral frame. Identify matrices that differ by an integral frame on the left. The row test modulo $\varpi^2$ gives six choices at depth one. Each class at depth one, two, or three has four upward neighbors, and each upward neighbor has a unique descending neighbor. This gives $6\cdot4^3=384$ classes at depth four, each with minimum cost four.

Use the reference lattice pullback splitting and the additive character $r\mapsto e^{2\pi i r}$ on dyadic rationals. Let $s_+,s_-$ be the normalized equal sums of two cosets with third coordinate $(1+i)/2$ and first two coordinates $(1/2,i/2),(i/2,1/2)$ or $(1/2,1/2),(i/2,i/2)$, respectively. Additionally assign these states the Cayley phases of the positive and negative ordinates, respectively, of an actual conjugate pair of zeros. Fix the source form and archimedean data. On the span generated by the lattice states under the counted gate $A$ and the integral unitary frames, assume the lift intertwines these actions with unitary target operators. Assume also that the Gram form is equal to $N$ times the standard inner product on the span of the packets and their coordinate permutations, with $N>0$. Project onto the lift of $p=(s_++s_-)/\sqrt2$. Pairing the lattice cosets gives normalized intensities $1/8,0$ for the two states after $g$. Identify the Bloch sphere with the endpoint directions in a fixed frame, with $X$ the weight difference for $s_+,s_-$ and $Z$ the weight difference for $p$ and its orthogonal state. The fixed memory reading is $(1+Z)/2$ and the reading after $g$ is $(1+X)/16$. Moving from $(1,0,0)$ to either $(0,\pm1,0)$ on the equator leaves the fixed memory reading at $1/2$ and lowers the reading after $g$ from $1/8$ to $1/16$. Both azimuthal turns give the same readings. [Lattice coset count and reading calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7266847894)

Evaluating the preceding lattice lift norm via [@thm-ou-ch03-rallis-bridge] requires compatible automorphic data. The common factor $N$ cancels in the normalized readings. With absolute calibration, the sum of complementary projection masses recovers $N$ and separates the compact period from the split products for sixteen restricted characters. See [the absolute norm of a marked Gaussian packet](appendix-b.md#sec-ou-appb-theta-chain-volume). For a separate model of coherent control, take a calibrated pair of orthonormal lifted packets $s_\pm$ and mark the plane with basis $p=(s_++s_-)/\sqrt2$ and $t=(s_+-s_-)/\sqrt2$. Assume the packet swap is a unitary translation $Z$, the controlled gate is a unitary translation $V$ with $V^{-1}$ available, and the compression of $V$ to the marked plane is the projection onto $s_-$. Evaluating the common squared lift norm by [@thm-ou-ch03-rallis-bridge] still requires compatible automorphic data. Take the synthetic ordinate $\gamma=1000$ and use the Cayley transform of [@thm-ou-ch03-fejer-gap] to set $x+iy=1-1/(1/2+i\gamma)$. Test $CD$ on the three states $(x,ya)$ for $a\in\{1,\omega,i\}$, where $\omega=(-3-4i)/5$, $D=\operatorname{diag}(1,\omega)$, and $C=xI+iyX$ with $X$ exchanging $p,t$.

Prepare coherent flags for the translations $I,Z,V$ and apply $I,Z,V^{-1}$ on the respective measurement outcomes. For depth probability $b^2$ and internal phase $v$, use amplitudes $(a/\sqrt2,a/\sqrt2,-ib)$ with $a=\sqrt{1-b^2}$. Mix the first two flags with rows $((1+v)/2,(1-v)/2)$ and its reversal, and call the resulting rows $F_1,F_2,F_3$. Keep the sum of the first two rows fixed. For $d=(F_1-F_2)/\sqrt2$, take the two output rows $d^{\prime}=cd+sF_3$ and $F_3^{\prime}=-sd+cF_3$, where $s=2xy/(ab)$ and $c=\sqrt{1-s^2}>0$. Keep every outcome and read the marked density block together with the total probability outside the plane. Change the preparation probability of $V$ from $y$ to $(\sqrt5/2)y$ and the internal azimuthal phase from $\omega$ to $\omega e^{-i(2\sqrt5-2)y/5}$. In this example, the maximum trace distance across the three states, multiplied by $\gamma^2$, falls from about $4.00440$ to $3.95734$. The tuned probability outside the plane, multiplied by $\gamma^2$, ranges from about $2.00162$ to $2.00803$. [Flag mixing, error lower bound, and independent calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7270103474)

**The boundary between Hecke special values and Hecke GRH.** [@thm-ou-ch03-rallis-bridge] supplies the lift inner-product mechanism; [`LValueData.inner_trivialLift_self_eq_L`](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Exchange/CharacterLiftNorm.lean#L191) in the same compact-edition module applies it to a lift from $U(1)$. The following is the concrete interface in that external source (`EXT-LEAN`), without an additional theorem-box badge. The target has rank $2k$, with $k>1$; the [data definition](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Exchange/AlgebraicPartDefs.lean#L91) requires $\mu$ to have weight $-(a_\tau+k)$ at each infinite place $\tau$, where $a_\tau=\operatorname{jetDeg}(\tau)\ge0$, with finite ramification confined to the specified places. Let $\Xi$ be the library's lift normalized by the level index, $h_X$ the hook factor, $d_X$ the weight representation's dimension, and $M_X,Q_X$ the index sets of chosen and twist places. Then

$$
\begin{aligned}
\langle\Xi,\Xi\rangle&=C_X A_Xh_Xd_X L^S(k,\mu^{-1})B_X^{2k-1},\\
A_X&=\prod_{i\in M_X}(Nw_i-1),\\
B_X&=\prod_{i\in Q_X}Nw_i,\qquad C_X\ne0.
\end{aligned}
$$

$C_X$ retains the source's quotient volumes and Euler-product normalization; $L^S$ omits the Euler factors at the specified places and their conjugates, and its underlying Hecke character is $x\mapsto\mu(x/\bar x)^{-1}$. The integer $k$ uses the library's unitary normalization. In particular, a constant source form $1$ does not make the kernel character $\mu$ trivial; a finite-order auxiliary twist also leaves its nonzero archimedean weights intact.

Finite-order characters themselves expose a different boundary. The following is a manual derivation (`ARGUED`). Let $E$ be a CM field of degree $2g$ and $\psi$ any finite-order Hecke character. At each complex infinite place, $\mathbb C^\times$ is connected, so its continuous finite image is trivial. Thus

$$
L_\infty(s,\psi)=\Gamma_{\mathbb C}(s)^g,\qquad
\Gamma_{\mathbb C}(s)=2(2\pi)^{-s}\Gamma(s).
$$

An integer $j$ is critical in Deligne's sense only when both $L_\infty(s,\psi)$ and the dual factor $L_\infty(1-s,\psi^{-1})$ have no pole at $s=j$. Since $\Gamma$ has poles precisely at the nonpositive integers, these conditions require $j\ge1$ and $j\le0$, respectively. No integer satisfies both. Finite-order CM Hecke characters have no critical integers; increasing the finite conductor, multiplying by a finite-order character, or removing finitely many Euler factors leaves this archimedean obstruction intact. This allows $L(j,\psi)$ to be nonzero by an absolutely convergent Euler product for integers $j>1$, and does not refute its GRH.

**Imaginary-quadratic cases already covered by Dirichlet GRH.** Norm pullback gives a class of Hecke $L$-functions that factor into two Dirichlet factors. [`QuadField.eulerProd_one_eq_zeta_mul`](lean:D5/S3/Zeros/GRH/Lib/CM/Genus/QuadraticZeta.QuadField.eulerProd_one_eq_zeta_mul) already supplies the untwisted step: for a prime $d\equiv7\pmod8$, $K=\mathbb Q(\sqrt{-d})$, and real $\sigma>1$, the library's $\operatorname{eulerProd}(1,\sigma)=\zeta(\sigma)L(\sigma,\chi_d)$, where $\chi_d(n)=(n/d)$. The general formula below is a manual derivation (`ARGUED`). Let $K$ be any imaginary-quadratic field with discriminant $D_K$ and primitive quadratic character $\eta=\chi_K$. Regard a primitive Dirichlet character $\chi$ as a finite-order idele class character and put $\theta=\chi\circ N_{K/\mathbb Q}$. Then

$$
L_K(s,\theta)=L(s,\chi)L\bigl(s,(\chi\eta)^{\mathrm{prim}}\bigr).
$$

Here $(\chi\eta)^{\mathrm{prim}}$ is the primitive character inducing the product, and each function retains its primitive Euler factors. Class field theory identifies norm pullback with restriction of Galois characters. The index-two permutation representation splits into symmetric and antisymmetric lines $1\oplus\eta$, giving $\operatorname{Ind}_{G_K}^{G_{\mathbb Q}}\theta\simeq\chi\oplus\chi\eta$, where $G_F=\operatorname{Gal}(\overline{\mathbb Q}/F)$ and the same notation denotes a character and its Galois counterpart. Artin $L$-functions are invariant under induction (Milne, [Class Field Theory](https://www.jmilne.org/math/CourseNotes/CFT.pdf), VIII §10). At each prime, the Frobenius determinant on inertia invariants multiplies under direct sums, retaining ramified factors. Euler products give the identity for $\operatorname{Re}s>1$; meromorphic continuation extends it throughout the plane.

Primitive reduction is essential. If $\chi=\eta$, then $\theta=1$ and $(\chi\eta)^{\mathrm{prim}}=1$, yielding $\zeta_K(s)=\zeta(s)L(s,\eta)$. Using the principal character modulo $|D_K|$ instead would introduce the spurious factor $\prod_{p\mid D_K}(1-p^{-s})$. In $0<\operatorname{Re}s<1$, both factors are holomorphic and zero multiplicities add. Thus the Dirichlet GRH cited in this chapter covers these norm-pullback $L$-functions, including $\zeta_K$ for every imaginary-quadratic field; this critical-strip consequence remains a manual deduction.

For a finite-order Hecke character $\psi$ of $K$, the norm-pullback condition is exactly $\psi^\tau=\psi$, where $\tau$ is the nontrivial automorphism of $K/\mathbb Q$. One direction follows from $N(\tau x)=N(x)$. Conversely, in Galois notation complex conjugation $c$ has order $2$ and lies outside $G_K$, so $G_{\mathbb Q}=G_K\rtimes\langle c\rangle$. Invariance lets $\psi$ extend to a continuous finite-order $G_{\mathbb Q}$-character by setting $\chi(c)=1$. Kronecker–Weber identifies it with a primitive Dirichlet character; class field theory then identifies restriction with norm pullback. The two extensions differ by $\eta$.

Characters failing conjugation invariance give the new boundary. If $\psi^\tau\ne\psi$, the induced representation restricts to two distinct $G_K$-character lines exchanged by $\tau$. It therefore has no $G_{\mathbb Q}$-invariant one-dimensional subspace and is an irreducible representation of dihedral type, so the displayed decomposition into two Dirichlet-character lines does not apply. These Hecke/Artin cases still need critical-strip zero control; neither special-value nonvanishing nor the quadratic $\zeta_K$ case supplies it, and neither implies simplicity of zeros.

Consequently, replacing the character of nonzero weight in the lift formula directly by finite-order $\psi$ does not preserve its hypotheses. Approaching a finite-order character through special values of varying-weight characters would additionally require proofs controlling limits, periods, and denominators. The existing special-value and volume mechanism serves the Dirichlet-GRH endgame of the roughly $76\,000$-line compact proof; it supplies no general Hecke critical-strip zero control, no self-adjoint operator with the Riemann zeros as its spectrum, and no independent human-readable RH proof on its own. General Dedekind, Hecke, and Artin GRH and simplicity of zeros each require further arguments. [The cyclic class-field reduction](appendix-i-cyclic-hecke-cutouts.md#sec-ou-appb-cyclic-cutout) explains how the finite-order Hecke and Dedekind frontiers are coupled and why the abelian-over-$\mathbb Q$ case is already covered.

## The Second Moment of Quadratic Twists at a Fixed Scale {#sec-ou-appb-twist-mollified-moment}

Choosing an auxiliary prime requires avoiding twists with a zero in the target region. With a primitive Dirichlet character fixed, a second moment on each dyadic block measures how far the mollified $L$-values depart from $1$. This controls the number of primes whose twists have zeros in a smaller disk. [Auxiliary quadratic twists](appendix-b.md#sec-ou-appb-twist-noncancellation)

::: {.theorem #thm-ou-appb-twist-mollified-moment title="Normalized Second Moment of Quadratic Twists" lean="D5/S3/Zeros/GRH/Lib/Analytic/QuadraticTwist/MollifiedMoment.sum_sq_mollified_quadTwist_div_le"}
Let $f\ge1$ and let $\psi$ be a primitive complex Dirichlet character modulo $f$. Take $j\in\{0,1\}$ with $\psi(-1)=-(-1)^j$, $0<a\le1/8$, and a compact set $K\subseteq\{\operatorname{Re}s\ge 1/2+a\}$. For each integer $X\ge2$, let $\mathcal D_X$ consist of the primes $X<d\le2X$ with $d\equiv7\bmod8$ and $(d,f)=1$, and set $\chi_d(n)=(n/d)$. The mollifier has length $U=\lfloor X^{a/3}\rfloor$ and is given by

$$
M_d(s)=\sum_{m=1}^{U}\mu(m)(\psi\chi_d)(m)m^{-s}.
$$

There is a $C>0$ such that for all these $X$ and every $s\in K$,

$$
\frac1X\sum_{d\in\mathcal D_X}
  \lvert L(s,\psi\chi_d)M_d(s)-1\rvert^2
  \le C X^{-a^2/2}.
$$
:::

::: proof
Split the theta–Mellin integral at $1/\sqrt{2fX}$, and truncate the retained Gaussian series at $\lfloor X^{1/2+a/16}\rfloor$. Multiply by $M_d$ and group terms by the product of the indices. Möbius cancellation handles the low indices. At the higher indices, estimate the square and twice-square resonances and the remaining terms separately. Combine these contributions with the below-cutoff and Gaussian truncation errors, then normalize using the uniform positive lower bound for the modulus of the Gaussian Mellin factor on $K$. The full proof is checked by the Lean kernel.
:::

**Counting bad primes in a disk from the pointwise moment (written derivation).** Take $\overline B(c,R)\subseteq\{\operatorname{Re}s\ge1/2+a\}$ and $0<r<R$, and apply the moment bound on the outer circle. Write $F_d(s)=L(s,\psi\chi_d)M_d(s)-1$. The twists are nonprincipal, so $F_d$ is holomorphic in a neighborhood of the closed disk. For each prime with an $L$-zero in the inner disk $\overline B(c,r)$ choose one such zero $w_d$. Then $F_d(w_d)^2=1$. Following AlyciaBHZ's derivation, apply the Cauchy integral formula to $F_d^2$. On the outer circle $\lvert z-w_d\rvert\ge R-r$, so $\lvert F_d(w_d)\rvert^2\le \frac{R}{2\pi(R-r)}\int_0^{2\pi}\lvert F_d(c+Re^{it})\rvert^2\,dt$. Sum over the chosen primes and apply [@thm-ou-appb-twist-mollified-moment] to the compact outer circle to obtain

$$
\#\{d\in\mathcal D_X : L(\cdot,\psi\chi_d)
       \text{ has a zero in }\overline B(c,r)\}
\le \frac{R}{R-r}\,C X^{1-a^2/2}.
$$

Each prime contributes at most once. The constant can depend on the fixed character, disk, and $a$. Applying the disk argument to general Hecke characters requires a second-moment bound for the corresponding family.

## A Dihedral Cubic-Field Example {#sec-ou-appb-cubic-hecke}

A concrete number field tests the boundary of norm descent. The following is a manual derivation (`ARGUED`), using Artin induction for $L$ functions from Milne's [Class Field Theory, VIII §10](https://www.jmilne.org/math/CourseNotes/CFT.pdf). Take $f(x)=x^3-x-1$, let $\alpha$ be its real root, and put $F=\mathbb Q(\alpha)$. The only possible rational roots are $\pm1$, neither of which is a root; hence $f$ is irreducible. Its discriminant is

$$
\operatorname{disc}(f)=-4(-1)^3-27(-1)^2=-23.
$$

Square-freeness forces the integer-ring index to be $1$, so $\mathcal O_F=\mathbb Z[\alpha]$. The splitting field $H$ has group $S_3$: irreducibility gives transitivity, and the nonsquare discriminant excludes $A_3$. Its quadratic subfield is $K=\mathbb Q(\sqrt{-23})$; $H/K$ is cyclic of degree $3$.

The only possible ramified finite prime is $23$. Modulo $23$, $f=(x-3)(x-10)^2$, and $23\nmid6$, so inertia in the splitting field is generated by a transposition. Its intersection with $A_3=\operatorname{Gal}(H/K)$ is trivial, making $H/K$ unramified at finite places; $K$ has only complex infinite places. A reduced positive definite primitive binary quadratic form has $a\le\sqrt{23/3}<3$. Enumeration gives exactly $(1,1,6),(2,1,3),(2,-1,3)$, so $h_K=3$. Class field theory therefore identifies $H$ as the Hilbert class field of $K$. Choose any nontrivial class character $\psi$, of order three. Conjugation inverts ideal classes, hence $\psi^c=\psi^{-1}\ne\psi$. By the descent criterion above, it is not a norm pullback of a Dirichlet character.

**Cubic-field, Hecke, and Artin descriptions.** The permutation representation of $S_3$ on the three roots splits into the trivial line and the two-dimensional standard representation $\rho$, with $\rho=\operatorname{Ind}_{G_K}^{G_{\mathbb Q}}\psi$. Both two-dimensional representations have traces $2,0,-1$ on the identity, transpositions, and three-cycles, proving this identification. Artin factorization and induction invariance give

$$
\zeta_F(s)=\zeta(s)L(s,\rho)
          =\zeta(s)L_K(s,\psi).
$$

Compare Euler products first for $\operatorname{Re}s>1$, then extend by meromorphic continuation; Hecke theory makes $L_K(s,\psi)$ entire because $\psi$ is nontrivial. For the unramified local factors, put $t=p^{-s}$:

| Irreducible factor degrees of $f$ modulo $p\ne23$ | Frobenius type | $L_p(s,\rho)=\zeta_{F,p}/\zeta_p$ |
| --- | --- | --- |
| $1+1+1$ | Identity | $(1-t)^{-2}$ |
| $1+2$ | Transposition | $(1-t^2)^{-1}$ |
| $3$ | Three-cycle | $(1+t+t^2)^{-1}$ |

A prime inert in $K$ corresponds to a transposition. Its unique prime ideal has norm $p^2$, and the squared Frobenius is $1$, giving the middle row. Split primes correspond to the identity or a three-cycle; the values of $\psi$ on the two prime ideals are inverse, giving the other rows.

**The ramified factor must remain.** At $23$, the equality $\mathcal O_F=\mathbb Z[\alpha]$ makes the displayed modular factorization give two primes of residue degree $1$, one ramified, so $\zeta_{F,23}=(1-23^{-s})^{-2}$. The unique prime $\mathfrak p=(\sqrt{-23})$ of $K$ is principal, so $\psi(\mathfrak p)=1$ and

$$
\frac{\zeta_{F,23}(s)}{\zeta_{23}(s)}
=L_{K,23}(s,\psi)=(1-23^{-s})^{-1}.
$$

The Artin representation gives a direct check. Put $V=\{(z_1,z_2,z_3)\in\mathbb C^3:z_1+z_2+z_3=0\}$ and label the inertia generator $(12)$. Then $V^{I_{23}}=\mathbb C(1,1,-2)$. Inertia is normal in the decomposition group $D_{23}$, while the normalizer of a transposition subgroup in $S_3$ is that subgroup itself. Hence $D_{23}=I_{23}$. Frobenius acts as $1$ on the invariant line, so the local definition gives

$$
L_{23}(s,\rho)
=\det\bigl(1-23^{-s}\rho(\operatorname{Frob}_{23})\mid V^{I_{23}}\bigr)^{-1}
=(1-23^{-s})^{-1}.
$$

Here $\operatorname{Frob}_{23}$ denotes any lift from $D_{23}/I_{23}$; its action is independent of the lift only on inertia invariants. The transposition determinant on the full two-dimensional space would give the wrong ramified factor.

Here $F$ is the non-normal cubic field; the degree-six splitting field instead satisfies $\zeta_H=\zeta_K L_K(s,\psi)L_K(s,\bar\psi)$. Conjugate ideals have the same norm, making the two Hecke series equal even though their characters differ. The [LMFDB number-field entry](https://www.lmfdb.org/NumberField/3.1.23.1) lists the discriminant and Galois group of the same cubic field; its normalized polynomial $y^3-y^2+1$ follows by setting $y=-1/\alpha$.

**A weight-one modular form for the same factor.** This nonabelian example also has a concrete $q$-series description. The following is a manual derivation (`ARGUED`) using classical Hecke theta-series theory, not formalized in this book. Let $\operatorname{Im}z>0$, put $q=e^{2\pi iz}$, and write

$$
\begin{aligned}
Q_0(x,y)&=x^2+xy+6y^2,\\
Q_1(x,y)&=2x^2+xy+3y^2,\\
Q_{-1}(x,y)&=2x^2-xy+3y^2,\\
\Theta_Q(z)&=\sum_{(x,y)\in\mathbb Z^2}q^{Q(x,y)}.
\end{aligned}
$$

These forms represent the three ideal classes listed above. The generating series counting nonzero integral ideals in each class by norm is the corresponding $(\Theta_Q-1)/2$; the denominator $2$ comes from the unit group $\{\pm1\}$. Order the classes so that $\psi$ takes the values $1,\omega,\omega^2$, where $\omega=e^{2\pi i/3}$. Substitution $y\mapsto-y$ gives $\Theta_{Q_1}=\Theta_{Q_{-1}}$, and $1+\omega+\omega^2=0$ cancels the constant term. Hence

$$
\begin{aligned}
g(z)&=\sum_{0\ne\mathfrak a\subseteq\mathcal O_K}
       \psi(\mathfrak a)q^{N\mathfrak a}\\
&=\tfrac12\bigl(\Theta_{Q_0}+\omega\Theta_{Q_1}
                    +\omega^2\Theta_{Q_{-1}}\bigr)\\
&=\tfrac12\bigl(\Theta_{Q_0}-\Theta_{Q_1}\bigr)
 =\sum_{n\ge1}a_nq^n.
\end{aligned}
$$

Hecke's theta-series theorem turns a nontrivial unramified class character with $\psi^c\ne\psi$ into a normalized cuspidal newform: here its weight is $1$, level $23$, and character $\chi_K=(\frac{-23}{\cdot})$. It is [LMFDB's $23.1.b.a$](https://www.lmfdb.org/ModularForm/GL2/Q/holomorphic/23/1/b/a/), with the concise product expression

$$
\begin{aligned}
g(z)&=\eta(z)\eta(23z)
 =q\prod_{n\ge1}(1-q^n)(1-q^{23n}),\\
g(z)&=q-q^2-q^3+q^6+q^8-q^{13}-q^{16}+q^{23}+O(q^{24}).
\end{aligned}
$$

Here $\eta(z)=q^{1/24}\prod_{n\ge1}(1-q^n)$. The product identity follows from more than a finite coefficient match: both eta-product congruence conditions modulo $24$ are $1+23=24$, giving the same weight, level, and character, and its orders at the two cusps of $\Gamma_0(23)$ are both $1$. This group has index $24$, so the weight-one Sturm bound is $\lfloor24/12\rfloor=2$; the two forms have the same $q$ and $q^2$ coefficients $1,-1$, proving equality. LMFDB records both this eta product and the CM discriminant $-23$.

The ideal coefficients above give $L(s,g)=\sum_{n\ge1}a_nn^{-s}=L_K(s,\psi)=L(s,\rho)$ for $\operatorname{Re}s>1$, and then by analytic continuation. The arithmetic normalization in weight one already has center $s=1/2$, requiring no shift. For every $p\ne23$, the local factor is $(1-a_pp^{-s}+\chi_K(p)p^{-2s})^{-1}$; the three factorization types of $f$ give $a_p=2,0,-1$, respectively, matching the earlier table. At $23$, the unique prime ideal is principal, so $a_{23^r}=1$ for every $r\ge0$, retaining the local factor $(1-23^{-s})^{-1}$. In particular, $a_{23}=1$ in the expansion retains the ramified contribution.

**Fricke symmetry and a positive Mellin kernel.** The product gives an unconditional nonvanishing result for this example. The following remains a manual derivation (`ARGUED`). The eta transformation in [NIST DLMF §23.18(i)](https://dlmf.nist.gov/23.18#i), with the principal square root, is $\eta(-1/z)=\sqrt{-iz}\,\eta(z)$. Applying it to both factors of $g$ and setting $h(t)=g(it/\sqrt{23})$ for $t>0$ gives

$$
\begin{aligned}
g\left(-\frac1{23z}\right)&=-i\sqrt{23}\,z\,g(z),\\
h(1/t)&=t\,h(t).
\end{aligned}
$$

On the positive imaginary axis every eta-product factor is positive; convergence of the corresponding geometric series makes the infinite product strictly positive. Thus $0<h(t)\le e^{-2\pi t/\sqrt{23}}$. Inversion also gives $h(t)\le t^{-1}e^{-2\pi/(\sqrt{23}t)}$, controlling the endpoint $t\downarrow0$. Termwise Mellin integration for $\operatorname{Re}s>1$, followed by continuation using these two endpoint bounds, gives the completed function

$$
\begin{aligned}
\Lambda_g(s)&=\left(\frac{\sqrt{23}}{2\pi}\right)^s
                 \Gamma(s)L(s,g)\\
&=\int_0^\infty h(t)t^{s-1}\,dt\\
&=\int_1^\infty h(t)\bigl(t^{s-1}+t^{-s}\bigr)\,dt.
\end{aligned}
$$

The integrals converge uniformly on every complex compact set and define an entire function; at poles of $\Gamma$, the first line is interpreted by continuation. The last line is invariant under $s\leftrightarrow1-s$, so $\Lambda_g(s)=\Lambda_g(1-s)$ with root number $+1$. The integrand is strictly positive for real $s=\sigma$, giving $\Lambda_g(\sigma)>0$ for every real $\sigma$; $\Gamma(\sigma)>0$ further gives $L(\sigma,g)>0$ for every $\sigma>0$. In particular, this example has no real critical-strip zero and its central value is nonzero; nonreal zeros still require control.

Moving the center to a Fourier variable shows exactly where positivity stops. For real $u$ and complex $w$, put

$$
\begin{aligned}
K_g(u)&=e^{u/2}h(e^u)>0,\qquad K_g(-u)=K_g(u),\\
\Xi_g(w)&=\Lambda_g(1/2+iw)
 =\int_{\mathbb R}K_g(u)e^{iwu}\,du\\
&=2\int_0^\infty K_g(u)\cos(wu)\,du.
\end{aligned}
$$

Evenness follows from inversion for $h$; the bound $K_g(u)\le\exp(|u|/2-2\pi e^{|u|}/\sqrt{23})$ makes all exponential moments integrable. The product also controls the kernel's shape. The following is a manual derivation (`ARGUED`). Put $c=2\pi/\sqrt{23}$, $x_n=cn e^u$, and $\ell(u)=\log K_g(u)$. Then

$$
\begin{aligned}
\ell(u)&=\frac u2-ce^u
 +\sum_{n\ge1}\bigl[\log(1-e^{-x_n})+\log(1-e^{-23x_n})\bigr],\\
\ell''(u)&=-ce^u-\sum_{n\ge1}\bigl[\mathcal C(x_n)+\mathcal C(23x_n)\bigr],\\
\mathcal C(x)&=\frac{x\bigl((x-1)e^x+1\bigr)}{(e^x-1)^2}>0\qquad(x>0).
\end{aligned}
$$

On each compact $u$ interval, the series and its first two derivatives are bounded by series with polynomial factors and geometric decay, permitting termwise differentiation. The identity $\frac{d}{du}\log(1-e^{-x_n})=x_n/(e^{x_n}-1)$ gives the curvature formula. The function $x-1+e^{-x}$ vanishes at $0$ and has positive derivative for $x>0$, giving $\mathcal C(x)>0$. Evenness then yields the global bound

$$
\ell''(u)<-ce^{|u|}<0\qquad(u\in\mathbb R).
$$

Thus $K_g$ is strictly log-concave, has its unique maximum at $u=0$, and is strictly decreasing for $u>0$. This is stronger than positivity, but still does not determine Fourier zero locations. A comparison family preserving strict log-concavity demonstrates the gap. For $\varepsilon\ge0$, put

$$
\begin{aligned}
G_\varepsilon(u)&=e^{-(u/8)^2-\varepsilon\cosh u}
                    \bigl(2+\cosh(u/8)\bigr),\\
(\log G_\varepsilon)''(u)
&=\frac1{64}\left[-2+\frac{1+2\cosh(u/8)}{(2+\cosh(u/8))^2}\right]
   -\varepsilon\cosh u\\
&\le-\frac5{192}-\varepsilon\cosh u<0.
\end{aligned}
$$

Here $3(1+2v)\le(2+v)^2$ for $v\ge1$, since the difference is $(v-1)^2$. Each $G_\varepsilon$ is strictly positive and even; for $\varepsilon>0$ it also decays doubly exponentially. With the convention $\widehat G(w)=\int_{\mathbb R}G(u)e^{iwu}\,du$, Gaussian integration at $\varepsilon=0$ gives

$$
\begin{aligned}
\widehat G_0(w)&=8\sqrt\pi\,e^{-16w^2}
                  \bigl(2+e^{1/4}\cos(4w)\bigr),\\
w_*&=\frac{\pi+i\operatorname{arcosh}(2e^{-1/4})}{4},\qquad
\widehat G_0(w_*)=0.
\end{aligned}
$$

Since $1<2e^{-1/4}<2$, $w_*$ is a simple zero with $0<\operatorname{Im}w_*<1/2$. For every fixed $M>0$, $G_0(u)e^{M|u|}$ is integrable; $0<G_\varepsilon\le G_0$ therefore gives $\widehat G_\varepsilon\to\widehat G_0$ uniformly on complex compact sets. Isolate $w_*$ in a sufficiently small disk contained in $0<\operatorname{Im}w<1/2$. Rouché's theorem then retains one zero in that disk for all sufficiently small $\varepsilon>0$. This qualitative argument specifies no numerical $\varepsilon$ (quantitative bounds follow below).

The completed function $\Lambda_\varepsilon(s)=\widehat G_\varepsilon(-i(s-1/2))$ remains entire, satisfies the reflection functional equation, and is strictly positive on the real axis. This family shows that adding strict log-concavity and double exponential decay still does not exclude nonreal strip zeros from these kernel properties alone. The comparison family does not retain the original Hecke Euler product; GRH for the original factor still requires excluding nonreal zeros of $\Xi_g$ in $|\operatorname{Im}w|<1/2$.

The comparison family is strictly log-concave for all $\varepsilon\ge0$. Its first off-axis strip-zero entry is $\varepsilon_*=0$ by the displayed Gaussian zero. A quantitative Rouché bound retains one zero in the disk of radius $1/100$ about $w_*$ for every $0\le\varepsilon\le10^{-22}$. [#3625](https://github.com/the-omega-institute/trureturing-books/issues/3625#issuecomment-7255233460)

At $\varepsilon=10^{-12}$, directed quadrature and a linear Rouché bound isolate one zero in the disk of radius $10^{-10}$ centered at $0.76367019695038678826+0.09600387633147200088i$. This supplies a quantitative example with double-exponential decay. [#3625](https://github.com/the-omega-institute/trureturing-books/issues/3625#issuecomment-7255233460) The next calculation expresses the same gap as a concrete prime-sum estimate.

**What analytic input is actually missing?** Continue with a manual derivation (`ARGUED`). For $m\ge1$ and $p\ne23$, put $b_\rho(p,m)=\operatorname{Tr}(\rho(\operatorname{Frob}_p)^m)$; at $p=23$, use the invariant line above and put $b_\rho(23,m)=1$. The unramified coefficients are

| Frobenius type | $b_\rho(p,m)$ |
| --- | --- |
| Identity | $2$ |
| Transposition | $1+(-1)^m$ |
| Three-cycle | $2$ if $3\mid m$; otherwise $-1$ |

The modular form's Fourier coefficients differ from these power traces. For $p\ne23$, expanding the Euler factor gives $a_{p^2}=a_p^2-\chi_K(p)$, whereas the matrix square has trace $b_\rho(p,2)=a_p^2-2\chi_K(p)$. For example, $p=5$ is inert in $K$: $a_5=0$ and $a_{25}=1$, but $b_\rho(5,2)=2$. Thus $a_{p^m}$ cannot directly replace $b_\rho(p,m)$ in the identity below.

For $\operatorname{Re}s>1$, the Euler product converges absolutely and permits termwise logarithmic differentiation:

$$
\begin{aligned}
-\frac{L'(s,\rho)}{L(s,\rho)}
&=\sum_p\sum_{m\ge1}\frac{b_\rho(p,m)\log p}{p^{ms}},\\
\Psi_\rho(x)&=\sum_{p^m\le x}b_\rho(p,m)\log p.
\end{aligned}
$$

Thus the exact contribution of $23$ is $\lfloor\log x/\log23\rfloor\log23$; higher powers of other primes must also remain in the identity. This identifies a concrete target: an independent proof, valid for every $x\ge2$, of $|\Psi_\rho(x)|\le C\sqrt{x}\log^2(23x)$, with $C$ independent of $x$, would give, by partial summation,

$$
-\frac{L'(s,\rho)}{L(s,\rho)}
=s\int_1^\infty\Psi_\rho(x)x^{-s-1}\,dx
$$

The right side converges absolutely, locally uniformly in $\operatorname{Re}s>1/2$, defining a holomorphic function. It agrees with the left side for $\operatorname{Re}s>1$, so meromorphic continuation excludes zeros throughout the right half of the critical strip. The Hecke functional equation reflects left-half-strip zeros into the right half. Here $L_K(s,\bar\psi)=L_K(s,\psi)$, yielding GRH for this factor. This establishes what a proof of the estimate would accomplish; it does not establish the estimate.

**Why can these weights not be rewritten using residue classes alone?** The first-power trace on the identity, transpositions, and three-cycles is $2,0,-1$; the quadratic character $\chi_K$ instead gives $1,-1,1$, failing to distinguish the two even types. For example, $47\equiv599\equiv1\pmod{23}$, but $f$ has no root modulo $47$ and modulo $599$ has the three roots $323,348,527$, giving traces $-1,2$, respectively. In fact, fix any modulus $q\ge1$ and put $A=\mathbb Q(\zeta_q)$. The intersection $H\cap A$ is an abelian subextension of $H/\mathbb Q$, hence lies in $K$. The identity and a three-cycle both act trivially on this intersection, so each lifts together with the identity of $\operatorname{Gal}(A/\mathbb Q)$ to $HA$. Applying the [Chebotarev density theorem, Milne, Algebraic Number Theory, Theorem 8.31, p. 147](https://www.jmilne.org/math/CourseNotes/ANT.pdf) to the two conjugacy classes gives, within the same class $p\equiv1\pmod q$, infinitely many unramified primes of each trace $2$ and $-1$. Thus no fixed modulus determines the trace from a residue class; no linear combination of finitely many fixed Dirichlet characters can reproduce it exactly either. This obstructs regrouping the coefficients by congruence classes; the new dihedral prime-sum estimate still requires a separate argument.

**An auxiliary twist can erase the target factor.** The quadratic mask in [@thm-ou-ch03-quadratic-prime-error] suggests another attempt: compare a representation with its quadratic twist and observe only terms with $p^m\equiv1\pmod q$. Everything below is a manual derivation (`ARGUED`); the group criterion, field interpretation, and local calculations do not inherit that Dirichlet theorem's badge.

Let $C=\mathbb Q(\zeta_q)$, let $M/\mathbb Q$ be quadratic, and put $G=\operatorname{Gal}(HCM/\mathbb Q)$. Let $\pi:G\to S_3$ and $u:G\to\operatorname{Gal}(C/\mathbb Q)$ be restriction maps, put $\epsilon=\operatorname{sgn}\circ\pi$, and let $\eta:G\to\{\pm1\}$ have fixed field $M$. Write $\chi$ for the standard character and $b=1+\chi$ for the permutation character. Then

$$
\begin{aligned}
&\bigl[\forall g\in G,\ m\in\mathbb N,\quad u(g)^m=1\ \Longrightarrow
 (1-\eta(g)^m)\chi(\pi(g)^m)=0\bigr]\\
&\hspace{2em}\Longleftrightarrow\quad
 \ker u\cap\ker\epsilon\subseteq\ker\eta
 \quad\Longleftrightarrow\quad M\subseteq KC,\\
&\bigl[\forall g\in G,\ m\in\mathbb N,\quad u(g)^m=1\ \Longrightarrow
 (1-\eta(g)^m)b(\pi(g)^m)=0\bigr]\\
&\hspace{2em}\Longleftrightarrow\quad
 \ker u\subseteq\ker\eta
 \quad\Longleftrightarrow\quad M\subseteq C.
\end{aligned}
$$

Necessity in the first criterion uses only $m=1$ on the intersection of the two kernels: an even permutation has standard trace $2$ or $-1$, both nonzero. For sufficiency, apply the inclusion to $g^m$; an odd $\pi(g)^m$ already has standard trace zero. For the permutation character, if $u(g)=1$ and $\pi(g)$ fixes a letter, exponent $m=1$ forces $\eta(g)=1$. Otherwise it is a three-cycle; at $m=3$ its permutation trace is $3$, while $\eta(g)^3=\eta(g)$, again giving the same conclusion. The reverse implication applies the kernel inclusion to $g^m$. Galois correspondence reverses inclusions, and the fixed field of $\ker u\cap\ker\epsilon$ is $KC$, giving the two field conditions. Exponent $m=0$ is included; its mask is always zero.

**What does a nonblind mask detect?** First take $q=5$, $C=\mathbb Q(\zeta_5)$, and $M_7=\mathbb Q(\sqrt{-7})$, and put $\eta_7=\chi_{-7}$ and $\rho_7=\rho\otimes\eta_7$. The following is a manual derivation (ARGUED). The intersection $H\cap C=\mathbb Q$: it is an abelian subextension of $H$, hence lies in $K$, whereas the unique quadratic subfield of $C$ is $\mathbb Q(\sqrt5)\ne K$. The field $HC$ can ramify only at $5,23$, but $M_7$ ramifies at $7$, so $M_7\cap HC=\mathbb Q$. Consequently,

$$
\operatorname{Gal}(HCM_7/\mathbb Q)
\simeq S_3\times(\mathbb Z/5\mathbb Z)^\times\times\{\pm1\},
\qquad |G|=48.
$$

Here $M_7\not\subseteq KC$, so the standard component is no longer identically blind. More precisely, for $p\nmid805$, write $g=\operatorname{Frob}_{H,p}$, $u=p\bmod5$, and $e=\eta_7(p)$. The first-power difference is $d_7(p,1)=(1-e)\chi(g)$. For $u=1,e=-1$, the [Chebotarev prime distribution theorem](https://www.jmilne.org/math/CourseNotes/ANT.pdf) gives the following table; densities are relative to all primes, rather than conditional densities. Every other selected first-power term is zero.

| Type of $g$ | Density | Standard difference $2\chi(g)$ | Permutation difference $2b(g)$ |
| --- | --- | --- | --- |
| Identity | $1/48$ | $4$ | $6$ |
| Transposition | $3/48$ | $0$ | $2$ |
| Three-cycle | $2/48$ | $-2$ | $0$ |

The primes with a nonzero standard signal have density $3/48=1/16$, but their signed mean is zero. The full permutation signal retains the main term from the trivial line:

$$
\frac{4\cdot1-2\cdot2}{48}=0,\qquad
\frac{6\cdot1+2\cdot3}{48}=\frac14.
$$

For example, $31\equiv101\equiv1\pmod5$ and $\eta_7(31)=\eta_7(101)=-1$. The polynomial $f$ has no root modulo $31$ and three roots $20,89,93$ modulo $101$, giving standard differences $-2,4$, respectively. This observation does detect both nonzero trace classes.

Higher powers and ramified primes must still remain. For any representation $\sigma$, define $b_\sigma(p,m)=\operatorname{Tr}(\sigma(\operatorname{Frob}_p)^m\mid V_\sigma^{I_p})$ using its own inertia invariants, and put

$$
\begin{aligned}
d_7(p,m)&=b_\rho(p,m)-b_{\rho_7}(p,m),\\
\Delta_7(x)&=\sum_{\substack{p^m\le x,\ m\ge1\\p^m\equiv1\ (\mathrm{mod}\ 5)}}
                  d_7(p,m)\log p.
\end{aligned}
$$

For $p\nmid805$, $d_7(p,m)=(1-\eta_7(p)^m)b_\rho(p,m)$; even $m$ give zero difference. A selected odd $m$ forces $p\equiv1\pmod5$. When $\eta_7(p)=-1$, the difference on a three-cycle is $4$ for $3\mid m$ and $-2$ for $3\nmid m$; for the identity it is $4$, and for a transposition it is $0$. At the three exceptional primes, the exact local factors are

| $p$ | $L_p(s,\rho)$ | $L_p(s,\rho_7)$ |
| --- | --- | --- |
| $5$ | $(1-5^{-2s})^{-1}$ | $(1-5^{-2s})^{-1}$ |
| $7$ | $(1-7^{-2s})^{-1}$ | $1$ |
| $23$ | $(1-23^{-s})^{-1}$ | $(1-23^{-s})^{-1}$ |

At $5$, the value $\eta_7(5)=-1$ merely exchanges the two transposition eigenvalues, and the progression excludes every power of $5$. At $7$, $f=(x-5)(x^2+5x+3)\pmod7$ with irreducible quadratic factor, so the original representation is unramified with transposition Frobenius; the nontrivial inertia action of $\eta_7$ leaves the twist with no inertia invariants. At $23$, $\eta_7$ is unramified with $\eta_7(23)=1$, retaining the original invariant line. Since $7$ has order $4$ modulo $5$, the exact formula for every $x\ge1$ is

$$
\Delta_7(x)=
\sum_{\substack{p^m\le x,\ m\ge1,\ p\nmid805\\p^m\equiv1\ (\mathrm{mod}\ 5)}}
 (1-\eta_7(p)^m)b_\rho(p,m)\log p
+2\left\lfloor\frac{\log x}{4\log7}\right\rfloor\log7.
$$

In particular, the vanishing of even-power differences does not extend to the ramified prime $7$: all its selected contributions have even exponent. Chebotarev's prime-counting asymptotic and partial summation give $o(x)$ for the first-power sum above. Since $|d_7(p,m)|\le4$, the sum of absolute values of all terms with $m\ge2$ is at most $4\sqrt{x}\log x$: for each $p\le\sqrt{x}$, use $\lfloor\log x/\log p\rfloor\log p\le\log x$. Thus $\Delta_7(x)=o(x)$; replacing $\rho$ by $1\oplus\rho$ in its definition similarly gives $x/4+o(x)$. These qualitative conclusions supply no square-root error rate and do not exclude cancellation between different twists' zeros in a signed logarithmic derivative. The earlier square-root bound for $\Psi_\rho$ remains a separate zero-control obligation.

**A blind choice from field containment.** In contrast, still take $q=5$, put $\chi_5=(\frac5{\cdot})$, and choose $M=\mathbb Q(\sqrt{-115})$. The unique quadratic subfield of $C$ is $\mathbb Q(\sqrt5)$, so $M\not\subseteq C$, whereas $\sqrt{-115}=\sqrt{-23}\sqrt5$ gives $M\subseteq KC$. Its primitive character is $\eta=\chi_K\chi_5$, of conductor $115$. For $p\nmid115$, the condition $p^m\equiv1\pmod5$ implies $\chi_5(p)^m=1$, hence

$$
\begin{aligned}
\eta(p)^m&=\chi_K(p)^m
 =\operatorname{sgn}(\operatorname{Frob}_p^m),\\
(1-\eta(p)^m)b_\rho(p,m)&=0.
\end{aligned}
$$

All prime powers remain: an even power of a transposition has standard trace $2$, but its mask is zero; an odd power has trace zero itself. The full permutation representation can still leave a signal. For example, $11\equiv1\pmod5$, and $f$ modulo $11$ has only the root $6$, so Frobenius is a transposition and $\eta(11)=-1$. The standard mask is $0$, but the permutation mask is $2$, entirely from the trivial line.

**Ramified terms determine the correct comparison.** For any finite-dimensional complex representation $\sigma$ with finite image, use the uniform definition $b_\sigma(p,m)=\operatorname{Tr}(\sigma(\operatorname{Frob}_p)^m\mid V_\sigma^{I_p})$. At ramified primes the twist difference must use each representation's own inertia invariants; it cannot be replaced by $(1-\eta(p)^m)b_\rho(p,m)$. The standard representation satisfies $\rho\otimes\chi_K\simeq\rho$: multiplying its character by the sign leaves it unchanged, since odd permutations have standard trace zero. Thus $\rho\otimes\eta\simeq\rho\otimes\chi_5$, including at ramified primes. The character $\chi_5$ is unramified at $23$, with $\chi_5(23)=-1$, giving

$$
\begin{aligned}
L_{23}(s,\rho\otimes\eta)&=(1+23^{-s})^{-1},\\
b_\rho(23,m)-b_{\rho\otimes\eta}(23,m)&=1-(-1)^m.
\end{aligned}
$$

The order of $23$ modulo $5$ is $4$, so every selected exponent has $4\mid m$ and the difference is again zero. All powers of $5$ are excluded by the progression condition; its original local factor is $(1-5^{-2s})^{-1}$, whereas the twist has no inertia invariants and local factor $1$. Both primes have been accounted for individually, without discarding ramified contributions.

Consequently, for every real $x\ge1$, the exact comparison over all prime powers is

$$
\begin{aligned}
\Delta_{\sigma,5}^{\eta}(x)
&=\sum_{\substack{p^m\le x,\ m\ge1\\p^m\equiv1\ (\mathrm{mod}\ 5)}}
 \bigl(b_\sigma(p,m)-b_{\sigma\otimes\eta}(p,m)\bigr)\log p,\\
\Delta_{\rho,5}^{\eta}(x)&=0,\qquad
\Delta_{1\oplus\rho,5}^{\eta}(x)=\Delta_{1,5}^{\eta}(x).
\end{aligned}
$$

At $23$, incorrectly using the scalar formula with $\eta(23)=0$ would leave the spurious standard contribution $\lfloor\log x/(4\log23)\rfloor\log23$. The actual standard twist difference is zero; that contribution does occur in the trivial summand. Termwise cancellation also means that applying common finite-sum weights, such as $p^{-m}-x^{-1}$, still cannot reveal the standard summand. This does not assert that the original Dirichlet remainder's main term and normalization constants automatically agree. For this observation to detect the dihedral factor, one must at least exclude $M\subseteq K\mathbb Q(\zeta_q)$, then supply noncancellation, prime-error bounds, and geometric estimates. A nonzero full permutation mask alone is insufficient.

**Which zeros survive the average of four twists?** The termwise vanishing above also has an exact logarithmic-derivative explanation. This remains a manual derivation (`ARGUED`). Take the character group modulo $5$, $\mathcal X_5=\{1,\nu,\chi_5,\bar\nu\}$, where $\nu(2)=i$ and $\nu^2=\chi_5$. In tensor products of representations, each character means its associated primitive Galois character, and products are reduced to their primitive characters. In particular, $1$ is the trivial character and retains the original Euler factor at $5$. Put

$$
\begin{aligned}
L_\lambda(s)&=L(s,\rho\otimes\lambda),\qquad
D_\lambda(s)=-\frac{L'_\lambda(s)}{L_\lambda(s)},\\
\mathcal P_{\sigma,5}(s)
&=\sum_{\substack{p,\ m\ge1\\p^m\equiv1\ (\mathrm{mod}\ 5)}}
  \frac{b_\sigma(p,m)\log p}{p^{ms}}
  \qquad(\operatorname{Re}s>1).
\end{aligned}
$$

At $p\ne5$, $\lambda$ is unramified, so its local power trace is $\lambda(p)^m b_\rho(p,m)$; this includes the inertia-invariant line at $23$. Character orthogonality gives $\frac14\sum_{\lambda\in\mathcal X_5}\lambda(p)^m=\mathbf1_{p^m\equiv1\ (\mathrm{mod}\ 5)}$. The prime $5$ requires separate treatment: $\rho$ is unramified there with transposition Frobenius, so $L_{1,5}(s)=(1-5^{-2s})^{-1}$; the other three characters ramify at $5$ and leave no inertia invariants after twisting. Consequently the exact average is

$$
\begin{aligned}
C_5(s)&=-\frac{L'_{1,5}(s)}{L_{1,5}(s)}
       =\frac{2\log5}{5^{2s}-1},\\
\mathcal P_{\rho,5}(s)
&=\frac14\left(\sum_{\lambda\in\mathcal X_5}D_\lambda(s)-C_5(s)\right).
\end{aligned}
$$

Subtracting $C_5/4$ removes precisely all powers of $5$; knowing that $5$ is outside the residue class does not justify omitting the correction. The prime $23$ remains intact: its four local factors are $(1-\lambda(3)23^{-s})^{-1}$, whose averaged negative logarithmic derivative contributes $\log23/(23^{4s}-1)$, selecting exactly the exponents $4\mid m$.

Now let $\widetilde D_\lambda$ correspond to $\rho\otimes\eta\otimes\lambda$. Since $\rho\otimes\chi_K\simeq\rho$ and $\eta=\chi_K\chi_5$, we have $\widetilde D_\lambda=D_{\chi_5\lambda}$. Multiplication by $\chi_5$ permutes $\mathcal X_5$ and moves the restored local factor at $5$ from $\lambda=1$ to $\lambda=\chi_5$: the primitive product of two ramified characters can be unramified at $5$. Both averages require the same subtraction $C_5/4$, giving

$$
\mathcal P_{\rho,5}(s)-\mathcal P_{\rho\otimes\eta,5}(s)
=\frac14\sum_{\lambda\in\mathcal X_5}
       \bigl(D_\lambda(s)-D_{\chi_5\lambda}(s)\bigr)=0.
$$

This identity first holds in the half-plane of absolute convergence; its right side then supplies meromorphic continuation. It excludes no zero of any individual $L_\lambda$. Indeed, induction invariance gives $L_\lambda=L_K(s,\psi\cdot(\lambda\circ N_{K/\mathbb Q}))$. The character $\psi$ has order $3$, whereas the norm-pullback character has order dividing $4$, so their product is nontrivial; the $L$ function of a nontrivial finite-order Hecke character is entire. For $s_0$ in the open critical strip, let $m_\lambda(s_0)\ge0$ be its zero multiplicity for $L_\lambda$, taking $0$ at a nonzero value. The local factorization $L_\lambda(s)=(s-s_0)^{m_\lambda(s_0)}u_\lambda(s)$, $u_\lambda(s_0)\ne0$, gives residue $-m_\lambda(s_0)$ for $D_\lambda$; $C_5$ is holomorphic in $\operatorname{Re}s>0$. Hence

$$
\begin{aligned}
\operatorname*{Res}_{s=s_0}\mathcal P_{\rho,5}(s)
&=-\frac14\sum_{\lambda\in\mathcal X_5}m_\lambda(s_0),\\
\operatorname*{Res}_{s=s_0}
 \bigl(\mathcal P_{\rho,5}-\mathcal P_{\rho\otimes\eta,5}\bigr)
&=-\frac14\sum_{\lambda\in\mathcal X_5}
       \bigl(m_\lambda(s_0)-m_{\chi_5\lambda}(s_0)\bigr)=0.
\end{aligned}
$$

In the average before subtraction of the twisted family, all zero multiplicities add with the same sign: a zero of any twist leaves a pole. The signed difference cancels every such residue by permuting the characters. This identity would hold even for a zero off the critical line, so the identically zero observation cannot serve as a zero-exclusion estimate for dihedral GRH.

**What noncancellation does the nonblind eight-twist average need?** Return to $\eta_7=\chi_{-7}$ and $\rho_7=\rho\otimes\eta_7$. Applying the character average to $\Delta_7$ locates the remaining zero-detection obligation exactly. The following remains a manual derivation (`ARGUED`). For $e\in\{0,1\}$ and $\lambda\in\mathcal X_5$, put

$$
L_{e,\lambda}(s)=L(s,\rho\otimes\eta_7^e\otimes\lambda),\qquad
D_{e,\lambda}(s)=-\frac{L'_{e,\lambda}(s)}{L_{e,\lambda}(s)}.
$$

Every character product is again reduced to its primitive character. At $5$, $\eta_7(5)=-1$ exchanges the two transposition Frobenius eigenvalues, so the $\lambda=1$ local factor in each family is $(1-5^{-2s})^{-1}$. The other three $\lambda$ ramify at $5$, leaving no inertia invariants in either family. Thus each average requires the same subtraction $C_5/4$: for $\operatorname{Re}s>1$,

$$
\mathcal P_{\rho\otimes\eta_7^e,5}(s)
=\frac14\left(\sum_{\lambda\in\mathcal X_5}D_{e,\lambda}(s)-C_5(s)\right).
$$

The prime $7$ behaves differently. Here $\lambda(7)=\lambda(2)$, and the nontrivial inertia action of $\eta_7$ removes every invariant vector from the second family. Hence

$$
\begin{aligned}
L_{0,\lambda,7}(s)&=(1-\lambda(2)^2 7^{-2s})^{-1},\qquad
L_{1,\lambda,7}(s)=1,\\
C_7(s)&=\frac14\sum_{\lambda\in\mathcal X_5}
 \left(-\frac{L'_{0,\lambda,7}(s)}{L_{0,\lambda,7}(s)}\right)
 =\frac{2\log7}{7^{4s}-1}.
\end{aligned}
$$

The last equality selects powers with $4\mid m$, each with trace $2$, matching the floor term in $\Delta_7$. At $23$, $\eta_7(23)=1$, and both families have local factor $(1-\lambda(3)23^{-s})^{-1}$, cancelling term by term. The exact eight-twist identity retaining all primitive local factors is therefore

$$
\begin{aligned}
\mathcal D_7(s)&=\mathcal P_{\rho,5}(s)-\mathcal P_{\rho_7,5}(s)\\
&=\frac14\sum_{\lambda\in\mathcal X_5}
       \bigl(D_{0,\lambda}(s)-D_{1,\lambda}(s)\bigr)\\
&=\mathcal Q_7(s)+C_7(s),\\
\mathcal Q_7(s)&=
 \sum_{\substack{p,\ m\ge1,\ p\nmid805\\p^m\equiv1\ (\mathrm{mod}\ 5)}}
 \frac{(1-\eta_7(p)^m)b_\rho(p,m)\log p}{p^{ms}}
 \qquad(\operatorname{Re}s>1).
\end{aligned}
$$

The correction $C_5/4$ cancels between the two averages; $C_7$ is the surviving ramified contribution. To study only the unramified sum $\mathcal Q_7$, subtract $C_7$ from the eight-twist average. The identities first hold in the half-plane of absolute convergence; the finite sum of logarithmic derivatives supplies meromorphic continuation. Both corrections are holomorphic in $\operatorname{Re}s>0$ and cannot change critical-strip zero residues.

Hecke induction gives $L_{e,\lambda}=L_K(s,\psi\cdot((\eta_7^e\lambda)\circ N_{K/\mathbb Q}))$. The second character has order dividing $4$, so it cannot cancel $\psi$, whose order is $3$; all eight functions are entire. For $0<\operatorname{Re}s_0<1$, let $m_{e,\lambda}(s_0)$ be the zero multiplicity and put

$$
\begin{aligned}
M_e(s_0)&=\sum_{\lambda\in\mathcal X_5}m_{e,\lambda}(s_0),\\
\operatorname*{Res}_{s=s_0}\mathcal D_7(s)
&=\operatorname*{Res}_{s=s_0}\mathcal Q_7(s)
 =-\frac{M_0(s_0)-M_1(s_0)}4.
\end{aligned}
$$

Thus $s_0$ leaves a pole exactly when the total multiplicities differ; when they agree, all simple principal parts cancel. The families can no longer be paired by representation isomorphisms: at $7$, every representation in the first has inertia-invariant dimension $2$, and every representation in the second has dimension $0$. This distinction does not prove that their zero sets are disjoint; cancellation in the displayed formula does not require shared zeros to have the same character index.

Even an independent bound $\Delta_7(x)=O(\sqrt{x}\log^2x)$ would, by partial summation, make $\mathcal D_7(s)=s\int_1^\infty\Delta_7(x)x^{-s-1}\,dx$ holomorphic in $\operatorname{Re}s>1/2$, forcing only $M_0=M_1$ there. To exclude a zero $s_0$ of $L_{0,1}=L(s,\rho)$ using this bound, one must also prove $M_0(s_0)\ne M_1(s_0)$; nonvanishing of the entire second family there is sufficient. The selector in [@thm-ou-appb-twist-polar-bridge] controls quadratic twists of Dirichlet characters. An analogous simultaneous nonvanishing selection for this dihedral family requires a new argument.

**What conductor does a new auxiliary prime cost?** To avoid a specified zero, vary the auxiliary quadratic character while retaining the four-character average modulo $5$. The following is a manual derivation (`ARGUED`). Take a prime $r\equiv7\pmod{40}$, put $\eta_r=\chi_{-r}$ and $\rho_r=\rho\otimes\eta_r$, and define

$$
L_{r,\lambda}(s)=L(s,\rho_r\otimes\lambda),\qquad
\lambda\in\mathcal X_5.
$$

Here $-r$ is a fundamental discriminant, so $\eta_r$ has primitive conductor exactly $r$; also $r\ne5,23$ and $\eta_r(5)=-1$. The field $\mathbb Q(\sqrt{-r})$ ramifies at $r$, whereas $KC$ can ramify only at $5,23$. Thus the auxiliary field is outside $KC$ and avoids the earlier complete-blindness criterion. The exact primitive Artin conductors in this family are

$$
\begin{aligned}
\operatorname{cond}(\rho\otimes\lambda)
 &=23\cdot5^{2\mathbf1_{\lambda\ne1}},\\
\operatorname{cond}(\rho_r\otimes\lambda)
 &=23r^2\cdot5^{2\mathbf1_{\lambda\ne1}}
 =\begin{cases}23r^2,&\lambda=1,\\575r^2,&\lambda\ne1.\end{cases}
\end{aligned}
$$

These follow locally, without guessing the conductor from an apparent level. All finite ramification is tame, so the Artin conductor exponent is the codimension of inertia invariants. At $23$, both twisting characters are unramified and preserve the original invariant line, giving exponent $1$. At $r$, $\rho\otimes\lambda$ is unramified; nontrivial scalar quadratic inertia removes both invariant dimensions, giving exponent $2$. At $5$, $\lambda=1$ is unramified, while each of the other three primitive characters acts nontrivially on inertia, giving exponent $2$. All other exponents vanish. Equivalently, the finite conductor ideal of the Hecke character $\psi\cdot((\eta_r\lambda)\circ N_{K/\mathbb Q})$ is $r\mathcal O_K$ for $\lambda=1$ and $5r\mathcal O_K$ for $\lambda\ne1$: residue-field norms in unramified local extensions are surjective, so these tame characters survive pullback. The ideal norms are $r^2,25r^2$; multiplying by $|D_K|=23$ agrees with the displayed formula.

Complex conjugation in the original representation has eigenvalues $1,-1$; a finite-order Dirichlet twist can only exchange them. Every function therefore retains archimedean factor $\Gamma_{\mathbb C}(s)$, with analytic conductor of size $\operatorname{cond}(\rho_r\otimes\lambda)(T+2)^2$ at height $T\ge1$. Primitive reduction also retains the actual local factors: $L_{r,\lambda,r}=1$ at $r$, and $(1-\eta_r(23)\lambda(3)23^{-s})^{-1}$ at $23$. The latter need not match the untwisted factor term by term, but the four-character average selects only $4\mid m$, where $\eta_r(23)^m=1$; the two averaged contributions still agree exactly. At $5$, both families still subtract the same $C_5/4$. The original representation's contribution at $r$ remains in the difference and cannot be dropped.

**From ideal-norm coefficients to a quadratic large-sieve moment.** Before asking for a new zero count, make the averaged arithmetic coefficients explicit. The following is a manual derivation (`ARGUED`). View $\lambda^{\mathrm{prim}}$ as a Dirichlet character at its primitive conductor, extended by $0$ on integers not coprime to that conductor; in particular, for $\lambda=1$ it equals $1$ on every positive integer. The ideal series and induction identity above give, for $\operatorname{Re}s>1$,

$$
\begin{aligned}
a_n&=\sum_{N\mathfrak a=n}\psi(\mathfrak a),\qquad |a_n|\le\tau(n),\\
L_{r,\lambda}(s)
 &=\sum_{0\ne\mathfrak a\subseteq\mathcal O_K}
 \frac{\psi(\mathfrak a)\eta_r(N\mathfrak a)
       \lambda^{\mathrm{prim}}(N\mathfrak a)}{(N\mathfrak a)^s}\\
 &=\sum_{n\ge1}\frac{a_n\eta_r(n)\lambda^{\mathrm{prim}}(n)}{n^s}.
\end{aligned}
$$

Here $\tau(n)$ counts positive divisors: the number of ideals of norm $n$ is $\sum_{d\mid n}\chi_K(d)\le\tau(n)$, and $|\psi(\mathfrak a)|=1$. This formula retains primitive local factors. At $r$, all positive prime-power coefficients vanish; at $23$, they are $[\eta_r(23)\lambda(3)]^k$. At $5$, $\lambda=1$ retains $a_{5^{2k}}=1$ and $a_{5^{2k+1}}=0$, whereas the other three characters kill every positive prime-power coefficient. Replacing $\lambda=1$ by the principal character modulo $5$ would incorrectly delete the former local factor.

Quadratic reciprocity gives $\eta_r(n)=(n/r)$. For $X\ge2$ and an integer $1\le N<X^2$, let $\mathcal R_X$ contain the primes $X<r\le2X$ with $r\equiv7\pmod{40}$. For arbitrary complex coefficients $c_{\lambda,n}$ independent of $r$, first define $B_{\lambda,d}$ for every positive squarefree $d$, then $\widehat B_{\lambda,d}$ for those also satisfying $(d,10)=1$:

$$
\begin{aligned}
P_{r,\lambda}(t)&=\sum_{n\le N}c_{\lambda,n}\eta_r(n)n^{-it},\\
B_{\lambda,d}(t)&=\sum_{\substack{m\ge1\\dm^2\le N}}
                   c_{\lambda,dm^2}(dm^2)^{-it},\\
\widehat B_{\lambda,d}(t)
 &=B_{\lambda,d}(t)+B_{\lambda,2d}(t)
   -B_{\lambda,5d}(t)-B_{\lambda,10d}(t),\\
P_{r,\lambda}(t)&=
 \sum_{\substack{d\le N\text{ squarefree}\\(d,10)=1}}
       \widehat B_{\lambda,d}(t)\left(\frac d r\right).
\end{aligned}
$$

Take $B=0$ outside its support. To prove the identity, write $n=dm^2$ uniquely; $m\le\sqrt N<X<r$ makes the character of the square part equal to $1$. Then use the family's fixed values $(2/r)=1$ and $(5/r)=-1$ to combine four squarefree kernels. The original truncated series uses $c_{\lambda,n}=a_n\lambda^{\mathrm{prim}}(n)n^{-u}$ for real $u$; smoothing weights or detector polynomials must retain their full coefficients in $c$. If $N\ge X^2$, the inner sum must restore the restriction $r\nmid m$; coefficients depending on $r$ cannot be passed directly to the same large-sieve formula.

The exact average and an available classical upper bound are therefore

$$
\begin{aligned}
K_X(d,e)&=\sum_{r\in\mathcal R_X}\left(\frac{de}{r}\right),\\
\mathcal M_X(T;N)&=\sum_{\lambda\in\mathcal X_5}
 \sum_{r\in\mathcal R_X}\int_{-T}^T|P_{r,\lambda}(t)|^2\,dt\\
 &=\sum_{\lambda\in\mathcal X_5}\int_{-T}^T
   \sum_{\substack{d,e\le N\text{ squarefree}\\(de,10)=1}}
   \widehat B_{\lambda,d}(t)\overline{\widehat B_{\lambda,e}(t)}
   K_X(d,e)\,dt\\
 &\ll_\varepsilon (XN)^\varepsilon(X+N)
   \sum_{\lambda\in\mathcal X_5}\int_{-T}^T
   \sum_{\substack{d\le N\text{ squarefree}\\(d,10)=1}}
     |\widehat B_{\lambda,d}(t)|^2\,dt.
\end{aligned}
$$

The last line uses Heath–Brown's [real-character large sieve, Theorem 1, p. 237](https://doi.org/10.4064/aa-72-3-235-275) (literature result, not formalized in this book): for each $t,\lambda$, enlarge the outer sum to all positive odd squarefree integers up to $2X$, then integrate. The implied constant depends only on $\varepsilon>0$; no stronger hybrid height estimate is asserted here. The right side retains cross terms within each squarefree kernel and cannot simply be replaced by $\sum_n|c_{\lambda,n}|^2$. For example, fix one $\lambda$, take $N=M^2<X^2$, and set $c_{\lambda,n}=1$ only for $n=1^2,\ldots,M^2$. Then every $r$ has $P_{r,\lambda}(0)=M$, whose square is $M^2$, while the ungrouped coefficient square sum is only $M$. Coherent addition of square factors is a cost that must remain.

**From reciprocal Euler coefficients to a finite zero detector.** The large sieve controls finite polynomials. To make them detect zeros, first cancel the short segment using reciprocal coefficients, retaining the analytic remainder separately. The following is a manual derivation (`ARGUED`). Define a multiplicative function $\mu_g$ with $\mu_g(1)=1$ and local coefficients

| Prime | $\mu_g(p)$ | $\mu_g(p^2)$ | $\mu_g(p^k)$, $k\ge3$ |
| --- | --- | --- | --- |
| $p\ne23$ | $-a_p$ | $\chi_K(p)$ | $0$ |
| $p=23$ | $-1$ | $0$ | $0$ |

These come from inverting each local factor: $1-a_pp^{-s}+\chi_K(p)p^{-2s}$ at unramified primes and $1-23^{-s}$ at $23$. Thus $|\mu_g(n)|\le\tau(n)$, and $L(s,g)^{-1}=\sum_n\mu_g(n)n^{-s}$ for $\operatorname{Re}s>1$. Its support is not restricted to squarefree integers: $5$ is inert in $K$, so $\mu_g(25)=-1$. In contrast, $\mu_g(23^2)=0$ even though $a_{23^k}=1$. Put

$$
\begin{aligned}
\xi_{r,\lambda}(n)&=\eta_r(n)\lambda^{\mathrm{prim}}(n),\\
M_{r,\lambda}(s;D)&=\sum_{d\le D}\frac{\mu_g(d)\xi_{r,\lambda}(d)}{d^s},\\
h_D(n)&=\sum_{\substack{d\mid n\\d\le D}}\mu_g(d)a_{n/d},\\
L_{r,\lambda}(s)M_{r,\lambda}(s;D)
 &=\sum_{n\ge1}\frac{h_D(n)\xi_{r,\lambda}(n)}{n^s}
 \qquad(\operatorname{Re}s>1).
\end{aligned}
$$

Here $D\ge1$ is an integer. Complete multiplicativity carries the twist through convolution, including its zero values at conductor primes; the full reciprocal coefficients are exactly $\mu_g(n)\xi_{r,\lambda}(n)$. At $r$, every positive prime-power term vanishes; at $23$, the linear term is $-\eta_r(23)\lambda(3)$ and all higher terms vanish. At $5$, $\lambda=1$ retains the reciprocal factor $1-5^{-2s}$, while the other characters give the factor $1$. The full reciprocal product equals $1$, so

$$
h_D(1)=1,\qquad h_D(n)=0\ (2\le n\le D),\qquad
|h_D(n)|\le\sum_{d\mid n}\tau(d)\tau(n/d)=\tau_4(n),
$$

where $\tau_4(n)$ counts ordered quadruples of positive integers with product $n$. The short-segment cancellation is exact, but the infinite series cannot simply be evaluated at a zero outside its half-plane of absolute convergence.

Smoothing supplies this step explicitly. Let $s_0=\beta+i\gamma$ be a zero of $L_{r,\lambda}$ with $1/2<\beta<1$, and take a real $y\ge2$. Hold $D,y$ and the truncation length $N$ below fixed when averaging over auxiliary primes $r$. Write $\int_{(c)}$ for upward integration along $\operatorname{Re}w=c$. Then

$$
\begin{aligned}
I_{r,\lambda}(s_0;y,D)
 &=\frac1{2\pi i}\int_{(1/2-\beta)}
 L_{r,\lambda}(s_0+w)M_{r,\lambda}(s_0+w;D)
 \Gamma(w)y^w\,dw,\\
e^{-1/y}+\sum_{n>D}
 \frac{h_D(n)\xi_{r,\lambda}(n)e^{-n/y}}{n^{s_0}}
 &=I_{r,\lambda}(s_0;y,D).
\end{aligned}
$$

For the proof, apply [Mellin inversion](https://dlmf.nist.gov/2.5) term by term on $\operatorname{Re}w=2$ to obtain the left side, then shift to $1/2-\beta\in(-1/2,0)$. The only possible Gamma pole between the lines is $w=0$, whose residue is $L_{r,\lambda}(s_0)M_{r,\lambda}(s_0;D)=0$. These Hecke $L$-functions are entire and have polynomial growth in fixed vertical strips; together with [Gamma's vertical decay](https://dlmf.nist.gov/5.11), this removes the horizontal integrals and ensures absolute convergence on the vertical lines. The argument needs only a zero of multiplicity at least one.

The truncation error also has an explicit budget. For an integer $N>D$, define

$$
\begin{aligned}
E_{N,y}(\beta)&=\sum_{n>N}\tau_4(n)n^{-\beta}e^{-n/y}\\
 &\le\frac{16}{e^2}\zeta(2)^4y^2e^{-N/(2y)}.
\end{aligned}
$$

Indeed, extract $e^{-N/(2y)}$, then use $n^{-\beta}\le1$, $n^2e^{-n/(2y)}\le(4y/e)^2$, and $\sum_n\tau_4(n)n^{-2}=\zeta(2)^4$. Consequently,

$$
\begin{aligned}
|I_{r,\lambda}(s_0;y,D)|&\le\tfrac18,\qquad
E_{N,y}(\beta)\le\tfrac18,\\
\left|\sum_{D<n\le N}
 \frac{h_D(n)\xi_{r,\lambda}(n)e^{-n/y}}{n^{s_0}}\right|
 &\ge\tfrac14.
\end{aligned}
$$

The first line implies the second by $e^{-1/y}\ge1-1/y\ge1/2$ and the triangle inequality. A sufficient choice for the tail condition is $N\ge2y\log(128\zeta(2)^4y^2)$. The primitive functional equation and convexity bound can supply the integral condition, provided the contour position is included in the choice of lengths.

**How much length does a shift left of the critical line gain?** The following remains a manual derivation (`ARGUED`). Write $q_{r,\lambda}=\operatorname{cond}(\rho_r\otimes\lambda)\le2300X^2$. The classical Hecke functional equation is a literature input here, not formalized in this book; in the [LMFDB functional-equation convention](https://www.lmfdb.org/knowledge/show/lfunction.functional_equation), this family satisfies

$$
\begin{aligned}
\Lambda_{r,\lambda}(s)
 &=q_{r,\lambda}^{s/2}\Gamma_{\mathbb C}(s)L_{r,\lambda}(s),\\
\Lambda_{r,\lambda}(s)
 &=\omega_{r,\lambda}\Lambda_{r,\bar\lambda}(1-s),
 \qquad |\omega_{r,\lambda}|=1.
\end{aligned}
$$

Here $\rho$ is self-dual and $\eta_r$ is real, so the dual family is indexed by $\bar\lambda$, with the same conductor and infinite factor. On $\operatorname{Re}s=1+2\varepsilon$, the coefficient bound gives $|L(s)|\le\zeta(1+2\varepsilon)^2$; the functional equation and Stirling's bound for the Gamma ratio give $\ll_\varepsilon[q_{r,\lambda}(2+|\operatorname{Im}s|)^2]^{1/2+2\varepsilon}$ on the other boundary $\operatorname{Re}s=-2\varepsilon$. Polynomial growth in fixed vertical strips permits Phragmén–Lindelöf interpolation, yielding the first bound below. For the mollifier, expand $\tau(d)$ into divisor pairs and use $\sum_{b\le B}b^{-u}\le B^{1-u}/(1-u)$. For $0<u\le1/2$, the two bounds are

$$
\begin{aligned}
|L_{r,\lambda}(u+it)|
 &\ll_\varepsilon
 [q_{r,\lambda}(2+|t|)^2]^{(1-u)/2+\varepsilon},\\
|M_{r,\lambda}(u+it;D)|
 &\le\sum_{d\le D}\tau(d)d^{-u}
 \le\frac{D^{1-u}(1+\log D)}{1-u}.
\end{aligned}
$$

Fix $1/2<\sigma<1$ and $T\ge1$, and take $\sigma\le\beta<1$ and $|\gamma|\le T$. Moving the integral farther to $\operatorname{Re}w=u-\beta\in(-1,0)$ crosses no Gamma pole, so $I_{r,\lambda}$ is unchanged. Since $u-\beta\in[u-1,u-\sigma]$ stays a positive distance from both endpoint poles, Gamma's exponential decay gives the following estimate uniformly in these $\beta,\gamma,r,\lambda$:

$$
\begin{aligned}
\mathcal C_X(T)&=2300X^2(T+2)^2,\\
I_{r,\lambda}(s_0;y,D)
 &=\frac1{2\pi i}\int_{(u-\beta)}
 L_{r,\lambda}(s_0+w)M_{r,\lambda}(s_0+w;D)
 \Gamma(w)y^w\,dw,\\
|I_{r,\lambda}(s_0;y,D)|
 &\ll_{\sigma,u,\varepsilon}
 \mathcal C_X(T)^{(1-u)/2+\varepsilon}
 D^{1-u}(1+\log D)y^{u-\sigma}.
\end{aligned}
$$

Indeed, $2+|\gamma+v|\le(T+2)(1+|v|)$, and the integral of $|\Gamma(u-\beta+iv)|(1+|v|)^{1-u+2\varepsilon}$ is uniformly bounded on the stated closed interval of real parts. The constant depends on the fixed $\sigma,u,\varepsilon$; no uniformity as $\sigma\downarrow1/2$ or $u\downarrow0$ is asserted.

Take $D=\lfloor X^a\rfloor$ and $y=X^b$, with $0<a<b<2$, and let $N$ be the ceiling of the sufficient tail lower bound above. Then $N\asymp_b X^b\log X<X^2$ for sufficiently large $X$. At fixed $T$ and sufficiently small $\varepsilon>0$, a sufficient parameter window making the integral tend to zero is

$$
\begin{aligned}
(1-u)(1+a)&<b(\sigma-u),\\
|I_{r,\lambda}(s_0;y,D)|
 &\ll_{\sigma,u,T,\varepsilon}
 X^{(1-u)(1+a)-b(\sigma-u)+2\varepsilon}\log X.
\end{aligned}
$$

Stopping at $u=1/2$ permits a $b<2$ satisfying the strict inequality precisely in the range $\sigma>(3+a)/4$. Moving farther left covers every fixed $\sigma>1/2$: put $\delta=\sigma-1/2\in(0,1/2)$ and choose explicitly

$$
\begin{aligned}
u=a&=\delta/2,\qquad b=2-\delta,\\
(1-u)(1+a)-b(\sigma-u)&=-\delta(2-\delta)/4,\\
0<\varepsilon&<\delta(2-\delta)/8.
\end{aligned}
$$

The integral bound is then $O_{\sigma,T,\varepsilon}(X^{-\delta(2-\delta)/4+2\varepsilon}\log X)=o(1)$, while $N<X^2$. For sufficiently large $X$, the integral and tail are each at most $1/8$; $D,y,N$ depend only on the common $X,\sigma,T$, independently of $r$ and of the zero being detected. This discharges the integral condition for pointwise detection; the family moment of the detector polynomials still needs an estimate.

The coefficients must also avoid depending on the real part of the zero being detected. Fix $1/2<\sigma\le\beta$, put $\alpha=\beta-\sigma\ge0$, and define

$$
\begin{aligned}
Q_{r,\lambda}(v,t)&=\sum_{D<n\le v}
 h_D(n)\lambda^{\mathrm{prim}}(n)n^{-\sigma}e^{-n/y}
 \eta_r(n)n^{-it},\\
\sum_{D<n\le N}\frac{h_D(n)\xi_{r,\lambda}(n)e^{-n/y}}{n^{s_0}}
 &=N^{-\alpha}Q_{r,\lambda}(N,\gamma)
   +\alpha\int_D^N Q_{r,\lambda}(v,\gamma)v^{-\alpha-1}\,dv.
\end{aligned}
$$

Partial summation gives the identity; the nonnegative weights on the right total $D^{-\alpha}\le1$. Thus the detector conditions imply $\max_{D\le v\le N}|Q_{r,\lambda}(v,\gamma)|\ge1/4$, with coefficients $h_D(n)\lambda^{\mathrm{prim}}(n)n^{-\sigma}e^{-n/y}$ independent of $r$ and eligible for the preceding square-class grouping. The cost is a maximum over partial sums. That grouping also requires the full detector length $N<X^2$; checking only the mollifier length $D$ is insufficient. If $L$ is first truncated at $J$ and then multiplied by $M$, the product is supported on $n\le DJ$.

These length choices give uniform pointwise zero detection in each fixed strip and height range. Converting maximal partial sums to integrated moments, controlling cross terms within square classes, and counting multiple zeros remain necessary for a zero-density bound with multiplicities. A single pointwise lower bound cannot be counted as a separate integral contribution for every copy of a zero.

**How does square-class energy control the entire detector window?** The following manual derivation (`ARGUED`) completes these counting steps, using the Heath–Brown large sieve cited above. Fix $1/2<\sigma<1$, $T\ge1$, and $1\le D<N<X^2$. On a shell $V<n\le\min\{2V,N\}$, put

$$
c_{\lambda,n}=h_D(n)\lambda^{\mathrm{prim}}(n)n^{-\sigma}e^{-n/y},\qquad
|c_{\lambda,n}|\ll_\varepsilon V^{-\sigma+\varepsilon}.
$$

The last bound follows from $|h_D(n)|\le\tau_4(n)\ll_\varepsilon n^\varepsilon$, independently of $D,y,r$. For any interval $J$ within the shell, restrict the coefficients to $J$ and denote the resulting square-class sums by $B_{\lambda,d,J}$. Retaining all cross terms within each square class, simply count the square factors:

$$
\begin{aligned}
|B_{\lambda,d,J}(t)|
 &\le\sum_{\substack{dm^2\in J}}|c_{\lambda,dm^2}|
 \ll_\varepsilon V^{-\sigma+\varepsilon}\sqrt{V/d},\\
\sum_{\substack{d\le2V\text{ squarefree}\\(d,10)=1}}
 |\widehat B_{\lambda,d,J}(t)|^2
 &\le4\sum_{\substack{d\le2V\text{ squarefree}}}|B_{\lambda,d,J}(t)|^2
 \ll_\varepsilon V^{1-2\sigma+\varepsilon}.
\end{aligned}
$$

Here the arbitrarily small exponent in the divisor bound has been renamed to absorb $\sum_{d\le2V}1/d\ll\log(2V)$. Replacing the coefficients by $c_{\lambda,n}\log n$ costs only logarithmic factors. Crucially, summing the second line's left side over any disjoint interval partition of the shell preserves the same bound: each $dm^2$ belongs to one interval, and the sum of squared absolute-coefficient sums over the intervals is at most the square of the full shell's absolute-coefficient sum. Bounding each interval separately and then multiplying by their number would lose this property.

This handles both maxima. Bisect the shell; any prefix is a union of at most one interval per level, so Cauchy's inequality costs only $O(\log(2V))$. For each interval polynomial $F$, the fundamental theorem of calculus and Cauchy's inequality give

$$
\sup_{|t|\le T}|F(t)|^2
 \le2\int_{-T-1}^{T+1}\bigl(|F(t)|^2+|F'(t)|^2\bigr)\,dt.
$$

For example, integrate $F(t)=F(s)-\int_t^s F'(v)\,dv$ over $[t,t+1]$. Apply the large sieve separately to $F$ and $F'$, sum each level using the disjoint-partition energy bound, and combine the shells $V=D,2D,4D,\ldots<N$. All remaining logarithmic factors can be absorbed into $\varepsilon$. Thus

$$
\begin{aligned}
\mathcal A_X(\sigma,T;D,N)
 &:=\sum_{r\in\mathcal R_X}\sum_{\lambda\in\mathcal X_5}
 \sup_{\substack{D\le v\le N\\|t|\le T}}|Q_{r,\lambda}(v,t)|^2\\
 &\ll_{\sigma,T,\varepsilon}(XN)^\varepsilon
 \sum_{V=D,2D,\ldots<N}(X+V)V^{1-2\sigma}\\
 &\ll_{\sigma,T,\varepsilon}(XN)^\varepsilon
 \bigl(XD^{1-2\sigma}+N^{2-2\sigma}\bigr).
\end{aligned}
$$

The last step sums the decreasing powers $V^{1-2\sigma}$ and increasing powers $V^{2-2\sigma}$ separately; paying $X+N$ for every shell would discard that gain. This estimate controls maximal detector values at finite height; it does not count a pointwise lower bound repeatedly according to a zero's multiplicity.

**How does averaging the integral relax the length constraint?** Requiring $I=o(1)$ for every parameter carries the convexity loss into the detector length. Counting parameters with a large integral instead permits a critical-line second moment. The following remains a manual derivation (`ARGUED`), without an additional Lean-certification claim.

Write $q=q_{r,\lambda}=c_\lambda r^2$, with $c_\lambda\in\{23,575\}$. At $s=1/2+it$, shifting an integral using the entire completed function's functional equation gives a smooth approximate functional equation (see also Iwaniec–Kowalski, [Analytic Number Theory, Proposition 5.3](https://doi.org/10.1090/coll/053)):

$$
\begin{aligned}
V_s(x)&=\frac1{2\pi i}\int_{(2)}
 e^{w^2}\frac{\Gamma_{\mathbb C}(s+w)}{\Gamma_{\mathbb C}(s)}x^{-w}\frac{dw}{w},\\
L_{r,\lambda}(s)
 &=\sum_{n\ge1}\frac{a_n\xi_{r,\lambda}(n)}{n^s}V_s(n/\sqrt q)\\
 &\quad+\Omega_{r,\lambda}(t)
 \sum_{n\ge1}\frac{a_n\xi_{r,\bar\lambda}(n)}{n^{1-s}}V_{1-s}(n/\sqrt q),\\
\Omega_{r,\lambda}(t)
 &=\omega_{r,\lambda}q^{1/2-s}
 \frac{\Gamma_{\mathbb C}(1-s)}{\Gamma_{\mathbb C}(s)},
 \qquad |\Omega_{r,\lambda}(t)|=1.
\end{aligned}
$$

Here $a_n$ is real. For any fixed $C,A>0$ and $0<\eta<1$, both sums can be truncated at $J=\lfloor X^{1+\eta}\rfloor<X^2$, with error $O_{A,C,\eta}(X^{-A})$ for $|t|\le C\log X$. Moving the integral for $V_s$ to any fixed positive real part gives arbitrarily rapid power decay for large $x$; moving it to $-1/4$ crosses $w=0$ and gives $V_s(x)=1+O((1+|t|)^B x^{1/4})$. The same shifts give $|xV_s'(x)|\ll(1+|t|)^B\min\{x^{1/4},x^{-2}\}$ for some fixed $B$. Thus the weights' total variation in $x$ is at most a fixed power of $1+|t|$, costing only logarithms at the required heights. Partial summation removes these conductor-dependent weights in favor of maximal prefix sums whose coefficients are independent of $r$; the original varying weights cannot be passed directly to the large sieve. Bound the two sums separately before squaring, so the varying root number needs no cancellation estimate.

On the critical line, the absolute square-class energy satisfies

$$
\sum_{d\le J\text{ squarefree}}
 \left(\sum_{m\le\sqrt{J/d}}
 \frac{|a_{dm^2}|}{\sqrt d\,m}\right)^2
 \ll_\varepsilon J^\varepsilon.
$$

This follows directly from $|a_n|\le\tau(n)\ll_\varepsilon n^\varepsilon$, the harmonic-sum bound, and $\sum_{d\le J}d^{-1}\ll\log(2J)$; inserting $\log n$ costs only logarithms. Absolute-coefficient energy also bounds disjoint interval partitions at each level, so the preceding binary prefix argument applies. Apply the large sieve to the unweighted prefix polynomials and their $t$ derivatives, then the same Sobolev inequality, to obtain

$$
\sum_{r\in\mathcal R_X}\sum_{\lambda\in\mathcal X_5}
 \sup_{|t|\le C\log X}|L_{r,\lambda}(1/2+it)|^2
 \ll_{C,\varepsilon}X^{1+\varepsilon}.
$$

More precisely, the initial bound is $(XJ)^\varepsilon(X+J)$ times logarithmic factors; choose $\eta$ and the input $\varepsilon$ sufficiently small, then rename the final exponent. Sobolev is applied only to the unweighted prefixes: differentiation inserts $\log n$, without differentiating the weights or $\Omega$. The cutoff $J<X^2$ ensures that $r$ does not divide a square part, preserving the exact square-class identity. All primitive local factors, including the factor at $23$, remain in the coefficients.

Now interpret $I(\beta+i\gamma;y,D)$ by its vertical-integral expression, which is defined even when the argument is not a zero. For $1\le D\le X$ and $2\le y\le X^2$,

$$
\begin{aligned}
\mathcal E_X(\sigma,T;y,D)
 &:=\sum_{r\in\mathcal R_X}\sum_{\lambda\in\mathcal X_5}
 \sup_{\substack{\sigma\le\beta<1\\|\gamma|\le T}}
 |I_{r,\lambda}(\beta+i\gamma;y,D)|^2\\
 &\ll_{\sigma,T,\varepsilon}X^{1+\varepsilon}D y^{1-2\sigma}.
\end{aligned}
$$

Use the line $\operatorname{Re}w=1/2-\beta$: there $|M(1/2+it;D)|\ll\sqrt D(1+\log D)$, and $|\Gamma(1/2-\beta+iv)|$ has a common integrable exponentially decaying envelope for $\sigma\le\beta<1$. For $|v|\le C\log X$, Cauchy's inequality and the maximal $L$ second moment give the bound, with $y^{1-2\beta}\le y^{1-2\sigma}$. Convexity and Gamma decay control the tails; choosing a sufficiently large fixed $C$ makes their total squared contribution $O(X^{-A}D y^{1-2\sigma})$. This controls the supremum over the rectangle, rather than only a preselected zero.

**Which count suffices for selection at finite height?** Fix $1/2<\sigma<1$, $T\ge1$, and $X\ge2$, and set

$$
\begin{aligned}
\mathcal R_X&=\{r:X<r\le2X,\ r\text{ prime},\ r\equiv7\pmod{40}\},\\
N_{r,\lambda}(\sigma,T)
 &=\sum_{\substack{L_{r,\lambda}(s)=0\\\sigma\le\operatorname{Re}s<1,\ |\operatorname{Im}s|\le T}}
      m_{r,\lambda}(s),\\
Z(X;\sigma,T)&=\sum_{r\in\mathcal R_X}\sum_{\lambda\in\mathcal X_5}
                         N_{r,\lambda}(\sigma,T).
\end{aligned}
$$

These functions remain entire: the norm-pullback character has order dividing $4$ and cannot cancel the order-three character $\psi$. The count retains analytic multiplicities, and each auxiliary prime with a bad zero contributes at least $1$. Thus the number of bad primes is at most $Z(X;\sigma,T)$. The prime number theorem in a fixed residue class gives $\#\mathcal R_X\sim X/(16\log X)$. A sufficient finite-scale condition and one sufficient asymptotic target are, respectively,

$$
\begin{aligned}
Z(X;\sigma,T)&<\#\mathcal R_X,\\
Z(X;\sigma,T)&=o_{\sigma,T}(X/\log X).
\end{aligned}
$$

The first line ensures that at least one $r$ makes all four functions simultaneously nonzero throughout the specified region; the second line is established below for every fixed $\sigma>1/2$. A bad-prime count of $o(X)$ alone does not suffice, since the candidate primes themselves number only about $X/\log X$. The parameter also matters: with conductor cap $Y=2300X^2$ for this family, a bound $O_{\sigma,T}(Y^\theta)$ automatically supplies the needed saving only for $\theta<1/2$; at $\theta=1/2$, a sufficient logarithmic saving is still required.

Passing from detection to counting remains a manual derivation (`ARGUED`). Let $B_X(\sigma,T)$ count the auxiliary primes $r$ for which at least one $L_{r,\lambda}$ has a zero in the specified region. Only the tail budget must be uniformly at most $1/8$. If a bad parameter has integral supremum greater than $1/8$, it contributes at least $1/64$ to $\mathcal E_X$; otherwise zero detection makes it contribute at least $1/16$ to $\mathcal A_X$. Hence $B_X\le64\mathcal E_X+16\mathcal A_X$. Handle multiplicities separately with Jensen's formula: center the disks at $2$, with inner radius $R=T+3$ and outer radius $2R$. The Euler product gives $|L_{r,\lambda}(2)|\ge\zeta(2)^{-2}$; the functional equation, convexity, and polynomial growth on a fixed disk give $\log|L_{r,\lambda}(s)|\ll_T\log X$ on the outer circle. The inner disk contains the required rectangle, so Jensen's formula gives $N_{r,\lambda}(\sigma,T)\ll_T\log X$, including all analytic multiplicities. Consequently,

$$
\begin{aligned}
Z(X;\sigma,T)&\ll_T B_X(\sigma,T)\log X\\
 &\ll_{\sigma,T,\varepsilon}(XN)^\varepsilon
 \bigl(XD^{1-2\sigma}+N^{2-2\sigma}+XD y^{1-2\sigma}\bigr).
\end{aligned}
$$

Again rename the arbitrarily small $\varepsilon$ to absorb $\log X$. Put $\delta=2\sigma-1\in(0,1)$ and take

$$
\begin{aligned}
D&=\lfloor X^{\delta/2}\rfloor,\qquad y=X,\\
N&=\left\lceil2X\log(128\zeta(2)^4X^2)\right\rceil<X^2,\\
XD^{1-2\sigma}&\ll_\sigma X^{1-\delta^2/2},\\
N^{2-2\sigma}&\ll_\sigma X^{1-\delta}(\log X)^{1-\delta},\\
XD y^{1-2\sigma}&\le X^{1-\delta/2},\\
\kappa&=\delta^2/4>0,\\
Z(X;\sigma,T)&\ll_{\sigma,T}X^{1-\kappa}
 =o_{\sigma,T}(X/\log X).
\end{aligned}
$$

All lengths are independent of $r$; this $N$ meets the tail budget and, for sufficiently large $X$, all length constraints. Choose the input $\varepsilon$ sufficiently small to absorb logarithmic losses and obtain the last line. Thus every fixed $\sigma>1/2,T$ admits simultaneous zero avoidance for the four twists. For comparison, the shifted pointwise contour proof above already covers every fixed $1/2<\sigma<1$, whereas the averaged integral budget removes the requirement to bound the integral uniformly below $1/8$. The conclusion supplies neither uniformity over all heights nor a prime-error bound for the same parameter.

For the averaged estimate at fixed $\sigma\in(1/2,1)$ and $T$ (`ARGUED`), write $D\asymp X^\beta$ and $y=X^\alpha$. The three bare exponents $1-\delta\beta$, $(1-\delta)\alpha$, and $1+\beta-\delta\alpha$ have weighted mean $1-\delta^2$ with respective weights $1-\delta,\delta^2,\delta(1-\delta)$. They meet at $\beta=\delta$ and $\alpha=1+\delta$. [#3625](https://github.com/the-omega-institute/trureturing-books/issues/3625#issuecomment-7255233460)

With $D=\lfloor X^\delta\rfloor$, $y=X^{1+\delta}$ and $N=\lceil2y\log(128\zeta(2)^4y^2)\rceil$, one has $D=o(N)$ and $N=o(X^2)$ for fixed $0<\delta<1$. The stated tail bound is at most $1/(8e^2)$. [#3625](https://github.com/the-omega-institute/trureturing-books/issues/3625#issuecomment-7255233460)

Thus $Z(X;\sigma,T)\ll_{\sigma,T,\eta}X^{1-\delta^2+\eta}$ for every $\eta>0$. The supremal saving in this estimate is $\delta^2$, precisely four times $\delta^2/4$. [#3625](https://github.com/the-omega-institute/trureturing-books/issues/3625#issuecomment-7255233460)

Put $\delta=2\sigma-1$. For $T=X^\theta$ with $0\le\theta<1$, apply Jensen in each unit height strip and sum the detector moments over those strips. The Sobolev intervals have bounded overlap. In the Mellin remainder, the approximate functional equation has effective length $XT$ up to $X^\varepsilon$ losses and its weights have bounded total variation after rescaling by that length. With $D\asymp X^\beta$ and $y=X^\alpha$ the three exponents are $1+\theta-\delta\beta$, $\theta+(1-\delta)\alpha$, and $1+2\theta+\beta-\delta\alpha$. The last term uses the pointwise quadratic large sieve integrated in height. [#3679](https://github.com/the-omega-institute/trureturing-books/issues/3679#issuecomment-7258772530)

For $Z(X;\sigma,T)\ll_{\sigma,\theta,\varepsilon}X^{1-\kappa+\varepsilon}$ the optimal saving from these three exponents is $\kappa=\delta^2-(1+\delta-\delta^2)\theta$ while $\theta\le\min(\delta/(1-\delta),(1-\delta)/\delta)$. At $\theta>\delta/(1-\delta)$ it is $\kappa=\delta-(2-\delta)\theta$, and at $\theta>(1-\delta)/\delta$ it is $\kappa=[2\delta^2-(1+2\delta)\theta]/(1+\delta)$. The latter two regimes put the optimum at $\beta=0$ and at the limiting length $\alpha=2$, respectively. [#3679](https://github.com/the-omega-institute/trureturing-books/issues/3679#issuecomment-7258772530)

These exponents give simultaneous zero avoidance for a selected auxiliary prime across the four twists in the rectangle $\sigma\le\operatorname{Re}s<1$, $|\operatorname{Im}s|\le T=X^\theta$, whenever $\theta<\delta^2/(1+\delta-\delta^2)$ for $0<\delta\le1/\sqrt2$, or $\theta<2\delta^2/(1+2\delta)$ for $1/\sqrt2\le\delta<1$. The separate pointwise contour condition has ceiling $\theta<\delta$. A residue comparison at the selected prime still requires a separate prime-error estimate (and fixed-target residue quantifiers remain as below). [#3679](https://github.com/the-omega-institute/trureturing-books/issues/3679#issuecomment-7258772530)

The quantifiers fix the strip and height before choosing $X,r$. Given a hypothetical zero $s_0=\beta+i\gamma$ with $1/2<\beta<1$, choose $1/2<\sigma\le\beta$ and $T\ge\max\{1,|\gamma|\}$. If the selection condition holds, then $M_r(s_0)=\sum_\lambda m_{r,\lambda}(s_0)=0$, while $L(s_0,\rho)=0$ gives $M_0(s_0)\ge1$. The same character average consequently yields

$$
\operatorname*{Res}_{s=s_0}
 \bigl(\mathcal P_{\rho,5}-\mathcal P_{\rho_r,5}\bigr)
 =-\frac{M_0(s_0)-M_r(s_0)}4
 =-\frac{M_0(s_0)}4\ne0.
$$

This explains how to prevent cancellation; it does not yet exclude the zero. For the same selected $r$, one must still prove a prime-error bound making the difference holomorphic in $\operatorname{Re}s>1/2$, such as $\Delta_r(x)=O_r(\sqrt{x}\log^2x)$, where $\Delta_r$ replaces $\rho_7$ by $\rho_r$ in the definition of $\Delta_7$. The density bound supplies selection for every fixed $\sigma>1/2,T$; it requires no single $r$ to handle all heights, and supplies neither uniform constants as $\sigma\downarrow1/2$ nor an effective least $r$. [The arithmetic tests that follow](appendix-b-cm-arithmetic-tests.md#sec-ou-appb-cm-quadratic-averages) average these discrepancies directly to test whether prime-error control accompanies the selection.

This example identifies the same factor requiring new zero control in four languages: cubic Dedekind, imaginary-quadratic Hecke, two-dimensional dihedral Artin, and weight-one modular forms. Both factors are holomorphic in the open critical strip, so zero multiplicities of $\zeta_F$ are the sum of those of $\zeta$ and $L_K(s,\psi)$; the established Dirichlet GRH controls the former. Constructing the modular form and proving these identities do not resolve GRH for the new factor, general Hecke/Dedekind/Artin GRH, simplicity of zeros, or the independent human-proof problem.
