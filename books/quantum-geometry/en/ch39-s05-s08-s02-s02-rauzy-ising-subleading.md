# O.2.2.2 An oscillating subleading term in the Rauzy Ising entropy {#sec-ch39-p2e-rauzy-ising-subleading}

**Manual derivation.** Consider the nearest-neighbor transverse-field Ising Hamiltonian

$$
H_L(g)=-\sum_v Z_v-g\sum_{\langle uv\rangle}X_uX_v
$$

on an even square torus with one qubit per site. The cut selects the sites in the exponent-zero Tribonacci subtile $U_1=\alpha\mathcal R$. Write $S_L$ for the von Neumann entropy of that cut in the unique ground state, in nats. Rotate the mesh through a fixed angle $\theta$ and average $S_L$ over the uniform relative offset $\xi\in[0,1)^2$ of the mesh cell. The physical grid sites are $h e^{i\theta}(k+\xi_1+i\xi_2)$, $k\in\mathbb Z[i]$. Use the representatives in a physical fundamental square $F_{h,\theta,\xi}$ containing the closed $d_0$-neighborhood of $U_1$ in its interior, for some $d_0>0$ independent of all sufficiently small $h$, angles $\theta$, and offsets $\xi$. For example, enclose $U_1$ in a disk of radius $R_0$ centered at zero and take the torus side in sites to be $L=2^{\lceil\log_2(C/h)\rceil}$, with $C>8(R_0+1)$. Center the fundamental square within one mesh step of zero. The proof applies to dyadic $L$ bounded above and below by fixed multiples of $1/h$, with the same uniform guard condition. [Appendix O.2.2](ch39-s05-s08-s02-maximal-entropy.md)

Let $\beta>1$ and $\alpha$ be the real and upper-half-plane roots of $p_3(X)=X^3-X^2-X-1$. Let $\rho>0,\nu<0,\lambda,\bar\lambda$ be the roots of $p_4(X)=X^4-2X-1$, with $\operatorname{Im}\lambda>0$. Use

$$
r=|\alpha|=\beta^{-1/2},\quad \phi=\arg\alpha,\quad
D=D_F=\frac{\log\rho}{\log(1/r)},\quad \omega=\lambda/\rho,\quad
u(g)=g^2\log(1/g).
$$

For $h=r^{n+1}t$, $r\le t\le1$, set $\psi=\theta-(n+1)\phi$ modulo $2\pi$. There is a single $g_0>0$ such that for $0<g\le g_0$ there are continuous profiles $A_g(t,\psi)$ real and $B_g(t,\psi)$ complex, with

$$
h^D\mathbb E_\xi S_L
=A_g(t,\psi)+2\operatorname{Re}\bigl(\omega^n B_g(t,\psi)\bigr)
+O_p\bigl(u(g)r^n+g r^{pn}\bigr),\qquad p=1,2,\ldots .
\tag{1}
$$

For all sufficiently fine meshes, the constants are uniform in $g,t,\theta,n$ for the specified family of tori. If $A_m,B_m$ are the corresponding profiles of $h^D\mathbb E_\xi m$, where $m$ counts unsigned nearest-neighbor crossings once per edge, then

$$
(A_g,B_g)/u(g)\ \longrightarrow\ (A_m,B_m)/8
\qquad (g\downarrow0).
\tag{2}
$$

The integer certificate proves $B_m(1,0)\ne0$ and $A_m(1,0)<A_m(1,\pi/4)$. Along $h_n=r^{n+1}$, subtract the full leading profile $A_g(1,\psi_n)$ from the normalized mesh-cell mean. At every sufficiently small fixed positive $g$ and every fixed $\theta$, the resulting correction has both signs at scale $h^{-d_\lambda}$ in the unnormalized entropy, where $d_\lambda=\log|\lambda|/\log(1/r)\simeq0.67625$. The exact upper and lower subsequential limits are given below. The directional Bell realization has entropy $m\log 2$. Here $m$ supplies the small-$g$ coefficient of the *one-qubit Ising entropy* through (2). [Appendix O.2.2.1](ch39-s05-s08-s02-s01-rauzy-cut-phases.md)

## Finite contact recursion for square-block observables

For an integer $\ell\ge1$, put $W_\ell=\{0,\dots,\ell-1\}^2\subset\mathbb Z[i]$. Let $f$ be any real function of a membership mask on $W_\ell$ with $f(\varnothing)=f(W_\ell)=0$. Divide the translate sum of $f$ by $\ell^2$. Averaging that sum over $\xi$ unfolds the base points into the plane, with factor $h^{-2}$. Thus its normalized value is

$$
E_f(n;t,\psi)=\frac{h^{D-2}}{\ell^2}
\int_{\mathbb C} f\bigl(\{w\in W_\ell:x+h e^{i\theta}w\in U_1\}\bigr)\,d^2x.
\tag{3}
$$

Let $b=b_\ell$ be the least nonnegative integer with $\sqrt2(\ell-1)r^b\le1$. For $n\ge b$, first divide by $\alpha$, then split $\mathcal R$ into legal cylinders of depth $q=n-b$. A prefix $p=\sum_{a<q}d_a\alpha^a$ of terminal run $i$ gives $p+\alpha^q K_i$, with $K_i$ the legal tail set after $i$ ones. The one-digit subdivision is area-disjoint. The rescaled test offsets are $z_w=\alpha^b t e^{i\psi} w$, of diameter at most one. [Appendix O.2.2.1, one-digit subdivision](ch39-s05-s08-s02-s01-rauzy-cut-phases.md)

If $M_j$ is the mask from cylinder $j$, use the finite differences over nonempty subsets $J$ of cylinders:

