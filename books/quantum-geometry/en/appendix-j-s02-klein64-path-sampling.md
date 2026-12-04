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

**Requiring an output on every attempt ($a=1$) changes the answer.** Restrict the inputs to $R_p=\operatorname{diag}(p,1-p,0,\ldots,0)$. At each step the probability $f_k(p)$ of reporting $(0,0)$ is a polynomial of degree at most $n$. Grouping the diagonal entries of the measurement effect by the number of zeros in the input basis word gives its degree-$n$ Bernstein coefficients, all in $[0,1]$. The Cesàro averages over the first $T$ steps thus admit a coefficientwise convergent subsequence with a polynomial limit $f$. The ideal frequency $g(p)=p^2/[p^2+(1-p)^2]$ is nonpolynomial, so $f(p)\ne g(p)$ for some rational $0<p<1$. Choose subsequence lengths $T_j\ge2^j$. The empirical average of the independent indicators has variance at most $1/(4T_j)$. Chebyshev's inequality and summability imply that the observed frequency along this subsequence converges almost surely to $f(p)$ under the instrument and to $g(p)$ under the ideal law. These frequency events distinguish the two paths with worst-case total variation one under every retention schedule.

## Saving unused measurement records

What changes if a device must report on every step but may carry unused labels forward? For the book's pure initial state and known retention schedule, measuring two independent copies in the computational basis supplies a candidate address. Another admissible case is an arbitrary initial state with $r_k=0$ for every $k$. In either case, accepting every match and accepting a mismatch with probability $r_k^2$ gives the desired conditional law.

Measure $2m$ fresh copies per step and append the $m$ label pairs to a queue. Inspect the oldest pairs until one is accepted. Output it and keep the uninspected pairs. If the queue runs dry, output a preset address immediately. Storage may grow with time. Couple the device to an ideal unlimited stream with the same labels and random coins. Their first discrepancy can occur only if the ideal sampler has demanded more than $mk$ pairs by step $k$.

The ideal waiting times are independent geometric variables obtained from successive segments of the independent stream. Each success probability is at least $s=1/8$, so the waits are dominated by independent geometric waits of parameter $s$. Count successes in the corresponding Bernoulli trials. In each block of $m$ trials the success count $X_j$ is independently distributed as $\operatorname{Bin}(m,s)$. Supply suffices if $\sum_{j=1}^k X_j\ge k$ at every prefix. In this comparison process the first shortage brings $Y_k=1+\sum_{j=1}^k(X_j-1)$ to zero. Choose $0<\epsilon<1$ and $m$ such that $(1-s+s\epsilon)^m\le\epsilon$. Then $\mathbb E[\epsilon^{X_j-1}]\le1$. Stopping $\epsilon^{Y_k}$ when $Y_k$ first hits zero keeps its expectation at most its initial value $\epsilon$. Its value at a hit is one. Taking increasing horizons gives total variation at most $\epsilon$ for the infinite path. With $m=35$, the inequality $(701/800)^{35}<1/100$ gives a hard cap of **70 fresh copies per step** for whole-path error at most 1%.

### Estimating off-diagonal weights from separate measurements

