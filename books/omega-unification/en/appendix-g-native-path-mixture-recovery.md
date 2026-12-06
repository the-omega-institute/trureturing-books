# Recovering Native Path Mixtures from Clocks and Phases

The midpoint instrument and literal bilateral alphabet are described in the [common native readout](appendix-g-s-arc-common-native-readout.md).

## Detecting an idle midpoint in an unknown mixture of native paths

`MODEL / ARGUED` Use the one-gate versus two-gate equal-endpoint experiment with its independently mounted midpoint probe. Allow a probability mixture on the 65 alternatives, consisting of idle and all 64 possible first bilateral gates. The data at an analyzer are complete scalar projection laws of this mixture, measured by their phases at common frozen ordinates. In the signed model the midpoint spinors have their actual signs. In the projective model use absolute scalar overlaps.

Let $H$ be the 24 signed Hurwitz units and choose the 12 unoriented Hurwitz analyzer axes in the projective setting. A first gate acts as $T_{a,b}(q)=a q\bar b$, where $a,b$ are the eight positive-scalar half-units. Its pullback sends a probe axis $x$ to $\bar a x b$, which is again in $H$. Thus each native analyzer law is obtained by summing the unknown gate probabilities according to the pulled-back axis. For a probe $v$ with all the signed overlaps against $H$ distinct, the resulting laws determine precisely the matrix
$$
K=\sum_{g=0}^{64}p_g K_g
$$
on $H$, where $K_g$ is the permutation matrix of the pullback by gate $g$ and $K_0=I$. The analogous projective law gives the matrix on $H/\{\pm1\}$ when the twelve absolute overlaps are distinct. The integer probe $v=(1,2,4,17)$ has squared norm $310$, even coordinate sum, and permits every gate in the prefix test. Its native absolute-overlap values are the twelve distinct numbers
$$
\{1,2,4,5,6,7,8,9,10,11,12,17\}/\sqrt{310}.
$$
Its signed overlaps also distinguish the 24 signed axes.

The exact ranks of the native observation operators on the 65 mixture weights are 58 for signed analyzer laws and 40 for projective laws. These ranks are independent of the probe whenever the corresponding native overlaps are distinct. Indeed the observation operator is the fixed integer incidence matrix whose column $g$ is the vectorization of $K_g$. Forming these matrices using the integer doubled Hurwitz units and performing exact rational elimination gives ranks $58,40$, respectively, with gate-only ranks $57,39$. The kernels are therefore of dimensions seven and twenty-five. Since the mass sum is among the measured row sums, the kernels lie in the zero-mass subspace. Small positive and negative perturbations of a full-support gate distribution give genuine different probability mixtures with identical native analyzer laws.

Nevertheless the idle probability is determined even by the projective data. Identify $H/\{\pm1\}$ with $A_4$, and let $P$ be the orthogonal projection onto functions constant on the three cosets of the normal Klein four subgroup. Its entries are $1/4$ for two axes in the same coset and zero otherwise. For the identity action, $\operatorname{tr}(I-P)=9$. For a gate, the two trigram rotors project to nonidentity three-cycles in $A_4$. If they belong to the same quotient coset, they are conjugate and the bilateral action $x\mapsto a^{-1}xb$ fixes exactly three points, since the centralizer has size three. Its induced action on the three quotient cosets is the identity, so $\operatorname{tr}K_g=\operatorname{tr}(P K_g)=3$. If the two rotors belong to different cosets, the induced quotient action is a nontrivial cycle and neither trace has a fixed point contribution. In either case $\operatorname{tr}((I-P)K_g)=0$. Thus
$$
p_{\rm idle}=\frac{\operatorname{tr}K-\operatorname{tr}(PK)}9.
$$
This recovers the probability of the single-gate route being idle at the intermediate sample under the stated common external schedule, even if the distribution among the 64 first-gate labels is unknown and nonidentifiable.

### Finite phase measurements of the idle mixture weight

For the explicit probe above, each projective analyzer law is supported on the same twelve integer-grid values $x_j=j/\sqrt{310}$ with $j\in J=\{1,2,4,5,6,7,8,9,10,11,12,17\}$. Let $c$ be the difference of two such row distributions and $F(u)=\sum_{j\in J}c_j e^{iux_j}$. At the equally spaced target frequencies $u_r=2\pi\sqrt{310}\,r/18$, discrete Parseval gives
$$
\|c\|_2^2=\frac1{18}\sum_{r=0}^{17}|F(u_r)|^2.
$$
The coordinates can be viewed as an 18-vector with zeros at the missing grid points. By periodicity and real coefficients it suffices to take targets $r=1,\ldots,9$, with zero-frequency defect known to be zero. Let $G$ be the fixed upper gap bound of the frozen positive ordinates, augmented by their negatives and zero. For each target choose a positive actual scaled ordinate $w\gamma_r$ within $Gw$, at sufficiently small $w$. The derivative of $F$ is bounded by $\sqrt3\|c\|_2$ on the real line, because $\sum_{j\in J} x_j^2=3$. If the actual selected phase defects are uniformly at most $\delta$, Parseval and the triangle inequality yield
$$
\|c\|_2\le\delta+\sqrt3 Gw\|c\|_2,\qquad
\|c\|_2\le\frac{\delta}{1-\sqrt3 Gw}
\quad(\sqrt3 Gw<1).
$$
No interpolation error floor occurs in this finite discrete estimate. For each row the coefficient vector of $I-P$ has one $3/4$, three $-1/4$'s and zeros elsewhere, with Euclidean norm $\sqrt3/2$. Consequently the two candidate idle probabilities obey
$$
|\Delta p_{\rm idle}|
\le\frac{2\sqrt3}{3}\frac{\delta}{1-\sqrt3 Gw}.
$$
Thus twelve native projective analyzers and nine selected positive ordinates per analyzer suffice for a finite comparison of the idle-route weight, with highest ordinate at most $(\pi\sqrt{310}+Gw)/w$. Exact phase agreement gives exact equality of that weight while leaving the proved gate-mixture kernel. Both the native finite geometry and the common spectral phase calibration enter the bound.