$$
f\Bigl(\bigcup_j M_j\Bigr)
=\sum_{J\ne\varnothing}\Delta_J f,\qquad
\Delta_J f=\sum_{I\subseteq J}(-1)^{|J|-|I|}f\Bigl(\bigcup_{j\in I}M_j\Bigr).
\tag{4}
$$

Indeed the coefficient of the term indexed by $I$ in the sum of all differences is $\sum_{I\subseteq J}(-1)^{|J|-|I|}$, which vanishes unless $I$ is the full index set. The empty difference is zero. If some $j\in J$ is missed by every test site, pair terms in (4) with and without $j$, and the difference vanishes.

At every ancestor level $d\le q$ of a nonzero term, any two selected prefix origins differ by less than $5r^d$. Their tails differ by at most $r^d/(1-r)<4r^d$, and the two test sites differ by at most $r^d$. Distinct legal origins at depth $d$ are at distance at least $\sqrt{\beta-1}\,r^d>(4/5)r^d$ by the field-norm estimate in O.2.2. Disjoint disks of radius $(2/5)r^d$ about the origins therefore fit in a disk of radius $(5+2/5)r^d$ about any one of them. At most $K=200$ origins can occur. The number of stencil sites plays no role in this bound.

For two prefixes use the carry $\delta=(p'-p)/\alpha^d=a+c_1\alpha+c_2\alpha^2$. Its real embedding $\delta^*=(p'^*-p^*)/\beta^d$ satisfies $|\delta^*|\le1/(\beta-1)$ by summing the digit differences. With $x=\operatorname{Re}\alpha$, $y=\operatorname{Im}\alpha$, solve for the three coordinates explicitly:

$$
c_2=\frac{\delta^*-\operatorname{Re}\delta-(\beta-x)\operatorname{Im}\delta/y}
{(\beta-x)^2+y^2},\qquad
c_1=\operatorname{Im}\delta/y-2xc_2,\qquad
a=\operatorname{Re}\delta-xc_1-\operatorname{Re}(\alpha^2)c_2 .
\tag{5}
$$

Using $1.8<\beta<2$, $-0.5<x<-0.4$, $y>0.5$, and $|\operatorname{Re}(\alpha^2)|\le r^2<5/9$ gives $|c_2|<7,\ |c_1|<17,\ |a|<18$ whenever $|\delta|\le5$. A cutoff of $20$ on each integer coordinate of every pair thus retains every term of (4) that can contribute. If the appended digits are $u,v$, the next carry is $(\delta+v-u)/\alpha$, with coordinates $(c_1-k,c_2-k,k)$, where $k=a+v-u$.

Construct a single finite matrix $T$ on root-reachable states of unordered sets of $1$ to $K$ distinct prefixes, encoded by terminal runs and relative carries. For an anchor, subtract its origin and record the sorted list of carry triples and corresponding runs. Take the lexicographically least resulting list over all anchors. The smallest list determines its anchor uniquely because a finite nonempty set of distinct points has no nonzero translational symmetry. The root is one run-zero prefix. An arc chooses a nonempty subset of legal children of *each* selected prefix and keeps their union if it meets the size and pair cutoffs. Count all choices yielding the same state as separate arcs. The child-origin calculation is $(\delta+v)/\alpha$ before reanchoring when appending digit $v$ to an origin of relative carry $\delta$. The transition rule depends only on the state. Distinct prefixes cannot merge under extension by the same separation estimate. A terminal set has a unique chain of ancestor sets, and after choosing actual parents each subset of actual children is specified once. These facts give a bijection between contributing terminal sets and the corresponding paths counted with multiplicity. Paths with missed cylinders have terminal integrand zero.

At the terminal state $s$, translate to its anchor and divide by $\alpha^q$. With the resulting ordered list $(\delta_j,i_j)$ as a representative of the unordered set, form $M_j(x)=\{w:x+z_w\in\delta_j+K_{i_j}\}$ and let $D_f(s;t,\psi)$ be the planar integral of $\Delta_J f$ for the full set $J$ of those masks. The function is independent of the anchor choice by a common translation of the integration variable. It is continuous in $t,\psi$. Indeed a change of an integrand requires a change in at least one of the finitely many translated indicator functions, and each changes continuously in $L^1$. The area factors from the two changes of variables in (3) are $r^2 r^{2q}$. Using $\rho r^D=1$ gives the exact normalization

$$
E_f(n;t,\psi)=\frac{r^{D-2b}t^{D-2}}{\ell^2}\,
\rho^{-n}\,e_0^\top T^{n-b}D_f(t,\psi).
\tag{6}
$$

## The pair and higher-contact spectra

Cardinality can only increase along an arc of $T$. At cardinality one, the three states record the runs $0,1,2$ and have characteristic polynomial $p_3$. At cardinality two, an arc inside that cardinality chooses one digit per prefix. This is precisely the distinct-prefix part of the pair graph folded by $(i,j,\delta)\mapsto(j,i,-\delta)$. The fold counts arcs from one representative, including multiplicities. For the cutoff $20$, the folded graph has a unique cyclic distinct-prefix component, of size seven. All its cycles pass through the state represented by $(0,1,2\alpha-\alpha^2)$. The first returns there have lengths $3,3,4$. Eliminate the other vertices from $I-zT$ on this component. Their induced graph is acyclic, so its determinant is one and the elimination sums paths of each length. The determinant on the component is $1-2z^3-z^4$. The four nonzero eigenvalues are the simple roots of $p_4$. In the oriented graph the two marked states are exchanged by the fold. An antisymmetric sector there would have the factor $X^4-2X+1$. The unordered recursion in (4) uses the seven-state component directly.