For an arbitrary unknown mixed state, growing classical memory suffices for arbitrarily small whole-path error whenever $U=\sum_{k\ge1}r_k^2/k<\infty$. Draw diagonal addresses by matching two labels as before. Estimate only the off-diagonal weights that dephasing suppresses. At each step use $M$ separate copies for the $d^2-1$ nonidentity three-qubit Pauli observables, allocating equally and taking $M$ to be a multiple of $d^2-1$. At step $k$, reconstruct the matrix linearly from all sample mean signs collected so far, then project onto the density matrices in Frobenius norm to obtain $\widehat R_k$. Each sample mean has variance at most $(d^2-1)/(Mk)$. Pauli orthogonality and nonexpansiveness of projection onto a closed convex set give $\mathbb E\|\widehat R_k-R\|_F^2\le C/(Mk)$ with $C=(d^2-1)^2/d$. [Guţă et al., projected least-squares state tomography](https://arxiv.org/abs/1809.11162)

Use a separate $2m$ copies per step to supply the queue with $m$ computational-basis label pairs. On removing a pair from the head of the queue, use the current step index $k$ and flip an independent fair coin. The first branch accepts only a match. The second outputs each off-diagonal $(i,j)$ with probability $r_k^2|\widehat R_{k,ij}|^2$ and otherwise rejects. These probabilities sum to at most $\operatorname{tr}(\widehat R_k^2)\le1$. Conditional on the entire tomography record, the proposal stream remains independent. With unlimited supply the accepted addresses are independent across steps, with weights $p_i^2$ and $r_k^2|\widehat R_{k,ij}|^2$. Each proposal succeeds with probability at least $s=1/(2d)$, so the queue shortage contributes at most $\epsilon$ with the preceding choice of $m$ for this $s$.

Conditional on the tomography record, the square roots of the ideal and estimated probabilities are the normalized amplitude vectors with diagonal entries $p_i$ and off-diagonal entries $r_k|R_{ij}|$ or $r_k|\widehat R_{k,ij}|$. Their norms before normalization are at least $1/\sqrt d$. After normalization their Euclidean distance is at most $2\sqrt d\,r_k\|\widehat R_k-R\|_F$. Half its square is the squared Hellinger distance. Affinities (inner products of square-root probabilities) multiply over independent steps, so the squared Hellinger distance of the product is at most the sum of the one-step squared distances. Total variation is at most $\sqrt2$ times Hellinger distance. Averaging over the tomography record gives whole-path total variation at most $\epsilon+2\sqrt{dCU/M}$. The same bound holds on every finite prefix, and finite-coordinate events generate the path space, giving the infinite-horizon bound. Each step consumes at most $M+2m$ copies. For instance, $r_k=k^{-\beta}$ gives finite $U$ for each fixed $\beta>0$, with the budget allowed to depend on $\beta$.

### Window frequencies with bounded memory dimension

This queue can store arbitrarily many classical labels. Consider instead a device that repeats the same instrument on every step, must always produce an output, and takes at most $n$ fresh copies per step. All information it carries between steps, including classical controls, fits into a quantum memory of dimension $D$. On the two-point diagonal inputs $R_p$ above, at most $(n+2)D^2$ parameter values can escape the following frequency test.

Set $A=(0,0)$. The unnormalized memory update $T_p$ associated with reporting $A$ acts on the real space of Hermitian matrices of dimension $L=D^2$. Each fixed input basis word gives a fixed linear update. Averaging these maps with the Bernstein weights of length-$n$ words makes each entry of $T_p$ a polynomial of degree at most $n$. For conditional memory state $\sigma$ at a window's start, the probability of reporting $A$ for its first $l$ steps is $\operatorname{tr}(T_p^l\sigma)$. Write $H_p(z)=\det(zI-T_p)=\sum_{l=0}^L c_l(p)z^l$. On nonoverlapping windows of length $L$, record

$$
Z=\sum_{l=0}^L c_l(p)\,\mathbf1\{\text{the first }l\text{ outputs in the window are all }A\},
$$

counting the empty word as one. By Cayley–Hamilton the simulator's conditional mean given all preceding records is $\operatorname{tr}(H_p(T_p)\sigma)=0$. The readings on different windows are therefore uncorrelated and, for fixed $p$, uniformly bounded. Their mean over $N$ windows has variance $O(1/N)$, so along $N=2^j$ it converges almost surely to zero. The ideal windows are independent and their mean converges along this same subsequence to $H_p(g(p))$.

Put $P=p^2$ and $Q=p^2+(1-p)^2$. Expansion in principal minors gives $\deg c_l\le n(L-l)$. Thus $Q^LH_p(P/Q)$ has degree at most $(n+2)L$ and reduces modulo $Q$ to $P^L$. Since $P$ and $Q$ are coprime, this polynomial is nonzero. Outside its finitely many roots, the distinct window limits make the path laws mutually singular. At a root this test is inconclusive. The bound assumes a time-homogeneous device and a hard cap per actual output. Finite automata that may keep tossing coins until they halt can simulate rational-function coins under a different input budget. [Mossel and Peres, *New coins from old*](https://arxiv.org/abs/math/0304143)

### Giving the instrument a public clock

The measurement can even change with the step number. A public clock supplies that number. All choices based on earlier readings must use the device's $D$-dimensional memory. Take $D=1$ first. The probability at each step is a polynomial of degree at most $n$. Its coefficients converge along a subsequence of steps, giving a polynomial limit that agrees with the ideal frequency $P/Q$ at only finitely many $p$. For larger memories, observe whether several initial outputs in a window are all $A$.

Keep $L=D^2$. Set $h_0=0$ and $h_{i+1}=h_i+1+\lfloor(n/2)\sum_{j=0}^i h_j\rfloor$ up to $i+1=L$. Use disjoint windows of length $h_L$. At each offset, fixing the input basis word gives a finite-dimensional completely positive, trace-nonincreasing memory update for output $A$. These maps form a compact set. Select a single subsequence of windows along which all maps at all offsets and for all basis words converge. Average the limiting maps with the input word probabilities, compose them in temporal order and take the trace. The resulting row $v_h(p)$ paired with the initial memory state gives the probability of an all-$A$ prefix of length $h$ for the limiting maps. Its entries are polynomials of degree at most $nh$, and $v_0$ is the trace.

The $L+1$ rows $v_{h_0},\ldots,v_{h_L}$ are linearly dependent over the rational function field $\mathbb R(p)$. Let $r$ be the first index for which the row lies in the span of earlier rows. Select a nonzero $r$-rowed minor $\Delta$ of those earlier rows. Clearing denominators by Cramer's rule gives $\Delta v_{h_r}=\sum_{j<r}\Delta_j v_{h_j}$ with polynomial coefficients and $\deg\Delta\le n\sum_{j<r}h_j$. For the ideal path put $(P/Q)^h$ in place of each row. The resulting difference times $Q^{h_r}$ equals

$$
W=\Delta P^{h_r}-\sum_{j<r}\Delta_j P^{h_j}Q^{h_r-h_j}.
$$

The sum is divisible by $Q^{h_r-h_{r-1}}$. This factor has degree strictly greater than $\deg\Delta$, and $P,Q$ are coprime, so $W$ is nonzero. Apply the same linear combination to the prefix indicators of each selected window. For fixed $p$, the simulator's conditional means tend to zero uniformly over all starting memory states. Subtracting those means gives bounded martingale differences. The sample average over the first $2^j$ selected windows therefore tends almost surely to zero. The ideal windows are independent and their limit is $W/Q^{h_r}$. Thus even a clock-driven device has path total variation one outside the finite root set of $W$.

### When the first off-diagonal cell appears

Even a device that may keep arbitrarily many quantum registers faces a constraint near the maximally mixed state. Require one output per step, at most $n$ fresh copies per step, and initial equipment independent of the unknown input. Set $S_T=\sum_{k\le T}r_k^2$. If $\limsup_T S_T/T>0$, as with full retention, every such device has supremum infinite-path error one over all mixed states.

Take $R_0=I/d$ and $R_\theta=[I+\theta(|0\rangle\langle1|+|1\rangle\langle0|)]/d$ for $0<\theta<1$. The ideal law on $R_0$ reports only diagonal cells. On $R_\theta$ its off-diagonal probability at step $k$ is $2\theta^2 r_k^2/(d+2\theta^2 r_k^2)$. An event $E$ in the simulator's first $T$ outputs is represented by an effect $0\le F\le I$ on at most $nT$ inputs, by composing the intermediate operations and readings into a single measurement. Write $u_\theta(E)$ for its simulated probability. Put $N=nT$ and $B=(dR_\theta)^{\otimes N}$. Cauchy–Schwarz for the normalized trace of $BF$, together with $F^2\le F$, gives

$$
u_\theta(E)^2\le (1+2\theta^2/d)^{nT}u_0(E).
$$

Choose increasing $T_j$ with $S_{T_j}\ge cT_j$ for some $c>0$ and $S_{T_{j-1}}/S_{T_j}\to0$. Let $E_j$ mean that the first off-diagonal report occurs in $(T_{j-1},T_j]$. The events are disjoint, so $u_0(E_j)\to0$. For fixed $K>0$ take $\theta_j^2=K/S_{T_j}$, discarding the finite prefix before $\theta_j<1$. The factor in the displayed bound is at most $\exp(2nK/(dc))$. Thus the simulator's probability of $E_j$ on $R_{\theta_j}$ also tends to zero. Under the ideal law the probability of any off-diagonal report by $T_{j-1}$ is at most $2\theta_j^2 S_{T_{j-1}}/d\to0$. The probability of none by $T_j$ is at most $\exp[-2K/(d+2)]$. Hence the supremum path error is at least $1-\exp[-2K/(d+2)]$. Taking arbitrarily large $K$ proves the claim. The witnessing inputs vary with the window, which is why the conclusion concerns the supremum over inputs.

Together these estimates settle power-law retention $r_k=k^{-\beta}$ for $\beta\ge0$. At each fixed positive exponent, classical records suffice for uniform approximation of the infinite path. At $\beta=0$, even unbounded quantum memory has supremum error one.

### A block construction for logarithmic decay

Take $r_k^2=1/\log(ek)$, with natural logarithms. The earlier sum $U$ diverges. Even so, for every $\epsilon>0$ a device with classical memory can approximate the ideal infinite path uniformly over all eight-dimensional density matrices within total variation $\epsilon$. It always outputs an address and uses at most a fixed number $n(\epsilon)$ of fresh copies per step. The construction measures a fresh sample mean for each block. To compare a simulated block with the ideal one, average over that mean before multiplying the laws of successive blocks. [Original derivation](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7412882776)

**Preparing the next block.** Each of the 56 ordered off-diagonal entries supplies two real coordinates $\theta$. With $E_{ij}=|i\rangle\langle j|$, measuring $(E_{ij}+E_{ji})/2$ gives mean $\operatorname{Re}R_{ij}$ and measuring $(E_{ji}-E_{ij})/(2\mathrm i)$ gives mean $\operatorname{Im}R_{ij}$. Both measurements have outcomes in $[-1/2,1/2]$. Use independent copies for each of the 112 coordinates. Block $j\ge0$ covers $2^j\le k<2^{j+1}$. Write $B=2^j$, $t=t_j=(1+j\log 2)^{-1}$, so that $r_k^2\le t$. For integer budgets $C,K$ reserve $M=CB$ candidates and $N=KB$ measurements per coordinate. Consider an ideal array of $M$ independent success bits with probability $p=t\theta^2$ for each coordinate. All arrays, blocks and computational-basis labels are independent.

Each candidate chooses uniformly between one diagonal branch and 112 coordinate branches. The first consumes two basis labels and reports $(i,i)$ if they match at $i$. A coordinate branch uses its success bit at the current candidate index. Upon success, accept its address $(i,j)$ with probability $r_k^2/t$. The per-candidate weights for diagonal and off-diagonal addresses are therefore $R_{ii}^2/113$ and $r_k^2|R_{ij}|^2/113$. With unlimited candidates the first acceptance has the required normalized law, and fresh candidates reproduce the independent next step. If the budget runs out, fill the remaining steps of this block with a fixed address. Diagonal matches alone give independent successes of probability at least $b=1/(8\cdot113)$. For $Cb\ge2$ the ideal probability of exhaustion in block $j$ is at most $\Pr(\operatorname{Bin}(CB,b)<B)\le e^{-CbB/8}$. The sum over all blocks tends to zero as $C$ increases. Apply the same finite-budget rule to both arrays. This common randomized operation cannot increase their total variation distance.

**Zero and small coherences.** Fix one coordinate. From the $N$ measurements compute the mean $T$. Put $\ell_j=A+8\log(j+2)$ for $A\ge8$ and $\tau_j=\sqrt{\ell_j/N}$. Conditional on $T$, generate $M$ independent bits at rate $q=tT^2\mathbf1_{|T|\ge\tau_j}$. In the following estimates the implicit constants are absolute. When $|\theta|\le\tau_j/2$, Hoeffding's inequality gives $\Pr(|T|\ge\tau_j)\le2e^{-\ell_j/2}$. Comparing each array with the all-zero array bounds block TV by $2e^{-\ell_j/2}+Mt\theta^2$. In the transition range $\tau_j/2<|\theta|\le2\tau_j$, the same comparison gives $Mt(2\theta^2+1/N)\lesssim Mt\theta^2$ since $\operatorname{Var} T\le1/N$. The thresholds decrease. For nonzero $\theta$, let $J$ be the last block with $|\theta|\le2\tau_j$, if there is one. Splitting the geometric sum at $J/2$ gives
$$
\sum_{j\le J} C2^j t_j\theta^2\lesssim C2^J\theta^2/(1+J)\lesssim (C/K)\ell_J/(1+J)\lesssim(C/K)(A+1).
$$
At $\theta=0$ only the summable probabilities of crossing the threshold remain.

**The law of a whole block above the threshold.** For $|\theta|>2\tau_j$, put $e=T-\theta$, $e'=e\mathbf1_{|e|\le|\theta|/2}$. For the comparison use $q'=t(\theta+e')^2$. This change costs at most $\Pr(|e|>|\theta|/2)\le2e^{-2\ell_j}$ in TV for the whole block. The device still uses the observable rate $q$. Define $V=\sqrt{M}(q'-p)/\sqrt{p(1-p)}$ and let $V'$ be an independent copy. For a single ideal bit, the expected product of the likelihood ratios corresponding to two rates $q'_1,q'_2$ is $1+(q'_1-p)(q'_2-p)/(p(1-p))$. Independence of the $M$ ideal bits then gives the chi-squared divergence of the marginal mixture from the ideal block.
$$
1+\chi_j^2=\mathbb E(1+VV'/M)^M\le\mathbb E e^{VV'}.
$$
Here $p\le1/4$ and $|e'|\le|\theta|/2$, so $|V|\lesssim\sqrt{Mt}\,|e|$. Integrating Hoeffding's tail bound yields $(\mathbb E|V|^h)^{1/h}\lesssim\sqrt{hMt/N}$ for integers $h\ge1$. Since $\mathbb E e=0$, $|\mathbb Ee'|\le2\mathbb Ee^2/|\theta|$. Expanding $q'-p$ gives $(\mathbb E V)^2\lesssim Mt/(N^2\theta^2)$. The linear term in the exponential series has expectation $(\mathbb EV)^2$. Using the moment bound and $h!\ge(h/\mathrm e)^h$, all terms of order at least two sum to $O((Mt/N)^2)$ when $C/K$ is sufficiently small. Thus
$$
\chi_j^2\lesssim \frac{Mt}{N^2\theta^2}+\left(\frac{Mt}{N}\right)^2.
$$
From the first block $J_*$ above the threshold onward, $N_j\theta^2>4\ell_{J_*}2^{j-J_*}$, where $N_j=K2^j$. The sum of the first terms is $O(C/K)$. The sum of the second terms is $O((C/K)^2\sum_jt_j^2)$, finite because $t_j=(1+j\log 2)^{-1}$. This is the step that uses square summability. Independence across blocks gives $1+\chi^2=\prod_j(1+\chi_j^2)$ on every finite collection. Its TV distance is at most half the square root of $\exp[O(C/K+(C/K)^2\sum_jt_j^2)]-1$. The bound passes to infinite paths because their TV distance is the supremum over finite prefixes.

**Choosing the copy budget.** First choose $C$ so the summed exhaustion probabilities are below $\epsilon/3$. Next choose $A$ to make the threshold-crossing and truncation tails across all 112 coordinates total less than $\epsilon/3$. Finally choose $K$ to satisfy the moment bound and make the remaining small- and large-coherence errors together smaller than $\epsilon/3$ across all coordinates. Each choice is uniform in $R$. Since the next block is twice as long, its independent inventory can be gathered during the current block at two unit budgets per step. The first step also prepares its own block of length one. A unit budget uses $112K$ coordinate measurements and $2C$ basis labels, so $3(112K+2C)$ fresh copies per step suffice.

### How a finite budget suffices at iterated-logarithm decay {#sec-klein64-critical-factory}

Suppose $r_k^2\sim\kappa/\log\log k$. Given a whole-path error tolerance $\epsilon>0$, can one finite per-step copy budget serve every unknown eight-dimensional mixed state? The following model construction gives such a budget. It can depend on the known retention schedule and on $\epsilon$. The device stores classical records and outputs an address on every step. It first estimates the scale of a coherence. Wherever the records resolve that scale, fresh measurements generate a bit with the exact squared-coherence probability. [The Bernstein approach to smooth Bernoulli factories](https://doi.org/10.1007/s00365-010-9108-5)

**Generating the square at a known scale.** Let $\theta$ be the real or imaginary part of one off-diagonal entry. Measuring the effects $I/2\pm O$ for its observable $O$ gives a positive sign with probability $p=1/2+\theta$. Suppose a pilot provides $0<z\le1/2$ with $1/2\le|\theta|/z\le3/2$. Choose a fixed $C^3$ function $F$ equal to $u^2/8$ on $1/2\le|u|\le3/2$ and valued in $[\delta,1-\delta]$ everywhere for some $\delta>0$. A smooth cutoff supported in $2/5<|u|<2$ blends the quadratic into a positive constant. Set $f(x)=F((x-1/2)/z)$, so $\|f^{(a)}\|_\infty\le D z^{-a}$ for $1\le a\le3$. Constants denoted by $D$ are uniform in $z$ and the input.

For a positive-sign fraction $x$ from $m$ draws, use the coefficient $c_m(x)=f(x)-x(1-x)f''(x)/(2m)$. Given $h$ positives in $2m$ draws, put $x=h/(2m)$ and let $Y$ be the positive fraction in a uniform subset of size $m$. Its hypergeometric law gives $\mathbb EY=x$ and $\operatorname{Var}Y=x(1-x)/(2m-1)$. Hoeffding's sampling-without-replacement bound gives $\mathbb E|Y-x|^3\le Dm^{-3/2}$. Expand $f(Y)$ to second order at $x$ and use the Lipschitz bound $Dz^{-3}$ for $x(1-x)f''(x)$. This gives

$$
|c_{2m}(x)-\mathbb E[c_m(Y)\mid h]|\le Dz^{-3}m^{-3/2}.
$$

The residual second-order term is $O(z^{-2}m^{-2})$. The conditional expectation is a finite sum determined by $h$. The corresponding degree-elevation identity and the two factorial moments have frozen proofs. [Bernstein degree elevation](lean:D5/S3/Analytic/SeriesInequalities/OccilBernsteinDegreeElevation.degree_elevation) · [Factorial moments](lean:D5/S3/Analytic/SeriesInequalities/OccilBernsteinDegreeElevation.factorial_moments)

Set $m_0=\lceil L/z^2\rceil$ and $m_i=2^im_0$. The displayed coefficient difference $\Delta_i$ from $m_{i-1}$ to $m_i$ satisfies $|\Delta_i|\le d_i=DL^{-3/2}2^{-3(i-1)/2}$. Choose $L$ large enough that $S=\sum_{i\ge1}d_i<\delta/4$ and $|c_{m_0}-f|<\delta/4$. Select level $i\ge1$ with probability $2d_i$, read $m_i$ signs and return 1 with probability $1/2+\Delta_i/(2d_i)$. With the remaining probability select level zero and return 1 with probability $(c_{m_0}-S)/(1-2S)$. These probabilities lie in $[0,1]$. In expectation the lower-degree term at each level cancels the preceding coefficient. Since the expectation of $c_m$ at the sample fraction tends to $f(p)$, the output probability is exactly $\theta^2/(8z^2)$. For $s=5/4$ the geometric level weights bound the $s$th moment of the sign count by $Dz^{-2s}$. Activate the procedure with probability $tz^2$ per candidate and return zero otherwise. The bit now succeeds with probability $t\theta^2/8$, and its sign cost $W$ satisfies

$$
\mathbb EW\le Dt,\qquad \mathbb EW^s\le Dt z^{-2(s-1)} .
$$

**Accounting for weak coherences and exhausted supplies over the entire path.** Block $j$ has length $B=2^j$ and covers $B\le k<2B$. Put $t_j=\max_{B\le k<2B}r_k^2$. The retention assumption gives $H=\sup_j t_j\log(j+2)<\infty$. Use the 113-branch experiment above with $CB$ candidates per block. Retain a diagonal match with probability $1/8$. A coordinate branch uses an ideal bit of probability $t_j\theta^2/8$, retaining a success with probability $r_k^2/t_j$. When $t_j=0$ use only diagonal outcomes. The normalized law is still $q_k$. The diagonal branch alone succeeds with probability at least $b=1/(8\cdot113\cdot8)$ per candidate, so for $Cb\ge2$ the exhaustion probability in this block is at most $e^{-CbB/8}$.

Reserve $PB$ independent pilot signs per real coordinate. Let $T$ be their positive fraction minus $1/2$, $\ell_j=A+8\log(j+2)$ and $\tau_j=\sqrt{\ell_j/(PB)}$. The probability that any of the 112 coordinates ever violates $|T-\theta|\le\tau_j/2$ is at most $224\sum_j e^{-\ell_j/2}$. On the good event, each active coordinate with $z=|T|\ge\tau_j$ satisfies the required scale condition. Its independent fresh signs generate exact bits. Inactive coordinates return zero and have $|\theta|\le3\tau_j/2$. Fix $\theta\ne0$, and let $J$ be the last block in which it could be inactive. Splitting the sum at $J/2$ gives $\sum_{j\le J}2^j/\log(j+2)\le D2^J/\log(J+2)$. The total probability of missing an ideal bit is therefore at most

$$
C\theta^2\sum_{j\le J}2^jt_j
 \le DCH\,\frac{2^J\theta^2}{\log(J+2)}
 \le DCH(A+1)/P .
$$

The missed-bit bound is zero if the coordinate is always active. At $\theta=0$ the ideal bits are already zero.

Each coordinate also receives $QB$ fresh signs per block. Given a good pilot, the costs of the $CB$ candidates are independent. Choose $Q\ge2CD$. Use a union bound for any cost above $QB$ and Chebyshev's inequality for the sum of costs truncated at $QB$. Since $W^2\mathbf1_{W\le u}\le u^{2-s}W^s$, the shortage probability is at most $DCQ^{-s}t_j(Bz^2)^{1-s}$. In active blocks $z$ is comparable to $|\theta|$ and $B\theta^2\ge\ell_j/(4P)$. As $B$ doubles, the sum of $(B\theta^2)^{1-s}$ over those blocks is at most $DP^{s-1}$. This estimate remains uniform as a nonzero coherence approaches zero.

Choose integers $C,A,P,Q$ in that order so the summed probabilities of candidate depletion, pilot failure, missed bits and sign shortages over all coordinates and blocks are below $\epsilon$. Couple the two experiments on the same candidate stream up to the first failure. If supplies run out, fill the rest of that block with a fixed address. Each unit of inventory costs $V=112(P+Q)+2C$ copies. Allocating $2V$ per step of the preceding block supplies the next block, and the first step also prepares its own block of length one. Thus $3V$ is a hard per-step cap. The resulting infinite-path total variation bound holds uniformly over the input states. The smallest sufficient budget remains to be determined.

### A copy lower bound at iterated-logarithm decay

Suppose the retention at step $k$ satisfies $r_k^2\sim\kappa/\log\log k$ for some $\kappa>0$. Even with arbitrary quantum memory, a device required to output at each step using at most $n$ fresh copies has supremum path error at least $1-\exp(-8\kappa/n)$ over mixed inputs. For example, when $\kappa=1$, a device seeking at most 1% error on every input needs a budget of at least **796 copies per step**. The construction above gives a finite sufficient budget. Its optimal value remains open. All logarithms here are natural.

Split the eight basis labels into two groups of four. Let $u,v$ be the uniform unit vectors on their respective groups, each with four nonzero entries equal to $1/2$. Use the inputs

$$
R_h=\tfrac12\bigl(uu^*+vv^*+h(uv^*+vu^*)\bigr),\qquad 0\le h<1 .
$$

Call an address a crossing if its labels belong to different groups. Every population equals $1/8$. The squared moduli sum to $h^2/2$ on crossings and to $3/8$ on off-diagonal addresses within a group. Thus the ideal crossing probability is $b_k(h)=4h^2r_k^2/[1+(3+4h^2)r_k^2]$. The input $R_0$ allows off-diagonal reports within a group and gives crossing probability zero.

Set $T_j=j!$. The retention asymptotic gives $S_T\sim\kappa T/\log\log T$ by taking the ratio of the successive differences of $S_T$ and $T/\log\log T$. Hence $S_{T_{j-1}}/S_{T_j}\to0$ and $T_j/S_{T_j}\sim(\log j)/\kappa$. For fixed $s>0$ put $h_j^2=s/(4S_{T_j})$, discarding finitely many initial terms. The crossing probabilities up to $T_j$ sum to $s+o(1)$ since $r_k^2\to0$ gives $\sum_{k\le T}r_k^4=o(S_T)$. Their sum up to $T_{j-1}$ tends to zero, as does the largest single-step probability. The ideal draws are independent. Taking logarithms in the no-crossing probability $\prod_k(1-b_k(h_j))$ shows that the first crossing falls in $(T_{j-1},T_j]$ with probability tending to $1-e^{-s}$.

Write $E_j$ for this window event. The simulator assigns total probability at most one to the disjoint events on $R_0$, so along a subsequence $u_0(E_j)\le1/j$. All $R_h$ share the eigenvectors $(u\pm v)/\sqrt2$, with weights $(1\pm h)/2$. Every simulated event through $N=nT_j$ copies assigns an acceptance probability in $[0,1]$ to each length-$N$ sign string, given by the diagonal of its measurement effect in the product eigenbasis. Let $L_j$ be the likelihood ratio of those strings under $R_{h_j}$ relative to $R_0$. Under $R_{h_j}$, its logarithm is a sum of $N$ independent values $\log(1\pm h_j)$. Its mean is $N(h_j^2/2+O(h_j^4))\sim (ns/(8\kappa))\log j$ and its variance is $O(Nh_j^2)=O(\log j)$.

For $ns<8\kappa$ choose $ns/(8\kappa)<a<1$. Chebyshev's inequality gives $\Pr_{h_j}(L_j>j^a)\to0$. Along the selected subsequence the simulated event probability is at most $j^a u_0(E_j)+\Pr_{h_j}(L_j>j^a)\to0$. Subtract this from the ideal window probability and let $s$ increase to $8\kappa/n$ to obtain the bound. Rational matrices also suffice as witnesses by choosing rational $h_j$ with $4h_j^2S_{T_j}\to s$.
