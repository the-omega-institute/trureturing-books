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