### Recovering the conditional mixture for a registered terminal gate

When the terminal signed operator is known, the admissible midpoint choices shrink to eleven. For a target $T_{a,b}$, there are ten two-step factorizations with the same full signed operator. On either side, three first trigrams can be followed by a second trigram to make the positive target rotor, and one makes its negative. The two sides must use a common sign, giving $3^2+1^2=10$ first-gate possibilities. Together with idle these define eleven columns of the 65-column incidence operator for every registered target.

In this conditional problem all eleven mixture weights can be recovered using native analyzer laws. Number the axes by $0,1,2,3$ for the four positive coordinate units and $4,\ldots,11$ for the half-coordinate units $(1,s_1,s_2,s_3)/2$ in lexicographic order of the sign triple. Require a single fixed analyzer set that works for all 64 registered targets. The exact minimum is three axes for signed laws and four for projective laws. The signed set $(0,4,5)$ and projective set $(0,1,4,5)$ attain these bounds. Exact enumeration of the incidence ranks over the axis subsets and all terminal targets gives 48 universal signed triples and 288 universal projective quadruples. No smaller fixed set is universal. For both displayed sets, the eleven-column restricted incidence matrix $C_T$ satisfies
$$
C_T^{\mathsf T}C_T\succ \frac3{10}I_{11}
$$
for every registered target $T$, as verified by exact rational elimination and positive pivots in the shifted Gram. This uniform certificate bounds the inverse gain for arbitrary conditional mixtures.

For the projective set keep the nine-frequency DFT measurement on each axis from the preceding section. If the phase discrepancies at all selected ordinates have modulus bounded by $\delta$, the four row-distribution errors together have Euclidean norm at most $2\delta/(1-\sqrt3Gw)$. Applying the certified restricted Gram gives
$$
\|\Delta p\|_2\le2\sqrt{10/3}\,
         \frac{\delta}{1-\sqrt3Gw}.
$$
Thus 36 selected positive phase readings suffice for stable recovery of all eleven conditional weights. For signed laws, the 24 values are $\{\pm j:j\in J\}/\sqrt{310}$, and the analogous DFT uses the 35-point integer grid $-17,\ldots,17$. Its seventeen positive frequencies, mass zero and conjugate values determine the row distribution. The sum of squared support values is six, so the perturbation estimate uses derivative constant $\sqrt6$. With the three signed axes, it gives
$$
\|\Delta p\|_2\le\sqrt{10}\,
          \frac{\delta}{1-\sqrt6Gw}
$$
using 51 selected positive phase readings. Both estimates are for the specified known-terminal mixture model and require the indicated positive denominators.

## Three-step path mixtures with identical intermediate marginals

`MODEL / ARGUED` Extend the external equal-tick native gate experiment to three steps with a registered terminal signed operator $T$ among the 64 literal gates. Let $S$ be the 64 native bilateral operators and denote the signed bilateral group by $\mathcal G$. A three-step word is uniquely described by its first two prefix operators $U,V$, because its three gates are $U,VU^{-1},TV^{-1}$. The allowed pairs therefore form the edge set
$$
E_T=\{(U,V):U\in S,\ VU^{-1}\in S,\ TV^{-1}\in S\}.
$$
This defines a bipartite graph of first and second prefix operators.

For every terminal gate $T\in S$ this graph has 64 active vertices of each kind, exactly 1224 edges and one connected component. The finite assertions follow by exact enumeration of doubled Hurwitz products and simultaneous-sign identification. The edge count has a character proof. Let $A$ be the sum of the eight positive-scalar half-units in the group algebra of the binary tetrahedral group. It is central. Its scalars on the irreducible representations of dimensions $1,1,1,3,2,2,2$ are respectively $8,-4,-4,0,4,-2,-2$, obtained by the character average of the eight terms. Character inversion for $A^3$ gives 30 ordered one-sided three-step products to a specified positive half-unit and 18 to its negative. The even central-character blocks contribute $576$ in the numerator and the odd blocks $144$ or $-144$, respectively, with denominator 24. The signed bilateral endpoint requires both sides to take the same sign, giving $30^2+18^2=1224$.

Suppose that the observer knows the complete marginal laws of $U$ and $V$ for an arbitrary probability mixture on these words. This is at least as much information as all separate projected phase laws at each of the intermediate ticks. The marginals are the row and column sums of the edge probability array. For a connected bipartite graph, the incidence map to row and column sums has rank $|U|+|V|-1$: the unique row dependence on each connected component is equality of the two total sums, as can also be seen by leaf elimination on a spanning tree. The present marginal map therefore has rank 127 and kernel dimension
$$
1224-127=1097.
$$
The kernel consists of edge arrays with zero marginal sums. It is spanned by signed alternating cycles. On each non-tree edge, together with its unique path in a spanning tree, the alternating cycle provides one kernel basis vector. Thus exactly 1097 additional independent linear measurements are needed to determine an arbitrary mixture from its full marginals. One choice is the probabilities of the non-tree edges, after which the remaining tree edge probabilities follow from the known sums.

