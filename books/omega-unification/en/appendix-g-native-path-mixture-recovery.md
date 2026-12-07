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

## Intrinsic heap equivalence and directional recovery of the same path fibres

`MODEL / ARGUED` Use the previous acute three-step native preparation, with integer probe $z=(1,2,4,17)$, squared norm 310, intermediate states $U,V$, and fixed signed endpoint $e$. Divide each state by $\sqrt{310}$ when treating it as a point of the unit quaternion sphere. This permits a comparison between the source-free geometry of an ordered path and the information observed from an installed Hopf axis.

### The complete source-free path orbit

On the unit quaternions take the heap operation $[a,b,c]=ab^{-1}c$ and the round metric. The simultaneous isometries of this heap are exactly the orientation-preserving round isometries, the group $SO(4)$. For one direction, every simultaneous left and right multiplication $q\mapsto a q b^{-1}$ preserves the heap and metric. These transformations give all of $SO(4)$ by the unit-quaternion double cover. Conversely, a round isometry extends to an orthogonal linear map on $\mathbb R^4$ by preservation of inner products. If its orientation is negative then it is a left-right multiplication composed with quaternion conjugation. Conjugation reverses multiplication order and does not preserve the heap, as witnessed by $[i,1,j]=k$ while $[-i,1,-j]=k$ and $\bar k=-k$. An orientation-reversing isometry therefore fails to preserve the heap.

For two ordered quadruples, equality of their full Gram matrices gives an isometry between their spans. If the span is deficient, a choice of orientation on the orthogonal complement extends it to an element of $SO(4)$. If the span has dimension four, equality of their oriented determinants gives the positive orientation of the unique extension. Consequently, the complete equivalence class of the ordered path $(z,U,V,e)$ under heap isometries fixing $z,e$ is determined by its Gram matrix and signed four-volume. In our integer normalization a complete class label is
$$
(d_1,d_2,d_3,\ \langle z,V\rangle,\ \langle U,e\rangle,\ \det(z,U,V,e)).
$$
The remaining Gram entries are fixed by the normalization and endpoint. The first three entries are precisely the overlaps encoded by the logarithmic clocks. This is the complete ambient heap-isometry equivalence; in particular only the paths' ordered four vertices enter the class.

Even knowing the full distribution of this complete class together with both intermediate signed-state marginals need not recover the path mixture. Exact enumeration and rational rank over all 64 registered terminal gates give residual kernel dimensions
$$
\begin{array}{c|rrr}
\dim\ker&0&1&2\\
\text{terminals}&36&24&4.
\end{array}
$$
Retaining the complete Gram class alone in this calculation gives the same histogram, so the oriented four-volume gives no further resolution. The law of the four-volume alone also leaves the original kernel of the three base laws unchanged, as verified by equality of the exact ranks. The kernel basis of the full class and marginal observations in the replay consists of 32 six-edge cycles, with coefficients of magnitude one and zero four-volume on every supported path.

A minimum-support example for terminal 0 uses the gate words
$$
\begin{aligned}
A&=\{(0,56,7),(7,0,56),(56,7,0)\},\\
B&=\{(0,7,56),(7,56,0),(56,0,7)\}.
\end{aligned}
$$
Put mass $1/3$ on each word within each mixture. The signed state marginals coincide, and each mixture has the same three class labels. Written as (ordered clock numerators, two remaining dot products, signed volume), these are
$$
((111,44,44),-155,310,0),\quad
((44,111,44),-155,-155,0),\quad
((44,44,111),310,-155,0).
$$
Their path mixtures differ. The support size of six is minimal among all nonzero differences preserving these observations over the 64 terminals. Indeed, a difference preserving both marginals has degree at least two at each incident vertex of its simple bipartite support graph. A nonzero support of size at most five must be a four-edge rectangle with alternating signs and equal magnitudes. All such rectangles in the reduced base support were enumerated exactly, and their opposite diagonals always have unequal full-class multisets. This excludes every smaller difference.

### From one installed Hopf axis to two

Let $h_1(q)=q i\bar q/310$ and $h_2(q)=q j\bar q/310$ be the three-component Hopf directions for the integer states $q$. When the only supplied laws are the full ordered clock law and both state marginals, the nine joint moments of $h_1(U)\otimes h_1(V)$ still leave a residual kernel of dimension as large as ten. Exact ranks give the histogram
$$
\{0:20,3:2,4:12,5:12,6:2,7:6,8:6,10:4\}.
$$
The sixteen signed bilinear state moments leave maximum dimension nine, with histogram $\{0:20,2:2,3:12,4:12,5:2,6:6,7:6,9:4\}$. Adjoining all mixed degree-three monomials in the state coordinates suffices to remove that residual ambiguity.

For a directed geometric observation, use instead the two orthogonal axes. Concatenate $h_1(q),h_2(q)$ to a six-component vector $H(q)$. Index the 36 cross components $H_a(U)H_b(V)$ by $6a+b$ with $0\le a,b<6$. The 19 components
$$
1,2,5,6,7,10,11,14,16,21,23,24,26,27,29,30,32,33,34
$$
are an information-minimal supplement to the three base laws. All 64 exact stacked ranks are full, and the normalized coordinates have least gain greater than $1/40$ on the original base kernel when the nineteen rows are unnormalized. For the exact certificate let $B$ be an integer basis of the residual kernel and $C$ the selected unnormalized integer Hopf cross components applied to $B$, with each cross component scaled by $310^2$. On every nonzero kernel exact rational positive-pivot elimination verifies
$$
1600 C^{\mathsf T} C-310^4 B^{\mathsf T} B\succ0.
$$
Thus if the base laws agree and the nineteen real moment differences have stacked Euclidean norm at most $\eta$, the path difference in Euclidean norm is at most $40\eta$. Four terminals have original residual dimension 19, so fewer than 19 real linear observations cannot distinguish all residual probability mixtures.

When the complete intrinsic heap-orbit law is also available, the required directional information is smaller. Its residual maximum dimension is two. On each of the three fixed imaginary coordinate axes $i,j,k$, any two distinct components of the corresponding nine joint Hopf moments suffice on every terminal. The replay verifies all 108 choices by the exact rank of their restrictions to the full-class kernel. This is also information-minimal since four terminals have dimension two. These conclusions compare observation protocols using the same path preparation. Intrinsic path shape describes the source-free equivalence class, while calibrated joint directions distinguish the remaining couplings between successive observed states. The specific $i$-axis pair with components $(x,z)$ and $(z,x)$ also has a least gain greater than $7/50$ on this smaller kernel. The exact cycle basis has squared norm six per column and disjoint supports when there are two columns. The one-column squared gain is its moment-column squared length divided by $6\cdot310^4$. For two columns, the determinant squared divided by their Frobenius norm squared and $6\cdot310^4$ gives a lower bound. The minimum of these rational bounds is greater than $(7/50)^2$. This gives path defect at most $(50/7)\eta$ when the complete class and state laws agree and the two moment errors have Euclidean norm $\eta$. The ambient round comparison and heap are the structures used in the orbit calculation. A specified Berger metric or fixed fibre connection in the S-arc model would further restrict the permitted isometries.

