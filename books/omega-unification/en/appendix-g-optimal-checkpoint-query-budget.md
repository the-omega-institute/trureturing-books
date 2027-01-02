# Checkpoint budgets for joint orthogonal-clock replay {#sec-ou-checkpoint-query-budget}

How many coherent lift readings preserve the uniform-phase replay probability when the phase law is known through an interval discrepancy bound? We give the exact minimum spacing cost of a fixed schedule and a sharp asymptotic criterion for any policy with the same budget, including adaptive queries and independent randomization. For the lower bound, one phase law places mass on paired sign reversals before the policy makes any queries. Every policy leaves enough of these reversals invisible whenever its budget falls short.

## Observation model and result

Use the [joint replay model](https://github.com/the-omega-institute/trureturing-books/blob/c6bda2256ce54e401f83d716261865a0cc7ae8b7/books/omega-unification/en/appendix-g-joint-clock-replay.md#sec-ou-joint-clock-replay) and the [coherent lift observations](https://github.com/the-omega-institute/trureturing-books/blob/74ac07c2b5a5e5d784b0f6722de186c5075e56c4/books/omega-unification/en/appendix-g-spin-checkpoint-resolution.md#sec-ou-coherent-clock-checkpoints). A phase selects the initial ordered pair in one of six equal half-open intervals. Each later decision assigns the initial fraction $r$ of its current interval to a return $R$ and the remaining fraction $1-r$ to a switch $S$. The $2m$ fine axes supply the observed first $m$ axes and all $m$ unsigned paired labels. Set $n=m-2$, $L=2m-2$, and fix a denominator-prime budget $p\ge2$ with $k=p-1$. The two projected records may use different integer input scales for one fixed rule list. Write $a=\lceil m/2\rceil$. The free data determine the order of pairs $1,\ldots,a$ because each first axis is observed. The initial lift $Q_0$ is given. A query at pair index $j$ reads $Q_j$.

A policy sees both free records before querying. It chooses indices and when to stop using those records, previous query answers, and an optional private random seed independent of the phase. These are its only inputs. On every input and seed it reads at most $K=K_m\ge1$ distinct positive indices, including $m$. Repeated queries can use the cached answer. Queries may be made in any order. An input is certified when the projected records replay and a legal word with at most $k$ returns produces the same free records and full query transcript under the same seed. For a randomized policy, success probability averages over both phase and seed.

::: {.theorem #thm-ou-checkpoint-query-budget title="Checkpoint budgets for joint orthogonal-clock replay" status="written-proof" proof="pf-ou-checkpoint-query-budget" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 1" request="https://github.com/the-omega-institute/trureturing-requests/issues/4837"}

Let $N=m-1-a=\lfloor m/2\rfloor-1$ count the retained unknown pairs $a+1,\ldots,m-1$. Put $J_*=(N-2K)_+$ and $\delta=n^kD$, where $D$ bounds circular interval discrepancy. Suppose $r\to0$ and $nr\to\lambda\in(0,\infty)$. The optimal limiting certified probability under uniform phase is $F_k=\Pr\{\operatorname{Pois}(2\lambda)\le k\}$. A budget-$K$ policy and a fixed list can attain $F_k$ for every sequence of phase laws with discrepancy at most $D$ exactly when

$$
\delta+J_*\min(\delta,1/n)\longrightarrow0.
$$

A fixed schedule and the known $11p-8$-rule list attain the limit. On that schedule every competing fixed list has upper limit at most $F_k$. For finite $m\ge3$, the minimum spacing cost from the [fixed-schedule theorem](https://github.com/the-omega-institute/trureturing-books/blob/0499f1ca61d7c9d46164d274e1f818983859bab7/books/omega-unification/en/appendix-g-phase-resolution-checkpoint-spacing.md#thm-ou-checkpoint-spacing-phase-resolution) is

$$
S_n^{\min}(\delta)=
\begin{cases}
0,&J_*=0,\\
(J_*-1)\min(\delta,2/n)+\min(\delta,8/n),&J_*>0.
\end{cases}
$$

For $J_*=o(n)$ the condition reduces to $D=o(r^k)$. Along a subsequence with $J_*=\Omega(n)$ it reduces to $D=o(r^{k+1})$. For actual zeta ordinates counted with analytic multiplicity, the [frozen-RH phase estimate](https://github.com/the-omega-institute/trureturing-books/blob/0499f1ca61d7c9d46164d274e1f818983859bab7/books/omega-unification/en/ch15-s05-s01-one-zero-gate-and-seed.md#ou-one-zero-native-axis-ticks) supplies an upper bound $D=C/\log T$ for the prime-2 phase. Substituting it gives the sufficient condition
$$
\frac{n^k}{\log T}+\frac{J_*}{n}\min\!\left(1,\frac{n^{k+1}}{\log T}\right)\longrightarrow0,
$$
since $C$ is fixed and positive.

:::

::: {.proof #pf-ou-checkpoint-query-budget}

**Fixed schedules attain the budget bound.**

Sort the positive cuts after index $0$. Intersect the gaps, open on the left and closed on the right, with the retained unknown pairs. Write their sizes as $v_1,\ldots,v_b$ with $b\le K$. The eligible starts $q$ have all of $q,q+1,q+2$ in the same retained gap. Each gives a fine decision position $t=2q-3$. Excluding pair $m$ from the retained tail enforces $q+2<m$ in the fixed-schedule theorem. The number of eligible positions is

$$
J=\sum_{j=1}^b(v_j-2)_+\ge (N-2K)_+.
$$

Consecutive eligible positions are at least $2$ apart. For $J>0$ the last eligible start is at most $m-3$, so $L+1-t_J\ge8$. These are termwise lower bounds for the spacing sum. When $N\le2K$, use at most two retained pairs per gap and end the last gap at $m$. When $N=0$, read just $m$. When $N>2K$, use two retained pairs in each of the first $K-1$ gaps and put the rest in the final gap ending at $m$. The $J_*$ eligible starts are consecutive at the end of the retained tail. Their fine positions are spaced by $2$, and the last gap to $L+1$ has length $8$. This proves the minimum, including the empty and single-start cases. It lies between $J_*\min(\delta,1/n)$ and $8J_*\min(\delta,1/n)$. The fixed-schedule theorem now supplies sufficiency and the upper limit on that schedule.

**A common phase law for adaptive and randomized queries.**

Under uniform phase every good word with at most $k$ returns replays on the explicit list and certifies itself for any policy. A good word avoids returns at the two omitted positions and has at most one return in any block or in two neighboring blocks, as in the joint replay theorem. For any fixed list, the uniform mass of joint replay with more than $k$ returns is $O(n^{-1})$. The bad-word bound is $O(r+mr^2)=O(n^{-1})$. On good inputs the repaired coarse word has the same count of returns as the fine word. Under uniform phase its initial pair is uniform and independent of its Bernoulli decisions of parameter $2r-r^2$. The list replays only $O(n^k)$ distinct legal coarse words, each of which has probability $O(r^{k+1})$ above level $k$. Thus certification under any policy has uniform probability at most the binomial probability through $k$ plus $O(n^{-1})$. This establishes the uniform-phase optimum.

If $\delta$ fails to vanish, there is a subsequence on which the allowed discrepancy exceeds $\rho r^k$ for some fixed $\rho>0$. The [common adverse law at critical discrepancy](https://github.com/the-omega-institute/trureturing-books/blob/c6bda2256ce54e401f83d716261865a0cc7ae8b7/books/omega-unification/en/appendix-g-joint-clock-replay.md#thm-ou-joint-clock-critical) gives a strict loss below $F_k$ for every fixed list on that subsequence. Certification implies projected replay, so the loss applies to every policy.

Suppose instead that $\delta\to0$ and $J_*\min(\delta,1/n)$ stays bounded away from zero on a subsequence. Fix one initial ordered pair. Choose $k$ return positions among the first decisions of alternating full blocks in the first $\lfloor n/2\rfloor$ decisions. Each choice sets all other bits through its last return to switches, giving $\Theta(n^k)$ disjoint early stopping prefixes. The all-switch continuation of each gives a good word $w$ with exactly $k$ returns and interval length $\ell_k=r^k(1-r)^{L-k}/6$, bounded below by a constant times $n^{-k}$.

For every prefix and every $a<q\le m-3$, replace the switch blocks at transitions $q-1,q$ by $RSSR$, and do the same at $q+1,q+2$. By the [two-block sign calculation](https://github.com/the-omega-institute/trureturing-books/blob/74ac07c2b5a5e5d784b0f6722de186c5075e56c4/books/omega-unification/en/appendix-g-spin-checkpoint-resolution.md#pf-ou-coherent-clock-checkpoint-resolution), the two replacements reverse the orders of pairs $q$ and $q+2$ and leave every other pair unchanged. The first modified fine decision, $2q-3$, is after the observed fine prefix. The modified word retains both free records, and its lift differs by a central sign precisely at indices $q,q+1$. Its interval $U_q$ lies in the stopped interval whose first return after the early prefix is at $2q-3$. In that stopped interval the terminal all-switch continuation $V_q$ has length $\ell_{k+1}=r^{k+1}(1-r)^{L-k-1}/6$. At the first continuation split where these words differ, the recipient makes a return and the donor makes a switch, so $U_q$ precedes $V_q$.

In every such stopped interval move $d=\min(D,\ell_{k+1})$ of uniform mass from $V_q$ to $U_q$ by constant density changes. These stopped intervals are disjoint over early prefixes and first-late-return indices. The cumulative excess relative to uniform length stays in $[0,d]$ and resets at each stopped interval's end. Differences of cumulative excess give discrepancy at most $D$, also for circular intervals crossing the origin. The density is nonnegative and integrates to one. No word with at most $k$ returns changes mass. This absolutely continuous law is fixed independently of the list, policy, and seed.

For a fixed seed, run the policy on $w$ and sort its queried indices. By the counting inequality, its retained gaps contain at least $J_*$ eligible starts. At each such $q$, the indices $q$ and $q+1$ are unqueried. Induction on the policy's queries shows that the modified word has the identical transcript. The free records agree, the same previous answers select the same next index, and the answers agree at that index. The stopping decision also agrees. If $w$ replays for the given list, every phase in the corresponding $U_q$ therefore certifies via $w$. This works seed by seed for the same law.

A list that transfers $F_k$ universally must attain it for uniform phase. Its replayable low-return words then have uniform mass tending to $F_k$, since they all certify themselves and uniform replay mass above $k$ is $O(n^{-1})$. The missed low-return mass tends to zero, so only $o(n^k)$ of the chosen words $w$ can fail to replay, by the uniform lower bound on their interval lengths. The remaining words each certify at least $J_*$ recipients per seed. The replayable low-return mass is unchanged under the new law. The extra certified mass above level $k$ is bounded below by a positive constant times

$$
n^k J_*\min(D,n^{-(k+1)})=J_*\min(\delta,1/n).
$$

The bound persists after averaging over the seed. Along the chosen subsequence it produces an upper limit strictly above $F_k$. Use uniform phase at the other horizons. This rules out universal transfer at the given budget and completes the proof.

:::