There is already a four-word ambiguity with valid integer prefixes. Number the gates lexicographically by the left and right sign triples, starting at zero. For terminal gate 0, the words in execution order are
$$
(0,39,24),\quad(0,33,30),\quad(1,38,24),\quad(1,37,30).
$$
On the integer probe $(1,2,4,17)$, the first prefix states are $(1,4,17,2)$ and $(8,-5,11,-10)$. The second prefix states are $(17,4,-2,-1)$ and $(2,1,17,4)$. Each first prefix is joined to each second prefix by one native gate and every continuation has identical terminal signed operator. The replay verifies each intermediate integer division and endpoint. Give equal mass to the first and fourth words or to the second and third. Both mixtures have identical complete marginal laws at every tick, with different joint laws of the two intermediate states. Their common terminal operator, externally assigned total duration and separate full spectral phase data cannot distinguish this particular change of correlation.

### A finite joint spectral observation

The complete 144 projective bilateral orbit of the same integer probe can be distinguished by one additional calibrated scalar analyzer. Take $a=(37,50,-39,-33)$, of squared norm $6479$. The replay verifies 144 distinct absolute integer dot products between this analyzer and the projective orbit representatives, with maximum $1401$. At every tick use the absolute normalized overlap $x=|a\cdot q|/\sqrt{6479\cdot310}$. Both intermediate prefix operators are then identifiable from their individual observed outcomes, because the full projective orbit of the probe is free. In particular the joint pair of overlaps uniquely labels every allowed edge.

For two candidate edge probability arrays let $c$ denote their difference and let
$$
F(u,v)=\sum_{e=(U,V)\in E_T}c_e\exp(iu x_U+iv x_V)
$$
be the joint phase defect. Retaining the joint complex phase is part of the measurement contract. Take the frequency grid with modulus $K=1402$ in each variable and spacing $2\pi\sqrt{6479\cdot310}/K$. Each possible axis reading is an integer grid point with index less than $K$, so two-dimensional discrete Parseval gives
$$
\|c\|_2^2=\frac1{K^2}\sum_{r,s=0}^{K-1}|F(u_r,u_s)|^2.
$$
Use centered positive and negative representatives of the frequency grids, including zero. Select nearby frozen scaled ordinates, within the common gap bound $Gw$ in each nonzero coordinate. Both partial derivatives of $F$ have modulus at most $\sqrt{1224}\|c\|_2$, since all projection coordinates have modulus at most one. Thus the normalized discrete triangle inequality gives, if the observed joint phase defects are at most $\delta$,
$$
\|c\|_2\le\frac{\delta}{1-2\sqrt{1224}Gw}
\qquad(2\sqrt{1224}Gw<1).
$$
This is an explicit finite joint spectral recovery of arbitrary three-step mixtures with registered terminal operator. Separate one-time readouts have the kernel calculated above. The full two-dimensional frequency grid gives a sufficient experiment, while the 1097-dimensional cycle space describes the minimum number of extra independent linear statistics once exact marginals have been supplied.

### Equal geometric clock laws for strictly acute paths

The graph above counts signed gate words under an external schedule. Impose now the geometric strict-acute constraint on the integer probe $v=(1,2,4,17)$ with norm squared $310$. Every successive dot numerator must belong to $(0,310)$. Assign the registered logarithmic clock cost of a step of overlap $s$ as $-\log s$, in the corresponding unit of clock gain. For any path with positive overlaps, the total clock equals minus the logarithm of their product.

There are acute path mixtures having equal complete marginal state laws, equal individual step clock laws and equal total clock law, with different joint histories. At registered terminal gate 0 take the following two uniform mixtures of three words each. The entries in the right columns are the step dot numerators (all divided by $310$ for the actual overlaps) and their integer product.

| Mixture | Word | Dot numerators | Product |
|---|---|---|---:|
| A | $0,31,32$ | $111,158,158$ | $2771004$ |
| A | $6,57,0$ | $283,283,111$ | $8889879$ |
| A | $16,42,5$ | $158,104,283$ | $4650256$ |
| B | $0,58,5$ | $111,283,283$ | $8889879$ |
| B | $6,25,32$ | $283,104,158$ | $4650256$ |
| B | $16,47,0$ | $158,158,111$ | $2771004$ |

The exact integer replay verifies these words, their legal prefixes, strict acuteness and common terminal signed operator. At each intermediate tick the same multiset of three projective states appears on both sides. The dot numerator multisets agree separately at each step, and the product multiset agrees. Thus every separate phase test of the state, each individual clock cost or the total clock cost gives the same distribution. The joint intermediate-state pairs differ. This supplies an explicit example in which equal external time and all the individual and total scalar geometric clock laws coexist with a distinguishable path correlation.

### Longer words and all adjacent joint laws

For any length $n\ge1$ in the unrestricted equal-tick signed gate-word model, the central-character calculation extends. Put $E_n=8^n-(-4)^n$, $O_n=2\cdot4^n-2(-2)^n$. The numbers of one-sided words to a specified positive half-unit and its negative are $(E_n+O_n)/24$ and $(E_n-O_n)/24$, respectively. Thus the number of signed bilateral words to any registered terminal gate is
$$
P_n=\frac{E_n^2+O_n^2}{288}.
$$
In particular $P_n\sim 64^n/288$ as $n\to\infty$.

Consider all consecutive-prefix joint marginal laws. Form the layered directed graph of active signed prefix states, with an edge when one allowed gate moves between consecutive layers and that edge can occur in a word reaching the specified terminal. The adjacent laws give the probability flow on all its edges. If $V_n$ and $A_n$ are the numbers of active vertices and edges, the linear map from the $P_n$ path masses to edge flows has rank $A_n-V_n+2$. Indeed the graph is connected through the source and terminal, so the conservation constraints at its $V_n-2$ internal vertices are linearly independent. The span of path flows is the whole real space satisfying these constraints. To prove this, the sum of all path indicators gives a strictly positive flow on every active edge. Adding a large multiple makes any other conserved real flow nonnegative. Every nonnegative conserved flow on the layered graph decomposes into source-terminal paths, by successively removing a positive path. Subtracting the same positive reference then gives the claimed span.

