# O.2.9 Counting exponents for one-sided deviations of midpoint entropy {#sec-ch39-s05-s08-s09-midpoint-tail-exponents}

::: {.remark #rem-ch39-p2e-tribonacci-midpoint-tail-exponents title="One-Sided Counting Exponents at Interior Midpoint Entropy Thresholds"}
**Manual derivation.** Fix $0<\rho<1$. Let $E_s(n)$ be the half-filled entropy of the left half of the actual $2n$-site open chain starting at any integer site $s\ge0$. Write $z_s(n)=E_s(n)/\log n$, $\Lambda=\beta^4$, $b_*=\log 2/\log\Lambda$, and let $c=c(\rho)$ be the typical midpoint coefficient. All logarithms are natural. For $0<a<c$ let $N^-_s(M,a)$ count the integers $M\le n<2M$ with $z_s(n)<a$. For $c<a<b_*$ let $N^+_s(M,a)$ count those with $z_s(n)>a$. The continuous affine functional $e_\rho$ defined below gives, on the respective threshold ranges,

$$
\begin{aligned}
\frac{\log N^-_s(M,a)}{\log M}&\longrightarrow D_-(a)
 =\frac{1}{\log\Lambda}\max_{\mu:\,e_\rho(\mu)\le a}h(\mu),\\
\frac{\log N^+_s(M,a)}{\log M}&\longrightarrow D_+(a)
 =\frac{1}{\log\Lambda}\max_{\mu:\,e_\rho(\mu)\ge a}h(\mu).
\end{aligned}
$$

Both limits as $M\to\infty$ are uniform in $s$, and $0<D_\pm(a)<1$. Including equality in either count gives the same exponent. The corresponding fraction is $M^{-(1-D_\pm(a))+o(1)}$. The maxima run over shift-invariant probability measures on substitution addresses, with entropy rate $h$ per address step. Exact-threshold counts at the endpoints $0,b_*$ remain outside the statement. [@rem-ch39-p2e-tribonacci-typical-entropy-coefficient] [@rem-ch39-p2e-tribonacci-maximal-entropy-coefficient]

**Addresses and physical bonds.** The vertices are $(X,e)$ for tile types $X=A,B,C$ and first-site parities $e=0,1$. Each indexed letter $i$ of $R(X)$ gives a distinct edge to $(R(X)_i,e+i\bmod 2)$. Let $\Omega$ be the two-sided edge path space of this finite graph and $\sigma$ the left shift. The stationary probability measures form a compact convex set $\mathcal M$ in the weak topology. Every image starts with $ABAC$. The successive indices $(0,0),(1,0),(1,1),(0,1),(1,3),(0,3)$ reach all six vertices from each starting vertex in two steps. Thus two edges can join any allowed word to a prescribed root or close any word to a periodic path.

Set $K=\lfloor\log_\Lambda((M-1)/16)\rfloor$. The midpoints $s+n-1$ pass through $M$ consecutive bonds. The decomposition $W=D_KR^K(W)$ in O.2.7 gives $|D_K|<3\Lambda^K$ and regular tile lengths between $\beta^{-1}\Lambda^K$ and $\beta\Lambda^K$. The window lies beyond the initial word, meets a bounded number of regular tiles, and contains a whole tile because skipping a partial tile and taking the next one costs less than $4\Lambda^K<M$ bonds. For every bond of the window its tile and both neighbors fit in the corresponding actual chain, which has at least $M-1$ bonds on either side. Inside a whole tile, bonds correspond bijectively to the $K$-step addresses from its root. Thus the window realizes every $(K-2)$-step word through the two-edge connection. Different suffix words remain distinct. Throughout the window $\log n=K\log\Lambda+O(1)$ uniformly in $s$. [@rem-ch39-p2e-tribonacci-typical-entropy-coefficient]

**Finite windows for boundary addresses.** In O.2.7 the physical sign cross block is approximated in trace norm to $O_\rho(1)$ by a matrix $Y$ of rank at most $7K$. Its $m$th squared-singular-value moment is a trace of products of the two side Grams and local signs. Those signs retain the component selection at the cut, signed hoppings and side projections. Removing Gram blocks at level distance greater than $d$ costs $O_{\rho,m}(q^d)$ in $K^{-1}\operatorname{Tr}[(Y^*Y)^m]$, where $q=(1+2\rho^2)^{-1/2}<1$. A surviving term traverses at most $2m$ Gram blocks and uses levels $[-A,A]$ about its center, where $A=2md$. Descend another $h$ levels to determine physical left mass.

Take the ancestor at level $T=A+2$. On level $T-1$ the left neighboring image ends in $P=ABACABA$ and the right neighboring image begins with the same $P$, for every neighbor type. Extend the ancestor image $R(X)$ to $P\,R(X)\,P$ by taking exactly those seven actual letters on either side. At the highest used level $A$ the extension supplies $|R(P)|=4\cdot13+2\cdot11+7=81>20$ actual coarse bonds on each side. Keep the origin at the first site of the ancestor. The left extension uses negative coordinates, and ancestor parity plus the signed grid offset gives the site parity. Further refinements use the actual substitution images of the two extensions. Even addresses following the first or last bond at every step now have the twenty spare bonds required in O.2.7. The three-tile buffer supplies both neighboring images for every complete window.

On the extended grids compute the local signs by the cylinder formula of O.2.7. Place $\rho q,q,\rho q$ at offsets $-2,0,2$ in each limiting refinement column. At level $-A-h$ clip left mass to the indicator that the seed lies to the left, propagate the masses upward with squared refinement coefficients, and use products of refinement matrices for the interlevel overlaps. Call the central diagonal block trace of the $m$th product $f_{m,d,h}$. Use this calculation for every address. The twenty-bond margin contains the bracketing dimers, selected seeds, and their incident spans. Further lifts stay in those spans, so the outer ends of the extensions do not affect the score. Each finer coordinate has a single ancestry path. The uncertain bottom mass involves only the two seeds of the crossed span, giving error $O_{\rho,m,d}(q^{2h})$. At fixed $m,d,h$ the actual interior refinement coefficients converge uniformly to their limiting values at high levels. Omitting a fixed number of end levels and taking the Cesàro average makes the remaining coefficient error tend to zero. Uniformly for every physical address,

$$
\left|K^{-1}\operatorname{Tr}[(Y^*Y)^m]
 -K^{-1}\sum_{j=0}^{K-1} f_{m,d,h}(\sigma^j\omega)\right|
 \le C_{\rho,m}q^d+C_{\rho,m,d}q^{2h}+o(1).
$$

Here $\omega$ is any two-sided extension of the address word. Only a fixed number of windows read past the word and each score is bounded, so the extension costs $O(1/K)$. The estimate includes windows assigned zero at the ancestor boundary in O.2.7. [@rem-ch39-p2e-tribonacci-typical-entropy-coefficient]

**From finite scores to the coefficient.** On the fixed spectral interval of O.2.7 approximate the entropy function of the squared singular value uniformly by a polynomial with zero constant term. The rank bound limits the normalized error to seven times the approximation error. Choose $d$ and then $h$ for the finitely many moments, combine their cylinder scores with the polynomial coefficients, and divide by $\log\Lambda$. For each $\delta>0$ this gives a real finite-window function $F_\delta$ with

$$
\left|z_s(n)-\frac1K\sum_{j=0}^{K-1}F_\delta(\sigma^j\omega)\right|
\le\delta+o_\delta(1).
\tag{1}
$$

The error is uniform in physical realizations and extensions. Any allowed word can enter a whole tile through two bridging edges, changing a fixed-window mean by $O_\delta(1/K)$. Comparing two accuracies on the same long word bounds the difference of their means by the sum of the errors. Integrate over the word distribution of any $\mu\in\mathcal M$ and let $K\to\infty$. Stationarity gives $|\int(F_\delta-F_{\delta'})\,d\mu|\le\delta+\delta'$. Set $e_\rho(\mu)=\lim_{\delta\downarrow0}\int F_\delta\,d\mu$. This limit is uniform on $\mathcal M$ and independent of the approximations, hence continuous and affine. Close a $K$-edge word $w$ with two bridging edges, repeat the resulting loop, and write $\mu_w$ for its uniform periodic orbit measure. Closing changes a fixed-window average by $O_\delta(1/K)$. Taking $K\to\infty$ and then $\delta\downarrow0$ in (1) gives $z_s(n)-e_\rho(\mu_w)\to0$ uniformly over physical realizations.

**Extreme and typical addresses.** The uniform cut bound of O.2.8 and nonnegativity of entropy give $0\le e_\rho(\mu)\le b_*$ by averaging as after (1). Choosing child $4$ at every level of a complete $A$ tile gives uniformly bounded physical entropy. Its repeated address gives a periodic measure of energy zero. Choosing the central child $3$ at every level of a complete $C$ tile places the cut at the central bond of $R^k(C)$. For chain length $O(\Lambda^k)$ the palindrome formula of O.2.7 gives $k\log 2+O_\rho(1)$. Using the two-edge connection gives $k=K-2$, with actual exterior segments satisfying that length bound. Index $3$ flips parity every step, so repeating two edges gives a periodic measure of energy $b_*$. By affinity $e_\rho(\mathcal M)=[0,b_*]$. [@rem-ch39-p2e-tribonacci-bounded-midpoints] [@rem-ch39-p2e-tribonacci-centered-palindrome-entropy]

Let $\Pi$ be the stationary address law of O.2.7. The probability of each indexed edge $i$ in $X$ is $p_i=w_{R(X)_i}/(\Lambda w_X)$, where $w=(1,\beta-1,\beta^{-1})$. The six-state transition matrix has positive square, so $\Pi$ is ergodic and has full support. Uniform sampling of physical bonds in a tile has likelihood ratio in $[\beta^{-1},\beta]$ relative to the $K$-step walk from its root. Convergence of fixed-window averages and (1) give $e_\rho(\Pi)=c$, and the typical logarithmic lower bound of O.2.7 gives $c>0$.

The typical coefficient is strictly below $b_*$. At each level O.2.8 compares the rotated pure projection with the detached component model at a summable entropy cost $O_\rho(\epsilon_k)$. Splitting a component adds at most $\log 2$. When the address step chooses index $4$ in $R(A)$, this is the $A$ attachment immediately after the $C$ dimer at index $3$. Once detached, the cut separates whole components. On passing to the local modes and kernel coordinates on each side, the unrotated model has exactly zero entropy increment. If $V$ steps have this type, summing and absorbing the grid endpoints and fixed end levels gives $E_s(n)\le(K-V)\log 2+O_\rho(1)$. Since $\delta_4=\Pi\{X=A,i=4\}>0$, averaging under $\Pi$, or taking a typical path and attaching the two-edge bridge, gives $c\le(1-\delta_4)b_*<b_*$. [@rem-ch39-p2e-tribonacci-maximal-entropy-coefficient]

**Counting words with an energy constraint.** Use the finite edge alphabet $\mathcal A$, recording the source vertex as well as the index. If $H_r(\mu)$ is Shannon entropy of $r$ consecutive edges, then $h(\mu)=\inf_{r\ge1}H_r(\mu)/r$ is upper semicontinuous on $\mathcal M$. Condition on the entire past and compare the conditional law of the next edge with $p_i$ by nonnegativity of relative entropy. This gives $h(\mu)\le-\int\log p_i\,d\mu=\log\Lambda$, because the source and target log weights cancel by stationarity. Equality requires the conditional probabilities to equal $p_i$ almost surely. The positive two-step transition has a unique stationary vertex distribution, so equality holds only for $\Pi$.

For the upper bound, collect the distinct allowed $K$-step words admitting a physical realization in the window that satisfies the chosen tail condition. By (1) their closed measures $\mu_w$ obey the same weak inequality up to a uniform vanishing error. Give these words equal probability and average their periodic measures to obtain $\bar\mu_K$. By affinity each weak limit $\mu$ satisfies the constraint. If there are $L_K>0$ words, then for fixed $r$,

$$
\frac{\log L_K}{K}\le\frac{H_r(\bar\mu_K)}r+o_r(1).
$$

Partition a random word into disjoint blocks of length $r$ at a fixed initial offset. By subadditivity its entropy is bounded by the sum of the block entropies plus $2r\log|\mathcal A|$. Average over the $r$ offsets so that each complete $r$-window occurs once, and apply concavity of Shannon entropy. The averaged window law differs from the $r$-edge law of $\bar\mu_K$ only through the closing edges and $O(r)$ end positions, with vanishing effect at fixed $r$. Take a weak limit along a subsequence realizing the limsup and then the infimum in $r$. This bounds the exponential rate by the maximum entropy on the closed constraint. Each word represents at most one bond per tile root and the number of intersected tiles is bounded uniformly in the start.

For the converse take $\mu\in\mathcal M$ satisfying the constraint strictly. To allow a nonergodic $\mu$, choose $r$ large enough to read one fixed window of (1) at a sufficiently small tolerance. Mix its $(r+1)$-edge block probabilities with a small fraction of the corresponding probabilities of $\Pi$. This gives a balanced stationary flow on the graph of $r$-edge words. Divide each edge flow by its source mass to obtain a stationary order-$r$ Markov measure $\nu$. Every allowed transition is positive and the word graph is strongly connected, so $\nu$ is ergodic. Its short-block marginals approach those of $\mu$ as the mixing fraction vanishes. The uniform integral approximation from (1) keeps $e_\rho(\nu)$ strictly on the required side. Its entropy rate is $H_{r+1}-H_r$ of the mixed flow, tending to the conditional entropy of $\mu$ with finite past, at least $h(\mu)$.

Under $\nu$ the fixed-window mean converges almost surely to its integral. A $k$-edge word has probability equal to its initial block probability times its transition probabilities. Applying the ergodic theorem to the log transition probabilities gives $-k^{-1}\log\nu[w]\to h(\nu)$. For every sufficiently large $k$ a collection typical for both quantities thus has mass at least $1/2$ and contains at least $\tfrac12\exp(k(h(\nu)-\xi))$ words for any $\xi>0$. Choose the window error below the strict threshold margin, set $k=K-2$, and connect these words to one whole tile in each physical window. Only boundedly many positions of a fixed score see the bridge or the ends, so (1) puts every realization in the strict tail. Sending $\xi$ and the mixing fraction to zero bounds the lower counting rate from below by the supremum on the strict constraint.

On the lower side mix a boundary measure with an arbitrarily small positive fraction of the zero-energy periodic measure. On the upper side use the measure of energy $b_*$. Affinity moves the coefficient strictly past the threshold. Concavity of block entropy preserves at least the original entropy rate times its weight, so the supremum on the strict constraint equals the maximum on the closed constraint. Mixing a little $\Pi$ into the corresponding extreme measure also gives a strict tail measure of positive entropy rate. Each closed constraint excludes the unique maximum-entropy measure $\Pi$. Compactness and upper semicontinuity therefore give a maximum strictly below $\log\Lambda$. Finally $\log M=K\log\Lambda+O(1)$ converts these address counts to the stated physical exponents.

For fixed $0<\varepsilon<\min(c,b_*-c)$ the two-sided deviation is the disjoint union of its two tails, so its counting exponent is $\max\{D_-(c-\varepsilon),D_+(c+\varepsilon)\}$. One lower bound also follows directly from the explicit bounded addresses. In an $A$ tile choose index $4$ or $8$ independently with equal probabilities. Parity is preserved, and this stationary law has entropy rate $\log 2$. Every such word satisfies the bounded-midpoint estimate, so the law has $e_\rho=0$. Thus $D_-(a)\ge\log 2/\log\Lambda$, in agreement with the explicit low-entropy witnesses in every length window. [@rem-ch39-p2e-tribonacci-bounded-midpoints]

**Physical pressure at every real tilt**

Fix $0<\rho<1$ and sample $n$ uniformly from $[M,2M)\cap\mathbb Z$. The pressure $\psi$ of O.2.7.2 extends real analytically to $\mathbb R$, satisfies $\psi''(t)>0$, and $\psi'(\mathbb R)=(0,b_0)$ where $b_0=\log 2$. For the depth $K$ used above,

$$
\log\mathbb E e^{tE_s(n)}=K\psi(t)+O(1),\qquad
\mathbb E e^{tR_T-\psi(t)T}=1 .
$$

The error is uniform over starts $s$ and over $t$ in compact real intervals. The second expectation uses the first-return law of O.2.7.2 and uniquely determines $\psi(t)$. [@rem-ch39-p2e-tribonacci-midpoint-clt]

**Dependence on the incoming state.** Fix an indexed word of length $m$ and its initial type and parity. On an admissible finite grid the composed unrotated sign has the form $X=D+J\Sigma J^*$ with $J^*D=0$, $D^2=I-JJ^*$ and coarse pure chiral sign $\Sigma$. Its entropy increment $S_m$ telescopes to the refined cut entropy minus the coarse cut entropy. In each refinement the kernel columns have disjoint supports, lie strictly between the neighboring retained seeds on their incident spans, and have a nonzero entry at their own seed. At a grid end the support extends inward only. Composing preserves disjointness and the nonzero anchor. The support of each original column also stays in its two original incident spans: every interior descendant refines inside the same spans, since its neighboring finer seeds are still within their endpoints. Consequently only the two endpoints of the root bond can give columns crossing the fine cut. [@rem-ch39-p2e-tribonacci-maximal-entropy-coefficient]

Restrict each crossing column to its own seed side and renormalize it. In the plane of each old and new column take the rotation carrying the former to the latter. These planes are orthogonal, so their direct sum extended by the identity is a unitary $U$ with $\operatorname{rank}(U-I)\le4$ and $\|U-I\|\le2$. Conjugation changes the cross block by trace norm at most $2\|U-I\|_1\le16$ and hence changes the entropy by at most $16$, by the 1-Lipschitz singular-value formula in O.2.7.2. If $Q_f,Q_c$ denote the two cut projections, $Q_fUJ=UJQ_c$. The range of $UJ$ and its orthogonal complement therefore reduce $Q_f$. The cut entropy of $UXU^*$ splits exactly into the coarse cut entropy and the cut entropy of $UDU^*$ on that complement. The second summand is independent of $\Sigma$.

On the same grid choose a reference coarse sign pairing the two root endpoints across the cut and matching the remaining opposite parities. Such a matching exists because a pure chiral sign identifies the two parity spaces and the root endpoints have opposite parity. Both endpoint responses of this reference are identically one. Its score depends only on the indexed word and initial vertex by the scalar rules of O.2.7.1, including the reflected boundary rules. On each grid the actual and reference scores differ by at most $32$ by the preceding entropy split. Thus two realizable incoming states at the same vertex, even on different coarse grids, give word scores differing by at most $64$, independently of $m$. This also applies to the reset reached by a marked transition on a buffered grid.

**Partition sums and the mark.** Under the indexed Markov law set $Z_m(\xi)=\mathbb E_\xi e^{tS_m}$ for incoming state $\xi$, and $B=|t|b_0$. At the same vertex the ratio of two such sums is at most $e^{64|t|}$. Between any two vertices there is a prescribed two-edge path of probability at least $p_0^2$, where $p_0$ is the smallest positive indexed probability. Following that path, comparing the remaining $m-2$ steps at the common vertex, and using $e^{-2B}Z_{m-2}\le Z_m\le e^{2B}Z_{m-2}$ by dropping the last two steps, bounds all ratios between states by a common $C\ge1$, including the two short lengths. Conditioning at time $m$ now puts $Z_{m+n}(\xi)/(Z_m(\xi)Z_n(\xi))$ in $[C^{-1},C]$. Applying the subadditive and superadditive limits to $\log Z_m\pm\log C$ gives $C^{-1}e^{m\psi(t)}\le Z_m(\xi)\le Ce^{m\psi(t)}$ for all $m$ and $\xi$. The constants are uniform on each compact set of $t$.

Give a finite path of $m$ steps density $e^{tS_m}/Z_m$. Conditional on any prefix with at least three remaining steps, the specified two-edge path to $(A,0)$ followed by its marked index $4$ has probability at least $p_0^3e^{-6B}/C$. Indeed its weight is at least $p_0^3e^{-3B}$ times its remaining partition sum, while the denominator is at most $e^{3B}$ times the largest partition sum of that remaining length. Iterating gives probability $O(\theta^m)$ of no mark, $\theta<1$, locally uniformly in real $t$. Thus the original weighted no-mark coefficients are $O(e^{m\psi(t)}\theta^m)$, also with the positive bounded terminal weight of the complete-tile law. First-mark coefficients obey the same bound up to a constant by removing their last step.

**Analyticity and slopes.** At any fixed real $t$ these last estimates make the no-mark and first-mark series in O.2.7.2 (7) holomorphic on a disk of radius greater than $z_0=e^{-\psi(t)}$. They persist for nearby complex parameters by $|S_m|\le b_0m$. The full generating function at the marked state tends to infinity as $z\uparrow z_0$ by the two-sided partition bounds. The no-mark numerator stays finite and positive, so the first-return series $F(z,t)=\mathbb E[z^T e^{tR_T}]$ satisfies $F(z_0,t)=1$. This root is simple and unique on $|z|\le z_0$ by positivity and the return $T=1$. The implicit function theorem and pole subtraction in O.2.7.2 (7) therefore extend the analytic pressure and complete-tile moment formula to a neighborhood of each real $t$. In that formula at a general tilt the analytic prefactor is uniformly bounded above and away from zero at the real parameter by the partition bounds and the positive terminal weight. Cauchy's estimates control its derivatives on a smaller disk.

Write $\mathbb E_t$ for the return law tilted by $e^{tR_T-\psi(t)T}$. Differentiation of its normalization gives $\psi'=\mathbb E_t R_T/\mathbb E_t T$ and $\psi''=\mathbb E_t[(R_T-\psi'T)^2]/\mathbb E_t T>0$. Strictness follows from the two returns $4$ and $3344$, with $(T,R_T)=(1,0),(4,2b_0)$. Repeating index $4$ at type $A$ or index $3$ at type $C$ gives reward respectively zero or $b_0$ per step and individual word probability $\Lambda^{-m}$. Together with $0\le r\le b_0$, this gives $\max(0,tb_0)-\log\Lambda\le\psi(t)\le\max(0,tb_0)$ and the asserted slope limits by convexity.

**Physical windows and tails.** Split the bounded number of depth-$K$ tiles meeting the $M$ midpoint bonds once. Each resulting depth-$K-1$ subtile has length comparable to $M$, and at least one whole such subtile is inside the window, since the window contains a whole depth-$K$ tile. On the sampled portion of each subtile O.2.7.2 (4) gives $|E_s(n)-S_{K-1}|\le2C_\rho$ with the same incoming state for all its bonds. For an upper bound on the positive exponential sum extend each sampled portion to its whole model subtile. For a lower bound retain a whole subtile inside the window. The uniform complete-tile density (5) relative to the indexed law is bounded above and below. Dividing by $M$ proves the physical log moment estimate for every real $t$.

Given any fixed $x\in(0,b_0)$ different from $\psi'(0)$, let $\psi'(t)=x$, $q=\operatorname{sgn}t$ and $I(x)=tx-\psi(t)$. For uniformly bounded shifts $b=b_{M,s,n}$, including either convention at the threshold,

$$
\mathbb P\{q(E_s(n)-Kx-b)\ge0\}
\asymp_{\rho,x,\sup|b|} K^{-1/2}e^{-KI(x)} .
$$

Indeed the analytic moment formula at this fixed tilt gives the complete-tile tilted Berry–Esseen bound $O_{\rho,t}(L^{-1/2})$ by the proof of O.2.7.2 (8), centered at $Lx$ with variance scale $L\psi''(t)$. Here $L=K-1$. Beyond the threshold, each unit interval of oriented model displacement has tilted mass $O(L^{-1/2})$. Undo the tilt and sum the geometric weights $e^{-|t|j}$, allowing the bounded threshold and comparison shifts. Extending to the full subtiles gives the physical upper bound. On the subtile contained in the window, put an interval wholly beyond the threshold and both shifts, at bounded distance from $Lx$. Its fixed width can be chosen so that its normal mass exceeds twice the two-endpoint Berry–Esseen error plus a positive multiple of $L^{-1/2}$. Undoing the tilt there gives the matching lower bound. In particular throughout each respective open threshold range $D_\pm(a)=1-I(a\log\Lambda)/\log\Lambda$, with the fixed-threshold count bounded above and below by constants times $M^{D_\pm(a)}/\sqrt{\log M}$.

**Dependence of the prefactor on the length window.** Fix $\rho$, an integer start $s$, and an atypical interior threshold $\alpha=x/\log\Lambda$. Write $N_s(M,\alpha)$ for the corresponding upper or lower count, and $D=1-I(x)/\log\Lambda$. The normalized count $\sqrt{\log M}\,M^{-D}N_s(M,\alpha)$ has distinct positive subsequential limits. This already happens within windows of the same hierarchy depth. The argument applies separately to a strict or closed threshold.

Take even $j$ and write the half-length as $n\simeq u\Lambda^j$. Along a common sequence $j\to\infty$, there is a finite atomless measure $\nu$ on $[18,64]$, singular with respect to Lebesgue measure, such that uniformly for $20\le u\le30$,
$$
 \sqrt j\,\Lambda^{-jD} N_s(\lceil u\Lambda^j\rceil,\alpha)
 \longrightarrow F(u)=\nu([u,2u])>0 .
$$
The two-sided count bound above gives uniform positive lower and finite upper bounds on $F$. Its distributional derivative on $(20,30)$ is the difference of the image of $\nu$ under $y\mapsto y/2$ and $\nu$ itself, both restricted to this interval. This derivative is singular. Since $0<D<1$, $F(u)/u^D$ cannot be constant on any nonempty open subinterval. Here $I(x)>0$ by strict convexity, and $I(x)<\log\Lambda$ follows from $\psi(t)\ge\max(0,tb_0)-\log\Lambda$ and $0<x<b_0$, $t\ne0$. The limiting factor for normalization by $\sqrt{\log M}\,M^{-D}$ is $\sqrt{\log\Lambda}\,F(u)/u^D$.

To construct $\nu$, put $t=(\psi')^{-1}(x)$ and $q=\operatorname{sgn}t$. For any model starting state $\xi$ write $P_\xi$ for the indexed Markov law and $S_m$ for its reward in $m$ steps. The pole formula with terminal weight one gives $h_t(\xi)=\lim_m e^{-m\psi(t)}\mathbb E_\xi e^{tS_m}$, uniformly bounded above and away from zero. The same first-mark argument applies with this weight because the original terminal weight is also positive and bounded above and away from zero. The one-step recurrence for $h_t$ defines a probability law $Q_{\xi,t}$ whose density on any length-$r$ cylinder of endpoint state $\xi_r$ is
$$
 e^{tS_r-r\psi(t)}\,h_t(\xi_r)/h_t(\xi)
$$
relative to $P_\xi$. The complete-tile tilted Berry–Esseen bound gives mass $O(m^{-1/2})$ to each unit interval under the finite tilt. Undoing the tilt and summing consecutive intervals in the tail gives, uniformly in the real shift $B$ and in $\xi$,
$$
 P_\xi\{q(S_m-mx-B)\ge0\}
 \le C m^{-1/2}e^{-mI(x)-tB},\qquad m\ge1 .
$$

For $18\le n/\Lambda^j\le64$ the common buffer depth is $j$, since $11<\Lambda<12$. The shift of the midpoint bond from $n$ is the fixed integer $s-1$. Only a bounded initial list of regular depth-$j$ tiles can meet this interval, since each tile has length at least $\Lambda^j/\beta$. Subdivide each once and use each depth-$(j-1)$ subtile as a root. After passing to a subsequence their types and parities are fixed. Their model scores have bounded difference from the physical entropies in this interval by the three-tile comparison. For each root fix one admissible incoming state of the same type and parity. The wordwise oscillation estimate above absorbs any difference from the physical comparison's incoming model state into the same bounded error. Also $\alpha\log n=jx+O(1)$ here.

Give each physical half-length in this scaled interval that passes the threshold mass $\sqrt j\,\Lambda^{-jD}$ at its root address, extended arbitrarily to an infinite allowed path. For a fixed prefix of length $r$, the model suffix of length $m=j-1-r$ must satisfy the last tail condition with $B=(r+1)x-S_r-qC_0$ for a uniform comparison constant $C_0$. Bond counting in a full root tile differs from $\Lambda^{j-1}P_\xi$ by bounded factors. Thus the normalized mass on this cylinder is at most
$$
 C\sqrt{j/m}\,P_\xi(\text{prefix})\,e^{tS_r-(r+1)\psi(t)} .
$$
This follows by substituting $j(1-D)\log\Lambda=jI(x)$. The empty prefix bounds total mass. On the compact path spaces of the finitely many roots take a common weakly convergent subsequence. For each fixed $r$, $\sqrt{j/m}\to1$. The limit on every cylinder is bounded by a fixed constant times its $Q_{\xi,t}$ mass. Cylinder sets generate the Borel sets, so the domination holds for the entire limit measure.

There is a matching lower comparison on every cylinder whose limiting geometric interval lies inside $(18,64)$. For a fixed prefix take $B=(r+1)x-S_r+qC_0$, with $C_0$ large enough for the strict physical threshold. Under the finite $t$-tilt restrict $q(S_m-mx-B)$ to $[1,1+L]$. For any fixed $B$, the Gaussian mass of this interval times $\sqrt m$ tends to $L/\sqrt{2\pi\psi''(t)}$. Choose $L$ once so this exceeds twice the sum of the Berry–Esseen errors at its endpoints after multiplication by $\sqrt m$. Undoing the tilt gives a lower bound $c m^{-1/2}e^{-mI(x)-tB}$ for all sufficiently large $m$, with $c$ independent of the prefix. The needed starting value of $m$ may depend on $B$. The whole cylinder lies inside the physical counting range for all sufficiently large $j$. Sending $j$ to infinity with that prefix fixed gives lower domination by a positive multiple of its $Q_{\xi,t}$ mass. Thus the two measures are comparable in the interior of each limiting root.

Under $Q_{\xi,t}$ the normalized score $S_r/r$ tends almost surely to $\psi'(t)=x$. Indeed the moment bound at $t+v$ gives $\mathbb E_{Q_{\xi,t}}e^{vS_r}\le C e^{r(\psi(t+v)-\psi(t))}$ for small $v$ of either sign. Chernoff bounds and Borel–Cantelli give the limit. The same argument under $P_\xi$ gives $\psi'(0)\ne x$, proving singularity. Under $Q_{\xi,t}$ every allowed indexed edge has conditional probability bounded below by a positive constant by the cylinder formula. Each state has at least two choices, so this law and each dominated limit are atomless.

Finally code the infinite paths into the rescaled length axis. Perron convergence gives $|R^j(X)|/\Lambda^j\to c w_X$ with $c=(\sum v_i)/(v\cdot w)>0$. The initial prefix $D_j$ has a limiting rescaled length as well, by the geometric sum of the lengths of $R^k(C)$ for $1\le k\le j$. Thus each root has limiting endpoints. Its depth-$r$ cylinder ending in type $Y$ occupies relative length $w_Y/(\Lambda^r w_X)$ in a root of type $X$. The nested intervals shrink uniformly, and their physical order makes the coding one-to-one off their countably many endpoints, each of which has at most two addresses. The coding sends $P_\xi$ to normalized length measure, so it sends the dominated limits to atomless singular measures. Finite-depth physical positions converge uniformly to the coding by fixing $r$, taking the limit of its endpoints, and then shrinking the cylinder diameter. Summing over roots gives $\nu$. Weak convergence to this atomless measure gives uniform convergence of the cumulative masses by partitioning $[18,64]$ into intervals of arbitrarily small limiting mass. Rounding the window endpoints therefore leaves the displayed limit intact. A unique profile for each prescribed phase across all depths remains open.

The phase measure is exact-dimensional. At $\nu$-almost every $y$ in $(18,64)$,

$$
 \lim_{\epsilon\downarrow0}\frac{\log\nu([y-\epsilon,y+\epsilon])}{\log\epsilon}
 =1-\frac{I(x)}{\log\Lambda}=D .
$$

Indeed, the depth-$r$ cylinder $C_r(y)$ has length comparable to $\Lambda^{-r}$. Its tilted mass has logarithm $-r\log\Lambda+tS_r-r\psi(t)+O(1)$, so the almost-sure score limit and the two measure bounds give $\log\nu(C_r(y))=-rD\log\Lambda+o(r)$. To pass to balls, a ball of radius $\Lambda^{-r}$ meets at most a fixed number of neighboring cylinders. At a fixed depth the total mass of cells for which this neighborhood has more than $e^{\eta r}$ times the cell's mass is at most $C e^{-\eta r}$, by summing the neighboring masses. Borel–Cantelli applies for every positive rational $\eta$. A cylinder a fixed number of levels deeper fits inside the ball at $y$. These bounds prove the limit, since consecutive radii have fixed ratio. In particular the dimension of the measure equals the exponent counting the physical lengths, even though the prefactor varies. On common limiting root intervals, measures for distinct thresholds are mutually singular because $S_r/r$ tends to the corresponding distinct $x$; changing its incoming state of the same type and parity changes $S_r$ by a bounded amount. The normalized phase profile also has derivative $-D\sqrt{\log\Lambda}\,F(u)/u^{D+1}$ for Lebesgue-almost every $u$, since $F$ has singular distributional derivative.

The same comparison gives all positive Rényi dimensions of the phase measure. Restrict $\nu$ to a complete cylinder inside $(18,64)$ and normalize its mass to one. For $p>0$, $p\ne1$, partition that interval into cells of size $\epsilon$. The limit of $\log\sum_J\nu(J)^p/[(p-1)\log\epsilon]$ exists and equals

$$
 D_p=1+\frac{p\psi(t)-\psi(pt)}{(p-1)\log\Lambda}.
$$

Indeed a depth-$r$ cylinder has mass within fixed factors of $\Lambda^{-r}e^{tS_r-r\psi(t)}$. Raising these masses to $p$ and summing over descendants gives a sum comparable to $\Lambda^{(1-p)r}e^{r[\psi(pt)-p\psi(t)]}$ by the partition estimate at tilt $pt$. A regular mesh of scale $\Lambda^{-r}$ and the depth-$r$ partition have bounded overlap with each other. Splitting a mass into a bounded number of pieces changes its power sum by a bounded factor, so both partitions give the same exponent. This comparison also covers intermediate scales. At $p=1$ the continuous limit is $D$. Strict convexity of $\psi$ and $t\ne0$ make $D_p$ strictly decreasing with $p$.

**Moderate deviations of the physical midpoint entropy**. Equations (1), (4), (8) and (10) below refer to the [midpoint fluctuation formulas of Appendix O.2.7.2](ch39-s05-s08-s07-s02-midpoint-clt.md).

Fix $0<\rho<1$ and sample $n$ uniformly from $[M,2M)\cap\mathbb Z$. Use the depth $K$ and the pressure $\psi$ of (8), with $\mu=\psi'(0)$ and $\sigma^2=\psi''(0)>0$. Let $x_K\to\mu$ with $\sqrt K\,|x_K-\mu|\to\infty$. For large $K$ there is a unique $t=t_K$ near zero satisfying $\psi'(t)=x_K$. Write $q=\operatorname{sgn}t$ and $I(x_K)=tx_K-\psi(t)$. Uniformly in the starting site $s$,

$$
\mathbb P\{q(E_s(n)-Kx_K)\ge0\}
\sim \frac{\exp[-K I(x_K)]}{|t|\sqrt{2\pi K\psi''(t)}} .
$$

The same formula holds for a strict inequality and for thresholds $Kx_K+b_{M,s,n}$ with $|t|\sup_{s,M\le n<2M}|b_{M,s,n}|\to0$. In particular $a_M\log n$ qualifies when $a_M=x_K/\log\Lambda$, since $\log n=K\log\Lambda+O(1)$ throughout the window.

On a complete tile of depth $L$, tilt its uniform law by $e^{tS_L}/\mathbb E e^{tS_L}$. Write $v_t=\psi''(t)$ and let $F$ be the tilted distribution function of $Z=q(S_L-L\psi'(t))/\sqrt{Lv_t}$. Uniformly over admissible initial states and real $t$ in a fixed neighborhood of zero, $\|F-\Phi\|_\infty\le C_\rho/\sqrt L$. Indeed the tilted moment is the ratio of (8) at $t+z$ and at $t$. On a smaller disk $v_t$ is bounded away from zero for real $t$, and the holomorphic amplitudes satisfy $a_{\xi,L}(t+z)/a_{\xi,L}(t)=1+O_\rho(|z|)$ by Cauchy's estimate. The same characteristic-function expansion and smoothing as for (1), centered now at $L\psi'(t)$, gives the stated bound.

For a deterministic score threshold $Y=Kx_K+b$, put $i=K-L$, $z_*=q(Y-Lx_K)/\sqrt{Lv_t}$ and $H=|t|\sqrt{Lv_t}$. Undoing the tilt gives

$$
\mathbb P\{q(S_L-Y)\ge0\}
=a_{\xi,L}(t)e^{-KI(x_K)-i\psi(t)-tb}
\int_{[z_*,\infty)} e^{-H(z-z_*)}\,dF(z).
$$

Replacing $F$ by $\Phi$ costs at most $2C_\rho/\sqrt L$, since the integrand extended by zero has total variation two. The same bound holds for the open half-line, including when there is an atom at $z_*$. With $\phi$ the standard normal density, the resulting integral is $H^{-1}\int_0^\infty e^{-u}\phi(z_*+u/H)\,du$. It is at most $1/(H\sqrt{2\pi})$ and is asymptotic to this bound when $z_*\to0$ and $H\to\infty$. The error relative to $1/H$ is $O_\rho(|t|)$.

Write $B_M=\sup|b_{M,s,n}|$. By (4) each physical tile probability lies between the two score probabilities with $b=\pm[B_M+C_\rho(1+i)]$, with their order determined by $q$. For bounded $i$, $|tb|\to0$, $L/K\to1$, $z_*\to0$ and $H\to\infty$ because $t\sim(x_K-\mu)/\sigma^2$. Both bounds therefore give the claimed equivalent uniformly on these tiles. For $L\ge K/2$ the normal-integral upper bound and its error bound give a ratio to the claimed equivalent of at most $C_\rho\exp[C_\rho|t|(1+i)+|t|B_M]$, using $\psi(t)=O(t)$. Multiplying by $p_i\le C\Lambda^{-i}$ leaves a summable bound $C_\rho\Lambda^{-i/2}$ for large $M$. For $L<K/2$ the entire mass is $O(\Lambda^{-K/2})$, negligible relative to the displayed tail because $I(x_K)\to0$. Truncating the tile sum at any fixed deficit and then letting that deficit tend to infinity proves the uniform equivalent.

The fixed-threshold counting exponents of O.2.9 have a common analytic extension near $c=c(\rho)$. For $a$ on its respective side of $c$ and sufficiently close to $c$, one has

$$
D_\pm(a)=1-\frac{I(a\log\Lambda)}{\log\Lambda}
=1-\frac{(a-c)^2}{2V_\rho}+O_\rho(|a-c|^3).
$$

The analytic inverse of $\psi'$ gives $I'(\mu)=0$ and $I''(\mu)=1/\sigma^2$. Since $V_\rho=\sigma^2/\log\Lambda$, the common curvature at $c$ is $-1/V_\rho$.

**The cubic tail correction and growing entropy windows**
Let $Z=(E_s(n)-c(\rho)\log n)/\sqrt{V_\rho\log n}$, $q\in\{-1,1\}$, and $\kappa_3=\psi'''(0)$. For $y=y_K\to\infty$ with $y=o(K^{1/4})$, uniformly in the starting site,

$$
\frac{\mathbb P(qZ\ge y)}{1-\Phi(y)}
=\exp\!\left(\frac{q\kappa_3 y^3}{6\sigma^3\sqrt K}+o(1)\right).
$$

Indeed put $x=\mu+q\sigma y/\sqrt K$. The difference between the physical threshold and $Kx$ is uniformly $O_\rho(1+y/\sqrt K)$. Analytic inversion of $\psi'(t)=x$ gives $I(\mu+d)=d^2/(2\sigma^2)-\kappa_3d^3/(6\sigma^6)+O_\rho(d^4)$, while $|t|\sqrt{K\psi''(t)}=y(1+O_\rho(y/\sqrt K))$. In the tail formula the fourth-order error in the exponent is $O_\rho(y^4/K)=o(1)$. Mills' ratio gives the result, also for a strict inequality. Thus Gaussian relative tails hold for $y=o(K^{1/6})$ with $y\to\infty$. At $y\sim\alpha K^{1/6}$, $\alpha>0$, the limiting ratio is $\exp(q\alpha^3\kappa_3/(6\sigma^3))$.

The cubic term is positive for sufficiently small positive $\rho$. With $Y=R_T-\mu T$, differentiating the return identity $\mathbb E e^{tR_T-\psi(t)T}=1$ three times gives $\kappa_3=(\mathbb E Y^3-3\sigma^2\mathbb E[TY])/\mathbb E T$. On each return word $R_T$ converges as $\rho\downarrow0$ to $b_0$ times its count of $B,C$ children. The parameter-independent exponential tail of $T$ and $|R_T|\le b_0T$ justify passage to this endpoint in all three moments. For the count define $x(u)$ by $P(x(u),e^u)=0$, $x(0)=\Lambda$, with $P(x,z)=x^3-(7+4z)x^2-(4z+z^2)x-z^2$ from the three-type substitution matrix. At the endpoint $\sigma^2=b_0^2 A$, $\kappa_3=b_0^3 B$, where

$$
A=(\log x)''(0)=\frac{65\Lambda-300-37/\Lambda}{1936},\qquad
B=(\log x)'''(0)=\frac{1175\Lambda-8960-2791/\Lambda}{85184}.
$$

For example, put $v=x'(0)$, $w=x''(0)$, $l=\Lambda$, $D=3l^2-22l-5$. The third derivative of $P(x(u),e^u)=0$ gives $Dx'''(0)=4l^2+12l+8+(24l+24)v+24v^2-6v^3-3((6l-22)v-8l-6)w$. Substitute the first two derivatives from the endpoint calculation and reduce powers by $l^3=11l^2+5l+1$. Since $11<l<12$, $B>0$, and the iterated strong-modulation limit of $\kappa_3/(6\sigma^3)$ is $B/(6A^{3/2})\approx0.07645575$.

A growing bin resolves the probability of an actual entropy interval around the center or in either moderate tail. Let $x_K\to\mu$, $t=(\psi')^{-1}(x_K)$, $h=|t|$, and take $q=\operatorname{sgn}t$ when $t\ne0$, either sign when $t=0$. If $d=d_K\to\infty$ in raw entropy units and $d=o(\sqrt K)$, then uniformly in $s$,

$$
\mathbb P\{0\le q(E_s(n)-Kx_K)<d\}
\sim\frac{e^{-KI(x_K)}}{\sqrt{2\pi K\psi''(t)}}\,Q(h,d),\qquad
Q(h,d)=\int_0^d e^{-h v}\,dv .
$$

Here $Q(0,d)=d$. In the tilted tile integral of the preceding proof, restrict the oriented displacement $v=q(S_L-Kx_K)$ to the bin. The physical comparison moves either endpoint by at most $C_i=C_\rho(1+i)$, where $L=K-i$. For fixed $i$, the normal density in the integral tends uniformly to $1/\sqrt{2\pi}$ on the expanded bin since $d=o(\sqrt K)$. Expanding or contracting by $C_i$ changes its weighted length by $O(C_i e^{hC_i})$. The tilted Kolmogorov error costs at most $O_\rho(e^{hC_i}/\sqrt L)$ before restoring the exponential prefactor. Both errors are relatively negligible because $Q(h,d)\to\infty$. For $L\ge K/2$ the expanded weighted length is at most $e^{hC_i}(Q(h,d)+2C_i)$. Including the tilt factor gives a ratio to the displayed equivalent of at most $C_\rho(1+i)e^{C_\rho h(1+i)}$, summable against $p_i\le C\Lambda^{-i}$. The smaller tiles again have exponentially small total mass. This proof also covers either convention at either bin endpoint.

:::

::: {.remark #rem-ch39-p2e-tribonacci-midpoint-low-endpoint title="Four Address Choices at the Low-Entropy Endpoint and the Count of Bounded Entropies"}
**Manual derivation.** Fix $0<\rho<1$ and use the actual half-filled $2n$-site chain, its start $s$, midpoint entropy $E_s(n)$, and lower-tail counting exponent $D_-$. Write $\log_\Lambda x=\log x/\log\Lambda$. As $\tau\downarrow0$,

$$
D_-(\tau)=\log_\Lambda4+
 \frac{\tau}{d_4}\left[\log\!\left(\frac{d_4}{4\tau\log\Lambda}\right)+1\right]+O_\rho(\tau^{1+\zeta}),
 \qquad d_4=2h\!\left(\frac{1-2/\sqrt{4+\rho^2}}{2}\right),
 \qquad \tau\downarrow0 .
$$

The finite-window estimate gives both the linear correction and its range. Put $K=\lfloor\log_\Lambda((M-1)/16)\rfloor$. For some $B_0,\varepsilon_\rho,\zeta>0$, all sufficiently large $M$, and $B_0\le B\le\varepsilon_\rho K$, let $L_s(M,B)$ count the half-lengths $M\le n<2M$ with $E_s(n)<B$. Uniformly in $B$ and the integer start $s\ge0$, for either strict or closed threshold,

$$
 \log L_s(M,B)=K\log4+\frac{B}{d_4}
       \left[\log\!\left(\frac{d_4K}{4B}\right)+1\right]
       +O_\rho\!\left(B(B/K)^\zeta+\log K\right).
$$

For a moving relative threshold $E_s(n)<\tau\log n$ with $\tau\downarrow0$ and $T=\tau\log M\to\infty$, the first correction to $(\log_\Lambda4)\log M$ is asymptotic to $(T/d_4)\log(1/\tau)$, uniformly over starts. At every sufficiently large fixed $B$, $L_s(M,B)=M^{\log_\Lambda4+o_{\rho,B}(1)}$ uniformly over starts. Every finite chain has strictly positive entropy at its physical midpoint. [@rem-ch39-p2e-tribonacci-midpoint-tail-exponents]

**Minimum midpoint entropy on finite chains.** On a half of odd length, chiral symmetry forces one entanglement eigenvalue to be $1/2$. Remove its contribution and write $F_s(n)=E_s(n)-(n\bmod2)\log2$. Among all actual chains of half-length $n\ge2$, at every fixed $0<\rho<1$ the minimum of $F_s(n)$ is attained precisely by the six-site bond word $CABAC$. If $d>1$ is the unique root above one of $(d^2-1)(d+\rho)=\rho^4d$, put

$$
 z_*=\frac{\rho^5 d}{(1+d^2)(d+\rho)^2+\rho^4d^2},\qquad
 \varphi(z)=h\bigl((1-\sqrt{1-z^2})/2\bigr).
$$

The minimum is $2\varphi(z_*)$. At $\rho=1/2$ it is about $0.000275435$ nats. As $\rho\downarrow0$ it is asymptotic to $(5/4)\rho^{10}\log(1/\rho)$. For each fixed ratio the chains with $n\ge4$ stay a positive distance above this value.

Center the cut at $0\mid1$, let $Q$ project onto the left half, and set $Z=Q\operatorname{sgn}(H)(1-Q)$. The even path is invertible because its perfect matching has nonzero hoppings. The left compression of the sign has only its two off-diagonal parity blocks, $B$ and $B^*$. The paired eigenvalues $\pm s_j(B)$ contribute $2h((1-s_j(B))/2)$ each pair, and the extra zero for odd $n$ contributes $\log2$. On the left parity containing site $-1$ there are $\lfloor n/2\rfloor$ sites. The corresponding cross block $Z_-$ satisfies $Z_-Z_-^*=I-B^*B$ with $B$ defined from this parity to the other. Thus $F_s(n)=2\sum_j\varphi(s_j(Z_-))\ge2\varphi(|Z_{-1,2}|)$. When $n=3$ this parity cross block is one by one and equality holds.

Denote the five successive hoppings nearest the cut by $D,B_1,A,C_1,G$, with $A$ crossing the cut. For $n=2$ put the two absent outer hoppings equal to zero. Delete sites $0,1$. At spectral parameter $it$, $t>0$, write $iu$ and $iv$ for the endpoint diagonal entries of the two tail resolvents. Their symmetric spectral measures give $u=t\mathbb E[(t^2+\lambda^2)^{-1}]$ and the same formula for $v$. Jensen's inequality and the second moments $D^2,G^2$ give $t/u\le t^2+D^2$, $t/v\le t^2+G^2$. Schur complementation at the two deleted sites gives

$$
 -\operatorname{Re}(H-it)^{-1}_{-1,2}=
 \frac{A B_1 C_1}{(t/u+B_1^2)(t/v+C_1^2)+ A^2/(uv)} .
$$

This entry has fixed sign. Its integral times $2/\pi$ is $|Z_{-1,2}|$. For $w=t^2$ it is bounded below by $w A B_1 C_1/P(w)$, where

$$
 P(w)=w(w+D^2+B_1^2)(w+G^2+C_1^2)+A^2(w+D^2)(w+G^2).
$$

On a six-site chain the two tails are dimers, so both Jensen bounds are equalities.

The length-five factors of the word, up to reversal, are $AABAC,ABAAB,ABABA,ABACA,BABAC,BACAB,CABAC$. Indeed $W=R(C)R(W)$, each image has length at least seven, begins with $ABAC$ and ends with $CABA$. Read five consecutive letters within the three images or across the junction $CABAABAC$. In particular $CABAC$ occurs (at bond $23$, indexing from zero). For $n=2$ one can extend the three observed letters to such a factor and use positive outer hoppings in the denominator, strictly weakening the lower bound. The initial length-three prefix $ABA$ also occurs at the center of $CABAC$.

To compare the denominators, write $(d_1,b,a,c,g)$ for the hopping exponents of a factor in powers of $\rho$ and put $l=5-a-b-c$. In $\rho^5P(w)/(A B_1 C_1)$ the exponent lists of the coefficients of $w^3,w^2,w,1$ are respectively

$$
 (l),\quad l+2(d_1,b,a,c,g),\quad
 l+2(d_1+g,d_1+c,b+g,b+c,a+d_1,a+g),\quad
 (l+2(a+d_1+g)).
$$

For $CABAC$ the four sorted lists are $(0),(0,0,2,4,4),(0,2,2,4,4,8),(2)$. Substituting the other six displayed words gives lists coordinatewise greater than or equal to these, with at least one strict coordinate in each word. For example $BABAC$ gives $(0),(0,2,2,4,4),(2,2,4,4,6,8),(4)$. Since $0<\rho<1$, the denominator divided by $A B_1 C_1$ is largest for $CABAC$ at every $w>0$. Thus the six-site $CABAC$ entry gives the sharp lower bound.

For $n\ge4$ each tail contains at least three sites. At its endpoint the variance of $\lambda^2$ is the squared product of the first two hoppings from that endpoint, at least $\rho^8$, because $H_{\rm tail}^2$ maps that coordinate to itself and the site two steps away. The support of $\lambda^2$ lies in $[0,4]$. On $1\le t\le2$, Taylor's inequality for $(t^2+x)^{-1}$ strengthens Jensen by at least $\rho^8/(t^2+4)^3$ in $u/t$ and $v/t$. The Schur denominator increases strictly with $t/u,t/v$. By continuity on this compact $t$-interval and the finite set of local hopping words the integrated lower bound improves by a positive amount depending only on $\rho$. This separates all longer chains and proves the equality classification.

On the minimizing word, reflection splits $H$ into three-site blocks $H_\pm$ with off-diagonal entries $1,\rho^2$ and final diagonal entry $\pm\rho$. With $J=\operatorname{diag}(1,-1,1)$ one has $H_-=-JH_+J$. The determinant of $H_+$ is $-\rho$ and its leading two-site submatrix has eigenvalues $\pm1$, so it has exactly one negative eigenvalue $-d$. Its eigenvector is proportional to $(1,-d,d\rho^2/(d+\rho))$ and the eigenvalue equation gives the cubic above. The function $(d^2-1)(1+\rho/d)$ increases strictly from zero for $d\ge1$. The left sign compression is $(\operatorname{sgn}H_+-J\operatorname{sgn}H_+J)/2$. For the normalized negative eigenvector $v$, $\operatorname{sgn}H_+=I-2vv^*$. The parity cross singular value is therefore $|1-2|v_2|^2|$, with $v_2$ the middle coordinate. Substituting the vector and cubic gives $z_*$. Finally $d\to1$, so $z_*\sim\rho^5/2$. Since $2\varphi(z)=z^2\log(1/z)+O(z^2)$, the stated asymptotic follows.

For the entropy measured without a parity adjustment, the minimizing chain has four sites. Write $b,a,c$ for its three successive hoppings. Among all starts and all $n\ge1$, the minimum is attained exactly at $BAC$ and its reflection $CAB$. Its value is $2\varphi(z_0)$, where

$$
 z_0=\frac{\rho^2}{\sqrt{(1+\rho)^2+\rho^4}}.
$$

At $\rho=1/2$ the minimum is about $0.0814593$ nats. As $\rho\downarrow0$ it is asymptotic to $2\rho^4\log(1/\rho)$.

Indeed, when $n$ is even the left parity blocks have the same size. Since $B^*B$ and $BB^*$ have the same spectrum, either cross block gives the entropy bound, in particular $E_s(n)\ge 2\varphi(|Z_{0,1}|)$. At $it$ the same Schur complement gives the positive cross entry $a/[(t+b^2u)(t+c^2v)+a^2]$ for the central bond. Both $u,v\le 1/t$, with equality for the single-site tails of the four-site chain. A longer tail has positive endpoint second moment, so its inequality is strict for all $t>0$. Integration bounds $|Z_{0,1}|$ below by its four-site value for the same central triple. To compute that value, order the sites by parity. The off-diagonal block of the Hamiltonian is $\left(\begin{smallmatrix}b&0\\a&c\end{smallmatrix}\right)$, whose polar factor is the rotation with tangent $a/(b+c)$. Thus $|Z_{0,1}|=a/\sqrt{(b+c)^2+a^2}$ on four sites, where the corresponding parity cross block is scalar. The five-letter list above gives exactly seven triples, $AAB,ABA,ACA,BAA,BAB,BAC,CAB$. With $(A,B,C)=(\rho^2,\rho,1)$ the ratio $a/(b+c)$ reaches its minimum $\rho^2/(1+\rho)$ only at the last two. This ratio is below $1/2$, giving $2\varphi(z_0)<2h((1-2/\sqrt5)/2)<\log2$. Every odd half-length has at least $\log2$ entropy. The asymptotic follows from $z_0\sim\rho^2$.

The two cross entries also constrain the full entanglement spectrum. Put $p(z)=(1-\sqrt{1-z^2})/2$ and $v(p)=(1-p,p)$. The spectrum of the reduced Slater state is the tensor product of the binary probability vectors of its entanglement modes. A sign pair $\pm\sqrt{1-z^2}$ contributes $v(p(z))^{\otimes2}$ up to exchanging the probabilities in one factor. An odd half-length contributes the additional factor $v(1/2)$. [Slater correlation matrices and reduced states](ch39-s05-s08-s03-slater-prefix.md)

Order probabilities from largest to smallest and pad with zeros. One vector majorizes another if all its initial partial sums are at least as large. For $0\le p\le p'\le1/2$, randomly exchanging the entries of $v(p)$ with a suitable probability gives $v(p')$. Appending a binary factor also spreads the spectrum, since the factor can be obtained by mixing a pure factor $(1,0)$ in the same way. After removing the forced mode, the six-site spectrum $v(p(z_*))^{\otimes2}$ therefore majorizes all spectra of half-length $n\ge2$. For the raw spectrum, $v(p(z_0))^{\otimes2}$ on four sites majorizes every even-half-length spectrum, and the single dimer's $v(1/2)$ majorizes every odd-half-length spectrum. These two spectra are incomparable. The four-site spectrum has largest probability $(1-p(z_0))^2>1/2$ and first two probabilities summing to $1-p(z_0)<1$.

This order determines the minimizing chain for every positive Rényi order. Write $h_\alpha(p)=\log((1-p)^\alpha+p^\alpha)/(1-\alpha)$ with its continuous value at $\alpha=1$. For each hopping ratio there is a unique $\alpha_c\in(0,1)$ satisfying $2h_{\alpha_c}(p(z_0))=\log2$. The left side decreases strictly with $\alpha$ from $2\log2$ as $\alpha\downarrow0$ to a value below $\log2$ at $\alpha=1$. For $0<\alpha<\alpha_c$ only the single dimers minimize the raw entropy. For $\alpha>\alpha_c$ only the four-site words $BAC,CAB$ minimize it, with both classes attaining equality at $\alpha_c$. With the forced mode removed, $CABAC$ uniquely minimizes the entropy at every positive order among half-lengths $n\ge2$. As $\rho\downarrow0$, $p(z_0)\sim\rho^4/4$. The four-site entropy tends to zero at each positive order, so $\alpha_c\to0$. The defining equation gives $p(z_0)^{\alpha_c}\to\sqrt2-1$ and hence $\alpha_c\sim\log(1+\sqrt2)/(4\log(1/\rho))$.

The transition order increases strictly and analytically with $\rho$. To invert it, set $t=\rho^2/(1+\rho)$, $x=(1-1/\sqrt{1+t^2})/2$ and $A=(\log2)/2$. Write $G(\alpha,x)=\log(x^\alpha+(1-x)^\alpha)-(1-\alpha)A$. At $\alpha_c<1$ one has $G_x>0$ and $G_\alpha<0$. Indeed the logarithmic term is strictly convex in $\alpha$ by its second derivative, the tilted variance of $\log x,\log(1-x)$. The two zeros $G(\alpha_c,x)=G(1,x)=0$ force a negative derivative at the first. Since $x$ increases with $\rho$, implicit differentiation proves the claim. At $\rho\uparrow1$ the curve extends analytically to the root $\alpha_*\approx0.55071939$ in $(0,1)$ for $x=(1-2/\sqrt5)/2$.

For $0<\alpha<\alpha_*$ the odds $q=x/(1-x)$ solve

$$
\frac{1+q^\alpha}{(1+q)^\alpha}=2^{(1-\alpha)/2},\qquad
t=\frac{2\sqrt q}{1-q},\qquad \rho_c=\frac{t+\sqrt{t^2+4t}}2 .
$$

The ratio on the left increases strictly on $0<q<1$. For rational $\alpha=m/k$ the root $y=q^{1/k}$ is algebraic, satisfying $(1+y^m)^{2k}=2^{k-m}(1+y^k)^{2m}$. At $\alpha=1/3$, cubing $x^{1/3}+(1-x)^{1/3}=2^{1/3}$ gives $x(1-x)=1/54$, hence $t=\sqrt2/5$ and $\rho_c\approx0.691733$. At $\alpha=1/2$ one obtains $t=\sqrt{(\sqrt2-1)/2}$ and $\rho_c\approx0.939491$. For either order the four-site chain wins below the displayed hopping ratio, and the dimer wins above it.

**Entropy cost of splitting a component.** For $M\le n<2M$ put $K=\lfloor\log_\Lambda((M-1)/16)\rfloor$. The midpoint belongs to a complete level-$K$ tile whose two neighbors also lie in the actual chain. Let $V$ count steps of the $K$-step address at which the selected bond survives detachment of the $A$ attachments of the $C$ dimers. At such a step the fine-grid cut splits a component. There are constants $g_\rho>0$ and $C_\rho<\infty$ such that

$$
g_\rho V-C_\rho\ \le\ E_s(n)\ \le\ V\log2+C_\rho .
\tag{2}
$$

Use the pure coarse-grid sign $\Sigma_{k+1}$ and the fine-grid model $X_k=D_k^{\rm model}+B_k\Sigma_{k+1}B_k^*$ before rotation in O.2.8. A cut between whole components has zero entropy increment before rotation. When the cut splits a component $D$, choose the side used in O.2.8. It contains an outer slice $T$ of $D$. For $BAAB$ take the side omitting the middle seed, and for an even-site component take a shorter slice. Let $A$ consist of all sites from whole components on this side, and let $E$ consist of all sites outside $D$. The mode decomposition of the whole components makes $S(A)$ exactly the coarse-cut entropy. Write $S(U)$ for the entropy of the occupied projection of $X_k$ on $U$, and put $S(T\mid A)=S(TA)-S(A)$. Since $A\subseteq E$, strong subadditivity and global purity give

$$
S(T\mid A)\ \ge\ S(T\mid E)=S(D\setminus T)-S(D).
\tag{3}
$$

Order the fermionic modes as $T,A,E\setminus A,D\setminus T$. All four marginals in strong subadditivity are contiguous blocks in this order, with entropy given by the trace of the binary entropy of the occupied compression. Thus (3) allows all correlations of the actual coarse projection. [@rem-ch39-p2e-tribonacci-maximal-entropy-coefficient]

Write $h$ for binary entropy. The components $C,B,BAB$ have no kernel, and their local modes form a pure state independent of the exterior. A one-site slice of $C$, $B$, or the end of $BAB$ contributes $\log2$ because chirality makes its occupation $1/2$. For the middle split of $BAB$, the sign on the outer $B$ pair has eigenvalues $\pm a_4$ with $a_4=2/\sqrt{4+\rho^2}$ from the four-site polar factor in O.2.8. The increment is $2h((1+a_4)/2)>0$.

For the five-site component $D=BAAB$ put $q=(1+2\rho^2)^{-1/2}$ and $\alpha=\rho q$. Its one kernel mode corresponds to a coarse seed $z$. Chirality gives $\langle z,\Sigma_{k+1}z\rangle=0$, and each of the four other local modes has occupation zero or one. Hence $S(D)=\log2$. An explicit purifying mode is the unit vector $\Sigma_{k+1}z$, orthogonal to $z$ and supported entirely in $E$ after lifting by $B_k$. On $D$ the even-row, odd-column block of the compressed sign is $U=F_5(F_5^*F_5)^{-1/2}$. Up to the overall sign, the polar factor in O.2.8 gives

$$
U^*U=I_2,\qquad UU^*=I_3-uu^*,\qquad
u=(\alpha,q,\alpha)^{\mathsf T},\qquad
U_{1,\bullet}=\bigl((1+q)/2,(1-q)/2\bigr).
$$

Removing the leftmost site deletes the first row $r$ of $U$. The remaining two columns have Gram matrix $I_2-r^*r$. Since $UU^*=I_3-uu^*$ gives $\|r\|^2=1-\alpha^2$, the two singular values are $1,\alpha$. Removing the outer pair also deletes the first column. The surviving column has squared norm $1-|U_{1,2}|^2$, so the three-site complement has sign eigenvalues $0,\pm t$ with

$$
t^2=1-\frac{(1-q)^2}{4}
    =\left(\frac{1+q}{2}\right)^2+\alpha^2<1 .
$$

Reflection gives the same spectra at the right end. Converting a sign eigenvalue $\lambda$ to occupation $(1-\lambda)/2$ in (3) gives the respective lower bounds $2h((1+\alpha)/2)-\log2$ and $2h((1+t)/2)$. The first is at least $\log(9/8)$ since $h(p)\ge-\log(p^2+(1-p)^2)$ and $\alpha^2<1/3$. The second is strictly positive for each fixed $\rho>0$. We may take

$$
g_\rho=\min\{\log2,\ 2h((1+a_4)/2),\ \log(9/8),\ 2h((1+t)/2)\}>0 .
$$

O.2.8 bounds the increment for any split component above by $\log2$. Rotation changes the entropy in absolute value by at most $48\epsilon_k$, with summable errors. The terminal grid has at most forty sites. After the clipped isometric embedding, the sign cross block at the lowest retained level differs from the physical one by $O_\rho(1)$ in trace norm. Lipschitz continuity of the entropy function bounds the absolute entropy difference by $O_\rho(1)$. Sum over $k_0\le k\le K-2$ and absorb the fixed number of remaining address steps into the constant to obtain (2). The window's choice of $K$ works because $n\asymp\Lambda^K$ and the actual bonds on both sides contain the three-tile buffer. [@rem-ch39-p2e-tribonacci-maximal-entropy-coefficient]

**Addresses of coefficient zero.** The detached attachment indices in $R(A),R(B),R(C)$ are respectively $\{2,4,8,10\}$, $\{2,4,6,8\}$ and $\{2,4\}$. Each is an even index of type $A$. Let $I$ indicate a step choosing a surviving bond. For any stationary address measure $\mu$, join its long words to a physical whole tile with a two-edge bridge and average (2). The finite-window approximation above holds uniformly on the realizations, and the bridge adds only two steps. This gives

$$
\frac{g_\rho}{\log\Lambda}\int I\,d\mu
\ \le\ e_\rho(\mu)\ \le\
\frac{\log2}{\log\Lambda}\int I\,d\mu .
$$

Thus the coefficient vanishes exactly when almost every path chooses a detached bond at every step. Each step of such a two-sided path starts from the $A$ reached in the preceding step and preserves the first-site parity. Its support lies in the two parity copies of the full shift on $2,4,8,10$. The maximum entropy rate at coefficient zero is $\log4$, attained by independent uniform choices of these four indices.

**Counting sparse surviving steps.** Four detached indices of an $A$ tile have zero entropy cost and return to $A$. The middle index $6$ also returns to $A$ and has cost $d=d_4$ at every incoming state. Diluting this one additional choice among the four zero-cost choices accounts for the factor $4$ inside the logarithm of the finite-window estimate below.

A detachment sends both boundary responses into $[0,A_0]$ pointwise, where $q=(1+2\rho^2)^{-1/2}$ and $A_0=(1-q^2)/2$. Indeed each side reads either a whole component with response zero or the map $z\mapsto A_0 z$ in the endpoint table of O.2.7.1. The next surviving step other than index $6$ then costs at least $d+\gamma$ for some $\gamma=\gamma_\rho>0$. A kernel-free singleton costs $\log2$. For a singleton of $BAAB$, the slice formula of O.2.7.1 gives a lower bound $(1-2A_0^2)\log2\ge7\log2/9$, while $d<2h(1/16)\le(1+4\log2)/8<7\log2/9$. For an outer pair the lower bound is $2h((1-\sqrt{a^2+A_0^2})/2)$ with $a=(1+q)/2$. It strictly exceeds $d$ because, with $a_4=2/\sqrt{4+\rho^2}$,

$$
 4(1+7q^2)(a_4^2-a^2-A_0^2)
 =(1-q)(15q^2-4q-2+q^3+7q^4+7q^5)>0 .
$$

Here $q>1/\sqrt3$, and $15q^2-4q-2$ is already positive at $1/\sqrt3$ and increases. Independently of the incoming state every surviving step costs at least $g=g_\rho>0$ by the split-component estimate. The full unrotated score on a depth-$(K-1)$ root differs from the actual entropy by $O_\rho(1)$ by the [physical comparison in O.2.7.2](ch39-s05-s08-s07-s02-midpoint-clt.md). A bounded number of these roots covers the window, which also contains a whole root.

Weight a step of cost $r$ by $e^{-Hr}$ and put $w=e^{-Hd}$. After a detachment, take the next $\ell$ surviving steps and the detachment that ends the block. For a length-generating variable $\lambda^{-1}$ near $1/4$, the blocks using only index $6$ before the detachment have total weight $4/(\lambda-w)$. With $\ell=1$ any other choice costs at least $d+\gamma$. With $\ell\ge2$ the cost is at least $d+(\ell-1)g$. There are at most $4\cdot13^\ell$ choices, so all other blocks together weigh $O_\rho(w^{1+\zeta})$, where $\zeta=\min(1,g/d,\gamma/d)>0$. These are bounds conditional on every incoming state. At $\lambda=4+w+C_\rho w^{1+\zeta}$ the sum is at most one for sufficiently large $C_\rho,H$. The initial and final runs have bounded generating sums by the unconditional cost $g$ per surviving step. Splitting by the number of complete blocks, at most $K$, bounds the total weight of length-$K+O(1)$ words by $C_\rho(K+1)\lambda^{K+O(1)}$. Words with no detachment are covered by one end run.

For the number $L_s(M,B)$ of actual half-lengths with entropy below $B$, this gives $\log L_s(M,B)\le K\log\lambda+H(B+C_\rho)+O_\rho(\log K)$. The same bound includes equality at $B$. Take $w=4B/(dK)$ and choose the upper limit $\varepsilon_\rho$ on $B/K$ small enough for the block estimate. Then $H=d^{-1}\log(dK/(4B))$ and $K\log\lambda=K\log4+B/d+O_\rho(B(B/K)^\zeta)$.

For the reverse inequality, enter $A$ through a fixed two-step bridge in the whole root. At the remaining $k=K-O(1)$ steps, choose $j=\lfloor(B-C'_\rho)/d\rfloor$ positions for the middle index $6$ and one of the four detached indices everywhere else. Take $C'_\rho$ larger than the physical comparison and bridge costs, and $B_0$ large enough for $j\ge1$. All $\binom kj4^{k-j}$ distinct half-lengths have entropy strictly below $B$. For $j\le k/2$, Stirling's formula gives $\log\binom kj=j[\log(k/j)+1]+O(j^2/k+\log(j+1))$. Replacing $j$ by $B/d$ and $k$ by $K$ costs $O_\rho(\log K)$ in the main term. This gives the claimed finite-window estimate. For the relative threshold $\tau\log n$, squeeze between $B=\tau\log M$ and $B=\tau\log M+\tau\log2$. Dividing by $\log M$ at fixed $\tau$ gives the stated expansion of $D_-$. At fixed large $B$, the lower and upper limits of $(\log L_s(M,B)-K\log4)/\log K$ both lie within $O_\rho(1)$ of $B/d$. The exact power for a specified physical threshold remains open.
:::

::: {.remark #rem-ch39-p2e-tribonacci-upper-edge-tail title="Counting Addresses near Maximal Midpoint Entropy"}
**Manual derivation.** Use the coefficient $b_*=\log2/\log\Lambda$, physical midpoint entropy $E_s(n)$ and upper counting exponent $D_+$ of this section. For each fixed $0<\rho<1$, as $\tau\downarrow0$,

$$
D_+(b_*-\tau)=\frac{2\tau}{\Delta}\left[\log\!\left(\frac{\Delta}{\tau\log\Lambda}\right)+1\right]+O_\rho(\tau^{1+\zeta}),
\qquad \Delta=2\bigl[\log2-h_{\rm bin}((1-\alpha)/2)\bigr],
\quad\alpha=\frac{\rho}{\sqrt{1+2\rho^2}}.
$$

Here $h_{\rm bin}$ is binary entropy in natural units and $\zeta=\zeta_\rho>0$ is specified below. The length limit at each fixed threshold is uniform in the start and precedes $\tau\downarrow0$. The stationary measures attaining $e_\rho=b_*$ are exactly the mixtures of the two periodic orbit measures identified below. Each has entropy rate zero. Put $U=\log M$ and let $S_s(M,H)$ count the integer half-lengths $M\le n<2M$ with $E_s(n)>b_*\log n-H$. For fixed $0<\rho<1$ there exist $H_0,\varepsilon_\rho>0$ such that for all sufficiently large $M$ and all $H_0\le H\le\varepsilon_\rho U$,

$$
\log S_s(M,H)=\frac{2H}{\Delta}\left[\log\!\left(\frac{\Delta U}{H\log\Lambda}\right)+1\right]
       +O_\rho\!\left(H(H/U)^\zeta+\log U\right).
$$

The error is uniform in the start and the tolerance. The same bounds hold with equality included. At each fixed nonnegative tolerance the count grows at most polylogarithmically in $M$.

**Entropy loss per marked step.** Use the buffer, component sign $D_k^{\rm model}$, normalized kernel embedding $B_k$, and coarse pure sign $\Sigma_{k+1}$ of O.2.8. The unrotated fine sign is $X_k=D_k^{\rm model}+B_k\Sigma_{k+1}B_k^*$. The physical entropy differs from the bottom model entropy by $O_\rho(1)$ in absolute value, by the trace-norm comparison of their sign cross blocks. For a singular value $z$ of such a block the entropy contribution is $\varphi(z)=h_{\rm bin}((1-\sqrt{1-z^2})/2)$ with $|\varphi'(z)|\le1$, as proved in O.2.8. The rotated and unrotated fine entropies differ by at most $48\epsilon_k$, with $\sum_k\epsilon_k<\infty$. Omitting fixed end levels costs a constant. Indices start at zero. In each $R(X)$ mark every child bond of type $A$. For $X=B,C$ also mark the two outer $B$ children at indices $1,|R(X)|-2$. Write $V(w)$ for the number of marks in a $K$-step address $w$. For some $\Delta_\rho>0$,

$$
E_s(n)\le K\log2-\Delta_\rho V(w)+O_\rho(1),
\qquad K=\lfloor\log_\Lambda((M-1)/16)\rfloor .
$$

First consider the $A$ bonds. After both attachments of every $C$ dimer are removed, the paths left between consecutive dimers are $B,BAB,BAAB$. A detached $A$ cuts between whole components and gives zero entropy increment. Every remaining $A$ is the middle bond of $BAB$ or one of the two middle bonds of $BAAB$. The side choice in O.2.8 adds an outer two-site slice of entropy at most $2h_{\rm bin}(3/28)<\log2$, where $h_{\rm bin}(x)=-x\log x-(1-x)\log(1-x)$. If an isolated $B$ or $C$ dimer is cut through its bond, each side receives a site of entropy $\log2$. The dimer has no kernel and has zero covariance with every other component, so the unrotated entropy increment is exactly $\log2$. The two end components of the buffer remain whole. [@rem-ch39-p2e-tribonacci-maximal-entropy-coefficient]

The outer $B$ bonds of each image are end bonds of a $BAAB$ component whose middle seed is an endpoint of the image. Write $r$ for the image length and $p,p+r$ for its endpoint sites. For cut index $1$, take the right side. The added singleton is $x=p+2$ and the middle seed of the split $BAAB$ is $g=p$. For cut index $r-2$, take the left side, with $x=p+r-2$ and $g=p+r$. In both orientations the whole components on the chosen side contain the opposite seed $g'$ of the parent image, respectively $p+r,p$. The five-site kernel column is $q=(1+2\rho^2)^{-1/2}$ at $g$ and $\alpha=\rho q$ at offsets $\pm2$. The covariance entry between $x$ and the whole kernel vector $B_ke_{g'}$ in $(I-X_k)/2$ is therefore $-\alpha(\Sigma_{k+1})_{g,g'}/2$. Here $g,g'$ index adjacent coarse seeds and the coarse matrix entry crosses the bond corresponding to the entire parent image.

If the parent is $C$, its coarse component sign entry has magnitude one. If it is $B$, the parent bond belongs to a single dimer or is an outer bond of $BAB$ or $BAAB$. The respective magnitudes from the O.2.8 polar blocks are $1,\,2/\sqrt{4+\rho^2},\,(1+q)/2$, all greater than $11/14$. The two endpoints belong to the same coarse component. The compression of the next kernel term to that component vanishes since it has at most one kernel seed and the next coarse sign has zero seed diagonal. Rotating $X_{k+1}$ to $\Sigma_{k+1}$ changes each entry by at most $2\epsilon_{k+1}$. Thus $|(\Sigma_{k+1})_{g,g'}|\ge1/2$ above a sufficiently large fixed starting level. The coarse parent neighborhood stays inside the three-tile buffer, and only boundedly many top levels lack this comparison.

Let $C_0$ be the occupancy compression to the added singleton and the whole components on its side, and $C_{\rm diag}$ its block diagonal part for that split. The function $h_{\rm bin}(u)+2u^2$ is concave on $[0,1]$ because $h_{\rm bin}''(u)=-1/[u(1-u)]\le-4$. Apply scalar Jensen in eigenbases of the two diagonal blocks and sum to obtain

$$
\operatorname{Tr}h_{\rm bin}(C_{\rm diag})-\operatorname{Tr}h_{\rm bin}(C_0)
 \ge 2\bigl(\operatorname{Tr}C_0^2-\operatorname{Tr}C_{\rm diag}^2\bigr)
 =4\|(C_0)_{x,\mathrm{whole}}\|_2^2\ge\alpha^2/4 .
$$

The two diagonal blocks have entropies $\log2$ and the coarse cut entropy. Thus the marked outer $B$ steps add at most $\log2-\alpha^2/4$. Every other cut satisfies the $\log2$ increment bound in O.2.8, proving the claimed bound with $\Delta_\rho=\min\{\log2-2h_{\rm bin}(3/28),\alpha^2/4\}>0$.

**Maximizing stationary measures.** For a stationary measure $\mu$ attaining $b_*$, average the wordwise deficit inequality under $\mu$ and divide by $K\log\Lambda$. This gives $\mu\{\text{marked edge}\}=0$. Every word can first be realized through the two-edge bridge from a whole physical tile, using the uniform finite-window approximation of this section, with only boundedly many extra marks. No unmarked edge enters $A$, so stationarity gives $A$ zero mass. Among $B,C$ the unmarked transitions are $B\to B,B\to C,C\to C$. Balance of stationary flow gives $B\to C$ zero mass. Each remaining loop has one index, the central $5$ in $R(B)$ or the central $3$ in $R(C)$. Each flips parity and hence gives one period-two orbit. The $C$ orbit splits an isolated dimer at every step. On the $B$ orbit, index $5$ lies between $C$ indices $3,7$, whose attachment deletions leave exactly one $B$ bond. This orbit also gains $\log2$ per level with bounded total rotation error. Both attain $b_*$, proving the classification.

**The step following an isolated dimer.** Read the address from coarse to fine. Call child indices $3,5,7$ of parent $B$ and index $3$ of parent $C$ regular. All other steps are irregular. A regular step splits an isolated dimer and adds exactly $\log2$ before rotation. Suppose an irregular step at fine level $k$ follows a regular step at $k+1$. Let $g,g'$ be the two seeds of that coarser dimer. They form an isolated signed exchange in $X_{k+1}$. In $\Sigma_{k+1}$ the exact exchange acts on $E_{k+1}e_g,E_{k+1}e_{g'}$. Each vector has the parity of its seed, and the planes for the two seeds are orthogonal. Rotate them back within these planes to $e_g,e_{g'}$ by an orthogonal $J$ with $\operatorname{rank}(J-I)\le4$ and $\|J-I\|\le\epsilon_{k+1}$. Thus $\|J\Sigma_{k+1}J^*-\Sigma_{k+1}\|_1\le8\epsilon_{k+1}$. Lifting this difference into $X_k$ by $B_k$ costs at most the same trace norm. The entropy Lipschitz bound on the sign cross block shows that correcting the coarse sign changes the **increment** by at most $16\epsilon_{k+1}$, accounting for the coarse and fine entropies. The fine rotation independently costs at most $48\epsilon_k$. These errors are summable even for a nonlocal remaining coarse sign.

The parent is now $B$ or $C$. Its $A$ attachments at indices $2,4,6,8$ for $B$, or $2,4$ for $C$, are detached and add zero. The outer $B$ indices are $1,r-2$ and the extreme $A$ indices are $0,r-1$ for parent length $r$. These exhaust the irregular indices. Choose the right side for a cut near the left endpoint and the left side near the right endpoint. The split $BAAB$ has middle seed $g$, while the opposite parent endpoint $g'$ belongs to a whole kernel component on the chosen side. In the corrected coarse sign $g$ pairs exactly with $g'$. The conditional increment is therefore the joint entropy of the added slice and $B_ke_{g'}$, less $\log2$ for this kernel mode. For an outer $B$ the singleton has sign coupling of magnitude $\alpha$ to that mode. Its increment is exactly $2h_{\rm bin}((1-\alpha)/2)-\log2=\log2-\Delta$.

At an extreme $A$ the slice is an outer pair. Its three-dimensional sign compression with $B_ke_{g'}$ has bond magnitudes $a_5=(1+q)/2$ and $\alpha$, with the remaining coupling zero. Its increment is $2h_{\rm bin}((1-t)/2)$ where $t^2=a_5^2+\alpha^2=1-(1-q)^2/4$. This is smaller than the singleton increment. Indeed $q>1/\sqrt3$ gives $t>31/32$, so $2h_{\rm bin}((1-t)/2)\le(1+\log64)/32<(\log2)/3$. Meanwhile $\log2-h_{\rm bin}((1-x)/2)=\sum_{j\ge1}x^{2j}/[2j(2j-1)]\le x^2\log2$ and $\alpha^2<1/3$, so the singleton increment is at least $(\log2)/3$. Thus an irregular step immediately following a regular step loses at least $\Delta$, up to the summable two-level errors above.

**The cost of a run.** In a $K$-edge word, separate the regular steps from the maximal runs of irregular ones. For a run of length $\ell$ between two regular steps, let $v$ count marked edges after its first edge, and set $I=1$ if the first child is $A$, zero otherwise. An unmarked irregular edge has source $A$ and can be assigned to the preceding marked edge that entered $A$. Consequently $\ell-1\le2v+I$. At the first edge the calculation above gives deficit $\Delta$ for an outer $B$, and at least $\Delta+\eta$ for an $A$, with some $\eta=\eta_\rho>0$. This follows from the strict slice comparison for an extreme $A$ and from the full deficit $\log2$ for a detached $A$. Each of the $v$ later marks costs at least $g=\Delta_\rho$. With $\kappa=\min(g/2,\eta)$ the run costs at least $\Delta+\kappa(\ell-1)$. A leading or trailing run, or a word that consists of a single irregular run, costs at least $g(\ell-1)_+/2$ by counting marks. For an empty end run use cost zero. These lower costs can be added. Each level contributes its own deficit once, the correction from the preceding level at most once, and the omitted end levels affect a bounded number of edges. Thus the sum of the stated costs is at most $b_*\log n-E_s(n)+O_\rho(1)$, uniformly over the physical realizations.

**Counting by the deficit.** Weight each run by $e^{-t c}$ for its stated lower cost $c$, and each regular edge by one. Put $w=e^{-t\Delta}$. An internal run starts and ends at $B$ or $C$. At length one its only possibilities are the two outer $B$ indices from either parent. Together with the single regular edges these give the displayed part of the matrix of weights, with source and target ordered as $B,C$,

$$
N(t)=\begin{pmatrix}1+2w&2\\ 2w&1\end{pmatrix}
       +O_\rho(w e^{-t\kappa})\qquad(t\ge t_0).
$$

There are at most $13^\ell$ indexed runs at length $\ell$, giving the entrywise remainder by a geometric sum for $t_0$ large. The sums over both end runs are bounded uniformly for $t\ge t_0$ by the same argument with their end cost. For $u=(1,\sqrt w)^{\mathsf T}$ the matrix satisfies $N(t)u\le[1+2\sqrt w+O_\rho(w+\sqrt w\,e^{-t\kappa})]u$ entrywise, and $\boldsymbol1\le w^{-1/2}u$. Use a matrix factor for each single regular edge or whole internal run. Summing all products with at most $K$ factors gives an upper bound even when lengths or adjacencies are incompatible. The multiplicative cost outside the matrix power is at most $O_\rho((K+1)w^{-1/2})$, including the bounded number of physical root tiles and the words with no regular step.

Any midpoint at or above $b_*\log n-H$ thus has weight at least $e^{-t(H+C_\rho)}$. Take $t=(2/\Delta)\log(\Delta K/H)$, choosing $\varepsilon_\rho$ small enough that $t\ge t_0$. Then $K\sqrt w=H/\Delta$, $t=O_\rho(\log K)$ and $\zeta=\min(1,2\kappa/\Delta)>0$. Taking logarithms gives

$$
\log S_s(M,H)\le \frac{2H}{\Delta}\left[\log(\Delta K/H)+1\right]
       +O_\rho\!\left(H(H/K)^\zeta+\log K\right).
$$

In particular at any smaller fixed tolerance, including equality, monotonicity gives a polylogarithmic upper bound from the one at $H_0+1$.

**Witnesses with alternating switches.** In a whole tile use two edges to reach $B$. In the remaining $k=K-2$ steps select any $b=2a+1$ positions. Starting at $B$, alternate $B\to C$ of index $3$ or $7$ with $C\to B$ of index $1$ or $5$. At all other positions take the current central loop. Each $B\to C$ is regular. Even when the switches are adjacent, every return to $B$ follows either this regular switch or the regular $C$ loop. Thus just the $a$ returns lose $\Delta$ each up to summable errors. The $2^b\binom kb$ distinct midpoints have $b_*\log n-E_s(n)\le a\Delta+C'_\rho$ with one uniform constant.

Take $a=\lfloor(H-C'_\rho-1)/\Delta\rfloor$. Increasing $H_0$ and shrinking $\varepsilon_\rho$ gives $1\le b\le k/2$ and every witness lies strictly above threshold. Stirling's formula for $b!$ and $\sum_{i<b}\log(1-i/k)=O(b^2/k)$ give $\log(2^b\binom kb)=b[\log(2k/b)+1]+O(b^2/k+\log(b+1))$. Substituting $b=2H/\Delta+O_\rho(1)$ costs $O_\rho(\log K)$ in the main term. With $K=U/\log\Lambda+O(1)$ this gives the matching lower estimate. At any fixed $a\ge0$ the construction gives at least a constant times $(\log M)^{2a+1}$ witnesses at tolerance $a\Delta+C'_\rho+1$, including one freely located switch for $a=0$.

The tolerance at relative threshold $(b_*-\tau)\log n$ lies between $\tau U$ and $\tau(U+\log2)$. Applying the finite-window bounds at both values, dividing by $U$ and taking the fixed-$\tau$ length limit gives the stated expansion of $D_+$. For $\tau\to0$ with $\tau U\to\infty$ the leading term of the log count is $(2/\Delta)\tau U\log(1/\tau)$, also uniformly in the start. For fixed large $H$ the upper and lower limits of $\log S_s(M,H)/\log U$ lie within $O_\rho(1)$ of $2H/\Delta$. The optimal power at a specified finite tolerance remains open. [@rem-ch39-p2e-tribonacci-midpoint-tail-exponents]
:::

::: {.remark #rem-ch39-p2e-tribonacci-strong-modulation-coefficient title="The Typical Midpoint Entropy Coefficient at Strong Modulation"}
**Manual derivation.** First take the length limit for the actual open chain at fixed $0<\rho<1$, defining the address functional $e_\rho(\mu)$ and typical coefficient $c(\rho)$ of this section. Then take $\rho\downarrow0$. Write $F(\mu)$ for the stationary probability that the **child bond** of an address step is $B$ or $C$, $b_*=\log2/\log\Lambda$, and $P_*=1-1/(v\cdot w)$, $v\cdot w=2-\beta^{-1}+\beta^{-3}$. Then

$$
-C\rho^2\le e_\rho(\mu)-b_*F(\mu)\le C\rho^2\log(1/\rho),\qquad
\lim_{\rho\downarrow0}
\frac{c(\rho)-b_*P_*}{\rho^2\log(1/\rho)}
=\frac{\tfrac14+2(\Lambda-\beta)/(\Lambda-1)}
       {\Lambda(v\cdot w)\log\Lambda}.
$$

The bounds hold uniformly over stationary measures for all sufficiently small positive $\rho$. The limit gives the first correction for the actual open chains after taking their length limit. [@rem-ch39-p2e-tribonacci-midpoint-tail-exponents] [@rem-ch39-p2e-tribonacci-typical-entropy-coefficient]

Let $h$ denote binary entropy, use $q,\alpha,a_4$ from the low-entropy endpoint calculation, and set $a_5=(1+q)/2$. Detached $A$ bonds cost zero, whereas splitting a dimer or an outer $B$ bond of $BAB$ contributes $\log2$. The middle $A$ bond of $BAB$ contributes $H_4=2h((1-a_4)/2)$. For the five-site component $BAAB$, the conditional lower bounds from that calculation and the marginal entropy of each slice give [@rem-ch39-p2e-tribonacci-midpoint-low-endpoint]

$$
\begin{aligned}
2h((1-\alpha)/2)-\log2
 &\le \Delta S_{B,\;BAAB}\le\log2,\\
2h((1-\sqrt{a_5^2+\alpha^2})/2)
 &\le \Delta S_{A,\;BAAB}\le 2h((1-a_5)/2).
\end{aligned}
$$

The physical finite-chain entropy differs from the bottom model entropy by $O_\rho(1)$. The rotation errors in entropy are absolutely summable. For a $K$-step address sum the increments and divide by $K\log\Lambda$, so these errors vanish at each fixed $\rho$. The two-edge realization and the uniform finite-window approximation of this section allow the resulting wordwise bounds to be averaged under any stationary measure. The deficit at an outer $B$ is at most $2[\log2-h((1-\alpha)/2)]=\alpha^2+O(\alpha^4)$. All $A$ increments are nonnegative and at most the larger of $H_4$ and $2h((1-a_5)/2)$. Both are $O(\rho^2\log(1/\rho))$ by $1-a_i=O(\rho^2)$ and $h(t)=t\log(1/t)+O(t)$. This proves the uniform bounds.

**Conditional entropy of the five-site slice.** The two internal $A$ bonds of a $BAAB$ are the last and first bonds of the neighboring parent images. Let $g$ be the middle coarse seed and again choose the side omitting it. Write $W$ for the kernel coordinates of the whole components on this side, omitting their pure local modes from the conditional entropy. Compress the coarse sign $\Sigma$ to $W$, giving $S$, and put $r=P_W\Sigma e_g$. The sign entry between the two added sites has magnitude $a_5=(1+q)/2$. Only the outermost site has kernel amplitude $\alpha$. Thus their local coupling is $\pm a_5$, and their coupling rows to $W$ are $\alpha r^*$ and zero. The vector $r$ has a single parity and $S$ reverses parity.

Let $J$ be the sign compression after the two sites are added. The Schur complement and chirality give, for $t>1$,

$$
\frac{\det(tI-J)}{t^2\det(tI-S)}
=1-\frac{a_5^2+\alpha^2 L(t)}{t^2},
\qquad L(t)=t^2\langle r,(t^2I-S^2)^{-1}r\rangle .
$$

Indeed $\langle r,(tI-S)^{-1}r\rangle=t\langle r,(t^2I-S^2)^{-1}r\rangle$. Since $\Sigma^2=I$, we have $rr^*\le I-S^2$, hence $r=(I-S^2)^{1/2}u$ with $\|u\|\le1$ by inversion on the support. Spectral decomposition yields $\|r\|^2\le L(t)\le\min\{1,t^2\|r\|^2/(t^2-1)\}$. Pair the nonzero eigenvalues of each of $S,J$ as $\pm x$ and use $\int_1^\infty\log(1-x^2/t^2)\,dt=2h((1-x)/2)-2\log2$. Differentiate in $x$ and use $x=0$ to obtain the identity, taking the limit at $x=1$. The exact unrotated increment is therefore

$$
\Delta=2\log2+\int_1^\infty
  \log\left(1-\frac{a_5^2+\alpha^2 L(t)}{t^2}\right)\,dt .
$$

Put $H_5=2h((1-a_5)/2)=\rho^2\log(1/\rho)+O(\rho^2)$ and fix $C_0$. If $1-\|r\|^2\le C_0\rho^2$, use $L(t)\ge\|r\|^2$ and $1-a_5^2-\alpha^2=(1-q)^2/4=O(\rho^4)$ to obtain $0\le\Delta\le O_{C_0}(\rho^4\log(1/\rho))$. If $\|r\|^2\le C_0\rho^2$, then $\Delta=H_5+O_{C_0}(\rho^2)$. For the latter estimate subtract the actual integral from the integral at $L=0$. Put $x=t-1$. On $0<x<D\rho^2$ the integrand difference is at most $\log(1+\alpha^2/(t^2-1))$, whose integral is $O_D(\rho^2)$ since $\int_0^D\log(1+1/u)\,du$ is finite. On $D\rho^2\le x\le1$, the bound $L(t)\le t^2 C_0\rho^2/(t^2-1)$ makes the relative change $\alpha^2 L(t)/(t^2-a_5^2)$ at most $O_{C_0}(\rho^4/x^2)$. Choose $D$ large enough that this is at most $1/2$. Integration again costs $O_{C_0}(\rho^2)$. For $t\ge2$ the integrand difference is $O_{C_0}(\rho^4/t^2)$. Both estimates are independent of the size of $W$.

**Locating the paired site.** At any single level the component model has a simple continuous limit in $\rho$. Each $B,C$ bond pairs its endpoints. These are exactly the odd-indexed bonds inside each complete $R(X)$, covering all interior sites. The middle seed of each $BAAB$ and the buffer endpoints pass to the next level, with the kernel embedding at the same physical coordinate. For finite-depth tracking the direct sum of component signs differs in norm by $O(\rho)$ from this signed pairing, zero on unpaired sites. In $C,B,BAB,BAAB$ and the end blocks, the $B,C$ hoppings are one, the other hoppings are $\rho$ or $\sqrt2\rho$, and the nonzero singular values stay bounded away from zero. The kernel columns given by $q=1+O(\rho^2)$ and $\alpha=O(\rho)$ have disjoint supports, so the embedding differs in operator norm by $O(\rho)$ from coordinate inclusion.

Suppose the current step cuts the first $A$ bond of a parent image. The two added sites lie on its inward side, $g$ is its left endpoint, and the chosen coarse side $W$ lies to its right. The last $A$ bond gives the reflected case. For a parent of type $B,C$, the coarse bond pairs $g$ directly with the opposite parent endpoint in $W$. For parent type $A$, read its index in the grandparent image. Unless it is the first child, its immediately preceding bond is $B$ or $C$ and pairs $g$ to the left, outside $W$. For the first child, $g$ is the same left endpoint of the grandparent image. Continue from its type with the same orientation. At the right endpoint use the last child, with the same inward and outward alternatives. If the pairing is resolved within $R$ levels, $\Sigma e_g$ differs by $O_R(\rho)$ from the corresponding signed unit coordinate. Indeed, replace each component sign and kernel embedding on these levels by the indicated limits, keeping the remaining top sign as an arbitrary contraction. Telescoping isometric conjugations bounds the accumulated error by $O_R(\rho)+O(\sum_j\epsilon_j)$, and a resolved row is independent of the remaining top sign. At each fixed $\rho,R$ discard a fixed bottom segment so the rotation sum is below $\rho$, and at most $R+O(1)$ incomplete top levels. Both have zero cost in the length-limit average. Hence a pairing inside $W$ gives $1-\|r\|^2=O_R(\rho^2)$ and one outside gives $\|r\|^2=O_R(\rho^2)$.

**Stationary frequencies.** The O.2.7 law $\Pi$ is independent of $\rho$. Summing over the two parities gives type masses $v_Xw_X/(v\cdot w)$ with $v=(1,\beta^{-1},\beta^{-2})$ and $w=(1,\beta-1,\beta^{-1})^{\mathsf T}$, so $v\cdot w=2-\beta^{-1}+\beta^{-3}$ and $F(\Pi)=P_*$. Given child type $X$, the reverse probability for parent $Y$ and a specified indexed edge is $v_Y/(\Lambda v_X)$, by dividing its stationary edge flow by the child mass. Conditional on the current parent type the ancestor path and the next child choice are independent. Let $H_A$ be the probability that the coarse endpoint pairs outside the chosen side given a first $A$ bond in a parent of type $A$. On one backward step there is one first-child edge per possible parent. Their total probability is $(1+\beta^{-1}+\beta^{-2})/\Lambda=\beta/\Lambda$. All other edges resolve the pairing outside. A first-child edge with new parent $A$ has probability $1/\Lambda$ and continues the check. The other two new parent types resolve inside. Hence $H_A=1-\beta/\Lambda+H_A/\Lambda$. Solving gives $H_A=(\Lambda-\beta)/(\Lambda-1)$, also the value for last-child edges by reflection. Failure to resolve within $R$ levels has probability $O(\Lambda^{-R})$.

The two extreme $A$ indices in $R(A)$ each have stationary probability $p=1/[\Lambda(v\cdot w)]$. The middle $A$ at index $6$ has the same probability and contributes exactly $H_4=(\rho^2/4)\log(1/\rho)+O(\rho^2)$ since $(1-a_4)/2=\rho^2/16+O(\rho^4)$. All other $A$ bonds are detached attachments or the extreme bonds already considered for the other parent types. At each fixed $R$, take stationary typical paths or average long words under $\Pi$, using the two-step physical realization and the uniform finite-window formula of this section. In the length limit the resolved endpoints contribute their conditional entropies, the total $B,C$ deficit is $O(\rho^2)$, and the unresolved contribution lies between zero and its frequency times $H_5$. Divide by $u=\rho^2\log(1/\rho)$ and let $\rho\downarrow0$. The unresolved part then costs at most $O(\Lambda^{-R})$. Finally let $R\to\infty$, giving the stated exact coefficient. [@rem-ch39-p2e-tribonacci-maximal-entropy-coefficient] [@rem-ch39-p2e-tribonacci-midpoint-tail-exponents]

:::
