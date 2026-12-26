# E.8.1.10 Global Hilbert Reconstruction and Finite Clique Improvements {#sec-appe-hilbert-global-sub-jung}

Given only a bound on the additive defect of each triangle, can a single vertex potential fit every edge of a chordal graph below the Jung threshold? Every finite chordal graph admits the same factor $241361/100000$, strictly below $1+\sqrt2$. Every finite clique bound reduces that factor further. At clique cutoffs $31$, $51$, and $101$, retaining the energy of the triangle curls gives smaller bounds still.

## E.8.1.10.1 The Global Bound and the Ordered Triangle Invariant

Write $g_{ij}=g(i,j)$. An ordered triangle $(i,j,k)$ has edges $ij$, $jk$, and $ik$, and its curl is $g_{ij}+g_{jk}-g_{ik}$. The residual of a potential $p$ on the directed edge $ij$ is $g_{ij}+p(i)-p(j)$. The three potential values cancel in the triangle sum, so reconstruction preserves the curl. Set $R=241361/100000$.

::: {.theorem #thm-appe-hilbert-global-sub-jung title="Global Hilbert Reconstruction Below the Jung Threshold" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/HilbertGlobalSubJung.SimpleGraph.IsChordal.exists_hilbert_gain_potential_sub_jung"}
Let $V$ be a finite type (Finite), $G$ a simple chordal graph on $V$, and $E$ a normed additive commutative group with a real inner-product space structure. Let $g:V\times V\to E$ and let $D\ge0$ be real. Suppose $g_{ji}=-g_{ij}$ for all $i,j\in V$ and $\|g_{ij}+g_{jk}-g_{ik}\|\le D$ for every ordered triangle $(i,j,k)$. Then there exists $p:V\to E$ such that $\|g_{ij}+p(i)-p(j)\|\le RD$ on every directed edge $ij$. Moreover,

$$
\begin{aligned}
R &< \frac{2414}{1000},\\
\frac{2414}{1000} &< 1+\sqrt2,\\
\frac{3}{5000} &< 1+\sqrt2-R.
\end{aligned}
$$
:::

::: {.proof #pf-appe-hilbert-global-sub-jung}
If $D=0$, the triangle curls vanish. Inserting vertices in reverse perfect elimination order then integrates the gains exactly. If $D>0$, first divide the gains by $D$. When inserting a vertex $a$, its earlier neighbors form a clique, and each neighbor $i$ gives a candidate $c_i=g_{ia}+p(i)$. If $x_{ij}$ is the old edge residual, then $x_{ij}-(c_i-c_j)$ is the curl of the new triangle, with norm at most $1$.

Put $d(x)=R^2-\|x\|^2$. For each old triangle ordered by insertion time, maintain $F(\langle x,t\rangle/R)\le w d(x)+d(y)+d(z)$, where $x$ is its earliest edge, $y,z$ are its other edges, $t$ is its curl, $w=157/1000$, and $F$ is piecewise quadratic. A singleton constraint controls each new edge, and a constraint for each pair of earlier neighbors controls the new triangle. Write these constraints as averages of squared distances with constant offsets. Every probability mixture of the constraints induces weights $q_i$ on the earlier neighbors. The weighted barycenter minimizes the mixed squared distances.

The variance identity decomposes the reduction in variance into a diagonal term, the deficits of old edges and new curls, row-mean energy, and centered energy. For each pair, sum over the suffix starting at its later endpoint. A decreasing scalar envelope controls the fluctuations of projected curls and the deficits of their companion edges. A degree-four weighting of prefixes gives a second bound on edge deficits from old triangles with small projected curl. Combining both estimates with the variance identity bounds the minimum of every mixture by $-(57/10)\sum_i q_i^2$. The finite quadratic minimax lemma now gives a single new potential value satisfying every singleton and pair constraint. An empty predecessor clique imposes no constraints. After induction, multiply the potential by $D$. Squaring $141421/100000$ and comparing it with $2$ gives the square-root estimate needed for the three strict comparisons. The full proof is checked by the Lean kernel.
:::

The exact piecewise function, scalar envelope, and final budget inequality appear with their rational certificates in the [global scalar certificate source][global-certificate].

## E.8.1.10.2 An Improvement at Every Finite Clique Cutoff

The clique bound limits the number of weights at each insertion. Even the most evenly spread weights have a positive sum of squares determined by that bound.

::: {.theorem #thm-appe-hilbert-global-clique-credit title="Squared-Radius Improvement at Finite Clique Cutoffs" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/HilbertGlobalSubJung.SimpleGraph.IsChordal.exists_hilbert_gain_potential_clique_credit"}
Let $V$ be a finite type (Finite), $G$ a simple chordal graph on $V$, and $E$ a normed additive commutative group with a real inner-product space structure. Take a natural number $N\ge1$ and suppose every finite clique $S$ satisfies $\lvert S\rvert\le N+1$. Let $g:V\times V\to E$ and let $D\ge0$ be real. Suppose $g_{ji}=-g_{ij}$ for all $i,j\in V$ and $\|g_{ij}+g_{jk}-g_{ik}\|\le D$ for every ordered triangle $(i,j,k)$. Set $R_N=\sqrt{R^2-57/(10N)}$, using the real value of $N$ under the square root. Then there exists $p:V\to E$ such that $\|g_{ij}+p(i)-p(j)\|\le R_ND$ on every directed edge $ij$. Moreover, $R_N\le R-59/(50N)$, with $N$ again taken as real in the right-hand side.
:::

::: {.proof #pf-appe-hilbert-global-clique-credit}
The new vertex and its earlier neighbors form a clique, so there are at most $N$ candidates. On a nonempty predecessor clique, Cauchy–Schwarz gives $\sum_i q_i^2\ge 1/N$. Use the resulting $57/(10N)$ reduction in each mixture to tighten the singleton and pair constraints. This preserves the ordered triangle invariant and lowers the squared radius from $R^2$ to $R^2-57/(10N)$. An empty predecessor clique requires no candidate values. Rescale for a positive budget and use exact integration at zero budget. The right-hand side of the linear bound is nonnegative for $N\ge1$. Squaring it gives the comparison with the radicand. The full proof is checked by the Lean kernel.
:::

## E.8.1.10.3 Retained-Curl Bounds at Three Clique Cutoffs

Here each cutoff comes with its own radius. The value $N_k$ bounds the number of earlier neighbors at insertion, and $N_k+1$ bounds the clique size in the whole graph.

| $k$ | $N_k$ | $N_k+1$ | $R_k$ |
| --- | ---: | ---: | ---: |
| `thirtyOne` | $30$ | $31$ | $22302/10000$ |
| `fiftyOne` | $50$ | $51$ | $22913/10000$ |
| `hundredOne` | $100$ | $101$ | $23434/10000$ |

::: {.theorem #thm-appe-hilbert-global-retained-curl title="Retained-Curl Reconstruction at Three Clique Cutoffs" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/HilbertGlobalSubJung.SimpleGraph.IsChordal.exists_hilbert_gain_potential_retained_curl"}
Let $V$ be a finite type (Finite), $G$ a simple chordal graph on $V$, and $E$ a normed additive commutative group with a real inner-product space structure. Take any $k$ in the table and suppose every finite clique $W$ satisfies $\lvert W\rvert\le N_k+1$. Let $g:V\times V\to E$ and let $D\ge0$ be real. Suppose $g_{ji}=-g_{ij}$ for all $i,j\in V$ and $\|g_{ij}+g_{jl}-g_{il}\|\le D$ for every ordered triangle $(i,j,l)$. Then there exists $p:V\to E$ such that $\|g_{ij}+p(i)-p(j)\|\le R_kD$ on every directed edge $ij$.
:::

::: {.proof #pf-appe-hilbert-global-retained-curl}
Normalize a positive budget to $1$ and insert vertices in reverse perfect elimination order. On small cliques, maintain a lower bound on a weighted sum of edge deficits and squared fixed triangle curls. For cliques containing the new vertex, each subset of earlier neighbors gives a constraint on a sum of squared distances. The new triangle curls determine its constant term. Average the old clique inequalities with products of the vertex weights. The coefficient of a fixed edge or triangle is an elementary symmetric polynomial on the complementary vertices. Pair averaging gives the upper bound at uniform weights and controls the loss from uniformity by the squared variation of the weights. Substitute the resulting lower bound on old clique deficits into the weighted projection identity, then apply the scalar certificate to every probability mixture of the constraints. The common center satisfies every subset constraint, and the singleton constraints give the squared-radius bound for new edges. After induction, take square roots and restore the original scale. The empty subset gives a vacuous constraint, and zero budget allows exact integration. The full proof is checked by the Lean kernel.
:::

## E.8.1.10.4 The Source Proof for Finite Cutoffs

The finite argument first proves the unit-budget version. Use the same $V,G,E,k,g$ as in the preceding theorem, with the same clique bound and skewness condition. If the curl norm is at most $1$ on every ordered triangle, one potential $p$ has residual norm at most $R_k$ on every directed edge. The companion source gives this step and the scalar lemmas below. The three theorem boxes above cite the frozen ledger. [`exists_retained_potential`][unit-budget]

- For real $a,b,c$, if $a>0$ and $b^2<4ac$, then $c+bx+ax^2>0$ for every real $x$. Complete the square. [`quadratic_pos`][quadratic]
- For real $q,b,u,t,H,\ell$, suppose $q>0$, $q+b>0$, $\ell^2<4qH$, and $(\ell-b(t-2u))^2<4(q+b)(H-bu(t-u))$. Then $-q(x-u)^2+bx\max(t-x,0)<H+\ell(x-u)$ for every real $x$. Split at $x=t$ and apply the quadratic discriminant condition on each branch. [`penalty_affine_lt`][affine]
- Given a certificate for parameters $\tau$ and an index type $I$ with a finite enumeration (Fintype), suppose $\lvert I\rvert\le N_\tau$ and $p:I\to\mathbb R$ satisfies $\sum_i p_i=1$. The envelope $\mathcal E_\tau(p)$ is strictly below the negative of the certificate's margin, hence strictly below $0$. After padding to $N_\tau$ entries with zeros, the linear terms of the affine majorant sum to zero. Under the same hypotheses, any real $L\le\mathcal E_\tau(p)$ satisfies $L<0$. These scalar results allow signed weights. [`envelope_lt_margin`, `envelope_neg`, and `closes_mixture`][margin]
- Each of the three choices of $k$ above has margin $1/20000$. For its parameters $\tau$ and an index type $I$ with a finite enumeration (Fintype), if $\lvert I\rvert\le N_k$ and $p:I\to\mathbb R$ satisfies $\sum_i p_i=1$, then $\mathcal E_\tau(p)<-1/20000$. [`finite_envelope_neg`][finite-envelope]

The envelope combines four inputs into a single mixture bound. Given parameters $\tau$ with $N_\tau>0$, let $p:I\to\mathbb R$ for an index type $I$ with a finite enumeration (Fintype). Write $A=\sum_i p_i^2$, $M=(1-A)/2$, $u_\tau=1/N_\tau$, and $P=\sum_i p_i\max(\theta_\tau-p_i,0)$. Here $r_\tau=R_\tau^2$, $c_\tau=1+1/\mu_\tau$, $\theta_\tau=\sigma_\tau/N_\tau$, and $\beta_\tau=c_\tau\theta_\tau$. The quantities $B_\tau,Q_\tau,K_\tau$, $e_\tau$, and $J_\tau$ are `credit`, `Q`, `rankCoeff`, `edgeFactor`, and `distinctUniform N s` in the source, and $C_\tau$ is `constantTerm`. The envelope is $\mathcal E_\tau(p)=C_\tau-Q_\tau(A-u_\tau)+K_\tau P$. Suppose $B_\tau\ge0$ and the real numbers $V_0,D_0,T,H,X,F_0$ satisfy

$$
\begin{aligned}
V_0 &\le (1+\mu_\tau)(r_\tau M-D_0-c_\tau T)+c_\tau H,\\
B_\tau F_0 &\le (1+\mu_\tau)(D_0+c_\tau T),\\
J_\tau-\binom{s_\tau}{2}e_\tau(A-u_\tau)&\le F_0,\\
c_\tau H+\beta_\tau X&\le c_\tau M+K_\tau P.
\end{aligned}
$$

Combining the inequalities eliminates $D_0,T,H$ and gives $V_0-r_\tau+\beta_\tau X\le\mathcal E_\tau(p)$. The binomial coefficient here uses the real formula $s_\tau(s_\tau-1)/2$. This assembly lemma allows arbitrary $p$. When $\tau$ comes from one of the given choices of $k$, the certificate supplies $N_\tau>0$ and $B_\tau\ge0$. With the same four inputs, if also $\lvert I\rvert\le N_k$ and $\sum_i p_i=1$, then $V_0-r_\tau+\beta_\tau X<-1/20000$. [`mixture_le_envelope` and `finite_mixture_neg`][mixture]

## E.8.1.10.5 The Optimal Coefficient

As in [Appendix E.8.1.9](appendix-e-s08-s01-s09-hilbert-reversal-circle-su2.md#sec-appe-hilbert-reversal-circle-su2), let $C_{\mathrm{Hilb}}^*$ be the infimum of unit-budget coefficients valid for all finite simple chordal graphs and all real inner-product spaces. By [@thm-appe-hilbert-global-sub-jung], $C_{\mathrm{Hilb}}^*\le241361/100000<2.414<1+\sqrt2$. The restricted coefficient $C_{\mathrm{Hilb}}^{(m)}$ ranges over graphs whose cliques have at most $m$ vertices.

::: {.problem #prob-appe-hilbert-global-optimal title="The Optimal Global Hilbert Coefficient"}
Determine the exact value of $C_{\mathrm{Hilb}}^*$, and decide whether $C_{\mathrm{Hilb}}^{(m)}=C_{\mathrm{Hilb}}^*$ for some $m$.
:::

The word-core crossing gives the global lower bound $C_{\mathrm{Hilb}}^*>1.53225$. With early disconnection of fresh vertices, a computer-assisted proof raises it to $C_{\mathrm{Hilb}}^*>1.558$. Both are in the next appendix. [Appendix E.8.1.11](appendix-e-s08-s01-s11-hilbert-euclid-lp-pinned-crossings.md#sec-appe-hilbert-euclid-lp-pinned-crossings) The computer-assisted proof in Section E.8.1.10.7 gives $C_{\mathrm{Hilb}}^{(6)}<3/2$. The global upper bound $2.413469$ and the bound $C_{\mathrm{Hilb}}^{(22)}<2$ still require their own evidence.

## E.8.1.10.6 The Finite-Clique Limit and One-Vertex Insertion

How do the restricted coefficients approach the global one? All coefficients below are nonnegative real numbers.

**Proposition (manual derivation).** The coefficient $C_{\mathrm{Hilb}}^{(m)}$ is nondecreasing in $m$, and $C_{\mathrm{Hilb}}^*=\sup_mC_{\mathrm{Hilb}}^{(m)}$. Both $C_{\mathrm{Hilb}}^*$ and every $C_{\mathrm{Hilb}}^{(m)}$ are themselves admissible. Moreover $C_{\mathrm{Hilb}}^{(1)}=C_{\mathrm{Hilb}}^{(2)}=0$ and $C_{\mathrm{Hilb}}^{(3)}=1$.

Proof. Every finite graph has finite clique number, so a coefficient is globally admissible exactly when it is admissible for every $m$. This gives monotonicity and the supremum formula. Fix a graph and a gain. Projecting a potential to the finite-dimensional span of the gains does not increase residuals. After the potential is fixed at one vertex of each connected component, the potentials with bounded residuals form a compact set, so the least maximal residual is attained. It is at most every admissible coefficient, hence at most their infimum. A chordal graph with cliques of at most $2$ vertices is a forest, on which gains integrate exactly. For cliques of at most $3$ vertices, insert vertices in reverse perfect elimination order and keep residuals at most $1$. A new vertex has at most two old neighbours, whose candidate values are at distance at most $2$, and the midpoint works. The lower bound is the case $k=2$ of [@thm-appe-chordal-exact-hilbert-simplex].

Can a reconstruction that sees the whole graph in advance do better than a rule that inserts one vertex at a time and sees only the current clique? In a fixed finite-dimensional target it cannot, and the coefficient need not be relaxed.

Take $H=\mathbb R^d$, $m\ge1$ and $R\ge0$. A state is a nonempty set $K$ of at most $m$ vertices with skew residuals $x_{ij}\in H$ such that $\|x_{ij}\|\le R$ and every triangle curl has norm at most $1$. A challenge gives a nonempty $K'\subseteq K$ with $\lvert K'\rvert\le m-1$, a new vertex $a$, and candidate values $c_i\in H$ for $i\in K'$ with $\|x_{ij}+c_j-c_i\|\le1$. A reply is a point $p\in H$ with every $\|c_i-p\|\le R$. The new state is $K'\cup\{a\}$ with $x_{ia}=c_i-p$. Let $S_0$ be the set of all states. A state belongs to $S_{n+1}$ if every challenge to it has a reply that keeps the new state in $S_n$. Write $S_\infty=\bigcap_nS_n$.

**Proposition (manual derivation).** The one-vertex state belongs to $S_\infty$ if and only if, on every finite chordal graph with cliques of at most $m$ vertices, every $H$-valued gain with curls of norm at most $1$ has a potential with residuals at most $R$. In that case a single reply rule, depending only on the state of the current clique and the candidate values, works for all these graphs.

Proof. The sets $S_n$ are closed under passing to nonempty subsets of $K$ and decrease with $n$. We first show that they are topologically closed. This is clear for $S_0$. Suppose it holds for $S_n$, let states $x^k$ in $S_{n+1}$ converge to $x$, and let $(K',c)$ be a challenge to $x$. Let $c^0_i$ be the average of $x_{il}$ over $l\in K'$. Then $x_{ij}+c^0_j-c^0_i$ is an average of curls in which the terms $l=i,j$ vanish, so its norm is strictly less than $1$. Hence $(1-\varepsilon)c+\varepsilon c^0$ is also a legal challenge to $x^k$ for all large $k$. The replies are bounded. Letting $k\to\infty$ and then $\varepsilon\to0$ gives a suitable reply to $(K',c)$. For a state in $S_\infty$, the replies that keep the new state in $S_n$ therefore form a decreasing sequence of nonempty compact sets, which have a common point. That point keeps the new state in $S_\infty$.

Suppose the one-vertex state belongs to $S_\infty$. Insert the vertices $a$ in reverse perfect elimination order. The old neighbours of $a$ form a clique $K'$. Put $c_i=g_{ia}+u(i)$, choose $p$ by the rule just found, and set $u(a)=p$. Every new clique is contained in $K'\cup\{a\}$, so the state of every clique stays in $S_\infty$. If there are no old neighbours, set $u(a)=0$.

Conversely, we prove by induction on $n$ that for $(K,x)\notin S_n$ there is a finite chordal graph containing $K$ as a clique, with cliques of at most $m$ vertices, and a gain equal to $x$ on $K$ with curls of norm at most $1$, such that no potential vanishing on $K$ has all residuals at most $R$. For $n=0$ there is nothing to prove. Let $(K,x)\notin S_{n+1}$. Take a challenge $(K',c)$ for which every reply $p$ gives a new state outside $S_n$, and let $G_p$ be the graph supplied by the induction hypothesis. Add $p$ to the gains into $a$ and subtract it from those out of $a$. The curls do not change, the gain of $G_p$ on $K'\cup\{a\}$ becomes $(x,c)$, and every potential with $u|_{K'}=0$ and $u(a)=p$ fails. The values $u(a)$ that admit a successful potential form a closed set, because for bounded $u(a)$ the successful potentials are bounded on the component of $a$, and the other components do not depend on $u(a)$. The failure therefore persists in a neighbourhood of $p$. The set of replies is compact, so the neighbourhoods of finitely many graphs $G_{p_1},\dots,G_{p_k}$ cover it. Glue $K\cup\{a\}$ and these graphs along the clique $K'\cup\{a\}$. The result is chordal, its cliques still have at most $m$ vertices, and every value $u(a)$ fails. Applying this to the one-vertex state, and translating the potential to vanish at that vertex, gives a counterexample.

## E.8.1.10.7 Complete Graphs and Cliques of at Most Six Vertices

How large is the coefficient when the whole graph is one clique?

**Proposition (`manual derivation`).** For $n\ge2$ and a real inner-product space $E\ne0$, the least unit-budget coefficient for $K_n$ with gains in $E$ is $(n-2)/n$.

Proof. Put $p(i)=\frac1n\sum_kg_{ki}$ with $g_{ii}=0$. The residual $g_{ij}+p(i)-p(j)$ is the average over $k$ of the curls $g_{ki}+g_{ij}-g_{kj}$. The terms $k=i$ and $k=j$ vanish, so its norm is at most $(n-2)/n$. Conversely, take a unit vector $v$ and $g_{ij}=v$ for $i<j$. Every curl is $\pm v$. Along the directed cycle $1\to2\to\cdots\to n\to1$ the potential cancels and the gains sum to $(n-2)v$, so one of the $n$ residuals has norm at least $(n-2)/n$.

A complete graph therefore never needs a coefficient of $1$. More generally, if a vertex $o$ is adjacent to all others, then $p(i)=g_{oi}$ turns every residual into the curl of a triangle at $o$, and the coefficient $1$ suffices. A coefficient above $1$ is therefore needed only when some connected component has no such vertex. For cliques of at most six vertices, how much above $1$ can it be?

**Proposition (computer-assisted proof).**

$$
C_{\mathrm{Hilb}}^{(4)}\le1.231,\qquad C_{\mathrm{Hilb}}^{(5)}\le1.383,\qquad C_{\mathrm{Hilb}}^{(6)}\le1.499<\frac32 .
$$

The first two improve the bounds $259/200$ and $\sqrt{10275/4576}$ of [@thm-appe-hilbert-reversal-four-separation] and [@thm-appe-hilbert-reversal-five-separation]. The case $k=m-1$ of [@thm-appe-chordal-exact-hilbert-simplex] gives the lower bounds $\sqrt{2-2/(m-1)}$, that is, $1.1547$, $1.2247$ and $1.2649$ rounded down.

Proof. At zero budget the gains integrate exactly, so let the budget be $1$. Fix $m$ and the constants in the table.

| $m$ | $R$ | $(\gamma_3,\kappa_3)$ | $(\gamma_4,\kappa_4)$ | $(\gamma_5,\kappa_5)$ |
| :--- | :--- | :--- | :--- | :--- |
| $4$ | $1.231$ | $(0.769,\,3.778)$ | | |
| $5$ | $1.383$ | $(0.541,\,5.196)$ | $(0.688,\,9.037)$ | |
| $6$ | $1.499$ | $(0.604,\,6.141)$ | $(0.565,\,11.212)$ | $(0.506,\,17.249)$ |

For a clique $Q$ of size $s\ge3$ with residuals $x_{ij}$ put

$$
\mathcal E(Q)=\sum_{\{i,j\}\subseteq Q}\|x_{ij}\|^2-\gamma_s\sum_{\{i,j,k\}\subseteq Q}\|x_{ij}+x_{jk}+x_{ki}\|^2 .
$$

Insert the vertices in reverse perfect elimination order and maintain two properties. Every residual has norm at most $R$, and $\mathcal E(Q)\le\kappa_s$ for every clique of size $3\le s\le m-1$. A new vertex without old neighbours imposes no condition. Otherwise let its old neighbours be $1,\dots,n$ with $1\le n\le m-1$, and let $c_i$ be the sum of the gain from $i$ to the new vertex and the potential at $i$. The new residuals are $c_i-p$, and the curls $x_{ij}+c_j-c_i$ do not depend on $p$. For nonempty $S\subseteq\{1,\dots,n\}$ with $\lvert S\rvert\le m-2$, let $F_S(p)$ be $\|c_i-p\|^2-R^2$ if $S=\{i\}$. Otherwise let it be the energy $\mathcal E$ of $S$ together with the new vertex, minus $\kappa_{\lvert S\rvert+1}$. We need a $p$ with all $F_S(p)\le0$. If $n=1$, take $p=c_1$.

Suppose there is no such $p$. Each $F_S$ equals $\lvert S\rvert\,\|p\|^2$ plus an affine function of $p$. The maximum of the $F_S$ is therefore convex and coercive on the span of the data and attains a positive minimum at some $p_*$. There $0$ is a convex combination of the gradients of the active functions. This gives weights $z_S\ge0$ with $\sum_Sz_SF_S(p)>0$ for every $p$, and we scale them so that $\sum_Sz_S\lvert S\rvert=1$. Put $w_i=\sum_{S\ni i}z_S$, so that $\sum_iw_i=1$. All conditions are invariant under relabelling the old vertices, so we may assume $w_1\ge\cdots\ge w_n$. These $w$ form a simplex, which the computation bisects into finitely many small simplices.

For each small simplex with vertices $w^1,\dots,w^n$, the certificate gives a rational $w^0$ with $\sum_iw^0_i=1$, and $n$ functions $Y_i$. Each $Y_i$ is a constant plus a quadratic form in the residuals $x_{ij}$ and the differences $c_i-c_1$. With $m_0=\sum_iw^0_ic_i$, all legal data satisfy

$$
F_S(m_0)\le\sum_{i\in S}Y_i\quad\text{for every }S,\qquad \sum_iw^v_iY_i\le0\quad\text{for }v=1,\dots,n .
$$

If $w$ lies in this simplex, it is a convex combination of the $w^v$, so $\sum_Sz_SF_S(m_0)\le\sum_Sz_S\sum_{i\in S}Y_i=\sum_iw_iY_i\le0$. This contradicts the positivity at $p=m_0$. Hence a suitable $p$ exists and the induction continues.

Each displayed inequality is certified by nonnegative multipliers for the old conditions $\|x_{ij}\|^2\le R^2$ and $\mathcal E(Q)\le\kappa_s$ and for the bounds $1$ on the squared norms of the curls. Take the right-hand side minus the left-hand side of the inequality, and subtract the slacks of these conditions times their multipliers. What remains is a nonnegative constant plus a positive semidefinite quadratic form, which is nonnegative on vectors of any inner-product space. The numbers of simplices are as follows.

| $m$ | $n=2$ | $n=3$ | $n=4$ | $n=5$ |
| :--- | ---: | ---: | ---: | ---: |
| $4$ | $2$ | $49$ |  |  |
| $5$ | $1$ | $5$ | $87$ |  |
| $6$ | $1$ | $2$ | $6$ | $94$ |

Two programs that share no code checked all multipliers, the positive semidefiniteness and the bisection in exact integer arithmetic. One assembles the coefficient matrices, subtracts from each the product of an integer triangular matrix and its transpose, and checks that the difference is diagonally dominant. The other evaluates the forms on integer configurations, recovers the matrices by polarization, and tests them after an integer triangular congruence. The three upper bounds rest on the argument above and on this computation, and use no frozen theorem.

[global-certificate]: https://github.com/the-omega-institute/trureturing/blob/8cb826a0a80a9e3bff77cd9126e1c3314d23e974/D5/S3/Combinatorics/Graph/Chordal/Reconstruction/HilbertGlobalSubJungCertificate.lean#L72
[unit-budget]: https://github.com/the-omega-institute/trureturing/blob/8cb826a0a80a9e3bff77cd9126e1c3314d23e974/D5/S3/Combinatorics/Graph/Chordal/Reconstruction/HilbertGlobalSubJungFinite.lean#L701
[quadratic]: https://github.com/the-omega-institute/trureturing/blob/8cb826a0a80a9e3bff77cd9126e1c3314d23e974/D5/S3/Combinatorics/Graph/Chordal/Reconstruction/HilbertGlobalSubJungFinite.lean#L79
[affine]: https://github.com/the-omega-institute/trureturing/blob/8cb826a0a80a9e3bff77cd9126e1c3314d23e974/D5/S3/Combinatorics/Graph/Chordal/Reconstruction/HilbertGlobalSubJungFinite.lean#L87
[margin]: https://github.com/the-omega-institute/trureturing/blob/8cb826a0a80a9e3bff77cd9126e1c3314d23e974/D5/S3/Combinatorics/Graph/Chordal/Reconstruction/HilbertGlobalSubJungFinite.lean#L127-L192
[finite-envelope]: https://github.com/the-omega-institute/trureturing/blob/8cb826a0a80a9e3bff77cd9126e1c3314d23e974/D5/S3/Combinatorics/Graph/Chordal/Reconstruction/HilbertGlobalSubJungFinite.lean#L305
[mixture]: https://github.com/the-omega-institute/trureturing/blob/8cb826a0a80a9e3bff77cd9126e1c3314d23e974/D5/S3/Combinatorics/Graph/Chordal/Reconstruction/HilbertGlobalSubJungFinite.lean#L313-L348