[heap orbit replay](https://github.com/the-omega-institute/trureturing-experiments/blob/a69bebe2ae64da8b318473d2e732940e3e37d723/experiments/ch39-omega-research/replay/acute-heap-orbit-recovery.py) · [Hopf moment replay](https://github.com/the-omega-institute/trureturing-experiments/blob/a69bebe2ae64da8b318473d2e732940e3e37d723/experiments/ch39-omega-research/replay/acute-hopf-cross-moment-recovery.py)

## Fixed Hopf connection and spectral recovery from the middle leg

`MODEL / ARGUED` Fix an imaginary quaternion unit $\nu\in\{i,j,k\}$ and write $Jq=q\nu$, $\alpha_q(v)=\langle v,Jq\rangle$ on the round unit sphere. A round heap isometry $F\in SO(4)$ preserves the contact form exactly when $FJ=JF$. Indeed $F^{-1}JFq$ and $Jq$ are tangent to the sphere at $q$, so equality of the forms on that tangent space is equivalent to equality of these vectors. The centralizer is $U(2)$. A map preserving the unoriented fibre lines satisfies $FJq=\pm JFq$, with a single global sign by continuity. The group is $U(2)\rtimes C_2$, since complex conjugation in complex dimension two preserves real orientation. Within the round heap isometries, the Berger metric $a^2g_{\rm round}+(b^2-a^2)\alpha\otimes\alpha$, with $a,b>0$ and $a\ne b$, has this same preservation group.

The Hermitian inner product is $h(x,y)=\langle x,y\rangle+\mathrm i\langle Jx,y\rangle$. Equality of the ordered Hermitian Gram matrices gives a unitary isometry of the complex spans, which extends by an isometry of the complements. This classifies ordered quadruples under $U(2)$. For the unsigned fibre group, identify each Gram matrix with its simultaneous conjugate. In the registered acute model use the squared norm $N=310$ and fix both endpoints individually. The exact minimum endpoint Gram determinant numerators are $1690,2610,1690$ for axes $i,j,k$, with denominator $N^2$. The minimum absolute imaginary numerator is $3$ for each axis, with denominator $N$. Thus the endpoints span the complex two-space and have a nonreal pairing. A unitary map fixing them is the identity. An antiunitary map fixing them would conjugate their nonreal pairing. Hence the full Hopf orbit label is injective on the paths of every terminal, with either fibre convention.

On integer coordinates the middle leg has dot numerator $d_2=U\cdot V$ and contact numerator $b_2=\langle U\nu,V\rangle$. For its normalized endpoints $x,y$, put $\theta=\arccos(d_2/N)$ and $\eta=(y-x\cos\theta)/\sin\theta$. On the unit-speed short arc $x\cos s+\eta\sin s$, skew-symmetry of $J$ gives $\alpha(\dot\gamma)=b_2/(N\sin\theta)$ throughout, so the connection integral is $\theta b_2/(N\sin\theta)$. The joint law of middle length and absolute connection integral therefore determines the law of $(d_2,|b_2|)$.

The ordered clock law, both signed state marginals and this joint middle-leg law determine the path law. The exact replay eliminates each path using a categorical row with one surviving column and builds an integer left inverse by substitution. The squared operator norm is at most $504$ on $i$ and $1500$ on $j,k$, by the minimum of the squared Frobenius norm and the product of the maximum absolute row and column sums. These constants give Euclidean path error at most $\sqrt{504}$ or $\sqrt{1500}$ times the stacked categorical error. The marginal law of $|b_2|$ with the same base laws can leave a residual dimension of five.

### Ten scalar contact phases

For the signed coordinate $b_2/N$ take frequencies $2\pi Nk/621$ at the indices
$$
19,26,27,124,138,171,197,221,259,277.
$$
Across all 64 terminals and three axes, the ten complex phases have normalized gain greater than $1/20$ on the kernel of the base incidence matrix $D$. The maximum residual dimension is 19, so ten complex measurements attain the information lower bound. Arb checks the quadrature quantization error below $1/S$ at $S=2^{22}$. For an integer kernel basis $B$ and integer phase rows applied to it, denoted by $C$, rational positive-pivot elimination checks $380C^{\mathsf T}C-10S^2B^{\mathsf T}B\succ0$. The normalized true gain exceeds $1/\sqrt{380}-\sqrt{228}/S>1/20$.

For noisy base laws the full map $[32D;P]$ with unnormalized phase quadratures has gain greater than $3/20$. For each terminal and axis, the quantized Gram numerator $M$ and proposed integer triangular factor $L$ at $Q=2^{40}$ have exact absolute residual row sums below $Q^2/2^{20}$ in
$$
(Q^2/S^2)M-LL^{\mathsf T}-371Q^2I/16384.
$$
Its Gram lower bound gives the claimed gain after subtracting the phase quantization bound $\sqrt{10800}/S$.

Assume the registered cutoff contains signed scaled zero ordinates within $G=H_{\rm gap}w$ of each target. With stacked base-law error $\epsilon$ and RMS complex contact phase error $\delta_B$, the path-law difference $c$ satisfies
$$
\|c\|_2\le\frac{\sqrt{32^2\epsilon^2+10\delta_B^2}}{3/20-\sqrt{5400}G}
$$
when the denominator is positive. The perturbation bound uses $|b_2|/N\le1$. At $H_{\rm gap}=100$ and $w\le1/100000$ the denominator exceeds $1/14$. The previous finite base-law readouts at the same width give $\epsilon\le\sqrt{164^2(\delta_U^2+\delta_V^2)+26^2\delta_C^2}$. With exact base laws the bound is $\|c\|_2\le\delta_B/(1/20-\sqrt{114}G)$ for a positive denominator. These estimates concern the registered finite path model and the stated availability of scaled ordinates.

For a theoretical cutoff use the explicit zero-count estimate $|N_+(t)-M(t)|\le B(t)$ for $t\ge e$, where $M(t)=t\log(t/(2\pi e))/(2\pi)$ and $B(t)=0.1038\log t+0.2573\log\log t+9.3675$. The lower bound $M(t+100)-M(t)-B(t+100)-B(t)$ exceeds $9$ at $t=e$. Its derivative is at least $100/[2\pi(t+100)]-0.3611/t-0.3611/(t+100)>0$ for $t\ge e$. Indeed, after multiplication by $t(t+100)$ the last expression is affine with positive slope and is positive at $e$. Also $M(100)-B(100)>10$, so at least one positive ordinate is within distance $100$ of every target in $[0,e]$. Reflection covers negative targets. All ideal targets in the state, clock and contact readouts have absolute value below $3767$. The largest state target is $2\pi\sqrt{6479\cdot310}\,593/1402<3767$, the clock coordinates have magnitude at most $400$, and the contact targets are below $869$. Therefore an all-zero cutoff at height $3767/w+100$ provides the required grid with $H_{\rm gap}=100$. At $w=10^{-5}$ the sufficient height is below $377000000$. The frozen RH input places these ordinates on the critical line. [Explicit zero-count bound](https://arxiv.org/abs/2107.06506)

[contact phase replay](https://github.com/the-omega-institute/trureturing-experiments/blob/a69bebe2ae64da8b318473d2e732940e3e37d723/experiments/ch39-omega-research/replay/acute-hopf-contact-phase-recovery.py)

## Two unsigned contact moments with noisy orbit readings

For a registered acute terminal, let $p$ be its probability vector on paths. Write $O$ for the incidence matrix of complete round $SO(4)$ orbits of the four path points, and $L$ for the stacked incidence matrices of the two signed state marginals. Thus $A=[O;L]$ maps path probabilities to the three categorical distributions. Work at fixed registered category labels. For the fixed Hopf axis $i$, put $t=\langle Ui,V\rangle/310$ on integer middle-leg states and write $M$ for the two rows $t^2,t^4$. Both moments are invariant under reversal of the fibre direction.

With exact categorical readings, the kernel of $A$ has dimension at most two. Each nonzero residual column is an alternating six-edge cycle of coefficients $\pm 1$, with disjoint supports when there are two columns. The basis $B_0$ therefore satisfies $B_0^{\mathsf T}B_0=6I$. For a one-column basis the squared moment gain is $\|MB_0\|_2^2/6$. For two columns it is at least $\det(MB_0)^2/(6\|MB_0\|_F^2)$, by bounding the larger squared singular value by the squared Frobenius norm. The exact minimum lower bound over the 64 terminals is $432/1428125>(1/60)^2$. Two real measurements are necessary for a uniform supplement since four terminal kernels have dimension two.

### Simultaneous stability of the path law

The full maps $[A;M]$ and $[16A;M]$ have smallest singular values greater than $1/230$ and $1/63$, respectively, on every terminal. For a weight $a\in\{1,16\}$, set $D=310^4$ and $P=DM$, which is an integer matrix with rows $310^2\langle Ui,V\rangle^2$ and $\langle Ui,V\rangle^4$. The corresponding integer Gram numerator is $H=(aD)^2 A^{\mathsf T}A+P^{\mathsf T}P$. Let $S=2^{40}$ and use a floating-point factorization to propose an integer lower triangular matrix $C$ at scale $S$. For $\kappa=230$ or $63$, respectively, let $s=\lceil S^2/\kappa^2\rceil/S^2+2^{-22}$. The exact replay verifies that every absolute row sum of
$$
H/D^2-CC^{\mathsf T}/S^2-sI
$$
is strictly less than $2^{-23}$. Symmetry bounds the operator norm by the largest absolute row sum. The Gram eigenvalues therefore exceed $s-2^{-23}>1/\kappa^2$.

For two path laws write $x=p-p'$, $\epsilon=\|Ax\|_2$, and $\eta=\|Mx\|_2$. Both certificates apply, giving
$$
\|x\|_2\le\min\!\left(230\sqrt{\epsilon^2+\eta^2},\ 63\sqrt{256\epsilon^2+\eta^2}\right).
$$

### Stability of the geometric quotient

Only 96 of the 27,216 orbit classes across all terminals contain two paths, and the remaining 27,120 are singletons. A terminal has at most six paired classes. Let $Q$ split each orbit total uniformly over the columns in its class, and let $B$ assign coefficients $+1,-1$ to the two columns of each pair. Then $OQ=I$, $\ker O=\operatorname{im}B$, $B^{\mathsf T}B=2I$, and $\operatorname{im}Q\perp\operatorname{im}B$. Put $W=LB$, $G=W^{\mathsf T}W$. The exact small-block identity $G(G-2I)(G-6I)=0$ gives
$$
W^+=\frac{13G-2G^2}{36}W^{\mathsf T}.
$$
Indeed the polynomial in front of $W^{\mathsf T}$ has values $0,1/2,1/6$ at the three possible eigenvalues. For $o=Ox$ and $\ell=Lx$, the orthogonal projection onto $(\ker A)^\perp$ is
$$
r=Qo+B\,W^+(\ell-LQo).
$$
It has the same categorical readings as $x$ and is orthogonal to the residual cycle space. The replay bounds $\|W^+LQ\|_F^2\le 8$ for every terminal. Together with $\|Q\|_2\le 1$, orthogonality of the two lifts, and $\|W^+\|_2\le 1/\sqrt{2}$, this gives
$$
\|r\|_2\le \sqrt{17}\|o\|_2+\|\ell\|_2
       \le\sqrt{18}\sqrt{\|o\|_2^2+\|\ell\|_2^2}.
$$
This quotient estimate depends only on orbit totals and state marginals. The unsigned moments determine the remaining cycle coordinates.

[Unsigned contact moments](https://github.com/the-omega-institute/trureturing-experiments/blob/15947812a8c0f56ecd8c594bee40639e81bc54fa/experiments/ch39-omega-research/replay/acute-heap-orbit-contact-moments.py) · [Quotient stability](https://github.com/the-omega-institute/trureturing-experiments/blob/15947812a8c0f56ecd8c594bee40639e81bc54fa/experiments/ch39-omega-research/replay/acute-heap-orbit-quotient-stability.py)

## The endpoint rotation relating two paths in the same orbit

Let $q_0,q_3$ be the fixed integer endpoints, $N=310$ their common squared norm, and $e=\langle q_0,q_3\rangle$. Among the acute paths at the 64 native terminals, 96 round $SO(4)$ orbit classes contain two paths. In every such class $0<e<N$, the span $E=\operatorname{span}(q_0,q_3)$ is a plane, and the unique path-matching isometry fixing $q_0,q_3$ has principal rotation angle
$$
\phi=\pi-\arccos(e/N)
$$
on $E^\perp$.

The exact replay verifies the following dot-product relations for each pair of corresponding middle states $x,y$ that move. Write $p$ for the endpoint assigned to that middle state, namely $q_3$ for the first state and $q_0$ for the second, and write $q$ for the other endpoint. Then $x$ and $y$ have common endpoint dot products $a=\langle x,p\rangle=\langle y,p\rangle$ and $b=\langle x,q\rangle=\langle y,q\rangle$. Moreover $\langle x,y\rangle=b$, and the two possibilities are
$$
\begin{aligned}
a=-N/2&:\quad b=N/2-e,\\
a=+N/2&:\quad (b-N/2)^2=e(N-e).
\end{aligned}
$$
On each class the sign is common to all moving states. There are 72 negative and 24 positive classes. A state that does not move equals its corresponding endpoint $p$.

The equal endpoint dot products imply that $x,y$ have the same orthogonal projection onto $E$. Inverting the two-by-two endpoint Gram matrix gives its squared norm
$$
P=\frac{N(a^2+b^2)-2eab}{N^2-e^2}.
$$
For either displayed branch, substitution gives $P=N(b+e)/(N+e)$. At least one middle state moves, so its orthogonal component is nonzero. In the oriented stabilizer the only remaining action is a rotation of $E^\perp$, uniquely determined by that component. Its cosine is
$$
\frac{b-P}{N-P}=-\frac eN.
$$
Since the full round orbit identifies the two paths, the same rotation carries the whole ordered path. The formula gives the principal angle. Its signed value depends on the orientation and direction chosen for the comparison.

This path rotation gives an exact example of a blind observation axis. Choose the unit imaginary quaternion $\nu$ along $\operatorname{Im}(\bar q_0q_3)$. Right multiplication by $\nu$ preserves $E$ and $E^\perp$. On the latter plane it is a quarter-turn, so it commutes with every endpoint stabilizer rotation. Thus $\langle U\nu,V\rangle$ and all its moments agree between the paired paths when observed along this axis. The fixed-axis moment certificates above use an axis that separates the residual cycles.

For a unit-normalized initial point $p=q_0/\sqrt N$, let $z=\exp(\nu\phi/2)$ with the signed angle chosen in the oriented complement. The lift of the endpoint rotation can be written $F(x)=pz\bar p\,x\bar z$. On $p\,\operatorname{span}(1,\nu)$ this fixes every vector, and on its complement quaternion conjugation rotates by $\phi$. Consequently the imaginary part $\chi=\operatorname{Im}(\bar U V)$ of the relative middle quaternion rotates by conjugation by $z$. For any unit imaginary observation axis $n$, the two paths give the same unsigned contact moments exactly when
$$
n\cdot(\chi-\chi')=0 \quad\text{or}\quad n\cdot(\chi+\chi')=0.
$$
The replay checks $\|\chi\|=\|\chi'\|$ and $\chi'\ne\pm\chi$ in every paired class. The two exceptional great circles are consequently distinct and have orthogonal normals. Each of $i,j,k$ lies on these circles for exactly 12 of the 96 pairs.

The same distinction persists at the level of mixtures. On each residual one- or two-dimensional cycle space the unsigned moment entries are polynomials of degrees two and four in $n$. A maximal rank minor that is nonzero at $i$ restricts to a nonzero polynomial on the sphere. Each such analytic zero set has empty interior and surface measure zero, so a common open dense full-measure set of axes works for all 64 terminals. A quantitative neighborhood follows from $|t_n-t_i|\le\|n-i\|_2$ on every path and $\bigl||u|^k-|v|^k\bigr|\le k|u-v|$ for $|u|,|v|\le1$ and $k=2,4$. The twelve-column bound for the residual support gives an operator perturbation of at most $\sqrt{240}\|n-i\|_2$. Thus $\|n-i\|_2\le1/2000$ retains gain greater than $1/120$. For a terminal with two paths in a class, the axis determined by its endpoints still has identical contact values throughout each orbit class.

There is also a common axis with strict separation on every individual pair. For $n=(7,-8,0)/\sqrt{113}$ the minimum difference in squared normalized contact values exceeds $1/41$ among all 96 pairs. At this same axis, the two moments restricted to the residual cycle space have least gain greater than $1/63$ at all terminals. The replay compares the squared contact numerators using common denominator $310^2\cdot113$ and certifies the moment gain with the one- and two-column rational estimates above.

[Exact endpoint rotation and observation-axis replay](https://github.com/the-omega-institute/trureturing-experiments/blob/196d62bbcfcdc9fb680543fe9870932f1115f7df/experiments/ch39-omega-research/replay/acute-heap-orbit-pair-angle.py)

## Two critical-line cosine observations for unsigned contact

Keep the full round orbit law and two signed state marginals with incidence matrix $A$. Use the fixed Hopf axis $i$ and normalized middle contact $t=\langle Ui,V\rangle/310$. Two real cosine expectations, at target angular frequencies $248/5$ and $356/5$, separate the remaining path directions. These observables are invariant under fibre reversal.

On the zero space of $A$, the ideal two-row observation matrix $C$ has gain greater than $3/4$ on all registered terminals. Only paired orbit classes can support this space. Its cycle basis $B$ satisfies $B^{\mathsf T}B=6I$. The interval replay uses Arb to verify positivity of $(CB)^{\mathsf T}(CB)-6(3/4)^2I$, using the one or two leading principal minors. Since the residual dimension reaches two, this attains the lower bound on the number of real linear observations.

With noisy categorical readings the full maps $[A;C]$ and $[16A;C]$ have ideal gain greater than $1/20$ and $11/20$, respectively. Round the entries of $C$ at denominator $2^{26}$, with each error less than $2^{-26}$ certified by Arb. The integer Gram replay checks the absolute residual row sums of a proposed triangular factor at scale $2^{40}$. Its certified squared gain exceeds the desired squared threshold by $3\cdot2^{-21}$ before removing quantization. The actual gain bounds follow after subtracting the quantization operator norm at most $\sqrt{2m}\,2^{-26}$, where $m\le540$ is the path count per terminal.

Under the frozen RH input and the explicit zero count used above, each unscaled target lies above the first positive ordinate. The two flanking ordinates are at most $100$ apart, so at least one is within $50$. Moving to the scaled ordinate therefore costs at most $G=50w$. It suffices to retain ordinates through height $(356/5)/w+50$. At $w=1/50000$ this is $3{,}560{,}050$. Each cosine row changes by at most $G$ per path since $|t|\le1$. The perturbation norm is at most $\sqrt{1080}\,G$ on the full space, and at most $\sqrt{24}\,G$ on the kernel because its support has at most twelve paths. Thus for $w\le 1/50000$, with categorical Euclidean error $\epsilon$ and actual two-cosine Euclidean error $\eta$, the path-law difference satisfies
$$
\|p-p'\|_2\le\min\!\left(59\sqrt{\epsilon^2+\eta^2},\ 2\sqrt{256\epsilon^2+\eta^2}\right).
$$
When the categorical distributions are exact, the bound becomes $(50/37)\eta$. At $w\le 10^{-5}$ the two full-law coefficients improve to $30$ and $15/8$, respectively.

[Two critical-line cosine readouts replay](https://github.com/the-omega-institute/trureturing-experiments/blob/763bbe3f5d543995ff9a4e339b774a8ab2eab4f8/experiments/ch39-omega-research/replay/acute-heap-orbit-two-zero-readouts.py)

## Spectral recovery of the complete acute orbit law

In the registered native model, let $d=(p\cdot U,U\cdot V,V\cdot r,p\cdot V,U\cdot r)$ be the ordered integer overlap vector. At fixed endpoints this is all the variable Gram information of the ordered four-point path. The exact enumeration checks that each occurring vector $d$ has a unique oriented volume. Hence these five signed inner products classify the full round $SO(4)$ orbit on the finite path support, and the $O(4)$ and $SO(4)$ classes coincide on this support. Every choice of four of these coordinates fails to distinguish some pair of classes at some registered terminal. The largest support has 537 classes.

For $k\in\mathbb Z^5$ use the joint phase $\exp(2\pi \mathrm i k\cdot d/621)$. This is the product of the five phases at angular frequencies $2\pi\cdot310 k_j/621$ on the normalized contacts $d_j/310$. Each five-factor joint reading must use the same underlying path. To generate a common frame, take $0\le j<448$ and $0\le h<5$. Let $k_h$ be the first four bytes of the SHA-256 digest of the string acute-so4-orbit:0:$j$:$h$, interpreted as an unsigned big-endian integer, reduced modulo 621 and reduced further by 310.

The 448-row complex phase operator has gain greater than $11/50$ after dividing the Euclidean norm of its rows by $\sqrt{448}$. The replay rounds the two quadratures to denominator $2^{23}$ and uses Arb to check the individual error bound $2^{-23}$. In the real matrix stacking both quadratures, the exact normalized Gram residual of the proposed triangular factor at scale $2^{40}$ has row sums in absolute value below $2^{-18}$. The imposed diagonal shift is at least $(11/50)^2+2^{-16}$. Subtracting the rounding perturbation $\sqrt{2\cdot537}\,2^{-23}$ yields the ideal gain.

Under the frozen RH input and the explicit zero count, move each nonzero target coordinate to a signed scaled ordinate within $G=50w$. At $w\le1/50000$, every nonzero target divided by $w$ lies above the first positive ordinate in magnitude. A zero target is the constant factor. Since $|d_j/310|\le1$, every joint complex entry changes by at most $5G$. Thus the normalized operator changes by at most $5\sqrt{537}\,G$, and its actual gain is greater than $1/10$.

Let $\delta_O$ be the RMS complex discrepancy of these orbit readings, $\delta_U,\delta_V$ those of the two state frames, and $\eta$ the Euclidean discrepancy of the two unsigned real cosine readings. The stacked categorical error is at most
$$
\epsilon=\sqrt{100\delta_O^2+164^2(\delta_U^2+\delta_V^2)}.
$$
Together the three spectral blocks give the full path-law inequality
$$
\|p-p'\|_2\le\min\!\left(59\sqrt{\epsilon^2+\eta^2},\ 2\sqrt{256\epsilon^2+\eta^2}\right).
$$
The largest angular target is below $3767$, from the state frame. The orbit coordinates have maximum target below $973$, and the two cosine targets are below $72$. A common ordinate cutoff of $3767/w+50$ suffices, which equals $188{,}350{,}050$ at $w=1/50000$.

[Exact joint spectral orbit-law replay](https://github.com/the-omega-institute/trureturing-experiments/blob/ee89200f5aef289c374036bb497e0b90042865a9/experiments/ch39-omega-research/replay/acute-heap-orbit-spectral-law.py)

## Probe dependence of orbit orientation

For a terminal gate $g:x\mapsto a x\bar b$, let $h:x\mapsto a x b$ be its companion. Both $a$ and $b$ have real part $1/2$. Put $Jx=\hat a x$, $Kx=x\hat b$, where $\hat a,\hat b$ are their unit imaginary directions. The commuting orthogonal complex structures $J,K$ give a decomposition into the two orthogonal planes $Jx=Kx$ and $Jx=-Kx$. The planes have dimension two because, on the quaternion space, $JK$ is a traceless involution. On one plane $g$ is the identity and $h$ rotates by $2\pi/3$. On the other, the roles exchange. In particular $g,h$ commute, $h^3=I$ and $(g-I)(h-I)=0$.

Consider the three pairs of words obtained by putting $g$ in one fixed slot and exchanging $h,h^{-1}$ in the other two. For a unit probe $x$, put $d=x\cdot gx$ and $c=1/2-d$. The companion overlaps equal $c$ for either sign. The adjacent overlaps are the three arrangements $(d,c,c),(c,d,c),(c,c,d)$. The two cross overlaps in those three cases are respectively $(-1/2,1),(-1/2,-1/2),(1,-1/2)$. These values follow by applying $g,h$ separately on the two planes. If $g$ occupies the middle slot, the four points lie in a space of dimension at most three because $gh^{\pm1}x=gx+h^{\pm1}x-x$. In the other two cases one endpoint repeats. Hence the oriented volume is identically zero in all six paths.

These are all the pairs of distinct words with identical overlap polynomials at fixed terminal. The replay enumerates $78{,}336$ words and finds $77{,}952$ singleton polynomial classes and 192 paired classes. It compares five homogeneous quadratics and the homogeneous quartic volume exactly. For this purpose evaluate at $4(1,M,M^5,M^{25})$ with $M=2^{24}$. The monomials of a fixed degree at most four have distinct exponents of $M$. The magnitude of each coefficient in a difference of quartic volumes is at most $48\cdot16^4<M$, with a smaller bound for a difference of overlap quadratics. Successive reduction modulo $M$ proves that vanishing on this probe is equivalent to polynomial vanishing. It follows that on an open dense set of probes, which has full spherical measure, equality of the five inner products implies equality of oriented volume. The exceptional set is contained in a finite union of zero sets of nonzero quadratic differences.

### A uniform orientation neighborhood and a conditioning obstruction

At the normalized registered probe $x_*=(1,2,4,17)/\sqrt{310}$, the replay also compares all words, including those outside the strict acute domain. In addition to the 192 universal pairs, 24 accidental pairs coincide in their Gram readings. The two volume polynomials agree identically for each of these 24 pairs. All other pairs differ by at least $1/310$ in an overlap coordinate at $x_*$. Because the normalized overlap of two orthogonal images is $2$-Lipschitz in the chordal probe distance, the difference for a pair of words is $4$-Lipschitz. Throughout the chordal ball $\|x-x_*\|_2<1/1240$, equal five-coordinate readings therefore imply equality of oriented volume even after changes in acute admissibility.

The conditioning of exact orbit probabilities has a different boundary. At terminal 12, consider words $(13,15,50)$ and $(50,9,13)$, with gate indices starting at zero as in the replay. They are strictly acute at $x_*$. Perturb the unnormalized probe to $q(t)=(1+t,2,4,17)$. The difference of their normalized overlap vectors is
$$
\frac{23t+t^2}{310+2t+t^2}(0,0,0,1,-1)
$$
up to the order in which the paths are subtracted. For small nonzero $t$, the two paths thus lie in distinct classes. If every observed Fourier coordinate frequency has magnitude at most $K$, the complex discrepancy between the two pure-class readings in every row is at most $2K|23t+t^2|/(310+2t+t^2)$. Their class probability vectors differ by $\sqrt2$ in Euclidean norm. Any inverse bound for these exact class probabilities from a uniformly bounded Fourier band must therefore diverge at least on the order of $1/|t|$ as the collision is approached.

### Strictly acute probes with opposite orientations

For the two native words $(2,21,41)$ and $(2,37,25)$ at terminal 1, take $q=(t,t,0,1)$ normalized by $\sqrt{1+2t^2}$. The three adjacent overlaps are
$$
\frac{(1+4t,1-2t,1+2t)}{2(1+2t^2)}
$$
and the two cross overlaps both vanish. For $-1/4<t<1/2$ all three adjacent overlaps lie in $(0,1)$. The normalized oriented volumes are $\pm(2t-1)/(2(1+2t^2))$, which are nonzero on this interval. A second example uses the positive probe $(1,1,1,1)/2$ and words $(2,49,11)$ and $(2,31,37)$ at the same terminal. Its three adjacent overlaps and the endpoint overlap are $1/2$, the five-coordinate vectors agree, and the oriented volumes are $-1/2,+1/2$.

[Exact probe-rigidity replay](https://github.com/the-omega-institute/trureturing-experiments/blob/9aeef1888302364ccd49190f24839b52c8e2c6da/experiments/ch39-omega-research/replay/acute-heap-orbit-probe-rigidity.py)

## Bounding the first orientation failure

At the registered unit probe $x_*=p/\sqrt{310}$, write an overlap difference of two words as $D(x)=x^{\mathsf T}Sx$. Each single overlap has symmetric matrix of operator norm at most one, so $\|S\|_2\le2$. If $d=D(x_*)$ and $x=x_*+h$ is a unit probe, then $x_*\cdot h=-\|h\|_2^2/2$. After separating the tangent part of $Sx_*$ this gives
$$
|D(x)-d|\le 2\|Sx_*-dx_*\|_2\|h\|_2+(2+|d|)\|h\|_2^2.
$$
For radius $r=0.005245$, first discard word pairs whose signed-volume polynomials agree, then pairs with a reference overlap gap above $4r$. The remaining 134 pairs each have a separating overlap by the displayed bound. The replay checks it by squaring the inequality after subtracting the quadratic term, using exact rational arithmetic.

The acute catalogue is constant on this ball. Each adjacent overlap has symmetric eigenvalues $1$ and $-1/2$, because each native letter acts as the identity on one plane and as a $2\pi/3$ rotation on its complement. Conjugating by a prefix preserves those eigenvalues and subtracting $I/4$ gives an operator of norm $3/4$. Unit probes therefore give a chordal Lipschitz bound of $3/2$ for an adjacent overlap. At $x_*$ these overlaps are at distance at least $3/310$ from zero and $7/310$ from one, so no acute decision changes.

On the line $p+t(21,-37,7,1)$, the two words $(4,11,51)$ and $(4,19,43)$ ending at terminal 3 have identical overlaps when $-4+1860t-24t^2=0$. Their signed-volume sum vanishes there. At the smaller root both are strictly acute and their volumes are nonzero and opposite. The chordal distance of the normalized probe is less than $0.005268$.

[Exact spherical-gradient replay](https://github.com/the-omega-institute/trureturing-experiments/blob/a89ee510b2868ca78e964054e042230f7ebb7a14/experiments/ch39-omega-research/replay/acute-heap-orbit-probe-radius.py)

## Exact distance to the first orientation failure

In the ball of radius $0.005268$, the same exact gradient test leaves only 32 potentially orientation-changing word pairs. Their nonzero overlap differences are all $\pm x^{\mathsf T}Bx/2$ with the same symmetric matrix
$$
B=\begin{pmatrix}2&1&0&1\\1&0&-1&-2\\0&-1&-2&1\\1&-2&1&0\end{pmatrix}.
$$
Of these pairs, 16 are acute at the registered probe and throughout the ball. They occur four each at terminals 3, 19, 44 and 60. Their signs disagree at the closest point of the quadric $x^{\mathsf T}Bx=0$.

Indeed $B^2=6I$, $p^{\mathsf T}Bp=-8$ and $Bp=(21,-37,7,1)$. Put
$$
t=\frac{8}{1860+\sqrt{1860^2-384}},\qquad q=p+tBp,\qquad A=I-tB.
$$
Then $q^{\mathsf T}Bq=0$, $A$ is positive definite, and $Aq=(1-6t^2)p$. For any unit $x$ on the quadric, $x^{\mathsf T}Ax=1$ and Cauchy–Schwarz in the $A$ inner product gives
$$
p\cdot x\le \sqrt{p^{\mathsf T}A^{-1}p}.
$$
Equality for the maximum holds only at $x=q/\|q\|_2$. This maximizes the inner product with the registered direction and so minimizes chordal distance. As the replay checks opposite signs on all 16 acute pairs there, this unique probe is the first orientation failure. Its exact distance is $\sqrt{2-2(p\cdot q)/(\sqrt{310}\|q\|_2)}$, approximately $0.005267811239790028$.

Equivalently, separating the $+\sqrt6$ and $-\sqrt6$ eigenspaces of $B$ gives
$$
\rho_*=\sqrt{2-2\sqrt{\frac{1+\sqrt{1-8/72075}}2}}.
$$
A unit vector on the quadric has squared norm $1/2$ in each eigenspace. Aligning its two components with those of $p$ gives the maximizing cosine, since the squared norm imbalance of the normalized $p$ is $8/(310\sqrt6)$ in magnitude.

[Exact first-failure replay](https://github.com/the-omega-institute/trureturing-experiments/blob/897caad1570eb7c452067fb862ee67a49c0436c1/experiments/ch39-omega-research/replay/acute-heap-orbit-first-failure.py)

## Two critical-line ordinates recover the first lost orientations

At the closest failure probe, fix the terminal and the unsigned Gram law. For terminals 3, 19, 44 and 60, exactly four Gram classes split into two opposite orientations, with two acute routes in each such class. All other Gram classes have a single orientation. With unit probe $x$ and ordered route $(x,U,V,r)$, put $w=\langle x,V\rangle-\langle U,r\rangle$ and $D=\det(x,U,V,r)$. The exact field replay reduces all Gram numerators modulo $\lambda^2-465\lambda+6$, where $\lambda=6t$. The four split classes have $w=-1,-1/2,1/2,1$. Their volume magnitudes share a value $v$ within each terminal, with $v>129/1000$ in all four cases.

In the four classes write $\delta_j=m_{j,+}-m_{j,-}$ for the signed excess. With the unsigned totals fixed, flipping mass between the two orientations in each class gives four independent directions. This remains true after supplying any statistics that depend only on the Gram labels. At any fixed law with positive masses on both orientations in all four classes, fewer than four scalar linear expectations leave a nonzero perturbation with the same observations. Conversely, the real expectations of $D$ times
$$
1,\qquad \frac{7w-4w^3}{3},\qquad \frac{8w^2-5}{3},\qquad 4w^3-3w
$$
act on $\delta$ by $v$ times a four-by-four Hadamard matrix, up to contributions fixed by the Gram law. The gain is $2v$. This is optimal for four such multipliers bounded in magnitude by one on the four split classes, since the squared Frobenius norm of any resulting matrix is at most $16v^2$. The multipliers can be clipped to $[-1,1]$ on the rest of the catalogue without changing this gain.

Two complex readings suffice. Consider the expectations of $D e^{i\theta w}$ at ideal angles $2\pi/3$ and $4\pi/3$. On the four nodes the cosine rows are mutually orthogonal with norm $1$, the sine rows are mutually orthogonal with norm $\sqrt3$, and even rows are orthogonal to odd rows. The least real singular value on $\delta$ is $v$. If both angles have errors at most $G$, the Frobenius norm of the perturbation is at most $vG\sqrt{2\sum_j w_j^2}=vG\sqrt5$. Thus the gain remains at least $v(1-\sqrt5 G)$.

For the frozen RH input and the registered zero-gap bound of $100$, both angles can be replaced by scaled positive critical-line ordinates at every width $s\le1/50000$ with $G\le50s$. At the width $1/50000$ itself the replay additionally encloses positive Hardy $Z$ at $104719.5$ and $209439.5$ and negative Hardy $Z$ at $104720$ and $209440$. Each interval therefore contains a critical-line ordinate, and either interval gives displacement less than $1/50000$ at its corresponding angle. In both cases the gain exceeds $16/125$. With an exact Gram law and joint Euclidean reading error $\eta$, the error in the signed excess vector is at most $(125/16)\eta$. Two complex observations attain the lower bound within this class of observations.

Adding the exact marginal of the first prefix state leaves only the two positive $w$ nodes unknown. Adding the exact marginal of the second leaves only the two negative nodes. The replay checks both incidence matrices by exact row reduction. On either two-node support the columns of a single ideal complex readout have normalized real inner product $\cos(\theta/2)=\pm1/2$. Either ordinate therefore suffices with gain at least $v(1/\sqrt2-G\sqrt5/2)>9/100$. The two-dimensional residual requires at least two real scalars. With both prefix marginals, all four signed excesses are already determined.

The same two-ordinate gain extends across the full certified patch of the failure quadric. Let $x_*$ be the first failure point, $\hat p=p/\|p\|$, $\rho_*=\|x_*-\hat p\|$, and $R=0.005268$. For any unit $x$ on the quadric with $\|x-\hat p\|\le R$, use $A=I-tB$. Since $Ax_*=\hat p/(\hat p\cdot x_*)$ and both $A$ norms are one, expansion of $(x-x_*)^{\mathsf T}A(x-x_*)$ gives
$$
\|x-x_*\|^2\le
\frac{R^2-\rho_*^2}{(1-t\sqrt6)(1-\rho_*^2/2)} < (1/22000)^2.
$$
The first-failure classification fixes the same four pairs on this patch. Each overlap difference of a listed pair vanishes identically on the quadric. Each of the listed determinants keeps its sign because changing the unit probe by $\varepsilon$ changes the determinant by at most $4\varepsilon$, by multilinearity and unit column norms. Any additional opposite-sign coincidence would contradict the same exact gradient exclusion used on the entire ball.

The weight $w$ changes by at most $4\varepsilon$ as well, by bounding each of its two inner-product changes by $2\varepsilon$. For the two actual frequencies $\theta'_1,\theta'_2$, the change in the realified phase matrix before volume weighting is at most $8\varepsilon\sqrt{(\theta'_1)^2+(\theta'_2)^2}$. Each diagonal volume factor has magnitude at least $129/1000-4\varepsilon$. Inserting $\varepsilon=1/22000$ and the same $G\le 1/1000$ in these bounds proves gain greater than $16/125$ uniformly on the patch.

[Critical-line orientation replay](https://github.com/the-omega-institute/trureturing-experiments/blob/b6647ef7775edb39885ab7f3b7c81804ba8d9314/experiments/ch39-omega-research/replay/acute-heap-orbit-first-failure-spectral.py)

## The closest orientation failure outside the first quadric

For the registered probe $\hat p=(1,2,4,17)/\sqrt{310}$, consider only strictly acute native three-gate paths. Outside the first failure quadric $q^{\mathsf T}Bq=0$, the closest probe where the unsigned Gram law loses orientation is a single algebraic point. Its chordal distance is $0.0205745913644\ldots$. Terminals 23 and 40 each have one Gram class with two opposite orientations there. Their normalized oriented volumes are approximately $\pm0.243621730925$.

On the closed chordal ball of radius $R=21/1000$, the replay bounds each adjacent overlap below zero whenever the tangent-gradient estimate certifies that it cannot reach zero from its negative registered value. It then screens the remaining route pairs using the same estimate for overlap differences and discards pairs with identically equal volume polynomials. The survivors give 80 pairs on 13 systems of homogeneous quadratics. Three of those systems contain $q^{\mathsf T}Bq$. For nine others, a linear combination of the quadratics has a certified nonzero value throughout the ball. To check this, apply the same sphere estimate with $\|S\|_2$ bounded by the maximum absolute row sum of the symmetric matrix of the combination. The final system has four route pairs.

Every point of the ball has positive fourth coordinate. In the chart $(a,b,z,1)$ the ball implies $1/5<z<27/100$. Exact lexicographic elimination gives the basis $296a+P(z),888b+Q(z),F(z)$, where
$$
F(z)=z^8-14z^7+40z^6+110z^5-66z^4-50z^3-8z^2+2z+1.
$$
The replay lists both coordinate polynomials $P,Q$ and verifies the entire basis against the three original quadratics. Sturm root counting gives exactly one root in that interval. Its rational isolation interval is $(0.255752488558956,0.255752488558959)$. Taking $(a,b,z)=(-P(z)/296,-Q(z)/888,z)$ and normalizing gives the claimed probe. A ball-arithmetic enclosure certifies that it is inside the screening ball and has $q^{\mathsf T}Bq<0$. Two of the four route pairs are excluded by a strictly negative adjacent overlap. The others are strictly acute with opposite volume signs. Any closer failure outside the first quadric would lie in the screening ball, where this is the only such point.

With the unsigned Gram law fixed, the residual dimension is one at each of the two terminals. The expectation of signed volume recovers this single mass difference with gain greater than $243/1000$. The same gain is obtained by using the complex expectation of signed volume times $e^{i\theta w}$ at either of the preceding critical-line ordinates, since the two paths have a common $w$ and the phase has unit modulus.

[Exact elimination and oriented-route replay](https://github.com/the-omega-institute/trureturing-experiments/blob/976f4ac6be8ad37dc4251de686360d2284051aba/experiments/ch39-omega-research/replay/acute-heap-orbit-next-failure.py)

## The same two ordinates recover orientation on the second quadric

Within chordal distance $R=3/125$ of the registered probe, every orientation-changing coincidence between strictly acute native three-gate paths lies on the first quadric, at the isolated point just found, or on the quadric $x^{\mathsf T}B_2x=0$, where
$$
B_2=\begin{pmatrix}
0&1&1&2\\
1&-2&0&1\\
1&0&2&-1\\
2&1&-1&0
\end{pmatrix}.
$$
The exact sphere estimate leaves 150 pairs on 25 systems. Of the systems containing neither quadric, 11 are excluded by taking linear combinations with coefficients between $-4$ and $4$. The remaining system is the isolated one. The larger ball still maps into the same Sturm interval $1/5<z<27/100$.

Here $B_2^2=6I$, $p^{\mathsf T}B_2p=36$, and $B_2p=(40,14,-8,0)$. The unique point of the second quadric nearest to the registered unit probe is the normalization of $p-tB_2p$, with
$$
t=\frac{36}{1860+\sqrt{1860^2-6\cdot36^2}}.
$$
The positive form $I+tB_2$ gives the nearest-point argument and the cap estimate just as for the first quadric. The nearest chordal distance is $\rho_2=0.02371307284486792328\ldots$. Every point of the second quadric in the radius-$R$ ball lies within $\varepsilon=3/800$ of this nearest point, by the bound
$$
\|x-x_2\|^2\le \frac{R^2-\rho_2^2}{(1-t\sqrt6)(1-\rho_2^2/2)}.
$$
The sphere estimate about $x_2$ excludes the first quadric and every extra system containing the second quadric on this patch.

Exactly four Gram classes split into opposite orientations at each of terminals 1, 9, 54 and 62 across the patch. The sixteen route pairs belonging to the single-quadric system remain strictly acute and retain opposite volume signs. Each has $w=\langle x,V\rangle-\langle U,r\rangle$ identically equal to one of $-1,-1/2,1/2,1$ on the entire unit quadric. In fact the numerator of $2w-k$ for the corresponding $k\in\{-2,-1,1,2\}$ is a scalar multiple of $x^{\mathsf T}B_2x$. The same identity holds for the sixteen original split classes with the first quadric. At the second nearest point the normalized absolute volumes exceed $247/1000$. Multilinearity and unit column norms give the lower bound $247/1000-4\varepsilon$ throughout its patch.

Consequently the phase matrix at $2\pi/3$ and $4\pi/3$ has the same unit least singular value before volume weighting throughout the patch. With the same two scaled ordinates and angular displacements at most $G=1/1000$, the least gain on signed excess throughout the patch is bounded below by
$$
(247/1000-4\varepsilon)(1-\sqrt5 G)>23/100.
$$
Thus one fixed pair of actual critical-line frequencies works across the first certified patch, the isolated failure, and the entire second patch. The four independent mass splits at each affected terminal of the second patch require four real linear readings when the unsigned Gram law is known.

[Exact quadric and spectral replay](https://github.com/the-omega-institute/trureturing-experiments/blob/765a2e2776db6ce62dec4d2a38b136f5e7cfb2ea/experiments/ch39-omega-research/replay/acute-heap-orbit-second-quadric.py)

## Near-optimal frequencies for orientation recovery

Suppose four opposite-volume pairs have the contact labels $w=-1,-1/2,1/2,1$. With the unsigned Gram law fixed, factor the four nonzero volume magnitudes out of the columns and regard the two expectations of $D e^{i\theta_j w}$ as four real readings of the remaining mass differences. Here $D$ is the oriented volume. The best squared minimum singular value of the resulting unweighted matrix lies in $(1.08849,1.08850)$.

Put $x=\cos(\theta_1/2)$ and $y=\cos(\theta_2/2)$. The orthonormal sum and difference basis for the labels $\pm 1/2,\pm 1$ separates the real Gram matrix into even and odd blocks. Write $u=1-x^2$, $v=1-y^2$, $z=2x^2-1$ and $s=2y^2-1$. The two blocks are
$$
E=2\begin{pmatrix}x^2+y^2&xz+ys\\ xz+ys&z^2+s^2\end{pmatrix},
\qquad
H=2\begin{pmatrix}u+v&2(xu+yv)\\2(xu+yv)&4(x^2u+y^2v)\end{pmatrix}.
$$
The smaller of their two least eigenvalues is the squared gain. At $(x,y)=(-229/20000,154893/200000)$, both blocks shifted by $1.08849 I$ have positive diagonal entries and positive determinants by exact rational arithmetic.

Exchanging $x,y$ preserves the blocks. Simultaneously negating them conjugates both blocks by $\operatorname{diag}(1,-1)$. It suffices to cover $x\ge |y|$. At threshold $b=1.08850$, the outward interval replay bisects the longer side of each box, starting at $[0,1]\times[-1,1]$. It discards a box if it misses $x\ge|y|$ or if a diagonal entry or determinant of either shifted block is strictly negative on the box. It also tests the determinants using
$$
\det(E)=4(y-x)^2(1+2xy)^2,\qquad \det(H)=16uv(y-x)^2,
\qquad \det(M-bI)=\det(M)-b\operatorname{tr}(M)+b^2.
$$
All boxes are excluded after 47,647 visits. Any candidate with squared gain at least $b$ would require both shifted blocks to be positive semidefinite.

The witness uses angular targets approximately $3.164493154$ and $1.369854728$. Under the frozen RH input and the same zero-gap estimate, width $w_0\le 1/50000$ gives two scaled ordinate errors at most $G=50w_0$. The perturbation bound $\sqrt5G$ leaves normalized gain greater than $1.041$. The largest angular target is below $3.165$, so $3.165/w_0+50$ is a sufficient ordinate cutoff. On each of the two constant-contact quadrics, multiply the normalized gain by the smallest absolute path volume in the four split classes. The same column bound applies if those volumes vary within the patch.

At width $1/50000$, the two intervals $[648088593,648088594]/4096$ and $[280545230,280545231]/4096$ each have opposite signs of Hardy $Z$ at their endpoints. For any ordinates in these intervals the outward cosine enclosures in the two blocks certify squared normalized gain greater than $1.088497$. In particular actual critical-line ordinates below $158225$ give normalized gain greater than $1.04331$.

### Three frequencies attain the trace bound

With $m$ complex observations the unweighted real Gram matrix has trace $4m$, so its least eigenvalue is at most $m$. For every $m\ge3$, take $\theta_j=(2j-1)\pi/m$ for $1\le j\le m$. The signed half-angle phases $\exp(\pm i\theta_j/2)$ are the $2m$ roots of $z^{2m}=-1$. Their first four power sums vanish. Every difference of distinct labels in the doubled set $\{-2,-1,1,2\}$ has absolute value between one and four. Hence the off-diagonal Gram entries vanish and the gain is exactly $\sqrt m$. Replacing the targets by scaled ordinates within $G$ lowers the gain divided by $\sqrt m$ by at most $\sqrt{5/2}\,G$, since $\sum_w w^2=5/2$.

For $m=3$, attaining the bound forces the first three cosine sums to vanish. With $x_j=\cos(\theta_j/2)$, this gives $\sum_j x_j=\sum_j x_j^3=0$ and $\sum_j x_j^2=3/2$. The identity $\sum_j x_j^3=3x_1x_2x_3$ when their sum is zero forces one cosine to vanish. The other two are $\pm\sqrt3/2$. Therefore the smallest possible largest positive frequency for exact gain $\sqrt3$ is $5\pi/3$, attained at $\pi/3,\pi,5\pi/3$.

[Exact frequency and critical-line replay](https://github.com/the-omega-institute/trureturing-experiments/blob/00f7274fb40878bf15e8a58bf5402e268b3004ff/experiments/ch39-omega-research/replay/acute-heap-orbit-orientation-frequency.py)

## Frequency counts for symmetric contact labels with volume weights

Let the four labels be $w\in\{-a,a,-b,b\}$ with $a,b>0$ and $a\ne b$. Give each column a positive weight $V_w$ equal to the absolute volume of its split class. Relabel the two absolute labels so that $A=\min_w V_w$ occurs at $a$ or $-a$, and write $B_-=V_{-b}$ and $B_+=V_b$. With $m$ complex readings of $D\exp(i\theta_j w)$, the squared least singular value of the real observation matrix is at most $mA^2$. This follows from the diagonal entry of the Gram matrix at a lightest column. One reading has real rank at most two.

Suppose $a=qg$ and $b=pg$ with coprime positive integers $p,q$ and $g>0$. Two positive distinct frequencies attain the upper bound in exactly the following cases.

- If $p$ and $q$ are both odd, every choice of the four weights works.
- If $p$ and $q$ have opposite parity, the condition is
  $$\sin\frac{\pi}{2q}\ \le\ \sqrt{\left(1-\frac{A^2}{B_-^2}\right)\left(1-\frac{A^2}{B_+^2}\right)}.$$

For every rational ratio and every choice of weights, $m\ge3$ positive distinct frequencies attain the upper bound. Thus these conditions determine whether two or three readings are needed to attain the upper bound in the rational case. For an irrational ratio two readings have supremum $\sqrt2 A$, with strict inequality for every pair of frequencies. If both weights on the $b$ pair strictly exceed $A$, three frequencies attain the upper bound. Any $m\ge4$ suffices for arbitrary weights.

To prove the two-frequency criterion, put $\mu=(\theta_1+\theta_2)/2$, $\nu=(\theta_1-\theta_2)/2$ and $C(d)=\cos(\mu d)\cos(\nu d)$. The Gram entry for labels $w,w'$ is $2V_wV_{w'}C(w-w')$. At gain squared $2A^2$, the shifted Gram matrix is positive semidefinite with zero diagonal at a lightest column. Its entire row there must vanish. This forces $C(2a)=C(a+b)=C(a-b)=0$. The shifted Gram then has two isolated $a$ columns and one $2\times2$ block on $\{-b,b\}$. That block is positive semidefinite exactly if $|C(2b)|$ is at most the right hand side of the displayed inequality.

Two nonzero differences can be zeros of the same cosine factor only if their ratio is a ratio of odd integers. For integer multiples $gd$ this is equivalent to equal $2$-adic valuation of their integer indices. All indices with valuation $v$ vanish at the same factor frequency $\pi/(2g\,2^v)$. If $p,q$ are both odd, the indices $2p,2q,p+q,|p-q|$ occupy just two valuations. Choosing $\mu,\nu$ at the two corresponding frequencies kills all four correlations. Use $\theta_1=\mu+\nu$ and $\theta_2=|\mu-\nu|$ to obtain positive distinct frequencies.

If $p,q$ have opposite parity, $p+q$ and $|p-q|$ are odd and coprime, while $2q$ is even. One cosine factor must kill both odd indices. After exchanging factor names this forces $g\mu$ to be an odd multiple of $\pi/2$. The other factor gives $g\nu=k\pi/(4q)$ with $k$ odd. It follows that $|C(2b)|=|\cos(\pi pk/(2q))|$. Modulo $2q$, the residues $pk$ are exactly all odd residues when $q$ is even and all even residues when $q$ is odd. In either case the nearest residues to $q$ have distance one. Hence the least possible $|C(2b)|$ is $\sin(\pi/(2q))$, attained by choosing such a residue. The same construction of positive frequencies applies since the two factors kill differences of unequal $2$-adic valuations and have distinct nonzero absolute values.

### A uniform gap when the two-frequency criterion fails

In the opposite-parity case let $\delta>0$ be $\sin(\pi/(2q))$ minus the weight threshold in the criterion. Put $D=p+q$, $E=2q$ and let $t=1-\sigma_{\min}^2/(2A^2)$ for any two frequencies. Then
$$
t\ \ge\ \min\left\{[2(D+E)]^{-4},\ \frac{\delta^2}{\bigl(2\pi p(E/D+1/E)+\sqrt3\bigr)^2}\right\}.
$$
The principal minors involving a lightest column give $|C(gd)|\le\sqrt t$ for $d=D,|p-q|,E$. Write the two factor phases in units of $\pi/g$ as $x=g\mu/\pi$, $y=g\nu/\pi$. For each required index one factor has cosine magnitude at most $t^{1/4}$. Its phase modulo integers is within $\eta=t^{1/4}/2$ of $1/2$, since $|\sin(\pi u)|\ge2|u|$ on $[-1/2,1/2]$.

Assume $\eta<1/[4(D+E)]$. The same factor cannot approximate zeros on an even and an odd index. Cross-multiplying the two rounded half-integers would give an odd integer of magnitude at most $2(D+E)\eta<1$. Thus, up to exchange, $x$ serves both odd indices and $y$ serves $E$. The two rounded zeros for $x$ coincide after division by their indices, since the cross-multiplied integer has magnitude at most $2(D+|p-q|)\eta<1$. Their common value $x_0$ is a half-integer by coprimality. The zero for $y$ is $y_0=k/(2E)$ with $k$ odd. Consequently $|x-x_0|\le\eta/D$ and $|y-y_0|\le\eta/E$.

The complementary cosine on $E$ at $x$ has magnitude at least $1/2$, since $Ex_0$ is integral and $E\eta/D<1/4$. For either odd index, its product with $y_0$ is at distance at least $1/(2E)$ from the nearest half-integer, so at $y$ the distance is at least $1/(4E)$. That complementary cosine therefore has magnitude at least $1/(2E)$. Returning to the product bounds improves the two phase enclosures to $|x-x_0|\le(E/D)\sqrt t$ and $|y-y_0|\le\sqrt t/E$. Moving the product of the two cosines at index $2p$ by these amounts changes it by at most $2\pi p(E/D+1/E)\sqrt t$. At the rounded pair its magnitude is at least $\sin(\pi/(2q))$. The principal minor for the two $b$ columns bounds its magnitude at the original phases by the weight threshold plus $\sqrt{3t}$, since each normalized diagonal increases by at most $t$ and $0\le t\le1$. These bounds give the stated gap.

There is a two-frequency construction of squared gain at least $2A^2[1-\sin(\pi/(2(p+q)))]$ for all weights. Fix $g\mu=\pi/2$ to cancel both cross correlations. Choose odd integers $k,l$ with $pk-ql=1$. A Bézout solution has one of the two parities forced, and adding $(q,p)$ to $(k,l)$ if needed makes both odd. Take $g\nu/\pi=(k+l)/(4(p+q))$ modulo $1/2$. The two same-pair phases, in units of $\pi$, then lie at distance $1/(2(p+q))$ from their nearest half-integers. Both normalized correlations have magnitude $\sin(\pi/(2(p+q)))$. The chosen representative has $0<g\nu<\pi/2$, so both frequencies are positive and below $\pi/g$. This is optimal at equal weights within the branch $g\mu=\pi/2$. For any $\nu$, round the two phases to their nearest odd half-integers $k/2,l/2$. The odd integer $pk-ql$ has absolute value at least one, so at least one of the two rounding errors has magnitude at least $1/(2(p+q))$.

### Three and four ideal frequencies

For $m\ge3$ frequencies and a rational ratio, the greatest common divisor of any two indices among $2p,2q,p+q,|p-q|$ divides two. Thus at most one index $d$ is divisible by $m$. Use $g\theta_j=\tau+2\pi j/m$ for $j=0,\ldots,m-1$, where $\tau=\pi/(2d)$ if such an index exists and $\tau=\pi/(2m)$ otherwise. The $m$th roots of unity cancel the phase sums on indices not divisible by $m$. The shift makes the cosine sum vanish on $d$ when present. This gives diagonal Gram matrix $m\,\mathrm{diag}(V_w^2)$.

If $b/a$ is irrational, the three indices $2a,a+b,|a-b|$ have irrational pairwise ratios. Two cosine factors cannot kill all three. For arbitrary accuracy choose coprime convergents $p/q$ of $\alpha=b/a$ with $q>2$ and $|\alpha-p/q|<1/q^2$. Set $\theta_1=2\pi k/a$ and $\theta_2=2\pi(\ell+1/4)/a$ with $0\le k,\ell<q$. The residues of $kp/q$ span a grid of mesh $1/q$, and so do the residues of $\ell p/q$. Choose their nearest grid points to $1/4$ and $-p/(4q)$ on the circle. Then $k>0$. In turns, the grid error is at most $1/(2q)$ and replacing $p/q$ by $\alpha$ changes the two phases by at most $1/q$. Each $b$ phase misses its desired value, respectively $\pi/2$ and $0$, by at most $3\pi/q$ modulo $2\pi$. The $a$ phases are exactly $0,\pi/2$. At the desired phases the two readings produce diagonal Gram matrix $2\,\mathrm{diag}(V_w^2)$. The phase error changes the least gain by at most $(3\pi/q)\sqrt{2(B_-^2+B_+^2)}$. Both targets are below $2\pi q/a$.

Three equally spaced frequencies $T-L,T,T+L$ cannot attain the upper bound for an irrational ratio. The corresponding cosine sum is $\cos(Td)(1+2\cos(Ld))$. Each factor can vanish on at most one of the three required differences. For the second factor the zeros satisfy $Ld/(2\pi)\in\mathbb Z\pm1/3$, so two such differences would again have a rational ratio. Attainment with three frequencies therefore requires a schedule with unequal spacings.

For three frequencies with $B_-,B_+>A$, start from independent ideal phases $\alpha_j=(2j+1)\pi/6$ on $a$ and $\beta_j=2\alpha_j$ on $b$, for $j=0,1,2$. The cosine sums on $2a,b-a,a+b,2b$ all vanish at these phases. For the first three sums, the Jacobian with respect to adjustments of the three frequencies has rows proportional to
$$
(\sqrt3/2,0,-\sqrt3/2),\qquad (1/2,1,1/2),\qquad (1,-1,1),
$$
with nonzero row factors $-2a,-(b-a),-(a+b)$. Its determinant is nonzero. Apply the implicit function theorem with the six initial phases as parameters and the three frequency adjustments as unknowns. For any sufficiently close initial phases there are small adjustments that kill the first three cosine sums exactly. Since $b/a$ is irrational, each phase pair can be approximated arbitrarily closely by a positive frequency on the line $(a\theta,b\theta)$ modulo $2\pi$. The three initial frequencies can be taken positive and separated by at least one, by choosing them successively in later tails of this dense orbit. The corrections tend to zero. The remaining normalized $2b$ correlation tends to zero as well, so it is eventually below the strictly positive weight threshold. The two isolated $a$ columns and the shifted $b$ block then give squared gain exactly $3A^2$.

For $m\ge4$ frequencies the same argument gives exact cancellation of all four correlations. Use initial phases $\alpha_j=(2j+1)\pi/(2m)$, $\beta_j=2\alpha_j$ for $j=0,\ldots,m-1$. At these phases the four cosine sums reduce to $\sum_j\cos(n\alpha_j)$ for $n=1,2,3,4$, all zero. The Jacobian rows are proportional to $(\sin(n\alpha_j))_{j=0}^{m-1}$ for those indices. These rows are orthogonal and nonzero. Indeed $\sum_j\cos(k\alpha_j)=0$ for $1\le k\le2m-1$, by pairing $\alpha_j$ with $\pi-\alpha_j$ for odd $k$ and summing a geometric series for even $k$. The product-to-sum identity gives orthogonality. Choose four adjustment coordinates with an invertible minor and hold the other initial frequencies fixed. Density and the implicit function theorem give $m$ positive distinct frequencies with diagonal Gram matrix $m\,\mathrm{diag}(V_w^2)$.

### A finite cutoff for the irrational construction

Let $F$ be the vector of the three or four cosine sums to be cancelled, with differences $d_i$, and $J_*$ its Jacobian at the independent ideal phases. Write $\sigma>0$ for the least singular value of $J_*$ on its row space, $D_1=(\sum_i d_i^2)^{1/2}$ and $D_2=(\sum_i d_i^4)^{1/2}$. For $m\ge4$ one may use $\sigma=\sqrt{m/2}\min_i|d_i|$ as a lower bound. Given a continued-fraction convergent $p/q$ to $b/a$, let $\varepsilon=3\pi/q$. Choose $\theta_j^0=(\alpha_j+2\pi k_j)/a$, with $0\le k_j<q$, by rounding on the $p/q$ phase grid as in the two-frequency construction. The $a$ phases are exact and the $b$ phases miss $\beta_j$ by at most $\varepsilon$. All $\theta_j^0$ lie below $2\pi q/a$.

Set $r=8m\varepsilon/\sigma$. Take $q$ large enough that $r\le\pi/(4ma)$ and $(2\sqrt m D_1\varepsilon+D_2r)/\sigma\le1/2$. Then there are corrections of Euclidean norm at most $r$ that kill $F$ exactly. In fact $\|F(\theta^0)\|_2\le4m\varepsilon$, and throughout the adjustment ball the Jacobian differs from $J_*$ by at most $2\sqrt m D_1\varepsilon+D_2r$ in operator norm. If $B$ is the right inverse of $J_*$ with image its row space, the map $u\mapsto u-BF(\theta^0+u)$ is a contraction with factor at most $1/2$ on that row space and carries its closed $r$-ball into itself. The corrections preserve positivity and separation since the unadjusted $a$ phases are positive and spaced by $\pi/m$ modulo $2\pi$. For the three-frequency case also require $2\varepsilon+2br/\sqrt3$ below the positive weight threshold. This bounds the remaining normalized $2b$ correlation. The resulting ideal cutoff is $2\pi q/a+r$.

### Transfer to actual ordinates

Under the frozen RH input, move each ideal frequency to a scaled critical-line ordinate within $G=50s$ at scale $s>0$, using the same zero-gap bound once every target divided by $s$ is above the first positive ordinate. If $2G$ is less than the smallest target separation, the selected ordinates are distinct. The cutoff $\max_j\theta_j/s+50$ suffices. The extra loss in least gain is at most $G\sqrt{m\sum_w w^2 V_w^2}$, by the Frobenius perturbation bound and $|e^{ix}-e^{iy}|\le|x-y|$.

The same estimate can use normalized Gaussian prime-power readings. Center a window at each selected ordinate $\omega_j$, with nonnegative spectrum weights $m_\gamma e^{-v\gamma^2/2-\beta(\gamma-\omega_j)^2/2}$ for $v,\beta>0$. The normalized response at $sw$ is the characteristic function of these weights. Its difference from $e^{is\omega_jw}$ is at most $s|w|$ times the weighted mean of $|\gamma-\omega_j|$. The denominator of the mean is at least $e^{-v\omega_j^2/2}$ because the center is an actual ordinate. Let $M=\sum_\gamma m_\gamma/(\gamma^2+1/4)$, finite under the frozen RH input. For any $R>0$ with $\beta R^2\ge3$, that mean is bounded by
$$
R+M e^{v\omega_j^2/2}R\bigl((|\omega_j|+R)^2+1/4\bigr)e^{-\beta R^2/2}.
$$
The part with $|\gamma-\omega_j|<R$ costs at most $R$. For the remaining part, $r((|\omega_j|+r)^2+1/4)e^{-\beta r^2/2}$ decreases for $r\ge R$, so the signed inverse-quadratic mass bounds the tail. Here signed ordinates on both halves of the critical line contribute positive mass. Given any moment budget $J>0$, first choose $R<J$ and then one common $\beta$ large enough for all the selected centers to meet that budget. The loss relative to the ideal gain is at most $(G+sJ)\sqrt{m\sum_w w^2V_w^2}$. The Gaussian prime-power formula applies with combined quadratic coefficient $v+\beta$ in place of $v+1$. [Gaussian prime-power observer](ch03-s04-s04-prime-frequency-clock-filters.md)

## Smoothed prime powers recover path orientation

For a native path let $D$ be its normalized signed volume and let $w=\langle x,V\rangle-\langle U,r\rangle$. Take $s=1/50000$, $v=(1/500000)^2$ and the two frequency centers $\omega_1=104719.75$ and $\omega_2=209439.75$. Define the Gaussian-modulated response
$$
C_\omega(u)=\sum_{\gamma}m_\gamma
\exp\!\left(-v\gamma^2/2-(\gamma-\omega)^2/2+i\gamma u\right),
$$
where the sum includes both signs and counts multiplicity. For the background-subtracted Gaussian prime-power reading $R_v$ from Chapter 3, this is the negative of the integral of $R_v(t+u)e^{-i\omega t}$ against the standard normal density in $t$. Thus averaging the prime-power contrast weighted by $D$ with $u=sw$ gives the complex orientation reading. The four nodes remain $-1,-1/2,1/2,1$ on the two certified quadric patches.

The same readings can be computed directly from prime powers. Put $A=1+v$, $\mu=\omega/A$, $K=e^{-v\omega^2/(2A)}$ and
$$
F(z)=K e^{-A(z-\mu)^2/2+iuz},\qquad
\widehat F(\ell)=K\sqrt{2\pi/A}\,e^{-(\ell-u)^2/(2A)+i\mu(u-\ell)}.
$$
Apply the Guinand–Weil formula to $(F(z)+F(-z))/2$ in the angular Fourier convention. The zero sum and archimedean integral can then use $F$ directly because their measures are even. Writing $L(t)=\operatorname{Re}\psi(1/4+it/2)-\log\pi$, one obtains
$$
C_\omega(u)=F(i/2)+F(-i/2)+\frac1{2\pi}\int_{\mathbb R} F(t)L(t)\,dt
-\frac1{2\pi}\sum_{n=p^k}\frac{\log p}{\sqrt n}
\bigl(\widehat F(\log n)+\widehat F(-\log n)\bigr).
$$
The replay bounds the omitted prime-power terms after $n=20000$ by using $\Lambda(n)/\sqrt n\le1$ and the tangent to $(\log n-|u|)^2/(2A)$ as a quadratic in $\log n$. It bounds the tails of the archimedean integral outside $|\gamma-\mu|\le12$ using $|L(t)|\le6+3|t|$, which follows from the digamma series on $\operatorname{Re}z=1/4$. For the shifts used in the replay the sum of these two tail bounds is below $2\cdot10^{-18}$. The arithmetic enclosures give $C_{\omega_1}(0)=3.70963256518\ldots$ and $C_{\omega_2}(0)=3.55515865803\ldots$. [Gaussian prime-power observer](ch03-s04-s04-prime-frequency-clock-filters.md)

To bound the entire spectral window, the Hardy sign brackets give a positive ordinate within $1/4$ of each center and yield $C_\omega(0)>22/25$. Under the frozen RH input the signed inverse-quadratic mass is $2+\gamma_E-\log(4\pi)<1/20$. For $r=|\gamma-\omega|\ge12$, the function $r((\omega+r)^2+1/4)e^{-r^2/2}$ decreases. This bounds the contribution from outside the window to the normalized first absolute moment by $10^{-19}$. It follows for $|w|\le1$ that the calibrated response $C_{\omega_j}(sw)/C_{\omega_j}(0)$ differs from $e^{i\theta_jw}$ by less than $1/4000$, where $\theta_1=2\pi/3$ and $\theta_2=4\pi/3$. Direct arithmetic evaluation at the four nodes also gives the tighter entry bound $1/250000$.

With the unsigned Gram law known, subtract the terms from the classes whose orientation is already fixed. In a split class the remaining coefficient is its signed mass difference times the absolute volume, since the two paths have the same $w$ and opposite volumes. The normalized gains exceed $0.128$ and $0.23$ on the first and second certified patches. For the single split at the isolated failure, either center suffices. Indeed, for any $|w|\le2$ the normalized response has modulus greater than $999/1000$, and the gain there exceeds $0.24$. Before dividing by the reference values, the respective gains exceed $0.45$, $0.82$, and $0.86$. The Euclidean error in the signed mass differences is therefore at most $20/9$ times the joint error in the two unnormalized arithmetic readings on either patch, with exact unsigned totals and calibration.

[Arithmetic Gaussian-window replay](https://github.com/the-omega-institute/trureturing-experiments/blob/79024ac3d4bf02917281c02b1806f0ae4a2e6f62/experiments/ch39-omega-research/replay/acute-heap-orbit-prime-window.py)

## The first probe that needs three complex readings

For strictly acute native three-gate paths with known unsigned Gram law, the two existing arithmetic readings determine orientation for all probes at chordal distance less than $0.01578873362817123\ldots$ from the registered probe. The exact threshold is the distance to the closest point on the intersection of $x^{\mathsf T}Bx=0$ with $x^{\mathsf T}Cx=0$, where
$$
C=\begin{pmatrix}
2&-1&0&1\\
-1&0&-1&2\\
0&-1&-2&-1\\
1&2&-1&0
\end{pmatrix}.
$$
The first quadric was defined above. The equation using $C$ enters here through an intersection with it.

Set $A(a,b)=I-aB-bC$ and $y=A(a,b)^{-1}p$. The replay encloses a common zero of $y^{\mathsf T}By$ and $y^{\mathsf T}Cy$ by a contraction around $(a,b)\approx(0.005424136439947077,0.006886625442094933)$. It treats the inverse of the midpoint Jacobian as a fixed dyadic preconditioner. The interval Jacobian of the resulting fixed-point map has row norm less than $1/2$, and the midpoint displacement plus the contraction radius fits inside the parameter box. The bound on the absolute row sums of $aB+bC$ certifies that $A$ is positive definite. Each unit vector in the intersection has $x^{\mathsf T}Ax=1$. Cauchy–Schwarz in the $A$ inner product with $Ay=p$ shows that $y/\|y\|$ is the unique maximizer of $p\cdot x$ on the intersection, hence the unique closest point.

The exact sphere screen at radius $2/125$ leaves 50 path pairs on four systems. One system is excluded by an integer linear combination of its quadratics. Two systems include both $B$ and $C$. The remaining system is the first quadric alone. For its 16 opposite-volume pairs, acuteness persists throughout the ball. A lower bound on each adjacent overlap controls the approach to zero. The gap of an overlap from one is $3/2$ times the squared distance to the fixed plane of a native rotation, which stays positive under the certified chordal displacement. The cap about the first nearest failure point has radius less than $61/4000$, so each absolute volume stays above $129/1000-4(61/4000)$. Since the four labels are constant on that quadric, the original two unnormalized arithmetic readings have least gain greater than $0.24$ everywhere before the intersection where an orientation split occurs.

At the intersection, exact linear dependence on $B,C$ and interval evaluation of the remaining forms resolve the surviving systems. Terminals 3, 19, 44 and 60 each have six independent binary splits. Terminals 4, 10, 20, 29, 34, 43, 53 and 59 each have two. At fixed positive Gram totals, the six signed mass differences can vary on an open box. Four real scalars from two complex linear readings cannot determine them.

A third Gaussian-modulated prime-power reading centered at $\omega_3=730000$ completes the reconstruction. Its arithmetic reference is $1.444282615787\ldots$ at the same $s$ and $v$. For each affected terminal, the replay encloses the real matrix whose complex entry at frequency center $\omega$ and class $j$ is $|D_j|C_\omega(sw_j)$. Sylvester's criterion on the real Gram matrix $G$ proves full column rank. The inverse trace gives the least gain bound $1/\sqrt{\operatorname{tr}(G^{-1})}>0.04$ at every affected terminal. Thus three complex readings attain the dimension lower bound at the nearest intersection, and the certified threshold for going from two to three is exact.

Throughout the intersection inside the slightly larger chordal radius $0.0157888$, the $A$ norm bounds the displacement from the nearest point by $\varepsilon=1/20000$. The same pair classification holds on this patch. The replay checks the margins for acuteness, volume signs, distinct Gram labels and the additional forbidden quadratics. The normalized first absolute moments about all three centers are below $13$ by the same tail argument. Hence $|C_\omega'(u)|\le C_\omega(0)(\omega+13)$. Both $w$ and $D$ change by at most $4\varepsilon$. Each complex matrix entry therefore changes by at most $4\varepsilon C_\omega(0)(1+s(\omega+13))$. The resulting Frobenius perturbation leaves unnormalized gain greater than $0.025$ throughout this patch.

[Intersection and arithmetic recovery replay](https://github.com/the-omega-institute/trureturing-experiments/blob/2915305dcfd19485a130e92f293b17bfe295c549/experiments/ch39-omega-research/replay/acute-heap-orbit-quadric-intersection.py)

## Joint noise in the Gram totals and the prime-power readings

Fix a probe on the certified intersection patch and keep its Gram labels known. Suppose both their class probabilities and the three complex arithmetic readings have error. The target is the probability vector of oriented Gram classes.

Use orthonormal coordinates $(u,a,z)$ for that vector. The coordinates $u$ are the masses of classes with a single orientation. For each binary split, $a_j=(m_{j,+}+m_{j,-})/\sqrt2$ and $z_j=(m_{j,+}-m_{j,-})/\sqrt2$. Let $L$ have the realified arithmetic columns of the classes with a single orientation. Let $M$ have complex coefficients $|D_j|C_\omega(sw_j)$ on the split classes, also realified. Weight the Gram totals by $\lambda>0$. The full observation map is
$$
T(u,a,z)=(\lambda u,\sqrt2\lambda a,Lu+\sqrt2 Mz).
$$
The two paths in a split have the same Gram label and opposite volumes, so its total mass makes no contribution to the arithmetic readings.

For $0<g<\lambda$, the statement $\sigma_{\min}(T)\ge g$ is equivalent to
$$
2M^{\mathsf T}\!\left(I+\frac{LL^{\mathsf T}}{\lambda^2-g^2}\right)^{-1}\!M-g^2I\succeq0.
$$
The split-sum block already has gain $\sqrt2\lambda$. On the remaining blocks, take the Schur complement in $T^{\mathsf T}T-g^2I$ and apply the matrix inversion lemma. This reduces a comparison over all Gram classes to matrices of order at most six. The exact condition is in the ambient mass space and applies in particular to differences of probability laws.

A route list covering every class gives a positive-semidefinite upper bound for $LL^{\mathsf T}$ by summing the outer products of all its arithmetic columns. One representative of each single-orientation class gives $LL^{\mathsf T}$ exactly. Inverting the Schur factor reverses the matrix order, so the route sum gives a lower gain certificate. The replay retains any route whose adjacent overlaps could become positive on the patch. For each such route it uses the calibrated carrier column at the central probe. The first absolute spectral moment about each frequency center is less than $13$, and both $w$ and the signed volume vary by at most four times the probe displacement. These bounds give a Frobenius bound $E$ on the difference between the carrier matrix $V$ and the true arithmetic matrix. With $\eta=1/100$, the replay uses
$$
LL^{\mathsf T}\preceq (1+\eta)VV^{\mathsf T}+(1+\eta^{-1})E^2I.
$$
The factor $(I+U/(\lambda^2-g^2))^{-1/2}$ for this majorant $U$ is a contraction, so the already certified split-matrix perturbation bound remains valid after conditioning.

For actual reconstruction, let $b$ and $c$ be the reported single-orientation and split Gram totals, and let $y$ contain the reported arithmetic readings. Put $J=\sqrt2 M$ and $P=(I+LL^{\mathsf T}/\lambda^2)^{-1}$. Eliminating $u$ from weighted least squares leaves the normal equation
$$
J^{\mathsf T}P J\,\widehat z=J^{\mathsf T}P(y-Lb).
$$
Then $\widehat a=c/\sqrt2$ and $\widehat u=b+\lambda^{-2}L^{\mathsf T}P(y-Lb-J\widehat z)$. The two matrices inverted by this estimator also have order at most six.

At the nearest intersection point, the joint least gain is greater than $0.0086$ with $\lambda=1$ at all twelve affected terminals. Throughout the certified intersection patch, it is greater than $0.035$ with $\lambda=32$. If $\delta_G$ and $\delta_A$ are Euclidean errors in the raw Gram totals and the realified arithmetic readings, the corresponding weighted least-squares estimate on the patch obeys
$$
\|\widehat m-m\|_2\le \frac{200}{7}\sqrt{32^2\delta_G^2+\delta_A^2}.
$$
Here $m$ is the full oriented class probability vector. Orthogonal projection of the estimate onto the probability simplex preserves this error bound. At the nearest point, the unit-weight certificate gives $(5000/43)\sqrt{\delta_G^2+\delta_A^2}$.

The unit-weight amplification is also bounded from below. At terminal 3, the replay selects single-orientation representatives with disjoint Gram signatures and computes a rational perturbation on them and on the six split classes. It assigns the same adjustment to each split total so the net mass change is exactly zero. The certified ratio of observation change to mass change is $0.0088883047567\ldots<1/112$. A sufficiently small multiple of this direction can be added to and subtracted from a strictly positive law. Consequently any exact inverse on the probability simplex has a unit-weight Lipschitz constant greater than $112$ there. The largest required amplification over the affected terminals at the nearest point is thus between $112$ and $5000/43$.

[Joint-noise and amplification replay](https://github.com/the-omega-institute/trureturing-experiments/blob/f06a6d5c801323f8de6506dbdf5ffc843ad7a515/experiments/ch39-omega-research/replay/acute-heap-orbit-joint-noise.py)

## Recovering oriented laws when the probe also drifts

Use the nearest intersection probe $x_0$ as the reference. At any of the 64 terminals, allow the actual unit probe $x$ to move by chordal distance $\varepsilon\le1/20000$ in any direction. Let each individual five-coordinate Gram report have maximum-coordinate error at most $1/1250$. The report can be assigned uniquely to its reference Gram label, even when the displaced probe separates routes that share a reference label.

The replay enumerates the full native route catalogue at each of these terminals. Each excluded route has an adjacent overlap below $-2/20000$. Each retained route has all adjacent overlaps in $(2/20000,1-2/20000)$. Each overlap is $2$-Lipschitz in the probe, so the strictly acute catalogue is constant throughout the full ball. Round the reference coordinates at scale $10^9$ and certify rounding error below $10^{-9}$. Pairs whose rounded maximum-coordinate gap is at most $0.0019+2\cdot10^{-9}$ have all five overlap differences in the linear span of $B,C$ as quadratic forms. Hence those labels agree exactly at $x_0$. Every other label has maximum-coordinate separation greater than $0.0019$. The total displacement of a report from its reference label is at most $2\varepsilon+1/1250\le0.0009<0.0019/2$.

For a law on the actual routes, let $m_0$ denote its probabilities aggregated by oriented Gram class at $x_0$. Use the decoded reference totals and the observation matrix at $x_0$. The shifted preparation changes each arithmetic coefficient $D C_\omega(sw)$ by at most $4\varepsilon C_\omega(0)(1+s(\omega+13))$. This follows from the spectral moment bound and the $4$-Lipschitz estimates for $D,w$. Averaging by route probabilities does not enlarge this bound. The Euclidean drift across the three complex arithmetic readings is at most $126\varepsilon$. With additional Euclidean errors $\delta_G$ in the reference totals and $\delta_A$ in the arithmetic readings, the weight-$32$ estimate at the twelve terminals with split labels obeys
$$
\|\widehat m_0-m_0\|_2
\le\frac{200}{7}\sqrt{32^2\delta_G^2+(\delta_A+126\varepsilon)^2}.
$$

One can also express the error in the actual oriented geometry. Represent each route by its five Gram coordinates and signed volume and use maximum-coordinate distance on these six coordinates. The corresponding $W_1$ distance from the displaced law to the exact reference law is at most $4\varepsilon$ by coupling each route with its reference copy. After projecting the estimate onto the probability simplex, the estimated reference law is within $\sqrt{522}\|\widehat m_0-m_0\|_2$ of the exact reference law in $W_1$ at the twelve split terminals, since the support diameter is at most $2$ and there are at most $522$ oriented labels. At the other 52 terminals the oriented reference masses are the decoded totals themselves. There the full $W_1$ error is bounded by $4\varepsilon+\sqrt{540}\,\delta_G$. These bounds remain continuous across the Gram collisions. [Exact calibration replay](https://github.com/the-omega-institute/trureturing-experiments/blob/d957fbbb5c7b6dded9ece6223dbc8668b71d86d6/experiments/ch39-omega-research/replay/acute-heap-orbit-probe-calibration.py)
