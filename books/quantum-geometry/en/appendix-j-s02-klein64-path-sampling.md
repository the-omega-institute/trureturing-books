# J.2 Independent cell draws over an infinite history {#sec-klein64-path-sampling}

Suppose every ideal reading lies on the diagonal, while an instrument reports an off-diagonal cell with probability $1/1000$ on each independent draw. A single reading rarely reveals the discrepancy. After $T$ draws the probability of seeing it at least once is $1-(999/1000)^T$. Extending a one-step experiment to an entire history therefore requires accounting for the error introduced at every step. [The single-draw experiment in §39.11](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#sec-ch39-11-2)

Let $R$ be an unknown density matrix of dimension $d=8$, with populations $p_i=R_{ii}$. Fix the cumulative coherence retention $r_k\in[0,1]$ at each step $k$. The cell-selection model in [§39.11](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md) assigns weight $p_i^2$ to a diagonal address and $r_k^2|R_{ij}|^2$ to an off-diagonal address. Dividing by the total weight $Z_k$ gives a distribution $q_k$. Independent draws give the product of these distributions on paths.

For the following manual derivation, each attempt receives at most $n$ independent copies of the **original state** $R$. Joint measurements are allowed. Every attempt must succeed with probability at least $a>0$ at every step and on every input. A rejection can be retried with fresh copies. Different steps have independent preparations and randomness. The instrument knows the step number and retention, and carries no measurement record from one step to the next. The path consists of the accepted outcomes. We compare path distributions by total variation, the supremum of $|\Pr(A)-\widetilde{\Pr}(A)|$ over events $A$.

## Preserving the diagonal readings

Take $n\ge2$. Diagonal readings persist even when all coherence is lost, so it pays to give them an exact measurement. Set $b=(n+d-1)/(n-1)$ and choose between two experiments with odds $1:b$.

1. Measure two copies separately in the computational basis. Output $(i,i)$ when the results match at $i$, an event of probability $p_i^2$. Reject a mismatch.
2. On $n$ copies set $A_{ij}=\sum_{u=1}^n (|j\rangle\langle i|)_u$, with the subscript indicating the copy on which the operator acts. Use the measurement effects $E_{ij}=A_{ij}^*A_{ij}/[n(n+d-1)]$ and assign the remaining effect to rejection. Discard diagonal results and accept each off-diagonal result with independent probability $r_k^2$.

To check the second measurement, expand $\sum_{ij}A_{ij}^*A_{ij}$. Terms on the same copy sum to $ndI$. Each ordered pair of distinct copies contributes the operator that swaps the two registers. Every swap is bounded above by $I$, so the effects sum to at most $I$. For a fixed $(i,j)$ the same-copy terms in the expectation of $A_{ij}^*A_{ij}$ contribute $np_i$, and the distinct-copy terms contribute $n(n-1)|R_{ij}|^2$.

Combining the experiments and removing their common factor $1/(1+b)$ gives accepted weights

$$
w_{ii}=p_i^2,\qquad
w_{ij}=r_k^2\left(|R_{ij}|^2+\frac{p_i}{n-1}\right)\quad(i\ne j).
$$

Each attempt succeeds with probability at least $1/[d(1+b)]$. To reach a higher fixed threshold $a<1$, group $m$ independent attempts, returning the first success and rejecting only when all $m$ fail. Since $1+b\le d+2$, it suffices to choose $m$ such that $1-(1-1/[d(d+2)])^m\ge a$. Each group costs at most $mn$ copies and has the same conditional output law.

## One input attains the bound at every horizon

The excess off-diagonal weight at step $k$ sums to $e_k=(d-1)r_k^2/(n-1)$. The observed law thus draws from the ideal law with probability $Z_k/(Z_k+e_k)$ and otherwise from the excess weights. Couple the ideal and observed draws by using the same sample in the first case. With $Z_k\ge\sum_i p_i^2\ge1/d$, this bounds the probability of any discrepancy in the first $T$ steps.

The maximally mixed state $R=I/d$ attains the bound. Its ideal paths stay on the diagonal. Every off-diagonal reading comes from the excess component, while on all-diagonal paths the observed law is the ideal law times the product of the ideal-component probabilities. For this instrument, even with step-dependent budgets $n_k\ge2$, the exact worst-case error is therefore

$$
\sup_R d_{\rm TV}\!\left(\bigotimes_{k=1}^{T}\widetilde q_k,\bigotimes_{k=1}^{T}q_k\right)
=1-\prod_{k=1}^{T}\left(1+\frac{d(d-1)r_k^2}{n_k-1}\right)^{-1}.
$$

For countably many steps, the same coupling and the event of ever reporting an off-diagonal cell give the infinite product. Its associated error is strictly below one exactly when $\sum_k r_k^2/(n_k-1)<\infty$. For a fixed budget $n_k=n$ and square-summable retention, the entire path error is bounded by $d(d-1)\sum_k r_k^2/(n-1)$. For example, with $n=57$, full retention ($r_k=1$) gives worst-case error $1-2^{-T}$. Retaining half the coherence at each step gives $r_k=2^{-k}$, starting at $k=1$. Even on the infinite path the error is then at most $\sum_{k\ge1}4^{-k}=1/3$.

## When every memoryless sampler is distinguishable

Suppose $\sum_k r_k^2=\infty$. Fix any finite uniform budget $n$ and any acceptance threshold $a>0$. Compare $R_0=I/8$ with $R_1=(I+J)/16$, where every entry of $J$ is one. Both are full rank and $R_1^{\otimes n}\le(9/2)^n R_0^{\otimes n}$. The joint event of success and an off-diagonal report has a positive measurement effect at each step. Taking its trace pairing with the two inputs and dividing by the respective success probabilities bounds the conditional off-diagonal probabilities by $v_k^1\le(9/2)^n v_k^0/a$. A device using fewer copies can ignore the extras.

If $\sum_k v_k^0=\infty$, the instrument reports off-diagonal cells infinitely often on $R_0$ with probability one, while the ideal path is always diagonal. If that sum is finite, then $\sum_k v_k^1<\infty$, so almost surely the instrument makes only finitely many off-diagonal reports on $R_1$. Its ideal off-diagonal probability, however, is $7r_k^2/(4+7r_k^2)\ge 7r_k^2/11$. Independent ideal draws therefore leave the diagonal infinitely often with probability one. For the summable case the chance of any occurrence in a tail is bounded by the tail sum. In the divergent case the product of all the nonoccurrence probabilities beyond any given step is zero.

Consequently, for $0<a<1$, a sequence of memoryless instruments can approximate the infinite path uniformly over all inputs as the per-attempt budget grows **if and only if** $\sum_k r_k^2<\infty$. In the divergent case each instrument of finite uniform budget has path error one on at least one of the two displayed states.

**Requiring an output on every attempt ($a=1$) changes the answer.** Restrict the inputs to $R_p=\operatorname{diag}(p,1-p,0,\ldots,0)$. At each step the probability $f_k(p)$ of reporting $(0,0)$ is a polynomial of degree at most $n$. Grouping the diagonal entries of the measurement effect by the number of zeros in the input basis word gives its degree-$n$ Bernstein coefficients, all in $[0,1]$. The Cesàro averages over the first $T$ steps thus admit a coefficientwise convergent subsequence with a polynomial limit $f$. The ideal frequency $g(p)=p^2/[p^2+(1-p)^2]$ is nonpolynomial, so $f(p)\ne g(p)$ for some rational $0<p<1$. Choose subsequence lengths $T_j\ge2^j$. The empirical average of the independent indicators has variance at most $1/(4T_j)$. Chebyshev's inequality and summability imply that the observed frequency along this subsequence converges almost surely to $f(p)$ under the instrument and to $g(p)$ under the ideal law. These frequency events distinguish the two paths with worst-case total variation one under every retention schedule. Instruments that carry information between steps require a separate analysis.
