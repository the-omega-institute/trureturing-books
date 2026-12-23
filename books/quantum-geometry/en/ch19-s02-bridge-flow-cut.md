# 19.2 Rank and cut capacity in a width-three bridge graph {#sec-bridge-flow-cut}

Now count the three cut-capacity bounds used by the source to limit the rank of $\operatorname{flow}(M, N) = \sum_{r=0}^2 M_r \otimes N_r$:

1. **Left outer cut (row-space bound)**: $\operatorname{flow}(M, N)$ has $|\operatorname{Fin} a \times \operatorname{Fin} d| = ad$ rows, so its rank cannot exceed $ad$;
2. **Right outer cut (column-space bound)**: $\operatorname{flow}(M, N)$ has $|\operatorname{Fin} b \times \operatorname{Fin} c| = bc$ columns, so its rank cannot exceed $bc$;
3. **Internal width-three bridge cut**: For each $r \in \operatorname{Fin} 3$, $\operatorname{rank}(M_r) \le a$ and $\operatorname{rank}(N_r) \le c$, so $\operatorname{rank}(M_r \otimes N_r) \le ac$; summing over the three bridge channels $r = 0, 1, 2$ bounds the rank of the sum by $3ac$.

Taking the minimum of these three cut-capacity bounds used by the source defines its **discrete quantum min-cut** `QMinCut`:

$$
\operatorname{QMinCut}(a, b, c, d) = \min\bigl(3ac,\, \min(ad, bc)\bigr) \in \mathbb{N}.
$$

For general dimensions, the graph has a fourth cut of capacity $3bd$; when $a \le b$ and $c \le d$, $3bd \ge 3ac$, so this term is redundant.

::: {.figure src="ch19-three-cuts"}
**The figure shows the three cut-capacity bounds used by the source; QMinCut is their minimum.** For $(a, b, c, d) = (2, 3, 2, 3)$: the upper dashed line crosses legs $a$ and $d$, capacity $ad = 6$; the lower one crosses legs $b$ and $c$, capacity $bc = 6$; the slanting grey line crosses leg $a$, the three bridges and leg $c$, capacity $3ac = 12$. The two magenta outer cuts tie for smallest, so $\operatorname{QMinCut} = 6$.
:::

Our next proposition shows that for all natural numbers $a, b, c, d \in \mathbb{N}$, with no cone assumptions needed, the quantum max-flow never exceeds the quantum min-cut.

::: {.proposition #prop-bridge-flow-cut-bound title="Flow is bounded by cut capacity" lean="D5/S3/Quantum/TensorNetworks/BridgeGraph/QuantumMaxFlowBound.QMaxFlow_le_QMinCut"}
For all natural numbers $a, b, c, d \in \mathbb{N}$,

$$
\operatorname{QMaxFlow}(a, b, c, d) \le \operatorname{QMinCut}(a, b, c, d) = \min\bigl(3ac,\, \min(ad, bc)\bigr).
$$

:::

::: proof
Choose $(M, N)$ attaining $\operatorname{QMaxFlow}(a, b, c, d)$ by [@lemma-bridge-flow-attained]. Because $\operatorname{flow}(M, N)$ has $ad$ rows and $bc$ columns, its rank never exceeds its row count $ad$ or its column count $bc$, so $\operatorname{rank}(\operatorname{flow}(M, N)) \le \min(ad, bc)$ (`flow_rank_le_outer`). Moreover, the source explicitly factors the bridge contraction as the matrix product $\operatorname{flow}(M, N) = \operatorname{cutLeft}(N) \cdot \operatorname{cutRight}(M)$ (`flow_factor`) through the intermediate index type $\operatorname{Fin} 3 \times (\operatorname{Fin} a \times \operatorname{Fin} c)$ of cardinality $3ac$, so the rank-of-product inequality bounds its rank by $3ac$ (`flow_rank_le_inner`). Combining both bounds gives $\operatorname{QMaxFlow}(a, b, c, d) \le \operatorname{QMinCut}(a, b, c, d) = \min(3ac, \min(ad, bc))$. The full proof is checked by the Lean kernel.
:::

Here $\operatorname{QMinCut}(a, b, c, d)$ is strictly a **finite-dimensional matrix-rank upper bound**, not a continuum differential-geometric surface area. Let us work through an explicit hand calculation at $a = c = 2$, $b = d = 3$ to see how three Kronecker summands of rank at most $ac = 4$ (with individual ranks $4, 1, 1$) cooperate to saturate a rank-six outer cut.

::: {.example #ex-bridge-two-three title="Explicit Construction of a Rank-Six Bridge Flow at a = c = 2, b = d = 3"}
Set $a = c = 2$ and $b = d = 3$. First verify the quadratic cone inequalities:

$$
a^2 + b^2 = c^2 + d^2 = 2^2 + 3^2 = 13 \le 3 \cdot 2 \cdot 3 = 18.
$$

The three cut capacities are $3ac = 12$, $ad = 6$, and $bc = 6$, so $\operatorname{QMinCut}(2, 3, 2, 3) = \min(12, 6, 6) = 6$. Although any single Kronecker product $M_r \otimes N_r$ has rank at most $ac = 4 < 6$, summing three channels ($r = 0, 1, 2$) produces a full-rank $6\times 6$ permutation matrix. Choose the explicit matrices

$$
\begin{aligned}
M_0 &= \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix}, \qquad
&N_0 &= \begin{pmatrix} 1 & 0 \\ 0 & 1 \\ 0 & 0 \end{pmatrix}, \\
M_1 &= \begin{pmatrix} 0 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix}, \qquad
&N_1 &= \begin{pmatrix} 0 & 0 \\ 0 & 0 \\ 1 & 0 \end{pmatrix}, \\
M_2 &= \begin{pmatrix} 0 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix}, \qquad
&N_2 &= \begin{pmatrix} 0 & 0 \\ 0 & 0 \\ 0 & 1 \end{pmatrix}.
\end{aligned}
$$

