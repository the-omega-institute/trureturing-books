# Path entropy and the choice of joint weights for native half steps {#sec-ou-apph-native-path-entropy-selection}

Can an energy per observable instruction and a positive reward for path entropy rate select the [H.7 preparation](appendix-h-native-gauge-higgs-preparation.md#sec-ou-apph-native-epochs) that retains one zero mark? **No.** At the prescribed addressed edge law, the unique optimal observed law among all stationary legal histories is the diagnostic that mixes transition rows afresh using the current source posterior. Every integrable energy depending on the current state and address has the same mean for all competitors. Retaining the mark lets past addresses improve the prediction of the next one, lowering the entropy rate. The objective increases by exactly the entropy coefficient times the information one address gives about the tilt at its source.

This rule selects the lower perfect-alignment frequency on the first spatial bond. To see why the entropy rate singles out one history law, we must distinguish two kinds of agreement. Even complete agreement with the selected law on any one finite window is compatible with entropy rate zero.

## 1. The stationary comparison {#sec-ou-apph-native-entropy-comparison}

We follow the numbering of the original [comparison and theorem](https://github.com/the-omega-institute/trureturing-books/blob/a48534fdd9d3c696b475a7977d85ee783206a8f6/books/omega-unification/en/appendix-h-native-path-entropy-selection.md#L5-L47) and [proof](https://github.com/the-omega-institute/trureturing-books/blob/a48534fdd9d3c696b475a7977d85ee783206a8f6/books/omega-unification/en/appendix-h-native-path-entropy-selection.md#L49-L377). Sections 3–5 treat all competitors. Sections 6 and 7 compute the information loss and reverse divergence for persistence. Section 8 returns to the first spatial bond and the common action.

At instruction epochs keep both signs in $Q=S^3\cap\mathbb Q^4$. Use Hamilton quaternions, $ij=k$, $q\cdot x=\operatorname{Re}(q\bar x)$. Let $\mathcal B=\{\pm i\pm j\pm k\}$ with independent signs. Keep all 64 ordered addresses $a=(\alpha,b)\in\mathcal B^2$ as distinct letters, including multiplicities at common successors. The principal factors and the individual guard are

$$
\begin{aligned}
v_b&=(3+b)/\sqrt{12},\\
q'&=M_aq=v_\alpha q\bar v_b,\\
0&<s_a(q)=q\cdot q'=\frac{9+\alpha\cdot(qb\bar q)}{12}<1 .
\end{aligned}
$$

Indeed $b^2=-3$ gives $v_b^2=(1+b)/2$ and unit norm. Expanding $(3+\alpha)q(3-b)/12$ gives rational closure and the displayed real pairing. The bound $1/2\le s\le1$ follows from the two lengths $\sqrt3$. Only fixed slots $\alpha q=qb$ are removed, at most one per $b$. Both $1/2$ and $2/3$ are allowed. The inverse address $a^{-1}=(-\alpha,-b)$ preserves overlap on reversal. There is no block guard.

Write $L$ for the H.7.1 addressed flow and $\mu$ for its source law. Section 2 specifies them and the calibrated stationary lift $\Pi(q,\ell)$ in full. Use every occurrence $\ell$ of a nontrivial zeta zero, including signs and multiplicity slots, with $p_\ell>0$, $\sum p_\ell=1$, $0<\kappa<\infty$, $z_\ell=\kappa|\gamma_\ell|$. Write $Z=z_\ell$ for the retained tilt. The persistent preparation draws $(q_0,\ell)$ from $\Pi$ and uses the common-weight kernel $K_{z_\ell}$ throughout. Denote its observed law by $P$. The diagnostic $P_\star$ starts at $\mu$ and uses

$$
\begin{aligned}
K_\star(q,a)&=L(q,a)/\mu(q)=\sum_\ell\pi_q(\ell)K_{z_\ell}(q,a),\\
\pi_q(\ell)&=\Pi(q,\ell)/\mu(q).
\end{aligned}
$$

Here $P$ is the observed law obtained by hiding the mark in $\mathbb P$ of H.7.1. The diagnostic $P_\star$ and its kernel $K_\star$ correspond to $\mathbb P_0$ and $\bar K$ there.

Compare **all** stationary laws $R$ of legal histories $(q_i,a_i)$ satisfying $q_{i+1}=M_{a_i}q_i$ and $(q_i,a_i)\sim L$. On either the forward or two-sided record use the cylinder sigma field. Stationarity determines every translated finite interval from the forward record. Write $W_n=(a_0,\ldots,a_{n-1})$ with $W_0$ empty, $R_n$ for the law of $(q_0,W_n)$, and

$$
\begin{aligned}
H_n(R)&=H_R(W_n\mid q_0),\\
h_\star&=\sum_q\mu(q)H(K_\star(q,\cdot)),\\
h_c&=\sum_{q,\ell}\Pi(q,\ell)H(K_{z_\ell}(q,\cdot)).
\end{aligned}
$$

Here $H(u)=-\sum u_i\log u_i$ in nats, with $0\log0=0$. Conditional entropy averages the conditional rows. Write $D$ for relative entropy and $I$ for mutual information, with the same logarithm.

::: {.theorem #thm-ou-apph-native-path-entropy-selection title="Conditional path entropy rate and joint weights at fixed addressed flow" status="written-proof" proof="pf-ou-apph-native-path-entropy-selection" repository="https://github.com/the-omega-institute/trureturing-books" source="Native path entropy theorem, §1" request="https://github.com/the-omega-institute/trureturing-requests/issues/2277"}
For every such prior and gain the following statements hold.

**1. Rate and equality.** $h(R)=\lim_n H_n(R)/n$ exists. Its range is $[0,h_\star]$, with $0<h_\star<\log64$. For $n\ge1$,

$$
\begin{aligned}
D_n(R)&=D(R_n\Vert P_{\star,n})=nh_\star-H_n(R),\\
D_n(R)/n&\uparrow h_\star-h(R).
\end{aligned}
$$

Zero at fixed $n$ means exactly agreement through that window, automatic at one. Even with this agreement the entire rate interval is attainable. Zero limiting deficit means exactly $R=P_\star$ on observed histories. Every other $R$ has infinite forward relative entropy against $P_\star$ on full histories.

**2. Persistence.** Persistence has $h(P)=h_c>0$. Its strictly positive gap $g=h_\star-h_c=I_P(Z;a_0\mid q_0)$ satisfies

$$
\begin{aligned}
D_n(P)&=ng-I_P(Z;W_n\mid q_0),\\
I_P(Z;W_n\mid q_0)&\uparrow H_P(Z\mid q_0).
\end{aligned}
$$

The correction grows sublinearly even for an infinite limit. Information involving a mark uses the joint preparation. The successive increments of $D_n(P)$ increase strictly from zero to $g$. No positive lower bound for $g$ holds over full priors, even at fixed gain.

**3. One-instruction energy.** For real $V$ with $\sum L|V|<\infty$ and fixed $0<\lambda<\infty$, the minimum of $\mathbb E_R V(q_0,a_0)-\lambda h(R)$ is $\sum LV-\lambda h_\star$, attained only by $P_\star$. The persistent excess is $\lambda g$.
:::

::: {.proof #pf-ou-apph-native-path-entropy-selection}
The proof uses classical Shannon conditioning and Kullback–Leibler divergence. For the finite-alphabet precursor see Oleg Kiriukhin, [*Entropy-Rate Selection for Partially Observed Processes*, Theorem 4.3 and Corollary 4.4](https://arxiv.org/html/2604.10752v1#S4), for a stationary-consistent fixed block and its one-letter extension. Here the source is countable, a letter determines the next state given that source, and the competitors have unrestricted memory. We give the argument for these records. The [norm-17 calculation in G.7.1](appendix-a-native-frame-return-tests.md#ou-app-norm17-random-frame-returns) conditions an independent loop route on a clock and frame. The [reflection test in H.2.1](appendix-h-native-reflection-and-elapsed-time.md#ou-native-pell-link-reflection-detail) concerns a blocked transfer for original gates. Neither experiment supplies the law here.

**2. Inputs from the native preparation**

For the least positive coordinate denominator $d$ put $m=\nu_3(d)$ and $d_0=d/(2^{\nu_2(d)}3^m)$, using prime valuations. The minimum denominator on the bilateral Hurwitz-unit orbit is $h_0(q)=d_0 3^m$. Set

$$
\begin{aligned}
Z_0&=\sum_q h_0(q)^{-6},\\
\mu(q)&=h_0(q)^{-6}/Z_0,\\
c(q)&=\frac{d_0^{-6}}{(400/3)Z_0},\\
e(s)&=\max(0,-\nu_3(s)),\\
L(q,a)&=c(q)F(s_a(q)),\\
F(s)&=\begin{cases}
27^{-e(s)} & e(s)\ge1,\\
74/9 & e(s)=0,\ s\ne1/2,\\
148/9 & s=1/2 .
\end{cases}
\end{aligned}
$$

Throughout, evaluate weights only on legal addresses. Give forbidden addresses mass zero. [Signed returns, Appendix A](https://github.com/the-omega-institute/trureturing-books/blob/b8d8683e9641cae19e7f604679b110afe044e3b1/books/omega-unification/en/appendix-h-native-return-haar.md#L234-L266) proves this height formula, the bound $288(2h+1)^4$ on the number of states at height $h$, and $\sum_a F(s_a)=(400/3)3^{-6m}$ on the same signed sphere with the same guard and multiplicities. Thus $0<Z_0<\infty$ and $\sum_a L(q,a)=\mu(q)>0$. Both $M_a$ and its inverse have entries in $\mathbb Z[1/6]$, so $d_0$ is unchanged. Edge reversal preserves $L$. For each attained legal $s$ let $r_s$ be the total $L$-mass at that overlap, a strictly positive probability vector on a countable set.

Classical RH [@thm-ou-ch03-imported-rh] supplies the representation $1/2+i\gamma_\ell$. The separate count with analytic multiplicity and exclusion of a central zero in [H.7.1](https://github.com/the-omega-institute/trureturing-books/blob/b8d8683e9641cae19e7f604679b110afe044e3b1/books/omega-unification/en/appendix-h-native-gauge-higgs-preparation.md#L56-L57) give countably many occurrences with individually finite, positive and collectively unbounded $|\gamma_\ell|$. Both margins $r,p$ are positive probabilities and each $s^{z_\ell}$ is finite and strictly positive. Hence [Signed returns, Appendix B](https://github.com/the-omega-institute/trureturing-books/blob/b8d8683e9641cae19e7f604679b110afe044e3b1/books/omega-unification/en/appendix-h-native-return-haar.md#L268-L286) gives the unique scaling

$$
\begin{aligned}
T_{s\ell}&=A_s B_\ell s^{z_\ell},\\
\sum_\ell T_{s\ell}&=r_s,\qquad \sum_s T_{s\ell}=p_\ell .
\end{aligned}
$$

The positive finite factors are unique up to reciprocal scaling. Fix $B_{\ell_0}=1$. As in [*Unique scaling*, “Fixing the scale”](appendix-h-native-weight-canonicality.md#ou-native-weight-ray), use the single weight $w(s)=F(s)A_s/r_s$ on attained values, one elsewhere in $(0,1)$. For the [stationary lift](appendix-h-native-weight-canonicality.md#ou-native-weight-lift) with $s=s_a(q)$ define

$$
\begin{aligned}
D_z(q)&=\sum_{a\ {\rm legal}} w(s_a(q))s_a(q)^z,\\
K_z(q,a)&=w(s)s^z/D_z(q),\\
E(q,a,\ell)&=L(q,a)T_{s\ell}/r_s=c(q)B_\ell w(s)s^{z_\ell},\\
\Pi(q,\ell)&=c(q)B_\ell D_{z_\ell}(q).
\end{aligned}
$$

Each finite row denominator is positive and finite. Summing $E$ over letters gives $\Pi$, over marks gives $L$, and over edges grouped by overlap gives $p_\ell$ by the column equation. These sums are nonnegative. Reversal preserves $E$ with mark fixed. Consequently $\Pi(\cdot,\ell)/p_\ell$ is invariant for $K_{z_\ell}=E/\Pi$ at this mark. Reversal also gives invariance of $\mu$ for $K_\star$, which is the zero-tilt row for **$F$**. The marked cylinder mass is

$$
\Pi(q_0,\ell)\prod_{i=0}^{n-1}K_{z_\ell}(q_i,a_i).
$$

The diagnostic uses $\mu(q_0)\prod_i K_\star(q_i,a_i)$. Summing out the last edge uses row normalization and summing out the first uses invariance. These give stationary laws. Explicitly, consistent probabilities on nested finite intervals covering the index set can be realized by subdividing $[0,1)$ successively into half-open intervals of the extension masses in countable order, skipping zeros. Every stage partitions the previous intervals and each cylinder has its prescribed length. Agreement on cylinders determines a probability measure by the monotone class theorem. Conditioning the marked cylinder on $q_0$ uses $\pi_{q_0}$, and summing $E/\mu(q)$ over labels gives the diagnostic row in §1. With a longer observed prefix one must update this posterior.

**3. Prediction, divergence and equality**

For probability vectors use $D(u\Vert v)=\sum_{u_i>0}u_i\log(u_i/v_i)$, infinite at a missing denominator. Negative terms have total magnitude at most $\sum_{u_i<v_i}(v_i-u_i)$ by $\log t\le t-1$. The same inequality gives $D\ge0$ with equality exactly at $u=v$, including any mass of $v$ off the support of $u$. Grouping terms by a partition gives the divergence of the group masses plus the first law's average divergence within positive groups, by splitting the log ratio. This proves contraction under grouping, also for countable sums by the negative-part bound. Comparison with the uniform law gives $0\le H\le\log k$ on $k$ letters, with equality below at point masses and above at uniformity. Each native row has at least 56 positive letters, and at $q=1$ eight are forbidden. This gives $h_c>0$ and $0<h_\star<\log64$.

For finite-valued $Y$ and countable $X,B$, omit zero conditioning events. For each $X=x$ the row of $Y$ averages the finer rows. Expanding their divergences against this mean gives

$$
\begin{aligned}
I(B;Y\mid X)&=H(Y\mid X)-H(Y\mid X,B)\\
&=\mathbb E D(\mathcal L(Y\mid X,B)\Vert\mathcal L(Y\mid X)).
\end{aligned}\tag{1}
$$

The cross entropy with the mean sums to its entropy by nonnegative summation. Both entropies are finite. Thus conditioning reduces entropy, with equality precisely for identical predictions on all positive refinements. For two finite outputs the entropy chain rule follows by factoring each positive joint probability and adding its two negative logs. This also gives symmetry of (1) for finite $B,Y$. Telescoping (1) over successive refinements gives the information chain rule, including refinement of a finite grouping of $B$ by $B$ itself.

Let $C_j=(q_0,W_j)$, $u_j=H_R(a_j\mid C_j)$ and $R(\cdot\mid C_j)$ denote the next-letter prediction. Then

$$
\begin{aligned}
H_n(R)&=\sum_{j=0}^{n-1}u_j,\qquad u_0=h_\star,\\
u_{j+1}&\le H_R(a_{j+1}\mid q_1,a_1,\ldots,a_j)=u_j.
\end{aligned}
$$

Indeed the shorter context (just $q_1$ at $j=0$) is determined by $C_{j+1}$ and the last equality uses stationarity. Thus $u_j\downarrow h(R)$ by Cesàro averaging. Since $q_j$ is determined by $C_j$ and its one-edge conditional law is fixed,

$$
d_j=h_\star-u_j=\mathbb E_R D(R(\cdot\mid C_j)\Vert K_\star(q_j,\cdot)).
\tag{2}
$$

All legal diagnostic cylinders are positive. In the ratio for $R_n$ the initial $\mu$ cancels. Under $R$ the expected negative log of the remaining diagnostic product is $nh_\star$ by the edge law at each epoch. The corresponding expectation for $R$ is $H_n(R)\le n\log64$. Hence the log ratio is integrable and

$$
\begin{aligned}
D_n(R)&=\sum_{j<n}d_j=nh_\star-H_n(R),\\
0&\le D_n(R)\le(n-1)h_\star\quad(n\ge1).
\end{aligned}\tag{3}
$$

The upper equality requires and suffices that after the first letter each remaining prediction through $n$ be deterministic almost surely. It is attainable for all $n$ by drawing an edge from $L$ and alternating it with its inverse forever, stationary by reversal. At the lower equality, every positive prefix shorter than $n$ predicts the diagnostic row. Multiplication gives precisely $R_n=P_{\star,n}$, and conversely that equality gives zero. At $n=1$ both bounds coincide. At $n=0$ both entropy and divergence are zero.

The $d_j$ increase weakly from zero to $h_\star-h(R)$, as do their averages in (3) starting at $n=1$. If the limit is zero they all vanish, giving agreement on every cylinder, hence the entire observed law. Conversely the diagnostic attains this rate. Infinitely many hidden implementations are possible, for instance by adjoining any independent constant random label. These arguments involve no assumption on the entropy of the initial state.

**Prediction from the entire past.** On the two-sided extension let $U_j$ predict $a_0$ given the record from $q_{-j}$ through $q_0$ before that instruction. Let $U_\infty$ be the prediction given the sigma field generated by all these records. Then

$$
\begin{aligned}
h(R)&=\mathbb E_R H(U_\infty),\\
h_\star-h(R)&=\mathbb E_R D(U_\infty\Vert K_\star(q_0,\cdot)).
\end{aligned}
$$

Indeed for each coordinate $X_j$ of $U_j$ and $k\ge j$, averaging $X_k$ back gives $X_j$. Thus $\mathbb E(X_k-X_j)^2=\mathbb E X_k^2-\mathbb E X_j^2$, and these second moments increase to a limit at most one. The $L^2$ limits form a probability row since nonnegativity and row sum one pass to the limit. Its integrals over every finite past event agree with those of the letter indicators. The monotone class theorem extends this to the generated sigma field, identifying $U_\infty$. Uniform continuity of entropy on the compact finite simplex gives convergence of expected entropies, since the probability of any fixed positive row error tends to zero and entropy is bounded. By stationarity $\mathbb E H(U_j)=u_j$. Averaging the cross entropy given $q_0$ gives $h_\star$ as in (1). Thus zero rate means exactly an almost surely deterministic prediction from the full past including the present state, and maximal rate means prediction by $K_\star$ almost surely.

**4. How much can a finite window fix?**

Here is a stronger form useful also for testing other observables. Fix $m\ge1$ and a feasible complete $m$-instruction law $B_m$, for example $P_{\star,m}$ or $P_m$. Its prefix and shifted suffix laws of length $m-1$ agree. Call the common law $B_{m-1}$, taking a length-zero record to be a state. In the class with this $B_m$ the possible rates are exactly

$$
[0,b_m],\qquad b_m=H_{B_m}(a_{m-1}\mid C_{m-1}).
\tag{4}
$$

There is a unique maximizing observed law. To see this, make each legal $(m-1)$-record a vertex and each $m$-record an oriented edge from prefix to suffix, retaining the initial state of each record and every parallel edge. The suffix starts at $M_{a_0}q_0$. In particular for $m=1$ this is precisely the addressed state graph. The edge masses $B_m$ have equal incoming and outgoing sums $B_{m-1}$ at every vertex. Start with that vertex distribution and choose successive outgoing edges using their masses divided by the vertex mass. Zero-mass vertices are never reached. The distribution stays invariant, and overlap of records along successive edges reconstructs the legal history, with the correct $m$-window. Each prediction from time $m-1$ onward uses exactly the last $(m-1)$-record, including its own source. This gives rate $b_m$. No law can exceed it by §3. Equality requires $u_j=b_m$ for all $j\ge m-1$. By (1) applied to this suffix and the full prefix the two predictions must then coincide almost surely. Starting with $B_{m-1}$ and multiplying determines all longer windows uniquely.

**The other endpoint.** Use the cyclic decomposition of a nonnegative summable circulation, as in L. Bertini, A. Faggionato and D. Gabrielli, [*Large deviations of the empirical flow for continuous time Markov chains*, §4, Lemma 4.1](https://arxiv.org/html/1210.2004#S4). We give the proof for our countable multigraph. Enumerate every finite directed simple cycle with its specific edges, including any loops. At each cycle subtract its minimum residual edge mass from each of its edges. The decreasing residuals stay nonnegative and balanced. Balance passes to the limit by domination by the original summable masses. The limit has no strictly positive cycle, since every cycle lost at least one edge. If $x\to y$ still had positive mass, the set reachable from $y$ by positive edges, including $y$, would have no positive outflow. Summing balance there cancels internal terms by absolute convergence, so it has no positive inflow either. Hence it contains $x$. A shortest path back closes a positive simple cycle, a contradiction.

Thus the sum of the subtracted masses $t_C$ over cycles containing an edge equals its prescribed mass. Summing nonnegatively gives $\sum_C |C|t_C=1$. Pick cycle $C$ with probability $|C|t_C$ and a uniform phase on its $|C|$ edges. Repeat in both directions. Overlap around the cycle gives a legal periodic path and uniform phase gives stationarity. Its window law is exactly $B_m$.

To check its rate, the cycle and phase together form a countable variable $J$ determining the path. For any finite set $S$ of values of $J$, reveal its value on $S$ and a single other symbol outside. The chain rule bounds $H_n$ above by $\log(|S|+1)+\Pr(J\notin S)n\log64$, since only the other symbol can leave uncertainty. Divide by $n$, let $n$ tend to infinity, then exhaust $J$. This proves zero rate even if the phase and cycle have infinite entropy. For a binary mixture of stationary laws, conditioning on the choice makes $H_n$ the weighted average of their conditional word entropies. Removing that conditioning adds between zero and $\log2$ by (1). Rates thus mix linearly, proving (4) including $b_m=0$.

**The first disagreement can be prescribed.** For the diagnostic window $b_m=h_\star$. At a vertex of the graph above, the next longer window pairs an incoming edge and an outgoing edge. Their joint masses form a table with those edge masses as margins. Conversely choose any such tables. Their total mass is one and they form a balanced $(m+1)$-record law on the graph whose vertices are $m$-records, since the two margins at each such record are $B_m$. The periodic construction applies again. In the diagnostic each entry at a positive vertex is the product of its two edge masses divided by the vertex mass. At least two positive edges enter and two leave since inverse steps allow all legal predecessors and the diagnostic has full legal support. Choose a two-by-two subtable. Add $\varepsilon$ to each entry on one diagonal and subtract it from each entry on the other, taking $0<\varepsilon$ strictly below the smaller of the two entries being decreased. This keeps both margins and changes the $(m+1)$-window. Thus continuum many zero-rate laws can agree through $m$ and differ already at $m+1$. Mixing any one with the diagnostic realizes each smaller rate with the same first disagreement. Agreement at every length forces the diagnostic law.

**5. Infinite histories**

On an arbitrary observation space take divergence as the supremum over finite measurable partitions. On countable spaces this recovers §3. Grouping gives one inequality and isolating more and more singletons gives the other, since the negative contribution of the remaining group is bounded in magnitude by its second-law mass. For full histories in either direction the divergence is the increasing limit of the finite-record divergences. Indeed every measurable event can be approximated in the sum of the two probabilities by events depending on a finite interval. The approximable sets contain the cylinder algebra and are closed under complements and countable unions, by first taking a finite subunion with arbitrarily small omitted mass. Approximate a finite partition simultaneously, making its cells disjoint in order and assigning the remainder to the last cell. Errors tend to zero by the union bound. Translate the common interval to the origin by stationarity. On finite tables divergence is lower semicontinuous, since $x\log(x/y)$ is continuous for $x,y>0$, tends to infinity for $y\to0$ at positive $x$, and is bounded below by $x-y$ at the double-zero limit, with continuous extension at $x=0,y>0$. This proves the claimed limit by grouping. In particular $D_n(R)$ in (3) diverges linearly for every $R\ne P_\star$.

There is a sharper distinction. Let $\mathcal G$ be the event that for every finite prefix specification $C$ of length $j$ (including its state) and every letter $a$, the following quantity has time average tending to zero over starts $i=0,\ldots,N-1$.

$$
\mathbf1_{\{C\ {\rm at}\ i\}}
\big(\mathbf1_{\{a_{i+j}=a\}}-K_\star(q_{i+j},a)\big).
$$

This event is shift invariant and $P_\star(\mathcal G)=1$. Indeed each summand has conditional mean zero just before its last letter, so different starts give orthogonal summands for a fixed specification. The second moment of the sum is at most $N$. At $N=k^2$ the probabilities of absolute average error above $\epsilon$ are bounded by $1/(k^2\epsilon^2)$. Their tail sums vanish. Bounded summands fill the gaps of length $2k+1$, and there are only countably many tests and positive rational tolerances.

Under any $R$ the restriction to $\mathcal G$ is a stationary subprobability. Taking expectations of the averages there and passing to the limit by bounded convergence gives the diagnostic prediction identities on each prefix. Its initial masses $\nu(q)=R(\mathcal G,q_0=q)$ therefore determine the restriction by multiplication. Put $f(q)=\nu(q)/\mu(q)\in[0,1]$. Invariance of $\nu$ and reversal of $L$ give $f(q)=\sum_a K_\star(q,a) f(M_aq)$. Consequently

$$
\begin{aligned}
&\sum_{q,a}L(q,a)(f(q)-f(M_aq))^2\\
&=2\sum_q\mu(q) f(q)^2-2\sum_q\mu(q) f(q)^2=0 .
\end{aligned}
$$

So $f$ is constant along legal edges. On forward cylinders and hence also on translated intervals,

$$
\begin{aligned}
R|_{\mathcal G}&=f(q_0)P_\star,\qquad R|_{\mathcal G^c}\perp P_\star,\\
D(P_\star\Vert R)&=\sum_q\mu(q)\log(1/f(q)).
\end{aligned}\tag{5}
$$

For the last identity partition by $\mathcal G^c$ and $\mathcal G\cap\{q_0=q\}$. Within each positive common cell the normalized laws agree, so refining by any finite partition cannot increase this countable table's divergence. Isolating finite subsets gives the reverse bound. Use $+\infty$ for a zero $f$. Thus $R\ll P_\star$ forces $R=P_\star$ by the fixed initial marginal, whereas singularity requires $f=0$ everywhere. For instance the alternating law of §3 is concentrated on countably many paths of diagnostic mass zero. Indeed inverse letters at a fixed state have equal overlap and legality, so each diagnostic letter has probability at most $1/2$. Mixing that law with diagnostic weight $0<t<1$ gives $f=t$, infinite forward divergence and finite reverse divergence $-\log t$.

**6. What a retained mark contributes**

Under persistence, conditioning on $q_0$ and $\ell$ gives a product of successive transition probabilities. By the chain rule and stationarity of the marked process,

$$
H_P(W_n\mid q_0,\ell)=nh_c .
$$

All labels with tilt $z$ give the same product. In fact $p_\ell/B_\ell=\sum_s A_s s^z$ is common to them, so $\Pi(q,\ell)/p_\ell$ also agrees. Hence for $p(z)=\sum_{\ell:z_\ell=z}p_\ell$ the conditional label masses within this class stay $p_\ell/p(z)$ after observing $q_0$ and any word, even after the entire history by agreement on cylinders. Equivalently, a legal prefix updates $\pi_{q_0}(\ell)$ by multiplication by the kernel product in §2 and normalization by its posterior-weighted sum. Every label retains positive probability after each finite prefix. Redistribute the positive occurrence masses from $p$ to $p'$ at fixed class totals. Keep $A_s$ and set $B'_\ell=B_\ell p'_\ell/p_\ell$. Each column now sums to $p'_\ell$. Since $B_\ell/p_\ell$ is constant within each class, its contribution to every row stays fixed. The resulting array satisfies the margins $r$ and $p'$. Uniqueness and renormalization therefore leave the observed law unchanged.

With $I_0=0$, (1) and (3) now give

$$
\begin{aligned}
I_n&=I_P(\ell;W_n\mid q_0)=I_P(Z;W_n\mid q_0)\\
&=H_n(P)-nh_c,\\
g&=I_1=h_\star-h_c\\
&=\sum_{q,\ell}\Pi(q,\ell)D(K_{z_\ell}(q,\cdot)\Vert K_\star(q,\cdot)),\\
D_n(P)&=ng-I_n,\\
I_{j+1}-I_j&=u_j(P)-h_c=I_P(Z;a_j\mid C_j).
\end{aligned}\tag{6}
$$

The divergences sum in $[0,\log64]$ by (1). For finite $S$ of tilt values let $Z_S$ distinguish each member of $S$ and pool the rest. By (1), finite-output symmetry and the information chain rule,

$$
\begin{aligned}
0\le I_n&\le H(Z_S\mid q_0)+\Pr(Z\notin S)n\log64\\
&\le\log(|S|+1)+\Pr(Z\notin S)n\log64 .
\end{aligned}\tag{7}
$$

Only the pooled cell can contribute further information and its averaged weight is the unconditional tail. Let $n$ tend to infinity after division by $n$, then exhaust the tilts. Thus $I_n=o(n)$, proving $h(P)=h_c$. In particular $u_j(P)\downarrow h_c$. Using a single distinguished tilt $z_0$ in the first bound at $n=1$ gives

$$
g\le H_{\rm bin}(\delta)+\delta\log64,\qquad \delta=1-p(z_0),
$$

where $H_{\rm bin}(x)=H((x,1-x))$ and conditioning reduces binary entropy. Mix a point mass at one occurrence with a full prior of weight $\epsilon\downarrow0$, recalibrating for each prior. Then $\delta\to0$, so the bound vanishes with no assumption on continuity of the scaling.

**Strict loss at each finite memory length**

We use the row geometry of [*Identifying a persistent tilt*, §§2–4, 6](appendix-h-native-return-observer.md#thm-ou-apph-native-return-observer). At every $q$ and fixed $b$, the rational vector $qb\bar q$ has length $\sqrt3$, hence at least two nonzero entries. Start with opposite signs and flip one nonzero coordinate at a time. The dot products increase strictly. With two nonzero entries the largest is at most $\sqrt6<3$, and with three at most the last of four choices is removed. Thus three distinct overlaps remain. For two slots at different overlaps $s,t$, the ratio of their probabilities varies strictly with $z$ by the factor $(s/t)^z$. In particular (6) gives $g>0$. For a slot attaining the largest legal overlap $s_+$ the probability is

$$
\left(\sum_{a\ {\rm legal}}\frac{w(s_a)}{w(s_+)}
                         (s_a/s_+)^z\right)^{-1}.
$$

This increases strictly with $z$, even at ties, because at least one ratio is smaller than one.

Fix $j\ge0$ and condition on the middle record $B=(q_1,a_1,\ldots,a_j)$, just $q_1$ for $j=0$. Given also the mark, the reversed entering address $a_0^{-1}$ and the exiting address $a_{j+1}$ are independent with rows at $q_1,q_{j+1}$. Indeed reversal replaces the initial marked edge mass by $\Pi(q_1,\ell)K_{z_\ell}(q_1,a_0^{-1})$, leaving the middle product and the final factor. The posterior given $B$ supports every tilt. Select one maximizing slot at each end. The two indicators have conditional covariance given $B$ equal to the covariance of their two strictly increasing probabilities under that posterior. For independent posterior tilts $Z,Z'$ this covariance is half the expectation of the product of the two probability differences between $Z$ and $Z'$. It is strictly positive. Knowing $B,a_0^{-1}$ recovers $C_{j+1}$, so (1) and stationarity give

$$
u_j(P)-u_{j+1}(P)=I_P(a_0^{-1};a_{j+1}\mid B)>0 .
\tag{8}
$$

Consequently $d_j(P)$ increases strictly to $g$, while $I_{j+1}-I_j$ decreases strictly to zero and stays positive. In particular

$$
\begin{aligned}
&0<D_2(P)=d_1(P)<g,\\
&(n-1)D_2(P)\le D_n(P)<(n-1)g\quad(n\ge2).
\end{aligned}\tag{9}
$$

The lower equality holds only at two. Both $D_n(P)/(n-1)$ for $n\ge2$ and $D_n(P)/n$ for $n\ge1$ increase strictly to $g$ by averaging.

In particular, writing $\rho_z(q)=K_z(q,\cdot)$ and $\rho_\star(q)=K_\star(q,\cdot)$ just for the address vectors, we have

$$
D_2(P)=\sum_q\mu(q)D\left(
\sum_\ell\pi_q(\ell)\rho_{z_\ell}(q)^{\otimes2}
\ \Big\Vert\ \rho_\star(q)^{\otimes2}\right).
$$

Indeed $(q_1,a_0^{-1},a_1)$ and $(q_0,W_2)$ determine each other and both middle marginals are $\mu$. For a legal $a:q\to x$, the conditional excess of the particular word $(a,a^{-1})$ given $q_0=q$ is therefore

$$
\frac{\mu(x)}{\mu(q)}\operatorname{Var}_{\pi_x}(K_{z_\ell}(x,a^{-1}))>0 .
$$

This is the inverse-pair test of the observation theorem, §6, equation (7). At a maximizing slot strict increase was proved above. At every other slot the positive probability tends to zero along the actual unbounded tilts by comparison with a maximizing term. Both cases give positive variance. Matching just the right addresses in §8 allows more pairs.

The equality test for $g=0$ is identical conditional rows on the posterior support at every positive state. With the same scaling on any nonempty supported subset and finite tilts this means a single effective tilt, by the odds test. In that extension, including zero gain, $T_{s\ell}=r_sp_\ell$ and $w(s)$ is proportional to $F(s)s^{-z_0}$ by direct substitution and uniqueness. Then $P=P_\star$ and all information and deficits in (6) vanish. Two distinct supported tilts suffice for (8), without unboundedness. In the actual preparation every legal finite record has positive mass under both laws, so different distributions do not yield an error-free finite decision.

**The limit of the correction**

For the actual $p,\kappa$ the signed-return observation theorem cited above applies at every $q$. The invariant probabilities used in that theorem are exactly those in §2 here. Under each fixed kernel the stationary events of a last visit to $q$ at different nonnegative times are disjoint with equal probabilities, hence null. Conditioning on the positive initial mass gives infinitely many returns to $q$, with no reset or identification of $-q$. Products on concatenated first-return words then give independent excursions conditional on the kernel. Their first letters sample its row. As shown in §§3–4 of that theorem, the empirical row identifies the class almost surely. For tilted rows $\log(K_z/w)$ is affine in $\log s$ with slope $z$. For the diagnostic the varying part is $\log\sum_\ell B_\ell s^{z_\ell}$ by the scaling equation. At three ordered overlaps it lies strictly below the chord at the interior point, by weighted arithmetic-geometric mean applied to the two normalized endpoint summand vectors, which differ since the tilts vary. The theorem supplies eventually correct measurable decisions in completed excursion count.

Use the last completed count by instruction $n$, with any default at zero. The count tends to infinity almost surely at each $q$ and kernel. At each source mix the persistent classes with $\pi_q$, then mix sources with $\mu$. These countable sums of null failure probabilities remain zero. Thus the limiting class separates $P$ and $P_\star$ on the forward history and also on the two-sided history. They are mutually singular, giving infinite divergence both ways and finite-window total variation $\sup_A|P_n(A)-P_{\star,n}(A)|$ tending to one. Indeed the event of deciding persistence has probability tending to one under $P$ and to zero under $P_\star$. This uses the address record, even though [the cumulative weak transport at signed returns](appendix-h-native-return-haar.md#thm-ou-apph-native-return-haar) converges weakly to Haar under both laws at every given source.

For fixed finite $S$, group the decision to estimate $Z_S$ from $C_n$. Its error probability $e_n$ tends to zero by bounded convergence. Adjoining the binary error indicator costs at most $H_{\rm bin}(e_n)$, after which the correct case is determined and the error case costs at most $\log(|S|+1)$. Thus

$$
I_n\ge H(Z_S\mid q_0)-H_{\rm bin}(e_n)-e_n\log(|S|+1).
$$

Under increasing exhaustion the grouped entropies increase to $H(Z\mid q_0)$, since in each row the separated nonnegative terms exhaust the sum and the pooled term tends to zero. Apply monotone convergence over $q_0$. Conversely (7) at fixed $n$ bounds $I_n$ above by that same limit upon exhaustion. This proves the extended limit in §1 without subtracting infinite entropies.

In fact $H(\mu)<\infty$ here, since the height bound of §2 reduces the log-height expectation to a constant times $\sum_{h\ge1}h^{-2}\log h$. The countable joint-entropy chain rule follows by splitting the negative logarithms of probabilities and summing nonnegative terms. Therefore $H(Z\mid q_0)\le H(Z)\le H(\mu)+H(Z\mid q_0)$, the first inequality by finite grouping and the second by adjoining $q_0$. The correction diverges exactly for infinite entropy of the **tilt**. This occurs, for example, by enumerating distinct tilts from $k=2$, giving them probabilities proportional to $1/(k\log^2 k)$ and splitting positively among their labels. Integral comparison gives finite total mass and divergent entropy by comparison with $\sum 1/(k\log k)$. In all cases the bound (7) still gives sublinear growth.

**7. Reversing the finite-record comparison**

For general $R$ the reverse divergence is the sum over $j<n$ of the $P_\star$-averaged $D(K_\star(q_j,\cdot)\Vert R(\cdot\mid C_j))$, by grouping successively by prefix as in §3. At the first missing legal prefix the preceding prediction already gives infinity, and the sum stops there. Even with common support the sum can be infinite. For the actual persistent law put

$$
\begin{aligned}
G(s)&=\sum_\ell B_\ell s^{z_\ell},\\
J&=\sum_s r_s\log^+ G(s),\\
\log^+ x&=\max(0,\log x).
\end{aligned}
$$

This function is finite at every $0<s<1$. Indeed $G=F/w$ at attained values, which approach one. Take $q=(1-u^2+2ui)/(1+u^2)$ for rational $u\downarrow0$ and the address $(b,b)$ with $b=i+j+k$. It moves $q$ by noncommutation, with overlap tending to one. Now use monotonicity. Changing the normalization of $B$ affects $\log^+G$ by at most a constant.

**For each $n\ge2$, $D(P_{\star,n}\Vert P_n)$ is finite exactly when $J<\infty$.** To prove this write $k_a=K_\star(q,a)$. Uniformly on legal slots $k_a\ge c_*>0$, since the row counts in §2 give minimum weight $1/27$ at level zero and $27^{-2m-1}$ at positive level, divided by $(400/3)3^{-6m}$ in either case. Thus $c_*=1/3600$ works. Every row has a slot $d$ with $t=s_d(q)\le3/4$ by choosing opposite signs. Fix the pivot $\ell_0$, $z_0=z_{\ell_0}$. Then $D_{z_0}\le\sum F$ since $G(s)\ge s^{z_0}$. Hence

$$
\begin{aligned}
\pi_q(\ell_0)&=\sum_a k_a s_a^{z_0}/G(s_a)\ge c_*2^{-z_0}/G(3/4),\\
K_{z_0}(q,a)/k_a&\ge 2^{-z_0}/G(s_a).
\end{aligned}
$$

Retain just this label in the persistent word probability. The log likelihood ratio in the reverse direction is bounded above by a constant depending on $n$ plus $\sum_{i<n}\log^+G(s_{a_i}(q_i))$, integrable under the diagnostic if $J<\infty$.

For necessity, given middle state $q$ compare the reversed incoming and outgoing pair $(a,d)$, where $s=s_a(q)$ is maximal and $d$ is as above. The diagnostic probability is $k_a k_d\ge c_*^2$. Under persistence it is

$$
\begin{aligned}
&\sum_\ell\pi_q(\ell)K_{z_\ell}(q,a)K_{z_\ell}(q,d)\\
&\le \sum_\ell\sqrt{\pi_q(\ell)K_{z_\ell}(q,a)\,\pi_q(\ell)K_{z_\ell}(q,d)}\\
&=\sqrt{k_a k_d}\,\frac{G(\sqrt{st})}{\sqrt{G(s)G(t)}}
\le C G(s)^{-1/2},
\end{aligned}
$$

since $G(\sqrt{3/4})<\infty$ and $G(t)\ge2^{-z_0}$. Here we used $\pi_q(\ell)K_{z_\ell}(q,a)=k_a B_\ell s^{z_\ell}/G(s)$. Grouping to this event bounds the reverse row divergence below by $(c_*^2/2)\log^+G(s)-C'$ for a fixed constant, by the binary entropy bound $\log2$ and nonnegative cross entropy. The middle state and pair determine the full two-letter record by inversion. Both middle marginals are $\mu$. Averaging the lower bound proves divergence if $J=\infty$ since the row maximum dominates the row average. Grouping proves necessity at every longer horizon.

Both cases occur at any fixed gain. One may specify positive finite $B_\ell$ with $G(s)<\infty$ for $0<s<1$, set $A_s=r_s/G(s)$ and take the resulting column sums as $p_\ell$. They are positive and sum to one by the row sums. Scaling uniqueness then gives precisely this calibration up to normalization. Summable $B$ gives finite $J$. For distinct attained $s_i\uparrow1$ choose distinct occurrences $\ell_i$ with tilts so large that

$$
\begin{aligned}
B_{\ell_i}&=\exp(1/r_{s_i})s_i^{-z_{\ell_i}},\\
B_{\ell_i}(s_i^2)^{z_{\ell_i}}&\le2^{-i}.
\end{aligned}
$$

This is possible by unboundedness. Give remaining labels positive summable coefficients. At each fixed $0<s<1$ eventually $s\le s_i^2$, proving convergence, but $r_{s_i}\log^+G(s_i)\ge1$. This produces infinite reverse divergence with full legal support, while (3) remains finite.

**8. Which matter reading does the variational rule select?**

For the objective $\mathcal F(R)=\mathbb E_R V(q_0,a_0)-\lambda h(R)$ in §1, even an unbounded real observable with $\sum L|V|<\infty$ contributes exactly $\sum LV$ to every law. Consequently

$$
\mathcal F(R)-\mathcal F(P_\star)=\lambda\lim_n D_n(R)/n .
$$

For a finite record with energy summed over $n$ instructions and entropy $H_n$, the corresponding excess is $\lambda D_n(R)$ by stationarity. The equality conditions of §3 prove the claimed minimization and the persistent excess. Energy alone ties the entire class.

In [H.7.2–3, first tree bond and spectral response](appendix-h-native-gauge-higgs-preparation.md#sec-ou-apph-native-box), the 22 instructions of a single history supply six sites and seven links. The first two instructions always form the first bond. Its normalized transported alignment at positive radius is

$$
X=\operatorname{Re}(v_{b_1}v_{b_0})
=1-d_{\rm Ham}(-b_0,b_1)/6 .
$$

For $f_z(q,b)=\sum_\alpha K_z(q,(\alpha,b))$, the middle factorization of §6 gives

$$
\begin{aligned}
\Delta&=P(X=1)-P_\star(X=1)\\
&=\sum_q\mu(q)\sum_b\operatorname{Var}_{\pi_q}(f_{z_\ell}(q,b))>0 .
\end{aligned}
$$

Here the strict sign uses the specific right-address computation in H.7.3. At $(2+i+2j)/3$ the maximum for $b=++-$ is $102/108$ against $106/108$ overall. Its positive mass tends to zero along the unbounded tilts for fixed $w$, forcing variation. Negating both address triples preserves the row, so negating the outgoing right triple in its marginal reflects $X$ about $3/4$. Both means are $3/4$, and the mass differences at $1/2,2/3,5/6,1$ are $\Delta,-\Delta,-\Delta,\Delta$. Grouping (3) at two steps to the two extreme values versus the rest gives

$$
8\Delta^2\le D_2(P)<g .
$$

Indeed the extreme-event probabilities differ by $2\Delta$, and binary divergence as a function of its first probability has minimum zero at the second and second derivative $1/[x(1-x)]\ge4$ in the interior. Integration twice and continuity at endpoints give the bound.

Thus the rule selects the lower perfect-alignment probability. It selects the lower threshold frequency too **under the hypotheses of H.7.3**. Use its static one-generation full normalized ordinary wall trace before Gauss projection, unit pair strength, positive wall coupling, identity temporal links, zero sources and fixed radius $\rho>0$. With hopping $t$, color-weighted squared Yukawa sum $m_1$, $K=t^2m_1\rho^2/12>0$ and that proof's uniform analytic radius $R_{\rm an}$, require

$$
0<\beta\le R_{\rm an}/2,\qquad 24(\log2)\beta^2<K R_{\rm an}^6.
$$

Multiply the endpoint columns by real amplitudes $u,v$, holding all other fields and links fixed. For the log trace $F_M(u,v)$ take either its $uv$ coefficient at zero or $\tfrac14\sum_{u,v=\pm1}uv F_M(u,v)$. The result [@thm-ou-apph-native-gauge-higgs-preparation] in H.7.3 gives the same threshold event for both probes on each background. The response exceeds $(11/12)\beta^4 K(1+2/M^2)$ exactly at $X=1$, for every positive integer slice count $M$ and exact evolution $M=\infty$. Population frequencies use independent preparations, with a new retained mark per persistent history. A log taken after averaging traces is a different observable.

**A finite-block extension.** A cost depending on several instructions can distinguish the two laws directly. Even so, for any fixed $m\ge1$ a function of $C_m$ integrable under $P_m$ cannot make $P$ optimal against all stationary competitors with $L$ under the same positive entropy reward. Apply (4) to $B_m=P_m$. The maximizing extension keeps that entire window and hence its cost, while raising the rate by $u_{m-1}(P)-h_c=I_m-I_{m-1}>0$. This includes $m=22$ for integrable readings of the specified box. It gives no general optimizer for a changed cost. A restriction to persistent lifts, an energy seeing the hidden mark, unbounded memory, additional dynamical fields or a different counting measure requires its own comparison.
:::

## What must the common action still determine? {#sec-ou-apph-native-entropy-scope}

[Section 15.2](ch15-unified-verdict-and-open-roadmap.md#ou-ch15-native-entropy-selection) asks how a common partition function determines joint weights. Here $L$ is prescribed. Scaling fixes a relative weight after the margins and gain are supplied. The formal rule chooses a history for that $L$ and gives no physical principle for the flow, prior, gain, blocking, embedding, radius, scale or vacuum. The gap measures Shannon information per instruction. It supplies no entropy production, heat, temperature calibration, elapsed-time law or instrument guarantee. These are written deductions within the model, with no matching kernel verification asserted.

The balance remains **4/4 MODEL witnesses and 0/4 first-principles derivations**. A common action without post-hoc fitting must still determine gauge and heavy-threshold matching, absolute scale, Higgs mass and the electroweak hierarchy. It must select exactly three chiral generations with a strictly local gauge-invariant interacting four-dimensional measure and a doubler-free continuum limit. Transferable flavor dynamics in the same vacuum must control heavy-sector feedback, lepton and neutrino mixing and the ultraviolet dimension-six coefficients protecting the proton. A Lorentz-covariant continuum limit must yield massless spin two, Newton normalization and a noncircular small positive cosmological constant with electroweak potential and cutoff dependence controlled.