For a cyclic component of cardinality $k\ge3$, pick a realized initial prefix set in that component and label any three of its prefixes, including the anchor. An internal path chooses one digit per prefix and can be prolonged indefinitely within the component. Trace the three labelled prefixes back to the coincident root along a path realizing their initial set. Ancestor labels may coincide. Append an infinite continuation in the component. At each depth on this entire path every ordered pair of labelled prefixes projects to a state of the oriented pair graph having an infinite continuation. The certificate constructs that graph, deletes zero-outdegree states repeatedly and keeps $33$ states. It then constructs the ordered-triple graph by requiring all three pair projections to lie among those states. States accessible from the coincident root have $171$ vertices and $257$ arcs, including four cyclic components with three distinct prefixes. Each of those four components is a simple directed 3-cycle. The path back to the root establishes reachability. Fix that path. The length $N$ to be counted starts in the chosen component of cardinality $k$, with three distinct labelled prefixes already present. Distinct prefixes have distinct extensions. The certificate also checks on every triple arc that the cardinality of the set of relative origins never decreases. Thus the entire length-$N$ segment runs in the induced graph of three-distinct-prefix states. Its sequence of components has bounded length, and its only cyclic components are the four simple cycles just enumerated. Each vertex on one of these cycles has a single internal departure. Counting the times of exits and the finitely many choices of arcs between components therefore bounds the number of length-$N$ paths by a polynomial in $N$.

To lift such a path, write $q_1$ for the appended word at the anchor and $q_j$ for the appended word at any additional prefix initially at relative position $\delta_j$. The terminal pair cutoff implies $|\delta_j+q_j-q_1|\le C r^N$. The legal length-$N$ words $q_j$ have projected separation at least $(4/5)r^N$. Only a fixed number of choices fit in that disk, independent of $N$. The target run of each labelled prefix determines its appended digit, zero exactly when the new run is zero. Thus the labelled triple path fixes the anchor word. The appended words determine all internal arcs from the realized initial set. This bounds the number of lifts by a constant depending on $k$ times the triple-path count, and gives spectral radius at most $1$ in each component of cardinality at least three.

The script accompanying this section verifies the folded graph, the triple counts, and the row identity used below. Consequently, the only eigenvalues of $T$ above modulus $\gamma=1.01$ are $\beta,\rho,\lambda,\bar\lambda$, each simple, or a subset of these. Each occurs in at most one diagonal component and is simple there. In fact $1.8<\beta<1.85,\ 1.39<\rho<1.40,\ -0.48<\nu<-0.47$ and $|\lambda|^2=1/(\rho|\nu|)$, so $1<\gamma<\rho r$ and $r<|\omega|<1$. The roots $\alpha,\bar\alpha,\nu$ have modulus less than one. [Finite integer certificate](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/quantum-geometry/replay/rauzy-entropy-subleading.py)

Here is an explicit coefficient bound that is uniform in the block size. Suppose $|E_f(n;t,\psi)|\le M$ for every $n\ge b$. Use the characteristic polynomial $\chi$ of $T/\rho$ as an annihilator of the sequence $v_j=E_f(b+j;t,\psi)$. For $d=\deg\chi$, let $Y_0=(v_0,\ldots,v_{d-1})^\top$ and $C_\chi$ be the companion matrix that shifts this vector of successive samples one step, filling the last coordinate by $\chi$. For a simple eigenvalue $\zeta$, the component is obtained by