Inspect the sum $\operatorname{flow}(M, N) = M_0 \otimes N_0 + M_1 \otimes N_1 + M_2 \otimes N_2$:

- $M_0 \otimes N_0$ maps the four basis pairs in $\{0, 1\} \times \{0, 1\}$ bijectively onto rows $\{0, 1\} \times \{0, 1\}$, contributing rank $4$;
- $M_1 \otimes N_1$ places a single $1$ at column $(2, 0)$ and row $(0, 2)$, supplying the fifth independent basis direction;
- $M_2 \otimes N_2$ places a single $1$ at column $(2, 1)$ and row $(1, 2)$, supplying the sixth independent basis direction.

Tabulating the six basis pairs of $\operatorname{Fin} 3 \times \operatorname{Fin} 2$ against $\operatorname{Fin} 2 \times \operatorname{Fin} 3$ shows explicitly how the three bridge channels partition the six unit entries without overlap:

| Bridge Channel $r \in \operatorname{Fin} 3$ | Input Column $(j, l) \in \operatorname{Fin} 3 \times \operatorname{Fin} 2$ | Output Row $(i, k) \in \operatorname{Fin} 2 \times \operatorname{Fin} 3$ | Nonzero Entry $(M_r)_{i,j}(N_r)_{k,l}$ |
| :---: | :---: | :---: | :---: |
| $r = 0$ | $(0, 0),\; (0, 1),\; (1, 0),\; (1, 1)$ | $(0, 0),\; (0, 1),\; (1, 0),\; (1, 1)$ | $(M_0)_{i,i}(N_0)_{k,k} = 1 \cdot 1 = 1$ |
| $r = 1$ | $(2, 0)$ | $(0, 2)$ | $(M_1)_{0,2}(N_1)_{2,0} = 1 \cdot 1 = 1$ |
| $r = 2$ | $(2, 1)$ | $(1, 2)$ | $(M_2)_{1,2}(N_2)_{2,1} = 1 \cdot 1 = 1$ |

Together, $\operatorname{flow}(M, N)$ is a $6\times 6$ permutation matrix of rank $6 = \operatorname{QMinCut}(2, 3, 2, 3)$, confirming $\operatorname{QMaxFlow}(2, 3, 2, 3) = 6$ via [@prop-bridge-flow-cut-bound].
:::

::: {.figure src="ch19-permutation"}
**Together the three bridges tile a $6 \times 6$ permutation matrix exactly.** The cyan cells are the non-zero entries of $\operatorname{flow}(M, N)$, and the number in each is the bridge $r$ that puts it there: bridge $0$ fills the $4$ cells at the top left, bridges $1$ and $2$ add one cell each; the six cells share no row and no column, so the rank is $6$ ([@ex-bridge-two-three]).
:::

The short film below runs the three cuts, the upper bound and this permutation routing together; that the max flow equals the min cut on the cone is proved only in Section 19.4.

