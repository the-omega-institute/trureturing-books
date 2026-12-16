# H.5 Can an Independent Quadratic Factor Split Off from the Sixteen-Slot Wall at Fixed Links? {#sec-ou-apph-h16-quadratic-factor}

Can we extract even one independent free fermion mode from the [sixteen-slot mirror wall](ch07-chiral-three-generations.md#sec-ou-ch07-smg-fock-gap-and-wall-stability) by any change of creators and annihilators preserving the canonical anticommutation relations (CAR)? **For fixed links and positive interaction strength, no unitary can do so when hopping is sufficiently small.** One hopping interval works for all finite open boxes.

For a free mode with energy difference $\omega>0$, the empty and occupied states have opposite phases at time $\pi/\omega$. Independence supplies such a pair for every energy level of the rest of the system. The trace of the evolution operator vanishes. On the wall, many occupation patterns block both creation and annihilation, keeping the site trace far from zero. Once we connect the sites, can this difference persist long enough?

## H.5.1 A spectral test for arbitrary unitary identifications {#sec-ou-apph-h16-factor-test}

This is a written argument (ARGUED). Take any nonempty finite open rectangular box $\Lambda\subset\mathbb Z^3$ as in [H.3.1](appendix-h-h16-euclidean-regulator.md#sec-ou-apph-h16-thermal). Its integer side lengths are $\ell_i\ge1$. The nearest-neighbor edge set $E$ counts each edge once without wraps. The site count, edge count and maximum degree are

$$
\begin{aligned}
N&=\prod_i\ell_i,\qquad m=\sum_i(\ell_i-1)\prod_{j\ne i}\ell_j,\\
d&=\sum_i\min(2,\ell_i-1)\le6 .
\end{aligned}
$$

We can maximize the number of neighbors in each coordinate simultaneously. Take $G_6=S(U(3)\times U(2))$, $D=\mathbb C^3\oplus\mathbb C^2$, $R_{16}=\wedge^2D\oplus D^*\oplus\mathbf1$ and $L=R_{16}\otimes I_2$. Use the species, basis and slot order of [H.4.1](appendix-h-h16-common-sources.md#sec-ou-apph-h16-gates) on boxes of arbitrary size. At each site retain spins $0,1$ in each of the sixteen slots. The creation word runs in increasing slot order. In each bracket $|s|$ counts the ones in its $2p$ bits. The site creation operator is

$$
\begin{aligned}
A&=\sum_{s\in\{0,1\}^{16}} T_6(s_1,\ldots,s_{12})\\
 &\quad{}\times T_2(s_{13},\ldots,s_{16})\prod_{i=1}^{16}c_{i,s_i}^\dagger,\\
T_p(s)&=\mathbf1_{|s|=p}K_p(-1)^r r!(p-r)!,\\
r&=\sum_{i=1}^p s_i,\qquad K_6=36,\quad K_2=1.
\end{aligned}
$$

Work on the full $\mathcal F=\wedge^\bullet(\bigoplus_{x\in\Lambda}\mathbb C^{32})$ before Gauss projection. Fix any $U\in G_6^E$. Transport from $y=x+\hat i$ to $x$ by $U_{xy}$ and back by its inverse. For real hopping $t$ take

$$
\begin{aligned}
H&=H_0+t\sum_{e\in E}h_e,\qquad H_0=\sum_x H_{16,x},\\
H_{16}&=-g(A+A^\dagger),\\
h_e&=c_x^\dagger L(U_{xy})c_y+c_y^\dagger L(U_{xy})^\dagger c_x .
\end{aligned}
$$

An independent quadratic factor means that for some $1\le k\le32N$ there is a complex unitary $F:\mathcal F\to\mathcal F_k\otimes\mathcal K$, where $\mathcal F_k=\wedge^\bullet\mathbb C^k$ and $\dim\mathcal K=2^{32N-k}$, such that for a real energy shift $b$,

$$
H+bI=T,\qquad T=F^\dagger(Q\otimes I+I\otimes M)F .
\tag{1}
$$

We call the proposed modes light without imposing an energy cutoff. Here $Q$ is any even self-adjoint polynomial of degree at most two in the light Majoranas, allowing pairing and even a pure scalar. The remainder $M$ is any self-adjoint matrix. All choices may vary arbitrarily with the box, couplings and field. Put

$$
\begin{aligned}
B&=21\cdot51840^2,\qquad \Delta=g\sqrt B(\sqrt2-1),\\
\alpha&=1-2(2\cdot3^{16}-2^{16})/2^{32}.
\end{aligned}
$$

::: {.theorem #thm-ou-apph-h16-quadratic-factor title="Obstruction to a quadratic factor under arbitrary unitaries at fixed links" status="written-proof" proof="pf-ou-apph-h16-quadratic-factor" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Appendix H.5, quadratic factor obstruction" request="https://github.com/the-omega-institute/trureturing-requests/issues/2209"}
Let $g>0$. For every such box, link field and real energy shift, (1) is impossible at zero hopping. For $m=0$ this holds for every real $t$. For $m>0$ a sufficient range is

$$
|t|\le\max\left\{\frac{\Delta}{64m},\frac{\Delta}{1024d}\right\}.
\tag{2}
$$

Hence $|t|\le\Delta/6144$ works simultaneously for all boxes. Throughout these ranges $H$ has a simple ground state and total gap at least $\Delta/2$. Every candidate $T$ in (1) satisfies

$$
\|T-(H+bI)\|\ge
\Delta\min\left\{\frac14-\frac{\pi}{14},\frac{(\alpha/2)^N}{7}\right\}.
\tag{3}
$$

This is the operator norm. The result covers all $*$-automorphisms of the full complex CAR, including nonlinear changes of the original generators. If $g=0$, a split exists for every real $t$ and every allowed $k$. In that case a scalar $Q$ is possible exactly when $k$ does not exceed the nullity of the one-body hopping matrix including $t$.
:::

::: {.proof #pf-ou-apph-h16-quadratic-factor}
**From changes of fields to matrix factors.**

By the [matrix-unit argument of H.4.8](appendix-h-h16-common-sources.md#sec-ou-apph-h16-car), the CAR on $n$ modes leave at most $4^n$ monomials after normal ordering. Inserting the vacuum projection $\prod_i(1-c_i^\dagger c_i)$ between an increasing creation word and the adjoint of another gives every $|I\rangle\langle J|$. This gives a faithful representation onto the full matrix algebra of size $2^n$.

Any complete replacement of the fields satisfying the unital CAR in the same dimension gives a complex-linear $*$-automorphism. A nonzero kernel would contain every matrix unit by isolating a nonzero entry with units on the left and right, contradicting unitality. Equal dimensions then turn injectivity into surjectivity.

More generally let $E_{ij}$ be the matrix units of a unital copy of the $k$-mode algebra and put $\mathcal K=\operatorname{ran}E_{11}$. Since $E_{1i}E_{j1}=\delta_{ij}E_{11}$ and $\sum_i E_{ii}=I$, the map $|i\rangle\otimes v\mapsto E_{i1}v$ sends the copies of $\mathcal K$ isometrically onto orthogonal spaces spanning the whole space. The subalgebra becomes the first factor. Commuting with the diagonal units forces block diagonality, and commuting with the other units makes the blocks equal. The commutant is exactly the second factor.

For $k=n$ the multiplicity is one. Applying the construction to the images of the original units gives a unitary implementation. Conversely, after a reference identification of occupation bases, conjugation by any $F$ gives an automorphism. The matrix units already allow the new fields to be arbitrary polynomials in the old fields subject to the CAR.

**Grading signs.** Identify the remainder with the Fock space of the remaining modes. With the light wedges first, the annihilators are $a_j\otimes I$ and $J_L\otimes b_j$. Crossing the occupied light modes supplies $J_L=(-1)^{N_L}$. Write $J_M$ for mirror parity. Even terms have no string. Even if a graded remainder reads $I\otimes M_{\rm ev}+J_L\otimes M_{\rm od}$, conjugation by

$$
\frac{I+J_L}{2}\otimes I+\frac{I-J_L}{2}\otimes J_M
$$

removes the string and preserves $Q$, since on the negative light parity block $J_M$ reverses exactly the odd part. Intertwining the parity automorphisms gives $F(-1)^{N_f}F^\dagger=\pm J_L\otimes J_M$, as implementers of one conjugation differ by a scalar and parities square to one. Preserving the parity operator itself selects the plus sign. Gauge intertwining and locality can only restrict the choices.

We will also put any set $S$ of sites first, reordering occupation wedges with the permutation sign. Embedding a local matrix via the original fields of $S$ then gives that matrix tensored with the outside identity. Grouping a larger set first and then $S$ within it has the same effect, since it does for each generator. Averaging under parity expresses even matrices as sums of even words. Thus disjoint even matrices commute and act on separate factors in grouped order, including on odd states.

**Every positive frequency forces a trace zero.** Write $\tau(X)=\operatorname{Tr}(X)/\dim\mathcal H$ on the full space $\mathcal H$ in use. Let $\phi_X(s)=\tau(e^{-isX})$ for real time $s$, without temporal transport, parity insertion or projection. An energy shift adds just a phase.

Take $\gamma_{2j-1}=a_j^\dagger+a_j$ and $\gamma_{2j}=i(a_j-a_j^\dagger)$. They are Hermitian with anticommutators $2\delta_{ab}I$ and $i\gamma_{2j-1}\gamma_{2j}=1-2a_j^\dagger a_j$. In the conventions of Bravyi [1, §II, (1)–(5)], with the scalar retained explicitly,

$$
\begin{aligned}
Q&=qI+\frac i4\sum_{a,b=1}^{2k}K_{ab}\gamma_a\gamma_b,\\
&q\in\mathbb R,\qquad K=-K^t\in\mathbb R^{2k\times2k}.
\end{aligned}
$$

Diagonal products are scalars and distinct products are skew-adjoint and antisymmetric, so taking the Hermitian part yields this form. The linear relations to creators and annihilators are invertible, hence pairing is included.

For a positive eigenvalue $\omega^2$ of $-K^2=K^tK$ take a real unit eigenvector $v$. The orthonormal pair $v,-Kv/\omega$ gives the block $\left(\begin{smallmatrix}0&\omega\\-\omega&0\end{smallmatrix}\right)$. Skewness preserves its orthogonal complement. Continue taking blocks and pair the remaining even-dimensional kernel arbitrarily. In orthogonal coordinates the new Majoranas $\eta$ still satisfy the same anticommutation relations, giving

$$
Q=qI+\sum_j\frac{\omega_j}2 Z_j,\qquad
Z_j=i\eta_{2j-1}\eta_{2j},\quad\omega_j\ge0 .
$$

The $Z_j$ are commuting Hermitian involutions. Conjugation by $\eta_{2j-1}$ flips just the $j$th sign. All $2^k$ joint sign spaces therefore have equal dimension, necessarily one, regardless of orientation or repeated frequencies. Thus

$$
\phi_Q(s)=e^{-isq}\prod_j\cos(s\omega_j/2).
\tag{4}
$$

Compare Klich [2, §§II–III, (6), (15)–(18), Remark 1]. The real skew coefficients $sK/4$ occur in the real-time exponent after removing the scalar. The Hamiltonian requires the factor $i$. Taking the trace block by block avoids a square-root sign choice for a determinant and division by zero in a Pfaffian ratio.

Equation (1) requires the spectrum with multiplicities to consist of all sums of the energy of a light sign pattern and an eigenvalue of $M$. For unrestricted unitary identifications this suffices too, by matching orthonormal eigenbases. Thus $e^{-isb}\phi_H(s)=\phi_Q(s)\phi_M(s)$. With $a$ zero frequencies the ground multiplicity is $2^a$ times that of $M$, with $a=k$ for a scalar.

Thus a simple total ground state with gap $G>0$ forces every frequency to be positive. Flipping any one sign at a product ground state costs $\omega_j\ge G$. For $k\ge1$ equation (4) forces

$$
\phi_H(\pi/\omega_j)=0,\qquad 0<\pi/\omega_j\le\pi/G .
\tag{5}
$$

The normalized trace of a finite remainder is bounded and cannot cancel this zero.

**The site gap and trace.** The [pure-term calculation in H.4.3](appendix-h-h16-common-sources.md#pf-ou-apph-h16-site-products) gives $b_*=B$. The two brackets together give $\binom{12}6\binom42=5544$ nonzero words. Taking spin zero on $Q_{\rm quark},L_{\rm lep}$ and one elsewhere gives coefficient $+51840$. For each bracket the $\binom{p}{r}^2$ terms with $r$ ones in the first $p$ positions contribute $(K_p p!)^2$ to its squared norm, with $p=6,2$. Sum over $r=0,\ldots,p$ and multiply the two squared norms to obtain $B$.

Put $v=A|0\rangle/\sqrt B$. Both values of $p$ are even, so complementary words have equal coefficients. Only the complement can fill the site. Interleaving requires $120$ crossings and sorting within slots eight more. Thus the filling sign is $(-1)^{120+8}=1$ and that for reversing the adjoint word is $(-1)^{120}=1$. On inputs with all slots singly occupied, $A$ and $A^\dagger$ act as $\sqrt B|32\rangle\langle v|$ and $\sqrt B|0\rangle\langle v|$, respectively. On $|0\rangle,v,|32\rangle$ the matrix of $A+A^\dagger$ is a three-state chain with edge weights $\sqrt B$ and characteristic polynomial $\lambda(\lambda^2-2B)$.

The [occupation blocks at the end of the proof in H.4.6](appendix-h-h16-common-sources.md#pf-ou-apph-h16-species-ward) are independent of the magnetic inertia counts. Both terms kill configurations with a double and an empty slot, and also the all-single subspace perpendicular to $v$. Each remaining pair of spaces corresponds to a proper nonempty slot set $S$. Creation takes singles on $S$ and empties elsewhere to doubles on $S$ and singles elsewhere. The input fixes the complementary spins on $S$, the output the other spins. Each coefficient occurs once. Squaring the two-way block gives the two Gram matrices, so its eigenvalues have modulus at most the Frobenius norm $\sqrt B$ of the flattening.

This bound is attained. After the input at $i\in S$ crosses the $16-i$ later creators, only its own slot needs sorting. The sign therefore depends only on the input. Take $S$ to be the twelve quark slots. The signed $T_6$ depends only on the input and $T_2$ only on the output. The matrix has rank one with sole nonzero singular value $\sqrt B$, and the two-way block has both signs. Hence

$$
\begin{aligned}
E_*&=-g\sqrt{2B},\qquad
\Omega_x=(|0\rangle+\sqrt2\,v+|32\rangle)/2,\\
E_{\rm next}&=-g\sqrt B,\qquad E_{\rm next}-E_*=\Delta .
\end{aligned}
$$

The ground state is unique and even. By the species determinant calculation of H.4.1, spin symmetry within each species makes the gauge indices alternate. The factor on $A$ is $\det R_{16}=(\det D)^{4-1}=1$, since each defining eigenvalue occurs in four pairs and the dual contributes the inverse determinant. The vacuum is invariant, as is the filled state by $\det L=1$. Thus the ground state is a gauge singlet.

Each slot has four states. The no-double and no-empty classes have $3^{16}$ configurations each and overlap in $2^{16}$. Their union spans a space of dimension $R_0=86\,027\,906$. On the orthogonal complement $H_{16}=0$, and self-adjointness makes both spaces reducing. Put $D_0=2^{32}$. The complement contributes $D_0-R_0$ to the trace and the rest can cancel at most $R_0$. For all real times,

$$
z(s)=\phi_{H_{16}}(s),\qquad
|z(s)|\ge1-2R_0/D_0=\alpha>7/8 ,
$$

since $R_0<D_0/16$. At zero hopping the even site operators act on separate tensor factors and excitation energies add. Hence $\Omega=\bigotimes_x\Omega_x$ is the unique ground state up to phase, the gap is $\Delta$ and the trace $z(s)^N$ never vanishes, contradicting (5). The case $m=0$ is exactly $N=1$, with arbitrary $t$.

**Gap from the edge count.** Assume $m>0$ from now on. By H.3.1 the endpoint one-body matrix $q_e$ has off-diagonal blocks $L(U_{xy})$ and its adjoint, and zero diagonal blocks. It squares to the identity and is traceless, with $32$ eigenvalues of each sign. Extend it by zero outside. Substitution of an orthonormal eigenbasis expresses $h_e=d\Gamma(q_e)$ as the sum of eigenvalues times occupation numbers. Filling one sign space attains the norm. Under normalized trace all occupation words have equal weight, so the bits are independent and fair. The signed sum has mean zero and variance $64/4$. Thus

$$
\|h_e\|=32,\qquad \tau(h_e^2)=16 .
\tag{6}
$$

Put $\delta=32m|t|$, so $\|H-H_0\|\le\delta$. Every Rayleigh quotient decreases by at most $\delta$. By min-max the second level in increasing order with multiplicity is at least $NE_*+\Delta-\delta$. The trial state $\Omega$ is even at every site, and each hop flips both endpoint parities. Its expectation therefore vanishes, giving a ground energy at most $NE_*$. For $|t|\le\Delta/(64m)$, equivalently $\delta\le\Delta/2$, the ground state is simple and the gap at least $\Delta/2$, including equality.

**Which hops survive the trace?** For $Y\subseteq\Lambda$ retain just its sites and induced edges to define $H_Y,H_{0,Y}$. Fix $0\le s\le7/\Delta$ and set

$$
Z(Y)=\phi_{H_Y}(s)/z(s)^{|Y|},\qquad Z(\varnothing)=1 .
$$

In the interaction picture, differentiating the finite spectral decompositions and applying the product rule gives

$$
\begin{aligned}
V_Y(v)&=e^{ivH_{0,Y}}e^{-ivH_Y},\qquad V_Y(0)=I,\\
V_Y'(v)&=-it\sum_{e\subset Y}h_e(v)V_Y(v),\\
h_e(v)&=e^{ivH_{0,Y}}h_e e^{-ivH_{0,Y}} .
\end{aligned}
$$

Iterate the integral equation. The order-zero term of $Z$ is one. At order $r$ sum over ordered edge lists $(e_1,\ldots,e_r)$, each contributing

$$
\frac{(-it)^r}{z(s)^{|Y|}}
\int_{s\ge v_1\ge\cdots\ge v_r\ge0}
\tau\left(e^{-isH_{0,Y}}\prod_{j=1}^r h_{e_j}(v_j)\right)d^r v .
\tag{7}
$$

The product runs from left to right in increasing $j$. Time order partitions the cube up to null faces, giving simplex volume $s^r/r!$. The remainder after order $r$ ends with a unitary $V_Y(v_{r+1})$. Before tracing and dividing, (6) bounds its norm by $(s\delta)^{r+1}/(r+1)!$. This tends to zero by the ratio test. The same bounds divided by the modulus of the fixed nonzero site product give absolute convergence, permitting regrouping.

Outside site evolution commutes with the hop, so $h_e(v)$ remains an even matrix on its endpoints. Put the union $S$ of endpoints first. The wedge signs are accounted for even when the groups were interlaced. The outside contributes only $z(s)^{|Y|-|S|}$, cancelling the corresponding denominator.

Conjugation by a single site's parity inside the trace negates precisely the hops incident there. Thus surviving lists have even degree at each vertex, counting repeated edges. For $r>0$ the degree sum is $2r$, so $|S|\le r$. The box is bipartite and the degrees on one side sum to $r$, so $r$ is even.

**Trace in the edge-count range.** Take $r\ge2$. On $S$ use the normalized Hilbert–Schmidt norm $\|X\|_{2,\tau}^2=\tau(X^\dagger X)$. The free unitary times the first hop has Hilbert–Schmidt norm $4$ in this normalization. By $\|XY\|_{2,\tau}\le\|X\|\|Y\|_{2,\tau}$ and (6) on the last hop the remaining product has norm at most $32^{r-2}\cdot4$. Cauchy–Schwarz bounds the trace by $16\cdot32^{r-2}$. After spectator cancellation the reciprocal denominator has modulus at most $\alpha^{-|S|}\le\alpha^{-r}$. There are at most $m^r$ lists, so

$$
\begin{aligned}
|Z(\Lambda)-1|
&\le\frac1{64}\sum_{j\ge1}\frac{(s\delta/\alpha)^{2j}}{(2j)!}\\
&=\frac{\cosh(s\delta/\alpha)-1}{64}.
\end{aligned}
$$

For $\delta\le\Delta/2$ we have $s\delta/\alpha\le7/(2\alpha)<4$. Since $j!\ge2^{j-1}$ with strict inequality for $j\ge3$, the exponential series gives $\mathrm e<3$. Thus $\cosh4<(81+1)/2=41$, giving $|Z(\Lambda)|>3/8$.

**Trace from the maximum degree.** Now assume only $|t|\le\Delta/(1024d)$. To remove the dependence on the total number of edges, separate disconnected components. Group (7) by edge multiplicities $n_e$ with $r=\sum_e n_e>0$. There are $r!/\prod_e n_e!$ orderings. The operator norm alone bounds the modulus of the total contribution of each surviving multiset by

$$
\frac{(32|t|s)^r}{|z(s)|^{|S|}\prod_e n_e!}
\le\frac{x^r}{\prod_e n_e!},\qquad x=\frac{32|t|s}{\alpha}.
$$

Let $w(S)$ sum the actual complex contributions of connected multigraphs with vertex set exactly $S$, taking zero for $|S|<2$. Cancellation outside makes it independent of the choice of $Y$ containing $S$.

For a disconnected multiset, reorder whole components. The even hops act within their components and the free evolution factors, so the normalized traces multiply. For fixed orders within components, their time simplices have a product partitioned up to ties by all shuffles. Each edge belongs to just one component, so this counts every global list once even with repetitions. Integration thus gives the product of the component contributions.

Separate the case where a designated $a\in Y$ is absent and group the rest by its component to obtain

$$
Z(Y)=Z(Y\setminus\{a\})+
\sum_{a\in S\subseteq Y}w(S)Z(Y\setminus S).
\tag{8}
$$

A connected even-degree multigraph containing $a$ admits a closed tour from $a$ using precisely the edge multiset. Follow unused edges until stuck. Parity forces a return to the start. If edges remain, connectivity lets us splice in another tour from a visited vertex, continuing until exhausted. The underlying graph is simple, so the final step back to $a$ is forced. Each of the first $r-1$ steps has at most $d$ choices. A vertex sequence determines its multiset, giving at most $d^{r-1}$ multisets. Since $|S|\le r$,

$$
\begin{aligned}
\sum_{S\ni a}|w(S)|2^{|S|-1}
&\le\sum_{r\ge2}d^{r-1}2^{r-1}x^r\\
&=\frac{2dx^2}{1-2dx}<\frac12 .
\end{aligned}
$$

Even at both time and hopping endpoints, $2dx\le7/(16\alpha)<1/2$. Thus the geometric sum is at most $x<1/(4d)$.

Induct on $|Y|$ from the empty set. For every $a\in Y$,

$$
\left|\frac{Z(Y)}{Z(Y\setminus\{a\})}-1\right|<\frac12 .
$$

The denominator is nonzero by induction. Delete $S\setminus\{a\}$ from $Y\setminus\{a\}$ one vertex at a time. By the smaller-set bounds each deletion increases the modulus by at most a factor of two. Dividing (8) by the denominator now allows the weighted sum bound above, proving the assertion and $Z(Y)\ne0$ even for an empty sum. Multiplying the ratios gives $|Z(\Lambda)|\ge2^{-N}$.

**Gap from the maximum degree.** We still have to exclude a degenerate ground state or an excessively small excitation energy on large boxes. We use the Kirkwood–Thomas method of commuting excitation operators from [Chapter 7, §7.3.4, item 2](ch07-chiral-three-generations.md#sec-ou-ch07-smg-fock-gap-and-wall-stability), now summing output lengths for a common input. We derive the constants here. The similarity used to locate the spectrum need not be unitary.

Put $H_{\rm f}=H_0-NE_*I$. For $I\subseteq\Lambda$ let $P_I$ project onto the sector with factors in $\Omega_x^\perp$ exactly at sites in $I$ and in $\mathbb C\Omega_x$ elsewhere. These products of even site projections resolve the identity orthogonally, with $P_\varnothing=|\Omega\rangle\langle\Omega|$. The operator $H_{\rm f}$ preserves these sectors and its restrictions satisfy $D_I\ge |I|\Delta$.

For an even vector $w_I\in P_I\mathcal F$, put $I$ first and drop the outside ground factors. Denote the local vector by the same symbol. Write $\Omega_I=\bigotimes_{x\in I}\Omega_x$ and embed the local matrix

$$
C_I(w_I)=|w_I\rangle\langle\Omega_I| .
$$

For the empty set use the corresponding scalar times identity. Both vectors are even, hence so is the matrix. Crossing even ground factors costs no sign, giving $C_I(w_I)\Omega=w_I$. It kills input sector $J$ if it meets $I$, and otherwise maps it into $I\cup J$ with norm at most $\|w_I\|$. Putting $I$ first proves this also for odd inputs. Disjoint even matrices commute, and intersecting supports give zero products in either order for these creators. Thus all the creators commute.

Use the sum of sector lengths and its induced operator norm

$$
\begin{aligned}
\|\psi\|_\Sigma&=\sum_J\|P_J\psi\|,\\
\|X\|_\Sigma&=\max_J\sup_{v\in P_J\mathcal F,\ \|v\|=1}
\sum_K\|P_K Xv\|.
\end{aligned}
$$

The second formula follows from the triangle inequality and testing single sectors. This induced norm is submultiplicative. The sector rule and the ground input give $\|C_I(w_I)\|_\Sigma=\|w_I\|$. A hop commutes with outside ground projections. Only the two endpoints can change excitation status, so any one vector $v$ from one sector has at most four output components. Apply Cauchy–Schwarz to their lengths before taking the supremum to get

$$
\sum_K\|P_K h_e v\|\le2\|h_e v\|\le64\|v\|,
\qquad \|h_e\|_\Sigma\le64 .
\tag{9}
$$

**Local similarity.** Let $w$ range over these families of even vectors indexed by nonempty sets. Put

$$
\begin{aligned}
\|w\|_*&=\max_a\sum_{I\ni a}|I|\|w_I\|,\\
C&=\sum_{I\ne\varnothing} C_I(w_I),\\
V(w)&=\sum_e t e^{-C}h_e e^C .
\end{aligned}
$$

Any product of more than $N$ creators has overlapping supports. Hence $e^{\pm C}$ are finite polynomials, inverse by the binomial formula. When conjugating $h_e$ we need retain in $C$ only the sets meeting $e$, since all other terms commute with these and with $h_e$.

The local ground energy has been shifted to zero and the outside terms commute, so $[H_{\rm f},C_I(w_I)]=C_I(D_I w_I)$. The right side still commutes with $C$. Differentiate $e^{-vC}H_{\rm f}e^{vC}$ and integrate from zero to one to obtain

$$
e^{-C}(H-NE_*I)e^C
=H_{\rm f}+\sum_{I\ne\varnothing}C_I(D_I w_I)+V(w).
\tag{10}
$$

Expand $V(w)=\sum_\nu T_\nu$. Each term chooses an edge $e$ and an ordered list of $r$ sets $I_j$ meeting it, the first $p$ on the left of the hop and the rest on the right. Include $r=0$. This even term is supported within $S_\nu=e\cup\bigcup_j I_j$, writing the edge also for its endpoints. By (9),

$$
\|T_\nu\|_\Sigma\le
\frac{64|t|}{p!(r-p)!}\prod_j\|w_{I_j}\| .
$$

Suppose $\|w\|_*\le R$. For a fixed edge the weights $\|w_I\|$ of sets meeting it sum to at most $2R$. To count terms with $a\in S_\nu$, first allow the edge to contain $a$, giving at most $d$ choices. Otherwise mark a position containing $a$, in at most $r$ ways. Its set $I$ allows at most $d|I|$ incident edges. Summing the weight together with these choices costs at most $dR$. Sum the other positions with the edge now fixed.

Summing over $p$ gives $2^r/r!$, so

$$
\begin{aligned}
&\max_a\sum_{\nu:\,a\in S_\nu}\|T_\nu\|_\Sigma\\
&\le64d|t|\sum_{r\ge0}\frac{2^r}{r!}
\big((2R)^r+rR(2R)^{r-1}\big)\\
&=64d|t|(1+2R)e^{4R}=:\mathcal B(R).
\end{aligned}
\tag{11}
$$

The second term starts at $r=1$. Absolute convergence of the exponential series permits extending the nonnegative bound to all orders.

**Removing excitations from the ground column.** On nonempty sectors set

$$
\Phi_I(w)=-D_I^{-1}P_I V(w)\Omega .
$$

All terms preserve total parity. The vector $T_\nu\Omega$ has excitations only within $S_\nu$, and $|I|\|D_I^{-1}\|\le1/\Delta$. Therefore

$$
\begin{aligned}
\|\Phi(w)\|_*&\le
\frac1\Delta\max_a\sum_{\nu:\,a\in S_\nu}
\sum_I\|P_I T_\nu\Omega\|\\
&\le\mathcal B(R)/\Delta .
\end{aligned}
$$

On the same ball the Lipschitz constant is at most $\mathcal B'(R)/\Delta$. Telescope each difference of products, using a difference at one position and either family at the others. The count in (11) allows different families at different positions. In both counts each position contributes one $R$, with a factor of two at ordinary positions and the edge count using $|I|$ at a marked position. Even if the difference occurs at the mark, we just replace the corresponding $R$ by $\|w-w'\|_*$. Summing over the $r$ possible positions gives the derivative term by term, with convergence ensured by the factorial denominators.

Take $R=1/6$. In $\mathrm e^{2/3}$ the second-order term is $2/9$ and subsequent ratios are at most $2/9$. Thus the tail from order two is at most $2/7$ and the sum less than two. For $64d|t|\le\Delta/16$,

$$
\begin{aligned}
\mathcal B(R)/\Delta&<\frac{(4/3)2}{16}=\frac16,\\
\mathcal B'(R)/\Delta&<\frac{(6+8R)2}{16}=\frac{11}{12}.
\end{aligned}
$$

Iteration from zero stays in the ball and successive differences decay geometrically. Finite-dimensional completeness supplies the limit, a fixed point by continuity.

**Bounding the remaining spectrum.** At the fixed point (10) maps $\Omega$ to $E'\Omega$, where $E'=\langle\Omega,V(w)\Omega\rangle$ is real by similarity to a Hermitian operator. Subtract the creators reproducing each term's action on the ground state, including the scalar,

$$
B_\nu=T_\nu-\sum_{I\subseteq S_\nu}C_I(P_I T_\nu\Omega).
$$

Testing the induced norm on $\Omega$ gives $\|B_\nu\|_\Sigma\le2\|T_\nu\|_\Sigma$. This even matrix is supported within $S_\nu$ and kills $\Omega$. Put $S_\nu$ first. The local matrix kills that group's ground state and acts with identity outside, so it kills every sector disjoint from $S_\nu$.

By the fixed point equation the nonempty subtractions sum to $\sum_{I\ne\varnothing}C_I(-D_I w_I)$ and the empty ones to $E'I$. Thus (10) minus $E'I$ is exactly $H_{\rm f}+\sum_\nu B_\nu$. In the decomposition $\mathbb C\Omega\oplus\Omega^\perp$ its first column is zero. Block triangularity identifies the remaining eigenvalues with multiplicities as those of the compression to $\Omega^\perp$. The compression need not be Hermitian, but these eigenvalues are real.

For any eigenvalue $\lambda$ of the compression take a nonzero eigenvector $\psi$ and put $\psi_J=P_J\psi$. If $\lambda<\Delta$, summing over nonempty $J$ gives

$$
\begin{aligned}
&\sum_J(|J|\Delta-\lambda)\|\psi_J\|\\
&\le\sum_J\|(D_J-\lambda)\psi_J\|\\
&\le\sum_J\|\psi_J\|\sum_{\nu:\, S_\nu\cap J\ne\varnothing}
\|B_\nu\|_\Sigma\\
&\le2\mathcal B(R)\sum_J|J|\|\psi_J\|.
\end{aligned}
$$

The first step uses the sector spectral bound. The second uses the compressed equation and sums over input sectors, since dropping the ground component cannot increase length. The last sums (11) over $a\in J$. Since $\sum_J |J|\|\psi_J\|\ge\sum_J\|\psi_J\|>0$, we obtain $\lambda\ge\Delta-2\mathcal B(R)\ge2\Delta/3$. This also holds for $\lambda\ge\Delta$. Thus the original $H$ has simple ground energy $NE_*+E'$ with gap at least $2\Delta/3$. The estimate includes all odd sectors.

**Combining the closed intervals and bounding the distance.** The edge-count bound $|t|\le\Delta/(64m)$ and the degree bound $|t|\le\Delta/(1024d)$ each control both trace and gap on an interval centered at zero. Their union gives (2), with a simple ground state and $G\ge\Delta/2$. Since $d\le6$, a common sufficient radius is $\Delta/6144$, without any claim of optimality. All bounds are independent of the link field. Both arguments also give

$$
|\phi_H(s)|\ge(\alpha/2)^N,\qquad |s|\le7/\Delta .
\tag{12}
$$

Use $3/8>2^{-N}$ for $N\ge2$ in the edge-count range and the vertex deletion bound in the degree range. With no edges use the site bound directly. Take complex conjugates for negative times. Since $\pi/G\le2\pi/\Delta<7/\Delta$, (12) rules out (5).

Let $\epsilon=\|T-(H+bI)\|$. If $\epsilon<\Delta(1/4-\pi/14)$, min-max bounds the movement of each of the two lowest levels by $\epsilon$. Thus $T$ has a simple ground state and gap at least $\Delta/2-2\epsilon>\pi\Delta/7$. The reasoning of (5) gives a trace zero for $T$ at some $0<s\le7/\Delta$. Differentiate

$$
e^{-i(s-v)T}e^{-iv(H+bI)}
$$

with respect to $v$ and integrate from zero to $s$. The derivative sandwiches $i(T-H-bI)$ between two unitaries, so the normalized traces differ by at most $s\epsilon$ in modulus. At that zero (12) gives $\epsilon\ge\Delta(\alpha/2)^N/7$. The other case already gives the first lower bound, proving (3). This positive bound deteriorates with volume. It concerns the entire generator and leaves low-energy approximations open.

**Empty factor and free limit.** For $k=0$ the light space is one-dimensional and a scalar always works, leaving the whole generator in the remainder. An empty box has no room for a nonempty factor. For $g=0$ and $k=32N$ take the identity identification, trivial remainder and $Q=t\sum_e h_e+bI$. This leaves all fields, adjoints and independent sources unchanged and preserves parity and the gauge action. Gauge covariance of the shifted family requires gauge-invariant $b$. The pointwise spectral argument allows any real $b$. For $t=0$ or $m=0$ the free generator is scalar.

For general $k$ let the columns of the unitary $P$ be orthonormal eigenvectors of $t\sum_e q_e$ with eigenvalues $\lambda_j$. Apply the sum of exterior powers $\Gamma(P^\dagger)$ and split the ordered wedges after mode $k$. Exterior powers carry creation by a vector to creation by its image, so

$$
\begin{aligned}
c_i&\longmapsto\sum_j P_{ij} f_j,\qquad
c_i^\dagger\longmapsto\sum_j\overline{P_{ij}}f_j^\dagger,\\
f_j&=\begin{cases}
a_j\otimes I & j\le k,\\
J_L\otimes b_{j-k} & j>k .
\end{cases}
\end{aligned}
$$

Thus $\sum_j\lambda_j f_j^\dagger f_j$ splits at $k$, with $bI$ assignable to either side. Substitute these images in each ordered coupling $\sum_i(\bar\xi_i c_i+c_i^\dagger\xi_i)$, equivalently using $\bar\xi P,P^\dagger\xi$ with the parity strings retained. Do this in every ordered product, dropping no source direction.

With $r$ one-body zero eigenvalues, filling the negative energies and leaving the positive ones empty gives ground multiplicity $2^r$. A scalar factor therefore requires $k\le r$, and placing that many zero modes first suffices. A proper subspace need not admit a smooth, local or gauge-equivariant choice. These free splits specify no chiral sector.
:::

## H.5.2 Independent sources and the boundary with dynamical gauge fields {#sec-ou-apph-h16-factor-scope}

An identification of the entire equal-time algebra must carry all insertions to $F c_i F^\dagger$, $F c_i^\dagger F^\dagger$ and their ordered products with independent source coefficients. If it also intertwines evolution near time zero with the product generated by $Q,M$, differentiation at zero gives (1) up to a common energy shift. For Heisenberg evolution the difference of generators commutes with all matrices and is therefore scalar. Even requiring just the commutator action of $Q$ on a unital light algebra forces the difference to commute with that entire algebra. It therefore acts only on the remainder.

[H.4.8](appendix-h-h16-common-sources.md#sec-ou-apph-h16-car) allows arbitrary hopping for linear canonical transformations. First contraction of the degree-sixteen symbol leaves a missing slot. The two weight conditions let the other fifteen spins distinguish the two spins of that slot. Outputs from distinct sites or from creation and annihilation cannot cancel one another. Linear changes preserve this injectivity, while contraction in a light direction kills a mirror-only symbol. Nonlinear changes can destroy the filtration. The general unitary case beyond (2) remains undecided.

**Why are auxiliary variables different?** [H.4.4](appendix-h-h16-common-sources.md#sec-ou-apph-h16-auxiliary) repeatedly resolves the same modes at successive layers. Rows and columns are independent Grassmann variables. In order $z_1,\bar z_1,\ldots,z_p,\bar z_p$ the top coefficient of $e^{-\bar z z}=\prod_i(1+z_i\bar z_i)$ is one. Here $c$ denotes a new Grassmann column. Substitution of $z=D_L c$ multiplies the top coefficient by $\det D_L$ by alternation. The extraction rule requires the inverse determinant, cancelling it exactly. This change requires an invertible square matrix and fails when the kinetic map has a nontrivial kernel. Such an auxiliary Gaussian product, a source marginal, a changed projected action or a split of one isolated step need not give (1).

Equation (12) places no sign constraint on the thermal traces with transport in [H.3.1](appendix-h-h16-euclidean-regulator.md#sec-ou-apph-h16-thermal). The many zero-energy states at a site lie above a negative ground energy and move under an energy shift. They do not establish masslessness. Overlap kinetic zero modes belong to a different one-body operator. Invertibility of the Wilson kernel defining it is a separate condition.

**When links evolve.** On $L^2(G_6^E,dU;\mathcal F)$ in H.3.1 take probability Haar measure and $u>0$. The magnetic term $u^{-2}\sum_p(5-\operatorname{Re}\operatorname{Tr}_D U_p)$ over open-box unit squares is a scalar multiplier. On smooth sections the electric term is

$$
K_{\rm el}=\frac{u^2}2\sum_e C_{2,e}=-\frac{u^2}2\sum_j X_j^2 .
$$

The $X_j$ are invariant link derivatives along $iT_j$ for the bi-invariant metric. The Hermitian basis satisfies $\operatorname{Tr}_D T_iT_j=\delta_{ij}/2$ and includes $\operatorname{diag}(-2,-2,-2,3,3)/\sqrt{60}$. Vertex transformations $k$ act by

$$
\begin{aligned}
(kU)_{xy}&=k_x U_{xy} k_y^{-1},\\
f(U)&\longmapsto S(k) f(k^{-1}U),\\
S(k)&=\Gamma\left(\bigoplus_x L(k_x)\right).
\end{aligned}
$$

The bond transforms by endpoint conjugation and the site term is invariant. By translation and inversion invariance of Haar measure, averaging this unitary action over all vertices, including boundary vertices, projects onto the invariant subspace.

For $F(U)$ smooth on a chart, apply the product rule on smooth sections supported there to get

$$
\begin{aligned}
F X_j F^\dagger&=X_j+C_j,\qquad C_j=F(X_j F^\dagger),\\
(X_j+C_j)^2&=X_j^2+2C_j X_j+(X_j C_j)+C_j^2 .
\end{aligned}
$$

A differentiated coefficient in parentheses acts by multiplication. In the linear case write all Majoranas as a column with $F\gamma^{\rm old} F^\dagger=O\gamma$. Hermiticity and the CAR make $O$ real orthogonal. Differentiating and using $(X_j F)F^\dagger=-C_j$ gives

$$
[C_j,\gamma]=-O^t(X_j O)\gamma .
$$

The coefficient matrix is skew. By the quadratic commutator formula in H.4.8 a quadratic realizes the same commutators, leaving only a scalar. Thus the electric term adds at most matter degree four, preserving the unprojected degree-sixteen obstruction.

In general the connection coefficients must come from one unitary family but can contain high-degree matter matrices. For example, after a fixed occupation identification take $F=e^{if(U)P_0}$ with $f$ smooth and real and $P_0$ the projection onto the empty state. Then $C_j=-i(X_j f)P_0$, and the vacuum projection product in the matrix units above has nonzero top degree.

An arbitrary pointwise identification need not even preserve the smooth domain. Gauge transport becomes $F(U)S(k)F(k^{-1}U)^\dagger$. Restriction to invariants need not preserve factors or spectral multiplicities.

Hence the obstruction applies in these ranges to proposals for [Question 2](ch07-chiral-three-generations.md#prob-ou-ch07-chiral-selection) that separately require (1) for the frozen matter generator, for example a fixed matter identification retaining the same separate gauge-only terms. A joint differential identity allowing these connections, a transformation mixing links and matter, an identity only after Gauss projection or a different common chiral action still requires its own action, boundary conditions, source and measure maps and control of physical excitations.

The argument takes no infinite-volume or continuum limit and uses neither the Riemann hypothesis nor other arithmetic or Omega inputs. Charged mirror decoupling, a relativistic continuum limit with Lorentz symmetry, generation selection and a physical cutoff have yet to be derived from first principles. The book's accounting remains 4/4 MODEL and 0/4 first principles.

1. S. Bravyi, [Lagrangian representation for fermionic linear optics](https://arxiv.org/html/quant-ph/0404180v2), §II.
2. I. Klich, [A note on the Full Counting Statistics of paired fermions](https://arxiv.org/html/1403.7824v2), §§II–III.
