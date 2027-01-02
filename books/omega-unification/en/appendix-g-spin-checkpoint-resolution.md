# Coherent spin checkpoints for joint clock replay {#sec-ou-coherent-clock-checkpoints}

How often must a coherent spin lift be read to improve the phase resolution required for joint Ω-FRACTRAN replay? When intervals between reads contain at most two pairs whose order is still unknown, the sharp discrepancy scale for certifying a trace by a low-return representative is $D=o(r^{p-1})$. Reading at any fixed period of three or more coarse increments leaves the stricter scale $D=o(r^p)$. Two pair reversals within one such interval cancel their central signs while preserving the projective history.

## Observation and replay

Keep the [joint clock model](https://github.com/the-omega-institute/trureturing-books/blob/c6bda2256ce54e401f83d716261865a0cc7ae8b7/books/omega-unification/en/appendix-g-joint-clock-replay.md#sec-ou-joint-clock-replay). Fix a primitive nonzero integer quaternion $X$ and a list with $p\ge2$ denominator primes, independent of the horizon. The phase partitions into six equal half-open cells for the ordered initial axes. Each decision within its current cell assigns the initial fraction $r$ to a return $R$ and the remaining fraction $1-r$ to a switch $S$. Write $n=m-2$, $L=2m-2$, and $k=p-1$. A native word of $2m$ fine axes with $j$ returns therefore has a phase interval of length $r^j(1-r)^{L-j}/6$. Both direct replays use the same fixed list on the ray of $X$, with separate positive integer scales. Each run reads every endpoint and uses one firing for each observed increment.

Use the [positive native representatives and coherent lift](https://github.com/the-omega-institute/trureturing-books/blob/af32d9c6eca59da5b93be7ebc38a347c588c1009/books/omega-unification/en/ch15-s05-s01-one-zero-gate-and-seed.md#ou-one-zero-axis-order-bit). Let $A_1,\dots,A_{2m}\in\{i,j,k\}$ denote the fine axes, with neighboring axes distinct, and put $B_j=A_{2j}A_{2j-1}$, $C_j=[B_j]$. For designated coarse cuts $0=t_0<t_1<\cdots<t_s=m$, read the coherent quaternions $Q_{t_a}$, where $Q_j=B_j\cdots B_1Q_0$ and $Q_0=X/\lVert X\rVert$. Equivalently, in addition to the unsigned labels $C_j$, read the sign of each ordered product $B_{t_a}\cdots B_{t_{a-1}+1}$ relative to the product of the positive coordinate representatives of those labels. This equality of observations is invariant under one common sign change of the initial lift and every checkpoint lift.

Say that the observed joint record is **certified by a low-return word** when both projected records replay on the fixed list and some legal native word with at most $k$ fine returns has exactly the same fine prefix $A_1,\dots,A_m$, coarse labels $C_1,\dots,C_m$, and coherent checkpoints. The witness is a word in the native gate model. Equality of the two projected records makes the one rule list replay those projections for the witness as well. Coherent checkpoints are extra observations of the prepared path.

## Sharp thresholds

::: {.theorem #thm-ou-coherent-clock-checkpoint-resolution title="Coherent spin checkpoints for joint clock replay" status="written-proof" proof="pf-ou-coherent-clock-checkpoint-resolution" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 1" request="https://github.com/the-omega-institute/trureturing-requests/issues/4835"}

Assume $r\to0$ and $nr\to\lambda\in(0,\infty)$. The optimal uniform-phase probability of certified replay is

$$
F_k=e^{-2\lambda}\sum_{j=0}^{k}\frac{(2\lambda)^j}{j!}.
$$

The explicit $11p-8$-rule list from [joint replay at critical discrepancy](https://github.com/the-omega-institute/trureturing-books/blob/c6bda2256ce54e401f83d716261865a0cc7ae8b7/books/omega-unification/en/appendix-g-joint-clock-replay.md#thm-ou-joint-clock-critical) attains the limit. The upper limit for every fixed list is at most $F_k$. For a sequence of circular discrepancy bounds $D$, the following are sharp conditions for these conclusions to hold for every admissible phase-law sequence.

- If every gap between coherent cuts contains at most two coarse pairs with index greater than $\lceil m/2\rceil$, the condition is $n^kD\to0$. In particular, this holds for readings every two coarse increments. Before that index, the fine record already fixes each pair's order given its unsigned label.
- Let $u_a$ count the pairs of unknown order in checkpoint gap $a$. If $\sum_a(u_a-2)_+=\Omega(n)$, the condition is $n^{k+1}D\to0$. This includes readings at any fixed period $h\ge3$, with a possibly shorter last gap, and any sublinear number of coherent readings, including a single final lift.

In each case, failure of the condition permits admissible absolutely continuous phase laws for which the explicit list fails to converge to $F_k$. The short-gap example falls strictly below the optimum along a subsequence. The long-gap example goes strictly above it. The existing prime-2 discrepancy estimate $D=O(1/\log T)$ consequently gives sufficient ranges $n^{p-1}=o(\log T)$ and $n^p=o(\log T)$, respectively, for actual ordinates counted with analytic multiplicity. Sharpness quantifies over discrepancy-bounded laws.

Write $E=\sum_a(u_a-2)_+$. For any fixed schedule independent of phase, $n^k(1+E)D\to0$ is sufficient. Bounded $E$ has the short-gap sharp threshold. For actual ordinates the sufficient condition is $n^k(1+E)=o(\log T)$. The first-order cost of guaranteeing the $n^kD\to0$ scale is $m/4$ positive cuts including the final reading.

:::

::: {.proof #pf-ou-coherent-clock-checkpoint-resolution}

**Gaps with at most two unknown pairs.**

In each coarse pair the unsigned label leaves two opposite orders. The label and its first axis determine the second axis. For $j\le\lceil m/2\rceil$ the first axis $A_{2j-1}$ is in the fine record. The remaining pairs in each gap therefore form a contiguous suffix of unknown order. Reversing a pair changes $B_j$ to $-B_j$. Since $-1$ is central, coherent readings at successive cuts require an even number of reversals in their gap. A gap with at most one unknown pair is determined. A gap with two unknown pairs leaves at most two options relative to any one witness, either no reversals or reversal of both unknown pairs.

Suppose a witness has two switches between the consecutive unknown pairs of a gap. If the first pair is $(a,b)$, the second is $(c,a)$, where $c$ is the third axis. Reversing both produces $(b,a),(a,c)$ and repeats $a$ across the boundary. Thus a simultaneous reversal is legal only in gaps whose witness has at least one return in the two decisions connecting the unknown pairs. These decision sets are disjoint for different gaps. At most $k$ gaps of a witness with at most $k$ returns can allow both options. The entire observation has at most $2^k$ fine preimages.

There are $O(n^k)$ witness words. Their combined preimages with more than $k$ returns occupy at most $O(n^k)$ phase intervals, each of uniform mass at most $r^{k+1}/6$. The preimages with at most $k$ returns have mass bounded above by the full binomial probability through $k$, plus $O(n^k D)$. Together these estimates give the claimed upper limit when $n^kD\to0$.

For the explicit list, every word with at most $k$ returns that avoids the omitted positions $y_1,x_{m-1}$ and has no two returns in a common or adjacent transition block replays both records and supplies its own witness. Here $(x_j,y_j)$ are the two fine decisions moving from coarse pair $j$ to pair $j+1$. The [joint replay count](https://github.com/the-omega-institute/trureturing-books/blob/c6bda2256ce54e401f83d716261865a0cc7ae8b7/books/omega-unification/en/appendix-g-joint-clock-replay.md#pf-ou-joint-clock-critical) discards uniform mass $o(1)$ at those low levels. The total difference on the remaining $O(n^k)$ intervals is $O(n^kD)$. This proves attainment, including under uniform phase for any schedule.

If $n^kD$ does not tend to zero, pass to a subsequence where $D/r^k$ is bounded below by some $\rho>0$, using $nr\to\lambda$. Apply the critical discrepancy theorem cited above on that subsequence with the smaller allowed bound $\rho r^k$. Its absolutely continuous laws give joint replay upper limit at most

$$
e^{-2\lambda}\sum_{j=0}^{k-1}\frac{(2\lambda)^j}{j!}+\frac{(2\lambda)^k}{k!}(e^{-2\lambda}-6\rho)_+ < F_k.
$$

Certified replay is a subset of joint replay. Use uniform phase off the subsequence. This proves necessity in the short-gap case.

**Two reversals in one longer gap.**

The [joint replay transfer theorem](https://github.com/the-omega-institute/trureturing-books/blob/c6bda2256ce54e401f83d716261865a0cc7ae8b7/books/omega-unification/en/appendix-g-joint-clock-replay.md#thm-ou-joint-clock-resolution) gives the upper bound when $n^{k+1}D\to0$. The preceding low-return construction gives the lower bound in that regime for every checkpoint schedule.

The local identity needed for necessity is as follows. Starting with ordered triple $(a,b,c)$, with $(a,b)$ the current pair and $c$ its missing axis, the two switch blocks $SSSS$ produce the next pairs $(c,a),(b,c)$. The two blocks $RSSR$ produce $(a,c),(b,c)$. The first new pair is reversed and the second is identical. The unsigned labels and the whole continuation therefore agree. Starting with the same sign, the lift acquires one central sign change at the reversed pair.

Choose $k$ early isolated returns in the first $\lfloor n/2\rfloor$ decisions, avoiding $y_1$ and using at most one position in every other full transition block. There are $\Theta(n^k)$ choices, for example using only $x_j$ from that spaced list of blocks. Continue with switches. Choose $q$ so that the three pairs $q,q+1,q+2$ are unknown and in one checkpoint gap, and require $q+2<m$. The number of choices differs from $\sum_a(u_a-2)_+$ by at most one, from the triple ending at the final pair. In particular there are $\Theta(n)$ choices. Fixed period $h\ge3$ gives a positive density of complete gaps containing $h$ unknown pairs. With $s=o(n)$ gaps, the excess is at least $\sum_a u_a-2s=\lfloor m/2\rfloor-2s$. The first potentially modified decision is $x_{q-1}$, at fine decision index $2q-3>n$. The final restriction makes both replacements below fit in the word.

In each selected gap replace the switch transitions $(q-1,q)$ and $(q+1,q+2)$ independently by $RSSR$, using the transition block indices in parentheses. Each replacement changes only the order of the intermediate pair, respectively $q$ and $q+2$. These two pairs are in the same checkpoint gap. The two signs cancel from the net product in that gap, and all checkpoints and coarse labels agree with the original witness. Both replacements are after the fine replay ends. Hence the modified full word $U$ has a coherent low-return witness and is certified for the explicit list. It has $k+4$ fine returns. Its first late return is at $x_{q-1}$.

For each early return pattern, late position $q$, and initial cell, stop just after that first late return, the $(k+1)$-st return of $U$. These stopped prefixes are pairwise disjoint and number $\Theta(n^{k+1})$, even when several choices of $q$ lie in one checkpoint gap. Let $V$ be the terminal all-switch descendant of each prefix. Then $V$ has exactly $k+1$ returns and follows $U$ in the circular interval order within that prefix. The first later position where $U$ and $V$ differ has a return in $U$. Both descendants have positive phase lengths. Uniformly over prefixes, $|V|=r^{k+1}(1-r)^{L-k-1}/6$ is at least a positive constant times $n^{-(k+1)}$.

If $n^{k+1}D$ does not tend to zero, choose a subsequence where it is bounded below by a positive constant. Put $D_* =\min(D,n^{-(k+1)})$. In each stopped prefix move $\min(D_*,|V|)$ of uniform mass from $V$ to $U$, using constant densities on each affected descendant. The cumulative signed change lies in $[0,D_*]$ and vanishes at every prefix endpoint, so even circular intervals crossing the origin have discrepancy at most $D_*$. No low-return interval is altered. The total added mass in certified intervals with $k+4$ returns is bounded below by a positive constant on the subsequence. The unaltered good low-return intervals already have mass tending to $F_k$. This yields a certified probability with upper limit strictly above $F_k$. Off the subsequence one can use the uniform law.

**Reading density and bounded exceptions.**

The first-order reading cost for attaining the $n^kD\to0$ scale is $m/4$. For the upper bound, let $M=\lfloor m/2\rfloor$ be the number of unknown pair orders. The first positive cut can include all known orders and the first two unknown orders, or just one if $M=1$. Place subsequent cuts after each two remaining unknown orders and at the end. This uses exactly $\lceil M/2\rceil$ positive cuts, counting the final reading. For the lower bound, if $s\le(1/4-\varepsilon)m$ along any infinite subsequence for a fixed $\varepsilon>0$, then $\sum_a(u_a-2)_+\ge M-2s\ge 2\varepsilon m-1$ there. The two-reversal proof applies on that subsequence with $D=n^{-(k+1)}$. This sequence satisfies $n^kD\to0$, yet the resulting admissible laws fail to transfer the uniform optimum. Thus a schedule guaranteeing that scale must satisfy $\liminf s/m\ge1/4$.

**A transfer bound for arbitrary fixed schedules.**


Mark a fine decision with index $i$ if either of the axes $A_i,A_{i+2}$ is in an unknown pair in a gap with $u_a\ge3$. There are at most $4\sum_{a:u_a\ge3}u_a\le12E$ marked positions, since each unknown pair contains two axes and each axis occurs in at most two such comparisons. The bit at an unmarked position is the equality test $A_i=A_{i+2}$. For a certified word fix one low-return witness. Its known pairs agree with the word. Its short gaps permit at most $2^k$ joint choices of orientations by the short-gap argument, even in the presence of long gaps. Given the witness and these choices, every unmarked decision is determined. Set all marked decisions to switches to obtain one reference bit sequence for each choice. If no marked positions return up to a given stopping point, this reference agrees there with the certified word. The reference need only record bits and need not be realizable as a word with the given coarse labels.

Apply the stopping argument of the [joint replay transfer theorem](https://github.com/the-omega-institute/trureturing-books/blob/c6bda2256ce54e401f83d716261865a0cc7ae8b7/books/omega-unification/en/appendix-g-joint-clock-replay.md#pf-ou-joint-clock-resolution) with $p=k+1$. Words with at most $k$ returns give the same upper bound as before. Among the others, the class with a close pair or omitted position among the first $p$ returns has a cover by $O(n^k)$ stopped intervals with $p$ returns. For the class whose first $p$ returns are separated and whose inspected continuation has no return, replay of the coarse projection alone gives the other $O(n^k)$ cover by intervals with $p$ returns. These two covers do not depend on the coherent schedule.

In the remaining class, stop at the first extra return during the at most three inspected decisions after the $p$-th return. There are $p+1$ returns in this prefix. If any of its first $p$ returns is marked, there are $O(E n^{p-1})$ ways to choose those first $p$ positions and only three possible offsets for the last. If just the extra return is marked, choose it and its distance from the preceding return in $O(E)$ ways and the other $p-1$ positions in $O(n^{p-1})$ ways. The initial pair gives a factor of six. If none is marked, choose a witness in $O(n^k)$ ways and a reference sequence in at most $2^k$ ways per witness. Stopping that sequence at its $(p+1)$-st return gives at most one interval. The remaining class therefore occupies at most $O(n^k(1+E))$ stopped intervals with $p+1$ returns.

The high-return mass is bounded by $O(n^k(r^p+D)+n^k(1+E)(r^{p+1}+D))$. Since $p=k+1$, $nr\to\lambda$ and $E=O(n)$, the uniform contributions vanish. The discrepancy contributions vanish under the stated condition. The same explicit list gives the lower bound on good low-return intervals because $n^kD\to0$. For bounded $E$, the critical-law construction used in the short-gap case still proves necessity, since certified replay remains a subset of projected replay.

:::