::: {.film src="min-cut-bridge"}
**The narrowest waist (2 min 29 s).** On a road with six lanes in, twelve in the middle and six out, only six cars ever pass side by side: an analogy, not a proof, and in a tensor network the leg dimensions multiply rather than add. The width-three bridge graph is drawn as bundles of strands: legs $a$ and $d$ go out, legs $b$ and $c$ come in, and three cyan bridges join $M$ and $N$. At $(a, b, c, d) = (2, 3, 2, 3)$ the magenta dashed lines cut the exits and the entrances, each of capacity $6$; the grey slanted dashed line cuts leg $a$, the three bridges and leg $c$, of capacity $3ac = 12$; the minimum cut is $6$. For all natural numbers $a, b, c, d$ the max flow never exceeds the min cut ([@prop-bridge-flow-cut-bound]). Six inputs are then routed, four through bridge $0$ and one each through bridges $1$ and $2$, straight up onto six different outputs, so the rank is $6$ ([@ex-bridge-two-three]); when $0 < a \le b$, $0 < c \le d$, $a^2 + b^2 \le 3ab$ and $c^2 + d^2 \le 3cd$, the max flow equals the min cut and both equal $\min(ad, bc)$ ([@thm-bridge-quantum-maxflow-mincut]), and here $4 + 9 = 13 \le 18$; the violet maxim speaks only of this graph inside the cone. The film ends with its limits: outside the cone the theorem asserts no equality, and the minimum cut of $(1, 5, 1, 5)$ is the bridge cut of capacity $3$; rank does not decide whether the signals share the load evenly; the theorem concerns this one small graph with three bridges, and in general tensor networks the max flow can fall short of the min cut (a literature result, see Section 19.1); the Ryu–Takayanagi formula is a literature result the film does not derive. Every number in the film is computed on screen.
:::

The six-dimensional permutation matrix above satisfies a more precise identity than full rank: its columns are distinct standard basis vectors, so $F^*F=I_6$. Writing the input and output dimensions of the right factors as $c=2q$ and $d=3q$ extends the same construction to every admissible pair of left dimensions. The task is to give each input coordinate a unique output coordinate, with no collisions between different inputs.