The signed gate product set at step two is the full 288-element bilateral group except the overall negative identity. Indeed on one side the two-step product distribution has positive support at every Hurwitz unit except $-1$, and the simultaneous sign quotient leaves only the stated bilateral exception. At step three the product set is the entire group, since multiplying this step-two set by the distinct elements of $S$ removes the possible single missing element. Every higher step still has full support. Therefore for $n\ge6$ the active layers have sizes
$$
1,\ 64,\ 287,\ \underbrace{288,\ldots,288}_{n-5},\ 287,\ 64,\ 1 .
$$
Successive edge counts are $64,4096,287\cdot64$, then $n-6$ full pairs of $288\cdot64$, then the reverse counts. Hence
$$
V_n=288n-736,\qquad A_n=18432n-65536,\qquad
\operatorname{rank}=18144n-64798.
$$
The dimension of the remaining kernel is $P_n-(18144n-64798)$, exponentially growing with length even when all adjacent prefix joint laws are provided.

For $n=4,5$ direct finite formulas give the same phenomenon. At length four the middle layer excludes the overall negative identity and the negative terminal, giving sizes $1,64,286,64,1$. The two central edge counts are $4096-6=4090$, since the two-step word count to the negative terminal is six. At length five the layer sizes are $1,64,287,287,64,1$, with central edge count $287\cdot64-63=18305$, because 63 of the predecessors of the excluded negative terminal remain in the previous active layer. In the two cases the respective ranks are 7894 and 25923, while $P_4=52000$ and $P_5=3980416$. Thus the remaining path-space kernel dimensions are 44106 and 3954493. This is an information bound even for exact adjacent joint phase readouts, since they can supply at most the adjacent flow laws.

### Fixed-length joint windows

For a fixed positive integer $r$, retain the joint law of every contiguous block of $r$ gates and its starting prefix state. This is equivalent to the joint law of $r+1$ consecutive prefix operators. When $n\ge r+6$, the rank of the linear observation from the $P_n$ path weights has the exact expression
$$
\mathcal R_{n,r}=64^{\,r-1}\big[18144(n-r)-46654\big].
$$
To see this, use a layered graph whose vertices are feasible contiguous blocks of $r-1$ edges and whose edges are feasible blocks of $r$ edges, joined by their common overlap of length $r-1$. The initial and final block layers can be joined to a super-source and super-terminal. The added edge flows follow from the observed first and last block marginals. The same path-flow argument gives rank equal to the number of observed blocks minus the number of internal overlap vertices.

For $n-r\ge6$, the total number of $r$-blocks, counting their positions, is
$$
64^r\,[2(1+64+287)+288(n-r-5)] .
$$
At the first three positions the numbers of reachable initial states are $1,64,287$, and the far suffix is unrestricted. The terminal boundary is symmetric and all remaining positions have full support. The number of internal overlap vertices is
$$
64^{r-1}\,[2(64+287)+288(n-r-4)] .
$$
Subtracting gives the displayed rank. The remaining kernel dimension is $P_n-\mathcal R_{n,r}$. In particular any fixed finite joint-window length still leaves an exponentially growing ambiguity in the unrestricted gate-word model.

### Sampling a small fraction of the joint Fourier grid

The full $K^2$ Fourier grid used in the three-step graph recovery can be greatly reduced. Let $m=1224$ be the number of distinct feasible edge outcomes. Choose $N$ independent uniform frequency pairs from the centered $K\times K$ target grid. On the $m$ edge coefficients a row is the vector of their complex phases, of squared norm exactly $m$. Discrete orthogonality gives identity mean Gram. Hence by the matrix Chernoff lower-tail bound, with probability at least $1-m\exp[-N/(8m)]$ the sampled normalized Gram is at least $I/2$, simultaneously for every edge array.

Replace both nonzero target frequencies of each chosen pair by actual signed scaled zero ordinates within $Gw$. The row error on an arbitrary coefficient array $c$ has magnitude at most $2\sqrt m Gw\|c\|_2$ by the two derivative bounds. The sampled norm of the exact phase at the target pairs is at least $\|c\|_2/\sqrt2$ on the Gram event. Therefore if the measured phase difference has empirical root mean square at most $\delta$, it follows that
$$
\|c\|_2\le
\frac{\delta}{1/\sqrt2-2\sqrt m Gw}
\quad\text{for }2\sqrt m Gw<1/\sqrt2 .
$$
It suffices to use $N\ge8m\log(m/\beta)$ selected joint frequency pairs to achieve this uniform estimate with failure probability at most $\beta$. The maximum ordinate height is unchanged from the full grid. The bound holds also when the marginal laws are already known, in which case the coefficients belong to the $1097$-dimensional cycle space.

