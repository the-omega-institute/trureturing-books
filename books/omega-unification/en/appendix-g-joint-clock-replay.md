# G.7.2 One fixed program for both orthogonal clocks {#sec-ou-joint-clock-replay}

The same zero phase prepares a one-update record and a paired record. Fix an integer starting ray and choose only its scale in each execution. Simultaneous replay depends on which returns survive pairing. In the rare-return limit $nr\to\lambda>0$, with return probability $r$, $n$ decisions, and $p\ge2$ denominator primes, the uniform-phase optimum is the Poisson cumulative probability of mean $2\lambda$ through $p-1$. With only a circular discrepancy bound, the sharp condition for the same limit is $D=o(r^p)$.

## The two records and the common program

Fix a nonzero primitive integer quaternion $X$, a horizon $m\ge2$, and $0<r<1$. In the [one-zero axis model](ch15-s05-s01-one-zero-gate-and-seed.md#ou-one-zero-native-axis-ticks), a single phase first selects a distinct ordered axis pair in lexicographic order, using six equal intervals. Each further split puts a return to the axis two positions back in the initial fraction $r$ and a switch to the third axis in the remaining fraction $s=1-r$. Use half-open intervals, including for laws with atoms.

Compare $(A_1,\ldots,A_m)$ and $(C_1,\ldots,C_m)$, where $C_j=A_{2j-1}\oplus A_{2j}$ in the Klein four-group of projective coordinate units. Each record describes the chronological list of increments from $[X]$. A direct replay program is a finite ordered list of rational scalar multiples of left multiplication by a signed coordinate unit. It fires the first rule with integral output. It uses one firing per observed increment, with every projective endpoint read. Its input is $cX$ for a positive integer $c$. Joint success means that one fixed list can reproduce both records from the given phase. The two executions may use different integer scales. The list is fixed across phases, horizons and the two executions. Requiring the same scale would give immediate failure, since $C_1$ is the third axis of the initial pair and differs from $A_1$.

Count the denominator primes using the reduced positive rational scalar of each rule, with the axis sign separate. Write $R_{\rm joint}$ for joint success probability. A circular discrepancy bound $D$ means that the mass of each half-open circular interval differs from its length by at most $D$.

## Joint replay at critical discrepancy

::: {.theorem #thm-ou-joint-clock-critical title="Joint replay under critical phase discrepancy" status="written-proof" proof="pf-ou-joint-clock-critical" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 1" request="https://github.com/the-omega-institute/trureturing-requests/issues/4832"}

Put $n=m-2$, $p\ge2$, $k=p-1$. Assume $r\to0$, $nr\to\lambda\in(0,\infty)$ and $D/r^k\to\rho\in[0,\infty)$. The sharp lower guarantee is

$$
J_k(\lambda,\rho)=
e^{-2\lambda}\sum_{j=0}^{k-1}\frac{(2\lambda)^j}{j!}
+\frac{(2\lambda)^k}{k!}(e^{-2\lambda}-6\rho)_+ .
$$

There is one list of $11p-8$ rules attaining $\liminf R_{\rm joint}\ge J_k$ for every sequence of admissible phase laws. There is one sequence of absolutely continuous phase laws of discrepancy at most $D$ for which each fixed list with $p$ denominator primes has $\limsup R_{\rm joint}\le J_k$. The upper bound holds even if the two clocks use different fixed lists with the same denominator prime budget. Under uniform phase the optimal limit is $J_k(\lambda,0)$. At critical discrepancy the actual zero phase law receives the lower guarantee. Sharpness is over abstract phase laws.

:::

::: {.proof #pf-ou-joint-clock-critical}

Write the $L=2m-2=2n+2$ decisions after the first pair as blocks $(x_j,y_j)$ for $j=1,\ldots,m-1$, using $1$ for a return. Use the [two-block coupling](https://github.com/the-omega-institute/trureturing-experiments/blob/b3129a201144976bb4c7156e0ded26a6da74418a/experiments/ch39-omega-research/replay/native-axis-order/time-decimation.md). The coarse clock has a hold precisely when a transition block is $RR$. Its coarse triple has equal outer axes and a different middle axis for exactly the four decision words $SSSR,RSSS,SRSR,RSRS$, where $R$ is a return and $S$ is a switch. To see this, keep a triple $(a,b,c)$ of distinct axes, record its third coordinate at each block, and compose the transitions $(a,b,c)\mapsto(b,a,c)$ for $R$ and $(a,b,c)\mapsto(b,c,a)$ for $S$. For the four blocks $RR,RS,SR,SS$ the resulting states are $(a,b,c),(a,c,b),(c,b,a),(c,a,b)$. The third-coordinate comparison after two such transitions gives the listed four words. In particular if the two adjacent blocks have at most one return the coarse return is the logical OR $x_j\lor y_{j+1}$.

Call a decision word *good* if $y_1=x_{m-1}=0$, no block has two returns, and each adjacent pair of blocks has at most one return. On a good word the coarse initial pair is distinct, and the coarse return indicators are precisely $x_j\lor y_{j+1}$ for $j=1,\ldots,n$. The input position pairs used by these indicators are disjoint and use all positions except $y_1,x_{m-1}$. Thus the coarse count equals the total fine count on the $2m$ updates. The fine $m$-record uses just the first $n$ of the $L$ decisions and has at most that many returns.

There are $O(n^{j-1})$ bad decisions among words with exactly $j\ge1$ returns, with a constant depending only on $j$. At an omitted position there are at most $2\binom{L-1}{j-1}$ bad patterns. Otherwise some pair of return positions lies in the same or adjacent block. There are $O(L)$ such pairs, and each has at most $\binom{L-2}{j-2}$ completions, interpreted as zero for $j=1$. All zero-return words are good. Under uniform phase the union bound gives bad mass $O(r+mr^2)$. Equivariance under axis permutations implies that for any fixed decisions giving no holds, the coarse initial pair ranges over all six possibilities exactly once as the fine initial pair varies.

On a good word with at most $k$ total returns, both records are legal and have at most $k$ returns. Apply the [fixed $11p-8$-rule construction](https://github.com/the-omega-institute/trureturing-books/blob/96ffe4b5c9410cb18e576dc59ba21f4dbee83a5e/books/omega-unification/en/appendix-g-common-ray-replay.md#thm-ou-ray-rare-returns) separately to the two histories. An original word with $j$ returns occupies one interval of length $\ell_j=r^j s^{L-j}/6$. There are $6\binom Lj-O(n^{j-1})$ good intervals for $j\ge1$, and six for $j=0$. Each has mass at least $(\ell_j-D)_+$. Since $Lr\to2\lambda$, the discarded counts times $\ell_j$ are $O(n^{-1})$ for each fixed $j\ge1$. Also $\ell_j/r^j\to e^{-2\lambda}/6$ and $\binom Ljr^j\to(2\lambda)^j/j!$. For $j<k$ the discrepancy penalty vanishes after normalization by $r^j$. For $j=k$ it gives the positive-part term in $J_k$.

For the upper bound under uniform phase, repair the coarse initial pair in the cases $C_1=C_2$ by replacing its second axis with $A_1$, and prescribe the coarse return indicators $x_j\lor y_{j+1}$ for the repaired word. Conditional on any full sequence of decisions, the repair is equivariant and maps the uniform fine pair to a uniform distinct initial pair. Therefore the repaired initial pair is independent of the indicators, which are mutually independent Bernoulli variables of parameter $q=2r-r^2$. The repaired word agrees with the observed coarse word on all good inputs.

For a fixed list, the [direct replay count](https://github.com/the-omega-institute/trureturing-books/blob/96ffe4b5c9410cb18e576dc59ba21f4dbee83a5e/books/omega-unification/en/appendix-g-common-ray-replay.md#thm-ou-ray-direct-count) is $O(n^k)$. Each word of the repaired model with at least $k+1$ returns has uniform-phase mass at most $q^{k+1}/6$ for sufficiently small $r$. Joint success on good original words with more than $k$ total returns thus has mass $O(n^k q^{k+1})=o(1)$. The bad mass is $o(1)$ as well. This proves the upper bound by summing the uniform binomial mass through $k$ at rate $r$ and horizon $L$.

**A common adverse phase law.**

Enumerate all fixed lists with $p$ denominator primes. For list $i$, choose $B_i\ge1$ such that it replays at most $B_i n^k$ coarse words of length $m$ whose adjacent axes differ, for each $n\ge1$. Retain the first $b_n$ lists with $\sum_{i\le b_n} B_i\le n$, taking the largest such $b_n$. The union of their replayable coarse words with distinct neighbors has size at most $n^{k+1}$, and every fixed list is eventually included.

Partition the original intervals containing exactly $k$ returns by stopping at the $k$th return, including the initial ordered pair in the stopping prefix. These prefix intervals are disjoint. The unique descendant with exactly $k$ returns is their last descendant, with every continuation decision a switch. Call it the terminal interval of the prefix. Its length is $\ell_k$.

Consider a prefix whose terminal interval is good and whose number $t$ of remaining fine decisions satisfies

$$
t\ \ge\ 4\left\lceil(k+2)\log_2(n+1)\right\rceil+16.
$$

Let $j_0$ be the index of the block containing the last prefix return. Use optional single returns at positions $x_j$ for $j=j_0+2,j_0+4,\ldots$ with $j\le m-2$. All other continuation positions are switches. If the last prefix return is the first or second decision in its block, the number of full blocks following it is respectively $(t-1)/2$ or $t/2$. Omit the first and last of those full blocks, then take every other remaining block, giving at least $\lfloor t/4\rfloor-3$ optional positions. Each fill remains good. Choosing $x_j=1$ changes exactly the coarse return indicator $x_j\lor y_{j+1}$, so the fills give more than $n^{k+1}$ distinct coarse words with unequal neighbors. At least one lies outside the union of retained lists.

If the terminal interval's coarse word belongs to the union, move mass $\min(D,\ell_k)$ uniformly from it to one such outside descendant, which has positive length. Otherwise leave the prefix unchanged. Leave all short or bad terminal intervals unchanged. Each deposit precedes its removal because the terminal interval is last. The cumulative excess relative to uniform length lies in $[0,D]$, returning to zero at both ends of every modified prefix. Differences of cumulative excess bound the discrepancy by $D$, including intervals across the circle origin. The resulting law is nonnegative, normalized and absolutely continuous.

Fix one list, now eventually included. It receives zero deposited mass. Below $k$ returns the mass remains uniform. At exactly $k$, its joint success on the long good prefixes has mass at most $6\binom Lk(\ell_k-D)_+$. Short prefixes have their last return among the final $O(\log n)$ decisions, so there are $O(n^{k-1}\log n)$ of them, with uniform mass $o(1)$. Bad level-$k$ intervals have uniform mass $O(n^{-1})$. Above $k$ returns, joint success has at most its original uniform mass, which is $o(1)$ by the repaired coarse law and the bad-event estimate. This proves $\limsup R_{\rm joint}\le J_k$. The argument uses only the coarse program for the upper bound, even when its direct rules can produce coarse holds.

:::

## The resolution needed to transfer the uniform limit

::: {.theorem #thm-ou-joint-clock-resolution title="Sharp phase resolution for joint clock replay" status="written-proof" proof="pf-ou-joint-clock-resolution" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 2" request="https://github.com/the-omega-institute/trureturing-requests/issues/4833"}

Let $n=m-2$, $L=2m-2$, $k=p-1$ and $p\ge2$. Assume $r\to0$ and $nr\to\lambda\in(0,\infty)$. Put

$$
F_k=e^{-2\lambda}\sum_{j=0}^k\frac{(2\lambda)^j}{j!}.
$$

If $n^{k+1}D\to0$, every phase law with circular interval discrepancy at most $D$ gives limiting joint success probability $F_k$ for the fixed $11p-8$-rule list. For every fixed list with $p$ denominator primes, the corresponding upper limit is at most $F_k$. Conversely, if $n^{k+1}D$ does not tend to zero, there are absolutely continuous laws with discrepancy at most $D$ for which the same $11p-8$-rule list has $\limsup R_{\rm joint}>F_k$. The two runs may set their integer scales separately, under the common list and common ray. For the actual prime-2 sample, the established $D=O(1/\log T)$ makes $n^p=o(\log T)$ sufficient. The converse concerns the class of discrepancy-bounded laws.

:::

::: {.proof #pf-ou-joint-clock-resolution}

**The upper bound from stopped records.**

Use the two-decision table in the proof of Theorem 1. If the current ordered fine state is $(a,b,c)$ and the current coarse label is $c$, the blocks $RR,RS,SR,SS$ give next labels $c,b,a,b$, respectively. Partition original words according to whether they contain at least $k+1$ fine returns. The words with at most $k$ have at most $6\sum_{j=0}^k\binom Lj=O(n^k)$ intervals. Their total mass is at most the corresponding binomial cumulative probability plus $O(n^kD)$.

For a word with at least $k+1$ fine returns, let $u$ be the position of the $(k+1)$-st. Look at the first $k+1$ return positions. If they contain $y_1$ or $x_{m-1}$, or two lie in the same or neighboring blocks, stop at $u$. There are $O(n^k)$ different stopped intervals of this kind, over all six initial cells. An omitted position can be specified in two ways, leaving $k$ freely placed returns. A close pair can be placed in $O(n)$ ways, leaving $k-1$ free. Every prefix has uniform mass at most $r^{k+1}/6$. This class therefore has mass $O(n^k(r^{k+1}+D))$.

Otherwise let block $j$ contain $u$, and inspect the remaining decisions of that block and the next block, stopping at the end if there is no next block. There are at most three decisions to inspect. If a return occurs, stop at that first additional return. This yields $O(n^{k+1})$ intervals, each with exactly $k+2$ returns, and total mass $O(n^{k+1}(r^{k+2}+D))$. Both excluded masses tend to zero under the theorem's condition.

For every remaining word, the extension inspected above consists of switches. The prefix through the end of this inspection has distinct adjacent coarse axes. It contains exactly $k+1$ coarse returns, corresponding to the first $k+1$ fine returns by the identity $x_i\lor y_{i+1}$ on this prefix. In particular $y_j=1$ is reflected by the end of block $j$, and $x_j=1$ by the end of block $j+1$. The omitted positions were already excluded. Thus the observation stopped at the $(k+1)$-st coarse return corresponds to a fine decision prefix of exactly $k+1$ returns. Later coarse holds play no role in this stopped observation.

Fix a list. Clip each denominator valuation of the initial scale at $m b_\ell$, where $b_\ell$ is its largest denominator exponent. The [clipping lemma](https://github.com/the-omega-institute/trureturing-books/blob/96ffe4b5c9410cb18e576dc59ba21f4dbee83a5e/books/omega-unification/en/appendix-g-common-ray-replay.md#thm-ou-ray-capacity) determines the executed record through $m$ firings, including early halts. By the [excluded-box calculation](https://github.com/the-omega-institute/trureturing-books/blob/96ffe4b5c9410cb18e576dc59ba21f4dbee83a5e/books/omega-unification/en/appendix-g-common-ray-replay.md#thm-ou-ray-direct-count), only $O(n^k)$ clipped vectors start with distinct axes. Each such vector yields at most one stopped coarse record ending at its first $(k+1)$-st return. This counts the variable-length stopped records jointly.

For a specified stopped coarse record, its first label leaves two possible initial fine pairs. Decode its fine prefixes subject to the separation condition that adjacent blocks have at most one return, and the last block has no return in its first position. The last condition holds for the prefixes just obtained, since every fine return in them has already supplied a coarse return. At state $(a,b,c)$, a next label $a$ uniquely specifies $SR$. For label $b$, the candidates are $SS$ and $RS$. If this is the last block, $RS$ is excluded. Otherwise $RS$ forces the following block to be $SS$, giving the two next labels $b,c$. Starting with $SS$, the only way to get labels $b,c$ is to follow it with $SR$. Thus when the next two labels are $b,c$, consume both blocks at once and branch between $RSSS$ and $SSSR$. Each branch uses one return. If the labels do not have that pair, choose $SS$ for the first block and decode the rest. A required hold $c$ cannot occur in these prefixes. Pruning impossible histories adds no branches. Each path can have at most $k+1$ binary branchings, since it has exactly $k+1$ fine returns. There are at most $2^{k+2}$ retained fine prefixes for the stopped coarse record, including the two initial choices.

Each such prefix is one interval of length at most $r^{k+1}/6$. The third class therefore contributes at most $O(n^k(r^{k+1}+D))$ to joint success. Summing the three high-return classes and the low-return binomial bound gives $\limsup R_{\rm joint}\le F_k$. The lower bound for the explicit list follows by summing the good original words with at most $k$ returns, as in the proof of Theorem 1. In particular $n^kD\to0$ under the present hypothesis.

**An invisible pair of returns.**

Let $D_*=\min(D,n^{-(k+1)})$. Along a subsequence on which $n^{k+1}D$ is bounded below by a positive constant, $n^{k+1}D_*$ has a positive lower bound. Always $n^kD_*\to0$.

Use the following identity at any starting ordered triple $(a,b,c)$ of distinct axes. Both $SSSS$ and $RSSR$, viewed as two blocks, emit the same two new coarse labels $b,a$ and leave the same ordered triple $(b,c,a)$. For $SSSS$, the intermediate state after $SS$ is $(c,a,b)$. For $RSSR$, the first block $RS$ gives $(a,c,b)$ and the second block $SR$ gives $(b,c,a)$. Thus the two fine returns in $RSSR$ are invisible in both the local coarse word and its continuation.

Choose $k$ earlier fine return positions among the first $\lfloor n/2\rfloor$ decisions, excluding the omitted positions and excluding any pair in the same or adjacent blocks. There are $\Theta(n^k)$ choices. For example one can use only first positions of every other full block in that early stretch. Choose the $(k+1)$-st return at $x_j$ in a block whose first decision lies in the middle of the second half of the $L$-decision horizon, for example between $\lceil 5L/8\rceil$ and $\lfloor 3L/4\rfloor$. Require enough remaining blocks for completion, which holds for all large $n$. There are $\Theta(n)$ such positions. Set all other decisions up to this return to switches. For each of the six initial cells, stop just after $x_j$. The resulting $\Theta(n^{k+1})$ prefixes are disjoint, because in each case the stopping time is the $(k+1)$-st return.

Within such a prefix, the terminal all-switch descendant $V$ has $k+1$ fine returns. A second descendant $U$ uses switches except for $y_{j+1}=1$. Its two late blocks form $RSSR$. The one-update $m$-record, determined by the initial pair and the first $n$ decisions, uses only the $k$ early returns. Replacing $RSSR$ by $SSSS$ leaves the entire coarse word unchanged and gives an original good word with precisely those $k$ returns. Therefore $U$ succeeds jointly for the fixed $11p-8$-rule list. Its interval precedes $V$ and has positive length.

For each prefix, move $\min(D_*,|V|)$ units of uniform mass from $V$ to $U$, distributing the debit and credit uniformly within their respective intervals. No interval with at most $k$ returns is affected. The cumulative added measure is in $[0,D_*]$ and returns to zero at the end of each modified prefix. Thus the new law is absolutely continuous and has circular interval discrepancy at most $D_*\le D$. Uniformly over these prefixes, $|V|=r^{k+1}(1-r)^{L-k-1}/6$, which is bounded below by a positive constant times $n^{-(k+1)}$ for all sufficiently large $n$. The sum of the transfers is bounded below by a strictly positive constant along the subsequence. The good words with at most $k$ original returns already have mass tending to $F_k$ and are disjoint from all receiving intervals. Hence joint success has upper limit strictly above $F_k$ along these admissible laws. Outside the selected subsequence the law may simply be uniform.

The extra power of $r$ comes from the extra fine return that can be hidden after the fine record ends. The frozen RH input still enters only through the numerical discrepancy bound.

:::

## One denominator prime

::: {.theorem #thm-ou-joint-clock-one-prime title="One-prime obstruction for joint clock replay" status="written-proof" proof="pf-ou-joint-clock-one-prime" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 3" request="https://github.com/the-omega-institute/trureturing-requests/issues/4834"}

For a fixed one-prime list let $b$ be its largest reduced denominator valuation. If $m\ge2b+2$, the joint success probability satisfies

$$
R_{\rm joint}\le 1-(1-r)^{4b+2}+6D \le (4b+2)r+6D .
$$

:::

::: {.proof #pf-ou-joint-clock-one-prime}

Indeed, restrict both records to their first $m_0=2b+2$ increments. Under the all-switch event in the first $2m_0-2$ decisions, the fine and coarse prefixes both have no returns and their cycle orientations are opposite. The [one-prime prefix theorem](https://github.com/the-omega-institute/trureturing-books/blob/96ffe4b5c9410cb18e576dc59ba21f4dbee83a5e/books/omega-unification/en/appendix-g-common-ray-replay.md#thm-ou-ray-one-prime) makes every replayable return-free prefix of length $m_0$ extend to an infinite return-free orbit. A fixed list permits at most one orientation, so it cannot reproduce both prefixes. The all-switch event occupies six intervals of total length $(1-r)^{2m_0-2}$, giving the stated finite bound. Consequently the joint probability vanishes for any $r,D\to0$ with growing $m$, including the empirical prime-2 phases. At $r=0$ and uniform phase the two marginal laws coincide, yet the two records from the same phase have opposite orientations. With independent choice of list, the distinction is concrete: at $r=0$, choose the optimal three-rule cycle for the first clock and the reverse cycle for the second and the common replay probability is $1/2$.

:::
