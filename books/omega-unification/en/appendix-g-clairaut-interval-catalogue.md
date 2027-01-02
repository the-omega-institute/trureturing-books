# A common Clairaut catalogue for interval reports

A reported first scalar may determine an interval of possible exact readings. How much normalized loss is unavoidable when one catalogue must work throughout those intervals? The answer counts two ways to lose a reading at the same axis parameter. A first scalar can approach zero, or a positive first scalar can make the second scalar approach zero. Even if every point sample has a small feasibility threshold, the common threshold can be larger.

## Model and exact threshold

Use the [finite-sample strict test](https://github.com/the-omega-institute/trureturing-books/blob/7c6125dcbd600612215a2fc08159c86568350a38/books/omega-unification/en/appendix-g-clairaut-critical-zero-sample.md) and band index $j$. Fix $r>0$, $\lambda=\sqrt2$, $b=\log\lambda$, $0<\sigma<b/3$, and $t>1$. For $0<\zeta<1$, write $-\log\zeta=(j-1)b+s$ with $j\ge1$ and $0\le s<b$. The test $\Psi_t(\zeta)$ equals one exactly when
$$
 \sigma<s<b-\sigma,\qquad
 A_j(s)=\sqrt{1+\frac{(1+\lambda^j/(2r))^2}{e^{2s}-1}}>t .
$$
The endpoints $0,1$ and all equalities are rejected. Write $A=\{z:\Psi_t(z)=1\}$. Each band contributes at most one open interval, since $A_j(s)$ decreases in $s$. The centres $m_k=\exp(-(k-1/2)b)$ belong to $A$ for all sufficiently large $k$. For the threshold and stopping theorems, take $t$ large enough that $A\subset(0,1/2)$, as in the finite-sample result. Every accepted first reading is realized by a phase through $z=|\cos\pi x|$.

Let $n\ge1$ labelled occurrences have positive weights $p_i$ summing to one. The report for occurrence $i$ gives a nonempty closed interval $I_i\subseteq[0,1]$ for its exact first reading. Allow all independent choices $z_i\in I_i$, meaning a Cartesian product of possible values, with no probability assumption. Set $w_c(z)=|(1+c)z^2-c|$. For a finite set $F$ of positive band indices let
$$
 \mathcal L(F)=\sup_{\substack{c\in[-1,1]\\ z_i\in I_i}}
 t\sum_{\substack{i:z_i\in A\\w_c(z_i)\in A}}
 p_i\,\mathbf1_{\{j(z_i)\notin F\ \text{or}\ j(w_c(z_i))\notin F\}} .
$$
The same catalogue and axis parameter are used for all occurrences. The loss compares two exact decisions for each possible sample. Only the first scalars are uncertain. The second scalars are determined by those choices and the common axis.

Put $U_i=\overline{I_i\cap A}$, with closure in $[0,1]$, and define
$$
 E=\{i:0\in U_i\},\quad D(z)=\{i:z\in U_i\},\quad c_z=\frac{z^2}{1-z^2},\quad
 S(z)=
 \begin{cases}
 D(z)\cup E,&c_z\in\overline A,\\
 D(z),&c_z\notin\overline A.
 \end{cases}
$$
Write $p(S)=\sum_{i\in S}p_i$.

::: {.theorem #thm-ou-interval-clairaut-feasibility title="Exact Clairaut feasibility threshold for Cartesian interval reports" status="written-proof" proof="pf-ou-interval-clairaut-feasibility" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 1" request="https://github.com/the-omega-institute/trureturing-requests/issues/4788"}
**Theorem 1.** The exact minimum over finite catalogues is
$$
 M_{\rm int}=t\max_{0\le z\le1/2}p(S(z)).
$$
This maximum exists since only finitely many index sets can occur. Some prefix $\{1,\ldots,J\}$ attains the minimum. Thus a finite catalogue is feasible at tolerance $\varepsilon$ exactly when $\varepsilon\ge M_{\rm int}$.
:::

::: {.proof #pf-ou-interval-clairaut-feasibility}
**Proof of necessity.** Fix $F$ and a point $z$ in the maximum. If $z=0$, then $S(0)=E$. Take $c=-m_k$ with $k$ sufficiently large and outside $F$. For every $i\in E$ choose $z_i\in I_i\cap A$ sufficiently close to zero with first index outside $F$. Since $w_{-m_k}(z_i)=m_k+(1-m_k)z_i^2$ and $m_k$ belongs to the open set $A$, the second readings all pass. This gives $\mathcal L(F)\ge t p(E)$.

For $z>0$, choose a sufficiently small accepted centre $m_k$ with $k\notin F$ and set
$$
 c=c_z\pm\frac{m_k}{1-z^2}.
$$
Then $w_c(z)=m_k$. The parameter is interior to $[-1,1]$ since $0<c_z\le1/3$. For each $i\in D(z)$ choose $z_i\in I_i\cap A$ arbitrarily close to $z$. The second readings are then strictly accepted in band $k$, because the centre lies in the interior of its accepted interval.

When $c_z\in\overline A$, the sign and the sufficiently large $k$ can be chosen so that $c\in A$. Indeed $c_z>0$, and in a neighborhood bounded away from zero there are finitely many bands, each with at most one open accepted interval. Hence an entire sufficiently short open interval on at least one side of $c_z$ belongs to $A$. With this choice, for every $i\in E\setminus D(z)$ take $z_i\in I_i\cap A$ sufficiently close to zero. Its first index is outside $F$, and its second reading is accepted by continuity at $w_c(0)=c\in A$. All choices are simultaneous. Thus $\mathcal L(F)\ge t p(S(z))$.

**Proof of attainment.** For each integer $J\ge1$ put $F_J=\{1,\ldots,J\}$. If $\mathcal L(F_J)>M_{\rm int}$ for every $J$, choose for each $J$ a witness with loss strictly above $M_{\rm int}$. Pass to a subsequence with a fixed lost index set $B$ and a fixed designation of one omitted scalar for each lost index. The same subsequence can be taken to converge in $[-1,1]\times\prod_i I_i$ by compactness. Denote the limits by $c$ and $z_i$.

Every omitted scalar tends to zero since its index is greater than $J$. For a first omission this gives $i\in E$ and, since its second readings were accepted, $|c|\in\overline A$. For a second omission we have $z_i\in U_i$ and $(1+c)z_i^2=c$. The latter forces $c\ge0$ and a unique common limiting first reading $z=\sqrt{c/(1+c)}\le1/2$ for all second omissions.

If there is no second omission, $B\subseteq E=S(0)$, since $0\in\overline A$. Otherwise $c=c_z$, and $B\subseteq D(z)$ when there is no first omission. If there is also a first omission then $c=c_z\in\overline A$, so $B\subseteq S(z)$. In every case $tp(B)\le M_{\rm int}$, contradicting the witnesses. Thus a finite prefix attains the minimum. $\square$

**Finite endpoint test.**

The maximum in the threshold formula can be computed by a finite interval sweep. If no report has positive left endpoint, then every nonempty $U_i$ contains zero and the maximum is $p(E)$. In fact a closed interval starting at zero either reduces to $\{0\}$ or contains arbitrarily small accepted centres. Otherwise let $a$ be the smallest strictly positive left endpoint. For $0<z<a$, every member of $D(z)$ already lies in $E$, so this range cannot improve on $S(0)$.

On $[a,1/2]$ only finitely many first bands occur. In each, intersect the open accepted interval with $I_i$ before taking the closure. This order discards a singleton at a rejected endpoint. The resulting closed pieces give $D(z)$. Also $c_z$ increases strictly from $c_a$ to $1/3$ when $a\le1/2$, so the preimage of $\overline A$ on this range consists of finitely many closed intervals. Test their endpoints, the endpoints of the pieces of $U_i$, both ends of the range, and one point in each intervening open interval. Each membership is constant on each open interval. If $a>1/2$, only $S(0)$ is needed. These checks give the exact threshold using real endpoint comparisons.
:::

## A common finite reduction for all tolerances

The threshold theorem gives a prefix attaining the smallest loss. A stronger assertion holds for the count: even when a catalogue has holes, indices beyond a fixed cutoff cannot improve its worst loss.

::: {.theorem #thm-ou-interval-clairaut-common-cutoff title="A common finite cutoff for Clairaut interval catalogues" status="written-proof" proof="pf-ou-interval-clairaut-common-cutoff" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 2" request="https://github.com/the-omega-institute/trureturing-requests/issues/4789"}
**Theorem 2.** There is an integer $J$ depending on the reports and the strict test, but independent of the tolerance, such that for every finite $F$,
$$
 \mathcal L(F)=\mathcal L(F\cap\{1,\ldots,J\}).
$$
In particular the minimum cardinality at every feasible tolerance is attained among subsets of one finite prefix.
:::

::: {.proof #pf-ou-interval-clairaut-common-cutoff}
Truncation can only increase the loss. Suppose no such $J$ works. For each integer $h\ge1$, choose a finite $F^{(h)}$ whose truncation to $\{1,\ldots,h\}$ strictly increases the loss. Choose a witness $c_h,z_{i,h}$ for the truncated set with loss strictly greater than $\mathcal L(F^{(h)})$. There are only finitely many lost subsets of the labelled occurrences. Pass to a subsequence with a fixed lost set $B$, and with
$$
 c_h\longrightarrow c_0,\qquad z_{i,h}\longrightarrow u_i\quad(i\in B).
$$
For $i\in B$ write $v_i=w_{c_0}(u_i)$. All the first and second readings along the subsequence are accepted, so $u_i,v_i\in\overline A$. Pass again to a subsequence on which $c_h$ is identically $c_0$, strictly to its left, or strictly to its right. For each scalar with positive limit we may fix its band index along the subsequence, since only finitely many bands meet a neighborhood bounded away from zero.

We construct, for one sufficiently large $h$, a new common parameter $c'$ and readings in the given reports losing every member of $B$ for the **untruncated** $F^{(h)}$. Write $F=F^{(h)}$. Take $h$ larger than every fixed positive-limit index. All choices below concern only the finite set $B$.

**Two positive limits.** When $u_i,v_i>0$, a missing index for the truncated set is already missing for $F$. Keep the same two accepted indices. The possible parameters for this pair form an interval: the admissible first values in the specified band and $I_i$ form an interval, as do the accepted second values in their band. Fix the sign of the signed second value by subselection. The parameters are the image of the product of these two intervals under
$$
 (z,w)\longmapsto\frac{z^2\pm w}{1-z^2},
$$
intersected with $[-1,1]$. The image is connected by continuity. It contains all the selected $c_h$, so it contains $c_0$ in the constant case and an entire short open interval on the selected side otherwise. We may require $c'$ to lie in all these intervals.

**Positive first limit and zero second limit.** If $u_i>0$ and $v_i=0$, then $c_0>0$ and every such $u_i$ equals $u=\sqrt{c_0/(1+c_0)}$. In a nonconstant case take
$$
 c'=c_0\pm m_k/(1-u^2)
$$
on the selected side, with $k$ arbitrarily large outside $F$. At $u$ the second reading is $m_k$. Because $u\in\overline{I_i\cap A}$, a first reading sufficiently close to $u$ in $I_i\cap A$ gives the same accepted second band $k$. This works simultaneously for all indices of this type. If $c_h=c_0$ identically, then $u$ cannot be the only available first reading near $u$, since the second value there is zero and rejected. The first readings on the subsequence lie in a fixed accepted band and approach $u$ from at least one side. The intersection of that open accepted interval with $I_i$ therefore contains a one-sided interval ending at $u$. On this interval $w_{c_0}$ takes every sufficiently small positive value by continuity and strict monotonicity on the chosen side. We can take $c'=c_0$ and use $m_k$ for the second reading.

**Zero first limit.** Here $i\in E$, so $I_i$ contains $[0,a_i]$ for some $a_i>0$. If $c_0=0$ and the parameters are nonconstant, choose $c'=\pm m_k$ on the selected side, with $k$ sufficiently large. For each such $i$, take a sufficiently small accepted first reading outside $F$ so that the second value is close to $|c'|=m_k$ and accepted. If $c_h=0$ identically, choose a small first reading of residue $b/3$ outside $F$. Its square has residue $2b/3$ and both pass for large enough index.

It remains to handle $u_i=0$ and $c_0\ne0$. Near $(c_0,0)$ we have
$$
 w_c(z)=|c|-\operatorname{sgn}(c_0)(1+c)z^2.
$$
The limit $|c_0|$ is in $\overline A$ and is positive, so locally it is either interior to $A$ or an endpoint of a single accepted interval. In the interior case, every sufficiently close $c'$ works with sufficiently small accepted first readings outside $F$. At an endpoint, if the change in $w_{c_0}$ for small positive $z$ points into that interval, first choose a small accepted $z$ outside $F$ in $I_i$. Its second reading remains accepted for every sufficiently close $c'$, including $c_0$. Otherwise the change points out of the interval. The sequence of accepted second readings then forces $|c_h|$ to be strictly inside the interval for large $h$. This excludes the constant case and guarantees that $|c'|$ is inside for all sufficiently close parameters on the selected side. For each such $c'$ take the first reading sufficiently small and outside $F$.

These conditions are compatible. The two-positive case and the zero-first case at nonzero $c_0$ impose only sufficiently small neighborhoods on the selected side or the point $c_0$ itself. If a special sequence of $c'$ is required, the positive-first cancellation sequence requires $c_0>0$ and the zero-first sequence requires $c_0=0$, so they never compete. Choose $k$ sufficiently large to meet all restrictions. The independent choices in the reports now yield loss at least $t p(B)$ for $F$, a contradiction. This proves the reduction. $\square$

The result is an existence theorem for a common index bound. It does not give a bit-complexity bound for finding the smallest cutoff or for exact comparisons of real endpoints.
:::

## Computing the smallest catalogue by finite upper and lower tests

The preceding argument also gives a stopping rule. Its input is a collection of exact intervals and weights. Treat comparisons between the explicit real endpoints as exact operations.

For a positive integer $h$ put $D_h=\{1,\ldots,h\}$ and $A_h=\{z\in A:j(z)\in D_h\}$. Use two tests on $F_0\subseteq D_h$.

* In the lower test count losses only when **both** scalars are in $A_h$. Denote the worst loss by $L_h^-(F_0)$.
* In the upper test count losses using $A_h\cup(0,\lambda^{-h})$ as the accepted set. Every scalar in the added interval is treated as omitted. Denote the worst loss by $L_h^+(F_0)$.

The finite indices retain their original decisions in both tests. A scalar equal to zero is rejected. For every finite $F$,
$$
 L_h^-(F\cap D_h)\le\mathcal L(F)\le L_h^+(F\cap D_h).
$$
The lower bound counts only genuine losses. For the upper bound every accepted scalar of index greater than $h$ is positive and less than $\lambda^{-h}$, so any genuine loss is counted.

::: {.theorem #thm-ou-interval-clairaut-stopping-rule title="A terminating two-test certificate for the smallest Clairaut interval catalogue" status="written-proof" proof="pf-ou-interval-clairaut-stopping-rule" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 3" request="https://github.com/the-omega-institute/trureturing-requests/issues/4790"}
**Theorem 3.** For all sufficiently large $h$, the upper inequality is an equality simultaneously for every finite $F$. At any feasible tolerance, the least cardinalities satisfying the two tests eventually coincide with the true optimum. A minimizing set for the upper test at the first coincidence is optimal for the original problem.
:::

::: {.proof #pf-ou-interval-clairaut-stopping-rule}
If the upper inequality is strict for arbitrarily large $h$, select witnesses as in the common finite reduction. Positive-limit scalars eventually lie outside the added interval, hence in fixed genuine accepted bands on a subsequence. The two-positive case and the positive-first cancellation case proceed with those bands. In the latter case a second reading in the added interval is still strictly positive. This suffices for the constant-parameter argument that the first reading approaches its limiting value along a nonempty interval on one side.

A first reading tending to zero is also strictly positive. Its report therefore contains an interval $[0,a_i]$ with $a_i>0$, even if the original sequence used only added values. Hence $i\in E$ by the existence of arbitrarily small genuine centres. If the limiting parameter is nonzero, the second readings eventually belong to genuine intervals, so the same endpoint argument applies. At zero the earlier explicit choices provide genuine accepted readings for both scalars. Thus the simultaneous replacement produces a genuine loss at least that of the witness, a contradiction. This proves the asserted equality. It also recovers the preceding reduction by applying the equality to $F$ and to $F\cap D_h$.

Let $N$ denote the optimum at a feasible tolerance. Define $N_h^\pm$ by minimizing $|F_0|$ over the corresponding feasible subsets of $D_h$, with empty minimization interpreted as $+\infty$. The inequalities give $N_h^-\le N\le N_h^+$. The upper equality gives $N_h^+=N$ for all sufficiently large $h$.

For the lower test, if $N_h^-<N$ along an unbounded sequence, choose a feasible subset of size at most $N-1$ at each such $h$. Pass to a subsequence on which membership of each fixed index eventually stabilizes, by successive extraction and a diagonal subsequence. The limiting set has at most $N-1$ members, since any $N$ distinct members would eventually occur together. If this set failed the original tolerance, one witness would use only finitely many positive band indices. For large $h$ all these decisions are included in the lower test and have stabilized. The same witness would violate the lower test, a contradiction. When $N=0$ the lower equality is immediate. This proves eventual coincidence, including at the exact feasibility boundary. $\square$

For either test the finite computation is as follows. For each report intersect its interval with each allowed first component. Pair the resulting nonempty interval with every allowed second component for which at least one index is omitted. The added interval in the upper test counts as one omitted component. For either sign the possible parameters are the image under $(z,w)\mapsto(z^2\pm w)/(1-z^2)$ intersected with $[-1,1]$. The image is an interval with endpoints obtained from the corners, since the map is monotone in each variable for $0<w<1$. Strict endpoints and singleton reports are retained according to whether the corner values are attained. For each occurrence take the union of its intervals. Sweep their endpoints and the intervening open intervals, counting a weight only once at any parameter. Independent choices within the reports make this the exact worst loss for the test.

First check feasibility by the threshold formula. For feasible input, compute $N_h^-$ and $N_h^+$ successively until they agree. The upper-test catalogue and the lower-test exclusions of smaller sets give finite certificates. No estimate for the running time or the bit complexity of real comparisons is used.
:::

## Why independent pointwise calibration can fail

Take two equal weights and let $z_*=\exp(-(j-1)b-b/3)$ for a sufficiently large $j$. Its residue is $b/3$, and the residue of $z_*^2$ is $2b/3$. Both lie strictly between $\sigma$ and $b-\sigma$. For $c_*=z_*^2/(1-z_*^2)$, the residue is $2b/3+\log(1-z_*^2)$ for all sufficiently large $j$, still strictly inside the trim. Both $z_*$ and $c_*$ therefore pass the threshold for large $j$.

Take $I_1=[0,z_*/2]$ and $I_2=\{z_*\}$. The intervals are disjoint, so each individual sample has maximum accepted atomic mass $1/2$. The second occurrence always passes, and every accepted first reading can be cancelled. Thus the pointwise feasibility threshold is exactly $t/2$ for every possible sample. Yet $E=\{1\}$, $D(z_*)=\{2\}$ and $c_*\in A$. Hence $M_{\rm int}=t$. A catalogue cannot reach tolerance $t/2$ uniformly over these intervals.

For singleton intervals $E$ is empty and the theorem recovers the finite-sample threshold. For a family of reports separated from zero, only the simultaneous intersection of the closed accepted portions matters. In the general case the condition $c_z\in\overline A$ determines whether the near-zero group can contribute at the same parameter as the positive group. This is a statement about the robust choice of a catalogue for a Cartesian set of possible phase readings. It makes no assumption that actual zero ordinates can vary independently within such intervals.

## A two-report certificate with a hole

Take $r=1$, $t=6$, $\sigma=b/8$, two weights $1/2$, and
$$
 I_1=[74/1000,75/1000],\qquad I_2=[37/1000,375/10000],
 \qquad \varepsilon=3.
$$
Both reports are strictly inside accepted intervals, in bands 8 and 10 respectively. The exact minimum cardinality is **16**, attained by $\{2,\ldots,18\}\setminus\{14\}$. The finite-test inequalities in this example follow directly from the strict acceptance rule at $t=6$. Indeed any finite set can lose a single accepted occurrence by sending its second value to an omitted high-band centre. Thus the loss is at least $3$, and the certificate below gives a set attaining $3$.

At $h=21$ the two tests have a short certificate. For a joint witness with second indices $k_1,k_2$, avoiding the loss of both occurrences means retaining all of $\{8,k_1\}$ or all of $\{10,k_2\}$. Equivalently, the catalogue must meet every pair in $\{8,k_1\}\times\{10,k_2\}$. Use 0 for the added component in the upper test, which cannot be retained. A pair $(j,j)$ or $(0,j)$ forces $j$.

For reproducibility, the accepted interval in band $j$ is $(l_j,u_j)$ when $l_j<u_j$, where
$$
 l_j=\max\left\{2^{(1-8j)/16},
 \frac{2^{(1-j)/2}}{\sqrt{1+(1+2^{j/2}/2)^2/35}}\right\},\qquad
 u_j=2^{(7-8j)/16}.
$$
Use $j=1,\ldots,21$ and in the upper test include $(l_0,u_0)=(0,2^{-21/2})$. For each report $[a,d]$ and each nonempty second interval $(l,u)$, use the following two open parameter intervals:
$$
 \left(\frac{a^2+l}{1-a^2},\frac{d^2+u}{1-d^2}\right),\qquad
 \left(\frac{a^2-u}{1-a^2},\frac{d^2-l}{1-d^2}\right).
$$
For each pair of intervals, one per report, insert the four index pairs above exactly when the larger lower endpoint, including $-1$, is strictly below the smaller upper endpoint, including $1$. Treat pairs as unordered, remove repetitions, and discard pairs already met by forced indices. This gives the following lists.

* Lower test. Forced indices are $2,\ldots,12,18$. Remaining pairs are $(13,14),(13,15),(14,15),(14,16),(15,17),(15,19),(16,20),(16,21),(17,20),(17,21)$.
* Upper test. Forced indices are $2,\ldots,12,16,17,18$. Remaining pairs are $(13,14),(13,15),(14,15),(15,19)$.

All inequalities in these lists can be checked using rational enclosures. For each $2^{a/16}$ use consecutive multiples of $10^{-20}$ bracketing it, by comparing sixteenth powers to $2^a$. For the square root use the same grid with squared comparisons at both ends of its input enclosure. Take the lower numerator over the upper denominator and conversely for the division in $l_j$. These bounds separate the endpoint comparisons.

The lower list forces twelve indices. Its triangle on $13,14,15$ requires two more, and the disjoint pairs $(16,20)$ and $(17,21)$ require another two outside the triangle. The stated catalogue meets the entire upper list by including $13,15$ in addition to the fourteen forced indices. The two certificates therefore match at 16.
