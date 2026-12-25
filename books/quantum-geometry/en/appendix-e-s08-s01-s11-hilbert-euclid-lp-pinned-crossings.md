# E.8.1.11 Pinned Crossings in Hilbert, Finite-Dimensional Euclidean, and Real $L_p$ Spaces {#sec-appe-hilbert-euclid-lp-pinned-crossings}

If every triangle has curl of norm at most $1$, can a finite chordal graph force every vertex potential to leave an edge residual above a prescribed threshold? The preceding appendix bounds the Hilbert reconstruction coefficient from above. Here a finite Hilbert witness crosses $153225/100000$, and there are strict crossings of the corresponding Jung thresholds in Euclidean dimension $d\ge2$ and in real $L_p[0,1]$ for each real $p>1$. The construction glues copies of one chordal template along coordinate lines so that the strict lower bound from a finite dual flow survives in the resulting graph. [Appendix E.8.1.10](appendix-e-s08-s01-s10-hilbert-global-sub-jung.md#sec-appe-hilbert-global-sub-jung)

## E.8.1.11.1 From a Pinned Clique to a Finite Word Core

For a simple graph $G$, write $ij\in E(G)$ for adjacency in $G$. An ordered triangle $(i,j,k)$ has $ij,jk,ik\in E(G)$. A gain $g$ is defined on all ordered vertex pairs and is skew if $g_{ji}=-g_{ij}$ for all $i,j$. Its triangle curl is $g_{ij}+g_{jk}-g_{ik}$, and the edge residual of a potential $u$ is $g_{ij}+u(i)-u(j)$.

The template $T$ has vertex type $A\sqcup B$, where $A$ is the pinned clique and $B$ consists of the fresh vertices. For $n\in\mathbb N$, the word core contains all words of length $n+1$ over $A$, with an edge between any two distinct words. A coordinate line $l$ specifies one varying coordinate and the other $n$ fixed letters. Write $\mathcal L_n$ for the set of lines. Glue one template copy along each line, identifying its $A$ vertices with the words given by their letters in the varying coordinate and keeping its $B$ vertices separate in that copy. The resulting graph $G_n$ has vertex type $V_n=A^{n+1}\sqcup(\mathcal L_n\times B)$. Between distinct core words, take the template gain at their first differing coordinate, with zero gain on the core diagonal. A pair involving a fresh vertex takes its template value if both vertices belong to that line's copy, and zero otherwise. Write $g_n$ for the copied gain.

The three gain theorems below share the following template hypotheses. The types $A,B$ have finite enumerations (Fintype), $A$ is nonempty, and $X$ is a normed additive commutative group with a real normed space structure. The graph $T$ is simple and chordal on $A\sqcup B$, and the image of the left inclusion of $A$ is a clique. The gain $g_0:(A\sqcup B)^2\to X$ is skew, has norm at most $1$ on every ordered pair from $A$, and has curl norm at most $1$ on every ordered triangle.

Take a skew flow $\phi:(A\sqcup B)^2\to X^*$ in the continuous real linear dual, zero on nonadjacent pairs and on every ordered pair from $A$. Its divergence $\sum_j\phi_{bj}$ is zero at each $b\in B$. The mass $M=\frac12\sum_{i,j}\|\phi_{ij}\|$ is positive, with the operator norm on the dual. Write $N=\frac12\sum_{i,j}\phi_{ij}((g_0)_{ij})$. Both sums are over all ordered pairs.

::: {.theorem #thm-appe-pinned-word-core-bound title="Finite Residual Bound for a Copied Word Core" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/HilbertEuclideanLpPinnedCrossings.SimpleGraph.pinned_word_core_reconstruction"}
Under the template hypotheses above, for every $n\in\mathbb N$, the graph $G_n$ is chordal, the gain $g_n$ is skew, and its curl norm is at most $1$ on every ordered triangle of $G_n$. For every potential $u:V_n\to X$ and real $R\ge0$, if $\|(g_n)_{ij}+u(i)-u(j)\|\le R$ on every directed edge $ij$, then

$$
\frac{N-M b_n}{M+M b_n}\le R,\qquad b_n=\sqrt{\frac{|A|-1}{n+1}},
$$

where the cardinality and word length in the radicand are taken as real numbers.
:::

::: {.proof #pf-appe-pinned-word-core-bound}
The word core is complete, and gluing the copies along cliques preserves chordality. A triangle involving a fresh vertex belongs to a single copy. For a triangle of words, consider the first coordinate at which they differ. With two distinct letters, two gain terms cancel and the remaining term is bounded by the pinned clique's gain cap. With three distinct letters, the curl is that of a template triangle. Reversing an ordered pair reverses its gain.

On each line, pairing the flow with the residual gives at most $MR$. Average over the lines. The potential terms at fresh vertices vanish by zero divergence. At each word, subtract a common pivot potential, which leaves the pairing unchanged because the total divergence is zero. The core gain and residual caps give a norm bound of $1+R$ for these differences. Let $L=n+1$ be the word length and $s=|A|$ the alphabet size. In a uniform word, each letter count has variance $L(1/s)(1-1/s)$. Zero total divergence allows the counts to be centered by their means. In changing the sum over lines to a sum over words, each word lies on $L$ lines and each line contains $s$ words. The sum of the norms of the pinned divergences is at most $M$, so Cauchy–Schwarz bounds the absolute potential contribution to the line average by $M b_n(1+R)$. Thus $N\le MR+M b_n(1+R)$. Divide by the positive number $M+M b_n$ to obtain the bound. The full proof is checked by the Lean kernel.
:::

The square-root correction tends to zero as the words grow longer. This gives a necessary condition for a uniform cap and lets a strict gap determine a finite word length.

::: {.theorem #thm-appe-pinned-uniform-cap title="Necessary Condition for a Uniform Word-Core Cap" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/HilbertEuclideanLpPinnedCrossings.SimpleGraph.pinned_ratio_le_uniform_word_core_cap"}
Under the template hypotheses above, let $R\ge0$ be real. If for every $n\in\mathbb N$ there is a potential $u:V_n\to X$ with $\|(g_n)_{ij}+u(i)-u(j)\|\le R$ on every directed edge $ij$ of $G_n$, then $N/M\le R$.
:::

::: {.proof #pf-appe-pinned-uniform-cap}
If $R<N/M$, then $N-MR>0$. Choose a finite $n$ with $M b_n(1+R)<N-MR$. The finite lower bound is then strictly greater than $R$, contradicting the cap for the potential at that word length. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-appe-pinned-word-core-crossing title="A Finite Crossing from a Strict Dual-Flow Gap" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/HilbertEuclideanLpPinnedCrossings.SimpleGraph.exists_pinned_word_core_crossing"}
Under the template hypotheses above, let $R$ be real with $0\le R<N/M$. There exist $n\in\mathbb N$ and a real $Q>R$ such that $G_n$ is chordal, $g_n$ is skew with curl norm at most $1$ on every ordered triangle, and for every potential $u:V_n\to X$ there is a directed edge $ij$ of $G_n$ with $Q<\|(g_n)_{ij}+u(i)-u(j)\|$.
:::

::: {.proof #pf-appe-pinned-word-core-crossing}
Choose $n$ so that $M b_n(1+R)<N-MR$ and let $Q$ be the midpoint between $R$ and the finite lower bound. If a potential had residual norm at most $Q$ on every edge, the lower bound in [@thm-appe-pinned-word-core-bound] would be at most $Q$, contradicting the choice of midpoint. The same theorem supplies chordality, skewness, and the curl bound. The full proof is checked by the Lean kernel.
:::

Copying also preserves distances from the root in a clique tree. A clique tree of $T$ consists of an index tree $S$ and clique bags $K$ that cover every vertex and edge. When the bags at both ends of a simple tree path contain a vertex, every bag on the path contains that vertex.

::: {.theorem #thm-appe-pinned-word-core-tree title="Word-Core Copying Preserves Clique-Tree Root Distances" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/HilbertEuclideanLpPinnedCrossings.SimpleGraph.pinned_word_core_cliqueTree"}
Let $A,B,I$ be types, $T$ a simple graph on $A\sqcup B$, $S$ a simple graph on $I$, and $K$ a family of bags indexed by $I$ such that $(S,K)$ is a clique tree of $T$. Let $r\in I$ have bag $K(r)$ equal to the image of the left inclusion of $A$. Take any $n\in\mathbb N$. Replace the roots $r$ of all coordinate-line copies of $S$ with a single root $\ast$ to obtain a graph $S_n$. Write $\iota_l(i)$ for the image of index $i$ in the copy for line $l$. Give $\ast$ the whole word core as its bag and give every other index the image of its template bag in that line copy. The resulting bags and $S_n$ form a clique tree of $G_n$. For every line $l$ and index $i\in I$, $\operatorname{dist}_{S_n}(\ast,\iota_l(i))=\operatorname{dist}_S(r,i)$. For every $h\in\mathbb N$, if every original index has distance at most $h$ from $r$, then every new index has distance at most $h$ from $\ast$.
:::

::: {.proof #pf-appe-pinned-word-core-tree}
The core bag covers all core edges, and the bags of the appropriate copy cover the other edges. A fresh vertex occurs only in its own copy, where the original path property applies. If a word belongs to a nonroot bag, its preimage in that copy also lies in the template's root bag. Every bag on the path from that bag to the new root therefore contains the word. This gives the running-intersection property even for paths between copies. The copies meet at the common root, so the original tree path realizes the distance from the root to each index in a copy. Each new index is the root or an index from one copy, which gives the height bound. The full proof is checked by the Lean kernel.
:::

## E.8.1.11.2 Hilbert Targets and Stars of Cliques

For a normed additive commutative group $X$, let $\mathcal C(X,R)$ denote the following strict crossing. There exist $m\in\mathbb N$, a simple chordal graph $G$ on $\mathrm{Fin}(m)$, a skew gain $g:\mathrm{Fin}(m)^2\to X$, and a real $Q>R$. The curl norm is at most $1$ on every ordered triangle, and every $u:\mathrm{Fin}(m)\to X$ has a directed edge $ij$ of $G$ with $Q<\|g_{ij}+u(i)-u(j)\|$. The graph, the gain, and the margin are fixed before choosing the potential.

::: {.theorem #thm-appe-pinned-crossing-mono title="A Strict Crossing Persists at Lower Thresholds" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/HilbertEuclideanLpPinnedCrossings.SimpleGraph.StrictChordalCrossing.mono"}
Let $X$ be a normed additive commutative group and $R,Q\in\mathbb R$. If $\mathcal C(X,Q)$ and $R\le Q$, then $\mathcal C(X,R)$.
:::

::: {.proof #pf-appe-pinned-crossing-mono}
Use the same graph, gain, and margin. The common residual lower bound in the witness is strictly above $Q$, hence strictly above $R$. The full proof is checked by the Lean kernel.
:::

For block sizes $s:\mathrm{Fin}(h)\to\mathbb N$, let $H(s)$ be the real Euclidean space with coordinates indexed by $\{(r,j):r\in\mathrm{Fin}(h),\ j\in\mathrm{Fin}(s(r))\}$, equipped with the Euclidean norm on the full coordinate space. The blocks are mutually orthogonal. Set $s_3=(37,47,72)$ and let $s_{14}$ be the function on $\mathrm{Fin}(14)$ with constant value $131072$. The two orthogonal-simplex templates reduce the triangle curl constraints and the dual-flow gaps to rational comparisons.

::: {.theorem #thm-appe-hilbert-pinned-three-halves title="A Hilbert Residual Strictly Above $3/2$" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/HilbertEuclideanLpPinnedCrossings.SimpleGraph.hilbert_pinned_crossing_three_halves"}
The strict crossing $\mathcal C(H(s_3),3/2)$ holds.
:::

::: {.proof #pf-appe-hilbert-pinned-three-halves}
The height-$3$ certificate supplies a skew gain and an edge-supported dual flow. It verifies the pinned-clique gain cap, the triangle curl cap, balance at fresh vertices, zero flow within the pinned clique, and positive mass. At word length $10^{16}$, the corrected dual lower bound is strictly greater than $7503/5000$. Choose a common margin between that number and the bound, reindex the finite vertices by $\mathrm{Fin}(m)$, and use [@thm-appe-pinned-crossing-mono] to decrease the threshold to $3/2$. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-appe-hilbert-pinned-153225 title="A Hilbert Residual Strictly Above $153225/100000$" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/HilbertEuclideanLpPinnedCrossings.SimpleGraph.hilbert_pinned_crossing_153225"}
The strict crossing $\mathcal C(H(s_{14}),153225/100000)$ holds.
:::

::: {.proof #pf-appe-hilbert-pinned-153225}
The height-$14$ rational certificate verifies the same normalization and flow balance conditions. At word length $10^{100}$, the corrected dual lower bound is strictly greater than $6129/4000$. Since $6129/4000=153225/100000$, a single margin between the threshold and the bound works for every potential by the finite bound. Reindexing gives the required witness. The full proof is checked by the Lean kernel.
:::

The height-$2$ template exposes the scalar optimization that controls the limit as the blocks grow. Write $r=\sqrt2$ and $a=\sqrt{1+2\sqrt2}$, and define $v_2=(3+2\sqrt2)/(2a)$.

::: {.theorem #thm-appe-pinned-height-two-minimax title="Scalar Minimax for the Height-Two Simplex" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/HilbertEuclideanLpPinnedCrossings.SimpleGraph.height_two_simplex_scalar_minimax"}
For all real $z,t$ with $0\le z$, $0\le t$, $t\le r$, and $z^2+t^2\le(1+r)^2$, there exists a real $p$ such that $\max(|p|,\sqrt{(z-p)^2+t^2})\le v_2$. Moreover, $v_2\le\max(|p|,\sqrt{(a-p)^2+r^2})$ for every real $p$, and $148939/100000<v_2$.
:::

::: {.proof #pf-appe-pinned-height-two-minimax}
The identity $2av_2=(1+r)^2=a^2+r^2$ gives $r\le v_2\le a$. When $z\le v_2$, take $p=z$. When $z>v_2$, put $b=\sqrt{(1+r)^2-t^2}$. Then $b\ge a$ and $z\le b$. Taking $p=v_2$ gives $(z-v_2)^2+t^2\le (b-v_2)^2+t^2\le v_2^2$. At $(z,t)=(a,r)$, the first term suffices if $|p|\ge v_2$. Otherwise $p<v_2\le a$, so the second term is at least $\sqrt{(a-v_2)^2+r^2}=v_2$. Equality is attained there at $p=v_2$. Finally, bracket $r$ by rationals and bound $a$ from above by squaring. The identity $2av_2=3+2r$ then yields the strict rational lower bound. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-appe-pinned-height-two-crossing title="A Finite Crossing Below the Height-Two Scalar Value" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/HilbertEuclideanLpPinnedCrossings.SimpleGraph.height_two_simplex_limit_crossing"}
For real $R$ with $0\le R<v_2$, there exists a natural number $m\ge2$ such that $\mathcal C(H(s),R)$, where $s:\mathrm{Fin}(2)\to\mathbb N$ has constant value $m$.
:::

::: {.proof #pf-appe-pinned-height-two-crossing}
Since $0\le R/v_2<1$, choose $m\ge2$ with $1/m<1-(R/v_2)^2$. Then $R<\sqrt{1-1/m}\,v_2$. Two equally sized simplex blocks give a normalized template and a balanced flow whose pairing strictly exceeds $R$ times its mass. A positive pairing implies positive mass, so [@thm-appe-pinned-word-core-crossing] supplies a finite word length and a common margin. Number the vertices by $\mathrm{Fin}(k)$ to obtain the strict crossing. The full proof is checked by the Lean kernel.
:::

Stars of cliques give a class of graphs with a uniform choice of potential. Every nonroot bag attaches directly to the root, so the choice at each leaf only has to account for its intersection with the root bag. Here the rooted clique-tree structure (CliqueTree) has finite clique bags covering all vertices and edges. Each vertex has a designated top bag containing it, and every other bag containing it passes it to its parent. Node ranks are distinct natural numbers and strictly decrease toward the parent.

::: {.theorem #thm-appe-hilbert-clique-star title="A Hilbert Reconstruction Bound on Stars of Cliques" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/HilbertEuclideanLpPinnedCrossings.SimpleGraph.hilbert_star_of_cliques_gain_potential"}
Let $V$ be a finite type (Finite), $I$ a type, $G$ a simple graph on $V$, and $E$ a normed additive commutative group with a real inner-product space structure. Let $T$ be a rooted clique tree of $G$, indexed by $I$ and equipped with a parent map. Suppose $r\in I$ has no parent and every $i\ne r$ has parent $r$. Let $g:V^2\to E$ be skew with curl norm at most $1$ on every ordered triangle. Set

$$
B=2-\frac{2-\sqrt2}{1+\sqrt{1+2\sqrt2}-\sqrt2}.
$$

Then there exists $u:V\to E$ with $\|g_{ij}+u(i)-u(j)\|\le B$ on every directed edge $ij$, and $B<1621/1000$.
:::

::: {.proof #pf-appe-hilbert-clique-star}
Choose a pivot in the root bag to obtain root edge residuals of norm at most $1$. For a leaf with nonempty separator, each fresh vertex gets a cloud of candidate potentials from the separator sites, of diameter at most $2$. For two adjacent fresh vertices, corresponding candidates are within distance $1$ after translating by the edge gain. The smallest enclosing ball of each cloud has radius at most $\sqrt2$. The weighted squared-distance identity bounds the edge residual between the centers by $\sqrt{1+2\sqrt2}$. Using candidates from a single common separator site instead gives caps of $2$ on edges to the separator and $1$ on edges between fresh vertices. Interpolating between the two potentials balances the two edge caps at $B$. A leaf with an empty separator takes its own pivot. Squaring positive quantities in the radical comparison gives $B<1621/1000$. The full proof is checked by the Lean kernel.
:::

## E.8.1.11.3 Crossings in Fixed Euclidean Dimensions

The word-core copy uses the same target coordinates as its template. A template realized in the desired dimension therefore yields a crossing in that dimension once copying preserves its strict gap.

::: {.theorem #thm-appe-pinned-euclidean-plane title="A Euclidean Crossing in the Plane" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/HilbertEuclideanLpPinnedCrossings.SimpleGraph.euclideanPlane_pinned_crossing"}
The strict crossing $\mathcal C(\mathbb R^2,116557/100000)$ holds for the Euclidean norm on $\mathbb R^2$, and $2/\sqrt3<116557/100000$.
:::

::: {.proof #pf-appe-pinned-euclidean-plane}
The planar rational template splits $8$ vertices into $5$ pinned vertices and $3$ fresh ones. The certificate bounds the gain norms and triangle curls, checks flow support and balance, and shows that the pairing strictly exceeds the threshold times the mass. Apply [@thm-appe-pinned-word-core-crossing] to obtain a finite witness. Write $2/\sqrt3$ as $\sqrt{4/3}$ and compare squares with the positive threshold. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-appe-pinned-euclidean-all-dimensions title="A Euclidean Jung Crossing in Every Dimension $d\ge2$" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/HilbertEuclideanLpPinnedCrossings.SimpleGraph.euclidean_all_dimensions_pinned_crossing"}
For every natural number $d\ge2$, the strict crossing $\mathcal C(\mathbb R^d,\sqrt{2d/(d+1)})$ holds for the Euclidean norm on $\mathbb R^d$, with $d$ interpreted as real in the radicand.
:::

::: {.proof #pf-appe-pinned-euclidean-all-dimensions}
For $d=2$, use the planar witness and threshold monotonicity. For $d\ge3$, take a regular simplex as the first cloud and an axially displaced facet as the second. Identify the oriented vector flow with a dual flow by the real inner product, then take its skew completion. The pairing has the specified value and the mass is at most the certificate's mass bound. The template estimates give the pinned-clique and triangle norm caps, balance at both fresh vertices, and a pairing strictly above $\sqrt{2d/(d+1)}$ times the mass. Coordinate-line copying then gives a finite strict witness. The full proof is checked by the Lean kernel.
:::

Separate low-dimensional certificates give higher thresholds. Each realizes the last simplex block using the orthogonal coordinates available in that dimension.

::: {.theorem #thm-appe-pinned-euclidean-three title="A Euclidean Crossing in Dimension Three" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/HilbertEuclideanLpPinnedCrossings.SimpleGraph.euclideanThree_pinned_crossing"}
The strict crossing $\mathcal C(\mathbb R^3,12408/10000)$ holds for the Euclidean norm on $\mathbb R^3$, and $\sqrt{3/2}<12408/10000$.
:::

::: {.proof #pf-appe-pinned-euclidean-three}
The certificate realizes the gain and flow using $2$ axial coordinates and an orthogonal $1$-dimensional simplex with two points. It verifies normalization, support, balance, positive mass, and a corrected ratio strictly above $12408/10000$ at the specified word length. Finite copying yields the crossing, and reindexing the Euclidean coordinates transports it to $\mathbb R^3$. Squaring the positive threshold and comparing with $3/2$ gives the strict numerical comparison. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-appe-pinned-euclidean-eleven title="A Euclidean Crossing in Dimension Eleven" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/HilbertEuclideanLpPinnedCrossings.SimpleGraph.euclideanEleven_pinned_crossing"}
The strict crossing $\mathcal C(\mathbb R^{11},14145/10000)$ holds for the Euclidean norm on $\mathbb R^{11}$, and $\sqrt2<14145/10000$.
:::

::: {.proof #pf-appe-pinned-euclidean-eleven}
The certificate places a $7$-dimensional simplex in a subspace orthogonal to the $4$ axial coordinates. Its normalized gain and balanced flow have a corrected ratio strictly above $14145/10000$ at the specified word length. Finite copying and an isometric reindexing of coordinates produce the witness in $\mathbb R^{11}$. Comparing the square of the positive threshold with $2$ gives the strict inequality. The full proof is checked by the Lean kernel.
:::

## E.8.1.11.4 Real $\ell_p$ and $L_p[0,1]$ for All Finite Exponents Above One

For real $p>1$, write $\rho_p=2^{1/\min(p,p/(p-1))}$. The finite coordinate space $\ell_p(D)$ has real coordinates indexed by $D$, with the norm at the extended nonnegative exponent $\operatorname{ofReal}(p)\ge1$. The real space $L_p[0,1]$ uses Lebesgue measure restricted to the closed interval $[0,1]$ and identifies functions equal almost everywhere. The exponent condition in each theorem follows from its hypothesis on $p$.

::: {.theorem #thm-appe-pinned-lp-signed-pair title="Signed-Pair Witnesses for $p\ge2$" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/HilbertEuclideanLpPinnedCrossings.SimpleGraph.lp_signed_pair_pinned_crossing"}
For every real $p\ge2$, use the consequence $\operatorname{ofReal}(p)\ge1$ to equip the coordinate space with its normed structure. There exist a type $D$ (Lean's Type) and a finite enumeration of it (Fintype) such that $\mathcal C(\ell_p(D),\rho_p)$.
:::

::: {.proof #pf-appe-pinned-lp-signed-pair}
Take two normalized signed-pair contact lists in disjoint coordinate blocks. Use the Hölder conjugate exponent to obtain normalized dual functionals, and add a transfer flow to balance the fresh vertices. A first-order estimate at zero transfer gives a positive gap. Choose sufficiently many finite contacts to retain positive mass and a pairing-to-mass ratio strictly above $\rho_p$. The template satisfies the pinned-clique gain cap, the unit curl cap, and flow support on edges. Use [@thm-appe-pinned-word-core-crossing] to find a finite word length, then number the vertices by a finite ordinal. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-appe-pinned-lp-all-exponents title="A Finite-Coordinate Crossing for Every Real $p>1$" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/HilbertEuclideanLpPinnedCrossings.SimpleGraph.lp_all_exponents_pinned_crossing"}
For every real $p>1$, use the consequence $\operatorname{ofReal}(p)\ge1$ to equip the coordinate space with its normed structure. There exist a type $D$ (Lean's Type) and a finite enumeration of it (Fintype) such that $\mathcal C(\ell_p(D),\rho_p)$.
:::

::: {.proof #pf-appe-pinned-lp-all-exponents}
For $p\ge2$, use the signed-pair witness, including at $p=2$. For $1<p<2$, use two Walsh contact lists with overlapping coordinates and form the dual flow using the conjugate exponent. First choose the transfer parameter to make the pairing exceed the threshold times the mass. Then choose a finite Walsh coordinate size large enough to retain the strict gap. The template's perfect elimination order gives chordality, and its gain and flow satisfy the normalization, balance, and support conditions for copying. The finite copy thus carries the strict gap to a finite chordal graph. The full proof is checked by the Lean kernel.
:::

To realize the finite coordinates as step functions, one must also pull arbitrary function-valued potentials back to the finite coordinates. A contractive left inverse of the isometric embedding does this.

::: {.theorem #thm-appe-pinned-lp-unit-interval title="A Strict Crossing in Real $L_p$ on the Unit Interval" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/HilbertEuclideanLpPinnedCrossings.SimpleGraph.lp_unit_interval_pinned_crossing"}
For every real $p>1$, use the consequence $\operatorname{ofReal}(p)\ge1$ to equip the function space with its normed structure. Then $\mathcal C(L_p[0,1],\rho_p)$.
:::

::: {.proof #pf-appe-pinned-lp-unit-interval}
Take a finite-coordinate witness. If the coordinate type were empty, every gain would be zero and the zero potential would contradict the crossing at a nonnegative threshold. With $k>0$ coordinates, partition the interval into $k$ equal cells up to a null set of endpoints. The linear embedding $e$ sends coordinate $x_i$ to the constant value $k^{1/p}x_i$ on cell $i$ and is isometric. Let $P$ multiply each cell integral by $k^{1-1/p}$. Apply Jensen's inequality for $|x|^p$ on each cell and sum the $p$th powers to get $\|Pf\|_p\le\|f\|_p$. By construction $Pe$ is the identity. Applying $e$ to the gains preserves skewness and the curl bound in $L_p[0,1]$. For any function-valued potential $u$, apply the original witness to $Pu$. Contractivity of $P$ on the resulting edge preserves the common strict margin. The full proof is checked by the Lean kernel.
:::

## E.8.1.11.5 The Optimal Hilbert Coefficient

**Manual derivation.** A globally admissible coefficient must work for the Euclidean target and finite chordal graph of the height-$14$ witness. By [@thm-appe-hilbert-pinned-153225], there is a fixed $Q>153225/100000$ such that every globally admissible coefficient exceeds $Q$. Their infimum therefore satisfies $C_{\mathrm{Hilb}}^*\ge Q>153225/100000$. Combining this with [@thm-appe-hilbert-global-sub-jung] gives

$$
\frac{153225}{100000}<C_{\mathrm{Hilb}}^*\le\frac{241361}{100000}.
$$

The exact coefficient remains open. See [@prob-appe-hilbert-global-optimal]. The next section raises the lower bound to $1.5507$.

## E.8.1.11.6 Simplex Trees with Early Disconnection

In the height-$14$ template, two fresh vertices are adjacent whenever their prefixes are compatible. If an earlier fresh vertex disconnects early from the later ones, the graph stays chordal but has fewer triangles, which relaxes the constraints on the gain.

Take integers $h\ge1$, $q\ge2$, and for $0\le s<h$ an integer $d_s$ with $s<d_s\le h$. For $1\le r\le h$ take centred simplex vectors $e_r(1),\dots,e_r(q)$ with $\langle e_r(i),e_r(j)\rangle=\delta_{ij}-1/q$, mutually orthogonal for different $r$. The pinned clique consists of all words $x$ of length $h$ over $\{1,\dots,q\}$. Each prefix $y$ of length $s<h$ has a fresh vertex $b_s(y)$, adjacent to every word that begins with $y$. For $s<t$, the vertices $b_s(y)$ and $b_t(z)$ are adjacent exactly when $t<d_s$ and $y$ is a prefix of $z$. Taking every $d_s=h$ recovers the case without disconnection.

Fix real numbers $a_s(r)$ for $r>s$ and $g_{st}(r)$ for $s<t<d_s$ and $r\le t$, with all other entries $0$. Along the prefixes of a word $x$, put

$$
\begin{aligned}
g(b_s,x)&=\sum_r a_s(r)e_r(x_r),\qquad g(b_t,b_s)=\sum_r g_{st}(r)e_r(x_r),\\
g(x,x')&=-\tfrac12\sum_{r>t}a_t(r)\bigl(e_r(x_r)-e_r(x'_r)\bigr),
\end{aligned}
$$

where $t+1$ is the first coordinate at which $x,x'$ differ, and extend the gain skewly. Require

$$
\begin{aligned}
&\sum_{r>t}a_t(r)^2\le2, &&\sum_{r>t}\bigl(2a_s(r)-a_t(r)\bigr)^2\le2\quad(s<t),\\
&\sum_r\bigl(a_s(r)-a_t(r)+g_{st}(r)\bigr)^2\le1\quad(s<t<d_s), &&\sum_r\bigl(g_{st}(r)+g_{tu}(r)-g_{su}(r)\bigr)^2\le1,
\end{aligned}
$$

the last for all pairwise adjacent levels $s<t<u$. Also fix real numbers $f_{st}(r)$ for $s<t<d_s$ and $r\le t$, with all other entries $0$, and $B_s(r)$ for $1\le r\le h$, subject to the balance condition $B_s(r)=\sum_{t>s}f_{st}(r)-\sum_{u<s}f_{us}(r)$ for $r\le s$. Write

$$
N=\sum_{s,r}B_s(r)a_s(r)+\sum_{s<t}\sum_r f_{st}(r)g_{st}(r),\qquad \Lambda=\sum_s\|B_s\|+\sum_{s<t}\|f_{st}\|,
$$

with Euclidean norms of the rows.

**Proposition (manual derivation, using the frozen theorem [@thm-appe-pinned-word-core-crossing]).** If these conditions hold with $R\ge0$ and $N>R\Lambda$, then $C_{\mathrm{Hilb}}^*>R$.

Proof. For chordality, remove the $b_t$ in decreasing order of $t$, and then the words. At its removal, the neighbours of $b_t$ are the words extending it and the prefix vertices $b_s$ with $s<t<d_s$. If $b_s$ and $b_{s'}$ are two such neighbours with $s<s'$, then $s'<t<d_s$, so they are adjacent. The neighbourhood is therefore a clique.

Next consider the curls. A combination $\sum c_{r,i}e_r(i)$ has squared norm at most $\sum c_{r,i}^2$. The first family gives $\|g(x,x')\|\le1$. The triangle $b_s,x,x'$ has curl $\sum_{r>t}\bigl(a_s(r)-\tfrac12a_t(r)\bigr)\bigl(e_r(x_r)-e_r(x'_r)\bigr)$ with $s\le t$, controlled by the first two families. The triangles $b_t,b_s,x$ and those on three fresh vertices correspond to the last two families. If three words separate pairwise at the same coordinate, the curl is zero. Otherwise let the third word leave at coordinate $t+1$, while $x,x'$ separate only at coordinate $t'+1>t+1$. The curl is $\tfrac12\sum_{r>t'}\bigl(a_t(r)-a_{t'}(r)\bigr)\bigl(e_r(x_r)-e_r(x'_r)\bigr)$. Over $r>t'$, the norm of $a_t-a_{t'}$ is at most $\|a_t-\tfrac12a_{t'}\|+\tfrac12\|a_{t'}\|\le\sqrt2$, so the curl has norm at most $1$.

Finally consider the flow. For each word $x$ send $\sum_rB_s(r)e_r(x_r)$ along $b_s\to x$ and $\sum_rf_{st}(r)e_r(x_r)$ along $b_t\to b_s$, and average over all words. At $b_s(y)$ the coefficients with $r\le s$ cancel by the balance condition, and the terms with $r>s$ average to zero because $\sum_ie_r(i)=0$. The flow therefore has zero divergence at the fresh vertices and vanishes inside the pinned clique. Its pairing with the gain is $(1-1/q)N$, and its mass is at most $\Lambda$. Take $q$ so large that $(1-1/q)N>R\Lambda$. Then [@thm-appe-pinned-word-core-crossing] gives a finite chordal graph and some $Q>R$ such that every potential has an edge with residual above $Q$.

The table below is an integer certificate with $h=7$ and $(d_0,\dots,d_6)=(3,4,6,7,7,7,7)$. All numbers are in units of $10^{-3}$, and each row lists its entries in increasing order of $r$. The entries of $a_s$ start at $r=s+1$, and those of $g_{st}$ and $f_{st}$ start at $r=1$. For $r>s$ only $B_6(7)=534$ is nonzero. The other $B_s(r)$ follow from the balance condition.

| Row | Entries | $f_{st}$ |
| :--- | :--- | :--- |
| $a_0$ | $1069,\,546,\,534,\,186,\,241,\,284,\,312$ | |
| $a_1$ | $1044,\,463,\,511,\,261,\,335,\,499$ | |
| $a_2$ | $1083,\,214,\,463,\,535,\,526$ | |
| $a_3$ | $898,\,422,\,548,\,843$ | |
| $a_4$ | $976,\,574,\,845$ | |
| $a_5$ | $1120,\,861$ | |
| $a_6$ | $1413$ | |
| $g_{01}$ | $-1844$ | $-9$ |
| $g_{02}$ | $-1740,\,-841$ | $-17,\,-7$ |
| $g_{12}$ | $-6,\,-1711$ | $0$ |
| $g_{13}$ | $-192,\,-1790,\,-719$ | $-9,\,-34,\,-11$ |
| $g_{23}$ | $-185,\,91,\,-1704$ | $0$ |
| $g_{24}$ | $-223,\,-101,\,-1832,\,-319$ | $-8,\,-3,\,-25,\,-2$ |
| $g_{25}$ | $-203,\,-92,\,-1762,\,-326,\,-605$ | $-9,\,-4,\,-30,\,-2,\,-6$ |
| $g_{34}$ | $-1,\,-224,\,113,\,-1287$ | $0$ |
| $g_{35}$ | $8,\,-221,\,146,\,-1302,\,-639$ | $0$ |
| $g_{36}$ | $-70,\,-265,\,-95,\,-1513,\,-702,\,-913$ | $-9,\,-34,\,-11,\,-84,\,-27,\,-32$ |
| $g_{45}$ | $7,\,3,\,22,\,10,\,-1602$ | $0$ |
| $g_{46}$ | $-76,\,-34,\,-255,\,-36,\,-1681,\,-898$ | $-8,\,-3,\,-25,\,-2,\,-79,\,-27$ |
| $g_{56}$ | $-82,\,-37,\,-276,\,-45,\,-57,\,-1897$ | $-9,\,-4,\,-30,\,-2,\,-6,\,-103$ |

**Computer-assisted proof.** The numbers in the table satisfy all the inequalities, and the largest upper bound for a squared curl norm is $0.999126$. From $N=1.540102$ and $\Lambda\le1.000998$ it follows that $C_{\mathrm{Hilb}}^*>1.538$. A certificate of the same kind with $17$ levels, in units of $10^{-5}$, is longer and is not listed here. It has $N=1.5506811309$ and $\Lambda\le0.999984$. Hence

$$
1.5507<C_{\mathrm{Hilb}}^*\le2.41361.
$$

Programs that share no code checked both certificates in integer arithmetic. One kind checks the coefficient inequalities above and $N>R\Lambda$. The other computes the triangle curls directly on words and prefixes and checks chordality and the balance of the flow. The proposition above supplies the step from a certificate to a finite chordal graph, and it depends on the frozen word-core crossing theorem.