There is also a deterministic weighted selection of $O(m)$ joint frequency pairs. Write $Q=K^2$ for the number of grid pairs and realify the complex coefficient space to dimension $2m$. For a row $z\in\mathbb C^m$, put $x=(\operatorname{Re}z,-\operatorname{Im}z)$, $y=(\operatorname{Im}z,\operatorname{Re}z)$, so both squared norms are $m$. Their normalized rank-one outer products, summed over the grid, equal $I_{2m}$ by complex Parseval. The Batson--Spielman--Srivastava real frame sparsification theorem with oversampling parameter 9 selects at most $18m$ of these real vectors, with nonnegative weights and combined Gram $S$ satisfying $I\preceq S\preceq4I$. [Batson, Spielman and Srivastava](https://doi.org/10.1137/090772873)

Combine the weights of the two real vectors belonging to each complex frequency pair and divide by $Q$, obtaining nonnegative weights $p_j$. The lower Gram bound implies $\sum_j p_j |F(u_j,v_j)|^2\ge\|c\|_2^2$. Also $\operatorname{tr} S=m\sum p_j\le8m$ since each original real vector has squared norm $m$, so $\sum p_j\le8$. After replacement of frequencies by actual scaled ordinates, the weighted perturbation norm is at most $2\sqrt{8m}Gw\|c\|_2$. If the actual selected phase discrepancies have modulus at most $\delta$, their weighted norm is at most $\sqrt8\delta$. Consequently the deterministic weighted selection obeys
$$
\|c\|_2\le\frac{\sqrt8\,\delta}{1-2\sqrt{8m}Gw},
$$
with a positive denominator. This is a linear-in-$m$ sufficient observation count using nonnegative readout weights. It is an existence and stability result from the frame sparsification theorem; the exact selected grid pairs and weights are not specified by the earlier finite replay.

### Exact information-minimal joint frequency set with known marginals

Once both full marginals are known, the remaining real cycle space has dimension $1097$. A complex phase value can supply at most two independent real scalar constraints. Hence any collection of complex phase pairs that distinguishes every such mixture must contain at least $\lceil1097/2\rceil=549$ pairs.

For all 64 registered terminal gates this lower count is attained by one common set at the ideal grid. The exact replay constructs 549 distinct frequency pairs modulo $1402$, using nonzero coordinate frequencies and avoiding opposite duplicates and self-opposite pairs, using the fixed seed $20261206$ in Python's pseudorandom sequence. Stack the 128 marginal incidence rows with the real and imaginary phase rows. To certify the rank algebraically, let $\zeta$ be a primitive 1402nd root of unity. Using twice the real row and $2i$ times the imaginary row gives entries $\zeta^k+\zeta^{-k}$ and $\zeta^k-\zeta^{-k}$ in the cyclotomic integer ring. The Fourier exponent $k$ is the dot product of the sampled frequency pair with the two integer labels of an edge. Over the prime field of order $12619$, $512$ is a primitive 1402nd root. Substitution $\zeta\mapsto512$ defines a reduction of the cyclotomic ring. The combined matrix has modular rank 1224 for each of the 64 terminal gates. A nonzero modular minor proves the corresponding original minor nonzero, so the real observation map is injective on the cycle space. This supplies a cardinality-optimal finite phase design at the ideal targets.

There is a positive, although very conservative, stability radius when using nearby frozen ordinates. Let $m=1224$, $N=549$, and $\varphi(K)$ be Euler's totient at $K=1402$. A nonzero $m\times m$ minor $D$ of the cyclotomic matrix has algebraic-integer norm of absolute value at least one. Every conjugate determinant is at most $(2\sqrt m)^m$ in modulus by Hadamard's inequality, so $|D|\ge(2\sqrt m)^{-m(\varphi(K)-1)}$. Multiplying the imaginary rows by $-i$ makes the matrix real without changing determinant modulus. The minor has operator norm at most $2m$. Its smallest singular value is therefore at least
$$
\eta=(2\sqrt m)^{-m(\varphi(K)-1)}(2m)^{-(m-1)}.
$$
For an exactly known marginal difference zero, the stacked observation matrix measures only the phase rows, scaled by two. Its normalized ideal phase norm is at least $\eta\|c\|_2/(2\sqrt N)$. With the same nearest-ordinate replacement estimate, the actual phase discrepancy obeys
$$
\|c\|_2\le
\frac{\delta}{\eta/(2\sqrt N)-2\sqrt m Gw}
$$
when the denominator is positive. This proves finite exact recovery at sufficiently small $w$ without adding constraints to the 549 selected pairs. For usable conditioning, the previously proved oversampled designs give far larger guaranteed stability radii.

### Explicit practically conditioned grid for one registered terminal

For terminal gate 0, choose 1024 joint grid pairs from the uniform grid pseudorandom sequence initialized with seed $20261207$. An exact quantized-Gram certificate gives the normalized realified phase map a smallest singular value greater than $169/1000$ on the entire 1224-dimensional real edge space, without assuming known marginals.

For the certificate, replace each sine and cosine of a grid phase by an integer divided by $S=2^{18}$. Arb verifies the individual absolute approximation errors below $1/S$. Stack the $2N$ real integer rows into $A$, with $N=1024$. The exact integer Gram is $B=A^{\mathsf T}A$, so the quantized normalized Gram is $G=B/D$ with $D=NS^2$. Numerical Cholesky proposes a factor of $G-I/32$, rounded to an integer matrix $C$ on scale $Q=2^{20}$. Its proposal is verified independently by computing the exact integer residual
$$
R=B-\frac{D}{Q^2}CC^{\mathsf T}-\frac{D}{32}I .
$$
All products and row sums use integer arithmetic with explicit overflow bounds. The maximum absolute row sum of the residual divided by $D$ is less than $1/1000$. Consequently $G\succeq(1/32-1/1000)I$, since $CC^{\mathsf T}$ is positive semidefinite. The normalized difference between the exact realified phase rows and their quantized approximation has Frobenius norm at most $\sqrt{2m}/S<1/1000$, where $m=1224$. With $1/32-1/1000>(17/100)^2$, the exact ideal phase map has smallest singular value greater than $169/1000$. The floating-point Cholesky step is only a way to propose the integer factor, and the subsequent exact check suffices regardless of its numerical algorithm.

Thus, after selecting actual scaled ordinates within $Gw$ of each target coordinate, the measured phase discrepancy with root mean square at most $\delta$ gives
$$
\|c\|_2\le
\frac{\delta}{169/1000-2\sqrt{1224}Gw}
$$
where the denominator is positive. This explicit oversampled design provides a much larger certified stability radius than the general algebraic determinant bound for the exact information-minimal set. The practical certificate here is for terminal gate 0.

## The complete ordered clock vector can still lose path correlations

`MODEL / ARGUED` Use the same integer probe $(1,2,4,17)$, squared norm $310$, the strict acute constraint $0<d_j<310$ on every step dot numerator, and a registered signed terminal gate. Each actual scalar clock reading is $-\log(d_j/310)$ in the chosen gain units. Instead of retaining separate clock marginals or the total-clock distribution, retain also the full ordered law of the triple $(d_1,d_2,d_3)$. Suppose additionally that the observer has the complete marginal distribution of each intermediate signed state.

Even these data need not recover the joint history. For terminal gate 0, take the following two uniform mixtures. The labels are in the lexicographic native gate ordering of the preceding section, starting at zero.

| Mixture | Word | Ordered dot numerators |
|---|---|---|
| A | $0,31,32$ | $111,158,158$ |
| A | $31,32,0$ | $232,232,111$ |
| A | $32,48,31$ | $232,111,158$ |
| B | $0,32,31$ | $111,158,158$ |
| B | $31,40,32$ | $232,111,158$ |
| B | $32,31,0$ | $232,232,111$ |

The signed first-prefix states in each mixture are exactly
$(1,4,17,2),(8,5,11,10),(6,-7,9,12)$.
Their signed second-prefix states form the same set
$(-5,-10,11,8),(1,2,4,17),(-9,6,7,12)$.
Every word has the common signed terminal state $(1,4,17,2)$, and the common signed terminal operator is gate 0. All integer divisions are legal and every dot numerator lies strictly between zero and 310. The ordered triple multisets agree, but the pairings of first and second states differ. Thus the full joint clock vector law and each full signed state marginal are equal, while the joint state history differs. Any observable depending only on the clock vector, including all functions of the total or individual step costs, has the same distribution.

The precise residual linear ambiguity is computable for every terminal gate in this acute model. For each admissible edge $e=(U,V)$, include its columns in the incidence matrix of three categorical observations, namely the first-prefix state, the second-prefix state and the ordered overlap triple. A zero-mass signed array lies in its kernel exactly when all three observed laws agree. A row incident to only one surviving edge forces that coefficient to zero, so one may recursively remove singleton columns and then calculate the rational rank of the remaining matrix. At terminal 0 there are 452 acute edges and 394 distinct ordered clock vectors. After singleton elimination the reduced matrix has 84 surviving columns and nullity 14.

Across all 64 registered terminal gates, the exact histogram of kernel dimensions is
$$
\begin{array}{c|rrrrrrrr}
\dim\ker&0&12&13&14&15&16&17&19\\
\text{number of targets}&20&2&12&12&2&6&6&4 .
\end{array}
$$
Thus the ordered clock vector together with complete intermediate marginals determines all acute path mixtures for twenty terminal gates. Forty-four targets still admit distinct mixtures with these same data. For fixed target, the rank computation also determines exactly how many additional independent linear joint observations are required. Any nonzero kernel array has zero total mass and can be realized as the difference of probability mixtures after scaling its positive and negative parts. This establishes a finite observation-equivalence relation under the specified geometric logarithmic clock and native path preparation.

### Ten joint phase pairs close the remaining acute-clock ambiguity

The maximum residual dimension over the 64 registered terminals is 19. A complex phase pair supplies at most two real constraints, so a single universal collection must have at least ten pairs. This lower bound can be attained with explicit, uniformly stable phase observations.

Use the calibrated reference $a=(37,50,-39,-33)$ from the previous joint recovery, which separates the 144 projective probe states by their absolute integer dot products. For every edge set retain only its columns surviving singleton elimination. On the grid of modulus $1402$ take the ten frequency-index pairs
$$
(1047,343),(1379,65),(1098,1383),(748,649),(241,1264),
(918,480),(1231,1062),(1081,1228),(1321,1342),(1270,542).
$$
Each coordinate index is represented by its centered signed frequency, with spacing $2\pi\sqrt{6479\cdot310}/1402$. For each target the real and imaginary joint phase rows complete the observed incidence matrix to full column rank. This is verified exactly by replacing the primitive 1402nd root with $512$ in the prime field of order $12619$, using its sum and difference with the inverse root for the two rows. Full modular rank proves full rank of the real observation on the remaining kernel.

There is also a useful uniform singular-value certificate. Let $B$ be an exact integer basis for the kernel of the reduced incidence matrix, so any allowed difference is $c=Bz$. Quantize the sine and cosine rows at the ten selected frequency pairs into an integer matrix $A$ at scale $S=2^{18}$. Arb checks that every original coefficient differs from its quantized value divided by $S$ by less than $1/S$. In all 44 nontrivial cases, exact rational positive-pivot elimination certifies
$$
8192(AB)^{\mathsf T}(AB)-10 S^2 B^{\mathsf T}B\succ0.
$$
Thus the normalized quantized phase operator on the residual difference space has singular lower bound $1/\sqrt{8192}$. Its distance from the unquantized row operator is at most $\sqrt{2m_{\rm rem}}/S<1/10000$ for every surviving column count $m_{\rm rem}$ (at most 114). Therefore the ideal ten-pair phase operator has normalized singular lower bound $1/100$ uniformly on the exact residual kernel.

Choose actual signed scaled ordinates within the fixed gap $Gw$ of the ten ideal frequency pairs in each coordinate. The two coordinate derivative bounds on the residual support give a normalized perturbation norm at most $2\sqrt{114}Gw\|c\|_2$. For known identical intermediate marginals and ordered clock laws, if the actual joint phase defect has empirical root mean square at most $\delta$, then
$$
\|c\|_2\le\frac{\delta}{1/100-2\sqrt{114}Gw}
$$
whenever the denominator is positive. Thus the same ten selected joint phase pairs give the information-theoretically minimal universal supplement to the complete clock and state-marginal observations in this finite acute model.

### Stability when the clock and marginal laws also carry error

Let $D$ denote the complete integer incidence matrix for the first and second state marginals and the ordered clock law before singleton elimination. Let $P$ be the realified ten-pair ideal phase observation with its real and imaginary rows unnormalized. On every one of the 64 terminal models, including the full acute edge support, the combined matrix $[D;P]$ has smallest singular value greater than $1/1000$.

The exact replay establishes this quantitative statement by quantizing the phase entries at scale $S=2^{22}$, with Arb checking each error below $1/S$. For the integer phase matrix $A$, the combined Gram numerator is $B=S^2D^{\mathsf T}D+A^{\mathsf T}A$. A numerical Cholesky factor of $B/S^2-2^{-19}I$ proposes an integer factor $C$ at scale $Q=2^{36}$. Exact integer matrix multiplication verifies that the residual
$$
(Q^2/S^2)B-CC^{\mathsf T}-2^{-19}Q^2 I
$$
has absolute row sums below $2^{-21}Q^2$ for every terminal. Hence the quantized combined Gram is bounded below by $3\cdot2^{-21}I$. The phase quantization error in operator norm is at most $\sqrt{20m}/S<1/10000$, for the full acute edge count $m\le540$. Since $\sqrt{3\cdot2^{-21}}>11/10000$, the stated $1/1000$ lower singular bound follows.

Let $\epsilon$ be the Euclidean discrepancy of the supplied base categorical probability laws, stacked in the three incidence blocks. Let $\delta$ be the root mean square complex phase discrepancy at the ten measured pairs. With nearest scaled ordinate displacement at most $Gw$ per coordinate, the unnormalized phase perturbation operator has norm at most $2\sqrt{10m}Gw$. Consequently the full distribution difference satisfies
$$
\|c\|_2\le
\frac{\sqrt{\epsilon^2+10\delta^2}}
{1/1000-2\sqrt{5400}Gw},
$$
provided the denominator is positive. This bound is uniform over the terminal gates. It accommodates finite errors in the base scalar and state laws in addition to the ten supplementary phase pairs.

The exact enumeration and certificates can be reproduced with the [archived experiment](https://github.com/the-omega-institute/trureturing-experiments/blob/9f4ba4b9b707ee7530a70cfba3db32313bc6c610/experiments/ch39-omega-research/replay/acute-ordered-clock-equivalence.py).

## Finite spectral recovery of the base laws of the acute path model

`MODEL / ARGUED` Continue with the signed terminal gate, the integer probe $(1,2,4,17)$, and the acute three-step preparation above. Each path carries signed intermediate states $U,V$ and three clock coordinates $\tau_i=\log(310/d_i)$. In addition to the ten joint phase pairs that recover the residual path correlations, the three categorical base laws can themselves be recovered from finite phase observations.

### Information-minimal observations of either state marginal

For each prefix slot, exact enumeration gives 2 terminal gates whose marginal support has cardinality 42, 16 with cardinality 43, and 46 with cardinality 44. The calibrated label $b(q)=|\langle(37,50,-39,-33),q\rangle|$ is injective on every such support, with values strictly between zero and 1402. Across both slots the enumeration yields 83 distinct label sets.

Take the scalar coordinate $b/\sqrt{6479\cdot310}$ and the Fourier spacing $2\pi\sqrt{6479\cdot310}/1402$. A common set of 22 positive frequency indices is
$$
9,41,67,72,73,138,139,163,216,277,328,334,405,415,418,424,429,470,492,532,573,593.
$$
For every support, the real matrix consisting of the exact mass row and the 44 phase quadrature rows has least singular value greater than $3/50$. In the replay, Arb bounds each phase quantization error below $1/S$ at $S=2^{18}$. If $B$ is the integer Gram numerator and $C$ is the proposed integer triangular factor at $Q=2^{32}$, exact integer arithmetic checks that the absolute row sums of
$$
(Q^2/S^2)B-CC^{\mathsf T}-Q^2 I/256
$$
are below $Q^2/2^{20}$. Subtracting the Frobenius perturbation bound $44/S$ from the certified quantized gain gives the stated $3/50$. Every isolated marginal probability law on its support is realizable by choosing at least one admissible path per state. The largest support then has 43 free real parameters when mass is known, so at least 22 complex phase observations are required. The displayed construction attains this minimum for either marginal in isolation.

### Finite observations of the complete ordered clock law

Across all terminals the ordered clock support has between 305 and 479 categories. The maximum support consequently requires at least 239 complex observations when its mass is known. This follows because every probability law on that support can be realized by choosing a path in each clock category. The positive scalar coordinate
$$
t=(10\tau_1+7\tau_2+9\tau_3)/26
$$
separates all categories within each terminal support. Exact integer sorting of $d_1^{10}d_2^7d_3^9$, followed by outward logarithm bounds, gives a minimum separation greater than $3.9\cdot10^{-7}$. Since $0<t<\log310$, the Fourier nodes $e^{i\pi t/\log310}$ are distinct. Known mass and the positive frequencies $j\pi/\log310$, $1\le j\le239$, give a consecutive Vandermonde system using conjugate observations. Thus 239 common nominal scalar phase observations suffice for exact recovery. This count concerns the isolated law and the ideal frequencies.

A separate finite construction gives a quantitative bound without the small scalar separation. Use the actual three clock coordinates jointly on each path. Take 384 frequency triples $f_i$ indexed by $0\le i<384$. Read the first six successive four-byte big-endian integers of SHA-256 of the ASCII string `omega-acute-clock-0-` followed by the decimal index $i$. Reduce them modulo 401 to obtain $v_0,\ldots,v_5$. Set $f_i=(v_0-v_3,v_1-v_4,v_2-v_5)$, so every coordinate is in $[-400,400]$.

The real and imaginary rows of $\exp(i f_i\cdot\tau)$, normalized by $1/\sqrt{384}$, have least singular value greater than $1/5$ on every one of the 64 clock supports. Indeed, Arb checks both quadratures at integer scale $S=2^{20}$ for all 9490 clock triples occurring anywhere in the model. For each support, let $B$ be the unnormalized integer Gram numerator. A proposed integer factor $C$, with $Q=2^{36}$, satisfies the exact residual bound
$$
\max_i\sum_j\left|\left((Q^2/S^2)B-CC^{\mathsf T}-16Q^2I\right)_{ij}\right|<Q^2/128.
$$
The certified normalized phase gain is therefore greater than
$$
\sqrt{(16-1/128)/384}-\sqrt{958}/2^{20}>1/5.
$$
The factor proposal may use floating point. The residual, Gram, and outward quantization checks supply the proof. This construction measures the joint phase of the three coordinates on the same path.

### Moving all phase measurements to scaled zero ordinates

Retain the earlier finite-gap hypothesis for scaled signed ordinates. Let $G=H_{\rm gap}w$ bound the displacement of each target frequency, with all required frequencies available in the registered cutoff. If $\delta_U,\delta_V$ are the empirical root mean square complex phase discrepancies of either marginal, its categorical Euclidean discrepancy is bounded by
$$
\frac{\sqrt{22}\,\delta_U}{3/50-\sqrt{968}G},\qquad
\frac{\sqrt{22}\,\delta_V}{3/50-\sqrt{968}G}
$$
respectively, for positive denominators. The mass row has zero discrepancy. For the 384 joint clock observations with RMS complex discrepancy $\delta_C$, the ordered clock-law discrepancy is at most
$$
\frac{\delta_C}{1/5-3\log(310/27)\sqrt{479}G}.
$$
Here the exact model enumeration gives $d_i\ge27$, and the derivative bound follows from $|\tau_i|\le\log(310/27)$. For $H_{\rm gap}=100$, $w\le1/500000$, the denominator exceeds $4/25$.

Finally use the earlier combined noisy-law certificate with ideal unnormalized gain greater than $1/1000$, and denote by $\delta_J$ the RMS complex discrepancy of the ten supplementary joint state-phase pairs. When $H_{\rm gap}=100$ and $w\le1/40000000$, the two marginal bounds are each below $79$ times their RMS error, the clock bound is below $51/10$ times its RMS error, and the combined denominator exceeds $1/1600$. If $p,p'$ are two probability laws on admissible paths with the same registered terminal, then
$$
\|p-p'\|_2\le1600\sqrt{79^2(\delta_U^2+\delta_V^2)+(51/10)^2\delta_C^2+10\delta_J^2}.
$$
All four errors may thus be specified directly through finite phase observations. The conclusion is a quantitative equivalence and separation theorem for this native signed-state and logarithmic-clock model, conditional on the stated availability of scaled zero ordinates. It uses the common phase grid as a measurement mechanism for the geometric logarithmic clock and the transported frame history.

### Weighting the measured base laws increases the admissible ordinate displacement

The same ten joint state-phase pairs also admit a stronger weighted certificate. Write $D$ for the incidence matrix of the three base laws and $P$ for the unnormalized realified joint phases. For all 64 targets, the ideal least singular value of $[32D;P]$ exceeds $0.033$, and that of $[64D;P]$ exceeds $0.037$. The replay forms the exact integer Gram numerator of each weighted matrix with phase scale $S=2^{22}$ and factor scale $Q=2^{40}$. It verifies the absolute residual row sums below $Q^2/2^{20}$, with diagonal offsets $9Q^2/8192$ and $23Q^2/16384$ respectively. The resulting singular lower bounds include the phase quantization perturbation. For $H_{\rm gap}=100$ and $w\le1/500000$, the actual gain at weight 64 exceeds $1/140$. For stacked base-law Euclidean error $\epsilon$ this gives
$$
\|p-p'\|_2\le140\sqrt{64^2\epsilon^2+10\delta_J^2}.
$$
The weighting acts on the supplied error norm as well as the ideal gain. It extends the available ordinate displacement for the simultaneous noisy-law observation map.

[state marginals](https://github.com/the-omega-institute/trureturing-experiments/blob/396a75f92ef6cd19b9fc5891defa222830c0975a/experiments/ch39-omega-research/replay/acute-state-marginal-phase-recovery.py) · [ordered clock phase frame](https://github.com/the-omega-institute/trureturing-experiments/blob/396a75f92ef6cd19b9fc5891defa222830c0975a/experiments/ch39-omega-research/replay/acute-ordered-clock-phase-frame.py) · [weighted joint phases](https://github.com/the-omega-institute/trureturing-experiments/blob/396a75f92ef6cd19b9fc5891defa222830c0975a/experiments/ch39-omega-research/replay/acute-weighted-joint-phase-recovery.py)