$$
P_\zeta=\frac{\chi(X)/(X-\zeta)\big|_{X=C_\chi}}{\chi'(\zeta)}.
$$

The polynomial equals one at $\zeta$ and vanishes to the required algebraic multiplicities at all other roots, which verifies this formula on their generalized eigenspaces. The coefficient of $(\beta/\rho)^j$ vanishes by boundedness. The amplitudes at $1,\omega,\bar\omega$ in the first coordinate are then bounded by $C M$, using $\|Y_0\|_\infty\le M$ and the fixed matrices. All other roots have modulus at most $1/\rho$. Powers of their Jordan blocks are bounded by $C(\gamma/\rho)^j$, since a fixed polynomial factor in $j$ is absorbed by $\gamma^j$. This gives

$$
E_f(n)=A_f+2\operatorname{Re}(\omega^n B_f)+R_f(n),\qquad
|A_f|\le C M,\quad |B_f|\le C M|\omega|^{-b},\quad
|R_f(n)|\le C M(\gamma/\rho)^{n-b}.
\tag{7}
$$

Conversion from $j$ to $n=b+j$ accounts for $\omega^{-b}$. The profile functions are continuous and obtained by finite linear combinations of samples. All constants depend on the single matrix in (6).

## Entropy cost of the dyadic seams

The gap input from O.2.2 gives an $L$-independent gap along $H_L(sg)$, $0\le s\le1$, for $g$ in a fixed interval $[0,g_0]$. Shrink it so $g_0<e^{-1}$. Choose one odd quasi-adiabatic filter for that uniform gap. Its absolute time moments are finite to every order, and its transport takes the vacuum to the unique ground state up to phase. Anchor the two positively oriented edges at each vertex $v$. Write $\partial_s U=-iK(s)U$ and group the contributions of the two derivatives at $v$. Use conditional expectations (normalized partial traces outside the chosen support) on the Manhattan balls $B(v,j)$, starting at $j=1$, and differences of successive expectations thereafter. The resulting decomposition is

$$
K(s)=g\sum_e J_e+\sum_{v,j\ge1}k_{v,j}(s),\qquad
\|k_{v,j}(s)\|\le C_p g^2(1+j)^{-p}.
\tag{8}
$$

An edge term $gJ_e$ is assigned the ball $B(v,1)$ of its anchor. At $g=0$ onsite evolution keeps its operator on that edge. The odd filter removes zero-frequency terms and the gap inversion on the pair-flip transition gives $J_e|00\rangle=i|11\rangle/4$. In fact $J_e=i(|11\rangle\langle00|-|00\rangle\langle11|)/4$ with this evolution convention. The excitation energy is $4$. [Appendix O.2.2, uniform gap and quasi-adiabatic entropy bound](ch39-s05-s08-s02-maximal-entropy.md)

For the remainder in (8), let $H(u)=H(0)+uV$ with $u=sg$. For an anchored local derivative observable $O$, the difference of Heisenberg evolutions is

$$
\tau_t^{H(u)}(O)-\tau_t^{H(0)}(O)=
iu\int_0^t \tau_{t-a}^{H(u)}([V,\tau_a^{H(0)}(O)])\,da .
\tag{9}
$$

The commutator has bounded support and norm because the unperturbed evolution is onsite and $V$ has finite range. For $|t|\le c j$, a finite-range Lieb–Robinson estimate and summation over outside sites bound the part outside $B(v,j)$ exponentially in $j$, with the prefactor $u|t|$, for small enough $c$. For $|t|>cj$ use the norm bound $C u|t|$ and the filter moments. The factor $g$ from the anchored derivative gives (8), including the radius-one remainder. All constants are uniform in $s,L,g$. [Lieb and Robinson, finite propagation bound](https://doi.org/10.1007/BF01645779)

Partition an even dyadic torus into squares of dyadic side $\ell$ and retain a term only when its designated ball lies in its square. The same rule gives a second generator on the coarser $2\ell$-squares, or the generator with all terms retained. Use nested partitions and a uniform common lattice translate for their seams. For any center the probability that a radius-$j$ ball meets a seam of the finer partition is at most $\min(1,C(j+1)/\ell)$, by counting rows and columns within distance $j$ of a seam. Interpolate linearly between the two generators with parameter $q\in[0,1]$, writing the first-order terms as $g c_e(q)J_e$. Let $C_q(s)$ be the four-layer product of the gates $\exp(-isg c_e(q)J_e)$, colored by direction and parity. The even torus permits a matching in each layer. With $K_{C_q}=i(\partial_s C_q)C_q^\dagger$, factor the exact evolution for the interpolated generator as $C_q(s)V_q(s)$. The generator of $V_q$ is

$$
R_q=C_q^\dagger(K_q-K_{C_q})C_q,\qquad
\partial_qR_q=C_q^\dagger(\partial_qK_q-\partial_qK_{C_q})C_q
+[R_q,C_q^\dagger\partial_q C_q].
\tag{10}
$$

The circuit generator $K_{C_q}$ is $g\sum_e c_e(q)J_e$ plus fixed-range terms of norm $O(g^2)$ per gate. Conjugation of a term by downstream gates involves only a bounded number of gates. Each conjugation differs from the identity by $O(g)$ on that operator, as follows by integrating its commutator with the local gate generator. Differentiating that integral, or the ordered conjugations, shows that after subtraction of the first-order derivative the $O(g^2)$ derivative terms are supported within a fixed distance of changed gates. The operators making up $C_q^\dagger\partial_q C_q$ have norm $O(g)$, bounded support and centers at changed gates. Conjugation by $C_q$ enlarges the radius of each shell by a fixed number of sites.

In particular $R_q$ has a ball decomposition whose per-center radius-$j$ norms are $O_p(g^2(1+j)^{-p})$. The expected norms in a decomposition of $\partial_qR_q$ are bounded by $C_p g^2(1+j)^{-p}/\ell$. To see the second estimate, the changed terms of (8) carry the seam probability. The differentiated circuit corrections have a bounded number of neighbors at which a gate may have changed. In the commutator of (10), a shell of radius $j$ can meet at most $C(1+j)^2$ bounded-range gate terms. Each such gate changes with probability $O(1/\ell)$. Their commutator norms sum by the triangle inequality, and the factor $(1+j)^2$ is absorbed by using a higher power in (8). These estimates use no independence of seam events.

We use a propagation bound for the residual evolution. If a time-dependent interaction centered on balls has per-center shell norms bounded by every inverse power of the radius, then for evolution of duration at most one the part of an observable on $B(v,j)$ outside $B(v,j+a)$ has norm at most $C_p b_j(1+a)^{-p}$ times its input norm, where $b_j=1+2j(j+1)$. For the specific weighted Lieb–Robinson estimate, take $F_\eta(d)=(1+d)^{-\eta}$, $\eta>2$. The number of sites in a radius-$d$ ball is $O((1+d)^2)$ on all the tori. Hence $F_\eta$ is summable and $\sum_z F_\eta(d(x,z))F_\eta(d(z,y))\le C_\eta F_\eta(d(x,y))$, by splitting according to which distance is at least $d(x,y)/2$. The interaction sum of norms over terms containing both $x,y$ is bounded by $C_\eta F_\eta(d(x,y))$: a ball meeting both has radius at least $d(x,y)/2$, with at most $b_j$ possible centers at radius $j$. The Lieb–Robinson path expansion iterates this ordered-time convolution, with $k$-step factors bounded by $2^k/k!$ for duration at most one. It bounds the commutator with any unitary at $y$ by $C_\eta$ times the input norm and $\sum_{x\in B(v,j)}F_\eta(d(x,y))$. Average these commutators over one-site unitaries outside $B(v,j+a)$ and telescope their conditional expectations. Summation of the spatial tail gives the stated bound by taking $\eta$ sufficiently large. Taking differences of two successive expectations gives a shell decomposition with the same bound, with a changed constant. The argument applies to (10) with constants uniform in $q$, seam translate and $g$.

First compare $C_1(1)V_1(1)|0\rangle$ with $C_1(1)V_0(1)|0\rangle$. The generator of the change in $q$ is the integral over $s$ of $\partial_q R_q(s)$ conjugated by the remaining evolution of $V_q$, then by the fixed final circuit. Apply the preceding bound to a radius-$j$ input shell and use enlarged radii $J=j+a+O(1)$. A radius-$J$ ball meeting both sides contains a crossing edge. Each contributing center lies within $J$ of the cut's $A$ endpoint of some crossing edge, giving at most $m b_J$ centers. The small incremental entangling bound used in O.2.2 bounds the entropy rate per shell by $18 b_J\log 2$ times its norm. Summing over $j,a$ after seam averaging gives $O(g^2 m/\ell)$, since $b_J^2 b_j$ is polynomial and both shell tails have arbitrary powers. [Van Acoleyen, Mariën and Verstraete, entropy rate bound](https://arxiv.org/abs/1304.5931v3)

Next change $C_1(1)$ into $C_0(1)$ one changed bond gate at a time, with $V_0(1)|0\rangle$ fixed. Each relative output unitary fits in a fixed-radius ball $X$ about that bond. In every intermediate state, the expectation of $Q_x=(I-Z_x)/2$ is $O(g^2)$ at each site. Indeed the mixed circuit dresses $Q_x$ into a bounded-support observable. Its expectation in $V_0(1)|0\rangle$ differs from its vacuum expectation by the integral of its commutator with $R_0(s)$, bounded by $C g^2$ by (10) and the shell norm sum on a bounded support. In the circuit applied directly to the vacuum, only a bounded number of gates in the backward support can affect $Q_x$. Their product differs from identity by $O(g)$ in norm, and $Q_x|0\rangle=0$, giving the same probability bound. Dephasing the marginal in the $Z$ basis gives the one-site entropy bound $H_2(O(g^2))=O(u(g))$, where $H_2$ is the binary entropy in nats.

Write $A$ for the selected side. If $X$ meets both cut sides, the marginal on $A\setminus X$ is unchanged by the relative gate. Subadditivity and the Araki–Lieb inequality bound the entropy difference by the sum of the two marginal entropies on $A\cap X$, before and after the gate. Each is at most the sum of its one-site entropies, and $|X|$ is bounded. Gates whose output support lies on one side preserve the entropy. Only $O(m)$ gate centers can have output balls meeting both sides, and each gate changes with probability $O(1/\ell)$. The circuit comparison thus costs $O(u(g)m/\ell)$ in the translate average. Let $P$ denote the common partition translate and $S_0(A;P),S_1(A;P)$ the two cut entropies. Including the residual comparison gives

$$
\mathbb E_P\bigl|S_1(A;P)-S_0(A;P)\bigr|\le C\,u(g)\,\frac{m(A)}{\ell}.
\tag{11}
$$

This holds for the full evolution versus a block evolution and for the two nested block evolutions. The proof uses a fixed cut when averaging lattice translates of the partitions. It then applies to each physical grid offset separately.

## Convergence of the block coefficients at fixed and weak coupling

The infinite-lattice quasi-adiabatic shells defining (8) are obtained from the infinite-volume Heisenberg evolution of an anchored local term using the same filter and conditional expectations. Only finitely many shells are retained in any single square. For $\ell\le L/16$, every retained ball admits the same embedded radius-$L/4$ neighborhood for the torus and the plane. For $|t|\le cL$ compare the two original finite-range dynamics to the common restriction on this neighborhood by Lieb–Robinson, with exponentially small error on the anchored term. For $|t|>cL$ use the filter moments. The local conditional expectations on the common neighborhood agree and contract norms. Thus the norm difference of each retained shell is $O_N(g L^{-N})$ for every $N$, uniformly in the retained radii and $s$. It is $O_{p,N}(g L^{-N}(1+j)^{-p})$ in any prescribed shell weight after raising the initial power, since $j\le L$. Interpolate the two retained generators and propagate their difference by Duhamel as in the first comparison above. The same ball count and entropy rate bound show that the finite-to-infinite shell transfer costs $O_N(g L^{-N}m)$. The extensive number of generators does not enter this estimate.

On a single $\ell$-square, run the retained infinite-lattice generator from the product vacuum. Let $f_{g,\ell}$ be the cut entropy of this pure block as a function of its mask, and $E_{g,\ell,n}=E_{f_{g,\ell}}(n;t,\psi)$. Both homogeneous masks give zero entropy. The dyadic partition evolution is a tensor product over its blocks. Averaging all lattice translates of that partition counts each square anchor with weight $\ell^{-2}$ since $\ell$ divides $L$. For $\ell\le c/h$, with $c>0$ small relative to the physical guard, all mixed square masks agree with their planar counterparts and each planar mixed anchor has one torus representative. For example, any such square has a site in $U_1$, so it is within distance $\sqrt 2\,\ell h$ of $U_1$, which keeps it off the periodic seams. Consequently (3) represents the square approximation after averaging the two translations. The crossing estimate $m\le C h^{-D}$ holds uniformly by the boundary cover. [Appendix O.2.2.1, boundary cover and unfolding](ch39-s05-s08-s02-s01-rauzy-cut-phases.md)

For consecutive dyadic sides, $E_{g,2\ell,n}-E_{g,\ell,n}$ is one $2\ell$-stencil observation, with mask function equal to its block entropy minus the sum of the entropies of its four $\ell$-quadrants. Each quadrant translate has the same unfolded integral as the $\ell$-stencil, and $4/(2\ell)^2=\ell^{-2}$. For any fixed $h,\ell$ use arbitrarily large dyadic tori to realize these two partitions and pass to the infinite-lattice block generator by the shell transfer estimate. Equation (11), multiplied by $h^D$, bounds this stencil observation by $C u(g)/\ell$, uniformly for all $n\ge b_{2\ell}$ and all $t,\psi$. This comparison supplies the small-$g$ control needed before coefficient extraction.

Let $\kappa=\log(1/|\omega|)/\log(1/r)\in(0,1)$ and $d_\gamma=\log(\rho/\gamma)/\log(1/r)>1$. Because $r^{-b_{2\ell}}\asymp\ell$, (7) bounds the increments of the two profiles by $C u(g)\ell^{-1}$ and $C u(g)\ell^{\kappa-1}$, respectively. The side-one entropy is zero. Summing dyadic increments therefore defines $A_g,B_g$ uniformly as continuous functions, with tails from side $\ell$ bounded by the same expressions. The $n$th remainder for each increment in (7) is at most $C u(g)(\gamma/\rho)^n\ell^{d_\gamma-1}$.

For mesh $h=r^{n+1}t$, stop the sum at the largest dyadic $\ell\le c r^{-n}$. Take $c$ small enough that $\sqrt{2}\ell h<d_0$, using also the lower bound on $hL$. Then $n\ge b_\ell$, $\ell\le L/16$, and $\ell\asymp r^{-n}$. The physical partition error is $O(u(g)/\ell)$ and the shell transfer after normalization is $O_p(g r^{pn})$. The two profile tails contribute $O(u(g)r^n)$ after multiplying the second by $|\omega|^n$. The sum of the remainders through side $\ell$ is bounded by $C u(g)(\gamma/\rho)^n\ell^{d_\gamma-1}=O(u(g)r^n)$, using the dyadic geometric sum with positive exponent $d_\gamma-1$. This proves (1).

At the radial endpoints, changing the mesh index gives the following identities.

$$
A_g(r,\psi)=A_g(1,\psi-\phi),\qquad
B_g(r,\psi)=\omega B_g(1,\psi-\phi).
$$

The same physical mesh and orientation at $(n,r,\psi)$ have the representation $(n+1,1,\psi-\phi)$. In the two expansions let $n\to\infty$ at fixed $g,\psi$, choosing the common orientation at each $n$, to get the first identity. For the second, write $\Delta=B_g(r,\psi)-\omega B_g(1,\psi-\phi)$. The differences at consecutive indices give $\operatorname{Re} z_n=O_g(r^n)$ and $\operatorname{Re}(\omega z_n)=O_g(r^n)$, where $z_n=\omega^n\Delta$. If $\omega=a+ib$, then $\operatorname{Re}(\omega z_n)=a\operatorname{Re}z_n-b\operatorname{Im}z_n$. Since $b\ne0$, both coordinates of $z_n$ are $O_g(r^n)$, so $|\Delta|=O_g((r/|\omega|)^n)$ and $\Delta=0$.

For a fixed block, (8) gives a vacuum plus a first-order pair-flip amplitude $g/4$ on each retained edge, with a vector-norm remainder $O_\ell(g^2)$. An edge is retained at first order exactly when the anchor's radius-one ball fits. For a fixed mask, subtract the first-order amplitudes confined to either side by local unitaries. The cross part of the amplitude matrix is then $g/4$ times the $0,1$ adjacency matrix $M$ of retained crossing edges, on the single-flip subspaces of the two sides. The remaining vacuum coefficient is $1+O_\ell(g^2)$. Singular-value perturbation with the $O_\ell(g^2)$ remainder shows that the non-vacuum eigenvalues of the reduced state are $g^2\sigma_j(M)^2/16+O_\ell(g^3)$ for each nonzero singular value, with all other eigenvalues $O_\ell(g^4)$. The vacuum eigenvalue contributes $O_\ell(g^2)$ to the entropy. Since $\sum_j\sigma_j(M)^2=\operatorname{tr}(MM^\dagger)=m_{\rm ret}$, division by $u(g)$ yields $m_{\rm ret}/8$. This limit is uniform over the finitely many masks at each fixed side.

For each fixed $\ell$, the finitely many samples in (7) thus converge uniformly after division by $u(g)$, because each sample is an integral of finitely many masks on a bounded domain. The same finite linear coefficient maps apply before and after the limit. For the retained crossing count, averaging partition translates retains each edge with fraction $(\max(\ell-2,0)/\ell)^2$: the anchor must be at least one site from all four sides, independently of the positive direction of the edge. Its normalized observation is that fraction times $h^D\mathbb E_\xi m$. The fraction tends to one. The tails in (7) summed over dyadic sides and divided by $u(g)$ are bounded by $C\ell^{-1}$ and $C\ell^{\kappa-1}$, uniformly in $g$. Passing to the limit first at fixed side and then through these tails proves (2). In the two-term expansion at varying $g$, the leading profile is the full $A_g$. The weak-coupling limit of $A_g/u(g)$ alone gives no error at the scale $|\omega|^n$.

## Integer certificate for the complex projection

Put $a_0=|\mathcal R|$, $F(z)=a_0-|\mathcal R\cap(\mathcal R+z)|$, and

$$
V_n(w)=\frac{\beta^n}{a_0}\bigl(F(\alpha^n w)+F(i\alpha^n w)\bigr).
$$

Using the two positive grid directions in the offset integral gives

$$
h^D\mathbb E_\xi m=2a_0 r^D t^{D-2}\rho^{-n}V_n(t e^{i\psi}).
\tag{12}
$$

Let $A$ be the folded pair graph of the coefficient cutoff $20$, rooted at the coincident run-zero state. A carry updates as in (5) and an overlap scales by $\beta^{-1}$ at each step. The added residual shift after $j$ digits of a displacement $\alpha^n w$ has modulus at most one for $|w|\le1$ and $j\le n$. Any contribution has carry modulus at most five, so the coefficient cutoff keeps it. Before folding, if $d_s(w)$ is the zero-shift overlap minus the shifted overlap at carry $s$, divided by $a_0$, swapping the two prefixes interchanges $d_s(w)$ and $d_{\operatorname{swap}(s)}(-w)$. The deficit $F$ is even, so the symmetric terminal vector $(d_s(w)+d_s(-w))/2$ yields the same exact root deficit. It is a function on folded states. Hence $\beta^n F(\alpha^n w)/a_0=e_0^\top A^n$ applied to this vector. This fold uses ordered overlaps before identification and counts the full multiplicities, including the two orientations of the first split.

The certificate verifies $e_0^\top A^{10}p_3(A)p_4(A)=0$ by integer row iteration. The boundary-tube bound $F(\alpha^n w)=O((\rho/\beta)^n)$ eliminates the $\beta$ mode for $|w|\le1$. For $n\ge10$, the scalar sequences $\beta^n F(\alpha^n w)/a_0$ and $V_n(w)$ are therefore exact sums of six exponential modes, with bases $\alpha,\bar\alpha,\rho,\nu,\lambda,\bar\lambda$. Write $P(X)=(X^2+(\beta-1)X+\beta^{-1})p_4(X)$ for the corresponding annihilator, and $v_\mu(w)$ for the coefficient of $\mu^n$ in $V_n(w)$. With $\mathsf E$ the forward shift of the sample index,

$$
v_\mu(w)=\mu^{-10}\frac{\big[(P(X)/(X-\mu))(\mathsf E)V(w)\big]_{10}}{P'(\mu)}.
\tag{13}
$$

Continuous profiles $A_m,B_m$ in (12) are $2a_0 r^D t^{D-2}$ times $v_\rho(t e^{i\psi}),v_\lambda(t e^{i\psi})$, respectively. The samples in (13) also prove their continuity by $L^1$ translation continuity.

Apply $Q_{\mathbb C}(X)=(X^2+(\beta-1)X+\beta^{-1})(X-\rho)(X-\nu)$ to $V_n(1)$ at $n=10$. This removes all modes except $\lambda,\bar\lambda$, so the surviving real value is $2\operatorname{Re}(\lambda^{10}Q_{\mathbb C}(\lambda)v_\lambda(1))$. Apply $Q_{\mathbb R}(X)=P(X)/(X-\rho)$ at the same index to $V_n(1)-V_n(e^{i\pi/4})$. This isolates $\rho^{10}Q_{\mathbb R}(\rho)(v_\rho(1)-v_\rho(e^{i\pi/4}))$. The quadratic factor of $P$ is positive at $\rho$, and $p_4'(\rho)=4\rho^3-2>0$, giving $Q_{\mathbb R}(\rho)>0$. The exact enclosures are

$$
\big[Q_{\mathbb C}(\mathsf E)V(1)\big]_{10}\in(0.1776,0.1777),\qquad
\big[Q_{\mathbb R}(\mathsf E)(V(1)-V(e^{i\pi/4}))\big]_{10}
\in(-18.575,-18.574).
\tag{14}
$$

The following specifies the input and errors for reproducing (14). The script bisects the real roots $\beta,\rho,\nu$ in the brackets $[1,2],[1,3/2],[-1,0]$ using exact signs, with dyadic scale $2^{832}$. It encloses $x=(1-\beta)/2$, $y=\sqrt{\beta^{-1}-x^2}$, and $\alpha^2=(x^2-y^2)+2ixy$ by outward-rounded interval operations and integer square roots. An overlap at algebraic displacement $v$ starts from carry $v$ in the two run-zero tiles. Update both runs and the carry as above, adding one path per legal digit choice. Discard a child only if the interval lower bound for the modulus of its carry exceeds $4$. With no residual shift, legal tail differences have modulus below $4$. A zero-carry state at depth $d$ contributes $\beta^{-d}$ times $1,\ \beta^{-1}+\beta^{-2}$, or $\beta^{-1}$, according to $\max(i,j)=0,1,2$. These are the relative areas of the smaller nested tail set. Each surviving branch at depth $790$ contributes in $[0,\beta^{-790}]$. Sum these powers with their integer multiplicities, enclosing the Horner evaluation with the two endpoints of the bracket for $\beta$. The script verifies interval width below $10^{-15}$ for every sampled overlap.

The six samples $n=10,\ldots,15$ use the direction pairs $(1,i)$ and $(e^{i\pi/4},ie^{i\pi/4})$. Keep $1$ exact. For each other direction $w$, compute intervals for $w\alpha^{-410}$. Round in the lattice $\mathbb Z+\mathbb Z\alpha$ by choosing the coefficient of $\alpha$ from the imaginary coordinate divided by $y$, then the integer coefficient from the residual real coordinate. Check by squaring the two coordinate error bounds that the error in that lattice is less than one. Multiply back by $\alpha^{410}$ exactly in $\mathbb Z[\alpha]$. The replacement $v$ satisfies $|v-w|<r^{410}$. For the sampled displacements $\alpha^n v$ the error is at most $r^{410}$.

To propagate this replacement rigorously, the symmetric-difference triangle inequality gives $|F(z)-F(z')|\le F(z-z')$. For $|e|\le r^{410}$, set $w=e/\alpha^{410}$, and use the six-root recurrence for $f_j=\beta^j F(\alpha^j w)/a_0$ starting at $j=10$. The generating function of $f_{10+k}$ has denominator $\prod_\mu(1-\mu z)$, over the six roots of $P$, and numerator of degree at most five. All six roots have modulus less than $3/2$. Using $|f_j|\le 2^{15}$ for $10\le j\le15$, every numerator coefficient has absolute value at most $2^{15}(1+3/2)^6<2^{23}$. At order $k$, the reciprocal denominator coefficients are bounded by $\binom{k+5}{5}(3/2)^k$, by expanding the six geometric series. At $k=400$ this yields

$$
F(e)/a_0\le
6\cdot 2^{23}\binom{405}{5}(3/2)^{400}/(9/5)^{410}<10^{-14}.
\tag{15}
$$

The last inequality is checked with integers. Enlarge each deficit interval by this amount per replaced direction before multiplying by $\beta^n$, and apply the two signed filters using interval products. For $Q_{\mathbb R}$, the quotient $p_4(X)/(X-\rho)$ is $X^3+\rho X^2+\rho^2 X+\rho^3-2$. This gives (14) using only Python's standard library, with no floating-point choices or numerical entropy computations. [Replay script](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/quantum-geometry/replay/rauzy-entropy-subleading.py)

    python3 experiments/quantum-geometry/replay/rauzy-entropy-subleading.py

The first enclosure gives $B_m(1,0)\ne0$, and the second gives $A_m(1,0)<A_m(1,\pi/4)$. By (2) both conclusions persist for the corresponding Ising profiles at every sufficiently small fixed positive $g$.

## Both signs at every fixed grid orientation

The rotations by $\phi$ and $\vartheta=\arg\lambda$ are rationally independent modulo $2\pi$. The irreducible cubic $p_3$ has discriminant $-44$, so its splitting group is $S_3$. The quartic $p_4$ is irreducible modulo $3$. It has no linear factor and its remainders on the monic irreducible quadratics $X^2+1,\ X^2+X+2,\ X^2+2X+2$ are $X,\ X+1,\ X+1$. Its cubic resolvent $X^3+4X-4$ has no rational root, so the splitting group acts transitively on the three pairings of four roots. Its order is divisible by $3$ and $4$, and the nonsquare discriminant $-688$ excludes $A_4$. Thus its splitting group is $S_4$. The two splitting fields have different unique quadratic subfields $\mathbb Q(\sqrt{-11})$ and $\mathbb Q(\sqrt{-43})$. Their intersection is Galois and has group a common quotient. Every nontrivial quotient of $S_3$ has a $C_2$ quotient, which would give a common quadratic subfield. The intersection is therefore $\mathbb Q$.

An integer phase relation would give $(\alpha/\bar\alpha)^a(\lambda/\bar\lambda)^b=1$ after squaring the equality of unit complex numbers. In the compositum, a quartic automorphism fixing the cubic field can send $\lambda,\bar\lambda$ to $\rho,\nu$. Taking moduli forces $b=0$. An automorphism sending $\alpha$ to $\beta$ and $\bar\alpha$ to a distinct cubic root then forces $a=0$. Hence for any fixed $\theta$ the pairs $(\theta-(n+1)\phi,n\vartheta)$ are dense modulo $2\pi$. For example, each nonconstant Fourier character has vanishing Cesàro mean by the geometric sum formula, which gives equidistribution and density in every tail.

Take $h_n=r^{n+1}$, $\psi_n=\theta-(n+1)\phi$, and fix $g>0$ sufficiently small. By (1) and $r<|\omega|$, the upper and lower limits of

$$
\frac{h_n^D\mathbb E_\xi S_L-A_g(1,\psi_n)}{|\omega|^n}
$$

are $2\max_\psi|B_g(1,\psi)|$ and its negative. Indeed the expression approaches $2\operatorname{Re}(e^{in\vartheta}B_g(1,\psi_n))$ with error tending to zero, and density realizes both extrema of the continuous function on the two-torus. The maximum is positive because $B_g(1,0)\ne0$. In entropy units, $h_n^{-D}|\omega|^n=r^{-D}|\lambda|^n$ is a constant times $h_n^{-d_\lambda}$. Density of $\psi_n$ also gives distinct leading limits of $h_n^D\mathbb E_\xi S_L$ by taking the phases $0,\pi/4$.

If $g_n>0$ tends to zero with $\log(1/g_n)=o(n)$, taking $p=2$ in (1) makes the remainder $O(u(g_n)r^n)$, since $r^n/(g_n\log(1/g_n))\to0$. Divide the same numerator, with its full $A_{g_n}$, by $u(g_n)|\omega|^n$. Equation (2) and the same density argument give the upper and lower limits $\pm\max_\psi |B_m(1,\psi)|/4$. For example $g_n=1/\log(1/h_n)$ satisfies this condition. The corresponding unnormalized scale is $u(g_n)h_n^{-d_\lambda}$.

The result concerns the mesh-cell average of the actual Ising entropy on the guarded dyadic tori. The expansion and its sign subsequences at individual prescribed offsets remain open, including the effect of replacing the fixed physical guard by a one-step guard. The result also leaves open the analogous term for the other planar realizations, persistence at larger coupling, and terms at or below the $O(u(g)r^n)$ normalized remainder scale.
