# Parity Reads with Two Lies: All-Dimension Bounds and an Adaptive Separation {#ou-two-liar-parity-search}

After extending the six-bit gate address to $k$ bits, how closely can homogeneous linear parity reads match the two-lie transcript bound? For every $k\ge1$, an explicit two-batch construction uses at most one read above the least integer $L$ satisfying $2^k(1+L+\binom L2)\le2^L$. At $k=78$, deterministic parity strategies require exactly $91$ queries even when each mask may depend on all previous answers, and two batches attain this value; arbitrary Boolean questions have two-batch optimum $90$. With at most $f$ additional marked erasures and retries of the same mask, all these budgets increase by exactly $f$; in particular, the two optima at dimension $78$ are $91+f$ and $90+f$.

This page continues the [thirteen adaptive reads for the six-bit address](ch15-s05-s04-spin7-gate-address.md#ou-spin7-adaptive-two-flips). These are **written-proof results, not formalized in this book**; [source PR #7736](https://github.com/the-omega-institute/trureturing-books/pull/7736) records their research provenance. The argument proceeds through transcript counting, disjoint error pairs in Hamming syndromes, and linear selector functions. The adaptive lower bound at dimension $78$ counts directly at the first linearly dependent query; its signed sum is the error-ball Fourier coefficient in the classical Lloyd-polynomial mechanism.

## The model, transcript bound, and erasures {#ou-two-liar-model}

The unknown address $x\in\mathbb F_2^k$ stays fixed throughout the experiment. Each mask $m$ returns the homogeneous parity $m\cdot x$, and an adversary may flip at most two retained bits. Strategies are deterministic. In the two-batch model, the first list of retained masks is fixed in advance; after its complete binary answer word $y$, the strategy selects the entire second list. The second batch cannot depend on its own retained answers. A batch may be empty, and decoding may finish after a completed batch. Batches refer to retained answers: an erasure triggers repetition of the same mask, without changing the first list or introducing another choice driven by binary answers. Every attempt counts, including an erased attempt.

Let $Q_2^{\mathrm{lin}}(k,f)$ be the minimum worst-case number of attempts in this two-batch model, and let $Q_2^{\mathrm{Bool}}(k,f)$ allow arbitrary Boolean questions with the same batch and retry convention. Also let $Q_{\mathrm{ad}}^{\mathrm{lin}}(k,f)$ be the fully adaptive homogeneous parity optimum: each new mask may depend on all previous answers, with no limit on the number of batches and the same retry rule after an erasure. All three quantities require correctness for every address, at most two adversarial flips, and at most $f$ erasures. Put

$$
V_2(L)=1+L+\binom L2=1+\frac{L(L+1)}2,\qquad
\sigma_2(k)=\min\{L\ge0:2^kV_2(L)\le2^L\}.
$$

::: {.remark #rem-ou-two-liar-bound title="Two-batch bounds in every dimension"}
**Written-proof result, not formalized in this book.** For all $k\ge1$ and $f\ge0$,

$$
\sigma_2(k)+f
\le Q_2^{\mathrm{Bool}}(k,f)
\le Q_2^{\mathrm{lin}}(k,f)
\le \sigma_2(k)+1+f.
$$

The lower bound holds even for deterministic Boolean strategies with arbitrarily many batches, so also $\sigma_2(k)+f\le Q_{\mathrm{ad}}^{\mathrm{lin}}(k,f)\le Q_2^{\mathrm{lin}}(k,f)$. Here $\sigma_2(k)$ is the sphere-counting lower bound; its definition does not assert attainability in every dimension.
:::

**Proof of the lower bound.** First take $f=0$. Pad every early leaf of a worst-case depth-$L$ strategy to depth $L$, ignoring the added answers in the decoder. For a fixed $x$, every set of at most two flipped positions gives a different transcript. Before the first position where two such sets differ, the histories agree and the question is the same; at that position exactly one execution flips the answer. Each address therefore produces $V_2(L)$ transcripts. Transcript sets for different addresses must be disjoint for unique decoding, so $2^kV_2(L)\le2^L$. Padding also shows that failure at one depth excludes every shallower strategy.

**The exact cost of erasures.** For the upper bound, retry the same mask after each erasure and advance only after retaining a binary answer. The retained experiment still contains at most two flips, and erasures add at most $f$ attempts. For the lower bound, suppose the strategy uses at most $N$ attempts and let the adversary erase the first $f$. The strategy cannot decode from this prefix, which is independent of $x$. Freeze its state after that prefix and consider the continuation with no further erasures; it uses at most $N-f$ binary queries. For a two-batch strategy, the first retained list remains fixed and the second list still depends only on the first binary word. For a fully adaptive parity strategy, the continuation is a no-erasure parity strategy with unrestricted batches. Even if erasure flags affect budgets or stopping decisions, the frozen experiment must still be correct for every address and at most two flips, so it cannot beat the corresponding no-erasure optimum. Thus

$$
Q_2^{\mathrm{lin}}(k,f)=Q_2^{\mathrm{lin}}(k,0)+f,\qquad
Q_2^{\mathrm{Bool}}(k,f)=Q_2^{\mathrm{Bool}}(k,0)+f.
$$

Likewise, $Q_{\mathrm{ad}}^{\mathrm{lin}}(k,f)=Q_{\mathrm{ad}}^{\mathrm{lin}}(k,0)+f$.

This convention permits retransmissions within a batch; it differs from two simultaneous submissions with no retries. We prove the remaining results for $f=0$ and then add $f$.

## An exact suffix criterion for a Hamming first batch {#ou-two-liar-hamming-suffix}

Take $S\subset\mathbb F_2^r\setminus\{0\}$ consisting of $n=k+r$ distinct columns spanning $\mathbb F_2^r$. Form the matrix $H$ with these columns and choose a linear isomorphism

$$
G:\mathbb F_2^k\longrightarrow C=\ker H,\qquad
(Gx)_j=M_j\cdot x.
$$

The first batch queries these $n$ coordinates. For nonzero $s$, define

$$
p_s(S)=\#\{\{c,d\}\subset S:c\ne d,\ c+d=s\}.
$$

For fixed $s$, these unordered pairs are disjoint: the only possible partner of $c$ is $c+s$.

**Exact criterion.** This first batch admits completion on every branch with at most $t$ suffix queries if and only if

$$
\begin{aligned}
p_s(S)&\le2^t-t-1 &&(s\in S),\\
p_s(S)&\le2^t &&(s\ne0,\ s\notin S).
\end{aligned}
$$

Necessity permits an arbitrary adaptive Boolean suffix. Sufficiency requires just one batch of homogeneous linear masks, depending only on the syndrome $s=Hy$.

**Candidates and necessity.** After the first word $y$, the possible error vectors are exactly those $p$ with $|p|\le2$ and $Hp=s$. Each gives a codeword $y+p$ and hence a unique address. At $s=0$, distinct nonzero columns exclude zero-syndrome errors of weights one and two, leaving only $p=0$; decode immediately. At $s\in S$, there is one weight-one leader $p_0$ with one lie remaining, and $p_s(S)$ weight-two candidates with no lies remaining. The leader coordinate belongs to no error pair, since its partner would be zero. At $s\notin S$, all $p_s(S)$ candidates have spent both lies; a branch with no candidates is unreachable.

Pad any suffix tree to depth $t$. The leader with one remaining lie occupies at least $t+1$ distinct suffix transcripts, again by the first differing flip position. Each exhausted candidate occupies one. Unique decoding requires these transcript sets to be disjoint. This gives precisely the two necessary inequalities.

**Linear realization.** On a reachable nonzero branch, choose a minimum-weight leader $p_0$ and denote the other error pairs by $p_i$. Set

$$
x_i=G^{-1}(y+p_i),\qquad d_i=x_i+x_0,\qquad
Gd_i=p_i+p_0.
$$

Choose an endpoint coordinate $j_i$ from each nonleader pair. Disjointness gives

$$
M_{j_i}\cdot d_h=\delta_{ih}.
$$

Thus the offsets are independent, with explicit selector functions. Assign $w_0=0\in\mathbb F_2^t$ to the leader and desired words $w_i$ to its competitors. Take the $\ell$-th mask to be

$$
\lambda_\ell=\sum_{\{i:(w_i)_\ell=1\}}M_{j_i},
\qquad \lambda_\ell\cdot d_i=(w_i)_\ell.
$$

Every actual question is the homogeneous parity $\lambda_\ell\cdot x$. Only after receiving $z_\ell$ does the decoder add the known value $\lambda_\ell\cdot x_0$. For $s\in S$, assign distinct competitor words outside the radius-one ball about zero, whose complement has size $2^t-t-1$. The leader's shifted answers stay inside that ball; the other candidates have no flips left. For $s\notin S$, assign any distinct words to all candidates, with capacity $2^t$. These choices depend only on $s$; the decoding translation through $x_0$ may depend on the full word $y$.

An occasional zero mask needs no call: omit that row and fill its decoding coordinate with known zero. For equal-length batches, pad with any nonzero mask, ignore its answer, and still put zero in the corresponding decoding coordinate. Ignoring those answers can only reduce the effective number of flips.

## At most one extra query in every dimension {#ou-two-liar-universal-bound}

For $k\ge2$, choose the least positive integer $r$ such that

$$
n=k+r\le2^r-1,\qquad R=2^r.
$$

Then $r\ge3$ and $R/2+1\le n\le R-1$: failure at $r-1$ gives $k+r-1>R/2-1$. Any $n$ distinct nonzero columns automatically have rank $r$, since a proper subspace has at most $R/2-1$ nonzero vectors. We use $R$ for the group size, keeping it separate from the preceding page's distance parameter $q=2e+f+1$.

Choose

$$
t=\begin{cases}
r-1,&n\le R-2r+2,\\
r,&n>R-2r+2,
\end{cases}
\qquad N=n+t.
$$

For a syndrome in the column set, $p_s(S)\le\lfloor(n-1)/2\rfloor$; for one outside it, $p_s(S)\le\lfloor n/2\rfloor$. In the first regime,

$$
\left\lfloor\frac{n-1}{2}\right\rfloor
\le R/2-r=2^{r-1}-(r-1)-1.
$$

In the second regime use $t=r$, since

$$
p_s(S)\le R/2-1\le R-r-1=2^r-r-1;
$$

the last step uses $R/2\ge r$. Syndromes outside the column set also satisfy their capacity bound. The exact suffix criterion supplies the construction.

To show that it lies within one query of the lower bound, we must exclude $N-2$. If $t=r-1$, put $L=N-2=n+r-3\ge R/2+1$. Then

$$
V_2(L)>\frac{L^2}{2}>\frac{R^2}{8}=2^{L-k}.
$$

If $t=r$, the integer threshold gives $n\ge R-2r+3$, so $L=N-2\ge R-r+1\ge3R/4$. Here $r-1\le R/4$ holds with equality at $r=3$ and persists when $r$ increases by one and $R$ doubles. Consequently

$$
V_2(L)>\frac{L^2}{2}\ge\frac{9R^2}{32}>
\frac{R^2}{4}=2^{L-k}.
$$

Both cases exclude $N-2$, giving $N\le\sigma_2(k)+1$ and proving the opening all-dimension bound. At the boundary $k=1$, five repetitions correct two flips by majority. Four fail the bound, since $2V_2(4)=22>16$, so five are optimal.

## Column deletions, critical subspaces, and exact ranges {#ou-two-liar-column-deletions}

Keep $r$ minimal and put

$$
T=(\mathbb F_2^r\setminus\{0\})\setminus S,\qquad
v=|T|=R-1-n.
$$

For a retained $s\in S$, the full nonzero column set has $R/2-1$ pairs summing to $s$. Each deleted point destroys one pair; if both endpoints are deleted, $v$ counts that destruction twice. Hence

$$
p_s(S)=R/2-1-v+p_s(T).
$$

Substituting into the criterion with $t=r-1$ gives the exact condition

$$
\boxed{\quad p_s(T)\le v-r+1\quad\text{for every }s\in S.\quad}
$$

Syndromes outside the column set automatically satisfy $p_s(S)\le\lfloor n/2\rfloor<2^{r-1}$. Thus the boxed condition is necessary and sufficient for this first batch, and necessity still holds for a fully adaptive suffix.

It classifies feasibility at every deletion size. If $v<r-1$, its right-hand side is negative, so completion is impossible. If $v=r-1$, the condition says that a sum of two distinct points of $T$ cannot lie in $S$ and must remain in $T$. Adjoining zero also closes sums of equal points and sums with zero. Therefore

$$
t=r-1\text{ is feasible}\quad\Longleftrightarrow\quad
T\cup\{0\}\text{ is a linear subspace}\qquad(v=r-1).
$$

This subspace has $v+1=r$ elements, so a critical deletion set exists exactly when $r$ is a power of two. Conversely, delete all nonzero points of any $\log_2r$-dimensional subspace. In the present positive-dimensional critical regime $r\ge4$, the retained size $R-r>R/2$ still ensures rank $r$.

If $v\ge r$, first delete the $r$ standard basis vectors and then any other $v-r$ nonzero points. Among basis vectors, each nonzero sum comes from at most one pair. Each added deletion point creates at most one pair for any fixed $s$. Thus

$$
p_s(T)\le1+(v-r)=v-r+1.
$$

This improves the uniform threshold in the preceding section. The classification concerns these shortest Hamming first batches with distinct nonzero check columns; a critical failure is not an impossibility result for every parity first batch.

**When the global lower bound is attained.** At depth $n+r-1$, the normalized capacity is $2^{2r-1}=R^2/2$, and

$$
V_2(R-1)=R^2/2-R/2+1\le R^2/2<V_2(R).
$$

Thus this depth satisfies the sphere bound exactly when $v\ge r-1$. The constructions and the exclusion of the preceding depth give the following globally exact values, even against arbitrary adaptive Boolean questions:

| Parameter condition | Exact retained reads |
| :--- | :--- |
| $0\le v\le r-2$, including the full Hamming family $k=2^r-r-1$ | $n+r=k+2r$ |
| $v=r-1$, with $r\ge4$ a power of two | $n+r-1=R-1$ |
| $v\ge r$ and $V_2(n+r-2)>R^2/4$ | $n+r-1=k+2r-1$ |

In the first row $n+r-1\ge R$, so that preceding depth fails. In the second row its failure follows from

$$
V_2(R-2)-R^2/4=\frac{(R-2)(R-4)}4>0.
$$

The third row's condition is exactly failure at the preceding depth. At the critical value $v=r-1$ with $r$ not a power of two, the sphere minimum remains $R-1$, but this first-batch family requires exactly $R$ reads. Examples from the first row are $(k,N)=(1,5),(4,10),(11,19),(26,36)$; critical subspace deletion gives $(8,15)$.

## Shorter exact ranges from quadratic forms {#ou-two-liar-quadratic-ranges}

A whole interval of dimensions admits $t=r-2$. For $r\ge6$, put $R=2^r$ and define

$$
U_r=\begin{cases}
5R/8-r+1,&r\text{ odd},\\
5R/8+2^{r/2-2}-r+1,&r\text{ even}.
\end{cases}
$$

For every integer $R/2+1\le n\le U_r$, there is an $n$-column first batch for which the globally optimal number of reads for $k=n-r$ bits is exactly

$$
N=n+r-2=k+2r-2.
$$

**Construction and pair counts.** Write $b=R/4-r+1$. A nonzero column set $S$ with $p_s(S)\le b$ for every nonzero $s$ satisfies both capacity conditions for $t=r-2$. The following functions and products take values in $\mathbb F_2$.

For odd $r=2m+1$, take

$$
F(x)=\sum_{j=1}^m x_{2j-1}x_{2j}+x_r,\qquad
S_0=\{x:F(x)=1\}.
$$

The last coordinate makes $\sum_x(-1)^{F(x)}=0$, so $|S_0|=R/2$, and $0\notin S_0$. If the first $2m$ coordinates of $s$ are not all zero, the derivative $F(x+s)+F(x)$ is a nonconstant affine function and its signed sum is zero. If only the last coordinate of $s$ is nonzero, the derivative is constantly one. Expanding the indicators gives

$$
2p_s(S_0)
=\sum_x\frac{(1-(-1)^{F(x)})(1-(-1)^{F(x+s)})}{4}
=\begin{cases}R/4,&s_{1,\ldots,2m}\ne0,\\0,&s=e_r.\end{cases}
$$

The maximum pair count is therefore $R/8$. Adding one nonzero point creates at most one pair for each fixed $s$. Extending to size $n$ gives maximum at most $R/8+n-R/2$, which is at most $b$ when $n\le U_r$.

For even $r=2m$, take

$$
F(x)=x_1x_2+x_1+x_2+\sum_{j=2}^m x_{2j-1}x_{2j},
\qquad S_0=\{x:F(x)=1\}.
$$

The first coordinate pair contributes signed sum $-2$, and each remaining pair contributes $2$. Hence

$$
W=\sum_x(-1)^{F(x)}=-2^m=-\sqrt R,\qquad
|S_0|=(R+\sqrt R)/2,\qquad 0\notin S_0.
$$

Its polar form is $\sum_j(x_{2j-1}s_{2j}+x_{2j}s_{2j-1})$. For every $s\ne0$ at least one coefficient is nonzero, so the derivative has signed sum zero. The same indicator expansion yields

$$
2p_s(S_0)=\frac{R-2W}{4}
=\frac{R+2\sqrt R}{4},\qquad
p_s(S_0)=R/8+\sqrt R/4.
$$

For all even $r\ge6$, this count is at most $b$: the difference $R/8-\sqrt R/4-r+1$ equals $1$ at $r=6$, and increases by $3R/8-\sqrt R/4-2>0$ when $r$ increases by two. For a target size below $|S_0|$, take any subset; for a larger size, add arbitrary points, each increasing a pair count by at most one. This reaches

$$
|S_0|+b-(R/8+\sqrt R/4)
=5R/8+\sqrt R/4-r+1=U_r.
$$

Both parity cases give nonempty intervals. In the odd case $R/8\ge r$ from $r=7$ onward; in the even case use the preceding positive difference and $|S_0|>R/2$. To specify the column set completely, fix binary lexicographic order for taking a subset or adding points. Since $n>R/2$, the set has full rank, and the suffix criterion completes the construction.

**Optimality.** At the preceding depth $L=N-1=n+r-3>R/2$,

$$
V_2(L)>R^2/8=2^{L-k}.
$$

Thus even arbitrary adaptive questions cannot save one read. The intervals include $k=27,\ldots,31$ for $r=6$, $k=58,\ldots,67$ for $r=7$, and $k=121,\ldots,149$ for $r=8$.

## Dimension seventy-eight: fully adaptive parity still needs ninety-one queries {#ou-two-liar-linear-separation}

The two-batch construction here already attains the fully adaptive parity optimum. The obstruction at length $90$ is that sphere equality requires every prefix to be exactly full, whereas the first linearly dependent query creates a nonzero parity imbalance.

**The first-dependent-query obstruction.** More generally, let integers $1\le k<L$ and $0\le e\le L$ be given, and put

$$
V_e(L)=\sum_{j=0}^{e}\binom Lj.
$$

For each $1\le w\le L$, fix any set $U\subseteq\{1,\ldots,L\}$ of size $w$ and define the signed sum

$$
\Lambda_e(L,w)=
\sum_{\substack{E\subseteq\{1,\ldots,L\}\\|E|\le e}}
(-1)^{|E\cap U|}.
$$

Coordinate permutations show that this depends only on $w$, not on the choice of $U$. If $2^kV_e(L)=2^L$ and $\Lambda_e(L,w)\ne0$ at every positive integer weight $1\le w\le L$, no deterministic fully adaptive strategy without erasures can identify every $x\in\mathbb F_2^k$ against at most $e$ flips using at most $L$ homogeneous parity queries.

**Proof.** Suppose such a strategy exists. Pad every early leaf to depth $L$ with homogeneous parity queries and ignore their answers in decoding. Each address $x$ and full flip-position set $E$, with $|E|\le e$, determines a unique transcript. Two different flip sets for the same address give different answers at their first differing position: their earlier histories agree, so the queried mask is the same. Transcript sets for different addresses must also be disjoint. Thus $(x,E)\mapsto\text{transcript}$ is injective. Sphere equality makes it a bijection onto all $2^L$ binary words. In particular, every prefix of length $a$ has exactly $2^{L-a}$ such pairs $(x,E)$.

Fix a full branch and take its first linearly dependent query, at depth $a$. Since $L>k$, dependence occurs by $a=k+1$; the preceding $a-1$ rows are independent. Write $y\in\mathbb F_2^a$ for this branch's answer prefix and $A_y\in\mathbb F_2^{a\times k}$ for the rows chosen along it. Row $j$ depends only on $y_1,\ldots,y_{j-1}$, so even row $a$ is fixed before seeing $y_a$. Hence $\operatorname{rank}A_y=a-1$ and $(\operatorname{im}A_y)^\perp=\{0,u\}$ for a nonzero $u$.

Let $\varepsilon(E)$ be the indicator vector of $E$ in the first $a$ positions. Execution $(x,E)$ has prefix $y$ if and only if

$$
A_yx=y+\varepsilon(E).
$$

The forward implication is the answer equation. Conversely, induct on the positions: whenever previous answers agree with $y$, the strategy chooses the corresponding row of $A_y$, and this equation makes the next answer agree as well. This allows full adaptivity in the suffix. The image is the hyperplane defined by $u$, so for each full $E$ the equation is solvable exactly when $u\cdot\varepsilon(E)=u\cdot y$; when solvable it has exactly $2^{k-a+1}$ address solutions.

Pad $u$ by zeros to length $L$, take its support as $U$, and put $w=|u|\ge1$. Among all allowed $E$, the number satisfying this parity condition is

$$
\frac{V_e(L)+(-1)^{u\cdot y}\Lambda_e(L,w)}2.
$$

Indeed, the even and odd classes have sum $V_e(L)$ and difference $\Lambda_e(L,w)$. Each compatible pair has a deterministic continuation, and the bijection above makes these continuations distinct. The occupancy of this actual prefix is therefore exactly

$$
\begin{aligned}
2^{k-a+1}\frac{V_e(L)+(-1)^{u\cdot y}\Lambda_e(L,w)}2
&=2^{L-a}+2^{k-a}(-1)^{u\cdot y}\Lambda_e(L,w)\\
&\ne2^{L-a}.
\end{aligned}
$$

This contradicts exact prefix capacity. The calculation uses just the one matrix $A_y$ at the first dependence on this branch; it does not identify query matrices from different branches.

**Specializing to $k=78,e=2,L=90$.** First compute

$$
V_2(89)=4006>2^{89-78}=2048,\qquad
V_2(90)=4096=2^{90-78}.
$$

The sphere minimum is therefore $90$. Counting signs for flip sets of sizes zero, one, and two gives

$$
\begin{aligned}
\Lambda_2(L,w)
&=1+(L-2w)+\frac{(L-2w)^2-L}{2},\\
\Lambda_2(90,w)&=\frac{(91-2w)^2-89}{2}\ne0.
\end{aligned}
$$

The weight-one signed sum is $L-2w$. Its square contains $L$ diagonal terms and counts each unordered two-element set twice, giving the weight-two sum $((L-2w)^2-L)/2$. The final inequality holds for every integer $1\le w\le90$ because $89$ is not an integer square. This signed sum is the radius-two Hamming error ball's unnormalized Fourier coefficient at the nonzero vector obtained by padding $u$, the coefficient in the Lloyd-polynomial mechanism. The first-dependent-query obstruction excludes every fully adaptive parity strategy of length $90$; padding also excludes every shorter strategy.

**Attaining $91$ and comparing Boolean questions.** Take any $n=85$ distinct nonzero check columns with $r=7$; full rank is automatic. A retained syndrome has at most $42$ error pairs, and a six-bit suffix has $64-6-1=57$ words outside its radius-one ball. An omitted syndrome has at most $42\le64$ candidates. Thus $85+6=91$ queries suffice, proving

$$
Q_{\mathrm{ad}}^{\mathrm{lin}}(78,f)=Q_2^{\mathrm{lin}}(78,f)=91+f,\qquad
Q_2^{\mathrm{Bool}}(78,f)=90+f.
$$

For the upper bound in the Boolean equality, use Cicalese and Mundici, *Optimal Binary Search with Two Unreliable Tests and Minimum Adaptiveness*, ESA 1999, pp. 257–266, DOI [10.1007/3-540-48481-7_23](https://doi.org/10.1007/3-540-48481-7_23). Its [publisher abstract](https://link.springer.com/chapter/10.1007/3-540-48481-7_23) reports attainment of the sphere minimum by arbitrary Boolean questions in two nonadaptive batches, except for the excluded dimensions $m=2,4$; $m=78$ is in its stated scope. Those abstracted exceptions are not impossibility assertions for the excluded dimensions. We use the reported theorem's consequence at dimension $78$; the fully adaptive parity lower bound and two-batch parity construction were proved independently above. For the erasure lower bound, erasing the first $f$ attempts leaves a fully adaptive no-erasure parity strategy with at most $N-f$ queries. Thus additional batches cannot lower $91+f$, whereas arbitrary Boolean questions already attain $90+f$ in two batches.

## Why a basis alone is insufficient in the first batch {#ou-two-liar-basis-control}

A useful control holds for any number $e$ of flips. If the first batch consists of exactly $k$ independent parities, followed by a fixed homogeneous linear batch selected by the first word, its optimal length equals the optimal length of a fixed systematic linear code of distance at least $2e+1$.

Change coordinates so the first matrix is the identity and fix the first word $y=0$, with suffix matrix $M_0$. For any nonzero $d$ of weight $j\le2e$, split its support into disjoint $u,v$, each of weight at most $e$. Addresses $u,v$ can produce first word zero by flipping $u,v$, respectively, leaving total budget $2e-j$. If $|M_0d|\le2e-j$, the two suffix balls intersect, giving an indistinguishable full transcript. Hence

$$
|d|+|M_0d|\ge2e+1.
$$

For $|d|>2e$ this holds automatically, so the fixed matrix $[I;M_0]$ already defines the required code. Conversely, any such fixed systematic code corrects the errors directly. The conclusion requires a suffix that is internally nonadaptive; it explains the role of the extra check information in a Hamming first batch.

## Resources for geometric reads and sources {#ou-two-liar-resources}

The $k$-bit model specifies access to parity returns. A geometric realization continues to require the preceding page's [reusable coherent lift and known comparison operators](ch15-s05-s04-spin7-gate-address.md#ou-spin7-one-call), together with a [registered shortest two-plane arc matching each packet's actual signed endpoint and a midpoint probe](ch15-s05-s04-spin7-gate-address.md#ou-spin7-geometric-packet). Increasing the bit dimension requires supplying those resources individually. The combinatorial bounds add no physical gate repertoire and imply no new RH theorem.

The sphere bound and check-column method belong to classical coding theory; see Hamming, *Error Detecting and Error Correcting Codes*, DOI [10.1002/j.1538-7305.1950.tb00463.x](https://doi.org/10.1002/j.1538-7305.1950.tb00463.x). The unrestricted two-batch benchmark uses the Cicalese–Mundici theorem cited above. The homogeneous-mask realization, deletion criterion, and strict separation on this page have complete written arguments here.