::: {.theorem #thm-bridge-native-saturation-iff title="Exact column Gram saturation for a native three-term tensor sum" lean="D5/S3/Quantum/TensorNetworks/BridgeGraph/NativeSaturation.native_saturation_iff"}
For all natural numbers $a,b,q\in\mathbb N$ with $q>0$, there exist complex matrix families

$$
\begin{aligned}
M_r&\in M_{a\times b}(\mathbb C),\\
N_r&\in M_{3q\times2q}(\mathbb C)
\qquad(r=0,1,2),
\end{aligned}
$$

whose tensor sum satisfies

$$
\begin{aligned}
F&=\sum_{r=0}^2M_r\otimes N_r,\\
F^*F&=I_{2bq},
\end{aligned}
$$

if and only if $2b\le3a$. Here $F^*$ is the conjugate transpose, the rows of $F$ are indexed by $\operatorname{Fin}a\times\operatorname{Fin}(3q)$, its columns by $\operatorname{Fin}b\times\operatorname{Fin}(2q)$, and $I_{2bq}$ is the identity matrix on this column index set.
:::

::: {.proof #pf-bridge-native-saturation-iff}
Necessity follows directly from the rank bound $2bq = \operatorname{rank}(F^*F) \le \operatorname{rank}F \le 3aq$ after cancelling $q > 0$, giving $2b \le 3a$. For sufficiency, three disjoint coordinate-routing slices map the $2bq$ input basis vectors injectively to distinct output basis vectors ($j < a$ through channel $0$, and $j \ge a$ split by $k < q$ vs. $k \ge q$ into even and odd row slots through channels $1$ and $2$), so all cross terms vanish and $F^*F = I_{2bq}$ (including the zero-dimensional cases $a = 0$ or $b = 0$). The full proof is checked by the Lean kernel.
:::

Setting $a=2$, $b=3$, and $q=1$ gives exactly the six slices displayed in [@ex-bridge-two-three]: the first four input basis vectors retain their coordinates, and the remaining two follow

$$
\begin{aligned}
(2,0)&\longmapsto(0,2),\\
(2,1)&\longmapsto(1,2)
\end{aligned}
$$

completing the six output basis vectors. Thus [@thm-bridge-native-saturation-iff] extends that permutation example across the whole parameter family $c=2q$, $d=3q$. In general, the inputs need only occupy distinct output coordinates; they need not exhaust the output space.

In the range $a<b$ with $2b\le3a$, this construction attains $3c=6q=2d$ at $c=2q$ and $d=3q$. The later [@thm-bridge-native-three-rectangular-bound] proves that $3c\le2d$ is necessary for every three-term positive scalar column Gram with a shrinking left factor.

The two right input blocks need not have equal lengths. Split the $c$ input coordinates into blocks of lengths $\lfloor c/2\rfloor$ and $\lceil c/2\rceil$, and give them the even and odd left slots, respectively. The same routing then works. Thus neither even $c$ nor the exact choice $d=3c/2$ is essential to this existence construction: the right output only needs room for the original $c$ rows and an additional strip of $\lceil c/2\rceil$ rows.

::: {.theorem #thm-bridge-native-scalar-gram-exists title="Positive scalar column Gram existence for native three-term tensor sums in the first region" lean="D5/S3/Quantum/TensorNetworks/BridgeGraph/NativeScalarGram.native_scalar_gram_exists"}
For any natural numbers $a,b,c,d\in\mathbb N$ satisfying

$$
2b\le3a,\qquad3c\le2d,
$$

and every real number $\lambda$ with $\lambda>0$, there exist complex matrix families

$$
\begin{aligned}
M&:\operatorname{Fin}3\longrightarrow M_{a\times b}(\mathbb C),\\
N&:\operatorname{Fin}3\longrightarrow M_{d\times c}(\mathbb C),
\end{aligned}
$$

whose original tensor sum satisfies

$$
\begin{aligned}
F&=\sum_{r=0}^2M_r\otimes N_r,\\
F^*F&=\lambda I_{bc}.
\end{aligned}
$$

Here $F^*$ is the conjugate transpose, the rows of $F$ are indexed by $\operatorname{Fin}a\times\operatorname{Fin}d$, and its columns by $\operatorname{Fin}b\times\operatorname{Fin}c$. The matrix $I_{bc}$ is the identity on this column index set, and the real number $\lambda$ is viewed as a complex scalar through the natural embedding. There is no assumption that $a<b$, that $c$ has either parity, that $d$ has a particular exact value, that the factors are linearly independent, or that any dimension is strictly positive.
:::

::: {.proof #pf-bridge-native-scalar-gram-exists}
Reuse the same three-branch injective coordinate routing, splitting the $c$ right input coordinates into blocks of lengths $q = \lfloor c/2\rfloor$ and $c - q = \lceil c/2\rceil$; the condition $3c \le 2d$ guarantees a spare right strip of at least $\lceil c/2\rceil$ rows for the longer block. This yields a three-term sum with column Gram $I_{bc}$, and scaling the left slices by $\sqrt{\lambda}$ gives $F^*F = \lambda I_{bc}$ (covering zero-dimensional and $c = 1$ boundary cases). The full proof is checked by the Lean kernel.
:::

::: {.example #ex-bridge-native-scalar-gram-odd title="Nine-column routing with an odd right input dimension"}
Take

$$
(a,b,c,d,\lambda)=(2,3,3,5,2).
$$

Then $2b=6=3a$, $3c=9\le10=2d$, and $q=1$; the two right input blocks have lengths $1$ and $2$. The original left factors are three $2\times3$ matrices:

$$
\begin{aligned}
M_0&=\sqrt2\begin{pmatrix}1&0&0\\0&1&0\end{pmatrix},\\
M_1&=\sqrt2\begin{pmatrix}0&0&1\\0&0&0\end{pmatrix},\\
M_2&=\sqrt2\begin{pmatrix}0&0&0\\0&0&1\end{pmatrix}.
\end{aligned}
$$

The original right factors are all $5\times3$ matrices. The nonzero entries of $N_0$ are $(N_0)_{00}=(N_0)_{11}=(N_0)_{22}=1$; $N_1$ has only $(N_1)_{30}=1$; and $N_2$ has only $(N_2)_{31}=(N_2)_{42}=1$. All other entries vanish. Thus $F=\sum_{r=0}^2M_r\otimes N_r$ has $10$ rows and $9$ columns. Its first six columns $(j,k)$, with $j=0,1$ and $k=0,1,2$, are $\sqrt2\,U_{j,k}$; the remaining three are

$$
\begin{aligned}
F E_{2,0}&=\sqrt2\,U_{0,3},\\
F E_{2,1}&=\sqrt2\,U_{1,3},\\
F E_{2,2}&=\sqrt2\,U_{1,4}.
\end{aligned}
$$

The nine output coordinates are distinct, and only $(0,4)$ is unused. Every column therefore has squared norm $2$, and any two distinct columns have inner product zero, giving $F^*F=2I_9$ directly. Unequal right input blocks still allow the original three-term factors to produce an exact scalar column Gram.
:::

The coordinate construction above gives a scalar column Gram when $2b\le3a$ and $3c\le2d$. For any three pairs of factors with a positive scalar column Gram, shrinking the left factor forces this bound on the right dimensions.

::: {.theorem #thm-bridge-native-three-rectangular-bound title="Rectangular dimension bound for width-three bridge flows" lean="D5/S3/Quantum/TensorNetworks/BridgeGraph/NativeThreeRectangularBound.native_three_rectangular_bound"}
Let $a,b,c,d\in\mathbb N$ and take arbitrary complex matrices $M_r\in M_{a\times b}(\mathbb C)$ and $N_r\in M_{d\times c}(\mathbb C)$ for $r=0,1,2$. Set $F=\sum_{r=0}^{2} M_r\otimes N_r$. If $\lambda>0$ is real, $F^*F=\lambda I_{bc}$, and $a<b$, then $3c\le2d$.
:::

::: {.proof #pf-bridge-native-three-rectangular-bound}
Aside from the trivial case $c = 0$, write $F/\sqrt{\lambda}$ as a shortest tensor sum of $m \le 3$ terms with linearly independent factors on both sides, and whiten the right factors for the Hilbert–Schmidt inner product so the left stack $Sx = (X_rx)_r$ is isometric ($b \le ma$, ruling out $m \le 1$). Expanding the isometry identity places both Hermitian parts of each right-input residual coefficient matrix into the compression kernel $\Phi(T) = S^*(T\otimes I_a)S = 0$, where $a < b$ excludes nonzero semidefinite or invertible indefinite Hermitian matrices. Thus $m = 2$ forces a zero kernel and $2c \le d$, while $m = 3$ reduces by the [coefficient-kernel geometry theorem](lean:D5/S3/Quantum/Algebra/CompressionKernel/NativeThreeKernelGeometry.native_three_compression_kernel_geometry) to either a common kernel vector $v$ (yielding an injection into the orthogonal complement of $Z = \sum_s v_s Y_s$, hence $c \le 2(d-c)$) or a common two-dimensional neutral plane $L$ (giving $2c \le d$); both imply $3c \le 2d$. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-bridge-native-scalar-gram-iff title="Complete dimension classification for positive scalar column Grams at width three" lean="D5/S3/Quantum/TensorNetworks/BridgeGraph/NativeScalarGramClassification.native_scalar_gram_iff"}
For any $a,b,c,d\in\mathbb N$ and real $\lambda>0$, there exist complex matrices $M_r\in M_{a\times b}(\mathbb C)$ and $N_r\in M_{d\times c}(\mathbb C)$ for $r=0,1,2$ such that $F=\sum_{r=0}^{2} M_r\otimes N_r$ satisfies $F^*F=\lambda I_{bc}$ if and only if at least one of the following conditions holds.

1. $b=0$ or $c=0$.
2. $b\le a$ and $c\le d$.
3. $a<b$, and all the inequalities on at least one of the following lines hold.

   $$
   \begin{aligned}
   2b &\le 3a, & 3c &\le 2d,\\
   3a &< 2b,\quad b\le2a, & 2c &\le d,\\
   2a &< b\le3a, & 3c &\le d.
   \end{aligned}
   $$

4. $d<c$, and all the inequalities on at least one of the following lines hold.

   $$
   \begin{aligned}
   2c &\le 3d, & 3b &\le 2a,\\
   3d &< 2c,\quad c\le2d, & 2b &\le a,\\
   2d &< c\le3d, & 3b &\le a.
   \end{aligned}
   $$

When $0<b$ and $0<c$, either $a=0$ or $d=0$ rules out a realization. So does either $b>3a$ or $c>3d$.
:::

::: {.proof #pf-bridge-native-scalar-gram-iff}
The zero-dimensional and two-sided embedding ($b \le a, c \le d$) cases hold directly. When $a < b$, injectivity of the left stack forces $b \le 3a$, and the necessary bounds across the three ratio intervals follow from [@thm-bridge-native-three-rectangular-bound], [@thm-bridge-native-rectangular-bound], and [@thm-bridge-scalar-gram-obstruction]; sufficiency uses [@thm-bridge-native-scalar-gram-exists] in the first interval and $k$-block disjoint right-output coordinate embeddings ($k \in \{1, 2, 3\}$) scaled by $\sqrt{\lambda}$ in the rest. Swapping the two tensor factors is a unitary permutation exchanging $(a,b,c,d)$ with $(d,c,b,a)$, yielding the $d < c$ equivalences. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-bridge-native-four-staircase title="The staircase construction and exact large-ratio classification for width-four scalar column Grams" lean="D5/S3/Quantum/TensorNetworks/BridgeGraph/NativeFourStaircase.staircase_sufficient, D5/S3/Quantum/TensorNetworks/BridgeGraph/NativeFourStaircase.native_four_scalar_gram_iff, D5/S3/Quantum/TensorNetworks/BridgeGraph/NativeFourStaircase.native_four_scalar_gram_swap_iff, D5/S3/Quantum/TensorNetworks/BridgeGraph/NativeFourStaircase.pure_rank_two_kernel_bound, D5/S3/Quantum/TensorNetworks/BridgeGraph/NativeFourStaircase.exact_width_four_at_three_four"}
For any $a,b,c,d\in\mathbb N$ and real $\lambda>0$, write $G_4(a,b,c,d;\lambda)$ for the existence of $X_r\in M_{a\times b}(\mathbb C)$ and $Y_r\in M_{d\times c}(\mathbb C)$ ($r=0,1,2,3$) such that $F=\sum_{r=0}^3 X_r\otimes Y_r$ satisfies $F^*F=\lambda I_{bc}$.

**Eight-step staircase sufficiency.** Write $\mathcal S(a,b,c,d)$ when all the inequalities in at least one of the following eight rows hold.

$$
\begin{aligned}
b &\le a, & c &\le d,\\
a &< b,\quad 3b\le4a, & 4c &\le3d,\\
4a &< 3b,\quad 2b\le3a, & 3c &\le2d,\\
3a &< 2b,\quad 3b\le5a, & 5c &\le3d,\\
5a &< 3b,\quad b\le2a, & 2c &\le d,\\
2a &< b,\quad 2b\le5a, & 5c &\le2d,\\
5a &< 2b,\quad b\le3a, & 3c &\le d,\\
3a &< b,\quad b\le4a, & 4c &\le d.
\end{aligned}
$$

If at least one of $b=0$, $c=0$, $\mathcal S(a,b,c,d)$, or $\mathcal S(d,c,b,a)$ holds, then $G_4(a,b,c,d;\lambda)$ holds.

**Exact classification for large ratios.** If $0<c$ and $2a<b$, then $G_4(a,b,c,d;\lambda)$ holds if and only if

$$
\begin{aligned}
&(2a<b\land 2b\le5a\land 5c\le2d)\\
{}\lor{}&(5a<2b\land b\le3a\land 3c\le d)\\
{}\lor{}&(3a<b\land b\le4a\land 4c\le d).
\end{aligned}
$$

If $0<b$ and $2d<c$, then $G_4(a,b,c,d;\lambda)$ holds if and only if

$$
\begin{aligned}
&(2d<c\land 2c\le5d\land 5b\le2a)\\
{}\lor{}&(5d<2c\land c\le3d\land 3b\le a)\\
{}\lor{}&(3d<c\land c\le4d\land 4b\le a).
\end{aligned}
$$

Both equivalences allow $a$ or $d$ to be zero.

**Necessary bound for a pure rank-two kernel.** For any four pairs of factors of the stated sizes, let $Sx=(X_rx)_r$ and define $\Phi(T)=S^*(T\otimes I_a)S$ for $T\in M_4(\mathbb C)$. Suppose $a<b$, the left factors are linearly independent, $F^*F=I_{bc}$, and $\sum_r X_r^*X_r=I_b$. If every nonzero Hermitian matrix $T$ with $\Phi(T)=0$ has rank $2$, then $4c\le3d$.

**Exact minimum width.** At $(3,4,3,4)$, four terms attain $F^*F=\lambda I_{bc}$ for each $\lambda>0$, and three terms are impossible. Since any shorter sum can be padded to three terms, the minimum width is four.
:::

::: {.proof #pf-bridge-native-four-staircase}
Eight-step staircase sufficiency partitions the input grid into at most four rectangles—via $k \in \{1,2,3,4\}$ full blocks or spare-strip tilings at ratios $4/3, 3/2, 5/3, 5/2$—translates them to disjoint output rectangles, pads with zeros, and scales by $\sqrt{\lambda}$; swapping the tensor factors covers the symmetric tuple. For large-ratio necessity, injectivity of the left stack gives $b \le 4a$, and linearly dependent factors reduce to three terms via [@thm-bridge-scalar-gram-obstruction]; for independent factors, whitening and the [Hermitian rank bound](lean:D5/S3/Quantum/TensorNetworks/BridgeGraph/NativeFourKernel.hermitian_rank_bound) restrict Hermitian compression-kernel elements to rank at most $2$ for $2a < b$ (and zero for $3a < b$), after which the [coefficient kernel geometry theorem](lean:D5/S3/Quantum/TensorNetworks/BridgeGraph/NativeFourKernel.coefficient_geometry) splits into zero kernel, a common three-dimensional neutral subspace, or a common kernel vector (reducing on $\ker U$ to three terms via [@thm-bridge-native-three-rectangular-bound] and [@thm-bridge-native-rectangular-bound]), yielding both the large-ratio thresholds and the pure rank-two bound $4c \le 3d$. At $(3,4,3,4)$, the $4/3$ step gives a four-term realization while the three-term bound requires $9 \le 8$, fixing the minimum width at four. The full proof is checked by the Lean kernel.
:::

A pure rank-two kernel is one possibility. Bounds on the right-hand dimensions can also follow from the structure of the entire kernel or from a single rank-three matrix in it.

::: {.theorem #thm-bridge-native-four-clifford-rank-three title="Width-four dimension bounds for Pauli–Clifford and rank-three compression kernels" lean="D5/S3/Quantum/TensorNetworks/BridgeGraph/NativeFourCliffordRankThree.clifford_kernel_four_bound, D5/S3/Quantum/TensorNetworks/BridgeGraph/NativeFourRankThree.rank_three_small_defect_four_bound"}
Let $a,b,c,d\in\mathbb N$ with $a<b$. Take any $X\colon\operatorname{Fin}4\to M_{a\times b}(\mathbb C)$, $Y\colon\operatorname{Fin}4\to M_{d\times c}(\mathbb C)$, and real $\lambda>0$ such that $F=\sum_{i=0}^3 X_i\otimes Y_i$ satisfies $F^*F=\lambda I_{bc}$. For Hermitian $T\in M_4(\mathbb C)$, put $\operatorname{compression}(X,T)=\sum_{i,j=0}^3 T_{ij}X_i^*X_j$.

1. **Pauli–Clifford compression kernel.** Suppose there is a $P\in\operatorname{GL}_4(\mathbb C)$ such that for every Hermitian $T$ with $\operatorname{compression}(X,T)=0$, the congruence $P^*TP$ belongs to

   $$
   \operatorname{span}_{\mathbb R}\{\sigma_x\otimes I_2,\ \sigma_y\otimes I_2,\ \sigma_z\otimes\sigma_x,\ \sigma_z\otimes\sigma_y,\ \sigma_z\otimes\sigma_z\}.
   $$

   Then $4c\le3d$. Here $\sigma_x,\sigma_y,\sigma_z$ are the Pauli matrices, and the five tensor products are the matrices of [pauliClifford](lean:D5/S3/Quantum/TensorNetworks/BridgeGraph/NativeFourCliffordRankThree.pauliClifford).
2. **Rank-three Hermitian kernel element.** If there is a Hermitian $T$ with $\operatorname{compression}(X,T)=0$ and $\operatorname{rank}T=3$, then $6c\le5d$. If the row defect also satisfies $ad-bc<2c-d$, then $4c\le3d$. Both subtractions are in the natural numbers, with negative differences truncated to zero.
:::

::: {.proof #pf-bridge-native-four-clifford-rank-three}
The case $c = 0$ is immediate, and linearly dependent right factors reduce to three terms giving $3c \le 2d$ by [@thm-bridge-native-three-rectangular-bound]. For Part 1, diagonalizing the two $2\times 2$ blocks inside the Pauli–Clifford congruence cancels opposite diagonal deviations in the sum $M + N$ of smaller pair Grams, forcing $\operatorname{rank}M + \operatorname{rank}N \ge c$ and hence $4c \le 3d$ (and $2c \le d$ when both diagonal gaps vanish). For Part 2, diagonalizing the rank-three kernel element extracts a right isometry $J = Y_3$ orthogonal to a combination $V$ of the other three right factors, so restricting to $\ker V$ reduces to three terms and gives $6c \le 5d$; under $ad - bc < 2c - d$, compressing the row-defect projection forces the left factor paired with $J$ to have full row rank, ruling out $4c > 3d$. The full proof is checked by the Lean kernel.
:::

At $(4,5,4,5)$, $(5,6,4,5)$, and $(5,6,5,6)$, the row defects $ad-bc$ are $0,1,0$, below the respective thresholds $2c-d=3,3,4$. All three sizes have $4c>3d$. Part 2 therefore rules out a Hermitian compression kernel containing a rank-three matrix at each size, and Part 1 rules out kernels congruent into the Pauli–Clifford span. Mixed rank-two and rank-four Hermitian compression kernels, general necessity in the small-ratio regime $a<b\le2a$, and four-term realization at these three sizes remain open.

For $k\ge1$, the family $(2k,5k,2k,5k)$ lies in the third left-shrinking interval but has $3c=6k>d=5k$, ruling out an exactly flat spectrum at width three. For this family the entropy of the normalized column Gram also stays below its maximum by an amount bounded uniformly in $k$.

**A uniform flat-spectrum entropy gap for width-three bridges (`manual derivation`).** Let $k\ge1$ be an integer, $(a,b,c,d)=(2k,5k,2k,5k)$, $D=bc=10k^2$, and $F=\sum_{r=1}^3 M_r\otimes N_r\ne0$. Normalize $\rho_{BC}=F^*F/\operatorname{Tr}(F^*F)$ and write $G=D\rho_{BC}$ and $\eta=\|G-I_D\|_1/D$, where $\|\cdot\|_1$ is the trace norm. With at most $2$ terms, $\operatorname{rank}F\le 2ac=8k^2$, so the negative part of $G-I_D$ has trace at least $2k^2$. Since this matrix is traceless, $\eta\ge 2/5$.

Otherwise take a minimal three-term representation. The right factors are linearly independent. Change their basis and absorb the inverse change into the left factors so that $\operatorname{Tr}(N_r^*N_s)=c\delta_{rs}$. Scale $F$ so that $G=F^*F$, and set $Sx=(M_rx)_{r=1}^3$, $B=S^*S=c^{-1}\operatorname{Tr}_C G$, and $T=(N_r^*N_s)_{r,s=1}^3-I_{3c}$. The concatenated right factors have at most $d$ independent rows and their Gram matrix has trace $3c$, so $\|T\|_1\ge2(3c-d)=2k$. The partial trace contracts trace norm on Hermitian matrices because its dual $X\mapsto X\otimes I_c$ preserves operator norm. Hence $\|B-I_b\|_1\le b\eta$. Since $\operatorname{Tr}B=b$, at most $b\eta$ eigenvalues of $B$ are below $1/2$. Let $E$ be the remaining spectral subspace. The desired bound holds if $\eta\ge1/5$. Otherwise put $J=(B|_E)^{-1/2}$ and $W=S|_EJ$, so $W$ is an isometry and $\|J\|\le\sqrt2$. Compressing $G-B\otimes I_c$ to $E\otimes\mathbb C^c$ and conjugating by $J\otimes I_c$ gives an operator with trace norm at most $2\|G-B\otimes I_c\|_1\le4D\eta$.

For unit $z\in\mathbb C^3$, the intersection $W(E)\cap(z\otimes\mathbb C^a)$ has dimension at least $\dim E-2a\ge k(1-5\eta)$. On its preimage, the last operator compresses to the repeated block $I\otimes Q(z)$ with $Q(z)=\sum_{r,s}\bar z_rz_s T_{rs}$. Define $\widetilde F=F\rvert_{E\otimes\mathbb C^c}(J\otimes I_c)$, so the operator before this last compression is $\widetilde F^*\widetilde F-I_E\otimes I_c$. When $Wx=z\otimes u$, the identity $\widetilde F(x\otimes y)=u\otimes\sum_r z_rN_ry$ gives the repeated block. Thus $\|Q(z)\|_1\le L=4D\eta/[k(1-5\eta)]$. Testing $z=e_r$ bounds each diagonal block by $L$. Taking differences for $(e_r\pm e_s)/\sqrt2$ and $(e_r\pm i e_s)/\sqrt2$ and combining bounds each off-diagonal block by $2L$. Summing three diagonal and six off-diagonal contributions gives

$$
\begin{aligned}
2k &\le\|T\|_1\le15L=\frac{600k\eta}{1-5\eta},\\
\eta &\ge\frac1{305}.
\end{aligned}
$$

Pinsker's inequality for the eigenvalues of $\rho_{BC}$ against the uniform distribution, with natural logarithms, yields $\log D-S(\rho_{BC})\ge\eta^2/2\ge 1/186050$. On $(2k,5k,2k,5k)$, both square Grams $F^*F$ and $FF^*$ have dimension $D$ and the same nonzero spectrum, so the entropy gap holds for either normalized Gram. See *Uniform entropy gap for width-three bridges* in Paper II's appendix *Tensor-network results used for cap entropies*. In general dimensions, if the width-three flow satisfies $F\ne0$ and $q=\operatorname{QMinCut}(a,b,c,d)<D=bc$, then $1\le R=\operatorname{rank}F\le q$. For the nonzero eigenvalues $p_i$ of $\rho_{BC}$, Cauchy–Schwarz gives $\sum_i p_i^2\ge1/R\ge1/q$, so

$$
\lVert D\rho_{BC}-I_D\rVert_{\mathrm F}^2 =D^2\sum_i p_i^2-D\ge\frac{D(D-q)}{q}.
$$

Entropy is maximized by the uniform distribution on the support, giving $\log D-S(\rho_{BC})\ge\log(D/q)$. Equality in either rank-only bound holds exactly when $R=q$ and the nonzero eigenvalues are uniform.
