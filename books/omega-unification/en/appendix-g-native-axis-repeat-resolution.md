# Phase resolution and the first repeat of a native axis

`MODEL / ARGUED` How much interval discrepancy can hide a repeated axis? Consecutive labels of the fine clock always differ, and the coarse clock repeats exactly on a pair of returns. We give the exact range of the coarse repeat probability. At every integer resolution scale we determine the greatest total variation between the complete records and exactly when the repeat event alone attains its limit. At the longer scale where a repeat typically occurs, the information accumulated before the first repeat determines how much of the signal survives.

## Preparation

Use the [native axis clock](ch15-s05-s01-one-zero-gate-and-seed.md#ou-one-zero-native-axis-ticks). Take $0<r<1$, $s=1-r$, $m\ge2$ and $n=m-2$. The circle is divided into six equal half-open cells in lexicographic order of the ordered distinct initial axes $(a,b)$. Each subsequent decision splits its interval into a first part of relative length $r$ for a return $R$ to the previous-but-one axis, and a second part of relative length $s$ for a switch $S$ to the third axis. A word with $j$ returns in $d$ decisions has length $r^j s^{d-j}/6$.

Write $A_i$ for the successive axes, $C_i=A_{2i-1}\oplus A_{2i}$ for the product on projective coordinate rays, and $V_m^\nu$ for the total variation between the laws of $(A_1,\ldots,A_m)$ and $(C_1,\ldots,C_m)$ induced by one probability measure $\nu$. The three axes are the nonzero elements of the Klein four-group. For $0\le D\le1$ consider all $\nu$ with $|\nu(I)-|I||\le D$ for every half-open circular interval $I$. Write $W=\sup_\nu V_m^\nu$. Let $L,U$ be the infimum and supremum of the coarse probability of at least one adjacent repeat. Under uniform phase this probability is $H=1-(1-r^2)^{n+1}$.

## Exact finite bounds

::: {.theorem #thm-ou-native-axis-repeat-extrema title="Finite repeat extrema for a common native-axis phase" status="written-proof" proof="pf-ou-native-axis-repeat-extrema" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 1" request="https://github.com/the-omega-institute/trureturing-requests/issues/4795"}
In each initial cell take every prefix of $n$ two-decision blocks drawn from $RS,SR,SS$. In each prefix take its terminal interval of relative length $1-r^2$. Denote the resulting intervals in circular order by $I_i$, their lengths by $l_i$ and the lengths of the gaps to the next interval by $g_i$, including the gap across zero. Write $x_+=\max(x,0)$. Then
$$
 L=\sum_i(g_i-D)_+,\qquad
 U=1-\sum_i(l_i-D)_+
 =1-6\sum_{j=0}^n {n\choose j}2^j
 \left(\frac{(1-r^2)r^j s^{2n-j}}6-D\right)_+ .
$$
Both endpoints are attained by absolutely continuous phase laws. For every admissible $\nu$, the repeat probability is between $L$ and $U$ and is at most $V_m^\nu$. In particular $W\ge U$. The least discrepancy budget permitting zero repeat probability is $r^2\sum_{i=0}^n(rs)^i/6$.
:::

::: {.proof #pf-ou-native-axis-repeat-extrema}
To prove the formulas, start a block at $(a,b)$ and put $z=a\oplus b$. In order $RR,RS,SR,SS$, the new fine pairs are $(a,b),(a,z),(z,b),(z,a)$ and their coarse products are $z,b,a,b$. Thus exactly $RR$ repeats the coarse axis. The $n+1$ blocks use disjoint decisions, giving $H$ under uniform phase. When the first $n$ blocks are free of repeats, the last three children form precisely $I_i$. Immediately after its right endpoint the next prefix begins with a repeat somewhere in its first $n$ blocks or has $RR$ as its last block. The same holds across initial cells and across zero. Hence the $I_i$ are maximal no-repeat intervals and the gaps are the maximal repeat intervals. There are $6{n\choose j}2^j$ no-repeat intervals with $j$ prefix returns.

The [cyclic interval argument](https://github.com/the-omega-institute/trureturing-experiments/blob/2ba228875a8b5ecd17f3e1a711a8d6dca0d2ef1b/experiments/ch39-omega-research/replay/native-axis-order/phase-word-horizon.md) gives the following fixed-set calculation. For a union of disjoint maximal half-open intervals separated by positive gaps, its least possible mass is the sum of $(p-D)_+$ over their lengths $p$. Each interval gives the lower bound separately. For equality remove $\min(D,p)$ uniformly from each interval and distribute the same mass uniformly on the following gap. Starting at the first interval, cumulative excess over length stays in $[-D,0]$ and returns to zero at the end of every gap. Differences of its endpoint values give the errors on circular intervals. This yields both formulas by applying the construction to the repeat set and to its complement. The event has zero fine probability, so its probability difference is exactly its coarse probability.

The gap lengths also have a short formula. Set $q_0=rs$ and $F_h=\sum_{i=0}^h q_0^i$. There are six gaps of length $r^2 F_n/6$ across initial-cell boundaries. For every $0\le t<n$, $0\le j\le t$ and each $w$ in the list $(rs,s^2)$, the other gaps have length and multiplicity
$$
 g(t,j,w)=\frac{r^2}{6} r^j s^{2t-j}w F_{n-t-1},
 \qquad 6\binom tj2^j .
$$
Both entries of the list count even when they coincide. Indeed, at a prefix free of repeats the initial gap through $h$ further prefix blocks and the last block has relative length $r^2 F_h$. For $h=0$ it is the $RR$ child. For $h>0$ it consists of the $RR$ child and the initial gap inside $RS$, giving the recurrence $r^2+rs\,r^2 F_{h-1}$. The last no-repeat interval ends at the parent’s right endpoint, by taking only switches. Thus the gaps inside an initial cell are indexed by a common prefix of $t$ safe blocks and a transition into $SR$ or $SS$ from the preceding safe child. This yields the formula and accounts for every gap. In particular
$$
 L=0\quad\Longleftrightarrow\quad D\ge \frac{r^2}{6}F_n .
$$
The largest gap occurs at an initial-cell boundary, since all other factors multiplying $F_{n-t-1}$ are at most one.
:::

## The scale of a bounded number of returns

::: {.theorem #thm-ou-native-axis-full-record-resolution title="Integer-scale extremum of the two native-axis records" status="written-proof" proof="pf-ou-native-axis-full-record-resolution" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 2" request="https://github.com/the-omega-institute/trureturing-requests/issues/4796"}
Let $r\downarrow0$, $mr\to\lambda\in(0,\infty)$ and $D/r^k\to c\in(0,\infty)$ for a fixed integer $k\ge1$. Put $f=e^{-\lambda}$, $b=e^{-2\lambda}$ and $d_j=6c\,\mathbf 1_{\{j=k\}}$. Then $L\to0$, $U\to E$ and
$$
 E=1-\sum_{j=0}^k \frac{(2\lambda)^j}{j!}(b-d_j)_+,
 \qquad \lim W=
 1-\sum_{j=0}^k\frac{\lambda^j}{j!}
 \min\{(f-d_j)_+,2^j(b-d_j)_+\}.
$$
The repeat event alone attains this limiting maximum exactly when
$$
 \lambda\ge(k-1)\log 2,\qquad
 (f-6c)_+\ge 2^k(b-6c)_+ .
$$
This includes every $\lambda\ge k\log 2$. For $k=1$ it also includes all $6c\ge b$, when the sharp full-record limit is $1-e^{-2\lambda}$. For example, at $mr\to1$ and $D/r\to c$, the maximum approaches $1-e^{-2}(1+2(1-6e^2c)_+)$, although the uniform repeat probability tends to zero.

The finite gaps also determine the leading behavior of the lower endpoint. For $k=1$ one has $L=0$ eventually. For $k\ge2$,
$$
 \frac{L}{r}\longrightarrow
 \int_0^\lambda
 \sum_{j=0}^{k-2}\frac{(2x)^j}{j!}
 \big(e^{-2x}-6c\,\mathbf 1_{\{j=k-2\}}\big)_+\,dx .
$$
:::

::: {.proof #pf-ou-native-axis-full-record-resolution}
Indeed $L\le H\to0$. In the sum for $1-U$ every term above $k$ vanishes eventually, since lengths decrease with $j$ for $r<1/2$ and the length at $k+1$ is $o(D)$. For fixed $j\le k$ the length divided by $r^j$ tends to $b/6$ and $\binom nj r^j\to\lambda^j/j!$. This gives $E$.

Indeed, the six boundary gaps contribute $O(r^2)$. The gaps with $w=rs$ have total length at most $nr^2rs/(1-rs)=O(r^2)$, by summing the prefix lengths at each depth. For $w=s^2$, all $j>k-2$ have $g(t,j,w)=O(r^{k+1})=o(D)$ uniformly. For each remaining $j$, on $0\le t<n$ with $x=tr$, one has
$$
 6g(t,j,s^2)/r^{j+2}=e^{-2x}+o(1),\qquad
 \binom tj(2r)^j=(2x)^j/j!+o(1)
$$
uniformly, taking $\binom tj=0$ for $t<j$. The first estimate uses $F_h=1+O(r)$ uniformly and $\log s=-r+O(r^2)$. The second follows by expanding the falling factorial for fixed $j$. Multiplying by the multiplicities, dividing by $r$ and summing gives the Riemann sum with mesh $r$ and $nr\to\lambda$. The case $k=1$ follows from the largest-gap criterion.

For the upper bound on $W$, one minus total variation is the sum of the smaller mass at each record. Consider fine records with $j$ return positions among the $n$ decisions, with successive positions at least three apart. Each has fine mass at least $(r^j s^{n-j}/6-D)_+$. Each also has at least $2^j$ distinct coarse preimages, each with exactly $j$ returns in $2n+2$ decisions.

To see this, for each return at position $t$ choose either the first decision of block $t$ or the second decision of block $t+1$ in the longer word. Use switches everywhere else. No two returns occupy the same or adjacent blocks. There are no coarse repeats. For two successive blocks with at most one return, the pair table gives equal outer labels of the coarse triple precisely for $RSSS$ and $SSSR$ among $SSSS,RSSS,SRSS,SSRS,SSSR$. Thus the coarse return positions are exactly the designated positions. For each choice of decisions the map from the initial fine pair to the initial coarse pair is a bijection: it is equivariant under permutations of the three axes and its image is nonempty and invariant among the six distinct pairs. The first pair and the return positions determine the whole record. This proves the count, including the empty choice. The same local calculation underlies the [uniform-phase comparison](https://github.com/the-omega-institute/trureturing-experiments/blob/b3129a201144976bb4c7156e0ded26a6da74418a/experiments/ch39-omega-research/replay/native-axis-order/time-decimation.md).

The coarse mass at each such record is at least $2^j(r^j s^{2n+2-j}/6-D)_+$. For fixed $j$ the number of allowed position sets is asymptotic to $n^j/j!$. For $j=0,1$ this follows directly, and for $j\ge2$ the excluded sets number $O_j(n^{j-1})$ by choosing a pair at distance one or two and then the remaining positions. Sum the smaller mass over these sets and all six initial pairs. The stated limit bound follows. The conditions for equality with $E$ follow by comparing the two entries of each minimum. For $j<k$ the condition is $e^\lambda\ge 2^j$, and for $j=k$ it is the second displayed inequality.

To attain the full-record bound we use one phase law. We give the construction for all sufficiently small $r$, so $r<1/2$ and $n>k$. Write
$$
 P_j=r^j s^{n-j}/6,\qquad Q_j=r^j s^{2n-j}/6,\qquad
 q=P_{k+1},\quad d=D-q,\quad h=\min(d,P_k).
$$
Here $q=o(D)$ and $d>0$. Put $\ell=(1-r^2)Q_k$. Use the partition at depth $n$ for the fine record, and subdivide each of these intervals to depth $2n$, just before the last coarse block. The final $RR$ child of every depth-$2n$ interval forces a repeat, regardless of the earlier choices. We prescribe masses using cumulative excess $e$ over length, always in $[0,D]$. The excess at the beginning and end of the circle is zero.

Mark the depth-$n$ intervals with $k$ returns ending in $S$. Each has a different immediate predecessor with $k+1$ returns, ending in $R$. Set $e=h$ at the boundary between each such pair and $e=0$ at every other depth-$n$ boundary. The following rules fill all the intervals. Whenever mass is placed on a child it is spread uniformly there.

1. In a depth-$n$ interval with more than $k$ returns, put all its mass on its first depth-$2n$ descendant's $RR$ child. The mass is its length plus $h$ for a designated predecessor, or its length otherwise. The excess rises to at most $q+h\le D$ and then falls to the prescribed endpoint. This uses that the child starts at the left endpoint and that the length of the entire interval is at most $q$.

2. In any unmarked interval with at most $k$ returns, keep the uniform mass on depth-$2n$ descendants with fewer than $k$ returns. For a descendant with $k$ returns, the final non-$RR$ part has length $\ell$. Move $\min(d,\ell)$ uniformly from that part to its $RR$ child. The excess starts and ends at zero and never exceeds $d$. For a descendant with more than $k$ returns put its whole length on its $RR$ child. Its length is at most $q$.

3. In a marked interval the last descendant has $k$ returns, all the added decisions being switches. Every earlier descendant has more than $k$ returns. Put $u=\min(h,\ell)$. Remove $h-u$ from the part preceding the final non-$RR$ interval, starting from the left. Its length is $P_k-\ell\ge h-u$. For each earlier descendant, put its remaining mass on its own $RR$ child. At these descendant boundaries the excess decreases by the amount removed, and inside each descendant it never exceeds $h+q\le D$. The excess remains nonnegative since the total removed so far is at most $h-u$. If the removal reaches the last descendant, it uses only the initial $RR$ child there. Keep the rest of that child's mass and remove $u$ uniformly from the final non-$RR$ part. The excess returns to zero, and the fine mass is $P_k-h$.

The only possible non-repeat coarse mass now comes from depth-$2n$ prefixes with at most $k$ returns. Those with $j<k$ have their uniform masses, and those with $j=k$ have at most $(\ell-d)_+$ in the non-$RR$ part, since $P_k\ge Q_k\ge\ell$. On each of these prefixes, the final $RS$ and $SR$ children together contribute at most their uniform mass, so their combined contribution over all prefixes is $O(r)$. The same holds for prefixes having a return in the first block or having two returns in the same or adjacent blocks: the uniform mass of this exception is at most $2r+6nr^2$ by a union bound, and the construction only decreases non-repeat masses there.

For the remaining coarse records the last block is $SS$, and each return appears at one of the two positions for its coarse triple already described. The first block's second decision is excluded by the exception above, and the last block's first decision is a switch. Thus each record with $j$ return positions has at most $2^j$ such preimages, because the initial pair is uniquely determined once the decisions are specified. The total overlap from these records at $j<k$ is at most $6\binom nj 2^j Q_j$. At $j=k$ the overlap is at most
$$
 6\binom nk\min\{P_k-h,\,2^k(\ell-d)_+\}+o(1).
$$
Indeed the unmarked fine records with $k$ returns ending in $R$ have total mass $6\binom{n-1}{k-1}P_k=O(r)$, and all the marked records have mass $P_k-h$. Exceptional coarse mass changes the overlap by at most its own mass. For $j<k$ also use the fine mass bound $6\binom nj P_j$, taking the smaller bound at each level. These estimates converge to the stated sum of minima and prove the opposite bound on $W$. All constructions use the same measure for both clocks.
:::

## The scale of the first repeat

::: {.theorem #thm-ou-native-axis-first-repeat-lower title="Lower envelope for the first repeated native axis" status="written-proof" proof="pf-ou-native-axis-first-repeat-lower" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 3" request="https://github.com/the-omega-institute/trureturing-requests/issues/4797"}
Let $r\downarrow0$, $mr^2\to\lambda\in(0,\infty)$ and
$$
 \frac{r\log(1/D)}{\log(1/r)}\to a\in[0,\infty]
 \qquad(0<D\le1).
$$
Then
$$
 L\longrightarrow 1-\exp(-\min\{\lambda,a/2\}).
$$
The uniform repeat probability survives as a lower bound for every admissible law in the limit if $a\ge2\lambda$. For $a<2\lambda$ the smallest possible probability is strictly lower. This concerns the first repeat even when the entire record is too long for a direct interval count.
:::

::: {.proof #pf-ou-native-axis-first-repeat-lower}
Let $J$ be the first $RR$ block in an infinite uniform-phase preparation, so $\Pr(J=j)=(1-r^2)^{j-1}r^2$. For $J=j\le n+1$, the first-hit cylinder ends at block $j$ and has length $p=r^{B+2}s^{2(j-1)-B}/6$, where $B$ counts the earlier returns. These cylinders are disjoint. Their individual lower mass bounds sum to
$$
 M=\mathbb E\left[\mathbf 1_{\{J\le n+1\}}(1-D/p)_+\right].
$$
Thus $L\ge M$. A first-hit cylinder with $j>1$ and preceding block $SS$ starts a new gap. Immediately to its left is the end of the sibling prefix with that preceding block replaced by $SR$, followed by switches through the horizon. This is a no-repeat word. Such cylinders belong to distinct maximal gaps. The total uniform mass of all other first-hit cylinders is at most $r^2+2r/(1+r)$, since conditional on $J=j$ the preceding blocks are independent with the block law conditioned to avoid $RR$, and the probability of $RS$ or $SR$ is $2r/(1+r)$. In each gap containing one selected cylinder, the excess of $(g_i-D)_+$ over $(p-D)_+$ is at most $g_i-p$. The remaining gaps contribute at most their lengths. Consequently $0\le L-M\le r^2+2r/(1+r)$.

Conditional on $J=j$, $B$ has law $\operatorname{Bin}(j-1,2r/(1+r))$. Uniformly for $j\le n+1$, the conditional mean of $rB$ differs from $2r^2j$ by $O(r)$ and its variance is $O(r)$. The switch contribution to $r\log(1/p)/\log(1/r)$ is $O(1/\log(1/r))$ uniformly because $-\log s=O(r)$ and $j=O(r^{-2})$. The initial pair and final two returns contribute $o(1)$. Chebyshev's inequality gives
$$
 \mathbf 1_{\{J\le n+1\}}
 \left(\frac{r\log(1/p)}{\log(1/r)}-2r^2J\right)\ \longrightarrow\ 0
 \quad\text{in probability}.
$$
The geometric tail gives $r^2J\Rightarrow Z$ with $Z$ exponential of mean one. Away from $2r^2J=a$ the factor $(1-D/p)_+$ tends in probability on the truncated event to the indicator of $2r^2J<a$. A fixed positive separation in the scaled logarithms makes the ratio tend to zero or infinity. For finite $a$ the limiting probability of a shrinking neighborhood of the boundary vanishes by continuity, including at $a=0$. For $a=\infty$ the scaled cylinder logarithm is bounded in probability on the truncated event, so the factor tends to one there. Since the factors are bounded and $(n+1)r^2\to\lambda$, $M\to\Pr(Z\le\lambda,\,2Z<a)$, with the second condition automatic at infinity. This proves the limit.
:::

::: {.theorem #thm-ou-native-axis-first-repeat-upper title="Normal transition of the upper repeat envelope" status="written-proof" proof="pf-ou-native-axis-first-repeat-upper" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 4" request="https://github.com/the-omega-institute/trureturing-requests/issues/4798"}
Under the scaling in Theorem 3 the upper endpoint has a different transition. Let $\theta=2r/(1+r)$ and put
$$
 \mu=\log\frac{6}{1-r^2}-2n\log s+n\theta\log(s/r),
 \qquad \sigma=\sqrt{n\theta(1-\theta)}\log(s/r).
$$
For all sufficiently small $r$, $\sigma>0$. If $(\log(1/D)-\mu)/\sigma\to z\in[-\infty,\infty]$, then
$$
 U\longrightarrow 1-e^{-\lambda}\Phi(z),
$$
where $\Phi$ is the standard normal distribution function with its endpoint values. In particular $U\to1$ for $a<2\lambda$, and $U\to1-e^{-\lambda}$ for $a>2\lambda$. At $a=2\lambda$ the first-order scale alone does not specify the upper endpoint.
:::

::: {.proof #pf-ou-native-axis-first-repeat-upper}
To prove this, condition the uniform phase on no repeat through all $n+1$ blocks. The number $B_0$ of returns in the first $n$ blocks has law $\operatorname{Bin}(n,\theta)$, because each block is independently conditioned to avoid $RR$. The interval containing the phase has length $(1-r^2)r^{B_0}s^{2n-B_0}/6$. Let $I$ be the logarithm of its reciprocal. It has mean $\mu$ and standard deviation $\sigma$. Weighting each interval by its conditional probability in the finite formula gives
$$
 1-U=(1-r^2)^{n+1}\mathbb E\big[(1-\exp(I-\log(1/D)))_+\big].
$$
Here $n\theta(1-\theta)\sim2\lambda/r\to\infty$. The centered Bernoulli summands divided by the count's standard deviation are uniformly bounded in absolute value by $1/\sqrt{n\theta(1-\theta)}$, so the Lindeberg condition holds. Hence $(I-\mu)/\sigma$ converges in law to the standard normal. For any $\eta>0$, putting $y=\log(1/D)$ bounds the expectation between $(1-e^{-\eta\sigma})\Pr(I\le y-\eta\sigma)$ and $\Pr(I<y)$. Since $\sigma\to\infty$, take limits and then let $\eta\downarrow0$. This gives $\Phi(z)$, also for infinite $z$ by tightness. Finally $r\mu/\log(1/r)\to2\lambda$ and $r\sigma/\log(1/r)\to0$, which imply the two off-boundary cases. At equality, choosing $D=\exp(-\mu-z\sigma)$ for any fixed real $z$ gives the same $a$ and different upper limits.
:::

## The law of the first repeat across all horizons

::: {.theorem #thm-ou-native-axis-first-repeat-laws title="All weak limits of the native first-repeat time" status="written-proof" proof="pf-ou-native-axis-first-repeat-laws" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 5" request="https://github.com/the-omega-institute/trureturing-requests/issues/4799"}
One phase law can be used for every horizon. In the same scaling of $D$ with $r$, put $A=a/2$ and take $J=\infty$ if no repeat occurs. The possible weak limits of $r^2J$ on $[0,\infty]$ are exactly
$$
 \mathbf 1_{\{0\le x<A\}}e^{-x}\,dx+e^{-A}\pi ,
$$
where $\pi$ is any probability law on $[A,\infty]$. At $A=\infty$ the second term vanishes. Thus the early distribution is determined and the remaining mass can be delayed, concentrated at the threshold or dispersed.
:::

::: {.proof #pf-ou-native-axis-first-repeat-laws}
For $0<t<A$, choose $n+1=\lfloor t/r^2\rfloor$. Both bounds for $\Pr_\nu(r^2J\le t)$ converge to $1-e^{-t}$. At every continuity point of a weak limit below $A$ this fixes its distribution, and right continuity gives the formula throughout $[0,A)$. The remaining mass is $e^{-A}$. When $A=\infty$ uniform phase realizes the only limit.

For finite $A$ put $b_r=r\log(1/D)/\log(1/r)$, $\epsilon_r=(\log(1/r))^{-1/2}$ and $N=\lceil (b_r/2+\epsilon_r)/r^2\rceil$. Then $Nr^2\to A$. Keep the mass of every prefix of $N$ blocks unchanged. On the event of no repeat in these blocks the return count $B$ is $\operatorname{Bin}(N,2r/(1+r))$. The prefix length $p=r^B s^{2N-B}/6$ satisfies $r\log(1/p)/\log(1/r)\ge rB$. The mean of $rB$ is at least $b_r+2\epsilon_r-O(r)$ and its variance is $O(r)$. Hence the conditional probability of $p>D$ tends to zero by Chebyshev's inequality.

The same concentration estimate holds with $D/2$ in place of $D$ because the scaled log threshold increases by $r\log 2/\log(1/r)=o(\epsilon_r)$. In each no-repeat prefix with $p\le D/2$, draw $Y$ with law $\pi$ and prescribe the next repeat at block
$$
 \max\{N+1,\lceil Y/r^2\rceil\}
$$
for finite $Y$. Use switches until that block and then $RR$, distributing the mass uniformly in the resulting interval. For $Y=\infty$ use the same rule with $Y$ replaced by $1/r$. Leave the remaining prefixes uniform. This is a single absolutely continuous phase law. At every prefix boundary cumulative excess is zero. Inside a modified prefix its absolute value is at most the prefix length, so the entire range is contained in $[-D/2,D/2]$. This gives the required discrepancy also for intervals across different prefixes.

The unmodified mass with a repeat through $N$ gives the exponential law restricted to $[0,A)$ in the limit, by the geometric tail and $Nr^2\to A$. The survivor mass tends to $e^{-A}$ and its unmodified part tends to zero. For every finite $Y\ge A$ the prescribed scaled time converges to $Y$ and for $Y=\infty$ it diverges. Testing against bounded continuous functions and applying dominated convergence proves the sufficiency claim.
:::

For the inclusive prime-2 phase sample, use the [frozen classical RH input and interval estimate](ch15-s05-s01-one-zero-gate-and-seed.md#ou-one-zero-native-axis-ticks) with analytic multiplicity. Taking $D=C/\log T$ in the first-repeat result, if $r_T\log\log T/\log(1/r_T)\to a$ and $m_T r_T^2\to\lambda>0$, the empirical repeat probability has lower limit at least $1-\exp(-\min\{\lambda,a/2\})$. The lower bound also applies to the empirical full-record distance. If $a>2\lambda$, the empirical repeat probability converges to $1-e^{-\lambda}$ by the two endpoint bounds. For $a=\infty$ the entire scaled first-repeat law converges to the exponential law of mean one. The attaining laws in the extremal calculations are abstract phase laws.

## Reading the first repeat with one Hopf scalar per tick

The endpoints alone determine the repeat event. Keep the [native addresses and signed products](ch15-s05-s01-one-zero-gate-and-seed.md#ou-one-zero-axis-order-bit). The ordered pairs giving the same coarse axis have either the same or opposite order. Opposite order across a pair boundary would repeat a fine axis, so consecutive equal coarse axes use the same ordered pair. Their signed products agree and their product is $-1$. The two-tick return in the projective record is therefore an antipodal step on the signed spinor.

Let $Q$ be the known unit starting spinor, $Q_t$ the spinor at tick $t$, and $G=\{0,i,j,k\}$ the projective coordinate group with identity $0$. The endpoint label $X_t\in G$ satisfies $X_0=0$ and $X_t=X_{t-1}\oplus C_t$ for the coarse clock. For the fine clock replace $C_t$ by $A_t$. Since each nonidentity element has order two, a repeated increment at tick $t\ge2$ is exactly $X_t=X_{t-2}$. Every coarse endpoint path with successive distinct labels is possible. The first increment has two possible initial ordered pairs. From any current pair the block table allows each of the three next increments, and all chosen finite words have positive phase length for $0<r<1$.

::: {.theorem #thm-ou-native-axis-hopf-scalar-repeat title="Sharp scalar Hopf readout thresholds for the first repeat" status="written-proof" proof="pf-ou-native-axis-hopf-scalar-repeat" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 6" request="https://github.com/the-omega-institute/trureturing-requests/issues/4800"}
Choose a unit imaginary pole $p$ and set $v=Qp\bar Q$. The endpoint Hopf vectors $v_g$ for $g\in G$ are $v$ and its three images under changing the signs of two coordinates. At tick $t$ the observer receives only
$$
 y_t=w_t\cdot v_{X_t}+e_t,\qquad |e_t|\le\eta,\qquad \|w_t\|=1.
$$
The errors are arbitrary, including the endpoints. The pole is fixed throughout, and any $v$ can be selected by taking $p=\bar Q v Q$. The receiving directions may be fixed in advance or chosen deterministically from earlier reports. The task is to identify the first repeated increment through tick $m$, including the answer that no repeat occurred. There exist a pole and a receiving strategy that work for every path and every admissible error sequence exactly under these conditions
$$
 \begin{array}{c|cc}
 &\text{directions fixed in advance}&\text{directions chosen from earlier reports}\\ \hline
 m=2&\eta<2/3&\eta<2/3\\
 m\ge3&\eta<1/3&\eta<1/2
 \end{array}
$$
For $m\ge3$ the sufficient designs recover the entire unsigned record at either speed. The same necessary conditions apply to detecting the first repeat alone.
:::

::: {.proof #pf-ou-native-axis-hopf-scalar-repeat}
At $m=2$ the event is $X_2=0$. With $v=w_2=(i+j+k)/\sqrt3$, the scalar is $1$ there and $-1/3$ at the other three endpoints. The threshold $1/3$ separates the two cases when $\eta<2/3$. For necessity suppose $\eta\ge2/3$. Of the three possible first endpoints, two distinct ones $a,b$ have scalar distance at most $1$, since their readings lie in $[-1,1]$. Give the midpoint of those two readings as the first report. It is admissible for both and fixes $w_2$ even in an adaptive strategy. Write $\alpha_i,\alpha_j,\alpha_k$ for the products of corresponding components of $v,w_2$. The three differences from the reading at endpoint $0$ are twice the three pair sums of these products. Their absolute pair sums total at most $2\sum|\alpha_g|\le2$ by the triangle and Cauchy–Schwarz inequalities. Thus some nonzero endpoint $c$ has scalar distance at most $4/3$ from endpoint $0$. Choose $x\in\{a,b\}$ with $x\ne c$. The paths $(0,x,0)$ and $(0,x,c)$ are legal and share the chosen first report. Their second readings also admit a common midpoint report. Exactly the first path repeats.

For a fixed schedule and $m\ge3$, take $v=w_t=(\sqrt2\,i+j)/\sqrt3$ at every tick. The four values are $1,1/3,-1/3,-1$. Nearest-value decoding works strictly below $1/3$. For necessity, the four scalars at tick three lie in $[-1,1]$, so two of them, for distinct endpoints $x,y$, are at distance at most $2/3$. Name a nonzero one $x$. Choose $u\notin\{0,x,y\}$, which is possible among the four labels. The two paths
$$
 (0,x,u,x),\qquad (0,x,u,y)
$$
have the same first two readings and permit a common midpoint report at the third tick if $\eta\ge1/3$. Only the first repeats at tick three. If more ticks are required, choose a common next endpoint outside $\{x,y,u\}$ and continue without repeats by avoiding the two latest endpoints. This gives identical reports through the entire horizon.

For adaptive reception choose $v=(i+j)/\sqrt2$. The four images form two orthogonal antipodal pairs. Given the previous endpoint, the three possible next endpoints contain one antipodal pair and one vector perpendicular to it. Receive along that pair's axis, giving $-1,0,1$. Decoding from the known start therefore works for $\eta<1/2$. Conversely, the three possible first endpoints have scalar values in $[-1,1]$, so some distinct $x,y$ have scalar distance at most $1$. Give their common midpoint report. For $u$ different from $0,x,y$, the paths
$$
 (0,x,u,x),\qquad (0,y,u,x)
$$
have identical endpoints from tick two onward. Their subsequent reports, hence all adaptive choices, can be identical. The first path repeats at tick three and the second does not. They can use a common continuation without further repeats. This proves the strict upper threshold.
:::

The constructions are pointwise. Below the indicated thresholds the earlier repeat probabilities and limiting laws therefore hold for these noisy readings with no additional phase error. The impossibility examples also transfer to a finite phase sample for a decision by tick three if $0<r\le1/2$ and its discrepancy is strictly below $r^2s^2/6$. Indeed, all the three-tick witnesses have distinct first and second increments. Choose the initial pair whose all-switch continuation gives those first two increments. From the pair after the initial $SS$, choose among $SS,SR,RR$. This realizes every third increment, using zero, one or two returns. The corresponding interval lengths are at least $r^2s^2/6$, so each contains a sample. The two-tick examples use $SS$ and $RR$. Choose the initial orientation so that the alternative has block $SS$. Both words are present for discrepancy strictly below $r^2/6$. For the inclusive prime-2 sample these conditions hold eventually when $r_T\downarrow0$ and $r_T^2\log T\to\infty$. These finite-sample obstructions concern decisions by the specified tick. Later reports can give further information if a decoder knows the exact sampled support.
