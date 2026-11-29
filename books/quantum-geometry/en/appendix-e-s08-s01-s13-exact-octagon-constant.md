# E.8.1.13 Exact Octagon Reconstruction and Projection Constants and the Strict Finite-Graph Gap {#sec-appe-exact-octagon-constant}

Let the gains on the edges take values in the plane whose unit ball is a regular octagon. If the curl on each triangle has norm at most $1$, how small can a single vertex potential make all the edge residuals? The sharp bound across all finite chordal graphs is $\lambda=(1+\sqrt2)/2$. It also equals the least norm of a left inverse of the embedding given by the four facet functionals below. On each fixed finite chordal graph, a positive gap depending only on the number of vertices improves the bound. The preceding section obtains a different strict bound by limiting clique-tree height for arbitrary real Banach targets. [Appendix E.8.1.12](appendix-e-s08-s01-s12-banach-finite-height-sub4.md#sec-appe-banach-finite-height-sub4)

## E.8.1.13.1 Four Facet Functionals and the Reconstruction Bound

Set $q=\sqrt2/2$ and take $n_0=(1,0)$, $n_1=(q,q)$, $n_2=(0,1)$, and $n_3=(-q,q)$. These four Euclidean unit normals and their negatives give the eight facets of the octagon. With index set $J=\{0,1,2,3\}$, let $a_j(v)=n_j\cdot v$. The octagon plane $X=\mathbb R^2$ has norm $\|v\|_X=\max_{j\in J}|a_j(v)|$. For example, $(1,1)$ has both axial readings equal to $1$, while $a_1(1,1)=\sqrt2$, so its norm is $\sqrt2$.

A simple graph $G$ on a vertex type $V$ is chordal if every simple cycle of length at least $4$ has a chord. A gain $g:V\times V\to X$ is skew if $g(y,x)=-g(x,y)$ for all $x,y\in V$. An ordered triangle $(x,y,z)$ requires all three edges $xy,yz,xz$ and has curl $\Omega_g(x,y,z)=g(x,y)+g(y,z)-g(x,z)$. The residual for a potential $u:V\to X$ is $R_u(x,y)=g(x,y)+u(x)-u(y)$.

::: {.theorem #thm-appe-octagon-upper title="Universal Residual Bound for the Octagon" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/ExactOctagonReconstructionConstant.octagon_chordal_reconstruction_le_lambda"}
Let $V$ be a finite type, $G$ a simple chordal graph on $V$, and $g:V\times V\to X$ a skew gain. If $\|\Omega_g(x,y,z)\|_X\le1$ on every ordered triangle $(x,y,z)$, there exists a potential $u:V\to X$ such that $\|R_u(x,y)\|_X\le\lambda$ on every directed edge $xy$.
:::

::: {.proof #pf-appe-octagon-upper}
For each $j\in J$, the linear functional $a_j$ sends each triangle curl to a scalar of absolute value at most $1$. Scalar chordal reconstruction yields a potential $f_j:V\to\mathbb R$ with $|r_j|\le1$ on every edge, where $r_j=a_j(g(x,y))+f_j(x)-f_j(y)$. Chordality enters here. Recursively splitting a simple cycle along chords expresses its curl as the sum of $\ell-2$ oriented triangle curls, where $\ell$ is its length. Thus the directed simple cycles for the difference constraints $f_j(y)\le f_j(x)+a_j(g(x,y))+1$ have nonnegative weight. On a round trip along one edge, the gains cancel and the weights sum to $2$. Add a source with zero-weight outgoing edges and take shortest-path distances to satisfy the constraints. Reversing each edge gives the other side of the bound.

Define the synthesis map $B(r)=\tfrac12\sum_{j\in J}r_j n_j$ and take $u(x)=B((f_j(x))_{j\in J})$. Summing the outer products gives $\sum_{j\in J} n_j n_j^{\mathsf T}=2I$, so $B((a_j(v))_{j\in J})=v$ and each edge residual equals $B(r)$. Every row of the Gram matrix has absolute row sum $1+2q$, which gives $\|B(r)\|_X\le(1+2q)/2=\lambda$. The full proof is checked by the Lean kernel.
:::

## E.8.1.13.2 Finite Obstructions and the Exact Reconstruction Coefficient

For real $\theta$, let $\mathcal O(\theta)$ mean that there exist a finitely enumerated vertex type $V$, a simple chordal graph $G$ on it, and a skew gain $g:V\times V\to X$ with $\|\Omega_g(x,y,z)\|_X\le1$ on every ordered triangle, such that for every potential $u:V\to X$ some directed edge $xy$ satisfies $\theta<\|R_u(x,y)\|_X$. The graph and gain are fixed in a witness, and the edge exceeding the threshold may depend on the potential.

::: {.theorem #thm-appe-octagon-witness title="Strict Finite Witnesses Below the Universal Bound" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/ExactOctagonReconstructionConstant.octagon_chordal_reconstruction_gt_sub_eps"}
For every real $\varepsilon>0$, $\mathcal O(\lambda-\varepsilon)$ holds.
:::

::: {.proof #pf-appe-octagon-witness}
Take $R=\max(0,\lambda-\varepsilon)<\lambda$. In the full binary tree template, the leaves are the old vertices and form a clique. Each new vertex is joined to its parent and its descendant leaves. Eliminating the new vertices in reverse insertion order leaves a clique of neighbors at each step, so the template is chordal. Gains inside the old clique are assigned by the first split of the leaf words. The gain construction reduces triangle curls to a finite set of profiles. Above height $3$, the profiles are affine in powers of $1-\sqrt2$, so the bounds at heights $4$ and $5$ control the rest and give the unit triangle-curl bound.

At each new vertex, the dual flow splits the incoming normal into normals rotated through $90^\circ$ and $-45^\circ$, with weights $1$ and $\sqrt2$, respectively. The weighted normals sum to the incoming normal, so the divergence vanishes at every new vertex. Each edge carrying flow contributes $\lambda$ times its mass to the pairing, apart from the input edge at the root. The total mass $M$ grows with the depth, and the pairing $N$ satisfies $\lambda M-N\le\lambda+2$. Choose a depth with $N/M>R$.

Let the old clique have $Q$ vertices. Use length-$L$ words in the old vertices as the new clique. Place one copy of the template on each coordinate line, formed by varying a single coordinate. Each copy is glued along a clique, and the normalized gain preserves the unit triangle-curl bound and has norm at most $1$ inside the word clique. If a potential satisfies residual cap $R$ on every edge, its values on the word clique differ by at most $R+1$ in norm. Average the flow pairings over the coordinate lines. The potential terms at new vertices vanish. The old divergences sum to zero, so one can subtract a common reference potential and apply the centered word moment estimate to bound the magnitude of the remaining term by $(R+1)M\sqrt{(Q-1)/L}$. This forces $N\le RM+(R+1)M\sqrt{(Q-1)/L}$. With the template fixed, take finite $L$ large enough that the right side is below $N$. Every potential must therefore have an edge residual strictly above $R$, and $R\ge\lambda-\varepsilon$. The full proof is checked by the Lean kernel.
:::

Define the octagon reconstruction coefficient by $C_X=\sup(\{0\}\cup\{\theta\in\mathbb R:\mathcal O(\theta)\})$.

::: {.theorem #thm-appe-octagon-coefficient title="Exact Universal Reconstruction Coefficient for the Octagon" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/ExactOctagonReconstructionConstant.octagon_chordal_reconstruction_sup_eq_lambda"}
The octagon reconstruction coefficient satisfies $C_X=\lambda$.
:::

::: {.proof #pf-appe-octagon-coefficient}
The set in the supremum contains $0$. Apply the potential from [@thm-appe-octagon-upper] to any obstruction witness. The witnessing edge gives $\theta<\lambda$. Since $0<\lambda$, it follows that $C_X\le\lambda$. If $C_X<\lambda$, set $\varepsilon=(\lambda-C_X)/2>0$. By [@thm-appe-octagon-witness], $\lambda-\varepsilon$ belongs to the set in the supremum but strictly exceeds $C_X$. The full proof is checked by the Lean kernel.
:::

## E.8.1.13.3 Pinned Flows and the Strict Gap on a Fixed Graph

For a finitely enumerated $V$, consider a flow $\phi:V\times V\to X^*$, where $X^*$ is the space of continuous real-linear functionals with its operator norm. The flow is supported on $G$ if $\phi(x,y)=0$ for every nonadjacent pair. Its divergence is $\operatorname{div}\phi(x)=\sum_{y\in V}\phi(x,y)$. Both mass and pairing with a gain use half the sum over all ordered pairs.

$$
\begin{aligned}
M(\phi)&=\tfrac12\sum_{x,y\in V}\|\phi(x,y)\|_{X^*},\\
N(\phi,g)&=\tfrac12\sum_{x,y\in V}\phi(x,y)(g(x,y)).
\end{aligned}
$$

For $m\in\mathbb N$, define the incidence gap $\delta(m)>0$ by

$$
\delta(m)=\frac{\sqrt2-1}{4(m+1)^2\,4^m}.
$$

::: {.theorem #thm-appe-octagon-pinned-flow-gap title="Quantitative Gap for the Pinned Flow Pairing per Unit Mass" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/ExactOctagonReconstructionConstant.octagon_pinned_flow_ratio_le_sub_gap"}
Let $V$ be a finitely enumerated type, $G$ a simple chordal graph on $V$, and $S$ a finite subset of $V$ that forms a clique in $G$. Let $g:V\times V\to X$ be skew with $\|\Omega_g(x,y,z)\|_X\le1$ on every ordered triangle and $\|g(x,y)\|_X\le1$ on every directed edge $xy$ within $S$. Let $\phi:V\times V\to X^*$ be skew and supported on $G$, with $\operatorname{div}\phi(x)=0$ for every $x\notin S$ and $M(\phi)>0$. Then

$$
\frac{N(\phi,g)}{M(\phi)}\le\lambda-\delta(2(|V|-|S|)).
$$

The gap argument uses natural-number arithmetic.
:::

::: {.proof #pf-appe-octagon-pinned-flow-gap}
Decompose the functional on each directed edge into a nonnegative combination of the eight signed facet functionals whose coefficients sum to its norm. Multiply the diagonal normals by $\sqrt2$ and divide their coefficients by $\sqrt2$. The balance equations outside $S$ then use an integer incidence matrix with $m=2(|V|-|S|)$ rows and Euclidean column norms at most $2$.

Fit scalar potentials separately along the axial and diagonal directions. The gain bound inside the pinned clique supplies the boundary condition for all four scalar potentials to vanish on $S$. Balance cancels the total contribution of the potential differences to the pairing. For nonnegative balanced weights, write $A,D$ for the sums of the coefficients of the axial and diagonal integer normals. The mass is $W=A+\sqrt2 D$. The axial and diagonal fits give pairing bounds $A+2D$ and $\sqrt2(A+D)$, respectively. Together they give a deficit of at least $(\sqrt2-1)|A-\sqrt2D|/2$.

Decompose the nonnegative balanced weights into nonnegative kernel vectors of minimal support. Each nonzero component can be scaled to an integer vector obtained from minors. Hadamard's inequality gives $A+D\le(m+1)2^m$. On this representative, $A^2-2D^2$ is a nonzero integer, so $|A-\sqrt2D|W\ge1$. With $W\le\sqrt2(m+1)2^m$, the deficit is at least $\delta(m)W$. Sum over the components, divide by two for the directed-edge count, and divide by the positive mass to obtain the stated ratio. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-appe-octagon-finite-graph-gap title="Residual Cap Strictly Below the Universal Constant on a Finite Chordal Graph" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/ExactOctagonReconstructionConstant.octagon_finite_chordal_strict_lt_lambda"}
Let $V$ be a finitely enumerated type and $G$ a simple chordal graph on $V$. Set $\eta=\lambda-\delta(2|V|)/2$. Then $\eta<\lambda$, and for every skew gain $g:V\times V\to X$ with $\|\Omega_g(x,y,z)\|_X\le1$ on every ordered triangle, there exists a potential $u:V\to X$ such that $\|R_u(x,y)\|_X\le\eta$ on every directed edge $xy$.
:::

::: {.proof #pf-appe-octagon-finite-graph-gap}
Take the pinned clique to be $S=\varnothing$ and put $m=2|V|$. Write the residual constraints on each directed edge as eight inequalities using the signed integer normals. For any normalized nonnegative balanced weights, the incidence-matrix estimate in the preceding proof bounds the weighted pairing by $(\lambda-\delta(m))$ times its mass. Normalization makes the mass positive, so subtracting $\eta$ times the mass from the weighted pairing leaves a strictly negative value. By finite-dimensional separation for strict linear inequalities, failure to satisfy all the facet constraints would yield such balanced weights with a nonnegative weighted constraint, a contradiction. If the graph has no edges, the potential identically $0$ suffices. Finally, $\delta(m)>0$ gives $\eta<\lambda$. The full proof is checked by the Lean kernel.
:::

The gap formula thus gives a common positive deficit for any family of graphs with bounded vertex counts. Approaching the supremum requires unbounded vertex counts.

## E.8.1.13.4 The Least Left-Inverse Norm of the Facet Embedding

The four readings define an isometric embedding $F:X\to\mathbb R^J$ by $F(v)=(a_j(v))_{j\in J}$, with the supremum norm on $\mathbb R^J$. The synthesis map $B$ used in the reconstruction bound satisfies $BF=I_X$. In the four-dimensional space, $FB$ is a projection onto $F(X)$ and has $\|FB\|=\|B\|$ because $F$ is an isometry.

::: {.theorem #thm-appe-octagon-projection title="Projection Constant of the Octagon Facet Embedding" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/Octagon/Projection.octagon_projection_constant"}
Among the continuous real-linear maps $P:\mathbb R^J\to X$ satisfying $P(F(v))=v$ for every $v\in X$, the least operator norm $\|P\|$ is $\lambda$, and it is attained.
:::

::: {.proof #pf-appe-octagon-projection}
The synthesis map from the proof of [@thm-appe-octagon-upper] is a left inverse of norm at most $\lambda$ by its unit-ball estimate. For any left inverse $P$, write $p_i=P(e_i)$, where $e_i$ is the standard coordinate vector. Taking the trace of $PF=I_X$ gives $\sum_{i\in J}a_i(p_i)=2$.

Set $s_{ji}=\operatorname{sgn}(n_j\cdot n_i)$ with $\operatorname{sgn}(0)=0$, and write $s_j=(s_{ji})_{i\in J}$ for row $j$. The four normal coordinates give $\sum_{j\in J}s_{ji}n_j=(1+\sqrt2)n_i$. Interchange the sums and use the trace identity to obtain

$$
\sum_{j\in J}a_j(P(s_j))=(1+\sqrt2)\sum_{i\in J}a_i(p_i)=2(1+\sqrt2).
$$

Each $s_j$ has supremum norm at most $1$, so each $a_j(P(s_j))$ is at most $\|P\|$. The four terms give $2(1+\sqrt2)\le4\|P\|$, hence $\|P\|\ge\lambda$. Taking $P=B$ attains the bound. The full proof is checked by the Lean kernel.
:::

The corresponding coefficients and finite-graph gaps for the regular polygons $P_{10},P_{12},P_{28},P_{32},P_{36}$ are separate extremal questions.
