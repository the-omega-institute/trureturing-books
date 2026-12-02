# D.8.1 Inferring Height Reuse from Agreement Records

For $p=2,3,5,7,11,13$, compare the corresponding signs of two words and keep the prime label on each agreement bit. Every sign in the first word uses $\Gamma$. The second word reuses $\Gamma$ on a hidden subset $M$ and uses the same independent draw $\Gamma'$ at all remaining positions. Both draws sample the positive zero ordinates up to $T$ uniformly with multiplicity and are independent of $M$. Conditional on $M,\Gamma,\Gamma'$, the twelve signs are independent. A sign at prime $p$ assigned ordinate $\gamma$ has mean $\cos(\gamma\log p)$.

## Labeled readings at a finite cutoff

At a finite cutoff the common height still correlates the positions. Encode agreement by $o_i=+1$ and disagreement by $o_i=-1$. For a set $S$ of positions let $\chi_S(o)=\prod_{i\in S}o_i$. Write $c_S(h)=\prod_{i\in S}c_i(h)$ and $d_S(k)=\prod_{i\in S}d_i(k)$ for the products of conditional means, with empty product one. Here both preparations use $c_p(h)=d_p(h)=\cos(h\log p)$.

::: {.theorem #ou-agreement-finite-walsh-moment title="Agreement moments with fixed shared positions" lean="D5/S3/TotalVariation/SharedHeightAgreement.agreement_walsh_moments"}
Fix the shared set $M$ and draw independent heights $h,k$ with finite supports. Given these heights, the sign coins are independent. The first word uses mean $c_i(h)$ at every position. The second uses $c_i(h)$ on $M$ and $d_i(k)$ elsewhere. The agreement record has moments
$$
\mathbb E[\chi_S(o)\mid M]=\mathbb E_h[c_S(h)c_{S\cap M}(h)]\,\mathbb E_k[d_{S\setminus M}(k)].
$$
:::

::: {.proof #proof-ou-agreement-finite-walsh-moment}
Given the two heights and the reuse mask, the agreement sign at each position is the product of two independent sign coins. Multiply the conditional means over $S$ and collect the factors depending on $h$ and $k$. Independence of the two heights factors the resulting average. The full proof is checked by the Lean kernel.
:::

::: {.theorem #ou-agreement-finite-cell-recovery title="Recovering the probability of each agreement word" lean="D5/S3/TotalVariation/SharedHeightAgreement.agreement_cell_reconstruction"}
With $n$ positions in the same setting, the conditional probability of a particular record $r\in\{-1,+1\}^n$ is
$$
\Pr(o=r\mid M)=2^{-n}\sum_{S\subseteq\{1,\ldots,n\}}\chi_S(r)\,\mathbb E_h[c_S(h)c_{S\cap M}(h)]\,\mathbb E_k[d_{S\setminus M}(k)].
$$
:::

::: {.proof #proof-ou-agreement-finite-cell-recovery}
The indicator of the record $r$ is $\prod_i(1+r_i o_i)/2^n$. A term in its expansion corresponds to a subset $S$ and equals $\chi_S(r)\chi_S(o)/2^n$. Take the conditional expectation and insert the preceding moment formula. The full proof is checked by the Lean kernel.
:::

With columns indexed by $M$ and rows by $r$, this gives every entry of the actual finite-cutoff channel.

At which cutoffs do those records determine the probability of every reuse mask? Write $z=(h,k)$ for the two sampled heights and let $w_z$ be their common law across masks. The law is normalized and the height draws are independent of the mask. At prime $i$, the agreement sign has conditional mean $x_i(z)=c_i(h)d_i(k)$ when refreshed and $y_i(z)=c_i(h)^2$ when reused. The matrix $B$ with row $S$ and column $M$ gives the conditional moment of $\chi_S$ for mask $M$. With the same subset order on both axes, its determinant factors as
$$
 \det B=\prod_{S}\delta_S,\qquad
 \delta_S=\sum_z w_z\prod_{i\in S}(y_i(z)-x_i(z)).
$$
The empty factor is one. On the full probability simplex of masks, the moment map is injective exactly when every nonempty factor is nonzero. Walsh inversion gives the same criterion for the distribution of the observed words. [Frozen determinant](lean:D5/S3/TotalVariation/HeightReuseIdentifiability.mask_moment_determinant) · [Frozen simplex criterion](lean:D5/S3/TotalVariation/HeightReuseIdentifiability.mask_moment_identifiability)

With only the first positive ordinate, refreshing and reusing give the same conditional mean and every nonempty factor vanishes. Including the second ordinate gives $28$ negative factors and all others positive. The earliest inclusive cutoff that identifies the full mask law is therefore the second positive ordinate. For the six primes here, all factors are positive at $T=200$ (79 ordinates) and $T=600$ (341 ordinates). The smallest in each case comes from the set of all six primes. It is about $0.003100$ and $0.004218$, respectively. Thus both finite experiments distinguish every pair of mask laws. [Finite calibration](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7311628417)

`ARGUED` Under [@thm-ou-ch03-imported-rh], the ratio $x^\rho/\sqrt{x}$ gives the phase $x^{i\gamma}$. The [sharp-cutoff estimate in Appendix C.1](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff) gives a product uniform limiting law for the six distinct prime phases. Thus the six agreement bits are independent given $M$ in the limit. With rows ordered as disagreement and agreement, and columns as fresh and reused, the single-bit channel and its inverse are
$$
K=\begin{pmatrix}1/2&1/4\\1/2&3/4\end{pmatrix},\qquad
K^{-1}=\begin{pmatrix}3&-1\\-2&2\end{pmatrix}.
$$
The limiting six-bit channel is $K^{\otimes6}$. At a sufficiently large finite cutoff the actual channel is close enough to this invertible matrix to remain invertible. Calibrating that matrix allows the joint law of the labelled records to determine all $64$ mixing weights.

What precision does the inversion require? For a finite real matrix $L$, put $\|e\|_{\mathrm{TV}}=\tfrac12\sum_i|e_i|$. A zero-sum error of unit norm is the difference of two probability vectors, so $Le$ is a convex combination of column differences. Conversely, the difference of two point masses realizes any given column difference. Thus for $C\ge0$ the inequality $\|Le\|_{\mathrm{TV}}\le C\|e\|_{\mathrm{TV}}$ holds for every zero-sum error exactly when every pair of columns has total variation distance at most $C$. [Frozen column-distance criterion](lean:D5/S3/TotalVariation/HeightReuseInverseGain.signed_gain_iff_columns)

::: {.theorem #ou-agreement-tensor-inverse-gain title="Tensor inverse gain for agreement records" lean="D5/S3/TotalVariation/HeightReuseInverseGain.height_reuse_tensor_gain"}
For $n+1$ positions put $V=(K^{-1})^{\otimes(n+1)}$, where $n$ is a nonnegative integer. For $C\ge0$, the inequality $\|Ve\|_{\mathrm{TV}}\le C\|e\|_{\mathrm{TV}}$ holds for every zero-sum real error $e$ if and only if $4\cdot5^n\le C$.
:::

::: {.proof #proof-ou-agreement-tensor-inverse-gain}
The absolute column sum for $k$ agreements is $5^{n+1-k}3^k$. The all-disagreement column and a column with one agreement have opposite signs in every row and have the two largest masses. Their total variation distance is $(5^{n+1}+3\cdot5^n)/2=4\cdot5^n$, which bounds every other pair and is attained here. The full proof is checked by the Lean kernel.
:::

At six positions an inverse-matrix column with $k$ agreements has $\ell^1$ norm $5^{6-k}3^k$. The all-disagreement column $v_0$ and the column $v_1$ for agreement only at prime $13$ have opposite signs in every corresponding entry. They give $(5^6+3\cdot5^5)/2=12500$. Starting from the uniform mixture $u$, the weights of $u+(v_0-v_1)/10^5$ have minimum $1181/200000$. The two mixtures are $1/8$ apart in total variation and their record laws are only $10^{-5}$ apart. The gain for a calibrated finite channel tends to this limiting value as the cutoff increases. At the two finite cutoffs, all column pairs of the calibrated inverse give maximum gains of about $87890.55$ and $49121.21$. In each case the unique maximizing unordered pair consists of all disagreements and agreement only at prime $13$. [Six-bit channel derivation and exact example](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7306051951)

Return to the limiting experiment with gates independent conditional on the reuse mask, and retain the six gate labels. At finite cutoff, apply the reporting flips to the calibrated joint channel above. Suppose the agreement bit at gate $i$ flips independently with calibrated probability $\eta_i\in[0,1]$, independently of the mask and phases. An observed agreement now has probability $1/2$ at a fresh gate and $3/4-\eta_i/2$ at a reused gate. At $\eta_i=1/2$ these two columns coincide, so the reuse status there cannot be recovered. For $\eta_i>1/2$, complement the reported bit to obtain rate $1-\eta_i$. With the resulting rates below $1/2$, put $t_i=2/(1-2\eta_i)$ and $w_i=1+2t_i$. In column order disagreement, agreement, the single-gate inverse has rows $(1+t_i,1-t_i)$ for refresh and $(-t_i,t_i)$ for reuse. If $j$ has a largest rate, the sharp amplification of zero-sum errors in total variation for the product inverse is $\prod_i w_i-\prod_{i\ne j}w_i$. The extremal reports are all disagreements and agreement only at gate $j$. At a ten-percent flip rate at every gate the gain rises from $12500$ to $6^6-6^5=38880$. [Frozen single-gate inverse](lean:D5/S3/TotalVariation/HeterogeneousHeightReuseNoise.inverse_gate_cancels_flips) · [Frozen sharp gain](lean:D5/S3/TotalVariation/HeterogeneousHeightReuseNoise.heterogeneous_reporting_gain)

## Keeping only the agreement count

Suppose the observer keeps only the number of agreements among the six gates. Write $p_k$ for the probability of exactly $k$ agreements. In the homogeneous limiting experiment with $\eta_i=0$ at every gate and with gates independent given the mask, the coefficient of $X^j$ in $\sum_{k=0}^6 p_k(3-2X)^{6-k}(2X-1)^k$ gives the probability that exactly $j$ gates reused the height. A fresh gate contributes an expected factor of $1$, and a reused gate contributes $X$, for any initial law of the labeled mask. Two masks that each reuse one height at a different prime have identical count readings. For zero-sum errors in the count distribution, the sharp inverse gain in total variation is again $4\cdot5^5=12500$, attained by the difference between the zero-agreement and one-agreement columns. The finite-cutoff experiment with a shared ordinate uses its own calibrated channel. [Frozen count reconstruction](lean:D5/S3/TotalVariation/HeightReuseCountReadout.count_law_reconstruction) · [Frozen sharp count gain](lean:D5/S3/TotalVariation/HeightReuseCountReadout.count_inverse_gain)

The raw count can conceal more when flip rates differ. Write $M$ for the reused set, $K$ for the reported count and $\delta_i=(1-2\eta_i)/4$. At rates $0,1/10$ on two gates, always reusing gate two gives count probabilities $(3/20,1/2,7/20)$. The same count law results from reusing only gate one with probability $4/5$ and refreshing both otherwise. With a common nonzero $\delta$, the count still recovers the whole reuse-count law. In its decoding polynomial replace the disagreement and agreement factors $3-2X,2X-1$ by $1+t(1-X),1-t(1-X)$ respectively, where $t=1/(2\delta)$. Conditional on a fresh gate the expected factor is $1$, and on a reused gate it is $X$.

A polynomial records the count distribution. For a reused set $R\subseteq I$, let $F_R(z)=\prod_{i\in I}[B(z)+\mathbf 1_{i\in R}\delta_i(z-1)]$, where $B(z)=(1+z)/2$. Give each set a real weight $w_R$ and write $G_w=\sum_R w_R F_R$. For probability weights, $G_w$ is the generating function of the reported count $K$ in the product limit.

::: {.lemma #ou-raw-count-parity title="Full-reuse weight from count parity" lean="D5/S3/TotalVariation/HeterogeneousCountIdentifiability.observed_parity"}
For a finite gate set $I$, real contrasts $\delta_i$ and real weights $w_R$, one has $G_w(-1)=w_I\prod_{i\in I}(-2\delta_i)$.
:::

::: {.proof #proof-ou-raw-count-parity}
At $z=-1$ each refreshed gate has factor $B(-1)=0$. Only the full-reuse term can survive. The full proof is checked by the Lean kernel.
:::

::: {.theorem #ou-raw-count-identifiability title="Reuse-count statistics identifiable from the agreement count" lean="D5/S3/TotalVariation/HeterogeneousCountIdentifiability.count_identifiability"}
Let $d=|I|$ and $f:\mathbb N\to\mathbb R$. Any two mask probability laws with the same $G_w$ have the same $\mathbb E f(|M|)$ if and only if $f$ satisfies the following condition. If some $\delta_i=0$, then $f(0)=\cdots=f(d)$. If all contrasts are nonzero and equal, every $f$ qualifies. If all are nonzero and two differ, then $f(0)=\cdots=f(d-1)$, with $f(d)$ free.
:::

::: {.proof #proof-ou-raw-count-identifiability}
At zero contrast, toggling the gate leaves its factor unchanged. Comparing masks gives $f(r+1)=f(r)$ for each adjacent pair of counts. At a common nonzero contrast the preceding decoding polynomial recovers the reuse-count law. For two gates $i,j$ with different contrasts, choose $R$ containing neither. Expanding the generating functions gives $\delta_j F_{R\cup\{i\}}-\delta_i F_{R\cup\{j\}}+(\delta_i-\delta_j)F_R=0$. The coefficients sum to zero. Normalizing the positive and negative parts gives two mask laws with the same count distribution, forcing $f(r+1)=f(r)$ for $0\le r\le d-2$. Conversely, the parity identity recovers the full-reuse probability from $\mathbb E[(-1)^K]$, which suffices to evaluate any such expectation. The full proof is checked by the Lean kernel. [Exact example and derivation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7315911855)
:::

In the conditional product model above, consider $d\ge1$ gates. If each gate retains its label for calibration but the recorder reports only the sum of the output bits, can we recover the complete reuse-count law? Require each binary randomization to preserve a fair bit, with independent random choices at the gates. Such a map flips bit $i$ with some probability $b_i$, giving effective contrast $(1-2b_i)\delta_i$. The raw-count criterion shows that the entire reuse-count law is recoverable exactly when these contrasts equal a common nonzero value $\delta$. The strongest common contrast has magnitude $\delta=\min_i|\delta_i|>0$, attainable with $b_i=(1-\delta/\delta_i)/2$. Put $t=1/(2\delta)$. The inverse column for $k$ reported agreements consists of the coefficients of $(1+t-tX)^{d-k}(1-t+tX)^k$, giving column mass $(1+2t)^{d-k}(2t-1)^k$. The first two columns have opposite signs throughout and the two largest masses. Their difference gives the sharp gain $2t(1+2t)^{d-1}$, the minimum over balanced calibrations that allow recovery. For four raw rates $0,1/10,1/5,3/4$, flip with probabilities $1/4,3/16,1/12,1$ before recording and the sharp gain is $5832$. A gate of zero raw contrast retains zero contrast under every balanced randomization. [Preprocessing, sharp gain and exact example](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7316985524)

Independent local binary randomizations give the same optimum even when they can bias a fair bit. Let $a_i,b_i$ be the probabilities of output one on inputs zero and one. A fresh gate has output mean $p_i=(a_i+b_i)/2$, and reuse adds $c_i=(b_i-a_i)\delta_i$. If the reported count determines the entire reuse-count law, the kernel of the count channel is contained in the kernel of grouping masks by their cardinality. The latter map already has rank $d+1$ and the former has only $d+1$ rows, so their kernels coincide. All singleton masks must therefore have the same output-count law. Comparing the two singleton generating polynomials and canceling the common gate factors gives $c_i[1+p_j(z-1)]=c_j[1+p_i(z-1)]$, where $z$ is the generating variable. Comparing the constant and linear coefficients in $z-1$ shows that the contrasts have a common nonzero value and all the $p_i$ equal $p$. Toggling a gate of zero contrast leaves the reading unchanged. Conversely, a common fresh-output probability $p$ together with a common nonzero contrast $c$ gives a homogeneous invertible count channel. Complement all outputs if needed so the common contrast is $c>0$. Its sharp gain is $\max(1+2p/c,\,2(1-p)/c-1)^{d-1}/c$. The stochastic bounds imply $c\le2\min(p,1-p)\min_i|\delta_i|$. Substitution gives the preceding optimum, with equality requiring $p=1/2$. [Arbitrary local encoders and exact checks](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7317689270)
